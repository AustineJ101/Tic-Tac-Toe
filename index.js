const gameBoard = {
    row1: ["", "", ""],
    row2: ["", "", ""],
    row3: ["", "", ""],
}

const player1 = {
    name: "Austine",
    marker: "X",
    roundsPlayed: 0,
    winningCombinations: {
        row1:[],
        row2:[],
        row3:[],
        col1:[],
        col2:[],
        col3:[],
        diag1:[],
        diag2:[],
    }
}

const player2 = {
    name: "Joy",
    marker: "O",
    roundsPlayed: 0,
     winningCombinations: {
        row1:[],
        row2:[],
        row3:[],
        col1:[],
        col2:[],
        col3:[],
        diag1:[],
        diag2:[],
    }
}

let currentPlayer = player1;

function playGame(player){
    console.log(`${player.name}'s Turn`)

    let rowSelected = prompt("Selected the row to place your marker");

    let cellSelected = +prompt("Select the cell to place your marker");

    gameBoard[rowSelected][cellSelected] =  player.marker;

    populateWinCombinations(player, rowSelected,cellSelected)

    player.roundsPlayed++;

    console.log(player.winningCombinations)

    if(player.roundsPlayed >= 3){ //Start checking possible winner after at least 3 moves by either player
        if(isWinner(player)){
             console.log(`${player.name} has won the game`);
             switchPlayerTurn();
             return;
        }

    }

    switchPlayerTurn()
    
}

function populateWinCombinations(player, row, cell){
    if(row === "row1"){
        switch(cell){
            case 0:
                player.winningCombinations.row1.push(player.marker);
                player.winningCombinations.col1.push(player.marker);
                player.winningCombinations.diag1.push(player.marker);
                break;
            case 1:
                player.winningCombinations.row1.push(player.marker);
                player.winningCombinations.col2.push(player.marker);
                break;
            case 2: 
                player.winningCombinations.row1.push(player.marker);
                player.winningCombinations.col3.push(player.marker);
                player.winningCombinations.diag2.push(player.marker);
        }
    }else if(row === "row2"){
        switch(cell){
            case 0:
                player.winningCombinations.row2.push(player.marker);
                player.winningCombinations.col1.push(player.marker);
                break;
            case 1:
                player.winningCombinations.row2.push(player.marker);
                player.winningCombinations.col2.push(player.marker);
                player.winningCombinations.diag1.push(player.marker);
                player.winningCombinations.diag2.push(player.marker);
                break;
            case 2:
                player.winningCombinations.row2.push(player.marker);
                player.winningCombinations.col3.push(player.marker);
                break;
        }
    }else if(row === "row3"){
        switch(cell){
            case 0:
                player.winningCombinations.row3.push(player.marker);
                player.winningCombinations.col1.push(player.marker);
                player.winningCombinations.diag2.push(player.marker);
                break;
            case 1:
                player.winningCombinations.row3.push(player.marker);
                player.winningCombinations.col2.push(player.marker);
                break;
            case 2:
                player.winningCombinations.row3.push(player.marker);
                player.winningCombinations.col3.push(player.marker);
                player.winningCombinations.diag1.push(player.marker)
        }
    }
}


function switchPlayerTurn(){
     currentPlayer === player1? currentPlayer = player2 : currentPlayer = player1;
}

function isWinner(player){ 
    for(let comb in player.winningCombinations){
        if(player.winningCombinations[comb].length === 3){
            return true;
        }
    }
    return false;
}

playGame(currentPlayer)

playGame(currentPlayer)

playGame(currentPlayer)

playGame(currentPlayer)

playGame(currentPlayer)
