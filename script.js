function Gameboard() {
  const rows = 3;
  const cols = 3;
  const board = [];

  for(let i = 0; i < rows; i++) {
    board[i] = [];
    for(let j = 0; j < cols; j++) {
      board[i].push(Cell());
    }
  }

  const getBoard = () => board;

  const placeToken = (row, col, player) => {
    if (board[row][col].getValue() !== " ") {
      console.log("That spot is already taken!");
      return false;
    }

    board[row][col].addToken(player);
    return true;
  }

  const printBoard = () => {
    const boardWithCellValues = board.map((row) =>
      row.map((cell) => cell.getValue())
    );
    console.log(boardWithCellValues);
  };

  return {
    getBoard,
    placeToken,
    printBoard,
  };
}

function Cell() {
  let value = " ";

  const addToken = (player) => {
    value = player;
  };

  const getValue = () => value;

  return {
    addToken,
    getValue,
  };
}

function GameController(playerOne = "First", playerTwo = "Second") {
  const board = Gameboard();
  let stopGame = false;
  const players = [
    {
      name: playerOne,
      token: "X",
    },
    {
      name: playerTwo,
      token: "O",
    },
  ];

  let activePlayer = players[0];

  const togglePlayer = () => {
    activePlayer = activePlayer === players[0] ? players[1] : players[0];
  }

  const getActivePlayer = () => activePlayer;

  const checkWinner = () => {
    const currentBoard = board.getBoard();
    const token = getActivePlayer().token;
      if(token === currentBoard[0][0].getValue() && token === currentBoard[0][1].getValue() && token === currentBoard[0][2].getValue()) {
        console.log("Winner!!");
        return true;
      }
      else if(getActivePlayer().token === currentBoard[1][0].getValue() && token === currentBoard[1][1].getValue() && token === currentBoard[1][2].getValue()) {
        console.log("Winner!!");
        return true;
      }
      else if(token === currentBoard[2][0].getValue() && token === currentBoard[2][1].getValue() && token === currentBoard[2][2].getValue()) {
        console.log("Winner!!");
        return true;
      }
        else if(token === currentBoard[0][0].getValue() && token === currentBoard[1][0].getValue() && token === currentBoard[2][0].getValue()) {
        console.log("Winner!!");
        return true;
      }
      else if(token === currentBoard[0][1].getValue() && token === currentBoard[1][1].getValue() && token === currentBoard[2][1].getValue()) {
        console.log("Winner!!");
        return true;
      }
      else if(token === currentBoard[0][2].getValue() && token === currentBoard[1][2].getValue() && token === currentBoard[2][2].getValue()) {
        console.log("Winner!!");
        return true;
      }
      else if(token === currentBoard[0][0].getValue() && token === currentBoard[1][1].getValue() && token === currentBoard[2][2].getValue()) {
        console.log("Winner!!");
        return true;
      }
      else if(token === currentBoard[2][0].getValue() && token === currentBoard[1][1].getValue() && token === currentBoard[0][2].getValue()) {
        console.log("Winner!!");
        return true;
      }
      else {
        console.log("LOSER");
        return false;
      }
  }

  const printNewRound = () => {
    board.printBoard();
    console.log(`${getActivePlayer().name}'s turn.`)
  };

  const playRound = (rows, cols) => {
    while (stopGame === false) {
      console.log(`Dropping ${getActivePlayer().name}'s token into ${rows},${cols}`);
      const movePlaced = board.placeToken(rows, cols, getActivePlayer().token);

      if (!movePlaced) {
        printNewRound();
        return;
      }

      // Check for winner / tie logic here
      const winner = checkWinner();
      if(winner === true) {
        console.log(`${getActivePlayer().name} is the Winner!`);
        stopGame = true;
      }
      togglePlayer();
      printNewRound();
      };
    }
    printNewRound();

  return {
    playRound,
    getActivePlayer,
    checkWinner,
  };


};

const game = GameController();
