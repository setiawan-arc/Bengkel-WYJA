# Bengkel WYJA — Aplikasi Booking & Pencatatan Servis Motor

Aplikasi web sederhana untuk **pelanggan dan tim mekanik Bengkel WYJA**, bertujuan mempermudah pemesanan jadwal servis secara online oleh pelanggan serta mempercepat pencatatan riwayat servis oleh mekanik agar seluruh data tersimpan otomatis dan rapi di Google Sheets.

## Alat & Teknologi
* **Frontend:** HTML, CSS, JavaScript
* **Backend:** Google Apps Script (Web App)
* **Database:** Google Sheets
* **Tools:** Apps Script Editor, GitHub

## Fitur Utama & Bagian Penting
* **Formulir Booking Pelanggan:** Memungkinkan pelanggan memilih jadwal dan jenis servis dari rumah tanpa perlu mengantre.
* **Panel Input Mekanik:** Antarmuka khusus mekanik untuk mencatat rincian pengerjaan, penggantian suku cadang, dan status servis secara langsung.
* **Integrasi Otomatis (`Code.gs`):** Fungsi `doGet()` dan `doPost()` pada Google Apps Script menghubungkan antarmuka web langsung ke lembar kerja Google Sheets secara *real-time*.

## Tangkapan Layar
![<img width="1080" height="1753" alt="image" src="https://github.com/user-attachments/assets/135a7b2e-e978-455f-99e9-9155d8237515" />
]

## Cara Melihat & Mencoba Hasil
1. **Buka Aplikasi Web (Demo Langsung):**
   Akses tautan aplikasi di: ` https://youtu.be/0dneUSx22pc `
2. **Uji Coba Pemesanan:**
   * Isi formulir booking pelanggan dengan data contoh (misal: Nama, Nomor Polisi, Keluhan, dan Jadwal), lalu klik **Kirim**.
   * Masuk ke halaman/tab input mekanik (jika ada password/PIN khusus mekanik, cantumkan di sini: `[misal: PIN 1234]`) untuk memperbarui status servis.
3. **Cek Hasil Penyimpanan Data:**
   Data yang dikirim otomatis masuk ke Google Sheets rekap servis di: `[[https://docs.google.com/spreadsheets/d/tautan-sheets-kamu/edit?usp=sharing]](https://docs.google.com/spreadsheets/d/15yJdi9yA0KXiO2TcEpW-8n2IXPtf4WprKqlsBfB99Is/edit?usp=sharing) ` 
## Profil BuktiKarya
Lihat portofolio dan karya saya lainnya di: [https://buktikarya.id/contributors/username-kamu](https://buktikarya.id/contributors/username-kamu)
