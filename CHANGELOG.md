# Änderungsprotokoll

Alle Änderungen an „Meridian – Eine Stadt entsteht“. Die Cache-Version im Service Worker lautet in Version 2.0.1 `meridian-v23` (2.0.0: `meridian-v22`, Version 1.0: `meridian-v20`).

> Die Einträge zu 2.0.1, 2.0.0 und 1.0.0 stammen aus den früheren Paketen (ZIP, teils mit Heimserver: Docker, Caddy, Installationsskripte, NAS-Sicherung). Diese Teile gehören nicht zum Repository. Pfade wie `site/` in diesen Einträgen sind historisch: Im Repository liegen die Web-Dateien in der Wurzel.

## Repository – 11.12.2026 – Umstellung auf GitHub und Claude Code

Spiellogik und Web-Dateien bleiben unverändert.

- `main` ist der Standard-Branch, GitHub Pages veröffentlicht `main` (Ordner Wurzel). Das Layout bleibt flach, weil Pages nur die Wurzel oder `/docs` ausliefern kann.
- Pull Request #2 brachte Version 2.0.0 (Branch `v2`) nach `main`, Pull Request #3 die Version 2.0.1 (nur `content.js`, `index.html`, `service-worker.js`).
- Neu im Repository: `tests/` (46 Tests, feste Teststadt), `tools/` (Test-Bot, Sprite-Galerie, `make_assets.py`), `package.json` mit Lockdatei, `README.md`, `CHANGELOG.md`, `CLAUDE.md`, `.gitignore`, `.nojekyll`.
- `tests/run-tests.mjs` für das flache Layout angepasst: Die Liste `WEB` nennt die 17 Web-Dateien, Test S07 meldet unbekannte Web-Dateien in der Wurzel. Test S05 prüft nur noch die Web-Dateien (nicht `package-lock.json`).
- `make_assets.py` liegt jetzt in `tools/` und schreibt standardmäßig in die Wurzel; veralteter Kommentar zu `assets/audio/` entfernt.
- Nicht im Repository: PDF-Dokumente und ZIP des früheren Pakets, Screenshots und Ergebnisdateien der Testläufe.

### Dokumentation als Markdown (11.12.2026)

- Die 13 PDF-Dokumente des Pakets (Neu in Version 2.0, Spielmechanik, Diplomatie und Nachbarn, Architektur, Datenmodell, Offline und Updates, Sicherheitskonzept, Projektstruktur, Anleitung, Testplan, Testergebnisse, Testbot und Balance, Bekannte Einschränkungen) liegen jetzt als Markdown in `docs/`, mit Index in `docs/README.md`.
- Der Text wurde maschinell aus den PDFs umgewandelt und gegen den PDF-Text geprüft (Zeichenbilanz je Dokument). Inhaltlich unverändert; Abbildungen entfallen, nur ihre Unterschriften bleiben. Verweise auf das frühere Paket (`site/`, ZIP, Docker) sind unverändert übernommen und in `docs/README.md` erklärt.

## 2.0.1 – 25.11.2026 – Web-Fassung ohne Docker

Auf Wunsch des Besitzers („Keine Docker-Variante, sondern komplett web-based"): ein einziges Paket mit der Website, ohne Heimserver. **Die Spiellogik ist unverändert.**

### Geändert an der Website (`site/`)

- **`index.html`:** Die **Content-Security-Policy** steht jetzt als `meta`-Tag in der Seite (vorher lieferte sie die Caddy-Konfiguration als Header); dazu `meta referrer: no-referrer`. Auf Hostings ohne eigene Header (GitHub Pages) wäre der Schutz sonst weggefallen.
- **`service-worker.js`:** Cache-Version `meridian-v23`; der Service Worker holt seine Dateien beim Installieren mit `cache: "reload"` am HTTP-Cache vorbei. In einem Test mit `Cache-Control: max-age=600` (wie bei GitHub Pages) landete ohne diese Vorkehrung die **alte** Datei im neuen Zwischenspeicher (Test B38, Gegenprobe). Das Caddyfile hatte das bisher durch eigene Cache-Header verhindert.
- **`content.js`:** Versionsnummer `2.0.1` (im Menü sichtbar).

### Geändert am Paket

- **Eine ZIP-Datei** `Meridian_Web.zip` mit `site/`, `Original_v1/`, Dokumentation, Testberichten, Prüfsummen, Tests und Testbot; Anleitung `LIESMICH.pdf` für Veröffentlichung auf GitHub Pages oder anderem Webspace, Installation als App, Update, Spielstände und Rückfall.
- **Entfallen:** `docker/` (Caddyfile, Compose-Datei, `.env.example`), alle Installations-, Backup-, Wiederherstellungs- und Diagnoseskripte mit ihren 24 Tests, die Anleitungen für Raspberry Pi, Docker, HTTPS im Heimnetz, Synology-NAS, Wiederherstellung und Heimserver-Fehlersuche sowie Backupkonzept und Konfigurationshinweise.
- **Tests:** 46 statt 43: S06 und S07 prüfen jetzt das Sicherheits-`meta`-Tag und den Dateiumfang (vorher Caddyfile und Compose-Datei); neu B37 (Content-Security-Policy ohne Server-Header, auch bei einem präparierten Import), B38 (Update bei 10 Minuten HTTP-Cache, mit Gegenprobe) und B39 (Start per Doppelklick aus dem Dateisystem). Der Testserver ahmt jetzt statisches Hosting nach (keine Sicherheits-Header, `max-age=600`).
- **Test B26 stabilisiert:** Der Test (Krieg, Tribut, Rückerstattung) konnte in etwa 4 % der Läufe ohne Spielfehler rot werden, weil das zufällige Ereignis „Koalition“ (3 % je Periode) die Beziehung um 12 senkte. Der Test hält den Zufall in dieser Periode jetzt fest (500 Wiederholungen ohne Fehlschlag). Der Zufallsanteil bestand schon im Test von 2.0.0. Die Spieldateien sind davon nicht betroffen.
- **Dokumente:** „Sicherheitskonzept", „Offline und Updates", „Architektur", „Projektstruktur", „Datenmodell", „Testplan", „Testergebnisse", „Bekannte Einschränkungen" und „Neu in Version 2.0" auf den Web-Betrieb umgestellt; der Abnahmetest hat neue Nummern (A01 bis A15).

### Nicht geprüft

- Das echte GitHub Pages und andere Anbieter, iPhone/Safari, Android, Firefox, Installation als App, Update und Rückweg auf echten Geräten, Spielgefühl und Balance mit Menschen. Dass GitHub Pages `max-age=600` sendet, stammt aus öffentlichen Auskünften; die Header der echten Seite habe ich nicht abgefragt.
- Das Original-Repository auf GitHub wurde **nicht** aktualisiert; die Seite zeigt weiterhin Version 1.0, bis die Dateien aus `site/` dort hochgeladen werden.
- Die Bot-Reihe (42 Partien) stammt aus Version 2.0.0; die Spiellogik ist seitdem unverändert, die Reihe wurde aber nicht wiederholt.


## 2.0.0 – 25.11.2026 – Ausbau des Spiels, Nachbarn, Original als Rückfall

> Wichtig: Die Spieldateien in `site/` sind in Version 2.0 **nicht mehr bit-identisch** mit dem Original aus dem Repository `toast-kuchen/meridian`. Das Original liegt unverändert in `Original_v1/` (mit Prüfsummen). Nur `manifest.json`, die Symbole und die Klänge sind noch mit dem Original identisch.

### Neu im Spiel

- **Technologiebaum:** 12 Technologien in drei Zweigen (Landwirtschaft, Handwerk, Gemeinwesen); neue Ware **Wissen**.
- **Wirtschaft:** 5 neue Waren (Erz, Eisen, Wolle, Tuch, Bier) und vier Produktionsketten; Marktpreise auch für die neuen Waren; Handelsaufträge über Kontor und Hafen.
- **Stufen und Ziele:** zwei weitere Stadtstufen (Residenzstadt, Metropole); 8 Siegziele; 27 Meilensteine; 4 Szenarien (Zufallsland, Flusstal, Bergland, Küstenland); 3 Schwierigkeitsstufen.
- **Jahreszeiten, Ereignisse, Chronik:** 4 Jahreszeiten zu je 3 Perioden; 24 Zufallsereignisse (12 mit Entscheidung), 3 Ereignisketten; Chronik.
- **22 neue Gebäude** (u. a. Erzmine, Schmelze, Weberei, Brauerei, Schule, Bibliothek, Universität, Kathedrale, Kaserne, Burg, Handelskontor, Hafen, Münzprägerei, Mietshaus) in 7 Reitern der Bauleiste.
- **Nachbarn mit militärischen Konflikten und dynamischen Bündnissen:** 0 bis 4 Computersiedlungen mit fünf Charakteren; Beziehungen, Handelsabkommen, Nichtangriffspakte, Bündnisse, Tribut, Krieg, Frieden, Unterwerfung; **Rückabwicklung** (Widerruf mit Erstattung, Kündigung mit Folgen, Rückerstattung von Tribut); Nachbarn verbünden und bekriegen sich auch untereinander. Zahl, Charakter und Stärke sind beim Neuen Spiel einstellbar.
- **Speichern:** 3 Speicherplätze; Export und Import als Datei oder Text; Spielstandformat 10 (Version 1.0: Format 9, wird beim Laden migriert).
- **Weiteres:** erweiterte Statistik und überarbeitete Spielanleitung (beide gab es schon in Version 1.0), Grafikstufe „Standard/Hoch" mit Tag-Nacht-Wechsel und fallenden Blättern, Blüten oder Schnee in „Hoch".
- **Grafik:** 123 statt 35 Grafiken, detailliertere Gebäude, Winterfassungen, Bewohner, Tiere, Bäume je Jahreszeit.
- **Update-Erkennung:** Das Spiel fragt 4 Sekunden nach dem Start und beim Sichtbarwerden selbst nach einer neuen Version und zeigt „Neue Version geladen".

### Behobene Fehler der Version 1.0

- F01: Die Einwohnerzahl konnte nach einem verlorenen Überfall auf 0 fallen; sie bleibt jetzt mindestens 2.
- F02: Bei gleichzeitigem Hunger und Aufstand wurde „Aufstand" statt „Hungersnot" angezeigt.
- E01: Es gibt jetzt Export und Import von Spielständen.

### Geändert am Paket

- **Korrektur:** Der in README und Anleitung 03 genannte Befehl zur Prüfsummenkontrolle (`cd 07_Pruefsummen && sha256sum -c …`) funktionierte in Version 1.0 nicht, weil die Liste Pfade ab dem Paketordner enthält. Richtig ist `sha256sum -c 07_Pruefsummen/SHA256SUMS.txt` im Paketordner; beides ist jetzt so dokumentiert.
- `site/` enthält 17 Dateien (neu: `content.js`, `systems.js`, `diplo.js`); der Service Worker legt alle im Zwischenspeicher `meridian-v22` ab.
- **Skripte:** `lib/common.sh` (Paketprüfung) und `diagnose.sh` kennen die drei neuen Dateien; `update.sh` warnt bei einem Downgrade jetzt, dass Version 1.0 Spielstände der Version 2.0 nicht lesen kann und Platz 1 überschreibt, und verweist auf den Export. Die anderen Skripte sind unverändert.
- **Tests:** 43 automatische Tests für das Spiel (7 statische, 36 im Browser; Version 1.0: 21) und 24 für die Skripte; der Skripttest liest die Cache-Version aus dem Paket und ist nicht mehr an eine feste Nummer gebunden.
- **Testbot** (`tools/bot.js`, `tools/run-bot.mjs`) und Dokumente „Testbot und Balance", „Diplomatie und Nachbarn", „Neu in Version 2.0"; die Dokumente Spielmechanik und Testberichte wurden neu aus dem Spielcode und den Testläufen erzeugt.
- **Rückfall:** `Original_v1/` mit den Dateien der Version 1.0, Prüfsummen und Anleitung.

### Nicht geprüft

- iPhone/Safari, Raspberry Pi, Docker-Dienst, Caddy/HTTPS, Synology-NAS, Update auf echten Geräten, Rückweg auf Version 1.0 auf einem Gerät, Spielgefühl und Balance mit Menschen (siehe Testergebnisse und Bekannte Einschränkungen).
- Das Original-Repository auf GitHub wurde **nicht** aktualisiert; die Seite https://toast-kuchen.github.io/Meridian/ zeigt weiterhin Version 1.0, bis die Dateien dort hochgeladen werden.

## 1.0.0 – 25.11.2026 – erstes Gesamtpaket

### Neu

- **Hosting auf dem Heimserver:** Docker-Compose-Konfiguration mit Caddy, HTTPS über eine lokale Zertifizierungsstelle, Zugriff nur aus privaten Netzen (sonst 403), strenge Content-Security-Policy, Sicherheitsköpfe, Gesundheitsprüfung.
- **Skripte:** `install.sh`, `update.sh`, `backup.sh`, `restore.sh`, `diagnose.sh`, `uninstall.sh`, `setup_storage.sh`, `serve_ca.sh` und gemeinsame Funktionen. Installation, Wiederherstellung und Entfernen mit ausdrücklichen Bestätigungen; Backup mit Prüfsummen, Aufbewahrung, optionaler AES-256-Verschlüsselung und optionaler Übertragung auf ein Synology-NAS (SMB) mit Nachholen bei Ausfall.
- **Update mit Rückweg:** Backup vor dem Update, Rückbau bei Fehlern, Warnung bei unveränderter Cache-Version und bei Downgrade.
- **Dokumentation (PDF, deutsch):** 9 Anleitungen, 7 Konzept- und Referenzdokumente, 3 Testberichte, Konfigurationshinweise.
- **Tests:** 21 automatische Browser- und Prüftests für das Spiel (`tests/run-tests.mjs`) und 24 Tests für die Skripte (`tests/test-scripts.sh`).

### Geändert gegenüber dem Original-Repository

- `tools/make_assets.py` schreibt in `site/` bzw. den angegebenen Ordner statt in das aktuelle Verzeichnis.

### Unverändert

- Alle Dateien in `site/` (Spiel, Grafiken, Klänge, Manifest, Service Worker). *(Gilt nur für Version 1.0 des Pakets.)*

### Bekannte Auffälligkeiten (in Version 2.0 behoben bzw. dokumentiert)

- F01: Nach einem verlorenen Überfall mit lauter beschädigten Wohnhäusern fällt die Einwohnerzahl auf 0. *(behoben in 2.0)*
- F02: Bei gleichzeitigem Hunger und Aufstand wird als Niederlagengrund „Aufstand" angezeigt. *(behoben in 2.0)*
- Kein Export/Import von Spielständen. *(behoben in 2.0)*

### Nicht geprüft

- Caddy, HTTPS-Kette und Docker wurden in der Entwicklungsumgebung nicht ausgeführt; kein Test auf echtem Raspberry Pi, iPhone oder Synology-NAS (siehe Testergebnisse).
