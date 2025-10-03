const boxes = document.querySelectorAll('.box')
const gameInfo = document.querySelector('.winner-info')
const newGameBtn = document.querySelector('.btn')

let currentPlayer;
let gameGrid;

const winningPosition = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
]

//function to initialize the game

function initGame () {
  currentPlayer = 'X'
  gameGrid = ['', '', '', '', '', '', '', '', '']
  //To make the boxes Empty in the UI
  boxes.forEach((box, index) =>{
    box.innerText = "";
    boxes[index].style.pointerEvents = "all";
    //initialise css property again 
    box.classList = `box box${index+1}`;
  })
  newGameBtn.classList.remove('active');
  gameInfo.innerText = `Current Player - ${currentPlayer}`;

}
initGame();

//Function to swap the turns of the Player 
function swapTurn(){
    if(currentPlayer === "X"){
        currentPlayer = "O";
    }
    else{
        currentPlayer = "X";
    }

    //UI update 
    gameInfo.innerText = `Current Player - ${currentPlayer}`;
}

function checkGameOver(){
   let ans = "";

   winningPosition.forEach((position) => {
    if((gameGrid[position[0]] !== "" || gameGrid[position[1]] !== "" || gameGrid[position[2]] !== "")
     && (gameGrid[position[0]] === gameGrid[position[1]] ) && (gameGrid[position[1]] === gameGrid[position[2]] )) {
    
            // check if winner is X
            if(gameGrid[position[0]] === "X")
                 ans= "X";
            else
                ans = "O";

                //disable pointer events
                boxes.forEach((box) => {
                    box.style.pointerEvents = "none";
                })

                //now we know either X or Y is a winner
                boxes[position[0]].classList.add("win");
                boxes[position[1]].classList.add("win");
                boxes[position[2]].classList.add("win");
    
    }
   });

   //means we have a winner
   if(ans !== "") {
    gameInfo.innerText = `Winner Player - ${ans}`;
    newGameBtn.classList.add('active');
    return;
   }

   //lets check whether there is tie
   let fillCount = 0;
   gameGrid.forEach((box) => {
    if(box !== "")
        fillCount++;
   })

   if(fillCount ===  9){
    gameInfo.innerText = "Game Tied !";
    newGameBtn.classList.add("active");
   }
}

//Function to handle what should be filled in the div after the player clicks 
function handleClick(index){
    if(gameGrid[index] === ""){
        boxes[index].innerText = currentPlayer;
        gameGrid[index] = currentPlayer;
        boxes[index].style.pointerEvents = "none";
        
        //turn swap
        swapTurn();
        //check for the winner
        checkGameOver();
        }
}

boxes.forEach((box, index) => {
  box.addEventListener('click', () => {
    handleClick(index)
  })
})

newGameBtn.addEventListener("click", initGame);