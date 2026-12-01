/* ============================================================
   themen-sach.js – Sachaufgaben (Klasse 5 und 6)
   Stufe 1: ein Rechenschritt (teils: Welche Rechnung passt?)
   Stufe 2: zwei Schritte    Stufe 3: mehrere Schritte + überflüssige Angaben
   ============================================================ */
(function () {
  'use strict';
  const { ri, pick, shuffle, gcd, fmt, dez, br, Z, F, B, W } = window.TH;
  const T = window.THEMEN, GR = window.GRUPPEN;
  const b = (x) => `<b>${x}</b>`;
  const NAMEN = ['Mia', 'Ben', 'Lena', 'Emre', 'Sara', 'Jonas', 'Aylin', 'Noah', 'Lara', 'Tim', 'Zoe', 'Karim'];
  const euro = (c) => dez(c, 2).replace(',00', '') ; // Cent -> "3,50"
  const HELP_ALLG = `<p><b>So gehst du vor:</b></p>
    <ol><li>Lies die Aufgabe zweimal.</li><li>Unterstreiche die wichtigen Zahlen. Manche Angaben brauchst du gar nicht!</li>
    <li>Überlege: Was ist gefragt? Welche Rechnung passt?</li><li>Rechne und schreibe einen <b>Antwortsatz</b> (im Heft).</li>
    <li>Prüfe: Kann das Ergebnis stimmen? (Überschlag)</li></ol>`;
  const add = (t) => T.push(t);

  GR.push(
    { id: 'sach5', ord: 9, klasse: 5, icon: '📖', titel: 'Sachaufgaben', kurz: 'Geld, Längen, Zeit – Textaufgaben lösen' },
    { id: 'sach6', ord: 9, klasse: 6, icon: '📖', titel: 'Sachaufgaben', kurz: 'Brüche, Preise, Flächen, Dreisatz' }
  );

  // "Welche Rechnung passt?" – Stufe 1
  function rechnungWahl(text, richtig, falsch) {
    const o = shuffle([richtig, ...falsch].slice(0, 4));
    return W(text + '<br>Welche Rechnung passt?', o, richtig, `Die passende Rechnung ist: ${richtig}`);
  }

  /* ---------------- Klasse 5 ---------------- */
  add({
    id: 'sach-geld', gruppe: 'sach5', klasse: 5, icon: '💶', titel: 'Geld und Einkaufen', kurz: 'Preise, Wechselgeld, Taschengeld',
    hilfe: HELP_ALLG + `<p>Wechselgeld = bezahlter Betrag − Preis.<br>Gesamtpreis = Anzahl · Einzelpreis.</p>`,
    aufgabe(s) {
      const n = pick(NAMEN);
      if (s === 1) {
        const v = ri(1, 3);
        if (v === 1) { const a = ri(3, 9), p = ri(2, 8); return Z(`${n} kauft ${b(a)} Hefte. Ein Heft kostet ${b(p + ' €')}. Wie viel muss ${n} bezahlen?`, a * p, `${a} · ${p} € = ${a * p} €`, { einheit: '€' }); }
        if (v === 2) { const p = ri(3, 18); return Z(`${n} kauft ein Buch für ${b(p + ' €')} und bezahlt mit einem ${b('20-€-Schein')}. Wie viel Wechselgeld bekommt ${n}?`, 20 - p, `20 € − ${p} € = ${20 - p} €`, { einheit: '€' }); }
        const a = ri(4, 9), p = ri(2, 9); return rechnungWahl(`${n} kauft ${b(a)} Brötchen für je ${b(p + ' €')}.`, `${a} · ${p}`, [`${a} + ${p}`, `${a} − ${p}`, `${a} : ${p}`]);
      }
      if (s === 2) {
        const a = ri(2, 6), p = ri(3, 9), c = ri(2, 5), q = ri(2, 9), g = Math.ceil((a * p + c * q) / 10) * 10 + 10;
        return Z(`${n} kauft ${b(a)} Eis für je ${b(p + ' €')} und ${b(c)} Getränke für je ${b(q + ' €')}. ${n} bezahlt mit ${b(g + ' €')}. Wie viel Wechselgeld bekommt ${n}?`,
          g - a * p - c * q, `Eis: ${a} · ${p} = ${a * p} €. Getränke: ${c} · ${q} = ${c * q} €. Zusammen ${a * p + c * q} €.<br>Wechselgeld: ${g} € − ${a * p + c * q} € = ${g - a * p - c * q} €`, { einheit: '€' });
      }
      const wo = ri(3, 8), tg = ri(4, 12), sp = ri(15, 60), alt = ri(8, 14);
      const ziel = tg * 5 * wo + sp + ri(10, 30);
      return Z(`${n} ist ${b(alt + ' Jahre')} alt und möchte ein Fahrrad für ${b(ziel + ' €')} kaufen. ${n} hat schon ${b(sp + ' €')} gespart und bekommt jede Woche ${b(tg * 5 + ' €')} Taschengeld. Nach wie vielen Wochen reicht das Geld mindestens, wenn ${n} nichts ausgibt?`,
        Math.ceil((ziel - sp) / (tg * 5)), `Fehlt noch: ${ziel} € − ${sp} € = ${ziel - sp} €.<br>${ziel - sp} : ${tg * 5} = ${((ziel - sp) / (tg * 5)).toFixed(1).replace('.', ',')} → aufrunden: ${Math.ceil((ziel - sp) / (tg * 5))} Wochen. (Das Alter brauchst du nicht.)`, { einheit: 'Wochen' });
    },
  });

  add({
    id: 'sach-laenge', gruppe: 'sach5', klasse: 5, icon: '📏', titel: 'Längen und Gewichte', kurz: 'm, km, kg, g',
    hilfe: HELP_ALLG + `<p>1 km = 1 000 m &nbsp;|&nbsp; 1 m = 100 cm &nbsp;|&nbsp; 1 kg = 1 000 g &nbsp;|&nbsp; 1 t = 1 000 kg<br>Rechne erst auf <b>eine</b> Einheit um.</p>`,
    aufgabe(s) {
      const n = pick(NAMEN);
      if (s === 1) {
        if (Math.random() < 0.5) { const a = ri(2, 9), l = ri(2, 9) * 100; return Z(`${n} läuft ${b(a)}-mal eine Runde von ${b(l + ' m')}. Wie weit ist ${n} insgesamt gelaufen?`, a * l, `${a} · ${l} m = ${fmt(a * l)} m`, { einheit: 'm' }); }
        const k = ri(2, 9), g = ri(2, 9) * 100; return Z(`Ein Paket wiegt ${b(k + ' kg')}. ${n} packt noch ${b(g + ' g')} dazu. Wie viel Gramm wiegt es jetzt?`, k * 1000 + g, `${k} kg = ${fmt(k * 1000)} g.<br>${fmt(k * 1000)} g + ${g} g = ${fmt(k * 1000 + g)} g`, { einheit: 'g' });
      }
      if (s === 2) {
        const k = ri(2, 9), m = ri(2, 9) * 100, r = ri(2, 9) * 100;
        return Z(`Der Schulweg von ${n} ist ${b(k + ' km ' + m + ' m')} lang. ${n} ist schon ${b(r + ' m')} gelaufen. Wie viele Meter fehlen noch?`, k * 1000 + m - r, `${k} km ${m} m = ${fmt(k * 1000 + m)} m.<br>${fmt(k * 1000 + m)} m − ${r} m = ${fmt(k * 1000 + m - r)} m`, { einheit: 'm' });
      }
      const sack = ri(3, 8) * 5, anz = ri(4, 12), ber = ri(2, 6) * 10, preis = ri(5, 20);
      return Z(`Ein Lkw darf ${b(1000 + ' kg')} laden. Ein Sack Zement wiegt ${b(sack + ' kg')}. Der Fahrer wiegt ${b(ber + ' kg')} und der Zement kostet ${b(preis + ' €')} pro Sack. Wie viele Säcke passen höchstens auf den Lkw? (Der Fahrer zählt nicht zur Ladung.)`,
        Math.floor(1000 / sack), `1 000 kg : ${sack} kg = ${Math.floor(1000 / sack)} Rest ${1000 % sack}. Es passen ${Math.floor(1000 / sack)} Säcke. (Gewicht des Fahrers und Preis sind überflüssig.)`, { einheit: 'Säcke' });
    },
  });

  add({
    id: 'sach-zeit', gruppe: 'sach5', klasse: 5, icon: '⏰', titel: 'Zeit und Fahrpläne', kurz: 'Dauer, Uhrzeiten, Stunden und Minuten',
    hilfe: HELP_ALLG + `<p>1 h = 60 min. Dauer = Ende − Anfang. Rechne über die volle Stunde:<br>8:45 bis 10:15 → 15 min + 1 h + 15 min = 1 h 30 min.</p>`,
    aufgabe(s) {
      const n = pick(NAMEN);
      const uhr = (m) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')} Uhr`;
      if (s === 1) {
        const h = ri(1, 4);
        if (Math.random() < 0.5) return Z(`Ein Film dauert ${b(h + ' h')}. Wie viele Minuten sind das?`, h * 60, `${h} · 60 min = ${h * 60} min`, { einheit: 'min' });
        const d = ri(2, 9) * 10, st = ri(8, 15) * 60;
        return Z(`Der Film beginnt um ${b(uhr(st))} und dauert ${b(d + ' min')}. Um wie viel Uhr ist er zu Ende? <span class="klein">(Gib die Minuten nach der vollen Stunde an, z. B. bei 14:30 Uhr: 30)</span>`, (st + d) % 60, `${uhr(st)} + ${d} min = ${uhr(st + d)}`, { label: 'Minuten:' });
      }
      if (s === 2) {
        const st = ri(7, 11) * 60 + ri(0, 5) * 10, d = ri(5, 14) * 10 + 5;
        return Z(`Der Zug fährt um ${b(uhr(st))} ab und kommt um ${b(uhr(st + d))} an. Wie viele Minuten dauert die Fahrt?`, d, `${uhr(st + d)} − ${uhr(st)} = ${d} min`, { einheit: 'min' });
      }
      const std = ri(2, 5), v = ri(40, 90), pause = ri(1, 3) * 15, st2 = ri(6, 9) * 60;
      return Z(`${n} fährt mit dem Fahrrad ${b(std + ' Stunden')} lang mit ${b(v / 10 | 0 ? 15 : 15)} km pro Stunde. Zwischendurch macht ${n} ${b(pause + ' min')} Pause. Wie viele Kilometer ist ${n} gefahren?`,
        std * 15, `Die Pause zählt nicht. ${std} h · 15 km/h = ${std * 15} km.`, { einheit: 'km' });
    },
  });

  /* ---------------- Klasse 6 ---------------- */
  add({
    id: 'sach-brueche', gruppe: 'sach6', klasse: 6, icon: '🍕', titel: 'Brüche im Alltag', kurz: 'Anteile von Mengen, Rest',
    hilfe: HELP_ALLG + `<p>Bruchteil von einer Menge: durch den Nenner teilen, mal den Zähler.<br>Rest = Ganzes − Teil. Das Ganze entspricht ${br(1, 1)}.</p>`,
    aufgabe(s) {
      const n = pick(NAMEN);
      if (s === 1) {
        const q = pick([2, 3, 4, 5, 10]), x = ri(2, 10) * q;
        return Z(`In einer Klasse sind ${b(x)} Kinder. ${br(1, q)} der Kinder fahren mit dem Bus. Wie viele Kinder sind das?`, x / q, `${x} : ${q} = ${x / q}`, { label: 'Kinder:' });
      }
      if (s === 2) {
        const q = pick([4, 5, 8, 10]), p = ri(1, q - 2), x = ri(2, 8) * q;
        return Z(`${n} hat ${b(x + ' €')}. ${br(p, q)} davon gibt ${n} für Süßigkeiten aus. Wie viel Geld bleibt übrig?`, x - (x / q) * p, `${br(p, q)} von ${x} € = ${(x / q) * p} €.<br>${x} € − ${(x / q) * p} € = ${x - (x / q) * p} €`, { einheit: '€' });
      }
      const q = 8, p1 = 3, p2 = 2, x = ri(2, 9) * 8, bus = ri(10, 30);
      return Z(`Eine Kuchenplatte wiegt ${b(x * 100 + ' g')}. Am Samstag werden ${br(p1, q)} gegessen, am Sonntag ${br(p2, q)}. Der Kuchen hat ${b(bus + ' €')} gekostet. Wie viel Gramm Kuchen sind noch übrig?`,
        x * 100 - ((x * 100) / 8) * 5, `Gegessen: ${br(3, 8)} + ${br(2, 8)} = ${br(5, 8)}. Übrig: ${br(3, 8)} von ${x * 100} g = ${((x * 100) / 8) * 3} g. (Der Preis ist überflüssig.)`, { einheit: 'g' });
    },
  });

  add({
    id: 'sach-dezimal', gruppe: 'sach6', klasse: 6, icon: '🛍️', titel: 'Preise und Dezimalzahlen', kurz: 'Einkauf mit Euro und Cent',
    hilfe: HELP_ALLG + `<p>Schreibe Euro mit Komma: 2,50 € = 2 € 50 ct. Rechne mit Komma unter Komma. Wechselgeld = gegeben − Preis.</p>`,
    aufgabe(s) {
      const n = pick(NAMEN);
      const f = (c) => dez(c, 2).replace(/,00$/, ',00');
      if (s === 1) {
        const a = ri(2, 5), c = ri(5, 90) * 5 + 100;
        return Z(`${n} kauft ${b(a)} Äpfel für je ${b(f(c) + ' €')}. Wie viel kostet das?`, dez(a * c, 2), `${a} · ${f(c)} € = ${f(a * c)} €`, { einheit: '€', label: 'Preis:' });
      }
      if (s === 2) {
        const a = ri(150, 499), c = ri(100, 399), gez = 1000;
        return Z(`${n} kauft ein Brot für ${b(f(a) + ' €')} und Käse für ${b(f(c) + ' €')}. ${n} bezahlt mit ${b('10 €')}. Wie viel Wechselgeld bekommt ${n}?`, dez(gez - a - c, 2), `${f(a)} € + ${f(c)} € = ${f(a + c)} €.<br>10,00 € − ${f(a + c)} € = ${f(gez - a - c)} €`, { einheit: '€', label: 'Wechselgeld:' });
      }
      const a = ri(2, 4), c = ri(120, 350), k = ri(3, 6), p = ri(80, 250);
      const ges = a * c + k * p;
      return Z(`Die Klasse kauft für ein Fest ${b(a)} Packungen Saft zu je ${b(f(c) + ' €')} und ${b(k)} Brezeln zu je ${b(f(p) + ' €')}. Es kommen ${b(ri(20, 28))} Kinder. Wie viel kostet der Einkauf?`, dez(ges, 2),
        `Saft: ${a} · ${f(c)} € = ${f(a * c)} €. Brezeln: ${k} · ${f(p)} € = ${f(k * p)} €.<br>Zusammen: ${f(ges)} €. (Die Kinderzahl ist überflüssig.)`, { einheit: '€', label: 'Kosten:' });
    },
  });

  add({
    id: 'sach-flaeche', gruppe: 'sach6', klasse: 6, icon: '🏠', titel: 'Flächen und Volumen', kurz: 'Zimmer, Beete, Aquarien',
    hilfe: HELP_ALLG + `<p>Fläche Rechteck: A = a · b. Umfang: u = 2 · (a + b). Volumen Quader: V = a · b · c. 1 dm³ = 1 Liter.</p>`,
    aufgabe(s) {
      const n = pick(NAMEN);
      if (s === 1) {
        const a = ri(3, 9), c = ri(2, 6);
        return Z(`Das Zimmer von ${n} ist ${b(a + ' m')} lang und ${b(c + ' m')} breit. Wie groß ist die Bodenfläche?`, a * c, `${a} · ${c} = ${a * c} m²`, { einheit: 'm²' });
      }
      if (s === 2) {
        const a = ri(6, 20), c = ri(4, 12), pr = ri(2, 5);
        return Z(`Ein Beet ist ${b(a + ' m')} lang und ${b(c + ' m')} breit. Es wird mit einem Zaun eingezäunt. Wie viele Meter Zaun werden gebraucht?`, 2 * (a + c), `Umfang: 2 · (${a} + ${c}) = ${2 * (a + c)} m`, { einheit: 'm' });
      }
      const a = ri(4, 9) * 10, c = ri(2, 5) * 10, h = ri(2, 4) * 10, preis = ri(30, 90);
      return Z(`Ein Aquarium ist ${b(a + ' cm')} lang, ${b(c + ' cm')} breit und ${b(h + ' cm')} hoch. Es kostet ${b(preis + ' €')}. Wie viele Liter Wasser passen höchstens hinein? <span class="klein">(1 Liter = 1 000 cm³)</span>`,
        (a * c * h) / 1000, `V = ${a} · ${c} · ${h} = ${fmt(a * c * h)} cm³ = ${fmt((a * c * h) / 1000)} Liter. (Der Preis ist überflüssig.)`, { einheit: 'Liter' });
    },
  });

  add({
    id: 'sach-dreisatz', gruppe: 'sach6', klasse: 6, icon: '⚖️', titel: 'Dreisatz im Alltag', kurz: 'Von einem auf viele',
    hilfe: HELP_ALLG + `<p><b>Dreisatz:</b> erst auf <b>1</b> herunterrechnen (teilen), dann auf die gesuchte Menge hochrechnen (malnehmen).</p>`,
    aufgabe(s) {
      const n = pick(NAMEN);
      if (s === 1) {
        const k = ri(2, 6), p = ri(2, 9), m = ri(2, 9);
        if (k === m) return this.aufgabe(s);
        return Z(`${b(k + ' kg')} Äpfel kosten ${b(k * p + ' €')}. Wie viel kosten ${b(m + ' kg')}?`, m * p, `1 kg: ${k * p} € : ${k} = ${p} €.<br>${m} kg: ${m} · ${p} € = ${m * p} €`, { einheit: '€' });
      }
      if (s === 2) {
        const l = ri(3, 8), km = ri(5, 9), m = ri(2, 6) * 20;
        return Z(`Ein Auto braucht für ${b(100 + ' km')} genau ${b(km + ' Liter')} Benzin. Wie viele Liter braucht es für ${b(m * 5 + ' km')}? <span class="klein">(Ergebnis in Liter; nutze ${100} km : ${5} = ${20}.)</span>`.replace(/ <span.*$/, ''), (km * m * 5) / 100,
          `Für 100 km: ${km} l. Für ${m * 5} km: ${m * 5} : 100 · ${km} = ${(km * m * 5) / 100} l`, { einheit: 'l' });
      }
      const p = ri(2, 6) * 2, t = ri(3, 8) * 2, q = pick([p / 2, p * 2]);
      return Z(`${b(p + ' Maler')} brauchen ${b(t + ' Tage')}, um ein Haus zu streichen. Wie viele Tage brauchen ${b(q + ' Maler')}, die genauso schnell arbeiten?`, (p * t) / q,
        `Umgekehrt proportional: ${p} · ${t} = ${p * t}. ${p * t} : ${q} = ${(p * t) / q} Tage`, { einheit: 'Tage' });
    },
  });
})();
