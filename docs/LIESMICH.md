# Meridian – Web-Fassung 2.0.1

*Anleitung · Stand 25.11.2026*

> Übernommen aus dem PDF des Pakets 2.0.1 (Stand 25.11.2026); Hinweise dazu in der [Übersicht](README.md).

**MERIDIAN – Eine Stadt entsteht** ist ein isometrisches Aufbauspiel für den Browser, auch als App auf dem Home-Bildschirm. Diese ZIP-Datei enthält **nur die Web-Fassung**: die Website-Dateien, Dokumentation und Tests. Sie braucht **kein Docker, keinen eigenen Server und keine Installationsskripte**. Es genügt ein Ort im Web, an dem die Dateien liegen (zum Beispiel GitHub Pages), oder ein Doppelklick auf eine Datei.

Dies ist **Version 2.0.1** des Spiels. Sie baut auf Version 1.0 aus dem Repository `toast-kuchen/meridian` auf (https://toast-kuchen.github.io/Meridian/) und erweitert sie um Technologien, Wirtschaftsketten, Jahreszeiten, Ereignisse, 22 neue Gebäude, Nachbarsiedlungen mit Diplomatie, Bündnissen und Krieg sowie eine feinere Grafik. Die Übersicht steht in `Dokumentation/Neu_in_Version_2_0.pdf`.

> **Wichtig:** Die Seite unter https://toast-kuchen.github.io/Meridian/ zeigt **weiterhin Version 1.0**. Ich konnte aus meiner Arbeitsumgebung nicht nach GitHub hochladen. Neu ist die Seite erst, wenn die Dateien aus `site/` dort liegen (Kapitel 3).

> **Wichtig:** Die Spieldateien sind **nicht mehr bit-identisch** mit dem Original. Das Original liegt unverändert im Ordner `Original_v1/` (Kapitel 8).

## 1. Wo fange ich an?

| Ich möchte … | Dann … |
| --- | --- |
| **sofort ausprobieren** | ZIP entpacken, im Ordner `site/` die Datei `index.html` doppelt anklicken. Das Spiel startet im Browser (in Chrome getestet). Ohne Offline-Betrieb und ohne Installation als App (Kapitel 4). |
| die Seite **veröffentlichen** | Kapitel 3 (GitHub Pages) oder Kapitel 4 (anderer Webspace). |
| als **App** auf Handy, Tablet oder PC | Kapitel 5 (nach der Veröffentlichung). |
| **aktualisieren** | Kapitel 6. |
| Spielstände **sichern** oder umziehen | Kapitel 7. |
| zurück zu **Version 1.0** | Kapitel 8. |
| etwas **reparieren** | Kapitel 9. |
| wissen, **was getestet ist** | Kapitel 10 und `Testberichte/`. |

## 2. Inhalt der ZIP-Datei

```text
LIESMICH.pdf          diese Anleitung
README.md             Kurzinfo für Entwickler
SHA256SUMS.txt        Prüfsummen aller Dateien
site/                 DIE WEBSITE: 17 Dateien (rund 0,5 MB) – das wird veröffentlicht
Original_v1/          Version 1.0 unverändert (Rückfall, mit Prüfsummen)
Dokumentation/        Neu in Version 2.0, Spielmechanik, Diplomatie und Nachbarn,
                      Architektur, Datenmodell, Offline und Updates,
                      Sicherheitskonzept, Projektstruktur (PDF), CHANGELOG.md
Testberichte/         Testplan, Testergebnisse, Testbot und Balance,
                      Bekannte Einschränkungen (PDF)
tests/  tools/        nur für Entwickler: automatische Tests und Test-Bot
package.json          dazu (Node.js)
```

Zum Spielen und Veröffentlichen brauchen Sie nur den Ordner `site/`. Alles andere ist Dokumentation, Rückfall und Entwicklerzubehör.

## 3. Auf GitHub Pages veröffentlichen

So aktualisieren Sie die vorhandene Seite `https://toast-kuchen.github.io/Meridian/` im Browser, ohne Git-Kenntnisse. Ich habe diese Schritte **nicht auf GitHub ausprobiert** (kein Zugang); die Oberfläche von GitHub kann abweichen.

1. Bei GitHub anmelden und das Repository `toast-kuchen/meridian` öffnen.
2. Unter **Settings → Pages** nachsehen, aus welchem Ordner veröffentlicht wird (zum Beispiel „Branch main, / (root)" oder „/docs"). In diesem Ordner liegt heute die `index.html` der Version 1.0.
3. Im Repository in diesen Ordner wechseln, dann **Add file → Upload files**.
4. **Alle 17 Dateien aus** `site/` (die Dateien selbst, nicht den Ordner `site`) in das Fenster ziehen. Dateien mit gleichem Namen ersetzen die alten; drei Dateien sind neu (`content.js`, `systems.js`, `diplo.js`).
5. Unten eine Beschreibung eintragen (zum Beispiel „Meridian 2.0.1") und **Commit changes** wählen.
6. Nach einigen Minuten die Seite öffnen und neu laden. Im Spiel steht im Menü (☰) ganz oben „Meridian 2.0.1".

Wichtig dabei:

- **Alle Dateien in einem Rutsch hochladen**, nicht einzeln über mehrere Commits. Sonst kann kurz eine Mischung aus alten und neuen Dateien online sein, die nicht zusammenpasst.
- Nichts aus dem Repository löschen, was nicht zum Spiel gehört (README und andere Dateien dürfen bleiben).
- Wer Git benutzt: Dateien aus `site/` an die Stelle der alten kopieren, dann `git add`, `git commit`, `git` `push`.
- GitHub Pages erlaubt dem Browser, Dateien 10 Minuten lang zu behalten. Ein sofortiges Neuladen kann daher kurz noch die alte Seite zeigen. Version 2.0.1 sorgt dafür, dass ein Update die richtigen Dateien holt (Dokument „Offline und Updates", Abschnitt 2.2).

## 4. Anderer Webspace oder lokaler Webserver

**Webspace oder Server mit Zugriff auf eine Ordnerstruktur:** den Inhalt von `site/` in den öffentlichen Ordner kopieren. Mehr ist nicht nötig: keine Datenbank, kein PHP, kein Skript auf dem Server. Der Server muss die Dateien nur ausliefern. Für **Installation als App und Offline-Betrieb** ist **HTTPS** nötig (Vorgabe der Browser). Statische Hosting-Dienste wie Netlify oder Cloudflare Pages sollten ebenfalls funktionieren; ausprobiert habe ich sie nicht.

**Zum Ausprobieren auf dem eigenen Rechner:**

- **Doppelklick auf** `site/index.html`**.** Das Spiel startet (Test B39 in Chrome). Es gibt dann **keinen Offline-Zwischenspeicher** und keine Installation als App. Spielstände liegen im Browser und gehören zu dieser Datei-Adresse; ein Spielstand von einer veröffentlichten Seite erscheint dort nicht (Kapitel 7). In anderen Browsern als Chrome habe ich das nicht geprüft.
- **Lokaler Webserver** (wenn Python installiert ist): im Ordner der ZIP `python3 -m http.server 8080` `--directory site` ausführen und `http://localhost:8080` öffnen. Auf `localhost` funktionieren auch Service Worker und Installation ohne HTTPS.

## 5. Als App installieren

Zuerst die veröffentlichte Seite (https oder localhost) im Browser öffnen und warten, bis das Spiel geladen ist. Beim ersten Aufruf mit Netz lädt der Browser alle 17 Dateien in den Zwischenspeicher; danach läuft das Spiel auch **ohne Netz**.

| Gerät | Schritte |
| --- | --- |
| **iPhone / iPad** | In **Safari** (nicht in einer anderen App) die Seite öffnen → Teilen-Symbol (Quadrat mit Pfeil) → nach unten scrollen → **„Zum Home-Bildschirm"** → „Hinzufügen". |
| **Android** | In **Chrome** die Seite öffnen → Menü (drei Punkte) → **„App installieren"** oder „Zum Startbildschirm hinzufügen". |
| **PC (Chrome, Edge)** | In der Adressleiste auf das Installationssymbol klicken, oder Menü → „App installieren". |

Dies habe ich **nicht auf echten Geräten ausprobiert**. Getestet ist nur eine iPhone-ähnliche Ansicht (390 × 844 Pixel, Touch) in Chrome am Rechner; die Menünamen können je nach Gerät und Version abweichen.

Auf dem iPhone hat die installierte App einen **eigenen Speicher**, getrennt vom Safari-Tab. Wer vorher in Safari gespielt hat, beginnt in der App mit einem neuen Spiel; der alte Stand ist nur in Safari sichtbar. Mit Export und Import (Kapitel 7) lässt er sich umziehen.

## 6. Aktualisieren

Bei einer neuen Version die Dateien aus `site/` ersetzen (alle in einem Zug, Kapitel 3). Wer **selbst Spieldateien ändert**, muss zusätzlich in `service-worker.js` die Versionsnummer in der ersten Zeile erhöhen (`meridian-v23` → `meridian-v24`). Sonst sehen installierte Apps die Änderung nicht.

Auf dem Gerät: Das Spiel fragt kurz nach dem Start und beim Zurückkehren in die App nach einer neuen Version und zeigt „Neue Version geladen. Sie ist beim nächsten Start aktiv." Dann die App **einmal vollständig schließen** (iPhone: im App-Wechsler wegwischen) und neu öffnen, notfalls ein zweites Mal. Ob das auf echten Geräten so abläuft, habe ich nicht beobachtet; nur in Chrome ohne Bildschirm (Tests B36 und B38).

## 7. Spielstände

- Der Spielstand liegt **im Browser des jeweiligen Geräts**, nicht auf dem Server. Er gehört zur **Adresse** der Seite: unter einer anderen Adresse (anderer Webspace, `localhost`, Doppelklick-Start) beginnt ein neues Spiel.
- Das Spiel hat **drei Speicherplätze** (Menü → „Spielstände"). Spielstände aus Version 1.0 werden beim ersten Start übernommen (ohne Nachbarn).
- **Export und Import:** Menü → „Spielstände, Export, Import". Der Stand lässt sich als Datei oder als Text sichern und in einem anderen Browser oder auf einem anderen Gerät wieder einlesen. Exportiert wird immer der gerade geladene Stand. **Nur eigene Dateien importieren** (Sicherheitskonzept).
- Löscht man die „Websitedaten" des Browsers, ist der Spielstand weg. Wichtige Stände deshalb **regelmäßig exportieren** und die Datei aufbewahren. Ob der Datei-Download auf einem iPhone klappt, habe ich nicht geprüft; „Als Text anzeigen" ist der Ausweg.

## 8. Zurück zu Version 1.0

Der Ordner `Original_v1/site/` enthält die **unveränderten Dateien der Version 1.0** (14 Dateien, Prüfsummen in `Original_v1/SHA256SUMS.txt`).

1. **Vorher alle benutzten Plätze exportieren** (Kapitel 7). Version 1.0 hat kein Export und Import.
2. Die Dateien aus `Original_v1/site/` an die Stelle der Dateien aus `site/` veröffentlichen. Die Dateien `content.js`, `systems.js` und `diplo.js` gibt es in Version 1.0 nicht; sie können gelöscht werden.
3. **Folge:** Version 1.0 kann Spielstände der Version 2.0 nicht lesen, beginnt ein neues Spiel und **überschreibt beim nächsten Speichern Platz 1**. Die Plätze 2 und 3 bleiben unberührt.

Der Rückweg ist **nicht getestet** (Dokument „Offline und Updates", Abschnitt 5).

## 9. Fehlersuche

| Symptom | Was tun |
| --- | --- |
| Die Seite zeigt nach dem Hochladen noch Version 1.0 | Einige Minuten warten (GitHub Pages) und neu laden. Im Menü (☰) steht die Versionsnummer. Prüfen, ob die Dateien im **richtigen Ordner** liegen (Kapitel 3, Schritt 2) und alle 17 hochgeladen wurden. |
| Weiße Seite oder „Fehler" | Fehlen Dateien? Es müssen alle 17 aus `site/` am selben Ort liegen, auch `content.js`, `systems.js`, `diplo.js`. Prüfsummen vergleichen: `sha256sum -c SHA256SUMS.txt` im Ordner der ZIP. |
| Installierte App zeigt die alte Version | App vollständig schließen und mit Netz neu öffnen, notfalls zweimal. Nur wenn nötig: Browserdaten der Seite löschen (**löscht auch Spielstände**, vorher exportieren). |
| „Zum Home-Bildschirm" fehlt (iPhone) | Nicht in Safari geöffnet (zum Beispiel in einer Mail-App). |
| Spiel stumm | Der Ton wird erst nach dem ersten Tippen freigegeben; Lautstärke und Klingelschalter prüfen. Menü → „Ton". |
| Spielstand weg | Anderer Browser, andere Adresse, App statt Browser-Tab, oder Websitedaten gelöscht (Kapitel 7). Hilfreich: Export als Datei. |
| Beim Doppelklick-Start kein Offline-Betrieb | Das ist so; Offline-Betrieb gibt es nur über eine https-Adresse oder `localhost`. |
| Mit „Hoch" ruckelt das Spiel | Menü → „Grafik" auf „Standard" stellen. |

## 10. Was getestet ist und was nicht

|  | Stand |
| --- | --- |
| Spiel im Browser (Start, Bauen, Regeln, Technologien, Ketten, alle Ereignisse, Diplomatie und Krieg, Speichern, Migration, Offline, Ton, Handy-Ansicht, Schutz-Meta-Tags, Doppelklick-Start) | **46 von 46 automatischen Tests bestanden** (Chrome 153 ohne Bildschirm, Node 22) |
| Automatische Partien durch den Test-Bot | 42 Partien, 28 Siege, 0 Niederlagen, 0 Abstürze (Version 2.0.0, Spiellogik seitdem unverändert); in einzelnen Zielen nur Teilerfolge; der Bot ist **kein Mensch** (siehe `Testbot_und_Balance.pdf`) |
| Veröffentlichung auf dem **echten GitHub Pages**, Webspace anderer Anbieter | **nicht getestet** (kein Zugang); nur ein Testserver, der GitHub-Pages-Verhalten nachahmt (10 Minuten Cache) |
| iPhone/Safari, Android, Firefox, Installation als App, Update auf echten Geräten, Rückweg zu Version 1.0 | **nicht getestet** |
| Spielbalance und Spielspaß aus Sicht eines Menschen | **nicht beurteilt** |

Die Dokumente im Ordner `Dokumentation/` beschreiben Regeln, Aufbau und Sicherheit; die Berichte in `Testberichte/` beschreiben jeden Test und die bekannten Einschränkungen.
