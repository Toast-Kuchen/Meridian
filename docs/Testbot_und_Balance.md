# Testbot und Balance (Version 2.0)

*Testbericht · Stand 25.11.2026*

> Übernommen aus dem PDF des Pakets 2.0.1 (Stand 25.11.2026); Hinweise dazu in der [Übersicht](README.md).

Dieses Dokument beschreibt den **Testbot**, die damit gespielten Reihen und die **Beobachtungen zum Gleichgewicht** der Regeln. Es ist ein Testbericht, keine Spielanleitung. Wichtigster Vorbehalt vorweg: **Ein Bot ist kein Mensch.** Dass der Bot ein Ziel erreicht, zeigt, dass der Weg spielbar ist; dass er es nicht erreicht, zeigt nur, dass *dieser Bot* es nicht geschafft hat. Zum Spielgefühl, zur Schwierigkeit für Menschen und zur Langzeitmotivation sagt dieses Dokument nichts.

## 1. Was der Bot ist

`tools/bot.js` wird in die laufende Spielseite eingespielt und spielt eine Partie bis zum Sieg, zur Niederlage oder bis zu einer Höchstzahl an Perioden (hier 420). Er benutzt dieselben Funktionen wie ein Mensch (Kosten prüfen, bauen, abreißen, forschen, Aufträge erfüllen, Verträge schließen, Perioden beenden) und verändert keine Vorräte von außen. Er sieht eine Vorhersage des nächsten Periodenschritts (Kopie des Spielstands, stiller Modus).

Spielweisen („Stile") gewichten Verteidigung, Wirtschaft, Wissen, Handel, Kultur und Diplomatie unterschiedlich: `baumeister`, `festung`, `haendler`, `gelehrter`, `kultur`, `diplomat`, `kriegsherr` und `zufall` (würfelt die Gewichte). Eine Partie wird mit Szenario, Ziel, Schwierigkeit, Zahl, Charakter und Stärke der Nachbarn sowie dem Stil festgelegt.

```text
node tools/run-bot.mjs '[{"goal":"hegemonie","scn":"kueste","style":"diplomat","diff":1,"nbn":2,"seed":1}]' 2 ergebnis.json
```

Der Zufallsstartwert (`seed`) macht Partien **nicht** vollständig reproduzierbar, weil das Spiel auch Zeitwerte verwendet. Gleiche Einstellungen können deshalb unterschiedlich enden. Der Bot gehört nicht zum Spielpaket der Spieler; er liegt in `tools/` und wird von den Tests B19, B34 und B35 benutzt.

## 2. Die Abschlussreihe

Nach dem Einfrieren des Spielcodes (Version 2.0.0, Cache `meridian-v22`) wurden **42 Partien** gespielt, je sechs pro Ziel mit gemischten Szenarien, Stilen, Schwierigkeiten und Nachbarn (Spielzeit insgesamt etwa 4 Minuten auf zwei parallelen Seiten).

> **Hinweis:** Die Web-Fassung 2.0.1 ändert die Spiellogik nicht (geändert sind nur `index.html`,

`service-worker.js` und die Versionsnummer in `content.js`). Die Bot-Reihe wurde deshalb **nicht**

> **wiederholt**; die Bot-Tests B19, B34 und B35 der Testsuite liefen auch mit 2.0.1 und bestanden (Testergebnisse).

| Ergebnis | Anzahl |
| --- | --- |
| Partien | 42 |
| Siege | 28 |
| Niederlagen | 0 |
| ohne Entscheidung nach 420 Perioden | 14 |
| Abstürze des Bots | 0 |
| Seiten- oder Konsolenfehler | 0 |
| Fehler bei Spielaktionen (vom Bot erfasst) | 0 |

### Siege je Ziel

| Ziel | Partien | Siege | Perioden bis zum Sieg |
| --- | --- | --- | --- |
| Blühende Stadt | 6 | 5 | 51, 68, 73, 81, 87 |
| Handelsmacht | 6 | 4 | 119, 132, 157, 328 |
| Hort des Wissens | 6 | 5 | 95, 100, 136, 136, 177 |
| Wehrhafte Festung | 6 | 3 | 110, 138, 300 |
| Kulturstadt | 6 | 1 | 151 |
| Harmonie | 6 | 4 | 106, 111, 125, 202 |
| Führende Macht | 6 | 6 | 94, 106, 122, 128, 134, 146 |

### Alle Partien im Einzelnen

Spalten: Szenario, Stil, Schwierigkeit (L/N/S), Nachbarn (Anzahl/Charakter), Ausgang, Perioden, Einwohner, Stufe, Technologien, abgewehrte/verlorene Überfälle.

| Nr | Ziel | Szenario | Stil | Schw. | Nachbarn | Ausgang | Per. | Einw. | Stufe | Tech | Überfälle |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Blühende Stadt | Flusstal | zufall | L | 2/friedlich | Sieg | 73 | 104 | 3 | 6 | 5/2 |
| 2 | Blühende Stadt | Flusstal | baumeister | N | 1/friedlich | Sieg | 68 | 100 | 3 | 0 | 3/4 |
| 3 | Blühende Stadt | Bergland | baumeister | S | 1/kriegerisch | Sieg | 51 | 100 | 3 | 3 | 2/4 |
| 4 | Blühende Stadt | Küstenland | zufall | S | 2/gemischt | Sieg | 87 | 100 | 3 | 0 | 1/8 |
| 5 | Blühende Stadt | Bergland | zufall | N | 2/kriegerisch | ohne Entscheidung | 420 | 36 | 2 | 2 | 2/92 |
| 6 | Handelsmacht | Flusstal | haendler | L | 2/friedlich | Sieg | 157 | 228 | 4 | 10 | 15/1 |
| 7 | Handelsmacht | Küstenland | haendler | S | 2/gemischt | Sieg | 119 | 228 | 4 | 9 | 11/4 |
| 8 | Blühende Stadt | Zufallsland | baumeister | L | 1/gemischt | Sieg | 81 | 100 | 3 | 1 | 3/4 |
| 9 | Hort des Wissens | Bergland | gelehrter | L | 3/kriegerisch | Sieg | 95 | 196 | 4 | 12 | 9/1 |
| 10 | Handelsmacht | Küstenland | zufall | N | 3/gemischt | Sieg | 132 | 308 | 5 | 12 | 11/5 |
| 11 | Handelsmacht | Zufallsland | zufall | S | 3/friedlich | Sieg | 328 | 248 | 4 | 7 | 6/32 |
| 12 | Hort des Wissens | Küstenland | zufall | L | 1/gemischt | Sieg | 177 | 272 | 5 | 12 | 12/7 |
| 13 | Hort des Wissens | Zufallsland | zufall | N | 1/friedlich | Sieg | 136 | 216 | 4 | 12 | 11/4 |
| 14 | Hort des Wissens | Zufallsland | gelehrter | S | 3/friedlich | Sieg | 136 | 272 | 5 | 12 | 11/5 |
| 15 | Hort des Wissens | Flusstal | zufall | S | 1/kriegerisch | ohne Entscheidung | 420 | 208 | 4 | 12 | 16/49 |
| 16 | Wehrhafte Festung | Zufallsland | zufall | L | 2/friedlich | Sieg | 110 | 160 | 4 | 10 | 3/0 |
| 17 | Hort des Wissens | Küstenland | gelehrter | N | 3/gemischt | Sieg | 100 | 204 | 4 | 12 | 7/3 |
| 18 | Wehrhafte Festung | Bergland | zufall | S | 2/gemischt | Sieg | 138 | 176 | 4 | 9 | 7/9 |
| 19 | Kulturstadt | Zufallsland | kultur | L | 2/friedlich | Sieg | 151 | 164 | 4 | 11 | 16/1 |
| 20 | Wehrhafte Festung | Küstenland | festung | L | 1/gemischt | ohne Entscheidung | 420 | 428 | 5 | 12 | 15/2 |
| 21 | Handelsmacht | Bergland | zufall | L | 3/kriegerisch | ohne Entscheidung | 420 | 124 | 3 | 12 | 40/8 |
| 22 | Kulturstadt | Flusstal | kultur | N | 2/kriegerisch | ohne Entscheidung | 420 | 92 | 3 | 2 | 0/48 |
| 23 | Kulturstadt | Flusstal | zufall | L | 3/kriegerisch | ohne Entscheidung | 420 | 212 | 4 | 12 | 41/12 |
| 24 | Kulturstadt | Bergland | zufall | N | 3/gemischt | ohne Entscheidung | 420 | 84 | 3 | 2 | 34/11 |
| 25 | Handelsmacht | Bergland | haendler | N | 2/kriegerisch | ohne Entscheidung | 420 | 68 | 3 | 12 | 20/28 |
| 26 | Harmonie | Bergland | zufall | L | 1/gemischt | Sieg | 125 | 120 | 3 | 2 | 2/11 |
| 27 | Harmonie | Bergland | diplomat | N | 3/gemischt | Sieg | 111 | 120 | 3 | 0 | 7/4 |
| 28 | Harmonie | Küstenland | zufall | N | 1/friedlich | Sieg | 106 | 124 | 3 | 0 | 5/7 |
| 29 | Harmonie | Flusstal | diplomat | L | 3/kriegerisch | ohne Entscheidung | 420 | 68 | 3 | 0 | 4/62 |
| 30 | Harmonie | Küstenland | diplomat | S | 3/friedlich | Sieg | 202 | 188 | 4 | 0 | 0/22 |
| 31 | Kulturstadt | Bergland | kultur | S | 2/gemischt | ohne Entscheidung | 420 | 84 | 3 | 2 | 1/80 |
| 32 | Harmonie | Zufallsland | zufall | S | 1/kriegerisch | ohne Entscheidung | 420 | 212 | 4 | 2 | 0/74 |
| 33 | Führende Macht | Küstenland | diplomat | N | 1/friedlich | Sieg | 128 | 256 | 5 | 11 | 13/1 |
| 34 | Kulturstadt | Küstenland | zufall | S | 3/friedlich | ohne Entscheidung | 420 | 88 | 3 | 0 | 1/48 |
| 35 | Führende Macht | Bergland | diplomat | L | 1/gemischt | Sieg | 94 | 168 | 4 | 7 | 6/3 |
| 36 | Führende Macht | Zufallsland | zufall | N | 2/kriegerisch | Sieg | 146 | 248 | 4 | 12 | 14/2 |
| 37 | Wehrhafte Festung | Zufallsland | festung | N | 1/friedlich | Sieg | 300 | 500 | 5 | 12 | 3/3 |
| 38 | Führende Macht | Zufallsland | diplomat | S | 1/kriegerisch | Sieg | 122 | 212 | 4 | 9 | 8/5 |
| 39 | Wehrhafte Festung | Flusstal | zufall | N | 2/kriegerisch | ohne Entscheidung | 420 | 44 | 2 | 12 | 23/23 |
| 40 | Führende Macht | Küstenland | zufall | L | 2/friedlich | Sieg | 134 | 300 | 5 | 12 | 14/0 |
| 41 | Führende Macht | Flusstal | zufall | S | 2/gemischt | Sieg | 106 | 168 | 4 | 8 | 8/3 |
| 42 | Wehrhafte Festung | Flusstal | festung | S | 1/kriegerisch | ohne Entscheidung | 420 | 164 | 4 | 12 | 17/32 |

## 3. Frühere Reihe mit demselben Spielcode

Eine Reihe davor (42 Partien, gleiche Einstellungen, andere Zufallswerte, Spiellogik unverändert) endete mit **31 Siegen und 3 Niederlagen durch Hungersnot**. Die Abschlussreihe oben hatte **keine** Niederlage. Beides stammt aus demselben Spiel; die Zahlen schwanken, weil die Partien zufallsabhängig sind. Die drei Niederlagen sehen so aus:

- Zwei Partien mit schwachen Nachbarn (Flusstal mit kriegerischen, Bergland mit gemischten Nachbarn): Die Stadt wurde über Dutzende Überfälle (24 bzw. 68 verlorene) geplündert, bis weder Vorrat noch Bevölkerung blieben (2 bzw. 7 Einwohner, Periode 103 bzw. 262). Ob der Bot die Diplomatie dabei sinnvoll genutzt hat, wurde nicht untersucht.
- Eine Partie im Küstenland mit 670 Einwohnern, 764 Gebäuden und 48 161 Münzen verhungerte in Periode 327 bei leerem Nahrungslager, während 11 069 Wissen ungenutzt lagen. Der Bot hat offenbar keine Nahrung nachgekauft (im Einzelnen nicht untersucht). Das spricht für einen **Mangel des Bots**, nicht für einen Regelfehler; ein Mensch könnte Nahrung am Markt kaufen.

Ursachen wurden nur oberflächlich untersucht. Es wurde **nichts am Spiel geändert**, um sie zu beheben.

## 4. Beobachtungen zum Gleichgewicht

Alles Folgende sind Beobachtungen aus Bot-Partien und aus dem Lesen der Regeln, **keine** bewiesenen Fehler. Am Spielcode wurde deshalb nichts geändert. Ob sie für Menschen stören, ist offen.

| Thema | Beobachtung | Mögliche Wirkung |
| --- | --- | --- |
| Münzinflation | Münzen sind nicht begrenzt und es gibt auf hohen Stufen kaum große Ausgaben. Unentschiedene Partien enden mit großen Beständen (Maximum der Abschlussreihe: 77 120 Münzen). | In langen Partien verlieren Münzen an Wert; Kauf am Markt ersetzt Produktion. |
| Münzen gegen Material | Kauf am Markt ist jederzeit möglich; der Marktfaktor ist auf 1,6 begrenzt. Wer viele Münzen hat, kauft Holz, Stein und Nahrung. | Reichtum überspielt Rohstoffknappheit; das Lager (Obergrenze) begrenzt es. |
| Aufträge gegen Kaufpreis | Ein Auftrag zahlt das 1,6-fache des Marktwertes, der Kauf kostet das 1,0-fache (bei Marktfaktor 1). Wer die Ware kauft und sofort liefert, gewinnt bis zu 60 %. Der Verkauf an den Markt (0,6-fach) ist dagegen verlustreich. In einer Partie (Ziel Handelsmacht, Bergland, Zufallsstil) erfüllte der Bot 79 Aufträge und hortete 38 226 Münzen, verfehlte das Ziel aber, weil die Stadt nur Stufe „Stadt" erreichte (Einwohner 124, nötig sind 150). | Dauerhafte Münzquelle neben der Produktion. Begrenzt durch höchstens 3 offene Aufträge und einen neuen alle 3 Perioden. |
| Bündnisse für Geld | Ein Geschenk (30 Münzen) verbessert die Beziehung um 12; Verträge hängen an Beziehungswerten. Verbündete helfen bei Angriffen. | Das Ziel „Führende Macht" gewann der Botin 6 von 6 Partien (Perioden 94 bis 146), alle anderen Ziele seltener. Es könnte für Menschen zu leicht sein. Nicht geprüft. |
| Kulturstadt | Nur 1 von 6 Partien gewonnen. Die Kathedrale braucht 250 Münzen, 120 Stein, 80 Holz und 20 Tuch, dazu Theater (10 Tuch), Bibliothek, Zufriedenheit ≥ 75 % und Stufe Residenzstadt. | Ob der Pfad für Menschen zu schwer ist oder der Bot ihn nur schlecht plant, ist unklar. |
| Wehrhafte Festung | 3 von 6 Partien gewonnen. Es sind Burg (Technologie „Wehrbau"), Verteidigung 35, 3 abgewehrte Angriffe und ein zerschlagenes Lager nötig. | Machbar, aber seltener als die übrigen Ziele; im Test B35 gewann der Bot in der beobachteten Partie nicht. |
| Kriegerische Nachbarn | In Partien mit kriegerischen Nachbarn verlor der Bot bis zu 92 Überfälle (Räuber und Nachbarn zusammen) und spielte dennoch weiter. | Ohne wirksame Diplomatie und Verteidigung ist eine Stadt dauerhaft im Krieg; Frieden ist möglich (Reparationen, Erschöpfung des Gegners). |
| Winter | Das Ernteloch im Winter (Felder ×0,55) wird durch Vorräte, Technologie „Vorratshaltung" oder Handel ausgeglichen. In der Abschlussreihe gab es keine Niederlage durch Hunger. | Winter wirken als Hürde vor allem in den ersten Jahren und bei Schwierigkeit „Schwer". |

## 5. Was das Ergebnis bedeutet – und was nicht

- **Gezeigt:** Alle sieben Siegpfade sind im Spiel erreichbar (der Bot hat jedes Ziel mindestens einmal gewonnen). In den 42 Partien traten keine Abstürze, keine Seiten- oder Konsolenfehler und keine ungültigen Werte auf.
- **Nicht gezeigt:** dass das Spiel für Menschen ausgewogen, verständlich oder unterhaltsam ist; dass die Reihenfolge der Ziele nach Schwierigkeit sinnvoll ist; dass Siege auf allen Schwierigkeiten gleichermaßen erreichbar sind (der Bot gewann auf „Leicht" in 10 von 14, auf „Normal" in 9 von 14 und auf „Schwer" in 9 von 14 Partien, das ist bei dieser Stichprobe kein belastbarer Unterschied).
- Der Bot spielt oft bis Periode 420 durch, ein Mensch wird kaum so lange spielen. Zahlen aus späten Perioden (Münzbestände) sind deshalb für menschliche Partien wenig aussagekräftig.
- Die Spielregeln wurden nach den Bot-Beobachtungen **nicht** weiter abgestimmt. Wer Zahlen ändern möchte, findet sie in `content.js` (Gebäude, Technologien, Ziele, Ereignisse, Szenarien), `systems.js` und `diplo.js` (Diplomatie).
