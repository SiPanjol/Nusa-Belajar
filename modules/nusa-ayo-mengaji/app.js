const LEVEL_META = {
  hijaiyah: { title: "Papan Hijaiyah", file: "data/hijaiyah.json" },
  level1: { title: "Level 1: Harakat Fathah", file: "data/level1.json" },
  level2: { title: "Level 2: Kasrah & Dhammah", file: "data/level2.json" },
  level3: { title: "Level 3: Harakat Tanwin", file: "data/level3.json" },
  level4: { title: "Level 4: Huruf Sambung", file: "data/level4.json" },
  level5: { title: "Level 5: Tanda Sukun", file: "data/level5.json" },
  level6: { title: "Level 6: Tanda Tasydid", file: "data/level6.json" },
  level7: { title: "Level 7: Mad Thabi'i", file: "data/level7.json" },
  level8: { title: "Level 8: Frasa Pendek", file: "data/level8.json" },
  level9: { title: "Level 9: Doa Harian", file: "data/level9.json" },
  level10: { title: "Level 10: Surat Pendek", file: "data/level10.json" }
};

const TROPHIES = [
  { id: "t1", icon: "🥉", name: "Santri Pemula", req: 3 },
  { id: "t2", icon: "🥈", name: "Sahabat Hijaiyah", req: 10 },
  { id: "t3", icon: "🥇", name: "Jagoan Tajwid", req: 20 },
  { id: "t4", icon: "🏆", name: "Bintang Mengaji", req: 35 },
  { id: "t5", icon: "👑", name: "Hafizh Cilik NUSA", req: 50 }
];

const state = {
  screen: "home", // "home" | "menu" | "level"
  currentLevel: null,
  mode: "learn",
  cache: {},
  surahCache: {},
  itemIndex: 0,
  stars: Number(localStorage.getItem("nusa_ayo_mengaji_stars") || 0),
  sfxEnabled: localStorage.getItem("nusa_ayo_mengaji_sfx") !== "off",
  musicEnabled: localStorage.getItem("nusa_ayo_mengaji_music") !== "off",
  quizLocked: false
};

const murotalAudio = new Audio();

const els = {
  bgmHome: document.getElementById("bgmHome"),
  homeView: document.getElementById("homeView"),
  menuView: document.getElementById("menuView"),
  levelView: document.getElementById("levelView"),
  brandHome: document.getElementById("brandHome"),
  btnBack: document.getElementById("btnBack"),
  btnStartLearn: document.getElementById("btnStartLearn"),
  btnStartBottom: document.getElementById("btnStartBottom"),
  btnScrollProfile: document.getElementById("btnScrollProfile"),
  profileSection: document.getElementById("profileSection"),
  btnMusic: document.getElementById("btnMusic"),
  btnSfx: document.getElementById("btnSfx"),
  btnTrophy: document.getElementById("btnTrophy"),
  trophyModal: document.getElementById("trophyModal"),
  btnCloseTrophy: document.getElementById("btnCloseTrophy"),
  trophyGrid: document.getElementById("trophyGrid"),
  headerTitle: document.getElementById("headerTitle"),
  starCount: document.getElementById("starCount"),
  statStars: document.getElementById("statStars"),
  statTrophyUnlocked: document.getElementById("statTrophyUnlocked"),
  homeProgressFill: document.getElementById("homeProgressFill"),
  heroProgressLabel: document.getElementById("heroProgressLabel"),
  tabLearn: document.getElementById("tabLearn"),
  tabQuiz: document.getElementById("tabQuiz"),
  loadingBox: document.getElementById("loadingBox"),
  levelContent: document.getElementById("levelContent"),
  confettiLayer: document.getElementById("confettiLayer"),
  toast: document.getElementById("toast")
};

// --- Musik Latar Beranda (musik_beranda.mp3) ---
els.bgmHome.volume = 0.45;
let bgmUnlocked = false;

function updateMusicUI() {
  els.btnMusic.textContent = state.musicEnabled ? "🎵" : "🔇";
  els.btnMusic.classList.toggle("muted", !state.musicEnabled);
}
updateMusicUI();

function tryPlayBgm(showError = false) {
  const shouldPlay =
    state.musicEnabled && (state.screen === "home" || state.screen === "menu");
  if (!shouldPlay) {
    els.bgmHome.pause();
    return;
  }
  const p = els.bgmHome.play();
  if (p !== undefined) {
    p.then(() => {
      bgmUnlocked = true;
    }).catch((err) => {
      if (showError) {
        if (err.name === "NotSupportedError") {
          showToast("File musik_beranda.mp3 tidak ditemukan");
        } else {
          showToast("Ketuk tombol 🎵 sekali lagi untuk memutar lagu");
        }
      }
    });
  }
}

els.bgmHome.addEventListener("error", () => {
  showToast("musik_beranda.mp3 belum terbaca di folder");
});

els.btnMusic.addEventListener("click", (e) => {
  e.stopPropagation();
  state.musicEnabled = !state.musicEnabled;
  localStorage.setItem("nusa_ayo_mengaji_music", state.musicEnabled ? "on" : "off");
  updateMusicUI();
  if (state.musicEnabled) tryPlayBgm(true);
  else els.bgmHome.pause();
  if (state.sfxEnabled) sfx.pop();
});

function unlockBgmOnFirstGesture() {
  if (bgmUnlocked) return;
  if (state.musicEnabled && (state.screen === "home" || state.screen === "menu")) {
    tryPlayBgm(false);
  }
}
document.addEventListener("click", unlockBgmOnFirstGesture, { once: true });
document.addEventListener("touchstart", unlockBgmOnFirstGesture, { once: true });

// --- Efek Suara (Web Audio API) ---
let audioCtx = null;
function getAudioCtx() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioCtx = new AC();
  }
  if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}

function playTone(freq, duration = 0.12, type = "sine", delay = 0, vol = 0.13) {
  if (!state.sfxEnabled) return;
  const ctx = getAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(vol, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

const sfx = {
  pop: () => playTone(520, 0.08, "triangle", 0, 0.12),
  success: () => {
    playTone(523.25, 0.12, "triangle", 0, 0.14);
    playTone(659.25, 0.14, "triangle", 0.09, 0.14);
    playTone(783.99, 0.22, "triangle", 0.18, 0.16);
  },
  wrong: () => {
    playTone(260, 0.14, "sine", 0, 0.12);
    playTone(210, 0.2, "sine", 0.12, 0.12);
  },
  fanfare: () => {
    playTone(523.25, 0.12, "triangle", 0, 0.16);
    playTone(659.25, 0.12, "triangle", 0.1, 0.16);
    playTone(783.99, 0.12, "triangle", 0.2, 0.16);
    playTone(1046.5, 0.35, "triangle", 0.32, 0.18);
  }
};

function updateSfxUI() {
  els.btnSfx.textContent = state.sfxEnabled ? "🔊" : "🔇";
  els.btnSfx.classList.toggle("muted", !state.sfxEnabled);
}
updateSfxUI();

els.btnSfx.addEventListener("click", () => {
  state.sfxEnabled = !state.sfxEnabled;
  localStorage.setItem("nusa_ayo_mengaji_sfx", state.sfxEnabled ? "on" : "off");
  updateSfxUI();
  if (state.sfxEnabled) sfx.pop();
});

// --- Bintang & Piala ---
function updateStarUI() {
  els.starCount.textContent = state.stars;
  els.statStars.textContent = state.stars;
  const unlockedCount = TROPHIES.filter((t) => state.stars >= t.req).length;
  els.statTrophyUnlocked.textContent = `${unlockedCount}/${TROPHIES.length}`;

  const target = Math.max(10, Math.ceil((state.stars + 1) / 10) * 10);
  const currentInTier = state.stars % 10;
  const pct = state.stars > 0 && currentInTier === 0 ? 100 : (currentInTier / 10) * 100;
  els.homeProgressFill.style.width = `${pct}%`;
  els.heroProgressLabel.textContent = `${state.stars} / ${target} ⭐`;
}
updateStarUI();

function renderTrophies() {
  els.trophyGrid.innerHTML = TROPHIES.map((t) => {
    const unlocked = state.stars >= t.req;
    return `
      <div class="trophy-item ${unlocked ? "unlocked" : "locked"}">
        <div class="trophy-icon">${t.icon}</div>
        <div class="trophy-info">
          <h4>${t.name}</h4>
          <p>Butuh ${t.req} bintang</p>
        </div>
        <span class="trophy-status">${unlocked ? "Terbuka" : `${state.stars}/${t.req}`}</span>
      </div>
    `;
  }).join("");
}

els.btnTrophy.addEventListener("click", () => {
  sfx.pop();
  renderTrophies();
  els.trophyModal.classList.remove("hidden");
});
els.btnCloseTrophy.addEventListener("click", () => {
  sfx.pop();
  els.trophyModal.classList.add("hidden");
});
els.trophyModal.addEventListener("click", (e) => {
  if (e.target === els.trophyModal) els.trophyModal.classList.add("hidden");
});

function launchConfetti(count = 28) {
  const colors = ["#10b981", "#facc15", "#3b82f6", "#f97316", "#ec4899", "#0d9488"];
  for (let i = 0; i < count; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[i % colors.length];
    piece.style.animationDuration = `${1 + Math.random() * 0.7}s`;
    piece.style.animationDelay = `${Math.random() * 0.15}s`;
    els.confettiLayer.appendChild(piece);
    setTimeout(() => piece.remove(), 1900);
  }
}

function addStar(amount = 1, message = "Hebat! +1 Bintang ⭐") {
  const prevStars = state.stars;
  state.stars += amount;
  localStorage.setItem("nusa_ayo_mengaji_stars", String(state.stars));
  if (window.syncNusaStar) {
    window.syncNusaStar("mengaji", state.stars);
  }
  updateStarUI();

  const newlyUnlocked = TROPHIES.find((t) => prevStars < t.req && state.stars >= t.req);
  if (newlyUnlocked) {
    sfx.fanfare();
    launchConfetti(48);
    showToast(`🎉 Piala Baru: ${newlyUnlocked.icon} ${newlyUnlocked.name}!`);
  } else {
    sfx.success();
    launchConfetti(26);
    showToast(message);
  }
}

let toastTimer;
function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.add("hidden"), 2300);
}

// --- Suara Arab & Indonesia (SpeechSynthesis Fallback) ---
function stopAllAudio() {
  window.speechSynthesis?.cancel();
  murotalAudio.pause();
}

function speakText(text, lang = "ar-SA", rate = 0.85, onEnd = null) {
  if (!("speechSynthesis" in window)) {
    if (onEnd) onEnd();
    return;
  }
  stopAllAudio();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang;
  u.rate = rate;
  u.pitch = 1.02;
  const voices = window.speechSynthesis.getVoices();
  const match = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(lang.slice(0, 2)));
  if (match) u.voice = match;
  if (onEnd) u.onend = onEnd;
  window.speechSynthesis.speak(u);
}

function playAudioUrl(url, fallbackText = "", fallbackLang = "ar-SA") {
  stopAllAudio();
  if (!url) {
    if (fallbackText) speakText(fallbackText, fallbackLang, 0.85);
    return;
  }
  murotalAudio.src = url;
  murotalAudio.play().catch(() => {
    if (fallbackText) speakText(fallbackText, fallbackLang, 0.85);
  });
}

// --- Navigasi Layar ---
const ROUTE_KEY = "nusa_mengaji_route_v1";
function saveRoute(screenName, levelKey = "") {
  try {
    sessionStorage.setItem(ROUTE_KEY, JSON.stringify({ view: screenName, level: levelKey }));
  } catch (_) {}
  const hash = screenName === "level" && levelKey ? `#level/${levelKey}` : screenName === "menu" ? "#menu" : "#home";
  try {
    if (window.location.hash !== hash) history.replaceState(null, "", hash);
  } catch (_) {}
}

function showScreen(screenName, title = "NUSA Ayo Mengaji") {
  stopAllAudio();
  state.screen = screenName;
  els.homeView.classList.toggle("hidden", screenName !== "home");
  els.menuView.classList.toggle("hidden", screenName !== "menu");
  els.levelView.classList.toggle("hidden", screenName !== "level");
  els.btnBack.classList.toggle("hidden", screenName === "home");
  els.headerTitle.textContent = title;
  saveRoute(screenName, screenName === "level" ? state.currentLevel || "" : "");
  tryPlayBgm(false);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

els.brandHome.addEventListener("click", () => {
  sfx.pop();
  state.currentLevel = null;
  showScreen("home", "NUSA Ayo Mengaji");
});
els.btnStartLearn.addEventListener("click", () => {
  sfx.pop();
  showScreen("menu", "Pilih Level Mengaji");
});
els.btnStartBottom.addEventListener("click", () => {
  sfx.pop();
  showScreen("menu", "Pilih Level Mengaji");
});
els.btnScrollProfile.addEventListener("click", () => {
  sfx.pop();
  els.profileSection.scrollIntoView({ behavior: "smooth" });
});
els.btnBack.addEventListener("click", () => {
  sfx.pop();
  if (state.screen === "level") {
    state.currentLevel = null;
    showScreen("menu", "Pilih Level Mengaji");
  } else {
    showScreen("home", "NUSA Ayo Mengaji");
  }
});

document.querySelectorAll(".menu-card").forEach((btn) => {
  btn.addEventListener("click", () => {
    sfx.pop();
    openLevel(btn.dataset.level);
  });
});

els.tabLearn.addEventListener("click", () => {
  sfx.pop();
  setMode("learn");
});
els.tabQuiz.addEventListener("click", () => {
  sfx.pop();
  setMode("quiz");
});

// --- Lazy Load JSON ---
async function loadLevelData(levelKey) {
  if (state.cache[levelKey]) return state.cache[levelKey];
  els.loadingBox.classList.remove("hidden");
  els.levelContent.innerHTML = "";
  const res = await fetch(LEVEL_META[levelKey].file);
  if (!res.ok) throw new Error(`Gagal memuat ${LEVEL_META[levelKey].file}`);
  const data = await res.json();
  state.cache[levelKey] = data;
  els.loadingBox.classList.add("hidden");
  return data;
}

async function openLevel(levelKey) {
  state.currentLevel = levelKey;
  state.itemIndex = 0;
  showScreen("level", LEVEL_META[levelKey].title);
  try {
    await loadLevelData(levelKey);
    setMode("learn");
  } catch (err) {
    els.loadingBox.classList.add("hidden");
    els.levelContent.innerHTML = `<div class="stage-card"><p>Gagal membuka file data. Pastikan aplikasi dijalankan lewat server (GitHub Pages / Cloudflare Workers / Live Server).</p></div>`;
  }
}

function setMode(mode) {
  stopAllAudio();
  state.mode = mode;
  els.tabLearn.classList.toggle("active", mode === "learn");
  els.tabQuiz.classList.toggle("active", mode === "quiz");
  if (mode === "learn") renderLearn();
  else renderQuiz();
}

// --- Render Belajar ---
function renderLearn() {
  const key = state.currentLevel;
  const data = state.cache[key];
  if (key === "hijaiyah") return renderHijaiyah(data);
  if (key === "level9") return renderDoaStage(data);
  if (key === "level10") return renderSurahStage(data);
  return renderArabicCardStage(data);
}

function renderHijaiyah(data) {
  const grid = data
    .map(
      (item, idx) => `
      <button class="hijaiyah-card" data-idx="${idx}">
        <div class="hijaiyah-char">${item.huruf}</div>
        <div class="hijaiyah-name">${item.nama}</div>
      </button>`
    )
    .join("");

  els.levelContent.innerHTML = `
    <div class="stage-card">
      <p style="margin:0 0 14px;font-weight:700;color:var(--muted);">Ketuk huruf Hijaiyah untuk mendengar pelafalannya.</p>
      <div class="hijaiyah-grid">${grid}</div>
    </div>
  `;

  const cards = Array.from(els.levelContent.querySelectorAll(".hijaiyah-card"));
  cards.forEach((card) => {
    card.addEventListener("click", () => {
      sfx.pop();
      const item = data[Number(card.dataset.idx)];
      cards.forEach((c) => c.classList.remove("speaking-now"));
      card.classList.add("speaking-now");
      playAudioUrl(item.audio || "", item.huruf, "ar-SA");
      setTimeout(() => card.classList.remove("speaking-now"), 500);
    });
  });
}

function renderArabicCardStage(data) {
  const item = data[state.itemIndex];
  const pct = ((state.itemIndex + 1) / data.length) * 100;

  els.levelContent.innerHTML = `
    <div class="stage-card">
      <div class="stage-progress-track">
        <div class="stage-progress-fill" style="width:${pct}%"></div>
      </div>

      <div class="arab-stage-box">
        <p class="arab-big">${item.arab}</p>
        <div class="latin-text">${item.latin}</div>
        ${item.catatan ? `<p class="meaning-text">${item.catatan}</p>` : ""}
      </div>

      <div class="action-row">
        <button id="btnListenArab" class="btn btn-primary">🔊 Dengarkan</button>
        <button id="btnGotStar" class="btn btn-accent">⭐ Sudah Bisa!</button>
      </div>

      <div class="nav-row">
        <button id="btnPrev" class="btn btn-secondary" ${state.itemIndex === 0 ? "disabled" : ""}>⬅ Sebelumnya</button>
        <span class="progress-label">${state.itemIndex + 1} / ${data.length}</span>
        <button id="btnNext" class="btn btn-secondary" ${state.itemIndex === data.length - 1 ? "disabled" : ""}>Lanjut ➜</button>
      </div>
    </div>
  `;

  document.getElementById("btnListenArab").addEventListener("click", () => {
    sfx.pop();
    speakText(item.arab, "ar-SA", 0.78);
  });
  document.getElementById("btnGotStar").addEventListener("click", () => {
    addStar(1, `Pintar! Bacaan "${item.latin}" ⭐`);
  });
  document.getElementById("btnPrev").addEventListener("click", () => {
    sfx.pop();
    if (state.itemIndex > 0) {
      state.itemIndex--;
      renderArabicCardStage(data);
    }
  });
  document.getElementById("btnNext").addEventListener("click", () => {
    sfx.pop();
    if (state.itemIndex < data.length - 1) {
      state.itemIndex++;
      renderArabicCardStage(data);
    }
  });
}

function renderDoaStage(data) {
  const item = data[state.itemIndex];
  const pct = ((state.itemIndex + 1) / data.length) * 100;

  els.levelContent.innerHTML = `
    <div class="stage-card">
      <div class="stage-progress-track">
        <div class="stage-progress-fill" style="width:${pct}%"></div>
      </div>

      <h3 style="margin:4px 0 12px;color:#065f46;">🤲 ${item.judul}</h3>

      <div class="arab-stage-box">
        <p class="arab-medium">${item.arab}</p>
        <div class="latin-text" style="font-size:1.05rem;">${item.latin}</div>
        <p class="meaning-text" style="margin-top:8px;">Artinya: "${item.arti}"</p>
      </div>

      <div class="action-row">
        <button id="btnListenDoa" class="btn btn-primary">🔊 Dengarkan Doa</button>
        <button id="btnGotStar" class="btn btn-accent">⭐ Hafal!</button>
      </div>

      <div class="nav-row">
        <button id="btnPrev" class="btn btn-secondary" ${state.itemIndex === 0 ? "disabled" : ""}>⬅ Sebelumnya</button>
        <span class="progress-label">${state.itemIndex + 1} / ${data.length}</span>
        <button id="btnNext" class="btn btn-secondary" ${state.itemIndex === data.length - 1 ? "disabled" : ""}>Lanjut ➜</button>
      </div>
    </div>
  `;

  document.getElementById("btnListenDoa").addEventListener("click", () => {
    sfx.pop();
    playAudioUrl(item.audio || "", item.arab, "ar-SA");
  });
  document.getElementById("btnGotStar").addEventListener("click", () => {
    addStar(1, `MasyaAllah! Hafal ${item.judul} ⭐`);
  });
  document.getElementById("btnPrev").addEventListener("click", () => {
    sfx.pop();
    if (state.itemIndex > 0) {
      state.itemIndex--;
      renderDoaStage(data);
    }
  });
  document.getElementById("btnNext").addEventListener("click", () => {
    sfx.pop();
    if (state.itemIndex < data.length - 1) {
      state.itemIndex++;
      renderDoaStage(data);
    }
  });
}

async function fetchSurahFromEquran(nomor) {
  if (state.surahCache[nomor]) return state.surahCache[nomor];
  const res = await fetch(`https://equran.id/api/v2/surat/${nomor}`);
  if (!res.ok) throw new Error("Gagal mengambil murotal");
  const json = await res.json();
  state.surahCache[nomor] = json.data;
  return json.data;
}

async function renderSurahStage(data) {
  const current = data[state.itemIndex];
  const pills = data
    .map(
      (s, i) =>
        `<button class="surah-pill ${i === state.itemIndex ? "active" : ""}" data-idx="${i}">${s.nama}</button>`
    )
    .join("");

  els.levelContent.innerHTML = `
    <div class="stage-card">
      <div class="surah-pills">${pills}</div>
      <div id="surahBody">
        <div class="spinner"></div>
        <p style="font-weight:700;color:var(--muted);">Memuat surat &amp; audio murotal dari equran.id...</p>
      </div>
    </div>
  `;

  els.levelContent.querySelectorAll(".surah-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      sfx.pop();
      state.itemIndex = Number(pill.dataset.idx);
      renderSurahStage(data);
    });
  });

  const bodyEl = document.getElementById("surahBody");
  try {
    const surah = await fetchSurahFromEquran(current.nomor);
    const fullAudioUrl = surah.audioFull?.["05"] || surah.audioFull?.["01"] || "";
    const ayahsHtml = surah.ayat
      .map(
        (a) => `
        <div class="ayah-card">
          <div class="ayah-head">
            <span class="ayah-num">Ayat ${a.nomorAyat}</span>
            <button class="ayah-play-btn" data-audio="${a.audio?.["05"] || a.audio?.["01"] || ""}" data-arab="${a.teksArab}">🔊 Putar</button>
          </div>
          <p class="ayah-arab">${a.teksArab}</p>
          <p class="ayah-latin">${a.teksLatin}</p>
          <p class="ayah-id">${a.teksIndonesia}</p>
        </div>`
      )
      .join("");

    bodyEl.innerHTML = `
      <h3 style="margin:6px 0 4px;color:#065f46;">${surah.namaLatin} (${surah.nama})</h3>
      <p style="margin:0 0 12px;font-weight:700;color:var(--muted);">${surah.arti} · ${surah.jumlahAyat} ayat</p>
      <div class="action-row" style="margin-bottom:14px;">
        <button id="btnPlayFullSurah" class="btn btn-primary">▶️ Putar Full Murotal</button>
        <button id="btnStopSurah" class="btn btn-secondary">⏹️ Berhenti</button>
      </div>
      <div class="ayah-list">${ayahsHtml}</div>
    `;

    document.getElementById("btnPlayFullSurah").addEventListener("click", () => {
      playAudioUrl(fullAudioUrl, "", "ar-SA");
      showToast(`Memutar murotal ${surah.namaLatin}`);
    });
    document.getElementById("btnStopSurah").addEventListener("click", () => {
      stopAllAudio();
    });
    bodyEl.querySelectorAll(".ayah-play-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        playAudioUrl(btn.dataset.audio, btn.dataset.arab, "ar-SA");
      });
    });
  } catch (err) {
    bodyEl.innerHTML = `
      <div class="arab-stage-box">
        <h3 style="margin:0 0 6px;">${current.nama}</h3>
        <p class="meaning-text">Koneksi internet diperlukan untuk memuat ayat &amp; audio murotal dari <code>equran.id</code>.</p>
      </div>
    `;
  }
}

// --- Kuis Mini ---
function getQuizPool(key) {
  const data = state.cache[key];
  if (key === "hijaiyah") {
    return data.map((d) => ({
      prompt: `Mana huruf ${d.nama}?`,
      answer: d.huruf,
      display: d.nama,
      isArab: true
    }));
  }
  if (key === "level9") {
    return data.map((d) => ({
      prompt: `Doa apakah ini: "${d.arti}"?`,
      answer: d.judul,
      display: d.judul,
      isArab: false
    }));
  }
  if (key === "level10") {
    return data.map((d) => ({
      prompt: `Manakah yang termasuk surat ${d.nama}?`,
      answer: d.nama,
      display: d.arti,
      isArab: false
    }));
  }
  return data.map((d) => ({
    prompt: `Mana bacaan "${d.latin}"?`,
    answer: d.arab,
    display: d.latin,
    isArab: true
  }));
}

function renderQuiz() {
  const key = state.currentLevel;
  const pool = getQuizPool(key);
  const correct = pool[Math.floor(Math.random() * pool.length)];
  const options = [correct.answer];

  while (options.length < Math.min(3, pool.length)) {
    const pick = pool[Math.floor(Math.random() * pool.length)].answer;
    if (!options.includes(pick)) options.push(pick);
  }
  options.sort(() => Math.random() - 0.5);
  state.quizLocked = false;

  els.levelContent.innerHTML = `
    <div class="stage-card">
      <div class="arab-stage-box" style="padding:18px;">
        <h3 class="quiz-prompt" style="margin:0;">${correct.prompt}</h3>
      </div>
      <div class="quiz-options">
        ${options
          .map(
            (opt) =>
              `<button class="quiz-opt ${correct.isArab ? "is-arab" : ""}" data-opt="${opt}">${opt}</button>`
          )
          .join("")}
      </div>
      <button id="btnNextQ" class="btn btn-primary hidden">Soal Berikutnya ➜</button>
    </div>
  `;

  els.levelContent.querySelectorAll(".quiz-opt").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (state.quizLocked) return;
      state.quizLocked = true;
      const chosen = btn.dataset.opt;
      if (chosen === correct.answer) {
        btn.classList.add("correct");
        addStar(1, "MasyaAllah, Benar! +1 Bintang ⭐");
        if (correct.isArab) speakText(correct.answer, "ar-SA", 0.8);
      } else {
        sfx.wrong();
        btn.classList.add("wrong");
        els.levelContent
          .querySelector(`.quiz-opt[data-opt="${CSS.escape(correct.answer)}"]`)
          ?.classList.add("correct");
      }
      document.getElementById("btnNextQ").classList.remove("hidden");
    });
  });

  document.getElementById("btnNextQ").addEventListener("click", () => {
    sfx.pop();
    renderQuiz();
  });
}

(function restoreRoute() {
  const h = (window.location.hash || "").replace(/^#/, "");
  if (h.startsWith("level/")) {
    const lk = h.slice(6);
    if (LEVEL_META[lk]) { openLevel(lk); return; }
  } else if (h === "menu") {
    showScreen("menu", "Pilih Level Mengaji");
    return;
  }
  try {
    const r = JSON.parse(sessionStorage.getItem(ROUTE_KEY) || "null");
    if (r && r.view === "level" && r.level && LEVEL_META[r.level]) {
      openLevel(r.level);
    } else if (r && r.view === "menu") {
      showScreen("menu", "Pilih Level Mengaji");
    }
  } catch (_) {}
})();
