const canvas = document.getElementById("star-canvas");
const ctx = canvas.getContext("2d");
let width = 0;
let height = 0;
let stars = [];
let messageParticles = [];
let orbitStars = [];
let messageLayout = {};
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
createMessageParticles();
createOrbitStars();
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
function createMessageParticles() {
messageParticles = [];
const mask = document.createElement("canvas");
mask.width = width;
mask.height = height;
const mctx = mask.getContext("2d");
const fontSize = Math.max(22, Math.min(34, width * 0.065));
const lineHeight = fontSize * 1.35;
const startY = Math.min(
height * 0.1,
height - lineHeight * 1.5 - 24
);
mctx.font = `italic ${fontSize}px Georgia`;
mctx.textAlign = "center";
mctx.textBaseline = "middle";
mctx.fillStyle = "#ffffff";
mctx.fillText("My Starlight,", width / 2, startY);
mctx.fillText("Happy Birthday", width / 2, startY + lineHeight);
const pixels = mctx.getImageData(
0, 0, width, height
).data;
for (let y = 0; y < height; y += 2.5) {
for (let x = 0; x < width; x += 2.5) {
const alpha = pixels[(y * width + x) * 4 + 3];
if (alpha > 100) {
messageParticles.push({
x,
y,
size: Math.random() * 0.25 + 0.45,
phase: Math.random() * Math.PI * 2,
speed: Math.random() * 0.0005 + 0.0003,
revealDelay: Math.random() * 900
});
}
}
}
messageLayout = {
x: width / 2,
y: startY + lineHeight / 2,
radiusX: Math.min(width * 0.42, 240),
radiusY: lineHeight * 0.95
};
}
function createOrbitStars() {
orbitStars = [];
for (let i = 0; i < 8; i++) {
orbitStars.push({
angle: (Math.PI * 2 * i) / 8,
speed: 0.00015 + Math.random() * 0.00015,
size: Math.random() * 2 + 1.5,
phase: Math.random() * Math.PI * 2
});
}
}
function drawSparkle(x, y, size, opacity) {
ctx.beginPath();
ctx.moveTo(x, y - size * 2);
ctx.lineTo(x + size * 0.35, y - size * 0.35);
ctx.lineTo(x + size * 2, y);
ctx.lineTo(x + size * 0.35, y + size * 0.35);
ctx.lineTo(x, y + size * 2);
ctx.lineTo(x - size * 0.35, y + size * 0.35);
ctx.lineTo(x - size * 2, y);
ctx.lineTo(x - size * 0.35, y - size * 0.35);
ctx.closePath();
ctx.fillStyle = `rgba(210, 255, 249, ${opacity})`;
ctx.fill();
}
function animateStars(time) {
ctx.clearRect(0, 0, width, height);
stars.forEach(star => {
const glow =
0.65 + Math.sin(time * star.speed + star.phase) * 0.35;
ctx.beginPath();
ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
ctx.fillStyle = `rgba(255,255,255,${star.opacity * glow})`;
ctx.fill();
});
const messageElapsed = time - 3000;
messageParticles.forEach(particle => {
const elapsed = time - messageDelay - particle.revealDelay;
if (elapsed <= 0) return;
const fade = Math.min(1, elapsed / 650);
const glow =
0.58 +
Math.sin(time * particle.speed + particle.phase) * 0.18;
const opacity = fade * glow;
ctx.beginPath();
ctx.arc(
particle.x,
particle.y,
particle.size,
0,
Math.PI * 2
);
ctx.fillStyle = `rgba(210,255,249,${opacity})`;
ctx.fill();
});
orbitStars.forEach(star => {
const angle = star.angle + time * star.speed;
const x =
messageLayout.x +
Math.cos(angle) * messageLayout.radiusX;
const y =
messageLayout.y +
Math.sin(angle) * messageLayout.radiusY;
const glow =
0.55 + Math.sin(time * 0.001 + star.phase) * 0.25;
const orbitOpacity = Math.min(
1,
Math.max(0, messageElapsed / 800)
);
drawSparkle(x, y, star.size, glow * orbitOpacity);
});
requestAnimationFrame(animateStars);
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();
requestAnimationFrame(animateStars);
