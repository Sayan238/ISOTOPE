import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// TODO: Replace the following with your app's Firebase project configuration
// You can find these in the Firebase Console -> Project Settings -> General
const firebaseConfig = {
  apiKey: "AIzaSyBnmnqQ5errLLY29wTrYhyTZjMQKlK3lSk",
  authDomain: "isotope-d8699.firebaseapp.com",
  projectId: "isotope-d8699",
  storageBucket: "isotope-d8699.firebasestorage.app",
  messagingSenderId: "601408619872",
  appId: "1:601408619872:web:459a711c46e2fb6f114a05"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
