// Firebase Configuration - dane z panelu Firebase
const firebaseConfig = {
  apiKey: "AIzaSyDyVI1dOdhtAFRo5s_e-j8yvDmt5Xm26io",
  authDomain: "gigahertz-blog.firebaseapp.com", 
  projectId: "gigahertz-blog",
  storageBucket: "gigahertz-blog.firebasestorage.app",
  messagingSenderId: "740229616252",
  appId: "1:740229616252:web:52bcad8ab6c1cf1316aff9",
  measurementId: "G-BJCVHGR6YB"
};

// Initialize Firebase
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js';
import { getFirestore } from 'https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js';
import { getStorage } from 'https://www.gstatic.com/firebasejs/10.7.0/firebase-storage.js';

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);

export { db, auth, storage, firebaseConfig };
