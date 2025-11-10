const holes = document.querySelectorAll('.hole');
const scoreBoard = document.querySelector('.score');
const startBtn = document.getElementById('start-btn');

let previousHole;
let timeUp = false;
let score = 0;

function randomTime(min, max) {
    return Math.random() * (max - min) + min;
}

function randomHole(holes) {
    const idx = Math.floor(Math.random() * holes.length);
    const hole = holes[idx];
    if (hole === previousHole) {
        return randomHole(holes);
    }
    previousHole = hole;
    return hole;
}

function peep() {
    const time = randomTime(500, 1200);
    const hole = randomHole(holes);
    hole.classList.add("up");
    setTimeout(() => {
        hole.classList.remove("up");
        if (!timeUp) peep();
    }, time);
}

function startGame() {
    scoreBoard.textContent = 0;
    score = 0;
    timeUp = false;

    startBtn.style.opacity = 0;
    setTimeout(() => startBtn.style.display = "none", 300);

    peep();

    setTimeout(() => {
        timeUp = true;

        startBtn.style.display = "inline-block";
        setTimeout(() => startBtn.style.opacity = 1, 50);
    }, 15000);
}

holes.forEach(hole => {
    const mole = hole.querySelector('.mole-img');
    mole.addEventListener('click', function(e) {
    if (!e.isTrusted) return;
    score++;
    scoreBoard.textContent = score;
    this.parentElement.classList.remove('up');
});

});

startBtn.addEventListener('click', startGame);
