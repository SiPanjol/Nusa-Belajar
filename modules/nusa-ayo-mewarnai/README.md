# NUSA Ayo Mewarnai v11 (Pencampuran Pigmen Cat Air Alami)

Pembaruan dari v10:
- **Sensitivitas campuran diturunkan (`maxMix = 0.38`):** Transisi gradasi jauh lebih halus; warna lama tidak langsung hilang atau tertimpa dalam satu sapuan kuas.
- **Algoritma pencampuran pigmen baru (`campurPigmen`):** Menggabungkan pendekatan *subtractive* (65% geometris + 35% linear) dengan koreksi khusus agar **Biru + Kuning** menghasilkan **Hijau cerah** (tidak abu-abu redup), **Merah + Kuning** menghasilkan **Oranye hangat**, dan **Merah + Biru** menghasilkan **Ungu**.
- Fitur sebelumnya tetap utuh: anti-reset refresh (`localStorage` + `sessionStorage` + URL hash), draf otomatis kanvas, goresan kuas berbulu multi-serat, slider ukuran kuas + live preview, toolbar horizontal di bawah kanvas, 24 warna, dan lapisan garis permanen (`mix-blend-mode: multiply`).
- Folder `assets/templates/` (34 gambar `.png`) tidak berubah — cukup timpa `index.html` dan `app.js` di root repo GitHub-mu.
