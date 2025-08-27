const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const startButton = document.getElementById('startButton');
const scoreDisplay = document.getElementById('score');

const gridSize = 20;
let snake = [{ x: 10, y: 10 }];
let food = {};
let dx = gridSize;
let dy = 0;
let score = 0;
let gameInterval;

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Gambar makanan
    ctx.fillStyle = 'red';
    ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize, gridSize);
    
    // Gambar ular
    ctx.fillStyle = '#00ff00';
    snake.forEach(segment => {
        ctx.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize, gridSize);
    });
}

function update() {
    const head = { x: snake[0].x + dx / gridSize, y: snake[0].y + dy / gridSize };
    
    // Cek tabrakan dengan diri sendiri
    if (isCollidingWithSelf(head)) {
        endGame();
        return;
    }

    snake.unshift(head);
    
    // Cek tabrakan dengan makanan
    if (head.x === food.x && head.y === food.y) {
        score++;
        scoreDisplay.textContent = score;
        generateFood();
    } else {
        snake.pop();
    }
    
    // Cek tabrakan dengan dinding
    if (head.x < 0 || head.x >= canvas.width / gridSize || head.y < 0 || head.y >= canvas.height / gridSize) {
        endGame();
        return;
    }

    draw();
}

function isCollidingWithSelf(head) {
    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            return true;
        }
    }
    return false;
}

function generateFood() {
    food = {
        x: Math.floor(Math.random() * (canvas.width / gridSize)),
        y: Math.floor(Math.random() * (canvas.height / gridSize))
    };
    // Pastikan makanan tidak muncul di badan ular
    snake.forEach(segment => {
        if (segment.x === food.x && segment.y === food.y) {
            generateFood();
        }
    });
}

function changeDirection(event) {
    const keyPressed = event.key;
    const goingUp = dy === -gridSize;
    const goingDown = dy === gridSize;
    const goingLeft = dx === -gridSize;
    const goingRight = dx === gridSize;

    if (keyPressed === 'ArrowUp' && !goingDown) {
        dx = 0;
        dy = -gridSize;
    }
    if (keyPressed === 'ArrowDown' && !goingUp) {
        dx = 0;
        dy = gridSize;
    }
    if (keyPressed === 'ArrowLeft' && !goingRight) {
        dx = -gridSize;
        dy = 0;
    }
    if (keyPressed === 'ArrowRight' && !goingLeft) {
        dx = gridSize;
        dy = 0;
    }
}

function startGame() {
    // Reset game state
    snake = [{ x: 10, y: 10 }];
    dx = gridSize;
    dy = 0;
    score = 0;
    scoreDisplay.textContent = score;
    generateFood();
    draw();

    clearInterval(gameInterval);
    gameInterval = setInterval(update, 100);
    startButton.textContent = 'Main Lagi';
    window.addEventListener('keydown', changeDirection);
}

function endGame() {
    clearInterval(gameInterval);
    alert('Game Berakhir! Skor Anda: ' + score);
    window.removeEventListener('keydown', changeDirection);
}

startButton.addEventListener('click', startGame);