// ── Nav shadow on scroll ──────────────────────────────────────
const nav = document.getElementById('nav');
if (nav) {
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY > 10;
    nav.classList.toggle('scrolled', scrolled);
    document.body.classList.toggle('scrolled', scrolled);
  }, { passive: true });
}

// ── Mobile menu ───────────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navMobile = document.getElementById('navMobile');
if (hamburger) {
  hamburger.addEventListener('click', () => {
    const open = document.documentElement.classList.toggle('menu-open');
    document.body.style.overflow = open ? 'hidden' : '';
  });
  if (navMobile) {
    navMobile.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        document.documentElement.classList.remove('menu-open');
        document.body.style.overflow = '';
      });
    });
  }
}

// ── Fade-in on scroll ─────────────────────────────────────────
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  });
}, { threshold: 0.10, rootMargin: '0px 0px -20px 0px' });
document.querySelectorAll('.fade').forEach(el => io.observe(el));

// ── Counter animation (supports data-prefix) ──────────────────
function animateCount(el) {
  const raw    = el.dataset.count;
  const isInt  = /^\d+$/.test(raw);
  if (!isInt) return;
  const target = parseInt(raw, 10);
  const prefix = el.dataset.prefix || '';
  const suffix = el.dataset.suffix || '';
  const dur    = 1400;
  const start  = performance.now();
  const step   = ts => {
    const p    = Math.min((ts - start) / dur, 1);
    const ease = 1 - Math.pow(1 - p, 3);
    el.textContent = prefix + Math.round(ease * target) + suffix;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const counterIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      animateCount(e.target);
      counterIO.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.stat-num[data-count]').forEach(el => counterIO.observe(el));

// ── Hero label typewriter ─────────────────────────────────────
const heroLabel = document.querySelector('.hero-label');
if (heroLabel) {
  const texts = [
    'Costa Blanca · Spanien',
    '5 Wohnungen direkt am Meer',
    'Ab 150 m zum Strand',
    'Direktbuchung · kein Portal',
    'Persönliche Betreuung vor Ort'
  ];
  let idx = 0;
  const TYPE_SPEED   = 55;
  const DELETE_SPEED = 28;
  const PAUSE_AFTER  = 2200;
  const PAUSE_BEFORE = 350;

  function type(text, pos, cb) {
    heroLabel.textContent = text.slice(0, pos);
    if (pos < text.length) setTimeout(() => type(text, pos + 1, cb), TYPE_SPEED);
    else setTimeout(cb, PAUSE_AFTER);
  }
  function erase(text, pos, cb) {
    heroLabel.textContent = text.slice(0, pos);
    if (pos > 0) setTimeout(() => erase(text, pos - 1, cb), DELETE_SPEED);
    else setTimeout(cb, PAUSE_BEFORE);
  }
  function loop() {
    type(texts[idx], 0, () => {
      erase(texts[idx], texts[idx].length, () => {
        idx = (idx + 1) % texts.length;
        loop();
      });
    });
  }
  loop();
}

// ── Pre-select apartment in contact form from URL param ───────
const params = new URLSearchParams(window.location.search);
const sel = document.getElementById('wohnung');
if (sel && params.get('wohnung')) sel.value = params.get('wohnung');
