(() => {
  'use strict';

  const TROPHIES = [
    { id: 't1', icon: '🖍️', name: 'Krayon Pertama', desc: 'Kumpulkan 1 bintang pertama.', req: 1 },
    { id: 't2', icon: '🌈', name: 'Pelukis Cilik', desc: 'Kumpulkan 5 bintang.', req: 5 },
    { id: 't3', icon: '🌟', name: 'Jagoan Garis', desc: 'Kumpulkan 10 bintang.', req: 10 },
    { id: 't4', icon: '🎨', name: 'Seniman Hebat', desc: 'Kumpulkan 20 bintang.', req: 20 },
    { id: 't5', icon: '👑', name: 'Juara Menggambar', desc: 'Kumpulkan 30 bintang.', req: 30 }
  ];

  const LEVEL_NAMES = {
    dasar: 'Garis & Bentuk Dasar',
    level1: 'Level 1 · Alam & Langit',
    level2: 'Level 2 · Buah & Camilan',
    level3: 'Level 3 · Tumbuhan',
    level4: 'Level 4 · Benda Rumah',
    level5: 'Level 5 · Kendaraan',
    level6: 'Level 6 · Hewan Air',
    level7: 'Level 7 · Hewan Darat',
    level8: 'Level 8 · Hewan Udara',
    level9: 'Level 9 · Karakter',
    level10: 'Level 10 · Kreasi Bebas'
  };

  const state = {
    view: 'home',
    stars: Number(localStorage.getItem('nusa_draw_stars') || 0),
    completed: JSON.parse(localStorage.getItem('nusa_draw_done') || '[]'),
    sfxOn: localStorage.getItem('nusa_draw_sfx') !== 'off',
    musicOn: localStorage.getItem('nusa_draw_music') !== 'off',
    levelId: 'dasar',
    data: null,
    itemIdx: 0,
    stepIdx: 0,
    showGuide: true,
    color: '#22c55e',
    size: 8,
    eraser: false,
    drawing: false,
    hasStroke: false,
    strokePixels: 0,
    history: []
  };

  // Elements
  const homeView = document.getElementById('homeView');
  const menuView = document.getElementById('menuView');
  const levelView = document.getElementById('levelView');
  const btnBack = document.getElementById('btnBack');
  const brandHome = document.getElementById('brandHome');
  const btnMusic = document.getElementById('btnMusic');
  const btnSfx = document.getElementById('btnSfx');
  const btnTrophy = document.getElementById('btnTrophy');
  const bgmHome = document.getElementById('bgmHome');

  const btnStartLearn = document.getElementById('btnStartLearn');
  const btnScrollProfile = document.getElementById('btnScrollProfile');
  const btnStartBottom = document.getElementById('btnStartBottom');
  const profileSection = document.getElementById('profileSection');

  const starCount = document.getElementById('starCount');
  const statStars = document.getElementById('statStars');
  const statTrophyUnlocked = document.getElementById('statTrophyUnlocked');
  const homeProgressFill = document.getElementById('homeProgressFill');
  const heroProgressLabel = document.getElementById('heroProgressLabel');

  const stageProgressFill = document.getElementById('stageProgressFill');
  const currentLevelTitle = document.getElementById('currentLevelTitle');
  const progressText = document.getElementById('progressText');
  const toggleGuide = document.getElementById('toggleGuide');
  const btnSpeak = document.getElementById('btnSpeak');
  const targetLabel = document.getElementById('targetLabel');
  const stepText = document.getElementById('stepText');
  const stepChip = document.getElementById('stepChip');

  const guideCanvas = document.getElementById('guideCanvas');
  const drawCanvas = document.getElementById('drawCanvas');
  const gCtx = guideCanvas.getContext('2d');
  const dCtx = drawCanvas.getContext('2d');

  const coverageFill = document.getElementById('coverageFill');
  const coverageLabel = document.getElementById('coverageLabel');
  const statusHint = document.getElementById('statusHint');

  const btnEraser = document.getElementById('btnEraser');
  const btnUndo = document.getElementById('btnUndo');
  const btnClear = document.getElementById('btnClear');
  const btnSave = document.getElementById('btnSave');
  const btnCheck = document.getElementById('btnCheck');
  const btnPrev = document.getElementById('btnPrev');
  const btnNext = document.getElementById('btnNext');

  const trophyModal = document.getElementById('trophyModal');
  const btnCloseTrophy = document.getElementById('btnCloseTrophy');
  const trophyGrid = document.getElementById('trophyGrid');
  const confettiLayer = document.getElementById('confettiLayer');
  const toastEl = document.getElementById('toast');

  let pulseFrame = null;
  let toastTimer = null;
  let audioCtx = null;

  function playTone(freq = 660, dur = 0.09, type = 'sine') {
    if (!state.sfxOn) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + dur);
    } catch (_) {}
  }

  function playFanfare() {
    playTone(523, 0.1, 'triangle');
    setTimeout(() => playTone(659, 0.1, 'triangle'), 90);
    setTimeout(() => playTone(784, 0.16, 'triangle'), 180);
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.add('hidden'), 2200);
  }

  function speak(text) {
    if (!state.sfxOn || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'id-ID';
    u.rate = 0.95;
    window.speechSynthesis.speak(u);
  }

  function launchConfetti() {
    const colors = ['#22c55e', '#facc15', '#3b82f6', '#ec4899', '#f97316', '#a855f7'];
    for (let i = 0; i < 28; i++) {
      const p = document.createElement('span');
      p.className = 'confetti-piece';
      p.style.left = Math.random() * 100 + '%';
      p.style.background = colors[i % colors.length];
      p.style.animationDelay = Math.random() * 0.25 + 's';
      confettiLayer.appendChild(p);
      setTimeout(() => p.remove(), 1700);
    }
  }

  function updateAudioButtons() {
    btnMusic.textContent = state.musicOn ? '🎵' : '🔇';
    btnMusic.classList.toggle('muted', !state.musicOn);
    btnSfx.textContent = state.sfxOn ? '🔊' : '🔇';
    btnSfx.classList.toggle('muted', !state.sfxOn);
  }

  function syncMusic() {
    if (!bgmHome) return;
    if (state.musicOn && state.view !== 'level') {
      bgmHome.volume = 0.35;
      bgmHome.play().catch(() => {});
    } else {
      bgmHome.pause();
    }
  }

  function saveState() {
    localStorage.setItem('nusa_draw_stars', String(state.stars));
    localStorage.setItem('nusa_draw_done', JSON.stringify(state.completed));
    if (window.syncNusaStar) {
      window.syncNusaStar('menggambar', state.stars);
    }
    updateStats();
  }

  function updateStats() {
    const unlocked = TROPHIES.filter((t) => state.stars >= t.req).length;
    starCount.textContent = state.stars;
    statStars.textContent = state.stars;
    statTrophyUnlocked.textContent = `${unlocked}/${TROPHIES.length}`;
    const goal = 10;
    const pct = Math.min(100, Math.round((state.stars / goal) * 100));
    homeProgressFill.style.width = pct + '%';
    heroProgressLabel.textContent = `${state.stars} / ${goal} ⭐`;
  }

  function renderTrophies() {
    trophyGrid.innerHTML = '';
    TROPHIES.forEach((t) => {
      const ok = state.stars >= t.req;
      const el = document.createElement('div');
      el.className = 'trophy-item ' + (ok ? 'unlocked' : 'locked');
      el.innerHTML = `
        <div class="trophy-icon">${t.icon}</div>
        <div class="trophy-info">
          <h4>${t.name}</h4>
          <p>${t.desc}</p>
        </div>
        <span class="trophy-status">${ok ? 'Terbuka' : `${t.req} ⭐`}</span>
      `;
      trophyGrid.appendChild(el);
    });
  }

  const ROUTE_KEY = 'nusa_menggambar_route_v1';
  function saveRoute(v, levelId = '') {
    try {
      sessionStorage.setItem(ROUTE_KEY, JSON.stringify({ view: v, level: levelId }));
    } catch (_) {}
    const hash = v === 'level' && levelId ? `#level/${levelId}` : v === 'menu' ? '#menu' : '#home';
    try {
      if (window.location.hash !== hash) history.replaceState(null, '', hash);
    } catch (_) {}
  }

  function showView(v) {
    state.view = v;
    homeView.classList.toggle('hidden', v !== 'home');
    menuView.classList.toggle('hidden', v !== 'menu');
    levelView.classList.toggle('hidden', v !== 'level');
    btnBack.classList.toggle('hidden', v === 'home');
    saveRoute(v, v === 'level' ? (state.levelId || '') : '');
    if (v !== 'level' && pulseFrame) {
      cancelAnimationFrame(pulseFrame);
      pulseFrame = null;
    }
    syncMusic();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function openLevel(levelId) {
    playTone(580, 0.08);
    try {
      const res = await fetch(`data/${levelId}.json?v=8`);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      state.data = await res.json();
      state.levelId = levelId;
      state.itemIdx = 0;
      state.stepIdx = 0;
      clearDrawing(false);
      showView('level');
      renderStage();
    } catch (err) {
      showToast('Gagal memuat materi ' + levelId);
      console.error(err);
    }
  }

  function runShapes(ctx, shapes = []) {
    shapes.forEach((s) => {
      const type = s[0];
      ctx.beginPath();
      if (type === 'line') {
        ctx.moveTo(s[1], s[2]);
        ctx.lineTo(s[3], s[4]);
      } else if (type === 'circle') {
        ctx.arc(s[1], s[2], s[3], 0, Math.PI * 2);
      } else if (type === 'ellipse') {
        ctx.ellipse(s[1], s[2], s[3], s[4], s[5] || 0, 0, Math.PI * 2);
      } else if (type === 'arc') {
        ctx.arc(s[1], s[2], s[3], s[4], s[5]);
      } else if (type === 'rect') {
        ctx.rect(s[1], s[2], s[3], s[4]);
      } else if (type === 'poly') {
        s[1].forEach((p, i) => (i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1])));
      } else if (type === 'quad') {
        ctx.moveTo(s[1], s[2]);
        ctx.quadraticCurveTo(s[3], s[4], s[5], s[6]);
      } else if (type === 'bezier') {
        ctx.moveTo(s[1], s[2]);
        ctx.bezierCurveTo(s[3], s[4], s[5], s[6], s[7], s[8]);
      }
      ctx.stroke();
    });
  }

  function drawGuide() {
    if (pulseFrame) cancelAnimationFrame(pulseFrame);
    gCtx.clearRect(0, 0, guideCanvas.width, guideCanvas.height);
    if (!state.showGuide || !state.data) return;

    const item = state.data.items[state.itemIdx];
    const step = item.steps[state.stepIdx];

    const render = (t) => {
      gCtx.clearRect(0, 0, guideCanvas.width, guideCanvas.height);
      if (!state.showGuide) return;

      for (let i = 0; i < state.stepIdx; i++) {
        const prev = item.steps[i];
        if (prev.shapes && prev.shapes.length) {
          gCtx.save();
          gCtx.strokeStyle = '#cbd5e1';
          gCtx.lineWidth = 6;
          gCtx.setLineDash([]);
          gCtx.lineCap = 'round';
          gCtx.lineJoin = 'round';
          runShapes(gCtx, prev.shapes);
          gCtx.restore();
        }
      }

      if (step.shapes && step.shapes.length) {
        gCtx.save();
        gCtx.strokeStyle = '#94a3b8';
        gCtx.lineWidth = 7;
        gCtx.setLineDash([16, 14]);
        gCtx.lineCap = 'round';
        gCtx.lineJoin = 'round';
        runShapes(gCtx, step.shapes);
        gCtx.restore();
      }

      if (step.dot) {
        const [dx, dy] = step.dot;
        const pulse = 10 + Math.sin(t / 220) * 5;
        gCtx.save();
        gCtx.fillStyle = 'rgba(34, 197, 94, 0.28)';
        gCtx.beginPath();
        gCtx.arc(dx, dy, pulse + 8, 0, Math.PI * 2);
        gCtx.fill();
        gCtx.fillStyle = '#16a34a';
        gCtx.beginPath();
        gCtx.arc(dx, dy, 8, 0, Math.PI * 2);
        gCtx.fill();
        gCtx.restore();
        pulseFrame = requestAnimationFrame(render);
      }
    };
    pulseFrame = requestAnimationFrame(render);
  }

  function updateCoverageUI() {
    const pct = Math.min(100, Math.round((state.strokePixels / 140) * 100));
    coverageFill.style.width = pct + '%';
    coverageLabel.textContent = pct + '%';
  }

  function renderStage() {
    if (!state.data) return;
    const items = state.data.items;
    const item = items[state.itemIdx];
    const step = item.steps[state.stepIdx];

    currentLevelTitle.textContent = LEVEL_NAMES[state.levelId] || state.data.title;
    progressText.textContent = `${state.itemIdx + 1} / ${items.length}`;
    stageProgressFill.style.width = `${Math.round(((state.itemIdx + 1) / items.length) * 100)}%`;

    targetLabel.textContent = item.name;
    stepText.textContent = step.text;
    stepChip.textContent = `Langkah ${state.stepIdx + 1} / ${item.steps.length}`;

    btnPrev.disabled = state.itemIdx === 0;
    btnCheck.textContent = state.stepIdx < item.steps.length - 1 ? '✨ Lanjut Langkah' : '⭐ Selesai Gambar';
    statusHint.textContent = step.shapes && step.shapes.length
      ? 'Ikuti titik hijau & garis putus-putus dengan jarimu ya!'
      : 'Yuk berkreasi bebas di kanvas ini!';

    updateCoverageUI();
    drawGuide();
    speak(step.text);
  }

  function getPos(e) {
    const rect = drawCanvas.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) * (drawCanvas.width / rect.width),
      y: (e.clientY - rect.top) * (drawCanvas.height / rect.height)
    };
  }

  function pushHistory() {
    if (state.history.length > 20) state.history.shift();
    state.history.push(drawCanvas.toDataURL());
  }

  function clearDrawing(saveHist = true) {
    if (saveHist) pushHistory();
    dCtx.clearRect(0, 0, drawCanvas.width, drawCanvas.height);
    state.strokePixels = 0;
    state.hasStroke = false;
    updateCoverageUI();
  }

  // Canvas drawing events
  drawCanvas.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    pushHistory();
    state.drawing = true;
    state.hasStroke = true;
    const p = getPos(e);
    dCtx.beginPath();
    dCtx.moveTo(p.x, p.y);
    dCtx.lineCap = 'round';
    dCtx.lineJoin = 'round';
    dCtx.lineWidth = state.eraser ? state.size * 2.2 : state.size;
    dCtx.globalCompositeOperation = state.eraser ? 'destination-out' : 'source-over';
    dCtx.strokeStyle = state.color;
    dCtx.lineTo(p.x + 0.1, p.y + 0.1);
    dCtx.stroke();
  });

  drawCanvas.addEventListener('pointermove', (e) => {
    if (!state.drawing) return;
    e.preventDefault();
    const p = getPos(e);
    dCtx.lineTo(p.x, p.y);
    dCtx.stroke();
    if (!state.eraser) {
      state.strokePixels += 1;
      if (state.strokePixels % 4 === 0) updateCoverageUI();
    }
  });

  ['pointerup', 'pointercancel', 'pointerleave'].forEach((ev) => {
    drawCanvas.addEventListener(ev, () => { state.drawing = false; });
  });

  // Navigation & Global buttons
  btnStartLearn.onclick = () => { playTone(600, 0.08); showView('menu'); };
  btnStartBottom.onclick = () => { playTone(600, 0.08); showView('menu'); };
  btnScrollProfile.onclick = () => {
    playTone(500, 0.06);
    profileSection.scrollIntoView({ behavior: 'smooth' });
  };
  brandHome.onclick = () => { playTone(520, 0.06); showView('home'); };
  btnBack.onclick = () => {
    playTone(460, 0.06);
    if (state.view === 'level') showView('menu');
    else showView('home');
  };

  btnMusic.onclick = () => {
    state.musicOn = !state.musicOn;
    localStorage.setItem('nusa_draw_music', state.musicOn ? 'on' : 'off');
    updateAudioButtons();
    syncMusic();
  };

  btnSfx.onclick = () => {
    state.sfxOn = !state.sfxOn;
    localStorage.setItem('nusa_draw_sfx', state.sfxOn ? 'on' : 'off');
    updateAudioButtons();
    if (!state.sfxOn && 'speechSynthesis' in window) window.speechSynthesis.cancel();
  };

  btnTrophy.onclick = () => {
    playTone(720, 0.08);
    renderTrophies();
    trophyModal.classList.remove('hidden');
  };
  btnCloseTrophy.onclick = () => trophyModal.classList.add('hidden');
  trophyModal.addEventListener('click', (e) => {
    if (e.target === trophyModal) trophyModal.classList.add('hidden');
  });

  document.querySelectorAll('.menu-card[data-level]').forEach((card) => {
    card.onclick = () => openLevel(card.dataset.level);
  });

  toggleGuide.onchange = (e) => {
    state.showGuide = e.target.checked;
    drawGuide();
  };

  btnSpeak.onclick = () => {
    if (!state.data) return;
    speak(state.data.items[state.itemIdx].steps[state.stepIdx].text);
  };

  // Colors & Brush
  document.querySelectorAll('#colorPicker .color-dot').forEach((dot) => {
    dot.onclick = () => {
      state.color = dot.dataset.color;
      state.eraser = false;
      btnEraser.classList.remove('active');
      document.querySelectorAll('#colorPicker .color-dot').forEach((d) => d.classList.remove('active'));
      dot.classList.add('active');
      playTone(620, 0.05);
    };
  });

  document.querySelectorAll('.size-btn[data-size]').forEach((btn) => {
    btn.onclick = () => {
      state.size = Number(btn.dataset.size);
      document.querySelectorAll('.size-btn[data-size]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      playTone(540, 0.05);
    };
  });

  btnEraser.onclick = () => {
    state.eraser = !state.eraser;
    btnEraser.classList.toggle('active', state.eraser);
    playTone(420, 0.05);
  };

  btnUndo.onclick = () => {
    if (!state.history.length) return;
    const img = new Image();
    img.onload = () => {
      dCtx.globalCompositeOperation = 'source-over';
      dCtx.clearRect(0, 0, drawCanvas.width, drawCanvas.height);
      dCtx.drawImage(img, 0, 0);
    };
    img.src = state.history.pop();
    playTone(400, 0.06);
  };

  btnClear.onclick = () => {
    clearDrawing(true);
    playTone(360, 0.07);
    showToast('Kanvas dibersihkan');
  };

  btnSave.onclick = () => {
    if (!state.data) return;
    const out = document.createElement('canvas');
    out.width = drawCanvas.width;
    out.height = drawCanvas.height;
    const oc = out.getContext('2d');
    oc.fillStyle = '#ffffff';
    oc.fillRect(0, 0, out.width, out.height);
    oc.drawImage(drawCanvas, 0, 0);
    const a = document.createElement('a');
    a.download = `nusa-menggambar-${state.levelId}-${state.data.items[state.itemIdx].id}.png`;
    a.href = out.toDataURL('image/png');
    a.click();
    playFanfare();
    showToast('Gambar berhasil disimpan! 💾');
  };

  function finishCurrentItem() {
    const item = state.data.items[state.itemIdx];
    const key = `${state.levelId}:${item.id}`;
    state.stars += 1;
    if (!state.completed.includes(key)) state.completed.push(key);
    saveState();
    playFanfare();
    launchConfetti();
    showToast('Hebat! Kamu dapat 1 bintang ⭐');
    speak('Hebat sekali! Kamu dapat satu bintang!');

    if (state.itemIdx < state.data.items.length - 1) {
      state.itemIdx++;
      state.stepIdx = 0;
      clearDrawing(false);
      renderStage();
    } else {
      statusHint.textContent = 'Semua gambar di level ini selesai! Kamu keren! 🏆';
    }
  }

  btnCheck.onclick = () => {
    if (!state.data) return;
    const item = state.data.items[state.itemIdx];
    if (state.stepIdx < item.steps.length - 1) {
      state.stepIdx++;
      playTone(680, 0.08, 'triangle');
      renderStage();
    } else {
      finishCurrentItem();
    }
  };

  btnPrev.onclick = () => {
    if (!state.data || state.itemIdx <= 0) return;
    state.itemIdx--;
    state.stepIdx = 0;
    clearDrawing(false);
    playTone(460, 0.06);
    renderStage();
  };

  btnNext.onclick = () => {
    if (!state.data) return;
    if (state.itemIdx < state.data.items.length - 1) {
      state.itemIdx++;
      state.stepIdx = 0;
      clearDrawing(false);
      playTone(580, 0.06);
      renderStage();
    } else {
      showView('menu');
      showToast('Keren! Pilih level berikutnya ya 🎉');
    }
  };

  document.addEventListener('pointerdown', syncMusic, { once: true });

  updateAudioButtons();
  updateStats();
  (function restoreRoute() {
    const h = (window.location.hash || '').replace(/^#/, '');
    if (h.startsWith('level/')) {
      const lid = h.slice(6);
      if (LEVEL_NAMES[lid]) { openLevel(lid); return; }
    } else if (h === 'menu') {
      showView('menu');
      return;
    }
    try {
      const r = JSON.parse(sessionStorage.getItem(ROUTE_KEY) || 'null');
      if (r && r.view === 'level' && r.level && LEVEL_NAMES[r.level]) {
        openLevel(r.level);
        return;
      } else if (r && r.view === 'menu') {
        showView('menu');
        return;
      }
    } catch (_) {}
  })();
})();
