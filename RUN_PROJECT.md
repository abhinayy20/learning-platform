# 🐳 Running with Docker - Complete Guide

## Two Options to Run This Project

You can run this project either with:
1. **Docker** (Recommended - cleaner, isolated environment)
2. **Node.js directly** (Traditional approach)

---

# Option 1: Using Docker (Recommended)

## Step 1: Install Docker

### Download Docker Desktop

1. Go to: **https://www.docker.com/products/docker-desktop/**
2. Click "Download for Windows"
3. Run the installer
4. Follow the installation wizard
5. **Restart your computer**

### Verify Docker Installation

Open Command Prompt or PowerShell:
```bash
docker --version
```
You should see: `Docker version 24.x.x`

```bash
docker-compose --version
```
You should see: `Docker Compose version v2.x.x`

## Step 2: Set Up Firebase

### Create Firebase Project

1. Go to: **https://console.firebase.google.com/**
2. Click "Add project"
3. Name: `learning-platform`
4. Disable Google Analytics
5. Click "Create project"

### Enable Realtime Database

1. Click "Build" → "Realtime Database"
2. Click "Create Database"
3. Choose location: **United States**
4. Select "Start in test mode"
5. Click "Enable"

### Copy Database URL

You'll see a URL like:
```
https://learning-platform-xxxxx-default-rtdb.firebaseio.com/
```
**COPY THIS URL!**

### Download Service Account Key

1. Click ⚙️ → "Project settings"
2. "Service accounts" tab
3. "Generate new private key"
4. Click "Generate key"
5. Save the downloaded JSON file

### Place Service Account File

1. Rename to: `firebase-service-account.json`
2. Move to:
   ```
   C:\Users\ASUS\Downloads\learning-platform-main\learning-platform-main\backend\config\firebase-service-account.json
   ```

## Step 3: Create Environment File

Create `.env` in the **root** folder (same level as docker-compose.yml):

```env
FIREBASE_DATABASE_URL=https://your-project-xxxxx-default-rtdb.firebaseio.com/
```

Replace with YOUR actual database URL from Step 2!

## Step 4: Run with Docker Compose

### Navigate to Project Root

```bash
cd C:\Users\ASUS\Downloads\learning-platform-main\learning-platform-main
```

### Build and Start Containers

```bash
docker-compose up --build
```

This will:
- Build both backend and frontend Docker images
- Install all dependencies automatically
- Start both services
- Show logs from both containers

### Wait for Startup

You'll see logs like:
```
backend  | Server is running on port 5000
frontend | Compiled successfully!
```

### Access the Application

Open your browser to: **http://localhost:3000**

### Stop the Application

Press `Ctrl+C` in the terminal, then:
```bash
docker-compose down
```

---

# Option 2: Using Node.js Directly

## Step 1: Install Node.js

1. Go to: **https://nodejs.org/**
2. Download LTS version
3. Run installer
4. **Restart computer**
5. Verify: `node --version`

## Step 2: Set Up Firebase

(Same as Docker Option - Step 2 above)

## Step 3: Create .env File

Create `.env` in `backend/` folder:

```env
PORT=5000
FIREBASE_SERVICE_ACCOUNT_PATH=./config/firebase-service-account.json
FIREBASE_DATABASE_URL=https://your-project-xxxxx-default-rtdb.firebaseio.com/
```

## Step 4: Install Dependencies

### Backend
```bash
cd backend
npm install
```

### Frontend
```bash
cd frontend
npm install
```

## Step 5: Run the Application

### Terminal 1 - Backend
```bash
cd backend
npm start
```

### Terminal 2 - Frontend
```bash
cd frontend
npm start
```

Browser opens to: **http://localhost:3000**

---

# Testing the Application

## Test Signup

1. Fill in signup form:
   - Username: `testuser`
   - Email: `test@example.com`
   - Password: `password123`
2. Click "Sign Up"
3. Should redirect to login

## Test Login

1. Enter credentials from signup
2. Click "Login"
3. Should redirect to dashboard

## Explore Dashboard

1. Browse courses
2. Search and filter
3. Click 🤖 chatbot icon
4. Ask questions:
   - "Recommend a course for me"
   - "How can I learn faster?"

## Verify in Firebase

1. Go to Firebase Console
2. Realtime Database
3. Check `users` node for your test user

---

# Docker Commands Reference

### Start services
```bash
docker-compose up
```

### Start in background
```bash
docker-compose up -d
```

### Stop services
```bash
docker-compose down
```

### Rebuild images
```bash
docker-compose up --build
```

### View logs
```bash
docker-compose logs -f
```

### View specific service logs
```bash
docker-compose logs -f backend
docker-compose logs -f frontend
```

### Remove all containers and volumes
```bash
docker-compose down -v
```

---

# Troubleshooting

## Docker Issues

### "Docker is not running"
- Start Docker Desktop application
- Wait for it to fully start (whale icon in system tray)

### "Port already in use"
- Stop other applications using ports 3000 or 5000
- Or change ports in `docker-compose.yml`

### "Cannot find firebase-service-account.json"
- Make sure file is at: `backend/config/firebase-service-account.json`
- Check filename is exactly correct

## Node.js Issues

### "npm is not recognized"
- Node.js not installed or not in PATH
- Install from nodejs.org
- Restart computer

### "Module not found"
- Run `npm install` in both backend and frontend
- Delete `node_modules` and reinstall if needed

---

# Which Option Should You Choose?

## Use Docker if:
- ✅ You want isolated environment
- ✅ You want easier setup (no Node.js installation)
- ✅ You plan to deploy later
- ✅ You want consistent environment across machines

## Use Node.js directly if:
- ✅ You want faster hot-reload during development
- ✅ You're more familiar with Node.js
- ✅ You don't want to install Docker

---

# Quick Start Checklist

### For Docker:
- [ ] Install Docker Desktop
- [ ] Create Firebase project
- [ ] Download service account key
- [ ] Place key in `backend/config/`
- [ ] Create `.env` in root folder
- [ ] Run `docker-compose up --build`
- [ ] Open http://localhost:3000

### For Node.js:
- [ ] Install Node.js
- [ ] Create Firebase project
- [ ] Download service account key
- [ ] Place key in `backend/config/`
- [ ] Create `.env` in `backend/` folder
- [ ] Run `npm install` in backend and frontend
- [ ] Start both servers
- [ ] Open http://localhost:3000

---

**Choose your preferred method and follow the steps above!** 🚀
