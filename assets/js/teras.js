/* Teras: bahasa, simpanan pengguna, laluan halaman, popup, carian. Semua fail berkongsi objek AAZ. */
(function () {
  'use strict';
  var A = window.AAZ = { hal: {}, D: null, buku: {} };
  var R = document.documentElement;
  A.$ = function (id) { return document.getElementById(id); };
  A.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  A.ls = { get: function (k, d) { try { var v = localStorage.getItem('aaz_' + k); return v === null ? d : v; } catch (e) { return d; } }, set: function (k, v) { try { localStorage.setItem('aaz_' + k, v); return true; } catch (e) { return false; } } };
  A.lang = A.ls.get('lang', 'bm') === 'en' ? 'en' : 'bm';
  /* L = teks dua bahasa daripada data; T = teks antara muka */
  A.L = function (o) { return o == null ? '' : A.esc(typeof o === 'string' ? o : o[A.lang] || o.bm || '').replace(/\*([^*\n]+)\*/g, '<em>$1</em>'); };
  A.T = function (bm, en) { return A.lang === 'en' ? en : bm; };
  var T = A.T, L = A.L, esc = A.esc, $ = A.$;
  var IK = { cari: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>', set: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>', rumah: '<path d="M3 11l9-7 9 7M5 10v10h14V10"/>', masa: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', peta: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14"/>', buku: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M19 19v2H6"/>', lagi: '<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>', simpan: '<path d="M6 3h12v18l-6-4-6 4z"/>', tambah: '<path d="M12 5v14M5 12h14"/>', tolak: '<path d="M5 12h14"/>', bendera: '<path d="M5 21V4h12l-2 4 2 4H5"/>', kanta: '<path d="M4 5h9M4 10h6M4 15h5"/><circle cx="15" cy="14" r="4"/><path d="m18 17 3 3"/>', orang: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 3.5-8 8-8s8 3 8 8"/>', pokok: '<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="3" y="16" width="6" height="5" rx="1"/><rect x="15" y="16" width="6" height="5" rx="1"/><path d="M12 8v4M6 16v-4h12v4"/>', gerbang: '<path d="M4 21V11c0-4 5-4 8-8 3 4 8 4 8 8v10M8 21v-8c0-2 2-2 4-4 2 2 4 2 4 4v8"/>', segi: '<path d="M12 4 3 20h18z"/><circle cx="12" cy="14.5" r="2"/>', foto: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="m4 18 6-5 4 3 3-2 4 3"/>', banding: '<path d="M12 4v16M5 8h14M5 8l-2 6h5zM19 8l-3 6h5zM8 20h8"/>', semak: '<path d="M5 3h10l4 4v14H5z"/><path d="m8.5 13 2.5 2.5 4.5-5"/>', awas: '<path d="M12 4 2.5 20h19zM12 10v4M12 17v.5"/>', rak: '<path d="M4 4v16h16M8 6v11M12 6v11M16 7l2.5 10"/>', kanan: '<path d="m9 5 7 7-7 7"/>', semula: '<path d="M20 11a8 8 0 0 0-14.7-4.3L3 9M3 4v5h5"/>' };
  A.ik = function (n) { return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">' + IK[n] + '</svg>'; };

  /* ---------- data pengguna (tidak pernah dipadam oleh kemas kini) ---------- */
  var KOSONG = { v: 1, simpan: {}, nota: {}, baca: {}, amalan: {}, kuiz: [] };
  A.data = function () { var d = {}; try { d = JSON.parse(A.ls.get('data', '{}')) || {}; } catch (e) { A.ls.set('data_rosak_' + Date.now(), A.ls.get('data', '')); } for (var k in KOSONG) if (d[k] == null) d[k] = JSON.parse(JSON.stringify(KOSONG[k])); return d; };
  A.ubah = function (fn) { var d = A.data(); fn(d); if (!A.ls.set('data', JSON.stringify(d))) A.toast(T('Tidak dapat menyimpan. Ruang simpanan peranti penuh.', 'Could not save. Device storage is full.')); return d; };
  A.hari = function (t) { var d = t ? new Date(t) : new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); };

  var tT; A.toast = function (m, ms) { var t = $('toast'); t.textContent = m; t.className = 'on'; clearTimeout(tT); tT = setTimeout(function () { t.className = ''; }, ms || 3500); };

  /* ---------- menu ---------- */
  A.MENU = [['utama', 'Utama', 'Home', 'rumah', 'p'], ['garis', 'Garis masa', 'Timeline', 'masa', 'p'], ['tanda', 'Penjejak tanda', 'Sign tracker', 'bendera', 'p'], ['kajian', 'Kajian mendalam', 'In-depth studies', 'kanta', 'p'],
    ['tokoh', 'Figura', 'Figures', 'orang', 'j'], ['salasilah', 'Salasilah', 'Lineage', 'pokok', 'j'], ['peta', 'Peta', 'Map', 'peta', 'j'], ['relik', 'Relik', 'Relics', 'gerbang', 'j'], ['simbol', 'Simbol dan kumpulan', 'Symbols and groups', 'segi', 'j'], ['galeri', 'Galeri', 'Gallery', 'foto', 'j'],
    ['pustaka', 'Perpustakaan', 'Library', 'buku', 'r'], ['khilaf', 'Banding pendapat', 'Compare views', 'banding', 'r'], ['hadis', 'Semakan hadis', 'Hadith check', 'semak', 'r'], ['dakwaan', 'Dakwaan disemak', 'Claims checked', 'awas', 'r'], ['rak', 'Rak lain', 'Other shelf', 'rak', 'r'],
    ['simpanan', 'Simpanan saya', 'My saved items', 'simpan', 's']];
  var KUMP = { p: ['Peristiwa', 'Events'], j: ['Jelajah', 'Explore'], r: ['Rujukan', 'References'], s: ['Saya', 'Mine'] };
  A.nama = function (h) { var m = A.MENU.filter(function (q) { return q[0] === h; })[0]; return m ? T(m[1], m[2]) : ''; };
  function menu() {
    var h = A.laluan().hal, k = '', o = '';
    A.MENU.forEach(function (m) { if (m[4] !== k) { k = m[4]; o += '<div class="kmp">' + T.apply(null, KUMP[k]) + '</div>'; } o += '<a class="nv" href="#/' + m[0] + '"' + (h === m[0] ? ' aria-current="page"' : '') + '>' + A.ik(m[3]) + '<span>' + T(m[1], m[2]) + '</span></a>'; });
    var y = $('nav').scrollTop; $('nav').innerHTML = '<button class="jenama" data-ke="utama"><img src="assets/img/mark.png" alt=""><span>Atlas<br>Akhir Zaman</span></button>' + o; $('nav').scrollTop = y;
    $('nav').setAttribute('aria-label', T('Bahagian', 'Sections'));
    $('bawah').innerHTML = [['utama', 'rumah'], ['garis', 'masa'], ['kajian', 'kanta'], ['peta', 'peta'], ['pustaka', 'buku']].map(function (x) { return '<a href="#/' + x[0] + '"' + (h === x[0] ? ' aria-current="page"' : '') + '>' + A.ik(x[1]) + (x[0] === 'kajian' ? T('Kajian', 'Studies') : x[0] === 'pustaka' ? T('Pustaka', 'Library') : A.nama(x[0])) + '</a>'; }).join('') + '<button data-lagi>' + A.ik('lagi') + T('Lagi', 'More') + '</button>';
    var th = R.getAttribute('data-theme');
    $('atas').innerHTML = '<button class="jm" data-ke="utama" aria-label="' + T('Utama', 'Home') + '"><img src="assets/img/mark.png" alt=""></button><button class="btn" id="cariBtn">' + A.ik('cari') + '<span>' + T('Cari tanda, figura, tempat, simbol', 'Search signs, figures, places, symbols') + '<span class="kk"> (Ctrl+K)</span></span></button>' +
      '<button class="btn off" id="offBtn" hidden><i></i><span></span></button>' +
      '<div class="seg" role="group" aria-label="' + T('Bahasa', 'Language') + '"><button data-lang="bm" aria-pressed="' + (A.lang === 'bm') + '">BM</button><button data-lang="en" aria-pressed="' + (A.lang === 'en') + '">EN</button></div>' +
      '<div class="tema" role="group" aria-label="' + T('Tema', 'Theme') + '">' + [['dark', 'Dark', '#0b1533'], ['light', 'Light', '#f4f7f7'], ['emerald', 'Emerald', '#1f7a55']].map(function (t) { return '<button data-tema="' + t[0] + '" title="' + t[1] + '" aria-label="' + T('Tema ', 'Theme: ') + t[1] + '" aria-pressed="' + (th === t[0]) + '"><i style="background:' + t[2] + '"></i></button>'; }).join('') + '</div>' +
      '<button class="btn ikon" id="setBtn" aria-label="' + T('Tetapan', 'Settings') + '" title="' + T('Tetapan', 'Settings') + '">' + A.ik('set') + '</button>';
    $('kaki').textContent = window.APP_CONFIG.footer;
    if (A.cip) A.cip();
  }
  A.menu = menu;

  /* ---------- laluan: #/halaman/a/b?h=214&buka=tokoh:dajjal ---------- */
  A.laluan = function () { var s = location.hash.replace(/^#\/?/, ''), q = {}, i = s.indexOf('?'); if (i >= 0) { s.slice(i + 1).split('&').forEach(function (p) { var k = p.split('='); try { q[k[0]] = decodeURIComponent(k.slice(1).join('=')); } catch (e) { q[k[0]] = ''; } }); s = s.slice(0, i); } var a = s.split('/'); return { hal: A.hal[a[0]] ? a[0] : 'utama', a: a.slice(1), q: q, asas: s || 'utama' }; };
  A.ke = function (h) { location.hash = '#/' + h; };
  A.buka = function (k) { var l = A.laluan(); if (l.q.buka === k) return; baru = A.dalam + 1; location.hash = '#/' + l.asas + '?' + (l.q.h ? 'h=' + l.q.h + '&' : '') + 'buka=' + encodeURIComponent(k); };
  A.dalam = 0; var baru = 0;
  A.tutup = function () { if (!A.laluan().q.buka) { $('modal').classList.remove('on'); return; } var l = A.laluan(); if (A.dalam > 0) { var n = A.dalam; A.dalam = 0; history.go(-n); } else location.replace('#/' + l.asas + (l.q.h ? '?h=' + l.q.h : '')); };
  var akhir = null, fokus = null;
  A.lukis = function (paksa) {
    if (!A.D) return; var l = A.laluan(), kunci = l.asas + '|' + (l.q.h || '') + '|' + A.lang;
    if (paksa || kunci !== akhir) { var sama = paksa && akhir === kunci, y = scrollY; akhir = kunci; menu(); document.body.classList.remove('modbaca'); A.nyahpasang && A.nyahpasang(); A.nyahpasang = null; $('isi').innerHTML = ''; A.hal[l.hal]($('isi'), l); if (!l.q.h) scrollTo(0, sama ? y : 0); document.title = (l.hal === 'utama' ? '' : T.apply(null, A.MENU.filter(function (m) { return m[0] === l.hal; })[0].slice(1, 3)) + ' · ') + window.APP_CONFIG.name; }
    var m = $('modal'); if (l.q.buka) { if (history.state && history.state.d != null) A.dalam = history.state.d; else { A.dalam = baru; history.replaceState({ d: A.dalam }, ''); } } baru = 0; if (l.q.buka) { var ada = m.classList.contains('on'); if (!ada) fokus = document.activeElement; var html = A.popup(l.q.buka); if (html) { $('modalB').innerHTML = html; $('modalB').scrollTop = 0; m.classList.add('on'); var c = $('modalB').querySelector('[data-tutup]'); c && c.focus({ preventScroll: true }); } } else { if (m.classList.contains('on') && !m.dataset.lain) { m.classList.remove('on'); fokus && fokus.isConnected && fokus.focus({ preventScroll: true }); } A.dalam = 0; }
  };
  A.kotak = function (tajuk, isi) { return '<div class="kh"><h2 id="modalT">' + tajuk + '</h2><button class="btn ikon" data-tutup aria-label="' + T('Tutup', 'Close') + '">' + A.ik('x') + '</button></div>' + isi; };
  /* popup yang bukan pautan (tetapan, soalan) */
  A.dialog = function (tajuk, isi) { var m = $('modal'); m.dataset.lain = '1'; $('modalB').innerHTML = A.kotak(tajuk, isi); m.classList.add('on'); $('modalB').querySelector('[data-tutup]').focus(); };
  A.tutupDialog = function () { var m = $('modal'); delete m.dataset.lain; m.classList.remove('on'); };
  A.tanya = function (tajuk, isi, butang) { return new Promise(function (ok) { A.dialog(tajuk, isi + '<div class="row" style="margin-top:1rem">' + butang.map(function (b, i) { return '<button class="btn ' + (b[2] ? 'pri' : '') + '" data-jwb="' + i + '">' + b[0] + '</button>'; }).join('') + '</div>'); $('modalB').onclick = function (e) { var b = e.target.closest('[data-jwb],[data-tutup]'); if (!b) return; $('modalB').onclick = null; e.stopPropagation(); A.tutupDialog(); ok(b.dataset.jwb != null ? butang[+b.dataset.jwb][1] : null); }; }); };

  /* ---------- buku (dimuat bila perlu) ---------- */
  A.muatBuku = function (id) { if (A.buku[id]) return Promise.resolve(A.buku[id]); return fetch('data/buku-' + id + '.json').then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (b) { return (A.buku[id] = b); }); };
  A.dalamHlm = function (p, n) { return String(p).split(',').some(function (r) { var a = r.trim().split('-').map(Number); return n >= a[0] && n <= (a[1] || a[0]); }); };
  A.babHlm = function (id, p) { var b = A.D.pustaka[id]; if (!b || !b.bab) return null; var n = parseInt(p, 10); return b.bab.filter(function (c) { return A.dalamHlm(c.p, n); })[0] || null; };
  A.ruj = function (list) { if (!list || !list.length) return ''; return '<div class="ruj">' + list.map(function (r) { var b = A.D.rakIdx[r.buku]; return '<button data-hlm="' + r.buku + ':' + esc(r.p) + '">' + esc(b ? b.judul : r.buku) + ', ' + T('hlm ', 'p. ') + esc(r.p) + '</button>'; }).join('') + '</div>'; };
  A.keHlm = function (s) { var a = s.split(':'), c = A.babHlm(a[0], a[1]); A.dalam = 0; if (c) A.ke('pustaka/' + a[0] + '/' + c.id + '?h=' + parseInt(a[1], 10)); else A.buka('buku:' + a[0]); };

  A.muatKajian = function (id) { var k = 'k:' + id; if (A.buku[k]) return Promise.resolve(A.buku[k]); return fetch('data/kajian-' + id + '.json').then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (b) { return (A.buku[k] = b); }); };

  /* ---------- carian ---------- */
  var IDX = null, IDXL = '';
  function normal(s) { return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'\u2019`]/g, ''); }
  A.normal = normal;
  function bina() {
    if (IDX && IDXL === A.lang) return Promise.resolve(IDX);
    return Promise.all([Promise.all(Object.keys(A.D.pustaka).map(function (k) { return A.muatBuku(k).catch(function () { return null; }); })), Promise.all(A.D.kajian.map(function (k) { return A.muatKajian(k.id).catch(function () { return null; }); }))]).then(function (dua) { var bk = dua[0], kj = dua[1];
      var D = A.D, O = []; function tb(j, k, t, s, x) { t = String(t).replace(/\*/g, ''); s = String(s).replace(/\*/g, ''); O.push({ j: j, k: k, t: t, s: s, nt: normal(t), n: normal(t + ' ' + s + ' ' + (x || '')) }); } var g = function (o) { return o ? o[A.lang] || o.bm : ''; };
      A.MENU.forEach(function (m) { tb(T('Halaman', 'Page'), 'ke:' + m[0], T(m[1], m[2]), '', m[1] + ' ' + m[2]); });
      D.garis.forEach(function (x) { tb(T('Garis masa', 'Timeline'), 'buka:garis:' + x.id, g(x.tajuk), g(x.ringkas), x.isi.map(g).join(' ')); });
      D.tokoh.forEach(function (x) { tb(T('Figura', 'Figure'), 'buka:tokoh:' + x.id, g(x.nama), g(x.gelaran), x.isi.map(g).join(' ')); });
      D.tempat.forEach(function (x) { tb(T('Tempat', 'Place'), 'buka:tempat:' + x.id, g(x.nama), g(x.ringkas), x.isi.map(g).join(' ')); });
      D.tanda.forEach(function (x) { tb(T('Tanda', 'Sign'), 'buka:tanda:' + x.id, g(x.tajuk), g(x.huraian)); });
      D.khilaf.forEach(function (x) { tb(T('Pendapat', 'Views'), 'buka:khilaf:' + x.id, g(x.soalan), g(x.ringkas), x.pendapat.map(function (p) { return g(p); }).join(' ')); });
      D.dakwaan.forEach(function (x) { tb(T('Dakwaan', 'Claim'), 'buka:dakwaan:' + x.id, g(x.tajuk), g(x.dakwa), g(x.semak)); });
      D.hadis.forEach(function (x) { tb('Hadis', 'buka:hadis:' + x.id, g(x.tajuk), g(x.maksud), (x.lagi || []).map(function (q) { return g(q.tajuk) + ' ' + g(q.maksud); }).join(' ') + ' ' + (x.rawi || '') + ' ' + x.ruj.map(function (r) { return A.kitab(r); }).join(' ')); });
      D.rak.forEach(function (x) { tb(T('Buku', 'Book'), 'buka:buku:' + x.id, x.judul, x.penulis || '', g(x.ringkas)); });
      D.relik.forEach(function (x) { tb(T('Relik', 'Relic'), 'buka:relik:' + x.id, g(x.nama), g(x.kaitan), g(x.nota) + ' ' + g(x.lokasi)); });
      D.simbol.forEach(function (x) { tb(T('Simbol', 'Symbol'), 'buka:simbol:' + x.id, g(x.nama), g(x.gelaran), x.isi.map(g).join(' ') + ' ' + g(x.semak)); });
      kj.forEach(function (x) { x && x.bahagian.forEach(function (b, n) { b.p.forEach(function (q) { tb(T('Kajian', 'Study'), 'ke:kajian/' + x.id + '?h=1&i=' + n, g(x.tajuk) + ': ' + g(b.h), g(q)); }); }); x && x.faq.forEach(function (f) { tb(T('Soalan lazim', 'FAQ'), 'ke:kajian/' + x.id + '?h=1&i=faq', g(f.s), g(f.j)); }); });
      bk.forEach(function (b) { b && b.bab.forEach(function (c) { c.isi.forEach(function (i, n) { if (i.t !== 'h') tb(D.rakIdx[b.id].judul, 'ke:pustaka/' + b.id + '/' + c.id + '?h=' + parseInt(i.p, 10) + '&i=' + n, g(c.tajuk), g(i)); }); }); });
      IDX = O; IDXL = A.lang; return O;
    });
  }
  /* ejaan dan nama lain bagi perkara yang sama; satu kumpulan sebaris */
  var SAMA = {}; ['damsyik damaskus damascus', 'yakjuj yajuj yajooj gog', 'makjuj majuj majooj magog', 'khurasan khorasan', 'isa jesus yesus', 'dajjal dajal antichrist', 'baitulmaqdis jerusalem yerusalem quds', 'makkah mecca mekah mekkah', 'madinah medina', 'kaabah kabah kaba', 'syam sham syria', 'huzaifah hudzaifah hudhayfah hudhaifah', 'isfahan asbahan asfahan ashbahan', 'ludd lud lod lydda', 'mahdi mehdi', 'tirmizi tirmidzi tirmidhi', 'dawud daud', 'zulkarnain dzulkarnain dzulqarnain', 'konstantinopel constantinople istanbul', 'furat eufrat euphrates', 'yaman yemen', 'iraq irak', 'mesir egypt', 'asap smoke dukhan', 'dabbah binatang beast', 'gharqad gharqat', 'sayyad shayyad sayyid', 'sufyani sofyani', 'rum rom rome roman', 'kiamat qiyamah', 'sangkakala trumpet', 'panji bendera banner', 'freemason freemasonry mason'].forEach(function (b) { var a = b.split(' '); a.forEach(function (x) { SAMA[x] = a; }); });
  function bentuk(x) { return [x].concat((SAMA[x] || []).filter(function (y) { return y !== x; })); }
  /* perkataan yang ditaip dicari di mana-mana; ejaan lain mesti bermula pada awal perkataan */
  function kena(n, b) { return b.some(function (x, i) { if (!i) return n.indexOf(x) >= 0; for (var p = n.indexOf(x); p >= 0; p = n.indexOf(x, p + 1)) if (!p || !/[a-z0-9]/.test(n[p - 1])) return true; return false; }); }
  function tanda(s, w) { s = String(s); var ns = normal(s); if (ns.length !== s.length) return esc(s.slice(0, 150)); var at = -1; w.forEach(function (x) { var i = ns.indexOf(x); if (i >= 0 && (at < 0 || i < at)) at = i; }); var a = Math.max(0, at - 50), b = Math.min(s.length, a + 170), out = '', i = a; while (i < b) { var h = 0; w.forEach(function (x) { if (x && ns.substr(i, x.length) === x && x.length > h) h = x.length; }); if (h) { out += '<mark>' + esc(s.substr(i, h)) + '</mark>'; i += h; } else out += esc(s[i++]); } return (a ? '…' : '') + out + (b < s.length ? '…' : ''); }
  A.cari = function (q) { return bina().then(function (O) { var w = normal(q).split(/\s+/).filter(Boolean); if (!w.length) return []; var r = [], bt = w.map(bentuk), semua = [].concat.apply([], bt); O.forEach(function (o) { if (!bt.every(function (b) { return kena(o.n, b); })) return; var s = o.k.indexOf('ke:pustaka/') === 0 ? 0 : o.k.indexOf('ke:kajian/') === 0 ? 8 : 20; bt.forEach(function (b) { if (b.some(function (x) { return o.nt.indexOf(x) === 0; })) s += 30; else if (kena(o.nt, b)) s += 15; }); r.push([s, o]); }); r.sort(function (a, b) { return b[0] - a[0]; }); return r.slice(0, 60).map(function (x) { return { o: x[1], h: tanda(x[1].s, semua) }; }); }); };
  var pilih = 0;
  A.bukaCari = function () { $('cmdk').classList.add('on'); $('cmdk').setAttribute('aria-label', T('Carian', 'Search')); var i = $('cmdkI'); i.placeholder = T('Taip untuk cari dalam semua buku, kajian dan bahagian', 'Type to search every book and section'); i.value = ''; i.focus(); hasil(); };
  A.tutupCari = function () { $('cmdk').classList.remove('on'); };
  var turut = 0;
  function hasil() { var q = $('cmdkI').value, n = ++turut; if (!q.trim()) { $('cmdkL').innerHTML = '<p class="kosong muted">' + T('Contoh: Damsyik, asap, kurma Baisan, muslim 2937', 'Examples: Damascus, smoke, Baysan palms, muslim 2937') + '</p>'; return; } A.cari(q).then(function (r) { if (n !== turut) return; pilih = 0; $('cmdkL').innerHTML = r.length ? r.map(function (x, i) { return '<button role="option" aria-selected="' + (i === 0) + '" data-hs="' + esc(x.o.k) + '"><span class="grow"><b>' + esc(x.o.t) + '</b> <span class="tag">' + esc(x.o.j) + '</span><br><span class="muted kecil">' + x.h + '</span></span></button>'; }).join('') : '<p class="kosong muted">' + T('Tiada hasil. Cuba perkataan yang lebih pendek.', 'No results. Try a shorter word.') + '</p>'; }); }
  function jalan(k) { A.tutupCari(); A.tutupDialog(); var i = k.indexOf(':'), j = k.slice(0, i), v = k.slice(i + 1); if (j === 'ke') A.ke(v); else A.buka(v); }

  /* ---------- simpan & nota ---------- */
  A.alatan = function (k, tajuk) { var d = A.data(), n = d.nota[k]; return '<div class="sect" style="margin-top:1rem"><div class="row"><button class="btn" data-simpan="' + esc(k) + '" data-tj="' + esc(tajuk) + '" aria-pressed="' + !!d.simpan[k] + '">' + A.ik('simpan') + (d.simpan[k] ? T('Disimpan', 'Saved') : T('Simpan', 'Save')) + '</button><button class="btn" data-nota>' + (n ? T('Nota saya', 'My note') : T('Tulis nota', 'Write a note')) + '</button></div><div ' + (n ? '' : 'hidden') + ' style="margin-top:.7rem"><textarea data-nk="' + esc(k) + '" data-tj="' + esc(tajuk) + '" aria-label="' + T('Nota saya', 'My note') + '">' + esc(n ? n.t : '') + '</textarea></div></div>'; };

  document.addEventListener('click', function (e) {
    var b = e.target.closest('button,a,[data-buka],[data-hlm]'); if (e.target === $('modal') || (b && b.hasAttribute('data-tutup'))) { if ($('modal').dataset.lain) A.tutupDialog(); else A.tutup(); return; } if (e.target === $('cmdk')) return A.tutupCari(); if (!b) return; var d = b.dataset;
    if (d.buka) A.buka(d.buka); else if (d.hlm) A.keHlm(d.hlm); else if (d.ke) { A.dalam = 0; A.ke(d.ke); } else if (d.hs) jalan(d.hs);
    else if (d.lang) { A.lang = d.lang; A.ls.set('lang', d.lang); R.lang = d.lang === 'en' ? 'en' : 'ms'; A.lukis(true); if ($('modal').dataset.lain && A.tetapan) A.tetapan(); }
    else if (d.tema) { R.setAttribute('data-theme', d.tema); A.ls.set('tema', d.tema); document.querySelectorAll('[data-tema]').forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.tema === d.tema); }); document.querySelector('meta[name=theme-color]').content = getComputedStyle(R).getPropertyValue('--bg').trim(); }
    else if (b.id === 'cariBtn') A.bukaCari(); else if (b.id === 'setBtn') A.tetapan();
    else if (d.lagi != null) { A.dialog(T('Semua bahagian', 'All sections'), '<div class="semuab">' + A.MENU.map(function (m) { return '<button data-hs="ke:' + m[0] + '">' + A.ik(m[3]) + '<span>' + T(m[1], m[2]) + '</span></button>'; }).join('') + '<button data-tet>' + A.ik('set') + '<span>' + T('Tetapan', 'Settings') + '</span></button></div>'); } else if (d.tet != null) A.tetapan();
    else if (d.simpan) { var on; A.ubah(function (x) { on = !x.simpan[d.simpan]; if (on) x.simpan[d.simpan] = { j: d.tj, t: Date.now() }; else delete x.simpan[d.simpan]; }); b.setAttribute('aria-pressed', on); b.innerHTML = A.ik('simpan') + (on ? T('Disimpan', 'Saved') : T('Simpan', 'Save')); if (!on && A.laluan().hal === 'simpanan') A.lukis(true); }
    else if (d.nota != null) { var x = b.parentNode.nextElementSibling; x.hidden = !x.hidden; if (!x.hidden) x.querySelector('textarea').focus(); }
  });
  document.addEventListener('input', function (e) { var k = e.target.dataset && e.target.dataset.nk; if (k) { var v = e.target.value; A.ubah(function (x) { if (v.trim()) x.nota[k] = { t: v, j: e.target.dataset.tj, m: Date.now() }; else delete x.nota[k]; }); } if (e.target === $('cmdkI')) hasil(); });
  document.addEventListener('keydown', function (e) {
    var c = $('cmdk').classList.contains('on');
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); c ? A.tutupCari() : A.bukaCari(); return; }
    if (c) { var li = [].slice.call($('cmdkL').querySelectorAll('button')); if (e.key === 'Escape') A.tutupCari(); else if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && li.length) { e.preventDefault(); li[pilih] && li[pilih].setAttribute('aria-selected', false); pilih = (pilih + (e.key === 'ArrowDown' ? 1 : li.length - 1)) % li.length; li[pilih].setAttribute('aria-selected', true); li[pilih].scrollIntoView({ block: 'nearest' }); } else if (e.key === 'Enter' && li[pilih]) { e.preventDefault(); jalan(li[pilih].dataset.hs); } return; }
    if (e.key === 'Escape') { if ($('lihat').classList.contains('on')) A.tutupLihat(); else if ($('modal').classList.contains('on')) { if ($('modal').dataset.lain) A.tutupDialog(); else A.tutup(); } else if (document.body.classList.contains('modbaca')) document.body.classList.remove('modbaca'); return; }
    if (e.key === 'Tab' && $('modal').classList.contains('on')) { var f = [].slice.call($('modalB').querySelectorAll('button,a[href],input,select,textarea')).filter(function (x) { return x.offsetParent && !x.disabled; }); if (f.length) { if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); } } }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.getAttribute && e.target.getAttribute('role') === 'button' && e.target.closest('svg')) { e.preventDefault(); e.target.dispatchEvent(new MouseEvent('click', { bubbles: true })); }
  });
  window.addEventListener('hashchange', function () { A.lukis(); });
  window.OIMShell = { goHome: function () { A.ke('utama'); } };
  A.mula = function () { return Promise.all([fetch('data/app.json').then(function (r) { return r.json(); }), fetch('data/peta.json').then(function (r) { return r.json(); })]).then(function (r) { var D = r[0]; A.peta0 = r[1]; ['garis', 'tokoh', 'tempat', 'tanda', 'khilaf', 'dakwaan', 'hadis', 'rak', 'gambar', 'relik', 'simbol', 'kajian', 'salasilah'].forEach(function (k) { D[k + 'Idx'] = {}; D[k].forEach(function (x) { D[k + 'Idx'][x.id] = x; }); }); A.D = D; A.lukis(true); }).catch(function (e) { $('isi').innerHTML = '<p>' + T('Data app tidak dapat dibuka. Tutup dan buka semula app.', 'App data could not be opened. Close and reopen the app.') + ' (' + esc(e.message) + ')</p>'; throw e; }); };
  window.addEventListener('DOMContentLoaded', function () { menu(); A.mula(); });
})();
