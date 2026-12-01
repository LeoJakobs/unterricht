/* ============================================================
   themen-dezimal.js – Oberthema „Dezimalzahlen“ (Klasse 6)
   Wird nach themen.js geladen und ergänzt window.THEMEN.
   ============================================================ */
(function () {
  'use strict';
  const { ri, pick, shuffle, gcd, fmt, dez, disp, br, spalte, Z, F, B, W, M } = window.TH;
  const THEMEN = window.THEMEN;
  const G = 'dezimal';
  const P10 = (k) => Math.pow(10, k);

  // Dezimalzahl ohne überflüssige Endnullen: (3500,3) -> "3,5"
  function kurz(v, k) {
    let s = dez(v, k);
    if (s.includes(',')) s = s.replace(/0+$/, '').replace(/,$/, '');
    return s;
  }
  const ohneNB = (s) => String(s).replace(/ /g, '');

  /* ---------- Stellenwerttafel ---------- */
  const STELLEN = ['Hunderter', 'Zehner', 'Einer', 'Zehntel', 'Hundertstel', 'Tausendstel'];
  // Ziffern der Zahl v (k Nachkommastellen) → [H, Z, E, z, h, t]; '' wo nichts steht
  function ziffern(v, k) {
    const ip = Math.floor(v / P10(k));
    const fr = k ? String(v % P10(k)).padStart(k, '0') : '';
    const out = [
      ip >= 100 ? String(Math.floor(ip / 100) % 10) : '',
      ip >= 10 ? String(Math.floor(ip / 10) % 10) : '',
      String(ip % 10),
    ];
    for (let i = 0; i < 3; i++) out.push(i < k ? fr[i] : '');
    return out;
  }
  function tafelHtml(d) {
    const head = ['H', 'Z', 'E', '', 'z', 'h', 't'];
    return (
      '<table class="tafel"><tr>' +
      head.map((h) => `<th>${h}</th>`).join('') +
      '</tr><tr>' +
      [d[0], d[1], d[2]].map((x) => `<td>${x}</td>`).join('') +
      '<td class="komma">,</td>' +
      [d[3], d[4], d[5]].map((x) => `<td>${x}</td>`).join('') +
      '</tr></table>'
    );
  }
  const Tafel = (frage, d, loesung) => ({ typ: 'tafel', frage, antwort: d, loesung });

  /* ---------- Zahlenstrahl (SVG) ----------
     von = Startwert als ganze Zahl, k = Nachkommastellen, step = Schrittweite (10 Schritte),
     pos = Pfeil bei Strich 1..9, mitte = Strich 5 beschriften */
  function zstrahl(von, step, k, pos, mitte) {
    const W0 = 720, x0 = 50, x1 = 670, dx = (x1 - x0) / 10, y = 78;
    let s = `<svg class="zstrahl" viewBox="0 0 ${W0} 140" role="img" aria-label="Zahlenstrahl mit Pfeil">`;
    s += `<line x1="${x0 - 30}" y1="${y}" x2="${x1 + 30}" y2="${y}" stroke="currentColor" stroke-width="3"/>`;
    for (let i = 0; i <= 10; i++) {
      const x = x0 + i * dx;
      const len = i % 10 === 0 ? 20 : i === 5 ? 15 : 10;
      s += `<line x1="${x}" y1="${y - len}" x2="${x}" y2="${y + len}" stroke="currentColor" stroke-width="${i % 10 === 0 ? 3 : 2}"/>`;
      if (i === 0 || i === 10 || (mitte && i === 5)) {
        s += `<text x="${x}" y="${y + 52}" text-anchor="middle" font-size="26" fill="currentColor">${kurz(von + i * step, k)}</text>`;
      }
    }
    const xp = x0 + pos * dx;
    s += `<polygon points="${xp - 13},10 ${xp + 13},10 ${xp},${y - 14}" fill="#c2410c"/>`;
    s += '</svg>';
    return s;
  }

  /* ============================================================
     1 Was sind Dezimalzahlen? (Stellenwerttafel)
     ============================================================ */
  THEMEN.push({
    id: 'dez-stellenwert',
    gruppe: G,
    klasse: 6,
    icon: '📊',
    titel: 'Was sind Dezimalzahlen?',
    kurz: 'Stellenwerttafel, Zehntel, Hundertstel',
    hilfe: `
      <p>Dezimalzahlen sind Zahlen mit Komma. Rechts vom Komma stehen Teile von einem Ganzen.</p>
      ${tafelHtml(['', '1', '2', '3', '4', '5'])}
      <p><b>12,345</b> bedeutet: 1 Zehner, 2 Einer, 3 Zehntel, 4 Hundertstel und 5 Tausendstel.</p>
      <p><b>Zehntel</b> = 1 von 10 Teilen, also 0,1 = ${br(1, 10)}.<br>
      <b>Hundertstel</b> = 1 von 100 Teilen, also 0,01 = ${br(1, 100)}.<br>
      <b>Tausendstel</b> = 1 von 1 000 Teilen, also 0,001 = ${br(1, 1000)}.</p>
      <p>Das Komma trennt die Einer von den Zehnteln. Stellen ohne Ziffer bleiben leer oder bekommen eine 0.</p>`,
    aufgabe(s) {
      const stellenFrage = (v, k, optionen) => {
        const d = ziffern(v, k);
        const kandidaten = d
          .map((x, i) => ({ x, i }))
          .filter((o) => o.x !== '' && d.filter((y) => y === o.x).length === 1 && o.x !== '0');
        const c = pick(kandidaten);
        const name = STELLEN[c.i];
        return W(`In der Zahl <b>${dez(v, k)}</b> steht die <b>${c.x}</b> an der Stelle der …`, optionen, name,
          `Die ${c.x} steht in der Spalte „${name}“. Schau in die Stellenwerttafel:<br>${tafelHtml(d)}`);
      };
      if (s === 1) {
        if (Math.random() < 0.5) {
          const v = ri(1, 99) * 10 + ri(1, 9);
          return Tafel(`Trage die Zahl <b>${dez(v, 1)}</b> in die Stellenwerttafel ein.`, ziffern(v, 1),
            `So sieht die Stellenwerttafel aus:<br>${tafelHtml(ziffern(v, 1))}`);
        }
        const e = ri(1, 9), z = ri(1, 9);
        return Z(`Schreibe als Dezimalzahl:<br><b>${e} Einer und ${z} Zehntel</b>`, dez(e * 10 + z, 1),
          `${e} Einer und ${z} Zehntel = ${dez(e * 10 + z, 1)}`, { label: 'Zahl:' });
      }
      let v;
      if (s === 2) {
        do { v = ri(101, 9999); } while (v % 10 === 0);
        const r = Math.random();
        if (r < 0.6) {
          return Tafel(`Trage die Zahl <b>${dez(v, 2)}</b> in die Stellenwerttafel ein.`, ziffern(v, 2),
            `So sieht die Stellenwerttafel aus:<br>${tafelHtml(ziffern(v, 2))}`);
        }
        let w;
        do { w = ri(101, 9999); } while (w % 10 === 0 || new Set(String(w)).size < String(w).length);
        return stellenFrage(w, 2, ['Zehner', 'Einer', 'Zehntel', 'Hundertstel']);
      }
      do { v = ri(1001, 99999); } while (v % 10 === 0);
      const r = Math.random();
      if (r < 0.4) {
        return Tafel(`Trage die Zahl <b>${dez(v, 3)}</b> in die Stellenwerttafel ein.`, ziffern(v, 3),
          `So sieht die Stellenwerttafel aus:<br>${tafelHtml(ziffern(v, 3))}`);
      }
      if (r < 0.75) {
        return Z(`Welche Zahl steht in der Stellenwerttafel?<br>${tafelHtml(ziffern(v, 3))}`, dez(v, 3),
          `Lies von links nach rechts und setze das Komma zwischen Einer und Zehntel: ${dez(v, 3)}`, { label: 'Zahl:' });
      }
      let w;
      do { w = ri(1001, 9999); } while (w % 10 === 0 || new Set(String(w)).size < 4);
      return stellenFrage(w, 3, ['Einer', 'Zehntel', 'Hundertstel', 'Tausendstel']);
    },
  });

  /* ============================================================
     2 Dezimalzahlen am Zahlenstrahl
     ============================================================ */
  THEMEN.push({
    id: 'dez-zahlenstrahl',
    gruppe: G,
    klasse: 6,
    icon: '↔️',
    titel: 'Am Zahlenstrahl',
    kurz: 'Dezimalzahlen ablesen',
    hilfe: `
      <p>Zwischen zwei beschrifteten Strichen ist der Zahlenstrahl in <b>10 gleiche Stücke</b> geteilt.</p>
      <p>Rechne: Wie groß ist der Abstand zwischen den beiden Zahlen? Teile ihn durch 10. Das ist die Schrittweite.</p>
      <p><b>Beispiel:</b> Von 3 bis 4 sind es 1 Ganzes. 1 : 10 = 0,1. Jeder Strich ist also 0,1 weiter.
      Der Pfeil steht beim 7. Strich: 3 + 7 · 0,1 = 3,7.</p>
      <p>Zwischen 3,4 und 3,5 ist der Abstand 0,1. Jeder Strich ist dort 0,01 weiter.</p>`,
    aufgabe(s) {
      const pos = ri(1, 9);
      if (s === 1) {
        const n = ri(0, 9);
        const v = n * 10 + pos;
        return Z(`Welche Zahl zeigt der Pfeil?${zstrahl(n * 10, 1, 1, pos, true)}`, dez(v, 1),
          `Von ${n} bis ${n + 1} sind es 10 Striche, jeder Strich ist 0,1 weiter.<br>Der Pfeil steht beim ${pos}. Strich: ${dez(v, 1)}`,
          { label: 'Zahl:' });
      }
      if (s === 2) {
        const n = ri(10, 99);
        const v = n * 10 + pos;
        return Z(`Welche Zahl zeigt der Pfeil?${zstrahl(n * 10, 1, 1, pos, false)}`, dez(v, 1),
          `Von ${n} bis ${n + 1} sind es 10 Striche, jeder Strich ist 0,1 weiter.<br>Der Pfeil steht beim ${pos}. Strich: ${dez(v, 1)}`,
          { label: 'Zahl:' });
      }
      const von = ri(10, 990) * 10; // Hundertstel, glatte Zehntel
      const v = von + pos;
      return Z(`Welche Zahl zeigt der Pfeil?${zstrahl(von, 1, 2, pos, Math.random() < 0.4)}`, dez(v, 2),
        `Von ${kurz(von, 2)} bis ${kurz(von + 10, 2)} sind es 10 Striche, jeder Strich ist 0,01 weiter.<br>Der Pfeil steht beim ${pos}. Strich: ${dez(v, 2)}`,
        { label: 'Zahl:' });
    },
  });

  /* ============================================================
     3 Vergleichen und ordnen
     ============================================================ */
  const zeichenAufgabe = (x, y, ax, ay, k, loesung) => {
    const z = x < y ? '<' : x > y ? '>' : '=';
    return W(`Setze das richtige Zeichen:<br><b>${ax} &nbsp;○&nbsp; ${ay}</b>`, ['<', '=', '>'], z,
      `${loesung}<br>${ax} ${z} ${ay}`);
  };
  THEMEN.push({
    id: 'dez-vergleichen',
    gruppe: G,
    klasse: 6,
    icon: '⚖️',
    titel: 'Vergleichen und ordnen',
    kurz: 'Größer, kleiner, gleich, dazwischen',
    hilfe: `
      <p><b>Vergleichen:</b> Vergleiche zuerst die ganzen Zahlen, dann die Zehntel, dann die Hundertstel …</p>
      <p><b>Tipp:</b> Hänge Nullen an, bis beide Zahlen gleich viele Nachkommastellen haben.<br>
      0,5 = 0,50. Dann vergleiche 50 Hundertstel mit 35 Hundertstel: 0,5 &gt; 0,35.</p>
      <p>Eine Null am Ende ändert den Wert nicht: 3,4 = 3,40.</p>
      <p><b>Dazwischen:</b> Zwischen 0,4 und 0,5 liegen zum Beispiel 0,41 und 0,45 und 0,49.</p>`,
    aufgabe(s) {
      if (s === 1) {
        let a, b;
        do { a = ri(10, 99); b = ri(10, 99); } while (a === b && Math.random() < 0.8);
        return zeichenAufgabe(a, b, dez(a, 1), dez(b, 1), 1,
          'Vergleiche zuerst die ganzen Zahlen, dann die Zehntel.');
      }
      if (s === 2) {
        if (Math.random() < 0.2) {
          const x = (ri(1, 9) * 10 + ri(0, 9) * 100);
          return zeichenAufgabe(x, x, dez(x, 2), disp(x), 2, 'Eine Null am Ende ändert den Wert nicht.');
        }
        const x = ri(100, 900);
        let y = x + ri(-40, 40);
        if (y === x || y < 10) y = x + 7;
        return zeichenAufgabe(x, y, disp(x), disp(y), 2,
          `Gleiche die Stellenzahl an: ${dez(x, 2)} und ${dez(y, 2)}.<br>${x} Hundertstel und ${y} Hundertstel.`);
      }
      if (Math.random() < 0.5) {
        const set = new Set();
        while (set.size < 4) set.add(ri(100, 999));
        const werte = [...set];
        const gross = Math.random() < 0.5;
        const ziel = gross ? Math.max(...werte) : Math.min(...werte);
        return W(`Welche Zahl ist die ${gross ? 'größte' : 'kleinste'}?`, werte.map(disp), disp(ziel),
          `Gleiche die Stellen an: ${[...werte].sort((a, b) => a - b).map((x) => dez(x, 2)).join(' &lt; ')}<br>Die ${gross ? 'größte' : 'kleinste'} Zahl ist ${disp(ziel)}.`);
      }
      const t = ri(1, 8);
      const a = t * 10;
      const richtig = disp(a + ri(1, 9));
      const opts = [richtig, disp(a - ri(1, 9)), disp(a + 10 + ri(1, 9)), dez(t, 1)];
      return W(`Welche Zahl liegt <b>zwischen ${dez(t, 1)} und ${dez(t + 1, 1)}</b>?`, shuffle(opts), richtig,
        `Gleiche die Stellenzahl an: zwischen ${dez(a, 2)} und ${dez(a + 10, 2)}.<br>Richtig ist ${richtig}.`);
    },
  });

  /* ============================================================
     4 Runden
     ============================================================ */
  const NK = { 0: 'ganze Zahlen', 1: 'Zehntel', 2: 'Hundertstel' };
  function rundenDez(v, kEin, kAus) {
    const p = P10(kEin - kAus);
    const e = Math.floor((v + p / 2) / p);
    const dg = Math.floor(v / (p / 10)) % 10;
    return Z(`Runde <b>${dez(v, kEin)}</b> auf ${NK[kAus]}.`, dez(e, kAus),
      `Die Ziffer hinter der Rundungsstelle ist die ${dg}. ${dg < 5 ? 'Ab' : 'Auf'}runden.<br>${dez(v, kEin)} ≈ ${dez(e, kAus)}`,
      { label: 'Ergebnis:' });
  }
  THEMEN.push({
    id: 'dez-runden',
    gruppe: G,
    klasse: 6,
    icon: '🎯',
    titel: 'Runden',
    kurz: 'Auf ganze Zahlen, Zehntel, Hundertstel',
    hilfe: `
      <p><b>Regel:</b> Schau auf die Ziffer direkt hinter der Stelle, auf die du rundest.<br>
      0, 1, 2, 3, 4 → abrunden &nbsp;|&nbsp; 5, 6, 7, 8, 9 → aufrunden</p>
      <p><b>Beispiel:</b> 4,567 auf Hundertstel runden. Die Ziffer hinter den Hundertsteln ist 7, also aufrunden: 4,57.</p>
      <p>Alle Stellen hinter der Rundungsstelle fallen weg.</p>`,
    aufgabe(s) {
      if (s === 1) return rundenDez(ri(11, 999), 1, 0);
      if (s === 2) return rundenDez(ri(101, 9999), 2, pick([0, 1]));
      return rundenDez(ri(1001, 99999), 3, pick([1, 2]));
    },
  });

  /* ============================================================
     5 Brüche, Dezimalzahlen, Prozent
     ============================================================ */
  const STD = [[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 10], [3, 10], [7, 10]];
  THEMEN.push({
    id: 'dez-umwandeln',
    gruppe: G,
    klasse: 6,
    icon: '🔄',
    titel: 'Brüche, Dezimalzahlen und Prozent',
    kurz: 'Eine Zahl in drei Schreibweisen',
    hilfe: `
      <p><b>Zehntel und Hundertstel:</b> ${br(3, 10)} = 0,3 &nbsp;und&nbsp; ${br(7, 100)} = 0,07</p>
      <p><b>Bruch → Dezimalzahl:</b> Erweitere auf den Nenner 10, 100 oder 1 000.<br>
      ${br(3, 4)} = ${br('3 · 25', '4 · 25')} = ${br(75, 100)} = 0,75</p>
      <p><b>Prozent:</b> „Prozent“ heißt „von Hundert“. 25 % = ${br(25, 100)} = 0,25</p>
      <table class="hilfe-tab">
        <tr><td>${br(1, 2)} = 0,5 = 50 %</td><td>${br(1, 4)} = 0,25 = 25 %</td></tr>
        <tr><td>${br(3, 4)} = 0,75 = 75 %</td><td>${br(1, 5)} = 0,2 = 20 %</td></tr>
      </table>`,
    aufgabe(s) {
      if (s === 1) {
        const r = Math.random();
        if (r < 0.34) {
          const p = ri(1, 9);
          return Z(`${br(p, 10)} = ?`, dez(p, 1), `${br(p, 10)} sind ${p} Zehntel, also ${dez(p, 1)}.`, { label: 'Dezimalzahl:' });
        }
        if (r < 0.67) {
          const p = ri(1, 99);
          return Z(`${br(p, 100)} = ?`, dez(p, 2), `${br(p, 100)} sind ${p} Hundertstel, also ${dez(p, 2)}.`, { label: 'Dezimalzahl:' });
        }
        const p = ri(1, 9);
        return Z(`${dez(p, 1)} = ${br('?', 10)}`, p, `${dez(p, 1)} sind ${p} Zehntel, also ${br(p, 10)}.`, { label: 'Zähler:' });
      }
      if (s === 2) {
        const r = Math.random();
        if (r < 0.4) {
          const [p, q] = pick(STD);
          const h = Math.round((p / q) * 100);
          const stellen = q === 4 ? 2 : 1;
          const wert = stellen === 2 ? dez(h, 2) : dez(h / 10, 1);
          return Z(`${br(p, q)} = ?`, wert,
            `Erweitere auf ${stellen === 2 ? '100' : '10'}: ${br(p, q)} = ${br(p * (stellen === 2 ? 25 : 10 / q), stellen === 2 ? 100 : 10)} = ${wert}`,
            { label: 'Dezimalzahl:' });
        }
        if (r < 0.7) {
          const n = pick([5, 10, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90]);
          return Z(`${n} % = ?`, dez(n, 2), `${n} % = ${br(n, 100)} = ${dez(n, 2)}`, { label: 'Dezimalzahl:' });
        }
        const n = pick([5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 60, 65, 70, 75, 80, 90]);
        return Z(`${dez(n, 2)} = ? %`, n, `${dez(n, 2)} = ${br(n, 100)} = ${n} %`, { label: 'Prozent:' });
      }
      const r = Math.random();
      if (r < 0.4) {
        const q = pick([2, 4, 5, 10, 20, 25, 50]);
        const p = ri(1, q - 1);
        const prozent = (p * 100) / q;
        return Z(`${br(p, q)} = ? %`, prozent,
          `Erweitere auf 100: ${br(p, q)} = ${br(prozent, 100)} = ${prozent} %`, { label: 'Prozent:' });
      }
      if (r < 0.7) {
        const n = pick([10, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90, 5, 15, 35]);
        const g = gcd(n, 100);
        return B(`${n} % als Bruch<br><span class="klein">Kürze so weit wie möglich.</span>`, n / g, 100 / g,
          `${n} % = ${br(n, 100)} = ${br(n / g, 100 / g)}`);
      }
      const q = pick([2, 4, 5, 10]);
      const p = ri(1, q - 1);
      const h = (p * 100) / q;
      const set = new Set([h, p * 10 + q, 100 - h, h * 10 > 999 ? h + 5 : h * 10]);
      while (set.size < 4) set.add(ri(5, 95));
      const opts = [...set].slice(0, 4);
      if (!opts.includes(h)) opts[0] = h;
      const texte = shuffle(opts.map(disp));
      return W(`Welche Dezimalzahl hat denselben Wert wie ${br(p, q)}?`, texte, disp(h),
        `${br(p, q)} = ${br(h, 100)} = ${disp(h)}`);
    },
  });

  /* ============================================================
     6 Addieren und Subtrahieren
     ============================================================ */
  function spalteDez(liste, op) {
    const ips = liste.map((x) => String(Math.floor(x.v / P10(x.k))));
    const fps = liste.map((x) => (x.k ? String(x.v % P10(x.k)).padStart(x.k, '0') : ''));
    const wi = Math.max(...ips.map((q) => q.length));
    const wf = Math.max(...fps.map((q) => q.length));
    const zeilen = liste.map(
      (x, i) =>
        (i === liste.length - 1 ? op + ' ' : '  ') +
        ips[i].padStart(wi, ' ') +
        (x.k ? ',' : ' ') +
        fps[i].padEnd(wf, ' ')
    );
    return '<pre class="spalte">' + zeilen.join('\n') + '\n' + '‾'.repeat(zeilen[0].length) + '</pre>';
  }
  THEMEN.push({
    id: 'dez-addsub',
    gruppe: G,
    klasse: 6,
    icon: '➕',
    titel: 'Addieren und Subtrahieren',
    kurz: 'Komma unter Komma',
    hilfe: `
      <p><b>Wichtig:</b> Schreibe <b>Komma unter Komma</b>. Dann stehen Einer unter Einern, Zehntel unter Zehnteln …</p>
      <p>Fehlende Stellen füllst du mit Nullen auf: 3,5 = 3,50. Eine ganze Zahl bekommt ein Komma: 10 = 10,00.</p>
      <p>Rechne dann wie bei ganzen Zahlen (von rechts nach links) und setze das Komma im Ergebnis genau unter die anderen Kommas.</p>
      <p><b>Überschlag:</b> 3,5 + 2,75 ist ungefähr 4 + 3 = 7. Das Ergebnis 6,25 passt.</p>`,
    aufgabe(s) {
      const hint = '<div class="lbl">Rechne schriftlich. Komma unter Komma!</div>';
      const L = { label: 'Ergebnis:' };
      const zeile = (A, ka, k, op, Bv, kb, res) =>
        `${dez(A * P10(k - ka), k)} ${op} ${dez(Bv * P10(k - kb), k)} = ${dez(res, k)}`;
      if (s === 1) {
        const a = ri(11, 99);
        let b = ri(11, 99);
        while (b === a) b = ri(11, 99);
        if (Math.random() < 0.5) {
          return Z(hint + spalteDez([{ v: a, k: 1 }, { v: b, k: 1 }], '+'), dez(a + b, 1),
            zeile(a, 1, 1, '+', b, 1, a + b), L);
        }
        const x = Math.max(a, b), y = Math.min(a, b);
        return Z(hint + spalteDez([{ v: x, k: 1 }, { v: y, k: 1 }], '−'), dez(x - y, 1),
          zeile(x, 1, 1, '−', y, 1, x - y), L);
      }
      if (s === 2) {
        const ka = pick([1, 2]);
        const A = ka === 1 ? ri(11, 999) : ri(101, 9999);
        const Bv = ri(101, 9999);
        if (Math.random() < 0.5) {
          const sum = A * P10(2 - ka) + Bv;
          return Z(hint + spalteDez([{ v: A, k: ka }, { v: Bv, k: 2 }], '+'), dez(sum, 2),
            zeile(A, ka, 2, '+', Bv, 2, sum), L);
        }
        let x = A * P10(2 - ka), y = Bv, kx = ka, ky = 2;
        if (x === y) y = Bv + 1;
        if (x < y) { [x, y] = [y, x]; [kx, ky] = [ky, kx]; }
        return Z(hint + spalteDez([{ v: kx === 2 ? x : x / 10, k: kx }, { v: ky === 2 ? y : y / 10, k: ky }], '−'),
          dez(x - y, 2), zeile(x, 2, 2, '−', y, 2, x - y), L);
      }
      if (Math.random() < 0.5) {
        const a = ri(101, 9999), b = ri(101, 9999), c = ri(101, 9999);
        return Z(hint + spalteDez([{ v: a, k: 2 }, { v: b, k: 2 }, { v: c, k: 2 }], '+'), dez(a + b + c, 2),
          `${dez(a, 2)} + ${dez(b, 2)} + ${dez(c, 2)} = ${dez(a + b + c, 2)}`, L);
      }
      const n = ri(3, 20);
      const b = ri(101, n * 100 - 100);
      return Z(hint + spalteDez([{ v: n, k: 0 }, { v: b, k: 2 }], '−'), dez(n * 100 - b, 2),
        `${n},00 − ${dez(b, 2)} = ${dez(n * 100 - b, 2)}<br>Die ganze Zahl bekommt ein Komma und Nullen.`, L);
    },
  });

  /* ============================================================
     7 Multiplizieren
     ============================================================ */
  const KOMMAREGEL = (a, ka, b, kb, prodInt) =>
    `Rechne ohne Komma: ${fmt(a)} · ${fmt(b)} = ${fmt(prodInt)}.<br>Die Faktoren haben zusammen ${ka + kb} Nachkommastellen, also hat das Ergebnis ${ka + kb}: ${dez(prodInt, ka + kb)}.`;
  THEMEN.push({
    id: 'dez-mal',
    gruppe: G,
    klasse: 6,
    icon: '✖️',
    titel: 'Multiplizieren',
    kurz: 'Kommaregel und mal 10, 100, 1 000',
    hilfe: `
      <p><b>Kommaregel:</b></p>
      <p>1. Rechne <b>ohne Komma</b>: 24 · 15 = 360.<br>
      2. Zähle die Nachkommastellen in <b>beiden</b> Faktoren zusammen: 2,4 · 1,5 → 1 + 1 = 2 Stellen.<br>
      3. Setze das Komma im Ergebnis so, dass genauso viele Stellen hinter dem Komma stehen: 3,60.</p>
      <p><b>Mal 10, 100, 1 000:</b> Das Komma wandert nach rechts, so viele Stellen wie die Zahl Nullen hat.<br>
      2,35 · 100 = 235</p>
      <p><b>Überschlag:</b> 2,4 · 1,5 ist ungefähr 2 · 2 = 4.</p>`,
    aufgabe(s) {
      const L = { label: 'Ergebnis:' };
      if (s === 1) {
        const a = ri(11, 99), b = ri(2, 9);
        return Z(`${dez(a, 1)} · ${b} = ?`, dez(a * b, 1), KOMMAREGEL(a, 1, b, 0, a * b), L);
      }
      if (s === 2) {
        if (Math.random() < 0.5) {
          const k = ri(1, 2);
          const a = k === 1 ? ri(11, 999) : ri(101, 999);
          const e = ri(1, 3);
          const m = P10(e);
          const res = a * m;
          return Z(`${dez(a, k)} · ${fmt(m)} = ?`, kurz(res, k),
            `Mal ${fmt(m)}: das Komma wandert um ${e} Stelle${e > 1 ? 'n' : ''} nach rechts.<br>${dez(a, k)} · ${fmt(m)} = ${kurz(res, k)}`, L);
        }
        const a = ri(101, 999), b = ri(2, 9);
        return Z(`${dez(a, 2)} · ${b} = ?`, dez(a * b, 2), KOMMAREGEL(a, 2, b, 0, a * b), L);
      }
      if (Math.random() < 0.7) {
        const a = ri(11, 99), b = ri(11, 99);
        return Z(`${dez(a, 1)} · ${dez(b, 1)} = ?`, dez(a * b, 2), KOMMAREGEL(a, 1, b, 1, a * b), L);
      }
      const a = ri(11, 99), b = ri(11, 99);
      return Z(`${dez(a, 1)} · ${dez(b, 2)} = ?`, dez(a * b, 3), KOMMAREGEL(a, 1, b, 2, a * b), L);
    },
  });

  /* ============================================================
     8 Dividieren
     ============================================================ */
  THEMEN.push({
    id: 'dez-geteilt',
    gruppe: G,
    klasse: 6,
    icon: '➗',
    titel: 'Dividieren',
    kurz: 'Geteilt durch ganze Zahl, 10, 100, Dezimalzahl',
    hilfe: `
      <p><b>Durch eine ganze Zahl:</b> Teile wie bei ganzen Zahlen. Sobald du das Komma im Teilen <b>überschreitest</b>,
      setzt du im Ergebnis ein Komma.<br>7,2 : 2 = 3,6</p>
      <p><b>Durch 10, 100, 1 000:</b> Das Komma wandert nach links.<br>34,5 : 10 = 3,45</p>
      <p><b>Durch eine Dezimalzahl:</b> Verschiebe bei <b>beiden</b> Zahlen das Komma gleich weit nach rechts,
      bis du durch eine ganze Zahl teilst.<br>4,5 : 0,5 = 45 : 5 = 9</p>
      <p><b>Ganze Zahl durch ganze Zahl:</b> Hänge nach dem Komma Nullen an: 9 : 4 = 9,00 : 4 = 2,25.</p>`,
    aufgabe(s) {
      const L = { label: 'Ergebnis:' };
      if (s === 1) {
        if (Math.random() < 0.5) {
          const q = ri(11, 99), d = ri(2, 9);
          return Z(`${dez(q * d, 1)} : ${d} = ?`, dez(q, 1),
            `Probe: ${dez(q, 1)} · ${d} = ${dez(q * d, 1)}<br>Ergebnis: ${dez(q, 1)}`, L);
        }
        const k = ri(1, 2);
        const a = k === 1 ? ri(11, 999) : ri(101, 999);
        const e = ri(1, 3);
        return Z(`${dez(a, k)} : ${fmt(P10(e))} = ?`, dez(a, k + e),
          `Geteilt durch ${fmt(P10(e))}: das Komma wandert um ${e} Stelle${e > 1 ? 'n' : ''} nach links.<br>${dez(a, k)} : ${fmt(P10(e))} = ${dez(a, k + e)}`, L);
      }
      if (s === 2) {
        if (Math.random() < 0.55) {
          const q = ri(101, 999), d = ri(2, 9);
          return Z(`${dez(q * d, 2)} : ${d} = ?`, dez(q, 2),
            `Probe: ${dez(q, 2)} · ${d} = ${dez(q * d, 2)}<br>Ergebnis: ${dez(q, 2)}`, L);
        }
        const d = pick([2, 4, 5, 8]);
        let n;
        do { n = ri(3, 60); } while (n % d === 0);
        const res = (n * 1000) / d;
        return Z(`${n} : ${d} = ?`, kurz(res, 3),
          `${n} = ${n},000. Teile Schritt für Schritt: ${n} : ${d} = ${kurz(res, 3)}<br>Probe: ${kurz(res, 3)} · ${d} = ${n}`, L);
      }
      const r = Math.random();
      if (r < 0.45) {
        const q = ri(2, 30), d = ri(2, 9);
        return Z(`${dez(q * d, 1)} : ${dez(d, 1)} = ?`, q,
          `Verschiebe bei beiden Zahlen das Komma um 1 Stelle nach rechts:<br>${dez(q * d, 1)} : ${dez(d, 1)} = ${q * d} : ${d} = ${q}`, L);
      }
      if (r < 0.7) {
        const q = ri(11, 99), d = ri(2, 9);
        return Z(`${dez(q * d, 2)} : ${dez(d, 1)} = ?`, dez(q, 1),
          `Verschiebe bei beiden Zahlen das Komma um 1 Stelle nach rechts:<br>${dez(q * d, 2)} : ${dez(d, 1)} = ${dez(q * d, 1)} : ${d} = ${dez(q, 1)}`, L);
      }
      const q = ri(101, 999), d = ri(6, 12);
      return Z(`${dez(q * d, 2)} : ${d} = ?`, dez(q, 2),
        `Probe: ${dez(q, 2)} · ${d} = ${dez(q * d, 2)}<br>Ergebnis: ${dez(q, 2)}`, L);
    },
  });
})();
