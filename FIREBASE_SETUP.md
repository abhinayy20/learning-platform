# Firebase Setup Guide for Learning Platform

This guide will walk you through setting up Firebase for this learning platform application.

## Prerequisites

- A Google account
- Node.js installed (v14 or higher)
- npm installed

## Step 1: Create a Firebase Project

1. **Go to Firebase Console**
   - Visit [https://console.firebase.google.com/](https://console.firebase.google.com/)
   - Sign in with your Google account

2. **Create a New Project**
   - Click on "Add project" or "Create a project"
   - Enter a project name (e.g., "learning-platform")
   - Click "Continue"

3. **Google Analytics (Optional)**
   - You can enable or disable Google Analytics
   - For this project, you can disable it
   - Click "Create project"
   - Wait for the project to be created (takes a few seconds)
   - Click "Continue" when ready

## Step 2: Enable Firebase Realtime Database

1. **Navigate to Realtime Database**
   - In the Firebase Console, click on "Build" in the left sidebar
   - Click on "Realtime Database"
   - Click "Create Database"

2. **Choose Database Location**
   - Select a location closest to you (e.g., "United States (us-central1)")
   - Click "Next"

3. **Set Security Rules**
   - For development, select "Start in **test mode**"
   - Click "Enable"
   
   > **Important:** Test mode allows read/write access to your database for 30 days. For production, you'll need to update these rules.

4. **Note Your Database URL**
   - After creation, you'll see your database URL at the top
   - It will look like: `https://your-project-name-default-rtdb.firebaseio.com/`
   - **Copy this URL** - you'll need it later!

## Step 3: Generate Service Account Key

1. **Go to Project Settings**
   - Click the gear icon (⚙️) next to "Project Overview" in the left sidebar
   - Click "Project settings"

2. **Navigate to Service Accounts**
   - Click on the "Service accounts" tab at the top

3. **Generate New Private Key**
   - Scroll down to "Firebase Admin SDK"
   - Click "Generate new private key"
   - A dialog will appear warning you to keep this key secure
   - Click "Generate key"

4. **Save the JSON File**
   - A JSON file will be downloaded to your computer
   - **Rename it** to something simple like: `firebase-service-account.json`
   - **Move this file** to the `backend/config/` folder in your project
   - Full path should be: `C:\Users\ASUS\Downloads\learning-platform-main\learning-platform-main\backend\config\firebase-service-account.json`

   > **Security Warning:** Never commit this file to Git! It contains sensitive credentials.

## Step 4: Configure Backend Environment

1. **Create .env file**
   - Navigate to the `backend` folder
   - Create a new file named `.env` (exactly like that, with the dot at the beginning)
   - Add the following content:

   ```env
   PORT=5000
   FIREBASE_SERVICE_ACCOUNT_PATH=./config/firebase-service-account.json
   FIREBASE_DATABASE_URL=https://your-project-name-default-rtdb.firebaseio.com/
   ```

   - Replace `https://your-project-name-default-rtdb.firebaseio.com/` with YOUR actual database URL from Step 2

2. **Example .env file:**
   ```env
   PORT=5000
   FIREBASE_SERVICE_ACCOUNT_PATH=./config/firebase-service-account.json
   FIREBASE_DATABASE_URL=https://learning-platform-abc123-default-rtdb.firebaseio.com/
   ```

## Step 5: Update Firebase Configuration Code

The `backend/config/firebase.js` file needs to be updated to use environment variables instead of hardcoded paths. This will be done automatically in the next steps.

## Step 6: Install Dependencies

1. **Install Backend Dependencies**
   ```bash
   cd C:\Users\ASUS\Downloads\learning-platform-main\learning-platform-main\backend
   npm install
   ```

2. **Install Frontend Dependencies**
   ```bash
   cd C:\Users\ASUS\Downloads\learning-platform-main\learning-platform-main\frontend
   npm install
   ```

## Step 7: Run the Application

1. **Start Backend Server**
   - Open a terminal/command prompt
   - Navigate to backend folder:
     ```bash
     cd C:\Users\ASUS\Downloads\learning-platform-main\learning-platform-main\backend
     ```
   - Start the server:
     ```bash
     npm start
     ```
   - You should see: `Server is running on port 5000`

2. **Start Frontend Application**
   - Open a **new** terminal/command prompt (keep the backend running)
   - Navigate to frontend folder:
     ```bash
     cd C:\Users\ASUS\Downloads\learning-platform-main\learning-platform-main\frontend
     ```
   - Start the React app:
     ```bash
     npm start
     ```
   - Your browser should automatically open to `http://localhost:3000`

## Step 8: Test the Application

1. **Test Signup**
   - You should see the signup page
   - Fill in:
     - Username: `testuser`
     - Email: `test@example.com`
     - Password: `password123` (at least 6 characters)
   - Click "Sign Up"
   - You should see a success message and be redirected to login

2. **Test Login**
   - Enter the same email and password
   - Click "Login"
   - You should be redirected to the dashboard

3. **Verify in Firebase Console**
   - Go back to Firebase Console
   - Click on "Realtime Database"
   - You should see a `users` node with your test user data

## Troubleshooting

### Error: "Cannot find module './config/firebase-service-account.json'"
- Make sure you downloaded the service account key
- Make sure it's in the correct location: `backend/config/firebase-service-account.json`
- Check the filename matches exactly

### Error: "FIREBASE_DATABASE_URL is not defined"
- Make sure you created the `.env` file in the `backend` folder
- Check that the database URL is correct
- Restart the backend server after creating `.env`

### Error: "Port 5000 is already in use"
- Another application is using port 5000
- Change the PORT in `.env` to something else like `5001`
- Update the frontend API calls to match (in `SignUp.jsx` and `Login.jsx`)

### Error: "Permission denied" when accessing database
- Check your Firebase Realtime Database rules
- For development, use test mode rules:
  ```json
  {
    "rules": {
      ".read": true,
      ".write": true
    }
  }
  ```

## Security Notes

⚠️ **Important Security Considerations:**

1. **Never commit sensitive files:**
   - `firebase-service-account.json`
   - `.env`
   
2. **Update .gitignore:**
   - Make sure these files are in `.gitignore`

3. **Production Security:**
   - Passwords are currently stored in plain text (for learning purposes)
   - In production, use bcrypt to hash passwords
   - Update Firebase security rules to restrict access

4. **Database Rules for Production:**
   ```json
   {
     "rules": {
       "users": {
         "$uid": {
           ".read": "$uid === auth.uid",
           ".write": "$uid === auth.uid"
         }
       }
     }
   }
   ```

## Next Steps

Once everything is working:
- Explore the dashboard features
- Try the AI chatbot
- Browse and filter courses
- Consider implementing password hashing for production use

## Support

If you encounter any issues not covered here, check:
- Firebase Console for error messages
- Browser console (F12) for frontend errors
- Terminal/command prompt for backend errors
