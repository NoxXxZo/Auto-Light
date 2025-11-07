// --- Firebase Import ---
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import {
  getDatabase,
  ref,
  set,
  get,
  child,
} from "https://www.gstatic.com/firebasejs/11.0.1/firebase-database.js";

// --- Configuración de tu Firebase ---
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCNSoJm0YFCe4UchD9Sc4gqI8qyhxISShM",
  authDomain: "auto-light-8305b.firebaseapp.com",
  databaseURL: "https://auto-light-8305b-default-rtdb.firebaseio.com",
  projectId: "auto-light-8305b",
  storageBucket: "auto-light-8305b.firebasestorage.app",
  messagingSenderId: "1017060783263",
  appId: "1:1017060783263:web:f91570fce91956e79ddeaa",
  measurementId: "G-M5Y2NNVFSK",
};

// --- Inicializar Firebase ---
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// --- Login simple (usuarios fijos en el front) ---
const users = [
  { email: "arturocamacho727@gmail.com", password: "Badboys.9" },
  { email: "demo@user.com", password: "123456" },
];

// --- Referencias al DOM ---
const loginScreen = document.getElementById("login-screen");
const controlScreen = document.getElementById("control-screen");
const loginBtn = document.getElementById("login-btn");
const toggleBtn = document.getElementById("toggle-led");
const logoutBtn = document.getElementById("logout-btn");
const ledStatus = document.getElementById("led-status");

// --- Estado del LED ---
let ledValue = 0;

// --- Función: mostrar pantallas ---
function showScreen(id) {
  document
    .querySelectorAll(".screen")
    .forEach((s) => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

// --- LOGIN ---
loginBtn.addEventListener("click", () => {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const errorText = document.getElementById("login-error");

  const user = users.find((u) => u.email === email && u.password === password);

  if (user) {
    errorText.textContent = "";
    showScreen("control-screen");
    loadLedState();
  } else {
    errorText.textContent = "Usuario o contraseña incorrectos";
  }
});

// --- LOGOUT ---
logoutBtn.addEventListener("click", () => {
  showScreen("login-screen");
});

// --- Cargar estado del LED desde Firebase ---
async function loadLedState() {
  toggleBtn.disabled = true;
  toggleBtn.textContent = "Cargando...";

  try {
    const snapshot = await get(child(ref(db), "/dispositivo1"));
    if (snapshot.exists()) {
      ledValue = parseInt(snapshot.val());
      updateLedUI();
    } else {
      ledValue = 0;
    }
  } catch (e) {
    console.error(e);
  }

  toggleBtn.disabled = false;
}

// --- Actualizar interfaz según estado ---
function updateLedUI() {
  if (ledValue === 1) {
    toggleBtn.textContent = "Apagar LED";
    toggleBtn.style.background = "#ff3b30";
    ledStatus.textContent = "Estado actual: Encendido 💡";
  } else {
    toggleBtn.textContent = "Encender LED";
    toggleBtn.style.background = "#2979ff";
    ledStatus.textContent = "Estado actual: Apagado 💤";
  }
}

// --- Alternar LED ---
toggleBtn.addEventListener("click", async () => {
  ledValue = ledValue === 1 ? 0 : 1;
  await set(ref(db, "/dispositivo1"), ledValue);
  updateLedUI();
});
