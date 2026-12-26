# Projektauftrag für Nebelmeer

Stelle fünf Schiffe verdeckt auf und finde die gegnerische Flotte. Halte den eigenen und den gegnerischen Blick getrennt. Erhalte Regeln, Spielstände und vorhandene Spielarten. Nutze die bestehende Darstellung und Eingabesteuerung. Zeige die nächste Aktion vor dem Auslösen und gib nach der Eingabe eine sichtbare Rückmeldung.

## Bedienung

Tab zum Brett · Pfeile bewegen · Enter oder Leertaste bestätigen

Schiff antippen und am Bug absetzen. Mit „Drehen“ ausrichten. Nach der Übergabe auf ein unbekanntes Feld der Zielkarte tippen.

## Was sich im Spiel gezeigt hat

Vor dem Ablegen zählt die gesamte Schiffslänge. Der Umriss zeigt die belegten Felder und die Schusswahl erhält ein Fadenkreuz. Keine Vorschau verrät die gegnerische Aufstellung.

Tiefenlinien laufen in der Richtung der Wellen. Ein schmaler Schatten fasst jeden Rumpf ein. Treffer heben sich als warmer Lichtpunkt ab.

## Wiederholbare Prüfung

Prüfe auch das Querformat mit der Safari-Leiste und dem Displayausschnitt auf beiden Seiten. Einladung und Projektlink bleiben in beiden Drehrichtungen erreichbar.

Ein Schiff an den Rand ziehen, außerhalb abbrechen und drehen. Beide Flotten bestätigen, je einen Schuss abgeben und die Ansichten für Angriff und Verteidigung wechseln.

Mit eingerichteter Testumgebung laufen `node tests/verify.cjs chromium`, `node tests/verify.cjs webkit`, `node tests/multiplayer.cjs`. Die [Architektur](docs/ARCHITEKTUR.md) nennt die verwendeten Bausteine und die Grenzen der Prüfung.

## Bildvergleich

Bild 3 von 12 im selben Ablauf. [Spielszene als GIF ansehen](bilder/spiel.gif).

| Vorher | Nachher |
| --- | --- |
| ![Nebelmeer vor der Änderung](bilder/steuerung-vorher.jpg) | ![Nebelmeer nach der Änderung](bilder/steuerung-nachher.jpg) |
