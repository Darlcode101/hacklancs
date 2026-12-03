(() => {
  'use strict';
  const toggle = document.querySelector('.nav__toggle');
  const links = document.getElementById('nav-links');

  const setOpen = (open) => {
    links.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };
  toggle.addEventListener('click', () => setOpen(!links.classList.contains('is-open')));
  links.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });

  /* ── Sign-up switch: set in js/config.js ── */
  const cfg = window.HACKLANCS || {};
  if (cfg.signupOpen && cfg.titoEvent) {
    document.getElementById('apply-soon').hidden = true;
    document.getElementById('apply-open').hidden = false;
    document.querySelectorAll('a[data-cta]').forEach((a) => {
      a.href = 'signup/';
      const short = a.querySelector('.hide-sm');
      a.textContent = 'Sign up';
      if (short) a.append(Object.assign(document.createElement('span'), { className: 'hide-sm', textContent: ' now' }));
    });
  }

  document.getElementById('year').textContent = new Date().getFullYear();
})();
