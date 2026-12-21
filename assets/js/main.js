/* ===== LOADER ===== */
const loader = document.getElementById('loader');
const loaderFill = document.getElementById('loaderFill');
let loadProgress = 0;

function updateLoader() {
  loadProgress += Math.random() * 15 + 5;
  if (loadProgress > 100) loadProgress = 100;
  loaderFill.style.width = loadProgress + '%';
  if (loadProgress < 100) {
    setTimeout(updateLoader, 100 + Math.random() * 200);
  } else {
    setTimeout(() => {
      loader.classList.add('hidden');
      setTimeout(() => {
        loader.style.display = 'none';
        initHeroAnimation();
      }, 500);
    }, 300);
  }
}
window.addEventListener('load', () => setTimeout(updateLoader, 200));

/* ===== HERO CANVAS (partículas) ===== */
const canvas = document.getElementById('heroCanvas');
const ctx = canvas.getContext('2d');
let particles = [], animationId, mouseX = 0, mouseY = 0;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function createParticles() {
  particles = [];
  const count = Math.min(50, Math.floor(window.innerWidth / 30));
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      size: Math.random() * 1.5 + 0.5,
      opacity: Math.random() * 0.4 + 0.1
    });
  }
}

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p, i) => {
    p.x += p.vx; p.y += p.vy;
    const dx = mouseX - p.x, dy = mouseY - p.y, dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < 200) { p.vx += dx * 0.00003; p.vy += dy * 0.00003; }
    if (p.x < 0) p.x = canvas.width; if (p.x > canvas.width) p.x = 0;
    if (p.y < 0) p.y = canvas.height; if (p.y > canvas.height) p.y = 0;
    p.vx *= 0.99; p.vy *= 0.99;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,77,21,${p.opacity})`; ctx.fill();
    for (let j = i + 1; j < particles.length; j++) {
      const p2 = particles[j], cdx = p.x - p2.x, cdy = p.y - p2.y, cdist = Math.sqrt(cdx * cdx + cdy * cdy);
      if (cdist < 150) {
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = `rgba(255,77,21,${0.06 * (1 - cdist / 150)})`;
        ctx.lineWidth = 0.5; ctx.stroke();
      }
    }
  });
  animationId = requestAnimationFrame(drawParticles);
}

resizeCanvas(); createParticles(); drawParticles();
window.addEventListener('resize', () => { resizeCanvas(); createParticles(); });
document.addEventListener('mousemove', e => { mouseX = e.clientX; mouseY = e.clientY; });

/* ===== ARTE DE MIXES (canvas generado) ===== */
document.querySelectorAll('.mix-canvas').forEach(c => {
  const pattern = parseInt(c.dataset.pattern), code = c.dataset.code;
  c.width = 640; c.height = 400; const cx = c.getContext('2d');
  cx.fillStyle = '#141215'; cx.fillRect(0, 0, 640, 400);
  cx.strokeStyle = 'rgba(255,77,21,0.08)'; cx.lineWidth = 0.5;
  for (let x = 0; x < 640; x += 40) { cx.beginPath(); cx.moveTo(x, 0); cx.lineTo(x, 400); cx.stroke(); }
  for (let y = 0; y < 400; y += 40) { cx.beginPath(); cx.moveTo(0, y); cx.lineTo(640, y); cx.stroke(); }
  if (pattern === 0) {
    cx.strokeStyle = 'rgba(255,77,21,0.3)'; cx.lineWidth = 1;
    for (let i = -400; i < 1040; i += 30) { cx.globalAlpha = 0.15; cx.beginPath(); cx.moveTo(i, 0); cx.lineTo(i + 400, 400); cx.stroke(); }
    cx.globalAlpha = 0.6; cx.strokeStyle = '#ff4d15';
    cx.beginPath(); cx.arc(320, 200, 60, 0, Math.PI * 2); cx.stroke();
    cx.beginPath(); cx.arc(320, 200, 90, 0, Math.PI * 2); cx.stroke();
    cx.globalAlpha = 0.85; cx.fillStyle = '#ff4d15'; cx.fillRect(40, 40, 130, 60);
    cx.fillStyle = '#141215'; cx.font = 'bold 11px monospace';
    cx.fillText('IMPACTO 01', 50, 62); cx.fillText('140 BPM', 50, 82);
  } else if (pattern === 1) {
    cx.globalAlpha = 0.2; cx.strokeStyle = '#ff4d15'; cx.lineWidth = 1;
    for (let r = 20; r < 180; r += 15) { cx.beginPath(); cx.arc(320, 200, r, 0, Math.PI * 2); cx.stroke(); }
    cx.globalAlpha = 0.7; cx.strokeStyle = '#b80c21'; cx.lineWidth = 2;
    cx.beginPath(); cx.moveTo(290, 170); cx.lineTo(350, 230); cx.stroke();
    cx.beginPath(); cx.moveTo(350, 170); cx.lineTo(290, 230); cx.stroke();
  } else {
    cx.globalAlpha = 0.15;
    for (let x = 0; x < 640; x += 40) {
      for (let y = 0; y < 400; y += 40) {
        if (Math.random() > 0.65) { cx.fillStyle = '#ff4d15'; cx.globalAlpha = Math.random() * 0.25; cx.fillRect(x + 2, y + 2, 36, 36); }
      }
    }
    cx.globalAlpha = 0.9; cx.fillStyle = '#ff4d15'; cx.fillRect(40, 320, 280, 30);
    cx.fillStyle = '#141215'; cx.font = 'bold 12px monospace'; cx.fillText(code, 50, 340);
  }
  cx.globalAlpha = 1;
});

/* ===== HERO ENTRANCE ===== */
function initHeroAnimation() {
  if (typeof gsap === 'undefined') return;
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  tl.to('.logo-img', { y: 0, duration: 1.2 })
    .to('#heroTag', { opacity: 1, y: 0, duration: 0.8 }, '-=0.8')
    .to('#heroSubtitle', { opacity: 1, y: 0, duration: 0.8 }, '-=0.5')
    .to('#heroCtas', { opacity: 1, y: 0, duration: 0.8 }, '-=0.5')
    .to('#heroScroll', { opacity: 1, duration: 0.6 }, '-=0.3')
    .to('#heroStatus', { opacity: 1, duration: 0.6 }, '-=0.4');
}

/* ===== NAV ===== */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 100));

const mobileToggle = document.getElementById('mobileToggle');
const mobileMenu = document.getElementById('mobileMenu');
mobileToggle.addEventListener('click', () => {
  mobileToggle.classList.toggle('active');
  mobileMenu.classList.toggle('active');
  mobileToggle.setAttribute('aria-expanded', String(mobileMenu.classList.contains('active')));
  document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
});

function closeMobileMenu() {
  mobileToggle.classList.remove('active');
  mobileMenu.classList.remove('active');
  mobileToggle.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}
window.closeMobileMenu = closeMobileMenu;

/* ===== AUDIO PLAYER ===== */
const audioPlayer = document.getElementById('audioPlayer');
const playerPlayBtn = document.getElementById('playerPlayBtn');
const playerPlayIcon = document.getElementById('playerPlayIcon');
const playerTitle = document.getElementById('playerTitle');
const playerCurrentTime = document.getElementById('playerCurrentTime');
const playerDuration = document.getElementById('playerDuration');
const progressFill = document.getElementById('progressFill');
const progressBar = document.getElementById('progressBar');
const playerClose = document.getElementById('playerClose');
const playerWaveform = document.getElementById('playerWaveform');

let audio = null, isPlaying = false, currentMixId = null, autoplayAttempted = false;

for (let i = 0; i < 50; i++) {
  const bar = document.createElement('div');
  bar.className = 'waveform-bar';
  bar.style.height = (Math.random() * 20 + 5) + 'px';
  playerWaveform.appendChild(bar);
}

function formatTime(s) {
  if (isNaN(s)) return '0:00';
  const m = Math.floor(s / 60), sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, '0')}`;
}

// URLs de audio - REEMPLAZA con tus archivos en /assets/audio/
const MIXES_DATA = {
  'mix-001': { title: 'Smoke on the Dancefloor',
               duration: '23:15', 
               audioUrl: '/assets/audio/KC_set1.webm',
               fallbackUrl: '/assets/audio/KC_set1.mp3'},
  'mix-002': { title: 'I was Rave for Lovin you',
               duration: '22:19',
               audioUrl: '/assets/audio/KC_set2.webm',
               fallbackUrl: '/assets/audio/KC_set2.mp3' },
  'mix-003': { title: 'VELOCIDAD TERMINAL', duration: '52:00', audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' }
};

function showPlayer() {
  audioPlayer.classList.remove('hidden');
  audioPlayer.classList.remove('idle');
}

function loadMix(mixId) {
  const mix = MIXES_DATA[mixId];
  if (!mix) return;
  currentMixId = mixId;
  playerTitle.textContent = mix.title;
  showPlayer();

  if (mix.audioUrl) {
    if (audio) { audio.pause(); audio.src = ''; }
    audio = new Audio(mix.audioUrl);
    audio.preload = 'metadata'; // ← changed from 'auto' to reduce preflight errors

    let hasStartedPlaying = false;

    audio.addEventListener('loadedmetadata', () => {
      playerDuration.textContent = formatTime(audio.duration);
    });

    audio.addEventListener('playing', () => {
      hasStartedPlaying = true; // ← flag set when audio actually plays
    });

    audio.addEventListener('timeupdate', () => {
      if (!audio.duration) return;
      const p = (audio.currentTime / audio.duration) * 100;
      progressFill.style.width = p + '%';
      playerCurrentTime.textContent = formatTime(audio.currentTime);
      const bars = playerWaveform.querySelectorAll('.waveform-bar');
      const a = Math.floor((audio.currentTime / audio.duration) * bars.length);
      bars.forEach((b, i) => b.classList.toggle('active', i < a));
    });

    audio.addEventListener('ended', () => {
      isPlaying = false;
      playerPlayIcon.innerHTML = '<polygon points="5 3 19 12 5 21 5 3"/>';
      const ids = Object.keys(MIXES_DATA);
      const idx = ids.indexOf(mixId);
      if (idx < ids.length - 1) loadMix(ids[idx + 1]);
    });

    audio.addEventListener('error', () => {
      // Only show error if audio never actually started playing
      if (!hasStartedPlaying) {
        playerTitle.textContent = 'Error al cargar audio';
        console.error('Error cargando:', mix.audioUrl);
      }
    });

    playAudio();
  } else {
    playerDuration.textContent = mix.duration;
    playerCurrentTime.textContent = '0:00';
  }
}

function playAudio() {
  if (!audio) return;
  audio.play()
    .then(() => {
      isPlaying = true;
      playerPlayIcon.innerHTML = '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>';
      const banner = document.getElementById('sound-banner');
      if (banner) banner.style.display = 'none';
    })
    .catch((e) => {
      console.log('Autoplay bloqueado:', e.message);
      isPlaying = false;
      playerPlayIcon.innerHTML = '<polygon points="5 3 19 12 5 21 5 3"/>';
      showSoundBanner();
    });
}

function pauseAudio() {
  if (!audio) return;
  audio.pause();
  isPlaying = false;
  playerPlayIcon.innerHTML = '<polygon points="5 3 19 12 5 21 5 3"/>';
}

function showSoundBanner() {
  if (document.getElementById('sound-banner')) return;
  const banner = document.createElement('div');
  banner.id = 'sound-banner';
  banner.innerHTML = '<span>🔊 Sonido en silencio</span><button id="sound-activate">ACTIVAR</button>';
  banner.style.cssText = 'position:fixed;bottom:90px;right:20px;z-index:10000;background:var(--impact);color:var(--void);padding:0.8rem 1.2rem;font-family:var(--font-mono);font-size:0.7rem;letter-spacing:0.1em;display:flex;align-items:center;gap:1rem;border:1px solid var(--impact);box-shadow:0 4px 20px rgba(255,77,21,0.4);animation:slideIn 0.4s ease-out;';
  document.body.appendChild(banner);
  const btn = document.getElementById('sound-activate');
  btn.style.cssText = 'background:var(--void);color:var(--impact);border:none;padding:0.4rem 0.8rem;font-family:var(--font-mono);font-size:0.65rem;font-weight:700;letter-spacing:0.15em;cursor:pointer;';
  btn.addEventListener('click', () => { if (audio) playAudio(); banner.style.display = 'none'; });
  setTimeout(() => { if (banner.parentNode) banner.style.display = 'none'; }, 8000);
}

const styleBanner = document.createElement('style');
styleBanner.textContent = '@keyframes slideIn{from{transform:translateX(120%)}to{transform:translateX(0)}}#sound-banner:hover{transform:scale(1.02);transition:transform 0.2s}';
document.head.appendChild(styleBanner);

document.addEventListener('click', e => {
  const b = e.target.closest('.mix-card-play');
  if (b) { const card = b.closest('.mix-card'); if (card) loadMix(card.dataset.mixId); }
});

playerPlayBtn.addEventListener('click', () => {
  if (!audio) loadMix('mix-001');
  else isPlaying ? pauseAudio() : playAudio();
});

progressBar.addEventListener('click', e => {
  if (!audio || !audio.duration) return;
  const r = progressBar.getBoundingClientRect();
  audio.currentTime = ((e.clientX - r.left) / r.width) * audio.duration;
});

playerClose.addEventListener('click', () => {
  if (audio) { audio.pause(); audio.currentTime = 0; }
  isPlaying = false;
  playerTitle.textContent = 'Selecciona un track';
  audioPlayer.classList.add('idle');
  audioPlayer.classList.add('hidden');
  playerPlayIcon.innerHTML = '<polygon points="5 3 19 12 5 21 5 3"/>';
  progressFill.style.width = '0%';
  currentMixId = null;
});

function tryAutoplay() {
  if (autoplayAttempted) return;
  autoplayAttempted = true;
  setTimeout(() => loadMix('mix-001'), 1500);
}

if (document.readyState === 'complete') tryAutoplay();
else window.addEventListener('load', tryAutoplay);

document.addEventListener('click', function firstInteraction() {
  if (!autoplayAttempted) tryAutoplay();
  document.removeEventListener('click', firstInteraction);
}, { once: true });

/* ===== FORM ===== */
const inquiryForm = document.getElementById('inquiryForm');
const formSuccess = document.getElementById('formSuccess');

if (inquiryForm) {
  inquiryForm.addEventListener('submit', e => {
    e.preventDefault();
    inquiryForm.querySelectorAll('.form-group').forEach(g => g.classList.remove('error'));
    let ok = true;
    const name = document.getElementById('name'), email = document.getElementById('email'), type = document.getElementById('eventType');
    if (!name.value.trim()) { name.closest('.form-group').classList.add('error'); ok = false; }
    if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) { email.closest('.form-group').classList.add('error'); ok = false; }
    if (!type.value) { type.closest('.form-group').classList.add('error'); ok = false; }
    if (!ok) return;
    const btn = inquiryForm.querySelector('.form-submit');
    btn.textContent = 'REGISTRANDO...'; btn.disabled = true;
    fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(new FormData(inquiryForm)).toString() })
      .then(r => { if (r.ok) { inquiryForm.style.display = 'none'; formSuccess.classList.add('show'); } else throw new Error(); })
      .catch(() => { btn.textContent = 'ENVÍA DE NUEVO'; btn.disabled = false; });
  });
}

/* ===== SCROLL ANIMATIONS ===== */
if (typeof gsap !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);

  gsap.utils.toArray('.section-label, .section-title').forEach(el => {
    gsap.from(el, { scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' }, opacity: 0, y: 30, duration: 0.8, ease: 'expo.out' });
  });

  gsap.from('.mix-card', { scrollTrigger: { trigger: '.mixes-grid', start: 'top 80%' }, opacity: 0, y: 40, duration: 0.8, stagger: 0.15, ease: 'expo.out' });
  gsap.from('.event-item', { scrollTrigger: { trigger: '.events-list', start: 'top 80%' }, opacity: 0, x: -30, duration: 0.6, stagger: 0.1, ease: 'expo.out' });
  gsap.from('.epk-card', { scrollTrigger: { trigger: '.epk-grid', start: 'top 80%' }, opacity: 0, y: 30, duration: 0.6, stagger: 0.1, ease: 'expo.out' });
  gsap.from('.booking-info', { scrollTrigger: { trigger: '.booking', start: 'top 70%' }, opacity: 0, x: -40, duration: 1, ease: 'expo.out' });
  gsap.from('.booking-form', { scrollTrigger: { trigger: '.booking', start: 'top 70%' }, opacity: 0, x: 40, duration: 1, ease: 'expo.out' });

  if (document.querySelector('.bio-image-wrap')) {
    gsap.from('.bio-image-wrap', { scrollTrigger: { trigger: '.bio', start: 'top 70%' }, opacity: 0, x: -40, duration: 1, ease: 'expo.out' });
  }
  if (document.querySelector('.bio-text')) {
    gsap.from('.bio-text > *', { scrollTrigger: { trigger: '.bio-text', start: 'top 75%' }, opacity: 0, y: 30, duration: 0.8, stagger: 0.15, ease: 'expo.out' });
  }

  gsap.to('.hero-content', { scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 }, y: -100, opacity: 0.3 });
}

/* ===== SMOOTH SCROLL ===== */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function (e) {
    const t = document.querySelector(this.getAttribute('href'));
    if (t) { e.preventDefault(); window.scrollTo({ top: t.getBoundingClientRect().top + window.pageYOffset - 80, behavior: 'smooth' }); }
  });
});

/* ===== CLEANUP ===== */
window.addEventListener('beforeunload', () => {
  if (animationId) cancelAnimationFrame(animationId);
  if (audio) { audio.pause(); audio.src = ''; }
  if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.getAll().forEach(st => st.kill());
});