/* Enhancements — modern animation layer (ReactBits-inspired, vanilla JS).
   Layers on top of main.js without changing the original design. */
(function () {
  "use strict";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  /* 1. Scroll progress bar */
  const bar = document.createElement("div");
  bar.className = "scroll-progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);
  let ticking = false;
  function updateBar() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
    ticking = false;
  }
  window.addEventListener("scroll", () => {
    if (!ticking) { ticking = true; requestAnimationFrame(updateBar); }
  }, { passive: true });
  updateBar();

  /* 2. Fade-up reveals with stagger for headings and cards */
  const revealTargets = document.querySelectorAll(
    ".display-h2, .section-badge, .work-card, .testimonial-editorial-card, " +
    ".faq-item, .footer-cta, .footer-top > *, .stack-card, .approach-step"
  );
  if (!reduceMotion && "IntersectionObserver" in window) {
    const groups = new Map();
    revealTargets.forEach((el) => {
      el.classList.add("enh-reveal");
      const parent = el.parentElement;
      const idx = groups.get(parent) || 0;
      groups.set(parent, idx + 1);
      el.style.setProperty("--d", Math.min(idx, 5) * 90 + "ms");
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    revealTargets.forEach((el) => io.observe(el));
  }

  /* 3. Spotlight hover glow on cards */
  if (finePointer && !reduceMotion) {
    document.querySelectorAll(
      ".work-card, .testimonial-editorial-card, .contact-form-card, .stack-card"
    ).forEach((card) => {
      card.classList.add("spotlight");
      card.addEventListener("pointermove", (ev) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", ((ev.clientX - r.left) / r.width) * 100 + "%");
        card.style.setProperty("--my", ((ev.clientY - r.top) / r.height) * 100 + "%");
      }, { passive: true });
    });

    /* 4. Magnetic pill buttons (subtle) */
    document.querySelectorAll(".btn-pill").forEach((btn) => {
      btn.addEventListener("pointermove", (ev) => {
        const r = btn.getBoundingClientRect();
        const x = ev.clientX - r.left - r.width / 2;
        const y = ev.clientY - r.top - r.height / 2;
        btn.style.transform = "translate(" + x * 0.14 + "px," + y * 0.22 + "px)";
      }, { passive: true });
      btn.addEventListener("pointerleave", () => { btn.style.transform = ""; });
    });
  }

  /* 5. Skills marquee after the hero */
  const hero = document.querySelector(".hero");
  if (hero) {
    const items = ["WordPress", "WooCommerce", "Shopify", "Framer", "Elementor Pro",
                   "AI Chatbots", "Custom Plugins", "Speed Optimization", "Local SEO"];
    const seq = items.map((i) => "<span>" + i + "</span><i>✦</i>").join("");
    const strip = document.createElement("div");
    strip.className = "marquee-strip";
    strip.setAttribute("aria-hidden", "true");
    strip.innerHTML = '<div class="marquee-track">' + seq + seq + "</div>";
    hero.after(strip);
  }

  /* 6. Full-width banner reveal */
  const banner = document.querySelector(".banner-section");
  if (banner) {
    if (reduceMotion || !("IntersectionObserver" in window)) {
      banner.classList.add("is-in");
    } else {
      const bio = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { banner.classList.add("is-in"); bio.disconnect(); }
        });
      }, { threshold: 0.28 });
      bio.observe(banner);
    }
  }

  /* 7. Footer year, always current */
  document.querySelectorAll(".footer-year").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
})();
