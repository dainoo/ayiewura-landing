# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # dev server (default port 4321, override with --port)
npm run build     # build to dist/
npm run preview   # preview the built site
```

Astro 7 — no test suite.

## Architecture

Astro 7 single-page marketing site for Ayiewura (funeral contribution & welfare management platform).

```
src/
├── components/     # 11 Astro components (Nav, Hero, Features, Pricing, FAQ, etc.)
├── layouts/        # Layout.astro — HTML shell, SEO meta, structured data, Nav + Footer
├── pages/          # index.astro — composes all section components
├── styles/         # global.css — all styles (CSS custom properties + responsive)
└── scripts/        # main.js — nav, scroll reveal, FAQ, forms, toast
public/
├── assets/images/  # Logos copied from the Angular app (ayiewura/)
├── robots.txt
├── site.webmanifest
└── sitemap.xml
```

See [README.md](README.md) for the full section breakdown (hero, pricing, FAQ, etc.).

## Environments

Mirrors the Angular `environment.ts` / `environment.prod.ts` split:
- `src/lib/environments/environment.ts` — **dev** (used by `astro dev`), API `http://localhost:8080/api/v1`
- `src/lib/environments/environment.prod.ts` — **prod** (used by `astro build`), API `https://ayiewuraservices.ctrloption.com/api/v1`

`src/lib/env.ts` uses Vite's `import.meta.env.PROD` flag to select the active environment. The unused file is tree-shaken out. Override the API URL at runtime by setting `PUBLIC_BASE_URL` in a `.env` file.

| Command | `import.meta.env.PROD` | Environment |
|---------|------------------------|-------------|
| `npm run dev` | `false` | dev |
| `npm run build` | `true` | prod |
| `npm run preview` | `true` | prod |

Notes:
- `public/assets/images/` logos are copied from the Angular app (`ayiewura/`) — if branding changes there, this folder needs manual re-sync, there's no shared asset pipeline.
- Contact form submits via `mailto:` only — no backend/API integration with `ayiewuraservices`. This site is fully standalone from the app and backend.
- `astro.config.mjs` sets `site: 'https://ayiewura.com'` for canonical URL generation.
