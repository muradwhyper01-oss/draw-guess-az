let canvas = document.getElementById('drawing-board');
let ctx = canvas.getContext('2d');
let painting = false;
let round = 1;
let totalRounds = 5;
let timer = 60;
let interval;
let playerTurn = 1;
let scores = [0, 0];
let wordToGuess = "alma";

document.getElementById('colorPicker').addEventListener('input', function() {
    ctx.strokeStyle = this.value;
});

canvas.addEventListener('mousedown', () => {
    painting = true;
    ctx.beginPath();
});

canvas.addEventListener('mouseup', () => {
    painting = false;
});

canvas.addEventListener('mousemove', draw);

function draw(e) {
    if (!painting) return;
    let rect = canvas.getBoundingClientRect();
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
}

function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function submitGuess() {
    let guess = document.getElementById('guess-input').value.toLowerCase();
    if (guess === wordToGuess) {
        scores[playerTurn % 2]++;
        document.getElementById('result').innerText = "Doğru tapdın!";
    } else {
        document.getElementById('result').innerText = "Yanlış təxmin.";
    }
    nextRound();
}

function nextRound() {
    round++;
    if (round > totalRounds) {
        document.getElementById('drawing-board').style.display = 'none';
        document.getElementById('guess-section').style.display = 'none';
        document.getElementById('result').innerText = `Oyun bitdi! Oyunçu 1: ${scores[0]} xal | Oyunçu 2: ${scores[1]} xal`;
        return;
    }
    document.getElementById('round-info').innerText = `Round ${round} / ${totalRounds}`;
    document.getElementById('guess-input').value = "";
    clearCanvas();
    wordToGuess = "alma"; // burada təsadüfi sözlər verilə bilər
    playerTurn++;
    startTimer();
}

function startTimer() {
    clearInterval(interval);
    timer = 60;
    document.getElementById('timer').innerText = `Vaxt: ${timer}`;
    interval = setInterval(() => {
        timer--;
        document.getElementById('timer').innerText = `Vaxt: ${timer}`;
        if (timer === 0) {
            clearInterval(interval);
            document.getElementById('result').innerText = "Vaxt bitdi!";
            nextRound();
        }
    }, 1000);
}

startTimer();