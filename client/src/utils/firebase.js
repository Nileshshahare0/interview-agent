// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "interview-ai-b6bc8.firebaseapp.com",
  projectId: "interview-ai-b6bc8",
  storageBucket: "interview-ai-b6bc8.firebasestorage.app",
  messagingSenderId: "914214765175",
  appId: "1:914214765175:web:2ca852c9acba7b47cffc72"
};


const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider()

export {auth , provider}