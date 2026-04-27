import { db } from '../firebase';
import { 
  collection, 
  doc, 
  setDoc, 
  getDoc, 
  getDocs, 
  query, 
  where, 
  serverTimestamp, 
  updateDoc 
} from 'firebase/firestore';

/**
 * Schedules a new auction for a specific month (Foreman Action or Automated)
 */
export const scheduleAuction = async (chitId, monthIndex, dateString) => {
  try {
    const auctionId = `${chitId}_month_${monthIndex}`;
    const auctionRef = doc(db, 'auctions', auctionId);
    const auctionSnap = await getDoc(auctionRef);
    if (auctionSnap.exists()) throw new Error("Auction for this month already exists.");

    const newAuction = {
      auctionId,
      chitId,
      month: monthIndex,
      auctionDate: new Date(dateString),
      status: 'scheduled', // scheduled, live, completed
      winnerId: null,
      winningBid: 0,
      foremanCommission: 0,
      dividendPerMember: 0,
      bids: [], // Array of { userId, bidAmount, timestamp }
      createdAt: serverTimestamp()
    };
    await setDoc(auctionRef, newAuction);
    return newAuction;
  } catch (error) {
    console.error("Error scheduling auction:", error);
    throw error;
  }
};

/**
 * Gets the current or upcoming auction for a Chit
 */
export const getActiveAuction = async (chitId) => {
  try {
    const q = query(
      collection(db, 'auctions'), 
      where('chitId', '==', chitId),
      where('status', 'in', ['scheduled', 'live'])
    );
    const snapshot = await getDocs(q);
    if (snapshot.empty) return null;
    // Return the earliest active auction (usually only one)
    return { id: snapshot.docs[0].id, ...snapshot.docs[0].data() };
  } catch (error) {
    console.error("Error getting active auction:", error);
    throw error;
  }
};

/**
 * Submits a bid to an active auction
 */
export const submitBid = async (auctionId, userId, bidAmount) => {
  try {
    const auctionRef = doc(db, 'auctions', auctionId);
    const auctionSnap = await getDoc(auctionRef);
    if (!auctionSnap.exists()) throw new Error("Auction not found.");
    const auctionData = auctionSnap.data();

    if (auctionData.status !== 'live') throw new Error("This auction is not currently live.");

    // Validate bid (Must be higher than current highest bid, or whatever the chit rules are)
    // For Chit Funds, it's a reverse auction (highest discount wins), we'll assume bidAmount is the discount.
    const currentHighestBid = auctionData.bids.reduce((max, bid) => Math.max(max, bid.bidAmount), 0);
    if (bidAmount <= currentHighestBid) {
      throw new Error("Bid must be higher than the current maximum discount bid.");
    }

    const newBid = {
      userId,
      bidAmount,
      timestamp: new Date()
    };

    const updatedBids = [...auctionData.bids, newBid];
    
    await updateDoc(auctionRef, {
      bids: updatedBids
    });
    
    return true;
  } catch (error) {
    console.error("Error submitting bid:", error);
    throw error;
  }
};

/**
 * Closes an auction, declares winner, calculates dividends (Foreman Action)
 */
export const closeAuction = async (auctionId, chitId) => {
  try {
    const auctionRef = doc(db, 'auctions', auctionId);
    const auctionSnap = await getDoc(auctionRef);
    if (!auctionSnap.exists()) throw new Error("Auction not found.");
    const auctionData = auctionSnap.data();

    if (auctionData.bids.length === 0) throw new Error("Cannot close auction with no bids.");

    // Find highest bid
    const winningBidObj = auctionData.bids.reduce((prev, current) => 
      (prev.bidAmount > current.bidAmount) ? prev : current
    );

    const chitRef = doc(db, 'chits', chitId);
    const chitSnap = await getDoc(chitRef);
    const chitData = chitSnap.data();

    // Calculate financials
    const foremanCommission = chitData.totalValue * (chitData.commissionPercentage / 100);
    const totalDividend = winningBidObj.bidAmount - foremanCommission;
    const dividendPerMember = totalDividend / chitData.maxMembers;

    // Update Auction
    await updateDoc(auctionRef, {
      status: 'completed',
      winnerId: winningBidObj.userId,
      winningBid: winningBidObj.bidAmount,
      foremanCommission,
      dividendPerMember,
      completedAt: serverTimestamp()
    });

    // Update Winner's Membership
    const membershipRef = doc(db, 'memberships', `${chitId}_${winningBidObj.userId}`);
    await updateDoc(membershipRef, {
      hasWonAuction: true,
      wonMonth: auctionData.month
    });

    return true;
  } catch (error) {
    console.error("Error closing auction:", error);
    throw error;
  }
};
