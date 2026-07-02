/* ============================================================
   NCET — NEXORA COLLEGE OF ENGINEERING & TECHNOLOGY
   script.js
   ============================================================ */

// NAVBAR SCROLL
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  nav.classList.toggle('down', y > 50);
  nav.classList.toggle('up', y <= 50);
  document.getElementById('bt').classList.toggle('on', y > 400);
}, { passive: true });

// HAMBURGER
const ham = document.getElementById('ham');
const mob = document.getElementById('mob');
ham.addEventListener('click', () => {
  mob.classList.toggle('on');
  ham.classList.toggle('on');
});
mob.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  mob.classList.remove('on');
  ham.classList.remove('on');
}));

// SLIDESHOW
const slides = document.querySelectorAll('.slide');
const dotsEl = document.getElementById('dots');
const scNum  = document.getElementById('scNum');
let cur = 0, timer;

// Build dots
slides.forEach((_, i) => {
  const d = document.createElement('div');
  d.className = 'dot' + (i === 0 ? ' on' : '');
  d.addEventListener('click', () => { goTo(i); resetTimer(); });
  dotsEl.appendChild(d);
});

const allDots = dotsEl.querySelectorAll('.dot');

function goTo(n) {
  slides[cur].classList.remove('on');
  allDots[cur].classList.remove('on');
  cur = ((n % slides.length) + slides.length) % slides.length;
  slides[cur].classList.add('on');
  allDots[cur].classList.add('on');
  scNum.textContent = String(cur + 1).padStart(2, '0');
  const img = slides[cur].querySelector('img');
  img.style.animation = 'none';
  void img.offsetWidth;
  img.style.animation = 'kbzoom 8s ease-in-out forwards';
}

function resetTimer() {
  clearInterval(timer);
  timer = setInterval(() => goTo(cur + 1), 5000);
}

// Auto-play
timer = setInterval(() => goTo(cur + 1), 5000);

// STAT COUNTERS
document.querySelectorAll('.stat-n[data-target]').forEach(el => {
  const io = new IntersectionObserver(entries => {
    if (!entries[0].isIntersecting) return;
    const target = parseInt(el.dataset.target);
    const suffix = el.dataset.suffix || '+';
    const dur = 1800, start = Date.now();
    (function tick() {
      const p = Math.min((Date.now() - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(eased * target) + (p >= 1 ? suffix : '');
      if (p < 1) requestAnimationFrame(tick);
    })();
    io.unobserve(el);
  }, { threshold: 0.5 });
  io.observe(el);
});

// SCROLL REVEAL
const revObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('vis'); });
}, { threshold: 0.1 });
document.querySelectorAll('.rev').forEach(r => revObs.observe(r));

// DEPARTMENT TABS
document.getElementById('deptNav').addEventListener('click', e => {
  const tab = e.target.closest('.dept-tab');
  if (!tab) return;
  document.querySelectorAll('.dept-tab').forEach(t => t.classList.remove('on'));
  document.querySelectorAll('.dept-panel').forEach(p => p.classList.remove('on'));
  tab.classList.add('on');
  document.getElementById('dp-' + tab.dataset.dept).classList.add('on');
});

// FEE TABLE SORT
let sd = {};
function srt(c) {
  const tb = document.getElementById('feeTable').tBodies[0];
  const rows = Array.from(tb.rows);
  sd[c] = !sd[c];
  rows.sort((a, b) => {
    const av = a.cells[c].textContent.trim();
    const bv = b.cells[c].textContent.trim();
    const an = parseFloat(av.replace(/[^0-9.]/g, ''));
    const bn = parseFloat(bv.replace(/[^0-9.]/g, ''));
    if (!isNaN(an) && !isNaN(bn)) return sd[c] ? an - bn : bn - an;
    return sd[c] ? av.localeCompare(bv) : bv.localeCompare(av);
  });
  rows.forEach(r => tb.appendChild(r));
}

// GALLERY LIGHTBOX
const lbEl    = document.getElementById('lb');
const lbImg   = document.getElementById('lbImg');
const lbCount = document.getElementById('lbCount');
let imgs = [], lbCur = 0;

document.querySelectorAll('.gi').forEach((gi, i) => {
  imgs.push(gi.dataset.src);
  gi.addEventListener('click', () => { lbCur = i; openLb(); });
});

function openLb() {
  lbImg.src = imgs[lbCur];
  lbEl.classList.add('on');
  lbCount.textContent = (lbCur + 1) + ' / ' + imgs.length;
  document.body.style.overflow = 'hidden';
}
function closeLb() {
  lbEl.classList.remove('on');
  document.body.style.overflow = '';
}

document.getElementById('lbClose').addEventListener('click', closeLb);
document.getElementById('lbPrev').addEventListener('click', () => {
  lbCur = (lbCur - 1 + imgs.length) % imgs.length;
  lbImg.src = imgs[lbCur];
  lbCount.textContent = (lbCur + 1) + ' / ' + imgs.length;
});
document.getElementById('lbNext').addEventListener('click', () => {
  lbCur = (lbCur + 1) % imgs.length;
  lbImg.src = imgs[lbCur];
  lbCount.textContent = (lbCur + 1) + ' / ' + imgs.length;
});
lbEl.addEventListener('click', e => { if (e.target === lbEl) closeLb(); });
document.addEventListener('keydown', e => {
  if (!lbEl.classList.contains('on')) return;
  if (e.key === 'Escape') closeLb();
  if (e.key === 'ArrowLeft') document.getElementById('lbPrev').click();
  if (e.key === 'ArrowRight') document.getElementById('lbNext').click();
});

// CONTACT FORM
function submitEnq() {
  const n  = document.getElementById('n').value.trim();
  const em = document.getElementById('em').value.trim();
  const note = document.getElementById('fnote');
  if (!n || !em) {
    note.textContent = 'Please enter your name and email.';
    note.className = 'fnote err';
    return;
  }
  note.textContent = 'Thank you! Our admissions team will contact you within 24 hours.';
  note.className = 'fnote ok';
  setTimeout(() => { note.textContent = ''; note.className = 'fnote'; }, 6000);
}

// SMOOTH SCROLL
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});