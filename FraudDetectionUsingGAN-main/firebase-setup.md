# Firebase Setup Guide for SafePayAI

## 1. Firebase Project Configuration

Your Firebase project is already configured with the following details:
- **Project ID**: upi-fraud-detection-6f038
- **Auth Domain**: upi-fraud-detection-6f038.firebaseapp.com
- **Storage Bucket**: upi-fraud-detection-6f038.firebasestorage.app

## 2. Firestore Security Rules

The security rules have been configured in `firestore.rules` with the following enhanced permissions:

### Users Collection (`/users/{userId}`)
- **Create**: Users can only create their own user document
- **Read**: Users can only read their own user document
- **Update/Delete**: Users can only modify their own user document
- **Authentication**: Required for all operations

### Transactions Collection (`/transactions/{txnId}`)
- **Create**: Users can create transactions only where `senderUPI` matches their own UPI ID
- **Read**: Users can only read transactions where they are the sender
- **Update**: Users can update transactions only if they remain the sender (prevents UPI ID spoofing)
- **Delete**: Disabled for financial audit trail (fintech best practice)
- **Security**: Uses `callerUpi()` helper function to fetch user's UPI ID from their profile

### Key Security Features
- **UPI ID Validation**: Transactions are validated against the user's stored UPI ID
- **Audit Trail**: Transaction deletion is disabled to maintain financial records
- **Spoofing Prevention**: Update operations prevent changing sender UPI ID
- **Default Deny**: All other collections are denied by default

## 3. Database Collections Structure

### Users Collection (`/users/{userId}`)
```json
{
  "displayName": "User Name",
  "email": "user@example.com",
  "upiId": "user1234@yesbank",
  "createdAt": "timestamp",
  "lastLogin": "timestamp",
  "profilePicture": "url"
}
```

### Transactions Collection (`/transactions/{transactionId}`)
```json
{
  "amount": 1000,
  "recipientUPI": "recipient@bank",
  "senderUPI": "sender@bank",
  "remarks": "Payment for services",
  "createdAt": "timestamp",
  "status": "Completed",
  "type": "outgoing",
  "fraudStatus": "Not Fraud"
}
```

### Fraud Database (`/fraud_database/{fraudId}`)
```json
{
  "upiId": "fraudulent@bank",
  "fraudType": "Suspicious Activity",
  "reportedAt": "timestamp",
  "severity": "High",
  "description": "Fraud description"
}
```

## 4. Setting up Firebase in Firebase Console

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: `upi-fraud-detection-6f038`
3. Navigate to Firestore Database
4. Click "Create database"
5. Choose "Start in test mode" (we'll update rules later)
6. Select a location for your database
7. Go to Rules tab and paste the contents of `firestore.rules`

## 5. Authentication Setup

1. In Firebase Console, go to Authentication
2. Click "Get started"
3. Go to "Sign-in method" tab
4. Enable "Google" provider
5. Add your domain to authorized domains if needed

## 6. Testing the Connection

Run the React application and test:
1. Google Sign-In functionality
2. User profile creation
3. Transaction creation and retrieval
4. Dashboard data loading

## 7. Environment Variables (Optional)

If you want to use environment variables instead of hardcoded config, create a `.env.local` file:

```env
REACT_APP_FIREBASE_API_KEY=AIzaSyBG_4LDtkdPm_s1OX80NeV1gt4FiaBg5kQ
REACT_APP_FIREBASE_AUTH_DOMAIN=upi-fraud-detection-6f038.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=upi-fraud-detection-6f038
REACT_APP_FIREBASE_STORAGE_BUCKET=upi-fraud-detection-6f038.firebasestorage.app
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=940622305856
REACT_APP_FIREBASE_APP_ID=1:940622305856:web:c588e9c645c61663e39da5
REACT_APP_FIREBASE_MEASUREMENT_ID=G-24WM386Z31
```

Then update `firebase.js` to use environment variables:

```javascript
const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_FIREBASE_APP_ID,
  measurementId: process.env.REACT_APP_FIREBASE_MEASUREMENT_ID
};
```
