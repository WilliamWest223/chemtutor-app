/* ChemTutor — reference tables the course leans on constantly */
(function(){
'use strict';

/* ---------------- constants ---------------- */
const CONST = [
  { sym:'N_A',  name:"Avogadro's number",        val:'6.022 × 10²³ mol⁻¹',            num:6.02214076e23 },
  { sym:'R',    name:'Ideal gas constant',       val:'0.08206 L·atm·mol⁻¹·K⁻¹',       num:0.082057 },
  { sym:'R',    name:'Gas constant (energy)',    val:'8.314 J·mol⁻¹·K⁻¹',             num:8.314 },
  { sym:'F',    name:'Faraday constant',         val:'96 485 C·mol⁻¹',                num:96485 },
  { sym:'K_w',  name:'Ion product of water 25°C',val:'1.0 × 10⁻¹⁴',                   num:1.0e-14 },
  { sym:'h',    name:"Planck's constant",        val:'6.626 × 10⁻³⁴ J·s',             num:6.62607015e-34 },
  { sym:'c',    name:'Speed of light',           val:'2.998 × 10⁸ m·s⁻¹',             num:2.99792458e8 },
  { sym:'R_H',  name:'Rydberg energy constant',  val:'2.178 × 10⁻¹⁸ J',               num:2.178e-18 },
  { sym:'m_e',  name:'Electron mass',            val:'9.109 × 10⁻³¹ kg',              num:9.10938e-31 },
  { sym:'e',    name:'Elementary charge',        val:'1.602 × 10⁻¹⁹ C',               num:1.602176634e-19 },
  { sym:'0 °C', name:'Ice point',                val:'273.15 K',                      num:273.15 },
  { sym:'1 atm',name:'Standard pressure',        val:'760 torr = 101 325 Pa = 1.01325 bar', num:101325 },
  { sym:'V_m',  name:'Molar volume at STP',      val:'22.4 L·mol⁻¹ (0 °C, 1 atm)',    num:22.414 },
  { sym:'c_w',  name:'Specific heat of water',   val:'4.184 J·g⁻¹·°C⁻¹',              num:4.184 }
];

/* ---------------- polyatomic ions ---------------- */
const POLY = [
  { f:'NH4^+',      n:'ammonium',            c:1  },
  { f:'H3O^+',      n:'hydronium',           c:1  },
  { f:'Hg2^2+',     n:'mercury(I)',          c:2  },
  { f:'OH^-',       n:'hydroxide',           c:-1 },
  { f:'NO3^-',      n:'nitrate',             c:-1 },
  { f:'NO2^-',      n:'nitrite',             c:-1 },
  { f:'ClO4^-',     n:'perchlorate',         c:-1 },
  { f:'ClO3^-',     n:'chlorate',            c:-1 },
  { f:'ClO2^-',     n:'chlorite',            c:-1 },
  { f:'ClO^-',      n:'hypochlorite',        c:-1 },
  { f:'BrO3^-',     n:'bromate',             c:-1 },
  { f:'IO3^-',      n:'iodate',              c:-1 },
  { f:'CH3COO^-',   n:'acetate (also C2H3O2⁻)', c:-1 },
  { f:'CN^-',       n:'cyanide',             c:-1 },
  { f:'SCN^-',      n:'thiocyanate',         c:-1 },
  { f:'MnO4^-',     n:'permanganate',        c:-1 },
  { f:'HCO3^-',     n:'hydrogen carbonate (bicarbonate)', c:-1 },
  { f:'HSO4^-',     n:'hydrogen sulfate (bisulfate)',     c:-1 },
  { f:'H2PO4^-',    n:'dihydrogen phosphate',c:-1 },
  { f:'CO3^2-',     n:'carbonate',           c:-2 },
  { f:'SO4^2-',     n:'sulfate',             c:-2 },
  { f:'SO3^2-',     n:'sulfite',             c:-2 },
  { f:'S2O3^2-',    n:'thiosulfate',         c:-2 },
  { f:'CrO4^2-',    n:'chromate',            c:-2 },
  { f:'Cr2O7^2-',   n:'dichromate',          c:-2 },
  { f:'C2O4^2-',    n:'oxalate',             c:-2 },
  { f:'HPO4^2-',    n:'hydrogen phosphate',  c:-2 },
  { f:'O2^2-',      n:'peroxide',            c:-2 },
  { f:'PO4^3-',     n:'phosphate',           c:-3 },
  { f:'PO3^3-',     n:'phosphite',           c:-3 },
  { f:'AsO4^3-',    n:'arsenate',            c:-3 }
];

/* ---------------- solubility rules ---------------- */
const SOLUBILITY = {
  soluble: [
    { rule:'Group 1A cations (Li⁺, Na⁺, K⁺, Rb⁺, Cs⁺) and NH4^+', exc:'none' },
    { rule:'Nitrates, NO3^-',              exc:'none' },
    { rule:'Perchlorates, ClO4^-',         exc:'none' },
    { rule:'Acetates, CH3COO^-',           exc:'none' },
    { rule:'Chlorides, bromides, iodides', exc:'Ag^+, Hg2^2+, Pb^2+' },
    { rule:'Sulfates, SO4^2-',             exc:'Ag^+, Ca^2+, Sr^2+, Ba^2+, Pb^2+, Hg2^2+' }
  ],
  insoluble: [
    { rule:'Carbonates, CO3^2-',   exc:'Group 1A and NH4^+' },
    { rule:'Phosphates, PO4^3-',   exc:'Group 1A and NH4^+' },
    { rule:'Chromates, CrO4^2-',   exc:'Group 1A, NH4^+, Ca^2+, Mg^2+' },
    { rule:'Hydroxides, OH^-',     exc:'Group 1A, NH4^+, Ba^2+, Sr^2+ (Ca^2+ slightly)' },
    { rule:'Sulfides, S^2-',       exc:'Group 1A, NH4^+, Group 2A' },
    { rule:'Oxides, O^2-',         exc:'Group 1A, Group 2A (react to form OH⁻)' }
  ]
};

/* ---------------- strong acids & bases ---------------- */
const STRONG_ACIDS = [
  { f:'HCl',   n:'hydrochloric acid' },
  { f:'HBr',   n:'hydrobromic acid' },
  { f:'HI',    n:'hydroiodic acid' },
  { f:'HNO3',  n:'nitric acid' },
  { f:'HClO4', n:'perchloric acid' },
  { f:'HClO3', n:'chloric acid' },
  { f:'H2SO4', n:'sulfuric acid (first proton only)' }
];
const STRONG_BASES = [
  { f:'LiOH',     n:'lithium hydroxide' },
  { f:'NaOH',     n:'sodium hydroxide' },
  { f:'KOH',      n:'potassium hydroxide' },
  { f:'RbOH',     n:'rubidium hydroxide' },
  { f:'CsOH',     n:'caesium hydroxide' },
  { f:'Ca(OH)2',  n:'calcium hydroxide (sparingly soluble)' },
  { f:'Sr(OH)2',  n:'strontium hydroxide' },
  { f:'Ba(OH)2',  n:'barium hydroxide' }
];

/* ---------------- Ka table (25 °C) ---------------- */
const KA = [
  { f:'HIO3',      n:'iodic acid',        ka:1.7e-1 },
  { f:'H2SO3',     n:'sulfurous acid (K1)',ka:1.4e-2 },
  { f:'HSO4^-',    n:'hydrogen sulfate (K2 of H2SO4)', ka:1.2e-2 },
  { f:'H3PO4',     n:'phosphoric acid (K1)', ka:7.5e-3 },
  { f:'HF',        n:'hydrofluoric acid', ka:6.8e-4 },
  { f:'HNO2',      n:'nitrous acid',      ka:4.5e-4 },
  { f:'HCOOH',     n:'formic acid',       ka:1.8e-4 },
  { f:'C6H5COOH',  n:'benzoic acid',      ka:6.5e-5 },
  { f:'CH3COOH',   n:'acetic acid',       ka:1.8e-5 },
  { f:'H2CO3',     n:'carbonic acid (K1)',ka:4.3e-7 },
  { f:'H2S',       n:'hydrosulfuric acid (K1)', ka:9.5e-8 },
  { f:'H2PO4^-',   n:'dihydrogen phosphate (K2)', ka:6.2e-8 },
  { f:'HClO',      n:'hypochlorous acid', ka:3.0e-8 },
  { f:'HBrO',      n:'hypobromous acid',  ka:2.0e-9 },
  { f:'NH4^+',     n:'ammonium',          ka:5.6e-10 },
  { f:'HCN',       n:'hydrocyanic acid',  ka:4.9e-10 },
  { f:'C6H5OH',    n:'phenol',            ka:1.3e-10 },
  { f:'HCO3^-',    n:'hydrogen carbonate (K2)', ka:4.7e-11 },
  { f:'HPO4^2-',   n:'hydrogen phosphate (K3)', ka:4.2e-13 }
];

/* ---------------- Kb table (25 °C) ---------------- */
const KB = [
  { f:'(CH3)2NH',  n:'dimethylamine',  kb:5.4e-4 },
  { f:'CH3NH2',    n:'methylamine',    kb:4.4e-4 },
  { f:'CH3CH2NH2', n:'ethylamine',     kb:4.5e-4 },
  { f:'(CH3)3N',   n:'trimethylamine', kb:6.4e-5 },
  { f:'NH3',       n:'ammonia',        kb:1.8e-5 },
  { f:'N2H4',      n:'hydrazine',      kb:1.3e-6 },
  { f:'C5H5N',     n:'pyridine',       kb:1.7e-9 },
  { f:'C6H5NH2',   n:'aniline',        kb:4.3e-10 }
];

/* ---------------- Ksp table (25 °C) ---------------- */
const KSP = [
  { f:'AgCl',      ksp:1.8e-10 }, { f:'AgBr',   ksp:5.4e-13 },
  { f:'AgI',       ksp:8.5e-17 }, { f:'Ag2CrO4',ksp:1.1e-12 },
  { f:'Ag2S',      ksp:8.0e-51 }, { f:'AgCH3COO', ksp:1.9e-3 },
  { f:'BaSO4',     ksp:1.1e-10 }, { f:'BaCO3',  ksp:5.0e-9 },
  { f:'BaF2',      ksp:1.8e-7  }, { f:'CaCO3',  ksp:3.4e-9 },
  { f:'CaF2',      ksp:3.9e-11 }, { f:'CaSO4',  ksp:4.9e-5 },
  { f:'Ca(OH)2',   ksp:5.0e-6  }, { f:'Ca3(PO4)2', ksp:2.1e-33 },
  { f:'CuS',       ksp:8.0e-37 }, { f:'Fe(OH)2',ksp:4.9e-17 },
  { f:'Fe(OH)3',   ksp:2.8e-39 }, { f:'FeS',    ksp:8.0e-19 },
  { f:'Mg(OH)2',   ksp:5.6e-12 }, { f:'MgCO3',  ksp:6.8e-6 },
  { f:'MgF2',      ksp:5.2e-11 }, { f:'PbCl2',  ksp:1.7e-5 },
  { f:'PbI2',      ksp:9.8e-9  }, { f:'PbSO4',  ksp:2.5e-8 },
  { f:'PbS',       ksp:3.0e-28 }, { f:'PbCrO4', ksp:2.8e-13 },
  { f:'SrSO4',     ksp:3.4e-7  }, { f:'ZnS',    ksp:2.0e-25 },
  { f:'Zn(OH)2',   ksp:3.0e-17 }, { f:'Al(OH)3',ksp:1.3e-33 }
];

/* ---------------- standard reduction potentials (V, 25 °C) ---------------- */
const SRP = [
  { half:'F2(g) + 2e^- -> 2F^-',                       e:2.87  },
  { half:'H2O2 + 2H^+ + 2e^- -> 2H2O',                 e:1.78  },
  { half:'MnO4^- + 8H^+ + 5e^- -> Mn^2+ + 4H2O',       e:1.51  },
  { half:'Au^3+ + 3e^- -> Au(s)',                      e:1.50  },
  { half:'Cl2(g) + 2e^- -> 2Cl^-',                     e:1.36  },
  { half:'Cr2O7^2- + 14H^+ + 6e^- -> 2Cr^3+ + 7H2O',   e:1.33  },
  { half:'O2(g) + 4H^+ + 4e^- -> 2H2O',                e:1.23  },
  { half:'Br2(l) + 2e^- -> 2Br^-',                     e:1.07  },
  { half:'NO3^- + 4H^+ + 3e^- -> NO(g) + 2H2O',        e:0.96  },
  { half:'Ag^+ + e^- -> Ag(s)',                        e:0.80  },
  { half:'Fe^3+ + e^- -> Fe^2+',                       e:0.77  },
  { half:'O2(g) + 2H^+ + 2e^- -> H2O2',                e:0.68  },
  { half:'I2(s) + 2e^- -> 2I^-',                       e:0.54  },
  { half:'Cu^+ + e^- -> Cu(s)',                        e:0.52  },
  { half:'O2(g) + 2H2O + 4e^- -> 4OH^-',               e:0.40  },
  { half:'Cu^2+ + 2e^- -> Cu(s)',                      e:0.34  },
  { half:'AgCl(s) + e^- -> Ag(s) + Cl^-',              e:0.22  },
  { half:'Cu^2+ + e^- -> Cu^+',                        e:0.16  },
  { half:'Sn^4+ + 2e^- -> Sn^2+',                      e:0.15  },
  { half:'2H^+ + 2e^- -> H2(g)',                       e:0.00  },
  { half:'Pb^2+ + 2e^- -> Pb(s)',                      e:-0.13 },
  { half:'Sn^2+ + 2e^- -> Sn(s)',                      e:-0.14 },
  { half:'Ni^2+ + 2e^- -> Ni(s)',                      e:-0.25 },
  { half:'Co^2+ + 2e^- -> Co(s)',                      e:-0.28 },
  { half:'PbSO4(s) + 2e^- -> Pb(s) + SO4^2-',          e:-0.36 },
  { half:'Cd^2+ + 2e^- -> Cd(s)',                      e:-0.40 },
  { half:'Fe^2+ + 2e^- -> Fe(s)',                      e:-0.45 },
  { half:'Cr^3+ + 3e^- -> Cr(s)',                      e:-0.74 },
  { half:'Zn^2+ + 2e^- -> Zn(s)',                      e:-0.76 },
  { half:'2H2O + 2e^- -> H2(g) + 2OH^-',               e:-0.83 },
  { half:'Mn^2+ + 2e^- -> Mn(s)',                      e:-1.18 },
  { half:'Al^3+ + 3e^- -> Al(s)',                      e:-1.66 },
  { half:'Mg^2+ + 2e^- -> Mg(s)',                      e:-2.37 },
  { half:'Na^+ + e^- -> Na(s)',                        e:-2.71 },
  { half:'Ca^2+ + 2e^- -> Ca(s)',                      e:-2.87 },
  { half:'K^+ + e^- -> K(s)',                          e:-2.93 },
  { half:'Li^+ + e^- -> Li(s)',                        e:-3.04 }
];

/* -------- thermodynamic data: ΔHf° (kJ/mol), S° (J/mol·K), ΔGf° (kJ/mol) -------- */
const THERMO = [
  { f:'H2O(l)',      h:-285.8, s:69.9,  g:-237.1 },
  { f:'H2O(g)',      h:-241.8, s:188.8, g:-228.6 },
  { f:'CO2(g)',      h:-393.5, s:213.8, g:-394.4 },
  { f:'CO(g)',       h:-110.5, s:197.7, g:-137.2 },
  { f:'CH4(g)',      h:-74.6,  s:186.3, g:-50.5  },
  { f:'C2H6(g)',     h:-84.0,  s:229.2, g:-32.0  },
  { f:'C3H8(g)',     h:-103.8, s:270.3, g:-23.4  },
  { f:'C2H5OH(l)',   h:-277.6, s:160.7, g:-174.8 },
  { f:'CH3OH(l)',    h:-239.2, s:126.8, g:-166.6 },
  { f:'C6H12O6(s)',  h:-1273.3,s:212.1, g:-910.4 },
  { f:'NH3(g)',      h:-45.9,  s:192.8, g:-16.4  },
  { f:'NO(g)',       h:91.3,   s:210.8, g:87.6   },
  { f:'NO2(g)',      h:33.2,   s:240.1, g:51.3   },
  { f:'N2O4(g)',     h:11.1,   s:304.4, g:99.8   },
  { f:'SO2(g)',      h:-296.8, s:248.2, g:-300.1 },
  { f:'SO3(g)',      h:-395.7, s:256.8, g:-371.1 },
  { f:'HCl(g)',      h:-92.3,  s:186.9, g:-95.3  },
  { f:'NaCl(s)',     h:-411.2, s:72.1,  g:-384.1 },
  { f:'CaCO3(s)',    h:-1207.6,s:91.7,  g:-1129.1},
  { f:'CaO(s)',      h:-634.9, s:38.1,  g:-603.3 },
  { f:'Fe2O3(s)',    h:-824.2, s:87.4,  g:-742.2 },
  { f:'O2(g)',       h:0,      s:205.2, g:0      },
  { f:'N2(g)',       h:0,      s:191.6, g:0      },
  { f:'H2(g)',       h:0,      s:130.7, g:0      },
  { f:'C(s, graphite)', h:0,   s:5.7,   g:0      },
  { f:'Fe(s)',       h:0,      s:27.3,  g:0      }
];

/* -------- specific heats (J/g·°C) -------- */
const SPEC_HEAT = [
  { f:'H2O(l)', c:4.184 }, { f:'H2O(s) ice', c:2.09 }, { f:'H2O(g) steam', c:2.03 },
  { f:'Al(s)', c:0.897 }, { f:'Fe(s)', c:0.449 }, { f:'Cu(s)', c:0.385 },
  { f:'Ag(s)', c:0.235 }, { f:'Au(s)', c:0.129 }, { f:'Pb(s)', c:0.128 },
  { f:'C(s) graphite', c:0.709 }, { f:'Ethanol(l)', c:2.44 }, { f:'Air(g)', c:1.01 }
];

/* -------- nomenclature: common cations with fixed / variable charges -------- */
const CATIONS = {
  fixed: ['Li^+','Na^+','K^+','Rb^+','Cs^+','Ag^+','Mg^2+','Ca^2+','Sr^2+','Ba^2+','Zn^2+','Cd^2+','Al^3+'],
  variable: [
    { f:'Fe^2+', n:'iron(II) — ferrous' },   { f:'Fe^3+', n:'iron(III) — ferric' },
    { f:'Cu^+',  n:'copper(I) — cuprous' },  { f:'Cu^2+', n:'copper(II) — cupric' },
    { f:'Sn^2+', n:'tin(II) — stannous' },   { f:'Sn^4+', n:'tin(IV) — stannic' },
    { f:'Pb^2+', n:'lead(II) — plumbous' },  { f:'Pb^4+', n:'lead(IV) — plumbic' },
    { f:'Cr^2+', n:'chromium(II)' },         { f:'Cr^3+', n:'chromium(III)' },
    { f:'Mn^2+', n:'manganese(II)' },        { f:'Co^2+', n:'cobalt(II)' },
    { f:'Hg2^2+',n:'mercury(I) — mercurous'},{ f:'Hg^2+', n:'mercury(II) — mercuric' }
  ]
};

/* -------- greek prefixes for molecular nomenclature -------- */
const PREFIX = ['mono','di','tri','tetra','penta','hexa','hepta','octa','nona','deca'];

/* -------- SI prefixes -------- */
const SI = [
  { p:'tera',  s:'T',  e:12 }, { p:'giga', s:'G', e:9 },  { p:'mega', s:'M', e:6 },
  { p:'kilo',  s:'k',  e:3 },  { p:'deci', s:'d', e:-1 }, { p:'centi',s:'c', e:-2 },
  { p:'milli', s:'m',  e:-3 }, { p:'micro',s:'µ', e:-6 }, { p:'nano', s:'n', e:-9 },
  { p:'pico',  s:'p',  e:-12 },{ p:'femto',s:'f', e:-15 }
];

/* -------- VSEPR geometry lookup: steric number -> arrangement, shapes -------- */
const VSEPR = [
  { sn:2, arrange:'linear',              bp:2, lp:0, shape:'linear',               ang:'180°' },
  { sn:3, arrange:'trigonal planar',     bp:3, lp:0, shape:'trigonal planar',      ang:'120°' },
  { sn:3, arrange:'trigonal planar',     bp:2, lp:1, shape:'bent',                 ang:'<120°' },
  { sn:4, arrange:'tetrahedral',         bp:4, lp:0, shape:'tetrahedral',          ang:'109.5°' },
  { sn:4, arrange:'tetrahedral',         bp:3, lp:1, shape:'trigonal pyramidal',   ang:'<109.5° (~107°)' },
  { sn:4, arrange:'tetrahedral',         bp:2, lp:2, shape:'bent',                 ang:'<109.5° (~104.5°)' },
  { sn:5, arrange:'trigonal bipyramidal',bp:5, lp:0, shape:'trigonal bipyramidal', ang:'90°, 120°' },
  { sn:5, arrange:'trigonal bipyramidal',bp:4, lp:1, shape:'seesaw',               ang:'<90°, <120°' },
  { sn:5, arrange:'trigonal bipyramidal',bp:3, lp:2, shape:'T-shaped',             ang:'<90°' },
  { sn:5, arrange:'trigonal bipyramidal',bp:2, lp:3, shape:'linear',               ang:'180°' },
  { sn:6, arrange:'octahedral',          bp:6, lp:0, shape:'octahedral',           ang:'90°' },
  { sn:6, arrange:'octahedral',          bp:5, lp:1, shape:'square pyramidal',     ang:'<90°' },
  { sn:6, arrange:'octahedral',          bp:4, lp:2, shape:'square planar',        ang:'90°' }
];

/* -------- hybridization from steric number -------- */
const HYBRID = { 2:'sp', 3:'sp²', 4:'sp³', 5:'sp³d', 6:'sp³d²' };

/* -------- average bond energies (kJ/mol) -------- */
const BOND_E = [
  { b:'H-H', e:436 }, { b:'C-H', e:413 }, { b:'N-H', e:391 }, { b:'O-H', e:463 },
  { b:'C-C', e:347 }, { b:'C=C', e:614 }, { b:'C≡C', e:839 },
  { b:'C-O', e:358 }, { b:'C=O', e:799 }, { b:'C≡O', e:1072 },
  { b:'C-N', e:305 }, { b:'C=N', e:615 }, { b:'C≡N', e:891 },
  { b:'N-N', e:163 }, { b:'N=N', e:418 }, { b:'N≡N', e:941 },
  { b:'O-O', e:146 }, { b:'O=O', e:495 },
  { b:'F-F', e:155 }, { b:'Cl-Cl', e:243 }, { b:'Br-Br', e:193 }, { b:'I-I', e:151 },
  { b:'H-F', e:567 }, { b:'H-Cl', e:431 }, { b:'H-Br', e:366 }, { b:'H-I', e:299 },
  { b:'C-Cl', e:339 }, { b:'C-F', e:485 }, { b:'S-H', e:347 }, { b:'Si-O', e:452 }
];

/* -------- unit conversions used across the course -------- */
const CONVERT = {
  pressure: { atm:1, torr:760, mmHg:760, kPa:101.325, Pa:101325, bar:1.01325, psi:14.6959 },
  energy:   { J:1, kJ:0.001, cal:0.239006, kcal:0.000239006, eV:6.242e18 },
  volume:   { L:1, mL:1000, cm3:1000, m3:0.001, gal:0.264172 },
  mass:     { g:1, kg:0.001, mg:1000, lb:0.00220462, oz:0.035274, amu:6.0221408e23 },
  length:   { m:1, cm:100, mm:1000, km:0.001, nm:1e9, pm:1e12, 'Å':1e10, in:39.3701, ft:3.28084 }
};

window.REF = {
  CONST, POLY, SOLUBILITY, STRONG_ACIDS, STRONG_BASES,
  KA, KB, KSP, SRP, THERMO, SPEC_HEAT, CATIONS, PREFIX, SI,
  VSEPR, HYBRID, BOND_E, CONVERT
};
})();
