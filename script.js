function showSection(sectionId) {
  document.querySelectorAll('.section').forEach(section => {
    section.classList.remove('active');
  });
  document.getElementById(sectionId).classList.add('active');

  if (sectionId === 'quiz') {
    iniciarQuiz();
  }
}

// Calculadora de Água
function calcularAgua() {
  const area = parseFloat(document.getElementById('area').value);
  const cultura = parseFloat(document.getElementById('cultura').value);
  const dias = parseFloat(document.getElementById('dias').value);

  if (!area || !dias) {
    alert("Preencha todos os campos!");
    return;
  }

  const consumo = Math.round(area * 10000 * cultura * dias * 0.85);
  const economia = Math.round(consumo * 0.4);

  document.getElementById('resultadoAgua').innerHTML = `
    <p class="text-3xl font-bold text-green-700">Consumo estimado: ${consumo.toLocaleString('pt-BR')} litros</p>
    <p class="text-xl mt-4 text-green-600">Você pode economizar até <strong>${economia.toLocaleString('pt-BR')} litros</strong></p>
  `;
  document.getElementById('resultadoAgua').classList.remove('hidden');
}

// Quiz
let perguntaAtual = 0;
let pontuacao = 0;

const perguntas = [
  {
    pergunta: "Qual prática ajuda a recuperar os nutrientes do solo?",
    opcoes: ["Queimar a palha", "Rotação de culturas", "Usar mais agrotóxico", "Plantar sempre a mesma"],
    correta: 1
  },
  {
    pergunta: "Qual é o principal objetivo da agricultura sustentável?",
    opcoes: ["Produzir mais a qualquer custo", "Preservar o meio ambiente", "Ganhar mais dinheiro", "Eliminar todas as pragas"],
    correta: 1
  },
  {
    pergunta: "Qual energia renovável é mais usada no campo?",
    opcoes: ["Carvão", "Energia Solar", "Petróleo", "Nuclear"],
    correta: 1
  }
];

function iniciarQuiz() {
  perguntaAtual = 0;
  pontuacao = 0;
  mostrarPergunta();
}

function mostrarPergunta() {
  const p = perguntas[perguntaAtual];
  document.getElementById('pergunta').textContent = p.pergunta;

  let html = '';
  p.opcoes.forEach((opcao, index) => {
    html += `<button onclick="responder(${index})" class="w-full p-5 text-left border rounded-2xl hover:bg-green-50 transition-all">${opcao}</button>`;
  });
  document.getElementById('opcoes').innerHTML = html;
}

function responder(indice) {
  if (indice === perguntas[perguntaAtual].correta) pontuacao++;
  perguntaAtual++;

  if (perguntaAtual < perguntas.length) {
    mostrarPergunta();
  } else {
    mostrarResultadoQuiz();
  }
}

function mostrarResultadoQuiz() {
  const percent = Math.round((pontuacao / perguntas.length) * 100);
  document.getElementById('quizContainer').innerHTML = `
    <div class="text-center py-12">
      <h3 class="text-5xl font-bold text-green-700 mb-4">${pontuacao} / ${perguntas.length}</h3>
      <p class="text-3xl mb-6">${percent}% de acerto</p>
      <button onclick="location.reload()" class="btn-modern bg-green-700 text-white px-10 py-4 rounded-2xl text-lg">Refazer Quiz</button>
    </div>
  `;
}

// Pegada Ambiental
function calcularPegada() {
  const valor = parseInt(document.getElementById('q1').value);
  let msg = valor <= 2 ? "🌱 Excelente! Baixo impacto ambiental." :
            valor <= 4 ? "👍 Bom, mas ainda pode melhorar." : 
            "⚠️ Alto impacto. Reduza o uso de agrotóxicos.";

  document.getElementById('resultadoPegada').innerHTML = `<p class="text-2xl font-semibold">${msg}</p>`;
  document.getElementById('resultadoPegada').classList.remove('hidden');
}

// Iniciar
document.addEventListener('DOMContentLoaded', () => {
  showSection('home');
});