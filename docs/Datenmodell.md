# Datenmodell

*Dokumentation · Stand 25.11.2026*

> Übernommen aus dem PDF des Pakets 2.0.1 (Stand 25.11.2026); Hinweise dazu in der [Übersicht](README.md).

Meridian hat **keine Server-Datenbank**. Das einzige dauerhafte Datenmodell ist der Spielstand im Browser. Dieses Dokument beschreibt ihn so, wie er im Quellcode der Version 2.0 steht (`game.js`, `systems.js`, `diplo.js`). Der Quellcode ist im Zweifel maßgeblich.

## 1. Speicherort

| Merkmal | Wert |
| --- | --- |
| Technik | IndexedDB des Browsers |
| Datenbank | `meridian` (Version 1) |
| Objektspeicher | `kv` (Schlüssel/Wert) |
| Schlüssel | `save` (Platz 1), `save2` (Platz 2), `save3` (Platz 3) |
| Wert | `{ v: 10, S: <Spielzustand>, opt: { sound, music, gfx } }` |
| Aktiver Platz | im `localStorage` unter `meridian-slot` (Zahl 1 bis 3); die Grafikstufe zusätzlich unter `meridian-gfx` |
| Schreiben | verzögert 400 ms nach einer Änderung, beim Wechsel in den Hintergrund und bei „Speichern"; in einer Transaktion (atomar) |
| Reichweite | je Browser, je Gerät, je Adresse (Ursprung). Die installierte App und der Safari-Tab auf iOS haben getrennte Speicher. |

Gespeichert wird immer in den **aktiven Platz**. Die Plätze wechselt man über Menü → „Spielstände, Export, Import": „Platz n – hierhin speichern und wechseln" schreibt den laufenden Stand in Platz n und macht ihn aktiv, „Platz n laden" ersetzt den laufenden Stand durch den Inhalt von Platz n.

## 2. Laden, Gültigkeitsprüfung und Migration

Beim Start wird der aktive Platz gelesen. Ein Eintrag wird nur übernommen, wenn

- `v` genau `9` (Version 1.0) oder `10` (Version 2.0) ist und
- `S` mit `exp`, `cz` (Lage des Räuberlagers), `camp`, `zones`, `res` und `turn` vorhanden ist und
- `S.map` exakt 48 × 48 = 2304 Einträge hat.

Andernfalls wird der Eintrag **verworfen**: Ist der aktive Platz nicht Platz 1, versucht das Spiel Platz 1; gibt es auch dort nichts Gültiges, beginnt ein neues Spiel mit Anleitung. Der Test B08 prüft das mit einem Eintrag der Version 3.

**Migration (**`Sys.migrate`**).** Jeder geladene Stand wird ergänzt, ohne vorhandene Werte zu ändern: fehlende Waren auf 0, Forschung leer, Ziel „klassisch", Szenario „Zufallsland", Schwierigkeit „Normal", leere Listen für Aufträge, Chronik, offene Entscheidungen und Nachbarn, Ansehen 50, Marktfaktoren 1; die Stadtstufe wird aus der Einwohnerzahl neu bestimmt. Ein Spielstand der Version 1.0 hat danach **keine Nachbarn** (Test B29 lädt einen echten Stand mit 289 Gebäuden und spielt weiter).

> **Wichtig:** Für Updates gilt: Ändert eine künftige Version die Formatnummer, muss `Sys.migrate` die alten Stände ergänzen, sonst gehen sie verloren.

> **Wichtig:** Für den Rückweg gilt: **Version 1.0 liest nur Format 9.** Ein Spielstand der Version 2.0 wird dort verworfen; Version 1.0 beginnt ein neues Spiel und überschreibt beim nächsten Speichern Platz 1. Siehe „Offline und Updates", Abschnitt 5.

## 3. Export und Import

|  | Inhalt |
| --- | --- |
| Export | `{ "app": "meridian", "v": 10, "S": …, "opt": … }` als Datei (`meridian-spielstand-P<Periode>.json`) oder als Text zum Kopieren. Exportiert wird **immer der gerade geladene Stand**, nicht der Inhalt eines anderen Platzes. |
| Import | Datei oder eingefügter Text; geprüft wie in Abschnitt 2 (Format 9 oder 10, gültige Karte usw.), danach migriert. Der Import **ersetzt den laufenden Stand**; gespeichert wird er im aktiven Platz mit der nächsten Speicherung. Bei ungültigem Inhalt erscheint eine Meldung, der laufende Stand bleibt. |

## 4. Der Spielzustand

`S`

Auszug der wichtigsten Felder (aus dem Quellcode abgeleitet; nicht abschließend).

### 4.1 Aus Version 1.0 (unverändert in Bedeutung)

| Feld | Bedeutung |
| --- | --- |
| `turn` | aktuelle Periode (beginnt bei 1) |
| `stage` | Stadtstufe 1 bis 5 (Siedlung, Dorf, Stadt, Residenzstadt, Metropole) |
| `pop` | Einwohnerzahl (Start 6) |
| `sat` | Zufriedenheit in Prozent (Start 60) |
| `tax` | Steuerstufe 0 bis 4 (Start 2 = normal) |
| `res` | Vorräte (11 Waren, siehe 4.2) |
| `map` | 2304 Zahlen: 0 Wiese, 1 Wald, 2 Wasser, 3 Hügel |
| `rs` | Restvorkommen je Feld (Wald 10, Hügel 15, manche Gewässer 10) |
| `bld` | Liste der Gebäude: `{id, x, y, t, lv?, dmg?}`; `t` = verbleibende Bauperioden, `lv` = Hausstufe, `dmg` = beschädigt |
| `zones` | 9 Gebiete (3 × 3): 1 = erschlossen |
| `exp` | 9 Gebiete: 1 = erkundet |
| `zt` | Eigenschaft je Gebiet: fruchtbar, erzreich, fischreich, Wald, Handel |
| `cz`, `camp` | Gebiet und Koordinaten des Räuberlagers |
| `raid`, `peace`, `nr`, `rep` | laufender Überfall, Friedensperioden, Periode des nächsten Angriffs, letzter Bericht |
| `scout` | laufende Erkundung `{z, left}` |
| `laws`, `cn` | gültige Gesetze und aktuelle Ratsanträge |
| `mk` | Marktpreisfaktoren je Ware (0,6 bis 1,6) |
| `fam`, `unr` | Perioden mit Hunger bzw. Unruhe in Folge |
| `won`, `lost` | Sieg (0/1) bzw. Niederlagengrund (Text) |
| `log`, `hist` | Ereignisprotokoll und Verlauf `[Periode, Einwohner, Zufriedenheit]` |
| Zähler | u. a. `maxPop`, `rw`/`rd` (gewonnene/verlorene Überfälle), `ts`/`trc` (Handel), `nl` (Ratsbeschlüsse), `sp` (Seuchen), `fh` (Hungerperioden) |

### 4.2 Neu in Version 2.0

| Feld | Bedeutung |
| --- | --- |
| `res` | jetzt 11 Waren: `food`, `wood`, `stone`, `tools`, `coins`, `ore`, `iron`, `wool`, `cloth`, `beer`, `know` (Wissen). Münzen und Wissen sind nicht durch das Lager begrenzt. |
| `scn`, `goal`, `diff` | Szenario (`zufall`, `fluss`, `berg`, `kueste`), Siegziel (`klassisch`, `wohlstand`, `wissen`, `wehr`, `kultur`, `harmonie`, `hegemonie`, `frei`), Schwierigkeit 0 bis 2 (Leicht, Normal, Schwer) |
| `tk` | erforschte Technologien (Zuordnung Kennung → 1) |
| `tcur` | laufende Forschung `{id, left}` oder `null` |
| `mi` | erreichte Meilensteine |
| `ords`, `od` | offene Handelsaufträge (höchstens 3) und Zahl der erfüllten Aufträge |
| `md` | zeitlich begrenzte Wirkungen (z. B. `blight` = Missernte, `duerre` = Dürre) |
| `ch` | Zustand der Ereignisketten (`eremit`, `fremde`, `prediger`) |
| `pend` | offene Entscheidungen (Ereignisse, die auf eine Antwort warten) |
| `chr` | Chronik: Liste `[Periode, Text]` (höchstens 160 Einträge) |
| `hs`, `hg` | Zähler „Perioden in Folge" für die Ziele Harmonie (Zufriedenheit ≥ 80 % ohne Hunger) und Führende Macht (alle Nachbarn verbündet oder tributpflichtig, kein Krieg) |
| `cd`, `ps` | Zähler: zerschlagene Räuberlager, geschlossene Friedensverträge |
| `dr` | Ansehen bei den Nachbarn, 0 bis 100 (Start 50) |
| `nb` | Liste der Nachbarn (Abschnitt 4.3), leer bei 0 Nachbarn oder nach Migration aus Version 1.0 |
| `pt`, `ti` | Statistik: erzeugte Waren je Ware, eingenommene Steuern |
| `bn` | Dialoge, die nach dem Periodenwechsel angezeigt werden (kurzlebig) |

Die Jahreszeit wird nicht gespeichert, sondern aus `turn` berechnet (3 Perioden je Jahreszeit, 12 je Jahr).

### 4.3 Ein Nachbar ( S.nb[i] )

| Feld | Bedeutung |
| --- | --- |
| `id`, `nm`, `p`, `col` | Nummer, Name, Charakter (`haendler`, `krieger`, `ehre`, `listig`, `fried`), Farbe |
| `x`, `y`, `mid` | Lage der Siedlung außerhalb der Karte, angrenzendes Gebiet |
| `known`, `alive` | schon entdeckt; noch vorhanden (ein Nachbar kann erobert werden) |
| `mil`, `sc`, `wealth` | Militärstärke, Stärkefaktor, Reichtum |
| `rel` | Beziehung zu dir, −100 bis 100 |
| `tre` | Verträge `{trade, peace, ally}`: 0 = kein Vertrag, sonst die **Periode des Abschlusses** (daraus folgt die Frist für den Widerruf) |
| `war`, `vas` | im Krieg mit dir; tributpflichtig |
| `trib`, `tl`, `took` | Tribut je Periode, Restdauer der Tributpflicht in Perioden, bisher erhaltener Tribut (Betrag der „Rückerstattung") |
| `wt`, `exh` | Krieg: Perioden bis zum nächsten Angriff, Erschöpfung des Gegners |
| `cf`, `sup`, `ask`, `meet` | weitere Zähler (Schonfrist nach Frieden oder Forderung, Unterstützung durch Verbündete, Hilfsbitten, Zeitpunkt der Begegnung); Bedeutung im Quellcode `diplo.js` |
| `rl`, `wr`, `al` | Beziehungen zu den anderen Nachbarn (je Nachbar), mit wem er im Krieg bzw. verbündet ist |

Die Regeln dazu stehen im Dokument „Diplomatie und Nachbarn".

## 5. Optionen

`opt`

`{ sound: 1, music: 1, gfx: 'std' | 'hi' }`: Ton, Hintergrundklang und Grafikstufe. Die Option `gfx` wird beim Start angewendet (Test B16 prüft, dass „Hoch" nach dem Neuladen erhalten bleibt).

## 6. Statische Daten im Code

Gebäudetypen (`B` in `game.js`, die 22 neuen in `content.js`), Technologien, Ziele, Szenarien, Meilensteine, Schwierigkeitsstufen, Gesetze, Ereignisse, Preise und Persönlichkeiten der Nachbarn sind **im Quellcode** festgelegt und nicht Teil des Spielstands. Eine Änderung dieser Werte in einer neuen Version wirkt sich daher auch auf bestehende Spielstände aus (z. B. neue Baukosten).

## 7. Was auf dem Server liegt

| Daten | Ort | Hinweis |
| --- | --- | --- |
| Spieldateien | beim Hosting (z. B. GitHub Pages) | die 17 Dateien aus `site/` (Version 2.0.1) |

Sonst nichts: keine Konfiguration, keine Zugangsdaten, keine Zertifikate, keine Datenbank. Spielstände liegen **nicht** auf dem Server, sondern im Browser des Spielers.
