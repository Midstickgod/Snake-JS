document.getElementById("title").innerHTML = "Snake";

function stopGame() {
    stop = true;
    clock.innerHTML = "<b>You have hit either the wall or yourself and died. Press space to play again.</b>";
}

function keyPress(event) {
    if (event.key.toLowerCase() == 'w') {
        facing = 0
    } else if (event.key.toLowerCase() == 'a') {
        facing = 3
    } else if (event.key.toLowerCase() == 's') {
        facing = 2
    } else if (event.key.toLowerCase() == 'd') {
        facing = 1
    } else if (event.key.toLowerCase() == ' ' && stop == true) {
        stop = false;
        snakeCoords = [[9, 5], [9, 6], [9, 7]];
        time = 0;
        frames = -1;
        direction = 0;
        score = 0;
        facing = 0;
        foodCoords = [9, 2];
        frame();
    }
}

function food() {
    score++;
    if (snakeCoords.at(-1)[1] > snakeCoords.at(-2)[1]) {
        snakeCoords.push([snakeCoords.at(-1)[0], snakeCoords.at(-1)[1]+1]);
    } else if (snakeCoords.at(-1)[0] < snakeCoords.at(-2)[0]) {
        snakeCoords.push(snakeCoords.at(-1)[0]+1, snakeCoords.at(-1)[1]);
    } else if (snakeCoords.at(-1)[1] < snakeCoords.at(-2)[1]) {
        snakeCoords.push(snakeCoords.at(-1)[0], snakeCoords.at(-2)[1]-1);
    } else if (snakeCoords.at(-1)[0] > snakeCoords.at(-2)[0]) {
        snakeCoords.push(snakeCoords.at(-1)[0]-1, snakeCoords.at(-1)[0]);
    }
    while (true) {
        foodCoords[0] = Math.floor(Math.random()*19);
        foodCoords[1] = Math.floor(Math.random()*11);
        if (snakeCoords.join(" - ").includes(foodCoords) == false) {
            break
        }
    }
}

function frame() {
    frames++;
    time = Math.floor(frames / FPS)
    clock.innerHTML = "<b>Time: </b>" + time;
    scoreBoard.innerHTML = "<b>Score: </b>" + score;
    if (direction != facing) {
        if (facing == 0 && direction != 2) {
            direction = facing;
        } else if (facing == 1 && direction != 3) {
            direction = facing;
        } else if (facing == 2 && direction != 0) {
            direction = facing;
        } else if (facing == 3 && direction != 1) {
            direction = facing;
        }
    }
    if (snakeCoords[0][1] > snakeCoords[1][1] && direction == 0) {
        snakeCoords.reverse();
    } else if (snakeCoords[0][0] < snakeCoords[1][0] && direction == 1) {
        snakeCoords.reverse();
    } else if (snakeCoords[0][1] < snakeCoords[1][1] && direction == 2) {
        snakeCoords.reverse();
    } else if (snakeCoords[0][0] > snakeCoords[1][0] && direction == 3) {
        snakeCoords.reverse();
    }
    moveSnake();

    // Draws on canvas

    {
        ctx.clearRect(0, 0, 1000, 600);
        ctx.fillStyle = foodColor;
        ctx.fillRect(foodCoords[0]*blockSize, foodCoords[1]*blockSize, blockSize, blockSize);
        for (let i = 0; i < snakeCoords.length; i++) {
            if (i == 0) {
                ctx.fillStyle = headColor;
                ctx.fillRect(snakeCoords[0][0]*blockSize, snakeCoords[0][1]*blockSize, blockSize, blockSize);
            } else {
                ctx.fillStyle = snakeColor;
                ctx.fillRect(snakeCoords[i][0]*blockSize, snakeCoords[i][1]*blockSize, blockSize, blockSize);
            }
            if (snakeCoords[i][0] <= -1 || snakeCoords[i][0] >= 20 || snakeCoords[i][1] <= -1 || snakeCoords[i][1] >= 12) {
                stopGame();
            }
            if (snakeCoords[i][0] == snakeCoords[0][0] && snakeCoords[i][1] == snakeCoords[0][1] && i != 0) {
                stopGame();
            }
        }
    }
    if (snakeCoords[0][0] == foodCoords[0] && snakeCoords[0][1] == foodCoords[1]) {
        food();
    }
    if (stop == false) {
        setTimeout(frame, clockLength);
    }
}

function moveSnake () {
        if (direction == 0) {
            snakeCoords.pop();
            snakeCoords.unshift([snakeCoords[0][0], snakeCoords[0][1]-1]);
        } else if (direction == 1) {
            snakeCoords.pop();
            snakeCoords.unshift([snakeCoords[0][0]+1, snakeCoords[0][1]]);
        } else if (direction == 2) {
            snakeCoords.pop();
            snakeCoords.unshift([snakeCoords[0][0], snakeCoords[0][1]+1]);
        } else if (direction == 3) {
            snakeCoords.pop();
            snakeCoords.unshift([snakeCoords[0][0]-1, snakeCoords[0][1]]);
        }
}

const canvas = document.getElementById("window");
const clock = document.getElementById("clock");
const thing = document.getElementById("0");
const scoreBoard = document.getElementById("scoreBoard");
const ctx = canvas.getContext("2d");
const blockSize = 50;
const snakeColor = '#005500';
const foodColor = '#ff0000';
const clockLength = 150;
const headColor = '#00aa00';
const FPS = 1000 / clockLength;

var snakeCoords = [[9, 5], [9, 6], [9, 7]];
var time = 0;
var frames = -1;
var direction = 0;
var stop = true;
var score = 0;
var foodCoords = [9, 2];
var facing = 0;

window.addEventListener("keydown", keyPress);