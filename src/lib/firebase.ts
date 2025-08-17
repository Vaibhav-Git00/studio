// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  "projectId": "tastebud-transit",
  "appId": "1:635019215352:web:9d71d651ad6b298f5b160d",
  "storageBucket": "tastebud-transit.firebasestorage.app",
  "apiKey": "AIzaSyCJyXUh7wvQlIr_ysm8qs_raQu9xzVZrA8",
  "authDomain": "tastebud-transit.firebaseapp.com",
  "messagingSenderId": "635019215352"
};


// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
