/* Booking dropdown: hover on desktop, tap on phones, Escape and outside click close it. */
(function () {
  "use strict";
  var hover = window.matchMedia("(hover: hover) and (pointer: fine)");
  [].slice.call(document.querySelectorAll(".site-menu__group")).forEach(function (g) {
    var btn = g.querySelector(".site-menu__btn"), timer, byHover = false;
    function set(open) { g.classList.toggle("is-open", open); btn.setAttribute("aria-expanded", open ? "true" : "false"); }
    btn.addEventListener("click", function () {
      // A click right after the mouse opened the menu keeps it open instead of closing it.
      if (byHover) { byHover = false; set(true); return; }
      set(!g.classList.contains("is-open"));
    });
    g.addEventListener("mouseenter", function () { if (hover.matches) { clearTimeout(timer); if (!g.classList.contains("is-open")) byHover = true; set(true); } });
    g.addEventListener("mouseleave", function () { if (hover.matches) timer = setTimeout(function () { byHover = false; set(false); }, 200); });
    g.addEventListener("keydown", function (e) { if (e.key === "Escape" && g.classList.contains("is-open")) { set(false); btn.focus(); } });
    g.addEventListener("focusout", function (e) { if (!g.contains(e.relatedTarget)) set(false); });
    document.addEventListener("click", function (e) { if (!g.contains(e.target)) set(false); });
  });
})();
