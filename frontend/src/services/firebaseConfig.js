// Alternative Firebase configuration to handle WebChannel errors
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore, enableNetwork, disableNetwork } from "firebase/firestore";

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyBiBgAVgffD1mtGBwP90MKBpTA-XWXJDuM",
  authDomain: "sign-in-c985b.firebaseapp.com",
  projectId: "sign-in-c985b",
  storageBucket: "sign-in-c985b.appspot.com",
  messagingSenderId: "604443497700",
  appId: "1:604443497700:web:0bf80c7b26c028553b88f1",
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// Initialize Auth
export const auth = getAuth(app);

// Initialize Firestore with aggressive error handling
let db;
let isFirestoreEnabled = true;

try {
  db = getFirestore(app);
  
  // Configure Firestore to handle WebChannel errors
  if (typeof window !== 'undefined') {
    console.log('Firestore initialized successfully');
    
    // Add global error handler for Firestore
    const originalConsoleError = console.error;
    console.error = (...args) => {
      const message = args.join(' ');
      if (message.includes('WebChannel') || message.includes('Firestore')) {
        console.warn('Firestore connection issue detected:', message);
        // Don't spam the console with these errors
        return;
      }
      originalConsoleError.apply(console, args);
    };
  }
} catch (error) {
  console.error('Firestore initialization error:', error);
  db = getFirestore(app);
}

// Function to temporarily disable Firestore operations
export const disableFirestore = async () => {
  try {
    await disableNetwork(db);
    isFirestoreEnabled = false;
    console.log('Firestore disabled due to connection issues');
  } catch (error) {
    console.warn('Could not disable Firestore:', error);
  }
};

// Function to re-enable Firestore operations
export const enableFirestore = async () => {
  try {
    await enableNetwork(db);
    isFirestoreEnabled = true;
    console.log('Firestore re-enabled');
  } catch (error) {
    console.warn('Could not enable Firestore:', error);
  }
};

// Check if Firestore is available
export const isFirestoreAvailable = () => isFirestoreEnabled;

export { db };

// Export app for other uses
export { app };
