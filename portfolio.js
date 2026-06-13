/* ─────────────────────────────────────────
   portfolio.js  —  Portfolio Page Scripts
   Joseph R. Cantila Portfolio
───────────────────────────────────────── */

/* ── Active Nav Highlight on Scroll ── */
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('#navLinks a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(a => a.classList.remove('active'));
      const match = document.querySelector(`#navLinks a[href="#${entry.target.id}"]`);
      if (match) match.classList.add('active');
    }
  });
}, { threshold: 0.3 });

sections.forEach(section => sectionObserver.observe(section));


/* ── Video-Game Skill Stat Dots ──
   Builds a row of 20 small dots where the number
   of filled dots represents the stat value out of max.
─────────────────────────────────────── */
function buildDots(containerId, value, max) {
  const el = document.getElementById(containerId);
  if (!el) return;

  const TOTAL_DOTS = 20;
  const filled = Math.round((value / max) * TOTAL_DOTS);

  for (let i = 0; i < TOTAL_DOTS; i++) {
    const dot = document.createElement('div');
    dot.className = 'stat-dot' + (i < filled ? ' filled' : '');
    el.appendChild(dot);
  }
}

/* Software skills */
buildDots('dots-c',    22, 100);  /* C / C++      */
buildDots('dots-java', 20, 100);  /* Java         */
buildDots('dots-web',  25, 100);  /* HTML/JS/CSS  */

/* Hardware skills */
buildDots('dots-solder',  23, 100);  /* Soldering */
buildDots('dots-wiring',  21, 100);  /* Wiring    */
buildDots('dots-arduino', 24, 100);  /* Arduino   */
buildDots('dots-esp',     20, 100);  /* ESP32     */


/* ── Gallery Lightbox ──
   Clicking a gallery item with an <img> tag opens the
   lightbox. Clicking outside or pressing Escape closes it.
─────────────────────────────────────── */
const gallery  = document.getElementById('galleryGrid');
const lightbox = document.getElementById('lightbox');
const lbImg    = document.getElementById('lbImg');
const lbClose  = document.getElementById('lbClose');

gallery.addEventListener('click', e => {
  const item = e.target.closest('.gallery-item');
  if (!item) return;

  const img = item.querySelector('img');
  if (!img) return; // no photo added yet — do nothing

  lbImg.src = img.src;
  lightbox.classList.add('open');
});

lbClose.addEventListener('click', () => {
  lightbox.classList.remove('open');
});

lightbox.addEventListener('click', e => {
  if (e.target === lightbox) lightbox.classList.remove('open');
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') lightbox.classList.remove('open');
});
