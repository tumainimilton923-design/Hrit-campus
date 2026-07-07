// 1. UNGANISHA FIREBASE
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getDatabase, ref, push, set } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

// 2. WEKA CONFIG YAKO YA KWELI HAPA KUTOKA FIREBASE
const firebaseConfig = {
  apiKey: "WEKA_API_KEY_YAKO_HAPA",
  authDomain: "WEKA_AUTH_DOMAIN_YAKO_HAPA", 
  databaseURL: "WEKA_DATABASE_URL_YAKO_HAPA",
  projectId: "WEKA_PROJECT_ID_YAKO_HAPA",
  storageBucket: "WEKA_STORAGE_BUCKET_YAKO_HAPA",
  messagingSenderId: "WEKA_MESSAGING_SENDER_ID_YAKO_HAPA",
  appId: "WEKA_APP_ID_YAKO_HAPA"
};

// 3. ANZISHA FIREBASE
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
console.log("Firebase Imeunganishwa!");

// 4. SHIKIA FORM NA TUMA DATA
document.getElementById('studentForm').addEventListener('submit', (e) => {
  e.preventDefault(); // Izuie page isirefresh
  
  const studentData = {
    name: document.getElementById('name').value,
    class: document.getElementById('class').value,
    phone: document.getElementById('phone').value,
    date: new Date().toLocaleString()
  };
  
  // TUMA KWENYE FIREBASE
  const newStudentRef = push(ref(db, 'students'));
  set(newStudentRef, studentData)
    .then(() => {
      alert("Mwanafunzi amesajiliwa kikamilifu!");
      document.getElementById('studentForm').reset();
    })
    .catch((error) => {
      alert("Kuna tatizo: " + error.message);
    });
});
