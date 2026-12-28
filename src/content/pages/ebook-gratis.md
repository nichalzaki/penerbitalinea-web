---
title: "Ebook Gratis"
slug: "ebook-gratis"
date: 2020-11-20T02:30:23
template: "no-sidebar"
format: html
---
<style>
.entry-content .wp-block-post-content > .eb { max-width:none !important; }
.eb { --eb-navy:#2c3e6b; --eb-navy-d:#1a2540; --eb-line:#ddd8cf; --eb-soft:#edf1f8; --eb-bg:#f6f4f0; font-family:'Inter',system-ui,sans-serif; color:#222; }
.eb *, .eb *::before, .eb *::after { box-sizing:border-box; }
.eb p { margin:0; }
.eb a { text-decoration:none !important; }

.eb-hero { display:grid; grid-template-columns:1.4fr 1fr; gap:32px; align-items:center; background:linear-gradient(135deg,var(--eb-navy-d),var(--eb-navy) 55%,#3d5499); color:#fff; border-radius:20px; padding:40px; margin-bottom:40px; }
.eb-kicker { font-size:.72rem; font-weight:700; letter-spacing:.12em; text-transform:uppercase; color:#c9d3ec; }
.eb-hero-title { font-family:'Lora',Georgia,serif; font-size:clamp(1.5rem,3vw,2.1rem); font-weight:800; line-height:1.2; letter-spacing:-0.02em; margin:10px 0 16px !important; color:#fff; }
.eb-hero p.eb-lead { font-size:.95rem; line-height:1.75; color:rgba(255,255,255,.82); margin-bottom:12px !important; }
.eb-stats { display:grid; grid-template-columns:1fr 1fr; gap:14px; }
.eb-stat { background:rgba(255,255,255,.08); border:1px solid rgba(255,255,255,.14); border-radius:14px; padding:18px; }
.eb-stat-n { font-family:'Lora',Georgia,serif; font-size:2rem; font-weight:800; line-height:1; }
.eb-stat-l { font-size:.78rem; color:rgba(255,255,255,.7); margin-top:6px !important; }
.eb-stat.is-wide { grid-column:1 / -1; display:flex; align-items:center; gap:12px; }
.eb-stat.is-wide svg { flex-shrink:0; }

.eb-tools { display:flex; flex-wrap:wrap; gap:12px; align-items:center; justify-content:space-between; margin-bottom:24px; }
.eb-search { position:relative; flex:1 1 260px; max-width:360px; }
.eb-search input { width:100%; font:inherit; font-size:.9rem; padding:11px 16px 11px 40px; border:1.5px solid var(--eb-line); border-radius:50px; background:#fff; }
.eb-search input:focus { outline:none; border-color:var(--eb-navy); box-shadow:0 0 0 3px var(--eb-soft); }
.eb-search svg { position:absolute; left:14px; top:50%; transform:translateY(-50%); color:#999; }
.eb-chips { display:flex; flex-wrap:wrap; gap:8px; }
.eb-chip { font:inherit; font-size:.82rem; padding:7px 14px; border-radius:50px; border:1.5px solid var(--eb-line); background:#fff; color:#444; cursor:pointer; transition:all .2s; }
.eb-chip:hover { border-color:var(--eb-navy); }
.eb-chip[aria-pressed="true"] { background:var(--eb-navy); border-color:var(--eb-navy); color:#fff; }
.eb-chip span { opacity:.6; margin-left:3px; }

.eb-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(180px,1fr)); gap:28px 22px; }
.eb-book { display:flex; flex-direction:column; animation:ebIn .4s ease both; }
@keyframes ebIn { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:none; } }
.eb-cover-wrap { perspective:900px; margin-bottom:14px; }
.eb-cover { position:relative; aspect-ratio:2/3; border-radius:4px 10px 10px 4px; overflow:hidden; background:linear-gradient(135deg,var(--eb-navy-d),#3d5499); box-shadow:0 1px 2px rgba(0,0,0,.08), 0 8px 18px rgba(26,37,64,.18), 0 18px 36px rgba(26,37,64,.10); transition:transform .35s ease, box-shadow .35s ease; transform-origin:left center; }
.eb-cover::before { content:""; position:absolute; inset:0 auto 0 0; width:10px; z-index:2; background:linear-gradient(90deg,rgba(0,0,0,.25),rgba(255,255,255,.12) 50%,rgba(0,0,0,.08)); }
.eb-cover img { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; border-radius:0 !important; }
.eb-cover-fallback { position:absolute; inset:0; display:flex; flex-direction:column; justify-content:flex-end; padding:16px 14px 16px 22px; color:#fff; }
.eb-cover-fallback b { font-family:'Lora',Georgia,serif; font-size:1rem; line-height:1.3; }
.eb-cover-fallback small { font-size:.7rem; opacity:.75; margin-top:6px; }
.eb-book:hover .eb-cover { transform:rotateY(-14deg) translateY(-4px); box-shadow:0 2px 4px rgba(0,0,0,.08), 0 16px 30px rgba(26,37,64,.22), 0 28px 50px rgba(26,37,64,.12); }
.eb-free { position:absolute; top:10px; right:10px; z-index:3; background:#25D366; color:#fff; font-size:.62rem; font-weight:800; letter-spacing:.08em; padding:3px 8px; border-radius:20px; }
.eb-topic { font-size:.66rem; font-weight:700; letter-spacing:.1em; text-transform:uppercase; color:var(--eb-navy); }
.eb-title { font-family:'Lora',Georgia,serif; font-size:1rem; font-weight:700; color:#111; line-height:1.35; margin:4px 0 4px !important; }
.eb-author { font-size:.8rem; color:#777; margin-bottom:12px !important; }
.eb-actions { margin-top:auto; display:flex; gap:8px; }
.eb-read { flex:1; display:inline-flex; align-items:center; justify-content:center; gap:6px; background:var(--eb-navy); color:#fff !important; font-size:.82rem; font-weight:600; padding:9px 12px; border-radius:50px; transition:all .2s; }
.eb-read:hover { background:var(--eb-navy-d); transform:translateY(-1px); }
.eb-share { flex-shrink:0; width:36px; height:36px; border-radius:50%; border:1.5px solid var(--eb-line); background:#fff; color:#555; display:inline-flex; align-items:center; justify-content:center; cursor:pointer; transition:all .2s; }
.eb-share:hover { border-color:var(--eb-navy); color:var(--eb-navy); }
.eb-empty { grid-column:1 / -1; text-align:center; padding:48px 20px; color:#777; background:#fff; border:1.5px dashed var(--eb-line); border-radius:16px; }

.eb-toast { position:fixed; left:50%; bottom:24px; transform:translate(-50%,20px); background:#111; color:#fff; font-size:.85rem; padding:10px 18px; border-radius:50px; opacity:0; pointer-events:none; transition:all .25s; z-index:200; }
.eb-toast.is-show { opacity:1; transform:translate(-50%,0); }

.eb-foot { margin-top:48px; display:grid; grid-template-columns:auto 1fr auto; gap:20px; align-items:center; background:#fff; border:1.5px solid var(--eb-line); border-radius:16px; padding:24px 28px; }
.eb-foot-icon { width:48px; height:48px; border-radius:14px; background:var(--eb-soft); display:flex; align-items:center; justify-content:center; color:var(--eb-navy); }
.eb-foot p { font-size:.92rem; line-height:1.7; color:#444; }
.eb-foot p + p { margin-top:4px !important; font-size:.8rem; color:#888; font-style:italic; }
.eb-foot-btn { display:inline-flex; align-items:center; gap:8px; background:#25D366; color:#fff !important; font-weight:700; font-size:.88rem; padding:11px 18px; border-radius:50px; white-space:nowrap; transition:all .2s; }
.eb-foot-btn:hover { background:#1ebe5d; transform:translateY(-1px); }

@media (max-width:820px) {
  .eb-hero { grid-template-columns:1fr; padding:28px; gap:24px; }
  .eb-foot { grid-template-columns:1fr; text-align:left; }
}
@media (max-width:520px) {
  .eb-grid { grid-template-columns:repeat(2,1fr); gap:24px 14px; }
  .eb-search { max-width:none; }
  .eb-title { font-size:.92rem; }
  .eb-read { font-size:.76rem; padding:8px 10px; }
}
</style>

<div class="eb" id="ebook-app">
  <section class="eb-hero">
    <div>
      <span class="eb-kicker">Akses Terbuka</span>
      <h2 class="eb-hero-title">Bacaan bermutu, legal, dan bebas akses</h2>
      <p class="eb-lead">Selama bertahun-tahun kita dihadapkan dengan sulitnya mengakses sumber bacaan yang kita butuhkan. Hal ini seringkali disebabkan karena buku bersifat eksklusif, sulit diakses, dan mahal.</p>
      <p class="eb-lead">Eksklusivitas pengetahuan kini semakin tidak relevan. Banyak komunitas bekerja bersama menciptakan berbagai aplikasi dengan sumber terbuka (<i>open source</i>). Maka, kami <b>penerbitalinea.com</b> beserta para penulis dengan kemurahan hatinya mempersembahkan buku elektronik berikut secara legal dan bebas akses.</p>
    </div>
    <div class="eb-stats">
      <div class="eb-stat"><div class="eb-stat-n" id="eb-count">15</div><p class="eb-stat-l">judul e-book</p></div>
      <div class="eb-stat"><div class="eb-stat-n">Rp0</div><p class="eb-stat-l">tanpa biaya</p></div>
      <div class="eb-stat is-wide">
        <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3.5v17l9.5-8.5L4 3.5z" fill="#34A853"/><path d="M4 3.5l12.6 7.2-3.1 1.3L4 3.5z" fill="#4285F4"/><path d="M4 20.5l9.5-8.5 3.1 1.3L4 20.5z" fill="#EA4335"/><path d="M16.6 10.7l3.4 1.9c.6.4.6 1 0 1.4l-3.4 1.9-3.1-3 3.1-2.2z" fill="#FBBC04"/></svg>
        <p class="eb-stat-l" style="margin:0 !important;color:rgba(255,255,255,.85)">Dibaca dan diunduh langsung lewat Google Play Books®</p>
      </div>
    </div>
  </section>

  <div class="eb-tools">
    <label class="eb-search">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
      <input type="search" id="eb-q" placeholder="Cari judul atau penulis…" aria-label="Cari e-book" />
    </label>
    <div class="eb-chips" id="eb-chips" role="group" aria-label="Filter topik"></div>
  </div>

  <div class="eb-grid" id="eb-grid" aria-live="polite"></div>

  <div class="eb-foot">
    <div class="eb-foot-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" stroke-linejoin="round"/></svg></div>
    <div>
      <p>Silakan disebarkan kepada seluas-luasnya jaringan pertemanan Anda. Dengan begitu, kita telah membantu upaya memberikan sumber bacaan terbuka untuk dunia yang lebih baik, tentunya tanpa membutuhkan kertas. ❤️</p>
      <p>Daftar tautan di atas secara berkala akan diperbarui.</p>
    </div>
    <a class="eb-foot-btn" id="eb-share-all" href="https://wa.me/?text=" target="_blank" rel="noopener">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>
      Bagikan halaman ini
    </a>
  </div>
  <div class="eb-toast" id="eb-toast" role="status"></div>
</div>

<script>
(function () {
  var app = document.getElementById('ebook-app');
  if (!app) return;
  var BOOKS = [
    { t: 'Desain Grafis', a: 'Namuri Migotuwio', id: 'RPThDwAAQBAJ', k: 'Desain' },
    { t: 'Struktur Hewan Vertebrata', a: "Galih Kholifatun Nisa'", id: 'rHdhEAAAQBAJ', k: 'Sains' },
    { t: 'Dasar-Dasar Mikologi', a: 'Lianah', id: '7XJPEAAAQBAJ', k: 'Sains' },
    { t: 'Fotokatalis ZnO:Ag dan Aplikasinya', a: 'Sheilla Rully Anggita', id: 'tHdhEAAAQBAJ', k: 'Sains' },
    { t: 'Panduan Kantin Sehat UNRIYO', a: 'Sri Kadaryati, dkk.', id: '4DxlEAAAQBAJ', k: 'Kesehatan' },
    { t: 'Biologi Sel', a: 'Hafidha Asni Akmalia, dkk.', id: 'b6wGEAAAQBAJ', k: 'Sains' },
    { t: 'Ilmu Hara', a: 'Baiq Farhatul Wahidah, dkk.', id: '14wIEAAAQBAJ', k: 'Sains' },
    { t: 'Terampil Pembelajaran DBUS', a: 'Nur Khasanah', id: '5YwIEAAAQBAJ', k: 'Pendidikan' },
    { t: 'Budidaya Jamur Pangan', a: 'Lianah', id: '4YwIEAAAQBAJ', k: 'Sains' },
    { t: 'Risalah Khotbah', a: 'Ismail, dkk.', id: 'yMMsEAAAQBAJ', k: 'Keislaman' },
    { t: 'Kisah Inspirasi I Made Yasana', a: 'Tristanti Tri Wahyuni', id: '5QNOEAAAQBAJ', k: 'Umum' },
    { t: 'Kompetensi Digital Pendidik Biologi', a: 'M. Luthfi Hidayat, dkk.', id: 'LT48EAAAQBAJ', k: 'Pendidikan' },
    { t: 'Biodiversitas Tumbuhan Lumut', a: 'Fadla Orsida', id: '_0I8EAAAQBAJ', k: 'Sains' },
    { t: 'Anatomi & Fisiologi Hewan (US)', a: 'Nur Khasanah', id: 'Hf5iEAAAQBAJ', k: 'Sains' },
    { t: 'Biologi Umum untuk Mahasiswa', a: 'Hafidha Asni Akmalia, dkk.', id: 'y3JPEAAAQBAJ', k: 'Sains' }
  ];
  var state = { q: '', k: 'Semua' };
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { var d = document.createElement('div'); d.textContent = s; return d.innerHTML; };
  var play = function (b) { return 'https://play.google.com/store/books/details?id=' + encodeURIComponent(b.id); };
  var cover = function (b) { return 'https://books.google.com/books/content?id=' + encodeURIComponent(b.id) + '&printsec=frontcover&img=1&zoom=1'; };

  $('eb-count').textContent = BOOKS.length;

  var topics = ['Semua'];
  BOOKS.forEach(function (b) { if (topics.indexOf(b.k) < 0) topics.push(b.k); });
  $('eb-chips').innerHTML = topics.map(function (k) {
    var n = k === 'Semua' ? BOOKS.length : BOOKS.filter(function (b) { return b.k === k; }).length;
    return '<button type="button" class="eb-chip" data-k="' + esc(k) + '" aria-pressed="' + (k === 'Semua') + '">' + esc(k) + '<span>' + n + '</span></button>';
  }).join('');

  function render() {
    var q = state.q.toLowerCase();
    var list = BOOKS.filter(function (b) {
      return (state.k === 'Semua' || b.k === state.k) && (!q || (b.t + ' ' + b.a).toLowerCase().indexOf(q) > -1);
    });
    $('eb-grid').innerHTML = list.length ? list.map(function (b, i) {
      return '<article class="eb-book" style="animation-delay:' + (i * 35) + 'ms">'
        + '<a class="eb-cover-wrap" href="' + play(b) + '" target="_blank" rel="noopener" aria-label="Baca ' + esc(b.t) + ' di Google Play Books">'
        + '<div class="eb-cover"><span class="eb-free">GRATIS</span>'
        + '<div class="eb-cover-fallback"><b>' + esc(b.t) + '</b><small>' + esc(b.a) + '</small></div>'
        + '<img src="' + cover(b) + '" alt="" loading="lazy" onload="if(this.naturalWidth<40)this.remove()" onerror="this.remove()" />'
        + '</div></a>'
        + '<span class="eb-topic">' + esc(b.k) + '</span>'
        + '<h3 class="eb-title">' + esc(b.t) + '</h3>'
        + '<p class="eb-author">' + esc(b.a) + '</p>'
        + '<div class="eb-actions"><a class="eb-read" href="' + play(b) + '" target="_blank" rel="noopener">'
        + '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 4v11m0 0l-4-4m4 4l4-4M5 20h14" stroke-linecap="round" stroke-linejoin="round"/></svg>Baca / Unduh</a>'
        + '<button type="button" class="eb-share" data-id="' + esc(b.id) + '" aria-label="Bagikan ' + esc(b.t) + '">'
        + '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg></button></div>'
        + '</article>';
    }).join('') : '<div class="eb-empty">Belum ada e-book yang cocok dengan pencarian Anda.</div>';
  }

  function toast(msg) {
    var t = $('eb-toast'); t.textContent = msg; t.classList.add('is-show');
    clearTimeout(toast._t); toast._t = setTimeout(function () { t.classList.remove('is-show'); }, 2200);
  }

  function share(title, url) {
    var text = title + ' — e-book gratis dari Penerbit Alinea';
    if (navigator.share) { navigator.share({ title: title, text: text, url: url }).catch(function () {}); return; }
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text + '\n' + url).then(function () { toast('Tautan disalin'); }, function () { window.open('https://wa.me/?text=' + encodeURIComponent(text + '\n' + url), '_blank'); });
    } else { window.open('https://wa.me/?text=' + encodeURIComponent(text + '\n' + url), '_blank'); }
  }

  $('eb-chips').addEventListener('click', function (e) {
    var btn = e.target.closest('.eb-chip'); if (!btn) return;
    state.k = btn.dataset.k;
    $('eb-chips').querySelectorAll('.eb-chip').forEach(function (c) { c.setAttribute('aria-pressed', c === btn ? 'true' : 'false'); });
    render();
  });
  $('eb-q').addEventListener('input', function () { state.q = this.value.trim(); render(); });
  $('eb-grid').addEventListener('click', function (e) {
    var btn = e.target.closest('.eb-share'); if (!btn) return;
    var b = BOOKS.filter(function (x) { return x.id === btn.dataset.id; })[0];
    if (b) share(b.t, play(b));
  });

  var pageUrl = 'https://penerbitalinea.com/ebook-gratis/';
  $('eb-share-all').href = 'https://wa.me/?text=' + encodeURIComponent('Puluhan e-book gratis dan legal dari Penerbit Alinea, silakan dibaca dan disebarkan:\n' + pageUrl);

  render();
})();
</script>
