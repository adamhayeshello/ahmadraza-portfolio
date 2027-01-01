/* Contact form -> inquiry straight to Ahmad's Gmail inbox.
   Uses FormSubmit (free, no backend). One-time activation:
   the first submission sends a confirmation email to INQUIRY_EMAIL —
   click "Activate Form" in that email once, then every inquiry
   arrives in the inbox automatically. */
(function () {
  "use strict";

  const INQUIRY_EMAIL = "ahmadraaza.dev@gmail.com";

  const form = document.getElementById("contact-form");
  if (!form) return;
  const statusEl = document.getElementById("contact-form-status");
  const submitBtn = form.querySelector('[type="submit"]');

  function setStatus(msg, ok) {
    if (!statusEl) return;
    statusEl.textContent = msg;
    statusEl.classList.add("is-visible");
    statusEl.style.color = ok ? "#7ee2a8" : "#ffb59d";
  }

  /* Capture phase + stopImmediatePropagation so the old mailto
     handler in main.js does not also run. */
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    event.stopImmediatePropagation();

    const name = (document.getElementById("contact-name")?.value || "").trim();
    const email = (document.getElementById("contact-email")?.value || "").trim();
    const service = document.getElementById("contact-service")?.value || "";
    const budget = (form.elements.namedItem("budget")?.value || "").trim();
    const timeline = (form.elements.namedItem("timeline")?.value || "").trim();
    const honey = (form.elements.namedItem("_honey")?.value || "").trim();
    const message = (document.getElementById("contact-message")?.value || "").trim();

    /* Honeypot filled = bot; pretend success, send nothing. */
    if (honey) { setStatus("Thanks! Your inquiry has been sent.", true); form.reset(); return; }

    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !service || !message) {
      setStatus("Please fill in your name, a valid email address, a service, and your project details.", false);
      return;
    }

    if (submitBtn) { submitBtn.disabled = true; submitBtn.style.opacity = "0.65"; }
    setStatus("Sending your inquiry…", true);

    try {
      const res = await fetch("https://formsubmit.co/ajax/" + encodeURIComponent(INQUIRY_EMAIL), {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({
          name: name,
          email: email,
          service: service,
          budget: budget || "Not specified",
          timeline: timeline || "Not specified",
          message: message,
          _honey: honey,
          _subject: "New Project Inquiry: " + service + " — " + name,
          _template: "table",
          _captcha: "false"
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === "false") throw new Error("send failed");
      setStatus("Thanks, " + name + "! Your inquiry has been sent. I'll reply to " + email + " soon.", true);
      form.reset();
    } catch (err) {
      /* Fallback: open visitor's email app so the inquiry is never lost */
      const subject = encodeURIComponent("Project Inquiry: " + service + " — " + name);
      const body = encodeURIComponent(
        "Name: " + name + "\nEmail: " + email + "\nService: " + service +
        (budget ? "\nBudget: " + budget : "") +
        (timeline ? "\nTimeline: " + timeline : "") +
        "\n\nProject Details:\n" + message);
      setStatus("Direct sending hiccupped — opening your email app instead so your inquiry still reaches me.", false);
      window.location.href = "mailto:" + INQUIRY_EMAIL + "?subject=" + subject + "&body=" + body;
    } finally {
      if (submitBtn) { submitBtn.disabled = false; submitBtn.style.opacity = ""; }
    }
  }, true);
})();
