const questions = [
  {
    question: "Qual é o maior planeta do sistema solar?",
    answers: ["Terra", "Marte", "Júpiter", "Vênus"],
    correct: 2
  },
  {
    question: "Quem pintou a Mona Lisa?",
    answers: ["Leonardo da Vinci", "Picasso", "Van Gogh", "Michelangelo"],
    correct: 0
  },
  {
    question: "Qual é o país do samba?",
    answers: ["Argentina", "Brasil", "México", "Portugal"],
    correct: 1
  }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("next-btn");
const resultEl = document.getElementById("result");

function showQuestion() {
  const q = questions[currentQuestion];
  questionEl.textContent = q.question;
  answersEl.innerHTML = "";

  q.answers.forEach((answer, index) => {
    const btn = document.createElement("button");
    btn.textContent = answer;
    btn.onclick = () => selectAnswer(index);
    answersEl.appendChild(btn);
  });
}

function selectAnswer(index) {
  const q = questions[currentQuestion];
  if (index === q.correct) score++;
  nextBtn.style.display = "block";
}

nextBtn.addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    showQuestion();
    nextBtn.style.display = "none";
  } else {
    showResult();
  }
});

function showResult() {
  questionEl.textContent = "Fim do Quiz!";
  answersEl.innerHTML = "";
  resultEl.textContent = `Você acertou ${score} de ${questions.length} perguntas.`;
  resultEl.classList.remove("hidden");
  nextBtn.style.display = "none";
}

showQuestion();
