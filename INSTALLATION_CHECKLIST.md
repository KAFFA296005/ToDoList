# Installation Checklist

Use this checklist to ensure everything is set up correctly.

## ✅ Pre-Installation

- [ ] Node.js 18+ installed (`node --version`)
- [ ] npm or yarn installed (`npm --version`)
- [ ] Git installed (optional) (`git --version`)
- [ ] Firebase account created
- [ ] Code editor installed (VS Code recommended)

---

## ✅ Firebase Setup

- [ ] Firebase project created
- [ ] **Authentication enabled:**
  - [ ] Go to Authentication section
  - [ ] Click "Get started"
  - [ ] Enable Email/Password sign-in method
- [ ] **Firestore Database created:**
  - [ ] Go to Firestore Database
  - [ ] Click "Create database"
  - [ ] Select production mode
  - [ ] Choose location
- [ ] **Security Rules configured:**
  - [ ] Go to Rules tab in Firestore
  - [ ] Copy rules from FIREBASE_SETUP.md
  - [ ] Click "Publish"
- [ ] **Firebase config obtained:**
  - [ ] Project Settings → Your apps
  - [ ] Register web app if not done
  - [ ] Copy configuration object

---

## ✅ Project Setup

- [ ] Dependencies installed (`npm install`)
- [ ] `.env` file created (`cp .env.example .env`)
- [ ] **Environment variables filled in `.env`:**
  - [ ] VITE_FIREBASE_API_KEY
  - [ ] VITE_FIREBASE_AUTH_DOMAIN
  - [ ] VITE_FIREBASE_PROJECT_ID
  - [ ] VITE_FIREBASE_STORAGE_BUCKET
  - [ ] VITE_FIREBASE_MESSAGING_SENDER_ID
  - [ ] VITE_FIREBASE_APP_ID
- [ ] No syntax errors in `.env` file
- [ ] All values without quotes

---

## ✅ Development Server

- [ ] Run `npm run dev`
- [ ] No errors in terminal
- [ ] Server running on http://localhost:5173
- [ ] Browser opens automatically or manually open the URL
- [ ] No console errors in browser

---

## ✅ Test Basic Features

### Registration
- [ ] Click "Register" link
- [ ] Fill in registration form
- [ ] Submit form
- [ ] No errors displayed
- [ ] Redirected to dashboard

### Login
- [ ] Logout
- [ ] Go to login page
- [ ] Enter credentials
- [ ] Successfully logged in
- [ ] Redirected to dashboard

### Dashboard
- [ ] Dashboard loads
- [ ] Statistics cards visible
- [ ] All cards show "0" or correct data
- [ ] Recent tasks section visible
- [ ] No console errors

### Create Task
- [ ] Click "New Task" button
- [ ] Modal opens
- [ ] All fields visible:
  - [ ] Title input
  - [ ] Description textarea
  - [ ] Category dropdown
  - [ ] Priority dropdown
  - [ ] Due date picker
- [ ] Form validation works
- [ ] Submit creates task
- [ ] Success toast shows
- [ ] Modal closes
- [ ] Task appears in list

### Task Management
- [ ] Task visible in Tasks page
- [ ] Can mark task complete
- [ ] Can undo complete
- [ ] Can edit task
- [ ] Can delete task
- [ ] All actions show toast notifications

### Filtering
- [ ] Search box works
- [ ] Status filter works
- [ ] Priority filter works
- [ ] Category filter works
- [ ] Filters combine correctly

### UI/UX
- [ ] Dark mode toggle works
- [ ] Theme persists on reload
- [ ] Animations are smooth
- [ ] Loading states show
- [ ] Empty states show
- [ ] Mobile responsive (test in DevTools)

---

## ✅ Firebase Verification

- [ ] Open Firebase Console
- [ ] **Check Authentication:**
  - [ ] Go to Authentication → Users
  - [ ] Your user appears in list
- [ ] **Check Firestore:**
  - [ ] Go to Firestore Database → Data
  - [ ] `tasks` collection exists
  - [ ] Task documents visible
  - [ ] userId field matches your user
- [ ] **Test Security Rules:**
  - [ ] Try accessing another user's task (should fail)
  - [ ] Logout and try accessing task (should fail)

---

## ✅ Build for Production

- [ ] Run `npm run build`
- [ ] Build completes without errors
- [ ] `dist` folder created
- [ ] Run `npm run preview`
- [ ] Preview works correctly
- [ ] No console errors in production build

---

## ✅ Deployment (Vercel)

### Initial Setup
- [ ] Code pushed to GitHub/GitLab/Bitbucket
- [ ] Vercel account created
- [ ] Vercel CLI installed (if using CLI)

### Deploy
- [ ] Project imported to Vercel
- [ ] Framework detected as "Vite"
- [ ] Build settings correct:
  - [ ] Build Command: `npm run build`
  - [ ] Output Directory: `dist`
- [ ] **Environment variables added:**
  - [ ] All VITE_FIREBASE_* variables
  - [ ] Selected all environments
- [ ] Deployment successful
- [ ] Site is live

### Post-Deployment
- [ ] Open deployed site
- [ ] Test registration
- [ ] Test login
- [ ] Test creating task
- [ ] **Update Firebase:**
  - [ ] Add Vercel domain to Firebase Authorized Domains
  - [ ] Authentication → Settings → Authorized domains
  - [ ] Add: `your-project.vercel.app`

---

## ✅ Final Verification

- [ ] All features work on localhost
- [ ] All features work on production
- [ ] No console errors
- [ ] Mobile responsive on real device
- [ ] Dark mode works
- [ ] Data persists
- [ ] Real-time updates work
- [ ] Security rules working (can't access other users' data)

---

## 🐛 Common Issues & Solutions

### Issue: "Firebase: Error (auth/invalid-api-key)"
**Solution:**
- Check `.env` file for typos
- Ensure no quotes around values
- Restart dev server: `npm run dev`

### Issue: "Module not found"
**Solution:**
- Delete `node_modules`
- Delete `package-lock.json`
- Run `npm install` again

### Issue: "Missing or insufficient permissions"
**Solution:**
- Check Firestore security rules
- Ensure you're logged in
- Verify userId in task documents

### Issue: Build fails on Vercel
**Solution:**
- Check all environment variables are set
- Verify variables start with `VITE_`
- Check build logs for specific error

### Issue: Firebase not updating
**Solution:**
- Check internet connection
- Verify Firebase config
- Check browser console for errors
- Check Firebase status page

---

## 📝 Notes

- Keep your `.env` file secure and never commit it
- Make regular backups of your Firestore data
- Monitor Firebase usage in the console
- Review security rules regularly
- Update dependencies periodically

---

## ✅ Installation Complete!

If all checkboxes are checked, congratulations! 🎉

Your TaskFlow application is fully set up and ready to use!

### What's Next?

1. **Customize** - Modify colors, add features
2. **Scale** - Add more functionality
3. **Monitor** - Watch Firebase usage
4. **Update** - Keep dependencies current
5. **Share** - Deploy and share with users

---

**Need Help?**

- Review README.md for detailed documentation
- Check FIREBASE_SETUP.md for Firebase issues
- See DEPLOYMENT.md for Vercel issues
- Read QUICK_START.md for quick reference

---

**Happy Task Managing! 🚀**
