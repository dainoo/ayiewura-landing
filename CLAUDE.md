# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
python3 -m http.server 5173   # serve locally, no build step
```

No package.json, no bundler, no test suite — plain HTML/CSS/vanilla JS only.

## Architecture

Single-page static marketing site for Ayiewura (funeral contribution & welfare management platform), at three files: `index.html`, `css/styles.css`, `js/script.js`. See [README.md](README.md) for the full section breakdown (hero, pricing, FAQ, etc.) and structure — it's accurate and doesn't need repeating here.

Notes not in the README:
- `index copy.html` exists alongside `index.html` — appears to be a stray backup; confirm with the user before editing/deleting either.
- `assets/images/` logos are copied from the Angular app (`ayiewura/`) — if branding changes there, this folder needs manual re-sync, there's no shared asset pipeline.
- Contact form submits via `mailto:` only — no backend/API integration with `ayiewuraservices`. This site is fully standalone from the app and backend.
