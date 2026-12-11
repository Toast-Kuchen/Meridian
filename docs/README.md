# Dokumentation

Diese Dokumente stammen aus dem Paket `Meridian_Web.zip` (Version 2.0.1, Stand 25.11.2026). Sie lagen dort als PDF und sind hier als Markdown übernommen, damit sie im Repository durchsuchbar und änderbar sind. Der Quellcode ist im Zweifel maßgeblich.

## Was beim Übernehmen anders ist

- **Pfade:** Wo `site/` steht, liegen die Dateien im Repository in der **Wurzel** (flaches Layout). Wo `tests/` und `tools/` stehen, ist es dasselbe wie hier.
- **Verweise auf das Paket** (ZIP, `Original_v1/`, `SHA256SUMS.txt`, `LIESMICH.pdf`, Docker, Heimserver, Veröffentlichen per „Upload files“) beschreiben das frühere Paket. Für das Repository gelten die [README](../README.md), der [CHANGELOG](../CHANGELOG.md) und die [CLAUDE.md](../CLAUDE.md).
- **Abbildungen** (Testaufnahmen) sind nicht übernommen, nur ihre Unterschriften. Die Bilder lassen sich mit `npm test` neu erzeugen (Test B33, Ausgabe in `tests/results/`).
- **Zahlen und Aussagen** (46 Tests, Cache `meridian-v23`, „Stand 25.11.2026“) gelten für Version 2.0.1 im Paket. Ändert sich das Spiel, die betroffenen Dokumente mitpflegen.

## Spiel und Technik

| Dokument | Inhalt |
| --- | --- |
| [Neu_in_Version_2_0](Neu_in_Version_2_0.md) | Was Version 2.0 gegenüber 1.0 neu macht |
| [Spielmechanik](Spielmechanik.md) | Spielregeln: Ziele, Karte, Gebäude, Wirtschaft, Perioden, Technologien, Ereignisse (aus dem Spielcode ausgelesen) |
| [Diplomatie_und_Nachbarn](Diplomatie_und_Nachbarn.md) | Regeln zu Nachbarsiedlungen, Verträgen, Krieg und Frieden |
| [Architektur](Architektur.md) | Aufbau des Spiels, Dateien, Laufzeitablauf, Entscheidungen |
| [Datenmodell](Datenmodell.md) | Spielstand im Browser (IndexedDB, Format 10), Migration, Export und Import |
| [Offline_und_Updates](Offline_und_Updates.md) | Service Worker, Offline-Betrieb, Update-Erkennung |
| [Sicherheitskonzept](Sicherheitskonzept.md) | Content-Security-Policy, Datenschutz, was beim Veröffentlichen zu beachten ist |
| [Projektstruktur](Projektstruktur.md) | Dateien des früheren Pakets (im Repository siehe [README](../README.md)) |
| [LIESMICH](LIESMICH.md) | Anleitung des früheren Pakets: ausprobieren, veröffentlichen, installieren, aktualisieren, Spielstände, Rückfall, Fehlersuche |

## Tests

| Dokument | Inhalt |
| --- | --- |
| [Testplan](Testplan.md) | Was geprüft wird, womit und mit welcher Erwartung; Abnahmetest auf echten Geräten |
| [Testergebnisse](Testergebnisse.md) | Ergebnisse der 46 Tests, getrennt nach getestet, teilweise getestet, nicht getestet |
| [Testbot_und_Balance](Testbot_und_Balance.md) | Der Test-Bot, seine Partien und Beobachtungen zum Gleichgewicht |
| [Bekannte_Einschraenkungen](Bekannte_Einschraenkungen.md) | Was nicht oder nur eingeschränkt funktioniert und worauf zu achten ist |

Die Änderungsgeschichte steht im [CHANGELOG](../CHANGELOG.md) im Hauptordner.
