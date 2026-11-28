/* ==========================================================================
   animations.js  ·  GSAP + ScrollTrigger
   Falls back gracefully: if GSAP fails to load or the visitor prefers
   reduced motion, all content stays visible and static.
   ========================================================================== */
(() => {
  'use strict';

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ----- Static fallback (no GSAP / reduced motion) ----- */
  const staticState = () => {
    const fill = $('.timeline__progress');
    if (fill) fill.style.transform = 'scaleY(1)';
    $$('[data-timeline-item]').forEach((i) => i.classList.add('is-active'));
  };

  if (!window.gsap || !window.ScrollTrigger || reduceMotion) { staticState(); return; }

  const { gsap, ScrollTrigger } = window;
  gsap.registerPlugin(ScrollTrigger);

  /* ----- Split text into words (keeps nested accent spans) ----- */
  const splitWords = (el) => {
    const walk = (node) => {
      Array.from(node.childNodes).forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE) {
          const frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            const w = document.createElement('span'); w.className = 'word';
            const inner = document.createElement('span'); inner.className = 'word-inner';
            inner.textContent = part;
            w.appendChild(inner); frag.appendChild(w);
          });
          child.replaceWith(frag);
        } else if (child.nodeType === Node.ELEMENT_NODE) {
          walk(child);
        }
      });
    };
    walk(el);
    return $$('.word-inner', el);
  };

  /* ----- Hero entrance ----- */
  const hi = $('.hero__hi');
  const headline = $('.hero__headline');
  const hiWords = hi ? splitWords(hi) : [];
  const headWords = headline ? splitWords(headline) : [];

  const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  heroTl
    .from('.hero__status', { y: 20, opacity: 0, duration: 0.7 })
    .from(hiWords, { yPercent: 115, duration: 0.9, stagger: 0.06 }, '-=0.35')
    .from(headWords, { yPercent: 115, duration: 1, stagger: 0.07 }, '-=0.6')
    .from('.hero__desc', { y: 24, opacity: 0, duration: 0.8 }, '-=0.55')
    .from('.hero__actions .btn', { y: 20, opacity: 0, duration: 0.7, stagger: 0.12, clearProps: 'transform,opacity' }, '-=0.5')
    .from('.portrait', { y: 40, opacity: 0, scale: 0.94, duration: 1.2, clearProps: 'opacity,scale' }, '-=1.3')
    .from('.hero__badge', { opacity: 0, duration: 1 }, '-=0.9')
    .from('.hero-chip', { scale: 0.6, opacity: 0, duration: 0.7, stagger: 0.1, ease: 'back.out(1.6)', clearProps: 'transform,opacity' }, '-=0.7')
    .from('.hero__scroll', { opacity: 0, y: -10, duration: 0.6 }, '-=0.3');

  /* Gentle parallax on hero background text */
  gsap.to('.hero__ghost', {
    yPercent: -18, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
  });
  gsap.to('.hero__visual', {
    yPercent: -6, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
  });

  /* ----- Scroll reveals ----- */
  $$('[data-reveal]').forEach((el) => {
    gsap.from(el, {
      y: 44, opacity: 0, duration: 1, ease: 'power3.out', clearProps: 'transform,opacity',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true }
    });
  });

  $$('[data-stagger]').forEach((group) => {
    gsap.from(Array.from(group.children), {
      y: 50, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.1, clearProps: 'transform,opacity',
      scrollTrigger: { trigger: group, start: 'top 85%', once: true }
    });
  });

  /* ----- Timeline progression ----- */
  const timeline = $('#expTimeline');
  if (timeline) {
    gsap.to('.timeline__progress', {
      scaleY: 1, ease: 'none',
      scrollTrigger: { trigger: timeline, start: 'top 65%', end: 'bottom 65%', scrub: 0.4 }
    });

    $$('[data-timeline-item]', timeline).forEach((item) => {
      ScrollTrigger.create({
        trigger: item, start: 'top 65%',
        onEnter: () => item.classList.add('is-active'),
        onLeaveBack: () => item.classList.remove('is-active')
      });
    });
  }

  /* Recalculate once fonts and images have settled */
  window.addEventListener('load', () => ScrollTrigger.refresh());
})();
