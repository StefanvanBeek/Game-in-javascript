let canvas = document.getElementById("background")
let ctx =  canvas.getContext("2d");
let backgroundImage = new Image();
let planeImage = new Image();
let cloudImage = new Image();
let otherPlaneImage = new Image();
let starImage = new Image();

let time = 0;
let clouds = [];
let planes = [];
let stars = [];

planeImage.src = "images/pixeljet.gif"
backgroundImage.src = "images/background.jpg"
cloudImage.src = "images/cloud.png"
otherPlaneImage.src = "images/otherplane.png"
starImage.src = "images/star.png"

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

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

function drawBackground() {
    ctx.drawImage(backgroundImage, 0, 0, canvas.width, canvas.height)
}

function drawPlane() {
let x = canvas.width * 0.15;
let y = canvas.height * 0.4 + Math.sin(time) * 80;

    ctx.drawImage(planeImage, x, y, 200, 70)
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

function animate() {
    time += 0.03;

    drawBackground();
    drawClouds();
    drawStars();
    drawOtherPlanes();
    drawPlane();

    requestAnimationFrame(animate);
}

Promise.all([
    backgroundImage.decode(),
    planeImage.decode(),
    cloudImage.decode(),
    otherPlaneImage.decode(),
    starImage.decode()
]).then(animate);