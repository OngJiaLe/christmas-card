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
  if (!reduceMotion) setTimeout(typeMessage, 1600); // after card slides out
};

// Typewriter: hide every paragraph's text, then reveal it one character at a time.
// The untyped rest stays in place but invisible, so the card doesn't resize while typing.
const paras = [...document.querySelectorAll('.card p')].map(p => ({
  p, tokens: p.innerHTML.trim().match(/<[^>]+>|&[^;]+;|./gs),
}));
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const render = (p, tokens, i) =>
  p.innerHTML = tokens.slice(0, i).join('') +
    '<span style="visibility:hidden">' + tokens.slice(i).join('') + '</span>';
if (!reduceMotion) for (const { p, tokens } of paras) render(p, tokens, 0);

async function typeMessage() {
  const wait = ms => new Promise(r => setTimeout(r, ms));
  for (const { p, tokens } of paras) {
    for (let i = 1; i <= tokens.length; i++) {
      render(p, tokens, i);
      await wait(/[.,!?]/.test(tokens[i - 1]) ? 250 : 45);
    }
    await wait(400);
  }
}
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
if (!reduceMotion) draw();
