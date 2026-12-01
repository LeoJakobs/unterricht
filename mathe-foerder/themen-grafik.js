/* ============================================================
   themen-grafik.js – SVG-Zeichenhelfer für Aufgaben
   Liefert window.TH.G mit: koord, winkel, winkelArt, rechteck, lForm,
   kreis, saeulen, form, bruch, quader
   ============================================================ */
(function () {
  'use strict';
  const rad = (d) => (d * Math.PI) / 180;
  const pt = (cx, cy, r, deg) => [cx + r * Math.cos(rad(deg)), cy - r * Math.sin(rad(deg))];
  const f1 = (n) => Math.round(n * 10) / 10;
  const svg = (w, h, inner, cls) =>
    `<svg class="${cls || 'grafik'}" viewBox="0 0 ${w} ${h}" role="img" aria-hidden="false">${inner}</svg>`;
  const line = (x1, y1, x2, y2, w, c) =>
    `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${c || 'currentColor'}" stroke-width="${w || 2}" stroke-linecap="round"/>`;
  const text = (x, y, t, size, anchor, fill, weight) =>
    `<text x="${f1(x)}" y="${f1(y)}" font-size="${size || 18}" text-anchor="${anchor || 'middle'}" fill="${fill || 'currentColor'}"${weight ? ` font-weight="${weight}"` : ''}>${t}</text>`;
  const FARBEN = ['#2f9e6e', '#d99a00', '#c2410c', '#3b82c4', '#8b5cf6', '#db2777'];
  const G = {};

  /* ---- Koordinatensystem ---- */
  G.koord = function (xmin, xmax, ymin, ymax, punkte, o) {
    o = o || {};
    const c = o.zelle || 36, m = 34;
    const W = (xmax - xmin) * c + 2 * m, H = (ymax - ymin) * c + 2 * m;
    const px = (x) => m + (x - xmin) * c, py = (y) => m + (ymax - y) * c;
    let s = '';
    for (let x = xmin; x <= xmax; x++) s += line(px(x), py(ymin), px(x), py(ymax), 1, '#d9d5cb');
    for (let y = ymin; y <= ymax; y++) s += line(px(xmin), py(y), px(xmax), py(y), 1, '#d9d5cb');
    const ax = Math.min(Math.max(0, xmin), xmax), ay = Math.min(Math.max(0, ymin), ymax);
    s += line(px(xmin) - 8, py(ay), px(xmax) + 14, py(ay), 2.5);
    s += line(px(ax), py(ymin) + 8, px(ax), py(ymax) - 14, 2.5);
    s += text(px(xmax) + 20, py(ay) + 6, 'x', 18, 'start');
    s += text(px(ax) + 8, py(ymax) - 18, 'y', 18, 'start');
    for (let x = xmin; x <= xmax; x++) if (x !== 0) s += text(px(x), py(ay) + 20, x < 0 ? '−' + -x : x, 14);
    for (let y = ymin; y <= ymax; y++) if (y !== 0) s += text(px(ax) - 8, py(y) + 5, y < 0 ? '−' + -y : y, 14, 'end');
    if (xmin <= 0 && ymin <= 0) s += text(px(0) - 8, py(0) + 18, '0', 14, 'end');
    (punkte || []).forEach((p, i) => {
      const col = p.farbe || FARBEN[i % FARBEN.length];
      s += `<circle cx="${px(p.x)}" cy="${py(p.y)}" r="7" fill="${col}" stroke="#fff" stroke-width="2"/>`;
      if (p.label) s += text(px(p.x) + 11, py(p.y) - 10, p.label, 20, 'start', col, 700);
    });
    return svg(W, H, s, 'grafik koord');
  };

  /* ---- Winkel mit Geodreieck-Skala ---- */
  G.winkel = function (alpha, o) {
    o = o || {};
    const spiegel = !!o.spiegel;
    const skala = o.skala || 'rechts'; // 'rechts' | 'links' | 'beide'
    const R = 190, V = [230, 216];
    let s = `<path d="M ${V[0] - R} ${V[1]} A ${R} ${R} 0 0 1 ${V[0] + R} ${V[1]} Z" fill="#eaf4f2" stroke="#7aa8a2" stroke-width="2"/>`;
    for (let t = 0; t <= 180; t += 5) {
      const long = t % 10 === 0;
      const a = pt(V[0], V[1], R, t), b = pt(V[0], V[1], R - (long ? 16 : 9), t);
      s += line(a[0], a[1], b[0], b[1], long ? 1.6 : 1, '#4b6b66');
      if (long) {
        if (skala === 'rechts' || skala === 'beide') {
          const l = pt(V[0], V[1], R - 30, t);
          s += text(l[0], l[1] + 5, t, 13, 'middle', '#264e48');
        }
        if (skala === 'links' || skala === 'beide') {
          const l = pt(V[0], V[1], skala === 'beide' ? R - 52 : R - 30, t);
          s += text(l[0], l[1] + 5, 180 - t, 13, 'middle', skala === 'beide' ? '#8a6200' : '#264e48');
        }
      }
    }
    const dir1 = spiegel ? 180 : 0;
    const dir2 = spiegel ? 180 - alpha : alpha;
    const e1 = pt(V[0], V[1], R + 14, dir1), e2 = pt(V[0], V[1], R + 14, dir2);
    s += line(V[0], V[1], e1[0], e1[1], 3.5, '#1f2933');
    s += line(V[0], V[1], e2[0], e2[1], 3.5, '#c2410c');
    s += line(V[0] - 8, V[1], V[0] + 8, V[1], 1, '#4b6b66');
    s += `<circle cx="${V[0]}" cy="${V[1]}" r="4" fill="#1f2933"/>`;
    return svg(460, 236, s, 'grafik winkel');
  };

  /* ---- Winkel ohne Skala (Winkelarten), 0 < alpha < 360 ---- */
  G.winkelArt = function (alpha, rot) {
    rot = rot || 0;
    const V = [150, 150], L = 120;
    const a1 = rot, a2 = rot + alpha;
    const e1 = pt(V[0], V[1], L, a1), e2 = pt(V[0], V[1], L, a2);
    const r = 40;
    const s1 = pt(V[0], V[1], r, a1), s2 = pt(V[0], V[1], r, a2);
    const large = alpha > 180 ? 1 : 0;
    let s = '';
    if (Math.abs(alpha - 90) < 0.01) {
      const p1 = pt(V[0], V[1], 26, a1), p2 = pt(V[0], V[1], 26 * Math.SQRT2, a1 + 45), p3 = pt(V[0], V[1], 26, a2);
      s += `<polyline points="${f1(p1[0])},${f1(p1[1])} ${f1(p2[0])},${f1(p2[1])} ${f1(p3[0])},${f1(p3[1])}" fill="none" stroke="#c2410c" stroke-width="3"/>`;
    } else {
      s += `<path d="M ${f1(s1[0])} ${f1(s1[1])} A ${r} ${r} 0 ${large} 0 ${f1(s2[0])} ${f1(s2[1])}" fill="none" stroke="#c2410c" stroke-width="3"/>`;
    }
    s += line(V[0], V[1], e1[0], e1[1], 3.5, '#1f2933') + line(V[0], V[1], e2[0], e2[1], 3.5, '#1f2933');
    s += `<circle cx="${V[0]}" cy="${V[1]}" r="4" fill="#1f2933"/>`;
    return svg(300, 300, s, 'grafik winkelart');
  };

  /* ---- Rechteck mit Maßen ---- */
  G.rechteck = function (a, b, o) {
    o = o || {};
    const s0 = Math.min(250 / a, 140 / b), w = a * s0, h = b * s0, x0 = 50, y0 = 24;
    let s = `<rect x="${x0}" y="${y0}" width="${f1(w)}" height="${f1(h)}" fill="#dbeeea" stroke="#1f2933" stroke-width="3"/>`;
    if (o.la !== null) s += text(x0 + w / 2, y0 + h + 28, o.la !== undefined ? o.la : a + ' cm', 20);
    if (o.lb !== null) s += text(x0 - 10, y0 + h / 2 + 7, o.lb !== undefined ? o.lb : b + ' cm', 20, 'end');
    return svg(x0 + w + 30, y0 + h + 44, s, 'grafik rechteck');
  };

  /* ---- L-Form ---- */
  G.lForm = function (A, B, a, b, einh) {
    einh = einh || 'cm';
    const sc = Math.min(230 / A, 150 / B), x0 = 56, y0 = 22;
    const X = (v) => x0 + v * sc, Y = (v) => y0 + v * sc;
    const P = [[0, 0], [A - a, 0], [A - a, b], [A, b], [A, B], [0, B]];
    let s = `<polygon points="${P.map((p) => X(p[0]) + ',' + Y(p[1])).join(' ')}" fill="#dbeeea" stroke="#1f2933" stroke-width="3"/>`;
    s += text(X((A - a) / 2), Y(0) - 7, A - a + ' ' + einh, 17);
    s += `<line x1="${X(A - a)}" y1="${Y(0)}" x2="${X(A)}" y2="${Y(0)}" stroke="#7aa8a2" stroke-width="2" stroke-dasharray="6 5"/><line x1="${X(A)}" y1="${Y(0)}" x2="${X(A)}" y2="${Y(b)}" stroke="#7aa8a2" stroke-width="2" stroke-dasharray="6 5"/>`;
    s += text(X(A) + 8, Y(b / 2) + 6, b + ' ' + einh, 17, 'start');
    s += text(X(A - a / 2), Y(0) - 7, a + ' ' + einh, 17);
    s += text(X(A / 2), Y(B) + 24, A + ' ' + einh, 17);
    s += text(X(0) - 8, Y(B / 2) + 6, B + ' ' + einh, 17, 'end');
    return svg(X(A) + 90, Y(B) + 36, s, 'grafik lform');
  };

  /* ---- Kreisdiagramm ----
     teile: [{ w: Grad, name, text }] */
  G.kreis = function (teile) {
    const cx = 120, cy = 120, r = 104;
    let ang = 90, s = '';
    teile.forEach((t, i) => {
      const a0 = ang, a1 = ang - t.w;
      const p0 = pt(cx, cy, r, a0), p1 = pt(cx, cy, r, a1);
      const large = t.w > 180 ? 1 : 0;
      const col = t.farbe || FARBEN[i % FARBEN.length];
      s += `<path d="M ${cx} ${cy} L ${f1(p0[0])} ${f1(p0[1])} A ${r} ${r} 0 ${large} 1 ${f1(p1[0])} ${f1(p1[1])} Z" fill="${col}" stroke="#fff" stroke-width="3"/>`;
      if (t.text) {
        const m = pt(cx, cy, r * 0.62, (a0 + a1) / 2);
        s += text(m[0], m[1] + 6, t.text, 19, 'middle', '#fff', 700);
      }
      ang = a1;
    });
    teile.forEach((t, i) => {
      const col = t.farbe || FARBEN[i % FARBEN.length];
      s += `<rect x="262" y="${30 + i * 36}" width="22" height="22" fill="${col}" rx="4"/>` + text(292, 48 + i * 36, t.name, 19, 'start');
    });
    return svg(440, 240, s, 'grafik kreis');
  };

  /* ---- Säulendiagramm ---- */
  G.saeulen = function (daten, ymax, schritt, einh) {
    const W = 520, H = 280, L = 62, B = 46, T = 22, w = W - L - 16, h = H - B - T;
    const Y = (v) => T + h - (v / ymax) * h;
    let s = '';
    for (let v = 0; v <= ymax; v += schritt) {
      s += line(L, Y(v), W - 10, Y(v), 1, '#d9d5cb') + text(L - 8, Y(v) + 5, v, 15, 'end');
    }
    s += line(L, T - 6, L, T + h, 2.5) + line(L, T + h, W - 10, T + h, 2.5);
    if (einh) s += text(L - 8, T - 8, einh, 15, 'end', '#6b7280');
    const bw = w / daten.length;
    daten.forEach((d, i) => {
      const x = L + i * bw + bw * 0.18, ww = bw * 0.64;
      s += `<rect x="${f1(x)}" y="${f1(Y(d.wert))}" width="${f1(ww)}" height="${f1(T + h - Y(d.wert))}" fill="${FARBEN[i % FARBEN.length]}" rx="3"/>`;
      s += text(x + ww / 2, T + h + 24, d.label, 16);
    });
    return svg(W, H, s, 'grafik saeulen');
  };

  /* ---- Formen (Symmetrie) ---- */
  const FORMEN = {
    quadrat: '<rect x="25" y="15" width="70" height="70"/>',
    rechteck: '<rect x="12" y="25" width="96" height="50"/>',
    'dreieck-gleichseitig': '<polygon points="60,12 100,82 20,82"/>',
    'dreieck-gleichschenklig': '<polygon points="60,10 88,86 32,86"/>',
    'dreieck-allgemein': '<polygon points="20,82 100,70 44,14"/>',
    kreis: '<circle cx="60" cy="50" r="38"/>',
    raute: '<polygon points="60,8 100,50 60,92 20,50"/>',
    parallelogramm: '<polygon points="30,25 105,25 90,78 15,78"/>',
    drachen: '<polygon points="60,6 92,38 60,94 28,38"/>',
    trapez: '<polygon points="32,25 88,25 108,78 12,78"/>',
  };
  G.formen = Object.keys(FORMEN);
  G.form = function (name) {
    return svg(120, 100, `<g fill="#dbeeea" stroke="#1f2933" stroke-width="3" stroke-linejoin="round">${FORMEN[name]}</g>`, 'grafik form');
  };

  /* ---- Bruchbild ---- */
  G.bruch = function (p, q, art) {
    let s = '';
    if (art === 'kreis') {
      const cx = 80, cy = 80, r = 70;
      for (let i = 0; i < q; i++) {
        const a0 = 90 - (i * 360) / q, a1 = 90 - ((i + 1) * 360) / q;
        const p0 = pt(cx, cy, r, a0), p1 = pt(cx, cy, r, a1);
        s += q === 1
          ? `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${i < p ? '#3b82c4' : '#fff'}" stroke="#1f2933" stroke-width="2.5"/>`
          : `<path d="M ${cx} ${cy} L ${f1(p0[0])} ${f1(p0[1])} A ${r} ${r} 0 ${360 / q > 180 ? 1 : 0} 1 ${f1(p1[0])} ${f1(p1[1])} Z" fill="${i < p ? '#3b82c4' : '#fff'}" stroke="#1f2933" stroke-width="2.5"/>`;
      }
      return svg(160, 160, s, 'grafik bruchbild');
    }
    const W = 300, H = 70;
    for (let i = 0; i < q; i++) {
      s += `<rect x="${f1(5 + (i * (W - 10)) / q)}" y="5" width="${f1((W - 10) / q)}" height="${H - 10}" fill="${i < p ? '#3b82c4' : '#fff'}" stroke="#1f2933" stroke-width="2.5"/>`;
    }
    return svg(W, H, s, 'grafik bruchbild balken');
  };

  /* ---- Quader (Schrägbild) ---- */
  G.quader = function (a, b, c, o) {
    o = o || {};
    const m = Math.max(a, c + b * 0.5);
    const sc = Math.min(200 / a, 130 / c, 60 / Math.max(b * 0.5, 0.1) + 40);
    const w = a * sc, h = c * sc, d = Math.min(b * sc * 0.5, 90), x0 = 74, y0 = 24 + d;
    const F = [[x0, y0], [x0 + w, y0], [x0 + w, y0 + h], [x0, y0 + h]];
    let s = `<polygon points="${F.map((p) => p.join(',')).join(' ')}" fill="#dbeeea" stroke="#1f2933" stroke-width="2.5"/>`;
    s += `<polygon points="${x0},${y0} ${x0 + d},${y0 - d} ${x0 + w + d},${y0 - d} ${x0 + w},${y0}" fill="#c4e2dc" stroke="#1f2933" stroke-width="2.5"/>`;
    s += `<polygon points="${x0 + w},${y0} ${x0 + w + d},${y0 - d} ${x0 + w + d},${y0 + h - d} ${x0 + w},${y0 + h}" fill="#a9d3cb" stroke="#1f2933" stroke-width="2.5"/>`;
    if (o.la) s += text(x0 + w / 2, y0 + h + 26, o.la, 19);
    if (o.lc) s += text(x0 - 10, y0 + h / 2 + 6, o.lc, 19, 'end');
    if (o.lb) s += text(x0 + w + d + 8, y0 - d / 2 + 4, o.lb, 19, 'start');
    return svg(x0 + w + d + 100, y0 + h + 42, s, 'grafik quader');
  };

  window.TH.G = G;
})();
