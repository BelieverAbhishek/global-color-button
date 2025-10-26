// script.js (ES module)

import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import {
  getDatabase, ref, onValue, set, get, child
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-database.js";

/* ====== REPLACE THE firebaseConfig BELOW WITH YOUR VALUES FROM FIREBASE CONSOLE ====== */
const firebaseConfig = {
  apiKey: "AIzaSyBwRJES4UJOwPlPezJQ4vuH0q9-AZLoDsc",
  authDomain: "sampleliveproject.firebaseapp.com",
  databaseURL: "https://sampleliveproject-default-rtdb.asia-southeast1.firebasedatabase.app/",
  projectId: "sampleliveproject",
  storageBucket: "sampleliveproject.firebasestorage.app",
  messagingSenderId: "625676080719",
  appId: "1:625676080719:web:3d941b89e9d1766fbefc3a",
  measurementId: "G-G0TBCE83Z0"
};
/* =================================================================================== */

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const colorRef = ref(db, 'buttonColor'); // single global value

const mainBtn = document.getElementById('mainButton');
const resetBtn = document.getElementById('resetButton');
const colorText = document.getElementById('colorText');

function applyColor(color) {
  // set the big button box-shadow using the color
  mainBtn.style.boxShadow = `0 12px 30px ${color}`;
  colorText.textContent = color;
}

// Listen for remote changes in realtime
onValue(colorRef, (snapshot) => {
  const color = snapshot.val() || 'white';
  applyColor(color);
});

// generate a pleasant random color (HSL)
function randomColor() {
  const h = Math.floor(Math.random() * 360);
  const s = 70 + Math.floor(Math.random() * 15);
  const l = 45 + Math.floor(Math.random() * 10);
  return `hsl(${h} ${s}% ${l}%)`;
}

// On click, update database (this will propagate to all clients)
mainBtn.addEventListener('click', async () => {
  const color = randomColor();
  try {
    await set(colorRef, color);
    // local UI will update via the realtime listener
  } catch (err) {
    console.error('Failed to set color:', err);
    alert('Error setting color (check console).');
  }
});

// reset to white
resetBtn.addEventListener('click', async () => {
  try {
    await set(colorRef, 'white');
  } catch (err) {
    console.error('Failed to reset color:', err);
    alert('Error resetting color.');
  }
});

// On load, ensure we read initial value (listener above handles it).
