// ============================================================
// db.js – Client-side IndexedDB Database (CodeLearnDB)
// Stores: users, progress, quiz_results, snippets
// ============================================================

const DB = (() => {
  const DB_NAME = "CodeLearnDB";
  const DB_VERSION = 2;
  let dbInstance = null;

  function openDB() {
    if (dbInstance) return Promise.resolve(dbInstance);
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, DB_VERSION);

      req.onupgradeneeded = (e) => {
        const db = e.target.result;

        if (!db.objectStoreNames.contains("users")) {
          db.createObjectStore("users", { keyPath: "email" });
        }
        if (!db.objectStoreNames.contains("progress")) {
          const prog = db.createObjectStore("progress", { keyPath: "id" });
          prog.createIndex("email", "email", { unique: false });
        }
        if (!db.objectStoreNames.contains("quiz_results")) {
          const quiz = db.createObjectStore("quiz_results", { keyPath: "id", autoIncrement: true });
          quiz.createIndex("email", "email", { unique: false });
        }
        if (!db.objectStoreNames.contains("snippets")) {
          const snip = db.createObjectStore("snippets", { keyPath: "id" });
          snip.createIndex("email", "email", { unique: false });
        }
        if (!db.objectStoreNames.contains("stats")) {
          db.createObjectStore("stats", { keyPath: "email" });
        }
      };

      req.onsuccess = (e) => {
        dbInstance = e.target.result;
        resolve(dbInstance);
      };
      req.onerror = () => reject(req.error);
    });
  }

  function tx(storeName, mode = "readonly") {
    return openDB().then(db => db.transaction(storeName, mode).objectStore(storeName));
  }

  function reqToPromise(req) {
    return new Promise((resolve, reject) => {
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  // Migrate any legacy localStorage users into IndexedDB once
  async function migrateLegacyUsers() {
    try {
      const raw = localStorage.getItem("cl_users");
      if (!raw) return;
      const legacy = JSON.parse(raw);
      if (!Array.isArray(legacy) || !legacy.length) return;
      for (const u of legacy) {
        const existing = await getUser(u.email);
        if (!existing) {
          const store = await tx("users", "readwrite");
          await reqToPromise(store.put(u));
        }
      }
    } catch (_) {}
  }

  async function init() {
    await openDB();
    await migrateLegacyUsers();
  }

  // ---- USERS ----
  async function getUser(email) {
    const store = await tx("users", "readonly");
    return reqToPromise(store.get(email.toLowerCase()));
  }

  async function createUser(user) {
    const clean = { ...user, email: user.email.toLowerCase() };
    const existing = await getUser(clean.email);
    if (existing) throw new Error("Account already exists.");
    const store = await tx("users", "readwrite");
    await reqToPromise(store.add(clean));
    return clean;
  }

  async function updatePassword(email, encodedPassword) {
    const user = await getUser(email);
    if (!user) return false;
    user.password = encodedPassword;
    user.updatedAt = Date.now();
    const store = await tx("users", "readwrite");
    await reqToPromise(store.put(user));
    return true;
  }

  // ---- LESSON PROGRESS ----
  async function getProgress(email, langId) {
    const id = `${email.toLowerCase()}_${langId}`;
    const store = await tx("progress", "readonly");
    const rec = await reqToPromise(store.get(id));
    return rec ? rec.completed : [];
  }

  async function markLessonDone(email, langId, lessonIndex) {
    const id = `${email.toLowerCase()}_${langId}`;
    const completed = await getProgress(email, langId);
    if (!completed.includes(lessonIndex)) {
      completed.push(lessonIndex);
      const store = await tx("progress", "readwrite");
      await reqToPromise(store.put({
        id,
        email: email.toLowerCase(),
        langId,
        completed,
        updatedAt: Date.now()
      }));
    }
    return completed;
  }

  // ---- QUIZ RESULTS ----
  async function saveQuizResult(email, langId, score, total, pct) {
    const store = await tx("quiz_results", "readwrite");
    return reqToPromise(store.add({
      email: email.toLowerCase(),
      langId,
      score,
      total,
      pct,
      takenAt: Date.now()
    }));
  }

  async function getQuizResults(email, langId = null) {
    const store = await tx("quiz_results", "readonly");
    const idx = store.index("email");
    const all = await reqToPromise(idx.getAll(email.toLowerCase()));
    const filtered = langId ? all.filter(r => r.langId === langId) : all;
    return filtered.sort((a, b) => b.takenAt - a.takenAt);
  }

  // ---- SAVED PLAYGROUND SNIPPETS ----
  async function saveSnippet(email, langId, code) {
    const id = `${email.toLowerCase()}_${langId}`;
    const store = await tx("snippets", "readwrite");
    await reqToPromise(store.put({
      id,
      email: email.toLowerCase(),
      langId,
      code,
      updatedAt: Date.now()
    }));
  }

  async function getSnippet(email, langId) {
    const id = `${email.toLowerCase()}_${langId}`;
    const store = await tx("snippets", "readonly");
    const rec = await reqToPromise(store.get(id));
    return rec ? rec.code : null;
  }

  async function getAll(storeName) {
    const store = await tx(storeName, "readonly");
    return reqToPromise(store.getAll());
  }

  // ---- XP, STREAKS & RANKS ----
  function computeRank(xp) {
    if (xp >= 600) return "Architect";
    if (xp >= 300) return "Builder";
    if (xp >= 100) return "Coder";
    return "Novice";
  }

  async function getStats(email) {
    const clean = email.toLowerCase();
    const store = await tx("stats", "readonly");
    const rec = await reqToPromise(store.get(clean));
    if (rec) return rec;
    return { email: clean, xp: 0, streak: 1, rank: "Novice", lastActive: new Date().toDateString() };
  }

  async function addXP(email, amount) {
    const clean = email.toLowerCase();
    const current = await getStats(clean);
    const today = new Date().toDateString();
    if (current.lastActive !== today) {
      current.streak = (current.streak || 0) + 1;
      current.lastActive = today;
    }
    current.xp = (current.xp || 0) + amount;
    current.rank = computeRank(current.xp);
    const store = await tx("stats", "readwrite");
    await reqToPromise(store.put(current));
    return current;
  }

  async function deleteUserData(email) {
    if (!email) return;
    const clean = email.toLowerCase();
    const db = await openDB();
    try {
      await reqToPromise(db.transaction("users", "readwrite").objectStore("users").delete(clean));
    } catch (_) {}
    try {
      await reqToPromise(db.transaction("stats", "readwrite").objectStore("stats").delete(clean));
    } catch (_) {}
    for (const sName of ["progress", "quiz_results", "snippets"]) {
      try {
        const store = db.transaction(sName, "readwrite").objectStore(sName);
        const all = await reqToPromise(store.getAll());
        for (const row of all) {
          if ((row.email || "").toLowerCase() === clean) {
            const key = sName === "quiz_results" ? row.id : row.id;
            if (key !== undefined) await reqToPromise(store.delete(key));
          }
        }
      } catch (_) {}
    }
  }

  return {
    init,
    getUser,
    createUser,
    updatePassword,
    getProgress,
    markLessonDone,
    saveQuizResult,
    getQuizResults,
    saveSnippet,
    getSnippet,
    getAll,
    getStats,
    addXP,
    deleteUserData
  };
})();

