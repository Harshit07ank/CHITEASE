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
} from 'firebase/firestore';

/**
 * Records a payment made by a member (or payout received)
 */
export const recordTransaction = async (userId, chitId, type, amount, monthIndex, status = 'completed') => {
  try {
    const txRef = doc(collection(db, 'transactions'));
    const newTx = {
      txId: txRef.id,
      userId,
      chitId,
      type, // 'payment', 'payout', 'fee'
      amount: Number(amount),
      month: monthIndex,
      status,
      timestamp: serverTimestamp()
    };
    await setDoc(txRef, newTx);
    return newTx;
  } catch (error) {
    console.error("Error recording transaction:", error);
    throw error;
  }
};

/**
 * Gets all transactions for a specific user
 */
export const getUserLedger = async (userId) => {
  try {
    const q = query(collection(db, 'transactions'), where('userId', '==', userId));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })).sort((a, b) => b.timestamp - a.timestamp);
  } catch (error) {
    console.error("Error getting user ledger:", error);
    throw error;
  }
};

/**
 * Calculates aggregate financial metrics for a Member
 */
export const getMemberFinancials = async (userId) => {
  try {
    const ledger = await getUserLedger(userId);
    
    let totalPaid = 0;
    let prizeWon = 0;
    
    ledger.forEach(tx => {
      if (tx.status === 'completed') {
        if (tx.type === 'payment') totalPaid += tx.amount;
        if (tx.type === 'payout') prizeWon += tx.amount;
      }
    });

    // To calculate dividend earned, we'd need to look at completed auctions for chits the user is in.
    // This is a simplified fetch; in a fully optimized backend, you'd calculate and cache this via Cloud Functions.
    const membershipsSnap = await getDocs(query(collection(db, 'memberships'), where('userId', '==', userId)));
    let dividendEarned = 0;
    
    for (const memberDoc of membershipsSnap.docs) {
      const chitId = memberDoc.data().chitId;
      const auctionsSnap = await getDocs(query(collection(db, 'auctions'), where('chitId', '==', chitId), where('status', '==', 'completed')));
      auctionsSnap.forEach(auction => {
        dividendEarned += (auction.data().dividendPerMember || 0);
      });
    }

    return {
      totalPaid,
      prizeWon,
      dividendEarned,
      netPosition: totalPaid + dividendEarned // Simple net position formula
    };
  } catch (error) {
    console.error("Error calculating financials:", error);
    throw error;
  }
};

/**
 * Gets the total assets managed by a Foreman
 */
export const getForemanFinancials = async (foremanId) => {
  try {
    const chitsSnap = await getDocs(query(collection(db, 'chits'), where('foremanId', '==', foremanId)));
    
    let totalManaged = 0;
    let totalMembers = 0;
    let activeGroups = 0;

    chitsSnap.forEach(doc => {
      const data = doc.data();
      if (data.status === 'active' || data.status === 'open') {
         totalManaged += data.totalValue;
         totalMembers += data.currentMembers;
         activeGroups++;
      }
    });

    return {
      totalManaged,
      totalMembers,
      activeGroups
    };
  } catch (error) {
    console.error("Error calculating foreman financials:", error);
    throw error;
  }
};
