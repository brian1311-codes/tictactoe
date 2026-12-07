const Gameboard = (() => {

    const board = [
        "", "", "", 
        "", "", "", 
        "", "", ""
    ];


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

    return{
        playTurn : function(index){
        const success = Gameboard.placeMark(index, activePlayer.mark);

            if(success){
                if(activePlayer === player1){
                    activePlayer = player2
                } else {
                    activePlayer = player1;
                }
            }
        },
        getActivePlayer : function(){
            return activePlayer;
        }

    }


})();

// const player1 = Player("Player 1", "X");
// console.log(player1.getPlayerInfo());

GameController.playTurn(0);
console.log(GameController.getActivePlayer().name);

GameController.playTurn(4);
console.log(GameController.getActivePlayer().name);

GameController.playTurn(5);
console.log(GameController.getActivePlayer().name);

GameController.playTurn(10);
console.log(GameController.getActivePlayer().name);





let myBoard = Gameboard.getBoard();



console.log(Gameboard);
console.log(myBoard);

