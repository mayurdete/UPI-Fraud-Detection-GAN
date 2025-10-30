# Firebase Setup Guide for SafePayAI

## 🔥 Firebase Configuration Complete

Your Firebase project has been successfully configured with the following details:

### Project Details
- **Project ID**: upi-fraud-detection-6f038
- **Auth Domain**: upi-fraud-detection-6f038.firebaseapp.com
- **Storage Bucket**: upi-fraud-detection-6f038.firebasestorage.app

## 📋 Setup Steps

### 1. Firebase Console Configuration

1. **Go to Firebase Console**: https://console.firebase.google.com/
2. **Select your project**: upi-fraud-detection-6f038
3. **Enable Authentication**:
   - Go to Authentication → Sign-in method
   - Enable Google provider
   - Add your domain to authorized domains

4. **Configure Firestore Database**:
   - Go to Firestore Database
   - Create database in production mode
   - Deploy the security rules (see firestore.rules file)

### 2. Security Rules Deployment

Deploy the security rules to your Firestore database:

```bash
# Install Firebase CLI if not already installed
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize Firebase in your project
firebase init firestore

# Deploy the rules
firebase deploy --only firestore:rules
```

### 3. Database Structure

Your Firestore database should have the following collections:

#### Users Collection (`/users/{userId}`)
```json
{
  "displayName": "User Name",
  "email": "user@example.com",
  "upiId": "user1234@yesbank",
  "createdAt": "timestamp",
  "photoURL": "profile_image_url"
}
```

#### Transactions Collection (`/transactions/{transactionId}`)
```json
{
  "amount": 1000,
  "recipientUPI": "recipient@bank",
  "senderUPI": "sender@bank",
  "remarks": "Payment for services",
  "createdAt": "timestamp",
  "status": "Completed",
  "type": "outgoing"
}
```

#### Fraud Database Collection (`/fraud_database/{document}`)
```json
{
  "upiId": "suspicious@bank",
  "fraudScore": 0.95,
  "reason": "Multiple fraud complaints",
  "flaggedAt": "timestamp"
}
```

## 🔐 Security Rules

The security rules have been configured to:

- ✅ Allow users to read/write their own user documents
- ✅ Allow users to read all transactions but only write their own
- ✅ Allow read-only access to fraud database
- ✅ Require authentication for all operations

## 🚀 Testing the Connection

### 1. Start the Development Server

```bash
cd fraudAI_Frontend_React
npm install
npm run dev
```

### 2. Test Authentication

1. Open the application in your browser
2. Click on "Sign In with Google"
3. Complete the Google authentication flow
4. Verify that user data is created in Firestore

### 3. Test Transaction Creation

1. Navigate to the send money page
2. Enter transaction details
3. Verify that transactions are saved to Firestore

## 🛠️ Troubleshooting

### Common Issues:

1. **Authentication not working**:
   - Check if Google provider is enabled in Firebase Console
   - Verify authorized domains include your localhost

2. **Database permission denied**:
   - Ensure security rules are deployed
   - Check if user is authenticated

3. **CORS errors**:
   - Verify Firebase configuration is correct
   - Check if all required services are enabled

## 📱 Next Steps

1. **Deploy Security Rules**: Use Firebase CLI to deploy the rules
2. **Test Authentication**: Verify Google Sign-In works
3. **Test Database Operations**: Create and read transactions
4. **Configure Analytics**: Set up Firebase Analytics if needed

## 🔧 Environment Variables (Optional)

If you prefer using environment variables, create a `.env` file in the frontend directory:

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
  measurementId: process.env.REACT_APP_FIREBASE_MEASUREMENT_ID,
};
```

Your Firebase integration is now ready! 🎉



