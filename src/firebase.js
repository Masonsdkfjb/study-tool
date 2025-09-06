// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDkVNqLfzF47CvXOn1J_Mq_FteFQx9KUWM",
  authDomain: "studytool-c55e3.firebaseapp.com",
  projectId: "studytool-c55e3",
  storageBucket: "studytool-c55e3.firebasestorage.app",
  messagingSenderId: "698455326065",
  appId: "1:698455326065:web:c4baaf0f20951880fb4ad0",
  measurementId: "G-JPN2V1TNGJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);