# Nebelmeer

Verstecke deine fünf Schiffe. Lies die Treffer und versenke die gegnerische Flotte.

[**Spielszene als GIF** · 3,9 s](bilder/spiel.gif) · [Vorher und nachher](PROMPT.md#bildvergleich) · [Steuerung](PROMPT.md#bedienung) · [Architektur](docs/ARCHITEKTUR.md)

**[Jetzt im Browser spielen](https://godmodeai2025.github.io/nebelmeer/)** · Für zwei Personen einschließlich Host

[![Titelbild von Nebelmeer](vorschau.jpg)](https://godmodeai2025.github.io/nebelmeer/)

## Ton und Bewegung

Du hörst, ob ein Schuss ins Wasser geht, trifft oder ein Schiff versenkt. Auf dem Startbild bewegen sich Gischt, Lichtreflexe und Rauch.

Der Lautsprecher im Spielmenü schaltet den Ton in diesem Tab ein und aus. Zu Beginn ist er aus. Mit dem Pausensymbol hältst du die Hintergrundanimation an. Bei aktivierter Systemeinstellung „Bewegung reduzieren“ bleibt das Startbild ruhig.

## Einen Raum eröffnen

1. Wähle **Raum erstellen** und gib deinen Spielnamen ein.
2. Wähle **Direkt** oder **Relay** und öffne den Raum. Lass den Host-Tab offen.
3. Teile den Link, den QR-Code oder den Raumcode privat. Gäste öffnen den Link oder wählen **Mit Code beitreten**. Erst **Beitreten** startet die Verbindung.
4. Sobald alle Plätze besetzt sind, klickst du auf **Partie starten**. Für eine Revanche stimmen nach dem Ende alle zu.

**Direkt** verwendet WebRTC. PeerJS Cloud und Google STUN vermitteln die Verbindung. Wer einen eigenen TURN-Server betreibt, kann ihn optional eintragen. Kommt keine Verbindung zustande, schließt der Host den Raum und erstellt mit **Relay** einen neuen. Die neue Einladung enthält eine längere Adresse. Am bequemsten ist der Link. Für Relay benötigt ihr WebAssembly und einen erreichbaren öffentlichen Dienst von n0.

## Am selben Gerät und offline

Speichere auf der Spielseite unter **Regeln → Ohne Internet spielen** die HTML-Datei oder lade `index.html` aus diesem Repository. Öffne sie im aktuellen Browser und wähle **Am Gerät** oder **Gegen Computer**. Du brauchst weder ein Konto noch eine Installation. Das Titelbild, die Schriften, die Regeln und der Computergegner stecken in der Datei. Das separate Vorschaubild dient zum Teilen des Links.

Ziehe ein Schiff oder wähle es in der Liste aus. Drehen und Zufallsaufstellung stehen vor der Bestätigung zur Verfügung. Beim Wechsel am selben Gerät verdeckt eine Übergabeansicht beide Karten.

Tab führt ins Spielfeld. Mit den Pfeiltasten navigierst du über die Felder. Ein weiterer Tab verlässt das Brett. Enter und Leertaste bestätigen. Escape schließt Dialoge. Der Ton ist am Anfang aus.

## Spielregeln

### Fünf Schiffe verstecken

Stelle Schiffe mit 5, 4, 3, 3 und 2 Feldern waagerecht oder senkrecht auf. Sie dürfen sich berühren, aber kein Feld teilen. Wähle ein Schiff und ein neues Startfeld, ziehe es oder drehe es. „Flotte bereit“ schließt deine Aufstellung ab.

### Abwechselnd feuern

Nord beginnt. Jeder Schuss verbraucht einen Zug, auch ein Treffer. Auf der Zielkarte steht ein Punkt für Wasser, ein Kreuz für einen Treffer. Vollständig getroffene Schiffe gelten als versenkt. Wer zuerst alle 17 Felder der anderen Flotte trifft, gewinnt.

### Zwei Karten

Wechsle mit „Meine Flotte“ oder über die kleine Karte die Ansicht. Zum Schießen nutze die Zielkarte. Am selben Gerät verhindert ein Übergabebildschirm, dass du die andere Flotte siehst.

### Online im Nebel

Die Aufstellung bleibt im eigenen Browser. Beide Seiten bestätigen die Felder vorab mit verdeckten Prüfwerten. Nach einem Schuss wird nur das beschossene Feld aufgedeckt. Halte den Tab geöffnet, auch wenn du gerade nicht am Zug bist.

## Nach einem Tab-Absturz

1. Der Host öffnet dieselbe Seite im selben Browserprofil. Bei der heruntergeladenen Datei verwende den ursprünglichen Speicherort.
2. Unter **Partie fortsetzen** oder **Gesicherte Partien** wählt der Host die passende Sicherung und dann **Fortsetzen**. Das funktioniert auch im lokalen Spiel.
3. Im Direktspiel gilt die bisherige Einladung weiter. Bei Relay teilt der Host den neuen Link über **Raum**. Die Gäste verwenden **Mit Code beitreten** in ihren bisherigen Tabs. Eigene TURN-Zugangsdaten gibst du bei Bedarf erneut ein.

Ab Spielbeginn speichert der Host bestätigte Stände in der lokalen IndexedDB. Der Warteraum und eine gerade erst ausgewählte Aktion gehören nicht dazu. Bei einem Speicherfehler beachte den Hinweis auf dem Bildschirm. Solange dein Browser die Partie nur im Arbeitsspeicher hält, gibt es keine Absturzsicherung.

Im Onlinespiel enthält die Host-Sicherung nur die eigene festgelegte Flotte und die öffentlichen Informationen über die Gegenseite. Der Gast muss seinen bisherigen Tab mit seiner eigenen Aufstellung behalten. Beim Spiel am selben Gerät liegen beide Flotten auf diesem Gerät.

Die Sicherung enthält Spielnamen, Spielstand und die reservierten Plätze. Wer das Browserprofil nutzen kann, kann die Partie aufrufen. **Zum Menü** mit bestätigtem Verlassen beendet die Partie und entfernt ihre Sicherung. Einzelne gespeicherte Partien lassen sich nach Rückfrage löschen. Löschen der Website-Daten oder Verlust des Geräts kann alle Stände entfernen. Es gibt keine Sicherung auf einem Server.

## Verbindung und Datenschutz

Wenn die Verbindung ausfällt, pausiert die Runde. Der Gast kann im selben Tab erneut verbinden oder mit derselben Einladung zurückkehren. Bleibt ein Platz leer, kann der Host die Runde beenden und den Warteraum neu öffnen. Ein geschlossener Host-Tab unterbricht die Verbindung. Anschließend kann der Host die gesicherte Partie fortsetzen.

Im Menü **Browser testen** kannst du Grafik und lokale Datenübertragung prüfen. Ob die Geräte in zwei verschiedenen Netzen einander erreichen, zeigt erst die gemeinsame Partie.

[Technik, Grenzen und WebMCP](docs/ARCHITEKTUR.md) · [Prüfungen ausführen](docs/TESTS.md) · [Hinweise zu eingebetteten Komponenten](THIRD_PARTY.txt)

## Quellen und Lizenzen

Über **Quellen & Lizenzen** findest du die Lizenztexte auch in der heruntergeladenen HTML-Datei. Das [Quellenverzeichnis](docs/QUELLEN.md) trennt eingebettete Bestandteile, Referenzen, Dienste und Prüfwerkzeuge. Die [Testanleitung](docs/TESTS.md) erklärt die Prüfungen zur Wiederherstellung und zur Offline-Ansicht.
