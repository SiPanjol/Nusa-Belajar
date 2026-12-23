const LEVEL_META = {
  az: { title: "Papan Huruf A–Z", file: "data/az.json" },
  level1: { title: "Level 1: Huruf Vokal", file: "data/level1.json" },
  level2: { title: "Level 2: Suku Kata (KV)", file: "data/level2.json" },
  level3: { title: "Level 3: 2 Suku Kata Mudah", file: "data/level3.json" },
  level4: { title: "Level 4: 2 Suku Kata Variasi", file: "data/level4.json" },
  level5: { title: "Level 5: 3 Suku Kata", file: "data/level5.json" },
  level6: { title: "Level 6: Huruf Mati (KVK)", file: "data/level6.json" },
  level7: { title: "Level 7: Gabungan NG/NY/SY/KH", file: "data/level7.json" },
  level8: { title: "Level 8: Diftong AI/AU/OI", file: "data/level8.json" },
  level9: { title: "Level 9: Kalimat Pendek", file: "data/level9.json" },
  level10: { title: "Level 10: Cerita Mini", file: "data/level10.json" }
};

const TROPHIES = [
  { id: "t1", icon: "🥉", name: "Pembaca Pemula", req: 3 },
  { id: "t2", icon: "🥈", name: "Jagoan Vokal", req: 10 },
  { id: "t3", icon: "🥇", name: "Raja Suku Kata", req: 20 },
  { id: "t4", icon: "🏆", name: "Bintang Membaca", req: 35 },
  { id: "t5", icon: "👑", name: "Juara PAUD", req: 50 }
];

const state = {
  screen: "home", // "home" | "menu" | "level"
  currentLevel: null,
  mode: "learn",
  azFilter: "all",
  cache: {},
  itemIndex: 0,
  seriesIndex: 0,
  stars: Number(localStorage.getItem("paud_baca_stars") || 0),
  sfxEnabled: localStorage.getItem("paud_baca_sfx") !== "off",
  musicEnabled: localStorage.getItem("paud_baca_music") !== "off",
  quizQuestion: null,
  quizLocked: false
};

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
els.bgmHome.volume = 0.5;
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
      console.warn("BGM gagal diputar:", err.name, err.message);
      if (showError) {
        if (err.name === "NotSupportedError") {
          showToast("File musik_beranda.mp3 tidak ditemukan / format salah");
        } else {
          showToast("Ketuk tombol 🎵 sekali lagi untuk memutar lagu");
        }
      }
    });
  }
}

function syncBgm() {
  tryPlayBgm(false);
}

els.bgmHome.addEventListener("error", () => {
  console.error("Audio error: cek lokasi & nama file musik_beranda.mp3");
  showToast("musik_beranda.mp3 belum terbaca di folder");
});

els.btnMusic.addEventListener("click", (e) => {
  e.stopPropagation();
  state.musicEnabled = !state.musicEnabled;
  localStorage.setItem("paud_baca_music", state.musicEnabled ? "on" : "off");
  updateMusicUI();
  if (state.musicEnabled) {
    tryPlayBgm(true);
  } else {
    els.bgmHome.pause();
  }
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

function playTone(freq, duration = 0.12, type = "sine", delay = 0, vol = 0.14) {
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
  localStorage.setItem("paud_baca_sfx", state.sfxEnabled ? "on" : "off");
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

// --- Efek Konfeti ---
function launchConfetti(count = 28) {
  const colors = ["#22c55e", "#facc15", "#3b82f6", "#f97316", "#ec4899", "#a855f7"];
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

// --- Audio Suara (Web Speech API id-ID) ---
function speak(text, rate = 0.85, onEnd = null) {
  if (!("speechSynthesis" in window)) {
    if (onEnd) onEnd();
    return;
  }
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "id-ID";
  u.rate = rate;
  u.pitch = 1.08;
  const voices = window.speechSynthesis.getVoices();
  const idVoice = voices.find((v) => v.lang && v.lang.toLowerCase().includes("id"));
  if (idVoice) u.voice = idVoice;
  if (onEnd) u.onend = onEnd;
  window.speechSynthesis.speak(u);
}

function addStar(amount = 1, message = "Hebat! +1 Bintang ⭐") {
  const prevStars = state.stars;
  state.stars += amount;
  localStorage.setItem("paud_baca_stars", String(state.stars));
  if (window.syncNusaStar) {
    window.syncNusaStar("membaca", state.stars);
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
  toastTimer = setTimeout(() => els.toast.classList.add("hidden"), 2200);
}

// --- Navigasi Antar Halaman ---
const ROUTE_KEY = "nusa_membaca_route_v1";
function saveRoute(screenName, levelKey = "") {
  try {
    sessionStorage.setItem(ROUTE_KEY, JSON.stringify({ view: screenName, level: levelKey }));
  } catch (_) {}
  const hash = screenName === "level" && levelKey ? `#level/${levelKey}` : screenName === "menu" ? "#menu" : "#home";
  try {
    if (window.location.hash !== hash) history.replaceState(null, "", hash);
  } catch (_) {}
}

function showScreen(screenName, title = "NUSA Ayo Baca") {
  window.speechSynthesis?.cancel();
  state.screen = screenName;
  els.homeView.classList.toggle("hidden", screenName !== "home");
  els.menuView.classList.toggle("hidden", screenName !== "menu");
  els.levelView.classList.toggle("hidden", screenName !== "level");
  els.btnBack.classList.toggle("hidden", screenName === "home");
  els.headerTitle.textContent = title;
  saveRoute(screenName, screenName === "level" ? state.currentLevel || "" : "");
  syncBgm();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

els.brandHome.addEventListener("click", () => {
  sfx.pop();
  state.currentLevel = null;
  showScreen("home", "NUSA Ayo Baca");
});

els.btnStartLearn.addEventListener("click", () => {
  sfx.pop();
  showScreen("menu", "Pilih Level");
});

els.btnStartBottom.addEventListener("click", () => {
  sfx.pop();
  showScreen("menu", "Pilih Level");
});

els.btnScrollProfile.addEventListener("click", () => {
  sfx.pop();
  els.profileSection.scrollIntoView({ behavior: "smooth" });
});

els.btnBack.addEventListener("click", () => {
  sfx.pop();
  if (state.screen === "level") {
    state.currentLevel = null;
    showScreen("menu", "Pilih Level");
  } else {
    showScreen("home", "NUSA Ayo Baca");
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
  state.seriesIndex = 0;
  state.azFilter = "all";
  showScreen("level", LEVEL_META[levelKey].title);

  try {
    await loadLevelData(levelKey);
    setMode("learn");
  } catch (err) {
    els.loadingBox.classList.add("hidden");
    els.levelContent.innerHTML = `<div class="stage-card"><p>Gagal membuka file data. Pastikan aplikasi dijalankan lewat server (GitHub Pages / Cloudflare Pages / Live Server).</p></div>`;
  }
}

function setMode(mode) {
  window.speechSynthesis?.cancel();
  state.mode = mode;
  els.tabLearn.classList.toggle("active", mode === "learn");
  els.tabQuiz.classList.toggle("active", mode === "quiz");
  if (mode === "learn") renderLearn();
  else renderQuiz();
}

// --- Render Learn ---
function renderLearn() {
  const key = state.currentLevel;
  const data = state.cache[key];
  if (key === "az") return renderAZ(data);
  if (key === "level2") return renderLevel2(data);
  if (key === "level10") return renderLevel10(data);
  return renderKaraokeStage(data, key);
}

function renderAZ(data) {
  const filtered = data.filter((item) => {
    if (state.azFilter === "vowel") return item.vokal;
    if (state.azFilter === "consonant") return !item.vokal;
    return true;
  });

  const filters = `
    <div class="filter-bar">
      <button class="filter-pill ${state.azFilter === "all" ? "active" : ""}" data-filter="all">Semua (26)</button>
      <button class="filter-pill ${state.azFilter === "vowel" ? "active" : ""}" data-filter="vowel">Vokal (5)</button>
      <button class="filter-pill ${state.azFilter === "consonant" ? "active" : ""}" data-filter="consonant">Konsonan (21)</button>
    </div>
  `;

  const grid = filtered
    .map(
      (item) => `
      <button class="letter-card ${item.vokal ? "is-vowel" : "is-consonant"}" data-sound="Huruf ${item.besar}, untuk ${item.kata}">
        <div class="big-letter">${item.besar} ${item.kecil}</div>
        <div class="card-emoji">${item.emoji}</div>
        <div class="card-word">${item.kata}</div>
      </button>`
    )
    .join("");

  els.levelContent.innerHTML = `${filters}<div class="az-grid">${grid}</div>`;

  els.levelContent.querySelectorAll(".filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      sfx.pop();
      state.azFilter = pill.dataset.filter;
      renderAZ(data);
    });
  });

  const cards = Array.from(els.levelContent.querySelectorAll(".letter-card"));
  cards.forEach((card) => {
    card.addEventListener("click", () => {
      sfx.pop();
      cards.forEach((c) => c.classList.remove("speaking-now"));
      card.classList.add("speaking-now");
      speak(card.dataset.sound, 0.85, () => {
        setTimeout(() => card.classList.remove("speaking-now"), 150);
      });
    });
  });
}

function renderLevel2(data) {
  const currentSeries = data[state.seriesIndex];
  const pills = data
    .map(
      (s, i) =>
        `<button class="series-pill ${i === state.seriesIndex ? "active" : ""}" data-idx="${i}">${s.konsonan}</button>`
    )
    .join("");

  const tiles = currentSeries.suku
    .map((sk) => `<button class="syl-card" data-sk="${sk}">${sk}</button>`)
    .join("");

  els.levelContent.innerHTML = `
    <div class="stage-card">
      <div class="series-bar">${pills}</div>
      <div class="syl-grid">${tiles}</div>
      <div class="action-row" style="margin-top:20px">
        <button id="btnPlaySeries" class="btn btn-primary">🔊 Baca Semua</button>
      </div>
    </div>
  `;

  els.levelContent.querySelectorAll(".series-pill").forEach((p) => {
    p.addEventListener("click", () => {
      sfx.pop();
      state.seriesIndex = Number(p.dataset.idx);
      renderLevel2(data);
    });
  });

  const cards = Array.from(els.levelContent.querySelectorAll(".syl-card"));
  cards.forEach((c) => {
    c.addEventListener("click", () => {
      sfx.pop();
      cards.forEach((x) => x.classList.remove("speaking-now"));
      c.classList.add("speaking-now");
      speak(c.dataset.sk.toLowerCase(), 0.85, () => {
        setTimeout(() => c.classList.remove("speaking-now"), 150);
      });
    });
  });

  document.getElementById("btnPlaySeries").addEventListener("click", () => {
    sfx.pop();
    let i = 0;
    const step = () => {
      cards.forEach((c) => c.classList.remove("speaking-now"));
      if (i >= cards.length) return;
      cards[i].classList.add("speaking-now");
      speak(cards[i].dataset.sk.toLowerCase(), 0.85, () => {
        i++;
        setTimeout(step, 180);
      });
    };
    step();
  });
}

function renderKaraokeStage(data, key) {
  const item = data[state.itemIndex];
  const isSentence = key === "level9";
  const parts = isSentence ? item.kata_pisah : item.suku || [item.huruf];
  const targetText = isSentence ? item.kalimat : item.kata;
  const pct = ((state.itemIndex + 1) / data.length) * 100;

  const tilesHtml = parts
    .map(
      (p, idx) =>
        `<button class="syl-tile tone-${idx % 3}" data-idx="${idx}" data-part="${p}">${p}</button>`
    )
    .join("");

  els.levelContent.innerHTML = `
    <div class="stage-card">
      <div class="stage-progress-track">
        <div class="stage-progress-fill" style="width:${pct}%"></div>
      </div>

      <div class="stage-emoji-box">
        <div id="stageEmoji" class="stage-emoji">${item.emoji}</div>
      </div>

      <div class="syl-row">${tilesHtml}</div>
      <div id="wordResult" class="word-result">${targetText}</div>

      <div class="action-row">
        <button id="btnBlend" class="btn btn-primary">🔊 Gabung!</button>
        <button id="btnVoice" class="btn btn-accent">🎤 Coba Ucap</button>
      </div>

      <div id="voiceStatus" class="voice-status"></div>

      <div class="nav-row">
        <button id="btnPrev" class="btn btn-secondary" ${state.itemIndex === 0 ? "disabled" : ""}>⬅ Kembali</button>
        <span class="progress-label">${state.itemIndex + 1} / ${data.length}</span>
        <button id="btnNext" class="btn btn-secondary" ${state.itemIndex === data.length - 1 ? "disabled" : ""}>Lanjut ➡</button>
      </div>
    </div>
  `;

  const tileEls = Array.from(els.levelContent.querySelectorAll(".syl-tile"));
  const emojiEl = document.getElementById("stageEmoji");

  tileEls.forEach((tile) => {
    tile.addEventListener("click", () => {
      sfx.pop();
      tileEls.forEach((t) => t.classList.remove("active-karaoke"));
      tile.classList.add("active-karaoke");
      speak(tile.dataset.part.toLowerCase(), 0.85, () => {
        setTimeout(() => tile.classList.remove("active-karaoke"), 200);
      });
    });
  });

  document.getElementById("btnBlend").addEventListener("click", () => {
    sfx.pop();
    let i = 0;
    const playStep = () => {
      tileEls.forEach((t) => t.classList.remove("active-karaoke"));
      if (i < tileEls.length) {
        tileEls[i].classList.add("active-karaoke");
        speak(tileEls[i].dataset.part.toLowerCase(), 0.82, () => {
          i++;
          setTimeout(playStep, 180);
        });
      } else {
        emojiEl.classList.add("pop");
        speak(targetText.toLowerCase(), 0.9, () => {
          setTimeout(() => emojiEl.classList.remove("pop"), 320);
        });
      }
    };
    playStep();
  });

  document.getElementById("btnVoice").addEventListener("click", () => {
    sfx.pop();
    startVoiceCheck(targetText);
  });

  document.getElementById("btnPrev").addEventListener("click", () => {
    sfx.pop();
    if (state.itemIndex > 0) {
      state.itemIndex--;
      renderKaraokeStage(data, key);
    }
  });

  document.getElementById("btnNext").addEventListener("click", () => {
    sfx.pop();
    if (state.itemIndex < data.length - 1) {
      state.itemIndex++;
      renderKaraokeStage(data, key);
    }
  });
}

// --- Render Cerita Mini (Level 10) ---
function renderLevel10(data) {
  const item = data[state.itemIndex];
  const pct = ((state.itemIndex + 1) / data.length) * 100;
  const sentencesHtml = item.kalimat_pisah
    .map(
      (s, i) =>
        `<div class="feature-card" data-sidx="${i}" style="margin:8px 0;font-size:1.18rem;font-weight:800;cursor:pointer;">${s}</div>`
    )
    .join("");

  els.levelContent.innerHTML = `
    <div class="stage-card">
      <div class="stage-progress-track">
        <div class="stage-progress-fill" style="width:${pct}%"></div>
      </div>

      <div class="stage-emoji-box">
        <div id="stageEmoji" class="stage-emoji">${item.emoji}</div>
      </div>

      <h3 class="quiz-prompt">${item.judul}</h3>
      <div id="storySentences">${sentencesHtml}</div>

      <div class="action-row" style="margin-top:16px;">
        <button id="btnReadStory" class="btn btn-primary">🔊 Bacakan Cerita</button>
        <button id="btnVoice" class="btn btn-accent">🎤 Coba Ucap</button>
      </div>

      <div id="voiceStatus" class="voice-status"></div>

      <div class="nav-row">
        <button id="btnPrev" class="btn btn-secondary" ${state.itemIndex === 0 ? "disabled" : ""}>⬅ Kembali</button>
        <span class="progress-label">${state.itemIndex + 1} / ${data.length}</span>
        <button id="btnNext" class="btn btn-secondary" ${state.itemIndex === data.length - 1 ? "disabled" : ""}>Lanjut ➡</button>
      </div>
    </div>
  `;

  const sentenceCards = Array.from(document.querySelectorAll("#storySentences .feature-card"));
  sentenceCards.forEach((card) => {
    card.addEventListener("click", () => {
      sfx.pop();
      sentenceCards.forEach((c) => (c.style.background = ""));
      card.style.background = "#fef08a";
      speak(card.textContent.toLowerCase(), 0.85, () => {
        setTimeout(() => (card.style.background = ""), 250);
      });
    });
  });

  document.getElementById("btnReadStory").addEventListener("click", () => {
    sfx.pop();
    let i = 0;
    const step = () => {
      sentenceCards.forEach((c) => (c.style.background = ""));
      if (i < sentenceCards.length) {
        sentenceCards[i].style.background = "#fef08a";
        speak(sentenceCards[i].textContent.toLowerCase(), 0.85, () => {
          i++;
          setTimeout(step, 260);
        });
      }
    };
    step();
  });

  document.getElementById("btnVoice").addEventListener("click", () => {
    sfx.pop();
    startVoiceCheck(item.cerita);
  });

  document.getElementById("btnPrev").addEventListener("click", () => {
    sfx.pop();
    if (state.itemIndex > 0) {
      state.itemIndex--;
      renderLevel10(data);
    }
  });

  document.getElementById("btnNext").addEventListener("click", () => {
    sfx.pop();
    if (state.itemIndex < data.length - 1) {
      state.itemIndex++;
      renderLevel10(data);
    }
  });
}

// --- Voice Check ---
function startVoiceCheck(targetText) {
  const statusEl = document.getElementById("voiceStatus");
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    statusEl.textContent = "Browser ini belum mendukung mikrofon otomatis.";
    return;
  }
  const rec = new SR();
  rec.lang = "id-ID";
  rec.interimResults = false;
  rec.maxAlternatives = 3;

  statusEl.textContent = "🎙️ Ayo baca dengan suara lantang...";
  rec.start();

  rec.onresult = (ev) => {
    const cleanTarget = targetText.toLowerCase().replace(/[^a-z0-9\s]/g, "").trim();
    const transcripts = Array.from(ev.results[0]).map((r) =>
      r.transcript.toLowerCase().replace(/[^a-z0-9\s]/g, "").trim()
    );
    const matched = transcripts.some(
      (t) => t === cleanTarget || t.includes(cleanTarget) || cleanTarget.includes(t)
    );
    if (matched) {
      statusEl.textContent = `✅ Pintar! Terdengar: "${transcripts[0]}"`;
      addStar(1, "Pintar Sekali! +1 Bintang ⭐");
      speak("Pintar sekali!", 0.95);
    } else {
      sfx.wrong();
      statusEl.textContent = `Hampir tepat! Terdengar: "${transcripts[0]}". Coba lagi ya!`;
      speak("Coba lagi ya", 0.9);
    }
  };

  rec.onerror = () => {
    statusEl.textContent = "Suara belum terdengar. Pastikan izin mikrofon aktif.";
  };
}

// --- Mini Quiz ---
function getQuizPool(key) {
  const data = state.cache[key];
  if (key === "az") {
    return data.map((d) => ({
      prompt: `Mana huruf ${d.besar} untuk ${d.kata}?`,
      answer: `${d.besar}`,
      emoji: d.emoji
    }));
  }
  if (key === "level1") {
    return data.map((d) => ({
      prompt: `Mana huruf ${d.huruf} untuk ${d.kata}?`,
      answer: d.huruf,
      emoji: d.emoji
    }));
  }
  if (key === "level2") {
    const flat = data.flatMap((s) => s.suku);
    return flat.map((sk) => ({
      prompt: `Cari suku kata ${sk}!`,
      answer: sk,
      emoji: "🔊"
    }));
  }
  if (key === "level9") {
    return data.map((d) => ({
      prompt: `Mana kalimat: ${d.kalimat}?`,
      answer: d.kalimat,
      emoji: d.emoji
    }));
  }
  if (key === "level10") {
    return data.map((d) => ({
      prompt: `${d.cerita} — ${d.tanya}`,
      answer: d.jawab,
      emoji: d.emoji,
      options: d.opsi
    }));
  }
  return data.map((d) => ({
    prompt: `Mana kata ${d.kata}?`,
    answer: d.kata,
    emoji: d.emoji
  }));
}

function renderQuiz() {
  const key = state.currentLevel;
  const pool = getQuizPool(key);
  const correct = pool[Math.floor(Math.random() * pool.length)];
  const options = correct.options ? [...correct.options] : [correct.answer];

  if (!correct.options) {
    while (options.length < Math.min(3, pool.length)) {
      const pick = pool[Math.floor(Math.random() * pool.length)].answer;
      if (!options.includes(pick)) options.push(pick);
    }
  }
  options.sort(() => Math.random() - 0.5);

  state.quizQuestion = correct;
  state.quizLocked = false;

  els.levelContent.innerHTML = `
    <div class="stage-card">
      <div class="stage-emoji-box">
        <div class="stage-emoji">${correct.emoji}</div>
      </div>
      <h3 class="quiz-prompt">${correct.prompt}</h3>
      <button id="btnRepeatQ" class="btn btn-secondary">🔊 Ulangi Soal</button>
      <div class="quiz-options">
        ${options.map((opt) => `<button class="quiz-opt" data-opt="${opt}">${opt}</button>`).join("")}
      </div>
      <button id="btnNextQ" class="btn btn-primary hidden">Soal Berikutnya ➡</button>
    </div>
  `;

  speak(correct.prompt, 0.9);
  document.getElementById("btnRepeatQ").addEventListener("click", () => {
    sfx.pop();
    speak(correct.prompt, 0.9);
  });
  document.getElementById("btnNextQ").addEventListener("click", () => {
    sfx.pop();
    renderQuiz();
  });

  els.levelContent.querySelectorAll(".quiz-opt").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (state.quizLocked) return;
      state.quizLocked = true;
      const chosen = btn.dataset.opt;
      if (chosen === correct.answer) {
        btn.classList.add("correct");
        addStar(1, "Benar! +1 Bintang ⭐");
        speak("Benar! Hebat sekali!", 0.95);
      } else {
        sfx.wrong();
        btn.classList.add("wrong");
        els.levelContent
          .querySelector(`.quiz-opt[data-opt="${CSS.escape(correct.answer)}"]`)
          ?.classList.add("correct");
        speak(`Jawaban yang benar adalah ${correct.answer}`, 0.9);
      }
      document.getElementById("btnNextQ").classList.remove("hidden");
    });
  });
}

(function restoreRoute() {
  const h = (window.location.hash || "").replace(/^#/, "");
  if (h.startsWith("level/")) {
    const lk = h.slice(6);
    if (LEVEL_META[lk]) { openLevel(lk); return; }
  } else if (h === "menu") {
    showScreen("menu", "Pilih Level");
    return;
  }
  try {
    const r = JSON.parse(sessionStorage.getItem(ROUTE_KEY) || "null");
    if (r && r.view === "level" && r.level && LEVEL_META[r.level]) {
      openLevel(r.level);
    } else if (r && r.view === "menu") {
      showScreen("menu", "Pilih Level");
    }
  } catch (_) {}
})();
