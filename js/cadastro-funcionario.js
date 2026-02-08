// Seleciona o formulário
const form = document.getElementById("formFuncionario");

// Evento de submit
form.addEventListener("submit", async (e) => {
    e.preventDefault(); // evita o reload da página

    // Pega os valores dos inputs
    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;
    const cargo = document.getElementById("cargo").value; // agora usamos cargo

    try {
        // Requisição POST para o backend
        const response = await fetch("https://apialegria-production.up.railway.app/api/auth/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ nome, email, senha, cargo }) // envia cargo
        });

        const data = await response.json();

        if (response.ok) {
            alert(data.mensagem);
            form.reset(); // limpa o formulário
        } else {
            alert("Erro: " + (data.erro || data.mensagem));
        }

    } catch (err) {
        console.error(err);
        alert("Erro ao conectar com o servidor.");
    }
});