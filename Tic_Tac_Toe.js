let boxes = document.querySelectorAll(".box");
let reset_btn = document.querySelector("#reset_btn");
let newGame = document.querySelector("#new_btn");
let msg_container = document.querySelector(".msg_container");
let msg = document.querySelector("#msg");

let turnO = true// player X, Player O
let count = 0; //To track draw
const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
];
const resetGame = () => {
    turnO = true;
    count = 0;///////////////
    enableBoxes();
    msg_container.classList.add("hide");

}


boxes.forEach((box) => {
    box.addEventListener("click",() => {
        // console.log("box was clicked");
       if (turnO === true) { // chance of playerO 
        box.innerText = "O";
        turnO = false;
       } 
       else   {// chance of playerX
          box.innerText = "X";
          turnO = true;
       }
         box.disabled = true;
     count++;//////////////////
        let isWinner = checkWinner();
         if (count === 9 && !isWinner)
         {
            gameDraw();
         }
    });

});
const gameDraw = () => {
    msg.innerText = `Well played "X" and "O" but Game was a Draw.`;
    msg_container.classList.remove("hide");
    disableBoxes();
};

const disableBoxes = () => {
    for(let box of boxes) {
        box.disabled = true;

    }
};

const enableBoxes = () => {
    for(let box of boxes) {
        box.disabled = false;
        box.innerText = "";

    }
};


const showWinner = (Winner) => {
    msg.innerText = `Congratulations, Winner is ${Winner}`;// Use backtick , when use "$ this sign"
    msg_container.classList.remove("hide");
    disableBoxes();
}

const checkWinner = () => {
    for(pattern of winPatterns) {
        
        let posVal1 = boxes[pattern[0]].innerText;
        let posVal2 = boxes[pattern[1]].innerText;
        let posVal3 = boxes[pattern[2]].innerText;

        if(posVal1 != "" && posVal2 != "" && posVal3 != ""){
            if(posVal1 === posVal2 && posVal2 === posVal3)
            {
                // console.log("winner",posVal1);
                showWinner(posVal1);
            }
             
        }
    }
};

newGame.addEventListener("click",resetGame);
reset_btn.addEventListener("click",resetGame);
