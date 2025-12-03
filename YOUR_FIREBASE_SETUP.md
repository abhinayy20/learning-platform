# 🔥 Firebase Configuration Guide - Your Project

Great! You've created a Firebase project: **learningapp-f7698**

However, you shared the **web/client config**, but this backend needs **Admin SDK credentials**. Here's what you need to do:

---

## Step 1: Enable Realtime Database

Your Firebase project needs a Realtime Database (not just Firestore).

1. Go to Firebase Console: https://console.firebase.google.com/
2. Select your project: **learningapp-f7698**
3. Click **"Build"** in the left sidebar
4. Click **"Realtime Database"**
5. Click **"Create Database"**
6. Choose location: **United States** (or closest to you)
7. Select **"Start in test mode"** (for development)
8. Click **"Enable"**

After creation, you'll see a database URL like:
```
https://learningapp-f7698-default-rtdb.firebaseio.com/
```

**COPY THIS URL!** You'll need it for the `.env` file.

---

## Step 2: Download Admin SDK Service Account Key

The backend uses Firebase Admin SDK, which needs a service account key (different from web config).

1. In Firebase Console, click the **⚙️ gear icon** next to "Project Overview"
2. Click **"Project settings"**
3. Click the **"Service accounts"** tab at the top
4. You'll see "Firebase Admin SDK" section
5. Click **"Generate new private key"** button
6. A dialog appears warning you to keep it secure
7. Click **"Generate key"**
8. A JSON file will download (e.g., `learningapp-f7698-firebase-adminsdk-xxxxx-xxxxxxxxxx.json`)

---

## Step 3: Place the Service Account File

1. **Rename** the downloaded JSON file to: `firebase-service-account.json`

2. **Move it** to this exact location:
   ```
   C:\Users\ASUS\Downloads\learning-platform-main\learning-platform-main\backend\config\firebase-service-account.json
   ```

3. **Verify** the file is in the right place:
   - Open the `backend/config/` folder
   - You should see `firebase-service-account.json` there

---

## Step 4: Update .env File

You already have a `.env` file in the backend folder. Now update it with your Firebase database URL.

1. Open: `backend\.env` in a text editor (Notepad, VS Code, etc.)

2. You should see:
   ```env
   PORT=5000
   FIREBASE_SERVICE_ACCOUNT_PATH=./config/firebase-service-account.json
   FIREBASE_DATABASE_URL=https://your-project-default-rtdb.firebaseio.com/
   ```

3. **Replace** the `FIREBASE_DATABASE_URL` line with YOUR database URL from Step 1:
   ```env
   PORT=5000
   FIREBASE_SERVICE_ACCOUNT_PATH=./config/firebase-service-account.json
   FIREBASE_DATABASE_URL=https://learningapp-f7698-default-rtdb.firebaseio.com/
   ```

4. **Save** the file

---

## Step 5: Verify Everything is Ready

Check these files exist:

✅ `backend\.env` - Should contain your Firebase database URL
✅ `backend\config\firebase-service-account.json` - The JSON file you downloaded

---

## What About the Web Config You Shared?

The config you shared:
```javascript
const firebaseConfig = {
  apiKey: "AIzaSyCOtVqqgp1w2nXhL5su1p-uEVV62a4vmG0",
  authDomain: "learningapp-f7698.firebaseapp.com",
  projectId: "learningapp-f7698",
  // ... etc
};
```

This is for **client-side** Firebase (web apps). This project uses **server-side** Firebase Admin SDK instead, which is more secure for backend operations. That's why we need the service account key.

---

## After Completing These Steps

Once you have:
1. ✅ Enabled Realtime Database
2. ✅ Downloaded service account JSON
3. ✅ Placed it in `backend/config/`
4. ✅ Updated `.env` with database URL

Then you can run the project! You'll still need to install either Docker or Node.js.

---

## Quick Summary

**What you need from Firebase Console:**
1. Enable Realtime Database → Get database URL
2. Generate service account key → Download JSON file
3. Place JSON in `backend/config/firebase-service-account.json`
4. Update `backend/.env` with database URL

**Then you're ready to run!** 🚀

---

## Need Help?

If you get stuck:
- Make sure you're in the correct Firebase project (learningapp-f7698)
- The service account key is a JSON file (not the web config)
- The database URL should end with `.firebaseio.com/`
