import { initializeApp } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-app.js";
import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/12.14.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyBNYDh-ivR-vaKD7V4-sUfaFW2EIuJaQm0",
    authDomain: "laboratorio---esit.firebaseapp.com",
    projectId: "laboratorio---esit",
    storageBucket: "laboratorio---esit.firebasestorage.app",
    messagingSenderId: "827107131757",
    appId: "1:827107131757:web:746f47f4ce732604035a64"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
console.log("Firebase inicializado correctamente");

const formRegistro = document.getElementById("form-registro");
if (formRegistro) {
    formRegistro.addEventListener("submit", async (event) => {
        event.preventDefault();
        const email = document.getElementById("email-registro").value.trim();
        const password = document.getElementById("password-registro").value;
        try {
            await createUserWithEmailAndPassword(auth, email, password);
            await signOut(auth);
            alert("Usuario registrado correctamente");
            window.location.href = "index.html";
        } catch (error) {
            console.error(error.code);
            alert("Error al registrar usuario: " + error.message);
        }
    });
}

const formLogin = document.getElementById("form-login");
if (formLogin) {
    formLogin.addEventListener("submit", async (event) => {
        event.preventDefault();
        const email = document.getElementById("email-login").value.trim();
        const password = document.getElementById("password-login").value;
        try {
            await signInWithEmailAndPassword(auth, email, password);
            alert("Inicio de sesión exitoso");
            window.location.href = "dashboard.html";
        } catch (error) {
            console.error(error.code);
            alert("No fue posible iniciar sesión. Verifique sus credenciales y conexión.");
        }
    });
}

const usuarioInfo = document.getElementById("usuario-info");
const btnLogout = document.getElementById("btn-logout");
if (usuarioInfo) {
    onAuthStateChanged(auth, (user) => {
        if (user) {
            usuarioInfo.textContent = "Usuario autenticado: " + user.email;
            btnLogout.disabled = false;
        } else {
            window.location.replace("index.html");
        }
    });
}

if (btnLogout) {
    btnLogout.addEventListener("click", async () => {
        try {
            await signOut(auth);
            window.location.replace("index.html");
        } catch (error) {
            console.error(error.code);
            alert("No fue posible cerrar sesión.");
        }
    });
}
