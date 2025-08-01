
    const startBtn = document.getElementById('startBtn');
    const startScreen = document.getElementById('start-screen');
    const gameScreen = document.getElementById('game-screen');
    const grid = document.getElementById('grid');
    const status = document.getElementById('status');

    let currentPlayer = "X";
    let board = Array(9).fill("");
    let gameActive = true;

    const winPatterns = [
      [0,1,2], [3,4,5], [6,7,8], // Rows
      [0,3,6], [1,4,7], [2,5,8], // Columns
      [0,4,8], [2,4,6]           // Diagonals
    ];

    const speak = (text) => {
      const msg = new SpeechSynthesisUtterance(text);
      window.speechSynthesis.speak(msg);
    };

    startBtn.addEventListener('click', () => {
      startScreen.classList.remove('active');
      gameScreen.classList.add('active');
      startGame();
    });

    function startGame() {
      grid.innerHTML = "";
      board = Array(9).fill("");
      currentPlayer = "X";
      gameActive = true;
      status.innerText = `${currentPlayer}'s turn`;
      speak("Game Started! X's turn");

      for (let i = 0; i < 9; i++) {
        const cell = document.createElement('div');
        cell.classList.add('cell');
        cell.dataset.index = i;
        cell.addEventListener('click', handleClick);
        grid.appendChild(cell);
      }

      
      const oldLine = document.querySelector('.line');
      if (oldLine) oldLine.remove();
    }

    function handleClick(e) {
      const index = e.target.dataset.index;
      if (board[index] !== "" || !gameActive) return;

      board[index] = currentPlayer;
      e.target.innerText = currentPlayer;
      speak(`${currentPlayer} clicked box ${parseInt(index) + 1}`);

      const winData = checkWin();
      if (winData) {
        status.innerText = `${currentPlayer} wins!`;
        speak(`${currentPlayer} wins!`);
        gameActive = false;
        drawWinLine(winData);
        return;
      }

      if (!board.includes("")) {
        status.innerText = "It's a draw!";
        speak("It's a draw!");
        gameActive = false;
        return;
      }

      currentPlayer = currentPlayer === "X" ? "O" : "X";
      status.innerText = `${currentPlayer}'s turn`;
      speak(`${currentPlayer}'s turn`);
    }

    function checkWin() {
      for (let pattern of winPatterns) {
        const [a, b, c] = pattern;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
          return pattern; // return winning combination
        }
      }
      return null;
    }

    function drawWinLine(pattern) {
      const cellRects = pattern.map(i => {
        const cell = document.querySelector(`.cell[data-index='${i}']`);
        return cell.getBoundingClientRect();
      });

      const gridRect = grid.getBoundingClientRect();
      const x1 = cellRects[0].left + cellRects[0].width / 2;
      const y1 = cellRects[0].top + cellRects[0].height / 2;
      const x2 = cellRects[2].left + cellRects[2].width / 2;
      const y2 = cellRects[2].top + cellRects[2].height / 2;

      const length = Math.hypot(x2 - x1, y2 - y1);
      const angle = Math.atan2(y2 - y1, x2 - x1) * (180 / Math.PI);

      const line = document.createElement('div');
      line.classList.add('line');
      line.style.width = `${length}px`;
      line.style.left = `${x1 - gridRect.left}px`;
      line.style.top = `${y1 - gridRect.top}px`;
      line.style.transform = `rotate(${angle}deg)`;
      grid.appendChild(line);
    }
