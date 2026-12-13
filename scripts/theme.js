/* Day / Night switch — dark (original) is default.
   Switch UI: From Uiverse.io by Madflows - https://uiverse.io/Madflows/fresh-fireant-15
   MIT License, Copyright (c) Madflows (Folarin Lawal)
   Class names scoped with the ar- prefix so they cannot collide.
   Checked = day (light), unchecked = night (dark).
   Choice is remembered on this device. */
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
    var box = document.querySelector(".ar-switch-checkbox");
    if (box) box.checked = theme === "light";
  }

  /* Build the switch and place it in the header, before the CTA */
  var headerInner = document.querySelector(".site-header__inner");
  if (!headerInner) return;
  var wrap = document.createElement("div");
  wrap.className = "ar-toggle-switch";
  wrap.title = "Day / Night";
  wrap.innerHTML =
    '<label class="ar-switch-label">' +
    '<input type="checkbox" class="ar-switch-checkbox" ' +
    'aria-label="Day and night mode switch">' +
    '<span class="ar-switch-slider"></span>' +
    "</label>";
  var cta = headerInner.querySelector(".site-header__cta");
  var burger = headerInner.querySelector(".mobile-menu-toggle");
  headerInner.insertBefore(wrap, cta || burger || null);

  apply(current());
  wrap.querySelector(".ar-switch-checkbox")
    .addEventListener("change", function (e) {
      apply(e.target.checked ? "light" : "dark");
    });
})();
