---
title: "Bunga Rampai"
slug: "bunga-rampai"
date: 2024-09-04T14:38:06
template: "no-sidebar"
format: html
---
<style>
/* Container Utama */
.alinea-section {
  max-width: 800px;
  margin: 0 auto;
  padding: 40px 20px;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  color: #333;
}

/* FITUR TEKS (Minimalist List) */
.alinea-features-row {
  display: flex;
  flex-wrap: wrap;
  gap: 30px;
  margin-bottom: 50px;
  padding-bottom: 20px;
}

.feature-item {
  flex: 1;
  min-width: 200px;
}

.feature-item h3 {
  font-size: 15px;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: #1a1a1a;
  margin-bottom: 10px;
  border-bottom: 1px solid #eee;
  padding-bottom: 5px;
}

.feature-item p {
  font-size: 13px;
  color: #666;
  line-height: 1.6;
  margin: 0;
}

/* PRICING STACK (Vertical) */
.alinea-pricing-stack {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 50px;
}

.alinea-card {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 35px;
  background: #fff;
  border: 1px solid #e0e0e0;
  border-radius: 4px; /* Sudut lebih tajam agar minimalis */
  transition: all 0.3s ease;
}

.alinea-card.featured {
  border: 1px solid #2c3e6b;
  background: #fcfcfc;
}

.card-content {
  flex: 1;
}

.card-content h3 {
  margin: 0 0 15px 0;
  font-size: 20px;
  color: #1a1a1a;
  font-weight: 600;
}

/* Real Bullet Points */
.card-content ul {
  margin: 0;
  padding-left: 18px;
  list-style-type: disc;
}

.card-content li {
  font-size: 14px;
  color: #555;
  margin-bottom: 6px;
}

/* Harga & Tombol */
.card-action {
  text-align: right;
  margin-left: 40px;
}

.alinea-price {
  font-size: 26px;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 15px;
}

.alinea-btn {
  display: inline-block;
  background: #2c3e6b;
  color: #fff !important;
  text-decoration: none !important;
  padding: 12px 28px;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.5px;
  border-radius: 2px;
  transition: opacity 0.2s;
}

.alinea-btn:hover {
  opacity: 0.9;
}

/* TERMS */
.alinea-terms-box {
  padding: 30px;
  border-top: 1px solid #eee;
  font-size: 13px;
  color: #888;
}

.alinea-terms-box strong { 
  color: #444; 
  display: block; 
  margin-bottom: 12px; 
  text-transform: uppercase;
  font-size: 11px;
  letter-spacing: 1px;
}

.alinea-terms-box ul { padding-left: 18px; margin: 0; line-height: 1.8; }

@media (max-width: 650px) {
  .alinea-card { flex-direction: column; padding: 25px; }
  .card-action { margin-left: 0; margin-top: 25px; text-align: left; width: 100%; }
  .alinea-features-row { gap: 40px; }
}
</style>

<div class="alinea-section">

  <div class="alinea-features-row">
    <div class="feature-item">
      <h3>Terbit Cepat</h3>
      <p>Jaminan penyelesaian dalam 10 hari kerja untuk kebutuhan publikasi mendesak.</p>
    </div>
    <div class="feature-item">
      <h3>Kode QRCBN</h3>
      <p>Memudahkan distribusi digital dan mempercepat indeksasi pada mesin pencari.</p>
    </div>
    <div class="feature-item">
      <h3>Efisiensi Biaya</h3>
      <p>Standar kualitas produksi Alinea dengan investasi yang tetap terjangkau.</p>
    </div>
  </div>

  <div class="alinea-pricing-stack">

    <div class="alinea-card featured">
      <div class="card-content">
        <h3>Paket Standar</h3>
        <ul>
          <li>Fasilitas Layout Naskah</li>
          <li>Desain Sampul Profesional</li>
          <li>Registrasi QRCBN</li>
          <li>Cetak 2 Eksemplar</li>
        </ul>
      </div>
      <div class="card-action">
        <div class="alinea-price">Rp300.000</div>
        <a href="https://wa.me/6282243813872?text=Halo%20Penerbit%20Alinea%2C%20saya%20ingin%20menerbitkan%20buku%20dengan%20paket%20Standar" class="alinea-btn">Pilih Paket</a>
      </div>
    </div>

    <div class="alinea-card">
      <div class="card-content">
        <h3>Paket Premium</h3>
        <ul>
          <li>Fasilitas Layout Naskah</li>
          <li>Desain Sampul Profesional</li>
          <li>Registrasi QRCBN</li>
          <li>Cetak 5 Eksemplar</li>
        </ul>
      </div>
      <div class="card-action">
        <div class="alinea-price">Rp500.000</div>
        <a href="https://wa.me/6282243813872?text=Halo%20Penerbit%20Alinea%2C%20saya%20ingin%20menerbitkan%20buku%20dengan%20paket%20Premium" class="alinea-btn">Pilih Paket</a>
      </div>
    </div>

  </div>

  <div class="alinea-terms-box">
    <strong>Syarat dan Ketentuan</strong>
    <ul>
      <li>Maksimal naskah 100 halaman A4</li>
      <li>Revisi layout & cover maksimal satu kali</li>
      <li>Berlaku untuk QRCBN (non-ISBN)</li>
      <li>Estimasi pengerjaan ±10 hari kerja</li>
    </ul>
  </div>

</div>
