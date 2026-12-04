// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getDatabase} from "firebase/database"
import {getAuth} from "firebase/auth"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDgWBMdUA-9qxx7Yn_-Q6pIbIlEJ5NkGYE",
  authDomain: "daraxproject.firebaseapp.com",
  databaseURL: "https://daraxproject-default-rtdb.firebaseio.com",
  projectId: "daraxproject",
  storageBucket: "daraxproject.firebasestorage.app",
  messagingSenderId: "774635672068",
  appId: "1:774635672068:web:59dcdabffba49e84f29b51"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth=getAuth(app)
export const db=getDatabase(app)