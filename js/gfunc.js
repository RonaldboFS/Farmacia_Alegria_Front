async function listarFuncionarios() {
    try {
        const res = await fetch("https://apialegria-production.up.railway.app/api/funcionarios");

        if (!res.ok) {
            const data = await res.json();
            alert(data.erro || "Erro ao buscar funcionários ❌");
            return;
        }

        const funcionarios = await res.json();
        const tbody = document.getElementById("funcionarios-tbody");
        tbody.innerHTML = "";

        if (funcionarios.length === 0) {
            tbody.innerHTML = `<tr><td colspan="4">Nenhum funcionário cadastrado.</td></tr>`;
            return;
        }

        funcionarios.forEach(func => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>${func.nome}</td>
                <td>${func.cargo}</td>
                <td>${func.email}</td>
                <td>
                    <button class="edit-btn">✏ Editar</button>
                    <button class="remove-btn">🗑 Remover</button>
                </td>
            `;

            tr.querySelector(".remove-btn").addEventListener("click", async () => {
                if (confirm(`Deseja realmente remover ${func.nome}?`)) {
                    const delRes = await fetch(`https://apialegria-production.up.railway.app/api/funcionarios/${func.id}`, { method: "DELETE" });
                    if (delRes.ok) {
                        alert("Funcionário removido ✅");
                        listarFuncionarios();
                    } else {
                        const data = await delRes.json();
                        alert(data.erro || "Erro ao remover funcionário ❌");
                    }
                }
            });

            tr.querySelector(".edit-btn").addEventListener("click", () => {
                localStorage.setItem("editFuncId", func.id);
                window.location.href = "./editarf.html";
            });

            tbody.appendChild(tr);
        });

    } catch (err) {
        alert("Erro de conexão com o servidor 🚫");
        console.error(err);
    }
}

window.addEventListener("DOMContentLoaded", listarFuncionarios);