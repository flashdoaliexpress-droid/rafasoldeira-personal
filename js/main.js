/* ============================================================
   Rafael Soldeira — main.js
   ============================================================ */

// ── Navbar: scroll effect ─────────────────────────────────────
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  highlightNavLink();
}, { passive: true });


// ── Navbar: mobile toggle ─────────────────────────────────────
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  const spans = navToggle.querySelectorAll('span');
  if (open) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity   = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    document.body.style.overflow = 'hidden';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    document.body.style.overflow = '';
  }
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.querySelectorAll('span').forEach(s => {
      s.style.transform = '';
      s.style.opacity   = '';
    });
    document.body.style.overflow = '';
  });
});


// ── Active nav link on scroll ─────────────────────────────────
const sections   = Array.from(document.querySelectorAll('section[id]'));
const navAnchors = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));

function highlightNavLink() {
  const scrollY = window.scrollY + 120;
  let current = '';

  sections.forEach(sec => {
    if (scrollY >= sec.offsetTop) current = sec.id;
  });

  navAnchors.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
  });
}


// ── Scroll reveal ─────────────────────────────────────────────
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

revealEls.forEach(el => revealObserver.observe(el));


// ── Counter animation ─────────────────────────────────────────
const counters = document.querySelectorAll('.stat-n');

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    const el     = entry.target;
    const raw    = el.textContent.trim();
    const prefix = raw.includes('+') ? '+' : '';
    const target = parseInt(raw.replace('+', ''), 10);

    if (isNaN(target)) return;

    let start     = null;
    const duration = 1400;

    const tick = ts => {
      if (!start) start = ts;
      const prog    = Math.min((ts - start) / duration, 1);
      const eased   = 1 - Math.pow(1 - prog, 3); // ease-out cubic
      const current = Math.floor(eased * target);
      el.textContent = prefix + current;
      if (prog < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = raw; // restore original text
      }
    };

    requestAnimationFrame(tick);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.6 });

counters.forEach(c => counterObserver.observe(c));
