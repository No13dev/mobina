const canvas = document.getElementById("star-canvas");
const ctx = canvas.getContext("2d");
let width = 0;
let height= 0;
let stars = [];
function resizeCanvas() {
const dpr = window.devicePixelRatio || 1;
width = window.innerWidth;
height = window.innerHeight;
canvas.width = width * dpr;
canvas.height = height * dpr;
canvas.style.width = `${width}px`;
canvas.style.height = `${height}px`;
ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
createStars();
}
function createStars() {
stars = [];
const count = Math.min(
85,
Math.max(45, Math.round((width * height) / 14000))
);
for (let i = 0; i < count; i++) {
stars.push({
x: Math.random() * width,
y: Math.random() * height,
size: Math.random() * 1.1 + 0.4,
opacity: Math.random() * 0.5 + 0.2,
speed: Math.random() * 0.003 + 0.001,
phase: Math.random() * Math.PI * 2
});
}
}
function animateStars(time) {
ctx.clearRect(0, 0, width, height);
stars.forEach(star => {
const glow =
0.65 + Math.sin(time * star.speed + star.phase) * 0.35;
ctx.beginPath();
ctx.arc(
star.x,
star.y,
star.size,
0,
Math.PI * 2
);
ctx.fillStyle = `rgba(255,255,255,${star.opacity * glow})`;
ctx.fill();
});
requestAnimationFrame(animateStars);
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();
requestAnimationFrame(animateStars);
