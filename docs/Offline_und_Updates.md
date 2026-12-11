# Offline-Betrieb und Updates

*Dokumentation · Stand 25.11.2026*

> Übernommen aus dem PDF des Pakets 2.0.1 (Stand 25.11.2026); Hinweise dazu in der [Übersicht](README.md).

Meridian synchronisiert nichts zwischen Geräten. Es gibt zwei Themen: wie das Spiel **ohne Netz** läuft, und wie **neue Versionen** auf die Geräte kommen. Abschnitt 5 beschreibt den Weg **zurück zur Version 1.0**.

## 1. Wie der Offline-Betrieb funktioniert

Der Service Worker (`service-worker.js`) legt beim ersten Aufruf mit Netz **17 Einträge** in den Browser-Zwischenspeicher `meridian-v23`:

`./`, `index.html`, `manifest.json`, `style.css`, `game.js`, `sprites.js`, `content.js`, `systems.js`, `diplo.js`, `icon-180.png`, `icon-192.png`, `icon-512.png` und die fünf Klänge `sound-wind/bird/click/build/bell.wav`.

Danach gilt „Cache First": Jede Anfrage wird zuerst aus dem Zwischenspeicher beantwortet. Das Spiel startet daher auch im Flugmodus oder wenn die Webseite nicht erreichbar ist. Der Test B13 prüft das, indem er den Webserver abschaltet und die Seite neu lädt: Alle 17 Dateien lagen im Zwischenspeicher, die Antworten kamen vom Service Worker.

Was **nicht** offline geht: Es gibt nichts, denn das Spiel benötigt zur Laufzeit keinerlei Netzdienste. Es gibt keine externen Adressen im Code (Test S05).

**Voraussetzung:** Ein Service Worker läuft nur über **HTTPS** (oder auf `localhost`). GitHub Pages und fast jeder Webspace bieten HTTPS. Wird die Datei `index.html` direkt aus dem Dateisystem geöffnet (`file://`), startet das Spiel (Test B39), aber es gibt dort **keinen Offline-Zwischenspeicher** und keine Installation als App.

## 2. Wie Updates ankommen

### 2.1 Was sich ändern muss

Ein Browser erkennt eine neue Version daran, dass sich die Datei `service-worker.js` **Byte für Byte** geändert hat. Das Einzige, was sich dafür ändern muss, ist die **Versionsnummer** in der ersten Zeile:

```text
const V='meridian-v23', F=[ ...Dateiliste... ];
```

Ist die Nummer neu (z. B. `meridian-v24`), lädt der Browser alle Dateien frisch in einen neuen Zwischenspeicher und verwirft den alten. **Ändert man Spieldateien, ohne die Nummer zu erhöhen, sehen Geräte mit installierter App die Änderung nicht.** Das ist die häufigste Fehlerquelle bei Updates.

### 2.2 Der HTTP-Cache des Hostings (neu in Version 2.0.1)

Beim Hosting auf **GitHub Pages** (und bei manchen anderen Anbietern) dürfen Browser jede Datei **10 Minuten lang** ohne Nachfrage behalten (`Cache-Control: max-age=600`); GitHub erlaubt nicht, diesen Wert zu ändern. Das ist bei Service Workern ein bekanntes Problem: Holt ein neuer Service Worker seine Dateien einfach mit `fetch`, kann der Browser sie aus diesem 10-Minuten-Speicher liefern, und der neue Zwischenspeicher füllt sich mit **alten** Dateien unter der **neuen** Nummer. Das Gerät würde dann dauerhaft eine falsche Mischung zeigen, bis die Nummer wieder erhöht wird.

Version 2.0.1 holt deshalb alle Dateien beim Installieren mit `cache: "reload"` direkt vom Server. Test B38 prüft das in Chrome mit einem Testserver, der wie GitHub Pages `max-age=600` sendet, und macht eine **Gegenprobe**: Mit dem Service Worker der Version 2.0.0 (ohne `reload`) landete die alte Datei im neuen Zwischenspeicher; mit Version 2.0.1 die neue. Beim ersten Paket (2.0.0) hatte die mitgelieferte Caddy-Konfiguration das durch eigene Cache-Header verhindert; auf GitHub Pages hätte dieser Schutz gefehlt.

Dass GitHub Pages `max-age=600` sendet und keine eigenen Header erlaubt, steht in Auskünften von GitHub und in öffentlichen Diskussionen; ich habe die Header der echten Seite **nicht selbst abgefragt** (kein Netzzugriff auf die Seite aus der Entwicklungsumgebung).

### 2.3 Wann der Browser nachsieht

Browser prüfen den Service Worker bei Aufrufen der Seite, aber **nicht bei jedem Öffnen** und nach eigenen Regeln. Nach dem, was der Verfasser zu den Browsern weiß (nicht auf echten Geräten geprüft): Chrome fragt höchstens einmal in 24 Stunden bei einem normalen Seitenaufruf nach; Safari und installierte iPhone-Apps verhalten sich nach eigenen Regeln.

Deshalb fragt das Spiel **selbst nach**: 4 Sekunden nach dem Start und jedes Mal, wenn die Seite wieder sichtbar wird, ruft es `registration.update()` auf. Wird dabei eine neue Version gefunden und geladen, erscheint der Hinweis „Neue Version geladen. Sie ist beim nächsten Start aktiv." Dieses Verhalten ist im Test B36 in Chrome ohne Bildschirm geprüft (der Test tauscht den Service Worker gegen eine Version mit einem anderen Cache-Namen aus und erwartet den Hinweis, den neuen Cache und das Löschen des alten).

### 2.4 Ablauf auf dem Gerät

1. Das Gerät öffnet die App mit Netz; das Spiel (und der Browser) erkennt den neuen Service Worker und lädt die Dateien im Hintergrund.
2. Der Hinweis „Neue Version geladen" erscheint.
3. Der neue Stand wird aktiv, sobald die App **vollständig geschlossen und neu geöffnet** wurde (iOS: im App-Wechsler wegwischen). Gegebenenfalls ist ein zweiter Neustart nötig.

### 2.5 Was nicht geprüft ist

- Der Ablauf auf **echten Geräten** (iPhone/Safari, Android, installierte App, Desktop-Browser außer dem Test-Chrome) und auf dem **echten GitHub Pages** wurde **nicht beobachtet**. Abnahmetest A10 (Testplan) beschreibt, wie Sie ihn selbst prüfen.
- In Chrome ohne Bildschirm blieb `registration.update()` hängen, solange die Zeichenschleife des Spiels mit voller Rate lief. Der Test B36 hält die Schleife dafür an. Ob das auf echten Geräten eine Rolle spielt, ist unbekannt; der Browser selbst prüft den Service Worker auch ohne diesen Aufruf (Abschnitt 2.3).

### 2.6 Update auf GitHub Pages

Alle Dateien aus `site/` in das Repository laden (einschließlich der drei Dateien `content.js`, `systems.js`, `diplo.js`, die es in Version 1.0 nicht gab) – **alle in einem einzigen Hochladen (Commit)**, damit keine Mischung aus alten und neuen Dateien veröffentlicht wird. Bei späteren Änderungen die Nummer `V` in `service-worker.js` erhöhen. GitHub Pages stellt die neue Version nach einigen Minuten bereit. Die Schritte stehen im „LIESMICH". **Version 2.0 wurde von mir nicht hochgeladen**; die Seite zeigt bis dahin Version 1.0.

### 2.7 Update bei anderem Webspace

Dateien aus `site/` ersetzen (alle, in einem Zug) und `V` erhöhen. Wenn der Anbieter einstellbare Header erlaubt, ist `Cache-Control: no-cache` für `service-worker.js` und `index.html` sinnvoll; nötig ist es nicht, weil Browser den Service Worker selbst ohnehin am HTTP-Cache vorbei prüfen und die Version 2.0.1 ihre Dateien mit `reload` holt.

## 3. Was bei Updates mit Spielständen passiert

- Spielstände liegen im Browser und werden von einem Update nicht angefasst.
- Version 2.0 lädt Spielstände im **Format 10** und liest zusätzlich das **Format 9** der Version 1.0 (Migration, siehe Datenmodell). Alles andere wird verworfen und ein neues Spiel gestartet (Test B08).
- Spielstände der Version 2.0 sind **nicht mit Version 1.0 lesbar** (Abschnitt 5).
- Gebäudewerte stehen im Code, nicht im Spielstand; bestehende Stände bekommen bei einer Regeländerung die neuen Werte sofort.
- **Wichtig bei einem Wechsel der Adresse:** Der Spielstand gehört zur Adresse der Seite (Browser-Regel). Wer das Spiel unter einer anderen Adresse (anderer Webspace, `localhost`, Dateisystem) öffnet, sieht dort einen leeren Stand. Mit Export und Import lässt sich ein Stand mitnehmen.

## 4. Konflikte

Da es keine Synchronisierung gibt, gibt es auch keine Konflikte. Dasselbe Spiel auf zwei Geräten oder in zwei Browsern sind unabhängige Spielstände. Mit **Export und Import** (Menü → Spielstände, Export, Import) lässt sich ein Stand als Datei oder Text übertragen; dabei ersetzt der Import den aktuellen Stand im aktiven Platz, es wird nichts zusammengeführt.

## 5. Zurück zur Version 1.0

Das Original liegt unverändert in `Original_v1/` (Prüfsummen und Anleitung dort). Ablauf und Folgen:

1. **Vorher sichern:** in Version 2.0 jeden benutzten Platz laden und als Datei exportieren (exportiert wird immer der gerade geladene Stand).
2. **Dateien tauschen:** den Inhalt von `Original_v1/site/` anstelle der Dateien aus `site/` veröffentlichen. `content.js`, `systems.js` und `diplo.js` gibt es in Version 1.0 nicht; sie können gelöscht werden.
3. **Geräte:** Der Service Worker der Version 1.0 unterscheidet sich byteweise von dem der Version 2.0, der Browser holt ihn also beim nächsten Update-Check. Version 1.0 selbst fragt nicht aktiv nach. Sofort geht es nur über die Entwicklerwerkzeuge des Browsers („Website-Daten löschen") oder durch Neuinstallation der App, was den lokalen Spielstand löscht.
4. **Spielstände:** Version 1.0 kann Format 10 **nicht lesen**, beginnt ein neues Spiel und **überschreibt beim nächsten Speichern Platz 1** (Version 1.0 kennt nur diesen einen Platz). Die Plätze 2 und 3 bleiben unberührt. Mit der exportierten Datei lässt sich der Stand später in Version 2.0 wieder einlesen.

Der Rückweg ist **nicht getestet** (Abnahmetest A14).

## 6. Empfehlung für künftige Arbeit

- Bei jeder Änderung an Spieldateien die Nummer in `service-worker.js` erhöhen (`meridian-v24`, …).
- Eine Änderung des Spielstandformats nur zusammen mit einer Migration in `Sys.migrate` (systems.js) vornehmen.
- Das Verhalten von Updates auf den eigenen Geräten einmal beobachten (Abnahmetest A10), bevor man sich darauf verlässt.
