let canvas = document.getElementById("background")
let ctx = canvas.getContext("2d");
let backgroundImage = new Image();
let planeImage = new Image();
let cloudImage = new Image();
let otherPlaneImage = new Image();
let starImage = new Image();
let heartImage = new Image();
let coinImage = new Image();
let powerUpImage = new Image();
let gameStarted = false;
let spaceDown = false;
let velocity = 0;
let gravity = 0.3;
let thrust = 0.4;
let maxSpeed = 7;
let playerRotation = 0;
let maxRotation = 0.6;
let rotationSpeed = 0.5;
let countDownActive = false;
let countdown = 3;
let countdownStart = 0;
let goStart = 0;
let backgroundX = 0;
let backgroundSpeed = 8;
let maxLives = 3;
let lives = maxLives;
let lastHitTime = 0;
const hitCooldown = 1000;
let starWidth = 100;
let starHeight = 100;
let starSpeed = 10;
let starRotationSpeed = 0.02;
let starInterval = 2000;
let lastStarTime = 0;
let enemyWidth = 150;
let enemyHeight = 60;
let enemySpeed = 12;
let enemyInterval = 4000;
let lastEnemyTime = 0;
let bulletWidth = 20;
let bulletHeight = 8;
let bulletSpeed = 12;
let lastBulletTime = -Infinity;
const bulletCooldown = 500;
let coinWidth = 30;
let coinHeight = 30;
let coinSpeed = 10;
let coinInterval = 5000;
let lastCoinTime = 0;
let coinSpacing = 45;
let coinsCollected = 0;
let powerUpWidth = 50;
let powerUpHeight = 50;
let powerUpSpeed = 10 ;
let powerUpInterval = 15000;
let lastPowerUpTime = 0;
let powerUpLevel = 0;
let maxPowerUpLevel = 2;
let gameOver = false;
let score = 0;
let difficultyLevel = 1;
const maxDifficultyLevel = 5;
const difficultyScoreInterval = 2000;

let time = 0;
let clouds = [];
let planes = [];
let stars = [];
let speedLines = [];
let obstacles = [];
let enemies = [];
let bullets = [];
let coins = [];
let coinPatterns = [    
    [[0, 0, 1, 0, 0],
    [0, 1, 0, 1, 0],
    [0, 0, 1, 0, 0]],

    [[1, 1, 1, 1, 1],
    [0, 1, 1, 1, 0],
    [0, 0, 1, 0, 0]],

    [[0, 0, 1, 0, 0],
    [0, 1, 1, 1, 0],
    [1, 1, 1, 1, 1]],

    [[0, 0, 0, 0, 0],
    [0, 1, 1, 1, 0],
    [0, 0, 0, 0, 0]]
];
let powerUps = [];
let highScores = [];
let floatingScores = [];

planeImage.src = "images/pixeljet.gif"
backgroundImage.src = "images/background.jpg"
cloudImage.src = "images/cloud.png"
otherPlaneImage.src = "images/otherplane.png"
starImage.src = "images/star.png"
heartImage.src = "images/heart.png"
coinImage.src = "images/coin.png"
powerUpImage.src = "images/powerup.png"

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let playerX = canvas.width * 0.15;
let playerY = canvas.height * 0.5;

for (let i = 0; i < 5; i++) {
    clouds.push({
        x: Math.random() * canvas.width,
        y: Math.random() * (canvas.height * 0.5)
    });
}

for (let i = 0; i < 1; i++) {
    planes.push({
        x: canvas.width + Math.random() * 1000,
        y: Math.random() * (canvas.height * 0.6),
        speed: 2 + Math.random() * 3
    });
}

for (let i = 0; i < 3; i++) {
    stars.push({
        x: canvas.width + Math.random() * 1000,
        y: Math.random() * (canvas.height * 0.6),
        speed: 2 + Math.random() * 3,
        rotation: 0
    });
}

for (let i = 0; i < 15; i++) {
    speedLines.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        length: 20 + Math.random() * 80,
        speed: 5 + Math.random() * 10
    });
}

document.addEventListener("keydown", function(event) {
    if (event.code === "Space" && gameStarted === true) {
        event.preventDefault();
        spaceDown = true;
    }
});

document.addEventListener("keyup", function(event) {
    if (event.code === "Space") {
        spaceDown = false;
    }
});

document.addEventListener("mousedown", function(event) {
    if (event.button === 0 && gameStarted === true) {
        let currentTime = performance.now();

        if(currentTime - lastBulletTime >=  bulletCooldown) {
            spawnBullet();
            lastBulletTime = currentTime;
        }
    }
});

function openMenu() {
    let menu = document.getElementById("menu");
    let open = document.getElementById("open");
    let background = document.getElementById("background");

    menu.style.display = "flex"
    menu.style.animationName = "menuAnimation"

    background.style.opacity = "1";

    open.style.animationName = "removeOpen"
    open.disabled = true;
}

function closeMenu() {
    let menu = document.getElementById("menu");
    let open = document.getElementById("open");
    let background = document.getElementById("background");

    menu.style.animationName = "closeAnimation";
    open.style.animationName = "showOpen";

    background.style.opacity = "0";

    setTimeout(function() {
        menu.style.display = "none";
        open.disabled = false;
    }, 1000);
}

function drawBackground() {
    ctx.drawImage(backgroundImage, 0, 0, canvas.width, canvas.height)
}

function drawMovingBackground() {
    backgroundX -= backgroundSpeed;

    if (backgroundX <= -canvas.width) {
        backgroundX = 0;
    }

    ctx.drawImage(backgroundImage, backgroundX, 0, canvas.width, canvas.height);
    ctx.drawImage(backgroundImage, backgroundX + canvas.width, 0, canvas.width, canvas.height);
}

function drawPlane() {
    let x = canvas.width * 0.15;
    let y = canvas.height * 0.4 + Math.sin(time) * 80;

    ctx.drawImage(planeImage, x, y, 200, 70)
}

function drawPlayer() {
    if (spaceDown === true) {
        velocity -= thrust;
    } else {
        velocity += gravity;
    }

    if (velocity > maxSpeed) {
        velocity = maxSpeed;
    }

    if (velocity < -maxSpeed) {
        velocity = -maxSpeed;
    }

    playerY += velocity;

    if (playerY < 0) {
        playerY = 0;
        velocity = 0;
        loseLife();
    }

    if (playerY > canvas.height - 190) {
        playerY = canvas.height - 190;
        velocity = 0;
        loseLife();
    }

    let targetRotation = (velocity / maxSpeed) * maxRotation;

    playerRotation += (targetRotation - playerRotation) * rotationSpeed;

    ctx.save();
    let elapsedTime = performance.now() - lastHitTime;
    if(lastHitTime > 0 && elapsedTime < hitCooldown) {
        if(Math.floor(elapsedTime / 200) % 2 === 0) {
            ctx.globalAlpha = 0.35;
        }
    }
    ctx.translate(playerX + 100, playerY + 35);
    ctx.rotate(playerRotation);
    ctx.drawImage(planeImage, -100, -35, 200, 70);
    ctx.restore();
}

function drawClouds() {
    for (let i = 0; i < clouds.length; i++) {
        clouds[i].x -= 0.6;

        if (clouds[i].x < -150) {
            clouds[i].x = canvas.width;
            clouds[i].y = Math.random() * (canvas.height * 0.5);
        }

        ctx.drawImage(cloudImage, clouds[i].x, clouds[i].y, 150, 60);
    }
}

function drawOtherPlanes() {
    for (let i = 0; i < planes.length; i++) {
        if (planes[i].x < -150) {
            planes[i].x = canvas.width + Math.random() * 500;
            planes[i].y = Math.random() * (canvas.height * 0.6);
            planes[i].speed = 2 + Math.random() * 3;
        }

        planes[i].x -= planes[i].speed;
        ctx.drawImage(otherPlaneImage, planes[i].x, planes[i].y, 150, 60);
    }
}

function drawStars() {
    for (let i = 0; i < stars.length; i++) {
        if (stars[i].x < -40) {
            stars[i].x = canvas.width + 40
            stars[i].y = Math.random() * (canvas.height * 0.6);
        }

        stars[i].rotation += 0.02;
        stars[i].x -= stars[i].speed;

        ctx.save();
        ctx.translate(stars[i].x, stars[i].y);
        ctx.rotate(stars[i].rotation);
        ctx.drawImage(starImage, -20, -20, 40, 40);
        ctx.restore();
    }
}

function drawSpeedLines() {
    for (let i = 0; i < speedLines.length; i++) {
        speedLines[i].x -= speedLines[i].speed;

        if (speedLines[i].x < -speedLines[i].length) {
            speedLines[i].x = canvas.width;
            speedLines[i].y = Math.random() * canvas.height;
        }

        ctx.beginPath();
        ctx.moveTo(speedLines[i].x, speedLines[i].y);
        ctx.lineTo(speedLines[i].x + speedLines[i].length, speedLines[i].y);
        ctx.strokeStyle = "rgba(255, 255, 255, 0.3)";
        ctx.lineWidth = 2;
        ctx.stroke();
    }
}

function Start() {
    gameOver = false;

    document.getElementById("gameOverScreen").style.display = "none";
    let menu = document.getElementById("menu");

    menu.style.display = "none";

    resetPlayer();
    gameStarted = false;
    countDownActive = true;
    countdown = 3;
    countdownStart = performance.now();
    spaceDown = false;
    backgroundX = 0;
    lives = maxLives;
    lastHitTime = 0;
    obstacles = [];
    lastStarTime = performance.now();
    enemies = [];
    lastEnemyTime = performance.now();
    bullets = [];
    coins = [];
    coinsCollected = 0;
    lastCoinTime = performance.now();
    powerUps = [];
    powerUpLevel = 0;
    lastPowerUpTime = performance.now();
    lastBulletTime = -Infinity;
    score = 0;
    floatingScores = []
    updateDifficulty();
}

function updateCountdown() {
    let elapsedTime = (performance.now() - countdownStart) / 1000;
    countdown = 3 - Math.floor(elapsedTime);

    if (countdown <= 0) {
        countDownActive = false;
        gameStarted = true;
        goStart = performance.now();
        lastStarTime = performance.now();
        lastEnemyTime = performance.now();
        lastPowerUpTime = performance.now();
    }
}

function drawCountdown() {
    ctx.save();
    ctx.font = "bold 100px Arial";
    ctx.fillStyle = "white";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(countdown, canvas.width * 0.5, canvas.height * 0.5);
    ctx.restore();
}

function drawIdle() {
    ctx.drawImage(planeImage, playerX, playerY, 200, 70);
}

function drawGo() {
    if (performance.now() - goStart < 1000) {
        ctx.save();
        ctx.font = "bold 100px Arial";
        ctx.fillStyle = "white";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("GO", canvas.width * 0.5, canvas.height * 0.5);
        ctx.restore();
    }
}

function drawHearts() {
    for(let i = 0; i < lives; i++) {

        let x  = 20 + (i * 50);

        ctx.drawImage(heartImage, x, 20, 40, 40);
    }
}

function loseLife(shouldReset = true) {
    let currentTime = performance.now();
    let elapsedTime = currentTime - lastHitTime;

    if(elapsedTime >= hitCooldown && lives > 0) {
        lives--;    
        lastHitTime = currentTime;

        if(lives <= 0) {
            endGame();
        } else if(shouldReset === true) {
            resetPlayer();
        }
    }
}

function resetPlayer() {
    playerY = canvas.height * 0.3;
    velocity = 0;
    playerRotation = 0;
}

function spawnStar() {
    obstacles.push({
        x: canvas.width + 40,
        y: Math.random() * (canvas.height * 0.6),
        rotation: 0
    });
 }

function drawObstacles() {
    for(let i = 0; i < obstacles.length; i++) {
        obstacles[i].rotation += starRotationSpeed;
        obstacles[i].x -= starSpeed;

        ctx.save();
        ctx.translate(obstacles[i].x, obstacles[i].y);
        ctx.rotate(obstacles[i].rotation);
        ctx.drawImage(starImage, -starWidth / 2, -starHeight / 2, starWidth, starHeight);
        ctx.restore();
    }
}

function updateObstacles() {
    let currentTime = performance.now();
    let elapsedTime = currentTime - lastStarTime;

    if(elapsedTime >= starInterval) {
        spawnStar();
        lastStarTime = currentTime;
    }

    for(let i = obstacles.length - 1; i >= 0; i--) {
        if(obstacles[i].x < -starWidth) {
            addScore(100);
            obstacles.splice(i, 1);
        }
    }
}

function checkObstacleCollision() {
    for(let i = 0; i < obstacles.length; i++) {
        let starLeft = obstacles[i].x - starWidth / 2;
        let starRight = obstacles[i].x + starWidth / 2;
        let starTop = obstacles[i].y - starHeight / 2;
        let starBottom = obstacles[i].y + starHeight / 2

        if(playerX < starRight && playerX  + 200 > starLeft && playerY < starBottom && playerY + 70 > starTop) {
            loseLife(false);
            obstacles.splice(i, 1);
            break;
        }
    }
}

function spawnEnemy() {
    enemies.push({
        x: canvas.width + 40,
        y: Math.random() * canvas.height * 0.6
    });
}

function drawEnemies() {
    for (let i = 0; i < enemies.length; i++) {
        enemies[i].x -= enemySpeed;
        ctx.drawImage(otherPlaneImage, enemies[i].x, enemies[i].y, enemyWidth, enemyHeight);
    }
}

function updateEnemies() {
    let currentTime = performance.now();
    let elapsedTime = currentTime - lastEnemyTime;

    if(elapsedTime >= enemyInterval) {
        spawnEnemy();
        lastEnemyTime = currentTime;
    }

    for(let i = enemies.length - 1; i >= 0; i--) {
        if(enemies[i].x < -enemyWidth) {
            addScore(100);
            enemies.splice(i, 1);
        }
    }
}

function checkEnemyCollision() {
    for(let i = 0; i < enemies.length; i++) {
        let enemyLeft = enemies[i].x;
        let enemyRight = enemies[i].x + enemyWidth;
        let enemyTop = enemies[i].y;
        let enemyBottom = enemies[i].y + enemyHeight;

        if(playerX < enemyRight && playerX  + 200 > enemyLeft && playerY < enemyBottom && playerY + 70 > enemyTop) {
            loseLife(false);
            enemies.splice(i, 1);
            break;
        }
    }
}

function spawnBullet() {
    let directions = [0];

    if(powerUpLevel === 1) {
        directions = [-3, 3];
    } else if(powerUpLevel === 2) {
        directions = [-3, 0, 3];
    }

    for(let i = 0; i < directions.length; i++) {
        bullets.push({
            x: playerX + 200,
            y: playerY + 35 - bulletHeight / 2,
            speedY: directions[i]
        });
    }
}

function drawBullets() {
    for(let i = 0; i < bullets.length; i++) {
        if(powerUpLevel === 0) {
            ctx.fillStyle = "cyan";
        } else if(powerUpLevel === 1) {
            ctx.fillStyle = "gold";
        } else {
            let hue = (performance.now() / 10) % 360;
            ctx.fillStyle = `hsl(${hue}, 100%, 50%)`;
        }

        bullets[i].x += bulletSpeed;
        bullets[i].y += bullets[i].speedY;

        ctx.fillRect(bullets[i].x, bullets[i].y, bulletWidth, bulletHeight);
    }
}

function updateBullets() {
    for(let i = bullets.length - 1; i >= 0; i--) {
        if(bullets[i].x > canvas.width) {
            bullets.splice(i, 1);
        }
    }
}

function checkBulletCollision() {
    for(let i = bullets.length - 1; i >= 0; i--) {
        let bulletLeft = bullets[i].x;
        let bulletRight = bullets[i].x + bulletWidth;
        let bulletTop = bullets[i].y;
        let bulletBottom = bullets[i].y + bulletHeight;
        for(let j = 0; j < enemies.length; j++) {
            let enemyLeft = enemies[j].x;
            let enemyRight = enemies[j].x + enemyWidth;
            let enemyTop = enemies[j].y;
            let enemyBottom = enemies[j].y + enemyHeight;

            if(enemyLeft < bulletRight &&  enemyRight > bulletLeft && enemyBottom > bulletTop && enemyTop < bulletBottom) {
                bullets.splice(i, 1)
                enemies.splice(j, 1)
                addScore(500);
                break;
            }
        }
    }
}

function spawnCoinPattern() {
    let randomIndex = Math.floor(Math.random() *  coinPatterns.length);
    let pattern = coinPatterns[randomIndex]
    let patternHeight = (pattern.length - 1) * coinSpacing + coinHeight;

    let startX = canvas.width + 40;
    let startY = Math.random() * (canvas.height -190 - patternHeight);

    for(let i = 0; i < pattern.length; i++) {
        for(let j = 0; j < pattern[i].length; j++) {
            if(pattern[i][j] === 1) {
                coins.push({
                    x: startX + (j * coinSpacing),
                    y: startY + (i * coinSpacing)
                });
            }
        }
    }
}

function drawCoins() {
    for(let i = 0; i < coins.length; i++) {
        coins[i].x -= coinSpeed;

        ctx.drawImage(coinImage, coins[i].x, coins[i].y, coinWidth, coinHeight);
    }
}

function updateCoins() {
    let currentTime = performance.now();
    let elapsedTime = currentTime - lastCoinTime;

    if(elapsedTime >= coinInterval) {
        spawnCoinPattern();
        lastCoinTime = currentTime;
    }

    for(let i = coins.length - 1; i >= 0; i--) {
        if(coins[i].x < -coinWidth) {
            coins.splice(i, 1);
        }
    }
}

function checkCoinCollision() {
    for(let i = coins.length - 1; i >= 0; i--) {
        let coinLeft = coins[i].x;
        let coinRight = coins[i].x + coinWidth;
        let coinTop = coins[i].y;
        let coinBottom = coins[i].y + coinHeight;
        if(playerX + 200 > coinLeft && playerX < coinRight && playerY + 70 > coinTop && playerY < coinBottom) {
            coinsCollected += 1
            addScore(100);
            coins.splice(i, 1)
        }
    }
}

function spawnPowerUp() {
    powerUps.push({
        x: canvas.width + 40,
        y: Math.random() * (canvas.height - 190 - powerUpHeight)
    });
}

function drawPowerUps() {
    for(let i = 0; i < powerUps.length; i++) {
        powerUps[i].x -= powerUpSpeed

        ctx.drawImage(powerUpImage, powerUps[i].x, powerUps[i].y, powerUpWidth, powerUpHeight)
    }
}

function updatePowerUps() {
    let currentTime = performance.now();
    let elapsedTime = currentTime - lastPowerUpTime;

    if(elapsedTime >= powerUpInterval) {
        spawnPowerUp();
        lastPowerUpTime = currentTime;
    }

    for(let i = powerUps.length - 1; i >= 0; i--) {
        if(powerUps[i].x < -powerUpWidth) {
            powerUps.splice(i, 1);
        }
    }
}

function checkPowerUpCollision() {
    for(let i = powerUps.length - 1; i >= 0; i--) {
        let powerUpLeft = powerUps[i].x;
        let powerUpTop = powerUps[i].y;
        let powerUpRight = powerUps[i].x + powerUpWidth;
        let powerUpBottom = powerUps[i].y + powerUpHeight;
        if(playerX + 200 > powerUpLeft && playerX < powerUpRight && playerY + 70 > powerUpTop && playerY < powerUpBottom) {
            if(powerUpLevel < maxPowerUpLevel) {
                powerUpLevel += 1;
            }
            addScore(500);
            powerUps.splice(i, 1)
        }
    }
}

function drawPowerUpLevel() {
    ctx.save();
    ctx.font = "bold 25px Arial";
    ctx.fillStyle = "white";
    ctx.textAlign = "right";
    ctx.textBaseline = "top";
    ctx.fillText(`Power-Up: ${powerUpLevel} / ${maxPowerUpLevel}`, canvas.width - 20, 20);
    ctx.restore();
}

function drawBulletCooldown() {
    let elapsedTime = performance.now() - lastBulletTime;

    if(elapsedTime < bulletCooldown) {
        let progress = elapsedTime / bulletCooldown;
        let barWidth = 80;
        let x = playerX + 100 - barWidth / 2;
        let y = playerY - 15;

        ctx.fillStyle = "gray";
        ctx.fillRect(x, y, barWidth, 5);

        ctx.fillStyle = "cyan";
        ctx.fillRect(x, y, barWidth * progress, 5);
    }
}

function endGame() {
    if(gameOver === true) {
        return;
    }

    gameStarted = false;
    gameOver = true;
    spaceDown = false;

    updateHighScores();
    drawHighScores();

    let gameOverScreen = document.getElementById("gameOverScreen");
    gameOverScreen.style.display = "flex";
}

function tryAgain() {
    if(gameOver === true) {
        Start();
    }
}

function addScore(points) {
    if(gameOver === false) {
        score += points;

        spawnFloatingScore(points)
    }
}

function drawScore() {
    ctx.save();

    let boxWidth = 240;
    let boxHeight = 75;

    let x = canvas.width / 2 - boxWidth / 2;

    ctx.fillStyle = "rgba(0, 0, 0, 0.6)";
    ctx.fillRect(x, 10, boxWidth, boxHeight)

    ctx.font = "bold 30px Arial";
    ctx.fillStyle = "white";
    ctx.textAlign = "center"
    ctx.textBaseline = "top"

    ctx.fillText(`Score: ${score}`, canvas.width / 2, 20);

    let bestScore = highScores[0] || 0;

    ctx.font = "bold 20px Arial";
    ctx.fillStyle = "gold";

    ctx.fillText(`Best: ${bestScore}`, canvas.width / 2, 55);

    ctx.restore();
}

function setCookie(name, value, days) {
    let date = new Date();

    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);

    let expires = date.toUTCString();

    document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax`;
}

function getCookie(name) {
    let cookies = document.cookie.split("; ");

    for(let i = 0; i < cookies.length; i++) {
        let parts = cookies[i].split("=");

        if(parts[0] === name) {
            return decodeURIComponent(parts[1]);
        }
    }

    return null;
}

function saveHighScores() {
    let data = JSON.stringify(highScores);

    setCookie("highScores", data, 365)
}

function loadHighScores() {
    let data = getCookie("highScores");

    if(data !== null) {
        try {
            highScores = JSON.parse(data);
            if(!Array.isArray(highScores)) {
                highScores = [];
            }
            highScores = highScores.filter(value =>
                Number.isFinite(value) && value >= 0
            );
            highScores.sort((a, b) => b - a);

            highScores = highScores.slice(0, 5);
        } catch {
            highScores = [];
        }
    }
}

function updateHighScores() {
    highScores.push(score);

    highScores.sort((a, b) => b - a);

    highScores = highScores.slice(0, 5);

    saveHighScores();
}

function drawHighScores() {
    let list = document.getElementById("highScoreList");

    list.innerHTML = `<h2>HIGH SCORES</H2> <p>Your score: ${score}</p>`;

    for(let i = 0; i < highScores.length; i++) {
        list.innerHTML += `<p>${i + 1}. ${highScores[i]}</p>`;
    }
}

function spawnFloatingScore(points) {
    floatingScores.push({
        x: playerX + 100,
        y: playerY -20,
        points: points,
        opacity: 1
    });
}

function updateFloatingScores() {
    for(let i = floatingScores.length - 1; i >= 0; i--) {
        floatingScores[i].y -= 1;
        floatingScores[i].opacity -= 0.02;

        if(floatingScores[i].opacity <= 0) {
            floatingScores.splice(i, 1)
        }
    }
}

function drawFloatingScores() {
    ctx.save();

    ctx.font = "bold 25px Arial";
    ctx.fillStyle = "gold";
    ctx.textAlign = "center";

    for(let i = 0; i < floatingScores.length; i++) {
        ctx.globalAlpha = floatingScores[i].opacity;

        ctx.fillText(
            `+${floatingScores[i].points}`,
            floatingScores[i].x,
            floatingScores[i].y
        );
    }

    ctx.restore();
}

function updateDifficulty () {
    difficultyLevel = 1 + Math.floor(score / difficultyScoreInterval);
    difficultyLevel = Math.min(difficultyLevel, maxDifficultyLevel);
    backgroundSpeed = 8 + (difficultyLevel - 1);
    starSpeed = 10 + (difficultyLevel - 1);
    enemySpeed = 12 + (difficultyLevel - 1);
    starInterval = 2000 - (difficultyLevel - 1) * 250;
    enemyInterval = 4000 - (difficultyLevel - 1) * 500;
}

function drawDifficulty() {
    ctx.save();

    ctx.font = "bold 20px Arial";
    ctx.fillStyle = "white";
    ctx.textAlign = "left";

    ctx.fillText(`Level: ${difficultyLevel}`, 20, 85);

    ctx.restore();
}

function animate() {
    if(gameOver === true) {
        requestAnimationFrame(animate)
        return;
    }

    time += 0.03;

    if (countDownActive === true) {
        drawBackground();
        drawIdle();
        drawCountdown();
        updateCountdown();
    } else if (gameStarted === true) {
        updateDifficulty();
        drawMovingBackground();
        drawPlayer();
        drawBulletCooldown();
        updateObstacles();
        drawObstacles();
        checkObstacleCollision();
        updateEnemies();
        drawEnemies();
        checkEnemyCollision();
        updateBullets();
        drawBullets();
        checkBulletCollision();
        updateCoins();
        drawCoins();
        checkCoinCollision();
        updatePowerUps();
        drawPowerUps();
        checkPowerUpCollision();
        drawPowerUpLevel();
        drawGo();
        drawHearts();
        drawScore();
        drawDifficulty();
        updateFloatingScores();
        drawFloatingScores();
    } else {
        drawBackground();
        drawClouds();
        drawSpeedLines();
        drawStars();
        drawOtherPlanes();
        drawPlane();
    }

    requestAnimationFrame(animate);
}

loadHighScores();

Promise.all([
    backgroundImage.decode(),
    planeImage.decode(),
    cloudImage.decode(),
    otherPlaneImage.decode(),
    starImage.decode(),
    heartImage.decode(),
    coinImage.decode(),
    powerUpImage.decode()
]).then(animate);