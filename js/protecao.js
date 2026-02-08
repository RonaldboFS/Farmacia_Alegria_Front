const token = localStorage.getItem("token");

if (!token) {
    alert("Acesso negado! Faça login primeiro 🔐");
    window.location.href = "./login.html";
}
