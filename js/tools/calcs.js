/* ChemTutor — calculator definitions
   Each tool: { id, name, desc, chapter, fields[], compute(v) -> html }
   Fields: { k, label, type, unit, placeholder, options[] }
   compute receives an object of parsed values and returns result HTML. */
(function(){
'use strict';

const sig = U.sig, fix = U.fix;
const big = (v, u) => '<span class="big">' + v + (u ? ' <span style="font-size:.6em;opacity:.7">' + u + '</span>' : '') + '</span>';
// text is escaped: error messages can echo what the user typed
const muted = t => '<span class="muted">' + U.esc(t) + '</span>';
const err = t => '<span class="err">' + U.esc(t) + '</span>';

/* helper: solve for whichever field was left blank */
function missing(v, keys){
  const blanks = keys.filter(function(k){ return v[k] === null || v[k] === undefined || isNaN(v[k]); });
  return blanks;
}

const TOOLS = [

/* ---------------- molar mass ---------------- */
{
  id:'molarmass', name:'Molar Mass Calculator', chapter:'Ch 3',
  desc:'Molar mass and percent composition for any formula. Handles parentheses and hydrates.',
  fields:[{ k:'f', label:'Formula', type:'text', placeholder:'Ca(NO3)2  or  CuSO4*5H2O' }],
  compute:function(v){
    if (!v.f) return muted('Enter a formula.');
    let r;
    try { r = window.MM.molarMass(v.f); } catch(e){ return err(e.message); }
    let h = big(r.total.toFixed(2), 'g/mol');
    h += '<table><tr><td><b>Element</b></td><td><b>Count</b></td><td><b>Mass</b></td><td><b>Subtotal</b></td><td><b>%</b></td></tr>';
    r.rows.forEach(function(x){
      h += '<tr><td>' + x.sym + '</td><td>' + x.n + '</td><td>' + x.mass.toFixed(3) +
           '</td><td>' + x.sub.toFixed(2) + '</td><td>' + x.pct.toFixed(2) + '%</td></tr>';
    });
    h += '</table>';
    return h;
  }
},

/* ---------------- equation balancer ---------------- */
{
  id:'balancer', name:'Equation Balancer', chapter:'Ch 3',
  desc:'Balances any chemical equation exactly, and shows the atom tally so you can check it.',
  fields:[{ k:'eq', label:'Equation', type:'text', placeholder:'C3H8 + O2 -> CO2 + H2O' }],
  compute:function(v){
    if (!v.eq) return muted('Enter an equation using -> between the sides.');
    let r;
    try { r = window.BAL.balance(v.eq); } catch(e){ return err(e.message); }
    let h = '<div style="font-size:1.15rem;color:var(--accent);font-weight:700;margin-bottom:10px">' +
      window.CF.cf(r.text) + '</div>';
    h += '<table><tr><td><b>Element</b></td><td><b>Left</b></td><td><b>Right</b></td><td></td></tr>';
    r.tally.forEach(function(t){
      h += '<tr><td>' + t.el + '</td><td>' + t.left + '</td><td>' + t.right + '</td><td>' +
           (t.left === t.right ? '<span style="color:var(--green)">balanced</span>' : err('off')) + '</td></tr>';
    });
    return h + '</table>';
  }
},

/* ---------------- mole converter ---------------- */
{
  id:'moles', name:'Mole Converter', chapter:'Ch 3',
  desc:'Convert between grams, moles, and particles for any substance.',
  fields:[
    { k:'f', label:'Formula', type:'text', placeholder:'NaCl' },
    { k:'amt', label:'Amount', type:'number', placeholder:'25.0' },
    { k:'unit', label:'Units of that amount', type:'select', options:['grams','moles','particles'] }
  ],
  compute:function(v){
    if (!v.f || v.amt === null) return muted('Enter a formula and an amount.');
    let M;
    try { M = window.MM.molarMass(v.f).total; } catch(e){ return err(e.message); }
    const NA = 6.022e23;
    let g, mol, p;
    if (v.unit === 'grams'){ g = v.amt; mol = g / M; p = mol * NA; }
    else if (v.unit === 'moles'){ mol = v.amt; g = mol * M; p = mol * NA; }
    else { p = v.amt; mol = p / NA; g = mol * M; }
    return big(sig(mol, 4), 'mol') +
      '<table>' +
      '<tr><td>molar mass</td><td>' + M.toFixed(2) + ' g/mol</td></tr>' +
      '<tr><td>mass</td><td>' + sig(g, 4) + ' g</td></tr>' +
      '<tr><td>moles</td><td>' + sig(mol, 4) + ' mol</td></tr>' +
      '<tr><td>particles</td><td>' + sig(p, 4) + '</td></tr>' +
      '</table>';
  }
},

/* ---------------- molarity / dilution ---------------- */
{
  id:'molarity', name:'Molarity & Dilution', chapter:'Ch 4',
  desc:'Compute molarity from mass and volume, or solve a dilution. Leave one dilution field blank.',
  fields:[
    { k:'f', label:'Formula (optional, for mass)', type:'text', placeholder:'NaOH' },
    { k:'mass', label:'Mass of solute (g)', type:'number', placeholder:'15.0' },
    { k:'vol', label:'Solution volume (mL)', type:'number', placeholder:'500' },
    { k:'M1', label:'Dilution: M₁', type:'number', placeholder:'12.0' },
    { k:'V1', label:'V₁ (mL)', type:'number', placeholder:'' },
    { k:'M2', label:'M₂', type:'number', placeholder:'0.500' },
    { k:'V2', label:'V₂ (mL)', type:'number', placeholder:'250' }
  ],
  compute:function(v){
    let h = '';
    if (v.f && v.mass !== null && v.vol !== null){
      let M;
      try { M = window.MM.molarMass(v.f).total; } catch(e){ return err(e.message); }
      const mol = v.mass / M, molar = mol / (v.vol / 1000);
      h += big(sig(molar, 4), 'M') +
        '<table><tr><td>molar mass</td><td>' + M.toFixed(2) + ' g/mol</td></tr>' +
        '<tr><td>moles solute</td><td>' + sig(mol, 4) + ' mol</td></tr>' +
        '<tr><td>volume</td><td>' + sig(v.vol / 1000, 4) + ' L</td></tr></table>';
    }
    const keys = ['M1','V1','M2','V2'];
    const blanks = missing(v, keys);
    if (blanks.length === 1){
      const k = blanks[0];
      let val;
      if (k === 'M1') val = v.M2 * v.V2 / v.V1;
      else if (k === 'V1') val = v.M2 * v.V2 / v.M1;
      else if (k === 'M2') val = v.M1 * v.V1 / v.V2;
      else val = v.M1 * v.V1 / v.M2;
      const unit = (k[0] === 'M') ? 'M' : 'mL';
      h += (h ? '<div style="height:10px"></div>' : '') +
        muted('Dilution, solving for ' + k) + big(sig(val, 4), unit) +
        muted('M₁V₁ = M₂V₂');
    } else if (blanks.length > 1 && blanks.length < 4){
      h += (h ? '<div style="height:10px"></div>' : '') +
        muted('Fill exactly three of M₁, V₁, M₂, V₂ to solve for the fourth.');
    }
    return h || muted('Enter mass + volume, or three of the four dilution values.');
  }
},

/* ---------------- ideal gas law ---------------- */
{
  id:'gas', name:'Ideal Gas Law', chapter:'Ch 6',
  desc:'PV = nRT. Leave exactly one field blank and it solves for that one.',
  fields:[
    { k:'P', label:'Pressure P (atm)', type:'number', placeholder:'1.00' },
    { k:'V', label:'Volume V (L)', type:'number', placeholder:'22.4' },
    { k:'n', label:'Moles n', type:'number', placeholder:'1.00' },
    { k:'T', label:'Temperature T (K)', type:'number', placeholder:'273.15' }
  ],
  compute:function(v){
    const R = 0.082057;
    const blanks = missing(v, ['P','V','n','T']);
    if (blanks.length !== 1) return muted('Fill exactly three fields; leave the unknown blank.');
    const k = blanks[0];
    let val, unit;
    if (k === 'P'){ val = v.n * R * v.T / v.V; unit = 'atm'; }
    else if (k === 'V'){ val = v.n * R * v.T / v.P; unit = 'L'; }
    else if (k === 'n'){ val = v.P * v.V / (R * v.T); unit = 'mol'; }
    else { val = v.P * v.V / (v.n * R); unit = 'K'; }
    let h = big(sig(val, 4), unit);
    h += muted('R = 0.08206 L·atm/mol·K');
    if (k === 'T') h += '<table><tr><td>in °C</td><td>' + sig(val - 273.15, 4) + ' °C</td></tr></table>';
    return h;
  }
},

/* ---------------- combined gas law ---------------- */
{
  id:'combined', name:'Combined Gas Law', chapter:'Ch 6',
  desc:'P₁V₁/T₁ = P₂V₂/T₂. Leave one field blank. Temperatures must be in kelvin.',
  fields:[
    { k:'P1', label:'P₁', type:'number', placeholder:'1.20' },
    { k:'V1', label:'V₁ (L)', type:'number', placeholder:'2.50' },
    { k:'T1', label:'T₁ (K)', type:'number', placeholder:'298' },
    { k:'P2', label:'P₂', type:'number', placeholder:'0.80' },
    { k:'V2', label:'V₂ (L)', type:'number', placeholder:'' },
    { k:'T2', label:'T₂ (K)', type:'number', placeholder:'348' }
  ],
  compute:function(v){
    const blanks = missing(v, ['P1','V1','T1','P2','V2','T2']);
    if (blanks.length !== 1) return muted('Fill five fields; leave the unknown blank.');
    const k = blanks[0];
    let val;
    if (k === 'P1') val = v.P2 * v.V2 * v.T1 / (v.T2 * v.V1);
    else if (k === 'V1') val = v.P2 * v.V2 * v.T1 / (v.T2 * v.P1);
    else if (k === 'T1') val = v.P1 * v.V1 * v.T2 / (v.P2 * v.V2);
    else if (k === 'P2') val = v.P1 * v.V1 * v.T2 / (v.T1 * v.V2);
    else if (k === 'V2') val = v.P1 * v.V1 * v.T2 / (v.T1 * v.P2);
    else val = v.P2 * v.V2 * v.T1 / (v.P1 * v.V1);
    return big(sig(val, 4), k[0] === 'T' ? 'K' : (k[0] === 'V' ? 'L' : 'atm'));
  }
},

/* ---------------- calorimetry ---------------- */
{
  id:'calorimetry', name:'Calorimetry  q = mcΔT', chapter:'Ch 5',
  desc:'Leave exactly one of q, m, c, or ΔT blank.',
  fields:[
    { k:'q', label:'Heat q (J)', type:'number', placeholder:'' },
    { k:'m', label:'Mass m (g)', type:'number', placeholder:'150.0' },
    { k:'c', label:'Specific heat c (J/g·°C)', type:'number', placeholder:'4.184' },
    { k:'dT', label:'ΔT (°C)', type:'number', placeholder:'63.0' }
  ],
  compute:function(v){
    const blanks = missing(v, ['q','m','c','dT']);
    if (blanks.length !== 1) return muted('Fill three fields; leave the unknown blank.');
    const k = blanks[0];
    let val, unit;
    if (k === 'q'){ val = v.m * v.c * v.dT; unit = 'J'; }
    else if (k === 'm'){ val = v.q / (v.c * v.dT); unit = 'g'; }
    else if (k === 'c'){ val = v.q / (v.m * v.dT); unit = 'J/g·°C'; }
    else { val = v.q / (v.m * v.c); unit = '°C'; }
    let h = big(sig(val, 4), unit);
    if (k === 'q') h += '<table><tr><td>in kJ</td><td>' + sig(val / 1000, 4) + ' kJ</td></tr></table>';
    return h;
  }
},

/* ---------------- pH calculator ---------------- */
{
  id:'ph', name:'pH / pOH Calculator', chapter:'Ch 15',
  desc:'Enter any ONE value and the other three are computed. 25 °C assumed.',
  fields:[
    { k:'pH', label:'pH', type:'number', placeholder:'3.50' },
    { k:'pOH', label:'pOH', type:'number', placeholder:'' },
    { k:'H', label:'[H₃O⁺] (M)', type:'number', placeholder:'' },
    { k:'OH', label:'[OH⁻] (M)', type:'number', placeholder:'' }
  ],
  compute:function(v){
    let pH = null;
    if (v.pH !== null) pH = v.pH;
    else if (v.pOH !== null) pH = 14 - v.pOH;
    else if (v.H !== null && v.H > 0) pH = -Math.log10(v.H);
    else if (v.OH !== null && v.OH > 0) pH = 14 + Math.log10(v.OH);
    if (pH === null) return muted('Enter exactly one value.');
    const pOH = 14 - pH, H = Math.pow(10, -pH), OH = Math.pow(10, -pOH);
    const cls = pH < 6.99 ? 'acidic' : (pH > 7.01 ? 'basic' : 'neutral');
    const col = pH < 6.99 ? 'var(--rose)' : (pH > 7.01 ? 'var(--blue)' : 'var(--green)');
    return big(fix(pH, 2), 'pH') +
      '<div style="color:' + col + ';font-weight:700;margin-bottom:8px">' + cls.toUpperCase() + '</div>' +
      '<table>' +
      '<tr><td>pOH</td><td>' + fix(pOH, 2) + '</td></tr>' +
      '<tr><td>[H₃O⁺]</td><td>' + sig(H, 3) + ' M</td></tr>' +
      '<tr><td>[OH⁻]</td><td>' + sig(OH, 3) + ' M</td></tr>' +
      '</table>';
  }
},

/* ---------------- weak acid / base ---------------- */
{
  id:'weakacid', name:'Weak Acid / Base pH', chapter:'Ch 15',
  desc:'Finds pH from Ka (or Kb) and concentration, and checks the 5% approximation for you.',
  fields:[
    { k:'K', label:'Ka or Kb', type:'number', placeholder:'1.8e-5' },
    { k:'C', label:'Concentration (M)', type:'number', placeholder:'0.100' },
    { k:'kind', label:'Type', type:'select', options:['acid (Ka)','base (Kb)'] }
  ],
  compute:function(v){
    if (v.K === null || v.C === null || v.K <= 0 || v.C <= 0) return muted('Enter K and concentration.');
    const approx = Math.sqrt(v.K * v.C);
    // exact quadratic: x^2 + Kx - KC = 0
    const exact = (-v.K + Math.sqrt(v.K * v.K + 4 * v.K * v.C)) / 2;
    const pct = (approx / v.C) * 100;
    const isAcid = v.kind !== 'base (Kb)';
    const pH = isAcid ? -Math.log10(exact) : 14 + Math.log10(exact);
    const ok = pct <= 5;
    return big(fix(pH, 2), 'pH') +
      '<table>' +
      '<tr><td>x (approx)</td><td>' + sig(approx, 4) + ' M</td></tr>' +
      '<tr><td>x (exact, quadratic)</td><td>' + sig(exact, 4) + ' M</td></tr>' +
      '<tr><td>' + (isAcid ? '[H₃O⁺]' : '[OH⁻]') + '</td><td>' + sig(exact, 4) + ' M</td></tr>' +
      '<tr><td>' + (isAcid ? 'pKa' : 'pKb') + '</td><td>' + fix(-Math.log10(v.K), 2) + '</td></tr>' +
      '<tr><td>% ionization</td><td>' + fix(pct, 2) + '%</td></tr>' +
      '<tr><td>5% rule</td><td style="color:' + (ok ? 'var(--green)' : 'var(--rose)') + '">' +
        (ok ? 'valid — approximation is fine' : 'FAILS — use the quadratic result') + '</td></tr>' +
      '</table>';
  }
},

/* ---------------- buffer ---------------- */
{
  id:'buffer', name:'Buffer (Henderson–Hasselbalch)', chapter:'Ch 16',
  desc:'pH = pKa + log([A⁻]/[HA]). Enter Ka or pKa, plus the two amounts.',
  fields:[
    { k:'Ka', label:'Ka (leave blank if using pKa)', type:'number', placeholder:'1.8e-5' },
    { k:'pKa', label:'pKa', type:'number', placeholder:'' },
    { k:'base', label:'[A⁻] or mol base', type:'number', placeholder:'0.30' },
    { k:'acid', label:'[HA] or mol acid', type:'number', placeholder:'0.20' }
  ],
  compute:function(v){
    let pKa = v.pKa;
    if (pKa === null && v.Ka !== null && v.Ka > 0) pKa = -Math.log10(v.Ka);
    if (pKa === null) return muted('Enter Ka or pKa.');
    if (v.base === null || v.acid === null || v.acid <= 0 || v.base <= 0)
      return muted('Enter both the base and acid amounts.');
    const ratio = v.base / v.acid;
    const pH = pKa + Math.log10(ratio);
    const good = ratio >= 0.1 && ratio <= 10;
    return big(fix(pH, 2), 'pH') +
      '<table>' +
      '<tr><td>pKa</td><td>' + fix(pKa, 2) + '</td></tr>' +
      '<tr><td>[A⁻]/[HA]</td><td>' + sig(ratio, 3) + '</td></tr>' +
      '<tr><td>log ratio</td><td>' + fix(Math.log10(ratio), 3) + '</td></tr>' +
      '<tr><td>buffer range</td><td style="color:' + (good ? 'var(--green)' : 'var(--amber)') + '">' +
        (good ? 'effective (ratio between 0.1 and 10)' : 'outside the useful range') + '</td></tr>' +
      '</table>';
  }
},

/* ---------------- equilibrium ---------------- */
{
  id:'ice', name:'Equilibrium Solver  (A ⇌ products)', chapter:'Ch 14',
  desc:'Solves K = x²/(C − x) for a simple 1:1:1 equilibrium, with the 5% check.',
  fields:[
    { k:'K', label:'K', type:'number', placeholder:'1.0e-5' },
    { k:'C', label:'Initial [A] (M)', type:'number', placeholder:'0.100' }
  ],
  compute:function(v){
    if (v.K === null || v.C === null || v.K <= 0 || v.C <= 0) return muted('Enter K and the initial concentration.');
    const approx = Math.sqrt(v.K * v.C);
    const exact = (-v.K + Math.sqrt(v.K * v.K + 4 * v.K * v.C)) / 2;
    const pct = (approx / v.C) * 100;
    return big(sig(exact, 4), 'M  (x)') +
      '<table>' +
      '<tr><td>x approximate</td><td>' + sig(approx, 4) + ' M</td></tr>' +
      '<tr><td>x exact</td><td>' + sig(exact, 4) + ' M</td></tr>' +
      '<tr><td>[A] at equilibrium</td><td>' + sig(v.C - exact, 4) + ' M</td></tr>' +
      '<tr><td>% reacted</td><td>' + fix(pct, 2) + '%</td></tr>' +
      '<tr><td>5% rule</td><td style="color:' + (pct <= 5 ? 'var(--green)' : 'var(--rose)') + '">' +
        (pct <= 5 ? 'approximation valid' : 'approximation FAILS — use exact') + '</td></tr>' +
      '</table>';
  }
},

/* ---------------- Gibbs free energy ---------------- */
{
  id:'gibbs', name:'Gibbs Free Energy', chapter:'Ch 17',
  desc:'ΔG = ΔH − TΔS, plus the crossover temperature and K. Handles the kJ/J unit conversion for you.',
  fields:[
    { k:'H', label:'ΔH (kJ/mol)', type:'number', placeholder:'-92.0' },
    { k:'S', label:'ΔS (J/mol·K)', type:'number', placeholder:'-199' },
    { k:'T', label:'Temperature (K)', type:'number', placeholder:'298' }
  ],
  compute:function(v){
    if (v.H === null || v.S === null) return muted('Enter ΔH and ΔS.');
    const T = v.T === null ? 298 : v.T;
    const G = v.H - T * (v.S / 1000);
    const Tc = v.S !== 0 ? (v.H * 1000) / v.S : null;
    let spont;
    if (v.H < 0 && v.S > 0) spont = 'spontaneous at ALL temperatures';
    else if (v.H > 0 && v.S < 0) spont = 'NEVER spontaneous';
    else if (v.H < 0 && v.S < 0) spont = 'spontaneous at LOW temperature';
    else spont = 'spontaneous at HIGH temperature';
    let h = big(fix(G, 2), 'kJ/mol  ΔG');
    h += '<div style="color:' + (G < 0 ? 'var(--green)' : 'var(--rose)') + ';font-weight:700;margin-bottom:8px">' +
      (G < 0 ? 'SPONTANEOUS at ' + T + ' K' : 'NONSPONTANEOUS at ' + T + ' K') + '</div>';
    h += '<table>' +
      '<tr><td>TΔS term</td><td>' + fix(T * (v.S / 1000), 2) + ' kJ/mol</td></tr>' +
      '<tr><td>sign case</td><td>' + spont + '</td></tr>';
    if (Tc !== null && Tc > 0) h += '<tr><td>crossover T</td><td>' + fix(Tc, 0) + ' K  (' + fix(Tc - 273.15, 0) + ' °C)</td></tr>';
    const lnK = -(G * 1000) / (8.314 * T);
    if (Math.abs(lnK) < 300) h += '<tr><td>K at this T</td><td>' + sig(Math.exp(lnK), 3) + '</td></tr>';
    return h + '</table>';
  }
},

/* ---------------- Nernst / electrochemistry ---------------- */
{
  id:'nernst', name:'Cell Potential & Nernst', chapter:'Ch 18',
  desc:'E°cell from half-cell potentials, plus ΔG°, K, and the Nernst-corrected E.',
  fields:[
    { k:'cat', label:'E° cathode (V)', type:'number', placeholder:'0.34' },
    { k:'an', label:'E° anode (V)', type:'number', placeholder:'-0.76' },
    { k:'n', label:'Electrons transferred n', type:'number', placeholder:'2' },
    { k:'Q', label:'Q (optional, for Nernst)', type:'number', placeholder:'' }
  ],
  compute:function(v){
    if (v.cat === null || v.an === null || v.n === null || v.n <= 0)
      return muted('Enter both half-cell potentials and n.');
    const E0 = v.cat - v.an;
    const dG = -v.n * 96485 * E0 / 1000;
    const logK = v.n * E0 / 0.0592;
    let h = big(fix(E0, 3), 'V  E°cell');
    h += '<div style="color:' + (E0 > 0 ? 'var(--green)' : 'var(--rose)') + ';font-weight:700;margin-bottom:8px">' +
      (E0 > 0 ? 'SPONTANEOUS (voltaic)' : 'NONSPONTANEOUS (needs electrolysis)') + '</div>';
    h += '<table>' +
      '<tr><td>ΔG°</td><td>' + fix(dG, 1) + ' kJ/mol</td></tr>' +
      '<tr><td>log K</td><td>' + fix(logK, 2) + '</td></tr>';
    if (Math.abs(logK) < 300) h += '<tr><td>K</td><td>' + sig(Math.pow(10, logK), 3) + '</td></tr>';
    if (v.Q !== null && v.Q > 0){
      const E = E0 - (0.0592 / v.n) * Math.log10(v.Q);
      h += '<tr><td>E at Q = ' + sig(v.Q, 3) + '</td><td><b>' + fix(E, 3) + ' V</b></td></tr>';
    }
    return h + '</table>';
  }
},

/* ---------------- electrolysis ---------------- */
{
  id:'electrolysis', name:'Electrolysis Stoichiometry', chapter:'Ch 18',
  desc:'Current and time to mass deposited. Leave mass blank to solve for it, or leave time blank instead.',
  fields:[
    { k:'I', label:'Current (A)', type:'number', placeholder:'2.50' },
    { k:'t', label:'Time (s)', type:'number', placeholder:'3600' },
    { k:'n', label:'Electrons per ion n', type:'number', placeholder:'2' },
    { k:'M', label:'Molar mass (g/mol)', type:'number', placeholder:'63.55' },
    { k:'mass', label:'Mass (g) — leave blank to solve', type:'number', placeholder:'' }
  ],
  compute:function(v){
    const F = 96485;
    if (v.n === null || v.M === null || v.n <= 0) return muted('Enter n and molar mass.');
    if (v.mass === null){
      if (v.I === null || v.t === null) return muted('Enter current and time.');
      const q = v.I * v.t, molE = q / F, mol = molE / v.n, g = mol * v.M;
      return big(sig(g, 4), 'g deposited') +
        '<table>' +
        '<tr><td>charge q = It</td><td>' + sig(q, 4) + ' C</td></tr>' +
        '<tr><td>mol e⁻</td><td>' + sig(molE, 4) + ' mol</td></tr>' +
        '<tr><td>mol substance</td><td>' + sig(mol, 4) + ' mol</td></tr>' +
        '</table>';
    }
    if (v.I === null) return muted('Enter the current to solve for time.');
    const mol = v.mass / v.M, molE = mol * v.n, q = molE * F, t = q / v.I;
    return big(sig(t, 4), 's') +
      '<table>' +
      '<tr><td>in minutes</td><td>' + sig(t / 60, 4) + ' min</td></tr>' +
      '<tr><td>mol substance</td><td>' + sig(mol, 4) + ' mol</td></tr>' +
      '<tr><td>mol e⁻</td><td>' + sig(molE, 4) + ' mol</td></tr>' +
      '<tr><td>charge</td><td>' + sig(q, 4) + ' C</td></tr>' +
      '</table>';
  }
},

/* ---------------- kinetics ---------------- */
{
  id:'kinetics', name:'Integrated Rate Laws', chapter:'Ch 13',
  desc:'Concentration after time t, and half-life, for zero, first, or second order.',
  fields:[
    { k:'order', label:'Reaction order', type:'select', options:['first','zero','second'] },
    { k:'k', label:'Rate constant k', type:'number', placeholder:'0.0250' },
    { k:'C0', label:'[A]₀ (M)', type:'number', placeholder:'0.800' },
    { k:'t', label:'Time t (s)', type:'number', placeholder:'60' }
  ],
  compute:function(v){
    if (v.k === null || v.C0 === null || v.k <= 0 || v.C0 <= 0) return muted('Enter k and [A]₀.');
    const t = v.t === null ? 0 : v.t;
    let C, half, law;
    if (v.order === 'zero'){
      C = Math.max(0, v.C0 - v.k * t); half = v.C0 / (2 * v.k); law = '[A] = −kt + [A]₀';
    } else if (v.order === 'second'){
      C = 1 / (v.k * t + 1 / v.C0); half = 1 / (v.k * v.C0); law = '1/[A] = kt + 1/[A]₀';
    } else {
      C = v.C0 * Math.exp(-v.k * t); half = 0.693 / v.k; law = 'ln[A] = −kt + ln[A]₀';
    }
    return big(sig(C, 4), 'M  at t = ' + sig(t, 3) + ' s') +
      '<table>' +
      '<tr><td>integrated law</td><td>' + law + '</td></tr>' +
      '<tr><td>half-life t½</td><td>' + sig(half, 4) + ' s</td></tr>' +
      '<tr><td>fraction remaining</td><td>' + fix((C / v.C0) * 100, 2) + '%</td></tr>' +
      '<tr><td>half-lives elapsed</td><td>' + fix(t / half, 2) + '</td></tr>' +
      '</table>';
  }
},

/* ---------------- colligative ---------------- */
{
  id:'colligative', name:'Colligative Properties', chapter:'Ch 12',
  desc:'Freezing point depression and boiling point elevation, with the van’t Hoff factor.',
  fields:[
    { k:'m', label:'molality (m)', type:'number', placeholder:'0.500' },
    { k:'i', label:"van't Hoff factor i", type:'number', placeholder:'1' },
    { k:'Kf', label:'Kf (°C/m)', type:'number', placeholder:'1.86' },
    { k:'Kb', label:'Kb (°C/m)', type:'number', placeholder:'0.512' },
    { k:'fp', label:'Normal freezing point (°C)', type:'number', placeholder:'0' },
    { k:'bp', label:'Normal boiling point (°C)', type:'number', placeholder:'100' }
  ],
  compute:function(v){
    if (v.m === null) return muted('Enter the molality.');
    const i = v.i === null ? 1 : v.i;
    let h = '';
    if (v.Kf !== null){
      const dTf = i * v.Kf * v.m;
      const newFp = (v.fp === null ? 0 : v.fp) - dTf;
      h += big(fix(newFp, 3), '°C  new freezing point') +
        '<table><tr><td>ΔT_f</td><td>' + fix(dTf, 3) + ' °C</td></tr></table>';
    }
    if (v.Kb !== null){
      const dTb = i * v.Kb * v.m;
      const newBp = (v.bp === null ? 100 : v.bp) + dTb;
      h += '<div style="height:8px"></div>' + big(fix(newBp, 3), '°C  new boiling point') +
        '<table><tr><td>ΔT_b</td><td>' + fix(dTb, 3) + ' °C</td></tr></table>';
    }
    return h || muted('Enter Kf and/or Kb.');
  }
},

/* ---------------- unit converter ---------------- */
{
  id:'convert', name:'Unit Converter', chapter:'Ch 1 · 6',
  desc:'Pressure, energy, volume, mass, and length — every unit this course uses.',
  fields:[
    { k:'cat', label:'Category', type:'select', options:['pressure','energy','volume','mass','length'] },
    { k:'val', label:'Value', type:'number', placeholder:'1.00' },
    { k:'from', label:'From unit', type:'text', placeholder:'atm' }
  ],
  compute:function(v){
    if (v.val === null || !v.from) return muted('Enter a value and a starting unit.');
    const table = window.REF.CONVERT[v.cat || 'pressure'];
    if (!table) return err('Unknown category');
    const from = Object.keys(table).find(function(u){ return u.toLowerCase() === String(v.from).toLowerCase(); });
    if (!from) return err('Unknown unit. Available: ' + Object.keys(table).join(', '));
    const base = v.val / table[from];
    let h = '<table>';
    Object.keys(table).forEach(function(u){
      const out = base * table[u];
      h += '<tr><td>' + u + '</td><td' + (u === from ? ' style="color:var(--accent);font-weight:700"' : '') +
        '>' + sig(out, 5) + '</td></tr>';
    });
    return h + '</table>' + muted('Available units: ' + Object.keys(table).join(', '));
  }
},

/* ---------------- temperature ---------------- */
{
  id:'temp', name:'Temperature Converter', chapter:'Ch 1',
  desc:'Celsius, Kelvin, and Fahrenheit. Enter any one.',
  fields:[
    { k:'C', label:'°C', type:'number', placeholder:'25' },
    { k:'K', label:'K', type:'number', placeholder:'' },
    { k:'F', label:'°F', type:'number', placeholder:'' }
  ],
  compute:function(v){
    let C = null;
    if (v.C !== null) C = v.C;
    else if (v.K !== null) C = v.K - 273.15;
    else if (v.F !== null) C = (v.F - 32) * 5 / 9;
    if (C === null) return muted('Enter exactly one temperature.');
    return big(fix(C, 2), '°C') +
      '<table>' +
      '<tr><td>Kelvin</td><td>' + fix(C + 273.15, 2) + ' K</td></tr>' +
      '<tr><td>Fahrenheit</td><td>' + fix(C * 9 / 5 + 32, 2) + ' °F</td></tr>' +
      '</table>' +
      (C + 273.15 < 0 ? err('Below absolute zero — check your input.') : '');
  }
}

];

window.CALCS = TOOLS;
})();
