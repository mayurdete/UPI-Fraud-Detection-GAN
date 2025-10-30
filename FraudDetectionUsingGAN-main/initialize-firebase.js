// Firebase Database Initialization Script
// Run this script to set up initial data in your Firestore database

import { initializeApp } from "firebase/app";
import { getFirestore, collection, doc, setDoc, addDoc } from "firebase/firestore";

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
const db = getFirestore(app);

// Sample fraud database entries
const fraudDatabaseEntries = [
  {
    upiId: "fraud123@bank",
    fraudType: "Suspicious Activity",
    reportedAt: new Date(),
    severity: "High",
    description: "Multiple failed transaction attempts",
    status: "Active"
  },
  {
    upiId: "scammer456@bank",
    fraudType: "Phishing",
    reportedAt: new Date(),
    severity: "Critical",
    description: "Known phishing UPI ID",
    status: "Active"
  },
  {
    upiId: "fake789@bank",
    fraudType: "Identity Theft",
    reportedAt: new Date(),
    severity: "High",
    description: "Impersonation and identity theft",
    status: "Active"
  }
];

// Sample transaction data
const sampleTransactions = [
  {
    amount: 500,
    recipientUPI: "merchant@bank",
    senderUPI: "user1234@yesbank",
    remarks: "Payment for groceries",
    createdAt: new Date(),
    status: "Completed",
    type: "outgoing",
    fraudStatus: "Not Fraud"
  },
  {
    amount: 1200,
    recipientUPI: "service@bank",
    senderUPI: "user1234@yesbank",
    remarks: "Utility bill payment",
    createdAt: new Date(),
    status: "Completed",
    type: "outgoing",
    fraudStatus: "Not Fraud"
  }
];

async function initializeDatabase() {
  try {
    console.log("Initializing Firebase database...");

    // Add fraud database entries
    console.log("Adding fraud database entries...");
    for (const fraudEntry of fraudDatabaseEntries) {
      await addDoc(collection(db, "fraud_database"), fraudEntry);
      console.log(`Added fraud entry: ${fraudEntry.upiId}`);
    }

    // Add sample transactions
    console.log("Adding sample transactions...");
    for (const transaction of sampleTransactions) {
      await addDoc(collection(db, "transactions"), transaction);
      console.log(`Added transaction: ${transaction.amount} to ${transaction.recipientUPI}`);
    }

    console.log("Database initialization completed successfully!");
    console.log("You can now run your React application and test the Firebase connection.");

  } catch (error) {
    console.error("Error initializing database:", error);
  }
}

// Run the initialization
initializeDatabase();
