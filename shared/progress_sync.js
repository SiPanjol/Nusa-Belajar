/**
 * NUSA Belajar PAUD — Sinkronisasi Bintang & Guard Izin Modul
 */
(function () {
  const SESSION_KEY = "nusa_session_v1";
  const LOCAL_DB_KEY = "nusa_local_db_v1";
  const ALL_MODULES = ["membaca", "menulis", "berhitung", "menggambar", "mewarnai", "mengaji", "bahasa", "logika"];

  function getSession() {
    try {
      return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
    } catch (_) {
      return null;
    }
  }

  function saveSession(sess) {
    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify(sess));
    } catch (_) {}
  }

  function emptyStars() {
    const obj = {};
    ALL_MODULES.forEach((m) => { obj[m] = 0; });
    return obj;
  }

  function syncLocalDB(userId, starsObj) {
    try {
      const db = JSON.parse(localStorage.getItem(LOCAL_DB_KEY) || "null");
      if (!db || !Array.isArray(db.students)) return;
      const idx = db.students.findIndex((s) => s.id === userId);
      if (idx !== -1) {
        db.students[idx].stars = { ...starsObj };
        localStorage.setItem(LOCAL_DB_KEY, JSON.stringify(db));
      }
    } catch (_) {}
  }

  window.hasNusaAccess = function (moduleKey) {
    const sess = getSession();
    if (!sess) return false;
    if (sess.role === "admin" || sess.role === "guru") return true;
    const list = Array.isArray(sess.aksesModul) ? sess.aksesModul.map((m) => String(m).toLowerCase()) : [];
    return list.includes("all") || list.includes(String(moduleKey || "").toLowerCase());
  };

  window.checkNusaAccess = function (moduleKey, redirectUrl) {
    const target = redirectUrl || "../../index.html";
    const sess = getSession();
    if (!sess) {
      window.location.replace(target + "?needLogin=1");
      return false;
    }
    if (!window.hasNusaAccess(moduleKey)) {
      window.location.replace(target + "?noAccess=" + encodeURIComponent(moduleKey));
      return false;
    }
    return true;
  };

  window.syncNusaStar = function (moduleKey, starCount) {
    const key = String(moduleKey || "").toLowerCase();
    const val = Math.max(0, Number(starCount) || 0);
    const sess = getSession();
    if (!sess || !sess.id) return;
    if (!window.hasNusaAccess(key)) return;

    if (!sess.stars || typeof sess.stars !== "object") {
      sess.stars = emptyStars();
    }
    sess.stars[key] = val;
    saveSession(sess);

    if (sess.role === "siswa") {
      syncLocalDB(sess.id, sess.stars);

      const apiUrl = ((window.NUSA_CONFIG && window.NUSA_CONFIG.API_URL) || "").trim();
      if (/^https?:\/\//i.test(apiUrl)) {
        const payload = { action: "save_progress", userId: sess.id };
        ALL_MODULES.forEach((m) => {
          payload[m] = Number(sess.stars[m]) || 0;
        });
        fetch(apiUrl, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(payload)
        }).catch(() => {});
      }
    }
  };
})();
