/* === NUSA Smart TTS — Otomatis Sesuai Jenis Soal === */
(function () {
  // Modul yang jawabannya tidak boleh dibocorkan oleh suara
  const MODUL_TEBAK_SIMBOL = ['membaca', 'mengaji', 'bahasa'];

  function bersihkanTeks(teks) {
    // Hapus emoji agar TTS tidak membacakan nama emoji
    return String(teks || '')
      .replace(/[\p{Emoji_Presentation}\p{Extended_Pictographic}]/gu, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function apakahPilihanSimbol(pilihan) {
    if (!Array.isArray(pilihan) || pilihan.length === 0) return true;
    // Jika mayoritas pilihan hanya angka, 1-2 huruf, atau kosong setelah hapus emoji
    return pilihan.every((p) => {
      const clean = bersihkanTeks(typeof p === 'object' ? (p.label || p.text || '') : p);
      return clean.length <= 2 || /^\d+$/.test(clean);
    });
  }

  /**
   * Baca soal otomatis sesuai jenisnya
   * @param {string} pertanyaan - Teks pertanyaan
   * @param {Array} pilihan - Array pilihan jawaban (opsional)
   * @param {Object} opts - { modul: 'logika', mode: 'auto'|'question'|'full', aktif: true }
   */
  window.bacaSoalNusa = function (pertanyaan, pilihan = [], opts = {}) {
    if (opts.aktif === false || !('speechSynthesis' in window)) return;

    const modul = (opts.modul || '').toLowerCase();
    const mode = opts.mode || 'auto';

    let bacaPilihan = false;
    if (mode === 'full') {
      bacaPilihan = true;
    } else if (mode === 'question') {
      bacaPilihan = false;
    } else {
      // Mode 'auto'
      bacaPilihan = !MODUL_TEBAK_SIMBOL.includes(modul) && !apakahPilihanSimbol(pilihan);
    }

    const qText = bersihkanTeks(pertanyaan);
    if (!qText) return;

    let teksFinal = qText;
    if (bacaPilihan && Array.isArray(pilihan) && pilihan.length > 0) {
      const daftar = pilihan
        .map((p) => bersihkanTeks(typeof p === 'object' ? (p.label || p.text || '') : p))
        .filter(Boolean);

      if (daftar.length > 0) {
        teksFinal += '. Pilihannya adalah: ' + daftar.join(', atau ') + '.';
      }
    }

    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(teksFinal);
      u.lang = 'id-ID';
      u.rate = 0.94;
      u.pitch = 1.1;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  };
})();
