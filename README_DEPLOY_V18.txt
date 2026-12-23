PANDUAN DEPLOY PATCH v18 — NUSA AYO BELAJAR BERSAMA
====================================================

Paket ini berisi file inti yang sudah diperbarui ke v18 (izin akses per akun
siswa untuk 7 modul). File aset (MP3, PNG) dan isi folder modules/ tetap
menggunakan milik kamu yang sudah ada di folder proyek lokal.

LANGKAH DEPLOY:
1. Ekstrak isi ZIP ini dan TIMPA (overwrite) ke folder `nusa-ayo-belajar-bersama/` kamu:
   - config.js
   - index.html
   - hub.js
   - shared/progress_sync.js
   - shared/hub_v18_addon.css  <-- tempelkan isinya di paling bawah shared/hub.css
   - backend/Code.gs

2. Backend Google Apps Script:
   - Buka proyek Apps Script yang terhubung dengan spreadsheet NUSA.
   - Ganti seluruh isi Code.gs dengan file `backend/Code.gs` dari ZIP ini.
   - Jalankan fungsi `setupDatabase()` sekali (kolom `akses_modul` di sheet Users
     dan kolom `mewarnai`, `mengaji`, `bahasa` di sheet Progress akan ditambah otomatis).
   - Klik Deploy -> Manage deployments -> Edit -> New version -> Deploy
     (agar URL API di config.js tidak berubah).

3. Guard Opsional di Setiap Modul:
   Di index.html masing-masing modul, setelah script progress_sync.js, tambahkan:
     <script>window.checkNusaAccess('membaca');</script>
   (ganti sesuai id modul: membaca, menulis, berhitung, menggambar, mewarnai, mengaji, bahasa).

4. Upload folder proyek ke GitHub / Cloudflare Pages, lalu hard-refresh (Ctrl+Shift+R).
