/* ══════════════════════════════════════════════════════════════
   FORGE — main.js
   Lenis smooth scroll · GSAP ScrollTrigger reveals · Swiper
   ══════════════════════════════════════════════════════════════ */

(() => {
  "use strict";

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGSAP = typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined";

  /* ─── Footer year ─── */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ─── Reduced motion / no-GSAP fallback: show everything ─── */
  if (prefersReduced || !hasGSAP) {
    document.documentElement.classList.remove("js");
  }

  /* ─── Lenis smooth scroll (skipped for reduced motion) ─── */
  let lenis = null;
  if (!prefersReduced && typeof Lenis !== "undefined") {
    lenis = new Lenis({
      lerp: 0.115,           // snappier than a "languid" luxury site
      wheelMultiplier: 1.05,
      smoothWheel: true,
    });

    if (hasGSAP) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (time) => { lenis.raf(time); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }

  /* ─── Anchor scrolling (works with or without Lenis) ─── */
  const scrollToTarget = (selector) => {
    const target = selector === "#top" ? 0 : document.querySelector(selector);
    if (target === null) return;
    if (lenis) {
      lenis.scrollTo(target, { offset: 0, duration: 1.1 });
    } else if (target === 0) {
      window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
    } else {
      target.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
    }
  };

  document.querySelectorAll("[data-scroll]").forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (!href || !href.startsWith("#")) return;
      e.preventDefault();
      closeMobMenu();
      scrollToTarget(href);
    });
  });

  /* ─── Mobile menu ─── */
  const burger = document.getElementById("navBurger");
  const mobMenu = document.getElementById("mobMenu");

  function closeMobMenu() {
    if (!mobMenu || !mobMenu.classList.contains("is-open")) return;
    mobMenu.classList.remove("is-open");
    mobMenu.setAttribute("aria-hidden", "true");
    burger.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
    if (lenis) lenis.start();
  }

  if (burger && mobMenu) {
    burger.addEventListener("click", () => {
      const open = mobMenu.classList.toggle("is-open");
      mobMenu.setAttribute("aria-hidden", String(!open));
      burger.classList.toggle("is-open", open);
      burger.setAttribute("aria-expanded", String(open));
      if (lenis) open ? lenis.stop() : lenis.start();
    });
  }

  /* ─── Nav: background + hide-on-scroll-down ─── */
  const nav = document.getElementById("nav");
  let lastY = 0;
  const onScrollNav = (y) => {
    nav.classList.toggle("is-scrolled", y > 40);
    if (y > 300 && y > lastY + 4) nav.classList.add("is-hidden");
    else if (y < lastY - 4) nav.classList.remove("is-hidden");
    lastY = y;
  };
  if (lenis) {
    lenis.on("scroll", ({ scroll }) => onScrollNav(scroll));
  } else {
    window.addEventListener("scroll", () => onScrollNav(window.scrollY), { passive: true });
  }

  /* ─── Swipers ─── */
  if (typeof Swiper !== "undefined") {
    new Swiper(".results__swiper", {
      slidesPerView: "auto",
      spaceBetween: 24,
      grabCursor: true,
      navigation: {
        prevEl: "#resultsPrev",
        nextEl: "#resultsNext",
      },
    });

    new Swiper(".testimonials__swiper", {
      slidesPerView: 1,
      spaceBetween: 20,
      rewind: true,
      autoplay: prefersReduced ? false : {
        delay: 4200,
        pauseOnMouseEnter: true,
        disableOnInteraction: false,
      },
      pagination: {
        el: ".testimonials__dots",
        clickable: true,
      },
      breakpoints: {
        700: { slidesPerView: 2, spaceBetween: 24 },
        1100: { slidesPerView: 3, spaceBetween: 28 },
      },
    });
  }

  /* ─── Demo form ─── */
  const form = document.getElementById("applyForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const btn = form.querySelector("button[type=submit]");
      btn.innerHTML = "Application received ✓";
      btn.disabled = true;
      btn.style.opacity = "0.85";
    });
  }

  /* ══════════ Everything below requires GSAP + full motion ══════════ */
  if (prefersReduced || !hasGSAP) return;

  gsap.registerPlugin(ScrollTrigger);

  /* ─── Hero load: staggered line reveals (sharp, not a fade) ─── */
  const heroTl = gsap.timeline({ defaults: { ease: "power4.out" } });
  heroTl
    .from(".hero__img", { scale: 1.18, duration: 1.6, ease: "power3.out" }, 0)
    .to(".hero .reveal-inner", {
      y: 0,
      duration: 1.1,
      stagger: 0.12,
    }, 0.25);

  /* ─── Generic reveals: sharp rise + clip, no soft fades ─── */
  gsap.utils.toArray("[data-reveal]").forEach((el) => {
    gsap.fromTo(el,
      { opacity: 0, y: 48, clipPath: "inset(0 0 28% 0)" },
      {
        opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)",
        duration: 0.9,
        ease: "power4.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      }
    );
  });

  /* ─── Image wipe reveals ─── */
  gsap.utils.toArray("[data-reveal-img]").forEach((fig) => {
    const img = fig.querySelector("img");
    gsap.timeline({
      scrollTrigger: { trigger: fig, start: "top 82%", once: true },
    })
      .to(img, { clipPath: "inset(0 0 0% 0)", duration: 1.1, ease: "power4.inOut" })
      .from(img, { scale: 1.25, duration: 1.4, ease: "power3.out" }, 0);
  });

  /* ─── Final CTA line reveals ─── */
  gsap.to(".finalcta .reveal-inner", {
    y: 0,
    duration: 1,
    stagger: 0.12,
    ease: "power4.out",
    scrollTrigger: { trigger: ".finalcta", start: "top 70%", once: true },
  });

  /* ─── Stat count-ups ─── */
  gsap.utils.toArray("[data-count]").forEach((el) => {
    const target = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const proxy = { val: 0 };
    gsap.to(proxy, {
      val: target,
      duration: 1.8,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 88%", once: true },
      onUpdate: () => { el.textContent = proxy.val.toFixed(decimals); },
    });
  });

  /* ─── Process: pinned horizontal scroll (desktop only) ─── */
  const mm = gsap.matchMedia();
  mm.add("(min-width: 901px)", () => {
    const track = document.getElementById("processTrack");
    const pin = document.querySelector(".process__pin");
    if (!track || !pin) return;

    const getDistance = () => Math.max(0, track.scrollWidth - (window.innerWidth - track.getBoundingClientRect().left));

    // Timeline: hold on the opening cards → travel → brief hold on the last card.
    // The leading/trailing holds give the eye time to register cards before and
    // after the horizontal slide instead of moving the instant the pin engages.
    const HOLD_IN = 0.14;   // share of scroll spent parked on the first cards
    const HOLD_OUT = 0.12;  // share of scroll spent parked on the last card
    const TRAVEL = 1;

    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        // Pin the inner 100svh box, not `.process` — the section adds ~160px of
        // padding-top, so pinning it would park that overflow below the fold and
        // clip the cards for the whole sequence.
        trigger: pin,
        pin: pin,
        start: "top top",
        // Stretch total scroll well past the raw travel distance so the whole
        // sequence (holds + slide) feels deliberate, not rushed.
        end: () => "+=" + (getDistance() * 1.35 + window.innerHeight * 0.55),
        scrub: 0.7,
        invalidateOnRefresh: true,
        anticipatePin: 1,
      },
    });

    // Only `track` is ever tweened (once). The holds animate throwaway objects so
    // they simply consume scroll distance without re-touching the track's x — GSAP
    // keeps the track parked at its start (0) and end (-distance) values.
    tl.to({}, { duration: HOLD_IN })                              // lead-in hold
      .to(track, { x: () => -getDistance(), duration: TRAVEL })   // horizontal travel
      .to({}, { duration: HOLD_OUT });                            // trailing hold

    return () => { tl.scrollTrigger && tl.scrollTrigger.kill(); tl.kill(); };
  });

  /* ─── Hero parallax on scroll ─── */
  gsap.to(".hero__img", {
    yPercent: 12,
    ease: "none",
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: true,
    },
  });

  /* ─── Magnetic buttons (fine pointers only) ─── */
  if (window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll("[data-magnetic]").forEach((btn) => {
      const strength = 18;
      btn.addEventListener("mousemove", (e) => {
        const r = btn.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width - 0.5) * strength;
        const y = ((e.clientY - r.top) / r.height - 0.5) * strength;
        gsap.to(btn, { x, y, duration: 0.35, ease: "power2.out" });
      });
      btn.addEventListener("mouseleave", () => {
        gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.4)" });
      });
    });
  }

  /* ─── Refresh triggers once fonts/images settle ─── */
  window.addEventListener("load", () => ScrollTrigger.refresh());
})();
