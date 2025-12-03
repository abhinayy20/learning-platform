# Learning Platform - Quick Start Guide

## ⚠️ Prerequisites Installation Required

**Node.js is not currently installed on your system.** You need to install it first.

### Install Node.js

1. **Download Node.js**
   - Go to [https://nodejs.org/](https://nodejs.org/)
   - Download the **LTS (Long Term Support)** version for Windows
   - Recommended: Node.js 18.x or 20.x

2. **Install Node.js**
   - Run the downloaded installer
   - Follow the installation wizard
   - **Important:** Check the box that says "Automatically install the necessary tools"
   - Restart your computer after installation

3. **Verify Installation**
   - Open a new Command Prompt or PowerShell
   - Run: `node --version`
   - Run: `npm --version`
   - Both should display version numbers

---

## 🚀 Quick Start (After Installing Node.js)

### Step 1: Set Up Firebase

Follow the detailed guide in [`FIREBASE_SETUP.md`](./FIREBASE_SETUP.md) to:
1. Create a Firebase project
2. Enable Realtime Database
3. Download service account key
4. Place it in `backend/config/firebase-service-account.json`

### Step 2: Configure Environment Variables

1. Navigate to the `backend` folder
2. Copy `.env.example` to `.env`:
   ```bash
   cd backend
   copy .env.example .env
   ```

3. Edit `.env` file and update:
   ```env
   PORT=5000
   FIREBASE_SERVICE_ACCOUNT_PATH=./config/firebase-service-account.json
   FIREBASE_DATABASE_URL=https://YOUR-PROJECT-ID-default-rtdb.firebaseio.com/
   ```
   Replace `YOUR-PROJECT-ID` with your actual Firebase project ID

### Step 3: Install Dependencies

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd frontend
npm install
```

### Step 4: Run the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```
You should see: `Server is running on port 5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```
Browser will open automatically at `http://localhost:3000`

---

## 📁 Project Structure

```
learning-platform-main/
├── backend/
│   ├── config/
│   │   ├── firebase.js              # Firebase configuration (FIXED ✅)
│   │   └── firebase-service-account.json  # Your Firebase key (YOU NEED TO ADD THIS)
│   ├── routes/
│   │   └── auth.js                  # Authentication routes
│   ├── .env                         # Environment variables (CREATE THIS)
│   ├── .env.example                 # Environment template (CREATED ✅)
│   ├── .gitignore                   # Git ignore file (CREATED ✅)
│   ├── package.json
│   └── server.js                    # Main server file
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── SignUp.jsx           # Signup page
│   │   │   ├── Login.jsx            # Login page
│   │   │   └── Dashboard.jsx        # Main dashboard with AI chatbot
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── FIREBASE_SETUP.md                # Detailed Firebase setup guide (CREATED ✅)
└── README.md                        # This file
```

---

## ✅ What Has Been Fixed

1. ✅ **Fixed hardcoded Firebase path** - Now uses environment variables
2. ✅ **Created `.env.example`** - Template for your configuration
3. ✅ **Created `.gitignore`** - Protects sensitive files from Git
4. ✅ **Created `FIREBASE_SETUP.md`** - Complete Firebase setup guide

---

## 📝 What You Need to Do

1. ⬜ **Install Node.js** (if not already installed)
2. ⬜ **Create Firebase project** (follow `FIREBASE_SETUP.md`)
3. ⬜ **Download Firebase service account key**
4. ⬜ **Place key in** `backend/config/firebase-service-account.json`
5. ⬜ **Create `.env` file** in backend folder
6. ⬜ **Update `.env`** with your Firebase database URL
7. ⬜ **Install dependencies** (`npm install` in both backend and frontend)
8. ⬜ **Run the application**

---

## 🎯 Features

### Authentication System
- ✅ User signup with validation
- ✅ User login
- ✅ Firebase Realtime Database integration
- ✅ Session management

### Dashboard
- ✅ Beautiful, modern UI with Tailwind CSS
- ✅ Course catalog with filtering
- ✅ Search functionality
- ✅ User statistics (enrolled courses, points, hours)
- ✅ **AI Chatbot Assistant** 🤖
  - Course recommendations
  - Learning tips
  - Progress tracking
  - Motivation support
  - Career guidance

---

## 🧪 Testing the Application

### 1. Test Signup
- Open `http://localhost:3000`
- Fill in signup form:
  - Username: `testuser`
  - Email: `test@example.com`
  - Password: `password123`
- Click "Sign Up"
- Should redirect to login page

### 2. Test Login
- Enter email and password from signup
- Click "Login"
- Should redirect to dashboard

### 3. Test Dashboard Features
- Browse courses
- Use search bar
- Filter by category
- Click the chatbot icon (🤖)
- Ask questions like:
  - "Recommend a course for me"
  - "How can I learn faster?"
  - "What should I learn next?"

### 4. Verify Firebase
- Go to Firebase Console
- Open Realtime Database
- Check `users` node for your test user

---

## 🔧 Troubleshooting

### "npm is not recognized"
- Node.js is not installed or not in PATH
- Install Node.js from [nodejs.org](https://nodejs.org/)
- Restart your terminal/computer

### "Cannot find module './config/firebase-service-account.json'"
- You haven't downloaded the Firebase service account key
- Follow Step 3 in `FIREBASE_SETUP.md`
- Make sure the file is in the correct location

### "FIREBASE_DATABASE_URL is not defined"
- You haven't created the `.env` file
- Copy `.env.example` to `.env`
- Update with your Firebase database URL

### "Port 5000 is already in use"
- Another app is using port 5000
- Change `PORT=5001` in `.env`
- Update frontend API URLs in `SignUp.jsx` and `Login.jsx`

### "Permission denied" in Firebase
- Check Firebase Realtime Database rules
- For development, use test mode (read/write: true)
- See `FIREBASE_SETUP.md` for details

---

## 🔐 Security Notes

⚠️ **Important:**
- Never commit `firebase-service-account.json` to Git
- Never commit `.env` file to Git
- Passwords are stored in plain text (for learning purposes only)
- For production, implement password hashing with bcrypt
- Update Firebase security rules for production

---

## 📚 Additional Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [React Documentation](https://react.dev/)
- [Express.js Documentation](https://expressjs.com/)
- [Node.js Documentation](https://nodejs.org/docs/)

---

## 🎓 Learning Objectives

This project demonstrates:
- Full-stack JavaScript development
- React frontend with routing
- Node.js/Express backend
- Firebase integration
- RESTful API design
- Environment variable management
- Modern UI/UX with Tailwind CSS
- AI chatbot implementation

---

## 📞 Support

If you encounter issues:
1. Check the troubleshooting section above
2. Review `FIREBASE_SETUP.md` for Firebase-specific issues
3. Check browser console (F12) for frontend errors
4. Check terminal for backend errors
5. Verify all prerequisites are installed

---

## 🚀 Next Steps

Once everything is running:
1. Explore the codebase
2. Try modifying the UI
3. Add new features
4. Implement password hashing
5. Add more chatbot responses
6. Deploy to production (Heroku, Vercel, etc.)

---

**Happy Learning! 🎉**
