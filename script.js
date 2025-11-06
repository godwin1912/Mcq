const quizData = [
  {
    question: "What is the capital of Japan?",
    options: ["Bangkok", "Seoul", "Beijing", "Tokyo"],
    answer: "Tokyo"
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Jupiter", "Venus"],
    answer: "Mars"
  },
  {
    question: "Who painted the Mona Lisa?",
    options: ["Vincent van Gogh", "Leonardo da Vinci", "Pablo Picasso", "Michelangelo"],
    answer: "Leonardo da Vinci"
  },
  {
    question: "Which gas do plants absorb from the atmosphere?",
    options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
    answer: "Carbon Dioxide"
  },
  {
    question: "What is the largest mammal in the world?",
    options: ["Elephant", "Blue Whale", "Giraffe", "Shark"],
    answer: "Blue Whale"
  }
];

let currentQuestion = 0;
let score = 0;
let timeLeft = 30;
let timer;

const questionElement = document.querySelector(".question");
const optionsContainer = document.querySelector(".options");
const scoreElement = document.getElementById("score");
const timeElement = document.getElementById("time");
const progressElement = document.querySelector(".progress");

function loadQuestion() {
  const current = quizData[currentQuestion];
  questionElement.textContent = current.question;
  progressElement.textContent = `${currentQuestion + 1}/${quizData.length}`;
  
  optionsContainer.innerHTML = "";
  current.options.forEach((opt, index) => {
    const div = document.createElement("div");
    div.classList.add("option");
    div.innerHTML = `${opt}<span class="number">${index + 1}</span>`;
    div.addEventListener("click", () => checkAnswer(opt));
    optionsContainer.appendChild(div);
  });

  // Reset timer
  timeLeft = 30;
  timeElement.textContent = timeLeft;
  clearInterval(timer);
  timer = setInterval(updateTimer, 1000);
}

function updateTimer() {
  timeLeft--;
  timeElement.textContent = timeLeft;
  if (timeLeft <= 0) {
    clearInterval(timer);
    nextQuestion();
  }
}

function checkAnswer(selected) {
  clearInterval(timer);
  const correctAnswer = quizData[currentQuestion].answer;
  if (selected === correctAnswer) {
    score++;
    scoreElement.textContent = score;
  }
  nextQuestion();
}

function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  document.querySelector(".quiz-container").innerHTML = `
    <h1 style="color:#ffb347;">Quiz Finished!</h1>
    <h2>Your Score: ${score} / ${quizData.length}</h2>
    <button onclick="location.reload()" 
      style="padding:10px 20px; font-size:1em; border:none; border-radius:10px; background:#ff7300; color:#fff; cursor:pointer;">
      Play Again
    </button>
  `;
}

