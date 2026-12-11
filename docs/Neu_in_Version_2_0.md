# Neu in Version 2.0 (Web-Fassung


> Übernommen aus dem PDF des Pakets 2.0.1 (Stand 25.11.2026); Hinweise dazu in der [Übersicht](README.md).
# 2.0.1)

Dokumentation · Stand 25.11.2026

Dieses Dokument fasst zusammen, was sich gegenüber Version 1.0 ändert, was **gleich** geblieben ist, wie ein vorhandener Spielstand übernommen wird und wie man bei Bedarf **zu Version 1.0 zurückkehrt**. Die genauen Regeln stehen in den Dokumenten „Spielmechanik" und „Diplomatie und Nachbarn".

> **Wichtig:** Die Spieldateien sind in Version 2.0 **nicht mehr bit-identisch** mit dem Original aus dem Repository `toast-kuchen/meridian`. In Version 1.0 des Pakets war das noch so (und der Testbericht wies es aus). Das Original liegt jetzt unverändert im Ordner `Original_v1/` des Pakets.

> **Hinweis:** Dieses Paket ist die **reine Web-Fassung (Version 2.0.1)**: nur die Website-Dateien, kein Docker, kein Heimserver, keine Installationsskripte. Was sich gegenüber dem ersten Paket (2.0.0) geändert hat, steht in Abschnitt 10.

*Teststadt im Sommer, Grafik „Standard" (Testaufnahme aus dem automatischen Test B33)*

## 1. Überblick in Zahlen

|  | Version 1.0 | Version 2.0 |
| --- | --- | --- |
| Gebäude | 19 | **41** (22 neue) in **7 Reitern** |
| Waren | 5 | **11** (dazu Erz, Eisen, Wolle, Tuch, Bier, Wissen) |
| Stufen der Stadt | 3 | **5** (bis Residenzstadt und Metropole) |
| Technologien | – | **12** in drei Zweigen |
| Siegziele | 1 | **8** (davon eines „Freies Spiel" ohne Sieg) |
| Meilensteine | – | **27** |
| Szenarien (Karten) | 1 | **4** |
| Schwierigkeitsstufen | – | **3** |
| Ereignisse | 4 | **24 Zufallsereignisse** (12 davon mit Entscheidung) und 3 Folgeereignisse, dazu **3 Ereignisketten** |
| Jahreszeiten | – | 4, je 3 Perioden |
| Nachbarn | – | **0 bis 4** mit Charakter, Verträgen, Bündnissen, Krieg |
| Spielstandplätze | 1 | **3** plus Export/Import |
| Grafik | 35 Grafiken | **123** Grafiken, Grafikoption „Standard/Hoch" |
| Automatische Tests | 21 | **46** |

## 2. Neue Spielinhalte

**Technologiebaum (Forschung).** Drei Zweige – Landwirtschaft, Handwerk, Gemeinwesen – mit je vier aufeinander aufbauenden Technologien, die Wissen kosten und Zeit brauchen. Sie schalten Gebäude frei (Obstgarten, Viehweide, Badehaus, Handelskontor, Münzprägerei, Burg) und verbessern Erträge, Baukosten, Bauzeiten, Verteidigung und Diplomatie. Wissen erzeugen Schule, Bibliothek, Gelehrtenturm und Universität. Die Forschung steht unter dem Mikroskop-Symbol in der unteren Leiste.

**Wirtschaftsbaum und Produktionsketten.** Neue Waren und Betriebe: Erzmine → Schmelze → Eisen → Münzprägerei (Münzen); Schäferei und Viehweide → Weberei → Tuch (für Stadthaus, Theater, Kathedrale); Bauernhof → Brauerei → Bier → Gasthaus. Bäckerei und Mühle kannte schon Version 1.0. Dazu Handelsaufträge über Handelskontor und Hafen sowie Marktpreise für alle Waren (die Preisreaktion auf Käufe und Verkäufe gab es schon in Version 1.0).

**Mehr Stufen, Ziele und Szenarien.** Stufe 4 (Residenzstadt) und 5 (Metropole) mit neuen Gebäuden (Mietshaus, Gelehrtenturm, Theater, Kathedrale, Universität, Burg, Münzprägerei). Acht Siegziele (Blühende Stadt, Handelsmacht, Hort des Wissens, Wehrhafte Festung, Kulturstadt, Harmonie, Führende Macht, Freies Spiel). 27 Meilensteine zahlen kleine Belohnungen. Szenarien: Zufallsland (wie bisher), Flusstal, Bergland, Küstenland.

**Jahreszeiten, Ereignisse, Chronik.** Frühling bis Winter verändern Erträge und Nahrungsverbrauch und das Aussehen der Stadt. 24 Zufallsereignisse (u. a. Hochwasser, Brand, Sturm, Dürre, Missernte, Erntefest, Königlicher Besuch, Flüchtlinge, fahrende Händler, Handelskarawane), die Hälfte davon mit einer Entscheidung für den Spieler, und drei mehrstufige Ereignisketten (Einsiedler, Fremde, Prediger). Gebäude wie die Feuerwache oder Wehranlagen mildern Brand und Sturm. Die **Chronik** hält Wichtiges fest.

**Nachbarn und Diplomatie.** Bis zu vier Computersiedlungen mit Charakter (Handelsrepublik, Kriegerklan, Ritterorden, Listiger Fürst, Bauerngemeinde). Beziehungen, Gesandte, Geschenke, Handelsabkommen, Nichtangriffspakte, **dynamische Bündnisse**, Tribut, Kriegserklärung, Frieden, Unterwerfung – und **Rückabwicklung**: Widerruf mit Erstattung binnen einer Periode, spätere Kündigung mit Folgen, Kündigung durch den Nachbarn, Rückerstattung von Tribut. Die Nachbarn **verändern sich selbst** (Bündnisse und Kriege untereinander, Eroberung, Koalition gegen eine zu starke Stadt). Zahl, Charakter und Stärke sind beim Neuen Spiel einstellbar („Bots variabel").

**Weiteres.** Drei Spielstandplätze, Export und Import als Datei oder Text, eine erweiterte Statistik (Verlaufsdiagramm und Menüpunkt gab es schon in Version 1.0; neu sind Waren, Forschung, Ziele und Nachbarn), eine überarbeitete Spielanleitung und drei Schwierigkeitsgrade (Leicht, Normal, Schwer).

## 3. Grafik

Alle Gebäude sind detaillierter gezeichnet: Fachwerk und Mauerwerk, Fenster mit Läden und Sprossen, Blumenkästen, Gauben, Schornsteine, Zinnen, Torbögen und Säulen, Dachziegel. Jedes Gebäude hat zusätzlich eine **Winterfassung** mit Schnee auf den Dächern. Hinzu kommen acht verschiedene Bewohner-Figuren (darunter zwei Kinder), Schafe, Kühe und Hühner, Bäume in drei Arten und vier Jahreszeiten sowie Felsen mit Winterfassung – insgesamt **123 Grafiken** (Version 1.0: 35). Die Windmühle dreht ihre Flügel. Die Bodenfarbe und ein leichter Farbton über der Karte wechseln mit der Jahreszeit.

In der Grafikstufe **„Hoch"** werden die Grafiken in dreifacher statt zweifacher Auflösung gezeichnet (Haus: 240 statt 160 Pixel, im Test B16 gemessen) und tragen zusätzliche Feinheiten (Nägel im Fachwerk, Strukturdetails im Mauerwerk, einzelne Dachziegel, Fenstersprossen bei allen Fenstern). Außerdem gibt es einen **Tag-Nacht-Wechsel** (nur Optik, ein Tag dauert sechs Minuten) und **fallende Blüten, Blätter oder Schnee** je nach Jahreszeit. Umschalten: Menü → „Grafik". „Hoch" braucht mehr Rechenleistung; auf einem Handy mit großer Stadt kann „Standard" flüssiger sein (auf echten Geräten **nicht** geprüft; im Test nur in Chrome ohne Bildschirm).

*Ausschnitt in „Standard"*

*derselbe Ausschnitt in „Hoch"*

## 3a. Die 22 neuen Gebäude

| Gruppe | Gebäude |
| --- | --- |
| Rohstoffe und Veredelung | Erzmine, Schmelze, Schäferei, Weberei, Brauerei, Obstgarten, Viehweide |
| Bildung und Kultur | Schule, Bibliothek, Gelehrtenturm, Kapelle, Badehaus, Theater, Kathedrale, Universität |
| Sicherheit | Feuerwache, Kaserne, Burg |
| Handel und Wohnen | Handelskontor, Hafen, Münzprägerei, Mietshaus |

Die genaue Zuordnung zu den sieben Reitern der Bauleiste, Kosten, Bauzeiten, Besetzung, Erzeugnisse und Technologie-Voraussetzungen stehen in der Spielmechanik, Abschnitt 5. Das Wohnhaus wird wie bisher aufgewertet; das Mietshaus (16 Plätze) ist ein eigenes Gebäude ab Stufe 4.

## 4. Bedienung

| Ort | Was |
| --- | --- |
| Untere Leiste | Reiter für 7 Gruppen von Gebäuden, Bauauswahl; Knöpfe ☰ Menü, ⚠ Aufgaben (erscheint bei Problemen), ⚔ Sicherheit und Überfälle, Handschlag-Knopf für die Nachbarn (sobald ein Nachbar bekannt ist) und Mikroskop-Knopf für die Forschung (ab Stufe „Dorf“ oder sobald Wissen vorhanden ist); „Periode beenden" |
| Menü (☰) | Speichern, Forschung, Ziele und Meilensteine, Nachbarn, Chronik, Spielstände/Export/Import, Neues Spiel, Grafik, Ton, Musik, Statistik, Anleitung |
| Neues Spiel | Szenario, Ziel, Schwierigkeit, Zahl der Nachbarn (0 bis 4), Charakter (gemischt/friedlich/kriegerisch), Stärke (schwach/normal/stark) |
| Obere Leiste | Waren mit Vorrat und erwarteter Veränderung je Periode (die neuen Waren erscheinen, sobald sie vorhanden sind), Einwohner und Wohnplätze, Arbeit und Attraktivität, Zufriedenheit, Verteidigung, Jahreszeit und Jahr, Stufe und nächster Schritt zum Ziel |

## 5. Was gleich geblieben ist

- Das Grundspiel: Gebiete erkunden und erschließen, Wegenetz, Bauen per Antippen, Häuser aufwerten, Steuern, Handel am Marktplatz, Rat und Gesetze, Räuber, Expedition.
- Der Spielstand liegt wie bisher **im Browser** (IndexedDB `meridian`), pro Gerät und Browser; es gibt keine Synchronisation (dafür Export/Import).
- Keine externen Abhängigkeiten, kein Backend, keine Zugangsdaten. Der Server liefert nur statische Dateien aus; das geht mit GitHub Pages, jedem Webspace oder einem beliebigen Webserver.
- Fehler aus Version 1.0 wurden behoben: **F01** (Einwohnerzahl kann nach Plünderung nicht mehr auf 0 fallen) und **F02** (Niederlage durch Hunger zeigt „Hungersnot", nicht „Aufstand").

## 6. Vorhandene Spielstände (Migration)

Ein Spielstand der Version 1.0 (Format 9) wird beim ersten Start von Version 2.0 gelesen und auf das neue Format 10 ergänzt: **keine Nachbarn**, Ziel „Blühende Stadt", Schwierigkeit „Normal", leere Forschung, alle neuen Waren auf 0. Die Stadt bleibt, wie sie war. Test B29 lädt einen echten Spielstand der Version 1.0 (Periode 100, 289 Gebäude) und spielt weiter. Der Spielstand wird erst überschrieben, wenn Sie in Version 2.0 speichern (das Spiel speichert automatisch).

> **Wichtig: Ein Spielstand der Version 2.0 kann von Version 1.0 nicht gelesen werden.** Wer zurückgeht, verliert Platz 1 (siehe Abschnitt 8). Vorher exportieren.

## 7. Update auf Version 2.0

- **Webseite aktualisieren:** alle Dateien aus `site/` in einem Rutsch auf den Webspace oder in das GitHub-Repository laden (Schritt für Schritt im „LIESMICH").
- **Geräte:** Der Browser holt den Service Worker beim Öffnen und prüft ihn Byte für Byte. Das Spiel fragt zusätzlich selbst kurz nach dem Start und beim Zurückkehren nach neuen Versionen und zeigt „Neue Version geladen. Sie ist beim nächsten Start aktiv." Danach die App einmal ganz schließen und neu öffnen.
- Der Ablauf auf **echten Geräten** (iPhone, Android, Desktop-Browser) wurde **nicht** beobachtet, nur in Chrome ohne Bildschirm (Tests B36 und B38). Siehe „Offline und Updates" und Abnahmetest A10.

## 8. Rückweg zu Version 1.0

Im Paket liegt `Original_v1/` mit den **unveränderten Spieldateien** der Version 1.0, einer Prüfsummenliste (`SHA256SUMS.txt`) und einer Anleitung (`README.md`).

1. **Spielstände sichern:** in Version 2.0 über Menü → Spielstände jeden benutzten Platz laden und als Datei exportieren. Version 1.0 hat kein Export/Import.
2. **Dateien tauschen:** den Inhalt von `Original_v1/site/` anstelle der Dateien aus `site/` veröffentlichen (also die Dateien der Website ersetzen; die drei Dateien `content.js`, `systems.js` und `diplo.js` gibt es in Version 1.0 nicht und können gelöscht werden).
3. **Geräte:** Der Browser übernimmt die alte Version beim nächsten Update-Check (der Service Worker der Version 1.0 unterscheidet sich byteweise). Version 1.0 selbst fragt nicht nach Updates. Sofort geht es nur über die Entwicklerwerkzeuge des Browsers oder durch Neuinstallation der App – die den lokalen Spielstand löscht.
4. **Folgen für Spielstände:** Version 1.0 liest Format 10 nicht, startet ein neues Spiel und **überschreibt beim nächsten Speichern Platz 1**. Die Plätze 2 und 3 berührt Version 1.0 nicht.
5. Ein Spielstand der Version 1.0 lässt sich in Version 2.0 weiterspielen; der Weg zurück mit einem Spielstand der Version 2.0 ist nicht möglich.

Der Rückweg ist **nicht getestet**, weder auf einem Gerät noch im Browser-Test (Abnahmetest A14).

## 9. Was Sie wissen sollten

- **Das Gleichgewicht** der neuen Regeln wurde nur mit einem Bot beobachtet, nicht mit Menschen (Dokument „Testbot und Balance"). Preise, Schwierigkeit, Kriegsregeln und Diplomatie sind Entwurfsentscheidungen; Zahlen lassen sich in `content.js`, `systems.js` und `diplo.js` ändern.
- **Nicht getestet** auf iPhone/Safari, Android, Firefox und auf dem echten GitHub Pages (Dokument „Testergebnisse", Abschnitt 4).
- Die **Live-Seite** auf GitHub Pages (`toast-kuchen.github.io/Meridian`) zeigt weiterhin Version 1.0, bis die neuen Dateien in das Repository hochgeladen werden. Das konnte in dieser Arbeit nicht erfolgen (kein Schreibzugriff).
- Die neuen Dateien `content.js`, `systems.js` und `diplo.js` werden wie `game.js` und `sprites.js` als klassische Skripte nacheinander geladen; es gibt weiterhin keinen Build-Schritt.

## 10. Web-Fassung 2.0.1: was gegenüber dem ersten Paket

## (2.0.0) anders ist

Das erste Paket war für einen Heimserver mit Docker und Caddy gedacht. Die Web-Fassung ist für gewöhnliches Web-Hosting gedacht. Dafür wurden drei Dateien der Website angepasst; die Spiellogik ist **unverändert**:

| Datei | Änderung | Warum |
| --- | --- | --- |
| `index.html` | Die **Content-Security-Policy** steht jetzt als `meta`-Tag in der Seite, dazu ein `meta`-Tag „referrer: no-referrer". | Diese Schutzregeln lieferte bisher die Caddy-Konfiguration als Server-Header. Auf GitHub Pages lassen sich keine Header setzen, also muss die Seite sie selbst mitbringen. Test B37 prüft, dass sie ohne Server-Header wirkt. |
| `service-worker.js` | Neue Cache-Version `meridian-v23`; beim Installieren holt der Service Worker alle Dateien mit `cache: "reload"` direkt vom Server. | GitHub Pages erlaubt dem Browser, Dateien 10 Minuten lang ohne Nachfrage zu behalten. Ohne `reload` konnte ein Update **alte Dateien unter dem neuen Cache-Namen speichern**. Das hat Test B38 in Chrome bei der Gegenprobe tatsächlich gezeigt. Die Caddy-Konfiguration hatte das bisher durch eigene Cache-Header verhindert. |
| `content.js` | Versionsnummer `2.0.1` (im Menü sichtbar). | Damit sich die beiden Pakete unterscheiden lassen. |

Neu in den Tests: B37 (Content-Security-Policy), B38 (Update mit Gegenprobe), B39 (Start per Doppelklick aus dem Dateisystem) – siehe „Testergebnisse". Die Tests S06 und S07 prüfen jetzt die Sicherheits-Meta-Tags und den Dateiumfang statt der Docker-Dateien. Entfallen sind die Docker-/Caddy-Konfiguration, die Installationsskripte samt ihrer 24 Tests und die Anleitungen für Raspberry Pi, Docker, HTTPS im Heimnetz und Synology.
