// Housi · V0.1.4.4 · Build 17 · 2026-11-29
// P20: alle glänzenden Flächen einer Seite im gleichen Takt.
// P21: Klick-Rückmeldung beim Loslassen.
(function () {
  var PERIOD = 7000; // ms, gleich wie die CSS-Animation "shine"
  var offset = -((Date.now() % PERIOD) / 1000) + "s";
  document.querySelectorAll(".shiny").forEach(function (el) {
    el.style.setProperty("--shine-delay", offset);
  });

  document.addEventListener("pointerup", function (e) {
    var el = e.target.closest(".btn, .card");
    if (!el || el.classList.contains("off")) return;
    el.classList.add("hit");
    setTimeout(function () { el.classList.remove("hit"); }, 180);
  });
})();
