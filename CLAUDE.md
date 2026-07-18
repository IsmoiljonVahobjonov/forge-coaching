# PROJECT BRIEF — "FORGE" (Premium Fitness Coaching Website)

> Portfolio piece #4 — Fitness/Personal Training brand.
> Goal: showcase a bold, energetic, high-conversion design language that contrasts
> with the soft luxury style of "Ember & Oak" (restaurant) and the corporate-tech
> style of "TradePath" — proving range across visual directions.

---

## 1. Concept Summary

**Brand name:** FORGE (placeholder — "shaping strength" metaphor: metal forged under pressure)
**Type:** 1-on-1 / online personal training & transformation coaching brand
**Tone:** Intense, disciplined, premium — NOT a generic gym flyer. Think Nike Training Club
meets a boutique coaching studio. Confidence, precision, results.

**Target client (who FORGE is "for"):** People who want a done-for-you, high-touch
coaching experience — not a budget gym membership. This justifies premium pricing
and premium design.

**Why this project for the portfolio:**
- Different visual register than existing pieces (bold/energetic vs. elegant/luxury)
- Strong opportunity for scroll-driven storytelling (stats, transformations, program reveal)
- High real-world demand on Upwork/Contra for coaches, gyms, and fitness brands

---

## 2. Design Direction

**Overall mood:** Dark base with a single aggressive accent color. Big confident
typography. Motion that feels powerful, not delicate (no soft fades — sharp reveals,
snappy easing, weight).

**Color palette (proposal — adjust after moodboard):**
- Background: near-black `#0A0A0B`
- Secondary surface: charcoal `#141416`
- Accent: electric red-orange `#FF3D2E` OR lime `#D4FF3D` (pick ONE, don't mix both — decide after reference research)
- Text primary: off-white `#F5F5F0`
- Text muted: `#8A8A8E`

**Typography:**
- Display font: a heavy grotesque/condensed sans (e.g. Neue Machina, General Sans,
  Clash Display, or similar premium variable font) — used huge, tight tracking
- Body font: clean neutral sans (Inter, Satoshi) for readability
- Numbers/stats: tabular figures, extra bold, used as design elements themselves

**Reference direction (research before building):**
- Look at: Nike Training Club marketing pages, Whoop.com, Ten Health & Fitness,
  Equinox+, high-end CrossFit/boutique studio sites, and award sites on Awwwards
  under "Sports/Fitness" category
- Avoid: stock-photo gym clichés, generic red/black "power" templates, cluttered layouts

---

## 3. Tech Stack (consistent with existing portfolio workflow)

- **Framework:** plain HTML/CSS/JS or React (decide based on what's fastest to ship — plain stack recommended for portfolio speed)
- **Animation:** GSAP + ScrollTrigger (scroll-driven reveals, pinned sections, number count-ups)
- **Smooth scroll:** Lenis
- **Carousel/slider:** Swiper (for testimonials / transformation gallery)
- **Fonts:** self-hosted variable fonts for performance
- **Images/video:** hero should support a muted looping background video or high-quality
  motion-friendly image; optimize all assets (WebP/AVIF)
- **Deployment:** Vercel or Netlify (must have a live link for the portfolio)

---

## 4. Site Structure & Section-by-Section Brief

### 4.1 Hero
- Full-viewport section, dark background video or bold static image (athlete mid-motion,
  high contrast, grain/texture overlay for premium feel)
- Massive headline (2 lines max), e.g. "TRAIN LIKE IT MATTERS." — actual copy to be finalized
- Subheadline: 1 sentence positioning statement
- Primary CTA button: "Start Your Transformation" / "Apply for Coaching"
- Subtle scroll-down indicator
- On load: staggered text reveal animation (GSAP), not a generic fade

### 4.2 Marquee / Trust Strip
- Horizontal auto-scrolling strip (logos of press mentions, or key stats like
  "500+ Transformations", "8 Years Coaching", "8.4M lbs Lifted by Clients")
- Adds instant credibility right after hero

### 4.3 Philosophy / About
- Split layout: image of coach + short manifesto-style copy
- 3-4 short pillars (e.g. "Accountability", "Personalized Programming", "No Guesswork")
- Numbers animate/count up on scroll into view

### 4.4 Programs / Services
- 3 cards: e.g. "1-on-1 Coaching", "Online Program", "Nutrition + Training Bundle"
- Each with icon, short description, price range or "starting at $X/mo"
- Hover state: bold color shift or scale, not a soft shadow

### 4.5 Transformation Gallery (Before/After)
- Swiper carousel, draggable
- Each slide: before/after image pair + short result stat (e.g. "-18kg in 16 weeks")
- Keep ethical framing: label as illustrative/concept content since this is a portfolio
  demo, not real client data — use clearly stock or AI-generated placeholder imagery,
  disclosed as such if ever discussed with a real client

### 4.6 Process / How It Works
- Scroll-pinned section (GSAP ScrollTrigger pin) walking through 3-4 steps:
  Apply → Assessment Call → Custom Program → Ongoing Coaching
- Step number should dominate visually (huge numerals)

### 4.7 Testimonials
- Swiper slider, minimal card design, client photo + short quote + result metric
- Auto-play with pause-on-hover

### 4.8 Pricing / Packages
- 2-3 tier comparison (Starter / Pro / Elite) OR a single "apply to work with me" CTA
  if positioning as exclusive/high-touch (recommended for premium feel — scarcity > menu)

### 4.9 Final CTA / Booking
- Bold, full-bleed section
- Short urgency-driven copy + CTA button linking to a booking/contact form
  (Calendly embed placeholder or simple contact form)

### 4.10 Footer
- Social links, contact info, minimal nav repeat, copyright

---

## 5. Motion & Interaction Notes (for Claude Code)

- Use GSAP `ScrollTrigger` for section reveals — prefer clip-path / transform-based
  reveals over opacity fades to match the "powerful" tone
- Number count-ups on stats (GSAP or a simple custom counter) triggered on scroll-into-view
- Lenis for smooth scroll across the whole page, tuned with slightly snappier easing
  than Ember & Oak (this brand should feel energetic, not languid)
- Micro-interactions on buttons: magnetic hover or sharp scale/color transition
- Mobile: simplify pinned/scroll-jacking sections to normal scroll behavior; test
  performance on lower-end devices since fitness audience skews heavy mobile usage

## 6. Performance & Accessibility

- Lazy-load below-the-fold images and video
- Respect `prefers-reduced-motion` — provide a reduced-motion fallback for all
  scroll-triggered animations
- Maintain color contrast for text over the accent color (check WCAG AA)
- Target Lighthouse performance score 90+ on mobile

## 7. Deliverables

- Fully responsive site (mobile, tablet, desktop)
- Deployed live link (Vercel/Netlify)
- Clean repo structure for the portfolio case-study writeup afterward
- 3-5 key screenshots reserved for the portfolio case study (hero, transformation
  gallery, process section, mobile view)

## 8. Next Steps

1. Finalize accent color (red-orange vs lime) after 15-min moodboard/reference pass
2. Source or generate placeholder imagery (athlete photography or AI-generated,
   consistently styled)
3. Write final copy (headline, subheads, program descriptions) — can draft in a
   separate copy doc before handing to Claude Code
4. Hand this brief + finalized copy + references to Claude Code for implementation
5. Build in sections (hero → trust strip → about → programs → gallery → process →
   testimonials → pricing → CTA → footer) rather than all at once, reviewing each
   section before moving to the next
