# penerbitalinea.com (Astro)

Versi statis situs Penerbit Alinea, pengganti WordPress + tema alinea-blog-theme-v2.
Tampilan, warna, dan huruf mengikuti tema lama. Semua alamat lama tetap sama
(`/2023/06/01/anatomi-buku/`, `/kirim-naskah/`, `/category/tips/`, dan seterusnya), jadi
tautan yang sudah tersebar dan peringkat di Google tidak putus.

## Menjalankan di laptop

```bash
npm install
npm run dev      # pratinjau di http://localhost:4321
npm run build    # hasil akhir di folder dist/ (termasuk indeks pencarian)
```

## Menulis artikel baru

Buat file baru di `src/content/blog/`, misalnya `cara-mengurus-isbn.md`:

```markdown
---
title: "Cara Mengurus ISBN"
slug: "cara-mengurus-isbn"
date: 2027-01-10T09:00:00
categories: ["Seputar ISBN"]
tags: ["isbn"]
image: "/wp-content/uploads/2027/01/isbn.jpg"   # opsional, untuk kartu artikel
---

Isi artikel ditulis dalam Markdown biasa. **Tebal**, *miring*, daftar, dan tautan bisa dipakai.
```

Alamatnya otomatis menjadi `/2027/01/10/cara-mengurus-isbn/`. Gambar disimpan di
`public/wp-content/uploads/` (atau folder lain di dalam `public/`). Tambahkan `draft: true`
di bagian atas untuk menyembunyikan artikel yang belum siap.

Artikel lama hasil migrasi memakai `format: html`, artinya isinya HTML mentah dari WordPress.
Boleh disunting langsung sebagai HTML.

## Halaman

Halaman ada di `src/content/pages/`. `beranda.md` adalah halaman depan (hero, katalog buku
dari Apps Script, dan e-book gratis). Halaman lain tampil di `/nama-slug/`.
`template: hero` = tanpa judul dan lebar penuh, `template: no-sidebar` = judul + isi.

## Pengaturan

Menu, tautan footer, nomor WhatsApp, URL Apps Script katalog, dan jumlah artikel per halaman
ada di `src/data/site.ts`.

## Terbit ke Cloudflare Pages

1. Unggah folder ini ke repositori GitHub baru (misalnya `penerbitalinea-web`).
2. Cloudflare dasbor → Workers & Pages → Create → Pages → Connect to Git → pilih repo itu.
3. Framework preset: **Astro**. Build command: `npm run build`. Output directory: `dist`.
   Di Environment variables tambahkan `NODE_VERSION` = `22`.
4. Setelah situs jalan di alamat `*.pages.dev` dan sudah dicek, buka tab **Custom domains**,
   tambahkan `penerbitalinea.com` dan `www.penerbitalinea.com`. Karena DNS sudah di
   Cloudflare, record lama ke hosting Rumahweb akan diganti otomatis (atau hapus record A
   lama secara manual bila diminta).
5. Setiap kali ada perubahan yang di-push ke GitHub, situs dibangun ulang sendiri.

## Perlu dilengkapi

Dua file yang ditautkan artikel lama tidak ada di `uploads.zip`. Ambil dari hosting lama
(kalau masih ada) sebelum hosting berhenti, lalu letakkan di jalur yang sama di `public/`:

- `public/wp-content/uploads/2021/05/RISALAH-KHOTBAH.pdf`
- `public/wp-content/uploads/2023/06/anatomi-buku-1024x799.jpg`

## Yang tidak ikut dari WordPress

- Kolom komentar (situs statis tidak punya basis data).
- Halaman draf dan halaman kosong `/blog/` versi WordPress (diganti daftar artikel).

## Mengulang konversi dari WordPress

`python3 tools/wp2astro.py ekspor.xml` menulis ulang isi `src/content/` dari file ekspor
WordPress. Hanya perlu kalau ada artikel yang ditambahkan di WordPress sebelum pindah.
