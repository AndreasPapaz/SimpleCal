import { initializeApp, FirebaseApp, getApps } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';
import 'firebase/auth';
import 'firebase/firestore';

// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyB6ZOKhvdcVOEnG7Ik6Uw34USDzHCA6pw0",
    authDomain: "simplecal-5b63e.firebaseapp.com",
    projectId: "simplecal-5b63e",
    storageBucket: "simplecal-5b63e.firebasestorage.app",
    messagingSenderId: "553409086883",
    appId: "1:553409086883:web:ccea1f24186edb1c32c616",
    measurementId: "G-6H53FSKZFR"
};

// Initialize Firebase with error handling
let app: FirebaseApp | null = null;
let authInstance: Auth | null = null;
let dbInstance: Firestore | null = null;

try {
    if (getApps().length === 0) {
        app = initializeApp(firebaseConfig);
    } else {
        app = getApps()[0];
    }
    
    authInstance = getAuth(app);
    dbInstance = getFirestore(app);
} catch (error) {
    console.error('Firebase initialization failed:', error);
}

// Export with fallback
export const auth = authInstance as Auth;
export const db = dbInstance as Firestore;
export default app;
