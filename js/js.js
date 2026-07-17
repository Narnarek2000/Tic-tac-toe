let board = [
  ["_", "_", "_"],
  ["_", "_", "_"],
  ["_", "_", "_"]
];

let player = "x";
let gameOver = false;
let cells = document.querySelectorAll(".cell");
let info = document.querySelector("#info");
let restart = document.querySelector("#restart");

cells.forEach(function (cell, index) {
  cell.onclick = function () {
    if (gameOver) {
      return;
    }
    let row = Math.floor(index / 3);
    let column = index % 3;
    if (board[row][column] !== "_") {
      return;
    }
    board[row][column] = player;
    cell.innerHTML = player;
    if (checkWin()) {
      info.innerHTML = "Winner: " + player;
      gameOver = true;
      return;
    }
    if (checkDraw()) {
      info.innerHTML = "Draw";
      gameOver = true;
      return;
    }
    if (player === "x") {
      player = "o";
    }
    else {
      player = "x";
    }
    info.innerHTML = "Turn: " + player;
  };
});


function checkWin() {
  for (let i = 0; i < 3; i++) {
    if (
      board[i][0] !== "_" && board[i][0] === board[i][1] && board[i][1] === board[i][2] ) 
      {
      return true;
    }
  }

  for (let i = 0; i < 3; i++) {
    if (
      board[0][i] !== "_" &&board[0][i] === board[1][i] && board[1][i] === board[2][i]
    ) {
      return true;
    }
  }
  if (
    board[0][0] !== "_" && board[0][0] === board[1][1] && board[1][1] === board[2][2]
  ) 
  {
    return true;
  }

  if (
    board[0][2] !== "_" && board[0][2] === board[1][1] && board[1][1] === board[2][0]) 
    {
    return true;
  }
  return false;
}

function checkDraw() {
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      if (board[i][j] === "_") {
        return false;
      }
    }
  }
  return true;
}

restart.onclick = function () {
  board = [
    ["_", "_", "_"],
    ["_", "_", "_"],
    ["_", "_", "_"]
  ];
  cells.forEach(function (cell) {
    cell.innerHTML = "";
  });
  player = "x";
  gameOver = false;
  info.innerHTML = "Turn: X";
};