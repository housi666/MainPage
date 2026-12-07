// Housi · V0.5.1.15 · Build 58 · 2026-12-07
// Lädt eine Liste (daten/songs.json, daten/videos.json) bei jedem Aufruf frisch vom Server,
// am Zwischenspeicher von Browser und GitHub Pages vorbei: neue Songs und Videos sind sofort sichtbar,
// auch wenn die Seite selbst noch aus dem Zwischenspeicher kommt.
window.housiListe = function (url) {
  var frisch = url + (url.indexOf("?") < 0 ? "?" : "&") + "t=" + Date.now();
  return fetch(frisch, { cache: "no-store" })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (d) { return Array.isArray(d) ? d : []; })
    .catch(function () { return null; }); // null = konnte nicht laden
};
