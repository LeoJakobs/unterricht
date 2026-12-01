/* ============================================================
   app.js – Oberfläche und Ablauf (muss für neue Themen
   NICHT verändert werden; neue Themen gehören in themen.js)
   ============================================================ */
(function () {
  'use strict';

  const THEMEN = window.THEMEN || [];
  const KLASSEN = window.KLASSEN || {};
  const STUFEN = { 1: 'leicht', 2: 'mittel', 3: 'schwer' };
  const STUFEN_INFO = { 1: 'zum Einstieg', 2: 'Standard', 3: 'Herausforderung' };
  const N_IPAD = 10;
  const N_HEFT = 8;
  const NB = ' ';

  const root = document.getElementById('app');
  const state = {
    screen: 'home',
    klasse: null,
    thema: null,
    stufe: 1,
    modus: 'ipad',
    aufgaben: [],
    i: 0,
    versuch: 0,
    erst: 0,
    felder: [],
    aktiv: 0,
    gewaehlt: [],
    gesperrt: false,
    fortschritt: {}, // nur im Arbeitsspeicher, wird nicht gespeichert
  };

  /* ---------- Hilfsfunktionen ---------- */
  const klassenListe = () => [...new Set(THEMEN.map((t) => t.klasse))].sort((a, b) => a - b);
  const themaById = (id) => THEMEN.find((t) => t.id === id);
  const $ = (s) => root.querySelector(s);

  function norm(s) {
    return String(s).replace(/\s/g, '').replace('−', '-').replace(',', '.');
  }
  function gleich(eingabe, soll) {
    const a = norm(eingabe);
    if (a === '' || a === '.') return false;
    const x = Number(a);
    const y = Number(norm(soll));
    return !isNaN(x) && !isNaN(y) && Math.abs(x - y) < 1e-9;
  }
  function anzeige(v) {
    const teile = v.split(',');
    const ip = teile[0].length >= 4 ? teile[0].replace(/\B(?=(\d{3})+(?!\d))/g, NB) : teile[0];
    return teile.length > 1 ? ip + ',' + teile[1] : ip;
  }
  function toast(text) {
    const d = document.createElement('div');
    d.className = 'toast';
    d.textContent = text;
    document.body.appendChild(d);
    setTimeout(() => d.remove(), 2200);
  }
  function hilfeHtml(t) {
    return `<details class="hilfe"><summary>💡 Hilfe / Erklärung</summary><div class="hilfe-inhalt">${t.hilfe}</div></details>`;
  }
  function felderFuer(a) {
    if (a.typ === 'zahl') return [''];
    if (a.typ === 'felder') return a.felder.map(() => '');
    if (a.typ === 'bruch') return ['', ''];
    return [];
  }
  const brauchtTasten = (a) => a.typ === 'zahl' || a.typ === 'felder' || a.typ === 'bruch';

  function erzeuge(t, stufe, n) {
    const out = [];
    const gesehen = new Set();
    let schutz = 0;
    while (out.length < n && schutz++ < 300) {
      const a = t.aufgabe(stufe);
      if (gesehen.has(a.frage)) continue;
      gesehen.add(a.frage);
      out.push(a);
    }
    return out;
  }

  /* ---------- Startseite ---------- */
  function renderHome() {
    state.screen = 'home';
    const ks = klassenListe();
    if (state.klasse === null || !ks.includes(state.klasse)) state.klasse = ks[0];
    const reiter = ks
      .map(
        (k) =>
          `<button class="btn ${k === state.klasse ? 'aktiv' : ''}" data-act="klasse" data-k="${k}">${KLASSEN[k] || 'Klasse ' + k}</button>`
      )
      .join('');
    const karten = THEMEN.filter((t) => t.klasse === state.klasse)
      .map((t) => {
        const f = state.fortschritt[t.id] || {};
        const chips = [1, 2, 3]
          .map((s) => {
            const st = f[s];
            if (st === undefined) return `<span class="chip">${STUFEN[s]}</span>`;
            return `<span class="chip s${s} fertig">${STUFEN[s]} ${'★'.repeat(st)}${'☆'.repeat(3 - st)}</span>`;
          })
          .join('');
        return `<button class="themakarte" data-act="thema" data-id="${t.id}">
          <span class="icon">${t.icon}</span>
          <span class="name">${t.titel}</span>
          <span class="kurz">${t.kurz}</span>
          <span class="sterne">${chips}</span>
        </button>`;
      })
      .join('');
    root.innerHTML = `
      <h2>Was möchtest du üben?</h2>
      <p class="untertitel">Wähle ein Thema. Danach suchst du dir eine Stufe aus.</p>
      <div class="reiter">${reiter}</div>
      <div class="raster">${karten}</div>`;
    window.scrollTo(0, 0);
  }

  /* ---------- Themenseite ---------- */
  function renderThema() {
    state.screen = 'thema';
    const t = state.thema;
    const stufen = [1, 2, 3]
      .map(
        (s) =>
          `<button class="btn s${s} ${state.stufe === s ? 'aktiv' : ''}" data-act="stufe" data-s="${s}">${'●'.repeat(s)} ${STUFEN[s]}<small>${STUFEN_INFO[s]}</small></button>`
      )
      .join('');
    root.innerHTML = `
      <button class="btn klein" data-act="home">← Alle Themen</button>
      <h2>${t.icon} ${t.titel}</h2>
      <p class="untertitel">${t.kurz}</p>
      ${hilfeHtml(t)}
      <p class="label-gruppe">1. Stufe wählen</p>
      <div class="auswahl">${stufen}</div>
      <p class="label-gruppe">2. Wie willst du arbeiten?</p>
      <div class="auswahl">
        <button class="btn ${state.modus === 'ipad' ? 'aktiv' : ''}" data-act="modus" data-m="ipad">📱 Am iPad<small>${N_IPAD} Aufgaben, wird sofort geprüft</small></button>
        <button class="btn ${state.modus === 'heft' ? 'aktiv' : ''}" data-act="modus" data-m="heft">✏️ Im Heft<small>${N_HEFT} Aufgaben, Lösung zum Aufdecken</small></button>
      </div>
      <div class="aktionen"><button class="btn gross primary" data-act="start">Los geht's</button></div>`;
    window.scrollTo(0, 0);
  }

  function start() {
    const t = state.thema;
    state.aufgaben = erzeuge(t, state.stufe, state.modus === 'ipad' ? N_IPAD : N_HEFT);
    state.i = 0;
    state.erst = 0;
    if (state.modus === 'ipad') renderUebung();
    else renderHeft();
  }

  /* ---------- Übung am iPad ---------- */
  function antwortHtml(a) {
    if (a.typ === 'zahl') {
      return `<div class="antwortzeile"><div class="zeile">${a.label ? `<span class="lbl">${a.label}</span>` : ''}
        <button class="feld aktiv" data-act="feld" data-i="0" aria-label="Antwort"></button>
        ${a.einheit ? `<span class="einheit">${a.einheit}</span>` : ''}</div></div>`;
    }
    if (a.typ === 'felder') {
      return `<div class="antwortzeile">${a.felder
        .map(
          (f, i) =>
            `<div class="zeile"><span class="lbl">${f.label}</span><button class="feld ${i === 0 ? 'aktiv' : ''}" data-act="feld" data-i="${i}"></button></div>`
        )
        .join('')}</div>`;
    }
    if (a.typ === 'bruch') {
      return `<div class="antwortzeile"><div class="bruchfelder">
        <button class="feld aktiv" data-act="feld" data-i="0" aria-label="Zähler"></button>
        <div class="strich"></div>
        <button class="feld" data-act="feld" data-i="1" aria-label="Nenner"></button></div></div>`;
    }
    const hinweis = a.typ === 'mehrfach' ? '' : '';
    return `<div class="optionen">${a.optionen
      .map((o, i) => `<button class="btn" data-act="wahl" data-v="${i}">${o}</button>`)
      .join('')}</div>${hinweis}`;
  }

  function tastenHtml() {
    const k = (t, txt, extra) =>
      `<button class="btn ${extra || ''}" data-act="taste" data-t="${t}" aria-label="${txt}">${txt}</button>`;
    return `<div class="tasten" aria-label="Zahlentasten">
      ${['7', '8', '9', '4', '5', '6', '1', '2', '3'].map((n) => k(n, n)).join('')}
      ${k(',', ',', 'sonder')}${k('0', '0')}${k('del', '⌫', 'sonder')}
    </div>`;
  }

  function renderUebung() {
    state.screen = 'uebung';
    const t = state.thema;
    const a = state.aufgaben[state.i];
    state.versuch = 0;
    state.gesperrt = false;
    state.felder = felderFuer(a);
    state.aktiv = 0;
    state.gewaehlt = [];
    const n = state.aufgaben.length;
    const hinweisMehr = a.typ === 'mehrfach' ? '' : '';
    root.innerHTML = `
      <div class="zeile-kopf">
        <button class="btn klein" data-act="thema-zurueck">← Zurück</button>
        <span class="titel">${t.icon} ${t.titel}</span>
        <span class="stufe s${state.stufe}">${STUFEN[state.stufe]}</span>
      </div>
      <div class="fortschritt"><div class="balken"><i style="width:${(state.i / n) * 100}%"></i></div><span>Aufgabe ${state.i + 1} von ${n}</span></div>
      ${hilfeHtml(t)}
      <div class="uebung-grid ${brauchtTasten(a) ? 'mit-tasten' : ''}">
        <div class="karte aufgabe" id="aufgabe">
          <div class="frage">${a.frage}</div>
          ${antwortHtml(a)}${hinweisMehr}
          <div class="rueckmeldung" id="rueckmeldung" role="status" aria-live="polite"></div>
          <div class="aktionen"><button class="btn gross primary" id="hauptknopf" data-act="pruefen">Prüfen</button></div>
        </div>
        ${brauchtTasten(a) ? tastenHtml() : ''}
      </div>`;
    updateFelder();
    window.scrollTo(0, 0);
  }

  function updateFelder() {
    root.querySelectorAll('.feld').forEach((el) => {
      const i = Number(el.dataset.i);
      const v = state.felder[i] || '';
      el.textContent = anzeige(v);
      el.classList.toggle('aktiv', i === state.aktiv && !state.gesperrt);
      el.classList.toggle('leer', v === '');
    });
  }

  function taste(t) {
    if (state.gesperrt) return;
    const a = state.aufgaben[state.i];
    if (!brauchtTasten(a)) return;
    let v = state.felder[state.aktiv] || '';
    if (t === 'del') v = v.slice(0, -1);
    else if (t === ',') {
      if (v.includes(',')) return;
      v = v === '' ? '0,' : v + ',';
    } else {
      if (v.replace(',', '').length >= 9) return;
      v = v === '0' ? t : v + t;
    }
    state.felder[state.aktiv] = v;
    updateFelder();
  }

  function wahl(idx) {
    if (state.gesperrt) return;
    const a = state.aufgaben[state.i];
    if (a.typ === 'wahl') state.gewaehlt = [idx];
    else {
      const p = state.gewaehlt.indexOf(idx);
      if (p >= 0) state.gewaehlt.splice(p, 1);
      else state.gewaehlt.push(idx);
    }
    root.querySelectorAll('[data-act="wahl"]').forEach((b) => {
      b.classList.toggle('gewaehlt', state.gewaehlt.includes(Number(b.dataset.v)));
    });
  }

  function eingabeKorrekt(a) {
    switch (a.typ) {
      case 'zahl': return gleich(state.felder[0], a.antwort);
      case 'felder': return a.felder.every((f, i) => gleich(state.felder[i], f.antwort));
      case 'bruch': return gleich(state.felder[0], a.antwort[0]) && gleich(state.felder[1], a.antwort[1]);
      case 'wahl': return state.gewaehlt.length === 1 && a.optionen[state.gewaehlt[0]] === a.antwort;
      case 'mehrfach': {
        const g = state.gewaehlt.map((i) => String(a.optionen[i])).sort();
        const r = a.antwort.map(String).sort();
        return g.length === r.length && g.every((x, i) => x === r[i]);
      }
    }
    return false;
  }
  function eingabeVollstaendig(a) {
    if (a.typ === 'wahl') return state.gewaehlt.length === 1;
    if (a.typ === 'mehrfach') return true;
    return state.felder.every((v) => v !== '');
  }

  function markiereFelder(a, ok) {
    const felder = root.querySelectorAll('.feld');
    felder.forEach((el) => {
      const i = Number(el.dataset.i);
      let richtig = ok;
      if (a.typ === 'felder') richtig = gleich(state.felder[i], a.felder[i].antwort);
      if (a.typ === 'bruch') richtig = gleich(state.felder[i], a.antwort[i]);
      el.classList.toggle('richtig', richtig);
      el.classList.toggle('falsch', !richtig);
    });
  }
  function markiereWahl(a, ok) {
    root.querySelectorAll('[data-act="wahl"]').forEach((b) => {
      const i = Number(b.dataset.v);
      const gewaehlt = state.gewaehlt.includes(i);
      const istRichtig =
        a.typ === 'wahl' ? a.optionen[i] === a.antwort : a.antwort.map(String).includes(String(a.optionen[i]));
      b.classList.remove('richtig', 'falsch');
      if (gewaehlt && istRichtig) b.classList.add('richtig');
      else if (gewaehlt && !istRichtig) b.classList.add('falsch');
      else if (!gewaehlt && istRichtig && state.gesperrt) b.classList.add('richtig');
    });
  }

  function pruefen() {
    if (state.gesperrt) return;
    const a = state.aufgaben[state.i];
    const box = $('#aufgabe');
    const rm = $('#rueckmeldung');
    if (!eingabeVollstaendig(a)) {
      rm.innerHTML = `<span class="schlecht">Bitte fülle erst alle Kästchen aus${a.typ === 'wahl' ? ' bzw. wähle eine Antwort' : ''}.</span>`;
      return;
    }
    state.versuch++;
    const ok = eingabeKorrekt(a);
    const letzte = state.i === state.aufgaben.length - 1;
    const knopf = $('#hauptknopf');
    if (ok) {
      if (state.versuch === 1) state.erst++;
      state.gesperrt = true;
      box.classList.add('ok');
      rm.innerHTML = `<span class="gut">✔ ${state.versuch === 1 ? 'Richtig!' : 'Jetzt stimmt es!'}</span>`;
      if (a.typ === 'wahl' || a.typ === 'mehrfach') markiereWahl(a, true);
      else markiereFelder(a, true);
      updateFelder();
      knopf.textContent = letzte ? 'Fertig ✔' : 'Weiter →';
      knopf.dataset.act = 'weiter';
      return;
    }
    if (state.versuch === 1) {
      box.classList.add('schuettel');
      setTimeout(() => box.classList.remove('schuettel'), 400);
      rm.innerHTML = `<span class="schlecht">Noch nicht ganz.</span> Versuche es noch einmal – oder öffne die Hilfe oben.`;
      return;
    }
    state.gesperrt = true;
    box.classList.add('falsch');
    rm.innerHTML = `<span class="schlecht">Leider nicht richtig.</span> So geht es:<div class="loesungsbox">${a.loesung}</div>`;
    if (a.typ === 'wahl' || a.typ === 'mehrfach') markiereWahl(a, false);
    else markiereFelder(a, false);
    updateFelder();
    knopf.textContent = letzte ? 'Fertig ✔' : 'Weiter →';
    knopf.dataset.act = 'weiter';
  }

  function weiter() {
    if (state.i < state.aufgaben.length - 1) {
      state.i++;
      renderUebung();
    } else renderEnde();
  }

  function renderEnde() {
    state.screen = 'ende';
    const t = state.thema;
    const n = state.aufgaben.length;
    const r = state.erst;
    const st = r >= 9 ? 3 : r >= 7 ? 2 : r >= 5 ? 1 : 0;
    const f = (state.fortschritt[t.id] = state.fortschritt[t.id] || {});
    if (f[state.stufe] === undefined || f[state.stufe] < st) f[state.stufe] = st;
    const msg =
      st === 3 ? 'Super! Das sitzt. Probiere die nächste Stufe.'
      : st === 2 ? 'Gut gemacht! Mit etwas Übung wird es noch sicherer.'
      : st === 1 ? 'Ein Anfang ist gemacht. Schau dir die Hilfe an und versuche es noch einmal.'
      : 'Das war noch schwer. Lies die Hilfe und probiere die leichtere Stufe oder noch einmal diese.';
    root.innerHTML = `
      <div class="karte ende">
        <h2>${t.icon} ${t.titel} – geschafft!</h2>
        <div class="stern" aria-label="${st} von 3 Sternen">${'★'.repeat(st)}${'☆'.repeat(3 - st)}</div>
        <p class="ergebnis"><b>${r} von ${n}</b> Aufgaben gleich beim ersten Versuch richtig.</p>
        <p>${msg}</p>
        <div class="aktionen">
          <button class="btn gross primary" data-act="start">Nochmal (neue Aufgaben)</button>
          ${state.stufe < 3 ? '<button class="btn gross" data-act="hoeher">Nächste Stufe</button>' : ''}
          <button class="btn gross" data-act="thema-zurueck">Anderes Thema</button>
        </div>
      </div>`;
    window.scrollTo(0, 0);
  }

  /* ---------- Heft-Modus ---------- */
  function heftText(a) {
    let s = a.frage;
    if (a.typ === 'wahl') s += `<div class="optzeile">Antwort wählen: ${a.optionen.join(' &nbsp;|&nbsp; ')}</div>`;
    if (a.typ === 'mehrfach') s += `<div class="optzeile">Zahlen: ${a.optionen.join(' &nbsp;|&nbsp; ')}</div>`;
    return s;
  }
  function renderHeft() {
    state.screen = 'heft';
    const t = state.thema;
    const liste = state.aufgaben
      .map(
        (a, i) => `<li>
        <div class="hf">${heftText(a)}</div>
        <div class="loes" id="loes${i}" hidden>${a.loesung}</div>
        <button class="btn klein" data-act="loesung" data-i="${i}">Lösung zeigen</button>
      </li>`
      )
      .join('');
    root.innerHTML = `
      <div class="zeile-kopf">
        <button class="btn klein" data-act="thema-zurueck">← Zurück</button>
        <span class="titel">${t.icon} ${t.titel}</span>
        <span class="stufe s${state.stufe}">${STUFEN[state.stufe]}</span>
      </div>
      <p class="untertitel">Rechne die Aufgaben in dein Heft. Danach kannst du die Lösung aufdecken und selbst kontrollieren.</p>
      ${hilfeHtml(t)}
      <ol class="heft">${liste}</ol>
      <div class="aktionen">
        <button class="btn gross" data-act="alle-loesungen">Alle Lösungen zeigen</button>
        <button class="btn gross primary" data-act="start">Neue Aufgaben</button>
        <button class="btn gross" data-act="drucken">🖨 Drucken</button>
      </div>`;
    window.scrollTo(0, 0);
  }

  /* ---------- Ereignisse ---------- */
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-act]');
    if (!el) return;
    const act = el.dataset.act;
    switch (act) {
      case 'home': state.thema = null; renderHome(); break;
      case 'reset':
        state.fortschritt = {};
        state.thema = null;
        renderHome();
        toast('Alles zurückgesetzt – neue Sitzung.');
        break;
      case 'klasse': state.klasse = Number(el.dataset.k); renderHome(); break;
      case 'thema': state.thema = themaById(el.dataset.id); state.stufe = 1; renderThema(); break;
      case 'thema-zurueck': renderThema(); break;
      case 'stufe': state.stufe = Number(el.dataset.s); renderThema(); break;
      case 'modus': state.modus = el.dataset.m; renderThema(); break;
      case 'start': start(); break;
      case 'hoeher': state.stufe = Math.min(3, state.stufe + 1); start(); break;
      case 'taste': taste(el.dataset.t); break;
      case 'feld':
        if (!state.gesperrt) { state.aktiv = Number(el.dataset.i); updateFelder(); }
        break;
      case 'wahl': wahl(Number(el.dataset.v)); break;
      case 'pruefen': pruefen(); break;
      case 'weiter': weiter(); break;
      case 'loesung': {
        const l = document.getElementById('loes' + el.dataset.i);
        l.hidden = !l.hidden;
        el.textContent = l.hidden ? 'Lösung zeigen' : 'Lösung verbergen';
        break;
      }
      case 'alle-loesungen': {
        const alle = root.querySelectorAll('.loes');
        const zeigen = [...alle].some((l) => l.hidden);
        alle.forEach((l) => (l.hidden = !zeigen));
        root.querySelectorAll('[data-act="loesung"]').forEach(
          (b) => (b.textContent = zeigen ? 'Lösung verbergen' : 'Lösung zeigen')
        );
        el.textContent = zeigen ? 'Alle Lösungen verbergen' : 'Alle Lösungen zeigen';
        break;
      }
      case 'drucken': window.print(); break;
    }
  });

  // Tastatur (z. B. am Computer oder mit iPad-Tastatur)
  document.addEventListener('keydown', (e) => {
    if (state.screen !== 'uebung') return;
    if (e.target.closest && e.target.closest('summary')) return;
    const a = state.aufgaben[state.i];
    if (e.key === 'Enter') {
      e.preventDefault();
      const k = $('#hauptknopf');
      if (k) k.click();
      return;
    }
    if (!brauchtTasten(a) || state.gesperrt) return;
    if (/^[0-9]$/.test(e.key)) taste(e.key);
    else if (e.key === ',' || e.key === '.') taste(',');
    else if (e.key === 'Backspace') { e.preventDefault(); taste('del'); }
    else if (e.key === 'Tab' && a.typ !== 'zahl') {
      e.preventDefault();
      state.aktiv = (state.aktiv + 1) % state.felder.length;
      updateFelder();
    }
  });

  renderHome();
})();
