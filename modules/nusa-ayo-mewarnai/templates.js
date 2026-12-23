/* ================= NUSA AYO MEWARNAI v3 — 4 LEVEL (34 GAMBAR PNG) ================= */

const LEVELS = [
  {
    id: 'level1', num: 1, badge: 'Level 1', judul: 'Mudah Banget',
    sub: 'Usia 3–4 th • Area besar & sedikit', emoji: '🍎', theme: 'theme-blue',
    aksen: '#0ea5e9', tags: ['6 Gambar', 'Garis Tebal', 'Pemula']
  },
  {
    id: 'level2', num: 2, badge: 'Level 2', judul: 'Hewan & Alam Ceria',
    sub: 'Usia 4 th • Hewan & bunga lucu', emoji: '🐱', theme: 'theme-green',
    aksen: '#10b981', tags: ['8 Gambar', 'Hewan', 'Alam']
  },
  {
    id: 'level3', num: 3, badge: 'Level 3', judul: 'Kendaraan Seru',
    sub: 'Usia 4–5 th • Roda, sayap & layar', emoji: '🚗', theme: 'theme-orange',
    aksen: '#f97316', tags: ['10 Gambar', 'Darat', 'Laut & Udara']
  },
  {
    id: 'level4', num: 4, badge: 'Level 4', judul: 'Kreasi Lengkap',
    sub: 'Usia 5–6 th • Adegan utuh & detail', emoji: '🏠', theme: 'theme-purple',
    aksen: '#8b5cf6', tags: ['10 Gambar', 'Adegan Utuh', 'Kreatif']
  }
];

const TEMPLATES = [
  { id: 'l1_apel', level: 'level1', judul: 'Buah Apel', emoji: '🍎', aksen: '#ef4444', src: './assets/templates/l1_apel.png' },
  { id: 'l1_eskrim', level: 'level1', judul: 'Es Krim Manis', emoji: '🍦', aksen: '#d946ef', src: './assets/templates/l1_eskrim.png' },
  { id: 'l1_bintang', level: 'level1', judul: 'Bintang Ceria', emoji: '⭐', aksen: '#eab308', src: './assets/templates/l1_bintang.png' },
  { id: 'l1_jeruk', level: 'level1', judul: 'Jeruk Ceria', emoji: '🍊', aksen: '#f97316', src: './assets/templates/l1_jeruk.png' },
  { id: 'l1_balon', level: 'level1', judul: 'Balon Pesta', emoji: '🎈', aksen: '#f43f5e', src: './assets/templates/l1_balon.png' },
  { id: 'l1_matahari', level: 'level1', judul: 'Matahari Tersenyum', emoji: '☀️', aksen: '#f59e0b', src: './assets/templates/l1_matahari.png' },
  { id: 'l2_kucing', level: 'level2', judul: 'Kucing Lucu', emoji: '🐱', aksen: '#f59e0b', src: './assets/templates/l2_kucing.png' },
  { id: 'l2_ikan', level: 'level2', judul: 'Ikan Ceria', emoji: '🐟', aksen: '#0ea5e9', src: './assets/templates/l2_ikan.png' },
  { id: 'l2_bunga', level: 'level2', judul: 'Bunga Ceria', emoji: '🌸', aksen: '#ec4899', src: './assets/templates/l2_bunga.png' },
  { id: 'l2_kupu', level: 'level2', judul: 'Kupu-Kupu', emoji: '🦋', aksen: '#8b5cf6', src: './assets/templates/l2_kupu.png' },
  { id: 'l2_kelinci', level: 'level2', judul: 'Kelinci Imut', emoji: '🐰', aksen: '#f472b6', src: './assets/templates/l2_kelinci.png' },
  { id: 'l2_kura', level: 'level2', judul: 'Kura-Kura Lucu', emoji: '🐢', aksen: '#22c55e', src: './assets/templates/l2_kura.png' },
  { id: 'l2_bebek', level: 'level2', judul: 'Bebek Kecil', emoji: '🐥', aksen: '#eab308', src: './assets/templates/l2_bebek.png' },
  { id: 'l2_pohon', level: 'level2', judul: 'Pohon Apel', emoji: '🌳', aksen: '#16a34a', src: './assets/templates/l2_pohon.png' },
  { id: 'l3_mobil', level: 'level3', judul: 'Mobil Kecil', emoji: '🚗', aksen: '#f97316', src: './assets/templates/l3_mobil.png' },
  { id: 'l3_bus', level: 'level3', judul: 'Bus Kecil', emoji: '🚌', aksen: '#eab308', src: './assets/templates/l3_bus.png' },
  { id: 'l3_pesawat', level: 'level3', judul: 'Pesawat Terbang', emoji: '✈️', aksen: '#0ea5e9', src: './assets/templates/l3_pesawat.png' },
  { id: 'l3_kapal', level: 'level3', judul: 'Kapal Layar', emoji: '⛵', aksen: '#0284c7', src: './assets/templates/l3_kapal.png' },
  { id: 'l3_kereta', level: 'level3', judul: 'Kereta Api', emoji: '🚂', aksen: '#dc2626', src: './assets/templates/l3_kereta.png' },
  { id: 'l3_roket', level: 'level3', judul: 'Roket Angkasa', emoji: '🚀', aksen: '#6366f1', src: './assets/templates/l3_roket.png' },
  { id: 'l3_truk', level: 'level3', judul: 'Truk Bak', emoji: '🚚', aksen: '#10b981', src: './assets/templates/l3_truk.png' },
  { id: 'l3_heli', level: 'level3', judul: 'Helikopter', emoji: '🚁', aksen: '#14b8a6', src: './assets/templates/l3_heli.png' },
  { id: 'l3_sepeda', level: 'level3', judul: 'Sepeda Ceria', emoji: '🚲', aksen: '#ec4899', src: './assets/templates/l3_sepeda.png' },
  { id: 'l3_pemadam', level: 'level3', judul: 'Mobil Pemadam', emoji: '🚒', aksen: '#ef4444', src: './assets/templates/l3_pemadam.png' },
  { id: 'l4_rumah_tk', level: 'level4', judul: 'Rumah TK Ceria', emoji: '🏫', aksen: '#10b981', src: './assets/templates/l4_rumah_tk.png' },
  { id: 'l4_masjid', level: 'level4', judul: 'Masjid Ceria', emoji: '🕌', aksen: '#059669', src: './assets/templates/l4_masjid.png' },
  { id: 'l4_kastil', level: 'level4', judul: 'Kastil Pelangi', emoji: '🏰', aksen: '#8b5cf6', src: './assets/templates/l4_kastil.png' },
  { id: 'l4_jamur', level: 'level4', judul: 'Rumah Jamur', emoji: '🍄', aksen: '#ef4444', src: './assets/templates/l4_jamur.png' },
  { id: 'l4_pelangi', level: 'level4', judul: 'Taman Pelangi', emoji: '🌈', aksen: '#0ea5e9', src: './assets/templates/l4_pelangi.png' },
  { id: 'l4_taman', level: 'level4', judul: 'Kebun Bunga', emoji: '🌻', aksen: '#eab308', src: './assets/templates/l4_taman.png' },
  { id: 'l4_balon_udara', level: 'level4', judul: 'Balon Udara', emoji: '🪂', aksen: '#f43f5e', src: './assets/templates/l4_balon_udara.png' },
  { id: 'l4_robot', level: 'level4', judul: 'Robot Pintar', emoji: '🤖', aksen: '#3b82f6', src: './assets/templates/l4_robot.png' },
  { id: 'l4_kue', level: 'level4', judul: 'Kue Ulang Tahun', emoji: '🎂', aksen: '#ec4899', src: './assets/templates/l4_kue.png' },
  { id: 'l4_laut', level: 'level4', judul: 'Pantai & Ombak', emoji: '🏝️', aksen: '#06b6d4', src: './assets/templates/l4_laut.png' }
];
