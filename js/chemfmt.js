/* ChemTutor — chemistry formula + micro-markup formatter
   ------------------------------------------------------
   cf("Ca(OH)2")     -> Ca(OH) with real <sub>2</sub>
   cf("SO4^2-")      -> SO4 with sub 4, sup 2-
   cf("H2O(l)")      -> state label styled
   cf("2H2 + O2 -> 2H2O")  -> arrows converted
   md("... [[H2O]] **bold** *em* `code` {{term|definition}} ...")
*/
(function(){
'use strict';

const GREEK = {
  alpha:'α', beta:'β', gamma:'γ', delta:'δ', Delta:'Δ',
  epsilon:'ε', theta:'θ', lambda:'λ', mu:'μ', nu:'ν',
  pi:'π', rho:'ρ', sigma:'σ', Sigma:'Σ', tau:'τ',
  phi:'φ', chi:'χ', psi:'ψ', omega:'ω', Omega:'Ω'
};

const ARROW_R = '⟶';   // long right arrow
const ARROW_L = '⟵';
const EQUIL   = '⇌';   // equilibrium harpoons
const MINUS   = '−';   // true minus sign

/* convert operator shorthand to unicode */
function ops(s){
  return String(s)
    .replace(/<=>|<->/g, EQUIL)
    .replace(/-->|->/g, ' ' + ARROW_R + ' ')
    .replace(/<--|<-/g, ' ' + ARROW_L + ' ')
    .replace(new RegExp('\\s*' + EQUIL + '\\s*', 'g'), ' ' + EQUIL + ' ')
    .replace(/(^|[^<>=!])>=/g, '$1≥')
    .replace(/(^|[^<>=!])<=/g, '$1≤')
    .replace(/!=/g, '≠')
    .replace(/\+-/g, '±')
    .replace(/~=/g, '≈')
    .replace(/\\(alpha|beta|gamma|delta|Delta|epsilon|theta|lambda|mu|nu|pi|rho|sigma|Sigma|tau|phi|chi|psi|omega|Omega)\b/g,
      function(m, g){ return GREEK[g] || m; })
    .replace(/[ \t]{2,}/g, ' ');
}

/* Format one chemical formula fragment. */
function formula(raw){
  const s = String(raw);
  let out = '';
  let i = 0;
  const isLet = c => /[A-Za-z]/.test(c);

  while (i < s.length){
    const c = s[i];

    // state labels (s) (l) (g) (aq)
    if (c === '('){
      const m = /^\((s|l|g|aq|ppt)\)/.exec(s.slice(i));
      if (m){ out += '<span class="st">(' + m[1] + ')</span>'; i += m[0].length; continue; }
    }

    // explicit superscript  ^{...} or ^2- or ^3
    if (c === '^'){
      const m = /^\^\{([^}]*)\}/.exec(s.slice(i)) || /^\^([0-9]*[+\-−]|[0-9]+|[+\-−])/.exec(s.slice(i));
      if (m){
        const body = (m[1] != null ? m[1] : m[2]) || '';
        out += '<sup>' + body.replace(/-/g, MINUS) + '</sup>';
        i += m[0].length; continue;
      }
      i++; continue;
    }

    // explicit subscript _{...} or _2
    if (c === '_'){
      const m = /^_\{([^}]*)\}/.exec(s.slice(i)) || /^_([A-Za-z0-9]+)/.exec(s.slice(i));
      if (m){ out += '<sub>' + (m[1] != null ? m[1] : m[2]) + '</sub>'; i += m[0].length; continue; }
      i++; continue;
    }

    // digit run
    if (/[0-9]/.test(c)){
      const prev = s[i-1];
      const run = /^[0-9]+/.exec(s.slice(i))[0];
      const after = s[i + run.length];
      if (prev && (isLet(prev) || prev === ')' || prev === ']')){
        // digit is a subscript; a following bare sign is the charge.
        // Multi-unit charges must be written explicitly: Fe^3+, SO4^2-
        out += '<sub>' + run + '</sub>'; i += run.length;
        if (after === '+' || after === '-' || after === MINUS){
          out += '<sup>' + (after === '+' ? '+' : MINUS) + '</sup>';
          i += 1;
        }
        continue;
      }
      out += run; i += run.length; continue;
    }

    // bare charge sign
    if (c === '+' || c === '-' || c === MINUS){
      const prev = s[i-1];
      const next = s[i+1];
      const chargeCtx = prev && (isLet(prev) || prev === ')' || prev === ']' || /[0-9]/.test(prev));
      const endish = next === undefined || next === ' ' || next === ')' || next === ',' || next === '(';
      if (chargeCtx && endish){ out += '<sup>' + (c === '+' ? '+' : MINUS) + '</sup>'; i++; continue; }
      out += (c === '-' ? '–' : c); i++; continue;
    }

    // hydrate centre dot
    if (c === '*' && /[0-9A-Za-z)]/.test(s[i-1] || '')){ out += '·'; i++; continue; }

    out += ({'<':'&lt;','>':'&gt;','&':'&amp;'})[c] || c;
    i++;
  }
  return out;
}

/* public: format a chemical expression (arrows, +, coefficients) */
function cf(raw, cls){
  if (raw == null) return '';
  const s = ops(String(raw));
  const splitter = new RegExp('(\\s' + ARROW_R + '\\s|\\s' + ARROW_L + '\\s|\\s' + EQUIL + '\\s|\\s\\+\\s)');
  const html = s.split(splitter).map(function(part){
    if (new RegExp('^\\s*(' + ARROW_R + '|' + ARROW_L + '|' + EQUIL + '|\\+)\\s*$').test(part)){
      return '<span class="op">' + part + '</span>';
    }
    return formula(part);
  }).join('');
  return '<span class="cf' + (cls ? ' ' + cls : '') + '">' + html + '</span>';
}

/* ---------------- micro-markup for prose ---------------- */
function md(raw){
  if (raw == null) return '';
  let s = String(raw);
  const stash = [];
  const PH = '@#CT#@';   // placeholder sentinel

  s = s.replace(/\[\[([^\]]+)\]\]/g, function(m, f){
    stash.push(cf(f)); return PH + (stash.length - 1) + PH;
  });
  s = s.replace(/\{\{([^|}]+)\|([^}]*)\}\}/g, function(m, t, d){
    stash.push('<span class="term" title="' + t.replace(/"/g,'&quot;') + ' — ' + d.replace(/"/g,'&quot;') + '">' + t + '</span>');
    return PH + (stash.length - 1) + PH;
  });
  s = s.replace(/`([^`]+)`/g, function(m, t){
    stash.push('<code>' + t.replace(/&/g,'&amp;').replace(/</g,'&lt;') + '</code>');
    return PH + (stash.length - 1) + PH;
  });

  s = ops(s);
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[\s(>—-])\*([^*\n]+)\*/g, '$1<em>$2</em>');
  s = s.replace(/\^\^([^^]+)\^\^/g, '<sup>$1</sup>');
  s = s.replace(/,,([^,]+),,/g, '<sub>$1</sub>');

  s = s.replace(new RegExp(PH + '(\\d+)' + PH, 'g'), function(m, i){ return stash[+i]; });
  return s;
}

/* ---------------- LaTeX-lite renderer for equations ---------------- */
const TEX_SYM = {
  times:'×', cdot:'·', approx:'≈', leq:'≤', geq:'≥',
  neq:'≠', pm:'±', propto:'∝', infty:'∞', ldots:'…',
  Rightarrow:'⇒', rightarrow:'⟶', leftarrow:'⟵',
  rightleftharpoons:'⇌', to:'⟶', checkmark:'✓',
  uparrow:'↑', downarrow:'↓', circ:'°', degree:'°',
  alpha:'α', beta:'β', gamma:'γ', delta:'δ', Delta:'Δ',
  epsilon:'ε', theta:'θ', lambda:'λ', mu:'μ', nu:'ν',
  pi:'π', Pi:'Π', rho:'ρ', sigma:'σ', Sigma:'Σ',
  tau:'τ', phi:'φ', chi:'χ', psi:'ψ', omega:'ω',
  Omega:'Ω', ell:'ℓ'
};
const TEX_OP = { log:'log', ln:'ln', sqrt:null, frac:null };

/* read a balanced {...} group starting at s[i] === '{' -> [content, nextIndex] */
function brace(s, i){
  if (s[i] !== '{') return [null, i];
  let depth = 0, j = i;
  for (; j < s.length; j++){
    if (s[j] === '{') depth++;
    else if (s[j] === '}'){ depth--; if (depth === 0) return [s.slice(i+1, j), j+1]; }
  }
  return [s.slice(i+1), s.length];
}

function tex(src){
  let s = String(src);
  let out = '';
  let i = 0;
  while (i < s.length){
    const c = s[i];

    if (c === '\\'){
      // double backslash = line break
      if (s[i+1] === '\\'){ out += '<br>'; i += 2; continue; }
      const m = /^\\([A-Za-z]+)/.exec(s.slice(i));
      if (m){
        const name = m[1];
        let j = i + m[0].length;
        if (name === 'frac'){
          const [n1, j1] = brace(s, j);
          const [d1, j2] = brace(s, j1);
          if (n1 !== null && d1 !== null){
            out += '<span class="frac"><span class="fnum">' + tex(n1) +
                   '</span><span class="fden">' + tex(d1) + '</span></span>';
            i = j2; continue;
          }
        }
        if (name === 'sqrt'){
          const [r1, j1] = brace(s, j);
          if (r1 !== null){
            out += '<span class="sqrt">√<span class="rad">' + tex(r1) + '</span></span>';
            i = j1; continue;
          }
        }
        if (name === 'left' || name === 'right'){ i = j; continue; }
        if (name === 'log' || name === 'ln'){ out += '<span class="fn">' + name + '</span>'; i = j; continue; }
        if (TEX_SYM[name]){
          out += TEX_SYM[name];
          if (s[j] === ' ' && /[A-Za-z(]/.test(s[j+1] || '')) j++;
          i = j; continue;
        }
        i = j; continue;                      // unknown command: drop it
      }
      // escaped punctuation like \%
      out += s[i+1] || ''; i += 2; continue;
    }

    if (c === '^' || c === '_'){
      const tag = c === '^' ? 'sup' : 'sub';
      let j = i + 1, body;
      if (s[j] === '{'){ const [b, j2] = brace(s, j); body = b; j = j2; }
      else {
        const run = /^[0-9]+[+\-−]?|^[+\-−°]|^[A-Za-z]/.exec(s.slice(j));
        if (!run){ i++; continue; }
        body = run[0]; j += run[0].length;
      }
      // a degree sign needs no raising
      if (body === '°' || body === '\\circ'){ out += '°'; i = j; continue; }
      out += '<' + tag + '>' + tex(body).replace(/-/g, '−') + '</' + tag + '>';
      i = j; continue;
    }

    if (c === '['){
      const close = s.indexOf(']', i);
      if (close > i){
        const inner = s.slice(i+1, close);
        if (/^[A-Za-z0-9()^+\-−_]{1,16}$/.test(inner)){
          out += '[' + formula(ops(inner)) + ']';
          i = close + 1; continue;
        }
      }
    }

    out += ({'<':'&lt;','>':'&gt;','&':'&amp;'})[c] || c;
    i++;
  }
  return out;
}

/* format an equation for display blocks */
function eq(raw){
  if (raw == null) return '';
  const stash = [];
  const PH = '@#CT#@';
  let s = String(raw).replace(/\[\[([^\]]+)\]\]/g, function(m, f){
    stash.push(cf(f)); return PH + (stash.length-1) + PH;
  });
  s = s.replace(/\bdegC\b/g, '°C').replace(/\bdegF\b/g, '°F');
  s = s.replace(/<=>/g, EQUIL).replace(/-->|->/g, ' ' + ARROW_R + ' ');
  s = tex(s);
  return s.replace(new RegExp(PH + '(\\d+)' + PH, 'g'), function(m, i){ return stash[+i]; });
}

window.CF = { cf: cf, md: md, eq: eq, ops: ops, formula: formula };
window.cf = cf;
window.md = md;
})();
