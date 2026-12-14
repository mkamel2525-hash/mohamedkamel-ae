# Design References — mohamedkamel.ae

Curated design resources to draw on when upgrading the site. Added 2026-12-14.
These are **inspiration galleries and libraries** (not integrations) — use them for ideas,
patterns and motion, keeping the navy + gold luxury brand.

| Resource | What it is | How to use it here |
|---|---|---|
| [21st.dev](https://21st.dev) | Registry of modern React/Tailwind UI components ("npm for design engineers"). | Component & layout patterns — cards, navbars, pricing/stat blocks, testimonials. Adapt the *look*, re-build in the site's vanilla HTML/CSS (the site isn't React). |
| [refero.design/styles](https://refero.design/styles) | Real-product UI reference library, browsable by visual style. | Benchmark against polished real products; pull layout/typography/spacing ideas for sections (hero, listings, FAQ). |
| [supahero.io](https://supahero.io) | Gallery of hero-section designs. | Hero inspiration specifically — strong first-screen layouts, headline + CTA patterns to lift the Instagram-link landing. |
| [motion.dev](https://motion.dev) | **Motion** — production-grade animation library (JS; works with vanilla sites). | The actionable one. Can replace/augment the current CSS/IntersectionObserver reveals with smoother, spring-based scroll, hover and stagger animations. |
| [60fps.design](https://60fps.design) | Curated gallery of smooth, 60fps UI micro-interactions. | Reference for *tasteful* motion — easing, timing, hover states — so animation stays premium, not flashy. |

## How these map to the current site
- The site already has a motion layer (`js/anim.js`, `css/styles.css` reveals, parallax, magnetic buttons).
- **motion.dev** is the only one that can be *technically integrated* — the rest are visual inspiration.
- Keep every change on-brand: navy `#16335f` / gold `#C9A96E`, Cormorant + Montserrat, calm luxury motion.

## Candidate upgrades (draw from the above)
1. Integrate **Motion** for spring-based scroll reveals + a subtle hero parallax/stagger (from 60fps.design timing).
2. A refined **hero** pass using supahero.io / refero patterns (stronger first-screen hierarchy for IG visitors).
3. Upgraded **stat / developer cards** inspired by 21st.dev component patterns.
