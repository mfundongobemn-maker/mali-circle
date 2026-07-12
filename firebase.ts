import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAPZOI2uocIymypsbJlxMsg1n_ZtYLHtrc",
  authDomain: "mali-circle.firebaseapp.com",
  projectId: "mali-circle",
  storageBucket: "mali-circle.firebasestorage.app",
  messagingSenderId: "678053179383",
  appId: "1:678053179383:web:bbdcea34f83420ada748f2",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);