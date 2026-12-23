/* ChemTutor — router, sidebar, search, theme, boot */
(function(){
'use strict';

const el = U.el, md = window.CF.md;
let keyHandler = null;

/* ---------------- theme ---------------- */
function applyTheme(){
  const saved = U.store.get('chemtutor.theme', 'auto');
  document.documentElement.setAttribute('data-theme', saved);
  syncSystemClass();
}
function syncSystemClass(){
  const mode = document.documentElement.getAttribute('data-theme');
  const dark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.classList.toggle('sys-dark', mode === 'auto' && dark);
}
function cycleTheme(){
  const cur = U.store.get('chemtutor.theme', 'auto');
  const next = cur === 'auto' ? 'light' : (cur === 'light' ? 'dark' : 'auto');
  U.store.set('chemtutor.theme', next);
  applyTheme();
  U.toast('Theme: ' + next);
}

/* ---------------- sidebar ---------------- */
function buildSidebar(activeId){
  const host = U.$('#sidebarScroll');
  if (!host) return;
  host.innerHTML = '';

  // progress summary
  const allSecs = CT.allSections().map(function(s){ return s.id; });
  const allCards = [];
  CT.allSections().forEach(function(s){ (s.cards || []).forEach(function(_, i){ allCards.push(s.id + ':c' + i); }); });
  const sum = PROG.summary(allSecs, allCards);
  const sp = el('div', { class:'side-progress' });
  sp.appendChild(el('div', { class:'sp-row', html:
    '<span>Progress</span><span>' + sum.read + '/' + sum.total + '</span>' }));
  sp.appendChild(el('div', { class:'sp-bar', html:
    '<div class="sp-fill" style="width:' + (sum.pctRead * 100) + '%"></div>' }));
  host.appendChild(sp);

  // top links
  const nav = el('div', { class:'nav-sec' });
  [
    ['#/home', '⌂', 'Home'],
    ['#/practice', '✎', 'Practice problems'],
    ['#/flashcards', '▤', 'Flashcards' + (sum.cardsDue ? ' (' + sum.cardsDue + ')' : '')],
    ['#/exam', '★', 'Exam mode (mixed)'],
    ['#/tools', '⚙', 'Calculators'],
    ['#/periodic', '⊞', 'Periodic table'],
    ['#/reference', '≡', 'Reference tables'],
    ['#/settings', '◎', 'Settings']
  ].forEach(function(x){
    const a = el('a', { class:'nav-item', href:x[0] });
    a.appendChild(el('span', { class:'nav-ico', text:x[1] }));
    a.appendChild(el('span', { text:x[2] }));
    if (location.hash.indexOf(x[0]) === 0) a.classList.add('active');
    nav.appendChild(a);
  });
  host.appendChild(nav);

  // chapters grouped by course
  [1, 2].forEach(function(course){
    const chs = CT.sort().filter(function(c){ return c.course === course; });
    if (!chs.length) return;
    const sec = el('div', { class:'nav-sec' });
    sec.appendChild(el('div', { class:'nav-sec-title',
      text: course === 1 ? 'General Chemistry I' : 'General Chemistry II' }));
    chs.forEach(function(ch){
      const isActive = activeId && CT.section(activeId) && CT.section(activeId).chapter === ch.id;
      const group = el('div', { class:'ch-group' + (isActive ? ' open' : '') });

      const done = ch.sections.filter(function(s){ return PROG.mastery(s.id) >= 2; }).length;
      const dotCls = done === 0 ? '' : (done === ch.sections.length ? 'p3' : (done > ch.sections.length / 2 ? 'p2' : 'p1'));

      const head = el('button', { class:'ch-head', type:'button' });
      head.appendChild(el('span', { class:'caret', html:
        '<svg width="9" height="9" viewBox="0 0 10 10"><path d="M3 1l4 4-4 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' }));
      head.appendChild(el('span', { class:'ch-num', text:String(ch.id) }));
      head.appendChild(el('span', { class:'ch-t', text:ch.title }));
      head.appendChild(el('span', { class:'ch-dot ' + dotCls }));
      head.addEventListener('click', function(){ group.classList.toggle('open'); });
      group.appendChild(head);

      const bodyEl = el('div', { class:'ch-body' });
      ch.sections.forEach(function(s){
        const a = el('a', { class:'sec-item' + (s.id === activeId ? ' active' : ''), href:'#/s/' + s.id });
        a.appendChild(el('span', { class:'sec-n', text:s.id }));
        a.appendChild(el('span', { text:s.title }));
        const m = PROG.mastery(s.id);
        if (m >= 4) a.appendChild(el('span', { class:'sec-mark', style:{ color:'var(--green)' }, text:'✓' }));
        else if (m >= 2) a.appendChild(el('span', { class:'sec-mark', style:{ color:'var(--accent)' }, text:'•' }));
        bodyEl.appendChild(a);
      });
      group.appendChild(bodyEl);
      sec.appendChild(group);
    });
    host.appendChild(sec);
  });

  // scroll active into view
  const act = U.$('.sec-item.active', host);
  if (act) setTimeout(function(){ act.scrollIntoView({ block:'nearest' }); }, 50);
}

/* ---------------- search ---------------- */
let searchIndex = null;
function buildIndex(){
  if (searchIndex) return searchIndex;
  searchIndex = [];
  CT.allSections().forEach(function(s){
    const parts = [s.title, (s.objectives || []).join(' ')];
    (s.blocks || []).forEach(function(b){
      if (b.x) parts.push(b.x);
      if (b.title) parts.push(b.title);
      if (b.q) parts.push(b.q);
      if (b.eq) parts.push(b.eq);
      if (b.items) parts.push(b.items.map(function(i){
        return typeof i === 'string' ? i : (Array.isArray(i) ? i.join(' ') : (i.do || '')); }).join(' '));
    });
    (s.cards || []).forEach(function(c){ parts.push(c.front + ' ' + c.back); });
    searchIndex.push({
      id: s.id, title: s.title, chapter: s.chapter, chapterTitle: s.chapterTitle,
      hay: (s.id + ' ' + parts.join(' ')).toLowerCase().replace(/\[\[|\]\]|\*\*/g, '')
    });
  });
  // also index tools and reference
  window.CALCS.forEach(function(t){
    searchIndex.push({ id:'tool:' + t.id, title:t.name, chapter:'tool', chapterTitle:'Calculator',
      hay:(t.name + ' ' + t.desc).toLowerCase() });
  });
  return searchIndex;
}

function doSearch(q){
  const box = U.$('#searchResults');
  const term = q.trim().toLowerCase();
  if (term.length < 2){ box.hidden = true; return; }
  const idx = buildIndex();
  const words = term.split(/\s+/);
  const hits = [];
  idx.forEach(function(row){
    let score = 0;
    words.forEach(function(w){
      if (row.title.toLowerCase().indexOf(w) >= 0) score += 10;
      if (row.id.toLowerCase().indexOf(w) >= 0) score += 8;
      const n = (row.hay.match(new RegExp(w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length;
      score += Math.min(n, 6);
    });
    if (score > 0) hits.push({ row: row, score: score });
  });
  hits.sort(function(a, b){ return b.score - a.score; });
  const top = hits.slice(0, 14);

  if (!top.length){
    box.innerHTML = '<div class="sr-empty">Nothing found for “' + U.esc(q) + '”</div>';
    box.hidden = false; return;
  }
  let h = '<div class="sr-head">' + top.length + ' result' + (top.length === 1 ? '' : 's') + '</div>';
  top.forEach(function(x){
    const r = x.row;
    const href = r.chapter === 'tool' ? '#/tools' : '#/s/' + r.id;
    const sub = r.chapter === 'tool' ? 'Calculator' : ('Ch ' + r.chapter + ' · ' + r.chapterTitle);
    h += '<a class="sr-item" href="' + href + '">' +
         '<div class="sr-t">' + (r.chapter === 'tool' ? '' : r.id + ' · ') + U.esc(r.title) + '</div>' +
         '<div class="sr-c">' + U.esc(sub) + '</div></a>';
  });
  box.innerHTML = h;
  box.hidden = false;
}

/* ---------------- router ---------------- */
function route(){
  const hash = location.hash || '#/home';
  const parts = hash.replace(/^#\/?/, '').split('?')[0].split('/');
  const main = U.$('#main');
  let node, activeId = null;

  const V = window.VIEWS;
  switch (parts[0]){
    case '': case 'home': node = V.home(); break;
    case 'ch':   node = V.chapter(parts[1]); break;
    case 's':    node = V.section(parts[1]); activeId = parts[1]; break;
    case 'practice':
      node = parts[1] ? V.practiceChapter(parts[1]) : V.practice(); break;
    case 'flashcards': node = V.flashcards(); break;
    case 'exam':       node = V.exam(); break;
    case 'tools':      node = V.tools(); break;
    case 'periodic':   node = window.PERIODIC.view(); break;
    case 'reference':  node = V.reference(); break;
    case 'settings':   node = V.settings(); break;
    default:           node = V.notFound();
  }

  keyHandler = null;
  main.innerHTML = '';
  main.appendChild(node);
  buildSidebar(activeId);

  // active pill in topbar
  U.$$('.pill-link').forEach(function(a){
    a.classList.toggle('active', hash.indexOf(a.getAttribute('href')) === 0);
  });

  document.body.classList.remove('nav-open');
  const box = U.$('#searchResults');
  if (box) box.hidden = true;
  window.scrollTo(0, 0);
  main.focus({ preventScroll:true });
}

/* ---------------- boot ---------------- */
function boot(){
  applyTheme();
  if (window.matchMedia){
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    if (mq.addEventListener) mq.addEventListener('change', syncSystemClass);
  }

  CT.sort();
  PROG.load();

  window.addEventListener('hashchange', route);

  U.$('#themeToggle').addEventListener('click', cycleTheme);
  U.$('#menuToggle').addEventListener('click', function(){
    document.body.classList.toggle('nav-open');
  });
  U.$('#scrim').addEventListener('click', function(){
    document.body.classList.remove('nav-open');
  });

  const search = U.$('#globalSearch');
  search.addEventListener('input', U.debounce(function(){ doSearch(search.value); }, 140));
  search.addEventListener('focus', function(){ if (search.value.trim().length >= 2) doSearch(search.value); });
  document.addEventListener('click', function(e){
    if (!e.target.closest('.search-wrap')) { const b = U.$('#searchResults'); if (b) b.hidden = true; }
  });

  // keyboard shortcuts
  document.addEventListener('keydown', function(e){
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName);
    if (e.key === '/' && !typing){ e.preventDefault(); search.focus(); search.select(); return; }
    if (e.key === 'Escape'){
      if (document.activeElement === search){ search.blur(); U.$('#searchResults').hidden = true; }
      U.closeModal();
      document.body.classList.remove('nav-open');
      return;
    }
    if (typing) return;
    if (keyHandler) keyHandler(e);
    // section prev/next with [ and ]
    const m = /^#\/s\/(.+)$/.exec(location.hash);
    if (m && (e.key === '[' || e.key === ']')){
      const all = CT.allSections();
      const i = all.findIndex(function(x){ return x.id === m[1]; });
      const t = e.key === '[' ? all[i-1] : all[i+1];
      if (t) location.hash = '#/s/' + t.id;
    }
  });

  route();

  // hide splash
  setTimeout(function(){
    const b = U.$('#boot');
    if (b) { b.classList.add('gone'); setTimeout(function(){ b.remove(); }, 400); }
  }, 220);
}

window.APP = {
  go: function(h){ if (location.hash === h) route(); else location.hash = h; },
  refreshSidebar: function(){
    const m = /^#\/s\/(.+)$/.exec(location.hash);
    buildSidebar(m ? m[1] : null);
  },
  setKeyHandler: function(fn){ keyHandler = fn; }
};

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
})();
