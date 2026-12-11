# Testplan (Web-Fassung 2.0.1)

*Testbericht · Stand 25.11.2026*

> Übernommen aus dem PDF des Pakets 2.0.1 (Stand 25.11.2026); Hinweise dazu in der [Übersicht](README.md).

Dieser Plan beschreibt, **was** geprüft wird, **womit** und **was dabei erwartet wird**. Die Ergebnisse stehen im Dokument „Testergebnisse". Der Plan hat drei Teile: automatische Tests, die in der Entwicklungsumgebung gelaufen sind, die Partien des Testbots und einen **Abnahmetest auf echten Geräten und dem echten Webhosting**, den nur Sie durchführen können.

## 1. Ziel und Umfang

Geprüft werden:

1. Das Spiel der Version 2.0.1 in einem echten Browser: Start (auch per Doppelklick aus dem Dateisystem), Bedienung, alle neuen Systeme (Jahreszeiten, Forschung, Produktionsketten, Ereignisse, Aufträge, Nachbarn und Diplomatie, Spielstandplätze, Export/Import, Migration aus Version 1.0, Grafikoptionen), Speichern, Offline, Ton, Handy-Ansicht, Update-Erkennung.
2. Die in die Seite eingebauten Sicherheitsmerkmale (Content-Security-Policy als `meta`-Tag) und das Update-Verhalten bei einem Hosting mit 10 Minuten HTTP-Cache.
3. Die Spielbarkeit der Siegpfade und das Gleichgewicht der Regeln mit dem **Testbot** (automatische Partien).
4. Das Paket selbst (Vollständigkeit, Prüfsummen, ZIP-Integrität).

Nicht Gegenstand der automatischen Tests sind Dinge, für die Geräte oder Dienste nötig sind, die in der Entwicklungsumgebung fehlen (iPhone, Android, Safari, Firefox, das echte GitHub Pages), und das **Spielgefühl eines Menschen**. Dafür gibt es den Abnahmetest in Abschnitt 5.

## 2. Testumgebung (automatisch)

| Merkmal | Wert |
| --- | --- |
| System | Linux (Container der Entwicklungsumgebung), x86-64 |
| Browser | Chrome 153 (Chromium-Engine), ohne Bildschirm („headless"), gesteuert mit puppeteer-core |
| Node.js | 22 |
| Webserver im Test | ein kleiner Node-Server, der GitHub Pages nachahmt: keine eigenen Header, überall `Cache-Control: max-age=600` |
| Nicht vorhanden | iOS/Safari, Android, Firefox, echtes GitHub Pages |

## 3. Automatische Tests des Spiels ( , 46 Tests)

`tests/run-tests.mjs`

Aufruf: `npm install` (einmalig, lädt puppeteer-core), dann `npm test`. Der Test-Webserver sendet **keine** Sicherheits-Header; die Content-Security-Policy kommt allein aus der Seite. Mit `MERIDIAN_TEST_ONLY=B21,B22` laufen einzelne Tests (B36, B38 und B13 setzen S03 voraus). Ergebnisse: `tests/results/test-results.json` und Bildschirmfotos.

### 3.1 Statische Prüfungen (7)

| ID | Prüfgegenstand |
| --- | --- |
| S01 | JavaScript-Syntaxprüfung (node --check) für alle .js-Dateien |
| S02 | Manifest gültig, Icons vorhanden und mit korrekter Pixelgröße |
| S03 | Service Worker: jede vorab gecachte Datei existiert |
| S04 | index.html: alle referenzierten Dateien existieren |
| S05 | Keine externen Abhängigkeiten und keine Zugangsdaten im Spielcode |
| S06 | index.html: Content-Security-Policy als `meta`-Tag (ohne externe Quellen, ohne `unsafe-eval`, vor dem ersten Skript) |
| S07 | `site/` enthält genau die erwarteten 17 Dateien, kein Ordner `docker/` |

### 3.2 Prüfungen im Browser (39)

| ID | Bereich | Prüfgegenstand und Erwartung |
| --- | --- | --- |
| B01 | Start | Seite lädt ohne Konsolenfehler, ohne CSP-Verstoß, ohne fehlgeschlagene Anfragen; Anleitung erscheint |
| B02 | Start | Neues Spiel hat die erwarteten Startwerte (inkl. neue Rohstoffe, Nachbarn, Ziel) |
| B03 | Rendering | Canvas zeigt eine gezeichnete Karte, Sprites sind geladen |
| B04 | Bauen | Wohnhaus bauen per Klick/Touch (Reiter, Gebäude wählen, zweimal antippen) |
| B05 | Bauen | Platzregeln: belegtes Feld, unerschlossenes Gebiet, Rohstoffmangel, gesperrte Technologie |
| B06 | Spielablauf | Bis zu 40 Perioden per Klick auf "Periode beenden" (inkl. Ereignisdialoge); keine ungültigen Werte |
| B07 | Speichern | Spielstand (Format v10) überlebt Neuladen der Seite (IndexedDB) |
| B08 | Speichern | Beschädigter/inkompatibler Spielstand führt zu einem neuen Spiel statt zu einem Absturz |
| B09 | Spielregeln | Niederlage durch Hungersnot (F02 behoben: Grund bleibt "Hungersnot") binnen 6 Perioden |
| B10 | Spielregeln | Räuberangriff wird abgehandelt (Sieg oder Niederlage), Einwohner bleiben ≥ 2 (F01 behoben) |
| B11 | Spielregeln | Handel am Markt, Steuern und Gebiet erschließen verändern Werte konsistent |
| B12 | Audio | Nach erster Berührung werden alle 5 Klangdateien dekodiert |
| B13 | Offline | Service Worker registriert, alle Dateien im Cache, Neustart ohne Netzwerk funktioniert |
| B14 | Mobil | iPhone-Ansicht (390x844, Touch-Emulation): kein Überlauf, Leiste sichtbar, Antippen funktioniert |
| B15 | Inhalte | Gebäudekatalog: alle Gebäude haben Daten, Reiter-Zuordnung und Sprites (Standard + Winter) |
| B16 | Grafik | Grafikoption "Hoch": größere Sprites, Umschalten und Neuladen bleiben erhalten |
| B17 | Jahreszeiten | Jahreszeiten: 3 Perioden je Zeit, 12 je Jahr; Winter senkt Ernte und wechselt die Sprites |
| B18 | Forschung | Technologiebaum: Voraussetzungen, Wissenskosten, Dauer, Freischaltung von Gebäuden |
| B19 | Bot | Testbot baut in 200 Perioden eine Stadt (ohne Konsolen- oder Skriptfehler, Werte bleiben gültig) |
| B20 | Wirtschaft | Produktionsketten: jeder Verarbeitungsbetrieb wandelt Eingang in Ausgang im Verhältnis seiner Rezeptur |
| B21 | Ereignisse | Alle 27 Ereignisse und jede Entscheidungsoption laufen fehlerfrei; Werte bleiben gültig |
| B22 | Ereignisse | Drei Ereignisketten (Einsiedler, Fremder, Prediger): Folgeereignis erscheint und alle Optionen sind gültig |
| B23 | Aufträge | Aufträge: werden erzeugt, laufen ab, Erfüllung tauscht Ware gegen Münzen; Handelsspanne verhindert Dauergewinn |
| B24 | Diplomatie | Verträge: Geschenk, Handelsabkommen, Pakt, Bündnis-Voraussetzungen, Preiswirkung |
| B25 | Diplomatie | Rückabwicklung: Widerruf binnen 1 Periode erstattet die Gebühr ohne Strafe; spätere Kündigung kostet Beziehung und Ansehen |
| B26 | Diplomatie | Krieg: Erklärung bricht Verträge, Frieden (auch mit Reparation), Tribut/Unterwerfung/Rückerstattung, Vorstoß |
| B27 | Diplomatie | Angriff eines Nachbarn: Abwehr stärkt, Niederlage schwächt; Verbündete helfen; 120 Perioden Langlauf ohne Fehler |
| B28 | Speichern | Spielstandplätze, Export und Import: Plätze unabhängig, Roundtrip verlustfrei, fehlerhafte Eingaben abgewiesen |
| B29 | Speichern | Migration: ein Spielstand der Version 1.0 (Format 9) wird geladen und auf v10 ergänzt |
| B30 | Oberfläche | Dialog "Neues Spiel": Szenario, Ziel, Schwierigkeit, Nachbarn, Charakter, Stärke per Klick einstellen und starten |
| B31 | Oberfläche | Alle Dialoge (Menü, Forschung, Ziel, Chronik, Statistik, Plätze, Diplomatie, Anleitung) öffnen und enthalten Inhalt |
| B32 | Leistung | Leistung mit großer Stadt: Zeichnen und Periodenwechsel bleiben schnell |
| B33 | Grafik | Screenshots der Stadt: Sommer, Herbst, Winter, Grafik "Hoch", Nachbarsiedlung, Detailvergleich Standard/Hoch |
| B34 | Bot | Spielbare Siegpfade: Testbot gewinnt Klassisch, Harmonie, Hegemonie und Wissen (mind. 3 von 4; ohne Absturz und Wertefehler) |
| B35 | Bot | Weitere Ziele (Wohlstand, Kultur, Wehr): Bot läuft ohne Fehler; Siegquote wird nur als Beobachtung festgehalten |
| B36 | Offline | Update-Erkennung: Eine installierte App holt beim Start eine neue Service-Worker-Version und zeigt einen Hinweis |
| B37 | Sicherheit | Die Content-Security-Policy aus dem `meta`-Tag wirkt ohne Server-Header: Inline-Ereignisbehandler, `eval` und fremde Adressen werden blockiert, auch bei einem manipulierten Import (Chronik-Eintrag mit HTML) |
| B38 | Offline | Update holt die neuen Dateien frisch vom Server, nicht aus dem HTTP-Cache (Hosting mit `max-age=600`), **mit Gegenprobe** ohne `cache: "reload"` |
| B39 | Start | Doppelklick-Start: `index.html` direkt aus dem Dateisystem (`file://`) – Spiel startet, Speichern funktioniert, keine Fehler |

Die Tests B21 bis B27 spielen die Regeln gezielt durch (jedes Ereignis, jede Option, jeder Vertrag, Krieg und Frieden, Angriffe von Nachbarn, 120 Perioden Langlauf). B29 lädt einen echten Spielstand der Version 1.0. B36 prüft die Update-Erkennung in einem simulierten Update (der Test ersetzt den Service Worker durch eine Variante mit anderer Cache-Nummer; siehe „Offline und Updates", Abschnitt 2.3). B38 stellt den Fall nach, dass der Browser die alte Datei noch 10 Minuten im HTTP-Cache hat, und prüft mit und ohne `cache: "reload"`, welche Datei im neuen Zwischenspeicher landet. B37 importiert einen präparierten Spielstand und prüft, dass der eingeschleuste Inline-Handler nicht ausgeführt wird.

## 4. Testbot ( )

`tools/run-bot.mjs`

Der Bot spielt komplette Partien über die Funktionen des Spiels, ohne an Vorräten zu schummeln. Er dient dazu, die **Erreichbarkeit der Siegpfade** und das **Gleichgewicht** zu beobachten und Abstürze zu finden. Dokument „Testbot und Balance" beschreibt Aufbau, Reihen und Ergebnisse. B19, B34 und B35 sind die Bot-Tests der Testsuite.

## 5. Abnahmetest auf echten Geräten und echtem Hosting

## (für Sie)

Diese Schritte konnten **nicht** automatisch geprüft werden. Bitte nach dem Veröffentlichen durchgehen und das Ergebnis eintragen. Die Fehlersuche steht im „LIESMICH", Kapitel 9.

| Nr. | Prüfschritt | Erwartetes Ergebnis | Ergebnis |
| --- | --- | --- | --- |
| A01 | Dateien aus `site/` auf GitHub Pages hochladen (LIESMICH, Kapitel 3), nach einigen Minuten die Seite öffnen | Menü (☰) zeigt „Meridian 2.0.1" | offen |
| A02 | Seite im Browser des Rechners öffnen; Entwicklerwerkzeuge → Konsole | Spiel startet, Anleitung erscheint, keine Fehlermeldung | offen |
| A03 | Entwicklerwerkzeuge → Netzwerk: Antwort auf `game.js` ansehen | `cache-control: max-age=600` (bestätigt die Annahme in „Offline und Updates", Abschnitt 2.2) | offen |
| A04 | iPhone: Seite in Safari öffnen, „Zum Home-Bildschirm", App starten | Spiel startet im Vollbild, Menü zeigt „Meridian 2.0.1" | offen |
| A05 | iPhone: Flugmodus, App starten | Spiel startet | offen |
| A06 | iPhone: Ton nach dem ersten Tippen | Klänge hörbar | offen |
| A07 | Spiel: Gebäude bauen, Periode beenden, App schließen, neu öffnen | Spielstand ist erhalten | offen |
| A08 | Android oder PC: in Chrome die Seite öffnen, „App installieren", starten | Spiel läuft als App | offen |
| A09 | `site/index.html` per Doppelklick im eigenen Browser (Safari, Firefox, Chrome) | Spiel startet; im Chrome getestet, in den anderen offen | offen |
| A10 | **Update:** Gerät, das Version 1.0 schon benutzt hat; Dateien hochladen; Spiel zweimal öffnen (laden, schließen, laden) | erst alte Version, beim Öffnen/Zurückkehren Hinweis „Neue Version geladen", nach dem nächsten Start Version 2.0.1; Spielstand aus 1.0 ist da | offen |
| A11 | Neues Spiel mit 2 Nachbarn, Gebiet erkunden, Nachbarn kontaktieren, Handelsabkommen schließen und in derselben Periode widerrufen | Nachbarsiedlung sichtbar; Widerruf innerhalb einer Periode erstattet die Gebühr | offen |
| A12 | Menü → Spielstände: Export, Neuladen, Import auf dem iPhone | Datei bzw. Text lässt sich sichern und wieder einlesen | offen |
| A13 | Grafik „Hoch" auf dem iPhone bei einer großen Stadt (über 100 Gebäude) | flüssig genug; falls nicht, zurück auf „Standard" | offen |
| A14 | Rückweg testen (nur auf einem unwichtigen Gerät, vorher exportieren): `Original_v1/site/` veröffentlichen, Spiel starten | Version 1.0 läuft; Spielstand-Platz 1 wird dabei vom alten Spiel überschrieben, Plätze 2 und 3 bleiben | offen |
| A15 | Spiel mit dem Ziel „Blühende Stadt" bis zum Sieg spielen (100 Einwohner) | Siegmeldung erscheint | offen |

> **Hinweis:** A15 ist ein langer Test; er ist kein Bestandteil der automatischen Tests. Die Siege anderer Ziele wurden nur vom Testbot erreicht (siehe „Testbot und Balance"). A10 und A14 betreffen Daten Ihrer echten Geräte: vorher einen Export machen.
