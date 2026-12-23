/* ChemTutor — chemical equation balancer
   Solves the composition matrix over the rationals (exact, no floating point drift),
   then scales the null-space vector to the smallest positive integers. */
(function(){
'use strict';

/* ---------- exact rational arithmetic ---------- */
function gcd(a, b){ a = Math.abs(a); b = Math.abs(b); while (b){ const t = b; b = a % b; a = t; } return a; }
function lcm(a, b){ return Math.abs(a * b) / (gcd(a, b) || 1); }

function R(n, d){
  d = d === undefined ? 1 : d;
  if (d === 0) throw new Error('Division by zero');
  if (d < 0){ n = -n; d = -d; }
  const g = gcd(n, d) || 1;
  return { n: n / g, d: d / g };
}
const radd = (a, b) => R(a.n * b.d + b.n * a.d, a.d * b.d);
const rsub = (a, b) => R(a.n * b.d - b.n * a.d, a.d * b.d);
const rmul = (a, b) => R(a.n * b.n, a.d * b.d);
const rdiv = (a, b) => { if (b.n === 0) throw new Error('Division by zero'); return R(a.n * b.d, a.d * b.n); };
const rzero = a => a.n === 0;

/* ---------- equation parsing ---------- */
function splitEquation(eq){
  const s = String(eq).replace(/\s*(=|-->|->|→|⟶|⇌|<=>)\s*/g, '|');
  const halves = s.split('|');
  if (halves.length !== 2) throw new Error('Use one arrow: -> or =');
  const side = h => h.split('+').map(function(x){ return x.trim(); }).filter(Boolean);
  const left = side(halves[0]), right = side(halves[1]);
  if (!left.length || !right.length) throw new Error('Both sides need at least one species');
  return { left: left, right: right };
}

/* strip any leading coefficient the user typed, and any state label */
function cleanSpecies(sp){
  let s = sp.replace(/\((s|l|g|aq)\)/gi, '').trim();
  s = s.replace(/^\d+\s*/, '');
  if (!s) throw new Error('Empty species');
  return s;
}

/* ---------- the balancer ---------- */
function balance(equation){
  const { left, right } = splitEquation(equation);
  const species = left.concat(right).map(cleanSpecies);
  const nLeft = left.length;

  // build element list and composition matrix
  const comps = species.map(function(sp){
    try { return window.MM.parse(sp); }
    catch(e){ throw new Error('In "' + sp + '": ' + e.message); }
  });
  const elements = [];
  comps.forEach(function(c){ for (const el in c) if (elements.indexOf(el) < 0) elements.push(el); });

  // sanity: every element must appear on both sides
  const onLeft = {}, onRight = {};
  comps.forEach(function(c, i){
    for (const el in c){ if (i < nLeft) onLeft[el] = 1; else onRight[el] = 1; }
  });
  const missing = elements.filter(function(el){ return !onLeft[el] || !onRight[el]; });
  if (missing.length) throw new Error('Element ' + missing.join(', ') + ' appears on only one side');

  // matrix: rows = elements, cols = species (right side negated)
  const M = elements.map(function(el){
    return comps.map(function(c, j){
      const v = c[el] || 0;
      return R(j < nLeft ? v : -v);
    });
  });

  const nCols = species.length;

  // Gauss-Jordan to reduced row echelon form
  let row = 0;
  const pivotCol = [];
  for (let col = 0; col < nCols && row < M.length; col++){
    let sel = -1;
    for (let r = row; r < M.length; r++){ if (!rzero(M[r][col])){ sel = r; break; } }
    if (sel < 0) continue;
    const tmp = M[row]; M[row] = M[sel]; M[sel] = tmp;
    const pv = M[row][col];
    for (let c = 0; c < nCols; c++) M[row][c] = rdiv(M[row][c], pv);
    for (let r = 0; r < M.length; r++){
      if (r === row || rzero(M[r][col])) continue;
      const f = M[r][col];
      for (let c = 0; c < nCols; c++) M[r][c] = rsub(M[r][c], rmul(f, M[row][c]));
    }
    pivotCol.push(col);
    row++;
  }

  // free variables
  const free = [];
  for (let c = 0; c < nCols; c++) if (pivotCol.indexOf(c) < 0) free.push(c);
  if (free.length === 0) throw new Error('No solution — check your formulas');
  if (free.length > 1) throw new Error('Equation is underdetermined (multiple independent solutions)');

  // set the free variable to 1 and back-substitute
  const x = new Array(nCols).fill(null).map(function(){ return R(0); });
  x[free[0]] = R(1);
  for (let r = pivotCol.length - 1; r >= 0; r--){
    const pc = pivotCol[r];
    let sum = R(0);
    for (let c = 0; c < nCols; c++){
      if (c === pc) continue;
      sum = radd(sum, rmul(M[r][c], x[c]));
    }
    x[pc] = R(-sum.n, sum.d);
  }

  // clear denominators, then reduce
  let L = 1;
  x.forEach(function(v){ L = lcm(L, v.d); });
  let coeffs = x.map(function(v){ return v.n * (L / v.d); });
  let g = 0;
  coeffs.forEach(function(c){ g = gcd(g, c); });
  if (g > 1) coeffs = coeffs.map(function(c){ return c / g; });
  if (coeffs.some(function(c){ return c < 0; })) coeffs = coeffs.map(function(c){ return -c; });
  if (coeffs.some(function(c){ return c <= 0; })) throw new Error('No positive integer solution found');

  // verify
  const check = {};
  elements.forEach(function(el){
    let sum = 0;
    comps.forEach(function(c, j){
      const v = (c[el] || 0) * coeffs[j];
      sum += (j < nLeft ? v : -v);
    });
    check[el] = sum;
  });
  const bad = elements.filter(function(el){ return check[el] !== 0; });
  if (bad.length) throw new Error('Verification failed for ' + bad.join(', '));

  return {
    species: species,
    coeffs: coeffs,
    nLeft: nLeft,
    elements: elements,
    text: format(species, coeffs, nLeft),
    tally: elements.map(function(el){
      let l = 0, r = 0;
      comps.forEach(function(c, j){
        const v = (c[el] || 0) * coeffs[j];
        if (j < nLeft) l += v; else r += v;
      });
      return { el: el, left: l, right: r };
    })
  };
}

function format(species, coeffs, nLeft){
  const piece = function(i){
    return (coeffs[i] === 1 ? '' : coeffs[i]) + species[i];
  };
  const L = [], Rt = [];
  species.forEach(function(_, i){ (i < nLeft ? L : Rt).push(piece(i)); });
  return L.join(' + ') + ' -> ' + Rt.join(' + ');
}

window.BAL = { balance: balance };
})();
