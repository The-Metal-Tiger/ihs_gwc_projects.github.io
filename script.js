var number = document.getElementById("number");
var squares = document.getElementsByClassName("square");
var nextNum = document.getElementById("next");

var currentNum = 0;
var numbers = [];
var pickedNums = [];
var clickedSquares = [];

//getting board
function start_game(){
  for( var i = 0; i < squares.length; i++){
    var tempNum = randomInt(1,50);

    while(checkArray(tempNum,numbers)){
      tempNum = randomInt(1,50);
    }

    numbers.push(tempNum);
    squares[i].innerHTML = tempNum;
  }
}
  pickRandomNumber();
  nextNum.onclick = pickRandomNumber;

  function checkArray(num, array){
    for(var i = 0; i < array.length; i++){
      if(num == array[i]){
        return true;
      }
    }
    return false;
  }

function randomInt(min, max){
  return Math.floor(Math.random() * (max-min)) + min;
}

function pickRandomNumber(){
  currentNum = randomInt(1,50);
  while(checkArray(currentNum, pickedNums)){
     currentNum = randomInt(1,50);
    
  }
  pickedNums.push(currentNum);
  number.innerHTML = currentNum;
  
}

function clickSquare(){
  if(parseInt(this.innerHTML) == currentNum){
    this.style.backgroundColor = "#003300";
    clickedSquares.push(this.id);
    console.log(clickedSquares);
    checkWin();
    pickRandomNumber();
  }
}

for (var i = 0; i < squares.length; i++){
  squares[i].onclick = clickSquare;
}

function checkWin(){
  if(checkLine("b1","b2","b3","b4","b5") || //Rows
     checkLine("b6","b7","b8","b9","b10") ||
     checkLine("b11","b12","b13","b14","b15") ||
     checkLine("b16","b17","b18","b19","b20") ||
     checkLine("b21","b22","b23","b24","b25") ||

     

     checkLine("b1","b6","b11","b16","b21") || //Columns
     checkLine("b2","b7","b12","b17","b22") ||
     checkLine("b3","b8","b13","b18","b23") ||
     checkLine("b4","b9","b14","b19","b24") ||
     checkLine("b5","b10","b15","b20","b25") ||

     checkLine("b1","b7","b13","b19","b25") || //Diagonals
     checkLine("b5","b9","b13","b17","b21") ){   
    alert("You Won!");
    currentNum = 0;
    numbers = [];
    pickedNums = [];
    clickedSquares = [];
    start_game();
    pickRandomNumber();
    for (var i = 0; i < squares.length; i++){
      squares[i].style.backgroundColor = "orange";
    }
  }
}

function checkLine(v1, v2, v3, v4, v5){
  if(checkArray(v1, clickedSquares) &&
  checkArray(v2, clickedSquares) &&
  checkArray(v3, clickedSquares) &&
  checkArray(v4, clickedSquares) &&
  checkArray(v5, clickedSquares) ){
  return true;
 }
 return false; 
}
start_game()