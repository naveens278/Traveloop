// src/services/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyAX5MjdiQY6wjV9it-pABcoqAxR2qZM84E",
  authDomain: "traveloop-f18fc.firebaseapp.com",
  projectId: "traveloop-f18fc",
  storageBucket: "traveloop-f18fc.firebasestorage.app",
  messagingSenderId: "99713029254",
  appId: "1:99713029254:web:b66da98f137035c9e4ed07",
  measurementId: "G-4WQ50J92EZ"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const analytics = getAnalytics(app);
