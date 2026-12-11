# MERIDIAN – Eine Stadt entsteht

Isometrisches Aufbauspiel als Progressive Web App (PWA): reines HTML und JavaScript auf einem Canvas, kein Framework, kein Build-Schritt, kein Server, keine externen Ressourcen. Läuft nach dem ersten Laden über HTTPS vollständig offline. Oberfläche auf Deutsch, iPhone zuerst.

**Spielen:** https://toast-kuchen.github.io/Meridian/ (GitHub Pages, Branch `main`, Ordner Wurzel)
**Version:** 2.0.1 (`VERSION` in `content.js`), Cache `meridian-v23`, Spielstandformat 10.

## Aufbau (flach: Web-Dateien liegen in der Wurzel)

| Pfad | Inhalt |
|---|---|
| Wurzel | die 17 Web-Dateien: `index.html`, `style.css`, `sprites.js`, `content.js`, `systems.js`, `diplo.js`, `game.js`, `manifest.json`, `service-worker.js`, 3 Icons, 5 Klangdateien |
| `tests/` | `run-tests.mjs` (46 Tests: 7 statische, 39 im echten Chrome), `fixtures/stadt-p100.json` (feste Teststadt) |
| `tools/` | `bot.js` und `run-bot.mjs` (Test-Bot), `gallery.html` (Sprite-Galerie), `make_assets.py` (erzeugt Icons und Klänge neu) |
| `docs/` | Spielregeln, Architektur, Datenmodell, Sicherheit, Testberichte als Markdown (Index: [docs/README.md](docs/README.md)) |
| `README.md`, `CHANGELOG.md`, `CLAUDE.md` | Überblick, Änderungsgeschichte und Arbeitsregeln für Claude Code |

Pages kann nur die Wurzel oder `/docs` ausliefern, deshalb bleibt das Layout flach.

## Ausprobieren

```bash
python3 -m http.server 8080     # dann http://localhost:8080 öffnen
```

Auf `localhost` funktioniert der Service Worker auch ohne HTTPS. Für andere Geräte ist HTTPS nötig. `index.html` lässt sich auch per Doppelklick öffnen (`file://`); dann gibt es keinen Offline-Zwischenspeicher.

## Veröffentlichen

GitHub Pages ausliefern lassen: Repo → Settings → Pages → „Deploy from a branch“ → Branch `main`, Ordner „/ (root)“. Jeder gemergte Pull Request nach `main` baut die Seite neu (1–2 Minuten). Es sind keine Server-Einstellungen nötig: Die Content-Security-Policy steckt als `meta`-Tag in `index.html`, der Service Worker holt seine Dateien selbst am HTTP-Cache vorbei.

## Tests

```bash
npm ci                                   # installiert nur puppeteer-core (kein Browser-Download)
CHROME_PATH=/usr/bin/google-chrome npm test
```

Braucht Node.js ≥ 20 und einen installierten Chrome oder Chromium (ohne `CHROME_PATH` werden gängige Pfade probiert). Laufzeit ca. 5 Minuten. Ergebnisse und Screenshots landen in `tests/results/` (nicht im Repo). Der Test-Webserver ahmt statisches Hosting nach: keine Sicherheits-Header, überall `Cache-Control: max-age=600` (wie GitHub Pages).

Einzelne Tests: `MERIDIAN_TEST_ONLY=B33,B16 MERIDIAN_TEST_OUT=/tmp/x npm test` (Tests, die auf B01 aufbauen, brauchen B01 in der Liste).

**Neue Web-Datei hinzufügen:** in `index.html` einbinden (Reihenfolge beachten), in die Liste `F` des Service Workers eintragen, in `WEB` in `tests/run-tests.mjs` ergänzen, Cache-Nummer `V` hochzählen. Test S07 meldet unbekannte Web-Dateien in der Wurzel.

## Test-Bot

```bash
node tools/run-bot.mjs '[{"goal":"klassisch","scn":"fluss","style":"baumeister","diff":1,"nbn":2,"seed":1}]' 2 /tmp/bot.json
```

Der Bot spielt echte Partien im Browser. Die Optionen stehen im Kopfkommentar von `tools/run-bot.mjs`. Partien sind wegen Zeitwerten im Spiel nicht vollständig reproduzierbar. Der Bot ist kein Mensch: Siegquoten zeigen, dass ein Weg zum Ziel existiert, nicht, wie schwer das Spiel für Menschen ist.

## Technische Eckdaten

- **Spielstand:** IndexedDB (Datenbank `meridian`, Store `kv`, Schlüssel `save`, `save2`, `save3`; Format `v: 10`, geladen werden 9 und 10). Pro Gerät, Browser und Adresse, keine Synchronisation (dafür Export/Import als Text oder Datei).
- **Offline:** Service Worker (Cache-First), Cache `meridian-vNN` mit 17 Dateien. Bei jeder Änderung an einer vorgeladenen Datei die Zahl in `service-worker.js` erhöhen, sonst laden installierte Apps die neue Version nicht.
- **Updates:** Das Spiel fragt 4 Sekunden nach dem Start und beim Zurückkehren in den Vordergrund selbst nach einer neuen Version, lädt sie im Hintergrund und zeigt „Neue Version geladen“. Aktiv wird sie beim nächsten Start.
- **Sicherheit:** Content-Security-Policy als `meta`-Tag (nur eigene Skripte, keine fremden Verbindungen), `referrer: no-referrer`.
- **Spiel:** Karte 48×48 Felder in 3×3 Gebieten, 5 Grundrohstoffe plus Zwischenprodukte, 5 Stadtstufen, 8 Siegziele, 0 bis 4 Nachbarn, 3 Speicherplätze.
- **iPhone:** Safari → Teilen → „Zum Home-Bildschirm“. Die installierte App hat einen eigenen Speicher; ein im Safari-Tab begonnener Spielstand erscheint dort nicht (Export/Import nutzen).

## Nicht geprüft

Alle Tests laufen in Chrome (headless). Auf einem echten iPhone mit Safari ist bisher nichts geprüft. Checkliste für den ersten Test:

1. Installieren über „Zum Home-Bildschirm“, App startet im Vollbild, Symbol und Name stimmen.
2. Nach dem ersten Laden Flugmodus einschalten, App neu starten: Spiel läuft.
3. Spiel speichern, App ganz beenden und neu öffnen: Stand ist da.
4. Töne nach der ersten Berührung hörbar; Stummschalter beachten.
5. Nach einem Update (neue Cache-Nummer) erscheint „Neue Version geladen“ und beim nächsten Start gilt die neue Version.
6. Export im Safari-Tab, Import in der installierten App.

Ebenfalls nicht geprüft: Android, Firefox, Spielgefühl und Balance mit Menschen.
