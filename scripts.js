// URL CrudCrud
const API = "https://crudcrud.com/api/22be5d59b3424e9eafd2ad9abfb277c4/clientes";

const form = document.getElementById("form");
const lista = document.getElementById("lista");

// Cadastrar (POST)
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;

  const cliente = { nome, email };

  try {
    await fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(cliente)
    });

    form.reset();
    carregarClientes();

  } catch (error) {
    console.error("Erro ao cadastrar:", error);
  }
});

// Listar clientes (GET)
async function carregarClientes() {
  lista.innerHTML = "";

  try {
    const response = await fetch(API);
    const dados = await response.json();

    dados.forEach(cliente => {
      const li = document.createElement("li");

      li.innerHTML = `
        ${cliente.nome} - ${cliente.email}
        <button onclick="excluirCliente('${cliente._id}')">Excluir</button>
      `;

      lista.appendChild(li);
    });

  } catch (error) {
    console.error("Erro ao carregar:", error);
  }
}

// Excluir clientes (DELETE)
async function excluirCliente(id) {
  try {
    await fetch(`${API}/${id}`, {
      method: "DELETE"
    });

    carregarClientes();

  } catch (error) {
    console.error("Erro ao excluir:", error);
  }
}

// Inicialização
carregarClientes();