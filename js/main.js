/* ==========================================================================
   main.js  ·  core behaviour: config, navigation, scroll-spy, form, footer
   ========================================================================== */
(() => {
  'use strict';

  /* ----- Site configuration (edit here) ----- */
  window.PORTFOLIO_CONFIG = Object.freeze({
    email: 'nahilanazar777@gmail.com',
    // Add the verified LinkedIn profile URL, e.g. 'https://www.linkedin.com/in/your-handle/'
    // If left empty, LinkedIn buttons show a "soon" tag and do not link anywhere.
    linkedinUrl: 'https://www.linkedin.com/in/nahila-nazar-9a632b250/'
  });
  const CFG = window.PORTFOLIO_CONFIG;

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  /* ----- Footer year ----- */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ----- LinkedIn links ----- */
  $$('[data-linkedin]').forEach((el) => {
    if (CFG.linkedinUrl) {
      el.href = CFG.linkedinUrl;
      el.target = '_blank';
      el.rel = 'noopener noreferrer';
      if (el.hasAttribute('data-linkedin-text')) el.textContent = 'View LinkedIn profile';
    } else {
      el.classList.add('is-pending');
      el.setAttribute('aria-disabled', 'true');
      el.title = 'LinkedIn profile link coming soon';
      el.addEventListener('click', (e) => e.preventDefault());
    }
  });

  /* ----- Navigation: scrolled state ----- */
  const nav = $('#siteNav');
  const toTop = $('#backToTop');
  let ticking = false;

  const onScroll = () => {
    const y = window.scrollY;
    nav.classList.toggle('is-scrolled', y > 40);
    if (toTop) toTop.classList.toggle('is-visible', y > 700);
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  /* ----- Mobile menu ----- */
  const menu = $('#navMenu');
  if (menu && window.bootstrap) {
    const collapse = window.bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false });
    menu.addEventListener('show.bs.collapse', () => nav.classList.add('is-open'));
    menu.addEventListener('hidden.bs.collapse', () => nav.classList.remove('is-open'));
    $$('.nav-link, .nav-cta, .brand').forEach((link) => {
      link.addEventListener('click', () => { if (menu.classList.contains('show')) collapse.hide(); });
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.classList.contains('show')) { collapse.hide(); $('.nav-toggle').focus(); }
    });
  }

  /* ----- Scroll-spy (active nav item) ----- */
  const spyLinks = $$('[data-spy]');
  const sections = $$('[data-section]');
  if ('IntersectionObserver' in window && sections.length) {
    const setActive = (key) => {
      spyLinks.forEach((l) => {
        const on = l.dataset.spy === key;
        l.classList.toggle('is-active', on);
        if (on) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current');
      });
    };
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.dataset.section); });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    sections.forEach((s) => spy.observe(s));
  }

  /* ----- Back to top ----- */
  $$('[data-back-to-top]').forEach((btn) => {
    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      const home = $('#home');
      if (home) { home.setAttribute('tabindex', '-1'); home.focus({ preventScroll: true }); }
    });
  });

  /* ----- Contact form (frontend only: mailto fallback) ----- */
  const form = $('#contactForm');
  const status = $('#formStatus');

  if (form) {
    const rules = {
      name: (v) => (v.trim().length < 2 ? 'Please enter your full name.' : ''),
      email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Please enter a valid email address.'),
      subject: (v) => (v.trim().length < 3 ? 'Please add a subject.' : ''),
      message: (v) => (v.trim().length < 10 ? 'Please write at least 10 characters.' : '')
    };

    const validateField = (input) => {
      const msg = rules[input.name] ? rules[input.name](input.value) : '';
      const err = $('#' + input.getAttribute('aria-describedby'));
      if (err) err.textContent = msg;
      input.setAttribute('aria-invalid', msg ? 'true' : 'false');
      return !msg;
    };

    $$('.form-control', form).forEach((input) => {
      input.addEventListener('blur', () => validateField(input));
      input.addEventListener('input', () => { if (input.getAttribute('aria-invalid') === 'true') validateField(input); });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      status.textContent = '';
      const fields = $$('.form-control', form);
      const results = fields.map(validateField);
      const firstBad = fields[results.indexOf(false)];
      if (firstBad) { firstBad.focus(); return; }

      const data = new FormData(form);
      const body = `Hi Nahila,\n\n${data.get('message').trim()}\n\n—\nName: ${data.get('name').trim()}\nEmail: ${data.get('email').trim()}`;
      const href = `mailto:${CFG.email}?subject=${encodeURIComponent(data.get('subject').trim())}&body=${encodeURIComponent(body)}`;

      window.location.href = href;
      status.textContent = 'Opening your email app… your message is only sent once you press Send there. If nothing opens, please email ' + CFG.email + ' directly.';
    });
  }
})();
