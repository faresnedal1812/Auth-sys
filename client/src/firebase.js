// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "mern-auth-2e5bd.firebaseapp.com",
  projectId: "mern-auth-2e5bd",
  storageBucket: "mern-auth-2e5bd.appspot.com",
  messagingSenderId: "737694093388",
  appId: "1:737694093388:web:673419d3afb9fad66e24e9",
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
