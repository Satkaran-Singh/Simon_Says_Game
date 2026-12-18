// ================================
// SIMON SAYS - GAME LOGIC
// ================================


// Game Variables

let gameSeq = [];
let userSeq = [];

let btns = ["red", "yellow", "green", "purple"];

let started = false;
let level = 0;
let highScore = Number(localStorage.getItem("simonHighScore")) || 0;

let acceptingInput = false;

let colorSounds = {
    red: 261.63,
    yellow: 329.63,
    green: 392.00,
    purple: 523.25
};


// DOM Elements

let levelDisplay = document.querySelector("#level");
let highScoreDisplay = document.querySelector("#high-score");

let gameMessage = document.querySelector("#game-message");
let gameSubmessage = document.querySelector("#game-submessage");

let startBtn = document.querySelector("#start-btn");
let restartBtn = document.querySelector("#restart-btn");

let allBtns = document.querySelectorAll(".btn");

let soundBtn = document.querySelector("#sound-btn");

let soundEnabled = true;

let audioContext;

let gameOverModal = document.querySelector("#game-over-modal");

let finalScore = document.querySelector("#final-score");
let finalHighScore = document.querySelector("#final-high-score");

let modalTitle = document.querySelector("#modal-title");
let modalMessage = document.querySelector("#modal-message");

let newRecord = document.querySelector("#new-record");

let modalPlayAgain = document.querySelector("#modal-play-again");


// Initial Display

highScoreDisplay.innerText = highScore;


// ================================
// START GAME
// ================================

function startGame() {

    if (started) return;

    gameOverModal.classList.remove("show");

    started = true;

    gameSeq = [];
    userSeq = [];
    level = 0;

    levelDisplay.innerText = level;

    startBtn.disabled = true;
    startBtn.innerText = "Game Running...";

    gameMessage.innerText = "Watch Carefully!";
    gameSubmessage.innerText = "Remember the sequence.";

    levelUp();
}


// ================================
// LEVEL UP
// ================================

function levelUp() {

    userSeq = [];

    level++;

    levelDisplay.innerText = level;

    acceptingInput = false;

    gameMessage.innerText = `Level ${level}`;
    gameSubmessage.innerText = "Watch the flashing colours.";

    let randIdx = Math.floor(Math.random() * 4);

    let randColor = btns[randIdx];

    gameSeq.push(randColor);

    console.log("Game Sequence:", gameSeq);

    playSequence();

}


// ================================
// PLAY GAME SEQUENCE
// ================================

function playSequence() {

    acceptingInput = false;

    let i = 0;

    function flashNext() {

        if (i >= gameSeq.length) {

            acceptingInput = true;

            gameMessage.innerText = "Your Turn!";
            gameSubmessage.innerText = "Repeat the sequence.";

            return;
        }

        let color = gameSeq[i];

        let btn = document.querySelector(`#${color}`);

        gameFlash(btn);

        i++;

        setTimeout(flashNext, 650);

    }

    setTimeout(flashNext, 500);

}


// ================================
// GAME FLASH
// ================================

function gameFlash(btn) {

    playTone(colorSounds[btn.id]);

    btn.classList.add("flash");

    setTimeout(function () {

        btn.classList.remove("flash");

    }, 300);

}


// ================================
// USER FLASH
// ================================

function userFlash(btn) {

    playTone(colorSounds[btn.id]);

    btn.classList.add("userflash");

    setTimeout(function () {

        btn.classList.remove("userflash");

    }, 200);

}


// ================================
// USER BUTTON PRESS
// ================================

function btnPress() {

    if (!started || !acceptingInput) return;

    let btn = this;

    userFlash(btn);

    let userColor = btn.getAttribute("id");

    userSeq.push(userColor);

    checkAnswer(userSeq.length - 1);

}


// ================================
// CHECK ANSWER
// ================================

function checkAnswer(idx) {

    if (gameSeq[idx] === userSeq[idx]) {

        // Complete sequence matched

        if (userSeq.length === gameSeq.length) {

            acceptingInput = false;

            gameMessage.innerText = "Excellent! 🎉";
            gameSubmessage.innerText = "Get ready for the next level.";

            setTimeout(function () {

                levelUp();

            }, 800);

        }

    } else {

        gameOver();

    }

}


// ================================
// GAME OVER
// ================================

function gameOver() {

    started = false;
    acceptingInput = false;

    let score = level - 1;

    let isNewRecord = score > highScore;

    if (isNewRecord) {

        highScore = score;

        localStorage.setItem("simonHighScore", highScore);

    }

    highScoreDisplay.innerText = highScore;

    finalScore.innerText = score;
    finalHighScore.innerText = highScore;

    if (isNewRecord) {

        modalTitle.innerText = "New High Score!";

        modalMessage.innerText =
            "Amazing! You have achieved a new personal best.";

        newRecord.style.display = "block";

    } else {

        modalTitle.innerText = "Game Over!";

        modalMessage.innerText =
            "Good effort! Keep practising to beat your record.";

        newRecord.style.display = "none";

    }

    gameMessage.innerText = "Game Over!";
    gameSubmessage.innerText = `Your final score: ${score}`;

    startBtn.disabled = false;
    startBtn.innerText = "▶ Play Again";

    gameOverModal.classList.add("show");

    playTone(150, 500);

}


// ================================
// RESTART GAME
// ================================

function restartGame() {

    gameOverModal.classList.remove("show");

    started = false;
    acceptingInput = false;

    gameSeq = [];
    userSeq = [];

    level = 0;

    levelDisplay.innerText = level;

    gameMessage.innerText = "Ready to Play?";
    gameSubmessage.innerText = "Press Start Game when you're ready.";

    startBtn.disabled = false;
    startBtn.innerText = "▶ Start Game";

    highScoreDisplay.innerText = highScore;

    allBtns.forEach(function (btn) {

        btn.classList.remove("flash");
        btn.classList.remove("userflash");

    });

}


// ================================
// EVENT LISTENERS
// ================================

startBtn.addEventListener("click", startGame);

restartBtn.addEventListener("click", restartGame);

allBtns.forEach(function (btn) {

    btn.addEventListener("click", btnPress);

});

soundBtn.addEventListener("click", function () {

    soundEnabled = !soundEnabled;

    soundBtn.innerText = soundEnabled
        ? "🔊 Sound ON"
        : "🔇 Sound OFF";

});

modalPlayAgain.addEventListener("click", function () {

    gameOverModal.classList.remove("show");

    restartGame();

    startGame();

});

function playTone(frequency, duration = 200) {

    if (!soundEnabled) return;

    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }

    if (audioContext.state === "suspended") {
        audioContext.resume();
    }

    let oscillator = audioContext.createOscillator();
    let gainNode = audioContext.createGain();

    oscillator.type = "sine";
    oscillator.frequency.value = frequency;

    gainNode.gain.setValueAtTime(0.15, audioContext.currentTime);

    gainNode.gain.exponentialRampToValueAtTime(
        0.001,
        audioContext.currentTime + duration / 1000
    );

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.start();
    oscillator.stop(audioContext.currentTime + duration / 1000);
}