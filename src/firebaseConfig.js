// Import Firebase
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Tu configuración
const firebaseConfig = {
  apiKey: "AIzaSyC6PqBUZG8-YEKiqr3WIwymcHPlfeZkGes",
  authDomain: "proyecto-mini-delicia.firebaseapp.com",
  projectId: "proyecto-mini-delicia",
  storageBucket: "proyecto-mini-delicia.firebasestorage.app",
  messagingSenderId: "57593332957",
  appId: "1:57593332957:web:cdf6fba1fcd19832a58734",
  measurementId: "G-D64PDNEFPC"
};

// Inicializamos Firebase
const app = initializeApp(firebaseConfig);

// Exportamos Firestore
export const db = getFirestore(app);

