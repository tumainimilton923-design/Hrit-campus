// Firebase Config yako
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getDatabase, ref, push, set, onValue } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyCE43jNq3JYLvcorEJBmAWS5",
  authDomain: "hrit-campus-db.firebaseapp.com",
  databaseURL: "https://hrit-campus-db-default-rtdb.firebaseio.com",
  projectId: "hrit-campus-db",
  storageBucket: "hrit-campus-db.appspot.com",
  messagingSenderId: "703971323462",
  appId: "1:703971323462:web:2c24c7570149",
  measurementId: "G-YK9YQBVG"
};

// Anzisha Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// SOMA DATA KUTOKA FIREBASE
let students = [];
let payments = [];
let staff = [];

function loadData() {
  onValue(ref(db, 'students'), (snapshot) => {
    students = snapshot.val() ? Object.values(snapshot.val()) : [];
    console.log("Wanafunzi:", students);
  });
  onValue(ref(db, 'payments'), (snapshot) => {
    payments = snapshot.val() ? Object.values(snapshot.val()) : [];
    console.log("Malipo:", payments);
  });
  onValue(ref(db, 'staff'), (snapshot) => {
    staff = snapshot.val() ? Object.values(snapshot.val()) : [];
    console.log("Wafanyakazi:", staff);
  });
}

// HIFADHI DATA
function saveToFirebase(type, data) {
  const newRef = push(ref(db, type));
  set(newRef, data);
}

// ANZISHA
document.addEventListener('DOMContentLoaded', () => {
  loadData();
});
