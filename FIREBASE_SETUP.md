# SimpleCal - Premium Features Setup

This app now includes Firebase authentication and a paywall system for the history feature. Here's how to set it up:

## Firebase Setup

### 1. Create a Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable Authentication and Firestore Database

### 2. Configure Firebase
1. Go to Project Settings > General
2. Add your app (iOS/Android)
3. Download the config file
4. Update `src/config/firebase.ts` with your actual config:

```typescript
const firebaseConfig = {
  apiKey: "your-actual-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-actual-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "your-actual-app-id"
};
```

### 3. Enable Authentication
1. Go to Authentication > Sign-in method
2. Enable Email/Password authentication

### 4. Set up Firestore Database
1. Go to Firestore Database
2. Create database in production mode
3. Set up security rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /foodEntries/{document} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
    }
  }
}
```

## Features Implemented

### 🔐 Authentication System
- **Login/Signup Screen**: Clean interface for user authentication
- **Firebase Auth**: Secure email/password authentication
- **Auto-login**: Users stay logged in across app sessions
- **Logout**: Easy logout functionality

### 💰 Paywall System
- **History Behind Paywall**: History page shows upgrade prompt
- **Premium Features**: Cloud sync, analytics, data export
- **Subscription UI**: Professional paywall screen
- **Free Trial**: 7-day free trial offer

### ☁️ Cloud Storage
- **Firebase Firestore**: Cloud database for food entries
- **User Data Isolation**: Each user's data is private
- **Sync Service**: Ready for cross-device synchronization
- **Offline Support**: Works with Firebase offline capabilities

## Payment Integration (TODO)

To complete the paywall, integrate with a payment provider:

### Option 1: RevenueCat (Recommended)
```bash
npm install react-native-purchases
```

### Option 2: Stripe
```bash
npm install @stripe/stripe-react-native
```

### Option 3: In-App Purchases
```bash
npm install react-native-iap
```

## Usage

### For Users
1. **Sign Up**: Create account with email/password
2. **Log Food**: Use simple input forms (no search required)
3. **View History**: Requires premium subscription
4. **Cloud Sync**: Data syncs across devices (premium)

### For Developers
1. **Authentication**: `useAuth()` hook provides user state
2. **Cloud Storage**: `cloudStorage.ts` handles Firebase operations
3. **Paywall**: History screen shows upgrade prompt
4. **Navigation**: Auth flow integrated into app navigation

## Next Steps

1. **Set up Firebase project** with your config
2. **Integrate payment provider** (RevenueCat recommended)
3. **Test authentication flow**
4. **Deploy to app stores**

## File Structure

```
src/
├── config/
│   └── firebase.ts          # Firebase configuration
├── hooks/
│   ├── useAuth.tsx          # Authentication context
│   ├── useCalorieGoal.tsx   # Calorie goals
│   └── useMacroGoals.tsx    # Macro goals
├── screens/
│   ├── AuthScreen.tsx       # Login/signup
│   ├── PaywallScreen.tsx    # Subscription screen
│   └── HistoryScreen.tsx    # Paywall-protected history
└── services/
    └── cloudStorage.ts      # Firebase operations
```

The app is now ready for premium features with Firebase authentication and paywall system!
