import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"; // ← fixed

const firebaseConfig = {
  apiKey: "AIzaSyDlmPoIBypyFpL984F0SpoKfmljK2HmfhE",
  authDomain: "note-app-db4e4.firebaseapp.com",
  projectId: "note-app-db4e4",
  storageBucket: "note-app-db4e4.firebasestorage.app",
  messagingSenderId: "921675865800",
  appId: "1:921675865800:web:23a83625873617947b8ffd",
  measurementId: "G-ZCCYP9H2X3",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
