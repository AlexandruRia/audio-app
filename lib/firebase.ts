import { initializeApp, getApps } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyASROiJNJFn-Y0VegwvmXkpDAy3VmTnkb4",
  authDomain: "audio-app-8c478.firebaseapp.com",
  projectId: "audio-app-8c478",
  storageBucket: "audio-app-8c478.firebasestorage.app",
  messagingSenderId: "212478421447",
  appId: "1:212478421447:web:cac724d31f7e6a6c9451e2",
  measurementId: "G-3DTDNGQRQK"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApps()[0];

export const db = getFirestore(app);
