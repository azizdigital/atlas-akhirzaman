/* Peta gaya lama: garis pantai sebenar (Natural Earth, domain awam), hiasan dilukis sendiri. Tarik, cubit, zum; tekan tempat = bulatan merah. */
(function () {
  'use strict';
  var A = window.AAZ, T = A.T, L = A.L, esc = A.esc;
  function xy(lon, lat) { var p = A.peta0; return [(lon - p.lon0) * p.kx, (p.lat1 - lat) * p.ky]; }
  var WIL = [[38.4, 26.6, 'HIJAZ', 'HIJAZ', 16, 58], [45.6, 23.2, 'NAJD', 'NAJD', 17], [46.3, 15.9, 'YAMAN', 'YEMEN', 17], [53.5, 31.2, 'PARSI', 'PERSIA', 20], [29.6, 27.2, 'MESIR', 'EGYPT', 20], [32.5, 39.2, 'RUM', 'RUM', 20], [73.5, 25, 'HIND', 'HIND', 20]];
  var LAUT = [[18.5, 34.6, 'Laut Mediterranean|(Laut Syam)', 'Mediterranean|(Sea of Sham)'], [64, 17, 'Laut Arab', 'Arabian Sea'], [38.1, 20.2, 'Laut Merah', 'Red Sea', 62], [51.3, 27.2, 'Teluk', 'Gulf', 45], [34.5, 43.3, 'Laut Hitam', 'Black Sea']];
  /* banjaran utama: anggaran garis tengah, untuk hiasan */
  var GUNUNG = [[[45, 37.5], [47, 34.5], [50, 31.8], [53, 29.5]], [[31, 37.2], [35, 37.7], [38, 38.2]], [[50, 36.4], [53, 36], [56, 37]], [[41, 19.6], [42.8, 17.8], [44, 15]], [[36.8, 28], [38, 25.8]], [[66, 35], [69.5, 36], [72, 37]], [[42, 42.8], [46, 42.2]], [[13, 43], [15.5, 41]]];
  function gunung() { var o = ''; GUNUNG.forEach(function (g) { for (var i = 1; i < g.length; i++) { var a = xy(g[i - 1][0], g[i - 1][1]), b = xy(g[i][0], g[i][1]), n = Math.max(2, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 20)); for (var k = 0; k < n; k++) { var x = a[0] + (b[0] - a[0]) * k / n + (k % 2 ? 4 : -4), y = a[1] + (b[1] - a[1]) * k / n; o += 'M' + (x - 8).toFixed(1) + ',' + (y + 5).toFixed(1) + 'l8,-13 8,13m-5,-6l3,6m-1,-10l4,8'; } } }); return '<path d="' + o + '" fill="none" stroke="var(--garis)" stroke-width="1.3" opacity=".6" stroke-linejoin="round"/>'; }
  function kompas(x, y, r) { var o = '<g opacity=".8" transform="translate(' + x + ' ' + y + ')"><circle r="' + r + '" fill="none" stroke="var(--garis)" stroke-width="1.5"/><circle r="' + r * .72 + '" fill="none" stroke="var(--garis)" stroke-width=".8"/>'; for (var i = 0; i < 8; i++) { var q = i % 2 ? .6 : 1; o += '<path transform="rotate(' + i * 45 + ')" d="M0,' + (-r * q) + 'L' + r * .13 + ',' + (-r * .16) + 'L0,0Z" fill="var(--garis)"/><path transform="rotate(' + i * 45 + ')" d="M0,' + (-r * q) + 'L' + (-r * .13) + ',' + (-r * .16) + 'L0,0Z" fill="var(--darat)" stroke="var(--garis)" stroke-width=".8"/>'; } return o + '<text y="' + (-r - 9) + '" text-anchor="middle" font-size="24" style="font-family:var(--tj)">' + T('U', 'N') + '</text></g>'; }
  function dasar() {
    var p = A.peta0, o = '<rect x="-3000" y="-3000" width="9000" height="9000" fill="var(--laut)"/>', c = xy(63, 14.2);
    for (var i = 0; i < 16; i++) { var a = i * Math.PI / 8; o += '<path d="M' + c + 'l' + (2600 * Math.cos(a)).toFixed(0) + ',' + (2600 * Math.sin(a)).toFixed(0) + '" stroke="var(--grid)" stroke-width="1"/>'; }
    [[15, .07], [9, .1], [4, .18]].forEach(function (w) { o += '<path d="' + p.darat + '" fill="none" stroke="var(--garis)" stroke-width="' + w[0] + '" stroke-opacity="' + w[1] + '" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>'; });
    o += '<path vector-effect="non-scaling-stroke" d="' + p.darat + '" fill="var(--darat)" stroke="var(--garis)" stroke-width="1.2" stroke-linejoin="round" fill-rule="evenodd"/><path vector-effect="non-scaling-stroke" d="' + p.sungai + '" fill="none" stroke="var(--sungai)" stroke-width="1.1"/><path vector-effect="non-scaling-stroke" d="' + p.tasik + '" fill="var(--laut)" stroke="var(--garis)" stroke-width=".9"/>' + gunung() + kompas(c[0], c[1], 74);
    WIL.forEach(function (w) { var q = xy(w[0], w[1]); o += '<text class="wil" text-anchor="middle" style="font-size:calc(' + (w[4] + 9) + 'px * var(--wz,1))" transform="translate(' + q[0].toFixed(0) + ' ' + q[1].toFixed(0) + ') rotate(' + (w[5] || 0) + ')">' + T(w[2], w[3]) + '</text>'; });
    LAUT.forEach(function (w) { var q = xy(w[0], w[1]); o += '<g transform="translate(' + q[0].toFixed(0) + ' ' + q[1].toFixed(0) + ') rotate(' + (w[4] || 0) + ')" opacity=".75">' + T(w[2], w[3]).split('|').map(function (s, i) { return '<text text-anchor="middle" y="' + i * 24 + '" style="font-size:calc(20px * var(--wz,1));font-family:var(--tj);font-style:italic">' + s + '</text>'; }).join('') + '</g>'; });
    return o;
  }
  A.PANDANG = { semua: [43, 29.5, 58], syam: [35.9, 33.2, 8], hijaz: [40, 23.5, 12], iraq: [44.5, 33.5, 15], khurasan: [59, 34.5, 22], yaman: [45.5, 15.5, 13], rum: [28.5, 39.5, 20] };
  /* el: bekas; o: {pilih, padaPilih(id), hidup, laluan} */
  A.lukisPeta = function (el, o) {
    o = o || {}; var p = A.peta0, W = p.w, H = p.h, D = A.D;
    el.innerHTML = '<svg role="' + (o.hidup === false ? 'img' : 'group') + '" aria-label="' + T('Peta gaya lama Tanah Arab, Syam, Iraq dan Khurasan', 'Old-style map of Arabia, Sham, Iraq and Khorasan') + '" preserveAspectRatio="xMidYMid slice"><g>' + dasar() + '</g><g class="lal"></g><g class="tt"></g><g class="pl"></g></svg>';
    var s = el.querySelector('svg'), gT = s.querySelector('.tt'), gP = s.querySelector('.pl'), gL = s.querySelector('.lal'), V = { x: 0, y: 0, w: W }, pilih = null, laluan = null, mati = false;
    function nis() { var r = s.getBoundingClientRect(); return { w: r.width || 800, h: r.height || 500 }; }
    function sah() { var r = nis(), k = r.h / r.w; V.w = Math.min(Math.max(V.w, 60), Math.min(W, H / k)); V.x = Math.min(Math.max(V.x, 0), W - V.w); V.y = Math.min(Math.max(V.y, 0), H - V.w * k); s.setAttribute('viewBox', V.x.toFixed(2) + ' ' + V.y.toFixed(2) + ' ' + V.w.toFixed(2) + ' ' + (V.w * k).toFixed(2)); return r; }
    function tt() {
      s.style.setProperty('--wz', Math.min(1.1, Math.max(.16, V.w / 1300)).toFixed(3)); var r = sah(), k = V.w / r.w, kotak = [], h = '';
      function letak(b) { for (var i = 0; i < kotak.length; i++) { var c = kotak[i]; if (b[0] < c[2] && b[2] > c[0] && b[1] < c[3] && b[3] > c[1]) return false; } kotak.push(b); return true; }
      var sen = D.tempat.slice().sort(function (a, b) { return (b.id === pilih) - (a.id === pilih) || (a.aras || 2) - (b.aras || 2); });
      sen.forEach(function (t) {
        var q = xy(t.lon, t.lat), sx = (q[0] - V.x) / k, sy = (q[1] - V.y) / k; if (sx < -60 || sy < -30 || sx > r.w + 60 || sy > r.h + 30) return;
        var n = (t.nama[A.lang] || t.nama.bm), w = n.length * 7.6 + 10, on = t.id === pilih, sisi = null;
        if (!on && !letak([sx - 8, sy - 8, sx + 8, sy + 8]) && (t.aras || 2) > 1) return; if (on) kotak.push([sx - 24, sy - 24, sx + 24, sy + 24]);
        var g = on ? 28 : 11; [[g, 5, 'start', sx + g, sy - 9, sx + g + w, sy + 9], [-g, 5, 'end', sx - g - w, sy - 9, sx - g, sy + 9], [0, -g - 2, 'middle', sx - w / 2, sy - g - 18, sx + w / 2, sy - g], [0, g + 14, 'middle', sx - w / 2, sy + g, sx + w / 2, sy + g + 18]].some(function (c) { if (letak([c[3], c[4], c[5], c[6]])) { sisi = c; return true; } return false; });
        h += '<g class="tp" data-tp="' + t.id + '"' + (o.hidup === false ? '' : ' role="button" tabindex="0"') + ' aria-label="' + esc(n) + (t.anggaran ? T(' (anggaran)', ' (approximate)') : '') + '" transform="translate(' + q[0].toFixed(2) + ' ' + q[1].toFixed(2) + ') scale(' + k.toFixed(4) + ')"><circle r="20" fill="transparent"/>' + (t.anggaran ? '<circle class="titik" r="8" fill="none" stroke="var(--tint)" stroke-width="2" stroke-dasharray="4 3"/>' : '<circle class="titik" r="5.5" fill="var(--tint)" stroke="var(--darat)" stroke-width="1.5"/>') + (sisi ? '<text x="' + sisi[0] + '" y="' + sisi[1] + '" text-anchor="' + sisi[2] + '" font-size="' + (on ? 16 : 14) + '" font-weight="' + (on || t.aras === 1 ? 600 : 400) + '" stroke="var(--darat)" stroke-width="3.5" stroke-linejoin="round" paint-order="stroke">' + esc(n) + '</text>' : '') + '</g>';
      });
      gT.innerHTML = h; var z = D.tempatIdx[pilih]; if (z) { var q = xy(z.lon, z.lat); gP.innerHTML = '<g transform="translate(' + q[0].toFixed(2) + ' ' + q[1].toFixed(2) + ') scale(' + k.toFixed(4) + ')" pointer-events="none"><circle class="bulat" r="23" fill="none" stroke="var(--merah)" stroke-width="4"/></g>'; } else gP.innerHTML = '';
      if (laluan) { gL.innerHTML = '<path d="M' + laluan.titik.map(function (c) { return xy(c[0], c[1]).map(function (n) { return n.toFixed(1); }).join(','); }).join('L') + '" fill="none" stroke="var(--merah)" stroke-width="' + 3 * k + '" stroke-dasharray="' + 9 * k + ' ' + 6 * k + '" stroke-linejoin="round"/>'; } else gL.innerHTML = '';
    }
    var minta = 0; function nanti() { if (!minta) minta = requestAnimationFrame(function () { minta = 0; if (!mati) tt(); }); }
    var api = { ke: function (lon, lat, lebar) { var r = nis(), c = xy(lon, lat); V.w = lebar * p.kx; V.x = c[0] - V.w / 2; V.y = c[1] - V.w * r.h / r.w / 2; tt(); }, pandang: function (n) { var v = A.PANDANG[n]; api.ke(v[0], v[1], v[2]); }, pilih: function (id, gerak) { pilih = id; var t = D.tempatIdx[id]; if (t && gerak) api.ke(t.lon, t.lat, Math.min(V.w / p.kx, D.tempat.some(function (q) { return q.id !== id && Math.hypot(q.lon - t.lon, q.lat - t.lat) < 1.3; }) ? 9 : 22)); else tt(); }, zum: function (f) { var r = nis(), k = r.h / r.w, cx = V.x + V.w / 2, cy = V.y + V.w * k / 2; V.w *= f; sah(); V.x = cx - V.w / 2; V.y = cy - V.w * k / 2; tt(); }, laluan: function (l) { laluan = l; tt(); }, tamat: function () { mati = true; ro && ro.disconnect(); } };
    if (o.hidup !== false) {
      var jari = {}, gerak = 0, jr0 = 0;
      s.addEventListener('pointerdown', function (e) { jari[e.pointerId] = [e.clientX, e.clientY]; if (Object.keys(jari).length === 1) gerak = 0; jr0 = 0; });
      s.addEventListener('pointermove', function (e) { if (!jari[e.pointerId]) return; var r = nis(), k = V.w / r.w, a = jari[e.pointerId], ids = Object.keys(jari); if (ids.length === 1) { var dx = e.clientX - a[0], dy = e.clientY - a[1]; gerak += Math.abs(dx) + Math.abs(dy); if (gerak > 6) { try { s.setPointerCapture(e.pointerId); } catch (x) { /* */ } V.x -= dx * k; V.y -= dy * k; nanti(); } jari[e.pointerId] = [e.clientX, e.clientY]; } else if (ids.length === 2) { jari[e.pointerId] = [e.clientX, e.clientY]; var b = jari[ids[0]], c = jari[ids[1]], j = Math.hypot(b[0] - c[0], b[1] - c[1]); if (jr0) zumDi((b[0] + c[0]) / 2, (b[1] + c[1]) / 2, jr0 / j); jr0 = j; gerak = 99; } });
      ['pointerup', 'pointercancel'].forEach(function (n) { s.addEventListener(n, function (e) { delete jari[e.pointerId]; jr0 = 0; }); });
      s.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse' && !e.buttons) jari = {}; });
      var zumDi = function (cx, cy, f) { var b = s.getBoundingClientRect(), k = V.w / b.width, mx = V.x + (cx - b.left) * k, my = V.y + (cy - b.top) * k, w0 = V.w; V.w *= f; sah(); var f2 = V.w / w0; V.x = mx - (cx - b.left) * k * f2; V.y = my - (cy - b.top) * k * f2; nanti(); };
      s.addEventListener('wheel', function (e) { e.preventDefault(); zumDi(e.clientX, e.clientY, e.deltaY > 0 ? 1.18 : .85); }, { passive: false });
      s.addEventListener('click', function (e) { var g = e.target.closest('.tp'); if (gerak > 6) return; if (g) { api.pilih(g.dataset.tp); o.padaPilih && o.padaPilih(g.dataset.tp); } });
    }
    var ro = window.ResizeObserver ? new ResizeObserver(nanti) : null; ro && ro.observe(el);
    var v = o.pandang || 'semua'; if (o.pilih) { pilih = o.pilih; } api.pandang(v); return api;
  };
})();
