/* Content + structure validation. Runs in CI (node tests/validate.js) before every deploy. */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const errors = [];
const err = m => errors.push(m);

// 1) Load all unit files exactly like the browser does (order from index.html)
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m => m[1]);
const ctx = { window: {} };
vm.createContext(ctx);
for (const s of scripts.filter(s => s.includes('/data/'))) {
  const p = path.join(root, s);
  if (!fs.existsSync(p)) { err('Missing script: ' + s); continue; }
  try { vm.runInContext(fs.readFileSync(p, 'utf8'), ctx, { filename: s }); } catch (e) { err('Syntax/runtime error in ' + s + ': ' + e.message); }
}
// app.js must at least parse
try { new vm.Script(fs.readFileSync(path.join(root, 'js/app.js'), 'utf8')); } catch (e) { err('app.js does not parse: ' + e.message); }

// 2) Every local file referenced from index.html must exist
for (const m of html.matchAll(/(?:src|href)="([^"#:]+)"/g)) {
  if (!fs.existsSync(path.join(root, m[1]))) err('index.html references missing file: ' + m[1]);
}

const units = (ctx.window.UNITS || []).slice().sort((a, b) => a.id - b.id);
if (units.length !== 15) err('Expected 15 units, got ' + units.length);
let days = 0, words = 0, mcqs = 0;
units.forEach((u, ui) => {
  if (u.id !== ui + 1) err('Unit ids must be 1..15, got ' + u.id);
  if (!u.title || !u.ta) err(`Unit ${u.id}: missing title`);
  if (!Array.isArray(u.lessons) || u.lessons.length !== 5) err(`Unit ${u.id}: needs 5 lessons`);
  (u.lessons || []).forEach((l, li) => {
    const id = `U${u.id}L${li + 1}`;
    days++;
    if (!l.t || !l.ta) err(id + ': missing titles');
    // grammar
    if (!l.g || !l.g.t || !l.g.x || l.g.x.length < 80) err(id + ': grammar explanation too short');
    if (!l.g || !Array.isArray(l.g.e) || l.g.e.length < 4) err(id + ': needs >=4 grammar examples');
    (l.g.e || []).forEach(e => { if (!e[0] || !e[1]) err(id + ': empty example'); });
    // vocab
    if (!Array.isArray(l.v) || l.v.length < 8) err(id + ': needs >=8 vocab');
    const en = new Set(), ar = new Set();
    (l.v || []).forEach(([w, t]) => {
      words++;
      if (!w || !t) err(id + ': empty vocab item');
      if (en.has(w)) err(id + ': duplicate word ' + w);
      if (ar.has(t)) err(id + ': duplicate translation ' + t);
      en.add(w); ar.add(t);
      if (/[؀-ۿ]/.test(w)) err(id + ': Arabic in English word ' + w);
    });
    // dialogue
    if (!Array.isArray(l.d) || l.d.length < 6) err(id + ': dialogue needs >=6 lines');
    if (new Set((l.d || []).map(x => x[0])).size < 2) err(id + ': dialogue needs 2 speakers');
    const longLines = (l.d || []).filter(x => x[1].split(' ').length >= 3);
    if (longLines.length < 4) err(id + ': not enough dialogue lines for listening');
    // reading
    if (!l.r || !l.r.x || l.r.x.split(' ').length < 30) err(id + ': reading text too short');
    if (!l.r || !Array.isArray(l.r.q) || l.r.q.length < 3) err(id + ': reading needs 3 T/F');
    (l.r.q || []).forEach(q => { if (typeof q[0] !== 'string' || (q[1] !== 0 && q[1] !== 1)) err(id + ': bad T/F item'); });
    // writing
    if (!l.w || !l.w.p || !l.w.m || !Array.isArray(l.w.k) || !l.w.k.length) err(id + ': writing task incomplete');
    else {
      const model = ' ' + l.w.m.toLowerCase().replace(/[’]/g, "'") + ' ';
      l.w.k.forEach(k => { if (!model.includes(k.toLowerCase())) err(id + ': model answer does not contain keyword "' + k + '"'); });
      const n = l.w.n || 15;
      if (l.w.m.split(/\s+/).length < n) err(id + `: model answer shorter than min words (${n})`);
    }
    // grammar MCQ
    if (!Array.isArray(l.q) || l.q.length < 5) err(id + ': needs 5 grammar questions');
    (l.q || []).forEach(q => {
      mcqs++;
      if (q.length !== 4) err(id + ': MCQ must have question + 3 options: ' + q[0]);
      if (new Set(q.slice(1)).size !== 3) err(id + ': duplicate MCQ options: ' + q[0]);
      if (q.slice(1).some(o => !String(o).length)) err(id + ': empty MCQ option');
    });
  });
  days++; // unit test day
});
if (days !== 90) err('Expected 90 days, got ' + days);

if (errors.length) {
  console.error('VALIDATION FAILED (' + errors.length + ' problems):');
  errors.forEach(e => console.error(' - ' + e));
  process.exit(1);
}
console.log(`OK: ${units.length} units, ${days} days, ${words} vocabulary items, ${mcqs} grammar questions. All files present.`);
