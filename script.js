//board
const board = document.querySelector('.board');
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

//random row & col
let a = Math.floor(Math.random()*rows);
let b =  Math.floor(Math.random()*cols);

//creating snake (starting pos)
const snake =[
    {x:1,y:2},
    {x:1,y:3},
    {x:1,y:4}
];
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

//show snake
function render(){
    snake.forEach(segment =>{
        blocks[`${segment.x}-${segment.y}`].classList.add("fill");
    })
}

setInterval(()=>{



    render();
},300);