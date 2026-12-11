# Architektur

*Dokumentation · Stand 25.11.2026*

> Übernommen aus dem PDF des Pakets 2.0.1 (Stand 25.11.2026); Hinweise dazu in der [Übersicht](README.md).

Dieses Dokument beschreibt, wie Meridian aufgebaut ist und wie die Teile zusammenspielen. Es richtet sich an Personen, die den Betrieb verstehen oder später erweitern möchten.

## 1. Überblick

Meridian – „Eine Stadt entsteht" ist ein **Aufbauspiel in Isometrie-Ansicht**, das vollständig im Browser läuft. Es besteht aus einer statischen Webseite ohne Server-Logik: kein Backend, keine Datenbank, kein Benutzerkonto, keine Synchronisierung. Alle Berechnungen, die Darstellung und das Speichern des Spielstands geschehen auf dem Gerät. Die **Nachbarn** der Version 2.0 sind keine Mitspieler im Netz, sondern Computergegner, die im selben Spielcode auf dem Gerät berechnet werden.

```text
 Gerät (iPhone, Android, PC, ...)                 Webhosting (nur Dateien)
+--------------------------------+   HTTPS      +---------------------------+
| Browser / installierte PWA     | <----------> | GitHub Pages              |
|  - index.html, 5 Skripte,      |              | (toast-kuchen.github.io)  |
|    style.css                   |              |  oder beliebiger Webspace |
|  - Service Worker (Offline)    |              |  oder lokaler Webserver   |
|  - IndexedDB (Spielstand)      |              |  liefert nur die 17       |
+--------------------------------+              |  Dateien aus site/        |
                                                +---------------------------+
Zum Ausprobieren genügt auch: index.html per Doppelklick öffnen
(ohne Webserver; dann ohne Offline-Zwischenspeicher).
```

## 2. Bestandteile

| Teil | Aufgabe | Technik |
| --- | --- | --- |
| Spiel (`site/`) | Spielregeln, Darstellung, Eingabe, Ton, Speichern | HTML, CSS, JavaScript ohne Bibliotheken; Canvas 2D |
| Service Worker | Offline-Betrieb: legt alle 17 Dateien im Zwischenspeicher ab | `service-worker.js`, „Cache First" |
| Hosting | liefert die Dateien aus (HTTPS nötig für Offline-Betrieb und Installation) | GitHub Pages oder beliebiger Webspace; keine eigene Server-Software |
| Tests | Prüfung des Spiels im Browser (46 Tests: 7 statische, 39 im echten Chrome) | Node + puppeteer-core (Chrome); nur für Entwickler, nicht zum Spielen nötig |
| Testbot | spielt das Spiel selbstständig, um Abläufe und Gleichgewicht zu beobachten (nicht Teil des Spiels) | `tools/bot.js`, `tools/run-bot.mjs` |

## 3. Das Spiel

### 3.1 Dateien

| Datei | Inhalt |
| --- | --- |
| `index.html` | Gerüst: Zeichenfläche (Canvas), Kopfzeile, Leiste, Dialog; bindet die fünf Skripte in fester Reihenfolge ein. Kein Inline-Skript, deshalb ist eine strenge Content-Security-Policy möglich; sie steht als `meta`-Tag direkt in der Seite (ab Version 2.0.1), weil Hostings wie GitHub Pages keine eigenen Header erlauben. |
| `sprites.js` | 123 Grafiken als SVG-Daten-URIs (Gebäude in Sommer- und Winterfassung, Bäume je Jahreszeit, Bewohner, Tiere); werden beim Start in Offscreen-Canvas gerastert, in zwei Qualitätsstufen („Standard" 2-fach, „Hoch" 3-fach). Rund 43 KB, 245 Zeilen. |
| `content.js` | Inhalte als Daten: 22 neue Gebäude, Technologien, Ziele, Szenarien, Schwierigkeitsstufen, Meilensteine, Jahreszeiten. Rund 18 KB, 167 Zeilen. |
| `systems.js` | Zusatzsysteme: Jahreszeiten, Forschung, Handelsaufträge, Ereignisse mit Entscheidungen und Ketten, Meilensteine, Chronik, Dialog „Neues Spiel", Spielstandplätze, Export, Import, Migration, Himmel und Bodenfarben. Rund 37 KB, 416 Zeilen. |
| `diplo.js` | Nachbarn und Diplomatie: Erzeugung, Charaktere, Beziehungen, Verträge samt Rückabwicklung, Krieg und Frieden, Handlungen der Nachbarn, Dialoge. Rund 31 KB, 321 Zeilen. |
| `game.js` | Grundspiel und Verbindung der Teile: Karte, Gebäude, Wirtschaft, Perioden, Überfälle, Gesetze, Darstellung, Eingabe, Ton, Speichern. Rund 62 KB, 282 Zeilen. |
| `style.css` | Darstellung der Oberfläche. |
| `manifest.json` | App-Beschreibung für die Installation (Name, Symbole, Farben, `standalone`). |
| `service-worker.js` | Zwischenspeicher-Regeln (siehe Offline und Updates); holt seine Dateien beim Installieren mit `cache: "reload"` am HTTP-Cache des Hostings vorbei. |
| `icon-180/192/512.png` | App-Symbole. |
| `sound-*.wav` | Fünf Klänge: Wind, Vogel, Klick, Bau, Glocke. |

Die Skripte sind klassische Skripte (keine Module) und teilen sich den globalen Namensraum; die Reihenfolge `sprites.js` → `content.js` → `systems.js` → `diplo.js` → `game.js` ist wesentlich. Die neuen Systeme leben in den Namensräumen `Sys` (Zusatzsysteme) und `Dip` (Diplomatie). Es gibt weiterhin keinen Build-Schritt und keine Bibliothek.

### 3.2 Laufzeitablauf

1. `index.html` lädt die fünf Skripte nacheinander.
2. `game.js` öffnet die IndexedDB `meridian` und liest den Eintrag des aktiven Platzes (`save`, `save2` oder `save3`). Ist er gültig (Format 9 oder 10), wird er geladen und bei Bedarf migriert; sonst beginnt ein neues Spiel mit Hilfetext (Datenmodell, Abschnitte 1 und 2).
3. Die Darstellung läuft in einer Zeichenschleife (`requestAnimationFrame`). Eingaben (Tippen, Ziehen, Zoomen) verändern Kamera oder Bauvorhaben.
4. „Periode beenden" ruft die Funktion `step` auf. Reihenfolge: Bier, Produktion, Ernährung, Steuern, Zufriedenheit, Bevölkerung, Seuche, Bau und Aufstieg, Überfälle/Nachbarn/Ereignisse, Forschung/Jahreszeit/Aufträge/Meilensteine, Lagergrenzen und Siegprüfung (Spielmechanik, Abschnitt 6).
5. Nach Änderungen speichert das Spiel verzögert (400 ms) und beim Verlassen der Seite.
6. Klänge werden nach der ersten Berührung geladen und mit WebAudio dekodiert (Browser erlauben Ton erst nach einer Benutzeraktion).
7. Kurz nach dem Start und bei jedem Sichtbarwerden der Seite fragt das Spiel nach einer neuen Version (Offline und Updates, Abschnitt 2).

### 3.3 Zufall

Die Karte (48 × 48 Felder in 9 Gebieten) wird pro Spiel zufällig erzeugt, ebenso Ereignisse, Überfälle und das Verhalten der Nachbarn (Zahl, Charakter und Stärke sind einstellbar, die Würfe nicht). Gleiche Eingaben führen daher nicht zu identischen Verläufen, und der Testbot ist nicht reproduzierbar (sein `seed` wirkt nicht auf den Spielzufall). Die automatischen Tests prüfen deshalb Eigenschaften (gültige Werte, erwartete Meldungen), keine festen Spielverläufe.

## 4. Entscheidungen und Begründungen

| Entscheidung | Begründung |
| --- | --- |
| Spiel in Version 2.0 erweitert, Original als Rückfall beigelegt | Version 1.0 des Pakets lieferte das Spiel bit-identisch aus. Version 2.0 ist ein Ausbau auf Wunsch des Besitzers; das Original liegt unverändert in `Original_v1/`, damit ein Rückweg möglich bleibt (mit der Einschränkung, dass Version 1.0 Spielstände der Version 2.0 nicht lesen kann). |
| Neue Systeme in eigenen Dateien | Die Änderungen an `game.js` bleiben begrenzt; Inhalte (`content.js`), Zusatzsysteme (`systems.js`) und Diplomatie (`diplo.js`) lassen sich getrennt lesen und ändern. |
| Nachbarn als Computergegner im Spielcode | Es gibt kein Backend, also auch keine Mitspieler im Netz; die Nachbarn handeln in `step` nach festen Regeln mit Zufall. |
| Reine Web-Fassung statt Heimserver (2.0.1) | Auf Wunsch des Besitzers ohne Docker, Caddy und Skripte. Die Schutzregeln, die vorher der Server mitbrachte (Content-Security-Policy, Cache-Verhalten), sind jetzt in der Seite und im Service Worker eingebaut. |
| Keine Datenbank | Das Spiel speichert nur im Browser; ein Server-Speicher würde ein Backend erfordern, das es nicht gibt. |

## 5. Grenzen

- Keine Spielstand-Synchronisierung zwischen Geräten; Export und Import als Datei oder Text ersetzen sie von Hand (Bekannte Einschränkungen).
- Der Server kennt keine Spieler und sieht keine Spielstände.
- Die Seite ist öffentlich erreichbar, wenn sie im Internet veröffentlicht wird; sie enthält nichts, was geschützt werden müsste (Sicherheitskonzept).
