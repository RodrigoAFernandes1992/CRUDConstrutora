const input = document.querySelector("#searchInput");
const pesquisar = document.querySelector("#buscar");
const sair = document.querySelector("#Logout");
const cadastrar = document.querySelector("#newproduto");
const tbody = document.querySelector("tbody");

window.addEventListener("DOMContentLoaded", async () => {
  let usuario = localStorage.getItem("nome");
  if (!usuario) {
    window.location.replace("login.html");
  }
  const nome = document.querySelector('h1');
  nome.innerText=`${usuario}`
  const resposta = await fetch("http://localhost:3000/produtos");
  console.log(resposta)
  const lista = await resposta.json();
  console.log(lista)
  lista.forEach((objeto) => {
    const tr = document.createElement("tr");
    const dataFormatada = new Date(objeto.dat_validade).toLocaleDateString(
      "pt-BR",
    );
    const dataFentrada = new Date(objeto.dat_ent).toLocaleString("pt-BR", {
      dateStyle: "short",
      timeStyle: "short",
    });
    const dataFsaida = new Date(objeto.dat_saida).toLocaleString("pt-BR", {
      dateStyle: "short",
      timeStyle: "short",
    });
    const quantidadeMin = 20;
    if (objeto.quantidade < quantidadeMin) {
      alert(
        `${objeto.nome_prod.toUpperCase()} está acabando ${objeto.quantidade}`,
      );
    }
    tr.innerHTML = `      
          <td>${objeto.nome_prod}</td>
          <td>${objeto.quantidade}</td>
          <td>${objeto.unid_med}</td>
          <td>${objeto.valor}</td>
          <td>${dataFormatada}</td>
          <td>${dataFentrada}</td>
          <td>${dataFsaida}</td>
          <td>${objeto.caracteristicas}</td>
          <td><button id="editar${objeto.id_prod}" class="editar" onclick="editar(${objeto.id_prod})">✏️</button><button id="deletar${objeto.id_prod}" class="deletar"onclick="deletar(${objeto.id_prod})">🗑️</button></td>
        `;
    tbody.appendChild(tr);
  });
});

sair.addEventListener("click", () => {
  localStorage.clear();
  window.location.replace("login.html");
});

cadastrar.addEventListener("click", async () => {
  const nome_p = document.querySelector("#produto").value;
  const quantidade = document.querySelector("#quantidade").value;
  const unid_med = document.querySelector("#medida").value;
  const valor = document.querySelector("#valor").value;
  const dat_validade = document.querySelector("#dat_validade").value;
  const dat_ent = document.querySelector("#dat_ent").value;
  const caracteristicas = document.querySelector("#observacao").value;
  try {
    const resposta = await fetch("http://localhost:3000/cad_produto", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nome_p,
        quantidade,
        unid_med,
        valor,
        dat_validade,
        dat_ent,
        caracteristicas,
      }),
    });
    if (resposta.status != 201) return alert("Produto não cadastrado");
    alert("Produto Cadastrado Com sucesso");
    return window.location.reload();
  } catch (error) {}
});

function limparForm() {
  document.querySelector("#produto").value = "";
  document.querySelector("#quantidade").value = "";
  document.querySelector("#medida").value = "";
  document.querySelector("#valor").value = "";
  document.querySelector("#dat_validade").value = "";
  document.querySelector("#dat_ent").value = "";
  document.querySelector("#dat_saida").value = "";
  document.querySelector("#observacao").value = "";
}

async function editar(id) {
  if (!confirm("Tem certeza que deseja editar este produto?")) return;
  try {
    const respostaAtual = await fetch(`http://localhost:3000/produto/${id}`);
    const produto = await respostaAtual.json();
    const nome_p = prompt("Novo nome:", produto.nome_prod) || produto.nome_prod;
    const quantidade =
      prompt("Quantidade:", produto.quantidade) || produto.quantidade;
    const valor = prompt("Preço:", produto.valor) || produto.valor;
    const dat_validade =
      prompt(
        "Data de VALIDADE (YYYY-MM-DD):",
        produto.dat_validade?.split("T")[0],
      ) || produto.dat_validade;
    const dat_ent =
      prompt("Data de ENTRADA (YYYY-MM-DD):", produto.dat_ent?.split("T")[0]) ||
      produto.dat_ent;
    const dat_saida =
      prompt("Data de SAÍDA (YYYY-MM-DD):", produto.dat_saida?.split("T")[0]) ||
      produto.dat_saida;
    const caracteristicas =
      prompt("Características:", produto.caracteristicas) ||
      produto.caracteristicas;
    const resposta = await fetch(`http://localhost:3000/editar/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nome_p,
        quantidade,
        valor,
        dat_validade,
        dat_ent,
        dat_saida,
        caracteristicas,
      }),
    });
    if (resposta.status != 203) return alert("Produto não atualizado");
    window.location.reload();
  } catch (error) {
    console.error("Erro de rede:", error);
    alert("Servidor indisponível");
  }
}

async function deletar(id) {
  if (!confirm("Tem certeza que deseja deletar este produto?")) return;
  try {
    const resposta = await fetch(`http://localhost:3000/deletar/${id}`, {
      method: "DELETE",
    });
    if (resposta.status != 200) return alert("Produto não deletado");
    window.location.reload();
  } catch (error) {
    console.error("Erro de rede:", error);
    alert("Servidor indisponível");
  }
}

input.addEventListener("input", async () => {
  const termo = input.value.trim();
    try {
      const resposta = await fetch(
        `http://localhost:3000/produtos?search=${encodeURIComponent(termo)}`
      );

      if (!resposta.ok) {
        throw new Error("Erro na resposta do servidor");
      }
      const lista = await resposta.json();
      renderTabela(lista);
    } catch (err) {
      console.error("Erro na busca:", err);
    }
});

function renderTabela(lista) {
  tbody.innerHTML='';
  lista.forEach((objeto) => {
    const tr = document.createElement("tr");
    const dataFormatada = new Date(objeto.dat_validade).toLocaleDateString(
      "pt-BR",
    );
    const dataFentrada = new Date(objeto.dat_ent).toLocaleString("pt-BR", {
      dateStyle: "short",
      timeStyle: "short",
    });
    const dataFsaida = new Date(objeto.dat_saida).toLocaleString("pt-BR", {
      dateStyle: "short",
      timeStyle: "short",
    });
    const quantidadeMin = 20;
    if (objeto.quantidade < quantidadeMin) {
      alert(
        `${objeto.nome_prod.toUpperCase()} está acabando ${objeto.quantidade}`,
      );
    }

    tr.innerHTML = `      
          <td>${objeto.nome_prod}</td>
          <td>${objeto.quantidade}</td>
          <td>${objeto.unid_med}</td>
          <td>${objeto.valor}</td>
          <td>${dataFormatada}</td>
          <td>${dataFentrada}</td>
          <td>${dataFsaida}</td>
          <td>${objeto.caracteristicas}</td>
          <td><button id="editar${objeto.id_prod}" class="editar" onclick="editar(${objeto.id_prod})">✏️</button><button id="deletar${objeto.id_prod}" class="deletar"onclick="deletar(${objeto.id_prod})">🗑️</button></td>
        `;
    tbody.appendChild(tr);
  });
}
