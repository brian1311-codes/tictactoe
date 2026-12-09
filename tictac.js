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
    

    const winningCombinations = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    return{
        playTurn : function(index){
            const currentPlayer = activePlayer;
            const success = Gameboard.placeMark(index, activePlayer.mark);

                if(success){
                    if(activePlayer === player1){
                        activePlayer = player2
                    } else {
                        activePlayer = player1;
                    }
                }

                if(GameController.checkWinner(currentPlayer)){
                    return console.log(currentPlayer);
                    
                }
            },
            getActivePlayer : function(){
                return activePlayer;
            },
            checkWinner : function(player){
                const board = Gameboard.getBoard();

                return winningCombinations.some(combination => {
                    return combination.every(index => board[index] === player.mark); 
                });
            }

    }


})();

// const player1 = Player("Player 1", "X");
// console.log(player1.getPlayerInfo());

// GameController.playTurn(0);
// console.log(GameController.getActivePlayer().name);

// GameController.playTurn(4);
// console.log(GameController.getActivePlayer().name);

// GameController.playTurn(1);
// console.log(GameController.getActivePlayer().name);

// GameController.playTurn(5);
// console.log(GameController.getActivePlayer().name);

// GameController.playTurn(2);
// console.log(GameController.getActivePlayer().name);

// GameController.playTurn(10);
// console.log(GameController.getActivePlayer().name);





let myBoard = Gameboard.getBoard();



console.log(Gameboard);
console.log(myBoard);


GameController.playTurn(0); // Player 1: X
GameController.playTurn(3); // Player 2: O
GameController.playTurn(1); // Player 1: X
GameController.playTurn(4); // Player 2: O
GameController.playTurn(2); // Player 1: X wins
