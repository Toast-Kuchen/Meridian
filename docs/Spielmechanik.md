# Spielmechanik (Version 2.0)

*Dokumentation · Stand 25.11.2026*

> Übernommen aus dem PDF des Pakets 2.0.1 (Stand 25.11.2026); Hinweise dazu in der [Übersicht](README.md).

Dieses Dokument ersetzt die „API-Dokumentation" einer Server-Anwendung: Meridian hat keine Programmierschnittstelle. Es beschreibt die **Spielregeln der Version 2.0**, wie sie im Quellcode umgesetzt sind (`game.js`, `content.js`, `systems.js`, `diplo.js`). Die Tabellen der Gebäude, Technologien, Ziele, Szenarien, Meilensteine und Ereignisse wurden **nicht von Hand abgeschrieben, sondern mit einem Skript aus dem laufenden Spielcode ausgelesen**. Der Quellcode ist im Zweifel maßgeblich. Die Regeln zu den Nachbarn stehen im eigenen Dokument „Diplomatie und Nachbarn".

Entfernungsangaben („Umkreis") sind in **Spielfeldern** angegeben, so wie die Beschreibungen im Spiel sie nennen. Ein Spielfeld entspricht einem Gebäude von 2 × 2 Kartenfeldern; im Code stehen deshalb die doppelten Zahlen (Brunnen: 6).

## 1. Ziele, Sieg und Niederlage

Vor dem Spiel wird ein **Ziel** gewählt (Menü → Neues Spiel). Das Spiel ist gewonnen, sobald **am Ende einer Periode alle Bedingungen des Ziels gleichzeitig erfüllt sind**. Jedes Szenario schlägt ein Ziel vor; es kann geändert werden. „Führende Macht" gibt es nur, wenn mindestens ein Nachbar eingestellt ist.

| Ziel | Bedingungen |
| --- | --- |
| Blühende Stadt | 100 Einwohner, 60 % Zufriedenheit, 20 Nahrung und 100 Münzen. |
| Handelsmacht | Residenzstadt, 1500 Münzen, 5 Handelsaufträge erfüllt und ein Handelskontor. |
| Hort des Wissens | Alle 12 Technologien erforscht und eine Universität gebaut. |
| Wehrhafte Festung | Burg gebaut, Verteidigung ≥ 35, 3 Angriffe abgewehrt und ein Räuberlager zerschlagen. |
| Kulturstadt | Kathedrale, Theater und Bibliothek, Zufriedenheit ≥ 75 %, Residenzstadt. |
| Harmonie | 120 Einwohner und 10 Perioden in Folge Zufriedenheit ≥ 80 % ohne Hunger. |
| Führende Macht | Stufe Stadt, alle Nachbarn sind Verbündete oder Tributpflichtige, kein Krieg, 10 Perioden in Folge. |
| Freies Spiel | Kein Sieg: baue, forsche und verhandle, solange du magst. |

Die Zähler für „10 Perioden in Folge" (Harmonie, Führende Macht) beginnen bei jeder Unterbrechung von vorn. Mit dem Sieg ist die Partie beendet: Die Stadt lässt sich noch ansehen, weitere Aktionen sind gesperrt; „Neues Spiel" startet eine neue Partie. Das „Freie Spiel" kennt keinen Sieg.

| Niederlage | Auslöser |
| --- | --- |
| Hungersnot | 4 Perioden in Folge zu wenig Nahrung für alle Einwohner |
| Aufstand | 3 Perioden in Folge Zufriedenheit unter 20 % |

Wenn in derselben Periode beides eintritt, bleibt der zuerst festgestellte Grund erhalten (Fehler F02 der Version 1.0, behoben).

## 2. Karte, Gebiete, Szenarien, Schwierigkeit

- 48 × 48 Felder, eingeteilt in 3 × 3 = 9 **Gebiete** zu je 16 × 16 Feldern. Geländearten: Wiese, Wald, Wasser, Hügel.
- Start: nur das mittlere Gebiet ist erschlossen. Eine Startstadt besteht aus Gemeindehaus, 2 Wohnhäusern, 1 Bauernhof und 2 Wegen. Das Raubritterlager liegt in einem zufälligen Randgebiet.
- Jedes Gebiet hat eine **Eigenschaft** (+30 % auf passende Gebäude): fruchtbares Land (Bauernhöfe), erzreiche Berge (Steinbrüche), fischreiche Küste (Fischerhütten), dichter Wald (Holzfäller), Handelsplatz (Marktplätze und Gasthäuser).
- **Erkunden:** Ein Erkundungstrupp (15 Münzen, 6 Nahrung, 1 Periode) macht ein angrenzendes Gebiet sichtbar. Ein Gebiet lässt sich nur **erschließen**, wenn es erkundet ist und an ein erschlossenes grenzt.
- **Erschließungskosten** (n = Zahl bereits erschlossener Gebiete): 30·n Münzen, 15·n Holz, 10·n Stein. Ab 3 erschlossenen Gebieten ist Stufe „Dorf" nötig, ab 6 Stufe „Stadt".
- Die Nachbarsiedlungen liegen **außerhalb** der Karte (Norden, Osten, Süden, Westen); siehe Diplomatie.

### Szenarien

Alle Szenarien verändern die Karte und addieren Startvorräte zum Normalstart (Nahrung 20, Holz 30, Stein 6, Werkzeug 3, Münzen 40, jeweils mal Faktor der Schwierigkeit).

| Szenario | Beschreibung | Zusatz zum Start | Vorgeschlagenes Ziel |
| --- | --- | --- | --- |
| Zufallsland | Zufällige Karte wie im Original: Wald, Hügel, ein Fluss. | – | Blühende Stadt |
| Flusstal | Breiter Fluss, viel Wiese, wenig Berge. Reich an Nahrung, arm an Stein. | +30 Nahrung, +30 Holz, +4 Stein | Handelsmacht |
| Bergland | Viele Hügel und Wälder, Erz und Stein im Überfluss, aber wenig Ackerland. | +14 Stein, +5 Werkzeuge, +18 Nahrung | Wehrhafte Festung |
| Küstenland | Meer im Süden, fischreiche Küste, Platz für einen Hafen. | +24 Nahrung, +50 Münzen | Kulturstadt |

### Schwierigkeit

| Stufe | Räuberstärke | Nachbarstärke | Startvorräte | Winter | Beschreibung |
| --- | --- | --- | --- | --- | --- |
| Leicht | ×0,75 | ×0,8 | ×1,25 | Verlust ×0,6 | Schwächere Angriffe, milderer Winter, mehr Startkapital. |
| Normal | ×1 | ×1 | ×1 | Verlust ×1 | So war das Spiel gedacht. |
| Schwer | ×1,3 | ×1,3 | ×0,85 | Verlust ×1,2 | Stärkere Angriffe und Nachbarn, härterer Winter. |

„Winter" bezieht sich auf den Ertragsverlust der Felder und Fischerhütten im Winter (Abschnitt 7).

## 3. Waren

Elf Waren. **Nahrung, Holz, Stein, Werkzeug** und **Münzen** gibt es von Anfang an; **Erz, Eisen, Wolle, Tuch, Bier** entstehen in den Produktionsketten (Abschnitt 5), **Wissen** in den Kulturgebäuden. Das Lager fasst zu Beginn 20 je Ware, dazu kommen das Gemeindehaus je Stufe und Lagerhäuser (je +100); die Technologie „Vorratshaltung" erhöht alles um 50. Überschuss verfällt, das Spiel meldet „Lager voll". **Münzen und Wissen sind nicht begrenzt.**

| Ware | Grundpreis am Markt je Stück |
| --- | --- |
| Nahrung | 1,5 Münzen |
| Holz | 2 Münzen |
| Stein | 2,4 Münzen |
| Werkzeuge | 6 Münzen |
| Erz | 3,2 Münzen |
| Eisen | 7 Münzen |
| Wolle | 2,6 Münzen |
| Tuch | 5,5 Münzen |
| Bier | 4 Münzen |

Startwerte (Normal): Nahrung 20, Holz 30, Stein 6, Werkzeug 3, Münzen 40.

## 4. Stufen der Stadt

| Stufe | Name | Beginnt bei Einwohnern | Gemeindehaus heißt | Lager des Gemeindehauses |
| --- | --- | --- | --- | --- |
| 1 | Siedlung | Start | Gemeindehaus | 100 |
| 2 | Dorf | ≥ 25 | Dorfzentrum | 200 |
| 3 | Stadt | ≥ 60 | Rathaus | 400 |
| 4 | Residenzstadt | ≥ 150 | Residenz | 650 |
| 5 | Metropole | ≥ 250 | Hauptstadtpalast | 900 |

Mit jeder Stufe werden Gebäude freigeschaltet (Spalte „Stufe" in Abschnitt 5), die Zahl gleichzeitiger Gesetze steigt (Stufe der Stadt, mit „Rechtswesen" +1) und weitere Gebiete werden erschließbar. Die Stufe richtet sich nach den aktuellen Einwohnern; sie wird auch beim Laden eines Spielstandes neu bestimmt.

## 5. Gebäude und Produktionsketten

Alle Gebäude müssen **an das Wegenetz angebunden** sein (benachbart zu einem Weg, der vom Gemeindehaus oder Lagerhaus aus zusammenhängt). Nicht angebundene oder beschädigte Gebäude liefern weder Wohnraum noch Arbeit noch Erträge. Die Bauzeit steht in Perioden (Technologie „Kranbau" kürzt Bauzeiten ab 2 Perioden um eine). **Abreißen** (außer Gemeindehaus) erstattet die Hälfte der Baukosten, abgerundet.

Spalten: **Plätze** = Arbeitsplätze (A) oder Wohnplätze (W). **Erzeugt** gilt bei voller Besetzung je Periode; **Verbraucht** wird dafür vorher aus dem Lager entnommen (fehlt es, ruht der Betrieb). **Gesperrt bis** nennt die nötige Technologie.

### Rohstoffe

| Gebäude | Stufe | Kosten | Bauzeit | Plätze | Erzeugt | Verbraucht | Besonderes | Gesperrt bis |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Holzfäller | 1 | 8 Holz, 5 Münzen | 1 | 2 A | 6 Holz | – | – | – |
| Steinbruch | 1 | 10 Holz, 2 Werkzeuge, 10 Münzen | 1 | 3 A | 4 Stein | – | – | – |
| Erzmine | 2 | 15 Holz, 3 Werkzeuge, 15 Münzen | 2 | 3 A | 3 Erz | – | – | – |
| Schäferei | 2 | 15 Holz, 12 Münzen | 1 | 2 A | 3 Wolle | – | – | – |

### Gewerbe

| Gebäude | Stufe | Kosten | Bauzeit | Plätze | Erzeugt | Verbraucht | Besonderes | Gesperrt bis |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Schmiede | 2 | 15 Holz, 10 Stein, 20 Münzen | 2 | 2 A | 2 Werkzeuge | 2 Holz, 1 Stein | – | – |
| Schmelze | 2 | 20 Holz, 15 Stein, 30 Münzen | 2 | 2 A | 2 Eisen | 3 Erz, 2 Holz | – | – |
| Weberei | 2 | 20 Holz, 8 Stein, 25 Münzen | 2 | 2 A | 2 Tuch | 3 Wolle | – | – |
| Brauerei | 2 | 20 Holz, 10 Stein, 25 Münzen | 2 | 2 A | 3 Bier | 3 Nahrung | – | – |
| Münzprägerei | 4 | 30 Holz, 30 Stein, 120 Münzen | 3 | 3 A | 10 Münzen | 1 Eisen | – | Zunftwesen |

### Versorgung

| Gebäude | Stufe | Kosten | Bauzeit | Plätze | Erzeugt | Verbraucht | Besonderes | Gesperrt bis |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Bauernhof | 1 | 15 Holz, 10 Münzen | 1 | 3 A | 8 Nahrung | – | – | – |
| Fischerhütte | 1 | 15 Holz, 1 Werkzeuge, 10 Münzen | 1 | 2 A | 6 Nahrung | – | nur am Wasser | – |
| Obstgarten | 2 | 12 Holz, 10 Münzen | 1 | 2 A | 4 Nahrung | – | – | Obst- und Viehzucht |
| Viehweide | 2 | 18 Holz, 15 Münzen | 1 | 2 A | 4 Nahrung, 1 Wolle | – | – | Obst- und Viehzucht |
| Mühle | 2 | 20 Holz, 10 Stein, 25 Münzen | 2 | 2 A | 7 Nahrung | 4 Nahrung | – | – |
| Bäckerei | 2 | 15 Holz, 10 Stein, 20 Münzen | 2 | 2 A | 5 Nahrung | 3 Nahrung | – | – |

### Wohnen

| Gebäude | Stufe | Kosten | Bauzeit | Plätze | Erzeugt | Verbraucht | Besonderes | Gesperrt bis |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Wohnhaus | 1 | 10 Holz, 5 Münzen | 1 | 4 W | – | – | – | – |
| Mietshaus | 4 | 25 Holz, 25 Stein, 40 Münzen | 2 | 16 W | – | – | – | – |
| Brunnen | 1 | 8 Stein, 5 Münzen | 1 | – | – | – | Zufriedenheit +8 im Umkreis 3 | – |
| Gasthaus | 2 | 25 Holz, 15 Stein, 35 Münzen | 2 | 2 A | 3 Münzen | – | Zufriedenheit +10 im Umkreis 4 | – |
| Kapelle | 2 | 20 Holz, 15 Stein, 25 Münzen | 2 | 1 A | – | – | Zufriedenheit +10 im Umkreis 4 | – |
| Badehaus | 3 | 25 Holz, 20 Stein, 40 Münzen | 2 | 2 A | – | – | Zufriedenheit +10 im Umkreis 4 | Heilkunde |
| Spital | 3 | 30 Holz, 30 Stein, 50 Münzen | 3 | 3 A | – | – | Zufriedenheit +8 im Umkreis 5 | – |
| Feuerwache | 2 | 20 Holz, 10 Stein, 25 Münzen | 1 | 2 A | – | – | Brandschutz im Umkreis 4 | – |

### Kultur

| Gebäude | Stufe | Kosten | Bauzeit | Plätze | Erzeugt | Verbraucht | Besonderes | Gesperrt bis |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Schule | 2 | 25 Holz, 10 Stein, 30 Münzen | 2 | 2 A | 2 Wissen | – | – | – |
| Bibliothek | 3 | 30 Holz, 30 Stein, 60 Münzen | 3 | 3 A | 4 Wissen | – | – | – |
| Gelehrtenturm | 4 | 40 Holz, 50 Stein, 10 Eisen, 100 Münzen | 3 | 3 A | 7 Wissen | – | – | – |
| Theater | 4 | 40 Holz, 40 Stein, 10 Tuch, 80 Münzen | 3 | 3 A | – | – | Zufriedenheit +16 im Umkreis 5 | – |
| Kathedrale | 4 | 80 Holz, 120 Stein, 20 Tuch, 250 Münzen | 5 | 3 A | – | – | Zufriedenheit +25 im Umkreis 6; Wunderbau | – |
| Universität | 4 | 80 Holz, 80 Stein, 10 Eisen, 40 Wissen, 250 Münzen | 5 | 5 A | 10 Wissen | – | Wunderbau | – |

### Handel

| Gebäude | Stufe | Kosten | Bauzeit | Plätze | Erzeugt | Verbraucht | Besonderes | Gesperrt bis |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Weg | 1 | 1 Münzen | 0 | – | – | – | – | – |
| Lagerhaus | 2 | 25 Holz, 15 Stein | 2 | – | – | – | Lager +100 | – |
| Marktplatz | 1 | 20 Holz, 10 Stein, 30 Münzen | 1 | 2 A | 5 Münzen | – | Zufriedenheit +20 im Umkreis 4 | – |
| Handelskontor | 3 | 30 Holz, 20 Stein, 60 Münzen | 2 | 3 A | 4 Münzen | – | – | Rechtswesen |
| Hafen | 3 | 40 Holz, 20 Stein, 70 Münzen | 3 | 3 A | 6 Münzen | – | nur am Wasser | – |

### Militär

| Gebäude | Stufe | Kosten | Bauzeit | Plätze | Erzeugt | Verbraucht | Besonderes | Gesperrt bis |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Wachturm | 1 | 15 Holz, 20 Stein, 15 Münzen | 1 | 1 A | – | – | Verteidigung 4; Schutz vor Plünderung im Umkreis 3 | – |
| Wachhaus | 2 | 15 Holz, 15 Stein, 4 Werkzeuge, 25 Münzen | 2 | 3 A | – | – | Verteidigung 6; Schutz vor Plünderung im Umkreis 3 | – |
| Stadtmauer | 1 | 6 Stein, 2 Münzen | 1 | – | – | – | Verteidigung 1; Schutz vor Plünderung im Umkreis 2 | – |
| Kaserne | 3 | 30 Holz, 25 Stein, 5 Eisen, 60 Münzen | 3 | 4 A | – | – | Verteidigung 8; Schutz vor Plünderung im Umkreis 3 | – |
| Burg | 4 | 60 Holz, 100 Stein, 20 Eisen, 200 Münzen | 5 | 4 A | – | – | Verteidigung 14; Schutz vor Plünderung im Umkreis 4; Wunderbau | Wehrbau |

Nur im Altbestand (nicht mehr baubar): **Gemeindehaus** (Startgebäude, Lager, Steuern, wächst mit der Stufe) und **Bürgerhaus** (Gebäude der Version 1.0; vorhandene Bürgerhäuser in alten Spielständen bleiben erhalten, 8 Wohnplätze).

Das **Wohnhaus** wächst durch Aufwerten: Stufe 1 Wohnhaus (4 Plätze) → Stufe 2 Bürgerhaus (8 Plätze, ab Stadtstufe „Dorf") → Stufe 3 Stadthaus (12 Plätze, ab Stadtstufe „Stadt"). Voraussetzung: Brunnen im Umkreis 3, Marktplatz im Umkreis 4, für die dritte Stufe zusätzlich ein Gasthaus im Umkreis 4. Kosten: 1 → 2: 20 Holz, 15 Stein, 20 Münzen; 2 → 3: 30 Holz, 25 Stein, 4 Tuch, 40 Münzen. Das **Mietshaus** (16 Plätze) ist ein eigenes Gebäude ab Stufe 4.

### Die vier Produktionsketten

| Kette | Ablauf |
| --- | --- |
| Werkzeug | Holzfäller + Steinbruch → **Schmiede** (2 Holz + 1 Stein → 2 Werkzeug) |
| Eisen und Münzen | Erzmine (Hügel) → **Schmelze** (3 Erz + 2 Holz → 2 Eisen) → **Münzprägerei** (1 Eisen → 10 Münzen; Technologie „Zunftwesen") |
| Tuch | Schäferei und Viehweide (Wolle) → **Weberei** (3 Wolle → 2 Tuch) → Stadthaus, Theater, Kathedrale |
| Bier | Bauernhof (Nahrung) → **Brauerei** (3 Nahrung → 3 Bier) → Gasthaus: Gasthäuser mit Biervorrat wirken 1,5-fach, jedes fertige Gasthaus verbraucht dafür 1 Bier je Periode |
| Nahrung veredeln | **Bäckerei** (3 Nahrung → 5) und **Mühle** (4 Nahrung → 7) |

Die Technologie „Zunftwesen" erhöht den Ertrag aller sechs Verarbeiter (Schmiede, Schmelze, Bäckerei, Mühle, Weberei, Brauerei) um 20 %. Test B20 prüft jede Rezeptur einzeln.

## 6. Ablauf einer Periode

Mit „Periode beenden" geschieht in dieser Reihenfolge:

1. **Bier.** Jedes fertige Gasthaus verbraucht 1 Bier, wenn vorhanden.
2. **Produktion.** Jeder angebundene, fertige Betrieb erzeugt seinen Ertrag, multipliziert mit dem **Beschäftigungsgrad** (besetzte ÷ vorhandene Arbeitsplätze; besetzt sind höchstens so viele, wie es Einwohner gibt), dem Gebietsbonus und dem **Jahreszeiten- und Technologiefaktor**. Verarbeiter nehmen vorher ihre Rohstoffe; Holzfäller, Steinbrüche, Erzminen und Fischerhütten zehren Vorkommen in Reichweite auf (endlich); nahe beieinanderstehende Fischerhütten teilen sich den Fischbestand.
3. **Ernährung.** Jeder Einwohner verbraucht 0,6 Nahrung (Winter ×1,1, Gesetz „Armenspeisung" ×1,15). Reicht der Vorrat nicht, herrscht Hunger.
4. **Steuern und Kosten.** Einnahmen = Einwohner × Steuersatz + Beschäftigte. Ausgaben = 1 Münze je fertigem Betrieb mit Arbeitsplätzen + 0,5 je fertigem Wohngebäude.
5. **Zufriedenheit.** Zielwert = 40 + Gebäudebonus (je nach versorgten Wohnplätzen anteilig, höchstens 35) + 15 ohne Hunger bzw. −30 bei Hunger + Arbeitslosigkeit (−10, wenn mehr als 40 % ohne Arbeit; +5 unter 15 %) − 10 bei Überbelegung − 8 bei weniger als 50 % Wasserversorgung + Steuerwirkung + Gesetze. Die Zufriedenheit nähert sich dem Zielwert um die Hälfte der Differenz pro Periode.
6. **Bevölkerung.** Bei Hunger, Zufriedenheit unter 25 % oder Anziehungskraft unter 30 sinkt die Einwohnerzahl um 1 (mindestens 2). Bei freiem Wohnraum und Anziehungskraft ≥ 50 ziehen Menschen zu: 25 % der Bevölkerung × (Anziehungskraft − 40) ÷ 40, aufgerundet, mindestens 1, höchstens so viele wie Wohnplätze frei sind. Übersteigt die Einwohnerzahl den Wohnraum, sinkt sie auf die Zahl der Wohnplätze, **aber nie unter 2** (Fehler F01 der Version 1.0, behoben).
7. **Seuche** (nur bei weniger als 50 % Wasserversorgung, ab 12 Einwohnern, 25 % Wahrscheinlichkeit): 10 % der Bewohner sterben (5 % mit Spital; mit der Technologie „Heilkunde" nochmals halbiert), Zufriedenheit −8.
8. **Bau und Aufstieg.** Bauzeiten laufen herunter; bei Erreichen der Einwohnerschwelle steigt die Stufe. Der Erkundungstrupp kommt zurück.
9. **Überfälle, Nachbarn, Ereignisse** (Abschnitte 9 und 11, Diplomatie).
10. **Forschung, Jahreszeit, Aufträge, Meilensteine** (Abschnitte 7, 8, 12).
11. **Lagergrenzen, Siegprüfung.** Gesetze laufen ab, Marktpreise driften zurück, alle 8 Perioden tagt der Rat.

**Anziehungskraft** (bestimmt Zuzug) = halbe Zufriedenheit + Bonus für freie Arbeitsplätze (−15 bis +15) + Nahrungsbonus (bis +20 bei Vorrat für mindestens 3 Perioden, −10 bei Vorrat unter einer Periode) + Bonus für die Zeit seit dem letzten verlorenen Überfall (bis +15 nach 8 Perioden). Das Menü zeigt die Zahlen einzeln.

## 7. Jahreszeiten

Je **3 Perioden** eine Jahreszeit, **12 Perioden** ein Jahr. Das Jahr beginnt im Frühling. Die Jahreszeit ändert Erträge, den Nahrungsverbrauch und das Aussehen (Bodenfarbe, Sprites, Schnee, Blätter, Blüten).

| Jahreszeit | Felder (Bauernhof, Obstgarten, Viehweide) | Fischerhütte | Holzfäller | Nahrungsverbrauch | Hinweis |
| --- | --- | --- | --- | --- | --- |
| Frühling | ×1 | ×1 | ×1 | ×1 | Alles wächst. |
| Sommer | ×1,1 | ×1 | ×1 | ×1 | Gute Erntezeit für Felder. |
| Herbst | ×1,25 | ×1 | ×1 | ×1 | Haupterntezeit. Zeit, Vorräte für den Winter anzulegen. |
| Winter | ×0,55 | ×0,85 | ×0,85 | ×1,1 | Felder ruhen, der Verbrauch steigt. Lege Vorräte an. |

Technologien und Schwierigkeit mildern den Winter: „Bewässerung" halbiert den Verlust der Felder, „Vorratshaltung" hebt ihn ganz auf (Fischerhütten und Holzfäller bleiben betroffen); Schwierigkeit „Leicht" senkt den Verlust auf 60 %, „Schwer" erhöht ihn auf 120 %. Ereignisse wie Dürre (Felder −40 %, mit Notbewässerung −20 %, 3 Perioden) und Missernte (−30 %, 2 Perioden) wirken zusätzlich.

## 8. Forschung (Technologiebaum)

Drei Zweige mit je vier Technologien. **Wissen** (Schule 2, Bibliothek 4, Gelehrtenturm 7, Universität 10 je Periode bei voller Besetzung, dazu Ereignisse) wird eingesetzt, **wenn die Forschung beginnt**; es wird immer nur **eine** Technologie gleichzeitig erforscht. Jede Technologie baut auf der vorherigen ihres Zweiges auf.

| Zweig | Technologie | W iss e n | Dauer (Perioden) | Voraussetzung | Wirkung |
| --- | --- | --- | --- | --- | --- |
| Landwirtschaft | Dreifelderwirtschaft | 15 | 3 | – | Bauernhöfe liefern 15 % mehr Nahrung. |
| Landwirtschaft | Obst- und Viehzucht | 30 | 4 | Dreifelderwirtschaft | Schaltet Obstgarten und Viehweide frei. |
| Landwirtschaft | Bewässerung | 55 | 5 | Obst- und Viehzucht | Bauernhöfe, Obstgärten und Viehweiden +15 % Nahrung; der Winter schmälert die Ernte nur halb so stark. |
| Landwirtschaft | Vorratshaltung | 85 | 6 | Bewässerung | Kein Ernteverlust im Winter; alle Lager +50. |
| Handwerk | Steinmetzkunst | 15 | 3 | – | Bausteine kosten 15 % weniger Stein. |
| Handwerk | Zimmermannskunst | 30 | 4 | Steinmetzkunst | Bauten kosten 15 % weniger Holz. |
| Handwerk | Kranbau | 55 | 5 | Zimmermannskunst | Alle Bauzeiten ab 2 Perioden sinken um eine Periode. |
| Handwerk | Zunftwesen | 85 | 6 | Kranbau | Schmiede, Schmelze, Bäckerei, Mühle, Weberei und Brauerei +20 %; schaltet die Münzprägerei frei. |
| Gemeinwesen | Heilkunde | 15 | 3 | – | Seuchen fordern halb so viele Opfer; schaltet das Badehaus frei. |
| Gemeinwesen | Rechtswesen | 30 | 4 | Heilkunde | Ein Gesetz mehr gleichzeitig; schaltet das Handelskontor frei. |
| Gemeinwesen | Wehrbau | 55 | 5 | Rechtswesen | Verteidigung und Expeditionsstärke +20 %; schaltet die Burg frei. |
| Gemeinwesen | Staatskunst | 85 | 6 | Wehrbau | Diplomatische Aktionen kosten 30 % weniger, Beziehungen verbessern sich schneller. |

Gebäude mit Technologie-Voraussetzung sind im Bau-Reiter gesperrt und nennen die fehlende Technologie.

## 9. Steuern

| Stufe | Satz je Einwohner | Wirkung auf Zufriedenheit |
| --- | --- | --- |
| Sehr niedrig | 0,05 | +18 |
| Niedrig | 0,10 | +10 |
| Normal (Start) | 0,25 | 0 |
| Hoch | 0,45 | −14 |
| Sehr hoch | 0,70 | −28 |

## 10. Handel und Aufträge

**Marktplatz.** Ein fertiger, unbeschädigter Marktplatz erlaubt Kauf und Verkauf in Paketen zu je 10 Stück. Alle neun Handelswaren werden angeboten, sobald man sie besitzt oder erzeugt hat.

- **Kaufpreis** = Grundpreis × Marktfaktor × 10 (Gesetz „Zollfreiheit" × 0,85; Handelsabkommen mit Nachbarn senken ihn um 5 % je Abkommen, höchstens auf × 0,85).
- **Verkaufserlös** = Grundpreis × Marktfaktor × 6 (Zollfreiheit × 1,15; Handelsabkommen erhöhen um 5 % je Abkommen, höchstens × 1,15).
- Jeder Kauf erhöht den Marktfaktor der Ware um 0,04, jeder Verkauf senkt ihn um 0,04 (Grenzen 0,6 bis 1,6). Je Periode rückt der Faktor um 15 % der Differenz zum Normalwert 1 zurück, mit zufälliger Schwankung (±0,04). Ereignisse („Preisschwankung", Karawanenvertrag) verschieben einzelne Faktoren.
- **Spanne:** Der Verkaufserlös (× 6) liegt bei 60 % des Kaufpreises (× 10). Ein Kauf-Verkauf-Kreislauf kostet daher immer Münzen (Test B23).

**Handelsaufträge** gibt es mit **Handelskontor** (Technologie „Rechtswesen") oder **Hafen**. Alle 3 Perioden entsteht ein neuer Auftrag, solange weniger als drei offen sind. Ein Auftrag verlangt eine Menge (Werkzeug 4–11, sonst 8–15, plus 2 je Stufe der Stadt) einer Ware und zahlt das **1,6-fache** des Marktwertes (Hafen-Schiffsaufträge, 40 % der Hafenaufträge: das 2,2-fache). Aufträge laufen nach 8 bis 11 Perioden ab. Das Ziel „Handelsmacht" verlangt 5 erfüllte Aufträge.

## 11. Räuber, Verteidigung, Expedition

- **Angriffsstärke** = (4 + 0,3 · Periode + Einwohner ÷ 15) · min(1; 0,5 + Periode ÷ 40) · Faktor der Schwierigkeit.
- Ab Periode 12 wird der erste Überfall gemeldet und trifft **2 Perioden** später ein; danach folgt der nächste nach 7 bis 10 Perioden. Nach einer zerschlagenen Räuberbande herrscht 20 Perioden Frieden, dann beginnt die Zählung neu (4 Perioden später).
- **Verteidigung** = Summe der Verteidigungswerte fertiger Wachgebäude × Beschäftigungsgrad (mindestens 0,5) + Stadtmauer (höchstens 8) + 6 mit dem Gesetz „Wehrpflicht"; das Ganze × 1,2 mit der Technologie „Wehrbau". Dazu kommen angeheuerte Söldner (6 je 40 Münzen) und die **Hilfe von Verbündeten** (siehe Diplomatie). Wachwerte: Wachturm 4, Wachhaus 6, Kaserne 8, Burg 14.
- **Tribut zahlen** (Angriffsstärke × 8 Münzen) kauft einen Räuberangriff ab.
- Ist die Verteidigung mindestens so hoch wie der Angriff (der zufällig um ±20 % schwankt), werden die Angreifer zurückgeschlagen. Sonst plündern sie einen Anteil f der Vorräte aller Waren außer Wissen (f = 10 % + halber Fehlbetrag, höchstens 50 %), **beschädigen** Gebäude (nur nicht geschützte; 1 + f · 6 Stück; Reparatur 5 Münzen je Gebäude), die Zufriedenheit sinkt um 15 und Bewohner kommen um (mindestens 1, Einwohner bleiben ≥ 2).
- **Schutz:** Wachturm, Wachhaus, Kaserne, Burg und Mauer schützen Gebäude in ihrem Umkreis vor Beschädigung.
- **Expedition:** Ist das Räuberlager erkundet, lässt es sich angreifen (10 Werkzeug und 40 Münzen, auch bei Misserfolg). Die Wachenstärke (2 × Summe der Expeditionswerte × Beschäftigungsgrad; Wachhaus 6, Kaserne 8, Burg 12; × 1,2 mit „Wehrbau") muss die Stärke des Lagers erreichen (rund 2,5 × aktuelle Angriffsstärke, zufällig ±20 %). Bei Erfolg herrscht 20 Perioden Frieden. Bei Misserfolg sinkt die Zufriedenheit um 5, und mindestens 1 Bewohner (8 %) fällt.
- **Brandschutz:** Eine Feuerwache schützt Gebäude im Umkreis 4 vor Bränden; Wehranlagen schützen vor Sturmschäden.

## 12. Gesetze (Rat)

Alle 8 Perioden legt der Rat drei Anträge vor („Vertagen" ist möglich). Gesetze gelten meist 10 Perioden. Es gelten so viele gleichzeitig wie die Stufe der Stadt (mit „Rechtswesen" eines mehr); ein neues Gesetz ersetzt das älteste.

| Gesetz | Wirkung | Kosten |
| --- | --- | --- |
| Marktrecht | Münzerträge von Markt und Gasthaus +50 % | 20 Münzen |
| Zunftordnung | Schmiede, Bäckerei, Mühle +25 %, Zufriedenheit −6 | 15 Münzen |
| Armenspeisung | Zufriedenheit +8, 15 % mehr Nahrungsverbrauch | – |
| Stadtfest | 4 Perioden Zufriedenheit +12 | 20 Nahrung, 30 Münzen |
| Wehrpflicht | Verteidigung +6 | 30 Münzen |
| Zollfreiheit | Kauf −15 %, Verkauf +15 %, Steuern −10 % | 25 Münzen |
| Notverteilung | sofort 40 Nahrung (nur bei Nahrungsmangel angeboten) | 30 Münzen |

## 13. Ereignisse

Am Ende jeder Periode werden zuerst die **Ereignisketten** fortgesetzt. Danach löst mit **38 % Wahrscheinlichkeit** ein neues Ereignis aus, aber nur, wenn weniger als zwei Entscheidungen offen sind. Das Ereignis wird nach Gewicht aus allen gerade zulässigen gewählt. Ereignisse mit Entscheidung öffnen einen Dialog; er erscheint, sobald das Spiel frei ist, und wartet, bis man eine Option gewählt hat. Alle Ereignisse und alle Optionen prüft der Test B21; die Ketten B22.

| Ereignis | Gewicht | Art | Wirkung |
| --- | --- | --- | --- |
| Gute Ernte | 3 | automatisch | Nahrung +10 (Herbst +14) |
| Reparaturen | 2 | automatisch | kostet 4 Münzen plus 2 je Stufe der Stadt |
| Geschickter Handwerker | 1,5 | automatisch | +4 Werkzeug |
| Wandernder Gelehrter | 2 | automatisch | +6 Wissen |
| Pilger | 1,5 | automatisch | +12 Münzen (mit Kathedrale +42) |
| Schiff legt an | 2 | automatisch | +30 Münzen, +1 Einwohner |
| Preisschwankung | 1,5 | automatisch | ein Marktfaktor ×1,4 oder ×0,7 |
| Hochwasser | 2 | automatisch | Frühling: bis zu 2 Gebäude am Ufer beschädigt |
| Brand | 2 | automatisch | ein Gebäude beschädigt, 8 Holz; Feuerwache verhindert es |
| Sturm | 1,5 | automatisch | Herbst/Winter: ein Gebäude beschädigt; Wehranlagen verhindern es |
| Missernte | 1,5 | automatisch | Herbst: Felder 2 Perioden −30 % |
| Harter Winter | 1,5 | automatisch | Zufriedenheit −4 bei knappen Vorräten |
| Fahrender Händler | 3 | Entscheidung | Entscheidung: Ware mit Rabatt kaufen oder ablehnen |
| Reisende Familie | 2 | Entscheidung | Entscheidung: aufnehmen (5 Nahrung) oder abweisen |
| Flüchtlingszug | 1,5 | Entscheidung | Entscheidung: 3–6 Menschen aufnehmen (2 Nahrung je Kopf) oder weiterziehen lassen |
| Dürre | 2 | Entscheidung | Sommer, Entscheidung: Notbewässerung (25 Münzen) oder aussitzen |
| Erntefest | 2 | Entscheidung | Herbst, Entscheidung: feiern (15 Nahrung, Stimmung +10) oder Überschüsse verkaufen (+30 Münzen) |
| Unmut in der Stadt | 2 | Entscheidung | bei Zufriedenheit unter 45 %, Entscheidung: Brot und Spiele, Steuern senken oder hart durchgreifen |
| Königlicher Besuch | 1 | Entscheidung | ab Stufe Stadt, Entscheidung: Festmahl (Einsatz 30 Nahrung und 40 Münzen, Ertrag 100 Münzen, Stimmung +6), schlicht empfangen (+20 Münzen) oder absagen |
| Räuberspäher | 2 | Entscheidung | Entscheidung: freilassen (Überfall verzögert sich), verhören (Überfall früher bekannt), einsperren |
| Handelskarawane | 2 | Entscheidung | Entscheidung: 10 Stück Eisen, Tuch, Bier, Erz oder Wolle mit Rabatt kaufen |
| Alte Ruine (Kette Einsiedler) | 1,2 | Entscheidung | Entscheidung, startet Kette 1 |
| Karawane in Not (Kette Fremde) | 1,2 | Entscheidung | Entscheidung, startet Kette 2 |
| Wanderprediger (Kette Prediger) | 1,2 | Entscheidung | Entscheidung, startet Kette 3 |

**Ketten** (je drei Schritte, nur einmal pro Spiel): *Einsiedler* – Ruine erkunden (2 Werkzeug), nach 3 Perioden Fund: Schriften (+25 Wissen), Truhe (+80 Münzen) oder Spur zu einem unbekannten Gebiet. *Fremde* – Karawane unterstützen (20 Nahrung, 8 Holz), nach 4 Perioden Dank: Handelsvertrag (Preise günstiger), Tuch und Eisen oder eine Karte. *Prediger* – willkommen heißen (+3 Zufriedenheit), nach 3 Perioden weitere +4, nach 4 weiteren Perioden Streit um den Prediger: Kapelle stiften (40 Münzen), Predigten verbieten oder vermitteln.

Dazu kommen die **diplomatischen Ereignisse** (Kontakt, Handelsangebot, Bündnisangebot, Forderung, Kriegserklärung, Bündnisfall, Friedensangebot, Vertragskündigung, Aufstand eines Tributpflichtigen, Misstrauen der Nachbarn) – siehe Diplomatie.

## 14. Meilensteine

27 Meilensteine zahlen einmalig kleine Belohnungen (Menü → Ziele und Meilensteine).

| Meilenstein | Belohnung |
| --- | --- |
| Dorf gegründet | 20 Münzen |
| Stadtrecht | 40 Münzen |
| Residenzstadt | 80 Münzen |
| Metropole | 150 Münzen, 20 Wissen |
| Fünf Wohnhäuser | 10 Münzen |
| Frisches Wasser (3 Brunnen) | 6 Stein |
| Erster Marktplatz | 15 Münzen |
| Eisenzeit | 5 Wissen |
| Feine Stoffe | 25 Münzen |
| Prost! | 15 Münzen |
| Erste Erkenntnis | 5 Wissen |
| Sechs Technologien | 15 Wissen, 40 Münzen |
| Alle Technologien | 200 Münzen |
| Wehrhaft | 3 Werkzeuge |
| Fünf Angriffe abgewehrt | 60 Münzen |
| Lagerbrecher | 50 Münzen |
| Erster Handelsauftrag | 30 Münzen |
| Fünf Handelsaufträge | 100 Münzen |
| Fünf Gebiete | 40 Münzen |
| Das ganze Land | 120 Münzen |
| Den ersten Winter überstanden | 25 Münzen |
| Fünf Jahre | 60 Münzen |
| Glückliche Bürger (90 %) | 40 Münzen |
| Erstes Bündnis | 40 Münzen |
| Friedensstifter | 50 Münzen |
| Weltgewandt (alle Nachbarn kontaktiert) | 40 Münzen, 10 Wissen |
| Wunderbauer | 100 Münzen |

## 15. Spielstände

Automatisches Speichern nach Aktionen und alle paar Sekunden im aktiven **Platz** (1 bis 3). Menü → „Spielstände, Export, Import": Platz wechseln oder laden, Spielstand als Datei exportieren (`meridian-spielstand-P<Periode>.json`), als Text kopieren, aus Datei oder Text importieren. Aufbau: Dokument „Datenmodell".

## 16. Hinweise zu den Tests

Die automatischen Tests (Dokument „Testplan") prüfen die Regeln einzeln und im Langlauf. Siege wurden durch den **Testbot** erreicht (Dokument „Testbot und Balance"); der Bot ist kein Mensch. Das Gleichgewicht der Regeln für **menschliche** Spieler ist **nicht** geprüft.
