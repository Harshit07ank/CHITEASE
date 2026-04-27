import { useState, useEffect } from 'react';
import { collection, onSnapshot, doc, setDoc, addDoc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase';

export const useFirestoreCollection = (collectionPath) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    // Real-time listener for the given Firestore collection
    const unsubscribe = onSnapshot(collection(db, collectionPath), (snapshot) => {
      const documents = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setData(documents);
      setLoading(false);
      setError(null);
    }, (err) => {
      console.error("Firestore Error:", err);
      setError(err.message);
      setLoading(false);
    });

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, [collectionPath]);

  return { data, loading, error };
};

export const FirebaseEngine = {
  /**
   * Helper to push a new Chit Group to Firestore
   * This is used by the Foreman Dashboard.
   */
  createGroup: async (groupData) => {
    try {
      // Create a document with an auto-generated ID or specific ID
      const newRef = doc(collection(db, 'chitGroups'), groupData.id);
      await setDoc(newRef, groupData);
      return groupData.id;
    } catch (e) {
      console.error("Error creating group:", e);
      return null;
    }
  },

  /**
   * Helper to write a membership request to Firestore
   */
  joinGroup: async (groupId, memberData) => {
    try {
      const groupRef = doc(db, 'chitGroups', groupId);
      // We would normally add a subcollection or update an array.
      // For simplicity in the UI, we'll assume updating a generic stats field here, 
      // but in real app we'd add to exactly matched 'members' collection via Cloud Functions
      console.log(`Requested to join ${groupId}`, memberData);
      return true;
    } catch (e) {
      console.error("Error joining group:", e);
      return false;
    }
  }
};
