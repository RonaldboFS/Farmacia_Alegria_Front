// URL da API backend
const API_URL = 'https://apialegria-production.up.railway.app/api/medicamentos';

// Captura campos do formulário
const form = document.getElementById('medicamento-form');
const nomeInput = document.getElementById('nome');
const quantidadeInput = document.getElementById('quantidade');
const quantidadeMinimaInput = document.getElementById('quantidade_minima');
const precoInput = document.getElementById('preco');

// Captura ID da URL (se existir → edição)
const params = new URLSearchParams(window.location.search);
const medicamentoId = params.get('id');

// Se tiver ID, carregar medicamento para edição
if (medicamentoId) {
    fetch(`${API_URL}/${medicamentoId}`)
        .then(res => {
            if (!res.ok) throw new Error('Erro ao buscar medicamento');
            return res.json();
        })
        .then(med => {
            nomeInput.value = med.nome;
            quantidadeInput.value = med.quantidade;
            quantidadeMinimaInput.value = med.quantidade_minima;
            precoInput.value = med.preco;
        })
        .catch(err => {
            console.error(err);
            alert('Erro ao carregar medicamento');
        });
}

// ===============================
// SUBMIT DO FORMULÁRIO
// ===============================
form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Monta objeto medicamento com todos os campos
    const medicamento = {
        nome: nomeInput.value.trim(),
        quantidade: Number(quantidadeInput.value),
        quantidade_minima: Number(quantidadeMinimaInput.value),
        preco: Number(precoInput.value)
    };

    // Validação simples
    if (!medicamento.nome || isNaN(medicamento.quantidade) || isNaN(medicamento.quantidade_minima) || isNaN(medicamento.preco)) {
        alert('Preencha todos os campos corretamente!');
        return;
    }

    try {
        const response = await fetch(medicamentoId ? `${API_URL}/${medicamentoId}` : API_URL, {
            method: medicamentoId ? 'PUT' : 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(medicamento)
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.erro || 'Erro ao salvar medicamento');
        }

        alert(medicamentoId ? 'Medicamento atualizado com sucesso!' : 'Medicamento cadastrado com sucesso!');
        window.location.href = 'geri.html'; // volta para lista
    } catch (error) {
        console.error(error);
        alert(error.message);
    }
});