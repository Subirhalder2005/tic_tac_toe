let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnMsg = document.querySelector("#turn-msg");
const game = document.querySelector(".game");
const winningLine = document.querySelector("#winning-line");

let turnO = true; //playerX, playerO
let count = 0; //To Track Draw

const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],

    [0,3,6],
    [1,4,7],
    [2,5,8],

    [0,4,8],
    [2,4,6]
];

const resetGame = () => {
  turnO = true;
  count = 0;
  enableBoxes();
  msgContainer.classList.add("hide");
  turnMsg.innerText = "O's turn";
  winningLine.style.display = "none";
};

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turnO) {
      //playerO
      
      box.innerText = "O";
      turnO = false;
      turnMsg.innerText = "X's turn";
    
    } else {
      //playerX
      box.innerText = "X";
      turnO = true;
      turnMsg.innerText = "o's turn";
    }
    box.disabled = true;
    count++;

    let isWinner = checkWinner();

    if (count === 9 && !isWinner) {
      gameDraw();
    }
  });
});

const gameDraw = () => {
  msg.innerText = `Game was a Draw.`;
  msgContainer.classList.remove("hide");
  disableBoxes();
};

const disableBoxes = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};

const enableBoxes = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
  }
};

const showWinner = (winner) => {
  msg.innerText = `Congratulations, Winner is ${winner}`;
  msgContainer.classList.remove("hide");
  disableBoxes();
};

const drawWinningLine = (pattern) => {
  winningLine.style.display = "block";

  const firstBox = boxes[pattern[0]].getBoundingClientRect();
  const lastBox = boxes[pattern[2]].getBoundingClientRect();
  const gameRect = game.getBoundingClientRect();
  const startX = firstBox.left + firstBox.width / 2 - gameRect.left;
  const startY = firstBox.top + firstBox.height / 2 - gameRect.top;
  const endX = lastBox.left + lastBox.width / 2 - gameRect.left;
  const endY = lastBox.top + lastBox.height / 2 - gameRect.top;
  const length = Math.hypot(endX - startX, endY - startY);
  const angle = Math.atan2(endY - startY, endX - startX) * (180 / Math.PI);

  winningLine.style.left = `${startX}px`;
  winningLine.style.top = `${startY - winningLine.offsetHeight / 2}px`;
  winningLine.style.width = `${length}px`;
  winningLine.style.transform = `rotate(${angle}deg)`;
};

const checkWinner = () => {
  for (let pattern of winPatterns) {
    let pos1Val = boxes[pattern[0]].innerText;
    let pos2Val = boxes[pattern[1]].innerText;
    let pos3Val = boxes[pattern[2]].innerText;

    if (pos1Val != "" && pos2Val != "" && pos3Val != "") {
      if (pos1Val === pos2Val && pos2Val === pos3Val) {
        drawWinningLine(pattern);
        showWinner(pos1Val);
        return true;
      }
    }
  }
};

newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);