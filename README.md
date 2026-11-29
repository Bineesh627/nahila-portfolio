# Nahila Nazar – Portfolio Website

A premium, frontend-only personal brand website for Nahila Nazar, Digital Marketer.
Built with HTML5, CSS3, vanilla JavaScript, Bootstrap 5.3, GSAP and Bootstrap Icons. No backend, no frameworks.

## Run locally

Open `index.html` in a browser. Bootstrap, Bootstrap Icons, GSAP and Google Fonts load from CDNs,
so an internet connection is needed for the full look. For a local server instead:

```bash
python3 -m http.server 8000   # then visit http://localhost:8000
```

## Structure

```
nahila-portfolio/
├── index.html
├── css/
│   ├── style.css        tokens, base, layout, components
│   ├── responsive.css   breakpoints (desktop, laptop, tablet, mobile)
│   └── animations.css   keyframes + reduced-motion rules
├── js/
│   ├── main.js          config, nav, scroll-spy, contact form, footer year
│   ├── interactions.js  cursor glow, card tilt, expandable details
│   └── animations.js    GSAP hero + ScrollTrigger reveals + timeline
└── assets/
    ├── images/hero-portrait.jpg         hero
    ├── images/about-portrait.jpg        About section
    ├── images/experience-portrait.jpg   Experience header
    ├── images/contact-avatar.jpg        Contact section
    ├── images/project-images/
    ├── icons/favicon.svg
    └── certificates/
```

## Things to fill in before publishing

1. **Photos** – the four supplied portraits are already placed (hero, About, Experience header, Contact). To swap one, replace the file keeping the same name and update the `alt` text in `index.html`.
2. **LinkedIn** – already set via `linkedinUrl` at the top of `js/main.js`. Change it there if the profile URL changes (it is also in the `sameAs` field of the schema in `index.html`).
3. **SEO URLs** – in `index.html`, replace the `https://www.example.com/` placeholders (`canonical`, `og:url`, `og:image`) and add an `og-image.jpg` (1200×630).
4. **Status chip** – the hero chip reads "Digital Marketer · Kerala, India". Edit freely.
5. **Certificates** – drop scans/images into `assets/certificates/` if you want to link them from the cards.

## Contact form

The site is frontend-only, so the form validates input and then opens the visitor's email app with a pre-filled
`mailto:` message. Nothing is sent until the visitor presses Send in their email client, and the page says so.
For real in-page submission without a backend, point the form at a hosted form service (for example Formspree
or Web3Forms) and replace the `mailto:` logic in `js/main.js` with a `fetch()` call to that service.

## Palette

| Colour | Hex |
|---|---|
| Deep Burgundy | `#351323` |
| Wine Burgundy | `#702D4D` |
| Dusty Rose | `#C9829D` |
| Soft Pink | `#F4E8EB` |
| Pure White | `#FFFFFF` |

All colours are CSS variables in `css/style.css`.

## Content integrity

Only details supplied by Nahila are used. There are no invented testimonials, client logos, statistics,
proficiency ratings, case studies or social URLs.

## Accessibility and performance notes

- Semantic landmarks, skip link, visible focus states, ARIA on the menu, expandable cards and form errors.
- `prefers-reduced-motion` disables animations; content stays fully visible if GSAP fails to load.
- Animations use `transform` and `opacity` only; the cursor glow runs on desktop pointers only.
