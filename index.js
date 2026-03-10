let gameBoard = {
    row1: ["", "", ""],
    row2: ["", "", ""],
    row3: ["", "", ""],
}

let cellsFilled = 0;

let gameHasWinner = false;

let winningCells;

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

function playGame(e){
    if(!gameHasWinner){
        let player = currentPlayer;

        let row;
        let cellIndex;

        if(e.target.classList.contains("row1")){
            row = "row1";
        }else if(e.target.classList.contains("row2")){
            row = "row2";
        }else if(e.target.classList.contains("row3")){
            row = "row3"
        }

        if(e.target.classList.contains("cell1")){
                cellIndex = 0;
        }else if(e.target.classList.contains("cell2")){
                cellIndex = 1;
        }else if(e.target.classList.contains("cell3")){
                cellIndex = 2;
        }

        if(!isMarked(row, cellIndex)){
            gameBoard[row][cellIndex] =  player.marker;
            cellsFilled++;

            mapUI();

            populateWinCombinations(player, row, cellIndex)

            player.roundsPlayed++;

            if(player.roundsPlayed >= 3){ //Start checking possible winner after at least 3 moves by either player
                if(isWinner(player)){
                    gameResult.textContent = `Game Over! ${player.name} wins this round.`;
                    switchPlayerTurn();
                    showPlayerStatus();
                    gameHasWinner = true;
                    return;
                }else if(cellsFilled === 9){
                    gameResult.textContent = "Game Over! It's a Tie";
                }

            }

            switchPlayerTurn()

            showPlayerStatus()
        }

    }
    
    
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
            highlightWinningCells(comb)
            return true;
        }
    }
    return false;
}

const row1 = document.querySelectorAll("tr.row1 td");
const row2 = document.querySelectorAll("tr.row2 td");
const row3 = document.querySelectorAll("tr.row3 td")
const table = document.querySelector("table");
const firstPlayer = document.querySelector("button.player1");
const secondPlayer = document.querySelector("button.player2");
const gameResult = document.querySelector(".game-result");
const player1Name = document.querySelector("#player1");
const player2Name = document.querySelector("#player2");
const saveBtn = document.querySelector(".saveBtn");
const restartBtn = document.querySelector(".restartBtn");


table.addEventListener("click", playGame)

function mapUI(){
    row1[0].textContent = gameBoard.row1[0];
    row1[1].textContent = gameBoard.row1[1];
    row1[2].textContent = gameBoard.row1[2];

    row2[0].textContent = gameBoard.row2[0];
    row2[1].textContent = gameBoard.row2[1];
    row2[2].textContent = gameBoard.row2[2];

    row3[0].textContent = gameBoard.row3[0];
    row3[1].textContent = gameBoard.row3[1];
    row3[2].textContent = gameBoard.row3[2];
}



function showPlayerStatus(){
    if(currentPlayer === player1){
        firstPlayer.textContent = `${player1.name}'s Turn...`;
        secondPlayer.classList.remove("active");
        firstPlayer.classList.add("active");

        secondPlayer.textContent = player2.name
    }else if(currentPlayer === player2){
        secondPlayer.textContent = `${player2.name}'s Turn...`;
        firstPlayer.classList.remove("active");
        secondPlayer.classList.add("active");
        firstPlayer.textContent = player1.name;
    }


}

showPlayerStatus()

function isMarked(row, cellIndex){
    return gameBoard[row][cellIndex] === ""? false : true;
}   

function resetGame(){
    gameBoard = {
        row1: ["", "", ""],
        row2: ["", "", ""],
        row3: ["", "", ""],
    }

    player1.roundsPlayed = 0;
    player2.roundsPlayed = 0;
    cellsFilled = 0;
    gameHasWinner = false;
    gameResult.textContent = "";

    row1.forEach(cell => cell.classList.remove("highlight"));
    row2.forEach(cell => cell.classList.remove("highlight"));
    row3.forEach(cell => cell.classList.remove("highlight"));

    for(let comb in player1.winningCombinations){
        player1.winningCombinations[comb].length = 0;
    }

    for(let comb in player2.winningCombinations){
        player2.winningCombinations[comb].length = 0;
    }

    mapUI();

    showPlayerStatus();

}

player1Name.value = player1.name;
player2Name.value = player2.name;

saveBtn.addEventListener("click", updatePlayerNames)

function updatePlayerNames(){
    const firstPlayerName = player1Name.value || "Player1";
    const secondPlayerName = player2Name.value || "Player2";
    
    player1.name = firstPlayerName;
    player2.name = secondPlayerName;

    showPlayerStatus()

    player1Name.value = player1.name;
    player2Name.value = player2.name;
}

restartBtn.addEventListener("click", resetGame);

function highlightWinningCells(comb){
    switch(comb){
        case "row1":
            row1.forEach(cell => highlight(cell));
            break;
        case "row2":
            row2.forEach(cell => highlight(cell));
            break;
        case "row3":
            row3.forEach(cell => highlight(cell));
            break;
        case "col1":
            highlight(row1[0]);
            highlight(row2[0]);
            highlight(row3[0]);
            break;
        case "col2":
            highlight(row1[1]);
            highlight(row2[1]);
            highlight(row3[1]);
            break;
        case "col3":
            highlight(row1[2]);
            highlight(row2[2]);
            highlight(row3[2]);
            break;
        case "diag1":
            highlight(row1[0]);
            highlight(row2[1]);
            highlight(row3[2]);
            break;
        case "diag2":
            highlight(row1[2]);
            highlight(row2[1]);
            highlight(row3[0]);
    }
}

function highlight(el){
    el.classList.add("highlight")
}