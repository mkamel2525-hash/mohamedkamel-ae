/* ============================================================
   Motion FX (motion.dev) - spring hover lift + scroll-linked hero.
   Rule: one script per element. This file is the only writer of
   .hero__bg transforms; listing/calc cards tilt in anim.js and
   service/developer cards tilt in main.js, so none appear here.
   ============================================================ */
import { animate, scroll } from "https://cdn.jsdelivr.net/npm/motion@11.18.2/+esm";

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  if (window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
    document.querySelectorAll('.glass-card, .market__stat, .faq__item, .brochure__visual').forEach((el) => {
      const lift = (to, damping) => {
        // the reveal transition would smear the spring, so drop transform from it
        el.style.transition = 'box-shadow .45s ease, border-color .45s ease';
        animate(el, to, { type: 'spring', stiffness: 320, damping });
      };
      el.addEventListener('pointerenter', () => lift({ y: -6, scale: 1.012 }, 22));
      el.addEventListener('pointerleave', () => lift({ y: 0, scale: 1 }, 26));
    });
  }

  const hero = document.querySelector('.hero, .lp-hero');
  const bg = document.querySelector('.hero__bg, .lp-hero__bg');
  if (hero && bg) {
    scroll(animate(bg, { y: [0, 46], scale: [1.04, 1.09] }, { ease: 'linear' }),
      { target: hero, offset: ['start start', 'end start'] });
  }
}
