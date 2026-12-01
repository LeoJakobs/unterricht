/* ============================================================
   themen-klasse6.js – weitere Oberthemen für Klasse 6
   ============================================================ */
(function () {
  'use strict';
  const { ri, pick, shuffle, gcd, fmt, br, Z, F, B, W } = window.TH;
  const G = window.TH.G;
  const T = window.THEMEN, GR = window.GRUPPEN;
  const H = (frage, loesung) => ({ typ: 'heft', frage, loesung });
  const add = (t) => T.push(Object.assign({ klasse: 6 }, t));
  const kgv = (a, b) => (a * b) / gcd(a, b);
  const teiler = (n) => { const r = []; for (let i = 1; i <= n; i++) if (n % i === 0) r.push(i); return r; };
  const istPrim = (n) => n > 1 && teiler(n).length === 2;

  GR.push(
    { id: 'winkel', ord: 4, klasse: 6, icon: '📐', titel: 'Winkel', kurz: 'Arten, messen, berechnen, zeichnen' },
    { id: 'koerper', ord: 5, klasse: 6, icon: '🧊', titel: 'Körper', kurz: 'Eigenschaften, Oberfläche, Volumen' },
    { id: 'zuordnung', ord: 6, klasse: 6, icon: '⚖️', titel: 'Zuordnungen und negative Zahlen', kurz: 'Dreisatz, Tabellen, Zahlenstrahl' },
    { id: 'daten6', ord: 7, klasse: 6, icon: '📊', titel: 'Daten und Statistik', kurz: 'Mittelwert, Häufigkeiten, Diagramme' }
  );

  /* ============ TEILBARKEIT (Ergänzung) ============ */
  add({
    id: 'teiler-vielfache', gruppe: 'teilbarkeit', icon: '🧮', titel: 'Teiler und Vielfache',
    kurz: 'Alle Teiler finden, Vielfache bilden',
    hilfe: `<p><b>Teiler</b> von 12: Zahlen, die ohne Rest in 12 passen: 1, 2, 3, 4, 6, 12.</p>
      <p>Suche <b>Teilerpaare</b>: 1 · 12, 2 · 6, 3 · 4. So vergisst du keinen Teiler.</p>
      <p><b>Vielfache</b> von 7: 7, 14, 21, 28 … (die Reihe des Einmaleins).</p>
      <p>Jede Zahl hat die Teiler 1 und sich selbst.</p>`,
    aufgabe(s) {
      if (s === 1) {
        if (Math.random() < 0.5) { const a = ri(2, 12), k = ri(2, 10); return Z(`Nenne das <b>${k}.</b> Vielfache von <b>${a}</b>.`, a * k, `${k} · ${a} = ${a * k}`, { label: 'Zahl:' }); }
        const n = pick([6, 8, 9, 10, 12, 15, 16, 18, 20]);
        return Z(`Wie viele Teiler hat die Zahl <b>${n}</b>?`, teiler(n).length, `Teiler von ${n}: ${teiler(n).join(', ')} – das sind ${teiler(n).length}.`, { label: 'Anzahl:' });
      }
      if (s === 2) {
        const n = pick([24, 28, 30, 32, 36, 40, 42, 45, 48]);
        if (Math.random() < 0.5) return Z(`Wie viele Teiler hat die Zahl <b>${n}</b>?`, teiler(n).length, `Teilerpaare finden. Teiler: ${teiler(n).join(', ')} – das sind ${teiler(n).length}.`, { label: 'Anzahl:' });
        const t = teiler(n), x = pick(t);
        const falsch = []; for (let i = 2; i < n && falsch.length < 3; i++) if (n % i !== 0) falsch.push(i);
        const opts = shuffle([...falsch.sort(() => Math.random() - 0.5).slice(0, 3), pick(t.filter((v) => v > 1 && v < n))]);
        const r = opts.find((v) => n % v === 0);
        return W(`Welche Zahl ist ein Teiler von <b>${n}</b>?`, opts.map(String), String(r), `${n} : ${r} = ${n / r} ohne Rest.`);
      }
      const n = ri(30, 99), k = ri(3, 9);
      if (Math.random() < 0.5) return Z(`Wie viele Vielfache von <b>${k}</b> gibt es zwischen 0 und ${n} (ohne 0)?`, Math.floor(n / k), `${n} : ${k} = ${Math.floor(n / k)} Rest ${n % k}. Es gibt ${Math.floor(n / k)} Vielfache.`, { label: 'Anzahl:' });
      const a = pick([4, 6, 8, 9, 12]);
      return Z(`Was ist das <b>kleinste Vielfache</b> von ${a}, das größer als ${n * 2} ist?`, (Math.floor((n * 2) / a) + 1) * a, `${n * 2} : ${a} = ${Math.floor((n * 2) / a)} Rest ${(n * 2) % a}. Also ${Math.floor((n * 2) / a) + 1} · ${a} = ${(Math.floor((n * 2) / a) + 1) * a}`, { label: 'Zahl:' });
    },
  });

  add({
    id: 'primzahlen', gruppe: 'teilbarkeit', icon: '⭐', titel: 'Primzahlen und Primfaktoren',
    kurz: 'Primzahl erkennen, in Primfaktoren zerlegen',
    hilfe: `<p>Eine <b>Primzahl</b> hat genau zwei Teiler: 1 und sich selbst.<br>
      Primzahlen bis 50: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47.</p>
      <p>Die 1 ist <b>keine</b> Primzahl. Die 2 ist die einzige gerade Primzahl.</p>
      <p><b>Primfaktorzerlegung:</b> Teile immer wieder durch die kleinste Primzahl.<br>
      36 = 2 · 2 · 3 · 3</p>`,
    aufgabe(s) {
      if (s === 1) {
        const n = ri(2, 40);
        return W(`Ist <b>${n}</b> eine Primzahl?`, ['Ja', 'Nein'], istPrim(n) ? 'Ja' : 'Nein', istPrim(n) ? `${n} hat nur die Teiler 1 und ${n}.` : `${n} hat die Teiler ${teiler(n).join(', ')}.`);
      }
      if (s === 2) {
        const ps = [11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];
        const p = pick(ps), nicht = [];
        while (nicht.length < 3) { const x = ri(20, 99); if (!istPrim(x) && !nicht.includes(x)) nicht.push(x); }
        return W(`Welche Zahl ist eine <b>Primzahl</b>?`, shuffle([p, ...nicht].map(String)), String(p), `${p} hat nur die Teiler 1 und ${p}.`);
      }
      const ps = [2, 3, 5, 7], f = [ri(0, 2), ri(0, 2), ri(0, 1), 0].map((x, i) => x), l = [];
      const faktoren = []; for (let i = 0; i < ri(3, 4); i++) faktoren.push(pick([2, 2, 3, 3, 5, 7]));
      faktoren.sort((a, b) => a - b);
      const n = faktoren.reduce((x, y) => x * y, 1);
      const anzahl = faktoren.length;
      return Z(`Zerlege <b>${n}</b> in Primfaktoren. Wie viele Primfaktoren sind es (mit Wiederholung)?`, anzahl, `${n} = ${faktoren.join(' · ')} – das sind ${anzahl} Faktoren.`, { label: 'Anzahl:' });
    },
  });

  add({
    id: 'ggt-kgv', gruppe: 'teilbarkeit', icon: '🔗', titel: 'ggT und kgV',
    kurz: 'Größter gemeinsamer Teiler, kleinstes gemeinsames Vielfaches',
    hilfe: `<p><b>ggT</b> = größter gemeinsamer Teiler. Schreibe die Teiler beider Zahlen auf, die größte gemeinsame Zahl ist der ggT.<br>
      ggT(12, 18) = 6.</p>
      <p><b>kgV</b> = kleinstes gemeinsames Vielfaches. Schreibe die Vielfachen beider Zahlen auf, die erste gemeinsame ist das kgV.<br>
      kgV(4, 6) = 12.</p>
      <p>Den ggT brauchst du zum <b>Kürzen</b>, das kgV zum <b>gleichnamig machen</b> (Hauptnenner).</p>`,
    aufgabe(s) {
      let a, b;
      const paar = () => { do { a = ri(s === 1 ? 4 : 8, s === 1 ? 18 : s === 2 ? 40 : 72); b = ri(s === 1 ? 4 : 8, s === 1 ? 18 : s === 2 ? 40 : 72); } while (a === b); };
      paar();
      if (Math.random() < 0.5) {
        return Z(`Bestimme den <b>ggT</b> von ${a} und ${b}.`, gcd(a, b), `Teiler von ${a}: ${teiler(a).join(', ')}.<br>Teiler von ${b}: ${teiler(b).join(', ')}.<br>ggT = ${gcd(a, b)}`, { label: `ggT(${a}, ${b}) =` });
      }
      if (s === 1) { a = pick([2, 3, 4, 5, 6]); b = pick([3, 4, 5, 6, 8].filter((x) => x !== a)); }
      return Z(`Bestimme das <b>kgV</b> von ${a} und ${b}.`, kgv(a, b), `Vielfache von ${a}: ${[1, 2, 3, 4, 5, 6].map((k) => k * a).join(', ')} …<br>Vielfache von ${b}: ${[1, 2, 3, 4, 5, 6].map((k) => k * b).join(', ')} …<br>kgV = ${kgv(a, b)}`, { label: `kgV(${a}, ${b}) =` });
    },
  });

  /* ============ BRÜCHE (Ergänzung) ============ */
  add({
    id: 'bruch-vergleichen', gruppe: 'brueche', icon: '⚖️', titel: 'Brüche vergleichen und ordnen',
    kurz: 'Größer, kleiner, am Zahlenstrahl',
    hilfe: `<p><b>Gleicher Nenner:</b> Der Bruch mit dem größeren Zähler ist größer. ${br(5, 8)} &gt; ${br(3, 8)}.</p>
      <p><b>Gleicher Zähler:</b> Der Bruch mit dem kleineren Nenner ist größer (größere Stücke). ${br(1, 3)} &gt; ${br(1, 5)}.</p>
      <p><b>Verschiedene Nenner:</b> Mache die Brüche gleichnamig (erweitern), dann vergleichen.<br>
      ${br(2, 3)} und ${br(3, 4)}: ${br(8, 12)} &lt; ${br(9, 12)}</p>`,
    aufgabe(s) {
      if (s === 1) {
        const q = ri(3, 12), p1 = ri(1, q - 1); let p2; do { p2 = ri(1, q - 1); } while (p2 === p1);
        const z = p1 < p2 ? '<' : '>';
        return W(`Setze das richtige Zeichen:<br><b>${br(p1, q)} &nbsp;○&nbsp; ${br(p2, q)}</b>`, ['<', '=', '>'], z, `Gleicher Nenner: Der Zähler entscheidet. ${p1} ${z} ${p2}`);
      }
      if (s === 2) {
        const q = pick([2, 3, 4, 5, 6, 8, 10]), m = pick([2, 3, 4]);
        const p1 = ri(1, q - 1), p2 = ri(1, q * m - 1);
        if (p1 * m === p2) return this.aufgabe(s);
        const z = p1 * m < p2 ? '<' : '>';
        return W(`Setze das richtige Zeichen:<br><b>${br(p1, q)} &nbsp;○&nbsp; ${br(p2, q * m)}</b>`, ['<', '=', '>'], z,
          `Erweitere ${br(p1, q)} mit ${m}: ${br(p1 * m, q * m)}. Vergleiche ${br(p1 * m, q * m)} und ${br(p2, q * m)}.`);
      }
      const q = pick([3, 4, 5, 6]), r = pick([2, 3, 4, 5, 7].filter((x) => x !== q));
      const p1 = ri(1, q - 1), p2 = ri(1, r - 1);
      if (p1 * r === p2 * q) return this.aufgabe(s);
      const z = p1 * r < p2 * q ? '<' : '>';
      return W(`Setze das richtige Zeichen:<br><b>${br(p1, q)} &nbsp;○&nbsp; ${br(p2, r)}</b>`, ['<', '=', '>'], z,
        `Hauptnenner ${q * r}: ${br(p1 * r, q * r)} und ${br(p2 * q, q * r)}. ${p1 * r} ${z} ${p2 * q}`);
    },
  });

  add({
    id: 'bruch-addsub', gruppe: 'brueche', icon: '➕', titel: 'Brüche addieren und subtrahieren',
    kurz: 'Gleichnamig und ungleichnamig',
    hilfe: `<p><b>Gleiche Nenner:</b> Zähler addieren, Nenner bleibt. ${br(2, 7)} + ${br(3, 7)} = ${br(5, 7)}</p>
      <p><b>Verschiedene Nenner:</b> 1. Hauptnenner suchen (kgV). 2. Beide Brüche erweitern. 3. Rechnen. 4. Wenn möglich kürzen.<br>
      ${br(1, 2)} + ${br(1, 3)} = ${br(3, 6)} + ${br(2, 6)} = ${br(5, 6)}</p>`,
    aufgabe(s) {
      let q, p1, p2, plus = Math.random() < 0.5;
      if (s === 1) {
        q = ri(3, 12); p1 = ri(1, q - 2); p2 = ri(1, q - 1 - p1);
        if (!plus) { const m = Math.max(p1, p2) + 1, k = Math.min(p1, p2); p1 = Math.max(m, k + 1); p2 = k; if (p1 >= q) { p1 = q - 1; } if (p2 >= p1) p2 = p1 - 1; if (p2 < 1) { p2 = 1; p1 = 2; q = Math.max(q, 3); } }
        const e = plus ? p1 + p2 : p1 - p2;
        const g = gcd(e, q);
        return B(`${br(p1, q)} ${plus ? '+' : '−'} ${br(p2, q)} = ? <span class="klein">(so weit wie möglich kürzen)</span>`, e / g, q / g,
          `${p1} ${plus ? '+' : '−'} ${p2} = ${e}: ${br(e, q)}${g > 1 ? ` = ${br(e / g, q / g)}` : ''}`);
      }
      let n1, n2;
      if (s === 2) { n1 = pick([2, 3, 4, 5]); n2 = n1 * pick([2, 3]); } else { do { n1 = pick([3, 4, 5, 6, 8]); n2 = pick([2, 3, 4, 5, 6, 9, 10]); } while (n1 === n2); }
      const h = kgv(n1, n2);
      p1 = ri(1, n1 - 1); p2 = ri(1, n2 - 1);
      let a = p1 * (h / n1), b = p2 * (h / n2);
      if (!plus && a <= b) { const t = a; a = b; b = t; const tp = p1; p1 = p2; p2 = tp; const tn = n1; n1 = n2; n2 = tn; }
      if (!plus && a === b) return this.aufgabe(s);
      const e = plus ? a + b : a - b, g = gcd(e, h);
      return B(`${br(p1, n1)} ${plus ? '+' : '−'} ${br(p2, n2)} = ? <span class="klein">(so weit wie möglich kürzen)</span>`, e / g, h / g,
        `Hauptnenner ${h}: ${br(a, h)} ${plus ? '+' : '−'} ${br(b, h)} = ${br(e, h)}${g > 1 ? ` = ${br(e / g, h / g)}` : ''}`);
    },
  });

  add({
    id: 'gemischte-zahlen', gruppe: 'brueche', icon: '🥧', titel: 'Gemischte Zahlen',
    kurz: 'Umwandeln zwischen Bruch und gemischter Zahl',
    hilfe: `<p>Eine <b>gemischte Zahl</b> hat ein Ganzes und einen Bruch: 2 ${br(1, 3)}.</p>
      <p><b>In unechten Bruch:</b> Ganze · Nenner + Zähler. 2 ${br(1, 3)} = ${br(7, 3)} (2 · 3 + 1 = 7)</p>
      <p><b>In gemischte Zahl:</b> Zähler : Nenner = Ganze, der Rest ist der neue Zähler. ${br(7, 3)}: 7 : 3 = 2 Rest 1 → 2 ${br(1, 3)}</p>`,
    aufgabe(s) {
      const q = ri(2, s === 1 ? 6 : 12), g = ri(1, s === 3 ? 9 : 4), p = ri(1, q - 1);
      if (gcd(p, q) !== 1 && s < 3) return this.aufgabe(s);
      if (s < 3 && Math.random() < 0.5) {
        return B(`Schreibe als unechten Bruch:<br><b>${g} ${br(p, q)}</b>`, g * q + p, q, `${g} · ${q} + ${p} = ${g * q + p}: ${br(g * q + p, q)}`);
      }
      if (s < 3) {
        return F(`Schreibe als gemischte Zahl:<br><b>${br(g * q + p, q)}</b>`,
          [{ label: 'Ganze', antwort: String(g) }, { label: 'Zähler', antwort: String(p) }, { label: 'Nenner', antwort: String(q) }],
          `${g * q + p} : ${q} = ${g} Rest ${p} → ${g} ${br(p, q)}`);
      }
      const q2 = pick([3, 4, 5, 6, 8]), p2 = ri(1, q2 - 1), p3 = ri(1, q2 - 1), g2 = ri(1, 5), g3 = ri(1, 4);
      const sum = p2 + p3, ganz = g2 + g3 + Math.floor(sum / q2), rest = sum % q2;
      if (rest === 0 || gcd(rest, q2) !== 1) return this.aufgabe(s);
      return F(`${g2} ${br(p2, q2)} + ${g3} ${br(p3, q2)} = ? <span class="klein">(als gemischte Zahl)</span>`,
        [{ label: 'Ganze', antwort: String(ganz) }, { label: 'Zähler', antwort: String(rest) }, { label: 'Nenner', antwort: String(q2) }],
        `Ganze: ${g2} + ${g3} = ${g2 + g3}. Brüche: ${br(p2, q2)} + ${br(p3, q2)} = ${br(sum, q2)}${sum >= q2 ? ` = 1 ${br(rest, q2)}` : ''}.<br>Zusammen: ${ganz} ${br(rest, q2)}`);
    },
  });

  /* ============ WINKEL ============ */
  const ART = (a) => (a < 90 ? 'spitzer Winkel' : a === 90 ? 'rechter Winkel' : a < 180 ? 'stumpfer Winkel' : a === 180 ? 'gestreckter Winkel' : a < 360 ? 'überstumpfer Winkel' : 'Vollwinkel');
  add({
    id: 'winkelarten', gruppe: 'winkel', icon: '🔺', titel: 'Winkelarten',
    kurz: 'spitz, recht, stumpf, gestreckt, überstumpf',
    hilfe: `<p><b>spitz:</b> kleiner als 90° &nbsp;|&nbsp; <b>rechter Winkel:</b> genau 90°<br>
      <b>stumpf:</b> zwischen 90° und 180° &nbsp;|&nbsp; <b>gestreckt:</b> genau 180°<br>
      <b>überstumpf:</b> zwischen 180° und 360° &nbsp;|&nbsp; <b>Vollwinkel:</b> 360°</p>`,
    aufgabe(s) {
      const arten = ['spitzer Winkel', 'rechter Winkel', 'stumpfer Winkel', 'gestreckter Winkel', 'überstumpfer Winkel'];
      if (s === 1) {
        const w = pick([30, 45, 60, 90, 90, 120, 135, 150, 200, 250, 300, 180]);
        const o = ['spitzer Winkel', 'rechter Winkel', 'stumpfer Winkel', 'überstumpfer Winkel'];
        const art = ART(w);
        return W(`Welche Art von Winkel ist das?${G.winkelArt(w, ri(0, 3) * 30)}`, shuffle(art === 'gestreckter Winkel' ? [...o.slice(0, 3), art] : o), art, `Der Winkel hat ${w}°: ${art}.`);
      }
      const w = s === 2 ? ri(5, 355) : ri(1, 359);
      if (w === 90 || w === 180) return this.aufgabe(s);
      return W(`Welche Art von Winkel ist <b>${w}°</b>?`, shuffle(arten.filter((x) => x !== 'gestreckter Winkel' && x !== 'rechter Winkel').concat(s === 3 ? [] : ['rechter Winkel'])), ART(w), `${w}° ist ${ART(w)}.`);
    },
  });

  add({
    id: 'winkel-messen', gruppe: 'winkel', icon: '📏', titel: 'Winkel messen',
    kurz: 'Am Geodreieck ablesen (±2° erlaubt)',
    hilfe: `<p>Lege den Scheitel (Spitze) genau auf die Null-Marke in der Mitte. Ein Schenkel liegt auf der Null-Linie.</p>
      <p><b>Wichtig:</b> Es gibt zwei Skalen. Starte an der Skala, bei der der erste Schenkel auf <b>0°</b> zeigt.</p>
      <p>Ist der Winkel spitz, muss die Zahl kleiner als 90 sein. Ist er stumpf, größer als 90. So erkennst du Fehler.</p>`,
    aufgabe(s) {
      const w = s === 1 ? ri(2, 17) * 5 : ri(10, 170);
      const o = { skala: s === 1 ? 'rechts' : s === 2 ? 'beide' : 'beide', spiegel: s === 3 && Math.random() < 0.5 };
      const a = Z(`Wie groß ist der Winkel (der orangefarbene Schenkel)? Lies am Geodreieck ab.${G.winkel(w, o)}`, w, `Der Winkel ist ${w}° (${ART(w)}).`, { einheit: '°', label: 'Winkel:' });
      a.toleranz = s === 1 ? 0 : 2;
      return a;
    },
  });

  add({
    id: 'winkel-berechnen', gruppe: 'winkel', icon: '🧮', titel: 'Winkel berechnen',
    kurz: 'Nebenwinkel, Scheitelwinkel, Dreiecke',
    hilfe: `<p><b>Nebenwinkel</b> ergeben zusammen 180°. &nbsp; <b>Scheitelwinkel</b> sind gleich groß.</p>
      <p>Im <b>Dreieck</b> ist die Summe der Winkel immer <b>180°</b>.<br>Im <b>Viereck</b> ist die Summe 360°.</p>
      <p>Um einen Punkt herum: 360°.</p>`,
    aufgabe(s) {
      if (s === 1) {
        const a = ri(2, 17) * 10;
        if (Math.random() < 0.5) return Z(`Zwei Winkel liegen nebeneinander auf einer Geraden (<b>Nebenwinkel</b>). Ein Winkel ist ${a}°. Wie groß ist der andere?`, 180 - a, `180° − ${a}° = ${180 - a}°`, { einheit: '°' });
        return Z(`Zwei Geraden schneiden sich. Ein Winkel beträgt ${a}°. Wie groß ist der <b>Scheitelwinkel</b>?`, a, `Scheitelwinkel sind gleich groß: ${a}°`, { einheit: '°' });
      }
      if (s === 2) {
        const a = ri(3, 12) * 5, b = ri(3, 12) * 5;
        return Z(`Ein Dreieck hat die Winkel α = ${a}° und β = ${b}°. Wie groß ist γ?`, 180 - a - b, `180° − ${a}° − ${b}° = ${180 - a - b}°`, { einheit: '°', label: 'γ =' });
      }
      if (Math.random() < 0.5) {
        const a = ri(8, 17) * 5, b = ri(8, 17) * 5, c = ri(6, 15) * 5;
        return Z(`Ein Viereck hat die Winkel ${a}°, ${b}° und ${c}°. Wie groß ist der vierte Winkel?`, 360 - a - b - c, `360° − ${a}° − ${b}° − ${c}° = ${360 - a - b - c}°`, { einheit: '°' });
      }
      const a = ri(4, 14) * 5;
      return Z(`Ein gleichschenkliges Dreieck hat an der Spitze einen Winkel von ${a * 2}°. Wie groß sind die beiden gleichen Basiswinkel (je einer)?`, (180 - a * 2) / 2, `(180° − ${a * 2}°) : 2 = ${(180 - a * 2) / 2}°`, { einheit: '°' });
    },
  });

  add({
    id: 'winkel-zeichnen', gruppe: 'winkel', icon: '✏️', titel: 'Winkel zeichnen',
    kurz: 'Mit dem Geodreieck (nur im Heft)', nurHeft: true,
    hilfe: `<p>1. Zeichne einen Schenkel (Strahl) mit dem Lineal.<br>2. Lege das Geodreieck mit der Null-Marke auf den Scheitel.<br>
      3. Markiere die gewünschte Gradzahl, an der richtigen Skala.<br>4. Verbinde den Scheitel mit der Markierung.</p>`,
    aufgabe(s) {
      const w = s === 1 ? pick([30, 45, 60, 90, 120]) : s === 2 ? ri(2, 17) * 10 + pick([0, 5]) : pick([200, 220, 250, 280, 300]);
      return H(`Zeichne einen Winkel von <b>${w}°</b> und beschrifte ihn. Um welche Art von Winkel handelt es sich?`,
        `Es ist ein ${ART(w)}.${w > 180 ? '<br>Tipp: Zeichne 360° − ' + w + '° = ' + (360 - w) + '° und markiere den anderen Bogen.' : ''}`);
    },
  });

  /* ============ KÖRPER ============ */
  const KOERPER = [
    ['Würfel', 6, 12, 8], ['Quader', 6, 12, 8], ['Dreiseitiges Prisma', 5, 9, 6], ['Vierseitige Pyramide', 5, 8, 5], ['Zylinder', 3, 2, 0], ['Kegel', 2, 1, 1], ['Kugel', 1, 0, 0],
  ];
  add({
    id: 'koerper-eigenschaften', gruppe: 'koerper', icon: '🔷', titel: 'Körper und ihre Eigenschaften',
    kurz: 'Flächen, Kanten, Ecken',
    hilfe: `<p>Ein <b>Quader</b> hat 6 Flächen, 12 Kanten und 8 Ecken. Der <b>Würfel</b> auch: alle Kanten sind gleich lang.</p>
      <p><b>Zylinder:</b> 2 Kreise und eine gebogene Fläche, keine Ecken.<br><b>Kegel:</b> 1 Kreis, 1 Spitze. <b>Kugel:</b> keine Kanten, keine Ecken.</p>
      <p><b>Dreiseitiges Prisma:</b> 5 Flächen, 9 Kanten, 6 Ecken. <b>Vierseitige Pyramide:</b> 5 Flächen, 8 Kanten, 5 Ecken.</p>`,
    aufgabe(s) {
      const pool = s === 1 ? KOERPER.slice(0, 2) : s === 2 ? KOERPER.slice(0, 4) : KOERPER.slice(0, 4);
      const k = pick(pool), was = pick([['Flächen', 1], ['Kanten', 2], ['Ecken', 3]]);
      if (s === 3 && Math.random() < 0.5) {
        const o = ['Würfel', 'Quader', 'Dreiseitiges Prisma', 'Vierseitige Pyramide', 'Zylinder'];
        const t = KOERPER.filter((x) => x[1] === 5)[ri(0, 1)];
        return W(`Welcher Körper hat 5 Flächen, ${t[2]} Kanten und ${t[3]} Ecken?`, shuffle(o), t[0], `${t[0]}: 5 Flächen, ${t[2]} Kanten, ${t[3]} Ecken.`);
      }
      return Z(`Wie viele <b>${was[0]}</b> hat ein <b>${k[0]}</b>?`, k[was[1]], `${k[0]}: ${k[1]} Flächen, ${k[2]} Kanten, ${k[3]} Ecken.`, { label: 'Anzahl:' });
    },
  });

  add({
    id: 'oberflaeche', gruppe: 'koerper', icon: '🎁', titel: 'Oberfläche von Quader und Würfel',
    kurz: 'Alle Seitenflächen zusammen',
    hilfe: `<p><b>Würfel:</b> O = 6 · a · a</p>
      <p><b>Quader:</b> O = 2 · (a · b + a · c + b · c)<br>Es gibt je zwei gleiche Flächen: oben/unten, vorne/hinten, links/rechts.</p>`,
    aufgabe(s) {
      if (s === 1) {
        const a = ri(2, 10);
        return Z(`Ein Würfel hat die Kantenlänge ${a} cm. Wie groß ist die Oberfläche?`, 6 * a * a, `Eine Fläche: ${a} · ${a} = ${a * a} cm². Sechs Flächen: 6 · ${a * a} = ${6 * a * a} cm²`, { einheit: 'cm²', label: 'O =' });
      }
      const a = ri(2, s === 2 ? 8 : 15), b = ri(2, s === 2 ? 8 : 12), c = ri(2, s === 2 ? 8 : 10);
      const bild = G.quader(a, b, c, { la: a + ' cm', lb: b + ' cm', lc: c + ' cm' });
      return Z(`Berechne die Oberfläche des Quaders.${bild}`, 2 * (a * b + a * c + b * c), `${a}·${b} = ${a * b}, ${a}·${c} = ${a * c}, ${b}·${c} = ${b * c}.<br>O = 2 · (${a * b} + ${a * c} + ${b * c}) = ${2 * (a * b + a * c + b * c)} cm²`, { einheit: 'cm²', label: 'O =' });
    },
  });

  add({
    id: 'volumen', gruppe: 'koerper', icon: '📦', titel: 'Volumen von Quader und Würfel',
    kurz: 'Wie viel passt hinein?',
    hilfe: `<p><b>Quader:</b> V = a · b · c &nbsp;(Länge · Breite · Höhe)<br><b>Würfel:</b> V = a · a · a</p>
      <p>Die Einheit ist <b>Kubik</b>-Einheit: cm³, m³ …</p>
      <p>Wenn eine Kante fehlt: c = V : (a · b).</p>`,
    aufgabe(s) {
      if (s === 1) {
        const a = ri(2, 6);
        if (Math.random() < 0.4) return Z(`Ein Würfel hat die Kantenlänge ${a} cm. Wie groß ist das Volumen?`, a * a * a, `V = ${a} · ${a} · ${a} = ${a * a * a} cm³`, { einheit: 'cm³', label: 'V =' });
        const b = ri(2, 8), c = ri(2, 6);
        return Z(`Berechne das Volumen des Quaders.${G.quader(a, b, c, { la: a + ' cm', lb: b + ' cm', lc: c + ' cm' })}`, a * b * c, `V = ${a} · ${b} · ${c} = ${a * b * c} cm³`, { einheit: 'cm³', label: 'V =' });
      }
      if (s === 2) {
        const a = ri(5, 20), b = ri(4, 15), c = ri(3, 12);
        return Z(`Ein Aquarium ist ${a} dm lang, ${b} dm breit und ${c} dm hoch. Wie groß ist sein Volumen?`, a * b * c, `V = ${a} · ${b} · ${c} = ${fmt(a * b * c)} dm³`, { einheit: 'dm³', label: 'V =' });
      }
      const a = ri(3, 12), b = ri(3, 10), c = ri(2, 9);
      return Z(`Ein Quader hat das Volumen ${fmt(a * b * c)} cm³. Länge ${a} cm, Breite ${b} cm. Wie hoch ist er?`, c, `c = ${fmt(a * b * c)} : (${a} · ${b}) = ${fmt(a * b * c)} : ${a * b} = ${c} cm`, { einheit: 'cm', label: 'Höhe:' });
    },
  });

  add({
    id: 'volumeneinheiten', gruppe: 'koerper', icon: '🧪', titel: 'Volumeneinheiten',
    kurz: 'mm³, cm³, dm³, m³, ml, l',
    hilfe: `<p>Bei Volumen ist der Umrechnungsfaktor <b>1 000</b>:<br>1 cm³ = 1 000 mm³ &nbsp;|&nbsp; 1 dm³ = 1 000 cm³ &nbsp;|&nbsp; 1 m³ = 1 000 dm³</p>
      <p><b>Hohlmaße:</b> 1 l = 1 dm³ &nbsp;|&nbsp; 1 ml = 1 cm³ &nbsp;|&nbsp; 1 l = 1 000 ml</p>`,
    aufgabe(s) {
      const n = ri(2, s === 1 ? 9 : 60);
      if (s === 1) { const e = pick([['dm³', 'cm³'], ['m³', 'dm³'], ['cm³', 'mm³']]); return Z(`${n} ${e[0]} = ? ${e[1]}`, n * 1000, `1 ${e[0]} = 1 000 ${e[1]}. ${n} · 1 000 = ${fmt(n * 1000)}`, { einheit: e[1] }); }
      if (s === 2) {
        if (Math.random() < 0.5) return Z(`${n} l = ? dm³`, n, `1 l = 1 dm³`, { einheit: 'dm³' });
        return Z(`${n} ml = ? cm³`, n, `1 ml = 1 cm³`, { einheit: 'cm³' });
      }
      const e = pick([['m³', 'dm³'], ['dm³', 'cm³']]);
      if (Math.random() < 0.5) return Z(`${fmt(n * 1000)} ${e[1]} = ? ${e[0]}`, n, `${fmt(n * 1000)} : 1 000 = ${n}`, { einheit: e[0] });
      return Z(`${n} l = ? ml`, n * 1000, `1 l = 1 000 ml. ${n} · 1 000 = ${fmt(n * 1000)}`, { einheit: 'ml' });
    },
  });

  /* ============ ZUORDNUNGEN & NEGATIVE ZAHLEN ============ */
  const DING = [['Äpfel', 'kg', 'Euro'], ['Hefte', 'Stück', 'Euro'], ['Brötchen', 'Stück', 'Euro'], ['Bonbons', 'Tüten', 'Euro']];
  add({
    id: 'dreisatz', gruppe: 'zuordnung', icon: '🛒', titel: 'Dreisatz und Tabellen',
    kurz: 'Von einem auf viele, proportional',
    hilfe: `<p><b>Dreisatz:</b> 1. Auf <b>eins</b> herunterrechnen (teilen). 2. Auf die gesuchte Menge hochrechnen (malnehmen).</p>
      <table class="hilfe-tab"><tr><td>3 Hefte</td><td>kosten 6 €</td></tr><tr><td>1 Heft</td><td>kostet 6 € : 3 = 2 €</td></tr><tr><td>5 Hefte</td><td>kosten 5 · 2 € = 10 €</td></tr></table>
      <p><b>Proportional:</b> doppelt so viele → doppelt so viel Preis.<br><b>Umgekehrt proportional:</b> doppelt so viele Arbeiter → halb so lange Zeit.</p>`,
    aufgabe(s) {
      const ding = pick(DING);
      if (s === 1) {
        const n = ri(2, 6), pr = ri(2, 9), m = ri(2, 8);
        if (m === n) return this.aufgabe(s);
        return Z(`${n} ${ding[0]} kosten ${n * pr} €. Wie viel kosten ${m} ${ding[0]}?`, m * pr, `1 Stück: ${n * pr} € : ${n} = ${pr} €.<br>${m} Stück: ${m} · ${pr} € = ${m * pr} €`, { einheit: '€' });
      }
      if (s === 2) {
        const n = ri(3, 9), pr = ri(2, 12) * 5 / 5, m = ri(2, 12);
        if (m === n) return this.aufgabe(s);
        return Z(`${n} ${ding[0]} kosten ${fmt(n * pr * 3)} €. Wie viel kosten ${m} ${ding[0]}?`, m * pr * 3, `1 Stück: ${fmt(n * pr * 3)} € : ${n} = ${pr * 3} €.<br>${m} Stück: ${m} · ${pr * 3} € = ${fmt(m * pr * 3)} €`, { einheit: '€' });
      }
      if (Math.random() < 0.5) {
        const p = ri(2, 6) * 2, t = ri(3, 8) * 2, q = pick([p / 2, p * 2, p * 3]);
        return Z(`${p} Arbeiter brauchen ${t} Tage für eine Arbeit. Wie viele Tage brauchen ${q} Arbeiter (gleich schnell)?`, (p * t) / q, `Umgekehrt proportional: ${p} · ${t} = ${p * t} „Arbeitertage“.<br>${p * t} : ${q} = ${(p * t) / q} Tage`, { einheit: 'Tage' });
      }
      const pr = ri(2, 9), n = ri(3, 9), m = ri(10, 25);
      return F(`Ergänze die Tabelle (proportional):<br><table class="hilfe-tab"><tr><td>Stück</td><td>${n}</td><td>${m}</td></tr><tr><td>Preis in €</td><td>${n * pr}</td><td>?</td></tr></table>`,
        [{ label: 'Preis (€)', antwort: String(m * pr) }], `1 Stück kostet ${n * pr} : ${n} = ${pr} €. ${m} Stück: ${m} · ${pr} = ${m * pr} €`);
    },
  });

  add({
    id: 'negative-zahlen', gruppe: 'zuordnung', icon: '🌡️', titel: 'Negative Zahlen',
    kurz: 'Zahlenstrahl, Temperatur, vergleichen, rechnen',
    hilfe: `<p>Links von der Null stehen die <b>negativen</b> Zahlen: −1, −2, −3 …</p>
      <p>Je weiter links, desto <b>kleiner</b>: −8 &lt; −3 &lt; 0 &lt; 4.</p>
      <p><b>Plus eine negative Zahl</b> heißt: du gehst nach links. −3 + 5 = 2 (5 Schritte nach rechts) und 2 − 6 = −4.</p>
      <p>Der <b>Abstand</b> zwischen −4 und 3 ist 7 (4 bis zur Null und 3 weiter).</p>`,
    aufgabe(s) {
      const m = (n) => (n < 0 ? '−' + Math.abs(n) : String(n));
      if (s === 1) {
        if (Math.random() < 0.5) { const t = ri(1, 12); return Z(`Es sind ${t} Grad unter null. Schreibe als Zahl.`, -t, `Unter null = negativ: −${t}`, { label: 'Temperatur:', einheit: '°C' }); }
        let a, b; do { a = ri(-9, 9); b = ri(-9, 9); } while (a === b);
        return W(`Setze das richtige Zeichen:<br><b>${m(a)} &nbsp;○&nbsp; ${m(b)}</b>`, ['<', '=', '>'], a < b ? '<' : '>', `Die Zahl weiter links ist kleiner: ${m(a)} ${a < b ? '<' : '>'} ${m(b)}`);
      }
      if (s === 2) {
        const a = ri(-9, -1), b = ri(2, 12);
        if (Math.random() < 0.5) return Z(`Morgens sind es ${m(a)} °C. Bis mittags steigt die Temperatur um ${b} °C. Wie warm ist es dann?`, a + b, `${m(a)} + ${b} = ${m(a + b)}`, { einheit: '°C' });
        const c = ri(1, 9), d = ri(c + 1, 15);
        return Z(`${c} − ${d} = ?`, c - d, `${c} − ${d}: du gehst ${d} Schritte nach links. Ergebnis: ${m(c - d)}`);
      }
      if (Math.random() < 0.5) { const a = ri(-15, -2), b = ri(2, 15); return Z(`Wie groß ist der <b>Abstand</b> zwischen ${m(a)} und ${m(b)} auf dem Zahlenstrahl?`, b - a, `${Math.abs(a)} bis zur Null und ${b} weiter: ${b - a}`); }
      const a = ri(-9, -1), b = ri(-9, -1), c = ri(5, 15);
      return Z(`${m(a)} + ${c} − ${Math.abs(b)} = ?`, a + c - Math.abs(b), `${m(a)} + ${c} = ${m(a + c)}, dann − ${Math.abs(b)} = ${m(a + c - Math.abs(b))}`);
    },
  });

  (function () {
    const t = T.find((x) => x.id === 'negative-zahlen'), o = t.aufgabe;
    t.aufgabe = function (s) { return Object.assign(o.call(t, s), { minus: true }); };
  })();

  /* ============ DATEN UND STATISTIK ============ */
  add({
    id: 'mittelwert', gruppe: 'daten6', icon: '📈', titel: 'Mittelwert und Median',
    kurz: 'Durchschnitt, mittlerer Wert, Spannweite',
    hilfe: `<p><b>Mittelwert</b> (Durchschnitt): alle Werte addieren, durch die Anzahl teilen.<br>3, 5, 10: (3 + 5 + 10) : 3 = 6</p>
      <p><b>Median:</b> Ordne die Werte der Größe nach, nimm den mittleren. Bei gerader Anzahl: Mittel der beiden mittleren.</p>
      <p><b>Spannweite:</b> größter Wert − kleinster Wert.</p>`,
    aufgabe(s) {
      const n = s === 1 ? 4 : s === 2 ? 5 : 6;
      let w = [], ok = false;
      while (!ok) {
        const m = ri(4, 20);
        w = []; for (let i = 0; i < n - 1; i++) w.push(ri(Math.max(1, m - 6), m + 6));
        const last = m * n - w.reduce((a, b) => a + b, 0);
        if (last >= 1 && last <= 30) { w.push(last); ok = true; }
      }
      w = shuffle(w);
      const mean = w.reduce((a, b) => a + b, 0) / n;
      const sort = [...w].sort((a, b) => a - b);
      const art = s === 1 ? 'mw' : pick(['mw', 'med', 'sp']);
      if (art === 'mw') return Z(`Berechne den <b>Mittelwert</b>:<br>${w.join(', ')}`, mean, `Summe: ${w.join(' + ')} = ${mean * n}.<br>${mean * n} : ${n} = ${mean}`, { label: 'Mittelwert:' });
      if (art === 'sp') return Z(`Bestimme die <b>Spannweite</b>:<br>${w.join(', ')}`, sort[n - 1] - sort[0], `Größter Wert ${sort[n - 1]}, kleinster Wert ${sort[0]}: ${sort[n - 1]} − ${sort[0]} = ${sort[n - 1] - sort[0]}`, { label: 'Spannweite:' });
      const med = n % 2 ? sort[(n - 1) / 2] : (sort[n / 2 - 1] + sort[n / 2]) / 2;
      if (String(med).includes('.')) return Z(`Bestimme die <b>Spannweite</b>:<br>${w.join(', ')}`, sort[n - 1] - sort[0], `${sort[n - 1]} − ${sort[0]} = ${sort[n - 1] - sort[0]}`, { label: 'Spannweite:' });
      return Z(`Bestimme den <b>Median</b>:<br>${w.join(', ')}`, med, `Der Größe nach: ${sort.join(', ')}.<br>Mitte: ${med}`, { label: 'Median:' });
    },
  });

  add({
    id: 'haeufigkeit', gruppe: 'daten6', icon: '🗒️', titel: 'Häufigkeiten',
    kurz: 'Strichliste, absolut, relativ',
    hilfe: `<p><b>Absolute Häufigkeit:</b> Wie oft kommt etwas vor? (Anzahl)</p>
      <p><b>Relative Häufigkeit:</b> Anteil an allen: Anzahl : Gesamtzahl. Meist als Bruch oder Prozent.<br>
      6 von 20 Kindern: ${br(6, 20)} = ${br(3, 10)} = 30 %</p>`,
    aufgabe(s) {
      const nam = pick([['Rot', 'Blau', 'Grün', 'Gelb'], ['Pizza', 'Nudeln', 'Burger', 'Salat'], ['Hund', 'Katze', 'Fisch', 'Hase']]);
      const gesamt = s === 1 ? 20 : pick([20, 25, 40, 50]);
      let a = ri(2, gesamt / 2 - 2), b = ri(2, gesamt / 2 - 2), c = ri(1, 5);
      let d = gesamt - a - b - c;
      if (d < 1) return this.aufgabe(s);
      const v = [a, b, c, d];
      const tab = `<table class="hilfe-tab"><tr>${nam.map((x) => `<th>${x}</th>`).join('')}</tr><tr>${v.map((x) => `<td>${x}</td>`).join('')}</tr></table>`;
      const i = ri(0, 3);
      if (s === 1) return Z(`${gesamt} Kinder wurden befragt.${tab}Wie viele Kinder haben <b>${nam[i]}</b> gewählt?`, v[i], `Aus der Tabelle: ${v[i]}`, { label: 'Anzahl:' });
      if (s === 2) {
        const p = (v[i] * 100) / gesamt;
        if (!Number.isInteger(p)) return this.aufgabe(s);
        return Z(`${gesamt} Kinder wurden befragt.${tab}Wie viel Prozent haben <b>${nam[i]}</b> gewählt?`, p, `${v[i]} von ${gesamt} = ${v[i] * (100 / gesamt)}… Rechne: ${v[i]} · ${100 / gesamt} = ${p}%`, { einheit: '%' });
      }
      const g = gcd(v[i], gesamt);
      return B(`${gesamt} Kinder wurden befragt.${tab}Gib den Anteil für <b>${nam[i]}</b> als Bruch an (gekürzt).`, v[i] / g, gesamt / g, `${br(v[i], gesamt)}${g > 1 ? ` = ${br(v[i] / g, gesamt / g)}` : ''}`);
    },
  });

  add({
    id: 'kreisdiagramm', gruppe: 'daten6', icon: '🥧', titel: 'Kreisdiagramme lesen',
    kurz: 'Anteile ablesen und umrechnen',
    hilfe: `<p>Ein Kreisdiagramm zeigt Anteile am Ganzen. Der ganze Kreis sind 100 % oder 360°.</p>
      <p>${br(1, 2)} = 50 % = 180° &nbsp;|&nbsp; ${br(1, 4)} = 25 % = 90° &nbsp;|&nbsp; ${br(1, 10)} = 10 % = 36°</p>
      <p>Anteil von einer Menge: zuerst Prozent in Bruch, dann wie bei Bruchteilen von Größen.</p>`,
    aufgabe(s) {
      const sets = [[50, 25, 25], [50, 30, 20], [40, 40, 20], [25, 25, 50], [60, 30, 10], [20, 30, 50]];
      const p = pick(sets);
      const nam = pick([['Fußball', 'Tanzen', 'Schwimmen'], ['Bus', 'Fahrrad', 'zu Fuß'], ['Obst', 'Gemüse', 'Süßes']]);
      const bild = G.kreis(p.map((x, i) => ({ w: x * 3.6, name: nam[i], text: x + ' %' })));
      const i = ri(0, 2);
      if (s === 1) return W(`Was ist der <b>größte</b> Anteil?${bild}`, nam, nam[p.indexOf(Math.max(...p))], `Das größte Stück: ${nam[p.indexOf(Math.max(...p))]} mit ${Math.max(...p)} %.`);
      const gesamt = pick([20, 40, 60, 80, 100, 200]);
      if (s === 2) return Z(`${gesamt} Kinder wurden befragt.${bild}Wie viele Kinder gehören zu <b>${nam[i]}</b>?`, (gesamt * p[i]) / 100, `${p[i]} % von ${gesamt}: ${gesamt} : 100 · ${p[i]} = ${(gesamt * p[i]) / 100}`, { label: 'Anzahl:' });
      return Z(`Welchen Winkel hat das Stück <b>${nam[i]}</b> im Kreis (${p[i]} %)?${bild}`, p[i] * 3.6, `Der ganze Kreis hat 360°. ${p[i]} % von 360° = 360° : 100 · ${p[i]} = ${p[i] * 3.6}°`, { einheit: '°' });
    },
  });
})();
