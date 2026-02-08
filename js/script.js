let estoque = [];

function adicionar() {
  const nome = document.getElementById("nome").value;
  const qtd = parseInt(document.getElementById("quantidade").value);
  const minimo = parseInt(document.getElementById("minimo").value);

  if (!nome || qtd < 0 || minimo < 0 || isNaN(qtd) || isNaN(minimo)) {
    alert("Preencha corretamente os campos!");
    return;
  }

  estoque.push({ nome, qtd, minimo });
  limparCampos();
  atualizarTabela();
}

function entrada(index) {
  estoque[index].qtd++;
  atualizarTabela();
}

function saida(index) {
  if (estoque[index].qtd > 0) {
    estoque[index].qtd--;
  }
  atualizarTabela();
}

function remover(index) {
  if (confirm("Deseja remover este medicamento?")) {
    estoque.splice(index, 1);
    atualizarTabela();
  }
}

function atualizarTabela() {
  const tabela = document.getElementById("tabela");
  tabela.innerHTML = "";

  estoque.forEach((item, index) => {
    const alerta = item.qtd <= item.minimo ? "alerta" : "";

    tabela.innerHTML += `
      <tr class="${alerta}">
        <td>${item.nome}</td>
        <td>${item.qtd}</td>
        <td>${item.minimo}</td>
        <td>
          <button onclick="entrada(${index})">+</button>
          <button onclick="saida(${index})">-</button>
          <button onclick="remover(${index})">Remover</button>
        </td>
      </tr>
    `;
  });
}

function limparCampos() {
  document.getElementById("nome").value = "";
  document.getElementById("quantidade").value = "";
  document.getElementById("minimo").value = "";
}
