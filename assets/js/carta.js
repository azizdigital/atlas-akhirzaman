/* Carta salasilah: pokok SVG bersambung. Seret untuk alih, roda atau cubit untuk zum, tekan kotak untuk penerangan. */
(function () {
  'use strict';
  var A = window.AAZ, T = A.T, L = A.L, esc = A.esc, $ = A.$, LB = 176, TG = 58, JX = 20, JY = 54;
  function plain(o) { return o ? o[A.lang] || o.bm : ''; }
  function susun(a) { /* susun atur pokok: daun ikut turutan, induk di tengah */
    var x = 0, n = []; function jalan(q, d, ib) { q._d = d; q._ib = ib; n.push(q); if (!q.c.length) { q._x = x; x += LB + JX; } else { q.c.forEach(function (c) { jalan(c, d + 1, q); }); q._x = (q.c[0]._x + q.c[q.c.length - 1]._x) / 2; } q._y = d * (TG + JY); }
    a.forEach(function (r) { jalan(r, 0, null); x += 30; }); return { n: n, w: x - 30 - JX, h: Math.max.apply(0, n.map(function (q) { return q._y; })) + TG };
  }
  function pecah(s, m) { var w = s.split(' '), o = ['']; w.forEach(function (k) { var i = o.length - 1; if ((o[i] + ' ' + k).trim().length > m && o[i]) o.push(k); else o[i] = (o[i] + ' ' + k).trim(); }); return o.slice(0, 2); }
  function lukisCarta(S) {
    var m = susun(S.akar), g = '', k = '';
    m.n.forEach(function (q) { if (!q._ib) return; var a = q._ib, x1 = a._x + LB / 2, y1 = a._y + TG, x2 = q._x + LB / 2, y2 = q._y, my = y2 - JY / 2; g += '<path class="gr ' + q.k + '" data-g="' + q.id + '" d="M' + x1 + ' ' + y1 + 'V' + my + 'H' + x2 + 'V' + y2 + '"/>'; });
    m.n.forEach(function (q) { var t = pecah(plain(q.n), 21), s = plain(q.s), tn = t.length * 17 + (s ? 14 : 0), y = q._y + (TG - tn) / 2 + 13; k += '<g class="kt ' + q.k + (q.buka ? ' bk' : '') + '" data-kt="' + q.id + '" role="button" tabindex="0" aria-label="' + esc(plain(q.n)) + '"><rect x="' + q._x + '" y="' + q._y + '" width="' + LB + '" height="' + TG + '" rx="9"/>' + t.map(function (l, i) { return '<text x="' + (q._x + LB / 2) + '" y="' + (y + i * 17) + '">' + esc(l) + '</text>'; }).join('') + (s ? '<text class="sb" x="' + (q._x + LB / 2) + '" y="' + (y + t.length * 17 - 2) + '">' + esc(s.length > 30 ? s.slice(0, 29) + '…' : s) + '</text>' : '') + '</g>'; });
    return { h: '<svg role="group" aria-label="' + esc(plain(S.nama)) + '">' + g + k + '</svg>', m: m };
  }
  var kini = 'mahdi';
  A.hal.salasilah = function (el, l) {
    var D = A.D.salasilah, S = A.D.salasilahIdx[l.a[0]] || A.D.salasilahIdx[kini]; kini = S.id; var c = lukisCarta(S);
    el.innerHTML = A.kepala(T('Salasilah', 'Lineage'), T('Tekan satu kotak untuk penerangan dan rujukan. Seret untuk alih, cubit atau roda tetikus untuk zum.', 'Press a box for its explanation and references. Drag to move, pinch or scroll to zoom.')) +
      '<div class="tapis">' + D.map(function (x) { return '<a class="btn" href="#/salasilah/' + x.id + '" aria-current="' + (x.id === S.id) + '">' + L(x.nama) + '</a>'; }).join('') + '</div><p class="muted">' + L(S.nota) + '</p>' +
      '<div class="cartaw"><div class="carta" id="ct">' + c.h + '</div><div class="zum"><button class="btn ikon" data-cz=".75" aria-label="' + T('Zum masuk', 'Zoom in') + '">' + A.ik('tambah') + '</button><button class="btn ikon" data-cz="1.33" aria-label="' + T('Zum keluar', 'Zoom out') + '">' + A.ik('tolak') + '</button><button class="btn" data-cm>' + T('Muat', 'Fit') + '</button></div></div>' +
      '<ul class="ptj"><li><i class="s"></i>' + T('Kuat atau tercatat', 'Strong or recorded') + '</li><li><i class="k"></i>' + T('Khilaf', 'Disputed') + '</li><li><i class="d"></i>' + (S.id === 'kumpulan' ? T('Didakwa tanpa bukti', 'Claimed without evidence') : T('Ditolak buku teras', 'Rejected by the core books')) + '</li></ul><section class="blok" id="ci" aria-live="polite"></section>';
    var bx = $('ct'), s = bx.querySelector('svg'), W = c.m.w, H = c.m.h, v, ada = {}, J = {}, j0 = 0, gerak = 0; c.m.n.forEach(function (q) { ada[q.id] = q; });
    function vb() { s.setAttribute('viewBox', v.map(function (n) { return n.toFixed(1); }).join(' ')); }
    function muat(penuh) { var r = bx.clientHeight / bx.clientWidth, w = Math.max(W + 40, (H + 40) / r); if (!penuh && bx.clientWidth / w < .62) w = bx.clientWidth / .78; v = [W / 2 - w / 2, -20, w, w * r]; if (!penuh && w < W) v[0] = Math.max(-20, Math.min(W + 20 - w, c.m.n[0]._x + LB / 2 - w / 2)); vb(); }
    function zum(f, cx, cy) { var w = Math.min(Math.max(260, v[2] * f), W * 2 + 900), k = w / v[2]; cx = cx == null ? .5 : cx; cy = cy == null ? .5 : cy; v = [v[0] + v[2] * cx * (1 - k), v[1] + v[3] * cy * (1 - k), w, v[3] * k]; vb(); }
    function pilih(id, buka) { var q = ada[id]; if (!q) return; s.querySelectorAll('.on').forEach(function (x) { x.classList.remove('on'); }); for (var p = q; p; p = p._ib) { s.querySelector('[data-kt="' + p.id + '"]').classList.add('on'); var g = s.querySelector('[data-g="' + p.id + '"]'); g && g.classList.add('on'); } $('ci').innerHTML = '<h2>' + L(q.n) + '</h2>' + (q.s ? '<p class="muted">' + L(q.s) + '</p>' : '') + (q.i ? '<p>' + L(q.i) + '</p>' : '<p class="muted">' + T('Tiada catatan tambahan bagi nama ini.', 'No further note for this name.') + '</p>') + A.ruj(q.ruj) + (q.buka ? '<p style="margin-top:.8rem"><button class="btn pri" data-buka="' + q.buka + '">' + T('Buka butiran', 'Open details') + '</button></p>' : ''); if (buka && innerWidth <= 760) $('ci').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
    muat(); pilih({ mahdi: 'mahdi', isa: 'isa', bangsa: 'yakjuj', kumpulan: 'freemason' }[S.id] || S.akar[0].id);
    bx.addEventListener('wheel', function (e) { e.preventDefault(); var r = bx.getBoundingClientRect(); zum(e.deltaY > 0 ? 1.12 : .89, (e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height); }, { passive: false });
    bx.addEventListener('pointerdown', function (e) { J[e.pointerId] = [e.clientX, e.clientY]; j0 = 0; gerak = 0; });
    function gr(e) { if (!J[e.pointerId]) return; var a = J[e.pointerId], k = Object.keys(J), f = v[2] / bx.clientWidth; if (k.length === 1) { v[0] -= (e.clientX - a[0]) * f; v[1] -= (e.clientY - a[1]) * f; } gerak += Math.abs(e.clientX - a[0]) + Math.abs(e.clientY - a[1]); J[e.pointerId] = [e.clientX, e.clientY]; if (k.length === 2) { var p = J[k[0]], q = J[k[1]], d = Math.hypot(p[0] - q[0], p[1] - q[1]); if (j0) zum(j0 / d); j0 = d; } vb(); }
    function lp(e) { delete J[e.pointerId]; j0 = 0; } window.addEventListener('pointermove', gr); window.addEventListener('pointerup', lp); window.addEventListener('pointercancel', lp);
    bx.addEventListener('click', function (e) { var g = e.target.closest('[data-kt]'); if (g && gerak < 8) pilih(g.dataset.kt, true); });
    el.onclick = function (e) { var b = e.target.closest('[data-cz],[data-cm]'); if (!b) return; if (b.dataset.cz) zum(+b.dataset.cz); else muat(true); };
    A.nyahpasang = function () { el.onclick = null; window.removeEventListener('pointermove', gr); window.removeEventListener('pointerup', lp); window.removeEventListener('pointercancel', lp); };
  };
})();
