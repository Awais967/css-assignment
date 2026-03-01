const board = document.getElementById("board");
const turnText = document.getElementById("turn");
const diceText = document.getElementById("dice");

const colors = ["red","green","yellow","blue"];
let currentPlayer = 0;
let diceValue = 0;

let path = [];

// Create board with real cross path
for(let row=0; row<15; row++){
    for(let col=0; col<15; col++){
        let cell = document.createElement("div");
        cell.classList.add("cell");

        // Home Areas
        if(row<6 && col<6) cell.classList.add("red-home");
        else if(row<6 && col>8) cell.classList.add("green-home");
        else if(row>8 && col<6) cell.classList.add("yellow-home");
        else if(row>8 && col>8) cell.classList.add("blue-home");

        // Center
        else if(row>=6 && row<=8 && col>=6 && col<=8){
            cell.classList.add("center");
        }

        // Path (cross shape)
        else if(
            (col>=6 && col<=8) ||
            (row>=6 && row<=8)
        ){
            cell.classList.add("path");
            path.push(row*15 + col);
        }

        board.appendChild(cell);
    }
}

let cells = document.querySelectorAll(".cell");

// Players
let players = colors.map(color=>{
    return {
        color,
        tokens: Array(4).fill().map(()=>({position:-1}))
    }
});

// Starting offsets
const startIndex = [0,13,26,39];

function updateBoard(){
    cells.forEach(cell=>cell.innerHTML="");

    players.forEach((player,pIndex)=>{
        player.tokens.forEach(token=>{
            if(token.position>=0 && token.position<path.length){
                let div = document.createElement("div");
                div.classList.add("token",player.color);
                cells[path[token.position]].appendChild(div);
            }
        });
    });
}

function rollDice(){
    diceValue = Math.floor(Math.random()*6)+1;
    diceText.innerText = diceValue;

    let player = players[currentPlayer];
    let token = player.tokens[0]; // simple version first token moves

    if(token.position === -1){
        if(diceValue === 6){
            token.position = startIndex[currentPlayer];
        }
    } else {
        token.position += diceValue;

        if(token.position >= path.length-1){
            alert(player.color.toUpperCase()+" WINS 🎉");
            resetGame();
            return;
        }

        // Kill
        players.forEach((op,i)=>{
            if(i!==currentPlayer){
                op.tokens.forEach(t=>{
                    if(t.position === token.position){
                        t.position = -1;
                    }
                });
            }
        });
    }

    if(diceValue !== 6){
        currentPlayer = (currentPlayer+1)%4;
    }

    turnText.innerText = colors[currentPlayer].toUpperCase()+" TURN";
    updateBoard();
}

function resetGame(){
    players.forEach(p=>{
        p.tokens.forEach(t=>t.position=-1);
    });
    currentPlayer=0;
    updateBoard();
}

updateBoard();