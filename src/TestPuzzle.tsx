import { Puzzle } from "./Puzzle";

type TestPuzzleProps = {
  solution?: string;
};

export function TestPuzzle({ solution }: TestPuzzleProps) {
  return (
    <Puzzle title="newTest" solution={solution}>
      <div className="secret">
        <div id="message"></div>
        <div id="board"></div>
        {/* Test */}
        {/* <script>
                    const WORDS = ["APPLE", "BRAVE", "CRANE", "DRIVE", "FLAME", "GHOST", "LIGHT", "PLANT"];
                    const targetWord = WORDS[Math.floor(Math.random() * WORDS.length)];
                    
                    const ROWS = 6;
                    const COLS = 5;
                    let currentRow = 0;
                    let currentCol = 0;
                    let gameOver = false;
                    let grid = Array.from({ length: ROWS }, () => Array(COLS).fill(""));

                    const board = document.getElementById("board");
                    const messageEl = document.getElementById("message");

                    // 1. Build the 6x5 grid dynamically
                    for (let r = 0; r < ROWS; r++) {
                    const rowEl = document.createElement("div");
                    rowEl.className = "row";
                    for (let c = 0; c < COLS; c++) {
                        const tileEl = document.createElement("div");
                        tileEl.className = "tile";
                        tileEl.id = `tile-${r}-${c}`;
                        rowEl.appendChild(tileEl);
                    }
                    board.appendChild(rowEl);
                    }

                    // 2. Listen for physical keyboard input
                    document.addEventListener("keydown", (e) => {
                    if (gameOver) return;
                    const key = e.key.toUpperCase();

                    if (key === "BACKSPACE") {
                        deleteLetter();
                    } else if (key === "ENTER") {
                        submitGuess();
                    } else if (/^[A-Z]$/.test(key)) {
                        addLetter(key);
                    }
                    });

                    function addLetter(letter) {
                    if (currentCol < COLS) {
                        grid[currentRow][currentCol] = letter;
                        document.getElementById(`tile-${currentRow}-${currentCol}`).textContent = letter;
                        currentCol++;
                    }
                    }

                    function deleteLetter() {
                    if (currentCol > 0) {
                        currentCol--;
                        grid[currentRow][currentCol] = "";
                        document.getElementById(`tile-${currentRow}-${currentCol}`).textContent = "";
                    }
                    }

                    // 3. Evaluate the guess (handles duplicate letters accurately)
                    function submitGuess() {
                    if (currentCol < COLS) {
                        showMessage("Not enough letters");
                        return;
                    }

                    const guess = grid[currentRow].join("");
                    const targetLetters = targetWord.split("");
                    const statuses = Array(COLS).fill("absent");

                    // First pass: mark exact matches (Green)
                    for (let i = 0; i < COLS; i++) {
                        if (guess[i] === targetLetters[i]) {
                        statuses[i] = "correct";
                        targetLetters[i] = null; // Consume letter so it isn't double-counted
                        }
                    }

                    // Second pass: mark misplaced letters (Yellow)
                    for (let i = 0; i < COLS; i++) {
                        if (statuses[i] === "correct") continue;
                        const foundIndex = targetLetters.indexOf(guess[i]);
                        if (foundIndex !== -1) {
                        statuses[i] = "present";
                        targetLetters[foundIndex] = null;
                        }
                    }

                    // Apply colors to tiles
                    for (let i = 0; i < COLS; i++) {
                        const tile = document.getElementById(`tile-${currentRow}-${i}`);
                        tile.classList.add(statuses[i]);
                    }

                    // Check win/loss conditions
                    if (guess === targetWord) {
                        showMessage("Splendid! You win!");
                        gameOver = true;
                    } else if (currentRow === ROWS - 1) {
                        showMessage(`Game Over! The word was ${targetWord}`);
                        gameOver = true;
                    } else {
                        currentRow++;
                        currentCol = 0;
                    }
                    }

                    function showMessage(msg) {
                    messageEl.textContent = msg;
                    setTimeout(() => { if (!gameOver) messageEl.textContent = ""; }, 2000);
                    }
                </script> */}
      </div>
    </Puzzle>
  );
}
