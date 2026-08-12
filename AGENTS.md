# AGENTS.md

## Commands

- Package manager is **pnpm** (repo was migrated from npm; README's `npm install` is stale). Use `pnpm-lock.yaml`, never `npm`.
- `pnpm dev` — dev server on port 4321.
- `pnpm build` — production build to `dist/`. This is the verification gate: there are no lint/typecheck/test scripts.
- Lint: `trunk check` (markdownlint, prettier, svgo, etc. via `.trunk/trunk.yaml`).
- Deploy (manual, no CI): `pnpm build && pnpm exec wrangler deploy` — publishes `dist/` as Cloudflare static assets (worker `deren-tanaphan`). Bump `compatibility_date` in `wrangler.jsonc` to today's date when deploying.

## Architecture

- Single-page site. `src/pages/index.astro` composes sections; every section is a React island mounted with `client:visible` (navbar uses `client:load`).
- **All visible content lives in `src/data/*.ts`** (`hero.ts`, `workExperience.ts`, `education.ts`, `projects.ts`, `journey.ts`). Edit those files, not the components, to change site content. `workExperience` descriptions support markdown (rendered via react-markdown).
- `src/content/blog/` is leftover, untracked test posts — there is no `src/content.config.ts`, so it is not a content collection and renders nothing. Do not extend it.

## Conventions / gotchas

- Tailwind **v4** CSS-first config: no `tailwind.config.*`. Theme tokens — including the `brand-*` accent palette — are defined via `@theme` in `src/styles/global.css`.
- Dark mode is a `.dark` class on `<html>` (enabled via `@custom-variant dark`); `ThemeToogle.tsx` switches it and the inline script in `src/layouts/Layout.astro` persists it to `localStorage.theme`.
- Path alias `@/*` → `src/*` (tsconfig.json).
- shadcn/ui is configured (`components.json`, new-york style, lucide). Add components with `pnpm dlx shadcn add`.
- Animation imports come from `motion/react` (framer-motion v12 fork), never `framer-motion`.
- Icons: `@phosphor-icons/react` — import from `/dist/ssr` for SSR contexts; lucide for shadcn pieces.
