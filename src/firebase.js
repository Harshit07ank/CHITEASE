// src/firebase.js
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getDatabase } from 'firebase/database';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyDHswOZVBwAN8fs70EM4_v5Ww6jUwM544o",
  authDomain: "chitease-fc53a.firebaseapp.com",
  databaseURL: "https://chitease-fc53a-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "chitease-fc53a",
  storageBucket: "chitease-fc53a.firebasestorage.app",
  messagingSenderId: "794539615761",
  appId: "1:794539615761:web:b103c1e8b54eaa111f33b0",
  measurementId: "G-F9CQHCH6MK"
};

// Initialize Firebase Application
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore (Persistent Data)
export const db = getFirestore(app);

// Initialize Realtime Database (Live Auction Synchronizer)
export const rtdb = getDatabase(app);

// Initialize Firebase Authentication
export const auth = getAuth(app);
