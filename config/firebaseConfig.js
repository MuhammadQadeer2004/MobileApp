// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// import { getfirestore } from "firebase/firestore";
import { getFirestore } from "firebase/firestore";
// import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAT2VFIyxtzNojEOXa1GHXVelsQTiCQ8hk",
  authDomain: "dine-time-d6282.firebaseapp.com",
  projectId: "dine-time-d6282",
  storageBucket: "dine-time-d6282.firebasestorage.app",
  messagingSenderId: "808165598532",
  appId: "1:808165598532:web:e8fe2fb3a2ac0bc4916311",
  measurementId: "G-ELMSHKSG6D"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);