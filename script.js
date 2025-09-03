const board = document.getElementById("game-board");
const timerDisplay = document.getElementById("timer");
const scoreDisplay = document.getElementById("score");
const startBtn = document.getElementById("start-btn");

let cards = ["🧙", "🧙", "🦐", "🦐", "🧙", "🦐", "🧙", "🦐"];
let flippedCards = [];
let score = 0;
let timeLeft = 60;
let gameInterval;

function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

function createBoard() {
  board.innerHTML = "";
  flippedCards = [];
  shuffle(cards).forEach(symbol => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.symbol = symbol;
    card.addEventListener("click", flipCard);
    board.appendChild(card);
  });
}

function flipCard() {
  if (this.classList.contains("flipped") || flippedCards.length === 2) return;

  this.textContent = this.dataset.symbol;
  this.classList.add("flipped");
  flippedCards.push(this);

  if (flippedCards.length === 2) {
    setTimeout(checkMatch, 600);
  }
}

function checkMatch() {
  const [first, second] = flippedCards;
  if (first.dataset.symbol === second.dataset.symbol) {
    score += 10;
    scoreDisplay.textContent = "Score: " + score;
  } else {
    first.textContent = "";
    second.textContent = "";
    first.classList.remove("flipped");
    second.classList.remove("flipped");
  }
  flippedCards = [];
}

function startGame() {
  score = 0;
  timeLeft = 60;
  scoreDisplay.textContent = "Score: 0";
  timerDisplay.textContent = "Time left: 60s";
  createBoard();

  clearInterval(gameInterval);
  gameInterval = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = "Time left: " + timeLeft + "s";
    if (timeLeft <= 0) {
      clearInterval(gameInterval);
      alert("Time is up! Final Score: " + score);
    }
  }, 1000);
}

startBtn.addEventListener("click", startGame);
