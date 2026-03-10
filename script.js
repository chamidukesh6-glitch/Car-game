let player = document.querySelector(".playerCar");
let gameArea = document.querySelector(".gameArea");
let scoreText = document.getElementById("score");

let playerX = 125;
let enemyY = -100;
let score = 0;
let gameRunning = false;

let enemy;

function startGame(){

gameArea.innerHTML = '<div class="playerCar"></div>';
player = document.querySelector(".playerCar");

enemy = document.createElement("div");
enemy.classList.add("enemy");
enemy.style.left = "125px";
gameArea.appendChild(enemy);

score = 0;
enemyY = -100;
gameRunning = true;

requestAnimationFrame(gameLoop);
}

document.addEventListener("keydown", moveCar);

function moveCar(e){

if(!gameRunning) return;

if(e.key === "ArrowLeft"){
playerX -= 20;
}

if(e.key === "ArrowRight"){
playerX += 20;
}

if(playerX < 0) playerX = 0;
if(playerX > 250) playerX = 250;

player.style.left = playerX + "px";
}

function gameLoop(){

if(!gameRunning) return;

enemyY += 5;

if(enemyY > 500){
enemyY = -100;
enemy.style.left = Math.floor(Math.random()*250) + "px";
score++;
scoreText.innerText = "Score: " + score;
}

enemy.style.top = enemyY + "px";

let playerRect = player.getBoundingClientRect();
let enemyRect = enemy.getBoundingClientRect();

if(!(playerRect.bottom < enemyRect.top ||
playerRect.top > enemyRect.bottom ||
playerRect.right < enemyRect.left ||
playerRect.left > enemyRect.right)){

gameRunning = false;
alert("💥 Game Over! Score: " + score);

}

requestAnimationFrame(gameLoop);

}