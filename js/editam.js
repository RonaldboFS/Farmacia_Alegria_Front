// ===============================
// CONFIGURAÇÃO
// ===============================
const API_URL = 'https://apialegria-production.up.railway.app/api/medicamentos';
const urlParams = new URLSearchParams(window.location.search);
const medId = urlParams.get('id'); // pega o ID do medicamento da URL

// Elementos do formulário
const nomeInput = document.getElementById('nome');
const quantidadeInput = document.getElementById('quantidade');
const quantidadeMinInput = document.getElementById('quantidade_minima'); // novo
const precoInput = document.getElementById('preco');
const form = document.getElementById('formCadastro');

// ===============================
// FUNÇÃO PARA CARREGAR MEDICAMENTO
// ===============================
async function carregarMedicamento() {
    if (!medId) return; // se não tem id, é cadastro novo

    try {
        const res = await fetch(`${API_URL}/${medId}`);
        if (!res.ok) throw new Error('Erro ao buscar medicamento');

        const med = await res.json();

        // Preenche o formulário com os dados existentes
        nomeInput.value = med.nome || '';
        quantidadeInput.value = med.quantidade ?? 0;
        quantidadeMinInput.value = med.quantidade_minima ?? 0;
        precoInput.value = med.preco ?? 0;

    } catch (err) {
        alert('Erro ao carregar medicamento ❌');
        console.error(err);
    }
}

// ===============================
// FUNÇÃO PARA SALVAR ALTERAÇÕES
// ===============================
form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nome = nomeInput.value.trim();
    const quantidade = Number(quantidadeInput.value);
    const quantidade_minima = Number(quantidadeMinInput.value);
    const preco = Number(precoInput.value);

    // Valida campos
    if (
        !nome ||
        isNaN(quantidade) || quantidade < 0 ||
        isNaN(quantidade_minima) || quantidade_minima < 0 ||
        quantidade < quantidade_minima ||
        isNaN(preco) || preco < 0
    ) {
        alert('Preencha todos os campos corretamente e a quantidade não pode ser menor que a mínima ❌');
        return;
    }

    try {
        let res;

        const bodyData = { nome, quantidade, quantidade_minima, preco };

        if (medId) {
            // EDIÇÃO
            res = await fetch(`${API_URL}/${medId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(bodyData)
            });
        } else {
            // CADASTRO NOVO
            res = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(bodyData)
            });
        }

        if (res.ok) {
            alert(`Medicamento ${medId ? 'atualizado' : 'cadastrado'} com sucesso ✅`);
            window.location.href = 'geri.html'; // volta para lista
        } else {
            const data = await res.json();
            alert(data.erro || 'Erro ao salvar medicamento ❌');
        }

    } catch (err) {
        alert('Erro de conexão com o servidor 🚫');
        console.error(err);
    }
});

// ===============================
// CHAMA AO CARREGAR A PÁGINA
// ===============================
window.addEventListener('DOMContentLoaded', carregarMedicamento);
