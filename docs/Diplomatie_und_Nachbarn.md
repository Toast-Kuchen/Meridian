# Diplomatie und Nachbarn (Version


> Übernommen aus dem PDF des Pakets 2.0.1 (Stand 25.11.2026); Hinweise dazu in der [Übersicht](README.md).
# 2.0)

Dokumentation · Stand 25.11.2026

Dieses Dokument beschreibt die Nachbarsiedlungen, ihre Charaktere, die Beziehungen, die Verträge und Bündnisse, den Krieg und vor allem die **Rückabwicklung** (Widerruf, Kündigung, Erstattung, Frieden). Die Regeln sind dem Quellcode (`diplo.js`) entnommen; die Zahlen der Charaktere wurden aus dem laufenden Spiel ausgelesen. Die Regeln für Räuber (ohne Nachbarn) stehen in der Spielmechanik.

> **Hinweis:** Das Gleichgewicht dieser Regeln wurde nur mit einem **Bot** beobachtet (Dokument „Testbot und Balance"), nicht mit menschlichen Spielern. Die Schwellenwerte sind Entwurfsentscheidungen und lassen sich in `diplo.js` ändern.

## 1. Überblick

- Beim **Neuen Spiel** wählt man die Zahl der Nachbarn (0 bis 4), ihren **Charakter** (gemischt, friedlich, kriegerisch) und ihre **Stärke** (schwach ×0,7, normal ×1, stark ×1,35; zusätzlich mal Schwierigkeit: leicht ×0,8, normal ×1, schwer ×1,3). Mit 0 Nachbarn spielt sich das Spiel wie die Version 1.0 mit Räubern, nur mit allen neuen Systemen außer Diplomatie.
- Die Nachbarn sind Computersiedlungen am **Rand der Karte** (Norden, Osten, Süden, Westen; höchstens eine je Himmelsrichtung). Sie sind erst nach dem **Kontakt** sichtbar und im Menü unter „Nachbarn" (Symbol Handschlag in der Leiste) abrufbar. Sie tragen eine Fahne, einen Namen und ein Statussymbol (Krieg, Bündnis, Handel).
- **Kontakt:** sobald das angrenzende Gebiet erkundet ist, spätestens aber zwischen Periode 22 und etwa 53 (22 bis 35 für den ersten Nachbarn, je weiterer Nachbar 6 Perioden später). Der Kontakt öffnet einen Dialog (Gesandte freundlich empfangen: Beziehung +6, oder abwarten).
- Die Nachbarn **entwickeln sich selbst**: ihre Stärke und ihr Reichtum wachsen, sie schließen untereinander Bündnisse, führen Kriege, und ein Nachbar kann erobert werden und untergehen.
- Alle Verläufe sind **zufallsabhängig**. Gleiche Einstellungen führen zu verschiedenen Spielen.

## 2. Charaktere

Jeder Nachbar bekommt beim Start einen Charakter. Fünf Typen gibt es. Die Werte (0 bis 1,4) steuern die Entscheidungen der Nachbarn: **Aggression** (Neigung zu Krieg und Forderungen), **Ehre** (Bündnistreue; wie ehrenhafte Nachbarn auf Vertragsbruch reagieren), **Gier** (Interesse an Handel), **Heer** (relative Stärke), **Reichtum**.

| Charakter | Aggression | Ehre | Gier | Heer | Reichtum |
| --- | --- | --- | --- | --- | --- |
| Handelsrepublik | 0,15 | 0,6 | 0,8 | 0,7 | 1,4 |
| Kriegerklan | 0,8 | 0,4 | 0,5 | 1,4 | 0,8 |
| Ritterorden | 0,4 | 0,95 | 0,3 | 1,1 | 1 |
| Listiger Fürst | 0,5 | 0,2 | 0,7 | 1 | 1,1 |
| Bauerngemeinde | 0,1 | 0,7 | 0,3 | 0,6 | 0,9 |

Welche Charaktere vorkommen, hängt von der Einstellung ab: **Gemischt** würfelt aus allen fünf; **Friedlich** aus Handelsrepublik, Bauerngemeinde und Ritterorden; **Kriegerisch** aus Kriegerklan (doppelt gewichtet), Listigem Fürst und Ritterorden.

Startwerte: Heer = (6 bis 9) × Heerfaktor × Stärke; Reichtum = 90 × Reichtumsfaktor + (0 bis 39); Beziehung = (−10 bis +9) + (Ehre − 0,5) × 10. Das Heer wächst je Periode um etwa (0,22 bis 0,34) × Heerfaktor × Stärke (Obergrenze 90 × Stärke), der Reichtum um (1,5 bis 2,5) × Reichtumsfaktor.

## 3. Beziehung und Ansehen

Jeder Nachbar hat zur Stadt eine **Beziehung** von −100 bis +100, im Spiel als Balken mit Wort angezeigt: herzlich (ab 60), freundlich (ab 30), wohlwollend (ab 10), neutral, kühl (unter −10), feindselig (unter −35), verfeindet (unter −60). Außerdem hat die Stadt ein **Ansehen** von 0 bis 100 (Start 50); es sinkt bei Vertragsbruch und Gewalt und steigt bei Großmut.

Je Periode ändert sich die Beziehung von selbst: sie nähert sich um bis zu 0,5 dem Grundwert (Ansehen − 50) ÷ 4; Handelsabkommen geben +0,5, Bündnisse +0,6; tributpflichtige Nachbarn −0,5; ist die Stadt mehr als 2,2-mal so stark wie der Nachbar (und nicht verbündet oder tributpflichtig), sinkt sie um 0,4; im Krieg sinkt sie um 0,3.

Die **Stärke der Stadt** im Vergleich ist ihre Verteidigung plus die Hälfte der Expeditionsstärke; der Nachbar wird mit „deutlich schwächer", „schwächer", „ebenbürtig", „stärker" oder „weit überlegen" beschrieben.

## 4. Was der Spieler tun kann

Menü → Nachbarn → Nachbar antippen. Mit der Technologie **Staatskunst** kosten alle Aktionen 30 % weniger und Geschenke und Gesandte wirken 1,5-fach. Alle Preise in Münzen.

### Beziehung pflegen

| Aktion | Kosten | Wirkung |
| --- | --- | --- |
| Gesandte schicken | 15 | Beziehung +6 |
| Geschenk | 30 | Beziehung +12; der Nachbar wird 30 Münzen reicher |
| Verbündeten um Hilfe bitten | – | nur bei Bündnis und laufendem Angriff oder Krieg: 4 Perioden lang verstärkte Hilfe (20 % statt 10 % seines Heeres), Beziehung −3 |

### Verträge

Ein Vertrag kommt nur zustande, wenn die Beziehung hoch genug ist. Die nötigen Werte hängen vom Charakter ab:

| Vertrag | Kosten | Voraussetzung (Formel) | Handelsrepublik | Kriegerklan | Ritterorden | Listiger Fürst | Bauerngemeinde |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Handelsabkommen | 20 | 12 − 8 × Gier | 6 | 8 | 10 | 7 | 10 |
| Nichtangriffspakt | 25 | 5 + 20 × Aggression | 8 | 21 | 13 | 15 | 7 |
| Bündnis | 40 | 35 + 15 × (1 − Ehre); zuvor Handelsabkommen oder Pakt nötig | 41 | 44 | 36 | 47 | 40 |

(Die Werte sind aufgerundet; die Beziehung muss mindestens so hoch sein.) Ein Vertragsabschluss hebt die Beziehung um 4 (Handel), 3 (Pakt) bzw. 6 (Bündnis).

| Vertrag | Wirkung |
| --- | --- |
| Handelsabkommen | Kaufpreise am Markt −5 %, Verkaufserlöse +5 % je Abkommen (höchstens ±15 %); zusätzlich je Periode etwa 1 + 1,2 % des Reichtums des Nachbarn an Münzen; Beziehung +0,5 je Periode |
| Nichtangriffspakt | Der Nachbar erklärt von sich aus keinen Krieg |
| Bündnis | Beziehung +0,6 je Periode. Verbündete mit Beziehung ≥ 20 verstärken die Verteidigung bei Angriffen um 10 % ihres Heeres (20 %, wenn man sie um Hilfe gebeten hat, 4 Perioden lang). Dafür erwarten sie Beistand: Führt ein Verbündeter Krieg gegen einen anderen Nachbarn, bittet er um Hilfe (Bündnisfall) |

### Druckmittel

| Aktion | Bedingung und Wirkung |
| --- | --- |
| Tribut fordern | Gelingt, wenn die Stadt mindestens 1,5-mal so stark ist wie das Heer des Nachbarn (bei gleicher Stärke 50 %). Dann zahlt er 10 Perioden lang je Periode etwa 2 + 2 % seines Reichtums (mindestens 2). Folgen: Beziehung −12, Ansehen −2, 3 Perioden Waffenruhe. Misslingt es: Beziehung −20 und mit 50 % Krieg. |
| Tributpflicht aufheben | Beziehung +15, Ansehen +3 |
| **Tribut zurückerstatten** (Rückabwicklung) | kostet die gesamte bisher erhaltene Summe; hebt die Tributpflicht auf, Beziehung +25, Ansehen +5 |
| Krieg erklären | mit Rückfrage. Beendet alle Verträge; wird dabei ein Pakt oder Bündnis gebrochen: Ansehen −15 und ehrenhafte Nachbarn (Ehre über 0,6) Beziehung −10. Beziehung zum Gegner höchstens −30. Verbündete der Stadt beziehen Stellung (3 Perioden Hilfe) |

### Im Krieg

| Aktion | Kosten | Wirkung |
| --- | --- | --- |
| Truppen entsenden | 6 Werkzeug, 30 Münzen | Expeditionsstärke der Stadt (×0,8 bis 1,2) gegen 0,9 × Heer des Gegners. Sieg: Beute 15 % seines Reichtums, sein Heer ×0,72, seine Erschöpfung +1, Beziehung −6. Niederlage: mindestens 1 Bewohner (6 %) fällt, Zufriedenheit −4. |
| Frieden anbieten | – | Erfolgschance = 25 % + 12 % je Erschöpfung + (Beziehung + 60) ÷ 300 − 20 % × Aggression (zwischen 5 und 95 %). Bei Erfolg 8 Perioden Waffenruhe. |
| Frieden mit Reparationen | 10 + 3 × Heer des Gegners | wie oben, Chance +30 % |
| Unterwerfen | – | nur wenn sein Heer unter 35 % der Stärke der Stadt liegt und er mindestens zweimal erschöpft ist: Tribut 14 Perioden lang (etwa 3 + 3 % seines Reichtums), 10 Perioden Waffenruhe |

## 5. Rückabwicklung: Widerruf, Kündigung, Erstattung

Verträge lassen sich lösen; was das kostet, hängt von der Zeit ab. Das ist die zentrale Regel dieses Systems (Tests B25 und B26).

| Fall | Regel |
| --- | --- |
| **Widerruf** in der Periode des Abschlusses oder der folgenden | Die gezahlte Gebühr wird **voll erstattet**, es gibt **keine Strafe**. Der Knopf heißt dann „widerrufen (ohne Strafe)". Hat der Nachbar den Vertrag angeboten, gab es keine Gebühr; der Widerruf ist trotzdem ohne Strafe. |
| **Kündigung** danach | mit Rückfrage; keine Erstattung. Beziehung −8 (Handel), −15 (Pakt) oder −25 (Bündnis; bei ehrenhaften Nachbarn zusätzlich −8). Ansehen −3 (Handel, Pakt) bzw. −6 (Bündnis). |
| **Kündigung durch den Nachbarn** | Bei schlechter Stimmung kündigt der Nachbar von sich aus (je Periode mit 25 % Wahrscheinlichkeit): ein Handelsabkommen bei Beziehung unter −15, ein Bündnis unter 10, einen Pakt unter −35. Beziehung −3; eine Meldung „Vertrag beendet" erscheint. |
| **Bündnisfall verweigert** | Wer einem Verbündeten den Beistand verweigert, verliert Beziehung 12; die **zweite** Weigerung beendet das Bündnis. Wer beisteht, erklärt dem Gegner den Krieg (Beziehung zum Verbündeten +20, Ansehen +2). Vermitteln (30 Münzen) gelingt zu 50 %. |
| **Krieg** | beendet alle Verträge mit dem Gegner (Handel ohne Ansehensverlust). |
| **Frieden** | Der Krieg endet, die Erschöpfung wird gelöscht, 8 Perioden Waffenruhe (der Nachbar greift nicht an). Ein laufender Angriff dieses Nachbarn wird abgesagt. Ein Friedensschluss zählt für den Meilenstein „Friedensstifter". |
| **Tributpflicht** | endet nach Ablauf, durch Aufheben, durch Erstattung oder durch **Aufstand**: Wirkt die Stadt zu schwach (ihre Stärke unter 70 % des Heeres), kann sich der Nachbar je Periode mit 12 % befreien (Beziehung −10). |

## 6. Wie Nachbarn handeln

Am Ende jeder Periode prüft jeder bekannte Nachbar der Reihe nach (höchstens drei offene Entscheidungen gleichzeitig; je Nachbar höchstens ein Vorschlag):

1. **Krieg gegen die Stadt.** Wenn kein Pakt besteht und keine Waffenruhe gilt: bei Beziehung unter −25 mit der Wahrscheinlichkeit Aggression × 12 % je Periode, oder – bei Aggression über 0,55, Heer über dem 1,6-fachen der Stadtstärke und Beziehung unter 15 – mit Aggression × 5 %. Folge: Kriegserklärung (Verträge enden), erste Angriffsmeldung nach 3 Perioden.
2. **Forderung.** Aggression über 0,5, Heer über dem 1,4-fachen der Stadtstärke, Beziehung unter 20, keine Waffenruhe: mit Aggression × 7 % ein **Tributverlangen** (einmalig 25 + 0,6 × Periode + Heer Münzen). Optionen: zahlen (8 Perioden Ruhe, Beziehung +3, Ansehen −2), **verhandeln** (halber Preis, 50 % Erfolg, sonst Krieg) oder ablehnen (50 % Krieg).
3. **Angebote.** Beziehung ab 15 und Gier über 0,4: mit 8 % ein **Handelsabkommen**. Beziehung ab 45 mit Handel oder Pakt: mit 6 % ein **Bündnis**.
4. **Bündnisfall.** Ein Verbündeter, der selbst Krieg führt, bittet mit 15 % je Periode um Beistand (siehe oben).
5. **Kündigung** schlechter Verträge (Abschnitt 5).

**Angriff auf die Stadt:** 3 Perioden nach der Kriegserklärung und danach alle 4 bis 6 Perioden meldet ein Bote einen Angriff, der **2 Perioden** später eintrifft (nur wenn nicht gerade ein anderer Angriff läuft; sonst wird es später). Die Stärke ist etwa das halbe Heer des Nachbarn (± 15 %). Die Abwehr rechnet wie bei Räubern (Verteidigung + Söldner + Hilfe der Verbündeten, siehe Spielmechanik, Abschnitt 11). Wehrt die Stadt ab, sinkt das Heer des Angreifers um 12 %, seine Erschöpfung steigt und die Beziehung sinkt um 3. Verliert sie, wächst das Heer um 4 % und der Reichtum um 25.

**Frieden aus Erschöpfung:** Ist der Nachbar am Ende seiner Kräfte (Erschöpfung ab 3 oder Beziehung über −25), bietet er mit 12 % + 4 % je Erschöpfung je Periode von sich aus Frieden an.

## 7. Nachbarn untereinander

Die Nachbarn haben auch Beziehungen untereinander (Zufallsbewegung). Ab 55 schließen sie mit 5 % je Periode ein Bündnis, unter −50 führen sie mit (Aggression A + Aggression B) × 6 % Krieg gegeneinander. Im Krieg schrumpfen beide Heere um 0,8 % je Periode; mit 8 % je Periode kommt es zum Gefecht (Verlierer ×0,75, Sieger ×0,94); in der Hälfte der Gefechte endet der Krieg. Fällt das Heer eines Nachbarn unter 3,5, wird er **erobert** und geht unter; der Sieger übernimmt 80 % seines Heeres und die Hälfte seines Reichtums. Verbündete der Stadt beziehen bei Kriegen Stellung.

**Koalition:** Ab Periode 40 kann es passieren (3 % je Periode), dass sich die Nachbarn gegen eine übermächtige Stadt (mehr als 2,2-mal so stark wie der Durchschnitt, ohne Verbündete) zusammentun: Beziehung −12 zu allen. Ein Dialog weist darauf hin.

## 8. Siegpfad „Führende Macht" (Hegemonie)

Verlangt Stufe „Stadt", dass alle lebenden Nachbarn **bekannt** und entweder **Verbündete oder Tributpflichtige** sind, dass mit **keinem** Krieg herrscht, und dass dies **10 Perioden in Folge** gilt. Schon ein Krieg oder ein unbekannter Nachbar setzt den Zähler zurück. Das Ziel ist nur wählbar, wenn mindestens ein Nachbar eingestellt ist. Wird ein Nachbar von einem anderen erobert, zählt er nicht mehr.

## 9. Meldungen und Dialoge

| Dialog | Wann | Optionen |
| --- | --- | --- |
| Neue Nachbarn | Kontakt | Gesandte freundlich empfangen (Beziehung +6) / abwarten |
| Handelsangebot | Nachbar schlägt vor | annehmen / ablehnen (Beziehung −2) |
| Bündnisangebot | Nachbar schlägt vor | eingehen / ablehnen (Beziehung −3) |
| Forderung | Tribut verlangt | zahlen / verhandeln / ablehnen |
| Kriegserklärung | Nachbar erklärt Krieg | nur Hinweis; Handlungen über das Menü Nachbarn |
| Bündnisfall | Verbündeter bittet um Beistand | beistehen / neutral bleiben / vermitteln |
| Friedensangebot | Nachbar will Frieden | annehmen / ablehnen (Beziehung −3) |
| Vertrag beendet | Nachbar kündigt | Hinweis |
| Tributpflicht beendet | Aufstand | Hinweis |
| Misstrauen unter den Nachbarn | Koalition | Hinweis |

Entscheidungen warten, bis sie beantwortet sind. Es sind höchstens zwei Ereignisse und höchstens drei Entscheidungen insgesamt gleichzeitig offen.

## 10. Geprüft und nicht geprüft

- **Geprüft (automatisch):** B24 (Geschenk, Handelsabkommen, Pakt, Bündnis-Voraussetzungen, Preiswirkung), B25 (Widerruf mit Erstattung, spätere Kündigung mit Strafe), B26 (Kriegserklärung, Frieden mit und ohne Reparation, Tribut, Unterwerfung, Rückerstattung, Vorstoß), B27 (Angriff eines Nachbarn, Hilfe von Verbündeten, 120 Perioden Langlauf), B34 (Bot gewinnt „Führende Macht" und „Harmonie" mit Nachbarn).
- **Beobachtet (Bot):** In der Abschlussreihe gewann der Bot „Führende Macht" in 6 von 6 Partien; das Ziel könnte für Menschen leicht sein. In Partien mit kriegerischen Nachbarn verlor der Bot teils sehr viele Überfälle.
- **Nicht geprüft:** die Bedienung durch Menschen (Verständlichkeit der Dialoge), die Wirkung auf einem Handy mit Safari, das Gleichgewicht der Wahrscheinlichkeiten über viele echte Partien.
