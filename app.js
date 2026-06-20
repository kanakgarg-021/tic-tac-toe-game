let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer= document.querySelector(".msg-container");
let msg= document.querySelector("#msg");

let turn0 =  true;
const winPatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,4,6],
    [2,5,8],
    [3,4,5],
    [6,7,8],
];
            const resetGame =() =>{
                turn0= true;
                enableBoxes();
                msgContainer.classList.add("hide");

            }

boxes.forEach((box) => {
    box.addEventListener("click",() =>{
        if(turn0){
             box.innerText="0";
             box.style.color = "blue";
             turn0=false;
        }else{
            box.innerText="X";
            turn0=true;
        }
        box.disabled = true;
        checkWinner();
       
    });
});
        const disabledBoxes = () => {
            for(let box of boxes){
                box.disabled = true;
            }
        }
 const enableBoxes = () => {
            for(let box of boxes){
                box.disabled= false;
                box.innerText="";
                box.style.color= "";
            }
        }
    const showWinner =(winner) => {
        msg.innerText =  `Congratulations  , winner is ${winner}`;
        msgContainer.classList.remove("hide");
        disabledBoxes();
    }
    const checkDraw = () =>{
        let isDraw = true;
        for(let box of boxes){
            if(box.innerText === ""){
                isDraw = false;
                break;
            }
        } if (isDraw){
            msg.innerText =" Match Draw !";
            msgContainer.classList.remove("hide");
            disabledBoxes();
        }
    }
const checkWinner = () =>{
    let winnerFound=false;
    for( let pattern of winPatterns){
        let pos1= boxes[pattern[0]].innerText;
         let pos2= boxes[pattern[1]].innerText;
          let pos3= boxes[pattern[2]].innerText;
          if(pos1 != "" && pos2 != "" && pos3 != "" ){
            if(pos1 === pos2 && pos2 === pos3){
                showWinner(pos1);
                winnerFound = true;
                return;
            }
          }
    }
    if(!winnerFound){
        checkDraw();
    }
}

newGameBtn.addEventListener("click", resetGame);
resetGameBtn.addEventListener("click", resetGame);
