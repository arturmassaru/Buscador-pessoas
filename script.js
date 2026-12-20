// Lista de pessoas (cada uma com nome e idade)
const pessoas = [
  { nome: "Ana", idade: 26 },
  { nome: "Artur", idade: 31 },
  { nome: "Jonathan", idade: 32 },
  { nome: "Lucas", idade: 28 },
  { nome: "Luísa", idade: 23 },
];

// Pega os elementos do HTML pelo id
const campoNome = document.getElementById("nome");
const botaoBuscar = document.getElementById("botao-buscar");
const botaoApagar = document.getElementById("botao-apagar");
const botaoAdicionar = document.getElementById("botao-adicionar");
const resultados = document.getElementById("resultados");

// Mostra uma lista de pessoas na tela
function mostrar(lista) {
  resultados.innerHTML = ""; // limpa a tela

  // Se a lista estiver vazia, avisa e para
  if (lista.length === 0) {
    const item = document.createElement("li");
    item.textContent = "Nenhuma pessoa encontrada.";
    resultados.appendChild(item);
    return;
  }

  // Cria um <li> para cada pessoa
  lista.forEach((pessoa) => {
    const item = document.createElement("li");
    item.textContent = pessoa.nome + " - " + pessoa.idade + " anos";
    resultados.appendChild(item);
  });
}

// BUSCAR: procura pessoas pelo nome
function buscar() {
  // Tira espaços das pontas e deixa tudo minúsculo
  const nomeDigitado = campoNome.value.trim().toLowerCase();

  // Guarda quem tem o texto digitado no nome ("lu" acha Lucas e Luísa)
  // Com o campo vazio, mostra todo mundo
  const encontrados = pessoas.filter((pessoa) =>
    pessoa.nome.toLowerCase().includes(nomeDigitado)
  );

  mostrar(encontrados);
}

// ADICIONAR: coloca uma pessoa nova na lista
function adicionar() {
  const nome = campoNome.value.trim();

  // Não deixa adicionar com o campo vazio
  if (nome === "") {
    alert("Digite um nome para adicionar.");
    return;
  }

  // Não deixa adicionar um nome que já existe
  const jaExiste = pessoas.some(
    (pessoa) => pessoa.nome.toLowerCase() === nome.toLowerCase()
  );
  if (jaExiste) {
    alert(nome + " já está na lista.");
    return;
  }

  // Pergunta a idade numa janelinha e converte o texto em número
  const idade = Number(prompt("Qual a idade de " + nome + "?"));

  // Se não for um número válido, cancela
  if (!idade || idade < 0) {
    alert("Idade inválida.");
    return;
  }

  pessoas.push({ nome: nome, idade: idade }); // adiciona no fim da lista
  campoNome.value = "";                        // limpa o campo
  mostrar(pessoas);                            // mostra a lista atualizada
}

// APAGAR: limpa o campo e os resultados
function apagar() {
  campoNome.value = "";
  resultados.innerHTML = "";
}

// Liga cada botão à sua função
botaoBuscar.addEventListener("click", buscar);
botaoAdicionar.addEventListener("click", adicionar);
botaoApagar.addEventListener("click", apagar);