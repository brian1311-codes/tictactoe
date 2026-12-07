const Gameboard = (() => {

    const board = ["", "", "", "", "", "", "", "", ""];


    return{
        getBoard: function(){
            return [...board];
        },
        placeMark: function(index, mark){
            if(index >= 0 && index <= 8 && (mark === "X" || mark === "O") && (board[index] === "")){
                board[index] = mark;
                return true;
            } else {
                // return "ERROR... Please choose another position";
                return false;
            }
        },
        isBoardFull: function(){
            return board.every(item => item !== "");

        },

        
        
        
    };

    

    
})();

function Player(name , mark){
        return {
            name,
            mark,

            getPlayerInfo: function(){
                return `${name} uses ${mark}`
            }
        };
        
    };

const GameController = (() => {
    const player1 = Player("Player 1", "X");
    const player2 = Player("Player 2", "O");
    let activePlayer = player1;
    let isValidMove = false;

    if(!isValidMove){
        activePlayer = player2
    }
})();

// const player1 = Player("Player 1", "X");
// console.log(player1.getPlayerInfo());

let myBoard = Gameboard.getBoard();
console.log(myBoard);
console.log(Gameboard.placeMark(0, "X"));
console.log(Gameboard.placeMark(0, "O"));
console.log(Gameboard.placeMark(4, "O"));
console.log(Gameboard.placeMark(9, "X"));

console.log(Gameboard);
console.log(myBoard);

