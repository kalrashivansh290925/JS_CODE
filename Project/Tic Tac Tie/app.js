let turn = 'O';
let total_turns = 0;

let winner = [
    [0,1,2], [3,4,5], [6,7,8], [0,3,6], [1,4,7], [2,5,8], [0,4,8], [2,4,6]
];

let board_array = new Array(9).fill("E");
console.log(board_array);


function checkWin() {
    
    for(let [index0, index1, index2] of winner){

        if(board_array[index0] != "E" && board_array[index0] === board_array[index1] && board_array[index1] === board_array[index2]){

            return 1;

        }

    }

    return 0;

}

// Print something on block

let printer =  (event) => {

    let element = event.target;
        // element.innerHTML = "O";
    if(board_array[element.id] === "E"){

        total_turns++;

        if(turn === 'O'){
            element.innerHTML = "O";
            board_array[element.id] = "O";
            if(checkWin()){

                document.getElementById('winMsg').innerHTML = "WINNER IS O";
                board.removeEventListener('click', printer);

            };
            turn = "X";
            return;
        }
        else{
            element.innerHTML = "X";
            board_array[element.id] = "X";
            if(checkWin()){

                document.getElementById('winMsg').innerHTML = "WINNER IS X";
                board.removeEventListener('click', printer);

            };
            turn = "O";
            return;
        }

    }

    if(total_turns == 9){
        document.getElementById('winMsg').innerHTML = "DRAW";
    }
}

let board = document.querySelector(".board");
board.addEventListener('click', printer);

const restart = document.getElementById('restart');

restart.addEventListener('click', () => {
    
    const cell = document.getElementsByClassName('cell');

    // let arr = new Array(cell);
    
    Array.from(cell).forEach((value)=>{
        value.innerHTML= "";
})

    turn = 'O';
    total_turn = 0;
    board_array = new Array(9).fill("E");
    board.addEventListener('click', printer);
    document.getElementById('winMsg').innerHTML = "";


})