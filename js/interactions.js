/* ==========================================================================
   interactions.js  ·  cursor glow, card tilt, expandable details
   ========================================================================== */
(() => {
  'use strict';

  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ----- Cursor-following glow (desktop only) ----- */
  const glow = document.querySelector('.cursor-glow');
  if (glow && finePointer && !reduceMotion) {
    let tx = 0, ty = 0, x = 0, y = 0, running = false;

    const loop = () => {
      x += (tx - x) * 0.12;
      y += (ty - y) * 0.12;
      glow.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (Math.abs(tx - x) > 0.3 || Math.abs(ty - y) > 0.3) requestAnimationFrame(loop);
      else running = false;
    };

    window.addEventListener('pointermove', (e) => {
      tx = e.clientX; ty = e.clientY;
      glow.classList.add('is-active');
      if (!running) { running = true; requestAnimationFrame(loop); }
    }, { passive: true });
    document.addEventListener('pointerleave', () => glow.classList.remove('is-active'));
  }

  /* ----- Hero badge + chips: gentle mouse parallax ----- */
  const hero = document.querySelector('.hero');
  const visual = document.querySelector('.hero__visual');
  if (hero && visual && finePointer && !reduceMotion) {
    hero.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect();
      visual.style.setProperty('--mx', (((e.clientX - r.left) / r.width - 0.5) * 2).toFixed(3));
      visual.style.setProperty('--my', (((e.clientY - r.top) / r.height - 0.5) * 2).toFixed(3));
    }, { passive: true });
    hero.addEventListener('pointerleave', () => {
      visual.style.setProperty('--mx', 0);
      visual.style.setProperty('--my', 0);
    });
  }

  /* ----- Subtle card tilt ----- */
  if (finePointer && !reduceMotion) {
    const MAX = 5; // degrees
    $$('.tilt').forEach((card) => {
      let frame = 0;
      card.addEventListener('pointermove', (e) => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5;
          const py = (e.clientY - r.top) / r.height - 0.5;
          card.style.setProperty('--ry', `${(px * MAX * 2).toFixed(2)}deg`);
          card.style.setProperty('--rx', `${(-py * MAX * 2).toFixed(2)}deg`);
        });
      });
      card.addEventListener('pointerleave', () => {
        cancelAnimationFrame(frame);
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      });
    });
  }

  /* ----- Expandable responsibilities ----- */
  $$('.exp-card__toggle').forEach((btn) => {
    const card = btn.closest('.exp-card');
    const label = btn.querySelector('.exp-card__toggle-label');
    btn.addEventListener('click', () => {
      const open = card.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
      if (label) label.textContent = open ? 'Hide responsibilities' : 'Show responsibilities';
      // Timeline height changed, so refresh scroll triggers if GSAP is present.
      if (window.ScrollTrigger) setTimeout(() => window.ScrollTrigger.refresh(), 650);
    });
  });
})();
