/* ChemTutor — content block renderer, quiz engine, flashcards */
(function(){
'use strict';

const md = window.CF.md, cf = window.CF.cf, eqf = window.CF.eq;
const el = U.el;

/* ---------------- visuals ---------------- */
function drawVisual(name, opts){
  const fn = window.VIS_REG[name];
  if (!fn) return '<div class="empty small">missing visual: ' + U.esc(name) + '</div>';
  try { return fn(opts || {}); }
  catch(e){ return '<div class="empty small">visual error in ' + U.esc(name) + ': ' + U.esc(e.message) + '</div>'; }
}

/* ---------------- block renderer ---------------- */
const CALLOUT_META = {
  idea:    { cls:'idea',    icon:'◆', head:'The big idea' },
  warn:    { cls:'warn',    icon:'▲', head:'Common mistake' },
  analogy: { cls:'analogy', icon:'≈', head:'Think of it like' },
  tip:     { cls:'tip',     icon:'✦', head:'Shortcut' },
  exam:    { cls:'exam',    icon:'★', head:'On the exam' },
  note:    { cls:'',        icon:'●', head:'Note' }
};

function block(b, ctx){
  if (!b) return '';
  const T = b.t;

  if (T === 'p')  return '<p>' + md(b.x) + '</p>';
  if (T === 'h')  return '<h3>' + md(b.x) + '</h3>';
  if (T === 'h4') return '<h4>' + md(b.x) + '</h4>';

  if (CALLOUT_META[T]){
    const m = CALLOUT_META[T];
    let inner = '';
    if (b.x) inner += '<p>' + md(b.x) + '</p>';
    if (b.items) inner += '<ul>' + b.items.map(function(i){ return '<li>' + md(i) + '</li>'; }).join('') + '</ul>';
    if (b.x2) inner += '<p>' + md(b.x2) + '</p>';
    return '<div class="callout ' + m.cls + '">' +
      '<div class="callout-head"><span>' + m.icon + '</span>' + U.esc(b.title || m.head) + '</div>' +
      '<div class="prose">' + inner + '</div></div>';
  }

  if (T === 'eq'){
    let h = '<div class="eqblock' + (b.hero ? ' hero' : '') + '">' +
      '<span class="eq">' + eqf(b.eq) + '</span>';
    if (b.vars) h += '<div class="varlist">' + b.vars.map(function(v){
      return '<span><b>' + eqf(v[0]) + '</b> ' + U.esc(v[1]) + '</span>'; }).join('') + '</div>';
    if (b.cap) h += '<div class="eq-cap">' + md(b.cap) + '</div>';
    return h + '</div>';
  }

  if (T === 'fig'){
    return '<figure class="fig">' + drawVisual(b.v, b.opts) +
      (b.cap ? '<figcaption>' + md(b.cap) + '</figcaption>' : '') + '</figure>';
  }

  if (T === 'ex'){
    const id = U.uid('ex');
    let h = '<div class="example" data-ex="' + id + '">' +
      '<div class="example-head"><span>✎</span>' + U.esc(b.label || 'Worked example') + '</div>' +
      '<div class="example-q">' + md(b.q) + '</div>';
    h += '<div class="example-toggle"><button class="btn btn-sm" data-toggle-ex="' + id + '">' +
      'Show the full solution</button></div>';
    h += '<div class="example-body" hidden data-exbody="' + id + '">';
    (b.steps || []).forEach(function(st, i){
      h += '<div class="step"><div class="step-n">' + (i+1) + '</div><div class="step-main">' +
        '<div class="step-do">' + md(st.do) + '</div>' +
        (st.math ? '<div class="step-math">' + eqf(st.math) + '</div>' : '') +
        (st.why ? '<div class="step-why">' + md(st.why) + '</div>' : '') +
        '</div></div>';
    });
    h += '</div>';
    if (b.ans) h += '<div class="example-answer" hidden data-exans="' + id + '">' +
      '<span class="lbl">Answer</span><span class="val">' + eqf(b.ans) + '</span></div>';
    return h + '</div>';
  }

  if (T === 'table'){
    let h = '<div class="tbl-wrap"><table class="tbl' + (b.center ? ' center' : '') + '">';
    if (b.cap) h += '<caption>' + md(b.cap) + '</caption>';
    if (b.head) h += '<thead><tr>' + b.head.map(function(c){ return '<th>' + md(c) + '</th>'; }).join('') + '</tr></thead>';
    h += '<tbody>' + (b.rows || []).map(function(r){
      return '<tr>' + r.map(function(c){ return '<td>' + md(c) + '</td>'; }).join('') + '</tr>';
    }).join('') + '</tbody></table></div>';
    return h;
  }

  if (T === 'list'){
    const tag = b.ord ? 'ol' : 'ul';
    return '<' + tag + '>' + (b.items||[]).map(function(i){ return '<li>' + md(i) + '</li>'; }).join('') + '</' + tag + '>';
  }

  if (T === 'steps'){
    let h = '<div class="example"><div class="example-head"><span>⚑</span>' +
      U.esc(b.title || 'Procedure') + '</div><div class="example-body">';
    (b.items || []).forEach(function(it, i){
      const txt = typeof it === 'string' ? { do:it } : it;
      h += '<div class="step"><div class="step-n">' + (i+1) + '</div><div class="step-main">' +
        '<div class="step-do">' + md(txt.do) + '</div>' +
        (txt.math ? '<div class="step-math">' + eqf(txt.math) + '</div>' : '') +
        (txt.why ? '<div class="step-why">' + md(txt.why) + '</div>' : '') +
        '</div></div>';
    });
    return h + '</div></div>';
  }

  if (T === 'defs'){
    let h = '<div class="tbl-wrap"><table class="tbl">';
    if (b.cap) h += '<caption>' + md(b.cap) + '</caption>';
    h += '<tbody>';
    (b.items||[]).forEach(function(d){
      h += '<tr><td style="width:30%"><strong>' + md(d[0]) + '</strong></td><td>' + md(d[1]) + '</td></tr>';
    });
    return h + '</tbody></table></div>';
  }

  if (T === 'html') return b.x || '';
  return '';
}

function blocks(list, ctx){
  return (list || []).map(function(b){ return block(b, ctx); }).join('');
}

/* wire up the show-solution toggles inside a rendered container */
function wireExamples(root){
  U.$$('[data-toggle-ex]', root).forEach(function(btn){
    btn.addEventListener('click', function(){
      const id = btn.getAttribute('data-toggle-ex');
      const body = U.$('[data-exbody="' + id + '"]', root);
      const ans  = U.$('[data-exans="' + id + '"]', root);
      const open = !body.hidden;
      body.hidden = open;
      if (ans) ans.hidden = open;
      btn.textContent = open ? 'Show the full solution' : 'Hide solution';
    });
  });
}

/* ================= QUIZ ================= */
const LETTERS = ['A','B','C','D','E','F'];

function renderQuiz(questions, opts){
  opts = opts || {};
  const wrap = el('div', { class:'quiz-wrap' });
  const state = { answered:0, correct:0, total:questions.length, done:{} };

  questions.forEach(function(q, qi){
    const card = el('div', { class:'q-card' });
    const meta = el('div', { class:'q-meta' });
    meta.appendChild(el('span', { class:'q-num', text:'Q' + (qi+1) + ' / ' + questions.length }));
    if (q.tag) meta.appendChild(el('span', { class:'chip teal', text:q.tag }));
    if (opts.showSource && q._src) meta.appendChild(el('span', { class:'chip', text:q._src }));
    card.appendChild(meta);
    card.appendChild(el('div', { class:'q-text', html: md(q.q) }));

    const choices = el('div', { class:'q-choices' });
    const order = opts.shuffle ? U.shuffle(q.choices.map(function(c,i){ return i; }), qi * 31 + 7)
                              : q.choices.map(function(c,i){ return i; });
    const btns = [];
    order.forEach(function(origIdx, dispIdx){
      const b = el('button', { class:'choice', type:'button' });
      b.appendChild(el('span', { class:'ck', text:LETTERS[dispIdx] }));
      b.appendChild(el('span', { html: md(q.choices[origIdx]) }));
      b._orig = origIdx;
      b.addEventListener('click', function(){
        if (state.done[qi]) return;
        state.done[qi] = true;
        state.answered++;
        const right = origIdx === q.a;
        if (right) state.correct++;
        btns.forEach(function(x){
          x.classList.add('locked');
          if (x._orig === q.a) x.classList.add('correct');
          else if (x === b) x.classList.add('wrong');
          else x.classList.add('dim');
        });
        const fb = el('div', { class:'q-feedback ' + (right ? 'good' : 'bad') });
        fb.appendChild(el('div', { class:'fb-head',
          html: (right ? '<span>✓</span> Correct' : '<span>✗</span> Not quite') }));
        fb.appendChild(el('div', { html: md(q.why || '') }));
        if (!right && q.choices[q.a] != null){
          fb.appendChild(el('div', { class:'small mt-1',
            html: '<strong>Answer:</strong> ' + md(q.choices[q.a]) }));
        }
        card.appendChild(fb);
        if (opts.onAnswer) opts.onAnswer(state, qi, right);
        if (state.answered === state.total && opts.onDone) opts.onDone(state);
      });
      btns.push(b);
      choices.appendChild(b);
    });
    card.appendChild(choices);
    wrap.appendChild(card);
  });
  return { node: wrap, state: state };
}

/* ================= NUMERIC / TEXT PROBLEMS ================= */
/* Strict parse of a typed number: 3.4, -.5, 6.02e23, 6.02x10^23, 1/2, 10^-3,
   optionally followed by a unit: any word after a space ("3.4 kJ", "3.4 (kJ)"),
   or a known unit typed straight after the number ("3.4kJ", "50%", "25°C").
   Anything else ("1.5.7", "3.4abc", "1/0") is rejected, never prefix-parsed. */
const NUM_RE = '(?:\\d+\\.?\\d*|\\.\\d+)(?:e[-+]?\\d+)?';
const VALUE_RE = new RegExp('^([-+]?)(?:(' + NUM_RE + ')(?:/(' + NUM_RE + '))?|10\\^([-+]?\\d+))$', 'i');
const UNIT = '(?:kJ|J|kcal|cal|eV|kg|mg|[µu]g|ng|g|mmol|mol|mmHg|[mn]?M|[cmnpk]m|m|mL|L|atm|torr|kPa|Pa|bar|°\\s?[CFK]|[KCFVAsh]|mV|min|MHz|Hz|amu|Å|%)';
const GLUED_UNIT_RE = new RegExp('^(.*?[\\d.])\\(?' + UNIT + '(?![A-Za-z]).*$');
function parseTyped(input){
  let s = String(input).trim().replace(/,/g, '')
    .replace(/×10\^?/gi, 'e').replace(/x10\^?/gi, 'e')
    .replace(/\s*[×x]\s*10\s*\^?\s*/gi, 'e')
    .replace(/−/g, '-');
  const u = s.match(/^(\S+)\s+[(]?[A-Za-zµ°Å%][^\s]*(?:\s+[^\s]+)*$/) || s.match(GLUED_UNIT_RE);
  if (u) s = u[1];
  const m = s.match(VALUE_RE);
  if (!m) return NaN;
  let v;
  if (m[4] !== undefined) v = Math.pow(10, parseInt(m[4], 10));
  else {
    v = parseFloat(m[2]);
    if (m[3] !== undefined) { const d = parseFloat(m[3]); if (!d) return NaN; v = v / d; }
  }
  return m[1] === '-' ? -v : v;
}

function checkNumeric(input, answer, tol){
  const v = parseTyped(input);
  if (!isFinite(v)) return { ok:false, reason:'not a number' };
  const a = parseFloat(answer);
  if (!isFinite(a)) return { ok:false, reason:'bad key' };
  const t = tol == null ? 0.02 : tol;         // default 2% relative
  const diff = Math.abs(v - a);
  const allow = Math.abs(a) * t + (Math.abs(a) < 1e-12 ? 1e-9 : 0);
  return { ok: diff <= allow || diff < 1e-12, value:v };
}

function renderProblems(problems, opts){
  opts = opts || {};
  const wrap = el('div');
  problems.forEach(function(p, pi){
    const key = (opts.keyPrefix || 'p') + ':' + pi;
    const card = el('div', { class:'q-card' });
    const meta = el('div', { class:'q-meta' });
    meta.appendChild(el('span', { class:'q-num', text:'Problem ' + (pi+1) }));
    if (p.tag) meta.appendChild(el('span', { class:'chip violet', text:p.tag }));
    const prev = PROG.problemOf(key);
    if (prev && prev.solved) meta.appendChild(el('span', { class:'chip green', text:'✓ solved' }));
    card.appendChild(meta);
    card.appendChild(el('div', { class:'q-text', html: md(p.q) }));

    const row = el('div', { class:'numeric-row' });
    const input = el('input', { class:'numeric-in', type:'text',
      placeholder: p.kind === 'text' ? 'your answer' : 'e.g. 3.42  or  6.02e23',
      autocomplete:'off', spellcheck:'false' });
    row.appendChild(input);
    if (p.unit) row.appendChild(el('span', { class:'unit-tag', html: eqf(p.unit) }));
    const checkBtn = el('button', { class:'btn btn-primary btn-sm', text:'Check' });
    const hintBtn  = p.hint ? el('button', { class:'btn btn-sm btn-ghost', text:'Hint' }) : null;
    const solBtn   = el('button', { class:'btn btn-sm btn-ghost', text:'Show solution' });
    row.appendChild(checkBtn);
    if (hintBtn) row.appendChild(hintBtn);
    row.appendChild(solBtn);
    card.appendChild(row);

    const fbSlot = el('div');
    card.appendChild(fbSlot);

    function verdict(ok, msg){
      fbSlot.innerHTML = '';
      input.classList.remove('ok','no');
      input.classList.add(ok ? 'ok' : 'no');
      const fb = el('div', { class:'q-feedback ' + (ok ? 'good' : 'bad') });
      fb.appendChild(el('div', { class:'fb-head',
        html: ok ? '<span>✓</span> Correct' : '<span>✗</span> Try again' }));
      fb.appendChild(el('div', { html: md(msg) }));
      fbSlot.appendChild(fb);
    }
    function doCheck(){
      const v = input.value.trim();
      if (!v) return;
      let ok, msg;
      if (p.kind === 'text'){
        const norm = function(x){ return String(x).toLowerCase().replace(/[\s\-_,.]/g,''); };
        const accept = [].concat(p.answer);
        ok = accept.some(function(a){ return norm(a) === norm(v); });
        msg = ok ? (p.why || 'Exactly right.') : 'Check your spelling and try once more.';
      } else {
        const r = checkNumeric(v, p.answer, p.tol);
        ok = r.ok;
        msg = ok ? (p.why || 'That matches.')
                 : 'Not the value we are looking for. Watch units and significant figures.';
      }
      PROG.recordProblem(key, ok);
      verdict(ok, msg);
      if (ok && opts.onSolved) opts.onSolved(pi);
    }
    checkBtn.addEventListener('click', doCheck);
    input.addEventListener('keydown', function(e){ if (e.key === 'Enter') doCheck(); });
    if (hintBtn) hintBtn.addEventListener('click', function(){
      fbSlot.innerHTML = '<div class="solution-box"><div class="sol-head">Hint</div>' + md(p.hint) + '</div>';
      hintBtn.disabled = true;
    });
    solBtn.addEventListener('click', function(){
      let h = '<div class="solution-box"><div class="sol-head">Full solution</div>';
      if (p.solution && Array.isArray(p.solution)){
        h += '<div class="example-body" style="border:0">';
        p.solution.forEach(function(st, i){
          const o = typeof st === 'string' ? { do:st } : st;
          h += '<div class="step" style="padding-left:0"><div class="step-n">' + (i+1) + '</div><div class="step-main">' +
            '<div class="step-do">' + md(o.do) + '</div>' +
            (o.math ? '<div class="step-math">' + eqf(o.math) + '</div>' : '') +
            (o.why ? '<div class="step-why">' + md(o.why) + '</div>' : '') + '</div></div>';
        });
        h += '</div>';
      } else if (p.solution){
        h += md(p.solution);
      }
      h += '<div class="mt-2"><strong>Answer:</strong> <span class="mono">' +
        eqf(String(p.answer)) + (p.unit ? ' ' + eqf(p.unit) : '') + '</span></div></div>';
      fbSlot.innerHTML = h;
      PROG.recordProblem(key, false);
    });
    wrap.appendChild(card);
  });
  return wrap;
}

/* ================= FLASHCARDS ================= */
function renderFlashcards(cards, opts){
  opts = opts || {};
  const host = el('div');
  let queue = cards.slice();
  let idx = 0, flipped = false, graded = 0;

  const stage = el('div', { class:'fc-stage' });
  const card  = el('div', { class:'fc' });
  const front = el('div', { class:'fc-face' });
  const back  = el('div', { class:'fc-face fc-back' });
  card.appendChild(front); card.appendChild(back);
  stage.appendChild(card);

  const counter = el('div', { class:'center small muted mt-2' });
  const grade = el('div', { class:'fc-grade' });
  const GRADES = [
    { g:0, l:'Again', k:'1', c:'g0' },
    { g:1, l:'Hard',  k:'2', c:'g1' },
    { g:2, l:'Good',  k:'3', c:'g2' },
    { g:3, l:'Easy',  k:'4', c:'g3' }
  ];
  GRADES.forEach(function(G){
    const b = el('button', { class:'grade-btn ' + G.c,
      html: G.l + '<kbd>' + G.k + '</kbd>' });
    b.addEventListener('click', function(){ doGrade(G.g); });
    grade.appendChild(b);
  });
  grade.style.visibility = 'hidden';

  function paint(){
    if (idx >= queue.length){
      host.innerHTML = '';
      host.appendChild(el('div', { class:'empty' , html:
        '<div class="big">✓</div><div style="font-size:1.2rem;font-weight:600;color:var(--ink)">Deck finished</div>' +
        '<div class="small mt-1">You graded ' + graded + ' card' + (graded===1?'':'s') + ' this session.</div>' }));
      const again = el('button', { class:'btn btn-primary mt-3', text:'Study again' });
      again.addEventListener('click', function(){ queue = cards.slice(); idx = 0; graded = 0; rebuild(); });
      host.appendChild(el('div', { class:'center' }, again));
      if (opts.onFinish) opts.onFinish(graded);
      return;
    }
    const c = queue[idx];
    flipped = false; card.classList.remove('flipped');
    grade.style.visibility = 'hidden';
    front.innerHTML = '<div class="fc-label">Question</div>' +
      (c.src ? '<div class="fc-src">' + U.esc(c.src) + '</div>' : '') +
      '<div class="fc-content">' + md(c.front) + '</div>' +
      '<div class="fc-hint">click or press Space to flip</div>';
    back.innerHTML = '<div class="fc-label">Answer</div>' +
      (c.src ? '<div class="fc-src">' + U.esc(c.src) + '</div>' : '') +
      '<div class="fc-content">' + md(c.back) + '</div>';
    counter.innerHTML = 'Card ' + (idx+1) + ' of ' + queue.length +
      (c.key && PROG.cardState(c.key) ? ' · interval ' + PROG.cardState(c.key).interval + 'd' : ' · new');
  }
  function flip(){
    flipped = !flipped;
    card.classList.toggle('flipped', flipped);
    grade.style.visibility = flipped ? 'visible' : 'hidden';
  }
  function doGrade(g){
    if (!flipped) return;
    const c = queue[idx];
    if (c.key) PROG.gradeCard(c.key, g);
    graded++;
    if (g === 0) queue.push(c);           // requeue at the end of this session
    idx++;
    paint();
  }
  card.addEventListener('click', flip);

  function rebuild(){
    host.innerHTML = '';
    host.appendChild(stage);
    host.appendChild(grade);
    host.appendChild(counter);
    paint();
  }
  rebuild();

  host._key = function(e){
    if (e.key === ' ' || e.key === 'Enter'){ e.preventDefault(); flip(); }
    else if (['1','2','3','4'].indexOf(e.key) >= 0){ e.preventDefault(); doGrade(+e.key - 1); }
  };
  return host;
}

window.R = {
  block, blocks, wireExamples, drawVisual,
  renderQuiz, renderProblems, renderFlashcards, checkNumeric
};
})();
