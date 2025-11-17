// src/firebase/config.js
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyA8a95pH59h2l9WsxqWZlJ0O_rvL3PNXi4",
  authDomain: "alisimotors-a6fa3.firebaseapp.com",
  projectId: "alisimotors-a6fa3",
  storageBucket: "alisimotors-a6fa3.firebasestorage.app",
  messagingSenderId: "252321771739",
  appId: "1:252321771739:web:9bd790bb1941ed040cdcfe",
  measurementId: "G-PF03T05QC7"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Inicializar Firestore
export const db = getFirestore(app);