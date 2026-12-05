// Housi · V0.5.1.12 · Build 55 · 2026-12-05
// P20: alle glänzenden Flächen einer Seite im gleichen Takt.
// P21: Klick-Rückmeldung beim Loslassen, nur linke Maustaste bzw. Finger.
// Die Seite fängt keine Maustasten ab: Vor und Zurück (Maustasten 4 und 5) bedient der Browser selbst.
(function () {
  var PERIOD = 7000; // ms, gleich wie die CSS-Animation "shine"
  var offset = -((Date.now() % PERIOD) / 1000) + "s";
  document.querySelectorAll(".shiny").forEach(function (el) {
    el.style.setProperty("--shine-delay", offset);
  });

  document.addEventListener("pointerup", function (e) {
    if (e.button !== 0) return;
    var el = e.target.closest(".btn, .card");
    if (!el || el.classList.contains("off")) return;
    el.classList.add("hit");
    setTimeout(function () { el.classList.remove("hit"); }, 180);
  });
})();
