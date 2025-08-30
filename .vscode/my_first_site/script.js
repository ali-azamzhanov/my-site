const canvas = document.getElementById("background");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let lines = [];
let particles = [];
let circles = [];

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

// ---------- ДВИЖУЩИЕСЯ ЛИНИИ ----------
for (let i = 0; i < 40; i++) {
  lines.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    length: Math.random() * 200 + 100,
    speed: Math.random() * 2 + 0.5,
    color: `hsl(${Math.random() * 360},100%,50%)`
  });
}

// ---------- ПЛАВАЮЩИЕ ШАРЫ ----------
for (let i = 0; i < 15; i++) {
  circles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    radius: Math.random() * 50 + 20,
    dx: (Math.random() - 0.5) * 1,
    dy: (Math.random() - 0.5) * 1,
    color: `rgba(${Math.floor(Math.random()*255)}, ${Math.floor(Math.random()*255)}, ${Math.floor(Math.random()*255)}, 0.2)`
  });
}

// ---------- ЧАСТИЦЫ ЗА МЫШКОЙ ----------
window.addEventListener("mousemove", (e) => {
  for (let i = 0; i < 8; i++) {
    particles.push({
      x: e.clientX,
      y: e.clientY,
      dx: (Math.random() - 0.5) * 6,
      dy: (Math.random() - 0.5) * 6,
      size: Math.random() * 5 + 2,
      life: 1,
      color: `hsl(${Math.random() * 360}, 100%, 50%)`
    });
  }
});

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Линии
  lines.forEach(line => {
    ctx.beginPath();
    ctx.moveTo(line.x, line.y);
    ctx.lineTo(line.x, line.y - line.length);
    ctx.strokeStyle = line.color;
    ctx.lineWidth = 1;
    ctx.stroke();
    line.y += line.speed;
    if (line.y - line.length > canvas.height) {
      line.y = 0;
      line.x = Math.random() * canvas.width;
    }
  });

  // Шары
  circles.forEach(circle => {
    ctx.beginPath();
    ctx.arc(circle.x, circle.y, circle.radius, 0, Math.PI * 2);
    ctx.fillStyle = circle.color;
    ctx.fill();
    circle.x += circle.dx;
    circle.y += circle.dy;
    if (circle.x < 0 || circle.x > canvas.width) circle.dx *= -1;
    if (circle.y < 0 || circle.y > canvas.height) circle.dy *= -1;
  });

  // Частицы
  particles.forEach((p, index) => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.fill();
    p.x += p.dx;
    p.y += p.dy;
    p.life -= 0.02;
    p.size *= 0.96;
    if (p.life <= 0) particles.splice(index, 1);
  });

  requestAnimationFrame(animate);
}

animate();
