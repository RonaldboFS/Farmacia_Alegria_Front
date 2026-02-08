// Pega o ID do funcionário que foi salvo no localStorage
const funcId = localStorage.getItem("editFuncId");
if (!funcId) {
    alert("Funcionário não selecionado ❌");
    window.location.href = "gfun.html"; // Volta para lista
}

// Elementos do formulário
const nomeInput = document.getElementById("nome");
const emailInput = document.getElementById("email");
const cargoInput = document.getElementById("cargo");
const form = document.getElementById("formEditar");

// Função para carregar os dados do funcionário
async function carregarFuncionario() {
    try {
        const res = await fetch(`https://apialegria-production.up.railway.app/api/funcionarios`);
        const funcionarios = await res.json();

        const func = funcionarios.find(f => f.id == funcId);
        if (!func) {
            alert("Funcionário não encontrado ❌");
            window.location.href = "gfun.html";
            return;
        }

        // Preenche o formulário
        nomeInput.value = func.nome;
        emailInput.value = func.email;
        cargoInput.value = func.cargo;

    } catch (err) {
        alert("Erro ao carregar dados 🚫");
        console.error(err);
    }
}

// Função para salvar alterações
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nome = nomeInput.value.trim();
    const email = emailInput.value.trim();
    const cargo = cargoInput.value.trim();

    if (!nome || !email || !cargo) {
        alert("Preencha todos os campos ❌");
        return;
    }

    try {
        const res = await fetch(`https://apialegria-production.up.railway.app/api/funcionarios/${funcId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ nome, email, cargo })
        });

        if (res.ok) {
            alert("Funcionário atualizado com sucesso ✅");
            window.location.href = "gfun.html"; // Volta para lista
        } else {
            const data = await res.json();
            alert(data.erro || "Erro ao atualizar funcionário ❌");
        }

    } catch (err) {
        alert("Erro de conexão com o servidor 🚫");
        console.error(err);
    }
});

// Chama ao carregar a página
window.addEventListener("DOMContentLoaded", carregarFuncionario);