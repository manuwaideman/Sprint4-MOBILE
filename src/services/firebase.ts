import { initializeApp, getApps } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDIqfnOb_ILYuWvwhqWPzmyVeaWEKkGHCY",
  authDomain: "xp-learn-invest.firebaseapp.com",
  projectId: "xp-learn-invest",
  storageBucket: "xp-learn-invest.firebasestorage.app",
  messagingSenderId: "653970564837",
  appId: "1:653970564837:web:1fdd2d7379d7f64081160c"
};

const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
export const db = getFirestore(app);