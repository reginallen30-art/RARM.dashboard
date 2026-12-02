// ============================================================
// app.js  –  CodeLearn interactive logic
// ============================================================

// ---- State ----
let activeLangId = "python";
let activeLesson  = 0;
let quizIndex     = 0;
let quizScore     = 0;
let quizQuestions = [];

let heroTypeTimer = null;

// ============================================================
// INIT
// ============================================================
document.addEventListener("DOMContentLoaded", () => {
  renderLangSubnav();
  renderLanguageGrid();
  selectLanguage("python", false);
  initPlayground();
  loadUserXP();
});

async function loadUserXP() {
  try {
    await DB.init();
    const s = await DB.getStats(getCurrentUserEmail());
    const el = document.getElementById("navXp");
    if (el) el.textContent = `⚡ ${s.xp} XP · ${s.rank}`;
  } catch (_) {}
}

function awardXP(amount, reason) {
  DB.init()
    .then(() => DB.addXP(getCurrentUserEmail(), amount))
    .then(s => {
      const el = document.getElementById("navXp");
      if (el) el.textContent = `⚡ ${s.xp} XP · ${s.rank}`;
      const toast = document.getElementById("xpToast");
      if (toast) {
        toast.textContent = `⚡ +${amount} XP · ${reason}`;
        toast.classList.add("show");
        setTimeout(() => toast.classList.remove("show"), 2400);
      }
    })
    .catch(() => {});
}

// ============================================================
// HERO ANIMATED CODE
// ============================================================
function renderHeroCode() {
  const el = document.getElementById("heroCode");
  const lang = LANGUAGES.find(l => l.id === activeLangId);
  if (!el || !lang) return;
  typewriterEffect(el, lang.heroCode, 18);
}

function typewriterEffect(el, text, speed = 20) {
  if (heroTypeTimer) clearInterval(heroTypeTimer);
  el.textContent = "";
  const chars = Array.from(text);
  let i = 0;
  heroTypeTimer = setInterval(() => {
    if (i < chars.length) {
      el.textContent += chars[i++];
    } else {
      clearInterval(heroTypeTimer);
      heroTypeTimer = null;
    }
  }, speed);
}

// ============================================================
// LANGUAGE SUBNAV & GRID
// ============================================================
function renderLangSubnav() {
  const subnav = document.getElementById("langSubnav");
  if (!subnav) return;
  subnav.innerHTML = LANGUAGES.map(l => `
    <button class="subnav-item ${l.id === activeLangId ? "active" : ""}"
            id="subnav-${l.id}"
            onclick="selectLanguage('${l.id}', true)">
      ${l.name}
    </button>
  `).join("");
}

const LANG_LOGOS = {
  python:     "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
  javascript: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
  java:       "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg",
  cpp:        "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg",
  csharp:     "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg",
  html:       "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
  css:        "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg",
  typescript: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
  rust:       "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/rust/rust-original.svg",
  go:         "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/go/go-original.svg",
};

function renderLanguageGrid() {
  const grid = document.getElementById("langGrid");
  grid.innerHTML = LANGUAGES.map(l => `
    <div class="lang-card ${l.id === activeLangId ? "active" : ""}"
         id="langCard-${l.id}"
         onclick="selectLanguage('${l.id}', true)">
      <div class="lang-emoji">
        <img src="${LANG_LOGOS[l.id] || ""}" alt="${l.name} logo" class="lang-logo ${l.id === "rust" ? "lang-logo-invert" : ""}" />
      </div>
      <div class="lang-name">${l.name}</div>
      <div class="lang-desc">${l.desc}</div>
    </div>
  `).join("");
}

function selectLanguage(id, scrollToLessons = false) {
  activeLangId = id;
  activeLesson = 0;

  // Update active card & subnav
  document.querySelectorAll(".lang-card").forEach(c => c.classList.remove("active"));
  const card = document.getElementById(`langCard-${id}`);
  if (card) {
    card.classList.add("active");
    if (scrollToLessons) {
      card.classList.remove("lang-card-pop");
      void card.offsetWidth;
      card.classList.add("lang-card-pop");
      card.addEventListener("animationend", () => card.classList.remove("lang-card-pop"), { once: true });
    }
  }

  document.querySelectorAll(".subnav-item").forEach(c => c.classList.remove("active"));
  const sub = document.getElementById(`subnav-${id}`);
  if (sub) {
    sub.classList.add("active");
    sub.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }

  // Update hero code window
  const lang = LANGUAGES.find(l => l.id === id);
  if (lang) {
    document.querySelector(".code-window-title").textContent = lang.heroFile;
    typewriterEffect(document.getElementById("heroCode"), lang.heroCode, 12);
  }

  // Update lessons & load DB progress + quiz history
  renderLessonSidebar();
  renderLesson(0, false);
  loadLangProgress(id);
  renderQuizHistory();

  // Update quiz titles
  document.getElementById("lessonLangTitle").textContent = lang ? lang.name : id;
  document.getElementById("quizLangTitle").textContent   = lang ? lang.name : id;
  resetQuizUI();

  // Update playground language if it matches
  const pgSelect = document.getElementById("pgLang");
  if ([...pgSelect.options].some(o => o.value === id)) {
    pgSelect.value = id;
    changePgLang();
  }

  if (scrollToLessons) {
    const lessonSec = document.getElementById("lesson-section");
    if (lessonSec) {
      lessonSec.style.display = "block";
      lessonSec.classList.remove("lesson-pop");
      void lessonSec.offsetWidth;
      lessonSec.classList.add("lesson-pop");
      lessonSec.scrollIntoView({ behavior: "smooth" });
    }
  }
}

// ============================================================
// PROGRESS & LESSONS (Backed by IndexedDB)
// ============================================================
let progressCache = {};

function getCurrentUserEmail() {
  try {
    const u = JSON.parse(localStorage.getItem("cl_user") || "null");
    return u && u.email ? u.email.toLowerCase() : "guest";
  } catch (_) {
    return "guest";
  }
}

async function loadLangProgress(langId) {
  try {
    await DB.init();
    progressCache[langId] = await DB.getProgress(getCurrentUserEmail(), langId);
  } catch (_) {
    progressCache[langId] = [];
  }
  renderLessonSidebar();
}

function markLessonDone(langId, index) {
  if (!progressCache[langId]) progressCache[langId] = [];
  const isNew = !progressCache[langId].includes(index);
  if (isNew) {
    progressCache[langId].push(index);
    awardXP(25, "Topic Completed");
  }
  updateProgressUI();
  DB.markLessonDone(getCurrentUserEmail(), langId, index).catch(() => {});
}

function updateProgressUI() {
  const lessons = LESSONS[activeLangId] || [];
  const done = (progressCache[activeLangId] || []).length;
  const total = lessons.length;
  const pct = total ? Math.round((done / total) * 100) : 0;

  const fill = document.getElementById("lessonProgressFill");
  const text = document.getElementById("lessonProgressText");
  if (fill) fill.style.width = `${pct}%`;
  if (text) text.textContent = `${done} / ${total} topics completed (${pct}%)`;
}

function renderLessonSidebar() {
  const sidebar = document.getElementById("lessonSidebar");
  const lessons = LESSONS[activeLangId] || [];
  const doneList = progressCache[activeLangId] || [];
  sidebar.innerHTML = lessons.map((l, i) => `
    <div class="lesson-sidebar-item ${i === activeLesson ? "active" : ""}"
         id="lessonSidebarItem-${i}"
         onclick="renderLesson(${i})">
      <span>${l.icon}</span>
      <span>${l.title}</span>
      ${doneList.includes(i) ? `<span class="sidebar-check">✓</span>` : ""}
    </div>
  `).join("") || `<div class="lesson-sidebar-item">Coming soon!</div>`;
  updateProgressUI();
}

function renderLesson(index, award = true) {
  const lessons = LESSONS[activeLangId] || [];
  if (!lessons.length) return;
  if (index < 0) index = 0;
  if (index >= lessons.length) index = lessons.length - 1;

  activeLesson = index;
  if (award) markLessonDone(activeLangId, index);
  renderLessonSidebar();

  const lesson = lessons[index];
  const content = document.getElementById("lessonContent");

  const explainedHtml = lesson.explained && lesson.explained.length
    ? `<h3 class="lesson-subtitle">Example Explained</h3>
       <div class="lesson-explained">
         <ul>${lesson.explained.map(item => `<li>${item}</li>`).join("")}</ul>
       </div>`
    : "";

  const tableHtml = lesson.table
    ? `<h3 class="lesson-subtitle">${lesson.table.title || "Quick Reference"}</h3>
       <div class="lesson-table-wrap">
         <table class="lesson-table">
           <thead><tr>${lesson.table.headers.map(h => `<th>${h}</th>`).join("")}</tr></thead>
           <tbody>${lesson.table.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody>
         </table>
       </div>`
    : "";

  const tipHtml = lesson.tip
    ? `<div class="lesson-tip"><strong>💡 Pro Tip:</strong> ${lesson.tip}</div>`
    : "";

  content.innerHTML = `
    <h2 class="lesson-title">${lesson.icon} ${lesson.title}</h2>
    <div class="lesson-body">${lesson.body}</div>
    <div class="lesson-code-block">
      <div class="lesson-code-header">
        <span>Example</span>
        <button class="btn-try-it" onclick="tryLessonCode()">▶ Try it Yourself »</button>
      </div>
      <pre>${escapeHtml(lesson.code)}</pre>
    </div>
    ${explainedHtml}
    ${tableHtml}
    ${tipHtml}
    <div class="lesson-nav">
      ${index > 0
        ? `<button class="btn-sm" onclick="renderLesson(${index - 1})">← Previous</button>`
        : ""}
      ${index < lessons.length - 1
        ? `<button class="btn-sm next" onclick="renderLesson(${index + 1})">Next →</button>`
        : `<button class="btn-sm next" onclick="startQuiz()">Take Quiz →</button>`}
    </div>
  `;

  // Smooth scroll to lesson on small screens
  if (window.innerWidth < 900) {
    content.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // 3D popup animation for lesson text
  content.classList.remove("lesson-pop");
  void content.offsetWidth;
  content.classList.add("lesson-pop");
}

function tryLessonCode() {
  const lessons = LESSONS[activeLangId] || [];
  const lesson = lessons[activeLesson];
  if (!lesson) return;

  const pgSelect = document.getElementById("pgLang");
  if ([...pgSelect.options].some(o => o.value === activeLangId)) {
    pgSelect.value = activeLangId;
    currentPgLang = activeLangId;
  }
  document.getElementById("codeEditor").value = lesson.code;
  runCode();
  document.getElementById("playground").scrollIntoView({ behavior: "smooth" });
}

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// ============================================================
// QUIZ
// ============================================================
function resetQuizUI() {
  document.getElementById("quizStartScreen").style.display = "flex";
  document.getElementById("quizActive").style.display = "none";
  document.getElementById("quizResult").style.display = "none";
  document.querySelector(".quiz-container").style.alignItems = "center";
  quizIndex = 0; quizScore = 0;
}

function startQuiz() {
  const qs = QUIZZES[activeLangId];
  if (!qs || qs.length === 0) {
    alert("Quiz coming soon for this language!");
    return;
  }

  // Shuffle questions and pick up to 7
  quizQuestions = shuffleArray([...qs]).slice(0, Math.min(7, qs.length));
  quizIndex = 0; quizScore = 0;

  document.getElementById("quizStartScreen").style.display = "none";
  document.getElementById("quizResult").style.display = "none";
  document.getElementById("quizActive").style.display = "block";
  document.querySelector(".quiz-container").style.alignItems = "flex-start";

  renderQuizQuestion();

  document.getElementById("quiz-section").scrollIntoView({ behavior: "smooth" });
}

function renderQuizQuestion() {
  const q = quizQuestions[quizIndex];
  const total = quizQuestions.length;

  document.getElementById("quizProgressText").textContent = `Question ${quizIndex + 1} of ${total}`;
  document.getElementById("quizScoreLive").textContent = quizScore;
  document.getElementById("quizProgressFill").style.width = `${(quizIndex / total) * 100}%`;
  document.getElementById("quizQuestion").textContent = q.q;

  const optContainer = document.getElementById("quizOptions");
  optContainer.innerHTML = q.opts.map((opt, i) => `
    <button class="quiz-option" onclick="selectAnswer(${i})">${escapeHtml(opt)}</button>
  `).join("");
}

function selectAnswer(chosen) {
  const q = quizQuestions[quizIndex];
  const buttons = document.getElementById("quizOptions").querySelectorAll(".quiz-option");

  // Disable all
  buttons.forEach(b => b.setAttribute("disabled", true));

  // Mark correct / wrong
  buttons[q.ans].classList.add("correct");
  if (chosen !== q.ans) {
    buttons[chosen].classList.add("wrong");
  } else {
    quizScore++;
    document.getElementById("quizScoreLive").textContent = quizScore;
  }

  // Advance after short delay
  setTimeout(() => {
    quizIndex++;
    if (quizIndex < quizQuestions.length) {
      renderQuizQuestion();
    } else {
      showQuizResult();
    }
  }, 1100);
}

function showQuizResult() {
  document.getElementById("quizActive").style.display = "none";
  document.getElementById("quizResult").style.display = "flex";
  document.querySelector(".quiz-container").style.alignItems = "center";

  const total = quizQuestions.length;
  const pct   = Math.round((quizScore / total) * 100);

  let emoji, title, desc;
  if (pct === 100)       { emoji = "🏆"; title = "Perfect Score!";    desc = "You nailed every question. Outstanding!"; }
  else if (pct >= 70)    { emoji = "🎉"; title = "Great Job!";        desc = "Solid understanding — keep it up!"; }
  else if (pct >= 40)    { emoji = "📚"; title = "Good Effort!";      desc = "Review the lessons and try again!"; }
  else                   { emoji = "💪"; title = "Keep Practicing!";  desc = "Go back to the lessons and try again."; }

  document.getElementById("resultEmoji").textContent = emoji;
  document.getElementById("resultTitle").textContent = title;
  document.getElementById("resultDesc").textContent  = desc;
  document.getElementById("resultScore").textContent = `${quizScore} / ${total} (${pct}%)`;

  document.getElementById("quizProgressFill").style.width = "100%";

  DB.saveQuizResult(getCurrentUserEmail(), activeLangId, quizScore, total, pct)
    .then(() => {
      if (quizScore > 0) awardXP(quizScore * 10, "Quiz Completed");
      renderQuizHistory();
    })
    .catch(() => {});
}

async function renderQuizHistory() {
  const box = document.getElementById("quizHistory");
  if (!box) return;
  try {
    await DB.init();
    const results = await DB.getQuizResults(getCurrentUserEmail(), activeLangId);
    if (!results.length) {
      box.innerHTML = "";
      return;
    }
    const recent = results.slice(0, 3);
    box.innerHTML = `
      <div class="quiz-history-title">📊 Your Recent Scores</div>
      <div class="quiz-history-list">
        ${recent.map(r => `
          <span class="quiz-history-pill">${r.score}/${r.total} (${r.pct}%)</span>
        `).join("")}
      </div>
    `;
  } catch (_) {
    box.innerHTML = "";
  }
}

// ============================================================
// PLAYGROUND
// ============================================================
let currentPgLang = "python";

async function initPlayground() {
  currentPgLang = "python";
  await loadPgSnippet("python");
}

async function loadPgSnippet(lang) {
  let saved = null;
  try {
    await DB.init();
    saved = await DB.getSnippet(getCurrentUserEmail(), lang);
  } catch (_) {}
  document.getElementById("codeEditor").value =
    saved !== null ? saved : (PLAYGROUND_DEFAULTS[lang] || `// No default for ${lang}`);
}

async function changePgLang() {
  currentPgLang = document.getElementById("pgLang").value;
  await loadPgSnippet(currentPgLang);
  document.getElementById("outputBox").innerHTML = `<span class="output-hint">Click ▶ Run to see output</span>`;
}

async function savePlaygroundSnippet() {
  const btn = document.getElementById("pgSaveBtn");
  const code = document.getElementById("codeEditor").value;
  try {
    await DB.init();
    await DB.saveSnippet(getCurrentUserEmail(), currentPgLang, code);
    awardXP(15, "Snippet Saved");
    if (btn) {
      btn.textContent = "✅ Saved!";
      setTimeout(() => { btn.textContent = "💾 Save"; }, 1400);
    }
  } catch (_) {}
}

function resetCode() {
  document.getElementById("codeEditor").value = PLAYGROUND_DEFAULTS[currentPgLang] || "";
  document.getElementById("outputBox").innerHTML = `<span class="output-hint">Click ▶ Run to see output</span>`;
}

function runCode() {
  const code = document.getElementById("codeEditor").value.trim();
  const outputBox = document.getElementById("outputBox");

  if (!code) {
    outputBox.innerHTML = `<span class="output-hint">Nothing to run!</span>`;
    return;
  }

  if (currentPgLang === "javascript") {
    runJavaScript(code, outputBox);
  } else if (currentPgLang === "html" || currentPgLang === "css") {
    runHTML(code, outputBox);
  } else if (currentPgLang === "python") {
    runPythonSim(code, outputBox);
  } else {
    // For Java, C++, etc. — simulate based on the default code
    runStaticSim(code, outputBox, currentPgLang);
  }
}

function runJavaScript(code, outputBox) {
  const logs = [];
  const originalLog = console.log;
  const originalError = console.error;
  const originalWarn = console.warn;

  console.log   = (...args) => logs.push({ type: "log",   text: args.map(safeStr).join(" ") });
  console.error = (...args) => logs.push({ type: "error", text: args.map(safeStr).join(" ") });
  console.warn  = (...args) => logs.push({ type: "warn",  text: args.map(safeStr).join(" ") });

  try {
    // eslint-disable-next-line no-new-func
    new Function(code)();
    renderLogs(logs, outputBox);
  } catch (err) {
    renderLogs(logs, outputBox);
    outputBox.innerHTML += `\n<span class="output-error">❌ ${escapeHtml(err.message)}</span>`;
  } finally {
    console.log   = originalLog;
    console.error = originalError;
    console.warn  = originalWarn;
  }
}

function renderLogs(logs, box) {
  if (!logs.length) {
    box.innerHTML = `<span class="output-hint">Code ran with no output.</span>`;
    return;
  }
  box.innerHTML = logs.map(l => {
    const cls = l.type === "error" ? "output-error" : (l.type === "warn" ? "" : "output-ok");
    return `<span class="${cls}">${escapeHtml(l.text)}</span>`;
  }).join("\n");
}

function runHTML(code, outputBox) {
  // Create an iframe to preview HTML/CSS cleanly
  outputBox.innerHTML = "";
  const iframe = document.createElement("iframe");
  iframe.style.cssText = "width:100%;height:100%;min-height:360px;border:none;background:white;border-radius:8px;display:block;";
  iframe.sandbox = "allow-scripts";
  iframe.srcdoc = code;
  outputBox.appendChild(iframe);
}

function runPythonSim(code, outputBox) {
  // Basic Python simulation for common patterns
  const lines = [];

  try {
    // Extract print() calls and simulate
    const result = simulatePython(code);
    if (result.output.length) {
      outputBox.innerHTML = result.output.map(l => `<span class="output-ok">${escapeHtml(l)}</span>`).join("\n");
    } else {
      outputBox.innerHTML = `<span class="output-hint">Code ran with no visible output.\n(Note: Python runs in simulation mode)</span>`;
    }
    if (result.error) {
      outputBox.innerHTML += `\n<span class="output-error">❌ ${escapeHtml(result.error)}</span>`;
    }
  } catch(e) {
    outputBox.innerHTML = `<span class="output-error">❌ Simulation error: ${escapeHtml(e.message)}</span>`;
  }
}

function simulatePython(code) {
  const output = [];
  let error = null;

  // Simple variable store
  const vars = {};

  // Extract and run lines
  const lines = code.split("\n");

  for (let raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;

    // Simple print() extraction
    const printMatch = line.match(/^print\((.+)\)$/);
    if (printMatch) {
      try {
        const val = evalPythonExpr(printMatch[1], vars);
        output.push(String(val));
      } catch(e) {
        output.push(`[print] ${line}`);
      }
      continue;
    }

    // Simple assignment: x = value
    const assignMatch = line.match(/^(\w+)\s*=\s*(.+)$/);
    if (assignMatch && !line.includes("def ") && !line.includes("for ") && !line.includes("if ")) {
      try {
        vars[assignMatch[1]] = evalPythonExpr(assignMatch[2], vars);
      } catch(e) {}
    }
  }

  // Fallback: if no output generated, run via JS transpile attempt
  if (!output.length) {
    const jsCode = code
      .replace(/print\((.+)\)/g, 'console.log($1)')
      .replace(/f"([^"]*)"/g, (_, inner) => '`' + inner.replace(/\{(\w+)\}/g, '${$1}') + '`')
      .replace(/True/g, 'true').replace(/False/g, 'false').replace(/None/g, 'null')
      .replace(/def (\w+)\(([^)]*)\):/g, 'function $1($2) {')
      .replace(/elif (.+):/g, '} else if ($1) {')
      .replace(/else:/g, '} else {');

    const logs = [];
    const orig = console.log;
    console.log = (...a) => logs.push(a.map(safeStr).join(" "));
    try { new Function(jsCode)(); } catch(e) { error = e.message; }
    console.log = orig;
    output.push(...logs);
  }

  return { output, error };
}

function evalPythonExpr(expr, vars) {
  expr = expr.trim();
  // String literals
  if ((expr.startsWith('"') && expr.endsWith('"')) ||
      (expr.startsWith("'") && expr.endsWith("'"))) {
    return expr.slice(1, -1);
  }
  // f-strings
  if (expr.startsWith('f"') || expr.startsWith("f'")) {
    let s = expr.slice(2, -1);
    s = s.replace(/\{(\w+)\}/g, (_, v) => vars[v] !== undefined ? vars[v] : `{${v}}`);
    return s;
  }
  // Number
  if (!isNaN(Number(expr))) return Number(expr);
  // Variable lookup
  if (vars[expr] !== undefined) return vars[expr];
  // type() calls
  if (expr.startsWith("type(")) {
    const inner = expr.slice(5, -1).trim();
    const v = vars[inner];
    if (typeof v === "number") return Number.isInteger(v) ? "<class 'int'>" : "<class 'float'>";
    if (typeof v === "string") return "<class 'str'>";
    if (typeof v === "boolean") return "<class 'bool'>";
    return "<class 'unknown'>";
  }
  return expr;
}

function runStaticSim(code, outputBox, lang) {
  const outputs = {
    java: [
      "Fibonacci sequence:",
      "0 1 1 2 3 5 8 13 21 34",
      "Done!"
    ],
    cpp: [
      "Fibonacci: 0 1 1 2 3 5 8 13 21 34",
    ]
  };

  const lines = outputs[lang];
  if (lines) {
    outputBox.innerHTML = lines.map(l => `<span class="output-ok">${escapeHtml(l)}</span>`).join("\n");
  } else {
    outputBox.innerHTML = `<span class="output-hint">⚠️ ${lang.toUpperCase()} requires a compiler to run.\nThis is a preview environment.\nTry JavaScript or Python!</span>`;
  }
}

function safeStr(v) {
  if (Array.isArray(v)) return "[" + v.map(safeStr).join(", ") + "]";
  if (typeof v === "object" && v !== null) return JSON.stringify(v);
  return String(v);
}

// ============================================================
// UTILS
// ============================================================
function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// ============================================================
// DATABASE 3D PARTICLE SPHERE & LIVE INSPECTOR
// ============================================================
let activeDbStore = "users";
let dbCache = { users: [], progress: [], quiz_results: [], snippets: [] };

const DB_STORE_COLORS = {
  users: "#7c6fff",
  progress: "#38d9a9",
  quiz_results: "#e0af68",
  snippets: "#7dcfff"
};

function initDbSphere() {
  refreshDbVisualizer();
  startParticleSphere();
}

async function refreshDbVisualizer() {
  try {
    await DB.init();
    const me = getCurrentUserEmail();
    const stores = ["users", "progress", "quiz_results", "snippets"];
    for (const s of stores) {
      const all = await DB.getAll(s);
      // Private: only show records belonging to the currently logged-in user
      dbCache[s] = all.filter(r => (r.email || "").toLowerCase() === me);
      const badge = document.getElementById(`dbCount-${s}`);
      if (badge) badge.textContent = dbCache[s].length;
    }
    renderDbRecords();
  } catch (err) {
    const box = document.getElementById("dbRecords");
    if (box) box.innerHTML = `<span class="output-error">Could not read IndexedDB: ${escapeHtml(err.message)}</span>`;
  }
}

function selectDbStore(storeName) {
  activeDbStore = storeName;
  const order = ["users", "progress", "quiz_results", "snippets"];
  document.querySelectorAll(".db-tab").forEach((btn, i) => {
    btn.classList.toggle("active", order[i] === storeName);
  });
  renderDbRecords();
}

function renderDbRecords() {
  const box = document.getElementById("dbRecords");
  if (!box) return;
  const rows = dbCache[activeDbStore] || [];

  if (!rows.length) {
    box.innerHTML = `<span class="output-hint">No records in <b>${activeDbStore}</b> yet. Interact with the site and click ↻ Refresh!</span>`;
    return;
  }

  box.innerHTML = rows.slice(0, 25).map(r => {
    if (activeDbStore === "users") {
      return `
        <div class="db-row">
          <div class="db-row-head"><span>👤 ${escapeHtml(r.name || "User")}</span><span style="color:#7c6fff">${escapeHtml(r.email)}</span></div>
          <div class="db-row-meta">joined: ${r.joined ? new Date(r.joined).toLocaleString() : "—"}</div>
        </div>`;
    }
    if (activeDbStore === "progress") {
      return `
        <div class="db-row">
          <div class="db-row-head"><span>📖 ${escapeHtml(r.langId.toUpperCase())}</span><span style="color:#38d9a9">${(r.completed || []).length} topics done</span></div>
          <div class="db-row-meta">user: ${escapeHtml(r.email)} · lessons: [${(r.completed || []).join(", ")}]</div>
        </div>`;
    }
    if (activeDbStore === "quiz_results") {
      return `
        <div class="db-row">
          <div class="db-row-head"><span>🧠 ${escapeHtml(r.langId.toUpperCase())} Quiz</span><span style="color:#e0af68">${r.score}/${r.total} (${r.pct}%)</span></div>
          <div class="db-row-meta">user: ${escapeHtml(r.email)} · ${new Date(r.takenAt).toLocaleString()}</div>
        </div>`;
    }
    return `
      <div class="db-row">
        <div class="db-row-head"><span>💾 ${escapeHtml(r.langId.toUpperCase())} Snippet</span><span style="color:#7dcfff">${(r.code || "").length} chars</span></div>
        <div class="db-row-meta">${escapeHtml((r.code || "").slice(0, 90).replace(/\n/g, " "))}…</div>
      </div>`;
  }).join("");
}

function startParticleSphere() {
  const canvas = document.getElementById("dbSphereCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  const W = canvas.width;
  const H = canvas.height;
  const CX = W / 2;
  const CY = H / 2;
  const RADIUS = 155;
  const COUNT = 260;

  const storeKeys = ["users", "progress", "quiz_results", "snippets"];
  const particles = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < COUNT; i++) {
    const y = 1 - (i / (COUNT - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = goldenAngle * i;
    const x = Math.cos(theta) * r;
    const z = Math.sin(theta) * r;
    const store = storeKeys[i % storeKeys.length];
    particles.push({ x, y, z, store, phase: Math.random() * Math.PI * 2 });
  }

  let rotX = 0.25;
  let rotY = 0;
  let velX = 0.002;
  let velY = 0.005;
  let dragging = false;
  let lastX = 0;
  let lastY = 0;

  canvas.addEventListener("pointerdown", e => {
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
  });
  window.addEventListener("pointerup", () => { dragging = false; });
  canvas.addEventListener("pointermove", e => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    velY = dx * 0.004;
    velX = dy * 0.004;
    rotY += velY;
    rotX += velX;
    lastX = e.clientX;
    lastY = e.clientY;
  });

  function draw(time) {
    ctx.clearRect(0, 0, W, H);

    if (!dragging) {
      rotY += 0.0045;
      rotX += Math.sin(time * 0.0005) * 0.0012;
    }

    const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
    const cosX = Math.cos(rotX), sinX = Math.sin(rotX);

    const projected = particles.map(p => {
      // Rotate Y then X
      const x1 = p.x * cosY - p.z * sinY;
      const z1 = p.z * cosY + p.x * sinY;
      const y2 = p.y * cosX - z1 * sinX;
      const z2 = z1 * cosX + p.y * sinX;

      const scale = 380 / (380 - z2 * RADIUS);
      const sx = CX + x1 * RADIUS * scale;
      const sy = CY + y2 * RADIUS * scale;
      return { sx, sy, z: z2, scale, store: p.store, phase: p.phase };
    });

    projected.sort((a, b) => a.z - b.z);

    // Subtle wireframe links for active store particles
    const activePts = projected.filter(pt => pt.store === activeDbStore && pt.z > -0.2);
    ctx.lineWidth = 0.7;
    for (let i = 0; i < activePts.length; i++) {
      for (let j = i + 1; j < activePts.length; j++) {
        const dx = activePts[i].sx - activePts[j].sx;
        const dy = activePts[i].sy - activePts[j].sy;
        const dist = dx * dx + dy * dy;
        if (dist < 2600) {
          ctx.strokeStyle = DB_STORE_COLORS[activeDbStore] + "33";
          ctx.beginPath();
          ctx.moveTo(activePts[i].sx, activePts[i].sy);
          ctx.lineTo(activePts[j].sx, activePts[j].sy);
          ctx.stroke();
        }
      }
    }

    // Draw particles
    for (const pt of projected) {
      const isActive = pt.store === activeDbStore;
      const pulse = 1 + Math.sin(time * 0.003 + pt.phase) * 0.22;
      const size = (isActive ? 3.2 : 1.9) * pt.scale * pulse;
      const alpha = Math.max(0.18, Math.min(1, (pt.z + 1.2) / 2.2));

      ctx.globalAlpha = isActive ? alpha : alpha * 0.45;
      ctx.fillStyle = DB_STORE_COLORS[pt.store];
      ctx.beginPath();
      ctx.arc(pt.sx, pt.sy, size, 0, Math.PI * 2);
      ctx.fill();

      if (isActive && pt.z > 0.35) {
        ctx.globalAlpha = 0.18;
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, size * 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;

    // Center label showing active store & count
    const count = (dbCache[activeDbStore] || []).length;
    ctx.fillStyle = "rgba(238, 240, 248, 0.92)";
    ctx.font = "700 13px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`CodeLearnDB · ${activeDbStore}`, CX, H - 22);
    ctx.fillStyle = DB_STORE_COLORS[activeDbStore];
    ctx.font = "600 12px Fira Code, monospace";
    ctx.fillText(`${count} record${count === 1 ? "" : "s"}`, CX, H - 6);

    requestAnimationFrame(draw);
  }

  requestAnimationFrame(draw);
}



// ============================================================
// 3D INTERACTIONS & GSAP ANIMATIONS
// ============================================================
(function init3DAndMotion() {
  // 1. Hero Dynamic Typing Effect
  const typingEl = document.getElementById("heroTyping");
  if (typingEl) {
    const phrases = ["Any Language.", "Real Projects.", "Clean Code.", "Your Pace."];
    let pIdx = 0, cIdx = phrases[0].length, deleting = true;
    setTimeout(function tick() {
      const current = phrases[pIdx];
      if (deleting) {
        cIdx--;
        typingEl.textContent = current.slice(0, cIdx);
        if (cIdx === 0) {
          deleting = false;
          pIdx = (pIdx + 1) % phrases.length;
          setTimeout(tick, 350);
          return;
        }
        setTimeout(tick, 45);
      } else {
        cIdx++;
        typingEl.textContent = current.slice(0, cIdx);
        if (cIdx === current.length) {
          deleting = true;
          setTimeout(tick, 2000);
          return;
        }
        setTimeout(tick, 75);
      }
    }, 2200);
  }

  // 2. 3D Mouse-Tilt for Language Cards
  const grid = document.getElementById("langGrid");
  if (grid && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    grid.addEventListener("mousemove", (e) => {
      const card = e.target.closest(".lang-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-y * 12).toFixed(2)}deg) rotateY(${(x * 12).toFixed(2)}deg) translateY(-5px) scale3d(1.02,1.02,1.02)`;
    });
    grid.addEventListener("mouseleave", () => {
      grid.querySelectorAll(".lang-card").forEach((c) => (c.style.transform = ""));
    }, true);
    grid.addEventListener("mouseout", (e) => {
      const card = e.target.closest(".lang-card");
      if (card && !card.contains(e.relatedTarget)) {
        card.style.transform = "";
      }
    });
  }

  // 3. 3D Mouse-Tilt for Hero Code Window
  const heroSection = document.getElementById("hero");
  const codeWin = document.querySelector(".code-window");
  if (heroSection && codeWin && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    heroSection.addEventListener("mousemove", (e) => {
      const rect = heroSection.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      codeWin.style.transform = `rotateY(${(x * 10).toFixed(2)}deg) rotateX(${(-y * 8).toFixed(2)}deg)`;
    });
    heroSection.addEventListener("mouseleave", () => {
      codeWin.style.transform = "";
    });
  }

  // 4. GSAP ScrollTrigger & Magnetic Buttons
  window.addEventListener("DOMContentLoaded", () => {
    if (typeof gsap !== "undefined") {
      if (typeof ScrollTrigger !== "undefined") {
        gsap.registerPlugin(ScrollTrigger);
        gsap.utils.toArray(".section-header").forEach((el) => {
          gsap.from(el, {
            y: 32, opacity: 0, duration: 0.9, ease: "power4.out",
            scrollTrigger: { trigger: el, start: "top 86%", once: true }
          });
        });
        gsap.from(".lang-card", {
          y: 36, opacity: 0, duration: 0.75, stagger: 0.06, ease: "power4.out",
          scrollTrigger: { trigger: "#langGrid", start: "top 84%", once: true }
        });
      }
      // Magnetic Buttons
      document.querySelectorAll("[data-magnetic]").forEach((btn) => {
        btn.addEventListener("mousemove", (e) => {
          const rect = btn.getBoundingClientRect();
          const x = (e.clientX - rect.left - rect.width / 2) * 0.28;
          const y = (e.clientY - rect.top - rect.height / 2) * 0.28;
          gsap.to(btn, { x, y, duration: 0.3, ease: "power3.out" });
        });
        btn.addEventListener("mouseleave", () => {
          gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.35)" });
        });
      });
    }
  });
})();

// ============================================================
// THREE.JS 3D HERO SCENE
// ============================================================
window.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("hero3dCanvas");
  if (!canvas || typeof THREE === "undefined") return;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x06080f, 0.075);

  const camera = new THREE.PerspectiveCamera(52, canvas.clientWidth / (canvas.clientHeight || 1), 0.1, 1000);
  camera.position.z = 5.8;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  function syncCanvasSize() {
    const host = canvas.parentElement || canvas;
    const w = host.clientWidth || window.innerWidth;
    const h = host.clientHeight || window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  syncCanvasSize();

  const knotGeo = new THREE.TorusKnotGeometry(1.45, 0.4, 160, 28);
  const knotMat = new THREE.MeshStandardMaterial({
    color: 0x7c6fff,
    emissive: 0x241a5e,
    emissiveIntensity: 0.65,
    metalness: 0.4,
    roughness: 0.3,
    wireframe: true,
    transparent: true,
    opacity: 0.28
  });
  const knot = new THREE.Mesh(knotGeo, knotMat);
  knot.position.set(1.7, 0.1, -0.6);
  scene.add(knot);

  const icoGeo = new THREE.IcosahedronGeometry(0.85, 1);
  const icoMat = new THREE.MeshStandardMaterial({
    color: 0x38d9a9,
    emissive: 0x0b3d2e,
    emissiveIntensity: 0.6,
    metalness: 0.35,
    roughness: 0.25,
    wireframe: true,
    transparent: true,
    opacity: 0.34
  });
  const ico = new THREE.Mesh(icoGeo, icoMat);
  ico.position.set(-2.2, -0.5, -1.2);
  scene.add(ico);

  const pCount = 260;
  const pPos = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount * 3; i++) pPos[i] = (Math.random() - 0.5) * 14;
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
  const pMat = new THREE.PointsMaterial({
    color: 0x9d94ff,
    size: 0.036,
    transparent: true,
    opacity: 0.55,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const particles = new THREE.Points(pGeo, pMat);
  scene.add(particles);

  scene.add(new THREE.AmbientLight(0x1e2240, 0.9));
  scene.add(new THREE.HemisphereLight(0x9d94ff, 0x06080f, 0.6));
  const light1 = new THREE.PointLight(0x7c6fff, 2.2, 22);
  light1.position.set(4, 4, 4);
  scene.add(light1);
  const light2 = new THREE.PointLight(0x38d9a9, 1.8, 22);
  light2.position.set(-4, -3, 3);
  scene.add(light2);

  let mouseX = 0, mouseY = 0;
  window.addEventListener("mousemove", (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  window.addEventListener("resize", syncCanvasSize);
  if (typeof ResizeObserver !== "undefined" && canvas.parentElement) {
    new ResizeObserver(syncCanvasSize).observe(canvas.parentElement);
  }

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) {
    renderer.render(scene, camera);
    return;
  }

  let t = 0;
  function animate3D() {
    requestAnimationFrame(animate3D);
    t += 0.012;
    knot.rotation.x += 0.0025; knot.rotation.y += 0.0038;
    knot.position.y = 0.1 + Math.sin(t * 0.7) * 0.12;
    ico.rotation.x -= 0.003; ico.rotation.y += 0.0025;
    ico.position.y = -0.5 + Math.cos(t * 0.6) * 0.1;
    particles.rotation.y += 0.0005;
    camera.position.x += (mouseX * 0.55 - camera.position.x) * 0.04;
    camera.position.y += (-mouseY * 0.35 - camera.position.y) * 0.04;
    camera.lookAt(scene.position);
    renderer.render(scene, camera);
  }
  animate3D();
});


// ============================================================
// UI LANGUAGE SWITCHER (EN / FIL / JA / KO / ID)
// ============================================================
const UI_TRANSLATIONS = {
  en: {
    navHome: "Home", navLanguages: "Languages", navLessons: "Lessons", navQuiz: "Quiz", navPlayground: "Playground",
    heroBadge: "🚀 Free & Interactive",
    heroSub: "Pick a programming language, follow structured lessons, and test your knowledge with quizzes. All in one place.",
    browseBtn: "Browse Languages", tryPgBtn: "Try Playground",
    chooseLangTitle: "Choose a Language", chooseLangSub: "Start with any language. Each comes with lessons and a quiz.",
    quizReady: "Ready to test yourself?", quizStartSub: "Select a language above, then start the quiz!", startQuizBtn: "Start Quiz",
    pgTitle: "🛝 Code Playground", pgSub: "Write code, see the output instantly — no setup needed"
  },
  tl: {
    navHome: "Home", navLanguages: "Mga Wika", navLessons: "Mga Aralin", navQuiz: "Pagsusulit", navPlayground: "Playground",
    heroBadge: "🚀 Libre at Interaktibo",
    heroSub: "Pumili ng programming language, sundan ang mga aralin, at subukan ang iyong kaalaman sa mga quiz. Lahat sa isang lugar.",
    browseBtn: "Tingnan ang mga Wika", tryPgBtn: "Subukan ang Playground",
    chooseLangTitle: "Pumili ng Wika", chooseLangSub: "Magsimula sa anumang wika. Bawat isa ay may mga aralin at quiz.",
    quizReady: "Handa ka na bang subukan ang sarili mo?", quizStartSub: "Pumili ng wika sa itaas, pagkatapos ay simulan ang quiz!", startQuizBtn: "Simulan ang Quiz",
    pgTitle: "🛝 Code Playground", pgSub: "Magsulat ng code at makita agad ang resulta — walang kailangang setup"
  },
  ja: {
    navHome: "ホーム", navLanguages: "言語", navLessons: "レッスン", navQuiz: "クイズ", navPlayground: "プレイグラウンド",
    heroBadge: "🚀 無料・インタラクティブ",
    heroSub: "プログラミング言語を選び、体系的なレッスンとクイズで知識を試しましょう。すべてがここに。",
    browseBtn: "言語を見る", tryPgBtn: "プレイグラウンドを試す",
    chooseLangTitle: "言語を選択", chooseLangSub: "どの言語からでも始められます。レッスンとクイズ付き。",
    quizReady: "実力を試しますか？", quizStartSub: "上の言語を選んでクイズを始めましょう！", startQuizBtn: "クイズ開始",
    pgTitle: "🛝 コードプレイグラウンド", pgSub: "セットアップ不要でコードを書いてすぐに出力を確認"
  },
  ko: {
    navHome: "홈", navLanguages: "언어", navLessons: "강의", navQuiz: "퀴즈", navPlayground: "플레이그라운드",
    heroBadge: "🚀 무료 & 인터랙티브",
    heroSub: "프로그래밍 언어를 선택하고 체계적인 강의와 퀴즈로 실력을 키워보세요. 한곳에서 모두 가능합니다.",
    browseBtn: "언어 둘러보기", tryPgBtn: "플레이그라운드 체험",
    chooseLangTitle: "언어 선택", chooseLangSub: "원하는 언어로 시작하세요. 각 언어마다 강의와 퀴즈가 제공됩니다.",
    quizReady: "실력을 테스트할 준비가 되셨나요?", quizStartSub: "위에서 언어를 선택한 후 퀴즈를 시작하세요!", startQuizBtn: "퀴즈 시작",
    pgTitle: "🛝 코드 플레이그라운드", pgSub: "별도 설정 없이 코드를 작성하고 즉시 결과를 확인하세요"
  },
  id: {
    navHome: "Beranda", navLanguages: "Bahasa", navLessons: "Pelajaran", navQuiz: "Kuis", navPlayground: "Playground",
    heroBadge: "🚀 Gratis & Interaktif",
    heroSub: "Pilih bahasa pemrograman, ikuti pelajaran terstruktur, dan uji pengetahuanmu dengan kuis. Semua di satu tempat.",
    browseBtn: "Pilih Bahasa", tryPgBtn: "Coba Playground",
    chooseLangTitle: "Pilih Bahasa", chooseLangSub: "Mulai dengan bahasa apa saja. Masing-masing dilengkapi pelajaran dan kuis.",
    quizReady: "Siap menguji dirimu?", quizStartSub: "Pilih bahasa di atas, lalu mulai kuisnya!", startQuizBtn: "Mulai Kuis",
    pgTitle: "🛝 Code Playground", pgSub: "Tulis kode dan lihat hasilnya langsung — tanpa perlu setup"
  }
};

function setUiLang(lang) {
  const t = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.en;
  localStorage.setItem("cl_ui_lang", lang);

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (t[key]) el.textContent = t[key];
  });

  const badge = document.querySelector(".hero .badge");
  if (badge) badge.textContent = t.heroBadge;
  const heroSub = document.querySelector(".hero-sub");
  if (heroSub) heroSub.textContent = t.heroSub;
  const browseBtn = document.querySelector(".hero-btns .btn-primary");
  if (browseBtn) browseBtn.textContent = t.browseBtn;
  const tryPgBtn = document.querySelector(".hero-btns .btn-ghost");
  if (tryPgBtn) tryPgBtn.textContent = t.tryPgBtn;

  const langH2 = document.querySelector("#languages .section-header h2");
  if (langH2) langH2.textContent = t.chooseLangTitle;
  const langP = document.querySelector("#languages .section-header p");
  if (langP) langP.textContent = t.chooseLangSub;

  const quizH3 = document.querySelector("#quizStartScreen h3");
  if (quizH3) quizH3.textContent = t.quizReady;
  const quizP = document.querySelector("#quizStartScreen p");
  if (quizP) quizP.textContent = t.quizStartSub;
  const quizBtn = document.querySelector("#quizStartScreen .btn-primary");
  if (quizBtn) quizBtn.textContent = t.startQuizBtn;

  const pgH2 = document.querySelector("#playground .section-header h2");
  if (pgH2) pgH2.textContent = t.pgTitle;
  const pgP = document.querySelector("#playground .section-header p");
  if (pgP) pgP.textContent = t.pgSub;
}

window.addEventListener("DOMContentLoaded", () => {
  const saved = localStorage.getItem("cl_ui_lang") || "en";
  const sel = document.getElementById("uiLangSelect");
  if (sel) sel.value = saved;
  if (saved !== "en") setUiLang(saved);
});
