const API_URL = 'https://apialegria-production.up.railway.app/api/medicamentos';

const form = document.getElementById('formVenda');
const selectMed = document.getElementById('medicamento');
const qtdDisponivelInput = document.getElementById('quantidadeDisponivel');
const precoInput = document.getElementById('preco');
const qtdVendaInput = document.getElementById('quantidadeVenda');
const totalSpan = document.getElementById('total');


let medicamentos = [];
let medicamentoSelecionado = null;

// 🔹 Carregar medicamentos existentes
async function carregarMedicamentos() {
    try {
        const res = await fetch(API_URL);
        medicamentos = await res.json();

        medicamentos.forEach(med => {
            const option = document.createElement('option');
            option.value = med.id;
            option.textContent = med.nome;
            selectMed.appendChild(option);
        });

    } catch (err) {
        alert('Erro ao carregar medicamentos ❌');
        console.error(err);
    }
}

// 🔹 Quando escolher medicamento
selectMed.addEventListener('change', () => {
    const id = selectMed.value;
    medicamentoSelecionado = medicamentos.find(m => m.id == id);

    if (!medicamentoSelecionado) return;

    qtdDisponivelInput.value = medicamentoSelecionado.quantidade;
    precoInput.value = medicamentoSelecionado.preco;
    qtdVendaInput.value = '';
    totalSpan.textContent = '0';
});

// 🔹 Calcular total
qtdVendaInput.addEventListener('input', () => {
    if (!medicamentoSelecionado) return;

    const qtd = Number(qtdVendaInput.value);

    if (qtd > medicamentoSelecionado.quantidade) {
        alert('Quantidade solicitada maior que o estoque disponível ❌');
        qtdVendaInput.value = '';
        totalSpan.textContent = '0';
        return;
    }

    const total = qtd * medicamentoSelecionado.preco;
    totalSpan.textContent = total.toLocaleString('pt-PT');
});

// 🔹 Confirmar venda
// 🔹 Confirmar venda
form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const qtdVenda = Number(qtdVendaInput.value);

    if (!medicamentoSelecionado || qtdVenda <= 0) {
        alert('Venda inválida ❌');
        return;
    }

    const novaQuantidade = medicamentoSelecionado.quantidade - qtdVenda;

    try {
        // 1️⃣ Atualiza estoque no seu endpoint atual
        const res = await fetch(`${API_URL}/${medicamentoSelecionado.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                nome: medicamentoSelecionado.nome,
                quantidade: novaQuantidade,
                quantidade_minima: medicamentoSelecionado.quantidade_minima,
                preco: medicamentoSelecionado.preco
            })
        });

        if (!res.ok) {
            alert('Erro ao atualizar estoque ❌');
            return;
        }

        // 2️⃣ Registrar saída (novo endpoint POST /saidas)
        const funcionarioId = 2; // Substitua pelo ID real do funcionário logado
        const valorVenda = qtdVenda * medicamentoSelecionado.preco;
        const dataSaida = new Date().toISOString().split('T')[0];

        await fetch('https://apialegria-production.up.railway.app/api/saidas', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                medicamento_id: medicamentoSelecionado.id,
                funcionario_id: funcionarioId,
                quantidade_saida: qtdVenda,
                preco_unitario: medicamentoSelecionado.preco,
                data_saida: dataSaida
            })
        });


        alert('Venda realizada com sucesso ✅');
        window.location.reload();

    } catch (err) {
        alert('Erro de conexão 🚫');
        console.error(err);
    }
});


window.addEventListener('DOMContentLoaded', carregarMedicamentos);