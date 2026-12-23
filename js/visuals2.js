/* ChemTutor — visual library, part 2: General Chemistry II
   Chapters 12-18 */
(function(){
'use strict';
const V = window.V, h = V.h;
const { svg, t, line, rect, circ, ell, path, defsArrow, chip, plot, samples } = h;
const A=h.A, VI=h.VI, AM=h.AM, RO=h.RO, GR=h.GR, BL=h.BL,
      INK=h.INK, INK2=h.INK2, INK3=h.INK3, LINE=h.LINE, SURF=h.SURF, SURF2=h.SURF2;

/* ================= CH 12 solutions ================= */

V.reg('concUnits', function(){
  const W = 600, H = 250;
  let s = '';
  const units = [
    { n:'Molarity  M',     f:'mol solute / L SOLUTION',   note:'changes with temperature (volume expands)', c:A },
    { n:'molality  m',     f:'mol solute / kg SOLVENT',   note:'temperature-independent — used for colligative props', c:VI },
    { n:'mole fraction  X',f:'mol i / total mol',         note:'unitless; all X add to 1', c:GR },
    { n:'mass percent',    f:'(mass solute / mass soln) × 100',  note:'watch: solution, not solvent', c:AM },
    { n:'ppm / ppb',       f:'mass ratio × 10⁶ or 10⁹',   note:'for trace amounts; 1 ppm ≈ 1 mg/L in water', c:RO }
  ];
  units.forEach(function(u, i){
    const y = 46 + i*38;
    s += rect(20, y - 16, 560, 34, {r:8, fill: i%2 ? SURF2 : 'transparent', op:.6});
    s += t(34, y + 4, u.n, {size:11.5, fill:u.c, weight:800, anchor:'start'});
    s += t(196, y + 4, u.f, {size:11, fill:INK, anchor:'start', mono:true});
    s += t(576, y + 4, u.note, {size:9, fill:INK3, anchor:'end', style:'italic'});
  });
  s += t(300, 24, 'Five ways to say “how concentrated”', {size:12.5, fill:INK2, weight:700});
  s += rect(20, 218, 560, 26, {r:7, fill:'var(--rose-soft)'});
  s += t(300, 235, 'The classic trap: molarity uses litres of SOLUTION; molality uses kilograms of SOLVENT.',
    {size:10, fill:RO, weight:700});
  return svg(W, H, s);
});

V.reg('solubilityTemp', function(){
  const W = 520, H = 300;
  const curves = [
    { n:'KNO₃',  c:RO, f:function(T){ return 13 + 0.55*T + 0.019*T*T; } },
    { n:'NaNO₃', c:VI, f:function(T){ return 73 + 0.85*T + 0.0035*T*T; } },
    { n:'KCl',   c:A,  f:function(T){ return 28 + 0.32*T + 0.0009*T*T; } },
    { n:'NaCl',  c:GR, f:function(T){ return 35.7 + 0.024*T; } },
    { n:'Ce₂(SO₄)₃', c:AM, f:function(T){ return 21 - 0.19*T + 0.0006*T*T; } }
  ];
  const P = plot({
    w:W, h:H, xmin:0, xmax:100, ymin:0, ymax:220,
    xlab:'temperature (°C)', ylab:'g solute per 100 g H₂O',
    xticks:[[0,'0'],[20,'20'],[40,'40'],[60,'60'],[80,'80'],[100,'100']],
    yticks:[[40,'40'],[80,'80'],[120,'120'],[160,'160'],[200,'200']],
    series: curves.map(function(cv){
      return { pts:samples(cv.f, 0, 100, 60).filter(function(p){ return p[1] <= 215; }),
               c:cv.c, w:2.5, label:cv.n, dx:5, dy:2 };
    })
  });
  let s = P.body;
  s += t(W/2, 16, 'Solubility of solids vs temperature', {size:11.5, fill:INK2, weight:700});
  s += rect(P.xs(4), P.ys(205), 176, 60, {r:8, fill:SURF, c:LINE, w:1.1});
  s += t(P.xs(4)+88, P.ys(205)+17, 'Most solids: more soluble hot', {size:9, fill:INK3, weight:600});
  s += t(P.xs(4)+88, P.ys(205)+32, 'Gases: LESS soluble hot', {size:9, fill:RO, weight:700});
  s += t(P.xs(4)+88, P.ys(205)+47, 'Ce₂(SO₄)₃ is a rare exception', {size:9, fill:AM, weight:600});
  s += t(P.xs(52), P.ys(196), 'above a curve = supersaturated', {size:9, fill:INK3, style:'italic'});
  s += t(P.xs(52), P.ys(10), 'below a curve = unsaturated', {size:9, fill:INK3, style:'italic'});
  return svg(W, H, s);
});

V.reg('henrysLaw', function(){
  const W = 500, H = 220;
  let s = defsArrow('hnA', A);
  function jar(x, label, dots, pLabel, arrows){
    let r = rect(x, 52, 120, 110, {r:6, fill:SURF, c:INK3, w:1.8});
    r += rect(x+2, 104, 116, 56, {fill:'var(--blue-soft)', op:.8});
    const rnd = (function(){ let a=x*137; return function(){ a=(a*9301+49297)%233280; return a/233280; }; })();
    for (let i = 0; i < dots; i++){
      r += circ(x + 10 + rnd()*100, 110 + rnd()*46, 3.6, {fill:A});
    }
    for (let i = 0; i < arrows; i++){
      r += circ(x + 14 + rnd()*92, 60 + rnd()*38, 3.6, {fill:A, op:.7});
    }
    r += t(x + 60, 40, label, {size:10.5, fill:INK2, weight:700});
    r += t(x + 60, 180, pLabel, {size:11, fill:A, weight:800, mono:true});
    return r;
  }
  s += jar(30, 'low pressure', 5, 'P = 1 atm', 4);
  s += line(166, 108, 210, 108, {c:A, w:2, marker:'hnA'});
  s += t(188, 96, 'raise P', {size:9.5, fill:A, weight:700});
  s += jar(224, 'high pressure', 16, 'P = 4 atm', 14);
  s += rect(370, 76, 116, 68, {r:10, fill:'var(--accent-soft)'});
  s += t(428, 104, 'S = k_H · P', {size:14, fill:'var(--accent-ink)', weight:800, mono:true});
  s += t(428, 124, "Henry's law", {size:9, fill:INK3, style:'italic'});
  s += t(250, 206, 'Gas solubility is directly proportional to the partial pressure above the liquid — this is why soda fizzes when you open it.',
    {size:9.5, fill:INK3, style:'italic'});
  return svg(W, H, s);
});

V.reg('colligative', function(){
  const W = 560, H = 290;
  let s = '';
  const P = plot({
    w:W, h:280, xmin:-15, xmax:115, ymin:0, ymax:900, pad:{l:56,r:70,t:44,b:46},
    xlab:'temperature (°C)', ylab:'pressure (mmHg)',
    xticks:[[0,'0'],[50,'50'],[100,'100']],
    yticks:[[200,'200'],[400,'400'],[600,'600'],[760,'760']],
    series:[
      { pts:samples(function(T){ return Math.min(Math.pow(10, 8.07131 - 1730.63/(233.426+T)), 880); }, -10, 108, 120),
        c:BL, w:2.6, label:'pure water', labelAt:[86,540], labelAnchor:'end', dx:-4 },
      { pts:samples(function(T){ return Math.min(Math.pow(10, 8.07131 - 1730.63/(233.426+T))*0.90, 880); }, -10, 112, 120),
        c:RO, w:2.6, dash:'6 4', label:'solution', labelAt:[104,470], labelAnchor:'start', dx:4 }
    ],
    notes:[ { type:'line', x0:-15, y0:760, x1:115, y1:760, c:GR, dash:'4 3' } ]
  });
  s += P.body;
  s += circ(P.xs(100), P.ys(760), 4.5, {fill:BL, c:SURF, w:1.4});
  s += circ(P.xs(105.2), P.ys(760), 4.5, {fill:RO, c:SURF, w:1.4});
  s += line(P.xs(100), P.ys(760)-14, P.xs(105.2), P.ys(760)-14, {c:RO, w:2});
  s += t(P.xs(102.6), P.ys(760)-22, 'ΔT_b', {size:10, fill:RO, weight:800, mono:true});
  s += t(W/2, 20, 'Adding solute LOWERS vapor pressure — which shifts both phase boundaries',
    {size:11.5, fill:INK2, weight:700});
  s += t(W/2, 36, 'higher boiling point  ·  lower freezing point', {size:9.5, fill:INK3, style:'italic'});

  s += rect(66, 62, 200, 78, {r:9, fill:SURF, c:LINE, w:1.2});
  s += t(166, 82, 'ΔT_b = i · K_b · m', {size:12.5, fill:RO, weight:800, mono:true});
  s += t(166, 104, 'ΔT_f = i · K_f · m', {size:12.5, fill:BL, weight:800, mono:true});
  s += t(166, 126, 'i = van’t Hoff factor (ions per formula unit)', {size:8.5, fill:INK3});
  return svg(W, H, s);
});

V.reg('vantHoff', function(){
  const W = 560, H = 190;
  let s = '';
  const items = [
    { f:'C₆H₁₂O₆', i:1, sub:'glucose — molecular', dots:[['●',INK3]], c:INK3 },
    { f:'NaCl',    i:2, sub:'Na⁺ + Cl⁻', dots:[['+',RO],['−',A]], c:A },
    { f:'CaCl₂',   i:3, sub:'Ca²⁺ + 2Cl⁻', dots:[['2+',RO],['−',A],['−',A]], c:VI },
    { f:'Al₂(SO₄)₃', i:5, sub:'2Al³⁺ + 3SO₄²⁻', dots:[['3+',RO],['3+',RO],['2−',A],['2−',A],['2−',A]], c:GR }
  ];
  items.forEach(function(it, i){
    const x = 36 + i*136;
    s += rect(x, 48, 116, 104, {r:10, fill:SURF, c:it.c, w:1.4});
    s += t(x + 58, 70, it.f, {size:12, fill:INK, weight:700, mono:true});
    s += t(x + 58, 86, it.sub, {size:8.5, fill:INK3});
    it.dots.forEach(function(d, di){
      const dx = x + 58 + (di - (it.dots.length-1)/2) * 22;
      s += circ(dx, 110, 9, {fill:d[1], op:.22, c:d[1], w:1.2});
      s += t(dx, 113.5, d[0], {size:8.5, fill:d[1], weight:800});
    });
    s += t(x + 58, 140, 'i = ' + it.i, {size:13, fill:it.c, weight:800, mono:true});
  });
  s += t(280, 26, 'The van’t Hoff factor  i  = particles released per formula unit', {size:12, fill:INK2, weight:700});
  s += t(280, 174, 'Real i is slightly below the ideal value — some ions pair up in solution (ion pairing).',
    {size:10, fill:INK3, style:'italic'});
  return svg(W, H, s);
});

V.reg('osmosis', function(){
  const W = 480, H = 240;
  let s = defsArrow('osA', A);
  s += rect(70, 50, 340, 130, {r:6, fill:SURF, c:INK3, w:2});
  s += line(240, 50, 240, 180, {c:VI, w:3, dash:'4 3'});
  s += t(240, 40, 'semipermeable membrane', {size:9, fill:VI, weight:700});
  s += rect(72, 96, 166, 82, {fill:'var(--blue-soft)', op:.75});
  s += rect(242, 74, 166, 104, {fill:'var(--rose-soft)', op:.75});
  const rndL = (function(){ let a=11; return function(){ a=(a*9301+49297)%233280; return a/233280; }; })();
  for (let i = 0; i < 4; i++) s += circ(84 + rndL()*140, 106 + rndL()*62, 4.5, {fill:A});
  for (let i = 0; i < 14; i++) s += circ(254 + rndL()*140, 86 + rndL()*82, 4.5, {fill:RO});
  s += line(200, 138, 280, 138, {c:A, w:2.4, marker:'osA'});
  s += t(240, 200, 'water moves toward the MORE concentrated side', {size:10, fill:A, weight:700});
  s += t(150, 190, 'dilute', {size:10.5, fill:INK2, weight:700});
  s += t(326, 190, 'concentrated', {size:10.5, fill:INK2, weight:700});
  s += line(410, 74, 410, 96, {c:INK3, w:1.4});
  s += t(424, 86, 'Π', {size:14, fill:VI, weight:800, anchor:'start', mono:true});
  s += rect(70, 210, 340, 26, {r:7, fill:'var(--violet-soft)'});
  s += t(240, 227, 'Π = i M R T     (osmotic pressure, M in mol/L, T in K)', {size:11, fill:VI, weight:800, mono:true});
  s += t(240, 26, 'Osmosis', {size:12.5, fill:INK2, weight:700});
  return svg(W, H, s);
});

V.reg('raoult', function(){
  const W = 480, H = 270;
  const P = plot({
    w:W, h:H, xmin:0, xmax:1, ymin:0, ymax:100,
    xlab:'mole fraction of A   (X_A)', ylab:'vapor pressure (torr)',
    xticks:[[0,'0'],[0.25,'0.25'],[0.5,'0.5'],[0.75,'0.75'],[1,'1']],
    yticks:[[20,'20'],[40,'40'],[60,'60'],[80,'80'],[100,'']],
    series:[
      { pts:[[0,0],[1,90]], c:A, w:2.4, dash:'5 4', label:'P_A = X_A P°_A', labelAt:[0.72,66], dx:-4, labelAnchor:'end' },
      { pts:[[0,40],[1,0]], c:VI, w:2.4, dash:'5 4', label:'P_B = X_B P°_B', labelAt:[0.3,26], dx:4, labelAnchor:'start' },
      { pts:[[0,40],[1,90]], c:GR, w:3, label:'P_total', labelAt:[0.55,70], dx:-2, dy:-10, labelAnchor:'middle' }
    ]
  });
  let s = P.body;
  s += t(W/2, 16, "Raoult's law for a two-component volatile mixture", {size:11.5, fill:INK2, weight:700});
  s += circ(P.xs(0), P.ys(40), 4, {fill:VI, c:SURF, w:1.3});
  s += t(P.xs(0)+8, P.ys(40)-8, 'P°_B = 40', {size:9, fill:VI, anchor:'start', mono:true});
  s += circ(P.xs(1), P.ys(90), 4, {fill:A, c:SURF, w:1.3});
  s += t(P.xs(1)-8, P.ys(90)-8, 'P°_A = 90', {size:9, fill:A, anchor:'end', mono:true});
  s += rect(P.xs(0.05), P.ys(96), 168, 40, {r:8, fill:'var(--green-soft)'});
  s += t(P.xs(0.05)+84, P.ys(96)+17, 'P_total = X_A P°_A + X_B P°_B', {size:10, fill:GR, weight:800, mono:true});
  s += t(P.xs(0.05)+84, P.ys(96)+32, 'the vapor is always RICHER in the', {size:8.5, fill:INK3});
  return svg(W, H, s);
});

/* ================= CH 13 kinetics ================= */

V.reg('rateDefinition', function(){
  const W = 500, H = 336;
  const P = plot({
    w:W, h:270, xmin:0, xmax:60, ymin:0, ymax:1.05,
    xlab:'time (s)', ylab:'concentration (M)',
    xticks:[[0,'0'],[15,'15'],[30,'30'],[45,'45'],[60,'60']],
    yticks:[[0.25,'0.25'],[0.5,'0.50'],[0.75,'0.75'],[1.0,'1.00']],
    series:[
      { pts:samples(function(x){ return Math.exp(-0.05*x); }, 0, 60, 80), c:RO, w:2.6,
        label:'[A] reactant', labelAt:[42,0.14], dx:4, labelAnchor:'start' },
      { pts:samples(function(x){ return 2*(1 - Math.exp(-0.05*x)); }, 0, 60, 80), c:GR, w:2.6,
        label:'[B] product', labelAt:[38,0.86], dx:4, labelAnchor:'start', dy:8 }
    ]
  });
  let s = P.body;
  // tangent at t=20
  const x0 = 20, y0 = Math.exp(-1), m = -0.05*Math.exp(-1);
  s += line(P.xs(x0-14), P.ys(y0 - 14*m), P.xs(x0+14), P.ys(y0 + 14*m), {c:VI, w:2, dash:'5 3'});
  s += circ(P.xs(x0), P.ys(y0), 4.5, {fill:VI, c:SURF, w:1.5});
  s += t(P.xs(x0)+8, P.ys(y0)-14, 'instantaneous rate', {size:9, fill:VI, weight:700, anchor:'start'});
  s += t(P.xs(x0)+8, P.ys(y0)-3, '= −slope of tangent', {size:8.5, fill:INK3, anchor:'start'});

  s += t(W/2, 16, 'A ⟶ 2B    rate is how fast concentration changes', {size:11.5, fill:INK2, weight:700});
  s += rect(52, 282, 412, 48, {r:8, fill:SURF, c:LINE, w:1.1});
  s += t(258, 300, 'rate = −Δ[A]/Δt = +½ Δ[B]/Δt', {size:10.5, fill:INK, weight:700, mono:true});
  s += t(258, 318, 'divide by the coefficient and give reactants a minus, so every rate matches', {size:8.5, fill:INK3});
  return svg(W, H, s);
});

V.reg('integratedRates', function(){
  const W = 620, H = 240;
  let s = '';
  const orders = [
    { n:'ZERO order', law:'rate = k', int:'[A] = −kt + [A]₀', plot:'[A] vs t',
      hl:'t½ = [A]₀ / 2k', f:function(x){ return 1 - 0.9*x; }, ylab:'[A]', c:A },
    { n:'FIRST order', law:'rate = k[A]', int:'ln[A] = −kt + ln[A]₀', plot:'ln[A] vs t',
      hl:'t½ = 0.693 / k', f:function(x){ return 1 - 0.9*x; }, ylab:'ln[A]', c:VI },
    { n:'SECOND order', law:'rate = k[A]²', int:'1/[A] = kt + 1/[A]₀', plot:'1/[A] vs t',
      hl:'t½ = 1 / k[A]₀', f:function(x){ return 0.1 + 0.9*x; }, ylab:'1/[A]', c:GR }
  ];
  orders.forEach(function(o, i){
    const ox = 24 + i*198, oy = 156, w = 110, hh = 78;
    s += rect(ox - 8, 42, 182, 188, {r:11, fill:SURF, c:o.c, w:1.4});
    s += t(ox + 83, 62, o.n, {size:11, fill:o.c, weight:800});
    s += t(ox + 83, 78, o.law, {size:10, fill:INK, mono:true, weight:700});
    // mini plot
    s += line(ox + 24, oy, ox + 24 + w, oy, {c:INK3, w:1.3});
    s += line(ox + 24, oy, ox + 24, oy - hh, {c:INK3, w:1.3});
    const d = [];
    for (let k = 0; k <= 20; k++){
      const xv = k/20, yv = o.f(xv);
      d.push((k?'L':'M') + (ox + 24 + w*xv).toFixed(1) + ' ' + (oy - hh*yv).toFixed(1));
    }
    s += path(d.join(' '), {c:o.c, w:2.4});
    s += t(ox + 24 + w/2, oy + 15, 't', {size:9, fill:INK3, mono:true});
    s += t(ox + 14, oy - hh/2, o.ylab, {size:9, fill:INK3, mono:true, rotate:-90});
    s += t(ox + 83, 96, o.int, {size:9.5, fill:INK2, mono:true});
    s += t(ox + 83, 218, o.hl, {size:10, fill:o.c, weight:700, mono:true});
    s += t(ox + 83, 110, 'straight line: ' + o.plot, {size:8.5, fill:INK3, style:'italic'});
  });
  s += t(310, 24, 'Find the order by seeing which plot comes out STRAIGHT', {size:12, fill:INK2, weight:700});
  return svg(W, H, s);
});

V.reg('energyProfile', function(o){
  o = o || {};
  const W = 520, H = 300;
  let s = defsArrow('epA', VI) + defsArrow('epB', GR);
  const X0 = 62, Y0 = 246;
  s += line(X0, Y0, 470, Y0, {c:INK3, w:1.5});
  s += line(X0, Y0, X0, 40, {c:INK3, w:1.5});
  s += t(30, 145, 'Potential energy', {size:11, fill:INK2, weight:700, rotate:-90});
  s += t(266, 288, 'reaction coordinate ⟶', {size:11, fill:INK3});

  const yR = 190, yP = 224, yTS = 74, yTScat = 128;
  // uncatalyzed
  s += path('M'+X0+' '+yR+' L120 '+yR+' C180 '+yR+', 200 '+yTS+', 250 '+yTS+
            ' C300 '+yTS+', 320 '+yP+', 380 '+yP+' L470 '+yP, {c:VI, w:2.8});
  // catalyzed
  s += path('M'+X0+' '+yR+' L120 '+yR+' C176 '+yR+', 200 '+yTScat+', 250 '+yTScat+
            ' C300 '+yTScat+', 324 '+yP+', 380 '+yP+' L470 '+yP, {c:GR, w:2.4, dash:'6 4'});

  s += line(120, yR, 120, yTS, {c:VI, w:1.8, marker:'epA'});
  s += t(112, (yR+yTS)/2, 'Ea', {size:12, fill:VI, weight:800, anchor:'end', mono:true});
  s += line(140, yR, 140, yTScat, {c:GR, w:1.8, marker:'epB'});
  s += t(148, (yR+yTScat)/2 + 12, 'Ea (cat)', {size:10, fill:GR, weight:800, anchor:'start', mono:true});

  s += line(400, yR, 400, yP, {c:RO, w:1.8});
  s += line(380, yR, 410, yR, {c:RO, w:1, dash:'3 2'});
  s += t(392, (yR+yP)/2 + 4, 'ΔH', {size:11, fill:RO, weight:800, anchor:'end', mono:true});

  s += circ(250, yTS, 5, {fill:VI, c:SURF, w:1.5});
  s += t(250, yTS - 12, 'transition state', {size:9.5, fill:VI, weight:700});
  s += t(250, yTS - 24, '(activated complex)', {size:8.5, fill:INK3, style:'italic'});
  s += t(84, yR - 10, 'reactants', {size:10, fill:INK2, weight:700, anchor:'start'});
  s += t(464, yP - 10, 'products', {size:10, fill:INK2, weight:700, anchor:'end'});

  s += rect(300, 44, 200, 68, {r:9, fill:SURF, c:LINE, w:1.2});
  s += t(400, 62, 'A catalyst lowers Ea only', {size:10, fill:GR, weight:800});
  s += t(400, 78, 'ΔH is UNCHANGED', {size:10, fill:RO, weight:800});
  s += t(400, 94, 'K_eq is unchanged too — only', {size:8.5, fill:INK3});
  s += t(400, 105, 'the SPEED of getting there changes.', {size:8.5, fill:INK3});
  return svg(W, H, s);
});

V.reg('arrhenius', function(){
  const W = 500, H = 260;
  const P = plot({
    w:W, h:H, xmin:0.0026, xmax:0.0036, ymin:-6, ymax:2,
    xlab:'1 / T   (K⁻¹)', ylab:'ln k',
    xticks:[[0.0028,'0.0028'],[0.0030,'0.0030'],[0.0032,'0.0032'],[0.0034,'0.0034']],
    yticks:[[-6,'−6'],[-4,'−4'],[-2,'−2'],[0,'0'],[2,'2']],
    series:[
      { pts:[[0.0026, 2],[0.0036, -6]], c:A, w:2.6,
        dots:[[0.00275,1.4],[0.0029,0.2],[0.00305,-1],[0.0032,-2.2],[0.00335,-3.4],[0.00352,-4.8]], dotR:3.6 }
    ]
  });
  let s = P.body;
  s += t(W/2, 16, 'Arrhenius plot — the slope gives the activation energy', {size:11.5, fill:INK2, weight:700});
  s += rect(P.xs(0.00295), P.ys(1.7), 190, 68, {r:9, fill:SURF, c:LINE, w:1.2});
  s += t(P.xs(0.00295)+95, P.ys(1.7)+18, 'k = A e^(−Ea/RT)', {size:11, fill:INK, weight:800, mono:true});
  s += t(P.xs(0.00295)+95, P.ys(1.7)+36, 'ln k = −(Ea/R)(1/T) + ln A', {size:10, fill:A, weight:700, mono:true});
  s += t(P.xs(0.00295)+95, P.ys(1.7)+54, 'slope = −Ea/R    intercept = ln A', {size:9, fill:INK3, mono:true});
  s += t(P.xs(0.00305), P.ys(-4.6), 'steeper slope ⟶ bigger Ea', {size:9.5, fill:RO, weight:700});
  s += t(P.xs(0.00305), P.ys(-5.4), '⟶ rate more sensitive to T', {size:9.5, fill:INK3});
  return svg(W, H, s);
});

V.reg('collisionTheory', function(){
  const W = 560, H = 210;
  let s = defsArrow('ctA', INK3);
  function scene(x, title, ok, why, c){
    let r = rect(x, 46, 164, 116, {r:10, fill:SURF, c:c, w:1.5});
    r += t(x + 82, 66, title, {size:10.5, fill:c, weight:800});
    // molecules
    r += circ(x + 44, 110, 13, {fill:A, op:.3, c:A, w:1.4});
    r += circ(x + 58, 110, 9,  {fill:VI, op:.3, c:VI, w:1.4});
    r += circ(x + 116, 110, 13, {fill:GR, op:.3, c:GR, w:1.4});
    r += line(x + 76, 110, x + 98, 110, {c:INK3, w:1.5, marker:'ctA'});
    r += t(x + 82, 146, why, {size:8.5, fill:INK3});
    r += t(x + 82, 82, ok ? '✓' : '✗', {size:14, fill: ok ? GR : RO, weight:800});
    return r;
  }
  s += scene(16,  'Enough energy?', true,  'KE ≥ Ea, so bonds can break', GR);
  s += scene(198, 'Right orientation?', false, 'hits the wrong end — bounces off', RO);
  s += scene(380, 'Both together', true,  'this is the collision that reacts', A);
  s += t(280, 26, 'For a collision to produce a reaction, TWO things must be true', {size:12, fill:INK2, weight:700});
  s += rect(16, 174, 528, 30, {r:7, fill:'var(--accent-soft)'});
  s += t(280, 193, 'rate = (collision frequency) × (fraction with E ≥ Ea) × (fraction correctly oriented)',
    {size:10, fill:'var(--accent-ink)', weight:700});
  return svg(W, H, s);
});

/* ================= CH 14 equilibrium ================= */

V.reg('equilibriumApproach', function(){
  const W = 500, H = 280;
  const P = plot({
    w:W, h:H, xmin:0, xmax:60, ymin:0, ymax:1.05,
    xlab:'time', ylab:'concentration (M)',
    xticks:[[0,'0']], yticks:[[0.25,'0.25'],[0.5,'0.50'],[0.75,'0.75'],[1.0,'1.00']],
    series:[
      { pts:samples(function(x){ return 0.28 + 0.72*Math.exp(-0.12*x); }, 0, 60, 90), c:RO, w:2.6,
        label:'[N₂O₄]', labelAt:[52,0.3], dx:6, dy:-4, labelAnchor:'start' },
      { pts:samples(function(x){ return 1.44*(1 - Math.exp(-0.12*x)) * 0.5; }, 0, 60, 90), c:A, w:2.6,
        label:'[NO₂]', labelAt:[52,0.72], dx:6, dy:4, labelAnchor:'start' }
    ],
    bands:[{ x0:32, x1:60, y0:0, y1:1.05, c:GR, op:.09 }]
  });
  let s = P.body;
  s += line(P.xs(32), P.ys(0), P.xs(32), P.ys(1.05), {c:GR, w:1.6, dash:'5 3'});
  s += t(P.xs(46), P.ys(1.0), 'EQUILIBRIUM', {size:11, fill:GR, weight:800});
  s += t(P.xs(46), P.ys(0.93), 'concentrations constant', {size:8.5, fill:INK3});
  s += t(P.xs(15), P.ys(1.0), 'still changing', {size:9.5, fill:INK3, style:'italic'});
  s += t(W/2, 16, 'N₂O₄(g) ⇌ 2NO₂(g)   approaching equilibrium', {size:11.5, fill:INK2, weight:700});
  s += rect(P.xs(20), P.ys(0.42), 190, 56, {r:9, fill:SURF, c:LINE, w:1.2});
  s += t(P.xs(20)+95, P.ys(0.42)+18, 'Equilibrium is DYNAMIC', {size:10, fill:GR, weight:800});
  s += t(P.xs(20)+95, P.ys(0.42)+34, 'rate forward = rate reverse', {size:9.5, fill:INK2, mono:true});
  s += t(P.xs(20)+95, P.ys(0.42)+48, 'Both reactions never stop.', {size:8.5, fill:INK3, style:'italic'});
  return svg(W, H, s);
});

V.reg('kMagnitude', function(){
  const W = 540, H = 190;
  let s = '';
  const x0 = 50, x1 = 490;
  s += line(x0, 100, x1, 100, {c:INK3, w:2});
  const marks = [
    { v:-10, lab:'10⁻¹⁰' }, { v:-5, lab:'10⁻⁵' }, { v:-1, lab:'10⁻¹' },
    { v:0, lab:'1' }, { v:1, lab:'10' }, { v:5, lab:'10⁵' }, { v:10, lab:'10¹⁰' }
  ];
  marks.forEach(function(m){
    const mx = x0 + ((m.v + 10) / 20) * (x1 - x0);
    s += line(mx, 94, mx, 106, {c:INK3, w:1.5});
    s += t(mx, 124, m.lab, {size:9.5, fill:INK3, mono:true});
  });
  s += rect(x0, 76, (((-1)+10)/20)*(x1-x0), 20, {r:4, fill:RO, op:.22});
  s += rect(x0 + ((1+10)/20)*(x1-x0), 76, ((10-1)/20)*(x1-x0), 20, {r:4, fill:GR, op:.22});
  s += rect(x0 + ((-1+10)/20)*(x1-x0), 76, ((2)/20)*(x1-x0), 20, {r:4, fill:AM, op:.28});

  s += t(x0 + 90, 66, 'K ≪ 1', {size:11.5, fill:RO, weight:800});
  s += t(x0 + 90, 52, 'REACTANTS favored', {size:10, fill:RO, weight:700});
  s += t(x0 + 90, 148, 'barely proceeds', {size:9, fill:INK3, style:'italic'});

  s += t(x0 + 220, 66, 'K ≈ 1', {size:11.5, fill:AM, weight:800});
  s += t(x0 + 220, 52, 'significant amounts of both', {size:10, fill:AM, weight:700});

  s += t(x0 + 360, 66, 'K ≫ 1', {size:11.5, fill:GR, weight:800});
  s += t(x0 + 360, 52, 'PRODUCTS favored', {size:10, fill:GR, weight:700});
  s += t(x0 + 360, 148, 'nearly complete', {size:9, fill:INK3, style:'italic'});

  s += t(270, 26, 'What the size of K tells you', {size:12.5, fill:INK2, weight:700});
  s += t(270, 176, 'K says nothing about SPEED — that is kinetics. K only says how far the reaction goes.',
    {size:10, fill:INK3, style:'italic'});
  return svg(W, H, s);
});

V.reg('qvsk', function(){
  const W = 540, H = 220;
  let s = defsArrow('qkA', A);
  const cases = [
    { x:20,  cond:'Q < K', dir:'shifts RIGHT →', mean:'too many reactants,', mean2:'makes more product', c:GR },
    { x:196, cond:'Q = K', dir:'NO SHIFT', mean:'already at', mean2:'equilibrium', c:INK3 },
    { x:372, cond:'Q > K', dir:'← shifts LEFT', mean:'too many products,', mean2:'makes more reactant', c:RO }
  ];
  cases.forEach(function(c){
    s += rect(c.x, 62, 148, 122, {r:11, fill:SURF, c:c.c, w:1.6});
    s += t(c.x + 74, 88, c.cond, {size:16, fill:c.c, weight:800, mono:true});
    s += t(c.x + 74, 114, c.dir, {size:12, fill:c.c, weight:800});
    s += t(c.x + 74, 142, c.mean, {size:9.5, fill:INK3});
    s += t(c.x + 74, 156, c.mean2, {size:9.5, fill:INK3});
    s += t(c.x + 74, 174, 'toward ' + (c.cond === 'Q < K' ? 'products' : (c.cond === 'Q > K' ? 'reactants' : '—')),
      {size:9, fill:c.c, weight:700, style:'italic'});
  });
  s += t(270, 26, 'Reaction quotient Q — same formula as K, but at ANY moment', {size:12, fill:INK2, weight:700});
  s += t(270, 44, 'Compare Q to K to predict which way the reaction moves', {size:9.5, fill:INK3, style:'italic'});
  s += rect(20, 196, 500, 22, {r:6, fill:'var(--accent-soft)'});
  s += t(270, 212, 'Memory hook: the system always moves so that Q chases K.',
    {size:10.5, fill:'var(--accent-ink)', weight:700});
  return svg(W, H, s);
});

V.reg('iceTable', function(){
  const W = 560, H = 250;
  let s = '';
  s += t(280, 26, 'The ICE table — the workhorse of every equilibrium problem', {size:12, fill:INK2, weight:700});
  s += t(280, 44, 'N₂(g) + 3H₂(g) ⇌ 2NH₃(g)', {size:12, fill:INK, weight:700, mono:true});

  const cols = ['', 'N₂', '3H₂', '2NH₃'];
  const rows = [
    { l:'I', name:'Initial',     v:['1.00', '2.00', '0'],           c:A },
    { l:'C', name:'Change',      v:['−x', '−3x', '+2x'],            c:RO },
    { l:'E', name:'Equilibrium', v:['1.00 − x', '2.00 − 3x', '2x'], c:GR }
  ];
  const cw = [86, 116, 116, 116], x0 = 66;
  // header
  cols.forEach(function(c, i){
    const cx = x0 + cols.slice(0, i).reduce(function(a, _, k){ return a + cw[k]; }, 0);
    s += rect(cx, 60, cw[i] - 4, 28, {r:6, fill:SURF2});
    s += t(cx + cw[i]/2 - 2, 79, c, {size:11.5, fill:INK, weight:700, mono:true});
  });
  rows.forEach(function(r, ri){
    const y = 92 + ri*38;
    s += rect(x0, y, cw[0] - 4, 34, {r:6, fill:r.c, op:.18});
    s += t(x0 + 16, y + 22, r.l, {size:15, fill:r.c, weight:800, mono:true});
    s += t(x0 + 54, y + 22, r.name, {size:9, fill:INK3});
    r.v.forEach(function(v, vi){
      const cx = x0 + cw[0] + cw[1]*vi;
      s += rect(cx, y, cw[vi+1] - 4, 34, {r:6, fill: ri%2 ? SURF2 : 'transparent', op:.5});
      s += t(cx + cw[vi+1]/2 - 2, y + 22, v, {size:12, fill:INK, weight:600, mono:true});
    });
  });
  s += rect(66, 210, 428, 32, {r:8, fill:'var(--violet-soft)'});
  s += t(280, 224, 'Change row uses the COEFFICIENTS as multipliers on x.', {size:10, fill:VI, weight:700});
  s += t(280, 237, 'Then plug the E row into K and solve. Check with the 5% rule if you dropped x.',
    {size:9, fill:INK3});
  return svg(W, H, s);
});

V.reg('leChatelier', function(){
  const W = 600, H = 280;
  let s = '';
  s += t(300, 24, 'Le Châtelier’s principle — the system opposes the stress you apply', {size:12, fill:INK2, weight:700});
  s += t(300, 42, 'N₂(g) + 3H₂(g) ⇌ 2NH₃(g)      ΔH = −92 kJ  (exothermic)', {size:10.5, fill:INK, mono:true, weight:600});

  const stresses = [
    { s:'Add N₂ or H₂',          r:'shifts RIGHT', why:'consume the added reactant', c:GR },
    { s:'Add NH₃',               r:'shifts LEFT',  why:'consume the added product',  c:RO },
    { s:'Remove NH₃',            r:'shifts RIGHT', why:'replace what was removed',   c:GR },
    { s:'INCREASE pressure (↓V)',r:'shifts RIGHT', why:'4 mol gas → 2 mol gas, fewer molecules', c:GR },
    { s:'DECREASE pressure',     r:'shifts LEFT',  why:'toward the side with MORE gas moles', c:RO },
    { s:'INCREASE temperature',  r:'shifts LEFT',  why:'heat is a PRODUCT here; absorb it',  c:RO },
    { s:'Add a catalyst',        r:'NO SHIFT',     why:'speeds both directions equally', c:INK3 },
    { s:'Add inert gas at const V', r:'NO SHIFT',  why:'partial pressures unchanged', c:INK3 }
  ];
  stresses.forEach(function(st, i){
    const y = 68 + i*24;
    s += rect(24, y, 552, 22, {r:5, fill: i%2 ? SURF2 : 'transparent', op:.6});
    s += t(38, y + 15, st.s, {size:10, fill:INK, anchor:'start', weight:600});
    s += t(250, y + 15, st.r, {size:10, fill:st.c, anchor:'start', weight:800});
    s += t(362, y + 15, st.why, {size:9, fill:INK3, anchor:'start', style:'italic'});
  });
  s += rect(24, 264, 552, 0, {});
  s += t(300, 274, 'Only a TEMPERATURE change alters the value of K. Everything else just shifts position.',
    {size:10, fill:RO, weight:700});
  return svg(W, H, s);
});

V.reg('commonIon', function(){
  const W = 520, H = 220;
  let s = defsArrow('ciA', RO);
  s += t(260, 26, 'The common ion effect', {size:12.5, fill:INK2, weight:700});
  s += t(260, 44, 'AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq)', {size:11.5, fill:INK, mono:true, weight:700});

  function beaker(x, label, agN, clN, sN, note, c){
    let r = path('M'+x+' 70 v70 q0 10 10 10 h76 q10 0 10 -10 v-70', {c:INK3, w:1.8});
    r += path('M'+x+' 92 v48 q0 10 10 10 h76 q10 0 10 -10 v-48 z', {fill:'var(--blue-soft)', op:.7});
    const rnd = (function(){ let a=x*17; return function(){ a=(a*9301+49297)%233280; return a/233280; }; })();
    for (let i = 0; i < agN; i++) r += circ(x + 10 + rnd()*76, 100 + rnd()*40, 4, {fill:RO});
    for (let i = 0; i < clN; i++) r += circ(x + 10 + rnd()*76, 100 + rnd()*40, 4, {fill:A});
    for (let i = 0; i < sN; i++) r += rect(x + 18 + rnd()*60, 138 + rnd()*8, 8, 6, {r:1.5, fill:INK3});
    r += t(x + 48, 62, label, {size:10, fill:c, weight:700});
    r += t(x + 48, 172, note, {size:9, fill:INK3});
    return r;
  }
  s += beaker(40,  'pure water', 6, 6, 2, 's = 1.3×10⁻⁵ M', A);
  s += line(160, 118, 200, 118, {c:RO, w:2, marker:'ciA'});
  s += t(180, 106, 'add NaCl', {size:9, fill:RO, weight:700});
  s += beaker(216, 'in 0.10 M NaCl', 2, 22, 7, 's = 1.8×10⁻⁹ M', RO);

  s += rect(352, 66, 152, 108, {r:10, fill:SURF, c:LINE, w:1.2});
  s += t(428, 86, 'Why?', {size:10.5, fill:INK2, weight:700});
  ['Extra Cl⁻ makes Q > Ksp,','so the equilibrium shifts','LEFT and more AgCl','precipitates out.','','Ksp itself is UNCHANGED.'].forEach(function(l, i){
    s += t(428, 104 + i*13, l, {size:8.5, fill: i===5 ? RO : INK3, weight: i===5 ? 700 : 400});
  });
  s += t(260, 208, 'A common ion always DECREASES the solubility of a slightly soluble salt.',
    {size:10, fill:RO, weight:700});
  return svg(W, H, s);
});

})();

/* ==================================================================
   Part 2 — chapters 15-18
   ================================================================== */
(function(){
'use strict';
const V = window.V, h = V.h;
const { svg, t, line, rect, circ, ell, path, defsArrow, chip, plot, samples } = h;
const A=h.A, VI=h.VI, AM=h.AM, RO=h.RO, GR=h.GR, BL=h.BL,
      INK=h.INK, INK2=h.INK2, INK3=h.INK3, LINE=h.LINE, SURF=h.SURF, SURF2=h.SURF2;

/* ================= CH 15 acids & bases ================= */

V.reg('conjugatePairs', function(){
  const W = 580, H = 230;
  let s = defsArrow('cpA', RO) + defsArrow('cpB', A);
  const y = 116;
  const parts = [
    { x:70,  lab:'HF',   sub:'acid',            c:RO },
    { x:170, lab:'H₂O',  sub:'base',            c:A },
    { x:300, lab:'F⁻',   sub:'conjugate base',  c:A },
    { x:430, lab:'H₃O⁺', sub:'conjugate acid',  c:RO }
  ];
  parts.forEach(function(p){
    s += rect(p.x - 40, y - 20, 80, 40, {r:9, fill:p.c, op:.16});
    s += t(p.x, y + 6, p.lab, {size:15, fill:INK, weight:700, mono:true});
    s += t(p.x, y + 34, p.sub, {size:9, fill:p.c, weight:700});
  });
  s += t(120, y + 6, '+', {size:15, fill:INK3});
  s += t(238, y + 6, '⇌', {size:17, fill:INK3});
  s += t(370, y + 6, '+', {size:15, fill:INK3});

  // proton transfer arc
  s += path('M70 92 Q120 44 170 92', {c:RO, w:2, marker:'cpA'});
  s += t(120, 42, 'H⁺ transfers', {size:10, fill:RO, weight:700});

  // pair links
  s += path('M70 148 Q185 200 300 148', {c:A, w:1.8, dash:'5 3'});
  s += t(185, 196, 'conjugate pair (differ by one H⁺)', {size:9.5, fill:A, weight:700});
  s += path('M170 88 Q300 30 430 88', {c:RO, w:1.8, dash:'5 3'});
  s += t(300, 26, 'conjugate pair', {size:9.5, fill:RO, weight:700});

  s += t(290, 216, 'Brønsted–Lowry: an ACID donates H⁺, a BASE accepts H⁺. Always in pairs.',
    {size:10.5, fill:INK3, style:'italic'});
  return svg(W, H, s);
});

V.reg('phScale', function(){
  const W = 620, H = 220;
  let s = '';
  const x0 = 40, x1 = 580;
  const colors = ['#d0342c','#e05a2b','#e8862b','#e8b52b','#d6c92b','#a8c92b',
                  '#5fbf50','#3bb47a','#2aa7a0','#2b8fc4','#3a6fc4','#4c4cbf',
                  '#6a3fb5','#7c34a3','#8b2a8f'];
  for (let i = 0; i <= 14; i++){
    const bw = (x1-x0)/15;
    s += rect(x0 + i*bw, 62, bw - 1, 40, {fill:colors[i], op:.88});
    s += t(x0 + i*bw + bw/2, 88, String(i), {size:11, fill:'#fff', weight:800, mono:true});
  }
  s += t(x0 + 3.5*(x1-x0)/15, 52, 'ACIDIC', {size:11, fill:RO, weight:800});
  s += t(x0 + 7.5*(x1-x0)/15, 52, 'NEUTRAL', {size:10, fill:GR, weight:800});
  s += t(x0 + 11.5*(x1-x0)/15, 52, 'BASIC', {size:11, fill:BL, weight:800});
  s += line(x0 + 7*(x1-x0)/15, 58, x0 + 7*(x1-x0)/15, 106, {c:INK, w:2});

  const marks = [
    { p:0.5, l:'battery acid' }, { p:2, l:'lemon juice' }, { p:3, l:'vinegar' },
    { p:5, l:'black coffee' }, { p:7, l:'pure water' }, { p:8, l:'sea water' },
    { p:10, l:'milk of magnesia' }, { p:12, l:'bleach' }, { p:14, l:'drain cleaner' }
  ];
  marks.forEach(function(m, i){
    const mx = x0 + (m.p + 0.5)*(x1-x0)/15;
    const yy = 118 + (i % 2) * 16;
    s += line(mx, 104, mx, yy - 6, {c:INK3, w:.9});
    s += t(mx, yy + 2, m.l, {size:8.5, fill:INK3});
  });
  s += rect(40, 158, 540, 50, {r:9, fill:SURF2, c:LINE, w:1.2});
  s += t(310, 176, 'pH = −log[H₃O⁺]      pOH = −log[OH⁻]      pH + pOH = 14.00  (at 25 °C)',
    {size:11, fill:INK, weight:700, mono:true});
  s += t(310, 196, 'Each pH unit is a factor of 10 in [H₃O⁺]. pH 3 is 100× more acidic than pH 5.',
    {size:9.5, fill:RO, weight:600});
  s += t(310, 26, 'The pH scale', {size:12.5, fill:INK2, weight:700});
  return svg(W, H, s);
});

V.reg('acidStrength', function(){
  const W = 560, H = 250;
  let s = '';
  function scene(x, title, hb, ions, note, c){
    let r = path('M'+x+' 60 v92 q0 10 10 10 h96 q10 0 10 -10 v-92', {c:INK3, w:1.8});
    r += path('M'+x+' 84 v68 q0 10 10 10 h96 q10 0 10 -10 v-68 z', {fill:'var(--blue-soft)', op:.6});
    const rnd = (function(){ let a=x*29; return function(){ a=(a*9301+49297)%233280; return a/233280; }; })();
    for (let i = 0; i < hb; i++){
      const px = x + 22 + (i % 3) * 38, py = 100 + Math.floor(i / 3) * 26;
      r += ell(px, py, 12, 7, {fill:AM, op:.5, c:AM, w:1});
      r += t(px, py + 3, 'HA', {size:7.5, fill:INK2, weight:700});
    }
    for (let i = 0; i < ions; i++){
      const px = x + 12 + rnd()*92, py = 94 + rnd()*56;
      r += circ(px - 7, py, 6, {fill:RO, op:.65});
      r += t(px - 7, py + 2.5, '+', {size:8, fill:'#fff', weight:800});
      r += circ(px + 7, py, 6, {fill:A, op:.65});
      r += t(px + 7, py + 2.5, '−', {size:8, fill:'#fff', weight:800});
    }
    r += t(x + 58, 50, title, {size:11, fill:c, weight:800});
    r += t(x + 58, 182, note, {size:9.5, fill:INK3});
    return r;
  }
  s += scene(30,  'STRONG acid (HCl)', 0, 8, '100% ionized · single arrow →', RO);
  s += scene(216, 'WEAK acid (CH₃COOH)', 8, 1, '~1% ionized · double arrow ⇌', AM);

  s += rect(400, 60, 140, 130, {r:10, fill:SURF, c:LINE, w:1.2});
  s += t(470, 80, 'Ka tells you how far', {size:9.5, fill:INK2, weight:700});
  s += t(470, 100, 'Ka large ⟶ strong', {size:9.5, fill:RO, weight:700});
  s += t(470, 116, 'Ka small ⟶ weak', {size:9.5, fill:AM, weight:700});
  s += line(410, 128, 530, 128, {c:LINE, w:1});
  s += t(470, 146, 'pKa = −log Ka', {size:10, fill:INK, mono:true, weight:700});
  s += t(470, 162, 'LOWER pKa =', {size:9, fill:INK3});
  s += t(470, 174, 'STRONGER acid', {size:9, fill:RO, weight:700});

  s += t(280, 26, 'Strong vs weak is about how COMPLETELY it ionizes — not how concentrated it is',
    {size:11.5, fill:INK2, weight:700});
  s += t(280, 214, 'A 6 M acetic acid solution is CONCENTRATED but still WEAK.', {size:10.5, fill:RO, weight:700});
  s += t(280, 232, 'A 0.001 M HCl solution is DILUTE but still STRONG.', {size:10.5, fill:RO, weight:700});
  return svg(W, H, s);
});

V.reg('saltHydrolysis', function(){
  const W = 600, H = 230;
  let s = '';
  const rows = [
    { c:'strong base cation', a:'strong acid anion', ex:'NaCl',     ph:'NEUTRAL  pH = 7', col:GR,  why:'neither ion reacts with water' },
    { c:'strong base cation', a:'WEAK acid anion',   ex:'NaCH₃COO', ph:'BASIC  pH > 7',   col:BL,  why:'the anion is a weak base, grabs H⁺' },
    { c:'WEAK base cation',   a:'strong acid anion', ex:'NH₄Cl',    ph:'ACIDIC  pH < 7',  col:RO,  why:'the cation is a weak acid, donates H⁺' },
    { c:'WEAK base cation',   a:'WEAK acid anion',   ex:'NH₄CH₃COO',ph:'compare Ka vs Kb',col:AM,  why:'larger K wins' }
  ];
  s += rect(20, 46, 560, 24, {r:6, fill:SURF2});
  ['cation from', 'anion from', 'example salt', 'resulting pH', 'why'].forEach(function(hd, i){
    s += t([104, 224, 322, 420, 528][i], 62, hd, {size:9, fill:INK3, weight:700});
  });
  rows.forEach(function(r, i){
    const y = 78 + i*36;
    s += rect(20, y, 560, 32, {r:6, fill: i%2 ? SURF2 : 'transparent', op:.55});
    s += t(104, y + 20, r.c, {size:9.5, fill:INK2});
    s += t(224, y + 20, r.a, {size:9.5, fill:INK2});
    s += t(322, y + 20, r.ex, {size:10.5, fill:INK, weight:700, mono:true});
    s += t(420, y + 20, r.ph, {size:10, fill:r.col, weight:800});
    s += t(528, y + 20, r.why, {size:8, fill:INK3});
  });
  s += t(300, 26, 'Will a salt solution be acidic, basic, or neutral?', {size:12.5, fill:INK2, weight:700});
  s += rect(20, 226, 560, 0, {});
  s += t(300, 224, 'Rule: the ion from the WEAK parent is the one that reacts with water.',
    {size:10, fill:RO, weight:700});
  return svg(W, H, s);
});

/* ---- computed titration curves ---- */
function titrationPts(kind, opts){
  opts = opts || {};
  const Ca = opts.Ca || 0.100, Va = opts.Va || 25.0;      // analyte
  const Cb = opts.Cb || 0.100;                             // titrant
  const Ka = opts.Ka || 1.8e-5;
  const Kw = 1e-14;
  const Veq = Ca * Va / Cb;
  const pts = [];
  for (let V = 0; V <= Veq * 2; V += Veq / 120){
    let pH;
    const molA = Ca * Va / 1000, molB = Cb * V / 1000, Vt = (Va + V) / 1000;
    if (kind === 'ss'){                      // strong acid + strong base
      if (molB < molA)      pH = -Math.log10((molA - molB) / Vt);
      else if (molB > molA) pH = 14 + Math.log10((molB - molA) / Vt);
      else                  pH = 7;
    } else if (kind === 'ws'){               // weak acid + strong base
      if (V === 0)              pH = -Math.log10(Math.sqrt(Ka * Ca));
      else if (molB < molA)     pH = -Math.log10(Ka) + Math.log10(molB / (molA - molB));
      else if (Math.abs(molB - molA) < 1e-12){
        const cA = molA / Vt, Kb = Kw / Ka;
        pH = 14 + Math.log10(Math.sqrt(Kb * cA));
      } else                    pH = 14 + Math.log10((molB - molA) / Vt);
    } else {                                 // strong acid titrated with weak base (sw)
      if (molB < molA)      pH = -Math.log10((molA - molB) / Vt);
      else if (molB > molA){
        const Kb = opts.Kb || 1.8e-5;
        pH = 14 + Math.log10(Math.sqrt(Kb * (molB - molA) / Vt));
      } else {
        const KaC = Kw / (opts.Kb || 1.8e-5);
        pH = -Math.log10(Math.sqrt(KaC * molA / Vt));
      }
    }
    if (isFinite(pH)) pts.push([V, Math.max(0.2, Math.min(13.8, pH))]);
  }
  return { pts:pts, Veq:Veq };
}
V.h.titrationPts = titrationPts;

V.reg('titrationSS', function(){
  const W = 500, H = 300;
  const r = titrationPts('ss');
  const P = plot({
    w:W, h:H, xmin:0, xmax:50, ymin:0, ymax:14,
    xlab:'mL of 0.100 M NaOH added', ylab:'pH',
    xticks:[[0,'0'],[10,'10'],[20,'20'],[25,'25'],[30,'30'],[40,'40'],[50,'50']],
    yticks:[[2,'2'],[4,'4'],[7,'7'],[10,'10'],[12,'12'],[14,'14']],
    series:[{ pts:r.pts, c:A, w:2.8 }],
    notes:[ { type:'line', x0:0, y0:7, x1:50, y1:7, c:LINE, dash:'4 3' } ]
  });
  let s = P.body;
  s += circ(P.xs(25), P.ys(7), 5.5, {fill:GR, c:SURF, w:2});
  s += t(P.xs(25) + 9, P.ys(7) - 12, 'equivalence point', {size:9.5, fill:GR, weight:800, anchor:'start'});
  s += t(P.xs(25) + 9, P.ys(7) + 2, 'pH = 7.00 exactly', {size:9, fill:INK3, anchor:'start'});
  s += t(P.xs(25) + 9, P.ys(7) + 13, '25.0 mL', {size:9, fill:INK3, anchor:'start', mono:true});
  s += t(W/2, 16, 'Strong acid (25.0 mL of 0.100 M HCl) titrated with strong base', {size:11, fill:INK2, weight:700});
  s += t(P.xs(8), P.ys(2.2), 'slow rise: excess HCl', {size:9, fill:INK3, style:'italic'});
  s += t(P.xs(40), P.ys(12.6), 'levels off: excess NaOH', {size:9, fill:INK3, style:'italic'});
  s += t(P.xs(26), P.ys(10.5), 'vertical jump', {size:9.5, fill:RO, weight:700, anchor:'start'});
  return svg(W, H, s);
});

V.reg('titrationWS', function(){
  const W = 500, H = 340;
  const r = titrationPts('ws', { Ka:1.8e-5 });
  const P = plot({
    w:W, h:310, xmin:0, xmax:50, ymin:0, ymax:14,
    xlab:'mL of 0.100 M NaOH added', ylab:'pH',
    xticks:[[0,'0'],[10,'10'],[12.5,'12.5'],[25,'25'],[35,'35'],[50,'50']],
    yticks:[[2,'2'],[4.74,'4.74'],[7,'7'],[8.72,'8.72'],[11,'11'],[14,'14']],
    series:[{ pts:r.pts, c:VI, w:2.8 }],
    bands:[{ x0:2.5, x1:22.5, y0:0, y1:14, c:GR, op:.10 }],
    notes:[ { type:'line', x0:0, y0:7, x1:50, y1:7, c:LINE, dash:'4 3' } ]
  });
  let s = P.body;
  s += circ(P.xs(12.5), P.ys(4.74), 5, {fill:GR, c:SURF, w:1.8});
  s += t(P.xs(12.5), P.ys(4.74) - 14, 'half-equivalence', {size:9, fill:GR, weight:800});
  s += t(P.xs(12.5), P.ys(4.74) - 4, 'pH = pKa', {size:9.5, fill:GR, weight:800, mono:true});
  s += circ(P.xs(25), P.ys(8.72), 5.5, {fill:RO, c:SURF, w:2});
  s += t(P.xs(25) + 9, P.ys(8.72) - 6, 'equivalence point', {size:9.5, fill:RO, weight:800, anchor:'start'});
  s += t(P.xs(25) + 9, P.ys(8.72) + 6, 'pH = 8.72 > 7 (BASIC)', {size:9, fill:INK3, anchor:'start'});
  s += t(P.xs(12.5), P.ys(1.2), 'BUFFER REGION', {size:10, fill:GR, weight:800});
  s += t(P.xs(12.5), P.ys(0.4), 'pH barely moves', {size:8.5, fill:INK3, style:'italic'});
  s += t(W/2, 16, 'Weak acid (25.0 mL of 0.100 M CH₃COOH, Ka = 1.8×10⁻⁵) with strong base', {size:10.5, fill:INK2, weight:700});
  s += t(W/2, 332, 'Equivalence pH > 7 because the product (acetate) is a weak base.', {size:9.5, fill:RO, weight:600});
  return svg(W, H, s);
});

V.reg('titrationCompare', function(){
  const W = 520, H = 290;
  const ss = titrationPts('ss'), ws = titrationPts('ws', {Ka:1.8e-5}),
        vw = titrationPts('ws', {Ka:1e-8});
  const P = plot({
    w:W, h:H, xmin:0, xmax:50, ymin:0, ymax:14,
    xlab:'mL of strong base added', ylab:'pH',
    xticks:[[0,'0'],[12.5,'12.5'],[25,'25'],[37.5,'37.5'],[50,'50']],
    yticks:[[2,'2'],[4,'4'],[7,'7'],[10,'10'],[12,'12'],[14,'14']],
    series:[
      { pts:ss.pts, c:A,  w:2.6, label:'strong acid', labelAt:[4,1.6], dx:4, labelAnchor:'start' },
      { pts:ws.pts, c:VI, w:2.6, label:'weak (Ka=10⁻⁵)', labelAt:[4,4.2], dx:4, labelAnchor:'start' },
      { pts:vw.pts, c:RO, w:2.6, label:'very weak (Ka=10⁻⁸)', labelAt:[4,6.4], dx:4, labelAnchor:'start' }
    ],
    notes:[ { type:'line', x0:25, y0:0, x1:25, y1:14, c:LINE, dash:'4 3' } ]
  });
  let s = P.body;
  s += t(W/2, 16, 'All three reach equivalence at the same VOLUME — but not the same pH',
    {size:11, fill:INK2, weight:700});
  s += rect(P.xs(27), P.ys(5.6), 178, 62, {r:9, fill:SURF, c:LINE, w:1.2});
  s += t(P.xs(27)+89, P.ys(5.6)+17, 'Weaker acid ⟶', {size:9.5, fill:INK2, weight:700});
  s += t(P.xs(27)+89, P.ys(5.6)+31, '· higher starting pH', {size:9, fill:INK3});
  s += t(P.xs(27)+89, P.ys(5.6)+43, '· smaller vertical jump', {size:9, fill:INK3});
  s += t(P.xs(27)+89, P.ys(5.6)+55, '· higher equivalence pH', {size:9, fill:INK3});
  s += t(P.xs(25), P.ys(0.6), 'V_eq = 25.0 mL for all', {size:9, fill:INK3, style:'italic'});
  return svg(W, H, s);
});

V.reg('bufferAction', function(){
  const W = 580, H = 250;
  let s = defsArrow('bfA', RO);
  s += t(290, 24, 'A buffer resists pH change', {size:12.5, fill:INK2, weight:700});
  s += t(290, 42, 'weak acid HA  +  its conjugate base A⁻  present together', {size:9.5, fill:INK3, style:'italic'});

  function panel(x, title, before, after, delta, c){
    let r = rect(x, 60, 168, 130, {r:11, fill:SURF, c:c, w:1.5});
    r += t(x + 84, 80, title, {size:10.5, fill:c, weight:800});
    r += t(x + 84, 104, before, {size:12, fill:INK, weight:700, mono:true});
    r += t(x + 84, 120, '↓', {size:12, fill:INK3});
    r += t(x + 84, 140, after, {size:12, fill:INK, weight:700, mono:true});
    r += rect(x + 20, 154, 128, 24, {r:6, fill:c, op:.2});
    r += t(x + 84, 170, delta, {size:10.5, fill:c, weight:800, mono:true});
    return r;
  }
  s += panel(16,  'Pure water + acid',  'pH 7.00', 'pH 3.00', 'ΔpH = 4.00', RO);
  s += panel(206, 'BUFFER + same acid', 'pH 4.74', 'pH 4.66', 'ΔpH = 0.08', GR);

  s += rect(396, 60, 168, 130, {r:11, fill:'var(--violet-soft)'});
  s += t(480, 80, 'How it works', {size:10.5, fill:VI, weight:800});
  s += t(480, 104, 'Add H⁺:', {size:9.5, fill:INK2, weight:700});
  s += t(480, 118, 'A⁻ + H⁺ → HA', {size:9.5, fill:INK, mono:true});
  s += t(480, 140, 'Add OH⁻:', {size:9.5, fill:INK2, weight:700});
  s += t(480, 154, 'HA + OH⁻ → A⁻ + H₂O', {size:9, fill:INK, mono:true});
  s += t(480, 176, 'both are absorbed', {size:9, fill:VI, weight:700, style:'italic'});

  s += rect(16, 202, 548, 42, {r:9, fill:'var(--accent-soft)'});
  s += t(290, 220, 'pH = pKa + log( [A⁻] / [HA] )', {size:14, fill:'var(--accent-ink)', weight:800, mono:true});
  s += t(290, 237, 'Henderson–Hasselbalch. Best buffering when [A⁻] = [HA], i.e. pH = pKa.',
    {size:9.5, fill:INK3});
  return svg(W, H, s);
});

V.reg('indicatorRange', function(){
  const W = 560, H = 230;
  let s = '';
  const inds = [
    { n:'methyl orange',  lo:3.1, hi:4.4, c1:'#d0342c', c2:'#e8b52b' },
    { n:'bromothymol blue', lo:6.0, hi:7.6, c1:'#d6c92b', c2:'#2b8fc4' },
    { n:'phenolphthalein', lo:8.3, hi:10.0, c1:'#f2f2f2', c2:'#c94fa8' },
    { n:'alizarin yellow', lo:10.1, hi:12.0, c1:'#e8b52b', c2:'#b03a2b' }
  ];
  const x0 = 140, x1 = 520;
  const px = p => x0 + (p/14)*(x1-x0);
  s += line(x0, 178, x1, 178, {c:INK3, w:1.5});
  for (let p = 0; p <= 14; p += 2){
    s += line(px(p), 178, px(p), 183, {c:INK3, w:1.2});
    s += t(px(p), 196, String(p), {size:9, fill:INK3, mono:true});
  }
  s += t((x0+x1)/2, 212, 'pH', {size:10.5, fill:INK2, weight:700});
  inds.forEach(function(ind, i){
    const y = 58 + i*28;
    s += t(132, y + 4, ind.n, {size:10, fill:INK2, anchor:'end', weight:600});
    s += rect(x0, y - 8, px(ind.lo) - x0, 18, {r:3, fill:ind.c1, op:.75});
    s += rect(px(ind.hi), y - 8, x1 - px(ind.hi), 18, {r:3, fill:ind.c2, op:.75});
    s += rect(px(ind.lo), y - 8, px(ind.hi) - px(ind.lo), 18,
      {r:3, fill:'url(#g'+i+')', op:.85, c:INK3, w:1});
    s += '<defs><linearGradient id="g'+i+'"><stop offset="0%" stop-color="'+ind.c1+
      '"/><stop offset="100%" stop-color="'+ind.c2+'"/></linearGradient></defs>';
    s += t((px(ind.lo)+px(ind.hi))/2, y + 4, ind.lo + '–' + ind.hi, {size:8, fill:INK, weight:700, mono:true});
  });
  s += t(280, 26, 'Indicator color-change ranges  (≈ pKa ± 1)', {size:12, fill:INK2, weight:700});
  s += t(280, 42, 'Pick an indicator whose range sits inside the titration’s vertical jump', {size:9.5, fill:INK3, style:'italic'});
  return svg(W, H, s);
});

V.reg('polyprotic', function(){
  const W = 500, H = 330;
  const pts = [];
  const Ka1 = 7.5e-3, Ka2 = 6.2e-8, Ka3 = 4.2e-13;
  const C = 0.100, Va = 25;
  for (let V = 0; V <= 90; V += 0.4){
    const molA = C*Va/1000, molB = C*V/1000, Vt = (Va+V)/1000;
    let pH;
    const f = molB / molA;
    if (V === 0) pH = -Math.log10(Math.sqrt(Ka1*C));
    else if (f < 1)      pH = -Math.log10(Ka1) + Math.log10(f/(1-f));
    else if (f === 1)    pH = 0.5*(-Math.log10(Ka1) + -Math.log10(Ka2));
    else if (f < 2)      pH = -Math.log10(Ka2) + Math.log10((f-1)/(2-f));
    else if (f === 2)    pH = 0.5*(-Math.log10(Ka2) + -Math.log10(Ka3));
    else if (f < 3)      pH = -Math.log10(Ka3) + Math.log10((f-2)/(3-f));
    else                 pH = 14 + Math.log10(C*(V - 3*Va*C/C)/1000/Vt || 1e-3);
    if (isFinite(pH)) pts.push([V, Math.max(0.5, Math.min(13.5, pH))]);
  }
  const P = plot({
    w:W, h:300, xmin:0, xmax:90, ymin:0, ymax:14,
    xlab:'mL of 0.100 M NaOH added', ylab:'pH',
    xticks:[[0,'0'],[25,'25'],[50,'50'],[75,'75'],[90,'90']],
    yticks:[[2,'2'],[4,'4'],[7,'7'],[10,'10'],[12,'12'],[14,'14']],
    series:[{ pts:pts, c:VI, w:2.6 }],
    notes:[
      { type:'line', x0:25, y0:0, x1:25, y1:14, c:LINE, dash:'3 3' },
      { type:'line', x0:50, y0:0, x1:50, y1:14, c:LINE, dash:'3 3' },
      { type:'line', x0:75, y0:0, x1:75, y1:14, c:LINE, dash:'3 3' }
    ]
  });
  let s = P.body;
  [[25,'1st eq. pt','H₂PO₄⁻'],[50,'2nd eq. pt','HPO₄²⁻'],[75,'3rd eq. pt','PO₄³⁻']].forEach(function(m, i){
    s += t(P.xs(m[0]), P.ys(0.9) , m[1], {size:8.5, fill:RO, weight:700});
    s += t(P.xs(m[0]), P.ys(0.1), m[2], {size:8.5, fill:INK3, mono:true});
  });
  [[12.5, 2.12, 'pH = pKa₁'],[37.5, 7.21, 'pH = pKa₂'],[62.5, 12.38, 'pH = pKa₃']].forEach(function(m){
    s += circ(P.xs(m[0]), P.ys(m[1]), 4, {fill:GR, c:SURF, w:1.4});
    s += t(P.xs(m[0]), P.ys(m[1]) - 10, m[2], {size:8.5, fill:GR, weight:700, mono:true});
  });
  s += t(W/2, 16, 'Polyprotic acid: H₃PO₄ gives THREE equivalence points', {size:11, fill:INK2, weight:700});
  s += t(W/2, 322, 'Each proton comes off separately — equal volume steps, one buffer plateau each.',
    {size:9.5, fill:INK3, style:'italic'});
  return svg(W, H, s);
});

/* ================= CH 17 thermodynamics ================= */

V.reg('entropyStates', function(){
  const W = 580, H = 220;
  let s = '';
  const scenes = [
    { x:20,  lab:'SOLID',  n:16, s:'low S', grid:true,  c:BL },
    { x:210, lab:'LIQUID', n:16, s:'medium S', grid:false, c:VI },
    { x:400, lab:'GAS',    n:16, s:'HIGH S', grid:false, spread:true, c:RO }
  ];
  scenes.forEach(function(sc, si){
    s += rect(sc.x, 56, 160, 110, {r:8, fill:SURF, c:INK3, w:1.6});
    const rnd = (function(){ let a=(si+3)*991; return function(){ a=(a*9301+49297)%233280; return a/233280; }; })();
    for (let i = 0; i < sc.n; i++){
      let px, py;
      if (sc.grid){ px = sc.x + 30 + (i%4)*28; py = 74 + Math.floor(i/4)*24; }
      else if (sc.spread){ px = sc.x + 12 + rnd()*136; py = 64 + rnd()*94; }
      else { px = sc.x + 22 + (i%4)*30 + (rnd()-0.5)*10; py = 96 + Math.floor(i/4)*17 + (rnd()-0.5)*8; }
      s += circ(px, py, 6, {fill:sc.c, op:.7});
    }
    s += t(sc.x + 80, 44, sc.lab, {size:11.5, fill:sc.c, weight:800});
    s += t(sc.x + 80, 184, sc.s, {size:11, fill:sc.c, weight:700});
  });
  s += t(190, 111, '→', {size:20, fill:INK3});
  s += t(380, 111, '→', {size:20, fill:INK3});
  s += t(290, 24, 'Entropy S = number of ways to arrange energy and matter', {size:12, fill:INK2, weight:700});
  s += rect(20, 196, 540, 20, {r:5, fill:'var(--accent-soft)'});
  s += t(290, 210, 'S increases: solid→liquid→gas · dissolving · heating · more moles of gas produced',
    {size:9.5, fill:'var(--accent-ink)', weight:700});
  return svg(W, H, s);
});

V.reg('gibbsSigns', function(){
  const W = 580, H = 260;
  let s = '';
  s += rect(140, 42, 400, 34, {r:8, fill:'var(--accent-soft)'});
  s += t(340, 65, 'ΔG = ΔH − TΔS', {size:16, fill:'var(--accent-ink)', weight:800, mono:true});
  const cases = [
    { h:'−', s:'+', when:'spontaneous at ALL temperatures', ex:'2H₂O₂ → 2H₂O + O₂', c:GR },
    { h:'+', s:'−', when:'NEVER spontaneous', ex:'3O₂ → 2O₃', c:RO },
    { h:'−', s:'−', when:'spontaneous at LOW T only', ex:'freezing water', c:BL },
    { h:'+', s:'+', when:'spontaneous at HIGH T only', ex:'melting ice, NH₄NO₃ dissolving', c:AM }
  ];
  s += rect(20, 92, 540, 26, {r:6, fill:SURF2});
  ['ΔH', 'ΔS', 'spontaneity', 'example'].forEach(function(hd, i){
    s += t([56, 108, 260, 452][i], 109, hd, {size:10, fill:INK3, weight:700, mono: i<2});
  });
  cases.forEach(function(c, i){
    const y = 126 + i*30;
    s += rect(20, y, 540, 26, {r:6, fill: i%2 ? SURF2 : 'transparent', op:.55});
    s += t(56, y + 18, c.h, {size:14, fill: c.h === '−' ? GR : RO, weight:800, mono:true});
    s += t(108, y + 18, c.s, {size:14, fill: c.s === '+' ? GR : RO, weight:800, mono:true});
    s += t(260, y + 18, c.when, {size:10, fill:c.c, weight:700});
    s += t(452, y + 18, c.ex, {size:9, fill:INK3, mono:true});
  });
  s += t(290, 30, 'The four sign combinations — this table is worth memorizing', {size:12, fill:INK2, weight:700});
  s += rect(20, 248, 540, 0, {});
  s += t(290, 250, 'Crossover temperature (where ΔG = 0):   T = ΔH / ΔS',
    {size:11, fill:VI, weight:800, mono:true});
  return svg(W, H, s);
});

V.reg('gibbsVsT', function(){
  const W = 500, H = 280;
  const P = plot({
    w:W, h:H, xmin:0, xmax:800, ymin:-90, ymax:90,
    xlab:'temperature (K)', ylab:'ΔG (kJ/mol)',
    xticks:[[0,'0'],[200,'200'],[400,'400'],[600,'600'],[800,'800']],
    yticks:[[-80,'−80'],[-40,'−40'],[0,'0'],[40,'40'],[80,'80']],
    series:[
      { pts:[[0,-60],[800,-92]], c:GR, w:2.4, label:'ΔH−, ΔS+', labelAt:[600,-76], dx:0, dy:-8 },
      { pts:[[0,60],[800,92]],   c:RO, w:2.4, label:'ΔH+, ΔS−', labelAt:[430,76], dx:0, dy:-8 },
      { pts:[[0,-50],[800,70]],  c:BL, w:2.4, label:'ΔH−, ΔS−', labelAt:[700,55], dx:4, dy:-6, labelAnchor:'start' },
      { pts:[[0,50],[800,-70]],  c:AM, w:2.4, label:'ΔH+, ΔS+', labelAt:[700,-56], dx:4, dy:8, labelAnchor:'start' }
    ],
    notes:[ { type:'line', x0:0, y0:0, x1:800, y1:0, c:INK3, dash:'4 3', w:1.6 } ]
  });
  let s = P.body;
  s += circ(P.xs(333), P.ys(0), 4.5, {fill:BL, c:'var(--surface)', w:1.5});
  s += circ(P.xs(333), P.ys(0), 4.5, {fill:AM, c:'var(--surface)', w:1.5, op:.001});
  s += t(P.xs(333), P.ys(0) + 20, 'crossover T', {size:9, fill:INK3, weight:700});
  s += t(P.xs(60), P.ys(-84), 'ΔG < 0 : SPONTANEOUS', {size:10, fill:GR, weight:800, anchor:'start'});
  s += t(P.xs(60), P.ys(80), 'ΔG > 0 : nonspontaneous', {size:10, fill:RO, weight:800, anchor:'start'});
  s += t(W/2, 16, 'ΔG vs T is a straight line: slope = −ΔS, intercept = ΔH', {size:11, fill:INK2, weight:700});
  return svg(W, H, s);
});

V.reg('gibbsK', function(){
  const W = 540, H = 200;
  let s = '';
  s += rect(150, 34, 240, 38, {r:9, fill:'var(--accent-soft)'});
  s += t(270, 59, 'ΔG° = −RT ln K', {size:16, fill:'var(--accent-ink)', weight:800, mono:true});
  const rows = [
    { g:'ΔG° < 0', k:'K > 1',  m:'products favored at equilibrium', c:GR },
    { g:'ΔG° = 0', k:'K = 1',  m:'roughly equal amounts',            c:AM },
    { g:'ΔG° > 0', k:'K < 1',  m:'reactants favored at equilibrium', c:RO }
  ];
  rows.forEach(function(r, i){
    const y = 92 + i*30;
    s += rect(60, y, 420, 26, {r:6, fill:r.c, op:.14});
    s += t(110, y + 18, r.g, {size:12, fill:r.c, weight:800, mono:true});
    s += t(196, y + 18, '⟷', {size:12, fill:INK3});
    s += t(266, y + 18, r.k, {size:12, fill:r.c, weight:800, mono:true});
    s += t(400, y + 18, r.m, {size:9.5, fill:INK3});
  });
  s += t(270, 22, 'The bridge between thermodynamics and equilibrium', {size:12, fill:INK2, weight:700});
  s += t(270, 192, 'Under non-standard conditions:   ΔG = ΔG° + RT ln Q',
    {size:11, fill:VI, weight:800, mono:true});
  return svg(W, H, s);
});

/* ================= CH 18 electrochemistry ================= */

V.reg('voltaicCell', function(){
  const W = 600, H = 330;
  let s = defsArrow('vcA', AM) + defsArrow('vcB', GR);
  // beakers
  s += path('M60 130 v130 q0 12 12 12 h136 q12 0 12 -12 v-130', {c:INK3, w:2});
  s += path('M60 168 v92 q0 12 12 12 h136 q12 0 12 -12 v-92 z', {fill:'var(--blue-soft)', op:.6});
  s += path('M380 130 v130 q0 12 12 12 h136 q12 0 12 -12 v-130', {c:INK3, w:2});
  s += path('M380 168 v92 q0 12 12 12 h136 q12 0 12 -12 v-92 z', {fill:'var(--rose-soft)', op:.6});

  // electrodes
  s += rect(126, 100, 20, 120, {r:3, fill:'#9aa2ab'});
  s += rect(446, 100, 20, 120, {r:3, fill:'#c98c5a'});
  s += t(136, 92, 'Zn', {size:12, fill:INK, weight:800});
  s += t(456, 92, 'Cu', {size:12, fill:INK, weight:800});

  // wire + voltmeter
  s += path('M136 100 V56 H266', {c:INK2, w:2.2});
  s += path('M456 100 V56 H326', {c:INK2, w:2.2});
  s += circ(296, 56, 24, {fill:'var(--surface)', c:INK2, w:2});
  s += t(296, 62, 'V', {size:16, fill:INK, weight:800});
  s += t(296, 24, '+1.10 V', {size:13, fill:GR, weight:800, mono:true});

  // salt bridge
  s += path('M170 138 V112 H426 V138', {c:VI, w:12, fill:'none'});
  s += path('M170 138 V112 H426 V138', {c:'var(--violet-soft)', w:8, fill:'none'});
  s += t(296, 106, 'salt bridge (KNO₃)', {size:9.5, fill:VI, weight:700});
  s += line(268, 128, 236, 128, {c:VI, w:1.6, marker:'vcA'});
  s += t(240, 142, 'NO₃⁻', {size:8.5, fill:VI, mono:true});
  s += line(324, 128, 356, 128, {c:VI, w:1.6, marker:'vcA'});
  s += t(352, 142, 'K⁺', {size:8.5, fill:VI, mono:true});

  // electron flow
  s += line(200, 56, 250, 56, {c:AM, w:2.4, marker:'vcA'});
  s += line(392, 56, 342, 56, {c:AM, w:2.4, marker:'vcA'});
  s += t(224, 46, 'e⁻', {size:11, fill:AM, weight:800, mono:true});
  s += t(368, 46, 'e⁻', {size:11, fill:AM, weight:800, mono:true});

  // labels
  s += rect(50, 274, 200, 48, {r:9, fill:'var(--green-soft)'});
  s += t(150, 292, 'ANODE  (−)  ·  OXIDATION', {size:10.5, fill:GR, weight:800});
  s += t(150, 308, 'Zn(s) → Zn²⁺ + 2e⁻', {size:10.5, fill:INK, weight:700, mono:true});
  s += rect(370, 274, 200, 48, {r:9, fill:'var(--rose-soft)'});
  s += t(470, 292, 'CATHODE  (+)  ·  REDUCTION', {size:10.5, fill:RO, weight:800});
  s += t(470, 308, 'Cu²⁺ + 2e⁻ → Cu(s)', {size:10.5, fill:INK, weight:700, mono:true});

  s += t(150, 244, 'electrode DISSOLVES', {size:8.5, fill:GR, style:'italic'});
  s += t(470, 244, 'electrode GROWS', {size:8.5, fill:RO, style:'italic'});
  s += t(300, 232, 'e⁻ always flow ANODE ⟶ CATHODE', {size:10, fill:AM, weight:800});
  s += t(300, 168, '“AN OX  and  RED CAT”', {size:10, fill:INK3, style:'italic'});
  return svg(W, H, s);
});

V.reg('oxidationNumbers', function(){
  const W = 580, H = 260;
  let s = '';
  const rules = [
    ['1', 'Free element',              'always 0',                    'Na, O₂, P₄, Fe'],
    ['2', 'Monatomic ion',             'equals its charge',           'Na⁺ = +1, S²⁻ = −2'],
    ['3', 'Fluorine',                  'always −1',                   'in every compound'],
    ['4', 'Oxygen',                    'usually −2',                  '−1 in peroxides, +2 in OF₂'],
    ['5', 'Hydrogen',                  '+1 with nonmetals',           '−1 in metal hydrides (NaH)'],
    ['6', 'Sum in a neutral compound', '= 0',                         'H₂SO₄: 2(+1)+S+4(−2)=0'],
    ['7', 'Sum in a polyatomic ion',   '= the ion charge',            'SO₄²⁻: S+4(−2) = −2']
  ];
  rules.forEach(function(r, i){
    const y = 52 + i*28;
    s += rect(20, y - 16, 540, 26, {r:6, fill: i%2 ? SURF2 : 'transparent', op:.55});
    s += circ(38, y - 3, 10, {fill:A, op:.2});
    s += t(38, y + 1, r[0], {size:10, fill:A, weight:800, mono:true});
    s += t(58, y + 1, r[1], {size:10, fill:INK, anchor:'start', weight:600});
    s += t(250, y + 1, r[2], {size:10, fill:VI, anchor:'start', weight:700, mono:true});
    s += t(380, y + 1, r[3], {size:9, fill:INK3, anchor:'start', mono:true});
  });
  s += t(290, 26, 'Assigning oxidation numbers — apply in this order', {size:12.5, fill:INK2, weight:700});
  s += rect(20, 250, 540, 0, {});
  s += t(290, 252, 'Oxidation = ox. number INCREASES (loses e⁻).   Reduction = DECREASES (gains e⁻).   "OIL RIG"',
    {size:10, fill:RO, weight:700});
  return svg(W, H, s);
});

V.reg('electrolysis', function(){
  const W = 520, H = 270;
  let s = defsArrow('elA', AM);
  s += path('M110 100 v128 q0 12 12 12 h276 q12 0 12 -12 v-128', {c:INK3, w:2});
  s += path('M110 130 v98 q0 12 12 12 h276 q12 0 12 -12 v-98 z', {fill:'var(--blue-soft)', op:.55});
  s += rect(176, 76, 18, 132, {r:3, fill:'#9aa2ab'});
  s += rect(326, 76, 18, 132, {r:3, fill:'#9aa2ab'});

  // battery
  s += path('M185 76 V40 H228', {c:INK2, w:2.2});
  s += path('M335 76 V40 H292', {c:INK2, w:2.2});
  s += line(240, 26, 240, 54, {c:INK, w:3});
  s += line(252, 32, 252, 48, {c:INK, w:2});
  s += line(264, 26, 264, 54, {c:INK, w:3});
  s += line(276, 32, 276, 48, {c:INK, w:2});
  s += t(258, 16, 'external power source', {size:9.5, fill:INK3, weight:600});
  s += t(216, 44, '−', {size:16, fill:INK, weight:800});
  s += t(300, 44, '+', {size:16, fill:INK, weight:800});

  s += line(210, 40, 194, 40, {c:AM, w:2.2, marker:'elA'});
  s += t(202, 30, 'e⁻', {size:9.5, fill:AM, weight:800, mono:true});

  s += rect(96, 224, 172, 42, {r:9, fill:'var(--rose-soft)'});
  s += t(182, 242, 'CATHODE  (−)  REDUCTION', {size:9.5, fill:RO, weight:800});
  s += t(182, 257, 'forced by the power supply', {size:8.5, fill:INK3});
  s += rect(276, 224, 172, 42, {r:9, fill:'var(--green-soft)'});
  s += t(362, 242, 'ANODE  (+)  OXIDATION', {size:9.5, fill:GR, weight:800});
  s += t(362, 257, 'signs are FLIPPED vs voltaic', {size:8.5, fill:INK3});

  s += t(260, 196, 'ΔG > 0 · E°cell < 0 · nonspontaneous', {size:10, fill:RO, weight:700});
  s += rect(112, 150, 296, 30, {r:7, fill:SURF, c:LINE, w:1.2, op:.94});
  s += t(260, 170, 'q = I t      mol e⁻ = q / 96485', {size:12, fill:INK, weight:800, mono:true});
  s += t(260, 62, 'Electrolytic cell — electricity DRIVES a nonspontaneous reaction', {size:11.5, fill:INK2, weight:700});
  return svg(W, H, s);
});

V.reg('cellRelations', function(){
  const W = 540, H = 240;
  let s = defsArrow('crA', A);
  const nodes = [
    { x:270, y:56,  lab:'E°cell', c:A },
    { x:100, y:158, lab:'ΔG°',    c:VI },
    { x:440, y:158, lab:'K',      c:GR }
  ];
  nodes.forEach(function(n){
    s += circ(n.x, n.y, 38, {fill:n.c, op:.16, c:n.c, w:2});
    s += t(n.x, n.y + 6, n.lab, {size:16, fill:n.c, weight:800, mono:true});
  });
  function link(a, b, label, sub){
    const dx = b.x - a.x, dy = b.y - a.y, L = Math.sqrt(dx*dx + dy*dy);
    const ux = dx/L, uy = dy/L;
    let r = line(a.x + ux*40, a.y + uy*40, b.x - ux*40, b.y - uy*40, {c:INK3, w:1.6});
    const mx = (a.x+b.x)/2, my = (a.y+b.y)/2;
    r += rect(mx - 62, my - 16, 124, 32, {r:7, fill:'var(--surface)', c:LINE, w:1.2});
    r += t(mx, my - 1, label, {size:11, fill:INK, weight:700, mono:true});
    r += t(mx, my + 12, sub, {size:8, fill:INK3});
    return r;
  }
  s += link(nodes[0], nodes[1], 'ΔG° = −nFE°', 'F = 96485 C/mol');
  s += link(nodes[0], nodes[2], 'E° = (RT/nF) ln K', '= 0.0592/n · log K at 25°C');
  s += link(nodes[1], nodes[2], 'ΔG° = −RT ln K', 'R = 8.314 J/mol·K');
  s += t(270, 22, 'Three quantities, one reality — know all three bridges', {size:12, fill:INK2, weight:700});
  s += rect(126, 210, 288, 24, {r:6, fill:'var(--green-soft)'});
  s += t(270, 226, 'E° > 0  ⟷  ΔG° < 0  ⟷  K > 1  ⟷  spontaneous', {size:10.5, fill:GR, weight:800});
  return svg(W, H, s);
});

V.reg('nernst', function(){
  const W = 500, H = 260;
  const P = plot({
    w:W, h:H, xmin:-4, xmax:4, ymin:0.9, ymax:1.3,
    xlab:'log Q', ylab:'E cell (V)',
    xticks:[[-4,'−4'],[-2,'−2'],[0,'0'],[2,'2'],[4,'4']],
    yticks:[[0.95,'0.95'],[1.05,'1.05'],[1.10,'1.10'],[1.15,'1.15'],[1.25,'1.25']],
    series:[{ pts:[[-4, 1.10 + 0.0592/2*4],[4, 1.10 - 0.0592/2*4]], c:A, w:2.8 }],
    notes:[ { type:'line', x0:-4, y0:1.10, x1:4, y1:1.10, c:LINE, dash:'4 3' } ]
  });
  let s = P.body;
  s += circ(P.xs(0), P.ys(1.10), 5, {fill:VI, c:'var(--surface)', w:1.6});
  s += t(P.xs(0) + 8, P.ys(1.10) - 8, 'Q = 1 → E = E° = 1.10 V', {size:9.5, fill:VI, weight:700, anchor:'start'});
  s += t(P.xs(-2.6), P.ys(1.245), 'more reactant → HIGHER voltage', {size:9.5, fill:GR, weight:700});
  s += t(P.xs(2.4), P.ys(0.945), 'more product → LOWER voltage', {size:9.5, fill:RO, weight:700});
  s += t(W/2, 16, 'Nernst equation — voltage falls as a battery discharges', {size:11.5, fill:INK2, weight:700});
  s += rect(P.xs(-3.8), P.ys(1.02), 194, 52, {r:9, fill:'var(--accent-soft)'});
  s += t(P.xs(-3.8)+97, P.ys(1.02)+20, 'E = E° − (0.0592/n) log Q', {size:11, fill:'var(--accent-ink)', weight:800, mono:true});
  s += t(P.xs(-3.8)+97, P.ys(1.02)+38, 'at 25 °C · a dead battery has E = 0, Q = K', {size:8.5, fill:INK3});
  return svg(W, H, s);
});

})();
