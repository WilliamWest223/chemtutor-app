/* ChemTutor — formula parser and molar mass calculator
   Handles nested parentheses, hydrates (CuSO4*5H2O), charges, and coefficients. */
(function(){
'use strict';

/* Parse a chemical formula into { El: count }.
   Throws an Error with a readable message on bad input. */
function parse(formula){
  const src = String(formula).replace(/\s+/g, '');
  if (!src) throw new Error('Enter a formula');

  // hydrate: split on * or ·
  const parts = src.split(/[*·]/);
  const total = {};
  parts.forEach(function(part){
    // leading coefficient (e.g. 5H2O in a hydrate)
    const m = /^(\d+)(.+)$/.exec(part);
    let mult = 1, body = part;
    if (m){ mult = parseInt(m[1], 10); body = m[2]; }
    const counts = parseGroup(body);
    for (const el in counts) total[el] = (total[el] || 0) + counts[el] * mult;
  });
  if (!Object.keys(total).length) throw new Error('No elements found');
  return total;
}

function parseGroup(s){
  const counts = {};
  let i = 0;

  function readNumber(){
    let n = '';
    while (i < s.length && /[0-9]/.test(s[i])) n += s[i++];
    return n === '' ? 1 : parseInt(n, 10);
  }

  function merge(into, from, mult){
    for (const el in from) into[el] = (into[el] || 0) + from[el] * mult;
  }

  while (i < s.length){
    const c = s[i];

    if (c === '(' || c === '[' ){
      const close = c === '(' ? ')' : ']';
      let depth = 1, start = ++i;
      while (i < s.length && depth > 0){
        if (s[i] === c) depth++;
        else if (s[i] === close) depth--;
        i++;
      }
      if (depth !== 0) throw new Error('Unmatched ' + c);
      const inner = s.slice(start, i - 1);
      const mult = readNumber();
      merge(counts, parseGroup(inner), mult);
      continue;
    }

    // ignore trailing charge notation
    if (c === '^' || c === '+' || c === '-' || c === '−'){
      i++;
      while (i < s.length && /[0-9+\-−]/.test(s[i])) i++;
      continue;
    }

    if (/[A-Z]/.test(c)){
      let el = c; i++;
      while (i < s.length && /[a-z]/.test(s[i])) el += s[i++];
      if (!window.PT.bySym[el]) throw new Error('Unknown element: ' + el);
      counts[el] = (counts[el] || 0) + readNumber();
      continue;
    }

    if (/[0-9]/.test(c)) throw new Error('Unexpected number at position ' + (i+1));
    throw new Error('Unexpected character: ' + c);
  }
  return counts;
}

/* Molar mass plus a per-element breakdown */
function molarMass(formula){
  const counts = parse(formula);
  const rows = [];
  let total = 0;
  for (const el in counts){
    const e = window.PT.bySym[el];
    const sub = e.mass * counts[el];
    total += sub;
    rows.push({ sym:el, name:e.name, n:counts[el], mass:e.mass, sub:sub });
  }
  rows.sort(function(a,b){ return b.sub - a.sub; });
  rows.forEach(function(r){ r.pct = total ? (r.sub / total) * 100 : 0; });
  return { total:total, rows:rows, counts:counts };
}

/* Percent composition only */
function percentComposition(formula){
  const r = molarMass(formula);
  return r.rows.map(function(x){ return { sym:x.sym, pct:x.pct }; });
}

/* Empirical formula from a map of element -> mass (or percent) */
function empiricalFromMass(massMap){
  const moles = {}, syms = Object.keys(massMap);
  if (!syms.length) throw new Error('No data');
  syms.forEach(function(el){
    const e = window.PT.bySym[el];
    if (!e) throw new Error('Unknown element: ' + el);
    moles[el] = massMap[el] / e.mass;
  });
  let min = Infinity;
  syms.forEach(function(el){ if (moles[el] > 0 && moles[el] < min) min = moles[el]; });
  const ratio = {};
  syms.forEach(function(el){ ratio[el] = moles[el] / min; });

  // scale up to whole numbers (try multipliers 1..12)
  let best = 1;
  for (let mlt = 1; mlt <= 12; mlt++){
    let ok = true;
    for (const el in ratio){
      const v = ratio[el] * mlt;
      if (Math.abs(v - Math.round(v)) > 0.08) { ok = false; break; }
    }
    if (ok){ best = mlt; break; }
  }
  const out = {};
  for (const el in ratio) out[el] = Math.round(ratio[el] * best);
  return { moles:moles, ratio:ratio, multiplier:best, formula:out };
}

function formatFormula(counts){
  const order = Object.keys(counts).sort();
  // Hill system: C first, then H, then alphabetical
  if (counts.C){
    order.splice(order.indexOf('C'), 1);
    if (counts.H) order.splice(order.indexOf('H'), 1);
    order.unshift.apply(order, counts.H ? ['C','H'] : ['C']);
  }
  return order.map(function(el){
    return el + (counts[el] > 1 ? counts[el] : '');
  }).join('');
}

window.MM = { parse, molarMass, percentComposition, empiricalFromMass, formatFormula };
})();
