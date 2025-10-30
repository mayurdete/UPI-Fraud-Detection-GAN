// Import Firebase modules
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { getFirestore, doc, getDoc, setDoc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBG_4LDtkdPm_s1OX80NeV1gt4FiaBg5kQ",
  authDomain: "upi-fraud-detection-6f038.firebaseapp.com",
  projectId: "upi-fraud-detection-6f038",
  storageBucket: "upi-fraud-detection-6f038.firebasestorage.app",
  messagingSenderId: "940622305856",
  appId: "1:940622305856:web:c588e9c645c61663e39da5",
  measurementId: "G-24WM386Z31"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth(app);
export const db = getFirestore(app);
