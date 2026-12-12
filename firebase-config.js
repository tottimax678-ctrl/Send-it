// Paste your Firebase web app config here (Firebase console > Project settings > Your apps > Web app).
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBrHiwE6-Gs5sKFJiUaXxsdixqwRw4tpwE",
  authDomain: "send-it-925db.firebaseapp.com",
  projectId: "send-it-925db",
  storageBucket: "send-it-925db.firebasestorage.app",
  messagingSenderId: "201373209036",
  appId: "1:201373209036:web:ac213920746df4c5d50d69",
  measurementId: "G-60NCP3NQFD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
