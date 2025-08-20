let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;

const winningCombinations = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

const boardContainer = document.getElementById("board");
const statusText = document.getElementById("status");

// Create board cells
function renderBoard() {
  boardContainer.innerHTML = "";
  board.forEach((cell, index) => {
    const cellDiv = document.createElement("div");
    cellDiv.classList.add("cell");
    cellDiv.innerText = cell;
    cellDiv.addEventListener("click", () => handleClick(index));
    boardContainer.appendChild(cellDiv);
  });
}

// Handle cell click
function handleClick(index) {
  if (board[index] !== "" || !gameActive) return;

  board[index] = currentPlayer;
  renderBoard();
  checkWinner();

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  if (gameActive) {
    statusText.innerText = `Player ${currentPlayer}'s turn`;
  }
}

// Check winner
function checkWinner() {
  let roundWon = false;

  for (let i = 0; i < winningCombinations.length; i++) {
    const [a, b, c] = winningCombinations[i];
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      roundWon = true;
      break;
    }
  }

  if (roundWon) {
    statusText.innerText = `🎉 Player ${currentPlayer} Wins!`;
    gameActive = false;
    return;
  }

  if (!board.includes("")) {
    statusText.innerText = "It's a Draw! 🤝";
    gameActive = false;
  }
}

// Reset game
function resetGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameActive = true;
  statusText.innerText = "Player X's turn";
  renderBoard();
}

// Initialize
renderBoard();
