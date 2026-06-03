# Quick Start Guide - TaskFlow

Get your TaskFlow application up and running in 10 minutes!

## ⚡ Quick Setup

### 1. Install Dependencies (2 minutes)

```bash
npm install
```

### 2. Firebase Setup (5 minutes)

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable **Email/Password Authentication**:
   - Authentication → Sign-in method → Email/Password → Enable
4. Create **Firestore Database**:
   - Firestore Database → Create database → Production mode
5. **Security Rules** - Go to Rules tab and paste:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /tasks/{taskId} {
      allow read, write: if request.auth != null && 
                           request.auth.uid == resource.data.userId;
      allow create: if request.auth != null && 
                      request.auth.uid == request.resource.data.userId;
    }
  }
}
```

6. Get your **Firebase Config**:
   - Project Settings → Your apps → Web app → Config

### 3. Environment Variables (1 minute)

Create `.env` file:

```bash
cp .env.example .env
```

Fill in your Firebase credentials:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abc123
```

### 4. Run the App (1 minute)

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## 🎯 First Steps After Setup

1. **Register** a new account
2. **Create** your first task
3. **Explore** the dashboard
4. **Try** dark mode toggle
5. **Filter** tasks by category/priority

---

## 📱 Features to Try

- ✅ Create tasks with title, description, category, priority, and due date
- ✅ Mark tasks as complete/incomplete
- ✅ Edit existing tasks
- ✅ Delete tasks
- ✅ Search tasks instantly
- ✅ Filter by status, priority, and category
- ✅ View dashboard statistics
- ✅ Toggle dark/light mode

---

## 🚀 Deploy to Vercel (5 minutes)

### Quick Deploy:

1. Push code to GitHub
2. Go to [Vercel](https://vercel.com/new)
3. Import repository
4. Add environment variables (same as `.env`)
5. Deploy!

### CLI Deploy:

```bash
npm install -g vercel
vercel login
vercel
```

**Don't forget:** Add your Vercel domain to Firebase Authorized Domains!

---

## 🐛 Common Issues

### "Firebase: Error (auth/invalid-api-key)"
- Check your `.env` file
- Restart dev server: `npm run dev`

### "Missing or insufficient permissions"
- Check Firestore security rules
- Make sure you're logged in

### "Module not found"
- Delete `node_modules` and run `npm install` again

### Build fails on Vercel
- Check environment variables are set
- Ensure all variables start with `VITE_`

---

## 📚 Documentation

- [Full README](./README.md) - Complete documentation
- [Firebase Setup](./FIREBASE_SETUP.md) - Detailed Firebase configuration
- [Deployment Guide](./DEPLOYMENT.md) - Complete Vercel deployment guide

---

## 🎨 Project Structure

```
src/
├── components/     # UI components
├── pages/         # Route pages
├── hooks/         # Custom hooks
├── contexts/      # React contexts
├── services/      # Business logic
├── layouts/       # Layout components
├── routes/        # Routing config
├── lib/           # External configs
├── utils/         # Utilities
└── types/         # TypeScript types
```

---

## 💡 Tips

- **Dark Mode:** Click moon/sun icon in navbar
- **Mobile View:** Fully responsive, try it on your phone
- **Keyboard:** Use Tab to navigate forms quickly
- **Categories:** Type any category name to create a custom one
- **Due Dates:** Shows "Overdue" in red if past due date

---

## 🎓 Learn More

- [React 19 Docs](https://react.dev/)
- [Firebase Docs](https://firebase.google.com/docs)
- [Vite Docs](https://vitejs.dev/)
- [TailwindCSS Docs](https://tailwindcss.com/)
- [TypeScript Docs](https://www.typescriptlang.org/)

---

## 🤝 Need Help?

1. Check the documentation files
2. Review Firebase Console for errors
3. Check browser console for errors
4. Verify all environment variables are set

---

**Happy Task Managing! 🎉**
