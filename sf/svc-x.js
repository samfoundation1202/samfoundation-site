// Service detail pages, home style (2026-12-22): cursor glow + phone tilt in the hero, muted reel preview on hover,
// gold bars draw in when cards scroll into view. No layout or cart logic here (that stays in shop.js).
(function () {
  var rm = matchMedia("(prefers-reduced-motion: reduce)").matches, fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
  function go() {
    document.body.classList.add("svx");
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("x-in"); io.unobserve(e.target); } }); }, { threshold: .25 });
    document.querySelectorAll(".two .sf-card,.tier").forEach(function (el) { io.observe(el); });
    if (rm || !fine) return;
    var h = document.querySelector(".hero"), ph = h && h.querySelector(".phone");
    if (h) h.addEventListener("pointermove", function (e) {
      var r = h.getBoundingClientRect();
      h.style.setProperty("--mx", (e.clientX - r.left) + "px"); h.style.setProperty("--my", (e.clientY - r.top) + "px");
      if (ph) { var x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; ph.style.setProperty("--ry", (x * 14) + "deg"); ph.style.setProperty("--rx", (-y * 10) + "deg"); }
    });
    document.querySelectorAll(".reel video").forEach(function (v) {
      v.addEventListener("pointerenter", function () { if (v.paused && !v.dataset.user) { v.muted = true; v.dataset.hover = "1"; v.play().catch(function () {}); } });
      v.addEventListener("pointerleave", function () { if (v.dataset.hover && !v.dataset.user) { v.pause(); v.dataset.hover = ""; } });
      v.addEventListener("volumechange", function () { if (!v.muted) v.dataset.user = "1"; });
      v.addEventListener("click", function () { v.dataset.user = "1"; });
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go); else go();
})();
