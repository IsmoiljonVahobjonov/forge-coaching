# FORGE — Premium Fitness Coaching Website

**Live:** https://forge-coaching-seven.vercel.app

Portfolio piece #4. A dark, high-energy, conversion-focused single-page site for a
premium 1-on-1 transformation coaching brand. Concept demo — not a real business.

**Design language:** near-black industrial base (`#0A0A0B`), single lime accent
(`#D4FF3D`), Clash Display for huge condensed headlines, Satoshi for body copy,
grain overlay + duotone photography for a unified art direction.

## Sections

Nav → Hero → Trust-stat marquee → Philosophy/About → Programs (pricing cards) →
Results (before/after gallery) → Process (pinned horizontal scroll) →
Testimonials → Apply/pricing → Final CTA → Footer.

## Stack

- Plain HTML / CSS / JS (no build step)
- [GSAP + ScrollTrigger](https://gsap.com) — staggered line reveals, image wipes,
  stat count-ups, pinned horizontal "Process" section
- [Lenis](https://lenis.darkroom.engineering) — smooth scroll, tuned snappy
- [Swiper](https://swiperjs.com) — transformation gallery + testimonials
- Self-hosted variable fonts (Clash Display, Satoshi — originally via
  [Fontshare](https://fontshare.com), vendored locally in `assets/fonts/` so
  the page also renders correctly opened directly as a `file://` URL, not just
  through a server)
- Imagery: Unsplash placeholders, duotone-treated in CSS — illustrative concept
  content, not real client data

## Structure

```
index.html          — full page markup (10 sections)
css/style.css       — design system + all component styles + @font-face
js/main.js          — Lenis, GSAP animations, Swiper init, nav, magnetic buttons
assets/hero.mp4     — hero background video
assets/fonts/       — self-hosted Clash Display + Satoshi (.woff2)
.claude/launch.json — local static-server config (npx serve, port 4173)
```

## Run locally

Any static server works:

```
npx serve -l 4173 .
```

## Accessibility & performance notes

- Full `prefers-reduced-motion` fallback: no smooth scroll, no reveals, no
  marquee animation — all content visible immediately
- Content is visible without JavaScript (reveal states are gated on an `html.js` class)
- Below-the-fold images lazy-load; hero image is `fetchpriority="high"`
- Pinned/horizontal scroll section falls back to a plain vertical stack under 900px

## Deployment

Static output — drop onto Vercel or Netlify as-is (no build command, output dir `/`).
Currently deployed on Vercel: https://forge-coaching-seven.vercel.app
