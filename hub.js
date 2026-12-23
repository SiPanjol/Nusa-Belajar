(() => {
  const SESSION_KEY = "nusa_session_v1";
  const LOCAL_DB_KEY = "nusa_local_db_v1";
  const API_URL = ((window.NUSA_CONFIG && window.NUSA_CONFIG.API_URL) || "").trim();
  const IS_ONLINE = /^https?:\/\//i.test(API_URL);

  const ALL_MODULES = [
    { id: "membaca", label: "Membaca", icon: "📖" },
    { id: "menulis", label: "Menulis", icon: "✏️" },
    { id: "berhitung", label: "Berhitung", icon: "🔢" },
    { id: "menggambar", label: "Menggambar", icon: "🎨" },
    { id: "mewarnai", label: "Mewarnai", icon: "🖌️" },
    { id: "mengaji", label: "Mengaji", icon: "🕌" },
    { id: "bahasa", label: "4 Bahasa", icon: "🌍" },
    { id: "logika", label: "Logika", icon: "🧩" }
  ];
  const MODULE_IDS = ALL_MODULES.map((m) => m.id);

  const TROPHIES = [
    { id: "t1", icon: "🌱", name: "Pemula Hebat", need: 1 },
    { id: "t2", icon: "⭐", name: "Bintang Ceria", need: 5 },
    { id: "t3", icon: "🏅", name: "Rajin Belajar", need: 10 },
    { id: "t4", icon: "👑", name: "Juara PAUD", need: 15 },
    { id: "t5", icon: "🚀", name: "Master NUSA", need: 20 }
  ];

  function emptyStars() {
    const obj = {};
    MODULE_IDS.forEach((m) => { obj[m] = 0; });
    return obj;
  }

  const DEFAULT_LOCAL_DB = {
    sfx: true,
    admins: [
      { id: "admin_1", nama: "Administrator", username: "admin", password: "admin123", email: "admin@tkceria.biz.id", avatar: "🛡️", role: "admin", aksesModul: ["ALL"] }
    ],
    teachers: [
      { id: "guru_1", nama: "Guru Kelas A", username: "guru1", password: "guru123", kelas: "Kelas A", avatar: "👩‍🏫", role: "guru", aksesModul: ["ALL"] }
    ],
    students: [
      { id: "siswa_elena", nama: "Elena", username: "elena", password: "1111", kelas: "Kelas A", guruId: "guru_1", avatar: "👧", aksesModul: ["ALL"], stars: emptyStars() },
      { id: "siswa_syihab", nama: "Syihab", username: "syihab", password: "2222", kelas: "Kelas A", guruId: "guru_1", avatar: "👦", aksesModul: ["ALL"], stars: emptyStars() }
    ]
  };

  let teacherPreviewMode = false;
  let cachedTeachers = [];
  let cachedAdmins = [];
  let cachedRekap = [];

  function normUsername(val) {
    return String(val || "").trim().toLowerCase().replace(/\s+/g, "");
  }

  function getPass(obj) {
    return String((obj && (obj.password || obj.pin)) || "");
  }

  function normalizeAkses(raw, role) {
    if (role === "admin" || role === "guru") return ["ALL"];
    if (Array.isArray(raw)) {
      const clean = raw.map((x) => String(x || "").trim().toLowerCase()).filter((x) => x === "all" || MODULE_IDS.includes(x));
      return clean.includes("all") ? ["ALL"] : Array.from(new Set(clean));
    }
    const text = String(raw || "").trim();
    if (!text) return [];
    if (text.toUpperCase() === "ALL") return ["ALL"];
    const clean = text.split(",").map((x) => x.trim().toLowerCase()).filter((x) => x === "all" || MODULE_IDS.includes(x));
    return clean.includes("all") ? ["ALL"] : Array.from(new Set(clean));
  }

  function punyaAksesModul(sess, modulId) {
    if (!sess) return false;
    if (sess.role === "admin" || sess.role === "guru") return true;
    const list = normalizeAkses(sess.aksesModul, sess.role);
    return list.includes("ALL") || list.includes(String(modulId || "").toLowerCase());
  }

  function formatAksesRingkas(aksesArr) {
    const arr = normalizeAkses(aksesArr, "siswa");
    if (arr.includes("ALL")) return "Semua (8 modul)";
    if (!arr.length) return "Belum ada izin";
    return arr.map((id) => ALL_MODULES.find((m) => m.id === id)?.label || id).join(", ");
  }

  function readCheckedModules(containerId) {
    const box = document.getElementById(containerId);
    if (!box) return [];
    return Array.from(box.querySelectorAll('input[type="checkbox"]:checked')).map((el) => el.value);
  }

  function setCheckedModules(containerId, aksesArr) {
    const box = document.getElementById(containerId);
    if (!box) return;
    const arr = normalizeAkses(aksesArr, "siswa");
    const allowAll = arr.includes("ALL");
    box.querySelectorAll('input[type="checkbox"]').forEach((el) => {
      el.checked = allowAll || arr.includes(el.value);
    });
  }

  function loadLocalDB() {
    try {
      const parsed = JSON.parse(localStorage.getItem(LOCAL_DB_KEY) || "null");
      if (!parsed || !Array.isArray(parsed.students)) return structuredClone(DEFAULT_LOCAL_DB);
      const admins = (Array.isArray(parsed.admins) && parsed.admins.length ? parsed.admins : structuredClone(DEFAULT_LOCAL_DB.admins))
        .map((a) => ({ ...a, password: getPass(a) || "admin123", email: a.email || "", aksesModul: ["ALL"] }));
      const teachers = (Array.isArray(parsed.teachers) && parsed.teachers.length ? parsed.teachers : structuredClone(DEFAULT_LOCAL_DB.teachers))
        .map((t) => ({ ...t, password: getPass(t) || "guru123", kelas: t.kelas || "", aksesModul: ["ALL"] }));
      const firstGuruId = teachers[0]?.id || "guru_1";
      const students = parsed.students.map((s) => ({
        ...s,
        username: s.username || normUsername(s.nama),
        password: getPass(s),
        guruId: s.guruId || firstGuruId,
        aksesModul: s.aksesModul !== undefined ? normalizeAkses(s.aksesModul, "siswa") : [],
        stars: { ...emptyStars(), ...(s.stars || {}) }
      }));
      return { ...DEFAULT_LOCAL_DB, ...parsed, admins, teachers, students };
    } catch {
      return structuredClone(DEFAULT_LOCAL_DB);
    }
  }

  function saveLocalDB(db) {
    localStorage.setItem(LOCAL_DB_KEY, JSON.stringify(db));
  }

  function loadSession() {
    try {
      return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
    } catch {
      return null;
    }
  }

  function saveSession(sess) {
    if (!sess) localStorage.removeItem(SESSION_KEY);
    else localStorage.setItem(SESSION_KEY, JSON.stringify(sess));
  }

  async function apiCall(payload) {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });
    return await res.json();
  }

  function isStaff(sess) {
    return !!(sess && (sess.role === "guru" || sess.role === "admin"));
  }

  function getTotalStars(stars) {
    if (!stars) return 0;
    return MODULE_IDS.reduce((a, k) => a + (Number(stars[k]) || 0), 0);
  }

  function speak(text) {
    const db = loadLocalDB();
    if (!db.sfx || !("speechSynthesis" in window) || !text) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "id-ID";
    u.rate = 0.95;
    window.speechSynthesis.speak(u);
  }

  function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.remove("hidden");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toast.classList.add("hidden"), 2600);
  }

  function openModal(id) {
    document.getElementById(id)?.classList.remove("hidden");
  }

  function closeModal(id) {
    document.getElementById(id)?.classList.add("hidden");
  }

  function updateBackendBadge() {
    const status = document.getElementById("loginBackendStatus");
    if (status) {
      status.textContent = IS_ONLINE ? "Online" : "Offline";
      status.classList.toggle("online", IS_ONLINE);
    }
  }

  function syncUI() {
    updateBackendBadge();
    const sess = loadSession();
    const db = loadLocalDB();
    const staff = isStaff(sess);
    const isAdmin = !!(sess && sess.role === "admin");
    const showDash = staff && !teacherPreviewMode;

    const studentHub = document.getElementById("studentHub");
    const teacherDash = document.getElementById("teacherDashboard");
    const loginOverlay = document.getElementById("loginOverlay");

    if (sess) loginOverlay?.classList.add("hidden");
    teacherDash?.classList.toggle("hidden", !showDash);
    studentHub?.classList.toggle("hidden", showDash);

    document.getElementById("btnOpenLogin")?.classList.toggle("hidden", !!sess);
    document.getElementById("guestActions")?.classList.toggle("hidden", !!sess);
    document.getElementById("btnLogout")?.classList.toggle("hidden", !sess);
    document.getElementById("btnTeacherPanel")?.classList.toggle("hidden", !(staff && teacherPreviewMode));
    document.getElementById("btnTrophy")?.classList.toggle("hidden", !sess || showDash);
    document.getElementById("heroTitleGuest")?.classList.toggle("hidden", !!sess);
    document.getElementById("heroTitleUser")?.classList.toggle("hidden", !sess);
    document.getElementById("guestHighlights")?.classList.toggle("hidden", !!sess);
    document.getElementById("heroStats")?.classList.toggle("hidden", !sess);
    document.getElementById("parentsInfoSection")?.classList.toggle("hidden", !!sess);

    if (showDash) {
      const tdBadge = document.getElementById("tdBadge");
      const tdTitle = document.getElementById("tdTitle");
      const tdSubtitle = document.getElementById("tdSubtitle");
      const tdTotalStudentsLabel = document.getElementById("tdTotalStudentsLabel");
      const addStudentHint = document.getElementById("addStudentHint");
      const addStudentForm = document.getElementById("addStudentForm");

      if (tdBadge) tdBadge.textContent = isAdmin ? "🛡️ Panel Administrator" : `👩‍🏫 Panel Guru · ${sess.kelas || sess.nama}`;
      if (tdTitle) tdTitle.textContent = isAdmin ? "Dashboard Admin NUSA" : `Dashboard ${sess.nama}`;
      if (tdSubtitle) tdSubtitle.textContent = isAdmin
        ? "Kelola akun Admin, Guru, Siswa, dan atur izin akses modul untuk setiap siswa."
        : "Kelola siswa bimbingan Anda, atur izin akses modul, dan pantau perolehan bintang.";
      if (tdTotalStudentsLabel) tdTotalStudentsLabel.textContent = isAdmin ? "Total Siswa Aktif" : "Siswa Bimbingan";
      if (addStudentHint) addStudentHint.textContent = isAdmin
        ? "Centang modul yang boleh diakses siswa. Jika tidak dicentang, modul akan terkunci."
        : "Siswa otomatis terhubung ke akun Anda. Centang modul yang boleh diakses.";

      document.getElementById("tdStatGuruCard")?.classList.toggle("hidden", !isAdmin);
      document.getElementById("adminAccountPanel")?.classList.toggle("hidden", !isAdmin);
      document.getElementById("adminTeacherPanel")?.classList.toggle("hidden", !isAdmin);
      document.getElementById("newStudentGuru")?.classList.toggle("hidden", !isAdmin);
      addStudentForm?.classList.toggle("is-admin", isAdmin);
    }

    const stars = { ...emptyStars(), ...(sess && sess.stars ? sess.stars : {}) };
    const total = getTotalStars(stars);
    const unlocked = TROPHIES.filter((t) => total >= t.need).length;
    const pct = Math.min(100, Math.round((total / 20) * 100));

    const nameEl = document.getElementById("childNameDisplay");
    if (nameEl) nameEl.textContent = sess ? sess.nama : "Teman Kecil";

    const setTxt = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = String(val);
    };

    setTxt("starCount", total);
    setTxt("heroStars", total);
    setTxt("heroTrophies", `${unlocked} / ${TROPHIES.length}`);
    setTxt("nextGoalLabel", `${total} / 20`);

    const fill = document.getElementById("heroProgressFill");
    if (fill) fill.style.width = `${pct}%`;

    MODULE_IDS.forEach((m) => {
      const val = Number(stars[m]) || 0;
      setTxt(`stars-${m}`, val);
      const bar = document.getElementById(`bar-${m}`);
      if (bar) bar.style.width = `${Math.min(100, Math.round((val / 10) * 100))}%`;
    });

    document.querySelectorAll(".world-card").forEach((card) => {
      const modId = card.dataset.module;
      const isGuest = !sess;
      const allowed = !!sess && punyaAksesModul(sess, modId);
      const noAccess = !!sess && !allowed;

      card.classList.toggle("is-locked", isGuest);
      card.classList.toggle("is-no-access", noAccess);

      const cta = card.querySelector(".wc-cta");
      if (cta) {
        if (isGuest) cta.textContent = "🔒 Masuk dulu";
        else if (noAccess) cta.textContent = "🔒 Belum Diizinkan";
        else cta.textContent = "Mulai Main ➜";
      }
    });

    const btnSfx = document.getElementById("btnSfx");
    const sfxIcon = document.getElementById("sfxIcon");
    if (btnSfx && sfxIcon) {
      btnSfx.classList.toggle("is-on", !!db.sfx);
      sfxIcon.textContent = db.sfx ? "🔊" : "🔇";
    }
  }

  function renderTrophies() {
    const grid = document.getElementById("trophyGrid");
    if (!grid) return;
    const sess = loadSession();
    const total = getTotalStars(sess && sess.stars);
    grid.innerHTML = TROPHIES.map((t) => {
      const open = total >= t.need;
      return `
        <div class="trophy-item ${open ? "unlocked" : ""}">
          <div class="trophy-icon">${open ? t.icon : "🔒"}</div>
          <div class="trophy-name">${t.name}</div>
          <div class="trophy-req">${t.need} ⭐</div>
        </div>
      `;
    }).join("");
  }

  function openEditUserModal(role, record) {
    if (!record) return;
    document.getElementById("editUserId").value = record.id;
    document.getElementById("editUserRole").value = role;
    document.getElementById("editUserName").value = record.nama || "";
    document.getElementById("editUserUsername").value = record.username || "";
    document.getElementById("editUserPassword").value = "";

    const titleEl = document.getElementById("editUserModalTitle");
    const avatarGroup = document.getElementById("editAvatarGroup");
    const avatarSel = document.getElementById("editUserAvatar");
    const emailGroup = document.getElementById("editEmailGroup");
    const kelasGroup = document.getElementById("editKelasGroup");
    const guruGroup = document.getElementById("editGuruGroup");
    const aksesGroup = document.getElementById("editAksesGroup");

    emailGroup.classList.toggle("hidden", role !== "admin");
    kelasGroup.classList.toggle("hidden", role !== "guru");
    guruGroup.classList.toggle("hidden", role !== "siswa" || loadSession()?.role !== "admin");
    aksesGroup?.classList.toggle("hidden", role !== "siswa");
    avatarGroup.classList.toggle("hidden", role === "admin");

    if (role === "admin") {
      if (titleEl) titleEl.textContent = "🛡️ Edit Akun Admin";
      document.getElementById("editUserEmail").value = record.email || "";
      document.getElementById("editUserEmail").required = true;
    } else {
      document.getElementById("editUserEmail").required = false;
    }

    if (role === "guru") {
      if (titleEl) titleEl.textContent = "👩‍🏫 Edit Akun Guru";
      avatarSel.innerHTML = ["👩‍🏫", "👨‍🏫", "🧑‍🏫"].map((av) => `<option value="${av}">${av}</option>`).join("");
      avatarSel.value = record.avatar || "👩‍🏫";
      document.getElementById("editUserKelas").value = record.kelas || "";
    }

    if (role === "siswa") {
      if (titleEl) titleEl.textContent = "🧒 Edit Akun Siswa";
      avatarSel.innerHTML = ["👧", "👦", "🧒", "🦊", "🐼", "🌟"].map((av) => `<option value="${av}">${av}</option>`).join("");
      avatarSel.value = record.avatar || "🧒";
      const guruSel = document.getElementById("editUserGuru");
      guruSel.innerHTML = cachedTeachers.map((t) => `<option value="${t.id}">${t.nama}${t.kelas ? ` (${t.kelas})` : ""}</option>`).join("");
      guruSel.value = record.guruId || "";
      setCheckedModules("editAksesCheckboxes", record.aksesModul);
    }

    openModal("editUserModal");
  }

  function populateGuruSelects(teachers) {
    const addSel = document.getElementById("newStudentGuru");
    if (!addSel) return;
    const prev = addSel.value;
    addSel.innerHTML = `<option value="">Pilih Nama Guru...</option>` + teachers.map(
      (t) => `<option value="${t.id}">${t.nama}${t.kelas ? ` (${t.kelas})` : ""}</option>`
    ).join("");
    if (prev && teachers.some((t) => t.id === prev)) addSel.value = prev;
    else if (teachers.length === 1) addSel.value = teachers[0].id;
  }

  async function renderTeacherRekap() {
    const listEl = document.getElementById("studentRekapList");
    const tListEl = document.getElementById("teacherList");
    const aListEl = document.getElementById("adminList");
    const sess = loadSession();
    if (!listEl || !isStaff(sess)) return;

    const isAdmin = sess.role === "admin";
    listEl.innerHTML = `<p class="rekap-empty">Memuat data siswa...</p>`;
    if (isAdmin && tListEl) tListEl.innerHTML = `<p class="rekap-empty">Memuat data guru...</p>`;
    if (isAdmin && aListEl) aListEl.innerHTML = `<p class="rekap-empty">Memuat data admin...</p>`;

    let rekap = [];
    let teachers = [];
    let admins = [];

    if (IS_ONLINE) {
      try {
        const res = await apiCall({
          action: "list_rekap",
          actorId: sess.id,
          actorPassword: sess.actorPassword || sess.actorPin || ""
        });
        if (res && res.ok) {
          rekap = res.rekap || [];
          teachers = res.teachers || [];
          admins = res.admins || [];
        } else {
          listEl.innerHTML = `<p class="rekap-empty">${res.error || "Gagal memuat data."}</p>`;
          return;
        }
      } catch {
        listEl.innerHTML = `<p class="rekap-empty">Gagal terhubung ke server.</p>`;
        return;
      }
    } else {
      const db = loadLocalDB();
      admins = db.admins;
      teachers = db.teachers.map((t) => ({
        ...t,
        jumlahSiswa: db.students.filter((s) => s.guruId === t.id).length
      }));
      const guruMap = Object.fromEntries(teachers.map((t) => [t.id, t]));
      let students = db.students;
      if (!isAdmin) students = students.filter((s) => s.guruId === sess.id);
      rekap = students.map((s) => ({
        id: s.id,
        username: s.username || normUsername(s.nama),
        nama: s.nama,
        avatar: s.avatar || "🧒",
        password: getPass(s),
        guruId: s.guruId,
        guruNama: guruMap[s.guruId]?.nama || "Belum ditentukan",
        aksesModul: normalizeAkses(s.aksesModul, "siswa"),
        stars: { ...emptyStars(), ...(s.stars || {}) },
        total: getTotalStars(s.stars)
      }));
    }

    cachedTeachers = teachers;
    cachedAdmins = admins;
    cachedRekap = rekap;
    populateGuruSelects(teachers);

    const totalStudents = rekap.length;
    const totalStarsAll = rekap.reduce((a, r) => a + (Number(r.total) || 0), 0);
    const avgStars = totalStudents ? (totalStarsAll / totalStudents).toFixed(1) : "0";

    const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = String(val); };
    setTxt("tdTotalTeachers", teachers.length);
    setTxt("tdTotalStudents", totalStudents);
    setTxt("tdTotalStars", totalStarsAll);
    setTxt("tdAvgStars", avgStars);

    if (isAdmin && aListEl) {
      if (!admins.length) {
        aListEl.innerHTML = `<p class="rekap-empty">Belum ada akun admin.</p>`;
      } else {
        aListEl.innerHTML = admins.map((a) => `
          <div class="rekap-row">
            <div class="rekap-user">
              <span class="rekap-avatar">${a.avatar || "🛡️"}</span>
              <div>
                <div class="rekap-name">${a.nama} <span style="font-size:0.78rem;color:#6d28d9;font-weight:700;">(@${a.username})</span></div>
                <div class="rekap-meta">Email: <b>${a.email || "—"}</b></div>
              </div>
            </div>
            <div class="rekap-actions">
              <button class="btn-mini-edit" type="button" data-edit-admin="${a.id}">Edit</button>
              ${a.id !== sess.id ? `<button class="btn-mini-del" type="button" data-del-admin="${a.id}">Hapus</button>` : `<span class="guru-badge">Akun Aktif</span>`}
            </div>
          </div>
        `).join("");

        aListEl.querySelectorAll("[data-edit-admin]").forEach((btn) => {
          btn.addEventListener("click", () => openEditUserModal("admin", cachedAdmins.find((a) => a.id === btn.dataset.editAdmin)));
        });

        aListEl.querySelectorAll("[data-del-admin]").forEach((btn) => {
          btn.addEventListener("click", async () => {
            const id = btn.dataset.delAdmin;
            if (!confirm("Hapus akun admin ini?")) return;
            if (IS_ONLINE) {
              const res = await apiCall({ action: "delete_admin", actorId: sess.id, actorPassword: sess.actorPassword, adminId: id });
              if (!res.ok) return showToast(res.error || "Gagal menghapus admin");
            } else {
              const db = loadLocalDB();
              db.admins = db.admins.filter((a) => a.id !== id);
              saveLocalDB(db);
            }
            showToast("Akun admin dihapus");
            renderTeacherRekap();
          });
        });
      }
    }

    if (isAdmin && tListEl) {
      if (!teachers.length) {
        tListEl.innerHTML = `<p class="rekap-empty">Belum ada akun guru. Tambahkan guru baru di atas.</p>`;
      } else {
        tListEl.innerHTML = teachers.map((t) => `
          <div class="rekap-row">
            <div class="rekap-user">
              <span class="rekap-avatar">${t.avatar || "👩‍🏫"}</span>
              <div>
                <div class="rekap-name">${t.nama} <span style="font-size:0.78rem;color:#6d28d9;font-weight:700;">(@${t.username})</span></div>
                <div class="rekap-meta">Kelas: <b>${t.kelas || "—"}</b> · Password: <b>${t.password || "—"}</b> · 👥 <b>${t.jumlahSiswa}</b> siswa</div>
              </div>
            </div>
            <div class="rekap-actions">
              <button class="btn-mini-edit" type="button" data-edit-teacher="${t.id}">Edit</button>
              <button class="btn-mini-del" type="button" data-del-teacher="${t.id}">Hapus</button>
            </div>
          </div>
        `).join("");

        tListEl.querySelectorAll("[data-edit-teacher]").forEach((btn) => {
          btn.addEventListener("click", () => openEditUserModal("guru", cachedTeachers.find((t) => t.id === btn.dataset.editTeacher)));
        });

        tListEl.querySelectorAll("[data-del-teacher]").forEach((btn) => {
          btn.addEventListener("click", async () => {
            const id = btn.dataset.delTeacher;
            if (!confirm("Hapus akun guru ini?")) return;
            if (IS_ONLINE) {
              const res = await apiCall({ action: "delete_teacher", actorId: sess.id, actorPassword: sess.actorPassword, teacherId: id });
              if (!res.ok) return showToast(res.error || "Gagal menghapus guru");
            } else {
              const db = loadLocalDB();
              db.teachers = db.teachers.filter((t) => t.id !== id);
              saveLocalDB(db);
            }
            showToast("Akun guru dihapus");
            renderTeacherRekap();
          });
        });
      }
    }

    if (!rekap.length) {
      listEl.innerHTML = `<p class="rekap-empty">${isAdmin ? "Belum ada data siswa." : "Belum ada siswa bimbingan Anda. Tambahkan siswa baru di formulir di atas."}</p>`;
      return;
    }

    listEl.innerHTML = rekap.map((r) => {
      const st = { ...emptyStars(), ...(r.stars || {}) };
      const starSummary = ALL_MODULES.map((m) => `${m.icon}${st[m.id]}`).join(" ");
      return `
      <div class="rekap-row">
        <div class="rekap-user">
          <span class="rekap-avatar">${r.avatar}</span>
          <div>
            <div class="rekap-name">
              ${r.nama}
              <span style="font-size:0.78rem;color:#6d28d9;font-weight:700;">(@${r.username || normUsername(r.nama)})</span>
              ${isAdmin ? `<span class="guru-badge">Guru: ${r.guruNama}</span>` : ""}
            </div>
            <div class="rekap-meta">Password: <b>${r.password || "—"}</b> · ${starSummary}</div>
            <div class="rekap-meta">🔓 Izin Modul: <b>${formatAksesRingkas(r.aksesModul)}</b></div>
          </div>
        </div>
        <div class="rekap-actions">
          ${isAdmin && teachers.length ? `
            <select class="inline-guru-select" data-assign-student="${r.id}" aria-label="Pindah Guru">
              ${teachers.map((t) => `<option value="${t.id}" ${t.id === r.guruId ? "selected" : ""}>${t.nama}</option>`).join("")}
            </select>
          ` : ""}
          <span class="rekap-total">⭐ ${r.total}</span>
          <button class="btn-mini-edit" type="button" data-edit-student="${r.id}">Edit</button>
          <button class="btn-mini-del" type="button" data-del-student="${r.id}">Hapus</button>
        </div>
      </div>`;
    }).join("");

    listEl.querySelectorAll("[data-assign-student]").forEach((sel) => {
      sel.addEventListener("change", async () => {
        const userId = sel.dataset.assignStudent;
        const guruId = sel.value;
        if (IS_ONLINE) {
          const res = await apiCall({ action: "assign_student_guru", actorId: sess.id, actorPassword: sess.actorPassword, userId, guruId });
          if (!res.ok) return showToast(res.error || "Gagal memindahkan guru");
        } else {
          const db = loadLocalDB();
          const st = db.students.find((s) => s.id === userId);
          if (st) st.guruId = guruId;
          saveLocalDB(db);
        }
        showToast("Guru penanggung jawab diperbarui");
        renderTeacherRekap();
      });
    });

    listEl.querySelectorAll("[data-edit-student]").forEach((btn) => {
      btn.addEventListener("click", () => openEditUserModal("siswa", cachedRekap.find((r) => r.id === btn.dataset.editStudent)));
    });

    listEl.querySelectorAll("[data-del-student]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const id = btn.dataset.delStudent;
        if (!confirm("Hapus profil siswa ini?")) return;
        if (IS_ONLINE) {
          const res = await apiCall({ action: "delete_student", actorId: sess.id, actorPassword: sess.actorPassword, userId: id });
          if (!res.ok) return showToast(res.error || "Gagal menghapus siswa");
        } else {
          const db = loadLocalDB();
          db.students = db.students.filter((s) => s.id !== id);
          saveLocalDB(db);
        }
        showToast("Siswa dihapus");
        renderTeacherRekap();
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    const bgmHome = document.getElementById("bgmHome");
    const btnMusic = document.getElementById("btnMusic");
    const musicIcon = document.getElementById("musicIcon");
    const btnSfx = document.getElementById("btnSfx");
    const btnTrophy = document.getElementById("btnTrophy");
    const btnEditName = document.getElementById("btnEditName");
    const btnParentGuide = document.getElementById("btnParentGuide");
    const btnReset = document.getElementById("btnReset");
    const btnLogout = document.getElementById("btnLogout");
    const btnTeacherPanel = document.getElementById("btnTeacherPanel");
    const btnPreviewStudent = document.getElementById("btnPreviewStudent");
    const btnRefreshRekap = document.getElementById("btnRefreshRekap");
    const nameForm = document.getElementById("nameForm");
    const nameInput = document.getElementById("nameInput");

    const tabStudent = document.getElementById("tabStudent");
    const tabTeacher = document.getElementById("tabTeacher");
    const studentLoginForm = document.getElementById("studentLoginForm");
    const teacherLoginForm = document.getElementById("teacherLoginForm");
    const studentErr = document.getElementById("studentLoginError");
    const teacherErr = document.getElementById("teacherLoginError");
    const addAdminForm = document.getElementById("addAdminForm");
    const addTeacherForm = document.getElementById("addTeacherForm");
    const addStudentForm = document.getElementById("addStudentForm");

    document.querySelectorAll("[data-close]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.dataset.close));
    });
    document.querySelectorAll(".modal-backdrop, .login-overlay").forEach((bd) => {
      bd.addEventListener("click", (e) => {
        if (e.target === bd) bd.classList.add("hidden");
      });
    });

    const openLogin = () => openModal("loginOverlay");
    document.getElementById("btnOpenLogin")?.addEventListener("click", openLogin);
    document.getElementById("btnHeroLogin")?.addEventListener("click", openLogin);

    tabStudent?.addEventListener("click", () => {
      tabStudent.classList.add("active");
      tabTeacher.classList.remove("active");
      studentLoginForm?.classList.remove("hidden");
      teacherLoginForm?.classList.add("hidden");
    });
    tabTeacher?.addEventListener("click", () => {
      tabTeacher.classList.add("active");
      tabStudent.classList.remove("active");
      teacherLoginForm?.classList.remove("hidden");
      studentLoginForm?.classList.add("hidden");
    });

    studentLoginForm?.addEventListener("submit", async (e) => {
      e.preventDefault();
      studentErr?.classList.add("hidden");
      const username = normUsername(document.getElementById("studentUsername")?.value);
      const password = (document.getElementById("studentPassword")?.value || "").trim();

      if (!username || !password) {
        studentErr.textContent = "Masukkan username dan password.";
        studentErr.classList.remove("hidden");
        return;
      }

      if (IS_ONLINE) {
        try {
          const res = await apiCall({ action: "login", role: "siswa", username, password });
          if (!res.ok) {
            studentErr.textContent = res.error || "Username atau password salah.";
            studentErr.classList.remove("hidden");
            return;
          }
          saveSession({
            ...res.user,
            aksesModul: normalizeAkses(res.user.aksesModul, "siswa"),
            stars: { ...emptyStars(), ...(res.stars || {}) }
          });
        } catch {
          studentErr.textContent = "Gagal terhubung ke server.";
          studentErr.classList.remove("hidden");
          return;
        }
      } else {
        const db = loadLocalDB();
        const found = db.students.find((s) => normUsername(s.username || s.nama) === username || normUsername(s.nama) === username);
        if (!found) {
          studentErr.textContent = "Username tidak ditemukan.";
          studentErr.classList.remove("hidden");
          return;
        }
        if (getPass(found) !== password) {
          studentErr.textContent = "Password salah. Coba lagi ya!";
          studentErr.classList.remove("hidden");
          return;
        }
        const guru = db.teachers.find((t) => t.id === found.guruId);
        saveSession({
          id: found.id,
          username: found.username,
          nama: found.nama,
          role: "siswa",
          avatar: found.avatar,
          guruId: found.guruId,
          guruNama: guru ? guru.nama : "",
          aksesModul: normalizeAkses(found.aksesModul, "siswa"),
          stars: { ...emptyStars(), ...(found.stars || {}) }
        });
      }

      teacherPreviewMode = false;
      document.getElementById("studentPassword").value = "";
      syncUI();
      const s = loadSession();
      showToast(`Halo, ${s.nama}! 👋`);
      speak(`Halo ${s.nama}! Mau belajar apa hari ini?`);
    });

    teacherLoginForm?.addEventListener("submit", async (e) => {
      e.preventDefault();
      teacherErr?.classList.add("hidden");
      const username = normUsername(document.getElementById("teacherUsername")?.value);
      const password = (document.getElementById("teacherPassword")?.value || "").trim();

      if (IS_ONLINE) {
        try {
          const res = await apiCall({ action: "login", role: "guru", username, password });
          if (!res.ok) {
            teacherErr.textContent = res.error || "Username atau password salah.";
            teacherErr.classList.remove("hidden");
            return;
          }
          saveSession({
            ...res.user,
            aksesModul: ["ALL"],
            actorPassword: password,
            actorPin: password,
            stars: { ...emptyStars(), ...(res.stars || {}) }
          });
        } catch {
          teacherErr.textContent = "Gagal terhubung ke server.";
          teacherErr.classList.remove("hidden");
          return;
        }
      } else {
        const db = loadLocalDB();
        const staff = [...db.admins, ...db.teachers];
        const found = staff.find((u) => normUsername(u.username) === username || (u.email && u.email.toLowerCase() === username));
        if (!found) {
          teacherErr.textContent = "Username/Email Guru atau Admin tidak ditemukan.";
          teacherErr.classList.remove("hidden");
          return;
        }
        if (getPass(found) !== password) {
          teacherErr.textContent = "Password salah. Coba lagi ya!";
          teacherErr.classList.remove("hidden");
          return;
        }
        saveSession({
          id: found.id,
          username: found.username,
          nama: found.nama,
          role: found.role,
          avatar: found.avatar,
          kelas: found.kelas || "",
          email: found.email || "",
          aksesModul: ["ALL"],
          actorPassword: password,
          actorPin: password,
          stars: emptyStars()
        });
      }

      teacherPreviewMode = false;
      document.getElementById("teacherPassword").value = "";
      syncUI();
      const s = loadSession();
      showToast(s.role === "admin" ? "Selamat datang di Dashboard Admin 🛡️" : "Selamat datang di Dashboard Guru 👩‍🏫");
      renderTeacherRekap();
    });

    btnLogout?.addEventListener("click", () => {
      if (confirm("Keluar dari akun ini?")) {
        saveSession(null);
        teacherPreviewMode = false;
        syncUI();
        showToast("Berhasil keluar");
      }
    });

    btnPreviewStudent?.addEventListener("click", () => {
      teacherPreviewMode = true;
      syncUI();
      showToast("Mode pratinjau anak aktif");
    });

    btnTeacherPanel?.addEventListener("click", () => {
      teacherPreviewMode = false;
      syncUI();
      renderTeacherRekap();
    });

    btnRefreshRekap?.addEventListener("click", () => {
      renderTeacherRekap();
      showToast("Data diperbarui");
    });

    addAdminForm?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const sess = loadSession();
      if (!sess || sess.role !== "admin") return;

      const nama = (document.getElementById("newAdminName")?.value || "").trim();
      const username = normUsername(document.getElementById("newAdminUsername")?.value);
      const password = (document.getElementById("newAdminPassword")?.value || "").trim();
      const email = (document.getElementById("newAdminEmail")?.value || "").trim();

      if (!nama || !username || password.length < 4 || !email) {
        return showToast("Lengkapi nama, username, password (min 4 karakter), dan email");
      }

      if (IS_ONLINE) {
        const res = await apiCall({ action: "add_admin", actorId: sess.id, actorPassword: sess.actorPassword, nama, username, password, email });
        if (!res.ok) return showToast(res.error || "Gagal menambah admin");
      } else {
        const db = loadLocalDB();
        if ([...db.admins, ...db.teachers, ...db.students].some((u) => normUsername(u.username) === username)) {
          return showToast("Username sudah digunakan!");
        }
        db.admins.push({ id: "admin_" + username.replace(/[^a-z0-9_-]/g, ""), nama, username, password, email, avatar: "🛡️", role: "admin", aksesModul: ["ALL"] });
        saveLocalDB(db);
      }

      addAdminForm.reset();
      showToast(`Admin ${nama} ditambahkan!`);
      renderTeacherRekap();
    });

    addTeacherForm?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const sess = loadSession();
      if (!sess || sess.role !== "admin") return;

      const nama = (document.getElementById("newTeacherName")?.value || "").trim();
      const username = normUsername(document.getElementById("newTeacherUsername")?.value);
      const password = (document.getElementById("newTeacherPassword")?.value || "").trim();
      const kelas = (document.getElementById("newTeacherKelas")?.value || "").trim();
      const avatar = document.getElementById("newTeacherAvatar")?.value || "👩‍🏫";

      if (!nama || !username || password.length < 4 || !kelas) {
        return showToast("Lengkapi nama lengkap, username, password (min 4 karakter), dan kelas");
      }

      if (IS_ONLINE) {
        const res = await apiCall({ action: "add_teacher", actorId: sess.id, actorPassword: sess.actorPassword, nama, username, password, kelas, avatar });
        if (!res.ok) return showToast(res.error || "Gagal menambah guru");
      } else {
        const db = loadLocalDB();
        if ([...db.admins, ...db.teachers, ...db.students].some((u) => normUsername(u.username) === username)) {
          return showToast("Username sudah digunakan!");
        }
        db.teachers.push({ id: "guru_" + username.replace(/[^a-z0-9_-]/g, ""), nama, username, password, kelas, avatar, role: "guru", aksesModul: ["ALL"] });
        saveLocalDB(db);
      }

      addTeacherForm.reset();
      showToast(`Guru ${nama} ditambahkan!`);
      renderTeacherRekap();
    });

    addStudentForm?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const sess = loadSession();
      if (!isStaff(sess)) return;

      const nama = (document.getElementById("newStudentName")?.value || "").trim();
      const username = normUsername(document.getElementById("newStudentUsername")?.value);
      const password = (document.getElementById("newStudentPassword")?.value || "").trim();
      const avatar = document.getElementById("newStudentAvatar")?.value || "🧒";
      const guruId = sess.role === "guru"
        ? sess.id
        : (document.getElementById("newStudentGuru")?.value || cachedTeachers[0]?.id || "");
      const aksesModul = readCheckedModules("newAksesCheckboxes");

      if (!nama || !username || password.length < 4) {
        return showToast("Lengkapi nama lengkap, username, dan password (min 4 karakter)");
      }
      if (sess.role === "admin" && !guruId) {
        return showToast("Tambahkan & pilih Nama Guru terlebih dahulu");
      }

      if (IS_ONLINE) {
        const res = await apiCall({
          action: "add_student",
          actorId: sess.id,
          actorPassword: sess.actorPassword,
          nama,
          username,
          password,
          avatar,
          guruId,
          aksesModul
        });
        if (!res.ok) return showToast(res.error || "Gagal menambah siswa");
      } else {
        const db = loadLocalDB();
        if ([...db.admins, ...db.teachers, ...db.students].some((u) => normUsername(u.username || u.nama) === username)) {
          return showToast("Username sudah digunakan!");
        }
        db.students.push({
          id: "siswa_" + username.replace(/[^a-z0-9_-]/g, ""),
          nama,
          username,
          password,
          avatar,
          guruId,
          aksesModul,
          stars: emptyStars()
        });
        saveLocalDB(db);
      }

      addStudentForm.reset();
      showToast(`Siswa ${nama} (@${username}) ditambahkan!`);
      renderTeacherRekap();
    });

    document.getElementById("editUserForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const sess = loadSession();
      if (!isStaff(sess)) return;

      const id = document.getElementById("editUserId").value;
      const role = document.getElementById("editUserRole").value;
      const nama = (document.getElementById("editUserName").value || "").trim();
      const username = normUsername(document.getElementById("editUserUsername").value);
      const password = (document.getElementById("editUserPassword").value || "").trim();
      const avatar = document.getElementById("editUserAvatar").value;
      const email = (document.getElementById("editUserEmail").value || "").trim();
      const kelas = (document.getElementById("editUserKelas").value || "").trim();
      const guruId = document.getElementById("editUserGuru").value;
      const aksesModul = role === "siswa" ? readCheckedModules("editAksesCheckboxes") : ["ALL"];

      if (!nama || !username || !/^[a-z0-9._-]{3,24}$/.test(username)) {
        return showToast("Nama wajib diisi & username 3–24 karakter tanpa spasi");
      }
      if (password && password.length < 4) {
        return showToast("Password baru minimal 4 karakter");
      }
      if (role === "admin" && !email) {
        return showToast("Email admin wajib diisi");
      }

      if (IS_ONLINE) {
        let payload = { actorId: sess.id, actorPassword: sess.actorPassword, nama, username };
        if (password) payload.password = password;
        if (role === "admin") {
          payload = { ...payload, action: "update_admin", adminId: id, email };
        } else if (role === "guru") {
          payload = { ...payload, action: "update_teacher", teacherId: id, kelas, avatar };
        } else {
          payload = { ...payload, action: "update_student", userId: id, avatar, guruId, aksesModul };
        }
        try {
          const res = await apiCall(payload);
          if (!res.ok) return showToast(res.error || "Gagal menyimpan perubahan");
        } catch {
          return showToast("Gagal terhubung ke server");
        }
      } else {
        const db = loadLocalDB();
        const allOthers = [...db.admins, ...db.teachers, ...db.students].filter((u) => u.id !== id);
        if (allOthers.some((u) => normUsername(u.username || u.nama) === username)) {
          return showToast("Username sudah digunakan akun lain!");
        }
        if (role === "admin") {
          const rec = db.admins.find((a) => a.id === id);
          if (rec) { rec.nama = nama; rec.username = username; rec.email = email; if (password) rec.password = password; }
        } else if (role === "guru") {
          const rec = db.teachers.find((t) => t.id === id);
          if (rec) { rec.nama = nama; rec.username = username; rec.kelas = kelas; rec.avatar = avatar; if (password) rec.password = password; }
        } else {
          const rec = db.students.find((s) => s.id === id);
          if (rec) {
            rec.nama = nama; rec.username = username; rec.avatar = avatar;
            rec.aksesModul = aksesModul;
            if (password) rec.password = password;
            if (sess.role === "admin" && guruId) rec.guruId = guruId;
          }
        }
        saveLocalDB(db);
      }

      if (id === sess.id) {
        sess.nama = nama;
        sess.username = username;
        if (role === "admin") sess.email = email;
        if (password) { sess.actorPassword = password; sess.actorPin = password; }
        saveSession(sess);
        syncUI();
      }

      closeModal("editUserModal");
      showToast("Perubahan akun disimpan ✅");
      renderTeacherRekap();
    });

    btnEditName?.addEventListener("click", () => {
      const sess = loadSession();
      if (nameInput) nameInput.value = sess ? sess.nama : "";
      openModal("nameModal");
      setTimeout(() => nameInput?.focus(), 80);
    });

    nameForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      const sess = loadSession();
      if (!sess) return;
      sess.nama = (nameInput?.value || "").trim() || sess.nama;
      saveSession(sess);
      syncUI();
      closeModal("nameModal");
      showToast(`Halo, ${sess.nama}! 👋`);
    });

    btnTrophy?.addEventListener("click", () => {
      renderTrophies();
      openModal("trophyModal");
    });

    btnParentGuide?.addEventListener("click", () => openModal("guideModal"));

    btnSfx?.addEventListener("click", () => {
      const db = loadLocalDB();
      db.sfx = !db.sfx;
      saveLocalDB(db);
      syncUI();
      showToast(db.sfx ? "Suara pemandu aktif 🔊" : "Suara pemandu dimatikan");
      if (db.sfx) speak("Suara pemandu aktif!");
    });

    if (btnMusic && bgmHome) {
      btnMusic.addEventListener("click", async () => {
        try {
          if (bgmHome.paused) {
            await bgmHome.play();
            btnMusic.classList.add("is-on");
            if (musicIcon) musicIcon.textContent = "🎶";
            showToast("Musik latar diputar 🎵");
          } else {
            bgmHome.pause();
            btnMusic.classList.remove("is-on");
            if (musicIcon) musicIcon.textContent = "🎵";
            showToast("Musik dijeda");
          }
        } catch {
          showToast("Ketuk layar sekali lagi untuk memutar musik");
        }
      });
    }

    btnReset?.addEventListener("click", async () => {
      const sess = loadSession();
      if (!sess) {
        showToast("Belum ada akun yang masuk");
        return;
      }
      if (!confirm("Reset semua progres bintang akun ini menjadi 0?")) return;

      // 1. Nol-kan bintang di sesi aktif (tanpa menghapus sesi login)
      sess.stars = emptyStars();
      saveSession(sess);

      // 2. Nol-kan progres lokal di masing-masing modul
      [
        "paud_baca_stars",
        "nusa_ayo_menulis_v7",
        "nusa_ayo_berhitung_v3",
        "nusa_draw_stars", "nusa_draw_done",
        "nusa_warna_v4_stars", "nusa_warna_v4_done",
        "nusa_ayo_mengaji_stars",
        "nusa_ayo_logika_v1",
        "cache_3bahasa_server"
      ].forEach((k) => localStorage.removeItem(k));

      // 3. Sinkronkan ke DB lokal & server (jika online)
      if (sess.role === "siswa") {
        const db = loadLocalDB();
        const st = db.students.find((s) => s.id === sess.id);
        if (st) {
          st.stars = emptyStars();
          saveLocalDB(db);
        }
        if (IS_ONLINE) {
          const payload = { action: "save_progress", userId: sess.id };
          MODULE_IDS.forEach((m) => { payload[m] = 0; });
          apiCall(payload).catch(() => {});
        }
      }

      syncUI();
      showToast("Progres bintang berhasil direset ke 0 🔄");
    });

    document.querySelectorAll(".world-card").forEach((card) => {
      card.addEventListener("click", (e) => {
        const sess = loadSession();
        if (!sess) {
          e.preventDefault();
          showToast("Silakan login dulu untuk membuka modul 🔒");
          openModal("loginOverlay");
          return;
        }
        const modId = card.dataset.module;
        if (!punyaAksesModul(sess, modId)) {
          e.preventDefault();
          showToast("Akun belum memiliki izin akses ke modul ini. Hubungi guru/admin 🔒");
          speak("Akun belum punya izin akses ke modul ini.");
          return;
        }
        if (card.dataset.speak) speak(card.dataset.speak);
      });
    });

    syncUI();
    const qs = new URLSearchParams(window.location.search);
    if (!loadSession() && qs.get("needLogin") === "1") {
      showToast("Silakan login dulu untuk membuka modul 🔒");
      openModal("loginOverlay");
    } else if (qs.get("noAccess")) {
      showToast(`Belum ada izin akses untuk modul ${qs.get("noAccess")} 🔒`);
    }

    const active = loadSession();
    if (isStaff(active) && !teacherPreviewMode) {
      renderTeacherRekap();
    } else if (active && active.role === "siswa" && IS_ONLINE) {
      apiCall({ action: "get_progress", userId: active.id })
        .then((res) => {
          if (res && res.ok) {
            const latest = loadSession();
            if (latest && latest.id === active.id) {
              const cur = latest.stars || {};
              const nextStars = {};
              MODULE_IDS.forEach((m) => {
                nextStars[m] = Math.max(Number(cur[m]) || 0, Number((res.stars || {})[m]) || 0);
              });
              latest.stars = nextStars;
              if (Array.isArray(res.aksesModul)) {
                latest.aksesModul = normalizeAkses(res.aksesModul, "siswa");
              }
              saveSession(latest);
              syncUI();
            }
          }
        })
        .catch(() => {});
    }
  });
})();
```[cite: 3]

Jangan lupa di `index.html` ubah `<script src="hub.js?v=19"></script>` jadi `<script src="hub.js?v=20"></script>` biar browser nggak pakai cache lama[cite: 4].
