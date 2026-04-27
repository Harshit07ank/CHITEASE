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
  updateDoc, 
  increment 
} from 'firebase/firestore';

/**
 * Creates a new Chit Fund (Foreman Action)
 */
export const createChitFund = async (foremanId, chitData) => {
  try {
    const chitRef = doc(collection(db, 'chits'));
    const newChit = {
      chitId: chitRef.id,
      foremanId,
      name: chitData.name,
      totalValue: Number(chitData.totalValue),
      durationMonths: Number(chitData.durationMonths),
      maxMembers: Number(chitData.maxMembers),
      currentMembers: 0,
      monthlyContribution: Number(chitData.totalValue) / Number(chitData.durationMonths),
      status: 'open', // open, active, completed
      currentMonth: 0,
      commissionPercentage: Number(chitData.commissionPercentage) || 5,
      createdAt: serverTimestamp(),
      startDate: null,
    };
    await setDoc(chitRef, newChit);
    return newChit;
  } catch (error) {
    console.error("Error creating chit fund:", error);
    throw error;
  }
};

/**
 * Gets all Chit Funds created by a specific Foreman
 */
export const getChitsByForeman = async (foremanId) => {
  try {
    const q = query(collection(db, 'chits'), where('foremanId', '==', foremanId));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("Error getting foreman chits:", error);
    throw error;
  }
};

/**
 * Gets all open Chit Funds available for Members to join
 */
export const getAvailableChits = async () => {
  try {
    const q = query(collection(db, 'chits'), where('status', '==', 'open'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("Error getting available chits:", error);
    throw error;
  }
};

/**
 * Enrolls a Member into a Chit Fund
 */
export const joinChitFund = async (chitId, userId) => {
  try {
    // 1. Verify chit is open and has space
    const chitRef = doc(db, 'chits', chitId);
    const chitSnap = await getDoc(chitRef);
    if (!chitSnap.exists()) throw new Error("Chit fund not found.");
    const chitData = chitSnap.data();
    if (chitData.status !== 'open') throw new Error("This chit fund is no longer open for enrollment.");
    if (chitData.currentMembers >= chitData.maxMembers) throw new Error("This chit fund is full.");

    // 2. Create membership document
    const membershipId = `${chitId}_${userId}`;
    const membershipRef = doc(db, 'memberships', membershipId);
    const membershipSnap = await getDoc(membershipRef);
    if (membershipSnap.exists()) throw new Error("You are already enrolled in this chit fund.");

    const newMembership = {
      membershipId,
      chitId,
      userId,
      status: 'active', // active, defaulted
      hasWonAuction: false,
      wonMonth: null,
      joinedAt: serverTimestamp()
    };
    await setDoc(membershipRef, newMembership);

    // 3. Increment currentMembers in chit
    const updatedMembers = chitData.currentMembers + 1;
    const updates = { currentMembers: increment(1) };
    
    // If full, automatically start the chit
    if (updatedMembers >= chitData.maxMembers) {
      updates.status = 'active';
      updates.startDate = serverTimestamp();
      updates.currentMonth = 1;
    }
    
    await updateDoc(chitRef, updates);
    return newMembership;
  } catch (error) {
    console.error("Error joining chit fund:", error);
    throw error;
  }
};

/**
 * Gets all active memberships for a specific user
 */
export const getUserMemberships = async (userId) => {
  try {
    const q = query(collection(db, 'memberships'), where('userId', '==', userId));
    const snapshot = await getDocs(q);
    
    // Fetch full chit details for each membership
    const memberships = await Promise.all(snapshot.docs.map(async (membershipDoc) => {
      const data = membershipDoc.data();
      const chitSnap = await getDoc(doc(db, 'chits', data.chitId));
      return {
        id: membershipDoc.id,
        ...data,
        chitDetails: chitSnap.exists() ? chitSnap.data() : null
      };
    }));
    return memberships;
  } catch (error) {
    console.error("Error getting user memberships:", error);
    throw error;
  }
};
