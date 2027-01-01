/**
 * Portfolio Interactions:
 * 1. Preloader 5-column curtain reveal
 * 2. Rolling-letter hover animation setup
 * 3. Mobile navigation drawer toggle
 * 4. About section scroll-triggered numeric counters
 * 5. Exclusive Services accordion expand/collapse
 * 6. Way of Approach scroll-driven timeline
 * 7. Selected Work category filters
 * 8. FAQ exclusive accordion
 * 9. Contact form & clipboard copy
 */
(function initPortfolio() {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  initPreloader(prefersReducedMotion);
  initRollingText();
  initMobileNav();
  initScrollWordReveal(prefersReducedMotion);
  initCounters(prefersReducedMotion);
  initMainServicesReveal(prefersReducedMotion);
  initServicesGhostFibers();
  initServiceAccordion();
  initApproachTimeline(prefersReducedMotion);
  initWorkFilters();
  initTestimonialSliders(prefersReducedMotion);
  initFaqAccordion();
  initContactSection();
})();

function initPreloader(prefersReducedMotion) {
  const preloader = document.getElementById("preloader");
  if (!preloader) return;

  if (prefersReducedMotion) {
    preloader.classList.add("is-hidden");
    return;
  }

  requestAnimationFrame(() => {
    setTimeout(() => {
      preloader.classList.add("is-done");
      setTimeout(() => {
        preloader.classList.add("is-hidden");
      }, 1050);
    }, 120);
  });
}

function initRollingText() {
  const targets = document.querySelectorAll("[data-roll-text]");
  targets.forEach((el) => {
    const raw = el.textContent.trim();
    if (!raw) return;

    el.setAttribute("aria-label", raw);
    el.textContent = "";

    Array.from(raw).forEach((char, idx) => {
      const letter = document.createElement("span");
      letter.className = "letter";
      letter.setAttribute("aria-hidden", "true");

      const inner = document.createElement("span");
      inner.className = "letter-inner";
      inner.style.setProperty("--char-delay", `${idx * 30}ms`);

      const glyph = char === " " ? "\u00A0" : char;

      const l1 = document.createElement("span");
      l1.className = "l1";
      l1.textContent = glyph;

      const l2 = document.createElement("span");
      l2.className = "l2";
      l2.textContent = glyph;

      inner.append(l1, l2);
      letter.appendChild(inner);
      el.appendChild(letter);
    });
  });
}

function initMobileNav() {
  const toggle = document.getElementById("mobile-menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  if (!toggle || !drawer) return;

  function setMenuState(open) {
    toggle.classList.toggle("is-open", open);
    drawer.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    drawer.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
  }

  toggle.addEventListener("click", () => {
    const nextOpen = !toggle.classList.contains("is-open");
    setMenuState(nextOpen);
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuState(false));
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 767 && toggle.classList.contains("is-open")) {
      setMenuState(false);
    }
  });
}

function initScrollWordReveal(prefersReducedMotion) {
  const container = document.querySelector("[data-scroll-reveal-container]");
  if (!container) return;

  const textBlocks = Array.from(container.querySelectorAll("[data-scroll-words]"));
  const charBlocks = Array.from(container.querySelectorAll("[data-scroll-chars]"));
  const headline = container.querySelector("[data-scroll-headline]");
  const words = [];
  const charGroups = [];

  textBlocks.forEach((block) => {
    const rawText = block.textContent.replace(/\s+/g, " ").trim();
    if (!rawText) return;

    block.textContent = "";
    const tokens = rawText.split(/(\s+)/);
    tokens.forEach((token) => {
      if (!token) return;
      if (/^\s+$/.test(token)) {
        block.appendChild(document.createTextNode(" "));
        return;
      }

      const wordSpan = document.createElement("span");
      wordSpan.className = "reveal-word";
      wordSpan.textContent = token;
      block.appendChild(wordSpan);
      words.push(wordSpan);
    });
  });

  charBlocks.forEach((block) => {
    const rawText = block.textContent.replace(/\s+/g, " ").trim();
    if (!rawText) return;

    block.textContent = "";
    const chars = [];
    const tokens = rawText.split(/(\s+)/);

    tokens.forEach((token) => {
      if (!token) return;
      if (/^\s+$/.test(token)) {
        block.appendChild(document.createTextNode(" "));
        return;
      }

      const wordGroup = document.createElement("span");
      wordGroup.className = "reveal-word-group";
      Array.from(token).forEach((ch) => {
        const chSpan = document.createElement("span");
        chSpan.className = "reveal-char";
        chSpan.textContent = ch;
        wordGroup.appendChild(chSpan);
        chars.push(chSpan);
      });
      block.appendChild(wordGroup);
    });

    if (chars.length > 0) {
      charGroups.push({ block, chars });
    }
  });

  if (words.length === 0 && charGroups.length === 0) return;

  if (prefersReducedMotion) {
    words.forEach((word) => {
      word.style.opacity = "1";
    });
    charGroups.forEach(({ chars }) => {
      chars.forEach((ch) => {
        ch.style.opacity = "1";
      });
    });
    if (headline) headline.classList.add("is-revealed");
    return;
  }

  let rafPending = false;

  function updateReveal() {
    rafPending = false;
    const vh = window.innerHeight || 900;

    if (words.length > 0) {
      const rect = container.getBoundingClientRect();
      const startY = vh * 0.9;
      const endY = vh * 0.36;
      const progress = Math.min(Math.max((startY - rect.top) / (startY - endY), 0), 1);

      const total = words.length;
      const windowSpan = 0.22;

      words.forEach((word, index) => {
        const start = (index / total) * (1 - windowSpan);
        const local = Math.min(Math.max((progress - start) / windowSpan, 0), 1);
        const opacity = 0.16 + 0.84 * local;
        word.style.opacity = opacity.toFixed(3);
      });

      if (headline) {
        const headlineWords = headline.querySelectorAll(".reveal-word");
        const lastHeadlineWord = headlineWords[headlineWords.length - 1];
        const headlineOpacity = lastHeadlineWord ? parseFloat(lastHeadlineWord.style.opacity || "0") : 1;
        headline.classList.toggle("is-revealed", headlineOpacity >= 0.85);
      }
    }

    charGroups.forEach(({ block, chars }) => {
      const rect = block.getBoundingClientRect();
      const startY = vh * 0.92;
      const endY = vh * 0.34;
      const progress = Math.min(Math.max((startY - rect.top) / (startY - endY), 0), 1);

      const total = chars.length;
      const windowSpan = 0.08;

      chars.forEach((ch, index) => {
        const start = (index / total) * (1 - windowSpan);
        const local = Math.min(Math.max((progress - start) / windowSpan, 0), 1);
        const opacity = 0.22 + 0.78 * local;
        ch.style.opacity = opacity.toFixed(3);
      });
    });
  }

  function requestUpdate() {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(updateReveal);
  }

  updateReveal();
  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate, { passive: true });
}

function initCounters(prefersReducedMotion) {
  const section = document.getElementById("about-me");
  const counters = Array.from(document.querySelectorAll("[data-counter-target]"));
  if (!section || counters.length === 0) return;

  if (prefersReducedMotion) {
    counters.forEach((el) => {
      const target = Number(el.dataset.counterTarget || "0");
      const suffix = el.dataset.counterSuffix || "";
      el.textContent = `${target}${suffix}`;
    });
    return;
  }

  let rafIds = [];

  function cancelAnimations() {
    rafIds.forEach((id) => cancelAnimationFrame(id));
    rafIds = [];
  }

  function resetCounters() {
    cancelAnimations();
    counters.forEach((el) => {
      const suffix = el.dataset.counterSuffix || "";
      el.textContent = `0${suffix}`;
    });
  }

  function animateCounters() {
    cancelAnimations();
    const duration = 1200;
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3);

      counters.forEach((el) => {
        const target = Number(el.dataset.counterTarget || "0");
        const suffix = el.dataset.counterSuffix || "";
        const current = Math.round(target * eased);
        el.textContent = `${current}${suffix}`;
      });

      if (progress < 1) {
        rafIds.push(requestAnimationFrame(step));
      }
    }

    rafIds.push(requestAnimationFrame(step));
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounters();
        } else {
          resetCounters();
        }
      });
    },
    { threshold: 0.25 }
  );

  observer.observe(section);
}

function initMainServicesReveal(prefersReducedMotion) {
  const cards = Array.from(document.querySelectorAll("[data-service-card]"));
  if (cards.length === 0) return;

  if (prefersReducedMotion) {
    cards.forEach((card) => card.classList.add("is-visible"));
    return;
  }

  function applyStaggerDelays() {
    const cols = window.innerWidth <= 767 ? 1 : window.innerWidth <= 1199 ? 2 : 3;
    cards.forEach((card, idx) => {
      const colIdx = idx % cols;
      card.style.setProperty("--reveal-delay", `${colIdx * 130}ms`);
    });
  }

  applyStaggerDelays();
  window.addEventListener("resize", applyStaggerDelays, { passive: true });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        } else if (entry.boundingClientRect.top > (window.innerHeight || 900) * 0.98) {
          // Reset only when scrolled back above the cards so scrolling down replays the one-by-one rise
          entry.target.classList.remove("is-visible");
        }
      });
    },
    { threshold: 0.14 }
  );

  cards.forEach((card) => observer.observe(card));
}

function initServicesGhostFibers() {
  const band = document.querySelector("[data-services-band]");
  const container = document.getElementById("services-ghost-fibers");
  if (!container || typeof window.createGhostFibers !== "function") return;

  window.createGhostFibers(
    container,
    {
      glowColor: "#e7412c",
      secondaryColor: "#e7412c",
      layers: 3,
      twist: 1.2,
      threads: 72,
      fiberStyle: "dots",
      depthOfField: 0.85,
      hoverEffect: "focus",
      intro: true,
      mouseInteraction: true,
    },
    band
  );
}

function initServiceAccordion() {
  const items = Array.from(document.querySelectorAll("[data-service-item]"));
  if (items.length === 0) return;

  function setItemExpanded(item, expanded) {
    item.classList.toggle("is-open", expanded);
    const trigger = item.querySelector("[data-service-trigger]");
    if (trigger) {
      trigger.setAttribute("aria-expanded", String(expanded));
    }
  }

  items.forEach((item) => {
    item.addEventListener("click", () => {
      const isCurrentlyOpen = item.classList.contains("is-open");
      items.forEach((other) => setItemExpanded(other, false));
      if (!isCurrentlyOpen) {
        setItemExpanded(item, true);
      }
    });
  });
}

function initApproachTimeline(prefersReducedMotion) {
  const trackWrapper = document.querySelector("[data-approach-track]");
  const fillBar = document.querySelector("[data-approach-fill]");
  const steps = Array.from(document.querySelectorAll("[data-approach-step]"));
  const dots = Array.from(document.querySelectorAll("[data-approach-dot]"));
  const trackEl = fillBar ? fillBar.parentElement : null;

  if (!trackWrapper || !fillBar || !trackEl || steps.length === 0) return;

  function setAllActive() {
    fillBar.style.width = "100%";
    steps.forEach((step, idx) => {
      step.classList.add("is-active");
      step.classList.toggle("is-current", idx === steps.length - 1);
    });
    dots.forEach((dot) => dot.classList.add("is-active"));
  }

  if (prefersReducedMotion) {
    setAllActive();
    return;
  }

  let rafPending = false;
  let dotThresholds = [8.9, 29.5, 50, 70.5, 91.1];

  function measureDots() {
    const trackRect = trackEl.getBoundingClientRect();
    if (trackRect.width <= 0) return;

    dotThresholds = dots.map((dot) => {
      const dRect = dot.getBoundingClientRect();
      const center = dRect.left + dRect.width / 2 - trackRect.left;
      return (center / trackRect.width) * 100;
    });
  }

  function updateTimeline() {
    rafPending = false;

    if (window.innerWidth <= 1199) {
      setAllActive();
      return;
    }

    const rect = trackWrapper.getBoundingClientRect();
    const scrollable = Math.max(trackWrapper.offsetHeight - window.innerHeight, 1);
    const raw = Math.min(Math.max(-rect.top / scrollable, 0), 1);

    const startPct = dotThresholds[0] || 8.9;
    const fillPct = startPct + raw * (100 - startPct);
    fillBar.style.width = `${fillPct.toFixed(2)}%`;

    let currentIdx = 0;
    steps.forEach((step, idx) => {
      const threshold = dotThresholds[idx] ?? 0;
      const active = fillPct >= threshold - 0.6;
      step.classList.toggle("is-active", active);
      if (dots[idx]) {
        dots[idx].classList.toggle("is-active", active);
      }
      if (active) {
        currentIdx = idx;
      }
    });

    steps.forEach((step, idx) => {
      step.classList.toggle("is-current", idx === currentIdx);
    });
  }

  function requestUpdate() {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(updateTimeline);
  }

  // Allow clicking any step on desktop to smoothly scroll to that milestone
  steps.forEach((step, idx) => {
    step.addEventListener("click", () => {
      if (window.innerWidth <= 1199) return;
      const wrapperTop = window.scrollY + trackWrapper.getBoundingClientRect().top;
      const scrollable = Math.max(trackWrapper.offsetHeight - window.innerHeight, 1);
      const startPct = dotThresholds[0] || 8.9;
      const targetThreshold = dotThresholds[idx] ?? startPct;
      const targetRaw = Math.min(
        Math.max((targetThreshold - startPct + 1.5) / (100 - startPct), 0),
        1
      );
      window.scrollTo({
        top: wrapperTop + targetRaw * scrollable,
        behavior: "smooth",
      });
    });
  });

  measureDots();
  updateTimeline();
  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", () => {
    measureDots();
    requestUpdate();
  }, { passive: true });
}

function initWorkFilters() {
  const filterBtns = Array.from(document.querySelectorAll("[data-work-filter]"));
  const cards = Array.from(document.querySelectorAll("[data-work-card]"));
  if (filterBtns.length === 0 || cards.length === 0) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.workFilter || "all";
      filterBtns.forEach((other) => other.classList.toggle("is-active", other === btn));
      cards.forEach((card) => {
        const match = target === "all" || card.dataset.category === target;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });
}

function initTestimonialSliders(prefersReducedMotion) {
  const sliders = Array.from(document.querySelectorAll("[data-testimonial-slider]"));
  if (sliders.length === 0) return;

  sliders.forEach((slider) => {
    const track = slider.querySelector("[data-t-track]");
    const slides = track ? Array.from(track.children) : [];
    const total = slides.length;
    if (!track || total === 0) return;

    const prevBtn = slider.querySelector("[data-t-prev]");
    const nextBtn = slider.querySelector("[data-t-next]");
    const counter = slider.querySelector("[data-t-counter]");
    const dots = Array.from(slider.querySelectorAll("[data-t-dot]"));
    const nextPreview = slider.querySelector("[data-t-next-preview]");
    const previewName = slider.querySelector("[data-t-preview-name]");
    const previewRole = slider.querySelector("[data-t-preview-role]");
    const intervalMs = Number(slider.dataset.autoplayMs) || 5600;

    let current = 0;
    let timerId = 0;

    function goTo(index) {
      current = ((index % total) + total) % total;
      track.style.transform = `translateX(-${current * 100}%)`;
      slides.forEach((slide, idx) => slide.classList.toggle("is-current", idx === current));

      if (counter) {
        counter.textContent = `${String(current + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
      }

      dots.forEach((dot, idx) => {
        const active = idx === current;
        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-selected", String(active));
      });

      if (previewName && previewRole) {
        const upcomingSlide = slides[(current + 1) % total];
        const nameText = upcomingSlide?.querySelector(".testimonial-card__name")?.textContent?.trim();
        const roleText = upcomingSlide?.querySelector(".testimonial-card__role")?.textContent?.trim();
        if (nameText) previewName.textContent = nameText;
        if (roleText) previewRole.textContent = roleText;
      }
    }

    function stopAuto() {
      if (timerId) {
        clearInterval(timerId);
        timerId = 0;
      }
    }

    function startAuto() {
      if (prefersReducedMotion || total < 2 || timerId) return;
      timerId = window.setInterval(() => goTo(current + 1), intervalMs);
    }

    function restartAuto() {
      stopAuto();
      startAuto();
    }

    prevBtn?.addEventListener("click", () => {
      goTo(current - 1);
      restartAuto();
    });

    nextBtn?.addEventListener("click", () => {
      goTo(current + 1);
      restartAuto();
    });

    nextPreview?.addEventListener("click", () => {
      goTo(current + 1);
      restartAuto();
    });

    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        const targetIndex = Number(dot.dataset.tDot);
        if (!Number.isNaN(targetIndex)) {
          goTo(targetIndex);
          restartAuto();
        }
      });
    });

    slider.addEventListener("mouseenter", stopAuto);
    slider.addEventListener("mouseleave", startAuto);
    slider.addEventListener("focusin", stopAuto);
    slider.addEventListener("focusout", (e) => {
      if (!slider.contains(e.relatedTarget)) startAuto();
    });

    goTo(0);
    startAuto();
  });
}

function initFaqAccordion() {
  const items = Array.from(document.querySelectorAll("[data-faq-item]"));
  if (items.length === 0) return;

  function setOpen(item, open) {
    item.classList.toggle("is-open", open);
    const trigger = item.querySelector("[data-faq-trigger]");
    if (trigger) trigger.setAttribute("aria-expanded", String(open));
  }

  items.forEach((item) => {
    const trigger = item.querySelector("[data-faq-trigger]");
    if (!trigger) return;

    trigger.addEventListener("click", () => {
      const currentlyOpen = item.classList.contains("is-open");
      items.forEach((other) => setOpen(other, false));
      if (!currentlyOpen) setOpen(item, true);
    });
  });
}

function initContactSection() {
  const copyBtn = document.getElementById("copy-email-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.dataset.copyEmail || "ahmadraaza.dev@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = "Copied!";
        setTimeout(() => {
          copyBtn.textContent = "Copy";
        }, 2000);
      } catch {
        copyBtn.textContent = email;
      }
    });
  }

  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("contact-form-status");
  if (!form || !statusEl) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const nameInput = document.getElementById("contact-name");
    const emailInput = document.getElementById("contact-email");
    const serviceInput = document.getElementById("contact-service");
    const messageInput = document.getElementById("contact-message");

    const name = nameInput?.value.trim() || "";
    const email = emailInput?.value.trim() || "";
    const service = serviceInput?.value || "Web Development";
    const message = messageInput?.value.trim() || "";

    if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message) {
      statusEl.textContent = "Please fill in your name, a valid email address, and your project details.";
      statusEl.classList.add("is-visible");
      return;
    }

    const subject = encodeURIComponent(`Project Inquiry: ${service} — ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nService: ${service}\n\nProject Details:\n${message}`);
    const mailtoHref = `mailto:ahmadraaza.dev@gmail.com?subject=${subject}&body=${body}`;

    statusEl.innerHTML = "";
    const textNode = document.createTextNode(
      `Thanks, ${name}! Your ${service} brief is ready. `
    );
    const mailLink = document.createElement("a");
    mailLink.href = mailtoHref;
    mailLink.textContent = "Open in your email app →";
    mailLink.style.color = "#fb4504";
    mailLink.style.textDecoration = "underline";
    statusEl.append(textNode, mailLink);
    statusEl.classList.add("is-visible");
    form.reset();
  });
}
