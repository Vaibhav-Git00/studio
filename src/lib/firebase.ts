// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCu1GaoPQjW39amdqItPcT3-hy9xfdf_1A",
  authDomain: "food-delivery-app-f6cb2.firebaseapp.com",
  projectId: "food-delivery-app-f6cb2",
  storageBucket: "food-delivery-app-f6cb2.firebasestorage.app",
  messagingSenderId: "170893437164",
  appId: "1:170893437164:web:9ea6e66c6ab39e968bddc9",
  measurementId: "G-FPHCKV02RF"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
