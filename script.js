// ============================================================
//  NOSSO TEMPO JUNTOS — script.js
//  👉 EDITE APENAS ESTA LINHA para colocar a data de vocês:
// ============================================================
const START_DATE = new Date('2023-09-02T00:00:00'); // Formato: AAAA-MM-DD
// ============================================================

// ── Splash particles ────────────────────────────────────────
function createSplashParticles() {
  const wrap = document.getElementById('splashParticles');
  if (!wrap) return;
  for (let i = 0; i < 28; i++) {
    const p = document.createElement('div');
    p.className = 'sp';
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      bottom: ${Math.random() * 20}%;
      --du: ${(Math.random() * 5 + 4).toFixed(1)}s;
      --de: ${(Math.random() * 4).toFixed(1)}s;
      --mo: ${(Math.random() * 0.5 + 0.3).toFixed(2)};
    `;
    wrap.appendChild(p);
  }
}

// ── Enter site ───────────────────────────────────────────────
function enterSite() {
  const splash = document.getElementById('splash');
  const main   = document.getElementById('mainContent');
  splash.classList.add('hidden');
  setTimeout(() => {
    main.classList.add('visible');
    startShootingStars();
  }, 400);
}

// ── Stars ────────────────────────────────────────────────────
function createStars() {
  const canvas = document.getElementById('starsCanvas');
  for (let i = 0; i < 200; i++) {
    const s  = document.createElement('div');
    s.className = 'star';
    const sz = Math.random() * 2.5 + 0.5;
    s.style.cssText = `
      width:${sz}px; height:${sz}px;
      top:${Math.random() * 100}%;
      left:${Math.random() * 100}%;
      --d:${(Math.random() * 4 + 2).toFixed(1)}s;
      --delay:${(Math.random() * 5).toFixed(1)}s;
      --max-op:${(Math.random() * 0.7 + 0.2).toFixed(2)};
    `;
    canvas.appendChild(s);
  }
}

// ── Shooting stars ───────────────────────────────────────────
function spawnShootingStar() {
  const el = document.createElement('div');
  el.className = 'shooting-star';
  el.style.cssText = `top:${Math.random() * 40}%; left:${Math.random() * 60 + 10}%;`;
  document.body.appendChild(el);

  const angle = 30 + Math.random() * 20;
  const dist  = 180 + Math.random() * 120;
  const dx    = dist * Math.cos(angle * Math.PI / 180);
  const dy    = dist * Math.sin(angle * Math.PI / 180);

  el.animate([
    { opacity: 0,   transform: 'translate(0,0)',                   width: '2px',  height: '2px' },
    { opacity: 0.9, transform: `translate(${dx/3}px,${dy/3}px)`,  width: '80px', height: '1px' },
    { opacity: 0,   transform: `translate(${dx}px,${dy}px)`,       width: '2px',  height: '1px' }
  ], { duration: 800 + Math.random() * 400, easing: 'ease-in' }).onfinish = () => el.remove();
}

let shootInterval = null;
function startShootingStars() {
  setTimeout(spawnShootingStar, 1200);
  shootInterval = setInterval(spawnShootingStar, 5000);
}

// ── Date helpers ─────────────────────────────────────────────
function formatDateBR(d) {
  const months = [
    'janeiro','fevereiro','março','abril','maio','junho',
    'julho','agosto','setembro','outubro','novembro','dezembro'
  ];
  return `${d.getDate()} de ${months[d.getMonth()]} de ${d.getFullYear()}`;
}

// ── Counter ──────────────────────────────────────────────────
function update() {
  const now  = new Date();
  const diff = now - START_DATE;
  if (diff < 0) {
    document.getElementById('since-text').textContent = 'A história ainda vai começar… 🌙';
    return;
  }

  const totalMins  = Math.floor(diff / 60000);
  const totalHours = Math.floor(totalMins / 60);
  const totalDays  = Math.floor(totalHours / 24);
  const totalSeconds = Math.floor(diff / 1000);
  const remainSeconds = totalSeconds % 60;

  let years = now.getFullYear() - START_DATE.getFullYear();
  const mDiff = now.getMonth() - START_DATE.getMonth();
  if (mDiff < 0 || (mDiff === 0 && now.getDate() < START_DATE.getDate())) years--;

  const anniv = new Date(now.getFullYear(), START_DATE.getMonth(), START_DATE.getDate());
  const base  = anniv > now
    ? new Date(now.getFullYear() - 1, START_DATE.getMonth(), START_DATE.getDate())
    : anniv;
  const remainDays  = Math.floor((now - base) / 86400000);
  const remainHours = totalHours % 24;
  const remainMins  = totalMins  % 60;

  document.getElementById('since-text').textContent  = `Desde ${formatDateBR(START_DATE)}`;
  document.getElementById('cnt-years').textContent   = years;
  document.getElementById('cnt-days').textContent    = remainDays;
  document.getElementById('cnt-hours').textContent   = String(remainHours).padStart(2, '0');
  document.getElementById('cnt-minutes').textContent = String(remainMins).padStart(2, '0');
  document.getElementById('cnt-seconds').textContent = String(remainSeconds).padStart(2, '0');
  document.getElementById('phrase-days').textContent = totalDays.toLocaleString('pt-BR');
}

// ── Init ─────────────────────────────────────────────────────
createStars();
createSplashParticles();
update();
setInterval(update, 1000);
