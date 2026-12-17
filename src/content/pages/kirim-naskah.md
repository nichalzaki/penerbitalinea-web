---
title: "Kirim Naskah"
slug: "kirim-naskah"
date: 2021-12-15T10:09:19
template: "no-sidebar"
format: html
---
<style>
.alinea-form {
  max-width: 700px;
  margin: 40px auto;
  padding: 25px;
  border: 1px solid #eee;
  border-radius: 14px;
  background: #f8fafc;
  font-family: inherit;
}

.alinea-row {
  display: flex;
  gap: 12px;
  margin-bottom: 14px;
}

.alinea-field {
  flex: 1;
}

.alinea-field label {
  display: block;
  font-size: 13px;
  margin-bottom: 4px;
}

.alinea-field input,
.alinea-field select,
.alinea-field textarea {
  width: 100%;
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid #ddd;
  font-size: 14px;
}

.alinea-field textarea {
  min-height: 100px;
}

.alinea-note {
  font-size: 12px;
  color: #666;
  margin: 10px 0;
}

.alinea-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  padding: 12px;
  border-radius: 10px;
  background: #2c3e6b;
  color: #fff;
  border: none;
  cursor: pointer;
  font-size: 14px;
}

.alinea-btn:hover {
  background: #1f2d50;
}

@media(max-width:600px){
  .alinea-row {
    flex-direction: column;
  }
}
</style>

<div class="alinea-form">

  <div class="alinea-row">
    <div class="alinea-field">
      <label>Nama</label>
      <input type="text" id="nama" placeholder="Nama lengkap">
    </div>
    <div class="alinea-field">
      <label>Email</label>
      <input type="email" id="email" placeholder="email@email.com">
    </div>
  </div>

  <div class="alinea-row">
    <div class="alinea-field">
      <label>Judul Naskah</label>
      <input type="text" id="judul" placeholder="Judul buku">
    </div>
    <div class="alinea-field">
      <label>Jenis Naskah</label>
      <select id="jenis">
        <option value="">Pilih jenis...</option>
        <option>Novel</option>
        <option>Buku Ajar</option>
        <option>Nonfiksi</option>
        <option>Antologi</option>
        <option>Lainnya</option>
      </select>
    </div>
  </div>

  <div class="alinea-row">
    <div class="alinea-field">
      <label>Jumlah Halaman</label>
      <input type="text" id="halaman" placeholder="Contoh: 120 halaman">
    </div>
    <div class="alinea-field">
      <label>Paket</label>
      <select id="paket">
        <option value="">Pilih paket...</option>
        <option>Standar</option>
        <option>Premium</option>
      </select>
    </div>
  </div>

  <div class="alinea-field">
    <label>Deskripsi Naskah</label>
    <textarea id="deskripsi" placeholder="Ringkasan isi, target pembaca, dll..."></textarea>
  </div>

  <div class="alinea-note">
    Klik tombol di bawah untuk mengirim data melalui WhatsApp.
  </div>

  <button class="alinea-btn" onclick="kirimWA()">
    Kirim via WhatsApp
  </button>

</div>

<script>
function kirimWA() {
  const nama = document.getElementById('nama').value;
  const email = document.getElementById('email').value;
  const judul = document.getElementById('judul').value;
  const jenis = document.getElementById('jenis').value;
  const halaman = document.getElementById('halaman').value;
  const paket = document.getElementById('paket').value;
  const deskripsi = document.getElementById('deskripsi').value;

  const pesan = 
`Halo Penerbit Alinea, saya ingin mengirimkan naskah:

Nama: ${nama}
Email: ${email}
Judul: ${judul}
Jenis: ${jenis}
Jumlah Halaman: ${halaman}
Paket: ${paket}

Deskripsi:
${deskripsi}`;

  const url = "https://wa.me/6282243813872?text=" + encodeURIComponent(pesan);
  window.open(url, '_blank');
}
</script>
