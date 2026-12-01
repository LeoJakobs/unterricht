# Mathe-Training (Förderunterricht)

Statische Web-App ohne Server, ohne Login, ohne Speicherung. Läuft auf GitHub Pages und im Safari auf dem iPad.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Grundseite |
| `style.css` | Aussehen |
| `app.js` | Ablauf (Themenwahl, Stufen, iPad-Modus, Heft-Modus). Muss für neue Themen nicht geändert werden. |
| `themen.js` | **Alle Themen und Aufgaben.** Hier wird ergänzt. |

## Auf GitHub Pages stellen

Ordner `mathe-training/` im Repository `LeoJakobs/unterricht` anlegen, die vier Dateien hineinkopieren und committen.
Aufruf dann über `https://leojakobs.github.io/unterricht/mathe-training/`.

## Neues Thema ergänzen (z. B. Jahrgang 7)

1. In `themen.js` oben bei `window.KLASSEN` die Zeile `7: 'Klasse 7'` einkommentieren.
2. Unten vor `window.THEMEN = THEMEN;` ein Thema anfügen:

```js
THEMEN.push({
  id: 'mein-thema',          // eindeutig, nur Kleinbuchstaben und Bindestriche
  klasse: 7,                 // 5, 6 oder 7 (Reiter)
  icon: '📐',
  titel: 'Mein Thema',
  kurz: 'Eine Zeile Beschreibung',
  hilfe: `<p>Erklärung, die im aufklappbaren Hilfe-Feld erscheint.</p>`,
  aufgabe(s) {               // s = 1 (leicht), 2 (mittel), 3 (schwer)
    const a = ri(2, 9), b = ri(2, 9);
    return Z(`${a} · ${b} = ?`, a * b, `${a} · ${b} = ${a * b}`);
  },
});
```

`ri(a,b)` ist eine Zufallszahl von a bis b, `pick([..])` wählt etwas aus einer Liste.
Diese Helfer stehen oben in `themen.js` und gelten nur innerhalb der Datei.

## Aufgabentypen

| Baustein | Eingabe | Beispiel |
|---|---|---|
| `Z(frage, antwort, loesung, {label, einheit})` | eine Zahl | `Z('3 m = ?', 300, '3 · 100 = 300', {einheit:'cm'})` |
| `F(frage, [{label, antwort}, …], loesung)` | mehrere Felder | Ergebnis und Rest |
| `B(frage, zaehler, nenner, loesung)` | Bruch | Kürzen |
| `W(frage, optionen, antwort, loesung)` | eine Antwort wählen | <, =, > oder Ja/Nein |
| `M(frage, optionen, antwort[], loesung)` | mehrere Antworten wählen | Teilbarkeit |

Jede Aufgabe braucht eine `loesung` (HTML). Sie wird nach zwei Fehlversuchen und im Heft-Modus gezeigt.
Brüche in der Frage: `br(3, 4)`. Zahlen mit Tausenderabstand: `fmt(12345)`. Dezimalzahlen: `dez(1234, 2)` ergibt `12,34`.

## Verhalten

- iPad-Modus: 10 Aufgaben, Zahlentasten auf dem Bildschirm, zwei Versuche, danach wird die Lösung gezeigt.
- Sterne zählen nur Aufgaben, die gleich beim ersten Versuch stimmen (9–10 = 3, 7–8 = 2, 5–6 = 1).
- Heft-Modus: 8 Aufgaben, Lösung einzeln oder alle aufdeckbar, druckbar.
- Hilfe zum Aufklappen gibt es in beiden Modi.
- Nichts wird gespeichert (Leih-iPads). „Neu starten“ setzt die Sterne zurück.
