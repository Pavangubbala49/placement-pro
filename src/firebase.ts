import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics, isSupported } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyAqqN_srbyHYpT8xSxABcuoxW0BpK6nJDs",
  authDomain: "placementproai-a2c52.firebaseapp.com",
  projectId: "placementproai-a2c52",
  storageBucket: "placementproai-a2c52.firebasestorage.app",
  messagingSenderId: "4846402735",
  appId: "1:4846402735:web:d9e7d4d18d962f5f0de85a",
  measurementId: "G-SW5593T2Z8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Services
const auth = getAuth(app);

// Analytics support check for environments without window/document
let analytics: any = null;
isSupported().then((supported) => {
  if (supported) {
    analytics = getAnalytics(app);
  }
});

export { app, auth, analytics };
