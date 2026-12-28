---
title: "Paket Penerbitan"
slug: "paket"
date: 2026-04-14T10:54:07
template: "no-sidebar"
format: html
---
<style>
.pk { --pk-navy:#2c3e6b; --pk-navy-d:#1a2540; --pk-line:#ddd8cf; --pk-soft:#edf1f8; --pk-bg:#f6f4f0; font-family:'Inter',system-ui,sans-serif; color:#222; }
.entry-content .wp-block-post-content > .pk { max-width:none !important; }
.pk *, .pk *::before, .pk *::after { box-sizing:border-box; }
.pk p { margin:0; }
.pk a { text-decoration:none !important; }
.pk-intro { font-size:1rem; color:#555; max-width:640px; margin:0 0 32px !important; line-height:1.7; }
.pk-h2 { font-family:'Lora',Georgia,serif; font-size:clamp(1.3rem,2.6vw,1.7rem) !important; font-weight:800; color:#111; margin:56px 0 8px !important; letter-spacing:-0.02em; }
.pk-sub { color:#777; font-size:.92rem; margin:0 0 24px !important; }

/* Kartu paket */
.pk-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:20px; }
.pk-card { position:relative; display:flex; flex-direction:column; text-align:left; width:100%; background:#fff; border:1.5px solid var(--pk-line); border-radius:16px; padding:28px 24px 24px; cursor:pointer; font:inherit; color:inherit; transition:transform .25s ease, box-shadow .25s ease, border-color .25s ease; }
.pk-card:hover { transform:translateY(-4px); box-shadow:0 10px 28px rgba(26,37,64,.10); }
.pk-card[aria-pressed="true"] { border-color:var(--pk-navy); box-shadow:0 0 0 3px var(--pk-soft), 0 10px 28px rgba(26,37,64,.10); }
.pk-card.is-featured { background:linear-gradient(160deg,#fdfdff,#f1f4fb); }
.pk-badge { position:absolute; top:-12px; left:24px; background:var(--pk-navy); color:#fff; font-size:.68rem; font-weight:700; letter-spacing:.08em; text-transform:uppercase; padding:5px 12px; border-radius:20px; }
.pk-check { position:absolute; top:20px; right:20px; width:24px; height:24px; border-radius:50%; border:1.5px solid var(--pk-line); display:flex; align-items:center; justify-content:center; transition:all .2s; }
.pk-card[aria-pressed="true"] .pk-check { background:var(--pk-navy); border-color:var(--pk-navy); }
.pk-check svg { opacity:0; transition:opacity .2s; }
.pk-card[aria-pressed="true"] .pk-check svg { opacity:1; }
.pk-name { font-size:.78rem; font-weight:700; letter-spacing:.12em; color:var(--pk-navy); text-transform:uppercase; }
.pk-price { font-family:'Lora',Georgia,serif; font-size:1.9rem; font-weight:800; color:#111; margin:10px 0 4px; letter-spacing:-0.02em; }
.pk-copies { font-size:.85rem; color:#777; margin-bottom:18px; }
.pk-feat { list-style:none; margin:0; padding:16px 0 0; border-top:1px dashed var(--pk-line); display:flex; flex-direction:column; gap:9px; font-size:.88rem; color:#444; }
.pk-feat li { display:flex; gap:10px; align-items:flex-start; margin:0; }
.pk-feat li::before { content:""; flex-shrink:0; width:16px; height:16px; margin-top:2px; border-radius:50%; background:var(--pk-soft) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M4.5 8.2l2.3 2.3 4.7-4.9' fill='none' stroke='%232c3e6b' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/16px no-repeat; }
.pk-feat li.is-new { font-weight:600; color:#111; }

/* Formulir pesanan */
.pk-order { margin-top:28px; background:#fff; border:1.5px solid var(--pk-line); border-radius:16px; padding:28px; display:grid; grid-template-columns:1.3fr 1fr; gap:28px; }
.pk-order h3 { font-family:'Lora',Georgia,serif; font-size:1.15rem !important; margin:0 0 18px !important; color:#111; }
.pk-field { margin-bottom:18px; }
.pk-label { display:block; font-size:.8rem; font-weight:600; color:#444; margin-bottom:8px; }
.pk-chips { display:flex; flex-wrap:wrap; gap:8px; }
.pk-chip { font:inherit; font-size:.84rem; padding:8px 14px; border-radius:50px; border:1.5px solid var(--pk-line); background:var(--pk-bg); color:#444; cursor:pointer; transition:all .2s; }
.pk-chip:hover { border-color:var(--pk-navy); }
.pk-chip[aria-pressed="true"] { background:var(--pk-navy); border-color:var(--pk-navy); color:#fff; }
.pk-input { font:inherit; font-size:.9rem; width:100%; padding:10px 14px; border:1.5px solid var(--pk-line); border-radius:10px; background:var(--pk-bg); }
.pk-input:focus { outline:none; border-color:var(--pk-navy); background:#fff; box-shadow:0 0 0 3px var(--pk-soft); }
.pk-hint { font-size:.76rem; color:#888; margin-top:6px !important; }
.pk-sum { background:linear-gradient(150deg,var(--pk-navy-d),var(--pk-navy) 60%,#3d5499); color:#fff; border-radius:14px; padding:24px; display:flex; flex-direction:column; }
.pk-sum-label { font-size:.7rem; letter-spacing:.12em; text-transform:uppercase; color:rgba(255,255,255,.6); }
.pk-sum-name { font-family:'Lora',Georgia,serif; font-size:1.4rem; font-weight:800; margin:6px 0 2px; }
.pk-sum-price { font-size:1.05rem; color:rgba(255,255,255,.85); }
.pk-sum dl { margin:18px 0; padding:16px 0 0; border-top:1px solid rgba(255,255,255,.15); display:grid; grid-template-columns:auto 1fr; gap:8px 14px; font-size:.84rem; }
.pk-sum dt { color:rgba(255,255,255,.6); margin:0; }
.pk-sum dd { margin:0; text-align:right; }
.pk-wa { margin-top:auto; display:flex; align-items:center; justify-content:center; gap:10px; background:#25D366; color:#fff !important; font-weight:700; font-size:.95rem; padding:14px 20px; border-radius:50px; transition:all .25s; box-shadow:0 4px 14px rgba(37,211,102,.35); }
.pk-wa:hover { background:#1ebe5d; transform:translateY(-2px); color:#fff !important; }

/* Perbandingan */
.pk-compare-btn { margin-top:20px; font:inherit; font-size:.88rem; font-weight:600; color:var(--pk-navy); background:none; border:0; padding:0; cursor:pointer; display:inline-flex; align-items:center; gap:6px; }
.pk-compare-btn svg { transition:transform .25s; }
.pk-compare-btn[aria-expanded="true"] svg { transform:rotate(180deg); }
.pk-table-wrap { overflow:hidden; max-height:0; transition:max-height .4s ease; }
.pk-table-wrap.is-open { max-height:600px; }
.pk-table { width:100%; border-collapse:collapse; margin-top:16px; font-size:.88rem; background:#fff; border-radius:12px; overflow:hidden; display:table !important; }
.pk-table th, .pk-table td { padding:12px 14px; border:0 !important; border-bottom:1px solid var(--pk-line) !important; text-align:center; }
.pk-table th:first-child, .pk-table td:first-child { text-align:left; }
.pk-table thead th { background:var(--pk-soft); color:var(--pk-navy); font-size:.76rem; letter-spacing:.08em; text-transform:uppercase; }
.pk-yes { color:var(--pk-navy); font-weight:700; }
.pk-no { color:#bbb; }

/* Alur pengerjaan */
.pk-flow { position:relative; display:grid; grid-template-columns:repeat(5,1fr); gap:0; margin-bottom:20px; }
.pk-flow::before { content:""; position:absolute; top:22px; left:10%; right:10%; height:2px; background:var(--pk-line); }
.pk-flow-bar { position:absolute; top:22px; left:10%; height:2px; background:var(--pk-navy); transition:width .45s ease; }
.pk-step { position:relative; font:inherit; background:none; border:0; padding:0 6px; cursor:pointer; display:flex; flex-direction:column; align-items:center; gap:10px; color:#777; }
.pk-step-num { width:46px; height:46px; border-radius:50%; background:#fff; border:2px solid var(--pk-line); display:flex; align-items:center; justify-content:center; font-weight:700; font-size:.95rem; color:#999; transition:all .3s; position:relative; z-index:1; }
.pk-step.is-done .pk-step-num { border-color:var(--pk-navy); color:var(--pk-navy); }
.pk-step[aria-selected="true"] .pk-step-num { background:var(--pk-navy); border-color:var(--pk-navy); color:#fff; transform:scale(1.08); box-shadow:0 0 0 5px var(--pk-soft); }
.pk-step-title { font-size:.8rem; font-weight:600; line-height:1.35; text-align:center; transition:color .3s; }
.pk-step[aria-selected="true"] .pk-step-title { color:#111; }
.pk-panel { background:#fff; border:1.5px solid var(--pk-line); border-radius:16px; padding:26px 28px; display:flex; gap:22px; align-items:flex-start; min-height:150px; }
.pk-panel-icon { flex-shrink:0; width:52px; height:52px; border-radius:14px; background:var(--pk-soft); display:flex; align-items:center; justify-content:center; color:var(--pk-navy); }
.pk-panel-kicker { font-size:.72rem; font-weight:700; letter-spacing:.1em; text-transform:uppercase; color:var(--pk-navy); }
.pk-panel h3 { font-family:'Lora',Georgia,serif; font-size:1.2rem !important; margin:4px 0 10px !important; color:#111; }
.pk-panel p { font-size:.95rem; line-height:1.75; color:#444; }
.pk-panel .pk-tag { display:inline-flex; align-items:center; gap:6px; margin-top:14px; font-size:.8rem; font-weight:600; background:#fff3cd; color:#7a5c00; padding:5px 12px; border-radius:20px; }
.pk-panel .pk-link { display:inline-block; margin-top:14px; font-size:.88rem; font-weight:600; color:var(--pk-navy) !important; border-bottom:1.5px solid var(--pk-soft); }
.pk-panel-nav { display:flex; justify-content:space-between; margin-top:14px; }
.pk-nav-btn { font:inherit; font-size:.85rem; font-weight:600; background:none; border:1.5px solid var(--pk-line); border-radius:50px; padding:8px 16px; cursor:pointer; color:#444; transition:all .2s; }
.pk-nav-btn:hover:not(:disabled) { border-color:var(--pk-navy); color:var(--pk-navy); }
.pk-nav-btn:disabled { opacity:.35; cursor:default; }
.pk-fade { animation:pkFade .35s ease; }
@keyframes pkFade { from { opacity:0; transform:translateY(6px); } to { opacity:1; transform:none; } }

/* Spesifikasi */
.pk-spec { display:grid; grid-template-columns:repeat(auto-fit,minmax(180px,1fr)); gap:14px; }
.pk-spec-item { background:#fff; border:1.5px solid var(--pk-line); border-radius:14px; padding:18px; }
.pk-spec-k { font-size:.72rem; font-weight:700; letter-spacing:.08em; text-transform:uppercase; color:var(--pk-navy); }
.pk-spec-v { font-size:.9rem; color:#333; margin-top:6px !important; line-height:1.55; }
.pk-note { font-size:.84rem; color:#777; font-style:italic; margin-top:16px !important; }

@media (max-width:860px) {
  .pk-grid { grid-template-columns:1fr; gap:24px; }
  .pk-order { grid-template-columns:1fr; padding:22px; }
}
@media (max-width:640px) {
  .pk-flow { grid-template-columns:1fr; gap:6px; }
  .pk-flow::before, .pk-flow-bar { display:none; }
  .pk-step { flex-direction:row; padding:6px 0; gap:14px; }
  .pk-step-num { width:38px; height:38px; font-size:.85rem; }
  .pk-step-title { text-align:left; font-size:.9rem; }
  .pk-panel { flex-direction:column; padding:22px; gap:14px; }
  .pk-table th, .pk-table td { padding:10px 8px; font-size:.8rem; }
}
</style>

<div class="pk" id="paket-app">
  <p class="pk-intro">Pilih paket yang sesuai dengan kebutuhan naskah Anda. Klik salah satu kartu, atur spesifikasi bukunya, lalu kirim pesanan langsung lewat WhatsApp.</p>

  <div class="pk-grid" role="group" aria-label="Pilihan paket">
    <button type="button" class="pk-card" data-pkg="BASIC" aria-pressed="false">
      <span class="pk-check" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 12 12"><path d="M2.5 6.2l2.2 2.2 4.8-5" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
      <span class="pk-name">Basic</span>
      <span class="pk-price">Rp1.500.000</span>
      <span class="pk-copies">Termasuk cetak 5 eksemplar</span>
      <ul class="pk-feat">
        <li>Proofreading</li>
        <li>Layout Desain Interior</li>
        <li>Desain Cover Profesional</li>
        <li>Cetak 5 Eksemplar</li>
      </ul>
    </button>

    <button type="button" class="pk-card is-featured" data-pkg="KONVERSI" aria-pressed="true">
      <span class="pk-badge">Terpopuler</span>
      <span class="pk-check" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 12 12"><path d="M2.5 6.2l2.2 2.2 4.8-5" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
      <span class="pk-name">Konversi</span>
      <span class="pk-price">Rp2.000.000</span>
      <span class="pk-copies">Termasuk cetak 10 eksemplar</span>
      <ul class="pk-feat">
        <li>Proofreading</li>
        <li>Layout Desain Interior</li>
        <li>Desain Cover Profesional</li>
        <li class="is-new">Edit Konversi (Naskah Penelitian ke Buku Umum)</li>
        <li>Cetak 10 Eksemplar</li>
      </ul>
    </button>

    <button type="button" class="pk-card" data-pkg="PREMIUM" aria-pressed="false">
      <span class="pk-check" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 12 12"><path d="M2.5 6.2l2.2 2.2 4.8-5" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
      <span class="pk-name">Premium</span>
      <span class="pk-price">Rp2.500.000</span>
      <span class="pk-copies">Termasuk cetak 20 eksemplar</span>
      <ul class="pk-feat">
        <li>Proofreading</li>
        <li>Layout Desain Interior</li>
        <li>Desain Cover Profesional</li>
        <li class="is-new">Edit Konversi (Naskah Penelitian ke Buku Umum)</li>
        <li class="is-new">Cetak 20 Eksemplar</li>
      </ul>
    </button>
  </div>

  <button type="button" class="pk-compare-btn" aria-expanded="false" aria-controls="pk-table">
    Bandingkan isi paket
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 5l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
  </button>
  <div class="pk-table-wrap" id="pk-table">
    <table class="pk-table">
      <thead><tr><th>Layanan</th><th>Basic</th><th>Konversi</th><th>Premium</th></tr></thead>
      <tbody>
        <tr><td>Proofreading</td><td class="pk-yes">✓</td><td class="pk-yes">✓</td><td class="pk-yes">✓</td></tr>
        <tr><td>Layout Desain Interior</td><td class="pk-yes">✓</td><td class="pk-yes">✓</td><td class="pk-yes">✓</td></tr>
        <tr><td>Desain Cover Profesional</td><td class="pk-yes">✓</td><td class="pk-yes">✓</td><td class="pk-yes">✓</td></tr>
        <tr><td>Edit Konversi (Penelitian ke Buku Umum)</td><td class="pk-no">—</td><td class="pk-yes">✓</td><td class="pk-yes">✓</td></tr>
        <tr><td>Cetak</td><td>5 eks.</td><td>10 eks.</td><td>20 eks.</td></tr>
        <tr><td>Harga</td><td>Rp1,5 jt</td><td>Rp2 jt</td><td>Rp2,5 jt</td></tr>
      </tbody>
    </table>
  </div>

  <div class="pk-order">
    <div>
      <h3>Atur pesanan Anda</h3>
      <div class="pk-field">
        <span class="pk-label">Ukuran buku</span>
        <div class="pk-chips" data-opt="ukuran">
          <button type="button" class="pk-chip" aria-pressed="true">A5 (14,8 × 21 cm)</button>
          <button type="button" class="pk-chip" aria-pressed="false">14 × 20 cm</button>
          <button type="button" class="pk-chip" aria-pressed="false">15,5 × 23 cm (UNESCO)</button>
        </div>
      </div>
      <div class="pk-field">
        <span class="pk-label">Kertas isi</span>
        <div class="pk-chips" data-opt="kertas">
          <button type="button" class="pk-chip" aria-pressed="true">HVS 70 gsm</button>
          <button type="button" class="pk-chip" aria-pressed="false">Bookpaper 72 gsm</button>
        </div>
      </div>
      <div class="pk-field">
        <span class="pk-label">Laminasi cover</span>
        <div class="pk-chips" data-opt="laminasi">
          <button type="button" class="pk-chip" aria-pressed="true">Doff</button>
          <button type="button" class="pk-chip" aria-pressed="false">Glossy</button>
        </div>
      </div>
      <div class="pk-field">
        <label class="pk-label" for="pk-judul">Judul naskah (opsional)</label>
        <input class="pk-input" id="pk-judul" type="text" placeholder="Contoh: Dakwah dan Wisata Religi" />
      </div>
      <div class="pk-field" style="margin-bottom:0">
        <label class="pk-label" for="pk-hal">Perkiraan jumlah halaman (opsional)</label>
        <input class="pk-input" id="pk-hal" type="number" min="1" placeholder="Maksimal 200 halaman" />
        <p class="pk-hint" id="pk-hal-hint">Jumlah cetak dan halaman bisa disesuaikan dengan penawaran khusus di luar paket.</p>
      </div>
    </div>
    <div class="pk-sum" aria-live="polite">
      <span class="pk-sum-label">Paket dipilih</span>
      <span class="pk-sum-name" id="pk-sum-name">Konversi</span>
      <span class="pk-sum-price" id="pk-sum-price">Rp2.000.000 · cetak 10 eksemplar</span>
      <dl>
        <dt>Ukuran</dt><dd id="pk-sum-ukuran">A5 (14,8 × 21 cm)</dd>
        <dt>Kertas isi</dt><dd id="pk-sum-kertas">HVS 70 gsm</dd>
        <dt>Cover</dt><dd id="pk-sum-laminasi">Art Carton 260 gsm, Doff</dd>
        <dt>Jilid</dt><dd>Softcover (lem panas)</dd>
      </dl>
      <a class="pk-wa" id="pk-wa" href="https://wa.me/6282243813872" target="_blank" rel="noopener">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.08-.13-.27-.2-.57-.35M12.05 21.8a9.87 9.87 0 01-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 01-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88a9.88 9.88 0 019.88 9.89c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0012.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 005.69 1.45c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.17-3.48-8.41z"/></svg>
        Pesan via WhatsApp
      </a>
    </div>
  </div>

  <h2 class="pk-h2">Alur Pengerjaan</h2>
  <p class="pk-sub">Klik setiap tahap untuk melihat penjelasannya.</p>

  <div class="pk-flow" role="tablist" aria-label="Tahap pengerjaan">
    <span class="pk-flow-bar" aria-hidden="true"></span>
    <button type="button" class="pk-step" role="tab" aria-selected="true" data-step="0"><span class="pk-step-num">1</span><span class="pk-step-title">Penyuntingan Naskah</span></button>
    <button type="button" class="pk-step" role="tab" aria-selected="false" data-step="1"><span class="pk-step-num">2</span><span class="pk-step-title">Layout &amp; Cover</span></button>
    <button type="button" class="pk-step" role="tab" aria-selected="false" data-step="2"><span class="pk-step-num">3</span><span class="pk-step-title">Pengajuan ISBN</span></button>
    <button type="button" class="pk-step" role="tab" aria-selected="false" data-step="3"><span class="pk-step-num">4</span><span class="pk-step-title">ISBN Terbit</span></button>
    <button type="button" class="pk-step" role="tab" aria-selected="false" data-step="4"><span class="pk-step-num">5</span><span class="pk-step-title">ACC Final &amp; Cetak</span></button>
  </div>

  <div class="pk-panel" role="tabpanel" id="pk-panel"></div>
  <div class="pk-panel-nav">
    <button type="button" class="pk-nav-btn" id="pk-prev">← Sebelumnya</button>
    <button type="button" class="pk-nav-btn" id="pk-next">Selanjutnya →</button>
  </div>

  <h2 class="pk-h2">Spesifikasi Cetak Standar</h2>
  <div class="pk-spec">
    <div class="pk-spec-item"><span class="pk-spec-k">Ukuran Buku</span><p class="pk-spec-v">A5 (14,8 × 21 cm), 14 × 20 cm, atau 15,5 × 23 cm (UNESCO)</p></div>
    <div class="pk-spec-item"><span class="pk-spec-k">Jumlah Halaman</span><p class="pk-spec-v">Maksimal 200 halaman</p></div>
    <div class="pk-spec-item"><span class="pk-spec-k">Kertas Isi</span><p class="pk-spec-v">HVS 70 gsm atau Bookpaper 72 gsm</p></div>
    <div class="pk-spec-item"><span class="pk-spec-k">Kertas Cover</span><p class="pk-spec-v">Art Carton 260 gsm, full color, laminasi doff/glossy</p></div>
    <div class="pk-spec-item"><span class="pk-spec-k">Jenis Jilid</span><p class="pk-spec-v">Softcover (lem panas)</p></div>
  </div>
  <p class="pk-note">* Jumlah cetak dapat disesuaikan (dikurangi atau ditambah) dengan penawaran khusus di luar paket.</p>
</div>

<script>
(function () {
  var app = document.getElementById('paket-app');
  if (!app) return;
  var WA = '6282243813872';
  var PKG = {
    BASIC: { name: 'Basic', price: 'Rp1.500.000', copies: 5 },
    KONVERSI: { name: 'Konversi', price: 'Rp2.000.000', copies: 10 },
    PREMIUM: { name: 'Premium', price: 'Rp2.500.000', copies: 20 }
  };
  var state = { pkg: 'KONVERSI', ukuran: 'A5 (14,8 × 21 cm)', kertas: 'HVS 70 gsm', laminasi: 'Doff' };
  var $ = function (id) { return document.getElementById(id); };

  function render() {
    var p = PKG[state.pkg];
    $('pk-sum-name').textContent = p.name;
    $('pk-sum-price').textContent = p.price + ' · cetak ' + p.copies + ' eksemplar';
    $('pk-sum-ukuran').textContent = state.ukuran;
    $('pk-sum-kertas').textContent = state.kertas;
    $('pk-sum-laminasi').textContent = 'Art Carton 260 gsm, ' + state.laminasi;
    var judul = $('pk-judul').value.trim();
    var hal = $('pk-hal').value.trim();
    $('pk-hal-hint').textContent = hal && +hal > 200
      ? 'Naskah lebih dari 200 halaman akan kami hitungkan penawaran khusus.'
      : 'Jumlah cetak dan halaman bisa disesuaikan dengan penawaran khusus di luar paket.';
    var msg = 'Halo Penerbit Alinea, saya tertarik dengan Paket ' + p.name.toUpperCase() + ' (' + p.price + ').\n\n'
      + (judul ? 'Judul naskah: ' + judul + '\n' : '')
      + (hal ? 'Perkiraan halaman: ' + hal + '\n' : '')
      + 'Ukuran buku: ' + state.ukuran + '\n'
      + 'Kertas isi: ' + state.kertas + '\n'
      + 'Laminasi cover: ' + state.laminasi + '\n\nMohon info selanjutnya. Terima kasih.';
    $('pk-wa').href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(msg);
  }

  app.querySelectorAll('.pk-card').forEach(function (card) {
    card.addEventListener('click', function () {
      app.querySelectorAll('.pk-card').forEach(function (c) { c.setAttribute('aria-pressed', c === card ? 'true' : 'false'); });
      state.pkg = card.dataset.pkg;
      render();
    });
  });

  app.querySelectorAll('.pk-chips').forEach(function (group) {
    group.querySelectorAll('.pk-chip').forEach(function (chip) {
      chip.addEventListener('click', function () {
        group.querySelectorAll('.pk-chip').forEach(function (c) { c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); });
        state[group.dataset.opt] = chip.textContent.trim();
        render();
      });
    });
  });
  $('pk-judul').addEventListener('input', render);
  $('pk-hal').addEventListener('input', render);

  var cmp = app.querySelector('.pk-compare-btn');
  cmp.addEventListener('click', function () {
    var open = cmp.getAttribute('aria-expanded') !== 'true';
    cmp.setAttribute('aria-expanded', open ? 'true' : 'false');
    $('pk-table').classList.toggle('is-open', open);
  });

  var ICON = {
    edit: '<path d="M4 20h4L19 9l-4-4L4 16v4zM14 6l4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
    layout: '<rect x="4" y="3" width="16" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8 7h8M8 11h8M8 15h5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    send: '<path d="M4 12l16-8-6 16-3-6-7-2z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
    badge: '<circle cx="12" cy="10" r="6" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M9 15l-1 6 4-2 4 2-1-6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
    print: '<path d="M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>'
  };
  var STEPS = [
    { icon: 'edit', title: 'Penyuntingan Naskah',
      text: 'Tahap awal kami kerjakan naskahnya terlebih dahulu, memeriksa salah ketik, format naskah, dan lain-lain untuk memastikan naskahnya lolos ISBN.' },
    { icon: 'layout', title: 'Layout & Cover',
      text: 'Setelah itu naskah kami layout dan siapkan covernya sesuai masukan dari penulis dan standar kami agar dapat diterima tim ISBN dengan mudah.' },
    { icon: 'send', title: 'Pengajuan ISBN',
      text: 'Setelah isi dan cover sudah siap, naskah bisa diajukan dengan menyertakan surat pernyataan keaslian karya dari penulis.',
      link: { href: '/surat/', label: 'Unduh format surat pernyataan keaslian karya →' } },
    { icon: 'badge', title: 'ISBN Terbit',
      text: 'Jika tanpa revisi dari tim ISBN, biasanya dalam waktu 2 minggu ISBN sudah terbit.',
      tag: '± 2 minggu' },
    { icon: 'print', title: 'ACC Final & Cetak',
      text: 'Jika ISBN sudah terbit, akan kami mintakan ACC final kepada penulis untuk naik cetak.' }
  ];
  var cur = 0;
  var steps = app.querySelectorAll('.pk-step');
  var bar = app.querySelector('.pk-flow-bar');

  function showStep(i) {
    cur = i;
    var s = STEPS[i];
    steps.forEach(function (b, k) {
      b.setAttribute('aria-selected', k === i ? 'true' : 'false');
      b.classList.toggle('is-done', k < i);
    });
    bar.style.width = (80 * i / (STEPS.length - 1)) + '%';
    var panel = $('pk-panel');
    panel.innerHTML = '<div class="pk-panel-icon"><svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">' + ICON[s.icon] + '</svg></div>'
      + '<div><span class="pk-panel-kicker">Tahap ' + (i + 1) + ' dari ' + STEPS.length + '</span>'
      + '<h3>' + s.title + '</h3><p>' + s.text + '</p>'
      + (s.tag ? '<span class="pk-tag">⏱ ' + s.tag + '</span>' : '')
      + (s.link ? '<br><a class="pk-link" href="' + s.link.href + '">' + s.link.label + '</a>' : '')
      + '</div>';
    panel.classList.remove('pk-fade'); void panel.offsetWidth; panel.classList.add('pk-fade');
    $('pk-prev').disabled = i === 0;
    $('pk-next').disabled = i === STEPS.length - 1;
  }
  steps.forEach(function (b, k) { b.addEventListener('click', function () { showStep(k); }); });
  $('pk-prev').addEventListener('click', function () { if (cur > 0) showStep(cur - 1); });
  $('pk-next').addEventListener('click', function () { if (cur < STEPS.length - 1) showStep(cur + 1); });

  showStep(0);
  render();
})();
</script>
