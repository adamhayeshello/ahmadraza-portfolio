/* Day / Night switch — dark (original) is default.
   Click the switch in the header to change the whole site's colours
   to the lighter "day" version. Choice is remembered on this device. */
(function () {
  "use strict";
  var KEY = "ar-theme";
  var root = document.documentElement;

  function current() {
    return root.getAttribute("data-theme") === "light" ? "light" : "dark";
  }
  function apply(theme) {
    if (theme === "light") root.setAttribute("data-theme", "light");
    else root.removeAttribute("data-theme");
    try { localStorage.setItem(KEY, theme); } catch (e) {}
    var knob = document.querySelector(".theme-toggle__knob");
    if (knob) knob.textContent = theme === "light" ? "☀️" : "🌙";
    var btn = document.querySelector(".theme-toggle");
    if (btn) btn.setAttribute("aria-checked", theme === "light" ? "true" : "false");
  }

  /* Build the switch and place it in the header, before the CTA */
  var headerInner = document.querySelector(".site-header__inner");
  if (!headerInner) return;
  var btn = document.createElement("button");
  btn.type = "button";
  btn.className = "theme-toggle";
  btn.setAttribute("role", "switch");
  btn.setAttribute("aria-label", "Day and night mode switch");
  btn.title = "Day / Night";
  btn.innerHTML =
    '<span aria-hidden="true">🌙</span><span aria-hidden="true">☀️</span>' +
    '<span class="theme-toggle__knob" aria-hidden="true">🌙</span>';
  var cta = headerInner.querySelector(".site-header__cta");
  var burger = headerInner.querySelector(".mobile-menu-toggle");
  headerInner.insertBefore(btn, cta || burger || null);

  apply(current());
  btn.addEventListener("click", function () {
    apply(current() === "light" ? "dark" : "light");
  });
})();
