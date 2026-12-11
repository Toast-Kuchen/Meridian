# Bekannte Einschränkungen

*Testbericht · Stand 25.11.2026*

> Übernommen aus dem PDF des Pakets 2.0.1 (Stand 25.11.2026); Hinweise dazu in der [Übersicht](README.md).

Dieses Dokument nennt offen, was **nicht** oder **nur eingeschränkt** funktioniert, was bewusst anders gelöst wurde und worauf Sie achten müssen. Es gilt für die **Web-Fassung 2.0.1** und ergänzt die Testergebnisse. Frühere Einträge, die in Version 2.0 behoben wurden (kein Export/Import, nur Format 9, die Spielfehler F01 und F02), sind unten als „behoben“ vermerkt.

## 1. Spielstände

| ID | Einschränkung | Auswirkung | Was Sie tun können |
| --- | --- | --- | --- |
| E01 | *(behoben in Version 2.0)* Kein Export und Import von Spielständen | Version 2.0 bietet Export und Import als Datei oder Text (Menü → Spielstände, Export, Import) und drei Speicherplätze. | Regelmäßig exportieren. Exportiert wird immer der **gerade geladene** Stand; für jeden Platz laden und einzeln exportieren. |
| E02 | Spielstände sind an **Browser, Gerät und Adresse** gebunden | Dasselbe Spiel auf zwei Geräten, in zwei Browsern oder unter zwei Adressen (zum Beispiel GitHub Pages, `localhost` und der Doppelklick-Start aus dem Dateisystem) sind getrennte Stände. | Ein Gerät, ein Browser, eine Adresse; zum Wechsel Export und Import verwenden. |
| E03 | Auf iOS hat die installierte App einen **eigenen Speicher** getrennt vom Safari-Tab | Wer in Safari gespielt hat und dann die App startet, beginnt neu. | Von Anfang an nur die App nutzen, oder den Stand aus Safari exportieren und in der App importieren (so nicht auf einem iPhone geprüft, Abnahmetest A12). |
| E04 | Der Browser kann Websitedaten löschen | Spielstand weg nach „Verlauf und Websitedaten löschen“, Speicherknappheit oder langer Nichtnutzung. | Exportdatei als Sicherung aufbewahren. Die Exportdatei wird **nicht automatisch** erzeugt. |
| E05 | *(geändert)* Es werden die Formate 9 (Version 1.0) und 10 (Version 2.0) geladen | Alles andere wird verworfen und ein neues Spiel gestartet (Test B08). | Formatänderungen nur mit Migration (`Sys.migrate`). |
| E06 | Der Webserver sieht und sichert keine Spielstände | Es gibt keine Sicherung auf dem Server; ein Verlust des Browser-Speichers ist nicht rückholbar. | Exportdateien selbst aufbewahren (E04). |
| E07 | **Version 1.0 kann Spielstände der Version 2.0 nicht lesen** und überschreibt beim nächsten Speichern **Platz 1** | Beim Rückweg auf `Original_v1` geht der Stand in Platz 1 verloren, wenn er nicht exportiert wurde. Plätze 2 und 3 bleiben unberührt. | Vor dem Rückweg jeden benutzten Platz exportieren (siehe „Offline und Updates“, Abschnitt 5). |
| E08 | Ein Spielstand der Version 1.0 hat nach der Migration **keine Nachbarn** | Die neuen Nachbarn und das Ziel „Führende Macht“ gibt es nur in neuen Spielen. | Für Nachbarn ein neues Spiel beginnen. |
| E09 | Der Import ersetzt den laufenden Stand, ohne zu fragen, und prüft nur die Form der Datei, nicht den Inhalt von Texten | Ein versehentlicher Import überschreibt den aktuellen Stand im aktiven Platz bei der nächsten Speicherung. Eine fremde, absichtlich veränderte Datei könnte Anzeigetexte mit eigenem HTML füllen (Skripte laufen wegen der CSP nicht, Test B37; Sicherheitskonzept, Abschnitt 3). | Vor dem Import exportieren; nur eigene Exportdateien importieren. |

## 2. Auffälligkeiten und Grenzen im Spiel

| ID | Beobachtung | Auswirkung |
| --- | --- | --- |
| F01 | *(behoben in Version 2.0)* Nach einem verlorenen Angriff mit lauter beschädigten Wohnhäusern fiel die Einwohnerzahl auf 0. | Einwohner bleiben jetzt mindestens 2 (Test B10). |
| F02 | *(behoben in Version 2.0)* Bei gleichzeitigem Hunger und Aufstand hieß die Niederlage „Aufstand“. | Es bleibt der erste Grund, „Hungersnot“ (Test B09). |
| F03 | Das Gleichgewicht der neuen Regeln wurde **nicht mit Menschen** erprobt. | Ziele, Preise, Kriegsregeln und Diplomatie können zu leicht, zu schwer oder unübersichtlich sein. Zahlen lassen sich in `content.js`, `systems.js` und `diplo.js` ändern. |
| F04 | Beobachtungen aus Bot-Partien (Dokument „Testbot und Balance“): Münzen wachsen in langen Partien stark an (Maximum 77 120); wer die Ware am Markt kauft und sofort für einen Handelsauftrag liefert, macht Gewinn (Auftrag zahlt das 1,6-fache des Marktwertes); das Ziel „Führende Macht“ gelang dem Bot in 6 von 6 Partien, „Kulturstadt“ nur in 1 von 6, „Wehrhafte Festung“ in 3 von 6. | Möglicherweise Balance-Mängel. **Nichts davon wurde am Spiel geändert**, weil es nur Beobachtungen sind. |
| F05 | In Partien mit kriegerischen Nachbarn kann eine Stadt dauerhaft im Krieg stecken und über viele Angriffe ausbluten. In einer früheren Reihe endeten 3 von 42 Bot-Partien mit einer Niederlage durch Hungersnot. | Frieden ist möglich, verlangt aber Verteidigung, Reparationen oder Diplomatie. Ob das für Menschen zu hart ist, ist offen. |
| F06 | Der Testbot ist kein Mensch: Er spielt oft bis Periode 420, kauft in einzelnen Partien offenbar keine Nahrung nach, und ob er die Diplomatie sinnvoll nutzt, wurde nicht untersucht. | Bot-Siege zeigen, dass ein Pfad erreichbar ist, nicht dass er ausgewogen ist. |
| F07 | Die „Grafik Hoch“ braucht mehr Rechenleistung. | Auf einem Handy mit großer Stadt kann das Bild ruckeln; dann im Menü zurück auf „Standard“. Auf echten Geräten nicht geprüft (Abnahmetest A13). |
| F08 | Der Tag-Nacht-Wechsel und die fallenden Blätter/Blüten/Schnee gibt es nur in der Grafikstufe „Hoch“. | Beabsichtigt. |

## 3. Betrieb im Web

| ID | Einschränkung | Hinweis |
| --- | --- | --- |
| E10 | **Nicht getestet:** das echte GitHub Pages, Webspace anderer Anbieter, iPhone/Safari, Android, Firefox, Installation als App, Update-Ablauf und Rückweg auf echten Geräten (Testergebnisse, Abschnitt 4) | Getestet ist in Chrome 153 ohne Bildschirm, mit einem Testserver, der GitHub-Pages-Verhalten (10 Minuten Cache, keine eigenen Header) nachahmt. Der Abnahmetest im Testplan (A01 ff.) beschreibt, wie Sie es selbst prüfen. |
| E11 | Offline-Betrieb und Installation als App brauchen **HTTPS** (oder `localhost`) | Beim Doppelklick-Start aus dem Dateisystem startet das Spiel, aber ohne Offline-Zwischenspeicher (Test B39). |
| E12 | Auf Hostings ohne eigene Header (GitHub Pages) fehlen die Schutzregeln, die sich nur als Header setzen lassen: `frame-ancestors`, `X-Content-Type-Options`, `Permissions-Policy` | Die wichtigste Regel, die Content-Security-Policy, steht als `meta`-Tag in der Seite (Test B37). Das Spiel kann dadurch in fremde Seiten eingebettet werden; es hat keine Anmeldung und keine Aktionen mit Folgen. |
| E13 | Die Content-Security-Policy als `meta`-Tag ist nur in Chrome geprüft | Nach meinem Wissen unterstützen alle gängigen aktuellen Browser sie; Safari und Firefox habe ich nicht getestet. |
| E14 | Die Seite ist **öffentlich** erreichbar, sobald sie im Internet liegt | Es gibt keinen Zugriffsschutz (die Heimnetz-Beschränkung des ersten Pakets entfällt). Sie enthält nichts Geheimes; Spielstände liegen nur im Browser. |
| E15 | GitHub Pages lässt Browser Dateien 10 Minuten behalten | Nach einem Update kann die Seite kurz noch alt aussehen. Der Service Worker der Version 2.0.1 holt seine Dateien deshalb am HTTP-Cache vorbei (Test B38). Dass GitHub Pages `max-age=600` sendet, stammt aus öffentlichen Auskünften, ich habe die Header der echten Seite nicht selbst abgefragt. |
| E16 | In Chrome ohne Bildschirm hing `registration.update()`, solange die Zeichenschleife lief | Test B36 und B38 halten die Schleife an. Auf echten Geräten nicht beobachtet; der Browser prüft den Service Worker auch selbst. |
| E17 | Der Spielstand gehört zur Adresse der Seite | Bei einem Umzug der Seite auf eine andere Adresse beginnt ein neues Spiel; Export und Import verwenden. |

> **Hinweis:** Entfallen in der Web-Fassung (waren im ersten Paket, Version 2.0.0, enthalten): Betrieb auf dem Raspberry Pi mit Docker und Caddy, HTTPS mit lokaler Zertifizierungsstelle, die Installations-, Backup- und Wiederherstellungsskripte, die NAS-Sicherung und die zugehörigen Anleitungen. Ihre Einschränkungen gelten nicht mehr.

## 4. Dokumentation

| ID | Einschränkung | Hinweis |
| --- | --- | --- |
| E30 | Menünamen von iOS, Android, Windows, macOS und die Oberfläche von GitHub wurden nicht an echten Geräten und nicht auf GitHub geprüft | Sie können je nach Version abweichen; der Sinn der Schritte bleibt. |
| E31 | Die Tabellen der Spielmechanik (Gebäude, Technologien, Ziele, Szenarien, Meilensteine, Ereignisse) sind mit einem Skript aus dem laufenden Spielcode ausgelesen; die Erläuterungen zwischen den Tabellen sind von Hand geschrieben und gegen den Code geprüft | Bei Abweichungen gilt der Code. |

## 5. Abweichungen vom ursprünglichen Auftrag

## („Master-Prompt")

Die ursprüngliche Beschreibung stammte aus einem anderen Projekt (Rezeptverwaltung) und wurde auf Meridian übertragen. Folgendes entfällt oder wurde anders gelöst:

| Vorgabe der Vorlage | Umsetzung für Meridian | Begründung |
| --- | --- | --- |
| Rezepte, Einkaufsliste, Texterkennung (OCR), Import, Übersetzung, Bildsuche | entfällt | gehört nicht zu Meridian |
| Datenbank (CouchDB) und Synchronisierung zwischen Geräten | entfällt; Dokument „Offline und Updates" statt „Synchronisation" | Meridian hat kein Backend; Spielstände liegen im Browser |
| API-Dokumentation | Dokument „Spielmechanik" | Meridian hat keine Programmierschnittstelle |
| Backup mit Spezialprogramm (z. B. restic) | entfällt in der Web-Fassung (im ersten Paket: `tar.gz` auf ein Synology-NAS) | Meridian hat auf dem Server nichts zu sichern; Spielstände sichert der Spieler per Export |
| Passwortgeschützter Zugang | entfällt | iOS ruft `manifest.json` ohne Anmeldedaten ab; die Seite enthält nichts Geheimes |
| Tests auf echten Geräten (iPhone, Android) | Tests in Chrome ohne Bildschirm; Abnahmetest für Sie | in der Entwicklungsumgebung nicht möglich; nichts wurde als getestet ausgegeben, was nicht getestet ist |
| Änderungen am Spiel | Version 1.0 des Pakets: keine. **Version 2.0: umfangreiche Erweiterung** auf Wunsch des Besitzers (Technologien, Wirtschaft, Jahreszeiten, Ereignisse, Nachbarn, Grafik, Export/Import). **Version 2.0.1:** Content-Security-Policy und Referrer-Regel als `meta`-Tags, Service Worker holt Dateien frisch (`cache: "reload"`), Versionsnummer | Das Original liegt unverändert in `Original_v1/`. F01 und F02 wurden behoben; 2.0.1 ersetzt, was der Heimserver vorher mitbrachte. |
| Heimserver mit Raspberry Pi, Docker, Caddy, Skripten, NAS-Backup (Vorlage und erstes Paket) | entfällt in der Web-Fassung 2.0.1 | Wunsch des Besitzers: „Keine Docker-Variante, sondern komplett web-based“ |
