---
title: "Lowongan"
slug: "lowongan"
date: 2016-06-14T05:24:19
template: "no-sidebar"
format: html
---
<style>
  .alinea-job-container {
    max-width: 800px;
    margin: 0 auto;
    padding: 0 20px;
    box-sizing: border-box;
    font-family: 'Inter', sans-serif;
  }

  .alinea-job-card {
    background: #f8f9fa;
    padding: 25px;
    border-radius: 12px;
    border: 1px solid #eee;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 20px;
    margin-bottom: 15px;
    transition: all 0.3s ease;
  }

  .job-info {
    flex: 1;
    min-width: 0; /* Penting agar teks tidak overset */
  }

  .job-info h3 {
    margin: 0 0 8px 0;
    color: #2c3e6b;
    font-size: 18px;
  }

  .job-info p {
    margin: 0;
    font-size: 14px;
    color: #666;
    line-height: 1.5;
  }

  .job-btn {
    background: #2c3e6b;
    color: #fff !important;
    text-decoration: none;
    padding: 12px 24px;
    border-radius: 8px;
    font-size: 14px;
    font-weight: 600;
    white-space: nowrap;
    display: inline-block;
    transition: background 0.2s;
  }

  .job-btn:hover {
    background: #1a2a4d;
  }

  /* RESPONSIF HAPE */
  @media (max-width: 600px) {
    .alinea-job-card {
      flex-direction: column; /* Tombol pindah ke bawah */
      align-items: flex-start; /* Teks & tombol rata kiri */
      gap: 15px;
      padding: 20px;
    }

    .job-btn {
      width: 100%; /* Tombol jadi lebar penuh di HP */
      text-align: center;
      box-sizing: border-box;
    }
  }
</style>

<section style="padding:40px 0;">
  <div class="alinea-job-container">

    <h2 style="font-size:32px; margin-bottom:16px; color: #1a1a1a;">
      Kami mencari tim <span id="rotate-text" style="color: #2c3e6b; border-bottom: 2px solid #2c3e6b; transition: opacity 0.2s ease;">remote</span>
    </h2>

    <p style="margin-bottom:32px; line-height:1.8; color: #555; font-size: 16px;">
      Tim yang ramping memungkinkan kita bergerak dengan cepat. Sejak awal, sebagian besar tim kami bekerja secara remote.
      Dengan komitmen kerja dan kedisiplinan, hambatan jarak dan waktu dapat dikompromikan.
    </p>

    <div style="display: flex; flex-direction: column;">

      <div class="alinea-job-card">
        <div class="job-info">
          <h3>Editor</h3>
          <p>Terbuka untuk berbagai latar belakang. Komunikatif, disiplin, dan suka membaca. Pengalaman menjadi nilai tambah.</p>
        </div>
        <a href="mailto:alinea.mediadipantara@gmail.com?subject=Lamaran Editor" class="job-btn">Kirim Lamaran →</a>
      </div>

      <div class="alinea-job-card">
        <div class="job-info">
          <h3>Layouter</h3>
          <p>Menguasai Adobe InDesign atau Affinity Publisher. Memahami struktur buku dan detail layout secara mendalam.</p>
        </div>
        <a href="mailto:alinea.mediadipantara@gmail.com?subject=Lamaran Layouter" class="job-btn">Kirim Lamaran →</a>
      </div>

      <div class="alinea-job-card">
        <div class="job-info">
          <h3>Desainer</h3>
          <p>Menguasai Illustrator, CorelDRAW, atau tools sejenis. Memiliki sense desain dan tipografi yang baik.</p>
        </div>
        <a href="mailto:alinea.mediadipantara@gmail.com?subject=Lamaran Desainer" class="job-btn">Kirim Lamaran →</a>
      </div>

    </div>
  </div>
</section>

<script>
  const texts = ["remote", "freelance", "solid", "bertumbuh"];
  let i = 0;
  const target = document.getElementById("rotate-text");
  if (target) {
    setInterval(() => {
      i = (i + 1) % texts.length;
      target.style.opacity = 0;
      setTimeout(() => {
        target.innerText = texts[i];
        target.style.opacity = 1;
      }, 200);
    }, 1500);
  }
</script>
