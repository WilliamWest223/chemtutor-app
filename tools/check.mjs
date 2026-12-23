#!/usr/bin/env node
/* ChemTutor — offline content check.  node tools/check.mjs [--verbose] [--strict]
   Loads every script index.html loads (DOM stubbed), then validates:
   - chapters/sections: ids, quiz + problem shapes
   - every quiz question: exactly one key,
     index in range, distinct non-empty choices, no NaN/undefined
   - numeric MC with `calc`: keyed choice parses within 2% of calc, and no other choice does
   - problems: numeric answer finite; answer appears in the last worked step (warn only)
   - --strict: error when no number in the last two steps is within 0.5% of a numeric answer
   Exit 1 on any error. */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const VERBOSE = process.argv.includes('--verbose');
const STRICT = process.argv.includes('--strict');
const errs = [], warns = [];
const err = (where, m) => errs.push(where + ': ' + m);
const warn = (where, m) => warns.push(where + ': ' + m);

/* ---------- tiny DOM stub: anything callable, any property ---------- */
function stub(){
  const f = function(){ return P; };
  const P = new Proxy(f, {
    get(t, k){ if (k === Symbol.toPrimitive) return () => ''; if (k === 'length') return 0;
      if (k === 'then') return undefined; return P; },
    set(){ return true; }, apply(){ return P; }, construct(){ return P; }, has(){ return true; }
  });
  return P;
}
const store = {};
const win = {
  console, Math, Date, JSON, Object, Array, String, Number, RegExp, Error, Symbol, Map, Set, Promise,
  parseFloat, parseInt, isFinite, isNaN, setTimeout(){ return 0; }, clearTimeout(){}, requestAnimationFrame(){ return 0; },
  document: stub(), navigator: { userAgent:'node' }, location: { hash:'', search:'' }, history: stub(),
  localStorage: { getItem:k => store[k] ?? null, setItem:(k, v) => { store[k] = String(v); }, removeItem:k => { delete store[k]; } },
  addEventListener(){}, removeEventListener(){}, matchMedia(){ return { matches:false, addEventListener(){} }; },
  speechSynthesis: stub(), fetch(){ return Promise.reject(new Error('offline')); }
};
win.window = win; win.self = win; win.globalThis = win;
const ctx = vm.createContext(win);

/* load in index.html order, stop at views (UI only) */
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const SKIP = /^js\/(views|app)\.js$/;
const scripts = [...html.matchAll(/<script src="([^"?]+)/g)].map(m => m[1]);
for (const s of scripts){
  const p = path.join(ROOT, s);
  if (SKIP.test(s)) continue;
  if (!fs.existsSync(p)){ err(s, 'missing file'); continue; }
  try { vm.runInContext(fs.readFileSync(p, 'utf8'), ctx, { filename:s }); }
  catch (e){ err(s, 'load failed: ' + e.message); }
}

/* ---------- validators ---------- */
const bad = v => v == null || /\bNaN\b|Infinity|\bundefined\s*[×x(]/.test(String(v)) || String(v).trim() === '';
const lead = s => { const m = /^\s*[-+−]?\d*\.?\d+(?:\s*[×x]\s*10\S*|e[-+]?\d+)?/i.exec(String(s).replace(/−/g, '-'));
  if (!m) return NaN; return parseSci(m[0]); };
function parseSci(t){
  t = t.replace(/\s/g, '').replace(/−/g, '-');
  const sup = { '⁰':0,'¹':1,'²':2,'³':3,'⁴':4,'⁵':5,'⁶':6,'⁷':7,'⁸':8,'⁹':9 };
  const m = /^(-?\d*\.?\d+)[×x]10([⁻\-^]*)([⁰¹²³⁴⁵⁶⁷⁸⁹\d]+)/.exec(t);
  if (m){ const e = [...m[3]].map(c => sup[c] ?? +c).join(''); return parseFloat(m[1]) * Math.pow(10, (/[⁻-]/.test(m[2]) ? -1 : 1) * +e); }
  return parseFloat(t);
}
const close = (a, b, tol) => Math.abs(a - b) <= tol * Math.max(Math.abs(b), 1e-300);
let nMC = 0, nCalc = 0, nProb = 0;

function checkMC(where, it){
  nMC++;
  if (!it || typeof it.q !== 'string' || !it.q.trim()) return err(where, 'empty question');
  const c = it.choices;
  if (!Array.isArray(c) || c.length < 2) return err(where, 'needs >=2 choices');
  if (!Number.isInteger(it.a) || it.a < 0 || it.a >= c.length) return err(where, 'key a=' + it.a + ' out of range');
  c.forEach((x, i) => { if (bad(x)) err(where, 'choice ' + i + ' bad: ' + x); });
  const n = c.map(x => String(x).replace(/\s+/g, ' ').trim().toLowerCase());
  if (new Set(n).size !== n.length) err(where, 'duplicate choices: ' + c.join(' | '));
  if (typeof it.calc === 'number'){
    nCalc++;
    const tol = it.tol || 0.02;
    if (!isFinite(it.calc)) return err(where, 'calc not finite');
    const v = lead(c[it.a]);
    if (!close(v, it.calc, tol)) err(where, 'key "' + c[it.a] + '" != calc ' + it.calc);
    c.forEach((x, i) => { if (i !== it.a && close(lead(x), it.calc, tol)) err(where, 'distractor ' + i + ' "' + x + '" also matches calc'); });
  }
}
function checkProblem(where, it){
  nProb++;
  if (!it || typeof it.q !== 'string' || !it.q.trim()) return err(where, 'empty question');
  const a = it.answer;
  if (a == null) return err(where, 'no answer');
  const arr = Array.isArray(a) ? a : [a];
  arr.forEach(v => { if (typeof v === 'number' && !isFinite(v)) err(where, 'answer not finite'); });
  if (it.tol != null && !(it.tol >= 0 && it.tol < 1)) err(where, 'tol ' + it.tol);
  /* recompute check: numeric answer should appear in the worked solution */
  if (typeof a === 'number' && Array.isArray(it.solution) && it.solution.length){
    const txt = it.solution.map(s => (s.math || '') + ' ' + (s.do || '')).join(' ');
    const nums = (txt.replace(/\\times\s*10\^\{?(-?\d+)\}?/g, 'e$1').replace(/\s*e/g, 'e').match(/-?\d*\.?\d+(e-?\d+)?/g) || []).map(Number);
    const tol = Math.max(it.tol || 0.02, 0.02);
    if (!nums.some(x => close(x, a, tol) || close(-x, a, tol))) warn(where, 'answer ' + a + ' not found in worked solution');
    if (STRICT) strictNum(where, a, it.solution);
  }
}
/* --strict: some number in the last two steps must be within 0.5% of |answer| (magnitude only) */
const SUP = { '⁰':0,'¹':1,'²':2,'³':3,'⁴':4,'⁵':5,'⁶':6,'⁷':7,'⁸':8,'⁹':9 };
const NUM = /[-+]?(?:\d+\.?\d*|\.\d+)(?:\s*(?:×|x|\\times|\\cdot|·|\*)\s*10(?:\s*\^\s*\{?\s*([-+]?)\s*(\d+)\}?|([⁻⁺]?)([⁰¹²³⁴⁵⁶⁷⁸⁹]+))|[eE]([-+]?\d+))?/g;
function numsIn(s){
  return [...String(s).replace(/[−–]/g, '-').matchAll(NUM)].map(m => {
    const base = parseFloat(m[0]);
    const e = m[2] ? (m[1] === '-' ? -1 : 1) * +m[2]
      : m[4] ? (m[3] === '⁻' ? -1 : 1) * +[...m[4]].map(c => SUP[c]).join('')
      : m[5] ? +m[5] : 0;
    return e ? parseFloat(m[0].match(/^[-+]?(?:\d+\.?\d*|\.\d+)/)[0]) * Math.pow(10, e) : base;
  }).filter(isFinite);
}
function strictNum(where, a, sol){
  const nums = sol.slice(-2).flatMap(s => numsIn((s.math || '') + ' ' + (s.do || ''))).map(Math.abs);
  const A = Math.abs(a);
  if (nums.some(x => Math.abs(x - A) <= 0.005 * A)) return;
  const near = nums.length ? nums.reduce((b, x) => Math.abs(x - A) < Math.abs(b - A) ? x : b) : 'none';
  err(where, 'answer ' + a + ' vs solution ' + near);
}
/* ---------- chapters ---------- */
const CT = win.CT;
if (!CT || !CT.chapters.length) err('CT', 'no chapters loaded');
const seenSec = {};
(CT ? CT.chapters : []).forEach(ch => {
  if (!ch.id || !ch.title) err('ch' + ch.id, 'missing id/title');
  ch.sections.forEach(s => {
    const w = 'sec ' + s.id;
    if (seenSec[s.id]) err(w, 'duplicate section id'); seenSec[s.id] = 1;
    if (!s.title) err(w, 'no title');
    if (!Array.isArray(s.blocks)) err(w, 'no blocks');
    (s.quiz || []).forEach((q, i) => checkMC(w + ' quiz#' + (i + 1), q));
    (s.problems || []).forEach((p, i) => checkProblem(w + ' prob#' + (i + 1), p));
    (s.cards || []).forEach((c, i) => { if (bad(c.front) || bad(c.back)) err(w + ' card#' + (i + 1), 'empty'); });
  });
});
['13','17','18'].forEach(c => { for (let i = 1; i <= (c === '17' ? 5 : 6); i++){ if (!seenSec[c + '.' + i]) err('sections', 'missing ' + c + '.' + i); } });

/* ---------- typed-number parser (render.js checkNumeric) ---------- */
{
  const cn = win.R && win.R.checkNumeric;
  if (typeof cn !== 'function') err('render.js', 'R.checkNumeric missing');
  else {
    const t = (inp, key, want) => { if (cn(inp, key).ok !== want) err('checkNumeric', JSON.stringify(inp) + ' vs ' + key + ' -> ' + !want + ', wanted ' + want); };
    t('0.5', 0.5, true); t('1/2', 0.5, true); t('1/2', 1, false); t('-3/4', -0.75, true);
    t('10^-3', 0.001, true); t('10^-3', 10, false); t('1e-3', 0.001, true);
    t('6.02e23', 6.02e23, true); t('6.02 x 10^23', 6.02e23, true); t('6.02×10^23', 6.02e23, true);
    t('3.4 kJ', 3.4, true); t('1,000', 1000, true); t('\u22122.5', -2.5, true);
    t('1.5.7', 1.5, false); t('3.4abc', 3.4, false); t('1/0', 1, false); t('abc', 1, false); t('', 1, false);
    t('10', 1, false); t('2/', 2, false);
    t('3.4kJ', 3.4, true); t('50%', 50, true); t('25°C', 25, true); t('3.4 (kJ)', 3.4, true); t('0.25mol/L', 0.25, true);
    t('1.5.7g', 1.5, false); t('3.4gx', 3.4, false);
  }
}

/* ---------- progress state (progress.js) ---------- */
{
  const P = win.PROG;
  if (!P) err('progress.js', 'PROG missing');
  else {
    P.resetAll();
    P.recordExam({ id:'chk', score:1, total:2 });
    if (P.state.exam.length !== 1) err('PROG', 'recordExam did not record');
    P.resetAll();
    if (P.state.exam.length !== 0) err('PROG', 'resetAll restored an old exam record');
    if (P.importJSON('{"exam":"x","seen":[1],"__proto__":{"polluted":1}}') !== true) err('PROG', 'import of odd shape rejected');
    else if (!Array.isArray(P.state.exam) || Array.isArray(P.state.seen) || P.state.polluted) err('PROG', 'import not normalised');
    if (P.importJSON('[1,2]') !== false) err('PROG', 'array import accepted');
    P.resetAll();
  }
}

/* ---------- calculators escape error text ---------- */
{
  const T = win.CALCS;
  const bal = T && (T.find ? T.find(x => x.id === 'balancer') : null);
  if (bal){
    const html = bal.compute({ eq:'<u>x</u> + O2 -> H2O' });
    if (/<u>/.test(html)) err('calcs.js', 'balancer error echoes raw markup: ' + html);
  } else err('calcs.js', 'balancer tool not found');
}

/* ---------- report ---------- */
if (VERBOSE || warns.length) console.log('warnings (' + warns.length + '):' + (VERBOSE ? '\n  ' + warns.join('\n  ') : ' run with --verbose'));
console.log('chapters ' + (CT ? CT.chapters.length : 0) + ' · MC ' + nMC + ' (calc ' + nCalc + ') · problems ' + nProb);
if (errs.length){ console.log('ERRORS (' + errs.length + '):\n  ' + errs.slice(0, 80).join('\n  ')); process.exit(1); }
console.log('OK');
