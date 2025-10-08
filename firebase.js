// firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.3/firebase-app.js";
import { getDatabase, ref, set, push, get } from "https://www.gstatic.com/firebasejs/10.12.3/firebase-database.js";

// ⚠️ Ganti nilai-nilai di bawah dengan konfigurasi dari Firebase Console milikmu
const firebaseConfig = {
  apiKey: "AIzaSyDl_FilKua9woARPo4BZqHh_2u3J2a_81A",
  authDomain: "vlapon-shop.firebaseapp.com",
  projectId: "vlapon-shop",
  storageBucket: "vlapon-shop.firebasestorage.app",
  messagingSenderId: "659408588455",
  appId: "1:659408588455:web:0b36a7c7ed119718355582",
  measurementId: "G-KRL45MBEQX"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export { db, ref, set, get, push };
