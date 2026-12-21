const envelope = document.getElementById('envelope');
const open = () => envelope.classList.add('open');
envelope.addEventListener('click', open);
envelope.addEventListener('keydown', e => (e.key === 'Enter' || e.key === ' ') && open());

// Snow
const canvas = document.getElementById('snow');
const ctx = canvas.getContext('2d');
let flakes = [];

function resize() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
  flakes = Array.from({ length: Math.floor(innerWidth / 8) }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2.5 + 0.5,
    s: Math.random() * 0.8 + 0.3,
    d: Math.random() * Math.PI * 2,
  }));
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
  for (const f of flakes) {
    f.y += f.s;
    f.d += 0.01;
    f.x += Math.sin(f.d) * 0.4;
    if (f.y > canvas.height) { f.y = -5; f.x = Math.random() * canvas.width; }
    ctx.beginPath();
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    ctx.fill();
  }
  requestAnimationFrame(draw);
}

addEventListener('resize', resize);
resize();
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) draw();
