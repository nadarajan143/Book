// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import {getAuth} from "firebase/auth"

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAOgOe6izLrWTi-qjcQxDE8Y0dB5mZgAT0",
  authDomain: "train-ticket-booking-sys-5bdff.firebaseapp.com",
  projectId: "train-ticket-booking-sys-5bdff",
  storageBucket: "train-ticket-booking-sys-5bdff.firebasestorage.app",
  messagingSenderId: "958426043220",
  appId: "1:958426043220:web:2496dddd960cdbbd916ec1"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);