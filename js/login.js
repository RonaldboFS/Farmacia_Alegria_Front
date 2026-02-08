document.getElementById("login-form").addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value.trim();

    if (!email || !senha) {
        alert("Preencha todos os campos");
        return;
    }

    try {
        const res = await fetch("https://apialegria-production.up.railway.app/api/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email, senha })
        });

        const data = await res.json();

        // ❌ ERROS DE LOGIN
        if (!res.ok) {
            if (res.status === 401) {
                alert("Email ou senha incorretos ❌");
            } else {
                alert(data.erro || "Erro ao fazer login");
            }
            return;
        }

        // ✅ LOGIN OK
        alert("Login efetuado com sucesso ✅");

        // 🔐 GUARDAR SESSÃO
        localStorage.setItem("token", data.token);
        localStorage.setItem("id", data.usuario.id);
        localStorage.setItem("nome", data.usuario.nome);
        // normaliza o cargo para sempre ficar em minúsculas
        localStorage.setItem("cargo", data.usuario.cargo.toLowerCase());

        // 🔁 REDIRECIONAR PELO CARGO
        const cargo = data.usuario.cargo.toLowerCase();
        if (cargo === "admin" || cargo === "administrador") {
            window.location.href = "./Adm.html";
        } else {
            window.location.href = "./funcion.html";
        }

    } catch (error) {
        alert("Erro de conexão com o servidor 🚫");
        console.error(error);
    }
});