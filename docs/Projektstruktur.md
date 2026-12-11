# Projektstruktur

*Dokumentation · Stand 25.11.2026*

> Übernommen aus dem PDF des Pakets 2.0.1 (Stand 25.11.2026); Hinweise dazu in der [Übersicht](README.md).

## 1. Die ZIP-Datei ( )

`Meridian_Web.zip`

Die Dateien liegen direkt im Stammverzeichnis der ZIP-Datei (kein Oberordner).

```text
├── LIESMICH.pdf          Anleitung: ausprobieren, veröffentlichen, installieren,
│                         aktualisieren, Spielstände, Rückfall, Fehlersuche
├── README.md             Kurzinfo für Entwickler
├── SHA256SUMS.txt        Prüfsummen aller Dateien des Pakets
├── site/                 DIE WEBSITE, Version 2.0.1 (17 Dateien, rund 0,5 MB)
│   ├── index.html  style.css  manifest.json  service-worker.js
│   ├── game.js  sprites.js  content.js  systems.js  diplo.js
│   ├── icon-180.png  icon-192.png  icon-512.png
│   └── sound-wind.wav  sound-bird.wav  sound-click.wav  sound-build.wav  sound-bell.wav
├── Original_v1/          Version 1.0 unverändert (Rückfall, mit Prüfsummen)
│   ├── site/             die 14 Dateien der Version 1.0
│   ├── SHA256SUMS.txt
│   └── README.md
├── Dokumentation/        Neu in Version 2.0, Spielmechanik, Diplomatie und Nachbarn,
│                         Architektur, Datenmodell, Offline und Updates,
│                         Sicherheitskonzept, Projektstruktur (PDF), CHANGELOG.md
├── Testberichte/         Testplan, Testergebnisse, Testbot und Balance,
│                         Bekannte Einschränkungen (PDF)
├── tests/                nur für Entwickler
│   ├── run-tests.mjs       46 automatische Tests (7 statische, 39 im echten Chrome)
│   ├── fixtures/           Spielstand der Version 1.0 (Periode 100) für den Migrationstest
│   └── results/            Ergebnisse des letzten Laufs, Bildschirmfotos
├── tools/                nur für Entwickler
│   ├── bot.js              Testbot: spielt selbstständig (Balance-Beobachtungen)
│   ├── run-bot.mjs         startet den Bot in Chrome (Szenario, Ziel, Nachbarn …)
│   ├── gallery.html        Bilderübersicht aller Grafiken (zum Ansehen)
│   ├── make_assets.py      erzeugt Symbole und Klänge neu
│   └── ORIGINAL_README.md  README des Original-Repositories
└── package.json          Testbefehle, Abhängigkeit puppeteer-core
```

Zum Spielen und Veröffentlichen genügt der Ordner `site/`. Es gibt keinen Build-Schritt, keine Bibliothek und keine Konfiguration.

### Abweichungen gegenüber dem Original-Repository (Version 1.0)

| Datei | Änderung |
| --- | --- |
| `site/game.js`, `sprites.js`, `style.css` | **geändert** (Version 2.0); `game.js` ist aus dem Original durch eine festgelegte Liste von Ersetzungen entstanden und lädt die neuen Dateien mit |
| `site/index.html` | **geändert**: bindet die neuen Dateien ein; seit 2.0.1 mit Content-Security-Policy und Referrer-Regel als `meta`-Tag |
| `site/service-worker.js` | **geändert**: 17 Dateien, Cache `meridian-v23`; seit 2.0.1 holt er seine Dateien mit `cache: "reload"` |
| `site/content.js`, `systems.js`, `diplo.js` | **neu** (Inhalte, Zusatzsysteme, Nachbarn und Diplomatie); in `content.js` steht die Versionsnummer 2.0.1 |
| `site/manifest.json`, Symbole, Klänge | **unverändert** (Byte für Byte mit dem Original verglichen) |
| `Original_v1/` | **neu**: die Dateien der Version 1.0, unverändert, mit Prüfsummen |
| `tools/make_assets.py` | Das Skript schrieb in das aktuelle Verzeichnis; jetzt in `site/` (oder einen als Argument angegebenen Ordner). |
| `README.md` des Originals | als `tools/ORIGINAL_README.md` übernommen, ein neues README für das Paket |
| neu | `tests/`, `tools/bot.js`, `tools/run-bot.mjs`, `tools/gallery.html`, `package.json`, `README.md` |

> **Wichtig:** Seit Version 2.0 sind die Spieldateien **nicht mehr bit-identisch** mit dem Original. Maßgeblich für den Vergleich sind die Prüfsummen im Dokument „Testergebnisse".

### Gegenüber dem ersten Paket (2.0.0)

Entfallen sind der Ordner `docker/` (Caddyfile, Compose-Datei, `.env.example`), die Installationsskripte samt Tests, die Anleitungen für Raspberry Pi, Docker, HTTPS im Heimnetz, Synology-NAS, Wiederherstellung und Fehlersuche des Heimservers sowie Backup- und Konfigurationsdokumente. Die Spiellogik ist unverändert; geändert sind `index.html`, `service-worker.js` und die Versionsnummer in `content.js` (siehe „Neu in Version 2.0", Abschnitt 10).

## 2. Wo das Original liegt

Das Spiel stammt aus dem öffentlichen Repository `toast-kuchen/meridian` auf GitHub (veröffentlicht unter https://toast-kuchen.github.io/Meridian/). Letzter bekannter Stand beim Bau des Pakets der Version 1.0: Commit „Add files via upload" vom 25.11.2026. Dieses Paket verändert das Repository nicht und hat dort keine Schreibrechte; **Version 2.0.1 wurde deshalb nicht dorthin hochgeladen**. Die Seite unter https://toast-kuchen.github.io/Meridian/ zeigt weiterhin Version 1.0, bis die Dateien aus `site/` dort hochgeladen werden (LIESMICH, Kapitel 3).
