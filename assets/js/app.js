(() => {
  const nav = document.getElementById('nav');
  const toggle = nav?.querySelector('.nav__toggle');
  const yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();

  // Sticky nav — scroll listener + setInterval fallback for any scenario
  let stuck = false;
  const checkNav = () => {
    const should = (window.scrollY || document.documentElement.scrollTop) > 24;
    if (should !== stuck) {
      stuck = should;
      nav.classList.toggle('is-stuck', stuck);
    }
  };
  window.addEventListener('scroll', checkNav, { passive: true });
  document.addEventListener('scroll', checkNav, { passive: true, capture: true });
  setInterval(checkNav, 120);
  checkNav();

  // Mobile menu
  toggle?.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav?.querySelectorAll('.nav__links a').forEach(a => {
    a.addEventListener('click', () => nav.classList.remove('is-open'));
  });

  // Reveal on scroll
  const targets = document.querySelectorAll('.section__head, .feature__copy, .feature__media, .card, .tile, .package, .story__copy, .story__media, .visit__card, .quote, .finance__cols');
  targets.forEach(el => el.classList.add('reveal'));
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    }
  }, { threshold: 0.12 });
  targets.forEach(el => io.observe(el));
})();
