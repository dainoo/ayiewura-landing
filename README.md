# Ayiewura — Landing Page

Static marketing website for **Ayiewura**, a funeral contribution & welfare management platform.

Built with **Astro 7** — component-based, zero-JS-by-default, static output.

## Structure

```
ayiewura-landing/
├── src/
│   ├── components/     # Section components (Nav, Hero, Features, Pricing, FAQ, etc.)
│   ├── layouts/        # Layout.astro — HTML shell, SEO meta, structured data
│   ├── pages/          # index.astro — composes all sections
│   ├── styles/         # global.css — all styles (CSS custom properties + responsive)
│   └── scripts/        # main.js — nav, scroll reveal, FAQ, forms, toast
├── public/
│   ├── assets/images/  # Logos copied from the Angular app
│   ├── robots.txt
│   ├── site.webmanifest
│   └── sitemap.xml
├── astro.config.mjs
└── package.json
```

## Sections

- Sticky navbar with mobile hamburger
- Hero with dashboard mockup
- Trust bar
- 6 feature cards (Contributions, Events, Reconciliations, Reports, Notifications, Multi-org)
- 3-step "How it works"
- Pay-per-event + 3-tier subscription pricing
- Testimonials
- FAQ accordion
- CTA banner
- Contact form (opens user's mail client via `mailto:`)
- Footer with newsletter signup and socials

## Commands

```bash
npm run dev       # dev server at http://localhost:4321
npm run build     # build to dist/
npm run preview   # preview the built site
```

## Customization

- Colors live in `:root` at the top of `src/styles/global.css`
- All copy is in the component files under `src/components/` — edit in place
- Contact email is set in `src/scripts/main.js` (`hello@ayiewura.com`) — change to your address
- SEO meta and structured data are in `src/layouts/Layout.astro`
