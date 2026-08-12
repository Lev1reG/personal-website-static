# CSS-only motion — no JS animation runtime

We removed `motion/react` (framer-motion fork) from the site and moved all animation effects to a pure CSS layer (`src/styles/motion.css`) using transitions, `@keyframes`, and scroll-driven animations (`animation-timeline: view()` / `scroll()`). Sections that existed only to hydrate scroll-reveal effects (Projects, Education, Journey) are no longer React islands — they render as static HTML. WorkExperience also dropped its island: `react-markdown` renders descriptions to HTML at build time, so the section needs no client-side JavaScript.

The trigger was performance: the Navbar is hydrated with `client:load`, which pulled the motion runtime (~56 KB gz) onto every first paint. Removing it cut first-paint JS from ~128 KB gz to ~84 KB gz and left only two islands on the page (Navbar for menu state + theme dropdown, Hero for the typewriter).

## Considered options

- **Keep framer-motion**: costs first-paint JS on an otherwise static Astro site; only 10% of its feature set (fade/slide reveals, hover, blink) was actually used — all of which CSS can do.
- **Small JS reveal hook (IntersectionObserver)**: works everywhere, but re-adds JavaScript; CSS scroll-driven animations now have broad browser support (Chrome 115+, Firefox 133+, Safari 26+).
- **Drop animations entirely**: unnecessary visual regression; CSS reproduces the effects at zero cost.

## Consequences

- Scroll-reveal re-runs on every viewport entry (CSS `view()` timeline) instead of once per load — behavior difference vs. the old JS version, accepted.
- Browsers without `animation-timeline` support render content fully visible with no reveal — an intentional progressive-enhancement trade-off.
- The mobile-menu close animation (previously `AnimatePresence`) was dropped; only the open fade remains.
- The motion layer is isolated in one file and gated behind `prefers-reduced-motion`, which the JS library did not fully respect.
