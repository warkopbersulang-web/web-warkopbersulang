// Template firebase.js - kalau ingin pakai Firestore, isi konfigurasi di bawah
// Kalau tidak mau pakai Firebase, biarkan seperti ini; AppContext sudah menyediakan fallback in-memory.

export const db = null;

/*
Contoh (uncomment & isi dengan config Anda):
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "YOUR_KEY",
  authDomain: "YOUR_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_BUCKET",
  messagingSenderId: "YOUR_SENDER",
  appId: "YOUR_APP_ID",
};
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
*/
