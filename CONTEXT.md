# Rendering & Motion

How the site ships HTML and animation to the browser, and the vocabulary for deciding what must run on the client versus what is server-rendered static markup.

## Language

**Astro island**:
A React component hydrated in the browser via a directive.
_Avoid_: Component, widget

**Hydration directive**:
The Astro attribute controlling when an island loads (`client:load` = on page load, `client:visible` = when scrolled into view).
_Avoid_: mount strategy, lazy load

**Static markup**:
Server-rendered HTML with no client-side JavaScript attached.
_Avoid_: static rendering, prerendered content

**Motion runtime**:
The JavaScript library that executes animation effects in the browser. On this site it was `motion/react` (framer-motion fork). Distinct from the effects themselves.
_Avoid_: the motion library, framer, animations

**Motion effect**:
A visible animation on the page, regardless of how it is implemented (CSS or JS).
_Avoid_: animation, transition, style motion

**Decorative motion**:
A motion effect that conveys no information and can be removed without losing meaning — fade/slide reveals, glow pulses, caret blinks, hover scale.
_Avoid_: style motion, fancy animation

**Functional interactivity**:
Page behavior that requires JavaScript state — mobile menu open/close, the hero typewriter, the theme dropdown. Not "style"; removing it changes behavior, not look.
_Avoid_: functionality, dynamic features

**First-paint JS**:
JavaScript transferred and executed before the visitor interacts with the page. The target metric for the site's performance goal.
_Avoid_: bundle, payload (when meaning JS on load)

**Scroll-driven animation**:
A CSS animation whose timeline is tied to the element's position in the viewport (`animation-timeline: view()` / `scroll()`), rather than to elapsed time.
_Avoid_: scroll-triggered animation

**Reduced-motion preference**:
The visitor's `prefers-reduced-motion` OS/browser setting; CSS animations must be disabled when it is set.
_Avoid_: reduced motion accessibility, a11y motion

# Content

What the site shows is **Content**, owned by `levireg-core`. Its terms (Content, Hero, Work experience, Education, Project, Milestone, Journey, Publish, Unpublished changes) are defined in `levireg-core/GLOSSARY.md`; use them as written there.

## Language

**Content snapshot**:
The Content read once at build time and frozen into the static markup. Visitors see this snapshot until the next Publish rebuilds the site.
_Avoid_: cache, local data, hardcoded data
