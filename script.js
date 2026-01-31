const diceImageList = [
    "./Images/dice-1.png",
    "./Images/dice-2.png",
    "./Images/dice-3.png",
    "./Images/dice-4.png",
    "./Images/dice-5.png",
    "./Images/dice-6.png"
];

diceImageList.forEach(src => {
    const img = new Image();
    img.src = src;
});

let playerScores, roundScore, currentPlayerIndex, isGameActive;
let winHistory = JSON.parse(localStorage.getItem("wins")) || [0, 0];

const diceImage = document.getElementById("diceImage");
const playerPanels = document.querySelectorAll(".player-panel");

function startNewGame() {
    playerScores = [0, 0];
    roundScore = 0;
    currentPlayerIndex = 0;
    isGameActive = true;

    document.getElementById("player-one-score").textContent = 0;
    document.getElementById("player-two-score").textContent = 0;
    document.getElementById("player-one-current").textContent = 0;
    document.getElementById("player-two-current").textContent = 0;

    playerPanels[0].classList.add("active-turn");
    playerPanels[1].classList.remove("active-turn");

    diceImage.src = diceImageList[0];
    updateLeaderboard();
}

function changeTurn() {
    document.getElementById(
        currentPlayerIndex === 0 ? "player-one-current" : "player-two-current"
    ).textContent = 0;

    roundScore = 0;
    playerPanels[currentPlayerIndex].classList.remove("active-turn");
    currentPlayerIndex = currentPlayerIndex === 0 ? 1 : 0;
    playerPanels[currentPlayerIndex].classList.add("active-turn");
}

document.querySelector(".roll-dice-btn").addEventListener("click", () => {
    if (!isGameActive) return;

    const diceNumber = Math.trunc(Math.random() * 6) + 1;
    diceImage.src = diceImageList[diceNumber - 1];

    if (diceNumber !== 1) {
        roundScore += diceNumber;
        document.getElementById(
            currentPlayerIndex === 0 ? "player-one-current" : "player-two-current"
        ).textContent = roundScore;
    } else {
        changeTurn();
    }
});

document.querySelector(".hold-score-btn").addEventListener("click", () => {
    if (!isGameActive) return;

    playerScores[currentPlayerIndex] += roundScore;
    document.getElementById(
        currentPlayerIndex === 0 ? "player-one-score" : "player-two-score"
    ).textContent = playerScores[currentPlayerIndex];

    if (playerScores[currentPlayerIndex] >= 50) {
        isGameActive = false;
        winHistory[currentPlayerIndex]++;
        localStorage.setItem("wins", JSON.stringify(winHistory));
        updateLeaderboard();
        alert(`PLAYER ${currentPlayerIndex + 1} WINS!`);
    } else {
        changeTurn();
    }
});

document.querySelector(".new-game-btn").addEventListener("click", startNewGame);

function updateLeaderboard() {
    document.getElementById("player-one-wins").textContent = winHistory[0];
    document.getElementById("player-two-wins").textContent = winHistory[1];
}

startNewGame();