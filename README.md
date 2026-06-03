# TaskFlow - Modern Task Management Application

A production-ready, feature-rich task management application built with React 19, TypeScript, Firebase, and modern UI components.

## 🚀 Features

### Authentication
- ✅ User registration with email verification
- ✅ Secure login system
- ✅ Password reset functionality
- ✅ Protected routes
- ✅ Session persistence

### Dashboard
- ✅ Real-time statistics overview
- ✅ Total tasks counter
- ✅ Completed tasks tracker
- ✅ Pending tasks indicator
- ✅ Completion percentage
- ✅ Recent tasks display

### Task Management
- ✅ Create new tasks
- ✅ Edit existing tasks
- ✅ Delete tasks
- ✅ Mark tasks as complete/incomplete
- ✅ Task fields:
  - Title
  - Description
  - Category (default + custom)
  - Priority (Low, Medium, High)
  - Due Date

### Categories
- ✅ Default categories: Work, Study, Personal
- ✅ Custom category creation
- ✅ Category-based filtering

### Search & Filtering
- ✅ Real-time search
- ✅ Filter by status (All, Pending, Completed)
- ✅ Filter by priority (All, Low, Medium, High)
- ✅ Filter by category

### UI/UX
- ✅ Modern SaaS design
- ✅ Fully responsive (Mobile-first)
- ✅ Dark mode support
- ✅ Smooth animations
- ✅ Loading states
- ✅ Empty states
- ✅ Toast notifications
- ✅ Accessible components

## 🛠️ Tech Stack

- **Frontend Framework:** React 19
- **Build Tool:** Vite
- **Language:** TypeScript
- **Styling:** TailwindCSS
- **UI Components:** Shadcn/UI (Custom implementation)
- **Routing:** React Router v6
- **Authentication:** Firebase Authentication
- **Database:** Firebase Firestore
- **Form Handling:** React Hook Form
- **Validation:** Zod
- **Icons:** Lucide React
- **Notifications:** Sonner
- **Date Utilities:** date-fns

## 📁 Project Structure

```
src/
├── components/        # Reusable UI components
│   ├── ui/           # Shadcn/UI components
│   ├── TaskCard.tsx
│   ├── TaskFilters.tsx
│   ├── TaskFormModal.tsx
│   ├── StatsCard.tsx
│   ├── Navbar.tsx
│   ├── EmptyState.tsx
│   └── LoadingSpinner.tsx
├── pages/            # Page components
│   ├── Login.tsx
│   ├── Register.tsx
│   ├── ForgotPassword.tsx
│   ├── Dashboard.tsx
│   └── Tasks.tsx
├── hooks/            # Custom React hooks
│   ├── useTasks.ts
│   └── useCategories.ts
├── contexts/         # React context providers
│   ├── AuthContext.tsx
│   └── ThemeContext.tsx
├── services/         # Business logic & API calls
│   ├── taskService.ts
│   └── categoryService.ts
├── layouts/          # Layout components
│   └── MainLayout.tsx
├── routes/           # Routing configuration
│   ├── index.tsx
│   └── ProtectedRoute.tsx
├── lib/              # External library configurations
│   └── firebase.ts
├── utils/            # Utility functions
│   └── cn.ts
├── types/            # TypeScript type definitions
│   └── index.ts
├── App.tsx           # Root component
├── main.tsx          # Application entry point
└── index.css         # Global styles
```

## 🔧 Installation & Setup

### Prerequisites
- Node.js 18+ and npm/yarn
- Firebase account

### Step 1: Clone the Repository
```bash
git clone <repository-url>
cd ToDoList
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Firebase Configuration

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable Authentication:
   - Go to Authentication → Sign-in method
   - Enable Email/Password
4. Create Firestore Database:
   - Go to Firestore Database
   - Click "Create database"
   - Start in production mode
   - Choose a location
5. Set up Firestore Security Rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Tasks collection
    match /tasks/{taskId} {
      // Allow users to read/write only their own tasks
      allow read, write: if request.auth != null && 
                           request.auth.uid == resource.data.userId;
      allow create: if request.auth != null && 
                      request.auth.uid == request.resource.data.userId;
    }
  }
}
```

6. Get your Firebase configuration:
   - Go to Project Settings → General
   - Scroll down to "Your apps"
   - Click the web icon (</>) to register a web app
   - Copy the configuration object

### Step 4: Environment Variables

1. Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

2. Fill in your Firebase configuration in `.env`:
```env
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain_here
VITE_FIREBASE_PROJECT_ID=your_project_id_here
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket_here
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id_here
VITE_FIREBASE_APP_ID=your_app_id_here
```

### Step 5: Run the Application

Development mode:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## 📦 Build for Production

```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

## 🚀 Deployment to Vercel

### Option 1: Using Vercel CLI

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy:
```bash
vercel
```

4. Set environment variables:
```bash
vercel env add VITE_FIREBASE_API_KEY
vercel env add VITE_FIREBASE_AUTH_DOMAIN
vercel env add VITE_FIREBASE_PROJECT_ID
vercel env add VITE_FIREBASE_STORAGE_BUCKET
vercel env add VITE_FIREBASE_MESSAGING_SENDER_ID
vercel env add VITE_FIREBASE_APP_ID
```

### Option 2: Using Vercel Dashboard

1. Push your code to GitHub
2. Go to [Vercel Dashboard](https://vercel.com/dashboard)
3. Click "New Project"
4. Import your GitHub repository
5. Configure project:
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. Add environment variables in the "Environment Variables" section
7. Click "Deploy"

### Important: Update Firebase Configuration

After deployment, update your Firebase configuration:

1. Go to Firebase Console → Authentication → Settings
2. Add your Vercel domain to "Authorized domains"
3. Go to Firebase Console → Project Settings
4. Add your Vercel domain to "Authorized domains" if needed

## 🔒 Security Best Practices

- ✅ Environment variables for sensitive data
- ✅ Firebase security rules for data protection
- ✅ Protected routes for authenticated users
- ✅ Client-side validation with Zod
- ✅ Server-side validation through Firebase
- ✅ No sensitive data in client code

## 🎨 Code Quality

- ✅ TypeScript for type safety
- ✅ ESLint for code linting
- ✅ Clean architecture with separation of concerns
- ✅ Reusable components
- ✅ Custom hooks for logic reuse
- ✅ Comprehensive comments
- ✅ Consistent code style

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints:
  - Mobile: < 640px
  - Tablet: 640px - 1024px
  - Desktop: > 1024px

## 🌙 Dark Mode

- System preference detection
- Manual toggle
- Persistent preference (localStorage)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🐛 Known Issues

None at the moment. Please report any bugs you find!

## 📞 Support

For support, please open an issue in the GitHub repository.

## 🎉 Acknowledgments

- React Team for React 19
- Vercel for Vite
- Firebase Team
- Shadcn for UI inspiration
- Lucide for beautiful icons
