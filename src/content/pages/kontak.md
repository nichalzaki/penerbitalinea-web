---
title: "Kontak"
slug: "kontak"
date: 2020-12-14T02:35:28
template: "no-sidebar"
format: html
---
<style>
    .alinea-nav-wrapper {
        font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        max-width: 600px;
        margin: 20px auto;
        padding: 10px;
    }
    .alinea-intro-text {
        color: #444;
        font-size: 16px;
        text-align: center;
        margin-bottom: 20px;
        line-height: 1.6;
    }
    .alinea-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        text-decoration: none !important;
        padding: 18px 25px;
        margin-bottom: 12px;
        border-radius: 10px;
        font-weight: 500;
        font-size: 17px;
        color: #ffffff !important;
        transition: transform 0.2s ease, box-shadow 0.2s ease;
        border: 1px solid rgba(255,255,255,0.2);
    }
    .alinea-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        opacity: 0.9;
    }
    /* Warna Custom Berdasarkan Brand Anda */
    .btn-primary-brand { background-color: #2c3e6b; }
    .btn-whatsapp { background-color: #075e54; }
    .btn-email { background-color: #bb001b; }
    .btn-package { background-color: #ea4335; }
    .btn-guide { background-color: #532af6; }

    /* Penyesuaian Icon Sederhana */
    .alinea-btn span {
        margin-left: 10px;
    }
</style>

<div class="alinea-nav-wrapper">
    <p class="alinea-intro-text">
        Berikut ini kumpulan link atau tautan yang memudahkanmu menjelajahi situs ini.
    </p>

    <a href="https://wa.me/6285155359932?text=Halo%20Penerbit%20Alinea%2C%20saya%20butuh%20bantuan." class="alinea-btn btn-whatsapp" target="_blank">
        Nomor WhatsApp
    </a>

    <a href="/kirim-naskah/" class="alinea-btn btn-primary-brand">
        Kirim Naskah
    </a>

    <a href="mailto:alinea.mediadipantara@gmail.com?subject=Kontak" class="alinea-btn btn-email">
        Alamat Email
    </a>

    <a href="/paket" class="alinea-btn btn-package">
        Paket Penerbitan
    </a>

    <a href="http://maps.google.com/?q=Penerbit+Alinea" class="alinea-btn btn-guide" target="_blank">
        Petunjuk Arah
    </a>
</div>
