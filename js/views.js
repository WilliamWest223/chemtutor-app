/* ChemTutor — page views */
(function(){
'use strict';

const el = U.el, md = window.CF.md, cf = window.CF.cf;
const V = {};

function pageHead(eyebrow, title, sub){
  return el('div', { class:'page-head', html:
    (eyebrow ? '<div class="eyebrow">' + U.esc(eyebrow) + '</div>' : '') +
    '<h1 class="page-title">' + md(title) + '</h1>' +
    (sub ? '<p class="page-sub">' + md(sub) + '</p>' : '') });
}

/* ==================== HOME ==================== */
V.home = function(){
  const chapters = CT.sort();
  const allSecs = CT.allSections().map(function(s){ return s.id; });
  const allCards = [];
  CT.allSections().forEach(function(s){
    (s.cards || []).forEach(function(c, i){ allCards.push(s.id + ':c' + i); });
  });
  const sum = PROG.summary(allSecs, allCards);

  const page = el('div', { class:'page' });

  // hero
  const hero = el('div', { class:'hero' });
  hero.appendChild(el('div', { class:'hero-inner', html:
    '<div class="eyebrow">General Chemistry I &amp; II</div>' +
    '<h1 class="page-title" style="margin-bottom:10px">Everything, from zero.</h1>' +
    '<p class="page-sub" style="margin-bottom:18px">' +
    CT.allSections().length + ' sections across ' + chapters.length + ' chapters — full lessons, worked examples, ' +
    'diagrams, practice problems, and flashcards.</p>' }));
  const heroBtns = el('div', { class:'row', style:{ position:'relative' } });
  const resume = firstUnfinished();
  heroBtns.appendChild(el('a', { class:'btn btn-primary btn-lg', href:'#/s/' + (resume ? resume.id : '1.1'),
    text: sum.read > 0 ? 'Continue: ' + (resume ? resume.id + ' ' + resume.title : 'review') : 'Start at the beginning' }));
  if (sum.cardsDue > 0)
    heroBtns.appendChild(el('a', { class:'btn btn-lg', href:'#/flashcards', text: sum.cardsDue + ' cards due' }));
  heroBtns.appendChild(el('a', { class:'btn btn-lg', href:'#/exam', text:'Practice exam' }));
  hero.querySelector('.hero-inner').appendChild(heroBtns);
  page.appendChild(hero);

  // stats
  const stats = el('div', { class:'stat-grid mb-4' });
  [
    { v: sum.read + '/' + sum.total, l:'sections read', c:'accent' },
    { v: sum.mastered, l:'mastered', c:'green' },
    { v: sum.cardsDue, l:'cards due today', c:'violet' },
    { v: sum.problemsSolved, l:'problems solved', c:'' },
    { v: sum.streak, l:'day streak', c:'amber' }
  ].forEach(function(s){
    stats.appendChild(el('div', { class:'stat ' + s.c, html:
      '<div class="sv">' + s.v + '</div><div class="sl">' + s.l + '</div>' }));
  });
  page.appendChild(stats);

  // overall progress bar
  const pb = el('div', { class:'card mb-4' });
  pb.appendChild(el('div', { class:'row between mb-1', html:
    '<span class="small" style="font-weight:600">Course progress</span>' +
    '<span class="small muted">' + Math.round(sum.pctRead * 100) + '% read · ' +
    Math.round(sum.pctMastered * 100) + '% mastered</span>' }));
  pb.appendChild(el('div', { class:'progressbar', html:
    '<div class="fill" style="width:' + (sum.pctRead * 100) + '%"></div>' }));
  page.appendChild(pb);

  // weak spots
  const weak = PROG.weakSections(5);
  if (weak.length){
    const w = el('div', { class:'card mb-4' });
    w.appendChild(el('h3', { class:'sub-h', text:'Worth another look' }));
    const list = el('div', { class:'stack', style:{ gap:'8px' } });
    weak.forEach(function(x){
      const s = CT.section(x.id);
      if (!s) return;
      list.appendChild(el('a', { class:'row between', href:'#/s/' + x.id, style:{ textDecoration:'none' }, html:
        '<span class="small" style="color:var(--ink)">' + x.id + ' · ' + U.esc(s.title) + '</span>' +
        '<span class="chip rose">best ' + Math.round(x.best * 100) + '%</span>' }));
    });
    w.appendChild(list);
    page.appendChild(w);
  }

  // chapter grids by course
  [1, 2].forEach(function(course){
    const chs = chapters.filter(function(c){ return c.course === course; });
    if (!chs.length) return;
    page.appendChild(el('h2', { class:'sec-h mt-4', text: course === 1 ? 'General Chemistry I' : 'General Chemistry II' }));
    const grid = el('div', { class:'grid-cards' });
    chs.forEach(function(ch){
      const done = ch.sections.filter(function(s){ return PROG.mastery(s.id) >= 2; }).length;
      const card = el('a', { class:'ccard', href:'#/ch/' + ch.id });
      card.appendChild(el('div', { class:'ccard-top', html:
        '<span class="ccard-num">CHAPTER ' + ch.id + '</span>' +
        '<span class="chip ' + (done === ch.sections.length ? 'green' : (done ? 'teal' : '')) + '">' +
        done + '/' + ch.sections.length + '</span>' }));
      card.appendChild(el('div', { class:'ccard-title', text: ch.title }));
      card.appendChild(el('div', { class:'ccard-meta', text:
        ch.sections.length + ' sections · ' +
        ch.sections.reduce(function(a, s){ return a + (s.problems || []).length; }, 0) + ' problems' }));
      card.appendChild(el('div', { class:'ccard-secs', text:
        ch.sections.slice(0, 3).map(function(s){ return s.title; }).join(' · ') +
        (ch.sections.length > 3 ? ' · …' : '') }));
      grid.appendChild(card);
    });
    page.appendChild(grid);
  });

  return page;
};

function firstUnfinished(){
  const secs = CT.allSections();
  for (let i = 0; i < secs.length; i++) if (!PROG.isRead(secs[i].id)) return secs[i];
  return secs[0];
}

/* ==================== CHAPTER ==================== */
V.chapter = function(id){
  const ch = CT.chapterById(+id);
  if (!ch) return notFound();
  const page = el('div', { class:'page' });
  page.appendChild(pageHead('Chapter ' + ch.id + ' · General Chemistry ' + (ch.course === 1 ? 'I' : 'II'),
    ch.title, ch.blurb));

  const grid = el('div', { class:'grid-cards' });
  ch.sections.forEach(function(s){
    const m = PROG.mastery(s.id);
    const card = el('a', { class:'ccard', href:'#/s/' + s.id });
    card.appendChild(el('div', { class:'ccard-top', html:
      '<span class="ccard-num">' + s.id + '</span>' +
      '<span class="chip ' + ['','','teal','violet','green'][m] + '">' + PROG.MASTERY_LABEL[m] + '</span>' }));
    card.appendChild(el('div', { class:'ccard-title', text:s.title }));
    card.appendChild(el('div', { class:'ccard-meta', text:
      (s.cards || []).length + ' cards · ' + (s.quiz || []).length + ' quiz · ' +
      (s.problems || []).length + ' problems' }));
    if (s.objectives) card.appendChild(el('div', { class:'ccard-secs', text: s.objectives[0] }));
    grid.appendChild(card);
  });
  page.appendChild(grid);
  return page;
};

/* ==================== SECTION ==================== */
V.section = function(id){
  const s = CT.section(id);
  if (!s) return notFound();
  PROG.markSeen(id);

  const page = el('div', { class:'page' });
  const all = CT.allSections();
  const idx = all.findIndex(function(x){ return x.id === id; });
  const prev = all[idx - 1], next = all[idx + 1];

  page.appendChild(pageHead('Chapter ' + s.chapter + ' · ' + s.chapterTitle, s.id + '  ' + s.title));

  // tabs
  const tabs = el('div', { class:'tab-row' });
  const body = el('div');
  const TABS = [
    { k:'learn', l:'Lesson' },
    { k:'quiz',  l:'Quiz',      n:(s.quiz || []).length },
    { k:'prob',  l:'Problems',  n:(s.problems || []).length },
    { k:'cards', l:'Flashcards',n:(s.cards || []).length }
  ].filter(function(t){ return t.k === 'learn' || t.n > 0; });

  let active = 'learn';
  function paint(){
    U.$$('.tab', tabs).forEach(function(t){ t.classList.toggle('on', t.dataset.k === active); });
    body.innerHTML = '';
    if (active === 'learn') body.appendChild(learnTab(s));
    else if (active === 'quiz') body.appendChild(quizTab(s));
    else if (active === 'prob') body.appendChild(problemTab(s));
    else body.appendChild(cardsTab(s));
    window.scrollTo({ top:0, behavior:'smooth' });
  }
  TABS.forEach(function(t){
    const b = el('button', { class:'tab', type:'button',
      html: t.l + (t.n ? '<span class="cnt">' + t.n + '</span>' : '') });
    b.dataset.k = t.k;
    b.addEventListener('click', function(){ active = t.k; paint(); });
    tabs.appendChild(b);
  });
  page.appendChild(tabs);
  page.appendChild(body);

  // footer nav
  const nav = el('div', { class:'sec-nav' });
  if (prev) nav.appendChild(el('a', { href:'#/s/' + prev.id, html:
    '<div class="dir">← Previous</div><div class="t">' + prev.id + ' ' + U.esc(prev.title) + '</div>' }));
  if (next) nav.appendChild(el('a', { class:'next', href:'#/s/' + next.id, html:
    '<div class="dir">Next →</div><div class="t">' + next.id + ' ' + U.esc(next.title) + '</div>' }));
  page.appendChild(nav);

  paint();
  return page;
};

function learnTab(s){
  const wrap = el('div', { class:'lesson-wide' });
  if (s.objectives){
    wrap.appendChild(el('div', { class:'objectives', html:
      '<div class="oh">By the end of this section you should be able to</div><ul>' +
      s.objectives.map(function(o){ return '<li>' + md(o) + '</li>'; }).join('') + '</ul>' }));
  }
  const prose = el('div', { class:'prose lesson', html: window.R.blocks(s.blocks) });
  wrap.appendChild(prose);
  window.R.wireExamples(prose);

  // mark as read
  const done = el('div', { class:'card mt-4 row between' });
  const isRead = PROG.isRead(s.id);
  done.appendChild(el('div', { html:
    '<div style="font-weight:600">' + (isRead ? 'Marked as read' : 'Finished reading?') + '</div>' +
    '<div class="small muted">Tracking this helps the app suggest what to study next.</div>' }));
  const btn = el('button', { class:'btn ' + (isRead ? '' : 'btn-primary'),
    text: isRead ? 'Mark unread' : 'Mark as read' });
  btn.addEventListener('click', function(){
    const now = !PROG.isRead(s.id);
    PROG.markRead(s.id, now);
    U.toast(now ? 'Marked as read' : 'Marked unread');
    window.APP.refreshSidebar();
    btn.textContent = now ? 'Mark unread' : 'Mark as read';
    btn.classList.toggle('btn-primary', !now);
  });
  done.appendChild(btn);
  wrap.appendChild(done);
  return wrap;
}

function quizTab(s){
  const wrap = el('div', { class:'page-narrow' });
  wrap.appendChild(el('p', { class:'small muted mb-3',
    text:'Answer each question — you get an explanation either way. Your best score is saved.' }));
  const q = window.R.renderQuiz(s.quiz, {
    shuffle:false,
    onDone:function(st){
      PROG.recordQuiz(s.id, st.correct, st.total);
      window.APP.refreshSidebar();
      const pct = Math.round((st.correct / st.total) * 100);
      const res = el('div', { class:'card mt-3 center' , html:
        '<div style="font-size:2rem;font-weight:700;color:' +
        (pct >= 85 ? 'var(--green)' : pct >= 60 ? 'var(--amber)' : 'var(--rose)') + '">' + pct + '%</div>' +
        '<div class="small muted">' + st.correct + ' of ' + st.total + ' correct</div>' +
        '<div class="small mt-2">' + (pct >= 85 ? 'Solid. This section counts as mastered.' :
          pct >= 60 ? 'Decent — re-read the parts you missed and try again.' :
          'Worth going back through the lesson before moving on.') + '</div>' });
      wrap.appendChild(res);
      res.scrollIntoView({ behavior:'smooth', block:'center' });
    }
  });
  wrap.appendChild(q.node);
  const prev = PROG.quizOf(s.id);
  if (prev) wrap.insertBefore(el('div', { class:'chip green mb-2',
    text:'Previous best: ' + Math.round(prev.best * 100) + '% over ' + U.plural(prev.attempts, 'attempt') }), wrap.firstChild);
  return wrap;
}

function problemTab(s){
  const wrap = el('div', { class:'page-narrow' });
  wrap.appendChild(el('p', { class:'small muted mb-3',
    text:'Numeric answers are checked within 2–4%, so rounding differences are fine. Scientific notation works: type 6.02e23.' }));
  wrap.appendChild(window.R.renderProblems(s.problems, { keyPrefix:s.id }));
  return wrap;
}

function cardsTab(s){
  const wrap = el('div', { class:'page-narrow' });
  const cards = (s.cards || []).map(function(c, i){
    return { front:c.front, back:c.back, key:s.id + ':c' + i, src:s.id };
  });
  const host = window.R.renderFlashcards(cards, {});
  wrap.appendChild(host);
  window.APP.setKeyHandler(host._key);
  return wrap;
}

/* ==================== PRACTICE ==================== */
V.practice = function(){
  const page = el('div', { class:'page' });
  page.appendChild(pageHead('Practice', 'Problem sets',
    'Every numeric and written problem in the course, grouped by chapter. Pick a chapter or shuffle the lot.'));

  const chapters = CT.sort();
  const grid = el('div', { class:'grid-cards' });
  chapters.forEach(function(ch){
    const n = ch.sections.reduce(function(a, s){ return a + (s.problems || []).length; }, 0);
    if (!n) return;
    let solved = 0;
    ch.sections.forEach(function(s){
      (s.problems || []).forEach(function(_, i){
        const p = PROG.problemOf(s.id + ':' + i);
        if (p && p.solved) solved++;
      });
    });
    const card = el('a', { class:'ccard', href:'#/practice/' + ch.id });
    card.appendChild(el('div', { class:'ccard-top', html:
      '<span class="ccard-num">CH ' + ch.id + '</span>' +
      '<span class="chip ' + (solved === n ? 'green' : solved ? 'teal' : '') + '">' + solved + '/' + n + '</span>' }));
    card.appendChild(el('div', { class:'ccard-title', text:ch.title }));
    card.appendChild(el('div', { class:'ccard-meta', text: U.plural(n, 'problem') }));
    grid.appendChild(card);
  });
  page.appendChild(grid);
  return page;
};

V.practiceChapter = function(id){
  const ch = CT.chapterById(+id);
  if (!ch) return notFound();
  const page = el('div', { class:'page-narrow' });
  page.appendChild(pageHead('Practice · Chapter ' + ch.id, ch.title,
    'Work through these with paper. Hints and full solutions are one click away.'));
  ch.sections.forEach(function(s){
    if (!(s.problems || []).length) return;
    page.appendChild(el('h2', { class:'sec-h mt-4', html: s.id + ' &nbsp;' + U.esc(s.title) }));
    page.appendChild(window.R.renderProblems(s.problems, { keyPrefix:s.id }));
  });
  return page;
};

/* ==================== FLASHCARDS ==================== */
V.flashcards = function(){
  const page = el('div', { class:'page-narrow' });
  page.appendChild(pageHead('Flashcards', 'Spaced repetition',
    'Cards you grade as **Again** come back this session. Everything else is scheduled further out the better you know it.'));

  const all = [];
  CT.allSections().forEach(function(s){
    (s.cards || []).forEach(function(c, i){
      all.push({ front:c.front, back:c.back, key:s.id + ':c' + i, src:s.id, chapter:s.chapter, course:s.course });
    });
  });
  const due = all.filter(function(c){ return PROG.isDue(c.key); });

  const controls = el('div', { class:'card mb-3' });
  controls.appendChild(el('div', { class:'row between mb-2', html:
    '<span style="font-weight:600">' + due.length + ' of ' + all.length + ' cards due</span>' }));
  const row = el('div', { class:'row' });
  const opts = [
    { l:'Due today (' + due.length + ')', get:function(){ return U.shuffle(due).slice(0, 60); } },
    { l:'All cards',   get:function(){ return U.shuffle(all).slice(0, 60); } },
    { l:'Chem 1 only', get:function(){ return U.shuffle(all.filter(function(c){ return c.course === 1; })).slice(0, 60); } },
    { l:'Chem 2 only', get:function(){ return U.shuffle(all.filter(function(c){ return c.course === 2; })).slice(0, 60); } }
  ];
  const host = el('div', { class:'mt-3' });
  opts.forEach(function(o, i){
    const b = el('button', { class:'btn' + (i === 0 ? ' btn-primary' : ''), text:o.l });
    b.addEventListener('click', function(){
      const deck = o.get();
      host.innerHTML = '';
      if (!deck.length){
        host.appendChild(el('div', { class:'empty', html:
          '<div class="big">✓</div><div>Nothing due right now. Come back tomorrow, or study all cards.</div>' }));
        return;
      }
      const fc = window.R.renderFlashcards(deck, {});
      host.appendChild(fc);
      window.APP.setKeyHandler(fc._key);
      host.scrollIntoView({ behavior:'smooth', block:'start' });
    });
    row.appendChild(b);
  });
  controls.appendChild(row);
  controls.appendChild(el('div', { class:'small muted mt-2',
    html:'Keyboard: <kbd>Space</kbd> flips · <kbd>1</kbd> again · <kbd>2</kbd> hard · <kbd>3</kbd> good · <kbd>4</kbd> easy' }));
  page.appendChild(controls);
  page.appendChild(host);
  return page;
};

/* ==================== EXAM ==================== */
V.exam = function(){
  const page = el('div', { class:'page-narrow' });
  page.appendChild(pageHead('Exam mode', 'Mixed practice exam',
    'Questions drawn at random across whichever chapters you pick. No feedback until you submit — like the real thing.'));

  const chapters = CT.sort();
  const setup = el('div', { class:'card mb-3' });
  setup.appendChild(el('h3', { class:'sub-h', text:'Choose your scope' }));

  const picks = {};
  const chipRow = el('div', { class:'row mb-3' });
  chapters.forEach(function(ch){
    const b = el('button', { class:'chip', text:'Ch ' + ch.id, type:'button' });
    b.addEventListener('click', function(){
      picks[ch.id] = !picks[ch.id];
      b.classList.toggle('teal', picks[ch.id]);
    });
    chipRow.appendChild(b);
  });
  setup.appendChild(chipRow);

  const quick = el('div', { class:'row mb-3' });
  [['All chapters', function(c){ return true; }],
   ['Chem 1 only', function(c){ return c.course === 1; }],
   ['Chem 2 only', function(c){ return c.course === 2; }]].forEach(function(q){
    const b = el('button', { class:'btn btn-sm', text:q[0] });
    b.addEventListener('click', function(){
      chapters.forEach(function(c){ picks[c.id] = q[1](c); });
      U.$$('button', chipRow).forEach(function(x, i){ x.classList.toggle('teal', !!picks[chapters[i].id]); });
    });
    quick.appendChild(b);
  });
  setup.appendChild(quick);

  const lenRow = el('div', { class:'row' });
  lenRow.appendChild(el('span', { class:'small muted', text:'Length:' }));
  let len = 20;
  [10, 20, 40, 60].forEach(function(n){
    const b = el('button', { class:'btn btn-sm' + (n === 20 ? ' btn-primary' : ''), text:String(n) });
    b.addEventListener('click', function(){
      len = n;
      U.$$('button', lenRow).forEach(function(x){ x.classList.remove('btn-primary'); });
      b.classList.add('btn-primary');
    });
    lenRow.appendChild(b);
  });
  setup.appendChild(lenRow);

  const startBtn = el('button', { class:'btn btn-primary btn-lg mt-3', text:'Start exam' });
  setup.appendChild(startBtn);
  page.appendChild(setup);

  const host = el('div');
  page.appendChild(host);

  startBtn.addEventListener('click', function(){
    const chosen = chapters.filter(function(c){ return picks[c.id]; });
    const pool = [];
    (chosen.length ? chosen : chapters).forEach(function(ch){
      ch.sections.forEach(function(s){
        if (presetSecs && presetSecs.indexOf(s.id) < 0) return;
        (s.quiz || []).forEach(function(q){
          pool.push(Object.assign({}, q, { _src: s.id }));
        });
      });
    });
    if (!pool.length){ U.toast('No questions in that selection'); return; }
    const qs = U.shuffle(pool).slice(0, Math.min(len, pool.length));
    runExam(host, qs);
  });

  // history
  const hist = PROG.state.exam;
  if (hist.length){
    const h = el('div', { class:'card mt-4' });
    h.appendChild(el('h3', { class:'sub-h', text:'Recent attempts' }));
    const t = el('div', { class:'stack', style:{ gap:'6px' } });
    hist.slice(0, 6).forEach(function(r){
      const pct = Math.round((r.correct / r.total) * 100);
      t.appendChild(el('div', { class:'row between small', html:
        '<span class="muted">' + new Date(r.at).toLocaleDateString() + ' · ' + r.total + ' questions</span>' +
        '<span class="chip ' + (pct >= 85 ? 'green' : pct >= 60 ? 'amber' : 'rose') + '">' + pct + '%</span>' }));
    });
    h.appendChild(t);
    page.appendChild(h);
  }
  return page;
};

function runExam(host, questions){
  host.innerHTML = '';
  const answers = {};
  const wrap = el('div');
  const LETTERS = ['A','B','C','D','E','F'];

  questions.forEach(function(q, qi){
    const card = el('div', { class:'q-card' });
    card.appendChild(el('div', { class:'q-meta', html:
      '<span class="q-num">Q' + (qi + 1) + ' / ' + questions.length + '</span>' +
      '<span class="chip">' + q._src + '</span>' }));
    card.appendChild(el('div', { class:'q-text', html: md(q.q) }));
    const ch = el('div', { class:'q-choices' });
    const order = U.shuffle(q.choices.map(function(_, i){ return i; }), qi * 97 + 13);
    const btns = [];
    order.forEach(function(orig, disp){
      const b = el('button', { class:'choice', type:'button' });
      b.appendChild(el('span', { class:'ck', text:LETTERS[disp] }));
      b.appendChild(el('span', { html: md(q.choices[orig]) }));
      b.addEventListener('click', function(){
        answers[qi] = orig;
        btns.forEach(function(x){ x.classList.remove('correct'); x.style.borderColor = ''; });
        b.style.borderColor = 'var(--accent)';
        b.style.background = 'var(--accent-soft)';
        btns.forEach(function(x){ if (x !== b) x.style.background = ''; });
      });
      btns.push(b);
      ch.appendChild(b);
    });
    card.appendChild(ch);
    wrap.appendChild(card);
  });

  const submit = el('button', { class:'btn btn-primary btn-lg mt-3', text:'Submit exam' });
  submit.addEventListener('click', function(){
    const unanswered = questions.filter(function(_, i){ return answers[i] === undefined; }).length;
    if (unanswered && !confirm(unanswered + ' question(s) unanswered. Submit anyway?')) return;
    let correct = 0;
    questions.forEach(function(q, i){ if (answers[i] === q.a) correct++; });
    PROG.recordExam({ correct:correct, total:questions.length });

    // re-render with feedback
    const cards = U.$$('.q-card', wrap);
    questions.forEach(function(q, i){
      const card = cards[i];
      const btns = U.$$('.choice', card);
      btns.forEach(function(b, d){
        b.classList.add('locked');
        b.style.background = ''; b.style.borderColor = '';
        const label = b.querySelector('.ck').textContent;
        const origIdx = q.choices.findIndex(function(c, ci){
          return U.shuffle(q.choices.map(function(_, k){ return k; }), i * 97 + 13)[LETTERS.indexOf(label)] === ci;
        });
      });
      // simpler: rebuild feedback by matching text
      const orderArr = U.shuffle(q.choices.map(function(_, k){ return k; }), i * 97 + 13);
      btns.forEach(function(b, d){
        const orig = orderArr[d];
        if (orig === q.a) b.classList.add('correct');
        else if (orig === answers[i]) b.classList.add('wrong');
        else b.classList.add('dim');
      });
      const ok = answers[i] === q.a;
      const fb = el('div', { class:'q-feedback ' + (ok ? 'good' : 'bad') });
      fb.appendChild(el('div', { class:'fb-head', html: ok ? '<span>✓</span> Correct' : '<span>✗</span> Incorrect' }));
      fb.appendChild(el('div', { html: md(q.why || '') }));
      fb.appendChild(el('div', { class:'small mt-1', html:
        'Review <a href="#/s/' + q._src + '">section ' + q._src + '</a>' }));
      card.appendChild(fb);
    });

    const pct = Math.round((correct / questions.length) * 100);
    const res = el('div', { class:'card center mt-3' , html:
      '<div class="eyebrow">Result</div>' +
      '<div style="font-size:3rem;font-weight:700;line-height:1.1;color:' +
      (pct >= 85 ? 'var(--green)' : pct >= 60 ? 'var(--amber)' : 'var(--rose)') + '">' + pct + '%</div>' +
      '<div class="muted">' + correct + ' of ' + questions.length + ' correct</div>' });
    host.insertBefore(res, host.firstChild);
    submit.remove();
    window.scrollTo({ top:0, behavior:'smooth' });
    window.APP.refreshSidebar();
  });

  host.appendChild(wrap);
  host.appendChild(submit);
  host.scrollIntoView({ behavior:'smooth' });
}

/* ==================== TOOLS ==================== */
V.tools = function(){
  const page = el('div', { class:'page' });
  page.appendChild(pageHead('Tools', 'Calculators',
    'Working calculators for every quantitative topic in the course. They show intermediate steps, not just answers.'));

  const grid = el('div', { class:'grid-cards', style:{ gridTemplateColumns:'repeat(auto-fill,minmax(330px,1fr))' } });
  window.CALCS.forEach(function(t){
    const card = el('div', { class:'tool' });
    card.appendChild(el('div', { class:'row between', html:
      '<h3>' + U.esc(t.name) + '</h3><span class="chip">' + t.chapter + '</span>' }));
    card.appendChild(el('div', { class:'tool-sub', text:t.desc }));

    const out = el('div', { class:'tool-out', html:'<span class="muted">Results appear here.</span>' });
    const inputs = {};

    function run(){
      const vals = {};
      t.fields.forEach(function(f){
        const raw = inputs[f.k].value.trim();
        if (f.type === 'number') vals[f.k] = raw === '' ? null : parseFloat(raw.replace(/×10\^?/gi, 'e').replace(/−/g, '-'));
        else vals[f.k] = raw;
      });
      try { out.innerHTML = t.compute(vals) || '<span class="muted">—</span>'; }
      catch(e){ out.innerHTML = '<span class="err">' + U.esc(e.message) + '</span>'; }
    }

    t.fields.forEach(function(f){
      const field = el('div', { class:'field' });
      field.appendChild(el('label', { text:f.label }));
      let input;
      if (f.type === 'select'){
        input = el('select');
        f.options.forEach(function(o){ input.appendChild(el('option', { value:o, text:o })); });
      } else {
        input = el('input', { type:'text', placeholder:f.placeholder || '', autocomplete:'off', spellcheck:'false' });
      }
      input.addEventListener('input', U.debounce(run, 200));
      input.addEventListener('change', run);
      inputs[f.k] = input;
      field.appendChild(input);
      card.appendChild(field);
    });
    card.appendChild(out);
    grid.appendChild(card);
  });
  page.appendChild(grid);
  return page;
};

/* ==================== REFERENCE ==================== */
V.reference = function(){
  const R = window.REF;
  const page = el('div', { class:'page' });
  page.appendChild(pageHead('Reference', 'Tables and constants',
    'The data you would be given on an exam formula sheet — plus the tables you are expected to have memorized.'));

  function table(title, head, rows, note){
    const w = el('div', { class:'tbl-wrap mb-4' });
    let h = '<table class="tbl"><caption>' + U.esc(title) + '</caption>';
    if (head) h += '<thead><tr>' + head.map(function(x){ return '<th>' + x + '</th>'; }).join('') + '</tr></thead>';
    h += '<tbody>' + rows.map(function(r){
      return '<tr>' + r.map(function(c){ return '<td>' + c + '</td>'; }).join('') + '</tr>';
    }).join('') + '</tbody></table>';
    w.innerHTML = h;
    if (note) w.appendChild(el('div', { class:'small muted', style:{ padding:'8px 15px' }, text:note }));
    return w;
  }

  page.appendChild(table('Constants', ['Symbol','Name','Value'],
    R.CONST.map(function(c){ return [ '<span class="mono">' + c.sym + '</span>', c.name, '<span class="mono">' + c.val + '</span>' ]; })));

  page.appendChild(table('Polyatomic ions — memorize these', ['Formula','Name','Formula','Name'],
    (function(){
      const rows = [];
      for (let i = 0; i < R.POLY.length; i += 2){
        const a = R.POLY[i], b = R.POLY[i+1];
        rows.push([ cf(a.f), a.n, b ? cf(b.f) : '', b ? b.n : '' ]);
      }
      return rows;
    })()));

  page.appendChild(table('Solubility rules — SOLUBLE', ['Rule','Exceptions (insoluble)'],
    R.SOLUBILITY.soluble.map(function(x){ return [ md(x.rule.replace(/([A-Z][A-Za-z0-9()^+-]*)/g, '$1')), x.exc ]; })));
  page.appendChild(table('Solubility rules — INSOLUBLE', ['Rule','Exceptions (soluble)'],
    R.SOLUBILITY.insoluble.map(function(x){ return [ x.rule, x.exc ]; })));

  page.appendChild(table('Strong acids (all others are weak)', ['Formula','Name'],
    R.STRONG_ACIDS.map(function(a){ return [ cf(a.f), a.n ]; })));
  page.appendChild(table('Strong bases', ['Formula','Name'],
    R.STRONG_BASES.map(function(a){ return [ cf(a.f), a.n ]; })));

  page.appendChild(table('Ka values at 25 °C', ['Acid','Name','Ka','pKa'],
    R.KA.map(function(a){ return [ cf(a.f), a.n, U.sci(a.ka, 2), (-Math.log10(a.ka)).toFixed(2) ]; })));
  page.appendChild(table('Kb values at 25 °C', ['Base','Name','Kb','pKb'],
    R.KB.map(function(a){ return [ cf(a.f), a.n, U.sci(a.kb, 2), (-Math.log10(a.kb)).toFixed(2) ]; })));

  page.appendChild(table('Ksp values at 25 °C', ['Compound','Ksp','Compound','Ksp'],
    (function(){
      const rows = [];
      for (let i = 0; i < R.KSP.length; i += 2){
        const a = R.KSP[i], b = R.KSP[i+1];
        rows.push([ cf(a.f), U.sci(a.ksp, 2), b ? cf(b.f) : '', b ? U.sci(b.ksp, 2) : '' ]);
      }
      return rows;
    })()));

  page.appendChild(table('Standard reduction potentials (25 °C)', ['Half-reaction','E° (V)'],
    R.SRP.map(function(s){ return [ cf(s.half), s.e.toFixed(2) ]; }),
    'Most positive at the top — those are the strongest oxidizing agents. Most negative at the bottom — strongest reducing agents.'));

  page.appendChild(table('Thermodynamic data (298 K)', ['Substance','ΔHf° (kJ/mol)','S° (J/mol·K)','ΔGf° (kJ/mol)'],
    R.THERMO.map(function(t){ return [ cf(t.f), t.h.toFixed(1), t.s.toFixed(1), t.g.toFixed(1) ]; })));

  page.appendChild(table('Specific heats (J/g·°C)', ['Substance','c'],
    R.SPEC_HEAT.map(function(s){ return [ cf(s.f), s.c.toFixed(3) ]; })));

  page.appendChild(table('Average bond energies (kJ/mol)', ['Bond','Energy','Bond','Energy'],
    (function(){
      const rows = [];
      for (let i = 0; i < R.BOND_E.length; i += 2){
        const a = R.BOND_E[i], b = R.BOND_E[i+1];
        rows.push([ a.b, a.e, b ? b.b : '', b ? b.e : '' ]);
      }
      return rows;
    })()));

  page.appendChild(table('VSEPR geometries', ['SN','Electron arrangement','Bonding / lone','Molecular shape','Angle'],
    R.VSEPR.map(function(v){ return [ v.sn, v.arrange, v.bp + ' / ' + v.lp, '<b>' + v.shape + '</b>', v.ang ]; })));

  return page;
};

/* ==================== SETTINGS ==================== */
V.settings = function(){
  const page = el('div', { class:'page-narrow' });
  page.appendChild(pageHead('Settings', 'Your data',
    'Everything is stored locally in this browser. Nothing is sent anywhere.'));

  const allSecs = CT.allSections().map(function(s){ return s.id; });
  const allCards = [];
  CT.allSections().forEach(function(s){ (s.cards || []).forEach(function(_, i){ allCards.push(s.id + ':c' + i); }); });
  const sum = PROG.summary(allSecs, allCards);

  const stats = el('div', { class:'card mb-3' });
  stats.appendChild(el('h3', { class:'sub-h', text:'Progress summary' }));
  stats.appendChild(el('div', { class:'small', style:{ lineHeight:'2' }, html:
    'Sections read: <b>' + sum.read + ' / ' + sum.total + '</b><br>' +
    'Sections mastered: <b>' + sum.mastered + '</b><br>' +
    'Flashcards seen: <b>' + sum.cardsSeen + ' / ' + sum.cardsTotal + '</b> (mature: ' + sum.cardsMature + ')<br>' +
    'Problems solved: <b>' + sum.problemsSolved + ' / ' + sum.problemsTried + ' attempted</b><br>' +
    'Current streak: <b>' + sum.streak + ' days</b> (best ' + sum.bestStreak + ')' }));
  page.appendChild(stats);

  const io = el('div', { class:'card mb-3' });
  io.appendChild(el('h3', { class:'sub-h', text:'Backup and restore' }));
  io.appendChild(el('p', { class:'small muted mb-2',
    text:'Copy this text somewhere safe to move your progress to another browser or machine.' }));
  const ta = el('textarea', { rows:6, style:{ width:'100%', fontFamily:'var(--font-mono)', fontSize:'11px' } });
  ta.value = PROG.exportJSON();
  io.appendChild(ta);
  const ioRow = el('div', { class:'row mt-2' });
  const copyBtn = el('button', { class:'btn btn-sm', text:'Copy to clipboard' });
  copyBtn.addEventListener('click', function(){
    ta.select();
    try { document.execCommand('copy'); U.toast('Copied'); } catch(e){ U.toast('Select and copy manually'); }
  });
  const importBtn = el('button', { class:'btn btn-sm', text:'Import from the box above' });
  importBtn.addEventListener('click', function(){
    if (PROG.importJSON(ta.value)){ U.toast('Progress imported'); window.APP.go(location.hash); }
    else U.toast('That does not look like valid progress data');
  });
  ioRow.appendChild(copyBtn); ioRow.appendChild(importBtn);
  io.appendChild(ioRow);
  page.appendChild(io);

  const danger = el('div', { class:'card' });
  danger.appendChild(el('h3', { class:'sub-h', text:'Reset' }));
  danger.appendChild(el('p', { class:'small muted mb-2',
    text:'This erases all progress, quiz scores, and flashcard scheduling. It cannot be undone.' }));
  const resetBtn = el('button', { class:'btn btn-sm', style:{ borderColor:'var(--rose)', color:'var(--rose)' },
    text:'Reset all progress' });
  resetBtn.addEventListener('click', function(){
    if (confirm('Erase all progress? This cannot be undone.')){
      PROG.resetAll(); U.toast('Progress reset'); window.APP.go('#/home');
    }
  });
  danger.appendChild(resetBtn);
  page.appendChild(danger);
  return page;
};

function notFound(){
  return el('div', { class:'empty', html:
    '<div class="big">?</div><div>That page does not exist.</div>' +
    '<div class="mt-2"><a class="btn" href="#/home">Back to start</a></div>' });
}

V.notFound = notFound;
window.VIEWS = V;
})();
