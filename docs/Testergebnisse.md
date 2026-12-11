# Testergebnisse (Web-Fassung 2.0.1)

*Testbericht · Stand 25.11.2026*

> Übernommen aus dem PDF des Pakets 2.0.1 (Stand 25.11.2026); Hinweise dazu in der [Übersicht](README.md).

Stand: 25.11.2026. Dieses Dokument berichtet, was geprüft wurde und mit welchem Ergebnis, und trennt ausdrücklich **getestet**, **teilweise getestet** und **nicht getestet**.

## 1. Zusammenfassung

| Bereich | Ergebnis |
| --- | --- |
| Automatische Tests des Spiels (S01 bis S07, B01 bis B39) | **46 von 46 bestanden** |
| Testbot, Abschlussreihe (Version 2.0.0, Spiellogik unverändert) | 42 Partien: 28 Siege, 0 Niederlagen, 14 ohne Entscheidung; 0 Abstürze, 0 Seitenfehler |
| ZIP-Integrität (`unzip -t`), Prüfsummen | in Ordnung |
| Spieldateien gegenüber Version 1.0 | **nicht mehr identisch** (Abschnitt 6); Version 1.0 liegt unverändert in `Original_v1/` |
| Echtes GitHub Pages, anderer Webspace, iPhone/Safari, Android, Firefox, Installation als App, Update auf echten Geräten | **nicht getestet** (Abschnitt 4) |

> **Wichtig:** „Alle Tests bestanden" heißt hier: alles, was in der Entwicklungsumgebung prüfbar war, hat bestanden. Es heißt **nicht**, dass die Veröffentlichung auf dem echten GitHub Pages, die Installation auf Ihrem Handy oder das Update eines vorhandenen Geräts geprüft wurde, und **nicht**, dass das Spiel für Menschen ausgewogen ist. Dafür dient der Abnahmetest A01 bis A15 im Testplan.

## 2. Testumgebung

| Merkmal | Wert |
| --- | --- |
| Datum | 25.11.2026 |
| Browser | Chrome/153.0.8010.12 (Chromium-Engine, ohne Bildschirm) |
| Node.js | v22.23.5 |
| Prüfobjekt | das Paketverzeichnis, aus dem `Meridian_Web.zip` gebaut wurde (Messwerte unten). Danach wurde die fertige ZIP-Datei in ein leeres Verzeichnis entpackt und die Suite dort erneut ausgeführt; Ergebnis siehe Abschnitt 3.2. |
| Spielversion | 2.0.1, Service-Worker-Cache `meridian-v23` |
| Testserver | kleiner Node-Server, der statisches Hosting nachahmt: keine Sicherheits-Header, überall `Cache-Control: max-age=600` (wie GitHub Pages) |

## 3. Ergebnisse im Einzelnen

### 3.1 Spiel (46 von 46 bestanden)

Die Messwerte stammen unverändert aus `tests/results/test-results.json` des Laufs im Paketverzeichnis (erster Lauf, siehe „Prüfobjekt“); der zweite Lauf im entpackten ZIP steht in Abschnitt 3.2.

| ID | Prüfgegenstand | Ergebnis | Messwerte |
| --- | --- | --- | --- |
| S01 | JavaScript-Syntaxprüfung (node --check) für alle .js-Dateien | bestanden | site/content.js, site/diplo.js, site/game.js, site/service-worker.js, site/sprites.js, site/systems.js, tools/bot.js, tools/run-bot.mjs |
| S02 | Manifest gültig, Icons vorhanden und mit korrekter Pixelgröße | bestanden | 2 Icons + apple-touch-icon geprüft |
| S03 | Service Worker: jede vorab gecachte Datei existiert | bestanden | Cache meridian-v23, 17 Einträge |
| S04 | index.html: alle referenzierten Dateien existieren | bestanden | manifest.json, icon-180.png, icon-192.png, style.css, sprites.js, content.js, systems.js, diplo.js, game.js |
| S05 | Keine externen Abhängigkeiten und keine Zugangsdaten im Spielcode | bestanden | keine externen URLs (außer SVG-Namensraum), keine Schlüsselwörter |
| S06 | index.html: Content-Security-Policy als meta-Tag (ohne externe Quellen, ohne unsafe-eval/unsafe-inline für Skripte) | bestanden | script-src nur 'self', kein unsafe-eval, keine externen Quellen; die Richtlinie steht vor dem ersten Skript |
| S07 | site/ enthält genau die erwarteten 17 Dateien (reine Web-Dateien, kein Server-Zubehör) | bestanden | 17 Dateien, kein Ordner docker/ |
| B01 | Seite lädt ohne Konsolenfehler, ohne CSP-Verstoß, ohne fehlgeschlagene Anfragen; Anleitung erscheint | bestanden | Chrome Chrome/153.0.8010.12, Version 2.0.1 |
| B02 | Neues Spiel hat die erwarteten Startwerte (inkl. neue Rohstoffe, Nachbarn, Ziel) | bestanden | Einwohner 6, Gebäude 6, Karte 48x48, 1 Gebiet, 3 Nachbarn, Ziel "klassisch" |
| B03 | Canvas zeigt eine gezeichnete Karte, Sprites sind geladen | bestanden | 125 Farben in 400 Stichproben, 123 Sprites, Canvas 1100x900 |
| B04 | Wohnhaus bauen per Klick/Touch (Reiter, Gebäude wählen, zweimal antippen) | bestanden | Haus bei 20/17, Kosten 10 Holz + 5 Münzen abgezogen |
| B05 | Platzregeln: belegtes Feld, unerschlossenes Gebiet, Rohstoffmangel, gesperrte Technologie | bestanden | {"occupied":"Feld ist belegt","zone":"Gebiet noch nicht erschlossen","poor":"Zu wenig Holz","locke dId":"orchard","locked":"Benötigt Technologie „Obst- und Viehzucht“","tech":"agri2"} |
| B06 | Bis zu 40 Perioden per Klick auf "Periode beenden" (inkl. Ereignisdialoge); keine ungültigen Werte | bestanden | 40 Perioden gespielt (26 Dialoge geschlossen), Ergebnis: läuft; Einwohner 2, Zufriedenheit 35 % |
| B07 | Spielstand (Format v10) überlebt Neuladen der Seite (IndexedDB) | bestanden | Periode 41, 7 Gebäude, Karte, Lagerposition und Nachbarn identisch |
| B08 | Beschädigter/inkompatibler Spielstand führt zu einem neuen Spiel statt zu einem Absturz | bestanden | Version 3 wird verworfen, neues Spiel startet |
| B09 | Niederlage durch Hungersnot (F02 behoben: Grund bleibt "Hungersnot") binnen 6 Perioden | bestanden | Niederlage "Hungersnot" nach 4 Perioden (Hungerperioden 4, Unruheperioden 3) |
| B10 | Räuberangriff wird abgehandelt (Sieg oder Niederlage), Einwohner bleiben ≥ 2 (F01 behoben) | bestanden | Stadt geplündert, Einwohner danach 2 |
| B11 | Handel am Markt, Steuern und Gebiet erschließen verändern Werte konsistent | bestanden | Kauf +10 Holz für 20 Münzen; Gebiet erschließbar: ja |
| B12 | Nach erster Berührung werden alle 5 Klangdateien dekodiert | bestanden | Puffer: click, bird, bell, build, wind; AudioContext: running |
| B13 | Service Worker registriert, alle Dateien im Cache, Neustart ohne Netzwerk funktioniert | bestanden | 17 Dateien im Cache "meridian-v23"; 8 Antworten aus dem Service Worker bei abgeschaltetem Server |
| B14 | iPhone-Ansicht (390x844, Touch-Emulation): kein Überlauf, Leiste sichtbar, Antippen funktioniert | bestanden | Viewport 390 px, Touch true, gewählt: road, 7 Reiter, Dialogbreite 358 px |
| B15 | Gebäudekatalog: alle Gebäude haben Daten, Reiter-Zuordnung und Sprites (Standard + Winter) | bestanden | 41 Gebäude, 123 Sprites, alle in einem Reiter, alle mit Winter-Sprite |
| B16 | Grafikoption "Hoch": größere Sprites, Umschalten und Neuladen bleiben erhalten | bestanden | Haus-Sprite 160 px (Standard) / 240 px (Hoch), bleibt nach Neuladen erhalten |
| B17 | Jahreszeiten: 3 Perioden je Zeit, 12 je Jahr; Winter senkt Ernte und wechselt die Sprites | bestanden | Ertrag Farm Sommer 1.10 / Winter 0.55 / Winter mit agri4 1.00 |
| B18 | Technologiebaum: Voraussetzungen, Wissenskosten, Dauer, Freischaltung von Gebäuden | bestanden | 12 Technologien; "agri1" in 3 Perioden erforscht; 6 Gebäude hängen an Technologien |
| B19 | Testbot baut in 200 Perioden eine Stadt (ohne Konsolen- oder Skriptfehler, Werte bleiben gültig) | bestanden | Periode 200: 31 Einwohner, 57 Gebäude, Stufe 2, 0 Technologien, 3 Gebiete, Münzen 48 |
| B20 | Produktionsketten: jeder Verarbeitungsbetrieb wandelt Eingang in Ausgang im Verhältnis seiner Rezeptur | bestanden | smith 2 wood+1 stone→2 tools (100 %); smelter 3 ore+2 wood→2 iron (100 %); bakery 3 food→5 food (100 %); mill 4 food→7 food (100 %); weaver 3 wool→2 cloth (100 %); brewery 3 food→3 beer (100 %); Technologie craft4: ×1,2 Ausstoß der Verarbeiter |
| B21 | Alle 27 Ereignisse und jede Entscheidungsoption laufen fehlerfrei; Werte bleiben gültig | bestanden | 72 Ereignisläufe, 36 Entscheidungen, 81 Optionen geprüft |
| B22 | Drei Ereignisketten (Einsiedler, Fremder, Prediger): Folgeereignis erscheint und alle Optionen sind gültig | bestanden | Folgeereignisse: {"eremit":1,"fremde":1,"prediger":1} |
| B23 | Aufträge: werden erzeugt, laufen ab, Erfüllung tauscht Ware gegen Münzen; Handelsspanne verhindert Dauergewinn | bestanden | Auftrag 11 stone → 42 Münzen korrekt; Kauf/Verkauf-Kreislauf kostet 51.0 Münzen |
| B24 | Verträge: Geschenk, Handelsabkommen, Pakt, Bündnis-Voraussetzungen, Preiswirkung | bestanden | Geschenk 30 Münzen (+12 Beziehung), Handel 20 Münzen, Pakt 25, Bündnis 40; Einkaufsfaktor 0.95, Verkaufsfaktor 1.05 |
| B25 | Rückabwicklung: Widerruf binnen 1 Periode erstattet die Gebühr ohne Strafe; spätere Kündigung kostet Beziehung und Ansehen | bestanden | Widerruf: 20 Münzen Gebühr voll erstattet, keine Strafe; Kündigung: -8 Beziehung, -3 Ansehen, keine Erstattung; Bündnis: -33/-6 |
| B26 | Krieg: Erklärung bricht Verträge, Frieden (auch mit Reparation), Tribut/Unterwerfung/Rückerstattung, Vorstoß | bestanden | Krieg → Vertragsende, Ansehen -15; Frieden ohne/mit Reparation; Tribut 6/Periode (+230.3 Münzen real); Rückerstattung stellt Beziehung wieder her |
| B27 | Angriff eines Nachbarn: Abwehr stärkt, Niederlage schwächt; Verbündete helfen; 120 Perioden Langlauf ohne Fehler | bestanden | Abwehr schwächt Angreifer (×0.89); Langlauf bis P222: 3 Nachbarn am Leben, 3 bekannt, 22 Kriegsperioden, 6 Angriffe |
| B28 | Spielstandplätze, Export und Import: Plätze unabhängig, Roundtrip verlustfrei, fehlerhafte Eingaben abgewiesen | bestanden | 3 Plätze unabhängig; Export → Import verlustfrei; 4 fehlerhafte Importe abgewiesen, Stand unverändert |
| B29 | Migration: ein Spielstand der Version 1.0 (Format 9) wird geladen und auf v10 ergänzt | bestanden | Periode 100, 289 Gebäude, 152 Einwohner übernommen; Ergänzt: keine Nachbarn, Ziel "klassisch", 15 weitere Perioden gespielt |
| B30 | Dialog "Neues Spiel": Szenario, Ziel, Schwierigkeit, Nachbarn, Charakter, Stärke per Klick einstellen und starten | bestanden | Bergland/Schwer/2 Nachbarn (krieger, krieger), Stärke ×1.76, Ziel wehr |
| B31 | Alle Dialoge (Menü, Forschung, Ziel, Chronik, Statistik, Plätze, Diplomatie, Anleitung) öffnen und enthalten Inhalt | bestanden | Menü (1053), Forschung (1333), Ziel (695), Chronik (2320), Statistik (743), Spielstände (415), Diplomatie (281), Nachbar (426), Neues Spiel (533) |
| B32 | Leistung mit großer Stadt: Zeichnen und Periodenwechsel bleiben schnell | bestanden | 289 Gebäude: 15.7 ms je Bild (40 Bilder in 2,5 s, Headless-Chrome ohne GPU), 5.9 ms je Periode |
| B33 | Screenshots der Stadt: Sommer, Herbst, Winter, Grafik "Hoch", Nachbarsiedlung, Detailvergleich Standard/Hoch | bestanden | stadt-sommer 652 KB, stadt-herbst 653 KB, stadt-winter 636 KB, stadt-hoch 674 KB, nachbar 544 KB, detail-standard 1436 KB, detail-hoch 1470 KB |
| B34 | Spielbare Siegpfade: Testbot gewinnt Klassisch, Harmonie, Hegemonie und Wissen (mind. 3 von 4; ohne Absturz und Wertefehler) | bestanden | 4/4 Siege: klassisch Sieg P59; harmonie Sieg P124; hegemonie Sieg P117; wissen Sieg P152 |
| B35 | Weitere Ziele (Wohlstand, Kultur, Wehr): Bot läuft ohne Fehler; Siegquote wird nur als Beobachtung festgehalten | bestanden | wohlstand Sieg P130 (Einwohner 260, Stufe 5); kultur Sieg P130 (Einwohner 292, Stufe 5); wehr kein Sieg P220 (Einwohner 96, Stufe 3) |
| B36 | Update-Erkennung: Eine installierte App holt beim Start eine neue Service-Worker-Version und zeigt einen Hinweis | bestanden | Cache "meridian-v23" wurde beim Start durch "meridian-v99-test" ersetzt (alter Cache gelöscht), Hinweis "Neue Version geladen" erschien |
| B37 | Die Content-Security-Policy aus dem meta-Tag wirkt ohne Server-Header: Inline-Skripte, eval und fremde Adressen werden blockiert, auch bei einem manipulierten Import | bestanden | kein CSP-Header vom Server; Inline-Handler blockiert (auch aus manipuliertem Import), eval blockiert, fremde Adresse blockiert; gemeldete Verletzungen: script-src, connect-src, script-src-attr |
| B38 | Update holt die neuen Dateien frisch vom Server und nicht aus dem HTTP-Cache des Browsers (Hosting mit max-age=600, mit Gegenprobe) | bestanden | mit cache:"reload": neue Datei im Cache (ja); Gegenprobe ohne cache:"reload": ALTE Datei im Cache (das Problem tritt ohne die Vorkehrung tatsächlich auf) |
| B39 | Doppelklick-Start: index.html direkt aus dem Dateisystem (file://) ohne Webserver – Spiel startet, Speichern funktioniert, keine Fehler | bestanden | Spiel startet aus file:// (6 Gebäude, 123 Grafiken), Speichern/Laden ok, keine CSP-Verletzung; Hinweis: Service Worker (Offline-Betrieb) gibt es dort nicht |

### 3.2 Prüfsummen und Paketprüfung

| Prüfung | Ergebnis |
| --- | --- |
| `unzip -t` für die ZIP-Datei | keine Fehler |
| Alle 46 Tests im entpackten Paket (zweiter Lauf, andere Messwerte im Rahmen der Schwankung) | **46 von 46 bestanden** |
| `sha256sum -c SHA256SUMS.txt` im entpackten Paket | alle Dateien stimmen |
| `sha256sum -c` für `Original_v1/SHA256SUMS.txt` im Ordner `Original_v1/site` | alle 14 Dateien stimmen |
| Symbole und Klänge in `site/` gegenüber Version 1.0 | Byte für Byte gleich |

### 3.3 Testbot

Die Abschlussreihe mit 42 Partien (28 Siege, 0 Niederlagen, 0 Abstürze) stammt aus Version 2.0.0 und steht im Dokument „Testbot und Balance" (die Spiellogik ist in 2.0.1 unverändert, die Reihe wurde nicht wiederholt). Die Tests B19, B34 und B35 der Testsuite lassen den Bot ebenfalls spielen: B34 verlangt Siege in mindestens 3 von 4 Spielpfaden und bekam **4 von 4** (Klassisch, Harmonie, Hegemonie, Wissen). B35 beobachtet die übrigen Ziele und fordert hier **keine** Siege: Wohlstand und Kultur wurden gewonnen, Wehr in der beobachteten Partie nicht.

### 3.4 Bildschirmfotos aus dem Test

Aufgenommen im Test in Chrome (keine echten Geräte). Die Stadt in den Aufnahmen ist eine **Teststadt**: ein fertig gebauter Spielstand der Version 1.0 (289 Gebäude, 152 Einwohner), der für Version 2.0 migriert wurde. Die Periodenanzeige (Periode 5) wurde für die Aufnahme gesetzt, um die Jahreszeit zu zeigen; sie gehört nicht zur Stadt.

*Abb. 1: Teststadt im Sommer, Grafik „Standard" (1100 × 760)*

*Abb. 2: dieselbe Stadt im Winter*

*Abb. 3: Herbst*

*Abb. 4: Grafik „Hoch" (größere Gebäudegrafiken, Tageslicht)*

*Abb. 5: Nachbarsiedlung „Eichenau" (Ritterorden) mit Fahne und Namensschild*

*Abb. 6: Handy-Ansicht (390 × 844, Touch-Emulation) mit Menü*

*Abb. 7: Ausschnitt, Grafik „Standard" (Faktor 2,2, doppelte Pixeldichte)*

*Abb. 8: derselbe Ausschnitt, Grafik „Hoch" (schärfere, größere Sprites)*

*Abb. 10: Desktop-Ansicht (1100 × 900) beim ersten Start mit der Spielanleitung*

*Abb. 9: Handy-Ansicht (390 × 844, Touch) mit Startstadt*

## 4. Was nicht getestet wurde

| Bereich | Status | Was fehlt / Folgen |
| --- | --- | --- |
| **Das echte GitHub Pages** | nicht getestet | Ich habe keinen Schreib- und keinen Netzzugriff auf die Seite. Nicht beobachtet: das Hochladen, die tatsächlichen Antwort-Header (die Angabe `max-age=600` stammt aus öffentlichen Auskünften), das Verhalten der Seite nach dem Hochladen. Der Testserver ahmt das nur nach. |
| **Anderer Webspace** | nicht getestet | Jeder Anbieter verhält sich etwas anders (Header, Weiterleitungen, HTTPS). |
| **iPhone / iPad (Safari, iOS)** | nicht getestet | Nur ein Chrome-Fenster in iPhone-Größe mit Touch-Emulation (B14). „Zum Home-Bildschirm", Offline im iOS-Speicher, WebKit-Eigenheiten, Datei-Download beim Export, Leistung der Grafik „Hoch" auf einem echten Gerät sind ungeprüft. |
| **Android, Windows, macOS, Firefox, Safari am Mac** | nicht getestet | Die Installationswege im „LIESMICH" folgen den üblichen Menüs; nicht nachvollzogen. |
| **Content-Security-Policy als** `meta`**-Tag in Safari und Firefox** | nicht getestet | Geprüft nur in Chrome (B37). Nach meinem Wissen unterstützen alle gängigen aktuellen Browser sie. |
| **Doppelklick-Start in Safari und Firefox** | nicht getestet | Geprüft nur in Chrome (B39). |
| **Update auf echten Geräten** | nicht getestet | B36 und B38 prüfen die Update-Erkennung nur in Chrome ohne Bildschirm, mit angehaltener Zeichenschleife (siehe „Offline und Updates"). Ob ein installiertes App-Symbol die neue Version tatsächlich übernimmt, wurde nicht beobachtet. |
| **Spielgefühl und Balance für Menschen** | nicht getestet | Nur der Testbot hat gespielt (Dokument „Testbot und Balance"). Ob Ziele, Preise, Kriegsregeln und Diplomatie für Menschen fair, verständlich und unterhaltsam sind, ist offen. |
| **Siege durch Menschen** | nicht getestet | Siege gab es nur durch den Bot. Die Siegmeldung im Spiel selbst wurde im Test B34 über den Bot ausgelöst. |
| **Rückweg auf Version 1.0** | nicht getestet | Das Zurückspielen von `Original_v1/site/` wurde weder auf einem Gerät noch im Browser-Test ausgeführt. |
| **Langzeitbetrieb, Last** | teilweise | B32 misst bei 289 Gebäuden in Chrome ohne Grafikkarte die Zeit je Bild und je Periode (Abschnitt 3.1); Messungen auf Handys fehlen. |

> **Hinweis:** Entfallen sind mit der Web-Fassung die Tests und Prüfungen für Caddy, Docker, HTTPS-Kette, Raspberry Pi, Synology-NAS und die Installationsskripte; diese Teile gehören nicht mehr zum Paket.

## 5. Beobachtungen am Spiel

Die beiden Auffälligkeiten der Version 1.0 sind seit Version 2.0 **behoben**; die Tests B09 und B10 sind darauf umgestellt:

| ID | Beobachtung in Version 1.0 | Stand seit Version 2.0 |
| --- | --- | --- |
| F01 | Nach einem verlorenen Räuberangriff, bei dem alle Wohnhäuser beschädigt waren, fiel die Einwohnerzahl auf 0 und das Spiel blieb stehen. | behoben: Einwohner bleiben mindestens 2 (`Math.max(2, k.home)`); Test B10 prüft „Einwohner ≥ 2". |
| F02 | Bei gleichzeitigem Hunger (4 Perioden) und Aufstand wurde „Aufstand" statt „Hungersnot" als Niederlagengrund angezeigt. | behoben: der erste Grund bleibt stehen; Test B09 erwartet „Hungersnot". |

Weitere Beobachtungen:

- Test B35 (Bot, Ziel „Wehrhafte Festung"): in der beobachteten Partie kein Sieg bis Periode 220. Siehe „Testbot und Balance".
- In der Update-Erkennung (B36 und B38) hing `registration.update()` in Chrome ohne Bildschirm, solange die Zeichenschleife mit voller Rate lief; mit angehaltener Schleife funktioniert es. Auf echten Geräten wurde das nicht beobachtet. Details: „Offline und Updates".
- Test B38 (Gegenprobe): Ohne `cache: "reload"` landete bei einem Hosting mit `max-age=600` die **alte** `content.js` im neuen Zwischenspeicher; mit `cache: "reload"` die neue. Das war in Chrome reproduzierbar. Der Service Worker der Version 2.0.0 hatte dieses Problem; beim Heimserver mit Caddy wurde es durch eigene Cache-Header verdeckt.

## 6. Spieldateien (SHA-256)

Die Dateien in `site/` entsprechen dem Stand, der im Paket ausgeliefert wird. **Sie sind nicht mehr identisch mit dem Original aus** `toast-kuchen/meridian` – bis auf die unveränderten Dateien (siehe Spalte „wie Original"). Version 1.0 liegt unverändert in `Original_v1/site/`; ihre Prüfsummen stehen in `Original_v1/SHA256SUMS.txt` und stimmen mit denen der Version 1.0 überein.

| Datei | SHA-256 | wie Original |
| --- | --- | --- |
| `content.js` | `8f57abb42e687d33bc0c058012a0a91fcc785af590680bc13f3ad34e20ced` `181` | neu |
| `diplo.js` | `133dc192f62177f07a9b16f971b2d5ab4fd7d18f6ef3431702d4a7c2263bb` `401` | neu |
| `game.js` | `68b0e9b9cf67c83e6b6ce1ac05ca2383318315617e92f6cafcac7e12c029a` `732` | nein |
| `index.html` | `3301fe82cb2ca0179be6af77691f376b1eea5b599aee1bfed07e7b357554e` `425` | nein |
| `manifest.json` | `07131e2c28f700a86d66090e1dfdb3198fbc5f4f6bf6ec1a5b1a8dc80ad62` `7a0` | ja |
| `service-worker.js` | `91e8ce1f404b0bc1bcfed489822bd8729731fe6c84e1ca5f5f0f8ba88729d` `669` | nein |
| `sprites.js` | `d0b8de2c2317dd61d0fba338183900972d7a5e782883f17b8220003cbcc3d` `1d7` | nein |
| `style.css` | `f8f01b1d7d900624c620524eb642efb4b9fed05a62ef1bad235e7168f2566` `02d` | nein |
| `systems.js` | `c6c3799ac41f95343542c52eabb7d7aaa3ed1a845e348b5cc2457eb8fff81` `ec0` | neu |

Die Symbole und Klangdateien wurden unverändert kopiert; sie sind hier nicht einzeln aufgeführt (Prüfsummen: `SHA256SUMS.txt`).

## 7. Ablauf der Testläufe (Ehrlichkeit über Fehlschläge)

- **Browser-Tests der Version 1.0**, erster Lauf: 4 von 21 Tests schlugen fehl, jeweils wegen falscher Annahmen des Tests; sie deckten F01 und F02 auf. Beide sind seit Version 2.0 behoben.
- **Browser-Tests der Version 2.0.0:** Der Lauf auf dem eingefrorenen Stand bestand 43 von 43. Während der Entwicklung traten Fehlschläge auf, die in Zwischenständen nicht einzeln protokolliert wurden; bewusst festgehalten sind nur die folgenden, weil sie zum Verständnis der Tests gehören:
  - B33 (Bildschirmfotos): Die ersten Detailaufnahmen zeigten nur leere Wiese, weil die Kamera falsch ausgerichtet war. Der Test richtet sich jetzt auf den Schwerpunkt der Stadt aus und prüft, dass die Aufnahmen nicht leer sind.
  - B36 (Update-Erkennung): Der Test schlug zunächst fehl, weil er ohne S03 lief und weil `registration.update()` in Chrome ohne Bildschirm bei laufender Zeichenschleife nie fertig wurde. Der Test hält die Zeichenschleife jetzt an; das ist eine Eigenheit der Testumgebung. Auf echten Geräten wurde das nicht untersucht.
- **Web-Fassung 2.0.1:**
  - Beim ersten vollständigen Lauf schlugen B01 und B31 fehl, weil beide noch die Versionsnummer „2.0.0" erwarteten. Das war eine überholte Annahme der Tests, kein Fehler des Spiels; die Tests erwarten jetzt „2.0.1", der Lauf wurde komplett wiederholt und bestand 46 von 46.
  - B38 (Gegenprobe) wurde absichtlich so gebaut, dass er scheitern kann: Ohne `cache: "reload"` muss die alte Datei im Zwischenspeicher landen, sonst wäre die Vorkehrung unbewiesen. Sie landete dort (Abschnitt 5).
  - Die Prüfungen der Skripte (24 Tests) und der Docker-Dateien aus dem ersten Paket gehören nicht mehr zum Paket und wurden für 2.0.1 nicht wiederholt.
  - **B26 (Krieg, Tribut, Rückerstattung) schlug im ersten Prüflauf im entpackten ZIP einmal fehl** (Beziehung vor der Rückerstattung 12 Punkte niedriger als erwartet). Ursache war der Test, nicht das Spiel: In der Periode zwischen Tribut und Rückerstattung löst das Spiel mit etwa 3 % Wahrscheinlichkeit das zufällige Ereignis „Koalition“ aus; dabei sinkt die Beziehung aller Nachbarn um 12, wenn der Spieler weit übermächtig ist (die Teststadt ist es). Das ist beabsichtigtes Spielverhalten. Der Test hatte diesen Zufall nicht festgehalten. In 300 Wiederholungen des Szenarios schlug es 13-mal fehl (4,3 %), jedes Mal mit demselben Wert (−12,5). Der Test hält den Zufall in dieser einen Periode jetzt fest; damit schlug es in 500 Wiederholungen nie fehl. Die Spieldateien blieben unverändert. Derselbe Zufallsanteil steckte schon im Test der früher gelieferten Version 2.0.0 (`Meridian_PWA.zip`), dort konnte B26 also ebenfalls gelegentlich (etwa 4 %) ohne Spielfehler rot werden. Danach wurde die komplette Suite im Paketverzeichnis und anschließend im entpackten ZIP erneut ausgeführt (Abschnitt 3.2). Ob andere Tests mit Zufallsanteil ähnlich selten schwanken, wurde nicht systematisch untersucht; sie bestanden in allen bisherigen Läufen dieser Fassung.
