---
title: "Alur Order"
slug: "alur-order"
date: 2020-04-24T23:26:39
template: "no-sidebar"
format: html
---
<style>
.alinea-timeline {
  max-width: 800px;
  margin: 0 auto;
  position: relative;
  padding-left: 50px; /* Diubah agar garis timeline pas di tengah lingkaran */
  font-family: inherit;
}

.alinea-timeline::before {
  content: "";
  position: absolute;
  left: 21px; /* Disesuaikan agar pas di tengah lingkaran angka (42px / 2) */
  top: 0;
  width: 2px;
  height: 100%;
  background: #e5e7eb;
}

.alinea-step {
  position: relative;
  margin-bottom: 40px;
}

.alinea-number {
  position: absolute;
  left: 0; /* Mulai tepat dari batas kiri container timeline */
  top: 0;
  width: 42px;
  height: 42px;
  background: #2c3e6b;
  color: #ffffff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 14px;
  box-shadow: 0 0 0 4px #fff;
  z-index: 2; /* Memastikan lingkaran berada di atas garis */
}

.alinea-card {
  background: #f8fafc;
  padding: 20px 22px;
  border-radius: 12px;
  border: 1px solid #eee;
  transition: all 0.3s ease;
  margin-left: 60px; /* KUNCI PERBAIKAN: Memberi jarak agar kotak tidak tertutup angka */
}

.alinea-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 25px rgba(0,0,0,0.06);
}

.alinea-title {
  font-weight: 600;
  font-size: 18px;
  margin-bottom: 8px;
}

.alinea-text {
  color: #555;
  line-height: 1.7;
  font-size: 14.5px;
}

.alinea-list {
  margin-top: 8px;
  margin-bottom: 0;
  padding-left: 20px;
  color: #555;
}

.alinea-list li {
  margin-bottom: 4px;
}
</style>

<div class="alinea-timeline">

  <div class="alinea-step">
    <div class="alinea-number">01</div>
    <div class="alinea-card">
      <div class="alinea-title">Kirim Naskah</div>
      <div class="alinea-text">
        Kirimkan naskah Anda ke penerbit untuk memulai proses peninjauan awal dan evaluasi kelayakan terbit.
      </div>
    </div>
  </div>

  <div class="alinea-step">
    <div class="alinea-number">02</div>
    <div class="alinea-card">
      <div class="alinea-title">Konfirmasi &amp; Kesepakatan Kebutuhan</div>
      <div class="alinea-text">
        Penerbit akan mengonfirmasi naskah serta menganalisis kebutuhan publikasi yang akan disepakati bersama penulis, meliputi:
        <ul class="alinea-list">
          <li>Edit konversi</li>
          <li>Proofreading</li>
          <li>Layout / Tata letak</li>
          <li>Desain cover</li>
          <li>Pengurusan ISBN / QRCBN</li>
        </ul>
      </div>
    </div>
  </div>

  <div class="alinea-step">
    <div class="alinea-number">03</div>
    <div class="alinea-card">
      <div class="alinea-title">Kesepakatan Kerja &amp; Biaya</div>
      <div class="alinea-text">
        Setelah jenis pekerjaan, jumlah cetak, dan harga total disepakati oleh kedua belah pihak, penerbit akan langsung mulai memproses naskah buku Anda.
      </div>
    </div>
  </div>

  <div class="alinea-step">
    <div class="alinea-number">04</div>
    <div class="alinea-card">
      <div class="alinea-title">Proses Pengerjaan &amp; ACC Final</div>
      <div class="alinea-text">
        Naskah memasuki tahap pengerjaan intensif (editing, layout, proofreading, desain cover, dan pengajuan ISBN). Sebelum naik cetak, penerbit akan mengirimkan file final terlebih dahulu untuk mendapatkan ACC dari penulis.
      </div>
    </div>
  </div>

  <div class="alinea-step">
    <div class="alinea-number">05</div>
    <div class="alinea-card">
      <div class="alinea-title">Pencetakan &amp; Pengiriman</div>
      <div class="alinea-text">
        Setelah file final disetujui (di-ACC), buku akan masuk ke proses cetak. Setelah selesai dicetak, buku siap dikirimkan langsung ke alamat penulis.
      </div>
    </div>
  </div>

</div>
