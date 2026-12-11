# CLAUDE.md – MERIDIAN – Eine Stadt entsteht

Isometrisches Stadtaufbauspiel als installierbare Web-App (PWA), iPhone-first, offline lauffähig, deutsche Oberfläche.
Live: https://toast-kuchen.github.io/Meridian/ (GitHub Pages aus `main`, Ordner Wurzel; öffentliches Repo – keine Geheimnisse committen).
Version 2.0.1 (`VERSION` in `content.js`), Cache `meridian-v23`, Spielstandformat 10.

## Branches

- `main` ist der Standard-Branch und der aktuelle Stand. GitHub Pages veröffentlicht `main`, jeder Merge baut die Live-Seite neu.
- Neue Arbeit immer auf einem eigenen Branch von `main` (z. B. `claude/<thema>`), Änderungen per Pull Request. Nie direkt auf `main` committen oder pushen.
- Erledigte Branches nach dem Merge löschen (das macht der Nutzer auf GitHub, der Proxy der Cloud-Umgebung erlaubt kein Löschen über die API).

## Technik

- Reines Vanilla-JS, kein Framework, kein Build-Schritt, keine Module. Alles liegt als globale Variablen in klassischen `<script>`-Tags.
- **Ladereihenfolge** in `index.html`: `sprites.js` → `content.js` → `systems.js` → `diplo.js` → `game.js`. Nicht vertauschen.
- `content.js` (nur Daten, keine Logik): Rohstoffe, Gebäude, Technologien, Jahreszeiten, Ziele, Meilensteine, Szenarien, fünf Stadtstufen (Siedlung bis Metropole).
- `systems.js` (Objekt `Sys`): Jahreszeiten, Forschung, Wirtschaft, Aufträge, Ereignisse, Meilensteine, Chronik, Speicherplätze mit Export/Import. `Sys.auto = true` ist ein Testmodus (Entscheidungen automatisch, Dialoge übersprungen).
- `diplo.js` (Objekt `Dip`): Nachbarsiedlungen mit Charakter, Beziehungen, Verträge, Bündnisse, Krieg und Rückabwicklung.
- `game.js`: Spielzustand `S`, Karte 48×48 Felder, Rundenlogik `step`, Rendering auf einem `<canvas id="c">` (2D), Eingabe über Pointer-Events. Die Spiellogik greift zur Laufzeit auf Globale (`S`, `B`, `R`, …) aus den anderen Dateien zu.
- `sprites.js`: SVG-Sprites, einmal in Offscreen-Canvases gerastert. Ton: Web Audio plus `sound-*.wav`.

## Dateien

Das Layout ist **flach** (so beschlossen, weil Pages nur Wurzel oder `/docs` ausliefert). Die 17 Web-Dateien liegen in der Wurzel:

- Code: `index.html`, `style.css`, `sprites.js`, `content.js`, `systems.js`, `diplo.js`, `game.js`, `manifest.json`, `service-worker.js`
- Assets: `icon-180/192/512.png`, `sound-{wind,bird,click,build,bell}.wav`

Daneben: `tests/` (`run-tests.mjs`, `fixtures/stadt-p100.json`), `tools/` (`bot.js`, `run-bot.mjs`, `gallery.html`, `make_assets.py`), `docs/` (Spielregeln, Architektur, Datenmodell, Sicherheit, Testberichte als Markdown, Index in `docs/README.md`), `package.json`, `package-lock.json`, `README.md`, `CHANGELOG.md`, `.gitignore`, `.nojekyll`.

`tools/make_assets.py` erzeugt Icons und Klänge neu (Zufallsrauschen) und überschreibt die vorhandenen Dateien. Nur ausführen, wenn Assets bewusst neu erzeugt werden sollen.

## Starten und prüfen

- Lokal: `python3 -m http.server 8080` im Repo-Ordner (oder `npm run serve`), dann http://localhost:8080
- Schnelle Syntaxprüfung: `for f in sprites content systems diplo game service-worker; do node --check $f.js || exit 1; done`
- Tests: `npm ci`, dann `CHROME_PATH=/usr/bin/google-chrome npm test`. 46 Tests (7 statische, 39 im echten Chrome), ca. 5 Minuten, Ausgabe in `tests/results/` (nicht im Repo). In der Cloud-Umgebung liegt Chrome unter `/usr/bin/google-chrome`.
- Einzelne Tests: `MERIDIAN_TEST_ONLY=B33,B16 MERIDIAN_TEST_OUT=/tmp/x npm test` (Tests, die auf B01 aufbauen, brauchen B01 in der Liste).
- Test-Bot: `node tools/run-bot.mjs '[{"goal":"klassisch"}]' 2 /tmp/bot.json` (Optionen im Kopfkommentar).
- Vor jedem Pull Request mindestens die Syntaxprüfung; bei Änderungen an Spiel, `index.html` oder Service Worker die ganze Testreihe.
- Offline-Test nur im Browser: einmal online laden, Flugmodus, App starten. iPhone: Safari → Teilen → Zum Home-Bildschirm. Der Service Worker braucht HTTPS (localhost ausgenommen).

## Regeln, die leicht übersehen werden

1. **Service Worker:** Ändert sich irgendeine vorgeladene Datei, die Cache-Nummer `V` (aktuell `meridian-v23`) in `service-worker.js` hochzählen, sonst sehen Spieler alte Dateien. Der Service Worker lädt mit `cache:'reload'`, das nicht entfernen (sonst landen bei Hosting mit `max-age` alte Dateien im neuen Cache, Test B38).
2. **Neue Web-Datei:** in `index.html` einbinden (Reihenfolge!), in die Liste `F` des Service Workers eintragen **und** in `WEB` in `tests/run-tests.mjs` ergänzen. Test S07 meldet unbekannte Web-Dateien in der Wurzel.
3. **Version:** `VERSION` in `content.js`, `version` in `package.json`, Cache-Nummer, README und CHANGELOG zusammen anpassen.
4. **Spielstand:** IndexedDB, Datenbank `meridian`, Store `kv`. Plätze: Schlüssel `save` (Platz 1), `save2`, `save3` über `Sys.slotKey`. Format `{v:10, S, opt}`; geladen werden `v` 9 und 10 (Migration über `Sys.migrate`). Ändert sich die Struktur von `S`, das Format erhöhen und Migration ergänzen. Die Zahl steht an mehreren Stellen (`game.js`: drei Schreibstellen und zwei Prüfungen beim Laden; `systems.js`: Export und Speichern); alle gemeinsam anpassen und Test B29 (Migration) erweitern.
5. **Sicherheit:** Die Content-Security-Policy steht als `meta`-Tag in `index.html` (nur eigene Quellen, kein `eval`, keine Inline-Skripte). Keine externen Skripte, Schriften oder Verbindungen einbauen (Tests S05, S06, B37).
6. **Deutsche Texte:** Alle sichtbaren Texte bleiben Deutsch.
7. **Kein Build-Werkzeug:** Bundler, Transpiler oder Frameworks nicht ohne Absprache einführen. `package.json` dient nur den Tests.
8. **Handy zuerst:** Bedienelemente mindestens 44 px, Safe-Area-Abstände beachten (`env(safe-area-inset-*)`), Touch-Bedienung erhalten.

## Arbeitsweise

- Eigener Branch, kleine Commits mit kurzer deutscher Beschreibung, Änderungen per Pull Request. Der Nutzer mergt selbst.
- Dokumentation gehört als Markdown ins Repo (README, CHANGELOG, `docs/`), nicht als PDF oder ZIP. Ändert sich Spielverhalten, Spielstandformat, Service Worker oder Sicherheit, das passende Dokument in `docs/` mitpflegen (Spielregeln: `docs/Spielmechanik.md`, Spielstand: `docs/Datenmodell.md`, Offline und Updates: `docs/Offline_und_Updates.md`, Sicherheit: `docs/Sicherheitskonzept.md`).
- Ehrlich berichten, was getestet wurde und was nicht. Bisher alles nur in Chrome (headless); kein echtes iPhone, keine Safari-Prüfung (Checkliste in der README).
- Der Nutzer schreibt knappe deutsche Anweisungen und erwartet selbständige Ausführung. Bei größeren Vorhaben erst Optionen vorschlagen und auf das Startsignal warten.

## Offen

- Die Dokumente in `docs/` sind aus den PDFs des Pakets 2.0.1 (Stand 25.11.2026) übernommen. Sie enthalten noch Verweise auf das frühere Paket (`site/`, ZIP, `LIESMICH.pdf`, Docker); die Hinweise stehen in `docs/README.md`. Bei Gelegenheit bereinigen, Abbildungen entfallen.
- Echter Test auf iPhone/Safari fehlt.
- Nicht benötigt (Nutzerentscheidung): Docker-Variante, Kartendrehung.
