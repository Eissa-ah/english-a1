/* English A1 in 90 days — static single-page app (no server, no API keys). */
(function () {
  'use strict';

  // ---------- Data ----------
  const UNITS = (window.UNITS || []).slice().sort((a, b) => a.id - b.id);
  const DAYS = [];
  UNITS.forEach(u => {
    u.lessons.forEach((l, i) => DAYS.push({ day: DAYS.length + 1, unit: u, idx: i, type: 'lesson', l }));
    DAYS.push({ day: DAYS.length + 1, unit: u, idx: u.lessons.length, type: u.id === UNITS.length ? 'final' : 'test' });
  });
  const TOTAL = DAYS.length;
  const PASS = { lesson: 60, test: 70, final: 70 };
  const SECTIONS = [
    ['v', 'الكلمات'], ['g', 'القواعد'], ['d', 'المحادثة'], ['l', 'الاستماع'],
    ['r', 'القراءة'], ['w', 'الكتابة'], ['q', 'الاختبار']
  ];

  // ---------- Storage ----------
  const KEY = 'english-a1-90-progress-v1';
  let storageOK = true;
  function defaults() { return { v: 1, name: '', rate: 0.9, voice: '', days: {}, streak: { last: '', count: 0 }, created: today() }; }
  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      const s = Object.assign(defaults(), raw ? JSON.parse(raw) : {});
      if (!s.days || typeof s.days !== 'object') s.days = {};
      return s;
    } catch (e) { storageOK = false; return defaults(); }
  }
  let S = load();
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); storageOK = true; }
    catch (e) { storageOK = false; toast('تعذّر حفظ التقدم في هذا المتصفح (قد يكون وضع التصفح الخاص).'); }
  }
  function dayState(d) { return S.days[d] || (S.days[d] = { sec: {}, best: null, done: false }); }
  function today() { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function touchStreak() {
    const t = today();
    if (S.streak.last === t) return;
    const y = new Date(); y.setDate(y.getDate() - 1);
    const ys = y.getFullYear() + '-' + String(y.getMonth() + 1).padStart(2, '0') + '-' + String(y.getDate()).padStart(2, '0');
    S.streak.count = S.streak.last === ys ? S.streak.count + 1 : 1;
    S.streak.last = t;
  }
  function markSec(d, k) {
    const st = dayState(d);
    if (!st.sec[k]) { st.sec[k] = true; touchStreak(); save(); }
  }
  function doneCount() { return DAYS.filter(x => S.days[x.day] && S.days[x.day].done).length; }
  function currentDay() { const f = DAYS.find(x => !(S.days[x.day] && S.days[x.day].done)); return f ? f.day : TOTAL; }

  // ---------- Helpers ----------
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const attr = s => esc(s);
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function pick(a, n) { return shuffle(a).slice(0, n); }
  let toastTimer;
  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2600); }
  function norm(s) { return String(s).toLowerCase().replace(/[’‘`]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim(); }
  function speakBtn(text, label) { return `<button class="icon-btn" data-act="say" data-text="${attr(text)}" aria-label="${attr(label || 'استمع')}" title="استمع">🔊</button>`; }

  // ---------- Text to speech (free, built into the browser) ----------
  const TTS = {
    ok: typeof window.speechSynthesis !== 'undefined' && typeof window.SpeechSynthesisUtterance !== 'undefined',
    voices: [], voice: null,
    pick() {
      if (!this.ok) return [];
      this.voices = speechSynthesis.getVoices().filter(v => /^en([-_]|$)/i.test(v.lang));
      this.voice = this.voices.find(v => v.name === S.voice) || this.voices.find(v => /en[-_]US/i.test(v.lang)) || this.voices[0] || null;
      return this.voices;
    },
    utter(text, pitch) {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = this.voice ? this.voice.lang : 'en-US';
      if (this.voice) u.voice = this.voice;
      u.rate = S.rate || 0.9; u.pitch = pitch || 1;
      return u;
    },
    say(text) {
      if (!this.ok) { toast('متصفحك لا يدعم النطق الصوتي. جرّب Chrome أو Edge أو Safari.'); return; }
      speechSynthesis.cancel();
      speechSynthesis.speak(this.utter(text));
    },
    sayMany(lines) {
      if (!this.ok) { toast('متصفحك لا يدعم النطق الصوتي.'); return; }
      speechSynthesis.cancel();
      lines.forEach(([t, p]) => speechSynthesis.speak(this.utter(t, p)));
    },
    stop() { if (this.ok) speechSynthesis.cancel(); }
  };
  if (TTS.ok) { TTS.pick(); speechSynthesis.onvoiceschanged = () => TTS.pick(); }

  // ---------- Router ----------
  const app = $('#app');
  function route() {
    TTS.stop();
    const h = location.hash.replace(/^#\/?/, '');
    const parts = h.split('/');
    let nav = 'home';
    try {
      if (parts[0] === 'plan') { nav = 'plan'; renderPlan(); }
      else if (parts[0] === 'day') { nav = 'plan'; renderDay(parseInt(parts[1], 10), parts[2]); }
      else if (parts[0] === 'words') { nav = 'words'; renderWords(); }
      else if (parts[0] === 'settings') { nav = 'settings'; renderSettings(); }
      else renderHome();
    } catch (e) {
      console.error(e);
      app.innerHTML = `<div class="card"><h1>حدث خطأ</h1><p>${esc(e.message)}</p><a class="btn" href="#/">العودة للرئيسية</a></div>`;
    }
    document.querySelectorAll('[data-nav]').forEach(a => a.classList.toggle('active', a.dataset.nav === nav));
  }
  window.addEventListener('hashchange', () => { route(); window.scrollTo(0, 0); });

  // ---------- Home ----------
  function renderHome() {
    const done = doneCount(), cur = currentDay(), cd = DAYS[cur - 1];
    const scores = Object.values(S.days).filter(x => typeof x.best === 'number').map(x => x.best);
    const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
    const words = learnedWords().length;
    const pct = Math.round(done / TOTAL * 100);
    app.innerHTML = `
      <section class="card hero">
        <h1>${S.name ? 'أهلًا ' + esc(S.name) + '! ' : 'أهلًا بك! '}تعلّم الإنجليزية من الصفر في 90 يومًا</h1>
        <p class="muted">منهج كامل لمستوى A1: كل يوم درس حقيقي فيه كلمات وقواعد ومحادثة واستماع وقراءة وكتابة واختبار. 30–45 دقيقة يوميًا تكفي.</p>
        <div class="row"><a class="btn" href="#/day/${cur}">${done ? 'تابع' : 'ابدأ'}: اليوم ${cur} — ${esc(dayTitle(cd))}</a></div>
      </section>
      <div class="card">
        <div class="row" style="justify-content:space-between"><b>تقدّمك</b><span class="muted">${done} / ${TOTAL} يومًا (${pct}%)</span></div>
        <div class="bar" style="margin-top:8px"><span style="width:${pct}%"></span></div>
      </div>
      <div class="stats">
        <div class="stat"><b>${done}</b>أيام مكتملة</div>
        <div class="stat"><b>${S.streak.count || 0}</b>أيام متتالية</div>
        <div class="stat"><b>${avg}%</b>متوسط الدرجات</div>
        <div class="stat"><b>${words}</b>كلمة تعلمتها</div>
      </div>
      <div class="card">
        <h2 style="margin-top:0">كيف تدرس كل يوم؟</h2>
        <ol class="list">
          <li><b>الكلمات:</b> استمع لكل كلمة وكرّرها بصوت عالٍ.</li>
          <li><b>القواعد:</b> اقرأ الشرح بالعربي ثم الأمثلة.</li>
          <li><b>المحادثة:</b> شغّلها ثم اقرأها مع الصوت.</li>
          <li><b>الاستماع والقراءة:</b> أجب عن الأسئلة.</li>
          <li><b>الكتابة:</b> اكتب فقرتك ثم قارنها بالنموذج.</li>
          <li><b>الاختبار:</b> انجح بـ ${PASS.lesson}% ليُحسب اليوم مكتملًا. كل 6 أيام اختبار وحدة (${PASS.test}%).</li>
        </ol>
        ${storageOK ? '' : '<p class="result bad">تنبيه: المتصفح يمنع الحفظ، لن يُحفظ تقدمك.</p>'}
        <p class="muted small">يُحفظ تقدمك تلقائيًا في هذا المتصفح. لا توجد مزامنة تلقائية بين الأجهزة — يمكنك نقله يدويًا من <a href="#/settings">الإعدادات</a>.</p>
      </div>`;
  }
  function dayTitle(d) {
    if (!d) return '';
    if (d.type === 'lesson') return d.l.ta;
    return d.type === 'final' ? 'الاختبار النهائي للمستوى A1' : 'اختبار الوحدة ' + d.unit.id;
  }

  // ---------- Plan ----------
  function renderPlan() {
    const cur = currentDay();
    let html = `<h1>المنهج: 15 وحدة × 6 أيام = 90 يومًا</h1>
      <p class="muted">كل وحدة: 5 دروس + يوم اختبار. يمكنك فتح أي يوم، لكن ننصح بالترتيب.</p>`;
    UNITS.forEach(u => {
      html += `<section class="card unit"><h2>الوحدة ${u.id}: ${esc(u.ta)} <span class="en muted small">(${esc(u.title)})</span></h2><div class="days">`;
      DAYS.filter(d => d.unit === u).forEach(d => {
        const st = S.days[d.day];
        const cls = ['day', st && st.done ? 'done' : '', d.day === cur ? 'current' : '', d.type !== 'lesson' ? 'test' : ''].join(' ');
        html += `<a class="${cls}" href="#/day/${d.day}"><span class="n">اليوم ${d.day}${st && st.done ? ' ✓' : ''}${st && typeof st.best === 'number' ? ' · ' + st.best + '%' : ''}</span>${esc(dayTitle(d))}</a>`;
      });
      html += `</div></section>`;
    });
    app.innerHTML = html;
  }

  // ---------- Day ----------
  let view = {}; // per-render state (quiz questions etc.)
  function renderDay(n, sec) {
    if (!(n >= 1 && n <= TOTAL)) { location.hash = '#/plan'; return; }
    const d = DAYS[n - 1];
    if (d.type !== 'lesson') return renderTest(d);
    const l = d.l, st = dayState(n);
    sec = SECTIONS.some(s => s[0] === sec) ? sec : 'v';
    if (sec === 'v' || sec === 'g' || sec === 'd') markSec(n, sec);
    const tabs = SECTIONS.map(([k, t], i) => `<a class="tab ${k === sec ? 'active' : ''} ${st.sec[k] ? 'done' : ''}" href="#/day/${n}/${k}">${i + 1}. ${t}</a>`).join('');
    let body = '';
    view = { day: n };
    if (sec === 'v') body = secVocab(l);
    if (sec === 'g') body = secGrammar(l);
    if (sec === 'd') body = secDialogue(l);
    if (sec === 'l') body = secListening(l);
    if (sec === 'r') body = secReading(l);
    if (sec === 'w') body = secWriting(l, st);
    if (sec === 'q') body = secQuiz(d);
    const i = SECTIONS.findIndex(s => s[0] === sec);
    const prev = i > 0 ? `<a class="btn" href="#/day/${n}/${SECTIONS[i - 1][0]}">→ ${SECTIONS[i - 1][1]}</a>` : (n > 1 ? `<a class="btn" href="#/day/${n - 1}">→ اليوم ${n - 1}</a>` : '<span></span>');
    const next = i < SECTIONS.length - 1 ? `<a class="btn primary" href="#/day/${n}/${SECTIONS[i + 1][0]}">${SECTIONS[i + 1][1]} ←</a>` : (n < TOTAL ? `<a class="btn primary" href="#/day/${n + 1}">اليوم ${n + 1} ←</a>` : '');
    app.innerHTML = `
      <p class="muted small" style="margin:0">الوحدة ${d.unit.id} · الدرس ${d.idx + 1} من 5 ${st.done ? '<span class="badge ok">مكتمل ✓</span>' : ''}</p>
      <h1>اليوم ${n}: ${esc(l.ta)} <span class="en muted small">— ${esc(l.t)}</span></h1>
      <nav class="tabs" aria-label="أقسام الدرس">${tabs}</nav>
      <section id="sec">${body}</section>
      <div class="pager">${prev}${next}</div>`;
  }

  function secVocab(l) {
    return `<div class="card"><h2 style="margin-top:0">كلمات الدرس (${l.v.length})</h2>
      <p class="muted small">اضغط 🔊 لسماع النطق، ثم كرّر الكلمة بصوت عالٍ 3 مرات.</p>
      <div class="row" style="margin-bottom:10px"><button class="btn sm" data-act="sayall">🔊 استمع لكل الكلمات</button></div>
      <div class="vocab">${l.v.map(([w, t]) => `<div class="word">${speakBtn(w)}<div><div class="w en">${esc(w)}</div><div class="t">${esc(t)}</div></div></div>`).join('')}</div></div>`;
  }
  function secGrammar(l) {
    const g = l.g;
    return `<div class="card"><h2 style="margin-top:0">${esc(g.t)}</h2>
      <div class="rule">${g.x}</div>
      <h3>أمثلة</h3>
      ${g.e.map(([en, ar]) => `<div class="ex">${speakBtn(en)}<div><div class="en"><b>${esc(en)}</b></div><div class="muted small">${esc(ar)}</div></div></div>`).join('')}
      </div>`;
  }
  function secDialogue(l) {
    const names = [...new Set(l.d.map(x => x[0]))];
    return `<div class="card"><h2 style="margin-top:0">المحادثة</h2>
      <p class="muted small">استمع للمحادثة كاملة، ثم اقرأ كل سطر وكرّره. حاول أن تمثّل دور أحد الشخصين.</p>
      <div class="row" style="margin-bottom:12px"><button class="btn primary sm" data-act="playdlg">▶ تشغيل المحادثة</button><button class="btn sm" data-act="stop">■ إيقاف</button></div>
      <div class="dlg">${l.d.map(([who, line]) => `<div class="line ${names.indexOf(who) % 2 ? 'b' : ''}">${speakBtn(line)}<span class="who en">${esc(who)}:</span><span class="txt en">${esc(line)}</span></div>`).join('')}</div></div>`;
  }
  function secListening(l) {
    const lines = l.d.map(x => x[1]).concat((l.r.x.match(/[^.!?]+[.!?]+/g) || []).map(s => s.trim())).filter(s => s.split(' ').length >= 3);
    const uniq = [...new Set(lines)];
    const items = pick(uniq, Math.min(4, uniq.length)).map(ans => {
      const opts = shuffle([ans].concat(pick(uniq.filter(x => x !== ans), 2)));
      return { ans, opts };
    });
    const dict = uniq.filter(s => s.split(' ').length <= 8);
    const dicts = pick(dict.length >= 2 ? dict : uniq, 2);
    view.listen = { items, dicts, answered: 0 };
    return `<div class="card"><h2 style="margin-top:0">الجزء 1: استمع واختر الجملة التي سمعتها</h2>
      ${items.map((it, i) => `<div class="q" data-li="${i}"><div class="row qt"><button class="btn sm" data-act="say" data-text="${attr(it.ans)}">🔊 استمع</button><span>السؤال ${i + 1}</span></div>
        <div class="opts">${it.opts.map((o, j) => `<button class="opt en" data-act="lpick" data-i="${i}" data-j="${j}">${esc(o)}</button>`).join('')}</div><div class="fb"></div></div>`).join('')}
      </div>
      <div class="card"><h2 style="margin-top:0">الجزء 2: إملاء — اكتب ما تسمعه</h2>
      ${dicts.map((s, i) => `<div class="q"><div class="row qt"><button class="btn sm" data-act="say" data-text="${attr(s)}">🔊 استمع</button><span>الجملة ${i + 1}</span></div>
        <input type="text" class="en" id="dict${i}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type what you hear...">
        <div class="row" style="margin-top:6px"><button class="btn sm" data-act="dcheck" data-i="${i}">تحقق</button></div><div class="fb" id="dfb${i}"></div></div>`).join('')}
      </div>`;
  }
  function secReading(l) {
    view.read = { answered: 0, total: l.r.q.length };
    return `<div class="card"><h2 style="margin-top:0">اقرأ النص</h2>
      <div class="row" style="margin-bottom:10px"><button class="btn sm" data-act="say" data-text="${attr(l.r.x)}">🔊 استمع للنص</button><button class="btn sm" data-act="stop">■ إيقاف</button></div>
      <div class="reading en">${esc(l.r.x)}</div>
      <h3>صح أم خطأ؟ <span class="en muted small">(True or False)</span></h3>
      ${l.r.q.map(([s, v], i) => `<div class="q"><div class="qt en">${i + 1}. ${esc(s)}</div>
        <div class="row"><button class="opt" style="width:auto" data-act="tf" data-i="${i}" data-v="1">صح ✓ True</button><button class="opt" style="width:auto" data-act="tf" data-i="${i}" data-v="0">خطأ ✗ False</button></div><div class="fb"></div></div>`).join('')}
      </div>`;
  }
  function secWriting(l, st) {
    const w = l.w, min = w.n || 15;
    return `<div class="card"><h2 style="margin-top:0">الكتابة</h2>
      <p class="rule">${esc(w.p)}</p>
      <p class="muted small">الحد الأدنى: ${min} كلمة. حاول استخدام: <span class="en">${w.k.map(esc).join(' · ')}</span></p>
      <textarea id="wtext" class="en" placeholder="Write here in English...">${esc(st.writing || '')}</textarea>
      <div class="row" style="margin-top:8px"><button class="btn primary" data-act="wcheck">تحقق واحفظ</button><span class="muted small" id="wcount"></span></div>
      <div id="wfb"></div>
      <details style="margin-top:12px"><summary>عرض النموذج <span class="en">(Model answer)</span></summary>
        <div class="reading en" style="margin-top:8px">${esc(w.m)}</div><div class="row" style="margin-top:6px">${speakBtn(w.m)}</div></details>
      </div>`;
  }

  // ---------- Quiz engine ----------
  function vocabQ(pairs, pool, n) {
    return pick(pairs, n).map(([w, t]) => {
      const others = pick(pool.filter(p => p[0] !== w && p[1] !== t), 3).map(p => p[0]);
      const opts = shuffle([w].concat(others));
      return { kind: 'vocab', prompt: `ما معنى «${t}» بالإنجليزية؟`, opts, ans: opts.indexOf(w), en: true };
    });
  }
  function audioQ(pairs, pool, n) {
    return pick(pairs, n).map(([w, t]) => {
      const others = pick(pool.filter(p => p[0] !== w && p[1] !== t), 3).map(p => p[1]);
      const opts = shuffle([t].concat(others));
      return { kind: 'audio', prompt: 'استمع: ما معنى الكلمة التي سمعتها؟', audio: w, opts, ans: opts.indexOf(t), en: false };
    });
  }
  function grammarQ(items) {
    return items.map(([q, ...o]) => { const opts = shuffle(o); return { kind: 'grammar', prompt: q, opts, ans: opts.indexOf(o[0]), en: true, qen: true }; });
  }
  function buildLessonQuiz(l) {
    const pool = l.v;
    return shuffle(grammarQ(l.q).concat(vocabQ(l.v, pool, 3), audioQ(l.v, pool, 2)));
  }
  function buildTestQuiz(d) {
    let units = d.type === 'final' ? UNITS : [d.unit];
    const lessons = units.flatMap(u => u.lessons);
    const pool = lessons.flatMap(l => l.v);
    let g, v, a;
    if (d.type === 'final') {
      g = grammarQ(lessons.map(l => pick(l.q, 1)[0]).filter(Boolean)); // 1 per lesson = 75
      g = pick(g, 20); v = vocabQ(pool, pool, 6); a = audioQ(pool, pool, 4);
    } else {
      g = grammarQ(lessons.flatMap(l => pick(l.q, 2))); v = vocabQ(pool, pool, 3); a = audioQ(pool, pool, 2);
    }
    return shuffle(g.concat(v, a));
  }
  function quizHTML(qs, passMark, best) {
    return `<p class="muted small">${qs.length} سؤالًا · درجة النجاح ${passMark}% ${typeof best === 'number' ? '· أفضل نتيجة لك: ' + best + '%' : ''}</p>
      ${qs.map((q, i) => `<div class="q" id="q${i}"><div class="qt"><span>${i + 1}. </span><span class="${q.qen ? 'en' : ''}">${esc(q.prompt)}</span>
        ${q.audio ? `<div style="margin-top:6px"><button class="btn sm" data-act="say" data-text="${attr(q.audio)}">🔊 استمع</button></div>` : ''}</div>
        <div class="opts">${q.opts.map((o, j) => `<button class="opt ${q.en ? 'en' : ''}" data-act="qpick" data-i="${i}" data-j="${j}">${esc(o)}</button>`).join('')}</div><div class="fb"></div></div>`).join('')}
      <div class="row"><button class="btn primary" data-act="qgrade">تصحيح الاختبار</button><button class="btn" data-act="qretry">اختبار جديد</button></div>
      <div id="qres"></div>`;
  }
  function secQuiz(d) {
    const qs = buildLessonQuiz(d.l);
    view.quiz = { qs, sel: {}, graded: false, pass: PASS.lesson };
    return `<div class="card"><h2 style="margin-top:0">اختبار اليوم</h2>${quizHTML(qs, PASS.lesson, dayState(d.day).best)}</div>`;
  }
  function renderTest(d) {
    const qs = buildTestQuiz(d), pass = PASS[d.type], st = dayState(d.day);
    view = { day: d.day, quiz: { qs, sel: {}, graded: false, pass } };
    const scope = d.type === 'final' ? 'كل الوحدات (1–15)' : 'دروس الوحدة ' + d.unit.id + ': ' + d.unit.lessons.map(l => l.ta).join('، ');
    const n = d.day;
    app.innerHTML = `
      <p class="muted small" style="margin:0">الوحدة ${d.unit.id} · يوم المراجعة ${st.done ? '<span class="badge ok">ناجح ✓</span>' : ''}</p>
      <h1>اليوم ${n}: ${esc(dayTitle(d))}</h1>
      <div class="card"><b>يشمل:</b> ${esc(scope)}.<br><span class="muted small">قبل الاختبار راجع كلمات الوحدة من صفحة <a href="#/words">كلماتي</a>. إذا لم تنجح، راجع الدروس ثم اضغط «اختبار جديد» — الأسئلة تتغير في كل مرة.</span></div>
      <div class="card">${quizHTML(qs, pass, st.best)}</div>
      <div class="pager">${n > 1 ? `<a class="btn" href="#/day/${n - 1}">→ اليوم ${n - 1}</a>` : '<span></span>'}${n < TOTAL ? `<a class="btn primary" href="#/day/${n + 1}">اليوم ${n + 1} ←</a>` : ''}</div>`;
  }
  function gradeQuiz() {
    const z = view.quiz; if (!z) return;
    const unanswered = z.qs.findIndex((q, i) => z.sel[i] === undefined);
    if (unanswered >= 0) { toast('أجب عن كل الأسئلة أولًا (السؤال ' + (unanswered + 1) + ')'); document.getElementById('q' + unanswered).scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
    let right = 0;
    z.qs.forEach((q, i) => {
      const box = document.getElementById('q' + i), btns = box.querySelectorAll('.opt'), ok = z.sel[i] === q.ans;
      if (ok) right++;
      btns.forEach((b, j) => { b.disabled = true; b.classList.remove('sel'); if (j === q.ans) b.classList.add('right'); else if (j === z.sel[i]) b.classList.add('wrong'); });
      const fb = box.querySelector('.fb'); fb.className = 'fb ' + (ok ? 'ok' : 'bad'); fb.textContent = ok ? 'إجابة صحيحة ✓' : 'الإجابة الصحيحة: ' + q.opts[q.ans];
    });
    const score = Math.round(right / z.qs.length * 100), passed = score >= z.pass, st = dayState(view.day);
    st.best = Math.max(typeof st.best === 'number' ? st.best : 0, score);
    st.sec.q = st.sec.q || passed;
    const wasDone = st.done; if (passed) st.done = true;
    touchStreak(); save(); z.graded = true;
    const nextDay = view.day < TOTAL ? `<a class="btn primary" href="#/day/${view.day + 1}">انتقل إلى اليوم ${view.day + 1} ←</a>` : '';
    $('#qres').innerHTML = `<div class="result ${passed ? 'ok' : 'bad'}">نتيجتك: ${right} / ${z.qs.length} (${score}%) — ${passed ? (wasDone ? 'ناجح ✓' : 'ممتاز! اكتمل هذا اليوم ✓') : 'لم تصل إلى ' + z.pass + '%. راجع الدرس وحاول مرة أخرى.'}</div>
      ${view.day === TOTAL && passed ? '<div class="result ok">🎉 مبروك! أنهيت منهج A1 كاملًا. أنت الآن جاهز للانتقال إلى مستوى A2.</div>' : ''}
      <div class="row">${passed ? nextDay : ''}</div>`;
    $('#qres').scrollIntoView({ behavior: 'smooth', block: 'center' });
    const tab = document.querySelector('.tab[href$="/q"]'); if (tab && st.sec.q) tab.classList.add('done');
  }

  // ---------- Words ----------
  function learnedWords() {
    const out = [];
    DAYS.forEach(d => { if (d.type === 'lesson' && S.days[d.day] && Object.keys(S.days[d.day].sec || {}).length) d.l.v.forEach(p => out.push([p[0], p[1], d.day])); });
    return out;
  }
  function renderWords(filter) {
    const all = [];
    DAYS.forEach(d => { if (d.type === 'lesson') d.l.v.forEach(p => all.push([p[0], p[1], d.day])); });
    const learned = new Set(learnedWords().map(x => x[2] + '|' + x[0]));
    app.innerHTML = `<h1>كلماتي</h1>
      <p class="muted">كل كلمات المنهج (${all.length} كلمة). الكلمات المميزة بـ ✓ من الأيام التي بدأتها. ابحث بالعربي أو الإنجليزي.</p>
      <input type="text" id="wsearch" class="search" placeholder="ابحث عن كلمة… / Search" value="${attr(filter || '')}">
      <div class="row" style="margin:8px 0"><label class="small"><input type="checkbox" id="wonly"> عرض كلماتي فقط</label></div>
      <div class="card" style="padding:6px 10px"><table><tbody id="wtable"></tbody></table></div>`;
    const draw = () => {
      const q = ($('#wsearch').value || '').trim().toLowerCase(), only = $('#wonly').checked;
      const rows = all.filter(([w, t, d]) => (!only || learned.has(d + '|' + w)) && (!q || w.toLowerCase().includes(q) || t.includes(q)));
      $('#wtable').innerHTML = rows.length ? rows.slice(0, 1000).map(([w, t, d]) => `<tr><td style="width:44px">${speakBtn(w)}</td><td class="en"><b>${esc(w)}</b></td><td>${esc(t)}</td><td class="muted small"><a href="#/day/${d}">يوم ${d}</a> ${learned.has(d + '|' + w) ? '✓' : ''}</td></tr>`).join('') : '<tr><td class="muted">لا توجد نتائج.</td></tr>';
    };
    $('#wsearch').addEventListener('input', draw); $('#wonly').addEventListener('change', draw); draw();
  }

  // ---------- Settings ----------
  function exportCode() { return btoa(unescape(encodeURIComponent(JSON.stringify(S)))); }
  function renderSettings() {
    const vs = TTS.pick();
    app.innerHTML = `<h1>الإعدادات</h1>
      <div class="card"><h2 style="margin-top:0">اسمك (اختياري)</h2>
        <div class="row"><input type="text" id="sname" value="${attr(S.name)}" placeholder="اكتب اسمك" style="flex:1"><button class="btn" data-act="savename">حفظ</button></div></div>
      <div class="card"><h2 style="margin-top:0">الصوت</h2>
        ${TTS.ok ? '' : '<p class="result bad">متصفحك لا يدعم النطق. استخدم Chrome أو Edge أو Safari حديثًا.</p>'}
        <label>سرعة النطق: <b id="ratev">${S.rate}</b></label>
        <input type="range" id="rate" min="0.5" max="1.2" step="0.1" value="${S.rate}" style="width:100%">
        <label style="display:block;margin-top:10px">الصوت الإنجليزي:</label>
        <select id="voice">${vs.length ? vs.map(v => `<option value="${attr(v.name)}" ${TTS.voice && v.name === TTS.voice.name ? 'selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('') : '<option value="">الافتراضي</option>'}</select>
        <div class="row" style="margin-top:10px"><button class="btn" data-act="say" data-text="Hello! Welcome to your English course.">🔊 تجربة الصوت</button></div>
        <p class="muted small">النطق يعمل مجانًا من داخل المتصفح. إذا لم تسمع صوتًا على الهاتف، تأكد أن الهاتف ليس على الوضع الصامت.</p></div>
      <div class="card"><h2 style="margin-top:0">حفظ التقدم والمزامنة بين الأجهزة</h2>
        <p>✅ <b>الحفظ:</b> تقدمك يُحفظ تلقائيًا في هذا المتصفح على هذا الجهاز (بدون حساب أو تسجيل دخول).</p>
        <p>❌ <b>المزامنة التلقائية بين الأجهزة غير متاحة</b> (الموقع مجاني بالكامل وبدون خادم أو حسابات).</p>
        <p>🔁 <b>النقل اليدوي:</b> انسخ «رمز التقدم» من هنا والصقه في نفس الصفحة على الجهاز الآخر، أو نزّل ملف النسخة الاحتياطية.</p>
        <label>رمز تقدمك الحالي:</label>
        <textarea id="expcode" readonly class="en" style="min-height:80px">${esc(exportCode())}</textarea>
        <div class="row" style="margin-top:6px"><button class="btn" data-act="copycode">نسخ الرمز</button><button class="btn" data-act="download">تنزيل ملف نسخة احتياطية</button></div>
        <label style="display:block;margin-top:14px">استيراد تقدم من جهاز آخر (الصق الرمز):</label>
        <textarea id="impcode" class="en" style="min-height:80px" placeholder="Paste code here"></textarea>
        <div class="row" style="margin-top:6px"><button class="btn primary" data-act="import">استيراد</button>
          <label class="btn">رفع ملف<input type="file" id="impfile" accept=".json,application/json,text/plain" hidden></label></div>
        <p class="muted small">ملاحظة: مسح بيانات المتصفح يحذف التقدم، لذلك نزّل نسخة احتياطية من وقت لآخر.</p></div>
      <div class="card"><h2 style="margin-top:0">إعادة البدء</h2><button class="btn danger" data-act="reset">حذف كل التقدم</button></div>
      <p class="muted small">الموقع مجاني بالكامل، بدون إعلانات أو اشتراكات أو مفاتيح API. يعمل على الهاتف والكمبيوتر، ويمكن إضافته للشاشة الرئيسية.</p>`;
    $('#rate').addEventListener('input', e => { S.rate = parseFloat(e.target.value); $('#ratev').textContent = S.rate; save(); });
    $('#voice').addEventListener('change', e => { S.voice = e.target.value; TTS.pick(); save(); });
    $('#impfile').addEventListener('change', e => {
      const f = e.target.files[0]; if (!f) return;
      const r = new FileReader(); r.onload = () => importData(r.result); r.readAsText(f);
    });
  }
  function importData(text) {
    text = String(text || '').trim(); if (!text) { toast('الصق الرمز أولًا'); return; }
    let data;
    try { data = JSON.parse(text); } catch (e) { try { data = JSON.parse(decodeURIComponent(escape(atob(text)))); } catch (e2) { data = null; } }
    if (!data || typeof data !== 'object' || typeof data.days !== 'object') { toast('الرمز غير صالح'); return; }
    S = Object.assign(defaults(), data); save(); toast('تم استيراد التقدم ✓'); location.hash = '#/';
  }

  // ---------- Event delegation ----------
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-act]'); if (!el) return;
    const act = el.dataset.act;
    if (act === 'say') return TTS.say(el.dataset.text);
    if (act === 'stop') return TTS.stop();
    const d = view.day ? DAYS[view.day - 1] : null;
    if (act === 'sayall' && d) return TTS.sayMany(d.l.v.map(p => [p[0], 1]));
    if (act === 'playdlg' && d) { const names = [...new Set(d.l.d.map(x => x[0]))]; return TTS.sayMany(d.l.d.map(([w, t]) => [t, names.indexOf(w) % 2 ? 0.8 : 1.15])); }
    if (act === 'lpick') {
      const i = +el.dataset.i, j = +el.dataset.j, it = view.listen.items[i], box = el.closest('.q');
      if (box.dataset.done) return; box.dataset.done = 1;
      const ok = it.opts[j] === it.ans;
      box.querySelectorAll('.opt').forEach((b, k) => { b.disabled = true; if (it.opts[k] === it.ans) b.classList.add('right'); else if (k === j) b.classList.add('wrong'); });
      const fb = box.querySelector('.fb'); fb.className = 'fb ' + (ok ? 'ok' : 'bad'); fb.textContent = ok ? 'صحيح ✓' : 'خطأ — الجملة الصحيحة مظللة بالأخضر.';
      if (++view.listen.answered >= view.listen.items.length) { markSec(view.day, 'l'); toast('أنهيت تمرين الاستماع ✓'); }
      return;
    }
    if (act === 'dcheck') {
      const i = +el.dataset.i, target = view.listen.dicts[i], val = $('#dict' + i).value;
      const a = norm(val).split(' '), b = norm(target).split(' ');
      let hit = 0; b.forEach((w, k) => { if (a[k] === w || a.includes(w)) hit++; });
      const ratio = hit / b.length, fb = $('#dfb' + i);
      fb.className = 'fb ' + (ratio >= 0.85 ? 'ok' : 'bad');
      fb.innerHTML = (ratio >= 0.85 ? 'ممتاز ✓ ' : 'حاول مرة أخرى. ') + `الجملة: <span class="en"><b>${esc(target)}</b></span>`;
      return;
    }
    if (act === 'tf') {
      const i = +el.dataset.i, v = el.dataset.v === '1', box = el.closest('.q');
      if (box.dataset.done) return; box.dataset.done = 1;
      const truth = !!d.l.r.q[i][1], ok = v === truth;
      box.querySelectorAll('.opt').forEach(b => { b.disabled = true; if ((b.dataset.v === '1') === truth) b.classList.add('right'); else b.classList.add('wrong'); });
      const fb = box.querySelector('.fb'); fb.className = 'fb ' + (ok ? 'ok' : 'bad'); fb.textContent = ok ? 'صحيح ✓' : 'خطأ — الإجابة الصحيحة: ' + (truth ? 'صح' : 'خطأ');
      if (++view.read.answered >= view.read.total) { markSec(view.day, 'r'); toast('أنهيت القراءة ✓'); }
      return;
    }
    if (act === 'wcheck') {
      const w = d.l.w, min = w.n || 15, txt = $('#wtext').value, words = txt.trim().split(/\s+/).filter(Boolean);
      const low = ' ' + norm(txt) + ' ', missing = w.k.filter(k => !low.includes(' ' + norm(k) + ' ') && !low.includes(norm(k)));
      const st = dayState(view.day); st.writing = txt; save();
      const enough = words.length >= min;
      const hasArabic = /[؀-ۿ]/.test(txt);
      let msg = `<div class="result ${enough && !hasArabic ? 'ok' : 'bad'}">عدد الكلمات: ${words.length} / ${min}. `;
      if (hasArabic) msg += 'اكتب بالإنجليزية فقط. ';
      msg += enough ? '' : 'اكتب كلمات أكثر. ';
      msg += missing.length ? `<br>حاول استخدام: <span class="en">${missing.map(esc).join(', ')}</span>` : '<br>استخدمت الكلمات المطلوبة ✓';
      msg += '</div><p class="muted small">قارن كتابتك بالنموذج: هل بدأت الجملة بحرف كبير؟ هل وضعت نقطة في النهاية؟ هل الفعل صحيح؟</p>';
      $('#wfb').innerHTML = msg;
      if (enough && !hasArabic) { markSec(view.day, 'w'); const t = document.querySelector('.tab[href$="/w"]'); if (t) t.classList.add('done'); toast('تم حفظ كتابتك ✓'); }
      return;
    }
    if (act === 'qpick') {
      const z = view.quiz; if (!z || z.graded) return;
      const i = +el.dataset.i, j = +el.dataset.j; z.sel[i] = j;
      el.parentNode.querySelectorAll('.opt').forEach((b, k) => b.classList.toggle('sel', k === j));
      return;
    }
    if (act === 'qgrade') return gradeQuiz();
    if (act === 'qretry') { route(); return; }
    if (act === 'savename') { S.name = $('#sname').value.trim().slice(0, 40); save(); toast('تم الحفظ ✓'); return; }
    if (act === 'copycode') {
      const t = $('#expcode'); t.select();
      (navigator.clipboard ? navigator.clipboard.writeText(t.value) : Promise.reject()).then(() => toast('تم نسخ الرمز ✓'), () => { try { document.execCommand('copy'); toast('تم نسخ الرمز ✓'); } catch (e2) { toast('انسخ الرمز يدويًا'); } });
      return;
    }
    if (act === 'download') {
      const blob = new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'english-a1-progress-' + today() + '.json';
      document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
      return;
    }
    if (act === 'import') return importData($('#impcode').value);
    if (act === 'reset') { if (confirm('هل أنت متأكد؟ سيتم حذف كل تقدمك على هذا الجهاز.')) { S = defaults(); save(); toast('تم حذف التقدم'); location.hash = '#/'; route(); } return; }
  });
  document.addEventListener('input', e => {
    if (e.target.id === 'wtext') { const c = $('#wcount'); if (c) c.textContent = e.target.value.trim().split(/\s+/).filter(Boolean).length + ' كلمة'; }
  });

  // ---------- Offline support ----------
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }

  // expose for automated tests only
  window.__A1 = { DAYS, UNITS, TOTAL, buildLessonQuiz, buildTestQuiz, state: () => S, view: () => view };
  route();
})();
