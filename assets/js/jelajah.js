/* Relik, Simbol dan kumpulan, Kajian mendalam. */
(function () {
  'use strict';
  var A = window.AAZ, T = A.T, L = A.L, esc = A.esc, $ = A.$;
  function g(o) { return o ? o[A.lang] || o.bm : ''; }
  /* ---------- lukisan simbol (bentuk umum, dilukis sendiri) ---------- */
  function sv(x) { return '<svg class="lk" viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">' + x + '</svg>'; }
  function bintang(n, r, l, p) { var o = []; for (var i = 0; i < n; i++) { var a = ((i * l) % n) * 2 * Math.PI / n + p; o.push((50 + r * Math.sin(a)).toFixed(1) + ' ' + (52 - r * Math.cos(a)).toFixed(1)); } return 'M' + o.join('L') + 'z'; }
  var LK = {
    templar: '<path d="M42 12h16l-4 30 34-4v24l-34-4 4 30H42l4-30-34 4V38l34 4z" fill="currentColor" stroke="none"/>',
    malta: '<path d="M50 50 38 12l12 8 12-8zM50 50l38-12-8 12 8 12zM50 50l12 38-12-8-12 8zM50 50 12 62l8-12-8-12z" fill="currentColor" stroke="none"/>',
    jangka: '<path d="M50 12 24 78M50 12l26 66M50 12v-4M18 48l32 32 32-32M26 48l24 24 24-24"/><circle cx="50" cy="14" r="4" fill="currentColor"/>',
    mata: '<path d="M50 14 10 84h80zM30 62c10-14 30-14 40 0-10 12-30 12-40 0z"/><circle cx="50" cy="61" r="6" fill="currentColor"/><path d="M50 6V2M22 16l-4-6M78 16l4-6"/>',
    horus: '<path d="M10 34c22-14 52-14 80 0M12 50c18-18 48-18 68-2-20 16-48 18-68 2z"/><circle cx="46" cy="47" r="9" fill="currentColor"/><path d="M44 62c0 10-2 18-8 24M56 60c4 14 14 22 26 20 6-2 6-10 0-11-4 0-6 4-4 6"/>',
    piramid: '<path d="M50 14 8 84h84zM50 14l14 70M22 60h38M34 40h22"/>',
    obelisk: '<path d="M50 8 40 20l-4 62h28l-4-62zM28 82h44v8H28zM40 20h20"/>',
    pentagram: '<path d="' + bintang(5, 40, 2, 0) + '"/>',
    heksagram: '<path d="' + bintang(3, 40, 1, 0) + bintang(3, 40, 1, Math.PI) + '"/>',
    n666: '<text x="50" y="62" text-anchor="middle" font-size="38" font-family="var(--tj)" fill="currentColor" stroke="none">666</text>',
    ankh: '<path d="M50 48c-26-14-18-38 0-38s26 24 0 38zM50 48v42M26 56h48" stroke-width="6"/>',
    ular: '<path d="M62 20a33 33 0 1 1-20-2" stroke-width="7"/><path d="M42 18l16-7 8 9-10 7z" fill="currentColor"/>',
    salibt: '<path d="M50 10v80M28 66h44" stroke-width="6"/>',
    tengkorak: '<path d="M28 42c0-34 44-34 44 0 0 8-6 10-6 16H34c0-6-6-8-6-16z"/><circle cx="41" cy="40" r="5" fill="currentColor"/><circle cx="59" cy="40" r="5" fill="currentColor"/><path d="M44 58v6M50 58v6M56 58v6M18 68l64 22M82 68 18 90" />',
    burung: '<path d="M28 84V34c0-14 8-18 22-18s22 4 22 18v50zM28 34l-4-18 14 6M72 34l4-18-14 6M46 52l4 8 4-8zM36 70h28M36 78h28"/><circle cx="40" cy="40" r="8"/><circle cx="60" cy="40" r="8"/><circle cx="40" cy="40" r="2.5" fill="currentColor"/><circle cx="60" cy="40" r="2.5" fill="currentColor"/>',
    swastika: '<path d="M50 14v72M14 50h72M50 14h30M86 50v30M50 86H20M14 50V20" stroke-width="5"/>',
    panji: '<path d="M24 10v82M24 14h54l-10 18 10 18H24z"/><path d="M24 14h54l-10 18 10 18H24z" fill="currentColor"/>',
    cawan: '<path d="M26 14h48c0 26-8 38-24 38S26 40 26 14zM50 52v24M32 84c4-8 32-8 36 0z"/>',
    tabut: '<path d="M18 44h64v32H18zM8 60h84M24 44c0-14 10-20 22-14M76 44c0-14-10-20-22-14M18 52h64"/>',
    mawar: '<path d="M50 8v84M22 40h56" stroke-width="6"/><circle cx="50" cy="40" r="13" fill="var(--panel)"/><path d="M50 34c6 0 8 8 0 12-8-4-6-12 0-12z"/>',
    priori: '<path d="M50 12c10 14 12 24 4 38h20c-2 6-10 8-18 6l4 14c-4 6-6 10-10 16-4-6-6-10-10-16l4-14c-8 2-16 0-18-6h20c-8-14-6-24 4-38z"/>',
    n13: '<text x="50" y="62" text-anchor="middle" font-size="34" font-family="var(--tj)" fill="currentColor" stroke="none">13·33</text>',
    pokok: '<path d="M50 90V50M50 66 34 54M50 60l16-12"/><path d="M26 50c-10-2-10-16 0-18 0-14 18-18 24-8 8-10 26-4 24 10 10 4 8 18-4 18-8 8-18 6-22 0-6 6-18 6-22-2z"/>',
    suria: '<circle cx="50" cy="52" r="17"/><path d="M50 24V12M50 92V80M22 52H10M90 52H78M30 32l-8-8M78 80l-8-8M70 32l8-8M22 80l8-8"/>',
    sungai: '<path d="M22 50L42 18l10 14 8-10 20 28z" fill="currentColor"/><path d="M6 62c10-8 18-8 28 0s18 8 28 0 18-8 32 0M6 78c10-8 18-8 28 0s18 8 28 0 18-8 32 0"/>',
    gua: '<path d="M8 84C12 44 28 18 50 18s38 26 42 66zM34 84c0-20 6-32 16-32s16 12 16 32z"/><path d="M34 84c0-20 6-32 16-32s16 12 16 32z" fill="currentColor"/><circle cx="76" cy="18" r="7"/>',
    alkimia: '<circle cx="50" cy="50" r="38"/><path d="M50 14 19 70h62z"/><path d="M34 44h32v26H34z"/><circle cx="50" cy="57" r="10"/>'
  };
  A.lukisan = function (n) { return LK[n] ? sv(LK[n]) : ''; };
  function rupa(x) { var f = A.D.gambarIdx[(x.gambar || [])[0]]; return x.lukis && LK[x.lukis] ? sv(LK[x.lukis]) : f ? '<img src="' + f.fail + '" alt="" loading="lazy">' : '<span class="mono">' + esc(g(x.nama).replace(/^(The|Kesatria|Mesyuarat|Angka) /, '').charAt(0)) + '</span>'; }
  var JS = { simbol: ['Simbol', 'Symbols'], kumpulan: ['Kumpulan', 'Groups'], kisah: ['Kisah', 'Stories'], agama: ['Akhir zaman dalam agama lain', 'End times in other religions'] };
  A.hal.simbol = function (el, l) {
    var j = JS[l.a[0]] ? l.a[0] : 'simbol', S = A.D.simbol;
    el.innerHTML = A.kepala(T('Simbol dan kumpulan rahsia', 'Symbols and secret groups'), T('Setiap entri memisahkan tiga perkara: sejarah yang tercatat, apa kata buku, dan hasil semakan.', 'Each entry separates three things: recorded history, what the books say, and the result of checking.')) + '<div class="tapis" role="group">' + Object.keys(JS).map(function (k) { return '<a class="btn" href="#/simbol/' + k + '" aria-current="' + (k === j) + '">' + T.apply(null, JS[k]) + ' ' + S.filter(function (x) { return x.jenis === k; }).length + '</a>'; }).join('') + '</div>' +
      '<p class="muted">' + T('Bentuk mata, segi tiga atau bintang pada logo bukan bukti pertalian dengan Dajjal. Jangan tuduh orang atau syarikat berdasarkan simbol.', 'An eye, triangle or star in a logo is not proof of a link with the Dajjal. Do not accuse people or companies because of a symbol.') + '</p><div class="smb">' + S.filter(function (x) { return x.jenis === j; }).map(function (x) { return '<button data-buka="simbol:' + x.id + '"><span class="rp">' + rupa(x) + '</span><b class="tj">' + L(x.nama) + '</b><span class="muted">' + L(x.gelaran) + '</span>' + (x.tahun ? '<span class="kecil muted">' + L(x.tahun) + '</span>' : '') + '</button>'; }).join('') + '</div>' + (j === 'kumpulan' ? '<p><a class="btn" href="#/salasilah/kumpulan">' + T('Lihat carta: dakwaan dan rekod', 'See the chart: claims and records') + '</a></p>' : '');
  };
  A.popSimbol = function (x) {
    return [x.nama, '<div class="sph"><span class="rp">' + rupa(x) + '</span><div><p>' + L(x.gelaran) + '</p><p class="muted">' + [T.apply(null, JS[x.jenis]), L(x.tahun)].filter(Boolean).join(' · ') + '</p></div></div>' + '<h3>' + T(x.jenis === 'agama' ? 'Apa yang dipercayai' : 'Sejarah yang tercatat', x.jenis === 'agama' ? 'What is believed' : 'Recorded history') + '</h3>' + A.para(x.isi) + (x.buku ? '<div class="lain"><b>' + T('Apa kata buku', 'What the books say') + '</b>' + L(x.buku) + '</div>' : '') + (x.semak ? '<div class="smk"><b>' + T('Hasil semakan', 'Result of checking') + '</b>' + L(x.semak) + '</div>' : '') + A.fotoBaris(x.gambar) + A.sub(T('Berkaitan', 'Related'), A.cipp('simbol', x.kait, A.D.simbolIdx, 'nama')) + A.sub(T('Disebut dalam buku', 'Mentioned in the books'), A.ruj(x.ruj)) + sumber(x.pautan)];
  };
  function sumber(p) { return p && p.length ? '<p class="muted kecil pautan">' + T('Semakan sejarah: ', 'History checked against: ') + p.map(function (u) { return esc(u.replace(/^https?:\/\/(www\.)?/, '')); }).join('; ') + '</p>' : ''; }

  /* ---------- relik ---------- */
  var CS = { sahih: ['Sahih', 'Authentic', 'sahih'], khilaf: ['Khilaf', 'Disputed', 'hasan'], ditolak: ['Ditolak', 'Rejected', 'salah'] }, rc = '', rs = 'islam';
  function tag(c) { return '<span class="tag ' + CS[c][2] + '">' + T(CS[c][0], CS[c][1]) + '</span>'; }
  A.hal.relik = function (el) {
    var R = A.D.relik;
    function lukis() {
      var a = R.filter(function (x) { return x.src === rs; }), k = {}; a.forEach(function (x) { k[x.c] = (k[x.c] || 0) + 1; }); if (rc && !k[rc]) rc = '';
      el.innerHTML = A.kepala(T('Relik dan tapak', 'Relics and sites'), T('Peninggalan dan tempat yang dikaitkan dengan kisah akhir zaman. Foto dan nota asal daripada Atlas Sirah.', 'Remains and places linked with end-times accounts. Photos and base notes come from Atlas Sirah.')) + '<div class="tapis"><button class="btn" data-rs="islam" aria-pressed="' + (rs === 'islam') + '">' + T('Sumber Islam', 'Islamic sources') + ' ' + R.filter(function (x) { return x.src === 'islam'; }).length + '</button><button class="btn" data-rs="bukan" aria-pressed="' + (rs === 'bukan') + '">' + T('Sumber bukan Islam', 'Non-Islamic sources') + ' ' + R.filter(function (x) { return x.src === 'bukan'; }).length + '</button><span class="pmh"></span><button class="btn" data-rc="" aria-pressed="' + !rc + '">' + T('Semua', 'All') + '</button>' + Object.keys(CS).filter(function (c) { return k[c]; }).map(function (c) { return '<button class="btn" data-rc="' + c + '" aria-pressed="' + (rc === c) + '">' + T(CS[c][0], CS[c][1]) + ' ' + k[c] + '</button>'; }).join('') + '</div>' +
        (rs === 'bukan' ? '<div class="awasi"><b>' + T('Bukan sumber agama kita', 'Not a source of our religion') + '</b>' + T('Bahagian ini daripada tradisi Yahudi, Kristian atau arkeologi. Tanda Sahih, Khilaf dan Ditolak ialah penilaian dari sudut Islam.', 'This part comes from Jewish or Christian tradition or from archaeology. The labels are judgements from an Islamic standpoint.') + '</div>' : '') +
        '<div class="rlk">' + a.filter(function (x) { return !rc || x.c === rc; }).map(function (x) { var f = A.D.gambarIdx[x.gambar[0]]; return '<button data-buka="relik:' + x.id + '">' + (f ? '<img src="' + f.fail + '" alt="" loading="lazy">' : '<span class="tiadaf">' + A.ik('gerbang') + '</span>') + '<span class="rt"><span>' + tag(x.c) + (x.trad ? ' <span class="tag">' + esc(x.trad) + '</span>' : '') + '</span><b class="tj">' + L(x.nama) + '</b><span class="muted kecil">' + L(x.lokasi) + '</span><span>' + L(x.kaitan) + '</span></span></button>'; }).join('') + '</div>';
    }
    lukis(); el.onclick = function (e) { var b = e.target.closest('[data-rs],[data-rc]'); if (!b) return; if (b.dataset.rs) { rs = b.dataset.rs; rc = ''; } else rc = b.dataset.rc; lukis(); }; A.nyahpasang = function () { el.onclick = null; };
  };
  A.popRelik = function (x) { return [x.nama, A.fotoBaris(x.gambar) + '<div class="row" style="margin-bottom:.7rem">' + tag(x.c) + (x.trad ? '<span class="tag">' + esc(x.trad) + '</span>' : '') + '<span class="muted kecil">' + L(x.lokasi) + '</span></div><h3>' + T('Kaitan dengan akhir zaman', 'Link with the end times') + '</h3><p>' + L(x.kaitan) + '</p><h3>' + T('Nota penyusun', 'Compiler\u2019s note') + '</h3><p>' + L(x.nota) + '</p>' + A.sub(T('Peristiwa', 'Events'), A.cipp('garis', x.garis, A.D.garisIdx, 'tajuk')) + A.sub('Hadis', A.cipp('hadis', x.hadis, A.D.hadisIdx, 'tajuk')) + (x.tempat ? '<p style="margin-top:1rem"><button class="btn" data-ke="peta/' + x.tempat + '">' + T('Lihat pada peta', 'Show on map') + '</button></p>' : '') + sumber(x.pautan)]; };

  /* ---------- kajian mendalam ---------- */
  var KK = { mahdi: ['Al-Mahdi dan perang besar', 'The Mahdi and the great battle'], besar: ['Sepuluh tanda besar', 'The ten major signs'], kecil: ['Tanda kecil ikut tema', 'Minor signs by theme'], selepas: ['Selepas sangkakala', 'After the trumpet'] };
  A.hal.kajian = function (el, l) {
    if (A.D.kajianIdx[l.a[0]]) return baca(el, l);
    el.innerHTML = A.kepala(T('Kajian mendalam', 'In-depth studies'), T('Setiap topik digabungkan daripada beberapa buku, dengan halaman rujukan, khilaf dan soalan lazim.', 'Each topic draws several books together, with page references, disputed points and common questions.')) + Object.keys(KK).map(function (k) { var a = A.D.kajian.filter(function (x) { return x.kumpulan === k; }); return a.length ? '<h2 class="tjk">' + T.apply(null, KK[k]) + '</h2><div class="kjl">' + a.map(function (x) { var f = A.D.gambarIdx[x.gambar]; return '<a href="#/kajian/' + x.id + '">' + (f ? '<img src="' + f.fail + '" alt="" loading="lazy">' : '<span class="tiadaf">' + A.ik('kanta') + '</span>') + '<span class="rt"><b class="tj">' + L(x.tajuk) + '</b><span>' + L(x.ringkas) + '</span><span class="muted kecil">' + x.n + T(' bahagian, ', ' sections, ') + x.f + T(' soalan lazim', ' questions') + '</span></span></a>'; }).join('') + '</div>' : ''; }).join('');
  };
  function baca(el, l) {
    var id = l.a[0], hidup = true; el.innerHTML = '<p class="muted">' + T('Membuka…', 'Opening…') + '</p>'; var pem = null; A.nyahpasang = function () { hidup = false; pem && pem.disconnect(); el.onclick = null; };
    A.muatKajian(id).then(function (K) {
      if (!hidup) return; var a = A.D.kajian, n = a.map(function (x) { return x.id; }).indexOf(id), k = K.kait || {};
      el.innerHTML = A.kepala(L(K.tajuk), L(K.ringkas), '<a class="btn" href="#/kajian">' + T('Semua kajian', 'All studies') + '</a>', K.gambar) +
        '<div class="baca"><details class="db"' + (matchMedia('(min-width:981px)').matches ? ' open' : '') + '><summary>' + T('Isi kajian', 'Contents') + '</summary><div class="isi-bab">' + K.bahagian.map(function (b, i) { return '<button data-lp="' + i + '">' + L(b.h) + '</button>'; }).join('') + '<button data-lp="faq">' + T('Soalan lazim', 'Common questions') + '</button></div></details><article class="teks">' +
        K.bahagian.map(function (b, i) { return '<section id="kb' + i + '"><h2>' + L(b.h) + '</h2>' + b.p.map(function (p) { return p.t === 'lain' ? '<div class="lain"><b>' + T('Pendapat lain', 'Another view') + '</b>' + L(p) + '</div>' : p.t === 'awas' ? '<div class="awasi"><b>' + T('Catatan', 'Note') + '</b>' + L(p) + '</div>' : '<p>' + L(p) + '</p>'; }).join('') + A.fotoBaris(b.gambar) + A.ruj(b.ruj) + '</section>'; }).join('') +
        '<section id="kbfaq"><h2>' + T('Soalan lazim', 'Common questions') + '</h2>' + K.faq.map(function (f) { return '<details class="faq"><summary>' + L(f.s) + '</summary><p>' + L(f.j) + '</p>' + A.ruj(f.ruj) + '</details>'; }).join('') + '</section>' +
        A.sub(T('Peristiwa', 'Events'), A.cipp('garis', k.garis, A.D.garisIdx, 'tajuk')) + A.sub(T('Figura', 'Figures'), A.cipp('tokoh', k.tokoh, A.D.tokohIdx, 'nama')) + A.sub(T('Tempat', 'Places'), A.cipp('tempat', k.tempat, A.D.tempatIdx, 'nama')) + A.alatan('kajian:' + id, K.tajuk[A.lang]) +
        '<div class="row" style="margin-top:1rem">' + (n > 0 ? '<a class="btn" href="#/kajian/' + a[n - 1].id + '">' + T('Sebelum: ', 'Previous: ') + L(a[n - 1].tajuk) + '</a>' : '') + '<span class="grow"></span>' + (n < a.length - 1 ? '<a class="btn pri" href="#/kajian/' + a[n + 1].id + '">' + T('Seterusnya: ', 'Next: ') + L(a[n + 1].tajuk) + '</a>' : '') + '</div></article></div>';
      function lompat(i) { var t = $('kb' + i); if (t) { t.scrollIntoView(); t.classList.add('sasar'); } }
      el.onclick = function (e) { var b = e.target.closest('[data-lp]'); if (b) lompat(b.dataset.lp); };
      if (l.q.i != null) lompat(l.q.i === 'faq' ? 'faq' : parseInt(l.q.i, 10));
      if (window.IntersectionObserver) { pem = new IntersectionObserver(function (x) { x.forEach(function (q) { if (q.isIntersecting) el.querySelectorAll('[data-lp]').forEach(function (b) { b.setAttribute('aria-current', 'kb' + b.dataset.lp === q.target.id); }); }); }, { rootMargin: '-10% 0px -75% 0px' }); el.querySelectorAll('.teks>section').forEach(function (s) { pem.observe(s); }); }
    }).catch(function () { el.innerHTML = '<p>' + T('Kajian ini belum ada dalam salinan offline. Buka Tetapan dan muat turun fail yang hilang.', 'This study is not in the offline copy yet. Open Settings and download the missing files.') + '</p>'; });
  }
})();
