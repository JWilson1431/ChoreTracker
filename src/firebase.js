import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDoqExi-k7K1lXj94sYqtLKb8vNX7x9kx0",
  authDomain: "chore-tracker-21a3a.firebaseapp.com",
  projectId: "chore-tracker-21a3a",
  storageBucket: "chore-tracker-21a3a.firebasestorage.app",
  messagingSenderId: "23860574103",
  appId: "1:23860574103:web:3d2d77141135e5855876d2",
  measurementId: "G-DME1G1JPW9"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
