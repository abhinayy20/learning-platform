# Step-by-Step Setup Instructions

## ⚠️ IMPORTANT: Node.js Not Installed

Node.js is **NOT currently installed** on your system. You must install it before proceeding.

---

## Step 1: Install Node.js (REQUIRED)

### Download and Install

1. **Go to Node.js website:**
   - Open your browser and visit: **https://nodejs.org/**

2. **Download the installer:**
   - Click the **LTS (Long Term Support)** version button
   - This will download a file like `node-v20.x.x-x64.msi`

3. **Run the installer:**
   - Double-click the downloaded `.msi` file
   - Click "Next" through the installation wizard
   - **IMPORTANT:** Make sure "Add to PATH" is checked
   - Accept the license agreement
   - Click "Install"
   - Wait for installation to complete
   - Click "Finish"

4. **Restart your computer:**
   - This is important to ensure PATH variables are updated

5. **Verify installation:**
   - Open a **NEW** Command Prompt or PowerShell
   - Type: `node --version`
   - You should see something like: `v20.11.0`
   - Type: `npm --version`
   - You should see something like: `10.2.4`

---

## Step 2: Set Up Firebase

### 2.1 Create Firebase Project

1. Go to **https://console.firebase.google.com/**
2. Click "Add project" or "Create a project"
3. Enter project name: `learning-platform` (or any name you prefer)
4. Click "Continue"
5. Disable Google Analytics (optional for this project)
6. Click "Create project"
7. Wait for creation to complete
8. Click "Continue"

### 2.2 Enable Realtime Database

1. In Firebase Console, click "Build" → "Realtime Database"
2. Click "Create Database"
3. Select location: **United States** (or closest to you)
4. Click "Next"
5. Select "Start in **test mode**" (for development)
6. Click "Enable"
7. **COPY YOUR DATABASE URL** - it looks like:
   ```
   https://learning-platform-xxxxx-default-rtdb.firebaseio.com/
   ```
   Save this URL - you'll need it later!

### 2.3 Generate Service Account Key

1. Click the **gear icon (⚙️)** next to "Project Overview"
2. Click "Project settings"
3. Click the "Service accounts" tab
4. Click "Generate new private key"
5. Click "Generate key" in the confirmation dialog
6. A JSON file will download - **save it!**

### 2.4 Set Up the Service Account File

1. **Rename the downloaded file** to: `firebase-service-account.json`
2. **Move it** to this location:
   ```
   C:\Users\ASUS\Downloads\learning-platform-main\learning-platform-main\backend\config\firebase-service-account.json
   ```

---

## Step 3: Configure Environment Variables

### 3.1 Create .env File

1. Navigate to the backend folder:
   ```
   C:\Users\ASUS\Downloads\learning-platform-main\learning-platform-main\backend
   ```

2. **Create a new file** named `.env` (exactly like that, with the dot)
   - Right-click in the folder → New → Text Document
   - Name it `.env` (delete the .txt extension)
   - If Windows asks "Are you sure?", click Yes

3. **Edit the .env file** with these contents:
   ```env
   PORT=5000
   FIREBASE_SERVICE_ACCOUNT_PATH=./config/firebase-service-account.json
   FIREBASE_DATABASE_URL=https://YOUR-PROJECT-ID-default-rtdb.firebaseio.com/
   ```

4. **Replace** `https://YOUR-PROJECT-ID-default-rtdb.firebaseio.com/` with the database URL you copied in Step 2.2

5. **Save the file**

---

## Step 4: Install Dependencies

### 4.1 Install Backend Dependencies

1. Open **Command Prompt** or **PowerShell**
2. Navigate to backend folder:
   ```bash
   cd C:\Users\ASUS\Downloads\learning-platform-main\learning-platform-main\backend
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Wait for installation to complete (may take 1-2 minutes)

### 4.2 Install Frontend Dependencies

1. In the same terminal (or open a new one)
2. Navigate to frontend folder:
   ```bash
   cd C:\Users\ASUS\Downloads\learning-platform-main\learning-platform-main\frontend
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Wait for installation to complete (may take 2-3 minutes)

---

## Step 5: Run the Application

### 5.1 Start Backend Server

1. Open **Command Prompt** or **PowerShell** (Terminal 1)
2. Navigate to backend:
   ```bash
   cd C:\Users\ASUS\Downloads\learning-platform-main\learning-platform-main\backend
   ```
3. Start the server:
   ```bash
   npm start
   ```
4. You should see: **"Server is running on port 5000"**
5. **Keep this terminal open!**

### 5.2 Start Frontend Application

1. Open a **NEW** Command Prompt or PowerShell (Terminal 2)
2. Navigate to frontend:
   ```bash
   cd C:\Users\ASUS\Downloads\learning-platform-main\learning-platform-main\frontend
   ```
3. Start the app:
   ```bash
   npm start
   ```
4. Wait for compilation (may take 30-60 seconds)
5. Browser should automatically open to **http://localhost:3000**

---

## Step 6: Test the Application

### 6.1 Test Signup

1. You should see the signup page
2. Fill in the form:
   - **Username:** `testuser`
   - **Email:** `test@example.com`
   - **Password:** `password123`
3. Click "Sign Up"
4. You should see "Account created successfully!"
5. You'll be redirected to login page

### 6.2 Test Login

1. Enter the credentials:
   - **Email:** `test@example.com`
   - **Password:** `password123`
2. Click "Login"
3. You should see "Login successful"
4. You'll be redirected to the dashboard

### 6.3 Explore Dashboard

1. Browse the course catalog
2. Use the search bar
3. Filter courses by category
4. Click the **chatbot icon (🤖)** in the bottom right
5. Try asking:
   - "Recommend a course for me"
   - "How can I learn faster?"
   - "What should I learn next?"

### 6.4 Verify in Firebase

1. Go back to Firebase Console
2. Click "Realtime Database"
3. You should see a `users` node
4. Expand it to see your test user data

---

## ✅ Checklist

Before running the application, make sure:

- [ ] Node.js is installed (run `node --version` to verify)
- [ ] Firebase project is created
- [ ] Realtime Database is enabled
- [ ] Service account key is downloaded and placed in `backend/config/`
- [ ] `.env` file is created in `backend/` folder
- [ ] `.env` file has correct Firebase database URL
- [ ] Backend dependencies are installed (`npm install` in backend)
- [ ] Frontend dependencies are installed (`npm install` in frontend)

---

## 🔧 Troubleshooting

### "node is not recognized"
- Node.js is not installed or not in PATH
- Install Node.js from https://nodejs.org/
- **Restart your computer** after installation
- Open a **new** terminal window

### "Cannot find module './config/firebase-service-account.json'"
- Service account key is not in the correct location
- Make sure the file is at: `backend/config/firebase-service-account.json`
- Check the filename is exactly: `firebase-service-account.json`

### "FIREBASE_DATABASE_URL is not defined"
- `.env` file doesn't exist or is in wrong location
- Make sure `.env` is in the `backend` folder
- Check that you replaced the placeholder URL with your actual database URL

### "Port 5000 is already in use"
- Another application is using port 5000
- Change `PORT=5001` in `.env` file
- Restart the backend server

### Frontend won't start
- Make sure backend is running first
- Check for errors in the terminal
- Try deleting `node_modules` and running `npm install` again

---

## 📞 Need Help?

If you're stuck:
1. Check the error message in the terminal
2. Make sure all steps above are completed
3. Verify Node.js is installed: `node --version`
4. Check Firebase Console for database URL
5. Make sure both terminals are open (backend and frontend)

---

## 🎉 Success!

Once you see the dashboard with courses and the chatbot working, you're all set! The application is fully functional and connected to Firebase.

**Enjoy exploring the learning platform!** 🚀
