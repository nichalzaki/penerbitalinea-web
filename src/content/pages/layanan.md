---
title: "Layanan Kami"
slug: "layanan"
date: 2016-06-14T05:20:40
template: "no-sidebar"
format: html
---
<div class="wp-block-group" style="padding-top:40px;padding-bottom:40px"><style>
/* Container Utama */
.alinea-accordion {
  max-width: 800px;
  margin: 30px auto;
  font-family: 'Inter', -apple-system, sans-serif;
}

/* Item Akordeon */
.alinea-item {
  background: #fff;
  border: 1px solid #f0f0f0;
  border-radius: 12px; /* Membuat sudut membulat */
  margin-bottom: 12px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;
}

/* Judul / Header */
.alinea-title {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  cursor: pointer;
  font-weight: 700;
  font-size: 17px;
  color: #2c3e6b; /* Warna branding biru gelap */
  transition: background 0.2s ease;
}

.alinea-title:hover {
  background-color: #f9f9fb;
}

/* Ikon Panah Kustom */
.alinea-icon {
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f1f3f7;
  border-radius: 50%;
  transition: all 0.3s ease;
  font-size: 12px;
  color: #2c3e6b;
}

/* Konten Isi */
.alinea-content {
  max-height: 0;
  overflow: hidden;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  color: #5a6472;
  line-height: 1.8;
  padding: 0 24px;
  font-size: 15px;
}

/* Efek Saat Aktif */
.alinea-item.active {
  border-color: #2c3e6b;
  box-shadow: 0 10px 20px rgba(44, 62, 107, 0.08);
  background: #fff;
}

.alinea-item.active .alinea-content {
  max-height: 300px; /* Diperbesar agar naskah panjang tidak terpotong */
  padding-bottom: 24px;
}

.alinea-item.active .alinea-title {
  color: #1a2a4d;
}

.alinea-item.active .alinea-icon {
  transform: rotate(180deg);
  background: #2c3e6b;
  color: #fff;
}
</style>

<div class="alinea-accordion">

  <div class="alinea-item">
    <div class="alinea-title">
      Editing Naskah <div class="alinea-icon">▼</div>
    </div>
    <div class="alinea-content">
      Naskah Anda kami periksa sesuai EBI, termasuk pembenaran salah ketik, kepaduan paragraf, pemantapan gagasan, serta pemeriksaan fakta untuk memastikan kualitas karya terbaik.
    </div>
  </div>

  <div class="alinea-item">
    <div class="alinea-title">
      Layout Naskah <div class="alinea-icon">▼</div>
    </div>
    <div class="alinea-content">
      Tata letak yang rapi dan nyaman membuat pembaca betah membaca lebih lama. Kami menangani naskah full teks hingga naskah kompleks yang mengandung rumus (MathType).
    </div>
  </div>

  <div class="alinea-item">
    <div class="alinea-title">
      Desain Sampul <div class="alinea-icon">▼</div>
    </div>
    <div class="alinea-content">
      Cover yang <i>eye-catching</i> dengan olah grafis profesional membuat buku Anda unggul sejak pandangan pertama di rak toko maupun galeri digital.
    </div>
  </div>

  <div class="alinea-item">
    <div class="alinea-title">
      Daftar ISBN <div class="alinea-icon">▼</div>
    </div>
    <div class="alinea-content">
      Sebagai penerbit legal yang terdaftar di Perpusnas, kami menyediakan layanan pengurusan ISBN resmi agar karya Anda tercatat secara nasional.
    </div>
  </div>

  <div class="alinea-item">
    <div class="alinea-title">
      Publikasi Ebook <div class="alinea-icon">▼</div>
    </div>
    <div class="alinea-content">
      Perluas jangkauan pembaca dengan publikasi digital. Buku Anda dapat diakses di berbagai perangkat melalui platform Google Play Books.
    </div>
  </div>

</div>

<script>
document.querySelectorAll('.alinea-title').forEach(item => {
  item.addEventListener('click', () => {
    const parent = item.parentElement;

    // Menutup item lain yang sedang terbuka (Optional: hapus bagian ini jika ingin bisa buka banyak sekaligus)
    document.querySelectorAll('.alinea-item').forEach(el => {
      if (el !== parent) el.classList.remove('active');
    });

    parent.classList.toggle('active');
  });
});
</script>
</div>
