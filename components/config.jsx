// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getDatabase} from "firebase/database";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAKQPx0LpZqV4YJZTbFXxglAH-u47KMvjk",
  authDomain: "proyecto-database-react-native.firebaseapp.com",
  projectId: "proyecto-database-react-native",
  storageBucket: "proyecto-database-react-native.firebasestorage.app",
  messagingSenderId: "820467321794",
  appId: "1:820467321794:web:36229f0e68273c69af645b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

//Initialize Database
export const db = getDatabase(app);