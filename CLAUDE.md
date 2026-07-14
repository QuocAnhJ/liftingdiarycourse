# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Docs first

**ALWAYS** check the relevant file(s) in `docs/` first before writing or generating any code — no exceptions, even for small or seemingly obvious changes (e.g. `docs/ui.md` for UI/component work). Follow the conventions and guidance there over defaults or training data. If no relevant doc exists for the area you're working in, say so explicitly before proceeding.

- /docs/ui.md
- /docs/data-fetching.md
- /docs/auth.md
- /docs/data-mutations.md
- /docs/routing.md

## Project state

This is a freshly scaffolded Next.js app (App Router) with no custom features implemented yet — `src/app/page.tsx` is still the default `create-next-app` starter page. There is no established architecture to document beyond the stock Next.js App Router conventions (`src/app/layout.tsx` is the root layout, routes are folders under `src/app/`).

## Commands

- `npm run dev` — start the dev server (http://localhost:3000)
- `npm run build` — production build
- `npm run start` — run a production build
- `npm run lint` — run ESLint (flat config in `eslint.config.mjs`, extends `next/core-web-vitals` and `next/typescript`)

There is no test setup in this repo yet.

## Stack notes

- Next.js 16.2.10, React 19.2.4, TypeScript (strict mode), Tailwind CSS v4 (via `@tailwindcss/postcss`)
- Path alias `@/*` maps to `src/*` (see `tsconfig.json`)
- Fonts are loaded via `next/font/google` (Geist, Geist Mono) in `src/app/layout.tsx`
