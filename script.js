const envelope = document.getElementById('envelope');
const open = () => {
  if (envelope.classList.contains('open')) return;
  envelope.classList.add('open');
  // Padoru Padoru, looped. Created on click so the browser allows sound.
  const music = document.createElement('iframe');
  music.src = 'https://www.youtube.com/embed/jHiqxwozicE?autoplay=1&loop=1&playlist=jHiqxwozicE';
  music.allow = 'autoplay';
  music.title = 'Padoru Padoru';
  music.style.cssText = 'position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;bottom:0';
  document.body.append(music);
};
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
