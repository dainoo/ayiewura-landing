# Ayiewura — Landing Page

Static marketing website for **Ayiewura**, a funeral contribution & welfare management platform.

Built with plain HTML, CSS, and vanilla JavaScript — no build step, no frameworks.

## Structure

```
ayiewura-landing/
├── index.html          # Single-page landing
├── css/styles.css      # All styles (CSS custom properties + responsive)
├── js/script.js        # Nav, reveal, FAQ, forms, toast
├── assets/images/      # Logos copied from the Angular app
└── README.md
```

## Sections

- Sticky navbar with mobile hamburger
- Hero with dashboard mockup
- Trust bar
- 6 feature cards (Contributions, Events, Reconciliations, Reports, Notifications, Multi-org)
- 3-step "How it works"
- 3-tier pricing (Basic / Pro / Enterprise)
- Testimonials
- FAQ accordion
- CTA banner
- Contact form (opens user's mail client via `mailto:`)
- Footer with newsletter signup and socials

## Preview

Just open `index.html` in a browser, or serve it locally:

```bash
# Python 3
python3 -m http.server 5173

# or Node
npx serve .
```

Then visit http://localhost:5173

## Customization

- Colors live in `:root` at the top of `css/styles.css`
- All copy is hardcoded in `index.html` — edit in place
- Contact email is set in `js/script.js` (`hello@ayiewura.com`) — change to your address
