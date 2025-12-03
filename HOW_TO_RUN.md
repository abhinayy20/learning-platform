# 🚀 How to Run This Project

## ⚠️ CRITICAL: Node.js Must Be Installed First

**Node.js is NOT installed on your system.** You cannot run this project without it.

![Node.js Installation Guide](C:/Users/ASUS/.gemini/antigravity/brain/60dedd39-377c-40c9-a39f-4a59124ccf45/nodejs_installation_guide_1764781209459.png)

---

## Step 1: Install Node.js (REQUIRED)

### Download Node.js

1. Open your browser
2. Go to: **https://nodejs.org/**
3. Click the **green "LTS" button** (Long Term Support)
4. The download will start automatically (file: `node-v20.x.x-x64.msi`)

### Install Node.js

1. **Run the downloaded installer**
2. Click "Next" through the setup wizard
3. **IMPORTANT:** Make sure "Add to PATH" is checked ✅
4. Click "Install"
5. Wait for installation to complete
6. Click "Finish"

### Restart Your Computer

**This is mandatory!** Restart your computer to ensure Node.js is properly added to your system PATH.

### Verify Installation

After restarting:
1. Open a **NEW** Command Prompt or PowerShell
2. Type: `node --version`
3. You should see: `v20.11.0` (or similar)
4. Type: `npm --version`
5. You should see: `10.2.4` (or similar)

If you see version numbers, Node.js is installed correctly! ✅

---

## Step 2: Set Up Firebase

You need your own Firebase project. Follow these steps:

### Create Firebase Project

1. Go to: **https://console.firebase.google.com/**
2. Click "**Add project**"
3. Project name: `learning-platform` (or any name)
4. Click "Continue"
5. Disable Google Analytics (optional)
6. Click "Create project"
7. Wait for creation, then click "Continue"

### Enable Realtime Database

1. In Firebase Console, click "**Build**" → "**Realtime Database**"
2. Click "**Create Database**"
3. Choose location: **United States** (or closest to you)
4. Click "Next"
5. Select "**Start in test mode**"
6. Click "Enable"

### Copy Your Database URL

After database is created, you'll see a URL like:
```
https://learning-platform-xxxxx-default-rtdb.firebaseio.com/
```

**COPY THIS URL!** You'll need it in Step 3.

### Download Service Account Key

1. Click the **⚙️ gear icon** → "Project settings"
2. Click "**Service accounts**" tab
3. Click "**Generate new private key**"
4. Click "**Generate key**" in the dialog
5. A JSON file will download

### Save the Service Account File

1. **Rename** the downloaded file to: `firebase-service-account.json`
2. **Move it** to this exact location:
   ```
   C:\Users\ASUS\Downloads\learning-platform-main\learning-platform-main\backend\config\firebase-service-account.json
   ```

---

## Step 3: Create .env File

### Create the File

1. Navigate to the `backend` folder:
   ```
   C:\Users\ASUS\Downloads\learning-platform-main\learning-platform-main\backend
   ```

2. Create a new file named `.env` (with the dot at the beginning)
   - Right-click → New → Text Document
   - Name it `.env` (remove the .txt extension)

### Add Configuration

Open `.env` in a text editor and add:

```env
PORT=5000
FIREBASE_SERVICE_ACCOUNT_PATH=./config/firebase-service-account.json
FIREBASE_DATABASE_URL=https://YOUR-DATABASE-URL-HERE.firebaseio.com/
```

**Replace** `https://YOUR-DATABASE-URL-HERE.firebaseio.com/` with the URL you copied in Step 2!

### Example:

```env
PORT=5000
FIREBASE_SERVICE_ACCOUNT_PATH=./config/firebase-service-account.json
FIREBASE_DATABASE_URL=https://learning-platform-abc123-default-rtdb.firebaseio.com/
```

**Save the file!**

---

## Step 4: Install Dependencies

Now that Node.js is installed, we can download all project dependencies.

### Install Backend Dependencies

1. Open **Command Prompt** or **PowerShell**
2. Navigate to backend:
   ```bash
   cd C:\Users\ASUS\Downloads\learning-platform-main\learning-platform-main\backend
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Wait 1-2 minutes for installation

### Install Frontend Dependencies

1. In the same terminal (or new one):
   ```bash
   cd C:\Users\ASUS\Downloads\learning-platform-main\learning-platform-main\frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Wait 2-3 minutes for installation

---

## Step 5: Run the Project! 🎉

### Start Backend Server (Terminal 1)

1. Open **Command Prompt** or **PowerShell**
2. Navigate to backend:
   ```bash
   cd C:\Users\ASUS\Downloads\learning-platform-main\learning-platform-main\backend
   ```
3. Start the server:
   ```bash
   npm start
   ```
4. You should see: ✅ **"Server is running on port 5000"**
5. **Keep this terminal open!**

### Start Frontend App (Terminal 2)

1. Open a **NEW** Command Prompt or PowerShell
2. Navigate to frontend:
   ```bash
   cd C:\Users\ASUS\Downloads\learning-platform-main\learning-platform-main\frontend
   ```
3. Start the app:
   ```bash
   npm start
   ```
4. Wait 30-60 seconds for compilation
5. Browser will automatically open to: **http://localhost:3000**

---

## Step 6: Test the Application

### Test Signup

1. You should see the signup page
2. Fill in:
   - **Username:** `testuser`
   - **Email:** `test@example.com`
   - **Password:** `password123`
3. Click "**Sign Up**"
4. You should see: "Account created successfully!"
5. Redirects to login page

### Test Login

1. Enter credentials:
   - **Email:** `test@example.com`
   - **Password:** `password123`
2. Click "**Login**"
3. You should see: "Login successful"
4. Redirects to dashboard

### Explore Dashboard

1. Browse the course catalog
2. Use the search bar
3. Filter by category (Development, Data Science, Design, Marketing)
4. Click the **🤖 chatbot icon** in bottom right
5. Try asking:
   - "Recommend a course for me"
   - "How can I learn faster?"
   - "What should I learn next?"

---

## ✅ Quick Checklist

Before running, make sure:

- [ ] Node.js is installed (`node --version` works)
- [ ] Firebase project is created
- [ ] Realtime Database is enabled
- [ ] Service account key is at: `backend/config/firebase-service-account.json`
- [ ] `.env` file exists in `backend/` folder
- [ ] `.env` has correct Firebase database URL
- [ ] Backend dependencies installed (`npm install` in backend)
- [ ] Frontend dependencies installed (`npm install` in frontend)
- [ ] Backend server is running (Terminal 1)
- [ ] Frontend app is running (Terminal 2)

---

## 🔧 Common Issues

### "node is not recognized"
- Node.js not installed or not in PATH
- Install from https://nodejs.org/
- **Restart your computer**
- Open a **new** terminal

### "Cannot find module './config/firebase-service-account.json'"
- Service account key not in correct location
- Check: `backend/config/firebase-service-account.json`
- Make sure filename is exactly: `firebase-service-account.json`

### "FIREBASE_DATABASE_URL is not defined"
- `.env` file missing or in wrong location
- Must be in `backend/` folder
- Check that you replaced the placeholder URL

### "Port 5000 is already in use"
- Another app using port 5000
- Change `PORT=5001` in `.env`
- Restart backend server

### Frontend won't compile
- Make sure backend is running first
- Delete `node_modules` folder
- Run `npm install` again

---

## 🎯 What You'll See

Once running successfully:

- **Backend Terminal:** "Server is running on port 5000"
- **Frontend Terminal:** "Compiled successfully!"
- **Browser:** Beautiful dashboard with courses and AI chatbot

---

## 📞 Need Help?

If you're stuck:
1. Make sure Node.js is installed: `node --version`
2. Check Firebase Console for database URL
3. Verify `.env` file has correct values
4. Check terminal for error messages
5. Make sure both terminals are running

---

**Ready to start? Install Node.js first, then follow the steps above!** 🚀
