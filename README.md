# Nebelmeer

Verstecke deine fünf Schiffe. Lies die Treffer und versenke die gegnerische Flotte.

**[Jetzt im Browser spielen](https://godmodeai2025.github.io/nebelmeer/)** · Für zwei Personen einschließlich Host

[![Titelbild von Nebelmeer](vorschau.jpg)](https://godmodeai2025.github.io/nebelmeer/)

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

## Verbindung und Datenschutz

Wenn die Verbindung ausfällt, pausiert die Runde. Der Gast kann im selben Tab erneut verbinden oder mit derselben Einladung zurückkehren. Bleibt ein Platz leer, kann der Host die Runde beenden und den Warteraum neu öffnen. Wird der Host-Tab geschlossen oder neu geladen, endet der Raum. Die Partie wird nicht dauerhaft gespeichert.

Im Menü **Browser testen** kannst du Grafik und lokale Datenübertragung prüfen. Ob die Geräte in zwei verschiedenen Netzen einander erreichen, zeigt erst die gemeinsame Partie.

[Technik, Grenzen und WebMCP](docs/ARCHITEKTUR.md) · [Prüfungen ausführen](docs/TESTS.md) · [Hinweise zu eingebetteten Komponenten](THIRD_PARTY.txt)
