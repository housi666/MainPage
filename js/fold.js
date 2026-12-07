// Housi · V0.5.1.14 · Build 57 · 2026-12-07
// Auf- und Zuklappen der Player und der Plattformen auf der Musikseite. Der Zustand bleibt im Browser gespeichert.
// Zugeklappter Audioplayer spielt weiter, die Überschrift zeigt dann den laufenden Song.
// Zugeklappter Videoplayer stoppt das Video (zurück zum Vorschaubild).
(function () {
  document.querySelectorAll(".fold").forEach(function (btn) {
    var target = document.getElementById(btn.getAttribute("aria-controls"));
    if (!target) return;
    var key = "housi-fold-" + btn.getAttribute("data-fold");

    function set(open, save) {
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      target.hidden = !open;
      if (!open) {
        // Laufendes Video beenden: js/video.js zeigt wieder das Vorschaubild
        if (target.querySelector(".vp-stage iframe")) target.dispatchEvent(new CustomEvent("vp-stop"));
      }
      if (save) { try { localStorage.setItem(key, open ? "1" : "0"); } catch (e) {} }
    }

    var saved = null;
    try { saved = localStorage.getItem(key); } catch (e) {}
    set(saved !== "0", false);
    btn.addEventListener("click", function () {
      set(btn.getAttribute("aria-expanded") !== "true", true);
    });
  });

  // Laufender Song in der zugeklappten Überschrift
  var now = document.querySelector(".fold-now");
  var audio = document.querySelector(".player audio");
  var title = document.querySelector(".pl-title");
  if (now && audio && title) {
    function show() { now.textContent = audio.paused ? "" : "♪ " + title.textContent; }
    ["play", "pause", "ended", "loadedmetadata"].forEach(function (ev) { audio.addEventListener(ev, show); });
  }
})();
