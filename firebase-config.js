// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAwhJlTOfmDhm6-VCEtuhvWByOHft0wR8c",
  authDomain: "ca-pms-11c9d.firebaseapp.com",
  projectId: "ca-pms-11c9d",
  storageBucket: "ca-pms-11c9d.firebasestorage.app",
  messagingSenderId: "177738295979",
  appId: "1:177738295979:web:6282f071eaa67613ae65ee",
  measurementId: "G-2TNF4X99YR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
