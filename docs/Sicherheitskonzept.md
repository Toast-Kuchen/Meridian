# Sicherheitskonzept

*Dokumentation · Stand 25.11.2026*

> Übernommen aus dem PDF des Pakets 2.0.1 (Stand 25.11.2026); Hinweise dazu in der [Übersicht](README.md).

Meridian ist ein Spiel, das vollständig im Browser läuft. Es gibt keinen Server mit eigener Programmlogik, keine Benutzerkonten, keine Passwörter und keine Daten über Personen. Dieses Dokument beschreibt, was trotzdem zu beachten ist, wenn die Dateien im Web veröffentlicht werden.

## 1. Schutzziele und Annahmen

| Schutzziel | Einordnung |
| --- | --- |
| Vertraulichkeit | Gering: Der Webserver enthält nur die öffentlichen Spieldateien. Spielstände liegen im Browser des Spielers, nicht auf dem Server. |
| Integrität | Mittel: Niemand außer dem Betreiber soll die veröffentlichten Dateien ändern können. Das hängt vom Hosting-Konto ab (bei GitHub: Zugang zum Repository, Zwei-Faktor-Anmeldung). |
| Verfügbarkeit | Gering: Es ist ein Spiel. Der Offline-Betrieb mindert die Abhängigkeit vom Webserver. |

Annahmen: Das Hosting-Konto des Betreibers ist gesichert (starkes Passwort, Zwei-Faktor-Anmeldung). Die Seite darf öffentlich sein: Sie enthält nichts Geheimes.

## 2. Maßnahmen

### 2.1 Webanwendung

| Maßnahme | Wirkung |
| --- | --- |
| **Content-Security-Policy als** `meta`**-Tag** in `index.html` (neu in 2.0.1) | Nur eigene Skripte (`script-src 'self'`), keine externen Verbindungen (`connect-src 'self'`), keine Plug-ins (`object-src 'none'`), keine Formularziele (`form-action 'none'`), kein fremdes `base`. Stile dürfen Inline-Angaben enthalten (`'unsafe-inline'`), weil das Spiel Stilattribute in Dialogen verwendet. Die Richtlinie steht vor dem ersten Skript. |
| `meta referrer: no-referrer` (neu in 2.0.1) | Beim Verlassen der Seite wird keine Herkunftsadresse mitgeschickt. |
| Keine externen Abhängigkeiten | Das Spiel lädt nichts von Dritten. Der Test S05 prüft, dass keine externen Adressen im Code stehen. |
| Test ohne Server-Header | Die Browser-Tests laufen seit 2.0.1 mit einem Testserver, der **keine** Sicherheits-Header sendet; die Richtlinie kommt allein aus der Seite. Test B37 prüft, dass ein Inline-Ereignisbehandler, `eval` und eine Verbindung zu einer fremden Adresse blockiert werden. |
| Export und Import von Spielständen | Der Export schreibt nur den Spielstand in eine Datei oder in ein Textfeld, ohne Netzverbindung. Der Import liest Text, prüft ihn als JSON und auf die erwartete Form (Formatnummer, Karte mit 2304 Feldern, Vorräte, Periode) und übernimmt ihn dann. Es wird nichts ausgeführt (`eval` wird nicht verwendet). |

**Was die** `meta`**-Variante nicht kann:** Einige Schutzregeln lassen sich nur als HTTP-Header setzen und fehlen daher auf Hostings ohne eigene Header (wie GitHub Pages): `frame-ancestors` (Schutz davor, in fremde Seiten eingebettet zu werden), `X-Content-Type-Options` und `Permissions-Policy`. Das Spiel hat keine Anmeldung und keine Aktionen mit Folgen, daher ist das Risiko durch fremdes Einbetten gering. Wer einen Webspace mit einstellbaren Headern nutzt, kann sie zusätzlich setzen.

### 2.2 Geheimnisse

Es gibt keine. Im Paket und im Spielcode stehen **keine Zugangsdaten**; Test S05 prüft den Spielcode auf Schlüsselwörter. Der Spielstand enthält nur Spieldaten.

### 2.3 Prüfsummen

Die Datei `SHA256SUMS.txt` im Paket enthält die Prüfsummen aller Dateien. Mit `sha256sum -c` `SHA256SUMS.txt` im Paketordner lässt sich prüfen, ob nach dem Entpacken alles unverändert ist. `Original_v1/SHA256SUMS.txt` gilt für die Dateien der Version 1.0 (Prüfung im Ordner `Original_v1/site`).

## 3. Restrisiken

| Risiko | Einschätzung |
| --- | --- |
| Manipulierte Exportdatei beim Import | Der Import prüft die Form, nicht den Inhalt von Texten. Texte aus dem Spielstand (z. B. Chronik, Ereignisprotokoll, Namen der Nachbarn) werden im Spiel als HTML in Dialoge eingesetzt. Eine absichtlich veränderte Datei kann deshalb eigene Anzeigen oder Schaltflächen in die Dialoge einschleusen. **Skripte führt sie wegen der Content-Security-Policy nicht aus**: Test B37 importiert einen präparierten Spielstand mit einem Inline-Ereignisbehandler im Chronik-Eintrag und prüft, dass er nicht läuft (in Chrome). Das betrifft nur, wer eine fremde, nicht vertrauenswürdige Datei importiert. **Nur eigene Exportdateien importieren.** |
| Browser ohne Unterstützung für die `meta`-Richtlinie | Nach meinem Wissen unterstützen sie alle gängigen aktuellen Browser; geprüft ist nur Chrome. Fehlt die Unterstützung, entfällt der Schutz vor Skripten aus manipulierten Importdateien. |
| Übernahme des Hosting-Kontos | Wer das Repository oder den Webspace kontrolliert, kann beliebige Dateien ausliefern. Gegenmaßnahme: Zwei-Faktor-Anmeldung, Zugriff einschränken. |
| Spielstand liegt nur im Browser | Wird der Browser-Speicher gelöscht (z. B. „Websitedaten löschen", manche Browser nach längerer Nichtnutzung), ist der Spielstand weg. Gegenmaßnahme: Export als Datei (siehe „LIESMICH"). |
| Öffentliche Seite | Die Seite ist für jeden erreichbar, der die Adresse kennt. Es gibt keinen Zugriffsschutz und keine Daten, die man schützen müsste. Eine nur privat erreichbare Variante (wie im ersten Paket mit Caddy) gibt es in dieser Fassung nicht. |

## 4. Verantwortung des Betreibers

- Das Hosting-Konto sichern (Zwei-Faktor-Anmeldung).
- Nur Dateien aus diesem Paket (oder eigene, geprüfte Änderungen) veröffentlichen; im Zweifel mit `SHA256SUMS.txt` vergleichen.
- Spieler darauf hinweisen, Spielstände zu exportieren und nur eigene Dateien zu importieren.
