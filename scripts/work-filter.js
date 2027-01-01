/* Work page category filter (sticky sidebar tabs).
   Icons in the tabs are Iconify (Lucide set, ISC licence), inlined in HTML. */
(function () {
  "use strict";
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".work-tab"));
  var grid = document.getElementById("work-grid");
  var empty = document.getElementById("work-empty");
  if (!tabs.length || !grid) return;
  var cards = Array.prototype.slice.call(grid.querySelectorAll(".pg-work"));
  var emptyTitle = document.getElementById("work-empty-title");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function apply(filter, label) {
    var visible = 0;
    cards.forEach(function (card) {
      var cats = (card.getAttribute("data-cats") || "").split(" ");
      var show = filter === "all" || cats.indexOf(filter) !== -1;
      card.hidden = !show;
      if (show) visible++;
    });
    if (empty) {
      empty.hidden = visible !== 0;
      if (visible === 0 && emptyTitle) {
        emptyTitle.textContent = label + " projects are being added here.";
      }
    }
    grid.classList.remove("is-filtering");
  }

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      if (tab.classList.contains("is-active")) return;
      tabs.forEach(function (t) {
        t.classList.toggle("is-active", t === tab);
        t.setAttribute("aria-pressed", t === tab ? "true" : "false");
      });
      var label = tab.querySelector(".work-tab__label");
      var name = label ? label.textContent.trim() : "These";
      if (reduced) { apply(tab.dataset.filter, name); return; }
      grid.classList.add("is-filtering");
      window.setTimeout(function () { apply(tab.dataset.filter, name); }, 220);
    });
  });
})();
