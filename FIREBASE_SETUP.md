# Firebase Configuration Guide

This guide will walk you through setting up Firebase for the TaskFlow application.

## Prerequisites

- A Google account
- Access to [Firebase Console](https://console.firebase.google.com/)

## Step-by-Step Setup

### 1. Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" or "Create a project"
3. Enter project name: `taskflow` (or your preferred name)
4. (Optional) Enable Google Analytics
5. Click "Create project"
6. Wait for the project to be created

### 2. Register Your Web App

1. In the Firebase Console, go to Project Overview
2. Click the Web icon (`</>`) to add Firebase to your web app
3. Register app:
   - App nickname: `TaskFlow Web`
   - Check "Also set up Firebase Hosting" (optional)
4. Click "Register app"
5. Copy the Firebase configuration object (you'll need this later)

### 3. Enable Authentication

1. In the left sidebar, click "Authentication"
2. Click "Get started"
3. Go to the "Sign-in method" tab
4. Enable "Email/Password":
   - Click "Email/Password"
   - Toggle "Enable"
   - Click "Save"

### 4. Create Firestore Database

1. In the left sidebar, click "Firestore Database"
2. Click "Create database"
3. Choose production mode (we'll set up rules next)
4. Select a location (choose closest to your users)
5. Click "Enable"

### 5. Configure Firestore Security Rules

1. In Firestore Database, go to the "Rules" tab
2. Replace the default rules with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Helper function to check if user is authenticated
    function isAuthenticated() {
      return request.auth != null;
    }
    
    // Helper function to check if user owns the document
    function isOwner(userId) {
      return isAuthenticated() && request.auth.uid == userId;
    }
    
    // Tasks collection rules
    match /tasks/{taskId} {
      // Allow reading only user's own tasks
      allow read: if isAuthenticated() && 
                     resource.data.userId == request.auth.uid;
      
      // Allow creating tasks only with authenticated user's ID
      allow create: if isAuthenticated() && 
                      request.resource.data.userId == request.auth.uid;
      
      // Allow updating only user's own tasks
      allow update: if isAuthenticated() && 
                      resource.data.userId == request.auth.uid;
      
      // Allow deleting only user's own tasks
      allow delete: if isAuthenticated() && 
                      resource.data.userId == request.auth.uid;
    }
  }
}
```

3. Click "Publish"

### 6. Set Up Firestore Indexes (Optional but Recommended)

For better query performance, create composite indexes:

1. Go to Firestore Database → Indexes tab
2. Click "Add Index"
3. Create these indexes:

**Index 1: User ID + Status + Created At**
- Collection: `tasks`
- Fields:
  - `userId` (Ascending)
  - `status` (Ascending)
  - `createdAt` (Descending)
- Query scope: Collection

**Index 2: User ID + Priority + Created At**
- Collection: `tasks`
- Fields:
  - `userId` (Ascending)
  - `priority` (Ascending)
  - `createdAt` (Descending)
- Query scope: Collection

**Index 3: User ID + Category + Created At**
- Collection: `tasks`
- Fields:
  - `userId` (Ascending)
  - `category` (Ascending)
  - `createdAt` (Descending)
- Query scope: Collection

> **Note:** Firebase will automatically suggest creating indexes when you run queries that need them. You can create them on-demand.

### 7. Configure Authorized Domains

1. Go to Authentication → Settings
2. Scroll to "Authorized domains"
3. Add your domains:
   - `localhost` (already included)
   - Your production domain (e.g., `taskflow.vercel.app`)
   - Any staging domains

### 8. Get Your Configuration

From the Firebase Console:

1. Go to Project Settings (gear icon)
2. Scroll down to "Your apps"
3. Find your web app
4. Copy the configuration object

It should look like this:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef123456"
};
```

### 9. Add Configuration to Your App

1. Create a `.env` file in the root of your project (copy from `.env.example`)
2. Add your Firebase configuration:

```env
VITE_FIREBASE_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
VITE_FIREBASE_APP_ID=1:123456789012:web:abcdef123456
```

3. **Important:** Never commit `.env` file to version control!

## Testing Your Setup

1. Start your development server: `npm run dev`
2. Go to `http://localhost:5173`
3. Try registering a new account
4. Try creating a task
5. Check Firebase Console:
   - Authentication → Users (should see your user)
   - Firestore Database → Data (should see tasks collection)

## Troubleshooting

### Error: "Missing or insufficient permissions"
- Check Firestore security rules
- Make sure you're authenticated
- Verify the userId matches in the task document

### Error: "Firebase: Error (auth/popup-blocked)"
- Check if popups are blocked in your browser
- Try using redirect-based authentication

### Error: "Firebase: API key not valid"
- Double-check your `.env` file
- Make sure all environment variables are prefixed with `VITE_`
- Restart your development server after changing `.env`

### Error: "Firebase: The collection does not exist"
- Collections are created automatically when you add the first document
- Try creating a task, the collection will be created automatically

## Production Considerations

### 1. Environment Variables in Vercel

When deploying to Vercel:
1. Go to your project settings
2. Navigate to "Environment Variables"
3. Add all `VITE_FIREBASE_*` variables
4. Make sure they're available for Production, Preview, and Development

### 2. Update Authorized Domains

After deploying:
1. Go to Firebase Console → Authentication → Settings
2. Add your production domain to "Authorized domains"

### 3. Consider Firebase Emulator (Optional)

For local development without using production Firebase:

```bash
npm install -g firebase-tools
firebase login
firebase init emulators
firebase emulators:start
```

## Security Best Practices

1. ✅ Never expose Firebase API keys in client code (use environment variables)
2. ✅ Always use Firestore security rules
3. ✅ Validate data on both client and server
4. ✅ Use the principle of least privilege
5. ✅ Monitor Firebase usage in the console
6. ✅ Set up billing alerts
7. ✅ Review security rules regularly
8. ✅ Enable Firebase App Check (advanced)

## Next Steps

- Set up Firebase Analytics (optional)
- Configure Firebase Performance Monitoring (optional)
- Set up Cloud Functions for backend logic (optional)
- Enable Firebase Cloud Messaging for notifications (optional)

## Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [Firestore Security Rules](https://firebase.google.com/docs/firestore/security/get-started)
- [Firebase Authentication](https://firebase.google.com/docs/auth)
- [Firebase Pricing](https://firebase.google.com/pricing)

## Support

If you encounter issues:
1. Check the [Firebase Status Dashboard](https://status.firebase.google.com/)
2. Review [Firebase Documentation](https://firebase.google.com/docs)
3. Ask on [Stack Overflow](https://stackoverflow.com/questions/tagged/firebase)
4. Check [Firebase GitHub](https://github.com/firebase)
