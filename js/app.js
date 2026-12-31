/* =========================================================
 * 全局播放控制
 * readToken / sylToken：朗读序列号，快速连点时旧链自动退出
 * ========================================================= */
let readToken = 0;
let sylToken = 0;
let currentAudio = null;

function stopCurrentAudio() {
  if (currentAudio) { currentAudio.pause(); currentAudio = null; }
}

function stopAllPlayback() {
  readToken++;
  sylToken++;
  stopCurrentAudio();
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  document.querySelectorAll(".syl.active").forEach(s => s.classList.remove("active"));
  document.querySelectorAll(".dlg-line.playing").forEach(s => s.classList.remove("playing"));
}

/* 播放一个音频 URL，成功播完 resolve(true)，失败 resolve(false) */
function playAudioUrl(url, rate) {
  return new Promise(resolve => {
    const a = new Audio(url);
    currentAudio = a;
    a.playbackRate = rate || 1;
    const done = ok => { if (currentAudio === a) currentAudio = null; resolve(ok); };
    a.onended = () => done(true);
    a.onerror = () => done(false);
    a.play().catch(() => done(false));
  });
}

/* 浏览器语音朗读（Web Speech），返回 Promise 便于串联 */
function speakTTS(text, rate) {
  return new Promise(resolve => {
    if (!("speechSynthesis" in window)) { resolve(false); return; }
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = rate || 1;
    u.pitch = 1;
    u.onend = () => resolve(true);
    u.onerror = () => resolve(false);
    window.speechSynthesis.speak(u);
  });
}

/* 统一发音链路：本地真人 MP3 → 在线真人发音 → 浏览器语音兜底 */
async function playText(text, rate, localPath) {
  stopAllPlayback();
  const my = readToken;
  if (localPath) {
    const ok = await playAudioUrl(localPath, rate);
    if (ok || my !== readToken) return;
  }
  const online = "https://dict.youdao.com/dictvoice?audio=" + encodeURIComponent(text) + "&type=2";
  const ok = await playAudioUrl(online, rate);
  if (ok || my !== readToken) return;
  await speakTTS(text, rate);
}

function speak(text, rate) { playText(text, rate, null); }

/* =========================================================
 * 数据工具
 * ========================================================= */
/* 展平某课程所有级别的单元：返回 [{level, unit}] */
function allUnits(course) {
  const out = [];
  (course.levels || []).forEach(level => {
    (level.units || []).forEach(unit => out.push({ level, unit }));
  });
  return out;
}
/* 全局查找单元（跨课程/级别） */
function findUnitAnywhere(unitId) {
  for (const c of COURSES) {
    for (const lv of (c.levels || [])) {
      const u = (lv.units || []).find(x => x.id === unitId);
      if (u) return { course: c, level: lv, unit: u };
    }
  }
  return null;
}

/* =========================================================
 * 学习进度记录（localStorage 标记已掌握）
 * ========================================================= */
const PROGRESS_KEY = "le_mastered_words";

function loadProgress() {
  try { return JSON.parse(localStorage.getItem(PROGRESS_KEY)) || {}; }
  catch (e) { return {}; }
}
function saveProgress(p) {
  try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(p)); } catch (e) {}
}
function isMastered(unitId, en) {
  const list = loadProgress()[unitId] || [];
  return list.indexOf(en) >= 0;
}
function masteredCount(unitId) {
  return (loadProgress()[unitId] || []).length;
}

function toggleMastered(btn) {
  const unitId = btn.dataset.unit;
  const en = btn.dataset.en;
  const p = loadProgress();
  const list = p[unitId] || (p[unitId] = []);
  const i = list.indexOf(en);
  const nowOn = i < 0;
  if (nowOn) list.push(en); else list.splice(i, 1);
  saveProgress(p);
  btn.classList.toggle("on", nowOn);
  btn.textContent = nowOn ? "✓ 已掌握" : "标记掌握";
  updateProgressUI();
}

function updateProgressUI() {
  const u = window.__currentUnit;
  if (!u) return;
  const done = u.words.filter(w => isMastered(u.id, w.en)).length;
  const bar = document.getElementById("progressBar");
  const txt = document.getElementById("progressText");
  if (bar) bar.style.width = (u.words.length ? Math.round(done / u.words.length * 100) : 0) + "%";
  if (txt) txt.textContent = "已掌握 " + done + "/" + u.words.length;
}

/* =========================================================
 * 首页：按课程 → 级别 → 单元 渲染
 * ========================================================= */
function renderCourseGrid() {
  const grid = document.getElementById("courseGrid");
  if (!grid) return;
  grid.innerHTML = COURSES.map(c => `
    <div class="course-card" style="--accent:${c.color}">
      <div class="course-icon">${c.icon}</div>
      <h2>${c.name}</h2>
      <p class="course-desc">${c.desc}</p>
      ${(c.levels || []).map(lv => `
        <div class="level-block">
          <div class="level-head">
            <span class="level-name">${lv.name}</span>
            ${lv.pending ? '<span class="level-badge">待补充</span>' : ''}
          </div>
          ${lv.note ? `<div class="level-note">${lv.note}</div>` : ''}
          ${lv.source ? `<div class="level-note">${lv.source}</div>` : ''}
          <div class="unit-list">
            ${(lv.units || []).map(u => `
              <a class="unit-link" href="lesson.html?unit=${u.id}">
                ${u.title}
                <span class="word-count">${u.words.length} 词 · 已掌握 ${masteredCount(u.id)}/${u.words.length}</span>
              </a>
            `).join("")}
          </div>
        </div>
      `).join("")}
    </div>
  `).join("");
}

/* =========================================================
 * 学习页：根据 URL 参数渲染单元
 * ========================================================= */
function getQuery() {
  const q = {};
  location.search.replace(/^\?/, "").split("&").forEach(p => {
    if (!p) return;
    const [k, v] = p.split("=");
    q[k] = decodeURIComponent(v || "");
  });
  return q;
}

function findUnit() {
  const { unit } = getQuery();
  if (!unit) return null;
  return findUnitAnywhere(unit);
}

function initLessonPage() {
  const titleEl = document.getElementById("unitTitle");
  const wordListEl = document.getElementById("wordList");
  const practiceEl = document.getElementById("practiceArea");
  const dialogueEl = document.getElementById("dialogueArea");
  if (!titleEl) return; // 不在学习页

  const ctx = findUnit();
  if (!ctx) {
    titleEl.textContent = "未找到课程";
    wordListEl.innerHTML = "<p>课程参数错误，请从首页进入。</p>";
    if (dialogueEl) dialogueEl.innerHTML = "";
    return;
  }
  window.__currentUnit = ctx.unit;
  titleEl.textContent = ctx.unit.title;
  const sub = document.getElementById("unitSub");
  if (sub) sub.textContent = ctx.course.name + " · " + ctx.level.name;

  // 重点词汇（含掌握标记按钮）
  wordListEl.innerHTML = ctx.unit.words.map(w => {
    const on = isMastered(ctx.unit.id, w.en);
    const audioArg = w.audio ? "'" + w.audio + "'" : "null";
    return `
    <div class="word-card">
      <div class="word-en">${w.en}</div>
      <div class="word-zh">${w.zh}</div>
      <div class="word-example">“${w.example}”</div>
      <div class="word-actions">
        <button class="btn" onclick="playText('${w.en}',1,${audioArg})">🔊 发音</button>
        <button class="btn" onclick="playText('${w.en}',0.6,${audioArg})">🐢 慢速</button>
        <button class="btn" onclick="playText('${w.example}',0.9,null)">💬 例句</button>
        <button class="btn master-btn ${on ? "on" : ""}" data-unit="${ctx.unit.id}" data-en="${w.en}" onclick="toggleMastered(this)">${on ? "✓ 已掌握" : "标记掌握"}</button>
      </div>
    </div>`;
  }).join("");

  // 发音练习（含音节拆分跟读）
  practiceEl.innerHTML = ctx.unit.words.map(w => {
    const syls = (w.syllables && w.syllables.length) ? w.syllables : [w.en];
    return `
    <div class="practice-card" data-en="${w.en}" data-audio="${w.audio || ""}">
      <div class="practice-word">
        <span class="pw-en">${w.en}</span>
        <span class="pw-zh">${w.zh}</span>
      </div>
      <div class="syl-row">
        ${syls.map(s => `<span class="syl" data-text="${s}">${s}</span>`).join('<span class="syl-dot">·</span>')}
      </div>
      <div class="practice-actions">
        <button class="btn primary" onclick="playText('${w.en}',1,${w.audio ? "'" + w.audio + "'" : "null"})">🔊 听原音</button>
        <button class="btn" onclick="playSyllables(this)">🧩 音节跟读</button>
        <button class="btn" onclick="startRecord(this)">🎙️ 跟读</button>
        <button class="btn" onclick="playRecord(this)">▶️ 回放</button>
      </div>
      <audio controls hidden></audio>
    </div>`;
  }).join("");

  // 短文 / 对话
  renderDialogues(ctx.unit, dialogueEl);

  const startBtn = document.getElementById("startTest");
  if (startBtn) startBtn.onclick = startTest;

  updateProgressUI();
}

/* =========================================================
 * 短文 / 对话：逐句朗读、整篇连读、跟读录音、中文翻译切换
 * ========================================================= */
function renderDialogues(unit, container) {
  if (!container) return;
  const list = unit.dialogues || [];
  if (!list.length) {
    container.innerHTML = '<p class="hint">本单元暂无对话内容。</p>';
    return;
  }
  container.innerHTML = list.map((d, di) => `
    <div class="dialogue-card" data-di="${di}">
      <div class="dlg-head">
        <h3>${d.title}</h3>
        <div class="dlg-tools">
          <button class="btn primary" onclick="playDialogue(${di})">▶ 全文朗读</button>
          <button class="btn" onclick="toggleTrans(${di})">🌐 显示翻译</button>
          <button class="btn" onclick="toggleShadow(${di})">🎙️ 跟读模式</button>
        </div>
      </div>
      <div class="dlg-lines">
        ${d.lines.map((ln, li) => `
          <div class="dlg-line" data-en="${escapeAttr(ln.en)}" data-di="${di}" data-li="${li}">
            <div class="dlg-avatar">${escapeHtml(ln.speaker)}</div>
            <div class="dlg-body">
              <div class="dlg-en">${escapeHtml(ln.en)}</div>
              <div class="dlg-zh">${escapeHtml(ln.zh)}</div>
              <div class="dlg-actions">
                <button class="btn sm" onclick="playDialogue(${di},${li})">🔊 朗读</button>
                <button class="btn sm rec-btn" onclick="startRecord(this)">🎙️ 跟读</button>
                <button class="btn sm" onclick="playRecord(this)">▶ 回放</button>
                <audio controls hidden></audio>
              </div>
            </div>
          </div>
        `).join("")}
      </div>
    </div>
  `).join("");
}

function escapeHtml(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function escapeAttr(s) { return escapeHtml(s).replace(/'/g, "&#39;"); }

/* 朗读一段对话：不传 li 则整篇连读 */
async function playDialogue(di, li) {
  const card = document.querySelector('.dialogue-card[data-di="' + di + '"]');
  if (!card) return;
  const lines = Array.from(card.querySelectorAll(".dlg-line"));
  stopAllPlayback();
  const my = readToken;
  const start = (typeof li === "number") ? li : 0;
  const end = (typeof li === "number") ? li : lines.length - 1;
  for (let i = start; i <= end; i++) {
    if (my !== readToken) return;
    lines.forEach(l => l.classList.remove("playing"));
    lines[i].classList.add("playing");
    await speakTTS(lines[i].dataset.en, 0.95);
    if (my !== readToken) { lines.forEach(l => l.classList.remove("playing")); return; }
  }
  lines.forEach(l => l.classList.remove("playing"));
}

function toggleTrans(di) {
  const card = document.querySelector('.dialogue-card[data-di="' + di + '"]');
  if (!card) return;
  const on = card.classList.toggle("show-zh");
  const btn = card.querySelector(".dlg-tools .btn:nth-child(2)");
  if (btn) btn.textContent = on ? "🌐 隐藏翻译" : "🌐 显示翻译";
}

function toggleShadow(di) {
  const card = document.querySelector('.dialogue-card[data-di="' + di + '"]');
  if (!card) return;
  const on = card.classList.toggle("shadow-mode");
  const btn = card.querySelector(".dlg-tools .btn:nth-child(3)");
  if (btn) btn.textContent = on ? "🎙️ 退出跟读" : "🎙️ 跟读模式";
}

/* =========================================================
 * 自然拼读：逐音节朗读 + 高亮跟读
 * ========================================================= */
async function playSyllables(btn) {
  const card = btn.closest(".practice-card");
  const spans = Array.from(card.querySelectorAll(".syl"));
  stopAllPlayback();
  const my = sylToken;
  for (let i = 0; i < spans.length; i++) {
    if (my !== sylToken) return;
    spans.forEach(s => s.classList.remove("active"));
    spans[i].classList.add("active");
    await speakTTS(spans[i].dataset.text, 0.8);
    if (my !== sylToken) return;
  }
  spans.forEach(s => s.classList.remove("active"));
  if (my !== sylToken) return;
  await playText(card.dataset.en, 1, card.dataset.audio || null);
}

/* =========================================================
 * 录音 / 回放（支持词汇卡与对话行）
 * ========================================================= */
let mediaRecorder = null;
let recordChunks = [];

function audioScope(btn) {
  return btn.closest(".practice-card") || btn.closest(".dlg-line");
}

async function startRecord(btn) {
  if (mediaRecorder && mediaRecorder.state === "recording") {
    mediaRecorder.stop();
    return;
  }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    mediaRecorder = new MediaRecorder(stream);
    recordChunks = [];
    mediaRecorder.ondataavailable = e => recordChunks.push(e.data);
    mediaRecorder.onstop = () => {
      const blob = new Blob(recordChunks, { type: "audio/webm" });
      const url = URL.createObjectURL(blob);
      const scope = audioScope(btn);
      const audio = scope ? scope.querySelector("audio") : null;
      if (audio) { audio.src = url; audio.hidden = false; }
      stream.getTracks().forEach(t => t.stop());
      btn.textContent = "🎙️ 跟读";
    };
    mediaRecorder.start();
    btn.textContent = "⏹️ 停止";
  } catch (err) {
    alert("无法访问麦克风，请检查浏览器权限设置。");
  }
}

function playRecord(btn) {
  const scope = audioScope(btn);
  const audio = scope ? scope.querySelector("audio") : null;
  if (audio && audio.src) audio.play();
  else alert("还没有录音，请先点「跟读」录制。");
}

/* =========================================================
 * 听写测试（隐藏中文 / 隐藏英文两种模式）
 * ========================================================= */
let testState = null;

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function allWords() {
  const out = [];
  COURSES.forEach(c => (c.levels || []).forEach(lv => (lv.units || []).forEach(u => {
    u.words.forEach(w => out.push(w));
  })));
  return out;
}

function startTest() {
  const u = window.__currentUnit;
  if (!u) return;
  const modeEl = document.querySelector('input[name="testMode"]:checked');
  const mode = modeEl ? modeEl.value : "spell";
  testState = { mode, queue: shuffle(u.words), idx: 0, score: 0, options: [] };
  const area = document.getElementById("testArea");
  if (area) area.hidden = false;
  renderQuestion();
}

function playTestWord() {
  if (!testState) return;
  const w = testState.queue[testState.idx];
  if (w) playText(w.en, 1, w.audio || null);
}

function renderQuestion() {
  const area = document.getElementById("testArea");
  if (!area || !testState) return;
  if (testState.idx >= testState.queue.length) { renderResult(); return; }
  const w = testState.queue[testState.idx];
  const head = `<div class="test-progress">第 ${testState.idx + 1}/${testState.queue.length} 题 · 得分 ${testState.score}</div>`;

  if (testState.mode === "spell") {
    area.innerHTML = head + `
      <div class="test-q">
        <span class="test-zh">${w.zh}</span>
        <button class="btn" onclick="playTestWord()">🔊 听发音</button>
      </div>
      <div class="test-input-row">
        <input id="testInput" autocomplete="off" placeholder="输入英文单词后回车">
        <button class="btn primary" onclick="checkSpell()">提交</button>
      </div>
      <div class="test-feedback" id="testFeedback"></div>`;
    const inp = document.getElementById("testInput");
    if (inp) {
      inp.focus();
      inp.onkeydown = e => { if (e.key === "Enter") checkSpell(); };
    }
  } else {
    const others = shuffle(allWords().filter(x => x.zh !== w.zh).map(x => x.zh)).slice(0, 3);
    testState.options = shuffle([w.zh].concat(others));
    area.innerHTML = head + `
      <div class="test-q"><span class="test-en">${w.en}</span>
        <button class="btn" onclick="playTestWord()">🔊 听发音</button>
      </div>
      <div class="choice-grid">
        ${testState.options.map((o, i) => `<button class="btn choice" data-idx="${i}" onclick="answerMeaning(this)">${o}</button>`).join("")}
      </div>
      <div class="test-feedback" id="testFeedback"></div>`;
  }
}

function checkSpell() {
  if (!testState) return;
  const w = testState.queue[testState.idx];
  const inp = document.getElementById("testInput");
  const fb = document.getElementById("testFeedback");
  if (!inp || !fb) return;
  const val = (inp.value || "").trim().toLowerCase();
  if (!val) return;
  inp.disabled = true;
  if (val === w.en.toLowerCase()) {
    testState.score++;
    fb.innerHTML = `<span class="ok">✓ 正确！</span>`;
  } else {
    fb.innerHTML = `<span class="bad">✗ 错了</span> 正确答案：<b>${w.en}</b>`;
  }
  fb.innerHTML += ` <button class="btn" onclick="nextQuestion()">下一题 →</button>`;
}

function answerMeaning(btn) {
  if (!testState) return;
  const w = testState.queue[testState.idx];
  const fb = document.getElementById("testFeedback");
  if (!fb) return;
  const picked = testState.options[Number(btn.dataset.idx)];
  document.querySelectorAll(".choice").forEach(b => { b.disabled = true; });
  if (picked === w.zh) {
    testState.score++;
    fb.innerHTML = `<span class="ok">✓ 正确！</span>`;
  } else {
    fb.innerHTML = `<span class="bad">✗ 错了</span> 正确释义：<b>${w.zh}</b>`;
  }
  fb.innerHTML += ` <button class="btn" onclick="nextQuestion()">下一题 →</button>`;
}

function nextQuestion() {
  if (!testState) return;
  testState.idx++;
  renderQuestion();
}

function renderResult() {
  const area = document.getElementById("testArea");
  if (!area || !testState) return;
  const total = testState.queue.length;
  area.innerHTML = `
    <div class="test-result">🎉 测试完成！得分 <b>${testState.score}/${total}</b></div>
    <button class="btn primary" onclick="startTest()">再测一次</button>`;
}
