# Mathe-Training (Förderunterricht)

Statische Web-App ohne Server, ohne Login, ohne Speicherung. Läuft auf GitHub Pages und im Safari auf dem iPad.
Aufruf: `https://leojakobs.github.io/unterricht/mathe-foerder/`

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Grundseite (lädt die Skripte in dieser Reihenfolge) |
| `style.css` | Aussehen |
| `app.js` | Ablauf: Themenwahl, Stufen, iPad-/Heft-Modus, Punkte, Level, Merkcode |
| `themen.js` | Hilfsfunktionen, Gruppen, Klasse 5 (Grundrechenarten, Runden), Teilbarkeit, Brüche |
| `themen-dezimal.js` | Dezimalzahlen (Klasse 6) |
| `themen-grafik.js` | SVG-Helfer (Koordinatensystem, Winkel/Geodreieck, Diagramme, Körper …) |
| `themen-klasse5.js` | Klasse 5: Zahlen und Daten, Rechenregeln, Geometrie, Flächen, Brüche |
| `themen-klasse6.js` | Klasse 6: Teilbarkeit, Brüche, Winkel, Körper, Zuordnungen, Statistik |
| `themen-sach.js` | Sachaufgaben Klasse 5 und 6 |
| `Laufzettel Mathe-Training.pdf` | Ausdruck für die Kinder (Datum, Geübtes, Merkcode) |

## Neues Thema ergänzen (z. B. Jahrgang 7)

1. In `themen.js` bei `window.KLASSEN` die Zeile `7: 'Klasse 7'` einkommentieren.
2. Neue Datei `themen-klasse7.js` anlegen und in `index.html` **nach** `themen-sach.js`, vor `app.js`, einbinden.
3. In der Datei Gruppen und Themen anfügen (Vorlage: `themen-klasse6.js`):

```js
(function () {
  const { ri, pick, Z } = window.TH;
  window.GRUPPEN.push({ id: 'meine-gruppe', ord: 1, klasse: 7, icon: '📐', titel: 'Meine Gruppe', kurz: 'Kurzbeschreibung' });
  window.THEMEN.push({
    id: 'mein-thema', gruppe: 'meine-gruppe', klasse: 7, icon: '📐',
    titel: 'Mein Thema', kurz: 'Eine Zeile',
    hilfe: `<p>Erklärung für das Hilfe-Feld.</p>`,
    aufgabe(s) {              // s = 1 leicht, 2 mittel, 3 schwer
      const a = ri(2, 9), b = ri(2, 9);
      return Z(`${a} · ${b} = ?`, a * b, `${a} · ${b} = ${a * b}`);
    },
  });
})();
```

Aufgabentypen: `Z` (Zahl), `F` (mehrere Felder), `B` (Bruch), `W` (Auswahl), `M` (Mehrfachauswahl); `{typ:'heft', frage, loesung}` nur mit `nurHeft: true` am Thema.
Negative Ergebnisse: Aufgabe mit `minus: true` zeigt die Minus-Taste. Winkel messen: `toleranz: 2`.

## Wichtig: Merkcode

Der Merkcode merkt sich die Punkte und pro Thema einen Haken, **in der Reihenfolge der Themen** in `window.THEMEN`.
Neue Themen deshalb **immer hinten anhängen** (neue Datei zuletzt laden). Sonst passen alte Codes nicht mehr.
Auch Themen nicht löschen oder umsortieren.

## Verhalten

- Keine Speicherung. Der Stand geht beim Neuladen verloren; Weitermachen geht über den Merkcode (15 Zeichen).
- Im Heft-Modus gibt es keine Punkte.
- Punkte: 10 richtig beim ersten Versuch, 5 beim zweiten; Klasse 6 ×1,5; Stufe leicht/mittel ×1, schwer ×1,4; Durchhalte-Bonus 20 (Klasse 6: 30) je Reihe.
