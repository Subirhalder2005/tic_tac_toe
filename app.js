let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnMsg = document.querySelector("#turn-msg");
const winningLine = document.querySelector("#winning-line");

let turnO = true; //playerX, playerO
let count = 0; //To Track Draw

const winPatterns = [
    [0,1,2,"h1"],
    [3,4,5,"h2"],
    [6,7,8,"h3"],

    [0,3,6,"v1"],
    [1,4,7,"v2"],
    [2,5,8,"v3"],

    [0,4,8,"d1"],
    [2,4,6,"d2"]
];

const resetGame = () => {
  turnO = true;
  count = 0;
  enableBoxes();
  msgContainer.classList.add("hide");
  turnMsg.innerText = "O's turn";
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

    switch(pattern){

        case "h1":
            winningLine.style.width = "300px";
            winningLine.style.top = "50px";
            winningLine.style.left = "10px";
            winningLine.style.transform = "rotate(0deg)";
            break;

        case "h2":
            winningLine.style.width = "300px";
            winningLine.style.top = "150px";
            winningLine.style.left = "10px";
            winningLine.style.transform = "rotate(0deg)";
            break;

        case "h3":
            winningLine.style.width = "300px";
            winningLine.style.top = "250px";
            winningLine.style.left = "10px";
            winningLine.style.transform = "rotate(0deg)";
            break;

        case "v1":
            winningLine.style.width = "300px";
            winningLine.style.top = "0px";
            winningLine.style.left = "55px";
            winningLine.style.transform = "rotate(90deg)";
            break;

        case "v2":
            winningLine.style.width = "300px";
            winningLine.style.top = "0px";
            winningLine.style.left = "155px";
            winningLine.style.transform = "rotate(90deg)";
            break;

        case "v3":
            winningLine.style.width = "300px";
            winningLine.style.top = "0px";
            winningLine.style.left = "255px";
            winningLine.style.transform = "rotate(90deg)";
            break;

        case "d1":
            winningLine.style.width = "420px";
            winningLine.style.top = "0px";
            winningLine.style.left = "20px";
            winningLine.style.transform = "rotate(45deg)";
            break;

        case "d2":
            winningLine.style.width = "420px";
            winningLine.style.top = "300px";
            winningLine.style.left = "10px";
            winningLine.style.transform = "rotate(-45deg)";
            break;
    }
};

const checkWinner = () => {
  for (let pattern of winPatterns) {
    let pos1Val = boxes[pattern[0]].innerText;
    let pos2Val = boxes[pattern[1]].innerText;
    let pos3Val = boxes[pattern[2]].innerText;

    if (pos1Val != "" && pos2Val != "" && pos3Val != "") {
      if (pos1Val === pos2Val && pos2Val === pos3Val) {
        drawWinningLine(pattern[3]);
        showWinner(pos1Val);
        return true;
      }
    }
  }
};

newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);