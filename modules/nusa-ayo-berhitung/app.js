const LEVEL_META = {
  angka: { title: "Papan Angka 0–20", file: "data/angka.json" },
  level1: { title: "Level 1: Hitung Benda 1–10", file: "data/level1.json" },
  level2: { title: "Level 2: Hitung Benda 11–20", file: "data/level2.json" },
  level3: { title: "Level 3: Urutan & Angka Hilang", file: "data/level3.json" },
  level4: { title: "Level 4: Bandingkan Jumlah", file: "data/level4.json" },
  level5: { title: "Level 5: Penjumlahan ≤ 10", file: "data/level5.json" },
  level6: { title: "Level 6: Pengurangan ≤ 10", file: "data/level6.json" },
  level7: { title: "Level 7: Penjumlahan 11–20", file: "data/level7.json" },
  level8: { title: "Level 8: Pengurangan 11–20", file: "data/level8.json" },
  level9: { title: "Level 9: Pola & Nilai Tempat", file: "data/level9.json" },
  level10: { title: "Level 10: Campuran & Soal Cerita", file: "data/level10.json" }
};

const ANGKA_KATA = [
  "nol", "satu", "dua", "tiga", "empat", "lima",
  "enam", "tujuh", "delapan", "sembilan", "sepuluh",
  "sebelas", "dua belas", "tiga belas", "empat belas", "lima belas",
  "enam belas", "tujuh belas", "delapan belas", "sembilan belas", "dua puluh"
];

const TROPHIES = [
  { id: "t1", icon: "🥉", name: "Penghitung Pemula", desc: "Kumpulkan 1 bintang pertama", req: 1 },
  { id: "t2", icon: "🥈", name: "Penjelajah Angka", desc: "Kumpulkan 3 bintang", req: 3 },
  { id: "t3", icon: "🥇", name: "Jagoan Hitung", desc: "Kumpulkan 6 bintang", req: 6 },
  { id: "t4", icon: "🏅", name: "Bintang Matematika", desc: "Kumpulkan 9 bintang", req: 9 },
  { id: "t5", icon: "🏆", name: "Juara NUSA Berhitung", desc: "Selesaikan semua 11 modul", req: 11 }
];

const STORAGE_KEY = "nusa_ayo_berhitung_v3";

const state = {
  done: {},
  sfxOn: true,
  musicOn: false,
  currentLevel: null,
  questions: [],
  qIndex: 0,
  answered: false,
  tapCount: 0,
  angkaData: []
};

const $ = (id) => document.getElementById(id);

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    state.done = saved.done || {};
  } catch (e) {}
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ done: state.done }));
  } catch (e) {}
  if (window.syncNusaStar) {
    window.syncNusaStar("berhitung", getStarCount());
  }
}

function getStarCount() {
  return Object.keys(state.done).filter((k) => state.done[k]).length;
}

function updateStatsUI() {
  const stars = getStarCount();
  const total = Object.keys(LEVEL_META).length;
  const unlocked = TROPHIES.filter((t) => stars >= t.req).length;

  $("starCount").textContent = stars;
  $("statStars").textContent = stars;
  $("statTrophyUnlocked").textContent = `${unlocked}/${TROPHIES.length}`;
  $("homeProgressFill").style.width = `${Math.round((stars / total) * 100)}%`;
  $("heroProgressLabel").textContent = `${stars} / ${total} ⭐`;
  document.querySelectorAll(".menu-card[data-level]").forEach((card) => {
    const done = !!state.done[card.dataset.level];
    card.classList.toggle("is-done", done);
    const arrow = card.querySelector(".menu-arrow");
    if (arrow) arrow.textContent = done ? "⭐" : "➜";
  });
}

// Audio & Speech
let audioCtx = null;
function playTone(freq = 520, dur = 0.12, type = "triangle", vol = 0.12) {
  if (!state.sfxOn) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.type = type;
    o.frequency.value = freq;
    g.gain.setValueAtTime(vol, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
    o.connect(g);
    g.connect(audioCtx.destination);
    o.start();
    o.stop(audioCtx.currentTime + dur);
  } catch (e) {}
}

function sfxClick() { playTone(620, 0.07, "triangle", 0.09); }
function sfxOk() {
  playTone(523, 0.12, "triangle", 0.13);
  setTimeout(() => playTone(659, 0.12, "triangle", 0.13), 100);
  setTimeout(() => playTone(784, 0.2, "triangle", 0.13), 200);
}
function sfxNo() {
  playTone(250, 0.15, "sawtooth", 0.07);
  setTimeout(() => playTone(200, 0.18, "sawtooth", 0.07), 120);
}

function speak(text) {
  if (!state.sfxOn || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "id-ID";
  u.rate = 0.92;
  u.pitch = 1.05;
  window.speechSynthesis.speak(u);
}

function showToast(msg) {
  const el = $("toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add("hidden"), 2100);
}

function launchConfetti() {
  const layer = $("confettiLayer");
  layer.innerHTML = "";
  const colors = ["#22c55e", "#f59e0b", "#2563eb", "#ec4899", "#9333ea", "#fde047"];
  for (let i = 0; i < 42; i++) {
    const p = document.createElement("span");
    p.className = "confetti-piece";
    p.style.left = `${Math.random() * 100}%`;
    p.style.background = colors[i % colors.length];
    p.style.animationDelay = `${Math.random() * 0.35}s`;
    layer.appendChild(p);
  }
  setTimeout(() => { layer.innerHTML = ""; }, 1900);
}

// Navigation
let currentView = "homeView";
const ROUTE_KEY = "nusa_berhitung_route_v1";
function saveRoute(viewId, levelKey = "") {
  try {
    sessionStorage.setItem(ROUTE_KEY, JSON.stringify({ view: viewId, level: levelKey }));
  } catch (_) {}
  const hash = (viewId === "levelView" || viewId === "boardView") && levelKey
    ? `#level/${levelKey}`
    : viewId === "menuView"
      ? "#menu"
      : "#home";
  try {
    if (window.location.hash !== hash) history.replaceState(null, "", hash);
  } catch (_) {}
}

function showView(viewId) {
  currentView = viewId;
  ["homeView", "menuView", "boardView", "levelView"].forEach((id) => {
    $(id).classList.toggle("hidden", id !== viewId);
  });
  $("btnBack").classList.toggle("hidden", viewId === "homeView");
  saveRoute(viewId, (viewId === "levelView" || viewId === "boardView") ? (state.currentLevel || "") : "");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function goBack() {
  window.speechSynthesis?.cancel();
  if (currentView === "boardView" || currentView === "levelView") {
    showView("menuView");
  } else {
    showView("homeView");
  }
}

async function openLevel(levelKey) {
  const meta = LEVEL_META[levelKey];
  if (!meta) return;
  state.currentLevel = levelKey;
  try {
    const res = await fetch(meta.file);
    if (!res.ok) throw new Error("Gagal memuat file");
    const data = await res.json();

    if (levelKey === "angka") {
      state.angkaData = data;
      renderNumberBoard();
      showView("boardView");
      selectNumberCard(0);
    } else {
      state.questions = data;
      state.qIndex = 0;
      $("currentLevelTitle").textContent = meta.title;
      showView("levelView");
      renderQuestion();
    }
  } catch (e) {
    showToast("Gagal memuat data level. Pastikan folder data/ tersedia.");
  }
}

// Papan Angka 0-20
function renderNumberBoard() {
  const grid = $("angkaGrid");
  grid.innerHTML = "";
  state.angkaData.forEach((item) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "angka-tile";
    b.dataset.num = item.angka;
    b.innerHTML = `
      <div class="angka-num" style="color:${item.warna}">${item.angka}</div>
      <div class="angka-word">${item.ejaan}</div>
    `;
    b.addEventListener("click", () => {
      sfxClick();
      selectNumberCard(item.angka);
    });
    grid.appendChild(b);
  });
}

function selectNumberCard(n) {
  const item = state.angkaData.find((x) => x.angka === n);
  if (!item) return;
  document.querySelectorAll(".angka-tile").forEach((t) => {
    t.classList.toggle("active", Number(t.dataset.num) === n);
  });
  $("detailNum").textContent = item.angka;
  $("detailNum").style.background = item.warna;
  $("detailWord").textContent = item.ejaan;
  $("detailPlace").textContent = `${item.puluhan} puluhan • ${item.satuan} satuan`;
  $("detailItems").innerHTML = item.angka === 0 ? "<span>(kosong)</span>" : item.ikon.repeat(item.angka);
  speak(item.suara);
}

// Quiz Level 1-10
function renderQuestion() {
  const q = state.questions[state.qIndex];
  if (!q) return;
  state.answered = false;
  state.tapCount = 0;

  const total = state.questions.length;
  $("progressText").textContent = `${state.qIndex + 1} / ${total}`;
  $("stageProgressFill").style.width = `${((state.qIndex + 1) / total) * 100}%`;
  $("questionText").textContent = q.tanya;
  $("statusHint").textContent = q.tipe === "hitung"
    ? "Ketuk gambar benda untuk menghitung, lalu pilih angkanya!"
    : "Pilih jawaban yang paling tepat ya!";
  $("btnPrev").disabled = state.qIndex === 0;
  $("btnNext").textContent = state.qIndex + 1 < total ? "Lanjut ➜" : "Selesai 🎉";

  renderStage(q);
  renderOptions(q);
  speak(q.tanya);
}

function renderStage(q) {
  const stage = $("stageArea");
  stage.innerHTML = "";

  if (q.tipe === "hitung") {
    const hint = document.createElement("div");
    hint.className = "count-hint";
    hint.id = "tapHint";
    hint.textContent = "Terhitung: 0";
    stage.appendChild(hint);

    const wrap = document.createElement("div");
    wrap.className = "items-wrap";

    const mk = () => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "tap-item";
      b.textContent = q.ikon;
      b.addEventListener("click", () => {
        if (b.classList.contains("counted")) return;
        state.tapCount++;
        b.classList.add("counted");
        const badge = document.createElement("span");
        badge.className = "tap-badge";
        badge.textContent = state.tapCount;
        b.appendChild(badge);
        $("tapHint").textContent = `Terhitung: ${state.tapCount} ${q.nama}`;
        playTone(430 + state.tapCount * 28, 0.08, "triangle", 0.1);
        speak(ANGKA_KATA[state.tapCount] || String(state.tapCount));
      });
      return b;
    };

    if (q.jumlah > 10) {
      const g1 = document.createElement("div");
      g1.className = "ten-group";
      for (let i = 0; i < 10; i++) g1.appendChild(mk());
      const g2 = document.createElement("div");
      g2.className = "ten-group";
      for (let i = 10; i < q.jumlah; i++) g2.appendChild(mk());
      wrap.appendChild(g1);
      wrap.appendChild(g2);
    } else {
      for (let i = 0; i < q.jumlah; i++) wrap.appendChild(mk());
    }
    stage.appendChild(wrap);
  } else if (q.tipe === "urutan" || q.tipe === "pola") {
    if (q.ket) {
      const pill = document.createElement("div");
      pill.className = "count-hint";
      pill.textContent = q.ket;
      stage.appendChild(pill);
    }
    const row = document.createElement("div");
    row.className = "seq-row";
    q.deret.forEach((v) => {
      const t = document.createElement("div");
      t.className = "seq-tile" + (v === null ? " blank" : "");
      t.textContent = v === null ? "?" : v;
      row.appendChild(t);
    });
    stage.appendChild(row);
  } else if (q.tipe === "banding") {
    const row = document.createElement("div");
    row.className = "math-row";
    row.innerHTML = `
      <div class="math-box"><div class="math-num">${q.a}</div><div class="math-icons">${q.ikon.repeat(Math.min(q.a, 10))}${q.a > 10 ? "<br>" + q.ikon.repeat(q.a - 10) : ""}</div></div>
      <div class="seq-tile blank">?</div>
      <div class="math-box"><div class="math-num">${q.b}</div><div class="math-icons">${q.ikon.repeat(Math.min(q.b, 10))}${q.b > 10 ? "<br>" + q.ikon.repeat(q.b - 10) : ""}</div></div>
    `;
    stage.appendChild(row);
  } else if (q.tipe === "tambah") {
    const row = document.createElement("div");
    row.className = "math-row";
    row.innerHTML = `
      <div class="math-box"><div class="math-num">${q.a}</div><div class="math-icons">${q.ikon.repeat(q.a)}</div></div>
      <div class="math-op">+</div>
      <div class="math-box"><div class="math-num">${q.b}</div><div class="math-icons">${q.ikon.repeat(q.b)}</div></div>
      <div class="math-op">=</div>
      <div class="seq-tile blank">?</div>
    `;
    stage.appendChild(row);
  } else if (q.tipe === "kurang") {
    const remain = q.a - q.b;
    stage.innerHTML = `
      <div class="math-box">
        <div class="math-num">${q.a} - ${q.b} = ?</div>
        <div class="math-icons"><span>${q.ikon.repeat(remain)}</span><span class="crossed">${q.ikon.repeat(q.b)}</span></div>
      </div>
    `;
  } else if (q.tipe === "tambah_garis" || q.tipe === "kurang_garis") {
    const op = q.tipe === "tambah_garis" ? "+" : "-";
    const box = document.createElement("div");
    box.className = "math-box";
    box.innerHTML = `<div class="math-num">${q.a} ${op} ${q.b} = ?</div>`;
    stage.appendChild(box);
    const line = document.createElement("div");
    line.className = "number-line";
    for (let i = 0; i <= 20; i++) {
      const n = document.createElement("div");
      n.className = "nl-node" + (i === q.a ? " start" : "");
      n.textContent = i;
      line.appendChild(n);
    }
    stage.appendChild(line);
  } else if (q.tipe === "nilai_tempat") {
    stage.innerHTML = `<div class="math-box"><div class="math-num">${q.rumus}</div></div>`;
  } else {
    stage.innerHTML = `<div class="math-box"><div style="font-size:2.4rem;">${q.ikon}</div><div class="math-num">${q.ekspresi} = ?</div></div>`;
  }
}

function renderOptions(q) {
  const area = $("optionsArea");
  area.innerHTML = "";
  q.opsi.forEach((opt) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "quiz-opt";
    b.textContent = opt;
    b.addEventListener("click", () => checkAnswer(opt, b, q));
    area.appendChild(b);
  });
}

function checkAnswer(chosen, btn, q) {
  if (state.answered) return;
  state.answered = true;
  const ok = String(chosen) === String(q.jawaban);

  document.querySelectorAll(".quiz-opt").forEach((b) => {
    b.disabled = true;
    if (String(b.textContent) === String(q.jawaban)) b.classList.add("correct");
  });

  if (ok) {
    btn.classList.add("correct");
    $("statusHint").textContent = `🎉 Pintar sekali! Jawabannya ${q.jawaban}.`;
    sfxOk();
    speak(`Benar! Jawabannya ${q.jawaban}.`);
  } else {
    btn.classList.add("wrong");
    $("statusHint").textContent = `😊 Hampir tepat! Jawaban yang benar ${q.jawaban}.`;
    sfxNo();
    speak(`Belum tepat. Jawaban yang benar ${q.jawaban}.`);
  }
}

function completeCurrentLevel() {
  state.done[state.currentLevel] = true;
  saveState();
  updateStatsUI();
  launchConfetti();
  sfxOk();
  showToast(`⭐ Hebat! ${LEVEL_META[state.currentLevel].title} selesai!`);
  speak("Hebat sekali! Kamu mendapatkan bintang!");
  setTimeout(() => showView("menuView"), 1100);
}

// Modal Piala
function openTrophyModal() {
  const stars = getStarCount();
  const grid = $("trophyGrid");
  grid.innerHTML = "";
  TROPHIES.forEach((t) => {
    const unlocked = stars >= t.req;
    const item = document.createElement("div");
    item.className = "trophy-item " + (unlocked ? "unlocked" : "locked");
    item.innerHTML = `
      <div class="trophy-icon">${t.icon}</div>
      <div class="trophy-info">
        <h4>${t.name}</h4>
        <p>${t.desc}</p>
      </div>
      <span class="trophy-status">${unlocked ? "Terbuka" : `${t.req} ⭐`}</span>
    `;
    grid.appendChild(item);
  });
  $("trophyModal").classList.remove("hidden");
}

// Bindings
$("btnBack").addEventListener("click", goBack);
$("brandHome").addEventListener("click", () => { window.speechSynthesis?.cancel(); showView("homeView"); });
$("btnStartLearn").addEventListener("click", () => { sfxClick(); showView("menuView"); });
$("btnStartBottom").addEventListener("click", () => { sfxClick(); showView("menuView"); });
$("btnScrollProfile").addEventListener("click", () => {
  $("profileSection").scrollIntoView({ behavior: "smooth" });
});

document.querySelectorAll(".menu-card[data-level]").forEach((card) => {
  card.addEventListener("click", () => {
    sfxClick();
    openLevel(card.dataset.level);
  });
});

$("btnDetailSpeak").addEventListener("click", () => {
  const n = Number($("detailNum").textContent);
  const item = state.angkaData.find((x) => x.angka === n);
  if (item) speak(item.suara);
});

$("btnBoardFinish").addEventListener("click", completeCurrentLevel);

$("btnSpeak").addEventListener("click", () => {
  const q = state.questions[state.qIndex];
  if (q) speak(q.tanya);
});

$("btnPrev").addEventListener("click", () => {
  if (state.qIndex > 0) {
    sfxClick();
    state.qIndex--;
    renderQuestion();
  }
});

$("btnNext").addEventListener("click", () => {
  sfxClick();
  if (state.qIndex + 1 < state.questions.length) {
    state.qIndex++;
    renderQuestion();
  } else {
    completeCurrentLevel();
  }
});

$("btnTrophy").addEventListener("click", () => { sfxClick(); openTrophyModal(); });
$("btnCloseTrophy").addEventListener("click", () => $("trophyModal").classList.add("hidden"));
$("trophyModal").addEventListener("click", (e) => {
  if (e.target === $("trophyModal")) $("trophyModal").classList.add("hidden");
});

$("btnSfx").addEventListener("click", () => {
  state.sfxOn = !state.sfxOn;
  $("btnSfx").classList.toggle("muted", !state.sfxOn);
  $("btnSfx").textContent = state.sfxOn ? "🔊" : "🔇";
  if (!state.sfxOn) window.speechSynthesis?.cancel();
});

$("btnMusic").addEventListener("click", () => {
  const bgm = $("bgmHome");
  state.musicOn = !state.musicOn;
  if (state.musicOn) {
    bgm.volume = 0.25;
    bgm.play().catch(() => {
      state.musicOn = false;
      $("btnMusic").classList.add("muted");
    });
    $("btnMusic").classList.remove("muted");
  } else {
    bgm.pause();
    $("btnMusic").classList.add("muted");
  }
});

loadState();
updateStatsUI();
(function restoreRoute() {
  const h = (window.location.hash || "").replace(/^#/, "");
  if (h.startsWith("level/")) {
    const lk = h.slice(6);
    if (LEVEL_META[lk]) { openLevel(lk); return; }
  } else if (h === "menu") {
    showView("menuView");
    return;
  }
  try {
    const r = JSON.parse(sessionStorage.getItem(ROUTE_KEY) || "null");
    if (r && (r.view === "levelView" || r.view === "boardView") && r.level && LEVEL_META[r.level]) {
      openLevel(r.level);
      return;
    } else if (r && r.view === "menuView") {
      showView("menuView");
      return;
    }
  } catch (_) {}
  showView("homeView");
})();
