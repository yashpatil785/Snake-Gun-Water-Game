function gameWin(user, computer) {
    if (user === computer) return null;

    if (user === "s" && computer === "w") return true;
    if (user === "w" && computer === "s") return false;

    if (user === "w" && computer === "g") return true;
    if (user === "g" && computer === "w") return false;

    if (user === "g" && computer === "s") return true;
    if (user === "s" && computer === "g") return false;
}

function getComputerChoice() {
    const options = ["s", "w", "g"];
    return options[Math.floor(Math.random() * 3)];
}

function convert(choice) {
    if (choice === "s") return "Snake 🐍";
    if (choice === "w") return "Water 💧";
    if (choice === "g") return "Gun 🔫";
}

function play(user) {
    const computer = getComputerChoice();
    const result = gameWin(user, computer);

    document.getElementById("choices").innerText =
        `You: ${convert(user)} | Computer: ${convert(computer)}`;

    if (result === null) {
        document.getElementById("result").innerText = "Draw!";
    } else if (result) {
        document.getElementById("result").innerText = "You Win 🎉";
    } else {
        document.getElementById("result").innerText = "You Lose 😢";
    }
}

let userScore = 0;
let compScore = 0;

function play(user) {
    const computer = getComputerChoice();
    const result = gameWin(user, computer);

    document.getElementById("choices").innerText =
        `You: ${convert(user)} | Computer: ${convert(computer)}`;

    if (result === null) {
        document.getElementById("result").innerText = "Draw!";
    } else if (result) {
        userScore++;
        document.getElementById("result").innerText = "You Win 🎉";
    } else {
        compScore++;
        document.getElementById("result").innerText = "You Lose 😢";
    }

    document.getElementById("score").innerText =
        `You: ${userScore} | Computer: ${compScore}`;
}

function resetGame() {
    userScore = 0;
    compScore = 0;
    document.getElementById("score").innerText = "You: 0 | Computer: 0";
    document.getElementById("result").innerText = "";
    document.getElementById("choices").innerText = "";
}