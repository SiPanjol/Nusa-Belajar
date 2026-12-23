const LEVEL_META = {
  dasar: { title: "Dasar: Pasangan Mini", file: "data/dasar.json" },
  level1: { title: "Level 1: Cari yang Berbeda", file: "data/level1.json" },
  level2: { title: "Level 2: Cocokkan Bayangan", file: "data/level2.json" },
  level3: { title: "Level 3: Lanjutkan Pola", file: "data/level3.json" },
  level4: { title: "Level 4: Ukuran & Berat", file: "data/level4.json" },
  level5: { title: "Level 5: Kelompok Benda", file: "data/level5.json" },
  level6: { title: "Level 6: Pasangan Benda", file: "data/level6.json" },
  level7: { title: "Level 7: Posisi & Arah", file: "data/level7.json" },
  level8: { title: "Level 8: Ingat Gambar (4x2)", file: "data/level8.json" },
  level9: { title: "Level 9: Sebab & Akibat", file: "data/level9.json" },
  level10: { title: "Level 10: Tantangan Akhir", file: "data/level10.json" }
};

const TROPHIES = [
  { id: "t1", icon: "🥉", name: "Detektif Pemula", desc: "Selesaikan 1 level pertama", req: 1 },
  { id: "t2", icon: "🥈", name: "Pemikir Ceria", desc: "Selesaikan 3 level", req: 3 },
  { id: "t3", icon: "🥇", name: "Jagoan Pola", desc: "Selesaikan 6 level", req: 6 },
  { id: "t4", icon: "🏅", name: "Master Puzzle", desc: "Selesaikan 9 level", req: 9 },
  { id: "t5", icon: "🏆", name: "Juara Logika NUSA", desc: "Selesaikan semua 11 level", req: 11 }
];

const STORAGE_KEY = "nusa_ayo_logika_v1";
const ROUTE_KEY = "nusa_logika_route_v1";

const state = {
  done: {},
  sfxOn: true,
  musicOn: false,
  currentLevel: null,
  questions: [],
  qIndex: 0,
  answered: false,
  memFlipped: [],
  memMatched: 0,
  memLocked: false,
  memTotal: 0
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
    window.syncNusaStar("logika", getStarCount());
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
    card.classList.toggle("is-done", !!state.done[card.dataset.level]);
  });
}

let audioCtx = null;
function playTone(freq = 520, dur = 0.12, type = "triangle", vol = 0.11) {
  if (!state.sfxOn) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(vol, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
    o.connect(g); g.connect(audioCtx.destination);
    o.start(); o.stop(audioCtx.currentTime + dur);
  } catch (e) {}
}
function sfxClick() { playTone(600, 0.07, "triangle", 0.09); }
function sfxOk() {
  playTone(523, 0.12, "triangle", 0.12);
  setTimeout(() => playTone(659, 0.12, "triangle", 0.12), 100);
  setTimeout(() => playTone(784, 0.2, "triangle", 0.12), 200);
}
function sfxNo() {
  playTone(250, 0.14, "sawtooth", 0.06);
  setTimeout(() => playTone(200, 0.18, "sawtooth", 0.06), 120);
}

function speak(text) {
  if (!state.sfxOn || !("speechSynthesis" in window) || !text) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "id-ID"; u.rate = 0.94; u.pitch = 1.05;
  window.speechSynthesis.speak(u);
}

function showToast(msg) {
  const el = $("toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add("hidden"), 2200);
}

function launchConfetti() {
  const layer = $("confettiLayer");
  layer.innerHTML = "";
  const colors = ["#06b6d4", "#22c55e", "#f59e0b", "#ec4899", "#a855f7", "#fde047"];
  for (let i = 0; i < 40; i++) {
    const p = document.createElement("span");
    p.className = "confetti-piece";
    p.style.left = `${Math.random() * 100}%`;
    p.style.background = colors[i % colors.length];
    p.style.animationDelay = `${Math.random() * 0.3}s`;
    layer.appendChild(p);
  }
  setTimeout(() => { layer.innerHTML = ""; }, 1900);
}

function saveRoute(viewId, levelKey = "") {
  try {
    sessionStorage.setItem(ROUTE_KEY, JSON.stringify({ view: viewId, level: levelKey }));
  } catch (_) {}
  const hash = viewId === "levelView" && levelKey ? `#level/${levelKey}` : viewId === "menuView" ? "#menu" : "#home";
  try {
    if (window.location.hash !== hash) history.replaceState(null, "", hash);
  } catch (_) {}
}

let currentView = "homeView";
function showView(viewId) {
  currentView = viewId;
  ["homeView", "menuView", "levelView"].forEach((id) => {
    $(id).classList.toggle("hidden", id !== viewId);
  });
  $("btnBack").classList.toggle("hidden", viewId === "homeView");
  saveRoute(viewId, viewId === "levelView" ? (state.currentLevel || "") : "");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function goBack() {
  window.speechSynthesis?.cancel();
  if (currentView === "levelView") showView("menuView");
  else showView("homeView");
}

async function openLevel(levelKey) {
  const meta = LEVEL_META[levelKey];
  if (!meta) return;
  state.currentLevel = levelKey;
  try {
    const res = await fetch(meta.file);
    if (!res.ok) throw new Error("Gagal memuat file");
    const data = await res.json();
    $("currentLevelTitle").textContent = meta.title;
    showView("levelView");

    if (data && data.mode === "memory") {
      renderMemoryGame(data);
    } else {
      state.questions = data;
      state.qIndex = 0;
      renderQuestion();
    }
  } catch (e) {
    showToast("Gagal memuat data level. Pastikan folder data/ tersedia.");
  }
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function renderMemoryGame(data) {
  const stage = $("stageArea");
  const opts = $("optionsArea");
  stage.innerHTML = "";
  opts.innerHTML = "";
  $("questionText").textContent = data.tanya;
  $("progressText").textContent = `0 / ${data.pairs.length} pasang`;
  $("stageProgressFill").style.width = "0%";
  $("statusHint").textContent = "Ketuk kartu untuk melihat gambarnya!";
  $("btnPrev").disabled = true;
  $("btnNext").textContent = "Ulangi 🔄";
  speak(data.tanya);

  state.memFlipped = [];
  state.memMatched = 0;
  state.memLocked = false;
  state.memTotal = data.pairs.length;

  const deck = shuffle([...data.pairs, ...data.pairs]);
  const grid = document.createElement("div");
  grid.className = "mem-grid" + (deck.length > 6 ? " cols-4" : "");

  deck.forEach((sym) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "mem-card";
    btn.dataset.sym = sym;
    btn.textContent = "❓";
    btn.addEventListener("click", () => {
      if (state.memLocked || btn.classList.contains("flipped") || btn.classList.contains("matched")) return;
      sfxClick();
      btn.classList.add("flipped");
      btn.textContent = sym;
      state.memFlipped.push(btn);

      if (state.memFlipped.length === 2) {
        const [a, b] = state.memFlipped;
        if (a.dataset.sym === b.dataset.sym) {
          a.classList.add("matched");
          b.classList.add("matched");
          state.memMatched++;
          state.memFlipped = [];
          sfxOk();
          $("progressText").textContent = `${state.memMatched} / ${state.memTotal} pasang`;
          $("stageProgressFill").style.width = `${Math.round((state.memMatched / state.memTotal) * 100)}%`;
          if (state.memMatched === state.memTotal) {
            $("statusHint").textContent = "🎉 Hebat! Semua pasangan ketemu!";
            completeCurrentLevel();
          } else {
            $("statusHint").textContent = "Cocok! Ayo cari pasangan lainnya!";
          }
        } else {
          state.memLocked = true;
          sfxNo();
          $("statusHint").textContent = "Belum sama, coba ingat posisinya ya!";
          setTimeout(() => {
            a.classList.remove("flipped"); a.textContent = "❓";
            b.classList.remove("flipped"); b.textContent = "❓";
            state.memFlipped = [];
            state.memLocked = false;
          }, 700);
        }
      }
    });
    grid.appendChild(btn);
  });
  stage.appendChild(grid);
}

function renderQuestion() {
  const q = state.questions[state.qIndex];
  if (!q) return;
  state.answered = false;
  const total = state.questions.length;
  $("progressText").textContent = `${state.qIndex + 1} / ${total}`;
  $("stageProgressFill").style.width = `${Math.round(((state.qIndex + 1) / total) * 100)}%`;
  $("questionText").textContent = q.tanya;
  $("statusHint").textContent = "Pilih jawaban yang paling tepat ya!";
  $("btnPrev").disabled = state.qIndex === 0;
  $("btnNext").textContent = state.qIndex + 1 < total ? "Lanjut ➜" : "Selesai 🎉";

  const stage = $("stageArea");
  const opts = $("optionsArea");
  stage.innerHTML = "";
  opts.innerHTML = "";

  if (q.items) {
    const grid = document.createElement("div");
    grid.className = "odd-grid";
    q.items.forEach((em) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "odd-btn";
      b.textContent = em;
      b.addEventListener("click", () => checkAnswer(em, b, q.jawaban, q.ket, ".odd-btn"));
      grid.appendChild(b);
    });
    stage.appendChild(grid);
  } else {
    if (q.target) {
      const sh = document.createElement("div");
      sh.className = "shadow-emoji";
      sh.id = "shadowTarget";
      sh.textContent = q.target;
      stage.appendChild(sh);
    } else if (q.pola) {
      const row = document.createElement("div");
      row.className = "pattern-row";
      q.pola.forEach((p) => {
        const t = document.createElement("div");
        t.className = "pattern-tile" + (p === "?" ? " blank" : "");
        t.textContent = p;
        row.appendChild(t);
      });
      stage.appendChild(row);
    } else if (q.visual === "between") {
      const row = document.createElement("div");
      row.className = "pattern-row";
      [q.left, q.mid, q.right].forEach((p) => {
        const t = document.createElement("div");
        t.className = "pattern-tile";
        t.textContent = p;
        row.appendChild(t);
      });
      stage.appendChild(row);
    } else if (q.visual) {
      const scene = document.createElement("div");
      scene.className = "pos-scene";
      scene.innerHTML = `<div class="pos-box"></div><span class="pos-obj pos-${q.visual}">${q.obj}</span>`;
      stage.appendChild(scene);
    } else if (q.ikon) {
      const ic = document.createElement("div");
      ic.style.fontSize = "4.2rem";
      ic.textContent = q.ikon;
      stage.appendChild(ic);
    } else {
      const ic = document.createElement("div");
      ic.style.fontSize = "3.4rem";
      ic.textContent = "🤔";
      stage.appendChild(ic);
    }

    const ans = q.jawaban || q.target;
    shuffle(q.opsi).forEach((opt) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "quiz-opt";
      b.textContent = opt;
      b.addEventListener("click", () => checkAnswer(opt, b, ans, q.ket, ".quiz-opt"));
      opts.appendChild(b);
    });
  }
  speak(q.tanya);
}

function checkAnswer(chosen, btn, answer, ket, selector) {
  if (state.answered) return;
  state.answered = true;
  const ok = String(chosen) === String(answer);
  const sh = $("shadowTarget");
  if (sh) sh.classList.add("revealed");

  document.querySelectorAll(selector).forEach((b) => {
    b.disabled = true;
    if (String(b.textContent) === String(answer)) b.classList.add("correct");
  });

  if (ok) {
    btn.classList.add("correct");
    $("statusHint").textContent = `🎉 Pintar sekali! ${ket || ""}`;
    sfxOk();
    speak("Benar! Pintar sekali!");
  } else {
    btn.classList.add("wrong");
    $("statusHint").textContent = `😊 Hampir tepat! Jawabannya ${answer}. ${ket || ""}`;
    sfxNo();
    speak(`Belum tepat. Jawabannya ${answer}.`);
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
  setTimeout(() => showView("menuView"), 1200);
}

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
      <div class="trophy-info"><h4>${t.name}</h4><p>${t.desc}</p></div>
      <span class="trophy-status">${unlocked ? "Terbuka" : `${t.req} ⭐`}</span>
    `;
    grid.appendChild(item);
  });
  $("trophyModal").classList.remove("hidden");
}

$("btnBack").addEventListener("click", goBack);
$("brandHome").addEventListener("click", () => { window.speechSynthesis?.cancel(); showView("homeView"); });
$("btnStartLearn").addEventListener("click", () => { sfxClick(); showView("menuView"); });
$("btnStartBottom").addEventListener("click", () => { sfxClick(); showView("menuView"); });
$("btnScrollProfile").addEventListener("click", () => $("profileSection").scrollIntoView({ behavior: "smooth" }));

document.querySelectorAll(".menu-card[data-level]").forEach((card) => {
  card.addEventListener("click", () => { sfxClick(); openLevel(card.dataset.level); });
});

$("btnSpeak").addEventListener("click", () => speak($("questionText").textContent));
$("btnPrev").addEventListener("click", () => {
  if (state.qIndex > 0) { sfxClick(); state.qIndex--; renderQuestion(); }
});
$("btnNext").addEventListener("click", () => {
  sfxClick();
  if (state.currentLevel === "dasar" || state.currentLevel === "level8") {
    openLevel(state.currentLevel);
    return;
  }
  if (state.qIndex + 1 < state.questions.length) {
    state.qIndex++;
    renderQuestion();
  } else {
    completeCurrentLevel();
  }
});

$("btnTrophy").addEventListener("click", () => { sfxClick(); openTrophyModal(); });
$("btnCloseTrophy").addEventListener("click", () => $("trophyModal").classList.add("hidden"));
$("trophyModal").addEventListener("click", (e) => { if (e.target === $("trophyModal")) $("trophyModal").classList.add("hidden"); });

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
    bgm.play().catch(() => { state.musicOn = false; $("btnMusic").classList.add("muted"); });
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
    if (r && r.view === "levelView" && r.level && LEVEL_META[r.level]) {
      openLevel(r.level);
      return;
    } else if (r && r.view === "menuView") {
      showView("menuView");
      return;
    }
  } catch (_) {}
  showView("homeView");
})();
