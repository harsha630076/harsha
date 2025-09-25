// Firebase Configuration Fix for Cordova APK
// This ensures Firebase works properly in both web and APK environments

import { initializeApp, getApps, getApp } from 'firebase/app';
import { getDatabase, connectDatabaseEmulator } from 'firebase/database';

// Firebase configuration from environment variables
const firebaseConfig = {
  apiKey: "AIzaSyD30d8jK7cmuOjZozNlZBAq67McyaevK5o",
  authDomain: "ipolice-65eeb.firebaseapp.com",
  databaseURL: "https://ipolice-65eeb-default-rtdb.asia-southeast1.firebasedatabase.app/",
  projectId: "ipolice-65eeb",
  storageBucket: "ipolice-65eeb.firebasestorage.app",
  messagingSenderId: "232642608224",
  appId: "1:232642608224:web:cb42e788fc9850966f1705"
};

// Check if we're in a Cordova environment
const isCordovaEnvironment = (): boolean => {
  return !!(window as any).cordova || 
         !!(window as any).PhoneGap || 
         !!(window as any).phonegap ||
         location.protocol === 'file:';
};

// Initialize Firebase with proper error handling
let app: any;
let database: any;

export const initializeFirebaseForCordova = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    try {
      // Check if Firebase is already initialized
      if (getApps().length === 0) {
        app = initializeApp(firebaseConfig);
        console.log('Firebase initialized for Cordova APK');
      } else {
        app = getApp();
        console.log('Firebase already initialized');
      }

      // Initialize Realtime Database
      database = getDatabase(app);
      
      // For Cordova APK, ensure proper connection
      if (isCordovaEnvironment()) {
        console.log('Cordova environment detected - configuring Firebase for APK');
        
        // Wait for device ready if in Cordova
        if ((window as any).cordova) {
          document.addEventListener('deviceready', () => {
            console.log('Device ready - Firebase configured for Cordova');
            resolve();
          }, false);
        } else {
          resolve();
        }
      } else {
        console.log('Web environment - Firebase configured for browser');
        resolve();
      }
      
    } catch (error) {
      console.error('Firebase initialization failed:', error);
      reject(error);
    }
  });
};

// Export database instance
export { database };

// Initialize on module load
initializeFirebaseForCordova().catch(console.error);