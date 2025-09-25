import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';

// Clean database URL to ensure it points to root
const cleanDatabaseUrl = (url: string) => {
  if (!url) return url;
  // Remove any path after .firebaseio.com or .europe-west1.firebasedatabase.app
  const match = url.match(/(https:\/\/.*?(?:firebaseio\.com|firebasedatabase\.app))/);
  return match ? match[1] : url;
};

// Check if we're in browser environment
const isBrowser = typeof window !== 'undefined';

const databaseUrl = process.env.FIREBASE_DATABASE_URL ||
  (isBrowser && (window as any).import?.meta?.env?.VITE_FIREBASE_DATABASE_URL) ||
  "https://ipolice-65eeb-default-rtdb.asia-southeast1.firebasedatabase.app/";

const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY ||
    (isBrowser && (window as any).import?.meta?.env?.VITE_FIREBASE_API_KEY) ||
    "AIzaSyD30d8jK7cmuOjZozNlZBAq67McyaevK5o",
  authDomain: process.env.FIREBASE_AUTH_DOMAIN ||
    (isBrowser && (window as any).import?.meta?.env?.VITE_FIREBASE_AUTH_DOMAIN) ||
    "ipolice-65eeb.firebaseapp.com",
  databaseURL: cleanDatabaseUrl(databaseUrl),
  projectId: process.env.FIREBASE_PROJECT_ID ||
    (isBrowser && (window as any).import?.meta?.env?.VITE_FIREBASE_PROJECT_ID) ||
    "ipolice-65eeb",
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET ||
    (isBrowser && (window as any).import?.meta?.env?.VITE_FIREBASE_STORAGE_BUCKET) ||
    "ipolice-65eeb.firebasestorage.app",
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID ||
    (isBrowser && (window as any).import?.meta?.env?.VITE_FIREBASE_MESSAGING_SENDER_ID) ||
    "232642608224",
  appId: process.env.FIREBASE_APP_ID ||
    (isBrowser && (window as any).import?.meta?.env?.VITE_FIREBASE_APP_ID) ||
    "1:232642608224:web:cb42e788fc9850966f1705"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Realtime Database and get a reference to the service
export const database = getDatabase(app);
export default app;