import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth"; // ✅ ADD THIS LINE
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCmhTC1UunB8KAtJe7q1UjbiZ_Jk5Pf9eI",
  authDomain: "eventmanagementapp-5b82e.firebaseapp.com",
  projectId: "eventmanagementapp-5b82e",
  storageBucket: "eventmanagementapp-5b82e.firebasestorage.appspot.com",
  messagingSenderId: "506713130329",
  appId: "1:506713130329:web:4f99378524cc06c2ad3848",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
const db = getFirestore(app); 

export { auth, googleProvider,db };