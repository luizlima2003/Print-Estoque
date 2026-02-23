if(localStorage.getItem("logado") !== "true"){
  window.location.href = "login.html";
}

function logout(){
  localStorage.removeItem("logado");
  window.location.href = "login.html";
}

const form = document.getElementById("form-produto");
const lista = document.getElementById("lista-produtos");
const buscaInput = document.getElementById("busca");

let produtos = JSON.parse(localStorage.getItem("produtos")) || [];

function salvar() {
  localStorage.setItem("produtos", JSON.stringify(produtos));
}

function renderizar() {
  lista.innerHTML = "";
  const busca = buscaInput.value.toLowerCase();

  produtos
    .filter(p => p.nome.toLowerCase().includes(busca))
    .forEach((produto, index) => {
      lista.innerHTML += `
        <tr>
          <td>${produto.nome}</td>
          <td>${produto.quantidade}</td>
          <td>R$ ${produto.preco.toFixed(2)}</td>
          <td>
            <input type="number" id="qtd-${index}" placeholder="Qtd" style="width:70px" />
            <select id="tipo-${index}">
              <option value="entrada">Entrada</option>
              <option value="saida">Saída</option>
            </select>
            <select id="motivo-${index}">
              <option value="Compra">Compra</option>
              <option value="Venda">Venda</option>
              <option value="Ajuste">Ajuste</option>
              <option value="Perda">Perda</option>
            </select>
            <button onclick="movimentar(${index})">OK</button>
          </td>
          <td>
            <button onclick="verHistorico(${index})">📜 Ver</button>
          </td>
          <td>
            <button onclick="remover(${index})">❌</button>
          </td>
        </tr>
      `;
    });
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const nome = document.getElementById("nome").value;
  const quantidade = Number(document.getElementById("quantidade").value);
  const preco = Number(document.getElementById("preco").value);

  produtos.push({ nome, quantidade, preco, historico: [] });
  salvar();
  renderizar();
  form.reset();
});

function movimentar(index) {
  const qtd = Number(document.getElementById(`qtd-${index}`).value);
  const tipo = document.getElementById(`tipo-${index}`).value;
  const motivo = document.getElementById(`motivo-${index}`).value;

  if (!qtd || qtd <= 0) {
    alert("Informe uma quantidade válida.");
    return;
  }

  if (!produtos[index].historico) {
    produtos[index].historico = [];
  }

  if (tipo === "saida" && produtos[index].quantidade < qtd) {
    alert("Estoque insuficiente!");
    return;
  }

  const data = new Date().toLocaleString();

  if (tipo === "entrada") {
    produtos[index].quantidade += qtd;
  } else {
    produtos[index].quantidade -= qtd;
  }

  produtos[index].historico.push({
    tipo,
    qtd,
    motivo,
    data
  });

  salvar();
  renderizar();
}

function verHistorico(index) {
  const historico = produtos[index].historico || [];

  if (historico.length === 0) {
    alert("Sem movimentações para este produto.");
    return;
  }

  let texto = `Histórico de ${produtos[index].nome}:\n\n`;

  historico.forEach(h => {
    texto += `${h.data} - ${h.tipo.toUpperCase()} de ${h.qtd} (${h.motivo})\n`;
  });

  alert(texto);
}

function remover(index) {
  produtos.splice(index, 1);
  salvar();
  renderizar();
}

renderizar();