import { db } from '../firebase';
import { 
  doc, 
  setDoc, 
  getDoc, 
  updateDoc, 
  collection, 
  query, 
  where, 
  getDocs,
  serverTimestamp
} from 'firebase/firestore';

/**
 * Creates a new user profile in Firestore.
 */
export const createUserProfile = async (uid, data) => {
  try {
    const userRef = doc(db, 'users', uid);
    const userSnap = await getDoc(userRef);
    
    // Only create if it doesn't already exist
    if (!userSnap.exists()) {
      // Generate a simple unique ID (e.g. CHT-4921)
      const chitId = `CHT-${Math.floor(1000 + Math.random() * 9000)}`;
      
      const newProfile = {
        uid,
        chitId,
        name: data.name || 'Anonymous',
        email: data.email || '',
        phone: data.phone || '',
        gender: data.gender || 'Not Specified',
        role: 'unassigned', // Will be set to 'member' or 'foreman' later
        status: 'active', // Default status, 'foreman' will be set to 'pending'
        isEmailVerified: !!data.isEmailVerified,
        isPhoneVerified: !!data.isPhoneVerified,
        isDemo: !!data.isDemo,
        createdAt: serverTimestamp()
      };
      
      await setDoc(userRef, newProfile);
      return newProfile;
    }
    return userSnap.data();
  } catch (error) {
    console.error("Error creating user profile:", error);
    throw error;
  }
};

/**
 * Gets a user profile by UID.
 */
export const getUserProfile = async (uid) => {
  try {
    const userRef = doc(db, 'users', uid);
    const userSnap = await getDoc(userRef);
    if (userSnap.exists()) {
      return userSnap.data();
    }
    return null;
  } catch (error) {
    console.error("Error getting user profile:", error);
    throw error;
  }
};

/**
 * Updates user role and status.
 */
export const updateUserRole = async (uid, role, status = 'active') => {
  try {
    const userRef = doc(db, 'users', uid);
    await updateDoc(userRef, { role, status });
  } catch (error) {
    console.error("Error updating user role:", error);
    throw error;
  }
};

/**
 * Gets all pending users (For Admin Panel).
 */
export const getPendingUsers = async () => {
  try {
    const usersRef = collection(db, 'users');
    const q = query(usersRef, where('status', '==', 'pending'));
    const querySnapshot = await getDocs(q);
    
    const pendingUsers = [];
    querySnapshot.forEach((doc) => {
      pendingUsers.push({ id: doc.id, ...doc.data() });
    });
    return pendingUsers;
  } catch (error) {
    console.error("Error getting pending users:", error);
    throw error;
  }
};

/**
 * Updates a user's verification status (Admin Action).
 */
export const updateUserStatus = async (uid, status) => {
  try {
    const userRef = doc(db, 'users', uid);
    await updateDoc(userRef, { status });
  } catch (error) {
    console.error("Error updating user status:", error);
    throw error;
  }
};
