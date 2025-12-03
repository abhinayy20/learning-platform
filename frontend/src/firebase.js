import { initializeApp } from 'firebase/app'
import { getAnalytics, isSupported } from 'firebase/analytics'

const config = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY || 'AIzaSyCOtVqqgp1w2nXhL5su1p-uEVV62a4vmG0',
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN || 'learningapp-f7698.firebaseapp.com',
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID || 'learningapp-f7698',
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET || 'learningapp-f7698.firebasestorage.app',
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID || '791588300392',
  appId: process.env.REACT_APP_FIREBASE_APP_ID || '1:791588300392:web:c8061bf8b97eba1c7b7ddd',
  measurementId: process.env.REACT_APP_FIREBASE_MEASUREMENT_ID || 'G-6RX8QZFP34'
}

const app = initializeApp(config)
let analytics
if (typeof window !== 'undefined') {
  isSupported().then(s => { if (s) analytics = getAnalytics(app) })
}

export { app, analytics }
