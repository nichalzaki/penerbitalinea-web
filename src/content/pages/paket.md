---
title: "Paket Penerbitan"
slug: "paket"
date: 2026-04-14T10:54:07
template: "no-sidebar"
format: html
---
<style>
    .price-section-v {
        font-family: 'Inter', sans-serif;
        color: #333;
        max-width: 800px;
        margin: 0 auto;
        padding: 20px;
    }
    .price-card-v {
        border: 1px solid #e0e0e0;
        border-radius: 15px;
        padding: 25px;
        background: #fff;
        margin-bottom: 20px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        transition: transform 0.3s ease, box-shadow 0.3s ease;
        position: relative;
    }
    .price-card-v:hover {
        transform: translateY(-3px);
        box-shadow: 0 8px 15px rgba(0,0,0,0.08);
    }
    .price-card-v.featured-v {
        border: 2px solid #2c3e6b;
        background: #fdfdff;
    }
    .badge-v {
        position: absolute;
        top: 15px;
        right: 20px;
        background: #2c3e6b;
        color: #fff;
        padding: 4px 12px;
        border-radius: 5px;
        font-size: 11px;
        font-weight: bold;
        text-transform: uppercase;
    }
    .info-group {
        flex: 1;
        padding-right: 20px;
    }
    .card-title-v {
        font-size: 18px;
        font-weight: 700;
        color: #2c3e6b;
        margin-bottom: 12px;
        letter-spacing: 0.5px;
    }
    .action-group {
        min-width: 180px;
        text-align: right;
    }
    .price-tag-v {
        font-size: 24px;
        font-weight: 800;
        color: #222;
        margin-bottom: 15px;
        display: block;
    }
    .btn-cta {
        display: inline-block;
        background-color: #2c3e6b;
        color: #ffffff !important;
        text-decoration: none !important;
        padding: 10px 20px;
        border-radius: 8px;
        font-weight: 600;
        font-size: 14px;
        transition: background 0.3s ease;
    }
    .btn-cta:hover {
        background-color: #1a2a4d;
    }
    .bullet-list {
        list-style: disc;
        padding-left: 20px;
        margin: 0;
        font-size: 14px;
        line-height: 1.7;
        color: #555;
    }
    .bullet-list li {
        margin-bottom: 4px;
    }
    .spec-box-v {
        background: #f8f9fa;
        border-radius: 12px;
        padding: 25px;
        border-left: 5px solid #2c3e6b;
        margin-top: 30px;
    }
    .spec-title {
        font-weight: bold;
        color: #2c3e6b;
        margin-bottom: 15px;
        display: block;
        font-size: 16px;
    }
    .note-v {
        font-size: 13px;
        color: #666;
        font-style: italic;
        margin-top: 15px;
    }

    /* Responsif Mobile */
    @media (max-width: 600px) {
        .price-card-v {
            flex-direction: column;
            align-items: flex-start;
        }
        .action-group {
            text-align: left;
            margin-top: 15px;
            padding-top: 15px;
            border-top: 1px dashed #ddd;
            width: 100%;
        }
        .btn-cta {
            width: 100%;
            text-align: center;
            box-sizing: border-box;
        }
        .badge-v {
            position: relative;
            top: 0;
            right: 0;
            display: inline-block;
            margin-bottom: 10px;
        }
    }
</style>

<div class="price-section-v">
    
    <div class="price-card-v">
        <div class="info-group">
            <div class="card-title-v">BASIC</div>
            <ul class="bullet-list">
                <li>Proofreading</li>
                <li>Layout Desain Interior</li>
                <li>Desain Cover Profesional</li>
                <li>Cetak 5 Eksemplar</li>
            </ul>
        </div>
        <div class="action-group">
            <span class="price-tag-v">Rp1.500.000</span>
            <a href="https://wa.me/6282243813872?text=Halo%20Penerbit%20Alinea%2C%20saya%20tertarik%20dengan%20Paket%20BASIC." class="btn-cta" target="_blank">Pesan Sekarang</a>
        </div>
    </div>

    <div class="price-card-v featured-v">
        <div class="badge-v">Terpopuler</div>
        <div class="info-group">
            <div class="card-title-v">KONVERSI</div>
            <ul class="bullet-list">
                <li>Proofreading</li>
                <li>Layout Desain Interior</li>
                <li>Desain Cover Profesional</li>
                <li>Edit Konversi (Naskah Penelitian ke Buku Umum)</li>
                <li>Cetak 10 Eksemplar</li>
            </ul>
        </div>
        <div class="action-group">
            <span class="price-tag-v">Rp2.000.000</span>
            <a href="https://wa.me/6282243813872?text=Halo%20Penerbit%20Alinea%2C%20saya%20tertarik%20dengan%20Paket%20KONVERSI." class="btn-cta" target="_blank">Pesan Sekarang</a>
        </div>
    </div>

    <div class="price-card-v">
        <div class="info-group">
            <div class="card-title-v">PREMIUM</div>
            <ul class="bullet-list">
                <li>Proofreading</li>
                <li>Layout Desain Interior</li>
                <li>Desain Cover Profesional</li>
                <li>Edit Konversi (Naskah Penelitian ke Buku Umum)</li>
                <li>Cetak 20 Eksemplar</li>
            </ul>
        </div>
        <div class="action-group">
            <span class="price-tag-v">Rp2.500.000</span>
            <a href="https://wa.me/6282243813872?text=Halo%20Penerbit%20Alinea%2C%20saya%20tertarik%20dengan%20Paket%20PREMIUM." class="btn-cta" target="_blank">Pesan Sekarang</a>
        </div>
    </div>

    <div class="spec-box-v">
        <span class="spec-title">Spesifikasi Cetak Standar</span>
        <ul class="bullet-list">
            <li><b>Ukuran Buku:</b> A5 (14,8 × 21 cm), 14 × 20 cm, atau 15,5 × 23 cm (UNESCO).</li>
            <li><b>Jumlah Halaman:</b> Maksimal 200 halaman.</li>
            <li><b>Kertas Isi:</b> HVS 70 gsm atau Bookpaper 72 gsm.</li>
            <li><b>Kertas Cover:</b> Art Carton 260 gsm, Full Color, Laminasi Doff/Glossy.</li>
            <li><b>Jenis Jilid:</b> Softcover (Lem Panas).</li>
        </ul>
        <p class="note-v">
            * Jumlah cetak dapat disesuaikan (dikurangi atau ditambah) dengan penawaran khusus di luar paket.
        </p>
    </div>
</div>
