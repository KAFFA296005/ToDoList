# Deployment Guide - Vercel

This guide covers deploying TaskFlow to Vercel, including environment variable configuration and best practices.

## Prerequisites

- A [Vercel account](https://vercel.com/signup)
- Your code in a Git repository (GitHub, GitLab, or Bitbucket)
- Firebase project configured (see FIREBASE_SETUP.md)

## Deployment Methods

### Method 1: Deploy via Vercel Dashboard (Recommended for Beginners)

#### Step 1: Push to Git Repository

1. Initialize git (if not already done):
```bash
git init
git add .
git commit -m "Initial commit"
```

2. Create a repository on GitHub/GitLab/Bitbucket

3. Push your code:
```bash
git remote add origin <your-repository-url>
git branch -M main
git push -u origin main
```

#### Step 2: Import to Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "Add New..." → "Project"
3. Import your Git repository
4. Configure your project:

**Project Settings:**
- Framework Preset: `Vite`
- Root Directory: `./` (leave as default)
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`

#### Step 3: Add Environment Variables

In the "Environment Variables" section, add:

```
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

**Important:** 
- Select all environments (Production, Preview, Development)
- Do NOT wrap values in quotes

#### Step 4: Deploy

1. Click "Deploy"
2. Wait for the build to complete (usually 1-2 minutes)
3. Your app will be live at `https://your-project.vercel.app`

---

### Method 2: Deploy via Vercel CLI (Recommended for Developers)

#### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

#### Step 2: Login to Vercel

```bash
vercel login
```

#### Step 3: Deploy

From your project directory:

```bash
vercel
```

Follow the prompts:
- Set up and deploy? `Y`
- Which scope? Select your account
- Link to existing project? `N` (for first deployment)
- What's your project's name? `taskflow` (or your preferred name)
- In which directory is your code located? `./`
- Want to modify settings? `N`

#### Step 4: Add Environment Variables

```bash
vercel env add VITE_FIREBASE_API_KEY
# Paste your value when prompted
# Select all environments (Production, Preview, Development)

vercel env add VITE_FIREBASE_AUTH_DOMAIN
vercel env add VITE_FIREBASE_PROJECT_ID
vercel env add VITE_FIREBASE_STORAGE_BUCKET
vercel env add VITE_FIREBASE_MESSAGING_SENDER_ID
vercel env add VITE_FIREBASE_APP_ID
```

#### Step 5: Redeploy with Environment Variables

```bash
vercel --prod
```

---

## Post-Deployment Configuration

### 1. Update Firebase Authorized Domains

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Go to Authentication → Settings → Authorized domains
4. Add your Vercel domain:
   - `your-project.vercel.app`
   - Any custom domains you've configured

### 2. Configure Custom Domain (Optional)

#### In Vercel:
1. Go to your project settings
2. Click "Domains"
3. Add your custom domain
4. Follow the DNS configuration instructions

#### In Firebase:
1. Add your custom domain to Authorized domains
2. Update CORS settings if needed

### 3. Set Up Preview Deployments

Vercel automatically creates preview deployments for:
- Every push to non-production branches
- Every pull request

Each preview gets a unique URL like:
`https://taskflow-git-feature-branch.vercel.app`

**Important:** Don't forget to add preview domains to Firebase authorized domains, or use a wildcard pattern like `*.vercel.app`

---

## Environment Variables Management

### View Current Variables

```bash
vercel env ls
```

### Pull Environment Variables Locally

```bash
vercel env pull .env.local
```

### Remove Environment Variable

```bash
vercel env rm VARIABLE_NAME
```

---

## Continuous Deployment

Vercel automatically deploys:
- **Production:** When you push to `main` branch
- **Preview:** When you push to any other branch or create a PR

### Disable Auto-Deployment (if needed)

1. Go to Project Settings
2. Git → Deploy Hooks
3. Toggle off "Production Branch" or "Preview Branches"

---

## Build Optimization

### 1. Create `vercel.json` (Optional)

```json
{
  "buildCommand": "npm run build",
  "devCommand": "npm run dev",
  "installCommand": "npm install",
  "framework": "vite",
  "outputDirectory": "dist"
}
```

### 2. Optimize Build Performance

In `vite.config.ts`, add build optimizations:

```typescript
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'firebase-vendor': ['firebase/app', 'firebase/auth', 'firebase/firestore'],
        },
      },
    },
  },
});
```

---

## Monitoring & Debugging

### View Deployment Logs

#### Via Dashboard:
1. Go to your project
2. Click on a deployment
3. View the "Building" and "Functions" logs

#### Via CLI:
```bash
vercel logs <deployment-url>
```

### Common Build Errors

#### Error: "Build failed"
- Check build logs for specific errors
- Ensure all dependencies are in `package.json`
- Verify TypeScript types are correct

#### Error: "Environment variable not found"
- Double-check environment variable names
- Ensure they're prefixed with `VITE_`
- Redeploy after adding variables

#### Error: "Module not found"
- Check import paths
- Ensure path aliases are configured correctly in `tsconfig.json` and `vite.config.ts`

---

## Performance Optimization

### 1. Enable Vercel Analytics (Optional)

```bash
npm install @vercel/analytics
```

In `src/main.tsx`:
```typescript
import { inject } from '@vercel/analytics';
inject();
```

### 2. Add Web Vitals Monitoring (Optional)

```bash
npm install web-vitals
```

### 3. Configure Caching Headers

Create or update `vercel.json`:

```json
{
  "headers": [
    {
      "source": "/assets/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    }
  ]
}
```

---

## Security Best Practices

1. ✅ Never commit `.env` files
2. ✅ Use environment variables for all secrets
3. ✅ Enable "Automatically expose System Environment Variables" in Vercel
4. ✅ Review deployment logs for exposed secrets
5. ✅ Use Vercel's built-in DDoS protection
6. ✅ Enable "Protection Bypass for Automation" if needed
7. ✅ Set up Vercel Authentication for preview deployments (optional)

---

## Rollback & Version Control

### Rollback to Previous Deployment

#### Via Dashboard:
1. Go to Deployments
2. Find the working deployment
3. Click "..." → "Promote to Production"

#### Via CLI:
```bash
vercel rollback
```

### Pin to Specific Deployment

```bash
vercel alias <deployment-url> production
```

---

## Troubleshooting

### Build Succeeds but App Shows Error

1. Check browser console for errors
2. Verify environment variables are set correctly
3. Check Firebase configuration
4. Review Firestore security rules

### App Works Locally but Fails in Production

1. Check environment variables in Vercel
2. Verify build output in `dist` folder
3. Check for hardcoded `localhost` URLs
4. Review absolute vs relative paths

### Slow Build Times

1. Use `npm ci` instead of `npm install` (Vercel does this automatically)
2. Optimize bundle size
3. Enable build caching
4. Consider upgrading Vercel plan

---

## Vercel CLI Commands Reference

```bash
# Deploy to production
vercel --prod

# Deploy to preview
vercel

# View deployments
vercel ls

# View environment variables
vercel env ls

# Pull environment variables
vercel env pull

# View logs
vercel logs

# Remove deployment
vercel rm <deployment-id>

# Rollback
vercel rollback
```

---

## Cost Considerations

### Vercel Free Tier Includes:
- Unlimited deployments
- 100 GB bandwidth per month
- Automatic HTTPS
- Preview deployments
- Serverless functions (100 GB-hours)

### Firebase Free Tier (Spark Plan):
- 10 GB storage
- 50,000 reads/day
- 20,000 writes/day
- 20,000 deletes/day

**Tip:** Monitor usage in both Firebase and Vercel dashboards

---

## Additional Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Vercel CLI Reference](https://vercel.com/docs/cli)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)
- [Firebase Hosting](https://firebase.google.com/docs/hosting) (alternative)

---

## Support

If you encounter issues:
1. Check [Vercel Status](https://www.vercel-status.com/)
2. Review [Vercel Documentation](https://vercel.com/docs)
3. Ask in [Vercel Community](https://github.com/vercel/vercel/discussions)
4. Contact [Vercel Support](https://vercel.com/support)

---

**Congratulations! Your TaskFlow app should now be live on Vercel! 🎉**
