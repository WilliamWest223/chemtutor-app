/* ChemTutor — utilities */
(function(){
'use strict';

const U = {};

U.$  = (s, r) => (r||document).querySelector(s);
U.$$ = (s, r) => Array.from((r||document).querySelectorAll(s));

U.el = function(tag, attrs, children){
  const e = document.createElement(tag);
  if (attrs) for (const k in attrs){
    const v = attrs[k];
    if (v == null || v === false) continue;
    if (k === 'class') e.className = v;
    else if (k === 'html') e.innerHTML = v;
    else if (k === 'text') e.textContent = v;
    else if (k.slice(0,2) === 'on' && typeof v === 'function') e.addEventListener(k.slice(2), v);
    else if (k === 'style' && typeof v === 'object') Object.assign(e.style, v);
    else e.setAttribute(k, v === true ? '' : v);
  }
  if (children != null) U.append(e, children);
  return e;
};

U.append = function(parent, c){
  if (c == null) return parent;
  if (Array.isArray(c)) { c.forEach(x => U.append(parent, x)); return parent; }
  parent.appendChild(c.nodeType ? c : document.createTextNode(String(c)));
  return parent;
};

U.esc = s => String(s == null ? '' : s)
  .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
  .replace(/"/g,'&quot;').replace(/'/g,'&#39;');

U.clamp = (v,a,b) => Math.max(a, Math.min(b, v));

/* ---- number formatting ---- */
U.sig = function(x, n){
  n = n || 3;
  if (x === 0) return '0';
  if (!isFinite(x)) return String(x);
  const a = Math.abs(x);
  if (a >= 1e6 || a < 1e-4) return U.sci(x, n);
  return parseFloat(x.toPrecision(n)).toString();
};
U.sci = function(x, n){
  n = n || 3;
  if (x === 0) return '0';
  const e = Math.floor(Math.log10(Math.abs(x)));
  const m = x / Math.pow(10, e);
  return parseFloat(m.toFixed(n-1)) + '×10' + U.supNum(e);
};
U.supNum = function(e){
  const map = {'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³',
    '4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
  return String(e).split('').map(c => map[c] || c).join('');
};
U.fix = (x,n) => (Math.round(x * Math.pow(10,n)) / Math.pow(10,n)).toFixed(n);

/* ---- storage ---- */
U.store = {
  ok: (function(){ try{ localStorage.setItem('__t','1'); localStorage.removeItem('__t'); return true; }catch(e){ return false; } })(),
  mem: {},
  get(k, d){
    try{ const v = this.ok ? localStorage.getItem(k) : this.mem[k];
      return v == null ? d : JSON.parse(v); }catch(e){ return d; }
  },
  set(k, v){
    try{ const s = JSON.stringify(v); if(this.ok) localStorage.setItem(k,s); else this.mem[k]=s; }catch(e){}
  },
  del(k){ try{ if(this.ok) localStorage.removeItem(k); else delete this.mem[k]; }catch(e){} }
};

/* ---- toast ---- */
let toastT;
U.toast = function(msg, ms){
  const t = U.$('#toast');
  if (!t) return;
  t.textContent = msg; t.hidden = false;
  requestAnimationFrame(()=> t.classList.add('show'));
  clearTimeout(toastT);
  toastT = setTimeout(()=>{ t.classList.remove('show'); setTimeout(()=>{t.hidden=true;}, 250); }, ms||1900);
};

/* ---- modal ---- */
U.modal = function(html){
  const m = U.$('#modal'), c = U.$('#modalCard');
  if (!m) return;
  c.innerHTML = html; m.hidden = false;
  const close = e => { if (e.target === m || e.target.closest('[data-close]')) { m.hidden = true; m.removeEventListener('click', close); } };
  m.addEventListener('click', close);
};
U.closeModal = () => { const m = U.$('#modal'); if(m) m.hidden = true; };

/* ---- shuffle (seeded optional) ---- */
U.shuffle = function(arr, seed){
  const a = arr.slice();
  let rnd = seed != null ? U.mulberry(seed) : Math.random;
  for (let i = a.length - 1; i > 0; i--){
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
U.mulberry = function(a){
  return function(){
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
};

U.debounce = function(fn, ms){
  let t; return function(){ const a = arguments, c = this; clearTimeout(t); t = setTimeout(()=>fn.apply(c,a), ms); };
};

U.uid = (function(){ let n = 0; return p => (p||'u') + (++n) + '_' + Math.floor(Math.random()*1e6); })();

U.plural = (n, s, p) => n + ' ' + (n === 1 ? s : (p || s + 's'));

U.today = () => { const d = new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); };
U.daysBetween = (a,b) => Math.round((new Date(b) - new Date(a)) / 86400000);
U.addDays = (iso, n) => { const d = new Date(iso + 'T12:00:00'); d.setDate(d.getDate()+n);
  return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); };

window.U = U;
})();

/* ---------------- course registry ---------------- */
(function(){
  const chapters = [];
  const byId = {};
  const secIndex = {};
  window.CT = {
    chapter: function(ch){
      ch.sections = ch.sections || [];
      ch.sections.forEach(function(s){
        s.chapter = ch.id; s.course = ch.course; s.chapterTitle = ch.title;
        secIndex[s.id] = s;
      });
      chapters.push(ch); byId[ch.id] = ch;
      return ch;
    },
    chapters: chapters,
    chapterById: function(id){ return byId[id]; },
    section: function(id){ return secIndex[id]; },
    allSections: function(){
      const out = [];
      chapters.forEach(function(c){ c.sections.forEach(function(s){ out.push(s); }); });
      return out;
    },
    sort: function(){
      chapters.sort(function(a,b){ return a.course - b.course || a.id - b.id; });
      return chapters;
    }
  };
})();
