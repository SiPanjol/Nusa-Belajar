/* === NUSA Smart TTS — Bacakan Pertanyaan & Semua Pilihan Jawaban === */
(function () {
  function bersihkanTeks(teks) {
    return String(teks || '')
      .replace(/[\p{Emoji_Presentation}\p{Extended_Pictographic}]/gu, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function buatUtterance(teks) {
    const u = new SpeechSynthesisUtterance(teks);
    u.lang = 'id-ID';
    u.rate = 0.92; // Sedikit pelan agar jelas untuk anak TK
    u.pitch = 1.1;
    return u;
  }

  /**
   * Bacakan pertanyaan + semua pilihan jawaban secara berurutan
   * @param {string} pertanyaan - Teks pertanyaan
   * @param {Array} pilihan - Array string atau objek { label, text, el }
   * @param {Object} opts - { aktif: true, tombolElements: NodeList/Array (opsional) }
   */
  window.bacaSoalNusa = function (pertanyaan, pilihan = [], opts = {}) {
    if (opts.aktif === false || !('speechSynthesis' in window)) return;

    try {
      window.speechSynthesis.cancel();
    } catch (e) {}

    const antrean = [];
    const qText = bersihkanTeks(pertanyaan);
    if (qText) antrean.push({ teks: qText, el: null });

    const tombolEls = opts.tombolElements ? Array.from(opts.tombolElements) : [];

    if (Array.isArray(pilihan) && pilihan.length > 0) {
      pilihan.forEach((p, idx) => {
        const raw = typeof p === 'object' ? (p.label || p.text || p.nama || '') : p;
        const clean = bersihkanTeks(raw);
        if (clean) {
          antrean.push({
            teks: clean,
            el: (typeof p === 'object' && p.el) ? p.el : (tombolEls[idx] || null)
          });
        }
      });
    }

    let i = 0;
    function bacaBerikutnya() {
      // Hapus sorotan sebelumnya
      document.querySelectorAll('.tts-speaking').forEach(el => el.classList.remove('tts-speaking'));
      if (i >= antrean.length) return;

      const item = antrean[i++];
      const u = buatUtterance(item.teks);

      u.onstart = () => {
        if (item.el) item.el.classList.add('tts-speaking');
      };
      u.onend = () => {
        if (item.el) item.el.classList.remove('tts-speaking');
        setTimeout(bacaBerikutnya, 220); // Jeda singkat antar pilihan
      };
      u.onerror = () => {
        if (item.el) item.el.classList.remove('tts-speaking');
      };

      window.speechSynthesis.speak(u);
    }

    bacaBerikutnya();
  };

  // Hentikan suara saat anak langsung menjawab sebelum selesai dibacakan
  window.hentikanSuaraNusa = function () {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    document.querySelectorAll('.tts-speaking').forEach(el => el.classList.remove('tts-speaking'));
  };
})();
