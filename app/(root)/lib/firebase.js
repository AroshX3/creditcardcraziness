// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBN7eQ-gqWdPZwF3e1ABky3HF-s2MaK-EM",
  authDomain: "creditcardcraziness.firebaseapp.com",
  projectId: "creditcardcraziness",
  storageBucket: "creditcardcraziness.firebasestorage.app",
  messagingSenderId: "34952970451",
  appId: "1:34952970451:web:de49af6a45c4444cb51426",
  measurementId: "G-FW11YWTHQD",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

