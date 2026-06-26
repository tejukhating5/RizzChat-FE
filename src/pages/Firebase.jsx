// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDStzTAoCqINMPRS_c3va0bFlvQkZQxEPo",
  authDomain: "auth-0512.firebaseapp.com",
  projectId: "auth-0512",
  storageBucket: "auth-0512.firebasestorage.app",
  messagingSenderId: "122749515806",
  appId: "1:122749515806:web:f325e0a9c1e2e68c31160f",
  measurementId: "G-6GKQJRWNWR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);


export default app;