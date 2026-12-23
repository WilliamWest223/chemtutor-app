/* ChemTutor — progress, mastery, and spaced repetition
   All state lives in localStorage under one key so it is easy to
   export, import, or reset. */
(function(){
'use strict';

const KEY = 'chemtutor.progress.v1';

const DEFAULT = {
  seen:      {},   // sectionId -> timestamp of first open
  read:      {},   // sectionId -> true once the lesson is marked done
  quiz:      {},   // sectionId -> { attempts, best, last }
  problems:  {},   // problemKey -> { tries, solved }
  cards:     {},   // cardKey -> SM-2 state { ef, reps, interval, due, lapses }
  streak:    { last:null, days:0, best:0 },
  exam:      [],   // history of exam runs
  examSlots: {},   // 'e1:9' -> { seen, right }  per-question-number accuracy
  settings:  { theme:'auto', cardsPerDay:40 }
};

let S = null;

/* Build a state object that shares nothing with DEFAULT (a shared DEFAULT.exam
   array used to be mutated by recordExam and then survive resetAll). */
function normalize(stored){
  const base = JSON.parse(JSON.stringify(DEFAULT));
  const o = (stored && typeof stored === 'object' && !Array.isArray(stored)) ? stored : {};
  const out = base;
  Object.keys(o).forEach(function(k){ if (k !== '__proto__') out[k] = o[k]; });
  ['seen','read','quiz','problems','cards','settings','streak','examSlots'].forEach(function(k){
    const v = o[k];
    out[k] = Object.assign({}, JSON.parse(JSON.stringify(DEFAULT[k])),
      (v && typeof v === 'object' && !Array.isArray(v)) ? v : {});
  });
  out.exam = Array.isArray(o.exam) ? o.exam.filter(function(r){ return r && typeof r === 'object'; }) : [];
  return out;
}

function load(){
  if (S) return S;
  S = normalize(U.store.get(KEY, {}));
  return S;
}
function save(){ U.store.set(KEY, S); }

/* ---------------- streak ---------------- */
function touchStreak(){
  load();
  const today = U.today();
  const st = S.streak;
  if (st.last === today) return st;
  if (st.last && U.daysBetween(st.last, today) === 1) st.days += 1;
  else st.days = 1;
  st.last = today;
  if (st.days > st.best) st.best = st.days;
  save();
  return st;
}

/* ---------------- section state ---------------- */
function markSeen(id){
  load();
  if (!S.seen[id]) { S.seen[id] = Date.now(); save(); }
  touchStreak();
}
function markRead(id, v){
  load(); S.read[id] = v !== false; save();
}
function isRead(id){ load(); return !!S.read[id]; }

function recordQuiz(id, correct, total){
  load();
  const q = S.quiz[id] || { attempts:0, best:0, last:0 };
  const pct = total ? correct / total : 0;
  q.attempts += 1;
  q.last = pct;
  if (pct > q.best) q.best = pct;
  S.quiz[id] = q;
  save(); touchStreak();
  return q;
}
function quizOf(id){ load(); return S.quiz[id] || null; }

function recordProblem(key, solved){
  load();
  const p = S.problems[key] || { tries:0, solved:false };
  p.tries += 1;
  if (solved) p.solved = true;
  S.problems[key] = p;
  save(); touchStreak();
  return p;
}
function problemOf(key){ load(); return S.problems[key] || null; }

/* Mastery level for one section: 0 none, 1 opened, 2 read, 3 practiced, 4 mastered */
function mastery(id){
  load();
  const q = S.quiz[id];
  if (q && q.best >= 0.85 && S.read[id]) return 4;
  if (q && q.attempts > 0) return 3;
  if (S.read[id]) return 2;
  if (S.seen[id]) return 1;
  return 0;
}
const MASTERY_LABEL = ['Not started','Opened','Read','Practiced','Mastered'];

/* ---------------- SM-2 lite spaced repetition ---------------- */
/* grade: 0 again · 1 hard · 2 good · 3 easy */
function gradeCard(key, grade){
  load();
  const today = U.today();
  let c = S.cards[key] || { ef:2.5, reps:0, interval:0, due:today, lapses:0 };
  if (grade === 0){
    c.reps = 0; c.interval = 0; c.lapses += 1;
    c.ef = Math.max(1.3, c.ef - 0.2);
    c.due = today;                       // show again this session
  } else {
    const q = grade + 2;                 // map 1,2,3 -> 3,4,5
    c.ef = Math.max(1.3, c.ef + (0.1 - (5-q) * (0.08 + (5-q) * 0.02)));
    c.reps += 1;
    if (c.reps === 1) c.interval = grade === 1 ? 1 : (grade === 2 ? 1 : 3);
    else if (c.reps === 2) c.interval = grade === 1 ? 3 : (grade === 2 ? 6 : 10);
    else c.interval = Math.round(c.interval * c.ef * (grade === 1 ? 0.7 : (grade === 3 ? 1.25 : 1)));
    c.interval = Math.max(1, Math.min(365, c.interval));
    c.due = U.addDays(today, c.interval);
  }
  c.seen = (c.seen || 0) + 1;
  S.cards[key] = c;
  save(); touchStreak();
  return c;
}
function cardState(key){ load(); return S.cards[key] || null; }
function isDue(key){
  load();
  const c = S.cards[key];
  if (!c) return true;                      // never seen -> due
  return c.due <= U.today();
}
function dueCount(keys){
  load();
  return keys.filter(isDue).length;
}

/* ---------------- exam history ---------------- */
function recordExam(rec){
  load();
  S.exam.unshift(Object.assign({ at: Date.now() }, rec));
  S.exam = S.exam.slice(0, 25);
  save(); touchStreak();
}

/* ---------------- aggregate stats ---------------- */
function summary(allSections, allCardKeys){
  load();
  let read = 0, practiced = 0, mastered = 0;
  allSections.forEach(function(id){
    const m = mastery(id);
    if (m >= 2) read++;
    if (m >= 3) practiced++;
    if (m >= 4) mastered++;
  });
  const cards = allCardKeys || [];
  let cardsSeen = 0, cardsDue = 0, cardsMature = 0;
  cards.forEach(function(k){
    const c = S.cards[k];
    if (c) { cardsSeen++; if (c.interval >= 21) cardsMature++; }
    if (isDue(k)) cardsDue++;
  });
  let solved = 0, tried = 0;
  for (const k in S.problems){ tried++; if (S.problems[k].solved) solved++; }
  return {
    total: allSections.length, read, practiced, mastered,
    pctRead: allSections.length ? read / allSections.length : 0,
    pctMastered: allSections.length ? mastered / allSections.length : 0,
    cardsTotal: cards.length, cardsSeen, cardsDue, cardsMature,
    problemsTried: tried, problemsSolved: solved,
    streak: S.streak.days, bestStreak: S.streak.best
  };
}

/* weak spots: sections attempted with low scores */
function weakSections(limit){
  load();
  const out = [];
  for (const id in S.quiz){
    const q = S.quiz[id];
    if (q.attempts > 0 && q.best < 0.8) out.push({ id:id, best:q.best, attempts:q.attempts });
  }
  out.sort(function(a,b){ return a.best - b.best; });
  return out.slice(0, limit || 8);
}

/* ---------------- per-question-number exam tracking ---------------- */
function recordSlot(examId, n, right){
  load();
  const k = examId + ':' + n;
  const c = S.examSlots[k] || { seen:0, right:0 };
  c.seen += 1;
  if (right) c.right += 1;
  S.examSlots[k] = c;
  save();
  return c;
}
function slotStat(examId, n){
  load();
  return S.examSlots[examId + ':' + n] || { seen:0, right:0 };
}
function resetSlots(examId){
  load();
  Object.keys(S.examSlots).forEach(function(k){
    if (k.indexOf(examId + ':') === 0) delete S.examSlots[k];
  });
  save();
}

/* ---------------- export / import / reset ---------------- */
function exportJSON(){ load(); return JSON.stringify(S, null, 2); }
function importJSON(txt){
  try {
    const o = JSON.parse(txt);
    if (!o || typeof o !== 'object' || Array.isArray(o)) return false;
    S = normalize(o);
    save(); return true;
  } catch(e){ return false; }
}
function resetAll(){ S = normalize({}); save(); }

window.PROG = {
  load, save, markSeen, markRead, isRead,
  recordQuiz, quizOf, recordProblem, problemOf,
  mastery, MASTERY_LABEL,
  gradeCard, cardState, isDue, dueCount,
  recordExam, summary, weakSections,
  recordSlot, slotStat, resetSlots,
  exportJSON, importJSON, resetAll,
  get state(){ return load(); }
};
})();
