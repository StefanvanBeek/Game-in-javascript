let canvas = document.getElementById("background")
let ctx =  canvas.getContext("2d");
let backgroundImage = new Image();
let planeImage = new Image();
let cloudImage = new Image();
let otherPlaneImage = new Image();
let starImage = new Image();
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
let backgroundSpeed = 3;

let time = 0;
let clouds = [];
let planes = [];
let stars = [];
let speedLines = [];

planeImage.src = "images/pixeljet.gif"
backgroundImage.src = "images/background.jpg"
cloudImage.src = "images/cloud.png"
otherPlaneImage.src = "images/otherplane.png"
starImage.src = "images/star.png"

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let playerX = canvas.width * 0.15;
let playerY = canvas.height * 0.3;

/*Clouds*/
for (let i = 0; i < 5; i++) {
    clouds.push({
        x: Math.random() * canvas.width,
        y: Math.random() * (canvas.height * 0.5)
    });
}

/*Planes*/
for (let i = 0; i < 1; i++) {
    planes.push({
        x: canvas.width + Math.random() * 1000,
        y: Math.random() * (canvas.height * 0.6),
        speed: 2 + Math.random() * 3
    });
}

/*Stars*/
for (let i = 0; i < 3; i++) {
    stars.push({
        x: canvas.width + Math.random() * 1000,
        y: Math.random() * (canvas.height * 0.6),
        speed: 2 + Math.random() * 3,
        rotation: 0
    });
}

/*Speedlines*/
for (let i = 0; i < 15; i++){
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

document.addEventListener("keyup",function(event) {
    if (event.code === "Space") {
        spaceDown = false;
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
    }

    if (playerY > canvas.height - 190) {
        playerY = canvas.height - 190;
        velocity = 0;
    }

    let targetRotation = (velocity / maxSpeed) * maxRotation;

    playerRotation += (targetRotation - playerRotation) * rotationSpeed;

    ctx.save();
    ctx.translate(playerX + 100, playerY + 35);
    ctx.rotate(playerRotation);
    ctx.drawImage(planeImage, -100, -35, 200, 70);
    ctx.restore();
}

function drawClouds() {
    for(let i = 0; i < clouds.length; i++) {
        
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
    let menu = document.getElementById("menu");

    menu.style.display = "none";

    playerY = canvas.height * 0.3;
    velocity = 0;
    playerRotation = 0;
    gameStarted = false;
    countDownActive = true;
    countdown = 3;
    countdownStart = performance.now();
    spaceDown = false;
    backgroundX = 0;
}

function updateCountdown() {
    let elapsedTime = (performance.now() - countdownStart) / 1000;
    
    countdown = 3 - Math.floor(elapsedTime);

    if (countdown <= 0) {
        countDownActive = false;
        gameStarted = true;
        goStart = performance.now();
    }
}

function drawCountdown() {
    ctx.save();

    ctx.font = "bold 100px Arial";
    ctx.fillStyle = "white";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(countdown, canvas.width * 0.5, canvas.height * 0.5)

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

function drawMovingBackground() {
    backgroundX -= backgroundSpeed;

    if(backgroundX <= -canvas.width) {
        backgroundX = 0;
    }

    ctx.drawImage(backgroundImage, backgroundX, 0, canvas.width, canvas.height)
    ctx.drawImage(backgroundImage, backgroundX + canvas.width, 0, canvas.width, canvas.height)
}

function animate() {
    time += 0.03;

    if (countDownActive === true) {
        drawBackground();
        drawIdle();
        drawCountdown();
        updateCountdown();
    } else if (gameStarted === true) {
        drawMovingBackground();
        drawPlayer();
        drawGo();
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

Promise.all([
    backgroundImage.decode(),
    planeImage.decode(),
    cloudImage.decode(),
    otherPlaneImage.decode(),
    starImage.decode()
]).then(animate);