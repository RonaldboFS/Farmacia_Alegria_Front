// ===============================
// CONFIGURAÇÃO
// ===============================
const API_URL = 'https://apialegria-production.up.railway.app/api/medicamentos';
const tableBody = document.querySelector('#medicamentos-table tbody');
const cadastrarBtn = document.getElementById('cadastrar-btn');

// ===============================
// LISTAR MEDICAMENTOS
// ===============================
async function listarMedicamentos() {
    try {
        const response = await fetch(API_URL);
        const medicamentos = await response.json();

        tableBody.innerHTML = '';

        medicamentos.forEach(med => {
            const tr = document.createElement('tr');

            tr.innerHTML = `
                <td>${med.nome}</td>
                <td>${med.quantidade}</td>
                <td>KZ ${Number(med.preco).toFixed(2)}</td>
                <td>
                    <button class="edit-btn" onclick="editarMedicamento(${med.id})">✏ Editar</button>
                    <button class="remove-btn" onclick="removerMedicamento(${med.id})">🗑 Remover</button>
                </td>
            `;

            tableBody.appendChild(tr);
        });

    } catch (error) {
        console.error(error);
        tableBody.innerHTML = `
            <tr>
                <td colspan="4">Erro ao carregar medicamentos</td>
            </tr>
        `;
    }
}

// ===============================
// REMOVER MEDICAMENTO
// ===============================
async function removerMedicamento(id) {
    const confirmar = confirm('Tem certeza que deseja remover este medicamento?');
    if (!confirmar) return;

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            const data = await response.json();
            throw new Error(data.erro || 'Erro ao remover');
        }

        alert('Medicamento removido com sucesso!');
        listarMedicamentos(); // atualiza a lista

    } catch (error) {
        alert('Erro ao remover medicamento ❌');
        console.error(error);
    }
}

// ===============================
// EDITAR MEDICAMENTO
// ===============================
function editarMedicamento(id) {
    // redireciona para a página de cadastro/edição
    window.location.href = `editar.html?id=${id}`;
}


// ===============================
// INICIALIZA
// ===============================
listarMedicamentos();
