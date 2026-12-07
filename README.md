<!-- Housi · V0.5.1.15 · Build 58 · 2026-12-07 -->
# Housi

Die Webseite von Housi: Musik und eigene Tools aus der Schweiz. Die Startseite zeigt alle Apps und Plugins, jede App hat eine eigene Seite mit Beschreibung und Download.

Made by Housi · Coded with Claude

## Aufbau

- `index.html`: Startseite mit den Kategorien
- `kategorien/`: eine Seite pro Kategorie (DAW-Plugins, Band-Apps, Andere Software, Musik, Socials)
- `apps/`: eine Seite pro App
- `style.css`: Gestaltung, Hell- und Dunkelmodus
- `js/shine.js`: Glanz der Knöpfe und Klick-Rückmeldung
- `js/player.js`: Audioplayer der Musikseite
- `js/liste.js`: lädt Song- und Videoliste bei jedem Aufruf frisch (am Zwischenspeicher vorbei)
- `js/video.js`: Videoplayer der Musikseite (lädt YouTube erst nach Klick)
- `js/fold.js`: Auf- und Zuklappen der Player, Zustand bleibt im Browser gespeichert
- `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`: Browser-Icon
- `fonts/`: Schriften (siehe unten)
- `bilder/`: Anzeigebilder der Kategorien und App-Karten
- `bilder/logos/`: Logos der Plattformen von Simple Icons (CC0), siehe `QUELLE.txt`
- `bilder/videos/`: Vorschaubilder der Lyricvideos (lokal, damit vor dem Klick nichts von YouTube lädt)
- `bilder/cover-housi.png`: HG-Logo als Bild im Sperrbildschirm, wenn ein Song kein eigenes Cover hat
- `bilder/vorschau/`: Linkvorschau beim Teilen (Open Graph, 1200×630 JPG). `housi.jpg` für alle Seiten ohne eigenes Bild; die App-Bilder sind aus den Anzeigebildern zugeschnitten. Neue Seite: die `og:`-Zeilen einer bestehenden Seite kopieren und Titel, Text, Adresse und Bild anpassen
- `screenshots/`: Bilder der Apps, Dateiname wie die Seite (z. B. `stagemate.png`)
- `musik/`: MP3-Dateien (und Cover) für den Audioplayer
- `daten/songs.json`: Songliste des Players. Pro Song `titel` und `datei` (Pflicht), dazu `jahr`, `info`, `cover` (freiwillig). Reihenfolge = Reihenfolge im Player
- `daten/videos.json`: Lyricvideos. Pro Video `titel`, `id` (YouTube-ID), `bild` (Vorschaubild in `bilder/videos/`), `datum`
- Nach jedem Update in allen Seiten `?v=` bei `style.css` und `js/*.js` auf die neue Version setzen, sonst laden Browser bis zu 10 Minuten die alten Dateien (GitHub Pages Cache)
- `Changelog.txt`, `RoadMap.txt`: Versionen und Fahrplan

Die Seite ist rein statisch und braucht keinen Build. Zum Anschauen `index.html` im Browser öffnen.

## Versionsarchive (Abweichung von E15, Freigabe Housi 30.11.2026)

Speicher sparen: Statt jeder Version bleiben nur die **letzten 3 Archive** `Housi-Vx.x.x.x.zip` im Projektordner.

- Beim Bau einer neuen Version das Archiv mit `git archive` aus dem Commit erstellen, ohne `musik/` (die MP3s liegen in Git, die Originale als WAV in `Songs/`), z. B. `git archive --format=zip -o Housi-V0.3.1.4.zip HEAD -- . ":!musik"`
- Danach das älteste Archiv in den Papierkorb verschieben, sodass 3 übrig bleiben
- Ältere Versionen lassen sich jederzeit aus dem Git-Verlauf auf GitHub zurückholen

## Schriften

- Logo-Schrift: Hypik von Matt Cole Wilson, https://mattcolewilson.com/resources (Lizenz: `fonts/Hypik-Readme.txt`)
- Textschrift: Inter von The Inter Project Authors, https://github.com/rsms/inter (SIL Open Font License 1.1, `fonts/Inter-LICENSE.txt`)

## Support

Instagram und TikTok: housi_666
