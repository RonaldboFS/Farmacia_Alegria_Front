// auth-admin.js

const token = localStorage.getItem("token");
const cargo = localStorage.getItem("cargo");

// ❌ Se não estiver logado
if (!token) {
    alert("Acesso negado. Faça login primeiro.");
    window.location.href = "./login.html";
}

// ❌ Se não for administrador
if (cargo !== "admin") {
    alert("Acesso restrito ao administrador 🚫");
    window.location.href = "./login.html";
}



