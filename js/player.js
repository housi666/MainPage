// Housi · V0.5.1.10 · Build 53 · 2026-12-05
// Audioplayer der Musikseite: spielt die Songs aus daten/songs.json (Dateien im Ordner musik/).
// Steuerung: Abspielen/Pause, vorheriger/nächster Song, Spulen, Songliste.
// Am Handy erscheinen Titel und Knöpfe auch im Sperrbildschirm (Media Session).
(function () {
  var box = document.querySelector(".player");
  if (!box) return;
  var base = box.getAttribute("data-base") || "";
  window.housiListe(box.getAttribute("data-liste")).then(start);

  function start(liste) {
  var songs = (liste || []).filter(function (s) { return s && s.titel && s.datei; });

  var audio = box.querySelector("audio");
  var titleEl = box.querySelector(".pl-title");
  var subEl = box.querySelector(".pl-sub");
  var coverEl = box.querySelector(".pl-cover");
  var seek = box.querySelector(".pl-seek");
  var timeEl = box.querySelector(".pl-time");
  var durEl = box.querySelector(".pl-dur");
  var playBtn = box.querySelector(".pl-play");
  var prevBtn = box.querySelector(".pl-prev");
  var nextBtn = box.querySelector(".pl-next");
  var list = box.querySelector(".pl-list");
  var volBox = box.querySelector(".pl-vol");
  var vol = box.querySelector(".pl-volume");
  var muteBtn = box.querySelector(".pl-mute");
  var current = -1;
  var coverFallback = box.getAttribute("data-cover") || "";
  var skips = 0; // fehlende Dateien hintereinander überspringen, aber nicht endlos
  var seeking = false;
  var wantPlay = false;

  function fmt(s) {
    if (!isFinite(s) || s < 0) return "–:––";
    s = Math.floor(s);
    return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  }
  function sub(s) {
    return [s.info, s.jahr].filter(Boolean).join(" · ");
  }

  // Keine Songs: Player bleibt sichtbar, Knöpfe sind aus
  if (!songs.length) {
    box.classList.add("empty");
    titleEl.textContent = liste ? "Songs folgen bald" : "Songs konnten nicht geladen werden";
    subEl.textContent = liste ? "Bis dahin: Housi auf den Plattformen unten anhören." : "Bitte die Seite neu laden oder Housi auf den Plattformen unten anhören.";
    [playBtn, prevBtn, nextBtn].forEach(function (b) { b.classList.add("off"); b.disabled = true; });
    seek.disabled = true;
    if (volBox) volBox.hidden = true;
    return;
  }

  // Songliste aufbauen
  songs.forEach(function (s, i) {
    var li = document.createElement("li");
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pl-item";
    var nr = document.createElement("span"); nr.className = "pl-nr"; nr.textContent = i + 1;
    var name = document.createElement("span"); name.className = "pl-name"; name.textContent = s.titel;
    var info = document.createElement("span"); info.className = "pl-meta"; info.textContent = sub(s);
    var len = document.createElement("span"); len.className = "pl-len"; len.textContent = "";
    name.appendChild(info);
    btn.append(nr, name, len);
    btn.addEventListener("click", function () {
      if (i === current) toggle(); else load(i, true);
    });
    li.appendChild(btn);
    list.appendChild(li);
    // Dauer vorab lesen (nur Kopfdaten der Datei)
    var probe = new Audio();
    probe.preload = "metadata";
    var known = false;
    probe.addEventListener("loadedmetadata", function () { known = true; len.textContent = fmt(probe.duration); probe.removeAttribute("src"); probe.load(); });
    probe.addEventListener("error", function () { if (known) return; len.textContent = "fehlt"; li.classList.add("missing"); });
    probe.src = base + s.datei;
  });

  function mark() {
    list.querySelectorAll("li").forEach(function (li, i) {
      li.classList.toggle("now", i === current);
      li.querySelector(".pl-item").setAttribute("aria-current", i === current ? "true" : "false");
    });
  }

  function load(i, play) {
    current = (i + songs.length) % songs.length;
    var s = songs[current];
    audio.src = base + s.datei;
    titleEl.textContent = s.titel;
    subEl.textContent = sub(s) || "Housi";
    if (s.cover) { coverEl.style.backgroundImage = "url(\"" + base + s.cover + "\")"; coverEl.classList.add("has"); }
    else { coverEl.style.backgroundImage = ""; coverEl.classList.remove("has"); }
    seek.value = 0; setFill(0);
    timeEl.textContent = "0:00"; durEl.textContent = "–:––";
    mark();
    if ("mediaSession" in navigator) {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: s.titel,
        artist: "Housi",
        album: s.info || "",
        // Ohne eigenes Cover zeigt der Sperrbildschirm das HG-Logo
        artwork: [{ src: new URL(s.cover ? base + s.cover : coverFallback, location.href).href, sizes: "512x512", type: s.cover && /.jpe?g$/i.test(s.cover) ? "image/jpeg" : "image/png" }]
      });
    }
    wantPlay = !!play;
    if (play) audio.play().catch(function () {});
  }

  function toggle() {
    if (current < 0) { load(0, true); return; }
    if (audio.paused) { wantPlay = true; audio.play().catch(function () {}); } else { wantPlay = false; audio.pause(); }
  }
  function step(d) {
    // Zurück: nach 3 Sekunden zuerst an den Anfang des Songs
    if (d < 0 && audio.currentTime > 3) { audio.currentTime = 0; return; }
    load((current < 0 ? 0 : current) + d, !audio.paused || current < 0);
  }
  var lastPos = 0;
  function msState(s) { if ("mediaSession" in navigator) navigator.mediaSession.playbackState = s; }
  function msPos() {
    lastPos = audio.currentTime;
    if (!("mediaSession" in navigator) || !navigator.mediaSession.setPositionState) return;
    if (!isFinite(audio.duration) || audio.duration <= 0) return;
    try {
      navigator.mediaSession.setPositionState({ duration: audio.duration, playbackRate: audio.playbackRate || 1, position: Math.min(audio.currentTime, audio.duration) });
    } catch (e) {}
  }
  function setFill(p) { seek.style.setProperty("--p", (p * 100) + "%"); }

  playBtn.addEventListener("click", toggle);
  prevBtn.addEventListener("click", function () { step(-1); });
  nextBtn.addEventListener("click", function () { step(1); });

  audio.addEventListener("play", function () { box.classList.add("playing"); playBtn.setAttribute("aria-label", "Pause"); msState("playing"); });
  audio.addEventListener("pause", function () { box.classList.remove("playing"); playBtn.setAttribute("aria-label", "Abspielen"); msState("paused"); });
  audio.addEventListener("loadedmetadata", function () { durEl.textContent = fmt(audio.duration); msPos(); });
  audio.addEventListener("seeked", msPos);
  audio.addEventListener("ratechange", msPos);
  audio.addEventListener("timeupdate", function () {
    if (seeking || !audio.duration) return;
    var p = audio.currentTime / audio.duration;
    seek.value = Math.round(p * 1000); setFill(p);
    timeEl.textContent = fmt(audio.currentTime);
    // Fortschrittsbalken im Sperrbildschirm etwa alle 5 Sekunden nachführen
    if (Math.abs(audio.currentTime - lastPos) > 5) msPos();
  });
  audio.addEventListener("ended", function () {
    if (current < songs.length - 1) load(current + 1, true);
    else { load(0, false); }
  });
  audio.addEventListener("playing", function () { skips = 0; });
  audio.addEventListener("error", function () {
    if (current < 0) return;
    subEl.textContent = "Datei nicht gefunden: " + songs[current].datei;
    box.classList.remove("playing");
    // Lief gerade Musik, geht es mit dem nächsten Song weiter
    if (wantPlay && ++skips < songs.length) setTimeout(function () { load(current + 1, true); }, 1200);
  });

  seek.addEventListener("input", function () {
    seeking = true;
    var p = seek.value / 1000; setFill(p);
    if (audio.duration) timeEl.textContent = fmt(p * audio.duration);
  });
  seek.addEventListener("change", function () {
    if (current < 0) load(0, false);
    if (audio.duration) audio.currentTime = (seek.value / 1000) * audio.duration;
    seeking = false;
  });

  // Lautstärke: Regler und Stumm-Knopf, Einstellung bleibt im Browser gespeichert.
  // iPhone und iPad erlauben keine Lautstärke per Webseite (dort gelten die Geräte-Tasten): Regler wird ausgeblendet.
  if (vol && muteBtn) {
    var saved = parseFloat(localStorage.getItem("housi-volume"));
    var level = isFinite(saved) ? Math.min(1, Math.max(0, saved)) : 0.8;
    var lastLevel = level > 0 ? level : 0.8;
    function applyVol() {
      audio.volume = level;
      vol.value = Math.round(level * 100);
      vol.style.setProperty("--p", (level * 100) + "%");
      volBox.classList.toggle("muted", level === 0);
      volBox.classList.toggle("low", level > 0 && level < 0.5);
      muteBtn.setAttribute("aria-label", level === 0 ? "Ton an" : "Ton aus");
      try { localStorage.setItem("housi-volume", String(level)); } catch (e) {}
    }
    vol.addEventListener("input", function () {
      level = vol.value / 100;
      if (level > 0) lastLevel = level;
      applyVol();
    });
    muteBtn.addEventListener("click", function () {
      level = level > 0 ? 0 : lastLevel;
      applyVol();
    });
    var probeVol = new Audio();
    probeVol.volume = 0.5;
    if (probeVol.volume !== 0.5) volBox.hidden = true;
    applyVol();
  }

  // Hintergrund und Sperrbildschirm (Media Session): Titel, Bild, Fortschritt und Knöpfe.
  // Der Song läuft am gesperrten Handy weiter, auch der Wechsel zum nächsten Song.
  if ("mediaSession" in navigator) {
    var ms = navigator.mediaSession;
    var on = function (name, fn) { try { ms.setActionHandler(name, fn); } catch (e) {} };
    on("play", function () { wantPlay = true; audio.play().catch(function () {}); });
    on("pause", function () { wantPlay = false; audio.pause(); });
    on("stop", function () { wantPlay = false; audio.pause(); audio.currentTime = 0; });
    on("previoustrack", function () { step(-1); });
    on("nexttrack", function () { step(1); });
    on("seekbackward", function (d) { audio.currentTime = Math.max(0, audio.currentTime - ((d && d.seekOffset) || 10)); });
    on("seekforward", function (d) { if (audio.duration) audio.currentTime = Math.min(audio.duration - 0.5, audio.currentTime + ((d && d.seekOffset) || 10)); });
    on("seekto", function (d) {
      if (!d || !isFinite(d.seekTime)) return;
      if (d.fastSeek && "fastSeek" in audio) audio.fastSeek(d.seekTime); else audio.currentTime = d.seekTime;
    });
  }

  // Ersten Song anzeigen, aber nicht automatisch abspielen
  load(0, false);
  }
})();
