/* ============================================================
   themen.js – Alle Themen und Aufgaben-Generatoren
   Neue Themen (z. B. Jahrgang 7) einfach unten in THEMEN ergänzen.
   Anleitung: siehe README.md
   ============================================================ */
(function () {
  'use strict';

  /* ---------- Hilfsfunktionen ---------- */
  const ri = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
  const pick = (arr) => arr[ri(0, arr.length - 1)];
  const shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = ri(0, i);
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const NB = ' ';

  // ganze Zahl mit Tausenderabstand: 4321 -> "4 321"
  function fmt(n) {
    const s = String(Math.abs(n));
    const g = s.length >= 4 ? s.replace(/\B(?=(\d{3})+(?!\d))/g, NB) : s;
    return (n < 0 ? '−' : '') + g;
  }
  // v = ganze Zahl, k = Anzahl Nachkommastellen: dez(1234,2) -> "12,34"
  function dez(v, k) {
    const neg = v < 0;
    v = Math.abs(v);
    let s = String(v);
    while (s.length <= k) s = '0' + s;
    const ip = s.slice(0, s.length - k);
    const fp = s.slice(s.length - k);
    return (neg ? '−' : '') + fmt(Number(ip)) + (k ? ',' + fp : '');
  }
  // Hundertstel-Zahl mit möglichst kurzer Schreibweise: 50 -> "0,5", 35 -> "0,35"
  const disp = (h) => (h % 10 === 0 ? dez(h / 10, 1) : dez(h, 2));
  const br = (z, n) =>
    `<span class="bruch"><span>${z}</span><span>${n}</span></span>`;
  const quersumme = (n) => [...String(n)].map(Number).reduce((x, y) => x + y, 0);

  // Spalten-Darstellung (schriftlich addieren/subtrahieren)
  function spalte(zahlen, op) {
    const s = zahlen.map(String);
    const w = Math.max(...s.map((x) => x.length));
    const zeilen = s.map(
      (x, i) => (i === s.length - 1 ? op + ' ' : '  ') + x.padStart(w, ' ')
    );
    return (
      '<pre class="spalte">' + zeilen.join('\n') + '\n' + '‾'.repeat(w + 2) + '</pre>'
    );
  }

  /* ---------- Aufgaben-Bausteine ----------
     Z = eine Zahl eingeben      F = mehrere Felder (z. B. Ergebnis + Rest)
     B = Bruch (Zähler/Nenner)   W = eine Antwort auswählen
     M = mehrere Antworten auswählen
     Jede Aufgabe hat "loesung" (HTML) für die Rückmeldung bzw. Heft-Modus. */
  const Z = (frage, antwort, loesung, o) =>
    Object.assign({ typ: 'zahl', frage, antwort: String(antwort), loesung }, o || {});
  const F = (frage, felder, loesung) => ({ typ: 'felder', frage, felder, loesung });
  const B = (frage, z, n, loesung) => ({
    typ: 'bruch',
    frage,
    antwort: [String(z), String(n)],
    loesung,
  });
  const W = (frage, optionen, antwort, loesung) => ({
    typ: 'wahl',
    frage,
    optionen,
    antwort,
    loesung,
  });
  const M = (frage, optionen, antwort, loesung) => ({
    typ: 'mehrfach',
    frage,
    optionen,
    antwort,
    loesung,
  });

  /* ---------- Klassen-Beschriftung (für die Reiter) ---------- */
  window.KLASSEN = {
    5: 'Klasse 5 – Wiederholen',
    6: 'Klasse 6',
    // 7: 'Klasse 7',   <- für Jahrgang 7 einfach einkommentieren
  };

  const THEMEN = [];

  /* ============================================================
     KLASSE 5 – WIEDERHOLEN
     ============================================================ */

  /* 1 Einmaleins */
  THEMEN.push({
    id: 'einmaleins',
    klasse: 5,
    icon: '✖️',
    titel: 'Einmaleins',
    kurz: 'Malnehmen und Umkehraufgaben',
    hilfe: `
      <p><b>Tauschaufgabe:</b> 3 · 7 = 7 · 3 = 21.</p>
      <p><b>Neuner-Reihe:</b> 9 · 6 = 10 · 6 − 6 = 60 − 6 = 54.</p>
      <p><b>Schwere Aufgaben zerlegen:</b> 7 · 8 = 5 · 8 + 2 · 8 = 40 + 16 = 56.</p>
      <p><b>Umkehraufgabe:</b> Du weißt 6 · 7 = 42. Dann gilt auch 42 : 6 = 7 und 42 : 7 = 6.</p>
      <p><b>Lücken:</b> Bei ? · 7 = 56 fragst du: „Wie oft passt die 7 in die 56?“</p>`,
    aufgabe(s) {
      if (s === 1) {
        const a = pick([2, 3, 4, 5, 10]);
        const b = ri(1, 10);
        return Z(`${a} · ${b} = ?`, a * b, `${a} · ${b} = ${a * b}`);
      }
      if (s === 2) {
        const a = ri(2, 10);
        const b = ri(2, 10);
        if (Math.random() < 0.7) return Z(`${a} · ${b} = ?`, a * b, `${a} · ${b} = ${a * b}`);
        return Z(`${a * b} : ${a} = ?`, b, `${a * b} : ${a} = ${b}, denn ${a} · ${b} = ${a * b}`);
      }
      const a = ri(3, 12);
      const b = ri(3, 12);
      const v = ri(1, 3);
      if (v === 1) return Z(`? · ${a} = ${a * b}`, b, `${b} · ${a} = ${a * b}`);
      if (v === 2) return Z(`${a * b} : ? = ${b}`, a, `${a * b} : ${a} = ${b}`);
      return Z(`${a} · ${b} = ?`, a * b, `${a} · ${b} = ${a * b}`);
    },
  });

  /* 2 Geteilt rechnen mit Rest */
  THEMEN.push({
    id: 'rest',
    klasse: 5,
    icon: '➗',
    titel: 'Geteilt rechnen mit Rest',
    kurz: 'Dividieren, wenn etwas übrig bleibt',
    hilfe: `
      <p><b>Beispiel 47 : 5</b></p>
      <p>Wie oft passt die 5 in die 47? Suche die nächstkleinere Aufgabe aus der 5er-Reihe:
      5 · 9 = 45.</p>
      <p>Jetzt der Rest: 47 − 45 = 2.</p>
      <p>Also: 47 : 5 = 9 Rest 2.</p>
      <p><b>Wichtig:</b> Der Rest ist immer kleiner als die Zahl, durch die du teilst.</p>`,
    aufgabe(s) {
      let d, q;
      if (s === 1) { d = ri(2, 5); q = ri(2, 9); }
      else if (s === 2) { d = ri(6, 9); q = ri(5, 12); }
      else { d = ri(6, 12); q = ri(8, 15); }
      const r = ri(0, d - 1);
      const n = d * q + r;
      return F(
        `${n} : ${d} = ? &nbsp; Rest ?`,
        [
          { label: 'Ergebnis', antwort: String(q) },
          { label: 'Rest', antwort: String(r) },
        ],
        `${d} · ${q} = ${d * q} und ${n} − ${d * q} = ${r}.<br>Also ${n} : ${d} = ${q} Rest ${r}.`
      );
    },
  });

  /* 3 Schriftlich addieren und subtrahieren */
  THEMEN.push({
    id: 'schriftl-addsub',
    klasse: 5,
    icon: '➕',
    titel: 'Schriftlich addieren und subtrahieren',
    kurz: 'Zahlen untereinander schreiben',
    hilfe: `
      <p><b>Wichtig:</b> Schreibe Einer unter Einer, Zehner unter Zehner, Hunderter unter Hunderter …</p>
      <p><b>Addieren:</b> Rechne von rechts nach links. Wenn das Ergebnis einer Spalte 10 oder mehr ist,
      schreibst du den Übertrag klein in die nächste Spalte.</p>
      <p><b>Subtrahieren (Ergänzen):</b> Frage: „Was muss zur kleinen Zahl dazu, damit die große Zahl herauskommt?“
      Zum Beispiel: 8 + ? = 13, das sind 5.</p>
      <p><b>Probe:</b> Subtraktion mit Addition überprüfen, Addition mit Subtraktion.</p>`,
    aufgabe(s) {
      const hint = '<div class="lbl">Rechne schriftlich:</div>';
      const L = { label: 'Ergebnis:' };
      if (s === 1) {
        // 3-stellig ohne Übertrag
        const op = Math.random() < 0.5 ? '+' : '−';
        let A, Bz;
        do {
          let a = '', b = '';
          for (let i = 0; i < 3; i++) {
            if (op === '+') {
              const x = i === 0 ? ri(1, 8) : ri(0, 9);
              const y = i === 0 ? ri(1, 9 - x) : ri(0, 9 - x);
              a += x; b += y;
            } else {
              const x = i === 0 ? ri(2, 9) : ri(0, 9);
              const y = i === 0 ? ri(1, x - 1) : ri(0, x);
              a += x; b += y;
            }
          }
          A = Number(a); Bz = Number(b);
        } while (A === Bz);
        const e = op === '+' ? A + Bz : A - Bz;
        return Z(hint + spalte([A, Bz], op), e, `${fmt(A)} ${op} ${fmt(Bz)} = ${fmt(e)}`, L);
      }
      if (s === 2) {
        if (Math.random() < 0.5) {
          const a = ri(1000, 9999), b = ri(1000, 9999);
          return Z(hint + spalte([a, b], '+'), a + b,
            `${fmt(a)} + ${fmt(b)} = ${fmt(a + b)}<br>Achte auf die Überträge.`, L);
        }
        const a = ri(2000, 9999);
        const b = ri(1000, a - 100);
        return Z(hint + spalte([a, b], '−'), a - b,
          `${fmt(a)} − ${fmt(b)} = ${fmt(a - b)}<br>Probe: ${fmt(a - b)} + ${fmt(b)} = ${fmt(a)}`, L);
      }
      if (Math.random() < 0.5) {
        const a = ri(1000, 9999), b = ri(1000, 9999), c = ri(1000, 9999);
        return Z(hint + spalte([a, b, c], '+'), a + b + c,
          `${fmt(a)} + ${fmt(b)} + ${fmt(c)} = ${fmt(a + b + c)}`, L);
      }
      const a = ri(20, 99) * 1000;
      const b = ri(10001, a - 1000);
      return Z(hint + spalte([a, b], '−'), a - b,
        `${fmt(a)} − ${fmt(b)} = ${fmt(a - b)}<br>Probe: ${fmt(a - b)} + ${fmt(b)} = ${fmt(a)}`, L);
    },
  });

  /* 4 Schriftlich multiplizieren */
  function zerleg(a) {
    const s = String(a);
    const out = [];
    for (let i = 0; i < s.length; i++) {
      const d = +s[i];
      if (d) out.push(d * Math.pow(10, s.length - 1 - i));
    }
    return out;
  }
  function multLoes(a, b) {
    if (b < 10) {
      const p = zerleg(a);
      return `${p.map((x) => `${fmt(x)} · ${b}`).join(' + ')} = ${p
        .map((x) => fmt(x * b))
        .join(' + ')} = ${fmt(a * b)}`;
    }
    const t = Math.floor(b / 10) * 10;
    const e = b % 10;
    return `${fmt(a)} · ${t} = ${fmt(a * t)} und ${fmt(a)} · ${e} = ${fmt(a * e)}<br>Zusammen: ${fmt(a * b)}`;
  }
  function zweistellig() {
    let b;
    do { b = ri(11, 49); } while (b % 10 === 0);
    return b;
  }
  THEMEN.push({
    id: 'schriftl-mal',
    klasse: 5,
    icon: '✖️',
    titel: 'Schriftlich multiplizieren',
    kurz: 'Große Zahlen malnehmen',
    hilfe: `
      <p><b>Mit einer einstelligen Zahl:</b> Zerlege die größere Zahl in Hunderter, Zehner und Einer.<br>
      37 · 6 = 30 · 6 + 7 · 6 = 180 + 42 = 222</p>
      <p><b>Mit einer zweistelligen Zahl:</b> Zerlege die zweite Zahl.<br>
      37 · 24 = 37 · 20 + 37 · 4 = 740 + 148 = 888</p>
      <p><b>Überschlag:</b> 37 · 24 ist ungefähr 40 · 20 = 800. Dein Ergebnis sollte in der Nähe liegen.</p>`,
    aufgabe(s) {
      const hint = '<div class="lbl">Rechne schriftlich:</div>';
      let a, b;
      if (s === 1) { a = ri(12, 49); b = ri(2, 9); }
      else if (s === 2) {
        if (Math.random() < 0.5) { a = ri(100, 499); b = ri(2, 9); }
        else { a = ri(12, 49); b = zweistellig(); }
      } else {
        if (Math.random() < 0.6) { a = ri(120, 899); b = zweistellig(); }
        else { a = ri(1000, 2999); b = ri(2, 9); }
      }
      return Z(hint + `${fmt(a)} · ${b} = ?`, a * b, multLoes(a, b), { label: 'Ergebnis:' });
    },
  });

  /* 5 Schriftlich dividieren */
  THEMEN.push({
    id: 'schriftl-geteilt',
    klasse: 5,
    icon: '➗',
    titel: 'Schriftlich dividieren',
    kurz: 'Große Zahlen teilen',
    hilfe: `
      <p><b>Beispiel 672 : 3</b></p>
      <p>6 Hunderter : 3 = 2 Hunderter. Dann 7 Zehner : 3 = 2 Zehner, Rest 1 Zehner.
      Der Rest wird zu 12 Einern. 12 Einer : 3 = 4 Einer.</p>
      <p>Ergebnis: 672 : 3 = 224.</p>
      <p><b>Probe:</b> Ergebnis · Teiler muss die Ausgangszahl ergeben: 224 · 3 = 672.</p>
      <p><b>Mit zweistelliger Zahl:</b> Überlege dir erst Aufgaben aus der Reihe, zum Beispiel
      12 · 2 = 24, 12 · 3 = 36, 12 · 10 = 120.</p>`,
    aufgabe(s) {
      let d, q;
      if (s === 1) { d = ri(2, 5); q = ri(20, 199); }
      else if (s === 2) { d = ri(3, 9); q = ri(100, 999); }
      else { d = ri(11, 19); q = ri(30, 299); }
      const n = d * q;
      return Z(`${fmt(n)} : ${d} = ?`, q,
        `${fmt(n)} : ${d} = ${fmt(q)}<br>Probe: ${fmt(q)} · ${d} = ${fmt(n)}`, { label: 'Ergebnis:' });
    },
  });

  /* 6 Größen umrechnen */
  const GROESSEN = [
    ['m', 'cm', 100], ['km', 'm', 1000], ['kg', 'g', 1000],
    ['€', 'ct', 100], ['h', 'min', 60], ['t', 'kg', 1000],
  ];
  const DEZ = {
    1000: [50, 150, 250, 75, 325, 125],
    100: [50, 150, 250, 375, 125, 275],
    60: [25, 50, 75, 150, 250],
  };
  THEMEN.push({
    id: 'groessen',
    klasse: 5,
    icon: '📏',
    titel: 'Größen umrechnen',
    kurz: 'Geld, Gewicht, Länge, Zeit',
    hilfe: `
      <table class="hilfe-tab">
        <tr><td>Länge</td><td>1 km = 1 000 m</td><td>1 m = 100 cm</td><td>1 cm = 10 mm</td></tr>
        <tr><td>Gewicht</td><td>1 t = 1 000 kg</td><td>1 kg = 1 000 g</td><td>1 g = 1 000 mg</td></tr>
        <tr><td>Geld</td><td>1 € = 100 ct</td><td></td><td></td></tr>
        <tr><td>Zeit</td><td>1 h = 60 min</td><td>1 min = 60 s</td><td>1 Tag = 24 h</td></tr>
      </table>
      <p><b>Große Einheit → kleine Einheit:</b> malnehmen. 3 m = 3 · 100 cm = 300 cm.</p>
      <p><b>Kleine Einheit → große Einheit:</b> teilen. 3 500 g = 3 500 : 1 000 kg = 3,5 kg.</p>`,
    aufgabe(s) {
      if (s === 1) {
        const e = pick([...GROESSEN, ['cm', 'mm', 10], ['min', 's', 60]]);
        const n = ri(2, 9);
        return Z(`${n} ${e[0]} = ?`, n * e[2],
          `1 ${e[0]} = ${fmt(e[2])} ${e[1]}, also ${n} · ${fmt(e[2])} = ${fmt(n * e[2])} ${e[1]}`,
          { einheit: e[1] });
      }
      if (s === 2) {
        const e = pick(GROESSEN.filter((x) => x[0] !== 't'));
        const v = ri(1, 3);
        const a = ri(1, 9);
        const b = ri(1, e[2] - 1);
        if (v === 1) {
          return Z(`${a} ${e[0]} ${b} ${e[1]} = ?`, a * e[2] + b,
            `${a} ${e[0]} = ${fmt(a * e[2])} ${e[1]}, dazu ${b} ${e[1]}: ${fmt(a * e[2] + b)} ${e[1]}`,
            { einheit: e[1] });
        }
        if (v === 2) {
          const tot = a * e[2] + b;
          return F(`${fmt(tot)} ${e[1]} = ? ${e[0]} ? ${e[1]}`,
            [{ label: e[0], antwort: String(a) }, { label: e[1], antwort: String(b) }],
            `${fmt(tot)} : ${fmt(e[2])} = ${a} Rest ${b}, also ${a} ${e[0]} ${b} ${e[1]}`);
        }
        const tot = a * e[2];
        return Z(`${fmt(tot)} ${e[1]} = ?`, a,
          `${fmt(tot)} : ${fmt(e[2])} = ${a}`, { einheit: e[0] });
      }
      // schwer: Dezimalzahlen
      const e = pick(GROESSEN.filter((x) => x[2] !== 10));
      const dv = pick(DEZ[e[2]]);
      const klein = (dv * e[2]) / 100;
      if (Math.random() < 0.5) {
        return Z(`${disp(dv)} ${e[0]} = ?`, klein,
          `${disp(dv)} · ${fmt(e[2])} = ${fmt(klein)}, also ${fmt(klein)} ${e[1]}`, { einheit: e[1] });
      }
      return Z(`${fmt(klein)} ${e[1]} = ?`, disp(dv).replace(/[ ]/g, ''),
        `${fmt(klein)} : ${fmt(e[2])} = ${disp(dv)}, also ${disp(dv)} ${e[0]}`, { einheit: e[0] });
    },
  });

  /* 7 Runden und Überschlag */
  const rd = (n, p) => Math.floor((n + p / 2) / p) * p;
  const NAM = { 10: 'Zehner', 100: 'Hunderter', 1000: 'Tausender', 10000: 'Zehntausender' };
  function rundenAufgabe(n, p) {
    const d = Math.floor(n / (p / 10)) % 10;
    const e = rd(n, p);
    return Z(`Runde ${fmt(n)} auf ${NAM[p]}.`, e,
      `Die Ziffer rechts von der Rundungsstelle ist die ${d}. ${d < 5 ? 'Ab' : 'Auf'}runden.<br>${fmt(n)} ≈ ${fmt(e)}`);
  }
  THEMEN.push({
    id: 'runden',
    klasse: 5,
    icon: '🎯',
    titel: 'Runden und Überschlag',
    kurz: 'Zahlen runden, Ergebnisse abschätzen',
    hilfe: `
      <p><b>Regel:</b> Schau auf die Ziffer direkt rechts von der Stelle, auf die du rundest.<br>
      0, 1, 2, 3, 4 → abrunden &nbsp; | &nbsp; 5, 6, 7, 8, 9 → aufrunden</p>
      <p><b>Beispiel:</b> 4 367 auf Hunderter runden. Die Ziffer rechts von den Hundertern ist 6, also aufrunden: 4 400.</p>
      <p><b>Überschlag:</b> Erst beide Zahlen runden, dann rechnen. 3 892 + 2 105 ≈ 3 900 + 2 100 = 6 000.</p>`,
    aufgabe(s) {
      if (s === 1) return rundenAufgabe(ri(101, 999), pick([10, 100]));
      if (s === 2) {
        const p = pick([100, 1000]);
        return rundenAufgabe(p === 100 ? ri(1001, 9999) : ri(10001, 99999), p);
      }
      if (Math.random() < 0.4) return rundenAufgabe(ri(10001, 999999), pick([1000, 10000]));
      const a = ri(1001, 9999);
      let b = ri(1001, 9999);
      if (Math.random() < 0.5) {
        const ra = rd(a, 100), rb = rd(b, 100);
        return Z(`Überschlage: ${fmt(a)} + ${fmt(b)}<br><span class="klein">Runde beide Zahlen auf Hunderter und rechne dann.</span>`,
          ra + rb, `${fmt(a)} ≈ ${fmt(ra)} und ${fmt(b)} ≈ ${fmt(rb)}<br>${fmt(ra)} + ${fmt(rb)} = ${fmt(ra + rb)}`);
      }
      const x = Math.max(a, b), y = Math.min(a, b);
      const rx = rd(x, 100), ry = rd(y, 100);
      return Z(`Überschlage: ${fmt(x)} − ${fmt(y)}<br><span class="klein">Runde beide Zahlen auf Hunderter und rechne dann.</span>`,
        rx - ry, `${fmt(x)} ≈ ${fmt(rx)} und ${fmt(y)} ≈ ${fmt(ry)}<br>${fmt(rx)} − ${fmt(ry)} = ${fmt(rx - ry)}`);
    },
  });

  /* ============================================================
     KLASSE 6
     ============================================================ */

  /* 8 Teilbarkeit */
  THEMEN.push({
    id: 'teilbarkeit',
    klasse: 6,
    icon: '🔢',
    titel: 'Teilbarkeit',
    kurz: 'Teilbarkeitsregeln 2, 3, 4, 5, 9, 10',
    hilfe: `
      <p><b>Durch 2:</b> letzte Ziffer ist 0, 2, 4, 6 oder 8.</p>
      <p><b>Durch 5:</b> letzte Ziffer ist 0 oder 5.</p>
      <p><b>Durch 10:</b> letzte Ziffer ist 0.</p>
      <p><b>Durch 4:</b> die letzten beiden Ziffern bilden eine Zahl, die durch 4 teilbar ist
      (zum Beispiel 3 <b>72</b>: 72 : 4 = 18, also teilbar).</p>
      <p><b>Durch 3:</b> die Quersumme ist durch 3 teilbar. 4 5 3: 4 + 5 + 3 = 12, also teilbar.</p>
      <p><b>Durch 9:</b> die Quersumme ist durch 9 teilbar. 6 3 9: 6 + 3 + 9 = 18, also teilbar.</p>`,
    aufgabe(s) {
      if (s === 1) {
        const d = pick([2, 5, 10]);
        const ja = Math.random() < 0.5;
        let n;
        if (ja) n = d * ri(Math.ceil(100 / d), Math.floor(999 / d));
        else do { n = ri(100, 999); } while (n % d === 0);
        const e = n % 10;
        const why =
          d === 2 ? `Die letzte Ziffer ist ${e}, das ist ${e % 2 === 0 ? 'gerade' : 'ungerade'}.`
          : d === 5 ? `Die letzte Ziffer ist ${e}. Durch 5 teilbar sind nur Zahlen, die auf 0 oder 5 enden.`
          : `Die letzte Ziffer ist ${e}. Durch 10 teilbar sind nur Zahlen, die auf 0 enden.`;
        return W(`Ist ${n} durch ${d} teilbar?`, ['Ja', 'Nein'], ja ? 'Ja' : 'Nein',
          `${n} ist ${ja ? '' : 'nicht '}durch ${d} teilbar.<br>${why}`);
      }
      if (s === 2) {
        const d = pick([3, 9, 4]);
        const ja = Math.random() < 0.5;
        const n = d * ri(Math.ceil(100 / d), Math.floor(9999 / d)) + (ja ? 0 : ri(1, d - 1));
        let why;
        if (d === 4) {
          const l2 = n % 100;
          why = `Die letzten beiden Ziffern bilden ${l2}. ${l2} ist ${l2 % 4 === 0 ? '' : 'nicht '}durch 4 teilbar.`;
        } else {
          const q = quersumme(n);
          why = `Quersumme: ${[...String(n)].join(' + ')} = ${q}. ${q} ist ${q % d === 0 ? '' : 'nicht '}durch ${d} teilbar.`;
        }
        const wahr = n % d === 0;
        return W(`Ist ${fmt(n)} durch ${d} teilbar?`, ['Ja', 'Nein'], wahr ? 'Ja' : 'Nein',
          `${fmt(n)} ist ${wahr ? '' : 'nicht '}durch ${d} teilbar.<br>${why}`);
      }
      if (Math.random() < 0.7) {
        const base = pick([12, 18, 20, 30, 36, 45, 60, 90, 15, 24, 28, 50, 72]);
        const n = base * ri(Math.ceil(100 / base), Math.floor(9999 / base));
        const opts = [2, 3, 4, 5, 9, 10];
        const ant = opts.filter((x) => n % x === 0);
        return M(`Durch welche dieser Zahlen ist ${fmt(n)} teilbar?<br><span class="klein">Wähle alle richtigen aus.</span>`,
          opts, ant,
          `Letzte Ziffer: ${n % 10}, letzte zwei Ziffern: ${n % 100}, Quersumme: ${quersumme(n)}.<br>${fmt(n)} ist teilbar durch: ${ant.join(', ')}.`);
      }
      let digits, pos, sOther;
      do {
        const len = ri(3, 4);
        digits = Array.from({ length: len }, (_, i) => (i === 0 ? ri(1, 9) : ri(0, 9)));
        pos = ri(0, len - 1);
        sOther = digits.reduce((x, y, i) => (i === pos ? x : x + y), 0);
      } while (sOther % 9 === 0);
      const x = 9 - (sOther % 9);
      const text = digits.map((d, i) => (i === pos ? '■' : d)).join('');
      return Z(`Welche Ziffer musst du für ■ einsetzen, damit <b>${text}</b> durch 9 teilbar ist?`, x,
        `Die Quersumme muss durch 9 teilbar sein. ${sOther} + ■ = ${sOther + x}, also ■ = ${x}.`,
        { label: 'Ziffer:' });
    },
  });

  /* 9 Brüche erweitern und kürzen */
  function bruchPaar(qmin, qmax) {
    let p, q;
    do {
      q = ri(qmin, qmax);
      p = ri(1, q - 1);
    } while (gcd(p, q) !== 1);
    return [p, q];
  }
  THEMEN.push({
    id: 'brueche-ek',
    klasse: 6,
    icon: '🍕',
    titel: 'Brüche erweitern und kürzen',
    kurz: 'Gleichwertige Brüche finden',
    hilfe: `
      <p><b>Erweitern:</b> Zähler <u>und</u> Nenner mit derselben Zahl malnehmen.<br>
      ${br(2, 3)} = ${br('2 · 4', '3 · 4')} = ${br(8, 12)}</p>
      <p><b>Kürzen:</b> Zähler <u>und</u> Nenner durch dieselbe Zahl teilen.<br>
      ${br(8, 12)} = ${br('8 : 4', '12 : 4')} = ${br(2, 3)}</p>
      <p>Der Wert des Bruchs ändert sich dabei <b>nicht</b>, nur die Einteilung.</p>
      <p><b>Vollständig gekürzt:</b> Es gibt keine Zahl mehr (außer 1), durch die man beide Zahlen teilen kann.</p>`,
    aufgabe(s) {
      if (s === 1) {
        const [p, q] = bruchPaar(2, 9);
        const k = ri(2, 6);
        if (Math.random() < 0.5) {
          return Z(`Erweitere mit ${k}:<br>${br(p, q)} = ${br('?', q * k)}`, p * k,
            `${br(p, q)} = ${br(`${p} · ${k}`, `${q} · ${k}`)} = ${br(p * k, q * k)}`, { label: 'Zähler:' });
        }
        return Z(`Kürze mit ${k}:<br>${br(p * k, q * k)} = ${br('?', q)}`, p,
          `${br(p * k, q * k)} = ${br(`${p * k} : ${k}`, `${q * k} : ${k}`)} = ${br(p, q)}`, { label: 'Zähler:' });
      }
      if (s === 2) {
        const [p, q] = bruchPaar(2, 9);
        const k = ri(2, 9);
        if (Math.random() < 0.6) {
          return B(`Kürze so weit wie möglich:<br>${br(p * k, q * k)} = ?`, p, q,
            `Gemeinsamer Teiler: ${k}.<br>${br(p * k, q * k)} = ${br(p, q)}`);
        }
        return Z(`${br(p, q)} = ${br(p * k, '?')}`, q * k,
          `Zähler: ${p} · ${k} = ${p * k}, also auch Nenner: ${q} · ${k} = ${q * k}.`, { label: 'Nenner:' });
      }
      if (Math.random() < 0.5) {
        const [p, q] = bruchPaar(5, 13);
        const k = ri(2, 12);
        return B(`Kürze so weit wie möglich:<br>${br(p * k, q * k)} = ?`, p, q,
          `Gemeinsamer Teiler: ${k}.<br>${br(p * k, q * k)} = ${br(p, q)}`);
      }
      const [p, q] = bruchPaar(3, 9);
      const k = ri(2, 6);
      const richtig = br(p * k, q * k);
      let falsch = [br(p + k, q + k), br(p, q * k), br(p * k, q)];
      falsch = falsch.filter((x, i) => x !== richtig && falsch.indexOf(x) === i);
      while (falsch.length < 3) falsch.push(br(p * k + falsch.length + 1, q * k));
      return W(`Welcher Bruch hat denselben Wert wie ${br(p, q)}?`,
        shuffle([richtig, ...falsch.slice(0, 3)]), richtig,
        `${br(p, q)} mit ${k} erweitert: ${br(`${p} · ${k}`, `${q} · ${k}`)} = ${richtig}<br>Zähler und Nenner müssen mit derselben Zahl <b>malgenommen</b> werden, nicht addiert.`);
    },
  });

  /* 10 Dezimalzahlen vergleichen und runden */
  function runden2(v, kEin, kAus) {
    // v ganze Zahl mit kEin Nachkommastellen → auf kAus Stellen runden
    const p = Math.pow(10, kEin - kAus);
    return Math.floor((v + p / 2) / p);
  }
  const NK = { 0: 'ganze Zahlen', 1: 'Zehntel', 2: 'Hundertstel' };
  THEMEN.push({
    id: 'dezimal-vr',
    klasse: 6,
    icon: '🔟',
    titel: 'Dezimalzahlen vergleichen und runden',
    kurz: 'Größer, kleiner, gleich – und runden',
    hilfe: `
      <p><b>Vergleichen:</b> Vergleiche zuerst die ganzen Zahlen, dann Zehntel, dann Hundertstel …</p>
      <p><b>Tipp:</b> Hänge Nullen an, bis beide gleich viele Nachkommastellen haben.<br>
      0,5 = 0,50 und 0,35 → 50 Hundertstel &gt; 35 Hundertstel, also 0,5 &gt; 0,35.</p>
      <p><b>Runden:</b> Schau auf die Ziffer direkt hinter der Rundungsstelle.<br>
      0–4 abrunden, 5–9 aufrunden. 4,567 auf Hundertstel gerundet: 4,57.</p>`,
    aufgabe(s) {
      if (s === 1) {
        let a, b;
        do { a = ri(10, 99); b = ri(10, 99); } while (a === b && Math.random() < 0.8);
        const ax = dez(a, 1), ay = dez(b, 1);
        const z = a < b ? '<' : a > b ? '>' : '=';
        return W(`Setze das richtige Zeichen:<br><b>${ax} &nbsp;○&nbsp; ${ay}</b>`, ['<', '=', '>'], z,
          `Vergleiche zuerst die ganzen Zahlen, dann die Zehntel.<br>${ax} ${z} ${ay}`);
      }
      if (s === 2) {
        const v = ri(1, 3);
        if (v === 1) {
          const gleich = Math.random() < 0.2;
          if (gleich) {
            const x = ri(1, 9) * 10 + ri(0, 9) * 100;
            const ax = dez(x, 2), ay = disp(x);
            return W(`Setze das richtige Zeichen:<br><b>${ax} &nbsp;○&nbsp; ${ay}</b>`, ['<', '=', '>'], '=',
              `Eine Null am Ende ändert den Wert nicht: ${ax} = ${ay}.`);
          }
          const x = ri(100, 900);
          let y = x + ri(-40, 40);
          if (y === x || y < 10) y = x + 7;
          const ax = disp(x), ay = disp(y);
          const z = x < y ? '<' : '>';
          return W(`Setze das richtige Zeichen:<br><b>${ax} &nbsp;○&nbsp; ${ay}</b>`, ['<', '=', '>'], z,
            `Gleiche die Stellenzahl an: ${dez(x, 2)} und ${dez(y, 2)}.<br>${x} Hundertstel ${z} ${y} Hundertstel, also ${ax} ${z} ${ay}.`);
        }
        const kAus = pick([0, 1]);
        const v2 = ri(101, 9999);
        const e = runden2(v2, 2, kAus);
        const dg = kAus === 0 ? Math.floor(v2 / 10) % 10 : v2 % 10;
        return Z(`Runde ${dez(v2, 2)} auf ${NK[kAus]}.`, dez(e, kAus),
          `Die Ziffer hinter der Rundungsstelle ist ${dg}. ${dg < 5 ? 'Ab' : 'Auf'}runden.<br>${dez(v2, 2)} ≈ ${dez(e, kAus)}`);
      }
      if (Math.random() < 0.5) {
        const kAus = pick([1, 2]);
        const v3 = ri(1001, 99999);
        const e = runden2(v3, 3, kAus);
        const dg = kAus === 1 ? Math.floor(v3 / 10) % 10 : v3 % 10;
        return Z(`Runde ${dez(v3, 3)} auf ${NK[kAus]}.`, dez(e, kAus),
          `Die Ziffer hinter der Rundungsstelle ist ${dg}. ${dg < 5 ? 'Ab' : 'Auf'}runden.<br>${dez(v3, 3)} ≈ ${dez(e, kAus)}`);
      }
      const set = new Set();
      while (set.size < 4) set.add(ri(100, 999));
      const werte = [...set];
      const gross = Math.random() < 0.5;
      const ziel = gross ? Math.max(...werte) : Math.min(...werte);
      const opts = werte.map(disp);
      return W(`Welche Zahl ist die ${gross ? 'größte' : 'kleinste'}?`, opts, disp(ziel),
        `Gleiche die Stellen an: ${[...werte].sort((a, b) => a - b).map((x) => dez(x, 2)).join(' &lt; ')}<br>Die ${gross ? 'größte' : 'kleinste'} Zahl ist ${disp(ziel)}.`);
    },
  });

  window.THEMEN = THEMEN;
})();
