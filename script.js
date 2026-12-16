// Small progressive enhancements. The site works fine without this file.
document.addEventListener('DOMContentLoaded', () => {
  // --- Mobile menu ---
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.getElementById('mobile-menu');
  if (toggle && menu) {
    const setOpen = (open) => {
      menu.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.querySelector('.sr-only').textContent = open ? 'Close menu' : 'Open menu';
      // SVGs ignore the .hidden property, so set the attribute directly
      toggle.querySelector('.icon-open').toggleAttribute('hidden', open);
      toggle.querySelector('.icon-close').toggleAttribute('hidden', !open);
    };
    toggle.addEventListener('click', () => setOpen(!menu.classList.contains('is-open')));
    menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) { setOpen(false); toggle.focus(); }
    });
  }

  // --- Play the 0 → 1 → 1,000 drawing once, when it scrolls into view ---
  const growth = document.querySelector('.growth');
  if (growth) {
    const play = () => growth.classList.add('is-playing');
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        if (entries.some((e) => e.isIntersecting)) { play(); io.disconnect(); }
      }, { threshold: 0.4 });
      io.observe(growth);
    } else {
      play();
    }
  }

  // --- Keep the footer year current ---
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
});
