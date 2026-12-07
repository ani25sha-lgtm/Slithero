//board
const board = document.querySelector('.board');
const startButton =document.querySelector('.btn-start');
const modal =document.querySelector('.modal');
//block size
const blockHeight = 50
const blockWidth = 50
//no of rows and cols
const cols=Math.floor(board.clientWidth/blockWidth);
const rows=Math.floor(board.clientHeight/blockHeight);

//creating blocks via loop
/*for(let i=0; i<rows*cols; i++){
    const block = document.createElement('div');
    block.classList.add("block")
    board.appendChild(block);
}*/

//creating blocks in grid to get key values for each
const blocks =[];

// random food block selector
let food={x: Math.floor(Math.random()*rows), y: Math.floor(Math.random()*cols)}

//creating snake (starting pos)
const snake =[
    {x:3,y:4},{x:4,y:4},{x:5,y:4},
];

let direction='right';

// checking
//console.log(rows, cols);
//console.log(board.clientWidth, board.clientHeight);

// block create
for(let i =0; i<rows; i++){
    for(let j=0; j<cols; j++){
        const block = document.createElement('div'); 
        block.classList.add("block")
        board.appendChild(block);
        //block.innerText=`${i}-${j}`;
        blocks[`${i}-${j}`]=block;
    }
}

//render elements
function render(){
    let head = null

    //show food
    blocks[`${food.x}-${food.y}`].classList.add("food");

    //snake movement
    if (direction==="left"){
        head = {x:snake[0].x, y:snake[0].y-1}
    }
    else if (direction==="right"){
        head = {x:snake[0].x, y:snake[0].y+1}
    }
    else if (direction==="up"){
        head = {x:snake[0].x-1, y:snake[0].y}
    }
    else if (direction==="down"){
        head = {x:snake[0].x+1, y:snake[0].y}
    }

//food consumption
   if(head.x==food.x && head.y==food.y){
       blocks[`${food.x}-${food.y}`].classList.remove("food")
       food={x: Math.floor(Math.random()*rows), y: Math.floor(Math.random()*cols)}
       blocks[`${food.x}-${food.y}`].classList.add("food");
       snake.unshift(head);
    }
//GAME OVER ALERT
    if (head.x<0 || head.x>rows ||head.y<0 || head.y>cols ){
        alert("GAME OVER!")
        clearInterval(intervalID) //clear board
    }
    

    snake.forEach(segment =>{
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
    })
    snake.unshift(head)
    snake.pop()

//show snake
    snake.forEach(segment =>{
        blocks[`${segment.x}-${segment.y}`].classList.add("fill");
    })
}

// let intervalID=setInterval(()=>{
//    render()
// },400);

startButton.addEventListener("click",()=>{
    modal.style.display="none";
    intervalID=setInterval(()=>{render()},400);
})

function restrartGame(){
    
}

//DIRECTION CONTROLLER
addEventListener("keydown", (event) =>{
//console.log(event.key)
/*
script.js:81 ArrowUp
script.js:81 ArrowDown
script.js:81 ArrowRight
script.js:81 ArrowLeft
*/
if(event.key=="ArrowUp"){
    direction= "up";
}
else if(event.key=="ArrowDown"){
    direction= "down";
}
else if(event.key=="ArrowLeft"){
    direction= "left";
}
else if(event.key=="ArrowRight"){
    direction= "right";
}


})