
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
//import {getFirestore} from 'firebase/firestore';
import { getAuth } from "firebase/auth";
import {getDatabase} from 'firebase/database';
import { GoogleAuthProvider } from "firebase/auth";
//  import storage here after enabling it from firebase
import { getStorage } from "firebase/storage";



const firebaseConfig = {
  apiKey: "AIzaSyD35NiK8bpcO-Z-52MnL2EpaAyDwBub7ow",
  authDomain: "fir-demo-7db0b.firebaseapp.com",
  projectId: "fir-demo-7db0b",
  storageBucket: "fir-demo-7db0b.firebasestorage.app",
  messagingSenderId: "426713961959",
  appId: "1:426713961959:web:b98f47f9da5ab2b4501942",
  measurementId: "G-HEJJDQ3LV4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
//export const db = getFirestore(app);


export const storagedb=getStorage(app);


export const auth=getAuth(app);
export const database=getDatabase(app);
export const googleProvider=new GoogleAuthProvider();

export default app;