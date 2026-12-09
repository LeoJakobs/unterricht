/* PDF-Ansicht für die Web-App (Home-Bildschirm auf iPad/iPhone).
   In der Web-App gibt es keinen Zurück-Knopf: ein geöffnetes PDF ließ sich nicht mehr verlassen.
   Dieses Skript öffnet PDF-Links dort in einer eigenen Ansicht mit „Schließen“ und „Teilen / Drucken“.
   Im normalen Browser bleibt alles wie bisher (zum Testen: ?pdfview=1 an die Adresse hängen). */
(function () {
  if (window.__pdfvLoaded) return; window.__pdfvLoaded = true;
  var standalone = window.navigator.standalone === true ||
    (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
    /[?&]pdfview=1/.test(location.search);
  if (!standalone) return;

  var LIB = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/';
  var libP = null;
  function lib() {
    if (libP) return libP;
    libP = new Promise(function (res, rej) {
      var s = document.createElement('script'); s.src = LIB + 'pdf.min.js';
      s.onload = function () { window.pdfjsLib.GlobalWorkerOptions.workerSrc = LIB + 'pdf.worker.min.js'; res(window.pdfjsLib); };
      s.onerror = function () { libP = null; rej(new Error('lib')); };
      document.head.appendChild(s);
    });
    return libP;
  }

  var css = document.createElement('style');
  css.textContent =
    '#pdfv{position:fixed;inset:0;z-index:2147483000;background:#4a4f55;display:flex;flex-direction:column;font-family:Arial,Helvetica,sans-serif}' +
    '#pdfv .pv-bar{display:flex;align-items:center;gap:8px;padding:10px 12px;padding-top:max(10px,env(safe-area-inset-top));background:#1F2933;color:#fff}' +
    '#pdfv .pv-t{flex:1;min-width:0;font-size:15px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '#pdfv button{font:inherit;font-size:15px;font-weight:700;border:0;border-radius:8px;padding:9px 14px;background:#e9edf1;color:#1F2933;cursor:pointer}' +
    '#pdfv button.pv-x{background:#fff}#pdfv button.pv-z{padding:9px 12px;min-width:40px}' +
    '#pdfv .pv-s{flex:1;overflow:auto;-webkit-overflow-scrolling:touch;padding:14px 10px 40px;touch-action:pan-x pan-y pinch-zoom}' +
    '#pdfv canvas{display:block;margin:0 auto 14px;background:#fff;box-shadow:0 2px 10px rgba(0,0,0,.35)}' +
    '#pdfv .pv-m{color:#fff;text-align:center;padding:40px 20px;font-size:16px}';
  document.head.appendChild(css);

  var box = null, blob = null, name = '', url = '', zoom = 1, doc = null, oldOv = '', token = 0;

  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt) e.textContent = txt; return e; }

  function open(href, nm) {
    url = href; name = nm || decodeURIComponent(href.split('#')[0].split('?')[0].split('/').pop()); zoom = 1; blob = null; doc = null;
    var my = ++token;
    if (box) box.remove();
    box = el('div'); box.id = 'pdfv';
    var bar = el('div', 'pv-bar'), x = el('button', 'pv-x', '✕ Schließen'), t = el('div', 'pv-t', name.replace(/\.pdf$/i, '').replace(/[-_]/g, ' '));
    var zm = el('button', 'pv-z', '−'), zp = el('button', 'pv-z', '+'), sh = el('button', '', 'Teilen / Drucken');
    bar.append(x, t, zm, zp, sh);
    var sc = el('div', 'pv-s'); sc.appendChild(el('div', 'pv-m', 'PDF wird geladen …'));
    box.append(bar, sc); document.body.appendChild(box);
    oldOv = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden';
    try { history.pushState({ pdfv: 1 }, ''); } catch (e) {}
    x.onclick = function () { close(true); };
    zm.onclick = function () { setZoom(zoom / 1.25); };
    zp.onclick = function () { setZoom(zoom * 1.25); };
    sh.onclick = share;
    fetch(href).then(function (r) { if (!r.ok) throw 0; return r.blob(); }).then(function (b) {
      if (my !== token) return; blob = b;
      return lib().then(function (L) { return b.arrayBuffer().then(function (buf) { return L.getDocument({ data: buf }).promise; }); });
    }).then(function (d) { if (my !== token || !d) return; doc = d; render(); })
      .catch(function () { if (my !== token) return; sc.innerHTML = ''; sc.appendChild(el('div', 'pv-m', 'Das PDF konnte hier nicht angezeigt werden. Mit „Teilen / Drucken“ kannst du es trotzdem öffnen.')); });
  }

  function render() {
    if (!doc || !box) return;
    var sc = box.querySelector('.pv-s'), my = token; sc.innerHTML = '';
    var W = Math.min(sc.clientWidth - 20, 1000) * zoom, dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    var chain = Promise.resolve();
    for (var i = 1; i <= doc.numPages; i++) (function (n) {
      var c = document.createElement('canvas'); sc.appendChild(c);
      chain = chain.then(function () { return doc.getPage(n); }).then(function (p) {
        if (my !== token) return;
        var v0 = p.getViewport({ scale: 1 }), s = W / v0.width, v = p.getViewport({ scale: s * dpr });
        c.width = Math.floor(v.width); c.height = Math.floor(v.height);
        c.style.width = Math.floor(v.width / dpr) + 'px'; c.style.height = Math.floor(v.height / dpr) + 'px';
        return p.render({ canvasContext: c.getContext('2d'), viewport: v }).promise;
      });
    })(i);
  }
  function setZoom(z) { zoom = Math.max(0.6, Math.min(3, z)); render(); }

  function share() {
    var f = null;
    try { if (blob && window.File) f = new File([blob], name, { type: 'application/pdf' }); } catch (e) {}
    if (f && navigator.canShare && navigator.canShare({ files: [f] })) {
      navigator.share({ files: [f], title: name }).catch(function () {});
    } else {
      window.open(url, '_blank');
    }
  }

  function close(fromBtn) {
    token++;
    if (box) { box.remove(); box = null; }
    document.documentElement.style.overflow = oldOv;
    if (fromBtn) { try { if (history.state && history.state.pdfv) history.back(); } catch (e) {} }
  }
  window.addEventListener('popstate', function () { if (box) close(false); });

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var h = a.getAttribute('href') || '';
    if (!/\.pdf($|[?#])/i.test(h) && !/\.pdf$/i.test(a.getAttribute('download') || '')) return;
    if (!/\.pdf($|[?#])/i.test(h)) return;
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
    open(a.href, a.getAttribute('download') || a.getAttribute('data-f') || a.getAttribute('data-name') || '');
  }, true);
})();
