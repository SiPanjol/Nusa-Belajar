NUSA — Ayo Mengaji PAUD (Standalone v3)

Isi folder:
- index.html          (Beranda Profil, Menu Level 1-10, Ruang Belajar & Kuis)
- style.css           (Tema Emerald & Teal, font Arab Amiri, 3D taktil)
- app.js              (Audio murotal equran.id, fallback ar-SA, Web Audio SFX, konfeti, piala)
- data/hijaiyah.json  (29 huruf Hijaiyah + path audio/*.mp3 dengan fallback ar-SA)
- data/level1.json    (Harakat Fathah)
- data/level2.json    (Kasrah & Dhammah)
- data/level3.json    (Harakat Tanwin)
- data/level4.json    (Huruf Sambung)
- data/level5.json    (Tanda Sukun)
- data/level6.json    (Tanda Tasydid)
- data/level7.json    (Mad Thabi'i)
- data/level8.json    (Frasa Pendek)
- data/level9.json    (8 Doa Harian)
- data/level10.json   (12 Surat Pendek Juz Amma via equran.id)

Aset media yang perlu sejajar dengan index.html di repo MarkPanjol99/ayobelajarmengaji:
1. logo_nusa.png      (logo kecil di header)
2. icon_nusa.png      (ikon maskot di kartu hero & favicon)
3. musik_beranda.mp3  (musik latar khusus beranda & menu level)

Opsional folder audio/:
Letakkan file MP3 huruf Hijaiyah di dalam folder audio/ (sejajar dengan index.html):
audio/alif.mp3, ba.mp3, ta.mp3, ..., ha.mp3 (untuk ح), haa.mp3 (untuk ه), hamzah.mp3, ya.mp3.
Jika file MP3 belum ada, aplikasi otomatis memakai fallback suara browser ar-SA.
