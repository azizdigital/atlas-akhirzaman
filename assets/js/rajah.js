/* Rajah lukisan sendiri (SVG, dwibahasa). Digunakan di Utama dan Galeri. */
(function () {
  'use strict';
  var A = window.AAZ, T = A.T;
  function teks(x, y, s, o) { o = o || {}; var b = String(s).split('|'); return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o.a || 'middle') + '" font-size="' + (o.z || 15) + '"' + (o.b ? ' font-weight="600"' : '') + ' fill="' + (o.f || 'var(--ink)') + '" font-family="' + (o.tj ? 'var(--tj)' : 'var(--bd)') + '">' + b.map(function (t, i) { return '<tspan x="' + x + '" dy="' + (i ? (o.z || 15) * 1.2 : 0) + '">' + A.esc(t) + '</tspan>'; }).join('') + '</text>'; }
  function svg(w, h, tajuk, isi, kl, hidup) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" role="' + (hidup ? 'group' : 'img') + '" aria-label="' + A.esc(tajuk) + '" class="' + (kl || '') + '">' + isi + '</svg>'; }
  A.rajah = {
    /* cakera sepuluh tanda besar; tiap nombor boleh ditekan */
    cakera: function (hidup, pilih) {
      var N = [['Dajjal', 'Dajjal'], ['Nabi Isa', 'Jesus (Isa)'], ['Yakjuj|Makjuj', 'Gog and|Magog'], ['Tanah runtuh|timur', 'Landslide|in the east'], ['Tanah runtuh|barat', 'Landslide|in the west'], ['Tanah runtuh Tanah Arab', 'Landslide in Arabia'], ['Asap', 'Smoke'], ['Binatang|melata', 'The Beast'], ['Matahari|dari barat', 'Sun from|the west'], ['Api', 'Fire']];
      var s = '<circle cx="350" cy="290" r="205" fill="none" stroke="var(--aks)" stroke-width="1.5"/><circle cx="350" cy="290" r="178" fill="none" stroke="var(--aks)" stroke-width="16" stroke-dasharray="1 17.64" opacity=".7"/><circle cx="350" cy="290" r="150" fill="var(--rail)" stroke="var(--line)"/>';
      for (var i = 0; i < 10; i++) { var a = (i * 36 - 90) * Math.PI / 180, c = Math.cos(a), sn = Math.sin(a), x = 350 + 205 * c, y = 290 + 205 * sn, on = i === pilih, n = N[i][A.lang === 'en' ? 1 : 0], lx = 350 + 238 * c, ly = 290 + 238 * sn, an = Math.abs(c) < .1 ? 'middle' : c > 0 ? 'start' : 'end', dua = n.indexOf('|') > 0; if (i === 0) ly -= 4; if (i === 5) ly += 16; else if (i && !dua) ly += 5; else if (dua) ly -= 3; s += '<g class="t"' + (hidup ? ' data-buka="tanda:besar-' + (i + 1) + '" role="button" tabindex="0" aria-label="' + (i + 1) + '. ' + A.esc(n.replace('|', ' ')) + '"' : '') + '><circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (on ? 27 : 22) + '" fill="' + (on ? 'var(--aks)' : 'var(--bg)') + '" stroke="var(--aks)" stroke-width="2"/>' + teks(x.toFixed(1), (y + 6).toFixed(1), i + 1, { z: 17, b: 1, f: on ? 'var(--aksi)' : 'var(--ink)' }) + teks(lx.toFixed(1), ly.toFixed(1), n, { a: an, f: on ? 'var(--aks)' : 'var(--ink)', b: on }) + '</g>'; }
      s += teks(350, 278, T('Sepuluh', 'Ten major'), { z: 32, tj: 1 }) + teks(350, 316, T('tanda besar', 'signs'), { z: 32, tj: 1 });
      return svg(700, 580, T('Cakera sepuluh tanda besar', 'Dial of the ten major signs'), s, 'cakera', hidup);
    },
    /* empat puluh hari Dajjal (hadis an-Nawwas, Muslim 2937) */
    hari40: function () {
      var s = teks(410, 44, T('Empat puluh hari Dajjal', 'The forty days of the Dajjal'), { z: 28, tj: 1 }), d = [[T('Hari 1', 'Day 1'), T('seperti setahun', 'like a year'), 354, 300], [T('Hari 2', 'Day 2'), T('seperti sebulan', 'like a month'), 30, 150], [T('Hari 3', 'Day 3'), T('seperti seminggu', 'like a week'), 7, 84], [T('37 hari', '37 days'), T('seperti hari biasa', 'like ordinary days'), 37, 170]], x = 58;
      d.forEach(function (q, i) { s += '<rect x="' + x + '" y="90" width="' + (q[3] - 8) + '" height="90" rx="8" fill="' + (i === 3 ? 'var(--lembut)' : 'var(--aks)') + '" opacity="' + [1, .82, .64, 1][i] + '"/>' + teks(x + (q[3] - 8) / 2, 143, q[2], { z: 26, b: 1, f: i === 3 ? 'var(--ink)' : 'var(--aksi)' }) + teks(x + (q[3] - 8) / 2, 212, q[0], { z: 16, b: 1 }) + teks(x + (q[3] - 8) / 2, 234, i === 2 ? T('seperti|seminggu', 'like|a week') : q[1], { z: 14, f: 'var(--ink2)' }); x += q[3]; });
      return svg(820, 330, T('Empat puluh hari Dajjal', 'The forty days of the Dajjal'), s + teks(410, 288, T('Jika dikira ikut hari biasa: kira-kira 428 hari, lebih kurang 14 setengah bulan qamari.', 'Counted in ordinary days: about 428 days, roughly 14 and a half lunar months.'), { z: 15 }) + teks(410, 312, T('Lebar kotak tidak ikut skala.', 'Box widths are not to scale.'), { z: 13, f: 'var(--ink2)' }));
    },
    /* cara baca status hadis dalam app */
    semakan: function () {
      var s = teks(410, 44, T('Bagaimana hadis disemak', 'How hadith were checked'), { z: 28, tj: 1 }), k = [[T('1. Nombor', '1. Number'), T('Cari nombor yang|ditulis buku', 'Look up the number|given in the book')], [T('2. Isi', '2. Content'), T('Banding isi hadis|dengan nota buku', 'Compare the text|with the book note')], [T('3. Darjat', '3. Grade'), T('Catat penilaian ulama|yang ada rekodnya', 'Record scholars\u2019 grades|where available')], [T('4. Status', '4. Status'), T('Sepadan, dibetulkan|atau belum disahkan', 'Match, corrected|or unverified')]];
      k.forEach(function (q, i) { var x = 30 + i * 195; s += '<rect x="' + x + '" y="90" width="175" height="130" rx="10" fill="var(--panel2)" stroke="var(--line)"/>' + teks(x + 87, 128, q[0], { z: 19, tj: 1, f: 'var(--aks)' }) + teks(x + 87, 162, q[1], { z: 14 }); if (i < 3) s += '<path d="M' + (x + 178) + ' 155h12m-5-5 5 5-5 5" fill="none" stroke="var(--aks)" stroke-width="2"/>'; });
      return svg(820, 260, T('Bagaimana hadis disemak', 'How hadith were checked'), s);
    }
  };
})();
