/* ============================================================
   themen-klasse5.js – Zusätzliche Oberthemen für Klasse 5 (Wiederholen)
   ============================================================ */
(function () {
  'use strict';
  const { ri, pick, shuffle, gcd, fmt, dez, br, Z, F, B, W, M } = window.TH;
  const G = window.TH.G;
  const T = window.THEMEN;
  const GR = window.GRUPPEN;
  const H = (frage, loesung) => ({ typ: 'heft', frage, loesung }); // nur Heft-Modus

  GR.push(
    { id: 'zahlen5', ord: 1, klasse: 5, icon: '🔠', titel: 'Zahlen und Daten', kurz: 'Große Zahlen, ordnen, Diagramme' },
    { id: 'geometrie5', ord: 4, klasse: 5, icon: '📐', titel: 'Geometrie', kurz: 'Geraden, Koordinaten, Symmetrie' },
    { id: 'flaechen5', ord: 5, klasse: 5, icon: '🟦', titel: 'Umfang und Flächen', kurz: 'Rechtecke, Quadrate, Einheiten' },
    { id: 'brueche5', ord: 6, klasse: 5, icon: '🍰', titel: 'Brüche (Grundlagen)', kurz: 'Bruchteile, Verhältnisse' }
  );

  const tafelWert = (n) => fmt(n);
  const add = (t) => T.push(Object.assign({ klasse: 5 }, t));

  /* ===================== ZAHLEN UND DATEN ===================== */
  add({
    id: 'zahl-gross', gruppe: 'zahlen5', icon: '🔢', titel: 'Große Zahlen',
    kurz: 'Lesen, schreiben, Stellenwerte',
    hilfe: `<p>Große Zahlen liest du in Dreiergruppen: <b>4 508 237</b> = 4 Millionen 508 Tausend 237.</p>
      <p>Die Stellen von rechts nach links: Einer, Zehner, Hunderter, Tausender, Zehntausender, Hunderttausender, Millionen.</p>
      <p>1 000 = 1 Tausender &nbsp;|&nbsp; 1 000 000 = 1 Million</p>
      <p><b>Nachfolger</b> = eins mehr, <b>Vorgänger</b> = eins weniger. 4 999 hat den Nachfolger 5 000.</p>`,
    aufgabe(s) {
      if (s === 1) {
        if (Math.random() < 0.5) {
          const t = ri(1, 9), h = ri(0, 9), z = ri(0, 9), e = ri(0, 9);
          const teile = [[t, 'Tausender'], [h, 'Hunderter'], [z, 'Zehner'], [e, 'Einer']];
          const n = t * 1000 + h * 100 + z * 10 + e;
          return Z(`Schreibe als Zahl:<br><b>${teile.map((x) => x[0] + ' ' + x[1]).join(', ')}</b>`, n,
            `${t} · 1 000 + ${h} · 100 + ${z} · 10 + ${e} = ${tafelWert(n)}`, { label: 'Zahl:' });
        }
        const n = ri(10, 9998);
        const nach = Math.random() < 0.5;
        return Z(`Wie heißt der ${nach ? 'Nachfolger' : 'Vorgänger'} von <b>${fmt(n)}</b>?`, nach ? n + 1 : n - 1,
          `${nach ? 'Nachfolger = eins mehr' : 'Vorgänger = eins weniger'}: ${fmt(nach ? n + 1 : n - 1)}`, { label: 'Zahl:' });
      }
      if (s === 2) {
        let n, ds;
        do { n = ri(100000, 999999); ds = String(n); } while (new Set(ds).size < 6 || ds.includes('0'));
        const pos = ri(0, 5);
        const d = ds[pos];
        const wert = Number(d) * Math.pow(10, 5 - pos);
        const opts = new Set([wert]);
        while (opts.size < 4) opts.add(Number(d) * Math.pow(10, ri(0, 5)));
        return W(`Welchen Wert hat die Ziffer <b>${d}</b> in der Zahl <b>${fmt(n)}</b>?`,
          shuffle([...opts].map(fmt)), fmt(wert),
          `Die ${d} steht an der ${6 - pos}. Stelle von rechts. Ihr Wert ist ${fmt(wert)}.`);
      }
      const m = ri(1, 9), t = ri(1, 999), e = ri(1, 999);
      return Z(`Schreibe als Zahl:<br><b>${m} Millionen ${t} Tausend ${e}</b>`, m * 1000000 + t * 1000 + e,
        `${m} Millionen = ${fmt(m * 1000000)}, ${t} Tausend = ${fmt(t * 1000)}, dazu ${e}.<br>Zusammen: ${fmt(m * 1000000 + t * 1000 + e)}`,
        { label: 'Zahl:' });
    },
  });

  add({
    id: 'zahl-ordnen', gruppe: 'zahlen5', icon: '↕️', titel: 'Vergleichen und ordnen',
    kurz: 'Größer, kleiner, der Größe nach',
    hilfe: `<p>Eine Zahl mit <b>mehr Stellen</b> ist größer (wenn keine Null vorn steht).</p>
      <p>Haben zwei Zahlen gleich viele Stellen, vergleichst du von <b>links nach rechts</b>:
      zuerst die größte Stelle, bei Gleichstand die nächste.</p>
      <p>4 305 &lt; 4 350, weil bei den Hundertern gleich (3), aber bei den Zehnern 0 &lt; 5.</p>`,
    aufgabe(s) {
      if (s === 1) {
        let a, b;
        do { a = ri(1000, 9999); b = a + ri(-90, 90); } while (a === b || b < 1000);
        const z = a < b ? '<' : '>';
        return W(`Setze das richtige Zeichen:<br><b>${fmt(a)} &nbsp;○&nbsp; ${fmt(b)}</b>`, ['<', '=', '>'], z,
          `Vergleiche von links nach rechts.<br>${fmt(a)} ${z} ${fmt(b)}`);
      }
      if (s === 2) {
        const set = new Set();
        const base = ri(10000, 90000);
        while (set.size < 4) set.add(base + ri(-900, 900));
        const w = [...set];
        const gross = Math.random() < 0.5;
        const z = gross ? Math.max(...w) : Math.min(...w);
        return W(`Welche Zahl ist die ${gross ? 'größte' : 'kleinste'}?`, w.map(fmt), fmt(z),
          `Der Größe nach: ${[...w].sort((a, b) => a - b).map(fmt).join(' &lt; ')}`);
      }
      const set = new Set();
      const base = ri(1000, 90000);
      while (set.size < 4) set.add(base + ri(-500, 500));
      const w = [...set];
      const sortiert = [...w].sort((a, b) => a - b);
      return F(`Ordne der Größe nach. Beginne mit der <b>kleinsten</b> Zahl.<br><span class="klein">Zahlen: ${w.map(fmt).join(' &nbsp;|&nbsp; ')}</span>`,
        sortiert.map((x, i) => ({ label: `${i + 1}.`, antwort: String(x) })),
        `${sortiert.map(fmt).join(' &lt; ')}`);
    },
  });

  const KAT = [
    ['Äpfel', 'Birnen', 'Bananen', 'Kiwis'], ['Hunde', 'Katzen', 'Vögel', 'Fische'],
    ['Fußball', 'Tanzen', 'Schwimmen', 'Judo'], ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag'],
  ];
  add({
    id: 'diagramme', gruppe: 'zahlen5', icon: '📊', titel: 'Säulendiagramme lesen',
    kurz: 'Werte ablesen, vergleichen, zusammenzählen',
    hilfe: `<p>Lies den Wert an der Höhe der Säule ab. Gehe von der Säulenspitze waagerecht nach links zur Zahlenachse.</p>
      <p>Schau genau, wie groß ein Schritt auf der Achse ist (zum Beispiel 5 oder 10).</p>
      <p><b>Unterschied:</b> größerer Wert − kleinerer Wert.<br><b>Insgesamt:</b> alle Werte addieren.</p>`,
    aufgabe(s) {
      const namen = pick(KAT);
      const schritt = s === 1 ? 5 : 10, ymax = s === 1 ? 30 : 100;
      const werte = namen.map(() => (s === 1 ? ri(1, 6) * 5 : ri(2, 19) * 5));
      const daten = namen.map((n, i) => ({ label: n, wert: werte[i] }));
      const bild = G.saeulen(daten, ymax, schritt, 'Anzahl');
      const i = ri(0, 3);
      if (s === 1) {
        return Z(`Wie viele sind es bei <b>${namen[i]}</b>?${bild}`, werte[i], `Die Säule bei ${namen[i]} reicht bis ${werte[i]}.`, { label: 'Anzahl:' });
      }
      let j;
      do { j = ri(0, 3); } while (j === i);
      if (s === 2) {
        const hi = werte[i] >= werte[j] ? i : j, lo = hi === i ? j : i;
        if (werte[hi] === werte[lo]) return Z(`Wie viele sind es bei <b>${namen[i]}</b>?${bild}`, werte[i], `Die Säule reicht bis ${werte[i]}.`, { label: 'Anzahl:' });
        return Z(`Wie viele mehr sind es bei <b>${namen[hi]}</b> als bei <b>${namen[lo]}</b>?${bild}`, werte[hi] - werte[lo],
          `${namen[hi]}: ${werte[hi]}, ${namen[lo]}: ${werte[lo]}.<br>${werte[hi]} − ${werte[lo]} = ${werte[hi] - werte[lo]}`, { label: 'Unterschied:' });
      }
      const sum = werte.reduce((x, y) => x + y, 0);
      if (Math.random() < 0.5) {
        return Z(`Wie viele sind es <b>insgesamt</b>?${bild}`, sum, `${werte.join(' + ')} = ${sum}`, { label: 'Insgesamt:' });
      }
      const mx = Math.max(...werte), mn = Math.min(...werte);
      if (mx === mn) return Z(`Wie viele sind es <b>insgesamt</b>?${bild}`, sum, `${werte.join(' + ')} = ${sum}`, { label: 'Insgesamt:' });
      return Z(`Wie groß ist der Unterschied zwischen dem <b>größten</b> und dem <b>kleinsten</b> Wert?${bild}`, mx - mn,
        `Größter Wert: ${mx}, kleinster Wert: ${mn}.<br>${mx} − ${mn} = ${mx - mn}`, { label: 'Unterschied:' });
    },
  });

  /* ===================== RECHNEN (Ergänzungen zu Grundrechenarten) ===================== */
  add({
    id: 'kopfrechnen', gruppe: 'rechnen5', icon: '🧠', titel: 'Kopfrechnen',
    kurz: 'Plus, minus, verdoppeln, mal 10 und 100',
    hilfe: `<p><b>Über den Zehner:</b> 38 + 7 = 38 + 2 + 5 = 40 + 5 = 45.</p>
      <p><b>Ergänzen:</b> 73 + ? = 100. Von 73 bis 80 sind es 7, von 80 bis 100 sind es 20. Zusammen: 27.</p>
      <p><b>Verdoppeln und halbieren:</b> Verdopple erst die Zehner, dann die Einer: 2 · 36 = 60 + 12 = 72.</p>
      <p><b>Mal 10, 100, 1 000:</b> Hänge Nullen an. 34 · 100 = 3 400.<br><b>Geteilt durch 10, 100:</b> Nullen streichen. 3 500 : 100 = 35.</p>`,
    aufgabe(s) {
      if (s === 1) {
        const v = ri(1, 4);
        if (v === 1) { const a = ri(11, 89), b = ri(2, 9); return Z(`${a} + ${b} = ?`, a + b, `${a} + ${b} = ${a + b}`); }
        if (v === 2) { const a = ri(21, 99), b = ri(2, 9); return Z(`${a} − ${b} = ?`, a - b, `${a} − ${b} = ${a - b}`); }
        if (v === 3) { const a = ri(6, 49); return Z(`Verdopple ${a}.`, a * 2, `2 · ${a} = ${a * 2}`); }
        const a = ri(3, 49); return Z(`Halbiere ${a * 2}.`, a, `${a * 2} : 2 = ${a}`);
      }
      if (s === 2) {
        const v = ri(1, 4);
        if (v === 1) { const a = ri(11, 79) * 10, b = ri(11, 79) * 10; return Z(`${fmt(a)} + ${fmt(b)} = ?`, a + b, `${fmt(a)} + ${fmt(b)} = ${fmt(a + b)}`); }
        if (v === 2) { const b = ri(11, 49) * 10, a = b + ri(11, 49) * 10; return Z(`${fmt(a)} − ${fmt(b)} = ?`, a - b, `${fmt(a)} − ${fmt(b)} = ${fmt(a - b)}`); }
        if (v === 3) { const a = ri(11, 99); return Z(`${a} + ? = 100`, 100 - a, `100 − ${a} = ${100 - a}`, { label: 'Zahl:' }); }
        const a = ri(11, 99), m = pick([10, 100]);
        return Z(`${a} · ${fmt(m)} = ?`, a * m, `Hänge ${m === 10 ? 'eine Null' : 'zwei Nullen'} an: ${fmt(a * m)}`);
      }
      const v = ri(1, 4);
      if (v === 1) { const a = ri(11, 79) * 100, b = ri(11, 79) * 100; return Z(`${fmt(a)} + ${fmt(b)} = ?`, a + b, `${a / 100} Hunderter + ${b / 100} Hunderter = ${(a + b) / 100} Hunderter = ${fmt(a + b)}`); }
      if (v === 2) { const a = ri(11, 99) * 50; return Z(`${fmt(a)} + ? = 5 000`, 5000 - a, `5 000 − ${fmt(a)} = ${fmt(5000 - a)}`, { label: 'Zahl:' }); }
      if (v === 3) { const a = ri(11, 99), m = pick([100, 1000]); return Z(`${fmt(a * m)} : ${fmt(m)} = ?`, a, `Streiche ${m === 100 ? 'zwei' : 'drei'} Nullen: ${a}`); }
      const a = ri(12, 99) * 5; return Z(`Verdopple ${a} und halbiere dann das Ergebnis.`, a, `2 · ${a} = ${a * 2}, ${a * 2} : 2 = ${a}`);
    },
  });

  function ausdruck(e) { return Function('"use strict"; return (' + e.replace(/·/g, '*').replace(/:/g, '/').replace(/−/g, '-') + ');')(); }
  add({
    id: 'rechenregeln', gruppe: 'rechnen5', icon: '➗', titel: 'Punkt vor Strich und Klammern',
    kurz: 'Rechenreihenfolge',
    hilfe: `<p><b>1. Klammern</b> zuerst.<br><b>2. Punktrechnung</b> (· und :) vor Strichrechnung (+ und −).<br><b>3.</b> Der Rest von links nach rechts.</p>
      <p><b>Beispiel:</b> 3 + 4 · 5 = 3 + 20 = 23 &nbsp;(nicht 35!)<br>
      (3 + 4) · 5 = 7 · 5 = 35</p>`,
    aufgabe(s) {
      let e, l;
      if (s === 1) {
        const a = ri(2, 20), b = ri(2, 9), c = ri(2, 9);
        if (Math.random() < 0.5) { e = `${a} + ${b} · ${c}`; l = `Punkt vor Strich: ${b} · ${c} = ${b * c}.<br>${a} + ${b * c} = ${a + b * c}`; }
        else { const d = b * c + ri(1, 20); e = `${d} − ${b} · ${c}`; l = `Punkt vor Strich: ${b} · ${c} = ${b * c}.<br>${d} − ${b * c} = ${d - b * c}`; }
      } else if (s === 2) {
        const a = ri(2, 9), b = ri(2, 9), c = ri(2, 9);
        if (Math.random() < 0.5) { e = `(${a} + ${b}) · ${c}`; l = `Klammer zuerst: ${a} + ${b} = ${a + b}.<br>${a + b} · ${c} = ${(a + b) * c}`; }
        else { const q = ri(2, 9); const d = q * c; e = `${ri(2, 30)} + ${d} : ${c}`; const x = Number(e.split(' ')[0]); l = `Punkt vor Strich: ${d} : ${c} = ${q}.<br>${x} + ${q} = ${x + q}`; }
      } else {
        const a = ri(2, 6), b = ri(2, 6), c = ri(2, 9), d = ri(2, 9);
        if (Math.random() < 0.5) { const k = (a + b) * c; e = `${a * c + b * c + 6} : ... `; e = `${k} : (${a} + ${b}) + ${c} · ${d}`; l = `Klammer: ${a} + ${b} = ${a + b}.<br>${k} : ${a + b} = ${c} und ${c} · ${d} = ${c * d}.<br>${c} + ${c * d} = ${c + c * d}`; }
        else { e = `(${a + b + 8} − ${a}) · ${c} − ${d} · ${b}`; const x = (a + b + 8 - a) * c - d * b; if (x < 0) return this.aufgabe(s); l = `Klammer: ${a + b + 8} − ${a} = ${b + 8}.<br>${b + 8} · ${c} = ${(b + 8) * c} und ${d} · ${b} = ${d * b}.<br>${(b + 8) * c} − ${d * b} = ${x}`; }
      }
      return Z(`${e} = ?`, ausdruck(e), l);
    },
  });

  const VORT = [
    () => { const a = pick([25, 50, 125]), b = pick([4, 2, 8]), c = ri(2, 9); const x = a * b; return Z(`${a} · ${c} · ${b} = ?`, a * b * c, `Tausche: ${a} · ${b} = ${x}, dann ${x} · ${c} = ${x * c}`); },
    () => { const a = ri(11, 49), b = ri(11, 49), c = 100 - ((a + b) % 100 || 100); const x = a + b; return Z(`${a} + ${b} + ${c + 0} = ?`, a + b + c, `${a} + ${b} = ${x}, dann + ${c} = ${x + c}`); },
  ];
  add({
    id: 'rechenvorteile', gruppe: 'rechnen5', icon: '💡', titel: 'Rechenvorteile',
    kurz: 'Geschickt rechnen mit Tauschen und Zerlegen',
    hilfe: `<p><b>Tauschen:</b> 25 · 7 · 4 = 25 · 4 · 7 = 100 · 7 = 700</p>
      <p><b>Zusammenfassen:</b> 8 + 17 + 12 + 3 = (8 + 12) + (17 + 3) = 20 + 20 = 40</p>
      <p><b>Ausklammern:</b> 6 · 53 + 6 · 47 = 6 · (53 + 47) = 6 · 100 = 600</p>
      <p><b>Zerlegen:</b> 7 · 98 = 7 · 100 − 7 · 2 = 700 − 14 = 686</p>`,
    aufgabe(s) {
      if (s === 1) {
        if (Math.random() < 0.5) { const a = pick([25, 50]), b = a === 25 ? 4 : 2, c = ri(2, 9); return Z(`${a} · ${c} · ${b} = ?`, a * b * c, `Tausche: ${a} · ${b} = ${a * b}.<br>${a * b} · ${c} = ${a * b * c}`); }
        const a = ri(2, 9), b = ri(2, 9), x = ri(1, 8);
        return Z(`${a} + ${10 - a + 10 * x} + ${b} + ${10 - b} = ?`, a + 10 - a + 10 * x + b + 10 - b, `Fasse geschickt zusammen: ${a} + ${10 - a} = 10 und ${b} + ${10 - b} = 10, dazu ${10 * x}.<br>Ergebnis: ${20 + 10 * x}`);
      }
      if (s === 2) {
        if (Math.random() < 0.5) { const a = ri(3, 9), b = ri(1, 9) * 10 - 2 + 0; const n = ri(2, 9) * 100 - ri(1, 3); const k = Math.ceil(n / 100) * 100; return Z(`${a} · ${n} = ?`, a * n, `${a} · ${k} − ${a} · ${k - n} = ${a * k} − ${a * (k - n)} = ${a * n}`); }
        const a = ri(3, 9), x = ri(11, 89);
        return Z(`${a} · ${x} + ${a} · ${100 - x} = ?`, a * 100, `Klammere ${a} aus: ${a} · (${x} + ${100 - x}) = ${a} · 100 = ${a * 100}`);
      }
      if (Math.random() < 0.5) { const a = pick([25, 125]), b = a === 25 ? 4 : 8, c = ri(2, 9), d = ri(2, 9); return Z(`${a} · ${c} · ${b} · ${d} = ?`, a * c * b * d, `Tausche: ${a} · ${b} = ${a * b}, ${c} · ${d} = ${c * d}.<br>${a * b} · ${c * d} = ${a * b * c * d}`); }
      const a = ri(2, 9), x = ri(2, 9);
      return Z(`${a} · 99 + ${a} = ?`, a * 100, `Klammere ${a} aus: ${a} · (99 + 1) = ${a} · 100 = ${a * 100}`);
    },
  });

  /* ===================== GEOMETRIE ===================== */
  const BEGRIFFE = {
    1: [
      ['Eine Linie, die zwei Punkte verbindet und an beiden Enden aufhört, heißt …', 'Strecke', ['Gerade', 'Strecke', 'Halbgerade']],
      ['Eine Linie ohne Anfang und ohne Ende heißt …', 'Gerade', ['Gerade', 'Strecke', 'Halbgerade']],
      ['Eine Linie mit einem Anfang und ohne Ende heißt …', 'Halbgerade', ['Gerade', 'Strecke', 'Halbgerade']],
      ['Zwei Geraden, die immer den gleichen Abstand haben, sind …', 'parallel', ['parallel', 'senkrecht', 'gleich lang']],
      ['Zwei Geraden, die sich im rechten Winkel schneiden, sind …', 'senkrecht', ['parallel', 'senkrecht', 'gleich lang']],
      ['Welches Werkzeug nutzt du, um genau zu zeichnen und Winkel zu messen?', 'Geodreieck', ['Geodreieck', 'Radiergummi', 'Taschenrechner']],
    ],
    2: [
      ['g ∥ h bedeutet …', 'g und h sind parallel', ['g und h sind parallel', 'g und h sind senkrecht', 'g und h sind gleich lang']],
      ['g ⊥ h bedeutet …', 'g und h sind senkrecht', ['g und h sind parallel', 'g und h sind senkrecht', 'g und h sind gleich lang']],
      ['Wie schreibt man die Strecke von A nach B?', 'Strecke AB', ['Gerade AB', 'Strecke AB', 'Punkt AB']],
      ['Wie viele Schnittpunkte haben zwei parallele Geraden?', '0', ['0', '1', '2']],
      ['Wie viele Schnittpunkte haben zwei Geraden, die nicht parallel sind?', '1', ['0', '1', '2']],
      ['Wie groß ist der Winkel zwischen zwei senkrechten Geraden?', '90°', ['45°', '90°', '180°']],
    ],
    3: [
      ['Durch zwei verschiedene Punkte gibt es genau …', 'eine Gerade', ['eine Gerade', 'zwei Geraden', 'unendlich viele Geraden']],
      ['Durch einen Punkt P (nicht auf g) gibt es genau … Parallele(n) zu g.', 'eine', ['keine', 'eine', 'unendlich viele']],
      ['Durch einen Punkt P gibt es genau … Senkrechte(n) zu g.', 'eine', ['keine', 'eine', 'unendlich viele']],
      ['Wenn g ∥ h und h ∥ k, dann gilt für g und k:', 'g ∥ k', ['g ∥ k', 'g ⊥ k', 'g und k schneiden sich']],
      ['Wenn g ⊥ h und h ⊥ k, dann gilt für g und k:', 'g ∥ k', ['g ∥ k', 'g ⊥ k', 'g und k schneiden sich immer']],
      ['Wie nennt man den Abstand zweier paralleler Geraden?', 'Er ist überall gleich groß', ['Er wird größer', 'Er ist überall gleich groß', 'Er wird kleiner']],
    ],
  };
  add({
    id: 'begriffe', gruppe: 'geometrie5', icon: '📏', titel: 'Gerade, parallel, senkrecht',
    kurz: 'Begriffe und Schreibweisen',
    hilfe: `<p><b>Strecke:</b> Anfang und Ende. &nbsp;<b>Halbgerade:</b> Anfang, kein Ende. &nbsp;<b>Gerade:</b> weder Anfang noch Ende.</p>
      <p><b>parallel (∥):</b> immer gleicher Abstand, kein Schnittpunkt.<br>
      <b>senkrecht (⊥):</b> schneiden sich im rechten Winkel (90°).</p>`,
    aufgabe(s) {
      const [q, r, o] = pick(BEGRIFFE[s]);
      return W(q, shuffle(o), r, `Richtig ist: <b>${r}</b>`);
    },
  });

  add({
    id: 'koordinatensystem', gruppe: 'geometrie5', icon: '🧭', titel: 'Koordinatensystem',
    kurz: 'Punkte ablesen (1. Quadrant)',
    hilfe: `<p>Ein Punkt wird mit zwei Zahlen angegeben: <b>(x | y)</b>.</p>
      <p>Die <b>erste Zahl</b> (x) liest du auf der waagerechten Achse ab: erst nach rechts.<br>
      Die <b>zweite Zahl</b> (y) liest du auf der senkrechten Achse ab: dann nach oben.</p>
      <p>Merke: <b>erst laufen, dann klettern.</b></p>`,
    aufgabe(s) {
      if (s === 1) {
        const x = ri(1, 9), y = ri(1, 9);
        return F(`Welche Koordinaten hat der Punkt A?${G.koord(0, 10, 0, 10, [{ x, y, label: 'A' }])}`,
          [{ label: 'x =', antwort: String(x) }, { label: 'y =', antwort: String(y) }], `A(${x}|${y}): ${x} nach rechts, ${y} nach oben.`);
      }
      const pts = [];
      const used = new Set();
      while (pts.length < 3) {
        const x = ri(1, 9), y = ri(1, 9);
        if (used.has(x + ',' + y)) continue;
        used.add(x + ',' + y);
        pts.push({ x, y, label: 'ABC'[pts.length] });
      }
      if (s === 2) {
        if (Math.random() < 0.5) {
          const p = pick(pts);
          return F(`Welche Koordinaten hat der Punkt ${p.label}?${G.koord(0, 10, 0, 10, pts)}`,
            [{ label: 'x =', antwort: String(p.x) }, { label: 'y =', antwort: String(p.y) }], `${p.label}(${p.x}|${p.y})`);
        }
        const p = pick(pts);
        return W(`Welcher Punkt hat die Koordinaten <b>(${p.x} | ${p.y})</b>?${G.koord(0, 10, 0, 10, pts)}`,
          pts.map((q) => q.label), p.label, `(${p.x}|${p.y}): ${p.x} nach rechts, ${p.y} nach oben. Das ist ${p.label}.`);
      }
      // Stufe 3: vierter Punkt eines Rechtecks
      let x1 = ri(1, 4), x2 = ri(x1 + 2, 9), y1 = ri(1, 4), y2 = ri(y1 + 2, 9);
      const P = [{ x: x1, y: y1, label: 'A' }, { x: x2, y: y1, label: 'B' }, { x: x2, y: y2, label: 'C' }];
      return F(`A, B und C sind Ecken eines Rechtecks ABCD. Wo liegt <b>D</b>?${G.koord(0, 10, 0, 10, P)}`,
        [{ label: 'x =', antwort: String(x1) }, { label: 'y =', antwort: String(y2) }],
        `D liegt über A und neben C: D(${x1}|${y2}).`);
    },
  });

  const SYM = { quadrat: ['Quadrat', 4], rechteck: ['Rechteck', 2], 'dreieck-gleichseitig': ['gleichseitiges Dreieck', 3], 'dreieck-gleichschenklig': ['gleichschenkliges Dreieck', 1],
    'dreieck-allgemein': ['allgemeines Dreieck', 0], kreis: ['Kreis', '∞'], raute: ['Raute', 2], parallelogramm: ['Parallelogramm', 0], drachen: ['Drachen', 1], trapez: ['gleichschenkliges Trapez', 1] };
  add({
    id: 'symmetrie', gruppe: 'geometrie5', icon: '🦋', titel: 'Symmetrie',
    kurz: 'Symmetrieachsen und Spiegeln',
    hilfe: `<p>Eine <b>Symmetrieachse</b> teilt eine Figur so, dass beide Hälften genau aufeinanderpassen, wenn du faltest.</p>
      <p>Quadrat: 4 Achsen &nbsp;|&nbsp; Rechteck: 2 &nbsp;|&nbsp; Raute: 2 &nbsp;|&nbsp; gleichseitiges Dreieck: 3 &nbsp;|&nbsp; Kreis: unendlich viele</p>
      <p><b>Spiegeln:</b> Ein Punkt und sein Spiegelpunkt haben von der Spiegelachse den <b>gleichen Abstand</b>.</p>`,
    aufgabe(s) {
      if (s === 1) {
        const name = pick(['quadrat', 'rechteck', 'dreieck-gleichseitig', 'dreieck-allgemein', 'kreis', 'raute']);
        const [n, a] = SYM[name];
        return W(`Wie viele Symmetrieachsen hat diese Figur (${n})?${G.form(name)}`, ['0', '1', '2', '3', '4', 'unendlich viele'], a === '∞' ? 'unendlich viele' : String(a), `Ein ${n} hat ${a === '∞' ? 'unendlich viele' : a} Symmetrieachse(n).`);
      }
      if (s === 2) {
        const name = pick(G.formen);
        const [n, a] = SYM[name];
        return W(`Wie viele Symmetrieachsen hat diese Figur (${n})?${G.form(name)}`, ['0', '1', '2', '3', '4', 'unendlich viele'], a === '∞' ? 'unendlich viele' : String(a), `Ein ${n} hat ${a === '∞' ? 'unendlich viele' : a} Symmetrieachse(n).`);
      }
      const senk = Math.random() < 0.5;
      const c = ri(3, 7);
      let p;
      do { p = senk ? { x: ri(1, 9), y: ri(1, 9) } : { x: ri(1, 9), y: ri(1, 9) }; } while ((senk ? p.x : p.y) === c || 2 * c - (senk ? p.x : p.y) < 0 || 2 * c - (senk ? p.x : p.y) > 10);
      const spiegelt = senk ? { x: 2 * c - p.x, y: p.y } : { x: p.x, y: 2 * c - p.y };
      const bild = G.koord(0, 10, 0, 10, [{ x: p.x, y: p.y, label: 'P' }]).replace('</svg>',
        senk ? `<line x1="${34 + c * 36}" y1="22" x2="${34 + c * 36}" y2="${34 + 360 + 12}" stroke="#c2410c" stroke-width="3" stroke-dasharray="8 6"/></svg>`
             : `<line x1="22" y1="${34 + (10 - c) * 36}" x2="${34 + 360 + 12}" y2="${34 + (10 - c) * 36}" stroke="#c2410c" stroke-width="3" stroke-dasharray="8 6"/></svg>`);
      return F(`Spiegle den Punkt <b>P(${p.x} | ${p.y})</b> an der gestrichelten Linie. Welche Koordinaten hat der Spiegelpunkt <b>P′</b>?${bild}`,
        [{ label: 'x =', antwort: String(spiegelt.x) }, { label: 'y =', antwort: String(spiegelt.y) }],
        `Die Linie ist bei ${senk ? 'x' : 'y'} = ${c}. P hat den Abstand ${Math.abs((senk ? p.x : p.y) - c)} von der Linie, P′ liegt auf der anderen Seite im gleichen Abstand.<br>P′(${spiegelt.x}|${spiegelt.y})`);
    },
  });

  add({
    id: 'zeichnen5', gruppe: 'geometrie5', icon: '✏️', titel: 'Zeichnen im Heft',
    kurz: 'Parallelen, Senkrechte, Figuren (nur im Heft)', nurHeft: true,
    hilfe: `<p>Nimm Geodreieck, Bleistift und Lineal. Zeichne sauber und genau.</p>
      <p><b>Parallele:</b> Lege die Mittellinie des Geodreiecks auf die Gerade, schiebe es zum Punkt und zeichne die Linie.</p>
      <p><b>Senkrechte:</b> Lege die Mittellinie des Geodreiecks auf die Gerade, sodass die Null auf dem Punkt liegt, und zeichne an der langen Kante.</p>`,
    aufgabe(s) {
      const bank = {
        1: [
          ['Zeichne eine Gerade g und einen Punkt P, der <b>3 cm</b> von g entfernt ist. Zeichne durch P die <b>Parallele</b> zu g.', 'Die Parallele hat überall den Abstand 3 cm zu g. Miss an zwei Stellen nach.'],
          ['Zeichne eine Strecke AB mit <b>6 cm</b>. Zeichne in A eine <b>Senkrechte</b> zu AB.', 'Der Winkel in A ist genau 90°. Prüfe mit dem Geodreieck.'],
          ['Zeichne zwei Geraden, die sich <b>senkrecht</b> schneiden. Beschrifte sie g und h.', 'Der Schnittpunkt hat vier rechte Winkel.'],
        ],
        2: [
          ['Zeichne ein <b>Rechteck</b> mit den Seiten 6 cm und 4 cm.', 'Gegenüberliegende Seiten sind gleich lang und parallel, alle Winkel 90°.'],
          ['Zeichne ein <b>Quadrat</b> mit der Seitenlänge 5 cm.', 'Alle vier Seiten 5 cm, alle Winkel 90°.'],
          ['Trage die Punkte A(2|1), B(6|1), C(6|4) und D(2|4) in ein Koordinatensystem ein und verbinde sie.', 'Es entsteht ein Rechteck mit den Seiten 4 und 3.'],
        ],
        3: [
          ['Zeichne ein Koordinatensystem und das Dreieck A(1|1), B(5|1), C(3|5). Spiegle es an der senkrechten Linie x = 7.', 'Spiegelpunkte: A′(13|1) liegt außerhalb. Wähle als Linie x = 6: A′(11|1)… Kontrolliere: Abstände zur Linie sind gleich.'],
          ['Zeichne eine Figur, die genau <b>2 Symmetrieachsen</b> hat. Zeichne die Achsen ein.', 'Zum Beispiel ein Rechteck oder eine Raute.'],
          ['Zeichne ein Muster aus Quadraten und Dreiecken, das zu einer Linie <b>achsensymmetrisch</b> ist.', 'Falte dein Blatt an der Linie: beide Hälften müssen aufeinanderpassen.'],
        ],
      };
      const [f, l] = pick(bank[s]);
      return H(f, l);
    },
  });

  /* ===================== UMFANG UND FLÄCHEN ===================== */
  add({
    id: 'umfang', gruppe: 'flaechen5', icon: '🔲', titel: 'Umfang',
    kurz: 'Rechteck und Quadrat',
    hilfe: `<p>Der <b>Umfang</b> ist die Länge des Randes, einmal rundherum.</p>
      <p><b>Rechteck:</b> u = 2 · a + 2 · b &nbsp;oder&nbsp; u = 2 · (a + b)<br><b>Quadrat:</b> u = 4 · a</p>
      <p>Wenn der Umfang gegeben ist: Teile ihn durch 2, dann ziehe a ab: b = u : 2 − a.</p>`,
    aufgabe(s) {
      if (s === 1) {
        const a = ri(3, 12), b = ri(2, a);
        if (a === b) return Z(`Ein Quadrat hat die Seitenlänge ${a} cm. Wie groß ist der Umfang?${G.rechteck(a, a)}`, 4 * a, `u = 4 · ${a} = ${4 * a} cm`, { einheit: 'cm', label: 'u =' });
        return Z(`Berechne den Umfang des Rechtecks.${G.rechteck(a, b)}`, 2 * (a + b), `u = 2 · ${a} + 2 · ${b} = ${2 * a} + ${2 * b} = ${2 * (a + b)} cm`, { einheit: 'cm', label: 'u =' });
      }
      if (s === 2) {
        const a = ri(12, 90), b = ri(5, 60);
        if (Math.random() < 0.3) return Z(`Ein Quadratgarten hat die Seitenlänge ${a} m. Wie lang ist der Zaun rundherum?`, 4 * a, `u = 4 · ${a} = ${4 * a} m`, { einheit: 'm', label: 'u =' });
        return Z(`Ein Rechteck ist ${a} m lang und ${b} m breit. Berechne den Umfang.`, 2 * (a + b), `u = 2 · (${a} + ${b}) = 2 · ${a + b} = ${2 * (a + b)} m`, { einheit: 'm', label: 'u =' });
      }
      const a = ri(4, 30), b = ri(2, a - 1 || 2);
      if (Math.random() < 0.5) return Z(`Ein Rechteck hat den Umfang ${2 * (a + b)} cm. Eine Seite ist ${a} cm lang. Wie lang ist die andere Seite?`, b,
        `u : 2 = ${a + b}. Dann ${a + b} − ${a} = ${b} cm.`, { einheit: 'cm', label: 'b =' });
      return Z(`Ein Quadrat hat den Umfang ${4 * a} cm. Wie lang ist eine Seite?`, a, `${4 * a} : 4 = ${a} cm`, { einheit: 'cm', label: 'a =' });
    },
  });

  add({
    id: 'flaeche', gruppe: 'flaechen5', icon: '🟩', titel: 'Flächeninhalt',
    kurz: 'Rechteck und Quadrat',
    hilfe: `<p>Der <b>Flächeninhalt</b> sagt, wie viel Platz eine Fläche einnimmt.</p>
      <p><b>Rechteck:</b> A = a · b &nbsp;(Länge mal Breite)<br><b>Quadrat:</b> A = a · a</p>
      <p>Die Einheit ist <b>Quadrat</b>-Einheit: cm², m² …<br>Fehlt eine Seite: b = A : a.</p>`,
    aufgabe(s) {
      if (s === 1) {
        const a = ri(3, 10), b = ri(2, 9);
        return Z(`Berechne den Flächeninhalt des Rechtecks.${G.rechteck(a, b)}`, a * b, `A = ${a} · ${b} = ${a * b} cm²`, { einheit: 'cm²', label: 'A =' });
      }
      if (s === 2) {
        if (Math.random() < 0.4) { const a = ri(6, 40); return Z(`Ein Quadrat hat die Seitenlänge ${a} m. Wie groß ist der Flächeninhalt?`, a * a, `A = ${a} · ${a} = ${fmt(a * a)} m²`, { einheit: 'm²', label: 'A =' }); }
        const a = ri(12, 60), b = ri(6, 40);
        return Z(`Ein Zimmer ist ${a} dm lang und ${b} dm breit. Wie groß ist der Flächeninhalt?`, a * b, `A = ${a} · ${b} = ${fmt(a * b)} dm²`, { einheit: 'dm²', label: 'A =' });
      }
      const a = ri(5, 40), b = ri(4, 25);
      return Z(`Ein Rechteck hat den Flächeninhalt ${fmt(a * b)} m². Eine Seite ist ${a} m lang. Wie lang ist die andere Seite?`, b, `b = ${fmt(a * b)} : ${a} = ${b} m`, { einheit: 'm', label: 'b =' });
    },
  });

  add({
    id: 'flaeche-zus', gruppe: 'flaechen5', icon: '🧩', titel: 'Zusammengesetzte Flächen',
    kurz: 'L-Formen: Umfang und Fläche',
    hilfe: `<p>Zerlege die Figur in Rechtecke oder ergänze sie zu einem großen Rechteck.</p>
      <p><b>Fläche (Ergänzen):</b> großes Rechteck − fehlendes Stück.<br>
      <b>Fläche (Zerlegen):</b> zwei Rechtecke ausrechnen und addieren.</p>
      <p><b>Umfang:</b> Addiere alle Seiten, die am Rand liegen.</p>`,
    aufgabe(s) {
      const sc = s === 1 ? [4, 8] : s === 2 ? [6, 14] : [8, 20];
      const A = ri(sc[0] + 2, sc[1] + 2), B = ri(sc[0] + 2, sc[1] + 2);
      const a = ri(2, A - 2), b = ri(2, B - 2);
      const bild = G.lForm(A, B, a, b);
      const flaeche = A * B - a * b;
      const umfang = 2 * (A + B);
      if (s < 3) {
        return Z(`Berechne den <b>Flächeninhalt</b> der Figur.${bild}`, flaeche,
          `Großes Rechteck: ${A} · ${B} = ${A * B} cm². Fehlendes Stück: ${a} · ${b} = ${a * b} cm².<br>${A * B} − ${a * b} = ${flaeche} cm²`, { einheit: 'cm²', label: 'A =' });
      }
      return F(`Berechne <b>Umfang</b> und <b>Flächeninhalt</b> der Figur.${bild}`,
        [{ label: 'u (cm)', antwort: String(umfang) }, { label: 'A (cm²)', antwort: String(flaeche) }],
        `Umfang: ${A - a} + ${b} + ${a} + ${B - b} + ${A} + ${B} = ${umfang} cm.<br>Fläche: ${A} · ${B} − ${a} · ${b} = ${A * B} − ${a * b} = ${flaeche} cm²`);
    },
  });

  const FE = [['cm²', 'mm²', 100], ['dm²', 'cm²', 100], ['m²', 'dm²', 100], ['a', 'm²', 100], ['ha', 'a', 100], ['ha', 'm²', 10000], ['km²', 'ha', 100], ['m²', 'cm²', 10000]];
  add({
    id: 'flaecheneinheiten', gruppe: 'flaechen5', icon: '🔁', titel: 'Flächeneinheiten',
    kurz: 'mm², cm², dm², m², a, ha, km²',
    hilfe: `<table class="hilfe-tab">
        <tr><td>1 cm² = 100 mm²</td><td>1 dm² = 100 cm²</td><td>1 m² = 100 dm²</td></tr>
        <tr><td>1 a = 100 m²</td><td>1 ha = 100 a</td><td>1 km² = 100 ha</td></tr>
      </table>
      <p>Bei Flächen ist der Umrechnungsfaktor meistens <b>100</b>.<br>1 ha = 10 000 m² &nbsp;|&nbsp; 1 m² = 10 000 cm²</p>
      <p>Große → kleine Einheit: malnehmen. Kleine → große Einheit: teilen.</p>`,
    aufgabe(s) {
      const e = s === 1 ? pick(FE.slice(0, 3)) : pick(FE);
      const n = s === 1 ? ri(2, 9) : ri(2, 50);
      if (s < 3 || Math.random() < 0.5) {
        if (Math.random() < 0.7 || s === 1) return Z(`${n} ${e[0]} = ?`, n * e[2], `1 ${e[0]} = ${fmt(e[2])} ${e[1]}.<br>${n} · ${fmt(e[2])} = ${fmt(n * e[2])} ${e[1]}`, { einheit: e[1] });
        return Z(`${fmt(n * e[2])} ${e[1]} = ?`, n, `${fmt(n * e[2])} : ${fmt(e[2])} = ${n} ${e[0]}`, { einheit: e[0] });
      }
      const dv = pick([25, 50, 75, 150, 250]);
      const dstr = dez(dv, 2).replace(/0$/, '').replace(/,$/, '');
      const e2 = pick([FE[2], FE[3], FE[1]]);
      return Z(`${dstr} ${e2[0]} = ?`, (dv * e2[2]) / 100, `${dstr} · ${fmt(e2[2])} = ${fmt((dv * e2[2]) / 100)} ${e2[1]}`, { einheit: e2[1] });
    },
  });

  /* ===================== BRÜCHE (Grundlagen) ===================== */
  add({
    id: 'bruchteile-bild', gruppe: 'brueche5', icon: '🍕', titel: 'Brüche erkennen',
    kurz: 'Welcher Bruchteil ist gefärbt?',
    hilfe: `<p>Ein Bruch besteht aus <b>Zähler</b> (oben) und <b>Nenner</b> (unten).</p>
      <p>Der <b>Nenner</b> sagt: in wie viele gleich große Teile ist das Ganze geteilt?<br>
      Der <b>Zähler</b> sagt: wie viele Teile sind gemeint (gefärbt)?</p>
      <p>${br(3, 8)}: 8 gleiche Teile, davon sind 3 gefärbt.</p>`,
    aufgabe(s) {
      const q = s === 1 ? ri(2, 8) : ri(4, 12);
      const p = ri(1, q - 1);
      const art = pick(['kreis', 'balken']);
      const bild = G.bruch(p, q, art);
      if (s < 3) {
        return B(`Welcher Bruchteil ist gefärbt?${bild}`, p, q, `Das Ganze ist in ${q} gleiche Teile geteilt, ${p} sind gefärbt: ${br(p, q)}`);
      }
      return B(`Welcher Bruchteil ist <b>nicht</b> gefärbt?${bild}`, q - p, q, `Von ${q} Teilen sind ${p} gefärbt, also ${q - p} nicht gefärbt: ${br(q - p, q)}`);
    },
  });

  add({
    id: 'bruchteile-groessen', gruppe: 'brueche5', icon: '⚖️', titel: 'Bruchteile von Größen',
    kurz: '¼ von 20 €, ¾ von 2 h',
    hilfe: `<p><b>Ein Bruchteil von einer Größe:</b> Teile durch den Nenner, nimm das Ergebnis mal den Zähler.</p>
      <p>${br(3, 4)} von 20 €: 20 : 4 = 5 €, dann 3 · 5 € = 15 €.</p>
      <p>Wenn du den Bruchteil kennst und das Ganze suchst: Rechne rückwärts.<br>
      ${br(1, 5)} sind 6 m. Das Ganze sind 5 · 6 m = 30 m.</p>`,
    aufgabe(s) {
      const E = pick([['€', 'Euro'], ['kg', 'kg'], ['m', 'm'], ['l', 'Liter']]);
      if (s === 1) {
        const n = pick([2, 3, 4, 5, 10]), x = ri(2, 12) * n;
        return Z(`${br(1, n)} von ${x} ${E[0]} = ?`, x / n, `${x} : ${n} = ${x / n} ${E[0]}`, { einheit: E[0] });
      }
      if (s === 2) {
        const n = pick([3, 4, 5, 8, 10]), p = ri(2, n - 1), x = ri(2, 12) * n;
        return Z(`${br(p, n)} von ${x} ${E[0]} = ?`, (x / n) * p, `${x} : ${n} = ${x / n}, dann ${p} · ${x / n} = ${(x / n) * p} ${E[0]}`, { einheit: E[0] });
      }
      if (Math.random() < 0.5) {
        const n = pick([3, 4, 5, 8, 10]), p = ri(1, n - 1), t = ri(2, 12);
        return Z(`${br(p, n)} von einer Strecke sind ${p * t} m. Wie lang ist die ganze Strecke?`, n * t, `${br(1, n)} sind ${t} m. Das Ganze: ${n} · ${t} = ${n * t} m.`, { einheit: 'm' });
      }
      const e = pick([[1, 4, 15], [3, 4, 45], [1, 2, 30], [1, 3, 20], [2, 3, 40], [1, 6, 10], [1, 5, 12]]);
      return Z(`${br(e[0], e[1])} Stunde = ? Minuten`, e[2], `1 h = 60 min. 60 : ${e[1]} = ${60 / e[1]}, mal ${e[0]} = ${e[2]} min`, { einheit: 'min' });
    },
  });

  add({
    id: 'verhaeltnisse', gruppe: 'brueche5', icon: '🥤', titel: 'Verhältnisse',
    kurz: 'Zwei Mengen vergleichen, Mischungen',
    hilfe: `<p>Ein <b>Verhältnis</b> vergleicht zwei Mengen: 12 Mädchen und 8 Jungen → <b>12 : 8</b> (sprich „12 zu 8“).</p>
      <p><b>Kürzen</b> geht wie bei Brüchen: 12 : 8 = 3 : 2 (beide durch 4).</p>
      <p><b>Mischung:</b> Verhältnis 1 : 3 heißt: auf 1 Teil Saft kommen 3 Teile Wasser. Bei 200 ml Saft sind das 3 · 200 ml = 600 ml Wasser.</p>`,
    aufgabe(s) {
      if (s === 1) {
        const a = ri(2, 15), b = ri(2, 15);
        return F(`In einer Klasse sind <b>${a} Mädchen</b> und <b>${b} Jungen</b>. Wie ist das Verhältnis Mädchen : Jungen?`,
          [{ label: 'Mädchen', antwort: String(a) }, { label: ': Jungen', antwort: String(b) }], `${a} : ${b}`);
      }
      if (s === 2) {
        let p = ri(1, 6), q = ri(1, 6);
        while (gcd(p, q) !== 1 || p === q) { p = ri(1, 6); q = ri(1, 6); }
        const k = ri(2, 5);
        return F(`Im Chor singen <b>${p * k} Kinder</b> im Sopran und <b>${q * k} Kinder</b> im Alt. Gib das Verhältnis Sopran : Alt <b>so weit wie möglich gekürzt</b> an.`,
          [{ label: 'Sopran', antwort: String(p) }, { label: ': Alt', antwort: String(q) }], `${p * k} : ${q * k} wird durch ${k} gekürzt zu ${p} : ${q}`);
      }
      const p = ri(1, 3), q = ri(2, 5), k = ri(2, 6) * 50;
      return Z(`Saft und Wasser werden im Verhältnis <b>${p} : ${q}</b> gemischt. Du nimmst ${p * k} ml Saft. Wie viel Wasser brauchst du?`, q * k,
        `${p} Teile Saft sind ${p * k} ml, also 1 Teil = ${k} ml.<br>Wasser: ${q} · ${k} ml = ${q * k} ml`, { einheit: 'ml' });
    },
  });
})();
