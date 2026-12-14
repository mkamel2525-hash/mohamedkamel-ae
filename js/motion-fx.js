/* ============================================================
   Motion FX — premium micro-interactions via motion.dev
   Surgical, conflict-free layer on top of the existing motion
   stack: spring hover lift + smooth scroll-linked hero depth.
   Reduced-motion safe. Loaded as an ES module.
   ============================================================ */
import { animate, scroll } from "https://cdn.jsdelivr.net/npm/motion@11.18.2/+esm";

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduce) {
  /* 1) Spring hover lift — tactile, premium feel (desktop/fine pointers).
     Applied only to cards that the existing anim.js does NOT already
     control (dev/service cards keep their 3D tilt), so nothing fights. */
  const fine = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  if (fine) {
    const lift = document.querySelectorAll('.glass-card, .market__stat, .listing-card, .faq__item, .brochure__visual');
    lift.forEach((el) => {
      el.style.willChange = 'transform';
      el.addEventListener('pointerenter', () =>
        animate(el, { y: -8, scale: 1.015 }, { type: 'spring', stiffness: 320, damping: 22 }));
      el.addEventListener('pointerleave', () =>
        animate(el, { y: 0, scale: 1 }, { type: 'spring', stiffness: 320, damping: 26 }));
    });
  }

  /* 2) Smooth scroll-linked hero depth — a slow parallax + subtle zoom on
     the skyline as you scroll past the hero. Works on mobile too. */
  const hero = document.querySelector('.hero, .lp-hero');
  const bg = document.querySelector('.hero__bg, .lp-hero__bg');
  if (hero && bg) {
    scroll(
      animate(bg, { y: [0, 46], scale: [1.04, 1.09] }, { ease: 'linear' }),
      { target: hero, offset: ['start start', 'end start'] }
    );
  }
}
