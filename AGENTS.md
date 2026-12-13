# AGENTS.md

## Stack

Astro **7** static site (React 19 islands + Tailwind v4, no SSR/API routes). Single page at `levireg.dev`, deployed on Netlify.

## Commands

- Package manager is **pnpm** (repo was migrated from npm; README's `npm install` is stale). Use `pnpm-lock.yaml`, never `npm`.
- `pnpm dev` — dev server on port 4321.
- `pnpm check` — verification gate: typecheck (`astro check`) + format check. Run this before `build`.
- `pnpm build` — production build to `dist/` (deployable static site). Script names live in `package.json`.
- Deploy: Netlify (no in-repo CI or deploy config; no Cloudflare/Wrangler — removed).

## Architecture

- Single-page site. `src/pages/index.astro` composes sections. Only two React islands remain: `Navbar` (`client:load`, menu state + theme dropdown) and `Hero` (`client:visible`, typewriter). Projects/Education/Journey/WorkExperience are React components rendered to static HTML at build time — no hydration.
- **All visible content comes from `levireg-core`** (`GET /api/v1/content`), fetched once at build by `src/lib/content.ts` (`getContent()`). Edit it in `levireg-console`, then Publish to trigger a Netlify rebuild. API failure fails the build (no fallback). Override the API with `CONTENT_API_URL` (default `https://api.levireg.dev`). Empty collections hide their section. Work experience descriptions support markdown, rendered at build time by react-markdown.
- `src/content/blog/` is leftover, untracked test posts — there is no `src/content.config.ts`, so it is not a content collection and renders nothing. Do not extend it.

## Conventions / gotchas

- Tailwind **v4** CSS-first config: no `tailwind.config.*`. Theme tokens — including the `brand-*` accent palette — are defined via `@theme` in `src/styles/global.css`.
- Dark mode is a `.dark` class on `<html>` (enabled via `@custom-variant dark`); `ThemeToogle.tsx` switches it and the inline script in `src/layouts/Layout.astro` persists it to `localStorage.theme`.
- Path alias `@/*` → `src/*` (tsconfig.json).
- shadcn/ui is configured (`components.json`, new-york style, lucide). Add components with `pnpm dlx shadcn add`.
- Animation is CSS-only: `src/styles/motion.css` (scroll-driven via `animation-timeline`, `prefers-reduced-motion` aware). No JS animation library.
- Icons: `@phosphor-icons/react` — import from `/dist/ssr` for SSR contexts; lucide for shadcn pieces.

## Agent skills

### Issue tracker

Issues are tracked as GitHub issues via the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Five canonical labels: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: `CONTEXT.md` + `docs/adr/` at the repo root. See `docs/agents/domain.md`.
