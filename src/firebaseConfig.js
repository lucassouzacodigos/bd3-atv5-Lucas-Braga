// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAvJAvSvKxu0NAVxKyZswD2VvcOmSpsOAM",
  authDomain: "bd3atv5.firebaseapp.com",
  projectId: "bd3atv5",
  storageBucket: "bd3atv5.firebasestorage.app",
  messagingSenderId: "121601539112",
  appId: "1:121601539112:web:1dcf92b4bf0dc086b3c91d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app)

export {db}