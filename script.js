// Listas de frases de amor e de fé.
// Depois você pode trocar, adicionar, personalizar com suas próprias frases 💛

const frasesAmor = [
  "Seu sorriso ilumina o meu dia mais do que qualquer sol.",
  "Amar é escolher a mesma pessoa todos os dias, mesmo quando a rotina tenta atrapalhar.",
  "Você é a resposta bonita para um pedido que eu nem sabia fazer.",
  "O amor verdadeiro não é perfeito, mas é sincero, paciente e cheio de cuidado.",
  "Tem gente que é abraço até quando está longe."
];

const frasesFe = [
  "Tenha calma: Deus está fazendo por você coisas que você nem imagina.",
  "A fé não tira as provações, mas coloca esperança em cada passo.",
  "Quando faltar força, lembre-se: você nunca caminha sozinha.",
  "Entregue o que você não consegue controlar e descanse o coração.",
  "Até nos dias difíceis, algo bom está sendo construído dentro de você."
];

// Pega os elementos do HTML
const fraseTexto = document.getElementById("frase-texto");
const fraseTipo = document.getElementById("frase-tipo");
const btnAmor = document.getElementById("btn-amor");
const btnFe = document.getElementById("btn-fe");
const btnAleatoria = document.getElementById("btn-aleatoria");

// Funções para sortear frases
function pegarFraseAleatoria(lista) {
  const indice = Math.floor(Math.random() * lista.length);
  return lista[indice];
}

function mostrarFraseAmor() {
  const frase = pegarFraseAleatoria(frasesAmor);
  fraseTexto.textContent = frase;
  fraseTipo.textContent = "💖 Frase de Amor";
}

function mostrarFraseFe() {
  const frase = pegarFraseAleatoria(frasesFe);
  fraseTexto.textContent = frase;
  fraseTipo.textContent = "🙏 Frase de Fé";
}

function mostrarFraseAleatoria() {
  // Escolhe qual lista usar: 0 = amor, 1 = fé
  const escolherLista = Math.random() < 0.5 ? "amor" : "fe";

  if (escolherLista === "amor") {
    mostrarFraseAmor();
  } else {
    mostrarFraseFe();
  }
}

// Liga os botões às funções
btnAmor.addEventListener("click", mostrarFraseAmor);
btnFe.addEventListener("click", mostrarFraseFe);
btnAleatoria.addEventListener("click", mostrarFraseAleatoria);

// Opcional: já mostrar uma frase aleatória quando abrir o app
mostrarFraseAleatoria();
