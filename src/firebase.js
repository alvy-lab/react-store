// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth} from "firebase/auth";

const auth = getAuth(app);
export {auth};
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAFaDd5fwoKNGihGq3ANYCj6Q6giJtn7yA",
  authDomain: "react-store-6c7e0.firebaseapp.com",
  projectId: "react-store-6c7e0",
  storageBucket: "react-store-6c7e0.firebasestorage.app",
  messagingSenderId: "969402594304",
  appId: "1:969402594304:web:3d702e60a08b1807c954e5",
  measurementId: "G-PEMPCCL5B2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

