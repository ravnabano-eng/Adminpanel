// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";
const firebaseConfig = {
  apiKey: "AIzaSyAPpwuv5_-Mbkwr5mYbVTDQCdFhkzGxKaY",
  authDomain: "sahil-king-e2721.firebaseapp.com",
  databaseURL: "https://sahil-king-e2721-default-rtdb.firebaseio.com",
  projectId: "sahil-king-e2721",
  storageBucket: "sahil-king-e2721.firebasestorage.app",
  messagingSenderId: "866960727722",
  appId: "1:866960727722:web:8f7d4df3aa05993369bad3",
  measurementId: "G-3K030QFTGV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };