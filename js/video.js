// Housi · V0.5.1.12 · Build 55 · 2026-12-05
// Videoplayer der Musikseite: zeigt die Lyricvideos aus daten/videos.json.
// Datenschutz: Bis zum Klick auf Abspielen lädt die Seite nichts von YouTube (Vorschaubilder liegen lokal),
// danach über youtube-nocookie.com.
(function () {
  var box = document.querySelector(".vplayer");
  if (!box) return;
  var imgBase = box.getAttribute("data-bilder") || "";
  window.housiListe(box.getAttribute("data-liste")).then(start);

  function start(liste) {
  var videos = (liste || []).filter(function (v) { return v && v.id && v.titel; });
  var stage = box.querySelector(".vp-stage");
  var titleEl = box.querySelector(".vp-title");
  var subEl = box.querySelector(".vp-sub");
  var list = box.querySelector(".vp-list");
  var current = 0;

  if (!videos.length) { box.hidden = true; return; }

  function poster(i) {
    var v = videos[i];
    stage.innerHTML = "";
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "vp-poster";
    btn.setAttribute("aria-label", v.titel + " abspielen");
    if (v.bild) btn.style.backgroundImage = "url(\"" + imgBase + v.bild + "\")";
    var play = document.createElement("span");
    play.className = "btn shiny vp-play";
    play.innerHTML = "<span><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M7 4v16l13-8z\"/></svg></span>";
    btn.appendChild(play);
    btn.addEventListener("click", function () { start(i); });
    stage.appendChild(btn);
  }

  function start(i) {
    var v = videos[i];
    // Laufenden Song im Audioplayer anhalten
    var a = document.querySelector(".player audio");
    if (a && !a.paused) a.pause();
    var f = document.createElement("iframe");
    f.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(v.id) + "?autoplay=1&rel=0&modestbranding=1";
    f.title = "Housi – " + v.titel + " (Lyricvideo)";
    f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    f.allowFullscreen = true;
    f.referrerPolicy = "strict-origin-when-cross-origin";
    stage.innerHTML = "";
    stage.appendChild(f);
  }

  function select(i, play) {
    current = i;
    titleEl.textContent = videos[i].titel;
    subEl.textContent = ["Lyricvideo", videos[i].datum].filter(Boolean).join(" · ");
    list.querySelectorAll("li").forEach(function (li, k) {
      li.classList.toggle("now", k === i);
      li.querySelector("button").setAttribute("aria-current", k === i ? "true" : "false");
    });
    if (play) start(i); else poster(i);
  }

  videos.forEach(function (v, i) {
    var li = document.createElement("li");
    var b = document.createElement("button");
    b.type = "button";
    b.className = "vp-item";
    var th = document.createElement("span");
    th.className = "vp-thumb";
    if (v.bild) th.style.backgroundImage = "url(\"" + imgBase + v.bild + "\")";
    var name = document.createElement("span");
    name.className = "vp-name";
    name.textContent = v.titel;
    var meta = document.createElement("span");
    meta.className = "vp-meta";
    meta.textContent = v.datum || "";
    name.appendChild(meta);
    b.append(th, name);
    b.addEventListener("click", function () { select(i, true); });
    li.appendChild(b);
    list.appendChild(li);
  });

  // Spielt ein Song im Audioplayer, wird das laufende Video wieder zum Vorschaubild (sonst laufen beide)
  var audio = document.querySelector(".player audio");
  if (audio) audio.addEventListener("play", function () {
    if (stage.querySelector("iframe")) poster(current);
  });

  // Zuklappen (js/fold.js) beendet das Video
  box.addEventListener("vp-stop", function () { poster(current); });

  select(0, false);
  }
})();
