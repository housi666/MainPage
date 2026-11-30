<!-- Housi · V0.3.1.3 · Build 37 · 2026-11-30 -->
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
- `js/songs.js`: Songliste des Players (Titel, Datei, Jahr, Cover)
- `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`: Browser-Icon
- `fonts/`: Schriften (siehe unten)
- `bilder/`: Anzeigebilder der Kategorien und App-Karten
- `bilder/logos/`: Logos der Plattformen von Simple Icons (CC0), siehe `QUELLE.txt`
- `screenshots/`: Bilder der Apps, Dateiname wie die Seite (z. B. `stagemate.png`)
- `musik/`: MP3-Dateien (und Cover) für den Audioplayer
- Nach jedem Update in allen Seiten `?v=` bei `style.css` und `js/*.js` auf die neue Version setzen, sonst laden Browser bis zu 10 Minuten die alten Dateien (GitHub Pages Cache)
- `Changelog.txt`, `RoadMap.txt`: Versionen und Fahrplan

Die Seite ist rein statisch und braucht keinen Build. Zum Anschauen `index.html` im Browser öffnen.

## Schriften

- Logo-Schrift: Hypik von Matt Cole Wilson, https://mattcolewilson.com/resources (Lizenz: `fonts/Hypik-Readme.txt`)
- Textschrift: Inter von The Inter Project Authors, https://github.com/rsms/inter (SIL Open Font License 1.1, `fonts/Inter-LICENSE.txt`)

## Support

Instagram und TikTok: housi_666
