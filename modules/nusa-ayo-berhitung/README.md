# NUSA Ayo Berhitung (v1)

Aplikasi web edukasi berhitung PAUD/TK berbasis HTML, CSS, JavaScript, dan JSON modular (Papan Angka 0–20 + Level 1 sampai Level 10).

## Struktur Folder
- `index.html` — Tampilan utama aplikasi
- `style.css` — Gaya mobile-first ramah anak
- `app.js` — Logika permainan, Web Speech API (`id-ID`), efek suara Web Audio, konfeti, dan `localStorage`
- `data/angka.json` — Papan Angka 0–20
- `data/level1.json` s.d. `data/level10.json` — Bank soal 10 level (total 175 soal interaktif)
- `assets/` — Tempatkan aset seragam NUSA:
  - `logo_nusa.png`
  - `icon_nusa.png`
  - `musik_beranda.mp3`

## Cara Deploy
1. Salin `logo_nusa.png`, `icon_nusa.png`, dan `musik_beranda.mp3` ke folder `assets/`.
2. Upload seluruh isi folder `nusa-ayo-berhitung` ke repositori GitHub.
3. Deploy lewat Cloudflare Pages atau Cloudflare Workers.
