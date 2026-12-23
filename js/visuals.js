/* ChemTutor — visual library, part 1
   Every generator returns an SVG string. Colors come from CSS custom
   properties so figures follow the light/dark theme automatically.
   Register with V.reg(name, fn); render with VIS.draw(name, opts).
*/
(function(){
'use strict';

const REG = {};
const V = { reg: function(n, f){ REG[n] = f; } };

/* ============ tiny SVG helpers ============ */
const A = 'var(--accent)', VI = 'var(--violet)', AM = 'var(--amber)',
      RO = 'var(--rose)', GR = 'var(--green)', BL = 'var(--blue)',
      INK = 'var(--ink)', INK2 = 'var(--ink-2)', INK3 = 'var(--ink-3)',
      LINE = 'var(--line-2)', SURF = 'var(--surface)', SURF2 = 'var(--surface-2)';

function svg(w, h, body, extra){
  return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h +
    '" xmlns="http://www.w3.org/2000/svg" ' + (extra||'') + '>' + body + '</svg>';
}
function t(x, y, s, o){
  o = o || {};
  return '<text x="' + x + '" y="' + y + '"' +
    ' fill="' + (o.fill || INK2) + '"' +
    ' font-size="' + (o.size || 12) + '"' +
    ' font-weight="' + (o.weight || 400) + '"' +
    ' text-anchor="' + (o.anchor || 'middle') + '"' +
    (o.mono ? ' font-family="var(--font-mono)"' : '') +
    (o.style ? ' font-style="' + o.style + '"' : '') +
    (o.rotate ? ' transform="rotate(' + o.rotate + ' ' + x + ' ' + y + ')"' : '') +
    (o.op ? ' opacity="' + o.op + '"' : '') +
    '>' + s + '</text>';
}
function line(x1,y1,x2,y2,o){
  o = o || {};
  return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+
    '" stroke="'+(o.c||LINE)+'" stroke-width="'+(o.w||1.5)+
    '" stroke-linecap="round"'+(o.dash?' stroke-dasharray="'+o.dash+'"':'')+
    (o.op?' opacity="'+o.op+'"':'')+(o.marker?' marker-end="url(#'+o.marker+')"':'')+'/>';
}
function rect(x,y,w,h,o){
  o = o || {};
  return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+
    '" rx="'+(o.r||0)+'" fill="'+(o.fill||'none')+
    '" stroke="'+(o.c||'none')+'" stroke-width="'+(o.w||1.5)+
    '"'+(o.op?' opacity="'+o.op+'"':'')+(o.dash?' stroke-dasharray="'+o.dash+'"':'')+'/>';
}
function circ(cx,cy,r,o){
  o = o || {};
  return '<circle cx="'+cx+'" cy="'+cy+'" r="'+r+
    '" fill="'+(o.fill||'none')+'" stroke="'+(o.c||'none')+
    '" stroke-width="'+(o.w||1.5)+'"'+(o.op?' opacity="'+o.op+'"':'')+
    (o.dash?' stroke-dasharray="'+o.dash+'"':'')+'/>';
}
function ell(cx,cy,rx,ry,o){
  o = o || {};
  return '<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+
    '" fill="'+(o.fill||'none')+'" stroke="'+(o.c||'none')+
    '" stroke-width="'+(o.w||1.5)+'"'+(o.op?' opacity="'+o.op+'"':'')+
    (o.rot?' transform="rotate('+o.rot+' '+cx+' '+cy+')"':'')+'/>';
}
function path(d,o){
  o = o || {};
  return '<path d="'+d+'" fill="'+(o.fill||'none')+'" stroke="'+(o.c||'none')+
    '" stroke-width="'+(o.w||1.5)+'" stroke-linecap="round" stroke-linejoin="round"'+
    (o.dash?' stroke-dasharray="'+o.dash+'"':'')+(o.op?' opacity="'+o.op+'"':'')+
    (o.marker?' marker-end="url(#'+o.marker+')"':'')+'/>';
}
function defsArrow(id, color, size){
  size = size || 7;
  return '<defs><marker id="'+id+'" viewBox="0 0 10 10" refX="9" refY="5" ' +
    'markerWidth="'+size+'" markerHeight="'+size+'" orient="auto-start-reverse">' +
    '<path d="M0,0 L10,5 L0,10 z" fill="'+color+'"/></marker></defs>';
}
/* rounded label chip */
function chip(x,y,label,o){
  o = o || {};
  const w = o.w || (String(label).length * (o.size||11) * 0.62 + 16);
  const h = o.h || 20;
  return rect(x-w/2, y-h/2, w, h, {r:h/2, fill:o.fill||SURF2, c:o.c||'none', w:1}) +
    t(x, y + (o.size||11)*0.35, label, {size:o.size||11, fill:o.tc||INK2, weight:o.weight||600, mono:o.mono});
}

/* ============ generic 2-D plot frame ============ */
function plot(cfg){
  /* cfg: w,h, pad, xlab, ylab, xmin,xmax, ymin,ymax, xticks[], yticks[],
          series:[{pts:[[x,y]..], c, w, dash, fillTo}], notes:[] */
  const w = cfg.w || 460, h = cfg.h || 300;
  const p = Object.assign({l:52, r:18, t:18, b:44}, cfg.pad||{});
  const X0 = p.l, Y0 = h - p.b, X1 = w - p.r, Y1 = p.t;
  const xs = x => X0 + (x - cfg.xmin) / (cfg.xmax - cfg.xmin) * (X1 - X0);
  const ys = y => Y0 - (y - cfg.ymin) / (cfg.ymax - cfg.ymin) * (Y0 - Y1);
  let s = '';

  // grid
  if (cfg.grid !== false){
    (cfg.xticks||[]).forEach(function(tk){
      const v = Array.isArray(tk) ? tk[0] : tk;
      s += line(xs(v), Y0, xs(v), Y1, {c:LINE, w:1, op:.25});
    });
    (cfg.yticks||[]).forEach(function(tk){
      const v = Array.isArray(tk) ? tk[0] : tk;
      s += line(X0, ys(v), X1, ys(v), {c:LINE, w:1, op:.25});
    });
  }
  // shaded regions
  (cfg.bands||[]).forEach(function(b){
    s += rect(xs(b.x0), ys(b.y1), xs(b.x1)-xs(b.x0), ys(b.y0)-ys(b.y1),
      {fill:b.c, op:b.op==null?.13:b.op, r:2});
  });
  // axes
  s += line(X0, Y0, X1, Y0, {c:INK3, w:1.6});
  s += line(X0, Y0, X0, Y1, {c:INK3, w:1.6});
  // ticks + labels
  (cfg.xticks||[]).forEach(function(tk){
    const v = Array.isArray(tk)?tk[0]:tk, lb = Array.isArray(tk)?tk[1]:String(tk);
    s += line(xs(v), Y0, xs(v), Y0+4, {c:INK3, w:1.4});
    if (lb !== '') s += t(xs(v), Y0+16, lb, {size:10, fill:INK3, mono:true});
  });
  (cfg.yticks||[]).forEach(function(tk){
    const v = Array.isArray(tk)?tk[0]:tk, lb = Array.isArray(tk)?tk[1]:String(tk);
    s += line(X0-4, ys(v), X0, ys(v), {c:INK3, w:1.4});
    if (lb !== '') s += t(X0-8, ys(v)+3.5, lb, {size:10, fill:INK3, anchor:'end', mono:true});
  });
  // series
  (cfg.series||[]).forEach(function(se){
    if (!se.pts || !se.pts.length) return;
    const d = se.pts.map(function(pt,i){ return (i?'L':'M') + xs(pt[0]).toFixed(2) + ' ' + ys(pt[1]).toFixed(2); }).join(' ');
    if (se.fillTo != null){
      const fd = d + ' L' + xs(se.pts[se.pts.length-1][0]).toFixed(2) + ' ' + ys(se.fillTo).toFixed(2) +
                 ' L' + xs(se.pts[0][0]).toFixed(2) + ' ' + ys(se.fillTo).toFixed(2) + ' Z';
      s += path(fd, {fill:se.c, op:.13});
    }
    s += path(d, {c:se.c || A, w:se.w || 2.4, dash:se.dash});
    (se.dots||[]).forEach(function(pt){
      s += circ(xs(pt[0]), ys(pt[1]), se.dotR||3.5, {fill:se.c||A});
    });
    if (se.label){
      const lp = se.labelAt || se.pts[se.pts.length-1];
      s += t(xs(lp[0]) + (se.dx||6), ys(lp[1]) + (se.dy||-6), se.label,
        {size:10.5, fill:se.c||A, weight:700, anchor:se.labelAnchor||'start'});
    }
  });
  // free notes in data space
  (cfg.notes||[]).forEach(function(n){
    if (n.type === 'line') s += line(xs(n.x0), ys(n.y0), xs(n.x1), ys(n.y1), {c:n.c||INK3, w:n.w||1.3, dash:n.dash||'4 3'});
    else if (n.type === 'dot') s += circ(xs(n.x), ys(n.y), n.r||4, {fill:n.c||A, c:SURF, w:1.5});
    else if (n.type === 'chip') s += chip(xs(n.x), ys(n.y), n.text, {fill:n.fill, tc:n.c, size:n.size});
    else s += t(xs(n.x), ys(n.y), n.text, {size:n.size||10.5, fill:n.c||INK3, anchor:n.anchor||'middle', weight:n.weight||600});
  });
  // axis titles
  if (cfg.xlab) s += t((X0+X1)/2, h - 6, cfg.xlab, {size:11.5, fill:INK2, weight:600});
  if (cfg.ylab) s += t(13, (Y0+Y1)/2, cfg.ylab, {size:11.5, fill:INK2, weight:600, rotate:-90});
  return { body:s, xs:xs, ys:ys, w:w, h:h, X0:X0, X1:X1, Y0:Y0, Y1:Y1 };
}

function samples(f, a, b, n){
  n = n || 100; const out = [];
  for (let i = 0; i <= n; i++){ const x = a + (b-a)*i/n; out.push([x, f(x)]); }
  return out;
}

V.h = { svg, t, line, rect, circ, ell, path, defsArrow, chip, plot, samples,
        A, VI, AM, RO, GR, BL, INK, INK2, INK3, LINE, SURF, SURF2 };

/* ==================================================================
   CH 1 — measurement, matter
   ================================================================== */

V.reg('matterClass', function(){
  const W = 640, H = 300;
  let s = defsArrow('mcA', LINE);
  function box(x,y,w,h,label,sub,color){
    return rect(x, y, w, h, {r:9, fill:color?color:SURF2, c:color?'none':LINE, w:1.4, op:color?.85:1}) +
      t(x+w/2, y+(sub?h/2-2:h/2+4), label, {size:12, weight:700, fill:INK}) +
      (sub ? t(x+w/2, y+h/2+13, sub, {size:9.5, fill:INK3, style:'italic'}) : '');
  }
  s += box(250, 8, 140, 40, 'MATTER', 'anything with mass');
  s += line(320, 48, 320, 66, {c:LINE, w:1.6});
  s += line(150, 66, 490, 66, {c:LINE, w:1.6});
  s += line(150, 66, 150, 82, {c:LINE, w:1.6, marker:'mcA'});
  s += line(490, 66, 490, 82, {c:LINE, w:1.6, marker:'mcA'});
  s += box(75, 84, 150, 40, 'PURE SUBSTANCE', 'fixed composition', 'var(--accent-soft)');
  s += box(415, 84, 150, 40, 'MIXTURE', 'variable composition', 'var(--amber-soft)');

  // pure -> element / compound
  s += line(150, 124, 150, 142, {c:LINE, w:1.6});
  s += line(80, 142, 220, 142, {c:LINE, w:1.6});
  s += line(80, 142, 80, 158, {c:LINE, w:1.6, marker:'mcA'});
  s += line(220, 142, 220, 158, {c:LINE, w:1.6, marker:'mcA'});
  s += box(20, 160, 120, 46, 'Element', 'one kind of atom', 'var(--green-soft)');
  s += box(162, 160, 120, 46, 'Compound', 'atoms chemically bonded', 'var(--green-soft)');

  // mixture -> homo / hetero
  s += line(490, 124, 490, 142, {c:LINE, w:1.6});
  s += line(420, 142, 560, 142, {c:LINE, w:1.6});
  s += line(420, 142, 420, 158, {c:LINE, w:1.6, marker:'mcA'});
  s += line(560, 142, 560, 158, {c:LINE, w:1.6, marker:'mcA'});
  s += box(360, 160, 120, 46, 'Homogeneous', 'uniform (solution)', 'var(--blue-soft)');
  s += box(500, 160, 120, 46, 'Heterogeneous', 'visibly different parts', 'var(--blue-soft)');

  // examples row
  const ex = [[80,'Cu, O₂, Fe'],[222,'H₂O, NaCl'],[420,'salt water, air'],[560,'sand + water']];
  ex.forEach(function(e){
    s += t(e[0], 226, 'e.g.', {size:9, fill:INK3, style:'italic'});
    s += t(e[0], 240, e[1], {size:10, fill:INK2, mono:true});
  });

  // separation notes
  s += t(320, 274, 'Mixtures separate by PHYSICAL means (filtering, distilling).', {size:10.5, fill:INK3});
  s += t(320, 289, 'Compounds separate only by CHEMICAL reaction.', {size:10.5, fill:INK3});
  return svg(W, H, s);
});

V.reg('sigfigs', function(){
  const W = 560, H = 210;
  let s = '';
  // ruler A: marks every 1 cm
  function ruler(y, step, label, reading, note, color){
    const x0 = 60, x1 = 460, len = x1 - x0;
    let r = rect(x0, y, len, 26, {r:4, fill:SURF2, c:LINE, w:1.3});
    const n = Math.round(10 / step);
    for (let i = 0; i <= n; i++){
      const x = x0 + len * (i * step / 10);
      const major = (i * step) % 1 === 0 || step >= 1;
      r += line(x, y, x, y + (major ? 12 : 7), {c:INK3, w:major?1.4:1});
      if (major) r += t(x, y + 23, String(Math.round(i*step)), {size:8.5, fill:INK3, mono:true});
    }
    // object edge
    const ex = x0 + len * 0.673;
    r += rect(x0, y - 22, ex - x0, 18, {r:3, fill:color, op:.55});
    r += line(ex, y - 24, ex, y + 30, {c:RO, w:2, dash:'3 2'});
    r += t(60, y - 30, label, {size:11, fill:INK2, weight:700, anchor:'start'});
    r += t(472, y + 12, reading, {size:13, fill:color, weight:700, anchor:'start', mono:true});
    r += t(472, y + 26, note, {size:9, fill:INK3, anchor:'start'});
    return r;
  }
  s += ruler(52, 1, 'Ruler marked every 1 cm', '6.7 cm', '2 sig figs', A);
  s += ruler(155, 0.5, 'Ruler marked every 0.5 cm', '6.73 cm', '3 sig figs', VI);
  s += t(280, 200, 'Read all certain digits, then estimate ONE uncertain digit.',
    {size:11, fill:INK3, style:'italic'});
  return svg(W, H, s);
});

V.reg('accuracyPrecision', function(){
  const W = 560, H = 190;
  let s = '';
  const sets = [
    { cx:85,  label:'Accurate + precise',  pts:[[0,0],[4,-3],[-3,4],[2,3]],           c:GR },
    { cx:245, label:'Precise, not accurate',pts:[[24,-20],[28,-16],[21,-15],[26,-22]], c:AM },
    { cx:405, label:'Neither',              pts:[[25,10],[-20,22],[8,-26],[-24,-12]],  c:RO }
  ];
  sets.forEach(function(S){
    const cy = 78;
    [42,30,18,7].forEach(function(r,i){
      s += circ(S.cx, cy, r, {fill: i%2 ? SURF : SURF2, c:LINE, w:1});
    });
    s += circ(S.cx, cy, 7, {fill:'var(--rose-soft)', c:RO, w:1.2});
    S.pts.forEach(function(p){
      s += circ(S.cx + p[0], cy + p[1], 5, {fill:S.c, c:SURF, w:1.5});
    });
    s += t(S.cx, 142, S.label, {size:11, fill:INK2, weight:700});
  });
  s += t(85, 160, 'close to truth,', {size:9.5, fill:INK3});
  s += t(85, 172, 'close to each other', {size:9.5, fill:INK3});
  s += t(245, 160, 'clustered but', {size:9.5, fill:INK3});
  s += t(245, 172, 'systematically off', {size:9.5, fill:INK3});
  s += t(405, 160, 'scattered', {size:9.5, fill:INK3});
  s += t(405, 172, 'and off-target', {size:9.5, fill:INK3});
  s += t(490, 78, 'bullseye =', {size:9.5, fill:INK3, anchor:'start'});
  s += t(490, 90, 'true value', {size:9.5, fill:RO, anchor:'start', weight:700});
  return svg(W, H, s);
});

V.reg('dimAnalysis', function(o){
  o = o || {};
  const start = o.start || '2.50 in';
  const chain = o.chain || [
    { top:'2.54 cm', bot:'1 in',  cancel:'in' },
    { top:'1 m',     bot:'100 cm',cancel:'cm' }
  ];
  const result = o.result || '0.0635 m';
  const W = 90 + chain.length * 130 + 130, H = 150;
  let s = defsArrow('daA', A);
  // start box
  s += rect(16, 52, 78, 42, {r:8, fill:'var(--accent-soft)'});
  s += t(55, 78, start, {size:13, weight:700, fill:'var(--accent-ink)', mono:true});
  s += t(55, 110, 'given', {size:9, fill:INK3, style:'italic'});

  let x = 104;
  chain.forEach(function(c, i){
    s += t(x + 8, 78, '×', {size:15, fill:INK3, anchor:'middle'});
    const bx = x + 22;
    s += rect(bx, 44, 108, 58, {r:8, fill:SURF, c:A, w:1.5, dash:'0'});
    s += t(bx+54, 63, c.top, {size:12, weight:700, fill:INK, mono:true});
    s += line(bx+10, 72, bx+98, 72, {c:INK2, w:1.4});
    s += t(bx+54, 90, c.bot, {size:12, weight:700, fill:INK, mono:true});
    s += t(bx+54, 118, 'conversion factor', {size:8.5, fill:INK3, style:'italic'});
    // cancellation slashes
    s += t(bx+54, 34, 'cancels ' + c.cancel, {size:9, fill:RO, weight:700});
    x = bx + 108 + 8;
  });
  s += t(x + 12, 78, '=', {size:15, fill:INK3});
  s += rect(x + 26, 52, 96, 42, {r:8, fill:'var(--green-soft)'});
  s += t(x + 74, 78, result, {size:13, weight:700, fill:GR, mono:true});
  s += t(x + 74, 110, 'answer', {size:9, fill:INK3, style:'italic'});
  s += t(W/2, 20, 'Set each factor so the unit you want to LOSE is on the bottom.',
    {size:11, fill:INK3, style:'italic'});
  return svg(W, H, s);
});

/* ==================================================================
   CH 2 — atoms, ions, nomenclature
   ================================================================== */

V.reg('atomStructure', function(){
  const W = 520, H = 300;
  let s = defsArrow('asA', INK3);
  const cx = 180, cy = 150;
  // shells
  s += circ(cx, cy, 62, {c:LINE, w:1.3, dash:'3 4'});
  s += circ(cx, cy, 105, {c:LINE, w:1.3, dash:'3 4'});
  // nucleus
  s += circ(cx, cy, 30, {fill:'var(--rose-soft)', c:RO, w:1.5});
  const nuc = [[-9,-7,'p',RO],[6,-9,'n',INK3],[-3,6,'p',RO],[11,5,'n',INK3],[-13,3,'n',INK3],[3,-2,'p',RO]];
  nuc.forEach(function(n){
    s += circ(cx+n[0], cy+n[1], 7.5, {fill: n[2]==='p'?RO:INK3, op:.9});
    s += t(cx+n[0], cy+n[1]+3, n[2], {size:8, fill:SURF, weight:800});
  });
  // electrons
  [[0,-62],[54,-31],[54,31],[0,62],[-54,31],[-54,-31]].slice(0,2).forEach(function(p){
    s += circ(cx+p[0], cy+p[1], 6, {fill:A});
    s += t(cx+p[0], cy+p[1]+2.6, '−', {size:9, fill:SURF, weight:800});
  });
  [[0,-105],[91,-52],[91,52],[0,105],[-91,52],[-91,-52]].forEach(function(p){
    s += circ(cx+p[0], cy+p[1], 6, {fill:A});
    s += t(cx+p[0], cy+p[1]+2.6, '−', {size:9, fill:SURF, weight:800});
  });

  // callouts
  function callout(x1,y1,x2,y2,label,val,color){
    return line(x1,y1,x2,y2,{c:color,w:1.4,dash:'3 3'}) +
      t(x2+6, y2-3, label, {size:11, fill:color, weight:700, anchor:'start'}) +
      t(x2+6, y2+11, val, {size:9.5, fill:INK3, anchor:'start'});
  }
  s += callout(cx+22, cy-20, 350, 62, 'Proton  p⁺', 'charge +1 · mass 1 amu · sets identity', RO);
  s += callout(cx+24, cy+12, 350, 118, 'Neutron  n⁰', 'charge 0 · mass 1 amu · sets isotope', INK3);
  s += callout(cx+91, cy-52, 350, 178, 'Electron  e⁻', 'charge −1 · mass ≈ 1/1836 amu', A);
  s += t(350, 226, 'Nearly all MASS is in the nucleus.', {size:10, fill:INK2, anchor:'start', weight:600});
  s += t(350, 240, 'Nearly all VOLUME is electron cloud.', {size:10, fill:INK2, anchor:'start', weight:600});
  s += t(cx, 285, 'Neutral atom: # protons = # electrons', {size:10.5, fill:INK3, style:'italic'});
  return svg(W, H, s);
});

V.reg('isotopeNotation', function(){
  const W = 520, H = 230;
  let s = defsArrow('inA', A);
  // big symbol
  s += t(150, 118, 'Cl', {size:64, fill:INK, weight:700, anchor:'start'});
  s += t(138, 82, '37', {size:26, fill:VI, weight:700, anchor:'end', mono:true});
  s += t(138, 122, '17', {size:26, fill:A, weight:700, anchor:'end', mono:true});

  s += line(120, 74, 60, 46, {c:VI, w:1.5, marker:'inA'});
  s += t(56, 40, 'Mass number A', {size:11.5, fill:VI, weight:700, anchor:'end'});
  s += t(56, 54, '= protons + neutrons', {size:9.5, fill:INK3, anchor:'end'});

  s += line(120, 130, 60, 168, {c:A, w:1.5, marker:'inA'});
  s += t(56, 168, 'Atomic number Z', {size:11.5, fill:A, weight:700, anchor:'end'});
  s += t(56, 182, '= protons (element identity)', {size:9.5, fill:INK3, anchor:'end'});

  // math panel
  s += rect(268, 40, 232, 152, {r:12, fill:SURF2, c:LINE, w:1.2});
  const rows = [
    ['protons', '= Z', '= 17', A],
    ['electrons (neutral)', '= Z', '= 17', A],
    ['neutrons', '= A − Z', '= 37 − 17 = 20', VI],
    ['name', '', 'chlorine-37', INK2]
  ];
  rows.forEach(function(r, i){
    const y = 68 + i * 32;
    s += t(284, y, r[0], {size:10.5, fill:INK3, anchor:'start'});
    s += t(392, y, r[1], {size:10.5, fill:INK3, anchor:'middle', mono:true});
    s += t(486, y, r[2], {size:11.5, fill:r[3], anchor:'end', weight:700, mono:true});
  });
  s += t(260, 214, 'Isotopes = same Z, different A. Chemistry is identical; mass is not.',
    {size:10.5, fill:INK3, style:'italic'});
  return svg(W, H, s);
});

V.reg('ionFormation', function(){
  const W = 560, H = 210;
  let s = defsArrow('ifA', INK3);
  function atom(cx, cy, sym, shells, charge, color, label){
    let r = '';
    shells.forEach(function(n, i){
      const rad = 22 + i*16;
      r += circ(cx, cy, rad, {c:LINE, w:1, dash:'2 3'});
      for (let k = 0; k < n; k++){
        const ang = -90 + k * 360 / Math.max(n, 1);
        const ex = cx + rad * Math.cos(ang*Math.PI/180);
        const ey = cy + rad * Math.sin(ang*Math.PI/180);
        r += circ(ex, ey, 4, {fill: i === shells.length-1 ? color : INK3});
      }
    });
    r += circ(cx, cy, 15, {fill:SURF, c:INK3, w:1.3});
    r += t(cx, cy+4, sym, {size:12, fill:INK, weight:700});
    if (charge) r += t(cx+42, cy-42, charge, {size:15, fill:color, weight:800, mono:true});
    r += t(cx, cy+72, label, {size:10.5, fill:INK2, weight:600});
    return r;
  }
  s += atom(78, 82, 'Na', [2,8,1], '', A, 'Na  ·  11 e⁻');
  s += line(140, 82, 196, 82, {c:INK3, w:1.6, marker:'ifA'});
  s += t(168, 70, 'loses 1 e⁻', {size:10, fill:RO, weight:700});
  s += atom(250, 82, 'Na', [2,8], '+', RO, 'Na⁺  ·  10 e⁻');
  s += t(250, 172, 'now matches Ne', {size:9.5, fill:INK3, style:'italic'});

  s += line(310, 82, 344, 82, {c:LINE, w:1, dash:'3 3'});
  s += atom(410, 82, 'Cl', [2,8,7], '', A, 'Cl  ·  17 e⁻');
  s += line(462, 82, 496, 82, {c:INK3, w:1.6, marker:'ifA'});
  s += t(479, 70, 'gains 1 e⁻', {size:10, fill:GR, weight:700});
  s += t(524, 86, 'Cl⁻', {size:15, fill:GR, weight:800, mono:true});
  s += t(524, 102, '18 e⁻', {size:9.5, fill:INK3});
  s += t(280, 196, 'Atoms gain or lose electrons to reach a noble-gas electron count. Protons never change.',
    {size:10.5, fill:INK3, style:'italic'});
  return svg(W, H, s);
});

V.reg('ionicNaming', function(){
  const W = 600, H = 250;
  let s = defsArrow('nmA', A);
  s += rect(16, 16, 568, 40, {r:9, fill:'var(--accent-soft)'});
  s += t(300, 41, 'Is the first element a METAL?', {size:13, weight:700, fill:'var(--accent-ink)'});
  s += line(160, 56, 160, 76, {c:A, w:1.5, marker:'nmA'});
  s += line(440, 56, 440, 76, {c:A, w:1.5, marker:'nmA'});
  s += t(120, 72, 'YES → ionic', {size:10, fill:GR, weight:700, anchor:'end'});
  s += t(482, 72, 'NO → molecular', {size:10, fill:VI, weight:700, anchor:'start'});

  // ionic branch
  s += rect(20, 80, 280, 150, {r:10, fill:SURF, c:GR, w:1.4});
  s += t(160, 100, 'IONIC  (metal + nonmetal)', {size:11, weight:700, fill:GR});
  const ionicSteps = [
    'Cation name unchanged',
    'Variable-charge metal? add (Roman numeral)',
    'Monatomic anion → root + “-ide”',
    'Polyatomic anion → memorized name'
  ];
  ionicSteps.forEach(function(x, i){
    s += t(34, 122 + i*20, (i+1) + '.', {size:10, fill:GR, weight:700, anchor:'start', mono:true});
    s += t(50, 122 + i*20, x, {size:10, fill:INK2, anchor:'start'});
  });
  s += t(160, 216, 'FeCl₃ → iron(III) chloride', {size:10.5, fill:INK, weight:700, mono:true});

  // molecular branch
  s += rect(320, 80, 264, 150, {r:10, fill:SURF, c:VI, w:1.4});
  s += t(452, 100, 'MOLECULAR  (2 nonmetals)', {size:11, weight:700, fill:VI});
  const molSteps = [
    'Greek prefix on BOTH elements',
    'Drop “mono-” on the first element only',
    'Second element root + “-ide”',
    'Vowel clash: mono-oxide → monoxide'
  ];
  molSteps.forEach(function(x, i){
    s += t(334, 122 + i*20, (i+1) + '.', {size:10, fill:VI, weight:700, anchor:'start', mono:true});
    s += t(350, 122 + i*20, x, {size:10, fill:INK2, anchor:'start'});
  });
  s += t(452, 216, 'N₂O₄ → dinitrogen tetroxide', {size:10.5, fill:INK, weight:700, mono:true});
  return svg(W, H, s);
});

/* ==================================================================
   CH 3 — the mole, stoichiometry
   ================================================================== */

V.reg('moleMap', function(){
  const W = 620, H = 320;
  let s = defsArrow('mmA', A) + defsArrow('mmB', VI);
  function node(x, y, w, h, title, sub, fill, c){
    return rect(x-w/2, y-h/2, w, h, {r:11, fill:fill, c:c, w:1.6}) +
      t(x, y - 2, title, {size:13, weight:700, fill:INK}) +
      t(x, y + 14, sub, {size:9, fill:INK3, style:'italic'});
  }
  const cx = 310, cy = 160;
  s += node(cx, cy, 130, 56, 'MOLES', 'the hub', 'var(--accent-soft)', A);
  s += node(90,  cy, 140, 56, 'GRAMS', 'what you weigh', SURF, LINE);
  s += node(530, cy, 150, 56, 'PARTICLES', 'atoms / molecules', SURF, LINE);
  s += node(cx, 52,  150, 52, 'LITERS of gas', 'at STP', SURF, LINE);
  s += node(cx, 272, 160, 52, 'LITERS of solution', 'molarity', SURF, LINE);

  function conn(x1,y1,x2,y2,lab1,lab2,color){
    let r = line(x1,y1,x2,y2,{c:color,w:1.8});
    const mx = (x1+x2)/2, my = (y1+y2)/2;
    const horiz = Math.abs(x2-x1) > Math.abs(y2-y1);
    r += rect(mx - 52, my - (horiz?26:16), 104, horiz?24:32, {r:6, fill:SURF, c:color, w:1.1});
    r += t(mx, my - (horiz?10:1), lab1, {size:9.5, fill:color, weight:700, mono:true});
    if (lab2) r += t(mx, my + (horiz?0:12), lab2, {size:8.5, fill:INK3});
    return r;
  }
  s += conn(160, cy, 245, cy, '÷ molar mass', '', A);
  s += conn(375, cy, 455, cy, '× 6.022×10²³', '', A);
  s += conn(cx, 78, cx, 132, '× 22.4 L/mol', '', VI);
  s += conn(cx, 188, cx, 246, '÷ molarity', '', VI);

  s += t(90, cy + 46, '← × molar mass', {size:9, fill:INK3});
  s += t(530, cy + 46, '÷ 6.022×10²³ →', {size:9, fill:INK3});

  s += t(310, 306, 'Every stoichiometry problem walks THROUGH moles. There is no shortcut around the hub.',
    {size:10.5, fill:INK3, style:'italic'});
  return svg(W, H, s);
});

V.reg('stoichRoadmap', function(){
  const W = 640, H = 170;
  let s = defsArrow('srA', A);
  const steps = [
    { lab:'grams A',  sub:'given',            fill:'var(--accent-soft)' },
    { lab:'mol A',    sub:'÷ molar mass A',   fill:SURF },
    { lab:'mol B',    sub:'× mole ratio',     fill:'var(--violet-soft)' },
    { lab:'grams B',  sub:'× molar mass B',   fill:'var(--green-soft)' }
  ];
  const w = 118, gap = 52;
  steps.forEach(function(st, i){
    const x = 26 + i * (w + gap);
    s += rect(x, 52, w, 54, {r:11, fill:st.fill, c: i===2?VI:LINE, w:i===2?1.8:1.2});
    s += t(x + w/2, 76, st.lab, {size:13, weight:700, fill:INK, mono:true});
    s += t(x + w/2, 94, st.sub, {size:9, fill:INK3});
    if (i < steps.length - 1){
      s += line(x + w + 8, 79, x + w + gap - 10, 79, {c:A, w:2, marker:'srA'});
    }
  });
  s += t(320, 30, 'The universal stoichiometry road', {size:13, weight:700, fill:INK});
  s += rect(232, 118, 176, 24, {r:6, fill:'var(--violet-soft)'});
  s += t(320, 134, 'coefficients from the BALANCED equation', {size:9.5, fill:VI, weight:700});
  s += t(320, 158, 'You can enter or leave this road at any box — the middle step never changes.',
    {size:10, fill:INK3, style:'italic'});
  return svg(W, H, s);
});

V.reg('limitingReactant', function(){
  const W = 580, H = 290;
  let s = '';
  s += t(290, 20, 'Recipe:  2 slices of bread + 1 patty  ⟶  1 burger', {size:12, weight:700, fill:INK});
  // available
  s += t(30, 52, 'You have:', {size:11, fill:INK3, weight:600, anchor:'start'});
  function bread(x, y, faded){
    return path('M'+x+' '+(y+14)+' q0 -14 14 -14 h20 q14 0 14 14 v10 q0 4 -4 4 h-40 q-4 0 -4 -4 z',
      {fill:'var(--amber-soft)', c:AM, w:1.4, op:faded?.28:1});
  }
  function patty(x, y, faded){
    return ell(x+24, y+14, 24, 11, {fill:'var(--rose-soft)', c:RO, w:1.4, op:faded?.28:1});
  }
  for (let i = 0; i < 6; i++) s += bread(30 + i*56, 66, false);
  for (let i = 0; i < 4; i++) s += patty(30 + i*56, 112, false);
  s += t(370, 84, '6 slices bread', {size:11, fill:AM, weight:700, anchor:'start'});
  s += t(370, 130, '4 patties', {size:11, fill:RO, weight:700, anchor:'start'});

  // math
  s += rect(24, 156, 260, 78, {r:10, fill:SURF2, c:LINE, w:1.2});
  s += t(154, 176, 'How many burgers can each make?', {size:10.5, fill:INK2, weight:600});
  s += t(40, 198, '6 bread × (1 burger / 2 bread) = 3 burgers', {size:10.5, fill:AM, weight:700, anchor:'start', mono:true});
  s += t(40, 220, '4 patty × (1 burger / 1 patty) = 4 burgers', {size:10.5, fill:RO, weight:700, anchor:'start', mono:true});

  s += rect(300, 156, 258, 78, {r:10, fill:'var(--green-soft)'});
  s += t(429, 178, 'SMALLEST answer wins → 3 burgers', {size:11, fill:GR, weight:700});
  s += t(429, 198, 'Bread is the LIMITING reactant', {size:10.5, fill:INK2, weight:600});
  s += t(429, 216, 'Patties are in EXCESS (1 left over)', {size:10.5, fill:INK3});

  s += t(290, 258, 'Convert each reactant to product independently. Whichever gives LESS product runs out first.',
    {size:10.5, fill:INK3, style:'italic'});
  s += t(290, 276, 'Never compare raw grams or raw moles — always compare the PRODUCT each could make.',
    {size:10.5, fill:RO, weight:600});
  return svg(W, H, s);
});

V.reg('empiricalMolecular', function(){
  const W = 560, H = 210;
  let s = defsArrow('emA', A);
  const boxes = [
    { x:20,  lab:'% composition', sub:'or masses' },
    { x:160, lab:'grams of each', sub:'assume 100 g' },
    { x:300, lab:'moles of each', sub:'÷ molar mass' },
    { x:440, lab:'whole-# ratio', sub:'÷ smallest' }
  ];
  boxes.forEach(function(b, i){
    s += rect(b.x, 60, 104, 50, {r:10, fill: i===3?'var(--green-soft)':SURF2, c:LINE, w:1.2});
    s += t(b.x+52, 82, b.lab, {size:11, weight:700, fill:INK});
    s += t(b.x+52, 98, b.sub, {size:9, fill:INK3, style:'italic'});
    if (i < 3) s += line(b.x+108, 85, b.x+134, 85, {c:A, w:1.8, marker:'emA'});
  });
  s += t(492, 128, 'EMPIRICAL', {size:11, fill:GR, weight:800});
  s += t(492, 142, 'formula', {size:10, fill:INK3});

  s += rect(150, 152, 260, 44, {r:10, fill:'var(--violet-soft)'});
  s += t(280, 170, 'n = molar mass ÷ empirical mass', {size:11.5, fill:VI, weight:700, mono:true});
  s += t(280, 187, 'multiply subscripts by n → MOLECULAR formula', {size:9.5, fill:INK3});
  s += t(280, 30, 'Empirical gives the simplest ratio. Molecular gives the real count.',
    {size:11, fill:INK2, weight:600});
  s += t(280, 46, 'CH₂O (empirical, 30 g/mol)  →  C₆H₁₂O₆ (molecular, 180 g/mol),  n = 6',
    {size:10, fill:INK3, mono:true});
  return svg(W, H, s);
});

window.VIS_REG = REG;
window.V = V;
})();

/* ==================================================================
   Part 2 — chapters 4-8
   ================================================================== */
(function(){
'use strict';
const V = window.V, h = V.h;
const { svg, t, line, rect, circ, ell, path, defsArrow, chip, plot, samples } = h;
const A=h.A, VI=h.VI, AM=h.AM, RO=h.RO, GR=h.GR, BL=h.BL,
      INK=h.INK, INK2=h.INK2, INK3=h.INK3, LINE=h.LINE, SURF=h.SURF, SURF2=h.SURF2;

/* ---------------- CH 4 solutions ---------------- */

V.reg('electrolytes', function(){
  const W = 600, H = 240;
  let s = '';
  const kinds = [
    { x:20,  title:'STRONG electrolyte', sub:'NaCl — 100% ions', ions:14, mol:0, c:A },
    { x:210, title:'WEAK electrolyte',   sub:'CH₃COOH — few ions', ions:3, mol:11, c:AM },
    { x:400, title:'NONelectrolyte',     sub:'C₆H₁₂O₆ — no ions', ions:0, mol:14, c:INK3 }
  ];
  kinds.forEach(function(k, ki){
    const bw = 170, bh = 128, bx = k.x, by = 52;
    s += path('M'+bx+' '+by+' v'+bh+' q0 10 10 10 h'+(bw-20)+' q10 0 10 -10 v-'+bh,
      {c:LINE, w:2, fill:'var(--blue-soft)', op:.5});
    s += t(bx + bw/2, 34, k.title, {size:11.5, weight:700, fill:k.c});
    s += t(bx + bw/2, 47, k.sub, {size:9, fill:INK3, mono:true});
    const rnd = U_rand(ki + 7);
    for (let i = 0; i < k.ions; i++){
      const px = bx + 16 + rnd()*(bw-32), py = by + 14 + rnd()*(bh-24);
      const pos = i % 2 === 0;
      s += circ(px, py, 6.5, {fill: pos ? 'var(--rose-soft)' : 'var(--accent-soft)', c: pos?RO:A, w:1.3});
      s += t(px, py+3, pos ? '+' : '−', {size:9, fill:pos?RO:A, weight:800});
    }
    for (let i = 0; i < k.mol; i++){
      const px = bx + 16 + rnd()*(bw-32), py = by + 14 + rnd()*(bh-24);
      s += ell(px, py, 9, 6, {fill:SURF2, c:INK3, w:1.2, op:.9});
    }
    // bulb
    const lx = bx + bw/2;
    s += circ(lx, 208, 11, {fill: k.ions>8 ? 'var(--amber)' : (k.ions>0 ? 'var(--amber-soft)' : SURF2),
      c: k.ions>0?AM:LINE, w:1.4, op: k.ions>8?1:(k.ions>0?1:.7)});
    if (k.ions>8) for (let r=0;r<8;r++){
      const ang=r*45*Math.PI/180;
      s += line(lx+13*Math.cos(ang), 208+13*Math.sin(ang), lx+18*Math.cos(ang), 208+18*Math.sin(ang), {c:AM,w:1.6});
    }
    s += t(lx, 232, k.ions>8?'bright':(k.ions>0?'dim':'dark'), {size:9.5, fill:INK3, weight:600});
  });
  return svg(W, H, s);
  function U_rand(seed){ let a=seed*9301; return function(){ a=(a*9301+49297)%233280; return a/233280; }; }
});

V.reg('dissolution', function(){
  const W = 480, H = 230;
  let s = defsArrow('dsA', A);
  // crystal
  s += t(80, 26, 'Ionic crystal', {size:11, fill:INK2, weight:700});
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++){
    const x = 46 + c*24, y = 44 + r*24, pos = (r+c)%2===0;
    s += rect(x, y, 22, 22, {r:4, fill: pos?'var(--rose-soft)':'var(--accent-soft)', c: pos?RO:A, w:1.2});
    s += t(x+11, y+15, pos?'Na⁺':'Cl⁻', {size:8.5, fill: pos?RO:A, weight:700});
  }
  s += line(130, 80, 172, 80, {c:A, w:2, marker:'dsA'});
  s += t(151, 68, 'H₂O', {size:10, fill:A, weight:700});

  // hydrated ions
  function hydrated(cx, cy, lab, pos){
    let r = circ(cx, cy, 13, {fill: pos?'var(--rose-soft)':'var(--accent-soft)', c: pos?RO:A, w:1.5});
    r += t(cx, cy+4, lab, {size:10, fill: pos?RO:A, weight:800});
    for (let i = 0; i < 6; i++){
      const ang = i*60*Math.PI/180;
      const wx = cx + 26*Math.cos(ang), wy = cy + 26*Math.sin(ang);
      // water molecule: O toward ion if cation, H toward ion if anion
      r += circ(wx, wy, 6, {fill:'var(--blue-soft)', c:BL, w:1});
      r += t(wx, wy+2.6, pos?'O':'H', {size:7.5, fill:BL, weight:700});
      r += line(cx + 14*Math.cos(ang), cy + 14*Math.sin(ang), wx - 6*Math.cos(ang), wy - 6*Math.sin(ang),
        {c:BL, w:1, dash:'2 2'});
    }
    return r;
  }
  s += hydrated(258, 82, 'Na⁺', true);
  s += hydrated(390, 82, 'Cl⁻', false);
  s += t(324, 26, 'Hydrated (dissociated) ions', {size:11, fill:INK2, weight:700});

  s += rect(24, 156, 432, 58, {r:10, fill:SURF2, c:LINE, w:1.2});
  s += t(240, 176, 'Water’s NEGATIVE oxygen end surrounds cations.', {size:10.5, fill:RO, weight:600});
  s += t(240, 194, 'Water’s POSITIVE hydrogen ends surround anions.', {size:10.5, fill:A, weight:600});
  s += t(240, 209, '“Like dissolves like” — polar solvent pulls a polar/ionic solute apart.', {size:9.5, fill:INK3, style:'italic'});
  return svg(W, H, s);
});

V.reg('netIonic', function(){
  const W = 620, H = 250;
  let s = '';
  function row(y, label, eqHtml, note, color){
    let r = t(20, y, label, {size:10, fill:color, weight:800, anchor:'start'});
    r += t(20, y+20, eqHtml, {size:12.5, fill:INK, anchor:'start', mono:true});
    if (note) r += t(20, y+38, note, {size:9.5, fill:INK3, anchor:'start', style:'italic'});
    return r;
  }
  s += row(26,  'MOLECULAR (formula) EQUATION', 'AgNO₃(aq) + NaCl(aq) → AgCl(s) + NaNO₃(aq)',
    'everything written as neutral compounds', A);
  s += row(96,  'COMPLETE IONIC EQUATION',
    'Ag⁺ + NO₃⁻ + Na⁺ + Cl⁻ → AgCl(s) + Na⁺ + NO₃⁻',
    'split every strong electrolyte (aq) into ions — solids stay whole', VI);
  s += row(178, 'NET IONIC EQUATION', 'Ag⁺(aq) + Cl⁻(aq) → AgCl(s)',
    'cancel spectator ions that appear unchanged on both sides', GR);

  // strike-through spectators
  s += line(150, 129, 205, 129, {c:RO, w:2});
  s += line(228, 129, 268, 129, {c:RO, w:2});
  s += line(370, 129, 410, 129, {c:RO, w:2});
  s += line(422, 129, 470, 129, {c:RO, w:2});
  s += t(560, 118, 'spectators', {size:10, fill:RO, weight:700});
  s += t(560, 132, 'Na⁺ and NO₃⁻', {size:10, fill:RO, mono:true});

  s += rect(16, 218, 588, 26, {r:7, fill:'var(--green-soft)'});
  s += t(310, 236, 'The net ionic equation shows the chemistry that ACTUALLY happened.', {size:10.5, fill:GR, weight:700});
  return svg(W, H, s);
});

V.reg('dilution', function(){
  const W = 480, H = 220;
  let s = defsArrow('dlA', A);
  function beaker(x, y, w, hh, fillFrac, dots, lab, sub){
    let r = path('M'+x+' '+y+' v'+hh+' q0 12 12 12 h'+(w-24)+' q12 0 12 -12 v-'+hh, {c:INK3, w:2});
    const fh = hh * fillFrac;
    r += path('M'+x+' '+(y+hh-fh)+' v'+fh+' q0 12 12 12 h'+(w-24)+' q12 0 12 -12 v-'+fh+' z',
      {fill:'var(--accent-soft)', op:.85});
    const rnd = (function(){ let a=dots*7919; return function(){ a=(a*9301+49297)%233280; return a/233280; }; })();
    for (let i = 0; i < dots; i++){
      r += circ(x + 10 + rnd()*(w-20), y + hh - fh + 8 + rnd()*(fh-4), 3.4, {fill:A});
    }
    r += t(x + w/2, y + hh + 36, lab, {size:11.5, fill:INK, weight:700, mono:true});
    r += t(x + w/2, y + hh + 50, sub, {size:9.5, fill:INK3});
    return r;
  }
  s += beaker(40, 40, 84, 60, 0.75, 12, '2.0 M · 25 mL', '12 solute particles');
  s += line(146, 90, 208, 90, {c:A, w:2, marker:'dlA'});
  s += t(177, 76, 'add water', {size:10, fill:A, weight:700});
  s += t(177, 106, 'to 100 mL', {size:9.5, fill:INK3});
  s += beaker(230, 22, 120, 96, 0.86, 12, '0.50 M · 100 mL', 'same 12 particles');

  s += rect(376, 60, 96, 60, {r:10, fill:'var(--violet-soft)'});
  s += t(424, 84, 'M₁V₁ = M₂V₂', {size:12, fill:VI, weight:800, mono:true});
  s += t(424, 102, 'moles unchanged', {size:8.5, fill:INK3});
  s += t(240, 196, 'Dilution adds solvent, not solute. The number of moles is conserved — only volume changes.',
    {size:10.5, fill:INK3, style:'italic'});
  return svg(W, H, s);
});

V.reg('titrationSetup', function(){
  const W = 380, H = 300;
  let s = '';
  // burette
  s += rect(168, 14, 24, 150, {r:4, fill:SURF, c:INK3, w:1.8});
  s += rect(170, 40, 20, 122, {r:2, fill:'var(--violet-soft)'});
  for (let i = 0; i < 7; i++){
    s += line(192, 34 + i*20, 200, 34 + i*20, {c:INK3, w:1});
    s += t(204, 37 + i*20, String(i*5), {size:7.5, fill:INK3, anchor:'start', mono:true});
  }
  s += path('M168 164 L180 184 L192 164 z', {fill:SURF, c:INK3, w:1.6});
  s += rect(174, 184, 12, 10, {r:2, fill:INK3});
  s += circ(180, 200, 3.5, {fill:VI});
  s += circ(180, 212, 3, {fill:VI, op:.6});
  s += t(230, 90, 'BURETTE', {size:10.5, fill:INK2, weight:700, anchor:'start'});
  s += t(230, 104, 'titrant of KNOWN', {size:9.5, fill:INK3, anchor:'start'});
  s += t(230, 116, 'concentration', {size:9.5, fill:INK3, anchor:'start'});
  s += t(230, 134, 'you read V here', {size:9, fill:VI, anchor:'start', style:'italic'});

  // flask
  s += path('M162 226 L134 282 q-4 8 5 8 h82 q9 0 5 -8 L198 226 v-8 h-36 z',
    {fill:'var(--rose-soft)', c:INK3, w:2});
  s += path('M147 262 q33 -6 66 0 q4 12 5 20 q-38 4 -76 0 z', {fill:'var(--rose-soft)', op:.9});
  s += t(180, 278, 'analyte', {size:9.5, fill:RO, weight:700});
  s += t(88, 250, 'FLASK', {size:10.5, fill:INK2, weight:700, anchor:'end'});
  s += t(88, 264, 'unknown amount', {size:9.5, fill:INK3, anchor:'end'});
  s += t(88, 276, '+ indicator', {size:9.5, fill:INK3, anchor:'end'});

  s += rect(238, 178, 132, 100, {r:10, fill:SURF2, c:LINE, w:1.2});
  s += t(304, 196, 'At the equivalence point', {size:9.5, fill:INK2, weight:700});
  s += t(304, 216, 'mol H⁺ = mol OH⁻', {size:11.5, fill:GR, weight:800, mono:true});
  s += t(304, 238, 'M_a V_a n_a = M_b V_b n_b', {size:10, fill:INK2, mono:true});
  s += t(304, 260, 'ENDPOINT = where the', {size:9, fill:INK3});
  s += t(304, 271, 'indicator changes color', {size:9, fill:INK3});
  return svg(W, H, s);
});

/* ---------------- CH 5 thermochemistry ---------------- */

V.reg('enthalpyDiagram', function(o){
  o = o || {};
  const exo = o.exo !== false;
  const W = 480, H = 260;
  let s = defsArrow('edA', exo ? RO : BL);
  const X0 = 70, X1 = 400;
  const yR = exo ? 70 : 190, yP = exo ? 190 : 70;
  s += line(X0, 226, X1 + 30, 226, {c:INK3, w:1.5});
  s += line(X0, 226, X0, 34, {c:INK3, w:1.5});
  s += t(40, 130, 'Enthalpy  H', {size:11.5, fill:INK2, weight:700, rotate:-90});
  s += t((X0+X1)/2, 248, 'reaction progress ⟶', {size:10.5, fill:INK3});

  s += line(100, yR, 200, yR, {c:INK, w:3});
  s += t(150, yR - 12, 'reactants', {size:11, fill:INK, weight:700});
  s += line(280, yP, 380, yP, {c:INK, w:3});
  s += t(330, yP - 12, 'products', {size:11, fill:INK, weight:700});
  s += path('M200 ' + yR + ' C240 ' + yR + ', 240 ' + yP + ', 280 ' + yP, {c:INK3, w:2, dash:'4 3'});

  // delta H arrow
  s += line(240, yR, 240, yP, {c: exo?RO:BL, w:2.4, marker:'edA'});
  s += rect(246, (yR+yP)/2 - 26, 122, 52, {r:9, fill: exo?'var(--rose-soft)':'var(--blue-soft)'});
  s += t(307, (yR+yP)/2 - 8, 'ΔH ' + (exo ? '< 0' : '> 0'), {size:14, fill: exo?RO:BL, weight:800, mono:true});
  s += t(307, (yR+yP)/2 + 10, exo ? 'EXOTHERMIC' : 'ENDOTHERMIC', {size:10.5, fill: exo?RO:BL, weight:700});

  s += rect(74, exo ? 30 : 200, 340, 26, {r:7, fill: exo?'var(--rose-soft)':'var(--blue-soft)', op:.6});
  s += t(244, exo ? 47 : 217,
    exo ? 'Heat FLOWS OUT to the surroundings → they get warmer'
        : 'Heat FLOWS IN from the surroundings → they get colder',
    {size:10.5, fill: exo?RO:BL, weight:600});
  return svg(W, H, s);
});

V.reg('calorimeter', function(){
  const W = 440, H = 250;
  let s = defsArrow('calA', RO);
  // cup
  s += path('M110 60 L96 210 q-1 12 11 12 h126 q12 0 11 -12 L240 60 z', {fill:SURF2, c:INK3, w:2});
  s += path('M116 96 L104 208 q-1 6 6 6 h116 q7 0 6 -6 L220 96 z', {fill:'var(--blue-soft)', op:.85});
  s += path('M104 60 h142 v-8 h-142 z', {fill:INK3, op:.35});
  // lid + thermometer
  s += rect(96, 44, 158, 12, {r:5, fill:SURF2, c:INK3, w:1.6});
  s += rect(160, 12, 8, 150, {r:4, fill:SURF, c:INK3, w:1.4});
  s += rect(162, 96, 4, 62, {fill:RO});
  s += circ(164, 166, 9, {fill:RO});
  s += t(180, 26, 'thermometer', {size:9.5, fill:INK3, anchor:'start'});
  // stirrer
  s += line(206, 20, 206, 190, {c:INK3, w:1.6});
  s += line(196, 190, 216, 190, {c:INK3, w:1.6});
  s += t(216, 42, 'stirrer', {size:9.5, fill:INK3, anchor:'start'});
  s += t(174, 200, 'water', {size:10, fill:BL, weight:700, anchor:'start'});
  s += t(60, 130, 'insulated', {size:9.5, fill:INK3, anchor:'end'});
  s += t(60, 142, 'walls', {size:9.5, fill:INK3, anchor:'end'});

  s += rect(268, 44, 158, 178, {r:11, fill:SURF, c:LINE, w:1.3});
  s += t(347, 66, 'The key equations', {size:10.5, fill:INK2, weight:700});
  s += rect(280, 76, 134, 32, {r:7, fill:'var(--accent-soft)'});
  s += t(347, 97, 'q = m c ΔT', {size:14, fill:'var(--accent-ink)', weight:800, mono:true});
  const legend = [
    'q  heat, J',
    'm  mass of water, g',
    'c  specific heat, J/g·°C',
    'ΔT  T_final − T_initial'
  ];
  legend.forEach(function(l, i){
    s += t(282, 126 + i*17, l, {size:9.5, fill:INK3, anchor:'start', mono:true});
  });
  s += rect(280, 190, 134, 24, {r:7, fill:'var(--rose-soft)'});
  s += t(347, 206, 'q_rxn = − q_water', {size:11, fill:RO, weight:800, mono:true});
  s += t(220, 240, 'The system loses exactly what the surroundings gain. That minus sign is the whole idea.',
    {size:10, fill:INK3, style:'italic'});
  return svg(W, H, s);
});

V.reg('hessLaw', function(){
  const W = 520, H = 250;
  let s = defsArrow('hlA', A) + defsArrow('hlB', VI);
  s += line(60, 210, 470, 210, {c:INK3, w:1.4});
  s += line(60, 210, 60, 30, {c:INK3, w:1.4});
  s += t(34, 120, 'Enthalpy', {size:11, fill:INK2, weight:700, rotate:-90});

  const lv = { A:56, B:110, C:176 };
  s += line(90, lv.A, 180, lv.A, {c:INK, w:3});
  s += t(135, lv.A - 10, 'C(s) + O₂(g)', {size:11, fill:INK, weight:700});
  s += line(230, lv.B, 320, lv.B, {c:INK, w:3});
  s += t(275, lv.B - 10, 'CO(g) + ½O₂(g)', {size:11, fill:INK, weight:700});
  s += line(370, lv.C, 460, lv.C, {c:INK, w:3});
  s += t(415, lv.C - 10, 'CO₂(g)', {size:11, fill:INK, weight:700});

  // stepwise
  s += path('M180 '+lv.A+' L230 '+lv.B, {c:A, w:2.2, marker:'hlA'});
  s += t(196, lv.A + 34, 'ΔH₁ = −110.5', {size:10, fill:A, weight:700, anchor:'start', mono:true});
  s += path('M320 '+lv.B+' L370 '+lv.C, {c:A, w:2.2, marker:'hlA'});
  s += t(336, lv.B + 34, 'ΔH₂ = −283.0', {size:10, fill:A, weight:700, anchor:'start', mono:true});

  // direct
  s += path('M135 '+(lv.A+6)+' Q270 240, 415 '+(lv.C+6), {c:VI, w:2.4, dash:'5 4', marker:'hlB'});
  s += rect(190, 216, 170, 26, {r:7, fill:'var(--violet-soft)'});
  s += t(275, 234, 'ΔH_total = −393.5 kJ', {size:11, fill:VI, weight:800, mono:true});

  s += rect(60, 20, 400, 22, {r:6, fill:'var(--accent-soft)'});
  s += t(260, 36, 'ΔH₁ + ΔH₂ = ΔH_total  →  enthalpy is a STATE function; the path does not matter.',
    {size:10, fill:'var(--accent-ink)', weight:600});
  return svg(W, H, s);
});

V.reg('hessRules', function(){
  const W = 560, H = 170;
  let s = '';
  const cards = [
    { x:16,  h:'REVERSE the equation', a:'A → B   ΔH = +50', b:'B → A   ΔH = −50', note:'flip the sign', c:RO },
    { x:200, h:'MULTIPLY by n',        a:'A → B   ΔH = +50', b:'2A → 2B  ΔH = +100', note:'scale ΔH too', c:VI },
    { x:384, h:'ADD the equations',    a:'A→B, B→C',          b:'A→C', note:'add the ΔH values', c:GR }
  ];
  cards.forEach(function(cd){
    s += rect(cd.x, 30, 160, 116, {r:11, fill:SURF, c:cd.c, w:1.5});
    s += t(cd.x+80, 50, cd.h, {size:10.5, fill:cd.c, weight:800});
    s += t(cd.x+80, 76, cd.a, {size:10, fill:INK3, mono:true});
    s += t(cd.x+80, 92, '↓', {size:11, fill:cd.c, weight:700});
    s += t(cd.x+80, 110, cd.b, {size:10, fill:INK, weight:700, mono:true});
    s += t(cd.x+80, 132, cd.note, {size:9, fill:INK3, style:'italic'});
  });
  s += t(280, 18, 'Three legal moves when you manipulate a thermochemical equation', {size:11.5, fill:INK2, weight:700});
  s += t(280, 163, 'Goal: stack the given equations so everything cancels except your target equation.',
    {size:10, fill:INK3, style:'italic'});
  return svg(W, H, s);
});

V.reg('heatingCurve', function(){
  const W = 500, H = 300;
  const pts = [[0,-25],[10,0],[10,0],[38,0],[38,0],[70,100],[70,100],[140,100],[140,100],[165,130]];
  const P = plot({
    w:W, h:H, xmin:0, xmax:175, ymin:-40, ymax:145,
    xlab:'heat added  ⟶', ylab:'temperature (°C)',
    xticks:[[0,'']], yticks:[[-25,'−25'],[0,'0'],[50,'50'],[100,'100'],[130,'130']],
    series:[{ pts:pts, c:A, w:3 }],
    bands:[
      { x0:10, x1:38,  y0:-40, y1:145, c:BL,  op:.11 },
      { x0:70, x1:140, y0:-40, y1:145, c:VI,  op:.11 }
    ]
  });
  let s = P.body;
  function lab(x, y, l1, l2, c){
    return t(P.xs(x), P.ys(y), l1, {size:10, fill:c, weight:700}) +
      t(P.xs(x), P.ys(y) + 13, l2, {size:8.5, fill:INK3});
  }
  s += lab(5,   -14, 'solid', 'warms up', INK3);
  s += lab(24,  22,  'MELTING', 'ΔH_fus', BL);
  s += lab(54,  62,  'liquid', 'warms up', INK3);
  s += lab(105, 122, 'BOILING', 'ΔH_vap', VI);
  s += lab(158, 140, 'gas', 'warms', INK3);

  s += rect(P.xs(78), P.ys(56), 150, 46, {r:9, fill:SURF, c:LINE, w:1.2});
  s += t(P.xs(78)+75, P.ys(56)+18, 'Flat = phase change', {size:10, fill:INK, weight:700});
  s += t(P.xs(78)+75, P.ys(56)+34, 'energy breaks IMFs, not T', {size:9, fill:INK3, style:'italic'});
  s += t(P.xs(20), P.ys(-34), 'sloped: q = mcΔT', {size:9.5, fill:INK3, mono:true, anchor:'start'});
  s += t(P.xs(88), P.ys(-34), 'flat: q = n ΔH_phase', {size:9.5, fill:INK3, mono:true, anchor:'start'});
  return svg(W, H, s);
});

/* ---------------- CH 6 gases ---------------- */

V.reg('gasLawTrio', function(){
  const W = 620, H = 210;
  let s = '';
  const specs = [
    { x:0,   name:"Boyle's Law", rel:'P ∝ 1/V', fixed:'n, T fixed',
      f:function(x){ return 60/x; }, xr:[1.2,9], yr:[0,55], xl:'V', yl:'P', c:A },
    { x:207, name:"Charles's Law", rel:'V ∝ T', fixed:'n, P fixed',
      f:function(x){ return 0.18*x; }, xr:[0,300], yr:[0,55], xl:'T (K)', yl:'V', c:VI },
    { x:414, name:"Gay-Lussac", rel:'P ∝ T', fixed:'n, V fixed',
      f:function(x){ return 0.17*x; }, xr:[0,300], yr:[0,55], xl:'T (K)', yl:'P', c:AM }
  ];
  specs.forEach(function(sp){
    const ox = sp.x + 32, oy = 158, w = 140, hh = 96;
    s += line(ox, oy, ox + w, oy, {c:INK3, w:1.4});
    s += line(ox, oy, ox, oy - hh, {c:INK3, w:1.4});
    const n = 60, d = [];
    for (let i = 0; i <= n; i++){
      const xv = sp.xr[0] + (sp.xr[1]-sp.xr[0])*i/n;
      const yv = sp.f(xv);
      if (yv > sp.yr[1]) continue;
      d.push((d.length?'L':'M') + (ox + w*(xv-sp.xr[0])/(sp.xr[1]-sp.xr[0])).toFixed(1) + ' ' +
             (oy - hh*(yv-sp.yr[0])/(sp.yr[1]-sp.yr[0])).toFixed(1));
    }
    s += path(d.join(' '), {c:sp.c, w:2.6});
    s += t(ox + w/2, oy + 18, sp.xl, {size:10, fill:INK3, mono:true});
    s += t(ox - 12, oy - hh/2, sp.yl, {size:10, fill:INK3, mono:true, rotate:-90});
    s += t(sp.x + 104, 24, sp.name, {size:11.5, fill:sp.c, weight:800});
    s += t(sp.x + 104, 40, sp.rel, {size:12, fill:INK, weight:700, mono:true});
    s += t(sp.x + 104, 54, sp.fixed, {size:9, fill:INK3, style:'italic'});
    s += t(sp.x + 104, 190, sp.name === "Boyle's Law" ? 'P₁V₁ = P₂V₂' :
      (sp.name === "Charles's Law" ? 'V₁/T₁ = V₂/T₂' : 'P₁/T₁ = P₂/T₂'),
      {size:11, fill:sp.c, weight:700, mono:true});
  });
  return svg(W, H, s);
});

V.reg('maxwellBoltzmann', function(){
  const W = 500, H = 290;
  function mb(T, M){
    // relative Maxwell-Boltzmann speed distribution
    const k = 3 * 8.314 * T / (M/1000);
    return function(v){
      const a = Math.sqrt((M/1000) / (2 * Math.PI * 8.314 * T));
      return 4e6 * Math.PI * Math.pow(a, 3) * v*v * Math.exp(-(M/1000)*v*v/(2*8.314*T));
    };
  }
  const f1 = mb(200, 32), f2 = mb(400, 32), f3 = mb(800, 32);
  const P = plot({
    w:W, h:H, xmin:0, xmax:1400, ymin:0, ymax:0.0060,
    xlab:'molecular speed  (m/s)', ylab:'fraction of molecules',
    xticks:[[0,'0'],[400,'400'],[800,'800'],[1200,'1200']], yticks:[],
    series:[
      { pts:samples(f1, 1, 1400, 160), c:BL, w:2.6, label:'200 K', labelAt:[330,0.0044], dx:6 },
      { pts:samples(f2, 1, 1400, 160), c:VI, w:2.6, label:'400 K', labelAt:[520,0.0031], dx:6 },
      { pts:samples(f3, 1, 1400, 160), c:RO, w:2.6, label:'800 K', labelAt:[770,0.0022], dx:6 }
    ]
  });
  let s = P.body;
  s += t(W/2, 16, 'Speed distribution of O₂ at three temperatures', {size:11.5, fill:INK2, weight:700});
  s += rect(288, 176, 196, 74, {r:9, fill:SURF, c:LINE, w:1.2});
  const notes = ['Higher T → curve flattens', 'and shifts RIGHT', 'Area under each curve is', 'the same (same # molecules)'];
  notes.forEach(function(n, i){
    s += t(296, 196 + i*17, n, {size:9.5, fill: i<2?RO:INK3, anchor:'start', weight: i<2?700:400});
  });
  return svg(W, H, s);
});

V.reg('partialPressure', function(){
  const W = 540, H = 200;
  let s = '';
  function box(x, label, counts, colors, total){
    let r = rect(x, 46, 120, 96, {r:8, fill:SURF, c:INK3, w:1.8});
    let idx = 0;
    const rnd = (function(){ let a=x*31; return function(){ a=(a*9301+49297)%233280; return a/233280; }; })();
    counts.forEach(function(cn, ci){
      for (let i = 0; i < cn; i++){
        r += circ(x + 12 + rnd()*96, 58 + rnd()*72, 5.5, {fill:colors[ci], op:.9});
      }
    });
    r += t(x + 60, 32, label, {size:11, fill:INK2, weight:700});
    r += t(x + 60, 160, total, {size:12, fill:INK, weight:800, mono:true});
    return r;
  }
  s += box(20, 'container A: N₂', [10], [A], 'P = 2.0 atm');
  s += t(158, 100, '+', {size:20, fill:INK3});
  s += box(180, 'container B: O₂', [6], [VI], 'P = 1.2 atm');
  s += t(318, 100, '→', {size:20, fill:INK3});
  s += box(340, 'combined (same V, T)', [10,6], [A,VI], 'P = 3.2 atm');

  s += rect(20, 174, 500, 22, {r:6, fill:'var(--accent-soft)'});
  s += t(270, 190, 'P_total = P₁ + P₂ + …   and   P_i = X_i · P_total   where X_i = mol fraction',
    {size:10.5, fill:'var(--accent-ink)', weight:700, mono:true});
  return svg(W, H, s);
});

V.reg('realVsIdeal', function(){
  const W = 480, H = 270;
  const P = plot({
    w:W, h:H, xmin:0, xmax:1000, ymin:0.4, ymax:2.0,
    xlab:'pressure (atm)', ylab:'PV / nRT',
    xticks:[[0,'0'],[250,'250'],[500,'500'],[750,'750'],[1000,'1000']],
    yticks:[[0.5,'0.5'],[1.0,'1.0'],[1.5,'1.5'],[2.0,'2.0']],
    series:[
      { pts:[[0,1],[1000,1]], c:INK3, w:2, dash:'6 4', label:'ideal', labelAt:[820,1], dy:-8 },
      { pts:samples(function(x){ return 1 - 0.0011*x + 0.0000019*x*x; }, 0, 1000, 80), c:A, w:2.6,
        label:'CH₄', labelAt:[880,1.16], dx:6 },
      { pts:samples(function(x){ return 1 + 0.00072*x + 0.0000004*x*x; }, 0, 1000, 80), c:VI, w:2.6,
        label:'H₂', labelAt:[880,1.85], dx:6 },
      { pts:samples(function(x){ return 1 - 0.0022*x + 0.0000031*x*x; }, 0, 1000, 80), c:RO, w:2.6,
        label:'CO₂', labelAt:[880,0.9], dx:6 }
    ]
  });
  let s = P.body;
  s += t(W/2, 16, 'Real gases deviate from PV = nRT', {size:11.5, fill:INK2, weight:700});
  s += rect(P.xs(60), P.ys(0.95), 190, 56, {r:9, fill:SURF, c:LINE, w:1.2});
  s += t(P.xs(60)+95, P.ys(0.95)+18, 'Dips below 1: ATTRACTIONS', {size:9.5, fill:RO, weight:700});
  s += t(P.xs(60)+95, P.ys(0.95)+34, 'Rises above 1: molecular VOLUME', {size:9.5, fill:VI, weight:700});
  s += t(P.xs(60)+95, P.ys(0.95)+48, 'Ideal is best at LOW P, HIGH T', {size:9, fill:INK3, style:'italic'});
  return svg(W, H, s);
});

/* ---------------- CH 7 electronic structure ---------------- */

V.reg('waveProps', function(){
  const W = 500, H = 230;
  let s = defsArrow('wpA', VI);
  function wave(y, cycles, color, label, sub){
    const x0 = 60, x1 = 380, amp = 26;
    let d = '';
    for (let i = 0; i <= 200; i++){
      const x = x0 + (x1-x0)*i/200;
      const yy = y - amp * Math.sin(2*Math.PI*cycles*i/200);
      d += (i?'L':'M') + x.toFixed(1) + ' ' + yy.toFixed(1);
    }
    let r = path(d, {c:color, w:2.4});
    r += line(x0, y, x1, y, {c:LINE, w:1, dash:'3 3'});
    r += t(392, y - 6, label, {size:11, fill:color, weight:700, anchor:'start'});
    r += t(392, y + 9, sub, {size:9, fill:INK3, anchor:'start'});
    return r;
  }
  s += wave(66, 2, A,  'long λ', 'low ν, low E');
  s += wave(166, 5, VI, 'short λ', 'high ν, high E');
  // lambda marker on top wave
  s += line(60, 30, 220, 30, {c:A, w:1.4});
  s += line(60, 26, 60, 34, {c:A, w:1.4});
  s += line(220, 26, 220, 34, {c:A, w:1.4});
  s += t(140, 22, 'λ (wavelength)', {size:10, fill:A, weight:700});
  s += line(60, 130, 124, 130, {c:VI, w:1.4});
  s += line(60, 126, 60, 134, {c:VI, w:1.4});
  s += line(124, 126, 124, 134, {c:VI, w:1.4});
  s += t(92, 122, 'λ', {size:10, fill:VI, weight:700});
  // amplitude
  s += line(300, 66, 300, 40, {c:INK3, w:1.2, dash:'2 2'});
  s += t(312, 54, 'amplitude', {size:8.5, fill:INK3, anchor:'start'});

  s += rect(60, 194, 380, 30, {r:8, fill:'var(--accent-soft)'});
  s += t(250, 206, 'c = λν    E = hν = hc/λ', {size:13, fill:'var(--accent-ink)', weight:800, mono:true});
  s += t(250, 219, 'λ and ν are INVERSE. λ and E are INVERSE. ν and E are DIRECT.', {size:9, fill:INK3});
  return svg(W, H, s);
});

V.reg('emSpectrum', function(){
  const W = 600, H = 190;
  let s = '';
  const bands = [
    { l:'Radio',     w:70,  c:'#6b7fd4' },
    { l:'Micro',     w:52,  c:'#5b9bd5' },
    { l:'IR',        w:70,  c:'#d95f4a' },
    { l:'Visible',   w:52,  c:'#8ac34a' },
    { l:'UV',        w:70,  c:'#8c78d4' },
    { l:'X-ray',     w:80,  c:'#c76b98' },
    { l:'Gamma',     w:86,  c:'#b0455f' }
  ];
  let x = 30;
  bands.forEach(function(b){
    s += rect(x, 60, b.w, 34, {r:3, fill:b.c, op:.75});
    s += t(x + b.w/2, 81, b.l, {size:9.5, fill:'#fff', weight:700});
    x += b.w + 2;
  });
  const totalW = x - 32;
  // visible rainbow inset
  const vx = 30 + 70+2 + 52+2 + 70+2;
  const cols = ['#8b3fd4','#4a5fd4','#3fa9d4','#4ac35a','#e8d13f','#e8963f','#d9463f'];
  cols.forEach(function(c, i){
    s += rect(vx + i*(52/7), 60, 52/7 + 0.6, 34, {fill:c, op:.9});
  });
  s += line(vx, 94, 190, 130, {c:LINE, w:1});
  s += line(vx+52, 94, 430, 130, {c:LINE, w:1});
  cols.forEach(function(c, i){
    s += rect(190 + i*(240/7), 130, 240/7 + 0.6, 22, {fill:c, op:.9});
  });
  s += t(190, 166, '400 nm', {size:9, fill:INK3, mono:true, anchor:'start'});
  s += t(430, 166, '700 nm', {size:9, fill:INK3, mono:true, anchor:'end'});
  s += t(310, 166, 'visible light', {size:9.5, fill:INK3, style:'italic'});

  s += t(30, 46, '⟵ longer λ, lower ν, LOWER energy', {size:10, fill:INK3, anchor:'start'});
  s += t(570, 46, 'shorter λ, higher ν, HIGHER energy ⟶', {size:10, fill:INK3, anchor:'end'});
  s += t(30, 112, '10³ m', {size:9, fill:INK3, mono:true, anchor:'start'});
  s += t(570, 112, '10⁻¹² m', {size:9, fill:INK3, mono:true, anchor:'end'});
  s += t(300, 22, 'The electromagnetic spectrum', {size:12, fill:INK2, weight:700});
  return svg(W, H, s);
});

V.reg('bohrModel', function(){
  const W = 560, H = 300;
  let s = defsArrow('bmA', RO) + defsArrow('bmB', A);
  // energy level ladder
  const X0 = 40, X1 = 260;
  const lv = [ {n:1, y:250, E:-2.18}, {n:2, y:150, E:-0.545}, {n:3, y:100, E:-0.242},
               {n:4, y:74, E:-0.136}, {n:5, y:58, E:-0.087} ];
  lv.forEach(function(L){
    s += line(X0, L.y, X1, L.y, {c:INK2, w:2});
    s += t(X0 - 6, L.y + 4, 'n=' + L.n, {size:10, fill:INK3, anchor:'end', mono:true});
    s += t(X1 + 6, L.y + 4, L.E.toFixed(3), {size:8.5, fill:INK3, anchor:'start', mono:true});
  });
  s += line(X0, 40, X1, 40, {c:INK3, w:1.6, dash:'4 3'});
  s += t(X0 - 6, 44, 'n=∞', {size:10, fill:INK3, anchor:'end', mono:true});
  s += t(X1 + 6, 44, '0', {size:8.5, fill:INK3, anchor:'start', mono:true});
  s += t(150, 24, 'Hydrogen energy levels', {size:11.5, fill:INK2, weight:700});
  s += t(288, 44, 'E (×10⁻¹⁸ J)', {size:8.5, fill:INK3, anchor:'start', rotate:0});

  // emission transitions
  s += line(90, 100, 90, 150, {c:RO, w:2.2, marker:'bmA'});
  s += t(84, 128, 'emit', {size:9, fill:RO, anchor:'end', weight:700});
  s += line(150, 74, 150, 150, {c:RO, w:2.2, marker:'bmA'});
  s += line(210, 150, 210, 250, {c:RO, w:2.2, marker:'bmA'});
  s += t(216, 204, 'UV', {size:9, fill:RO, anchor:'start', weight:700});
  s += t(94, 168, 'Balmer (visible)', {size:9, fill:RO, anchor:'start', weight:700});

  // absorption
  s += line(60, 250, 60, 100, {c:A, w:2.2, marker:'bmB'});
  s += t(56, 180, 'absorb', {size:9, fill:A, anchor:'end', weight:700, rotate:-90});

  // panel
  s += rect(316, 60, 228, 200, {r:11, fill:SURF, c:LINE, w:1.3});
  s += t(430, 82, 'What Bohr got right', {size:11, fill:INK2, weight:700});
  s += rect(328, 92, 204, 34, {r:7, fill:'var(--accent-soft)'});
  s += t(430, 114, 'Eₙ = −2.178×10⁻¹⁸ / n²  J', {size:10.5, fill:'var(--accent-ink)', weight:800, mono:true});
  s += rect(328, 132, 204, 30, {r:7, fill:'var(--violet-soft)'});
  s += t(430, 152, 'ΔE = E_final − E_initial', {size:10.5, fill:VI, weight:800, mono:true});
  const bullets = [
    'Electrons occupy fixed levels only',
    'Light is emitted/absorbed only in',
    'exact ΔE packets → LINE spectrum',
    'ΔE < 0 emits;  ΔE > 0 absorbs',
    'Fails for atoms with 2+ electrons'
  ];
  bullets.forEach(function(b, i){
    s += t(330, 180 + i*15, (i===4?'✗ ':'• ') + b, {size:9, fill: i===4?RO:INK3, anchor:'start'});
  });
  return svg(W, H, s);
});

V.reg('orbitalShapes', function(){
  const W = 600, H = 230;
  let s = '';
  function axes(cx, cy, r){
    return line(cx-r, cy, cx+r, cy, {c:LINE, w:.9}) +
           line(cx, cy-r, cx, cy+r, {c:LINE, w:.9});
  }
  // s orbital
  s += axes(70, 96, 44);
  s += circ(70, 96, 34, {fill:A, op:.28, c:A, w:1.6});
  s += circ(70, 96, 18, {fill:A, op:.28});
  s += t(70, 158, 's orbital', {size:11.5, fill:A, weight:800});
  s += t(70, 173, 'ℓ = 0 · 1 orientation', {size:9, fill:INK3});
  s += t(70, 186, 'spherical', {size:9, fill:INK3, style:'italic'});

  // p orbitals
  const px = [200, 300, 400];
  const pl = ['p_x', 'p_y', 'p_z'];
  px.forEach(function(cx, i){
    s += axes(cx, 96, 42);
    if (i === 0){
      s += ell(cx-20, 96, 20, 13, {fill:VI, op:.3, c:VI, w:1.5});
      s += ell(cx+20, 96, 20, 13, {fill:VI, op:.3, c:VI, w:1.5});
    } else if (i === 1){
      s += ell(cx, 76, 13, 20, {fill:VI, op:.3, c:VI, w:1.5});
      s += ell(cx, 116, 13, 20, {fill:VI, op:.3, c:VI, w:1.5});
    } else {
      s += ell(cx-15, 81, 19, 12, {fill:VI, op:.3, c:VI, w:1.5, rot:45});
      s += ell(cx+15, 111, 19, 12, {fill:VI, op:.3, c:VI, w:1.5, rot:45});
    }
    s += circ(cx, 96, 2.5, {fill:INK3});
    s += t(cx, 152, pl[i], {size:10.5, fill:VI, weight:700, mono:true});
  });
  s += t(300, 173, 'p orbitals  ·  ℓ = 1  ·  3 orientations  ·  dumbbell with a NODE at the nucleus',
    {size:9.5, fill:INK3});

  // d orbital sample
  s += axes(520, 96, 42);
  [[-16,-16],[16,-16],[-16,16],[16,16]].forEach(function(p){
    s += ell(520+p[0], 96+p[1], 16, 10, {fill:AM, op:.3, c:AM, w:1.4, rot: (p[0]*p[1]>0) ? 45 : -45});
  });
  s += t(520, 152, 'd orbital', {size:10.5, fill:AM, weight:700});
  s += t(520, 173, 'ℓ = 2 · 5 orientations', {size:9, fill:INK3});
  s += t(520, 186, 'cloverleaf', {size:9, fill:INK3, style:'italic'});

  s += t(300, 24, 'Orbitals are PROBABILITY maps — where an electron is 90% likely to be found', {size:11.5, fill:INK2, weight:700});
  s += t(300, 212, 'Number of orientations = 2ℓ + 1  ·  each orbital holds at most 2 electrons', {size:10, fill:INK3, mono:true});
  return svg(W, H, s);
});

V.reg('quantumNumbers', function(){
  const W = 580, H = 230;
  let s = '';
  const rows = [
    { sym:'n', name:'principal',   vals:'1, 2, 3, …',     means:'shell / size / energy',     c:A },
    { sym:'ℓ', name:'angular',     vals:'0 … n−1',        means:'subshell shape (s p d f)',  c:VI },
    { sym:'mℓ',name:'magnetic',    vals:'−ℓ … 0 … +ℓ',    means:'orbital orientation',       c:AM },
    { sym:'mₛ',name:'spin',        vals:'+½ or −½',       means:'electron spin direction',   c:GR }
  ];
  s += rect(16, 34, 548, 26, {r:6, fill:SURF2});
  ['symbol','name','allowed values','what it tells you'].forEach(function(hd, i){
    s += t([54, 160, 300, 460][i], 52, hd, {size:9.5, fill:INK3, weight:700, anchor: i?'middle':'middle'});
  });
  rows.forEach(function(r, i){
    const y = 74 + i*34;
    s += rect(16, y - 14, 548, 30, {r:6, fill: i%2 ? SURF2 : 'transparent', op:.5});
    s += t(54, y + 4, r.sym, {size:15, fill:r.c, weight:800, mono:true});
    s += t(160, y + 4, r.name, {size:11, fill:INK2, weight:600});
    s += t(300, y + 4, r.vals, {size:11, fill:INK, mono:true});
    s += t(460, y + 4, r.means, {size:10, fill:INK3});
  });
  s += t(290, 20, 'The four quantum numbers — an electron’s complete address', {size:12, fill:INK2, weight:700});
  s += rect(16, 200, 548, 24, {r:6, fill:'var(--rose-soft)'});
  s += t(290, 216, 'Pauli exclusion: no two electrons in one atom share all four numbers.',
    {size:10.5, fill:RO, weight:700});
  return svg(W, H, s);
});

V.reg('aufbau', function(){
  const W = 560, H = 280;
  let s = defsArrow('auA', RO);
  // diagonal rule grid
  const rows = [
    ['1s'], ['2s','2p'], ['3s','3p','3d'], ['4s','4p','4d','4f'],
    ['5s','5p','5d','5f'], ['6s','6p','6d'], ['7s','7p']
  ];
  const cw = 52, ch = 32, ox = 40, oy = 46;
  rows.forEach(function(row, r){
    row.forEach(function(cell, c){
      const x = ox + c*cw, y = oy + r*ch;
      s += rect(x, y, 42, 24, {r:6, fill:SURF2, c:LINE, w:1.1});
      s += t(x + 21, y + 16, cell, {size:11.5, fill:INK, weight:700, mono:true});
    });
  });
  // diagonal arrows
  for (let d = 1; d <= 8; d++){
    const cells = [];
    rows.forEach(function(row, r){ row.forEach(function(cell, c){ if (r + c === d - 1) cells.push([r,c]); }); });
    if (cells.length < 1) continue;
    const first = cells[0], last = cells[cells.length-1];
    const x1 = ox + first[1]*cw + 21, y1 = oy + first[0]*ch - 4;
    const x2 = ox + last[1]*cw + 21,  y2 = oy + last[0]*ch + 28;
    s += line(x1, y1, x2, y2, {c:RO, w:1.5, op:.6, marker:'auA'});
  }
  s += t(150, 26, 'Diagonal (Madelung) rule', {size:11.5, fill:INK2, weight:700});
  s += t(150, 268, 'Follow each red arrow top-to-bottom, then start the next one.',
    {size:9.5, fill:INK3, style:'italic'});

  // order string + rules
  s += rect(320, 44, 226, 216, {r:11, fill:SURF, c:LINE, w:1.3});
  s += t(433, 64, 'Filling order', {size:10.5, fill:INK2, weight:700});
  const order = ['1s 2s 2p 3s 3p 4s', '3d 4p 5s 4d 5p 6s', '4f 5d 6p 7s 5f 6d 7p'];
  order.forEach(function(o, i){
    s += t(433, 82 + i*15, o, {size:10, fill:A, weight:700, mono:true});
  });
  s += line(332, 134, 534, 134, {c:LINE, w:1});
  const rules = [
    ['Aufbau', 'fill lowest energy first', A],
    ['Pauli', 'max 2 e⁻ per orbital, opposite spins', VI],
    ['Hund', 'one e⁻ in each degenerate orbital first,', GR],
    ['', 'all same spin, before pairing up', GR]
  ];
  rules.forEach(function(r, i){
    const y = 154 + i*22;
    if (r[0]) s += t(334, y, r[0] + ':', {size:10, fill:r[2], weight:800, anchor:'start'});
    s += t(334 + (r[0] ? 52 : 8), y, r[1], {size:9, fill:INK3, anchor:'start'});
  });
  s += t(433, 250, '4s fills BEFORE 3d — and empties first too.', {size:9, fill:RO, weight:700});
  return svg(W, H, s);
});

V.reg('orbitalBox', function(o){
  o = o || {};
  const conf = o.conf || [
    { lab:'1s', n:2 }, { lab:'2s', n:2 }, { lab:'2p', n:3, e:[1,1,1] }
  ];
  const title = o.title || 'Nitrogen  1s² 2s² 2p³';
  const note  = o.note  || 'Hund’s rule: the three 2p electrons spread out with parallel spins.';
  const W = 460, H = 150;
  let s = '';
  let x = 60;
  conf.forEach(function(g){
    const boxes = g.n;
    const fills = g.e || Array(boxes).fill(2);
    for (let i = 0; i < boxes; i++){
      const bx = x + i*30;
      s += rect(bx, 54, 26, 26, {r:4, fill:SURF, c:INK3, w:1.4});
      const f = fills[i];
      if (f >= 1){
        s += path('M'+(bx+8)+' 74 L'+(bx+8)+' 60 M'+(bx+5)+' 63 L'+(bx+8)+' 60 L'+(bx+11)+' 63', {c:A, w:1.6});
      }
      if (f >= 2){
        s += path('M'+(bx+18)+' 60 L'+(bx+18)+' 74 M'+(bx+15)+' 71 L'+(bx+18)+' 74 L'+(bx+21)+' 71', {c:VI, w:1.6});
      }
    }
    s += t(x + boxes*15 - 2, 98, g.lab, {size:11.5, fill:INK, weight:700, mono:true});
    x += boxes*30 + 26;
  });
  s += t(W/2, 28, title, {size:12, fill:INK2, weight:700});
  s += t(W/2, 124, note, {size:10, fill:INK3, style:'italic'});
  s += t(W/2, 140, '↑ = spin +½    ↓ = spin −½', {size:9, fill:INK3, mono:true});
  return svg(W, H, s);
});

/* ---------------- CH 8 periodic trends ---------------- */

V.reg('periodicTrends', function(o){
  o = o || {};
  const which = o.which || 'radius';
  const W = 560, H = 300;
  let s = defsArrow('ptA', RO) + defsArrow('ptB', A);
  // schematic table
  const cw = 26, chh = 24, ox = 60, oy = 62;
  for (let p = 1; p <= 7; p++){
    for (let g = 1; g <= 18; g++){
      if (p === 1 && g > 1 && g < 18) continue;
      if ((p === 2 || p === 3) && g > 2 && g < 13) continue;
      s += rect(ox + (g-1)*cw, oy + (p-1)*chh, cw-2, chh-2,
        {r:2.5, fill:SURF2, c:LINE, w:.8, op:.75});
    }
  }
  const info = {
    radius: { name:'ATOMIC RADIUS', across:'DECREASES →', down:'INCREASES ↓',
      why1:'Across: more protons pull the same shell tighter',
      why2:'Down: a whole new shell is added each period' },
    ie: { name:'IONIZATION ENERGY', across:'INCREASES →', down:'DECREASES ↓',
      why1:'Across: electrons held tighter, harder to remove',
      why2:'Down: outer electron is farther out and shielded' },
    en: { name:'ELECTRONEGATIVITY', across:'INCREASES →', down:'DECREASES ↓',
      why1:'Across: stronger pull on a shared pair',
      why2:'Down: bonding pair is farther from the nucleus' },
    ea: { name:'ELECTRON AFFINITY', across:'more NEGATIVE →', down:'less negative ↓',
      why1:'Across: adding an electron releases more energy',
      why2:'Down: the added electron sits farther out' }
  }[which];

  // across arrow
  s += line(ox, oy - 14, ox + 18*cw - 2, oy - 14, {c:A, w:2.4, marker:'ptB'});
  s += t(ox + 9*cw, oy - 22, info.across, {size:11, fill:A, weight:800});
  // down arrow
  s += line(ox - 16, oy, ox - 16, oy + 7*chh - 2, {c:RO, w:2.4, marker:'ptA'});
  s += t(ox - 26, oy + 3.5*chh, info.down, {size:11, fill:RO, weight:800, rotate:-90});

  s += t(280, 26, info.name, {size:13.5, fill:INK, weight:800});
  s += t(150, 44, 'the two directions that matter', {size:9.5, fill:INK3, style:'italic', anchor:'middle'});

  s += rect(60, 246, 468, 46, {r:9, fill:SURF, c:LINE, w:1.2});
  s += t(70, 264, '→ ' + info.why1, {size:10, fill:A, anchor:'start', weight:600});
  s += t(70, 282, '↓ ' + info.why2, {size:10, fill:RO, anchor:'start', weight:600});

  // Zeff note
  s += rect(320, 62, 208, 62, {r:9, fill:'var(--violet-soft)'});
  s += t(424, 82, 'The one cause behind it all', {size:9.5, fill:VI, weight:700});
  s += t(424, 100, 'Z_eff = Z − shielding', {size:12, fill:VI, weight:800, mono:true});
  s += t(424, 116, 'effective nuclear charge', {size:8.5, fill:INK3, style:'italic'});
  return svg(W, H, s);
});

V.reg('radiusChart', function(){
  const PTd = window.PT;
  const W = 540, H = 280;
  const pick = [3,4,5,6,7,8,9,11,12,13,14,15,16,17,19,20,31,32,33,34,35];
  const pts = pick.map(function(z){ const e = PTd.byZ[z]; return [z, e.radius]; });
  const P = plot({
    w:W, h:H, xmin:0, xmax:38, ymin:0, ymax:280,
    xlab:'atomic number  Z', ylab:'atomic radius (pm)',
    xticks:[[3,'Li'],[11,'Na'],[19,'K'],[10,'Ne'],[18,'Ar'],[36,'Kr']],
    yticks:[[50,'50'],[100,'100'],[150,'150'],[200,'200'],[250,'250']],
    series:[{ pts:pts, c:A, w:2.2, dots:pts, dotR:3 }]
  });
  let s = P.body;
  s += t(W/2, 16, 'Atomic radius is periodic — it resets at every alkali metal', {size:11.5, fill:INK2, weight:700});
  [[3,167,'Li'],[11,190,'Na'],[19,243,'K']].forEach(function(p){
    s += t(P.xs(p[0]), P.ys(p[1]) - 10, p[2], {size:10, fill:RO, weight:800});
  });
  [[9,42,'F'],[17,79,'Cl'],[35,94,'Br']].forEach(function(p){
    s += t(P.xs(p[0]), P.ys(p[1]) + 16, p[2], {size:10, fill:VI, weight:800});
  });
  s += t(P.xs(24), P.ys(240), 'peaks = group 1 (new shell)', {size:9.5, fill:RO, weight:600});
  s += t(P.xs(26), P.ys(30), 'valleys = right side of a period', {size:9.5, fill:VI, weight:600});
  return svg(W, H, s);
});

V.reg('ieChart', function(){
  const PTd = window.PT;
  const W = 540, H = 336;
  const pts = [];
  for (let z = 1; z <= 20; z++) pts.push([z, PTd.byZ[z].ie1]);
  const P = plot({
    w:W, h:280, xmin:0, xmax:21, ymin:0, ymax:2600,
    xlab:'atomic number  Z', ylab:'first ionization energy (kJ/mol)',
    xticks:[[1,'H'],[5,'B'],[10,'Ne'],[15,'P'],[20,'Ca']],
    yticks:[[500,'500'],[1000,'1000'],[1500,'1500'],[2000,'2000'],[2500,'2500']],
    series:[{ pts:pts, c:VI, w:2.2, dots:pts, dotR:3 }]
  });
  let s = P.body;
  s += t(W/2, 16, 'First ionization energy across periods 1–4', {size:11.5, fill:INK2, weight:700});
  [[2,2372,'He'],[10,2081,'Ne'],[18,1521,'Ar']].forEach(function(p){
    s += t(P.xs(p[0]), P.ys(p[1]) - 8, p[2], {size:10, fill:GR, weight:800});
  });
  [[3,520,'Li'],[11,496,'Na'],[19,419,'K']].forEach(function(p){
    s += t(P.xs(p[0]), P.ys(p[1]) + 16, p[2], {size:10, fill:RO, weight:800});
  });
  s += rect(56, 284, 428, 46, {r:8, fill:SURF, c:LINE, w:1.1});
  s += t(270, 300, 'Peaks = noble gases (full shell) · Troughs = alkali metals (loose e⁻)', {size:9.5, fill:INK2, weight:700});
  s += t(270, 318, 'Small dips at B and O break the otherwise steady increase', {size:9, fill:INK3, style:'italic'});
  return svg(W, H, s);
});

V.reg('ieExceptions', function(){
  const W = 540, H = 210;
  let s = '';
  function panel(x, title, a, b, why, c){
    let r = rect(x, 40, 250, 120, {r:11, fill:SURF, c:c, w:1.5});
    r += t(x+125, 60, title, {size:11, fill:c, weight:800});
    r += t(x+125, 82, a, {size:10.5, fill:INK, mono:true, weight:700});
    r += t(x+125, 100, b, {size:10.5, fill:INK, mono:true, weight:700});
    r += t(x+125, 126, why[0], {size:9.5, fill:INK3});
    r += t(x+125, 141, why[1], {size:9.5, fill:INK3});
    return r;
  }
  s += panel(16, 'Be → B  (IE drops)',
    'Be  [He]2s²   IE = 899', 'B   [He]2s²2p¹  IE = 801',
    ['B’s electron leaves a 2p orbital, which is', 'higher in energy and easier to remove.'], AM);
  s += panel(276, 'N → O  (IE drops)',
    'N  [He]2s²2p³   IE = 1402', 'O  [He]2s²2p⁴   IE = 1314',
    ['O has a PAIRED 2p electron; repulsion in', 'that pair makes removal easier.'], VI);
  s += t(270, 24, 'Two exceptions to the “IE increases across a period” rule', {size:12, fill:INK2, weight:700});
  s += t(270, 186, 'Both come from sub-shell structure — half-filled and fully-filled sets are extra stable.',
    {size:10, fill:INK3, style:'italic'});
  s += t(270, 202, 'Expect at least one exam question on exactly these two.', {size:10, fill:RO, weight:700});
  return svg(W, H, s);
});

V.reg('isoelectronic', function(){
  const W = 540, H = 190;
  let s = '';
  const items = [
    { ion:'N³⁻', z:7,  r:146, c:VI },
    { ion:'O²⁻', z:8,  r:140, c:VI },
    { ion:'F⁻',  z:9,  r:133, c:VI },
    { ion:'Ne',  z:10, r:112, c:INK3 },
    { ion:'Na⁺', z:11, r:95,  c:RO },
    { ion:'Mg²⁺',z:12, r:65,  c:RO },
    { ion:'Al³⁺',z:13, r:50,  c:RO }
  ];
  items.forEach(function(it, i){
    const cx = 60 + i*72, cy = 96;
    const rr = it.r / 3.2;
    s += circ(cx, cy, rr, {fill:it.c, op:.22, c:it.c, w:1.6});
    s += t(cx, cy + 4, it.ion, {size:11.5, fill:it.c, weight:800});
    s += t(cx, 154, 'Z = ' + it.z, {size:9.5, fill:INK3, mono:true});
    s += t(cx, 167, it.r + ' pm', {size:9, fill:INK2, mono:true, weight:600});
  });
  s += t(270, 24, 'Isoelectronic series — all have 10 electrons', {size:12, fill:INK2, weight:700});
  s += t(270, 40, 'Same electron count, different proton count', {size:9.5, fill:INK3, style:'italic'});
  s += t(270, 184, 'More protons pulling the SAME 10 electrons ⟶ smaller ion. Radius shrinks left to right.',
    {size:10, fill:RO, weight:600});
  return svg(W, H, s);
});

})();

/* ==================================================================
   Part 3 — chapters 9-11 (bonding, structure, liquids & solids)
   ================================================================== */
(function(){
'use strict';
const V = window.V, h = V.h;
const { svg, t, line, rect, circ, ell, path, defsArrow, chip, plot, samples } = h;
const A=h.A, VI=h.VI, AM=h.AM, RO=h.RO, GR=h.GR, BL=h.BL,
      INK=h.INK, INK2=h.INK2, INK3=h.INK3, LINE=h.LINE, SURF=h.SURF, SURF2=h.SURF2;

/* --- helper: draw an atom with lone-pair dots --- */
function atomDot(cx, cy, sym, dots, color, r){
  r = r || 15;
  let s = t(cx, cy + 6, sym, {size:17, fill:color||INK, weight:700});
  const pos = { top:[0,-r-2], bot:[0,r+4], left:[-r-4,2], right:[r+4,2] };
  for (const k in dots){
    const n = dots[k], p = pos[k];
    if (!n) continue;
    const horiz = (k === 'top' || k === 'bot');
    for (let i = 0; i < n; i++){
      const off = (n === 1) ? 0 : (i === 0 ? -4 : 4);
      const dx = cx + p[0] + (horiz ? off : 0);
      const dy = cy + p[1] + (horiz ? 0 : off);
      s += circ(dx, dy, 2.3, {fill:color||INK});
    }
  }
  return s;
}
V.h.atomDot = atomDot;

V.reg('lewisSymbols', function(){
  const W = 580, H = 180;
  let s = '';
  const row = [
    { sym:'Li', v:1, d:{right:1} }, { sym:'Be', v:2, d:{right:1, left:1} },
    { sym:'B',  v:3, d:{right:1, left:1, top:1} }, { sym:'C', v:4, d:{right:1,left:1,top:1,bot:1} },
    { sym:'N',  v:5, d:{right:2, left:1, top:1, bot:1} },
    { sym:'O',  v:6, d:{right:2, left:2, top:1, bot:1} },
    { sym:'F',  v:7, d:{right:2, left:2, top:2, bot:1} },
    { sym:'Ne', v:8, d:{right:2, left:2, top:2, bot:2} }
  ];
  row.forEach(function(e, i){
    const cx = 54 + i*68, cy = 84;
    s += atomDot(cx, cy, e.sym, e.d, INK);
    s += t(cx, 126, e.v + ' valence e⁻', {size:9, fill:INK3});
    s += t(cx, 46, 'Group ' + (e.v <= 2 ? e.v + 'A' : (e.v + 2) + 'A'), {size:8.5, fill:A, weight:700});
  });
  s += t(290, 24, 'Lewis symbols: one dot per valence electron', {size:12, fill:INK2, weight:700});
  s += t(290, 152, 'For main-group elements the group number gives the valence count directly.',
    {size:10, fill:INK3, style:'italic'});
  s += t(290, 168, 'Fill one dot on each side before pairing any up.', {size:10, fill:RO, weight:600});
  return svg(W, H, s);
});

V.reg('lewisSteps', function(){
  const W = 600, H = 300;
  let s = defsArrow('lsA', A);
  const steps = [
    ['1', 'Count TOTAL valence electrons', 'add e⁻ for negative charge, subtract for positive'],
    ['2', 'Pick the central atom', 'least electronegative; never hydrogen'],
    ['3', 'Connect with single bonds', 'each bond uses 2 electrons'],
    ['4', 'Fill octets on OUTER atoms first', 'H stops at 2'],
    ['5', 'Put leftovers on the central atom', 'as lone pairs'],
    ['6', 'Short on octets? make double/triple bonds', 'move an outer lone pair into a bond']
  ];
  steps.forEach(function(st, i){
    const y = 44 + i*38;
    s += circ(36, y, 13, {fill:A});
    s += t(36, y + 4.5, st[0], {size:12, fill:SURF, weight:800});
    s += t(60, y - 2, st[1], {size:11.5, fill:INK, weight:700, anchor:'start'});
    s += t(60, y + 13, st[2], {size:9.5, fill:INK3, anchor:'start', style:'italic'});
    if (i < steps.length - 1) s += line(36, y + 14, 36, y + 24, {c:LINE, w:1.5});
  });
  s += t(300, 22, 'Building any Lewis structure — six steps, every time', {size:12.5, fill:INK2, weight:700});

  // worked mini-example CO2
  s += rect(378, 40, 210, 224, {r:11, fill:SURF2, c:LINE, w:1.2});
  s += t(483, 60, 'Example: CO₂', {size:11, fill:INK2, weight:700});
  s += t(483, 78, '4 + 6(2) = 16 e⁻', {size:10, fill:A, mono:true, weight:700});
  s += t(483, 96, 'C is central', {size:9.5, fill:INK3});
  // draw O=C=O
  const cy = 140;
  s += atomDot(410, cy, 'O', {top:2, bot:2}, INK, 13);
  s += atomDot(483, cy, 'C', {}, INK, 13);
  s += atomDot(556, cy, 'O', {top:2, bot:2}, INK, 13);
  [[-1,3],[-1,-3],[1,3],[1,-3]].forEach(function(p){
    const x1 = 483 + p[0]*22, x2 = 483 + p[0]*48;
    s += line(x1, cy - 4 + p[1], x2, cy - 4 + p[1], {c:INK, w:1.8});
  });
  s += t(483, 178, 'Two double bonds', {size:9.5, fill:GR, weight:700});
  s += t(483, 194, '8 e⁻ in bonds + 8 in lone pairs', {size:9, fill:INK3});
  s += t(483, 210, '= 16 ✓', {size:10, fill:GR, weight:800, mono:true});
  s += t(483, 236, 'Single bonds alone would leave', {size:8.5, fill:INK3});
  s += t(483, 248, 'carbon with only 4 electrons.', {size:8.5, fill:INK3});
  return svg(W, H, s);
});

V.reg('formalCharge', function(){
  const W = 600, H = 250;
  let s = '';
  s += rect(150, 24, 300, 34, {r:8, fill:'var(--accent-soft)'});
  s += t(300, 46, 'FC = (valence e⁻) − (lone e⁻) − ½(bonding e⁻)', {size:12.5, fill:'var(--accent-ink)', weight:800, mono:true});

  function struct(x, title, atoms, bonds, fcs, verdict, vc){
    let r = t(x + 90, 84, title, {size:11, fill:INK2, weight:700});
    bonds.forEach(function(b){
      for (let k = 0; k < b[4]; k++){
        const off = (b[4] === 1) ? 0 : (k === 0 ? -3 : 3);
        const vert = Math.abs(b[2]-b[0]) < Math.abs(b[3]-b[1]);
        r += line(x + b[0] + (vert?off:0), b[1] + (vert?0:off),
                  x + b[2] + (vert?off:0), b[3] + (vert?0:off), {c:INK, w:1.8});
      }
    });
    atoms.forEach(function(a){ r += atomDot(x + a[0], a[1], a[2], a[3] || {}, INK, 13); });
    fcs.forEach(function(f){
      r += t(x + f[0], f[1], f[2], {size:10.5, fill: f[2] === '0' ? GR : RO, weight:800, mono:true});
    });
    r += rect(x + 12, 194, 156, 24, {r:6, fill: vc === GR ? 'var(--green-soft)' : 'var(--rose-soft)'});
    r += t(x + 90, 210, verdict, {size:9.5, fill:vc, weight:700});
    return r;
  }
  // CO2 correct: O=C=O
  s += struct(20, 'O=C=O  (both double)',
    [[24,140,'O',{top:2,bot:2}],[90,140,'C',{}],[156,140,'O',{top:2,bot:2}]],
    [[38,140,76,140,2],[104,140,142,140,2]],
    [[24,112,'0'],[90,112,'0'],[156,112,'0']],
    'All zero — BEST structure', GR);
  // alternate: O-C≡O
  s += struct(210, 'O−C≡O  (single + triple)',
    [[24,140,'O',{top:2,bot:2,left:2}],[90,140,'C',{}],[156,140,'O',{top:1}]],
    [[38,140,76,140,1],[104,140,142,140,3]],
    [[24,112,'−1'],[90,112,'0'],[156,112,'+1']],
    'Charges present — worse', RO);
  // bad: expanded
  s += struct(400, 'Formal charge scoring rules',
    [], [], [],
    'Prefer FC closest to zero', GR);
  const rules = ['• Smallest magnitudes win', '• Sum of FC = overall charge', '• Negative FC belongs on the', '  MORE electronegative atom'];
  rules.forEach(function(rr, i){
    s += t(412, 118 + i*17, rr, {size:9.5, fill:INK3, anchor:'start'});
  });
  s += t(300, 236, 'Formal charge is bookkeeping, not real charge — it just ranks competing structures.',
    {size:10, fill:INK3, style:'italic'});
  return svg(W, H, s);
});

V.reg('resonance', function(){
  const W = 580, H = 220;
  let s = defsArrow('rsA', VI);
  function ozone(x, dbLeft){
    let r = '';
    const A1 = [x, 120], B = [x + 48, 92], C = [x + 96, 120];
    // bonds
    for (let k = 0; k < (dbLeft ? 2 : 1); k++){
      const o = dbLeft ? (k ? 3 : -3) : 0;
      r += line(A1[0]+10, A1[1]-4+o, B[0]-10, B[1]+6+o, {c:INK, w:1.8});
    }
    for (let k = 0; k < (dbLeft ? 1 : 2); k++){
      const o = dbLeft ? 0 : (k ? 3 : -3);
      r += line(B[0]+10, B[1]+6+o, C[0]-10, C[1]-4+o, {c:INK, w:1.8});
    }
    r += atomDot(A1[0], A1[1], 'O', dbLeft ? {bot:2, left:2} : {bot:2, left:2, top:1}, INK, 12);
    r += atomDot(B[0],  B[1],  'O', {top:2}, INK, 12);
    r += atomDot(C[0],  C[1],  'O', dbLeft ? {bot:2, right:2, top:1} : {bot:2, right:2}, INK, 12);
    r += t(A1[0], 100, dbLeft ? '0' : '−1', {size:10, fill: dbLeft?GR:RO, weight:800, mono:true});
    r += t(C[0], 100, dbLeft ? '−1' : '0', {size:10, fill: dbLeft?RO:GR, weight:800, mono:true});
    r += t(B[0], 72, '+1', {size:10, fill:RO, weight:800, mono:true});
    return r;
  }
  s += ozone(40, true);
  s += line(184, 110, 224, 110, {c:VI, w:2, marker:'rsA'});
  s += line(224, 110, 184, 110, {c:VI, w:2, marker:'rsA'});
  s += t(204, 96, 'double-headed', {size:8.5, fill:VI, weight:700});
  s += ozone(240, false);

  // hybrid
  s += t(468, 60, 'REAL molecule', {size:10.5, fill:GR, weight:800});
  const bx = 420;
  s += path('M'+(bx+10)+' 116 L'+(bx+38)+' 96', {c:INK, w:1.8});
  s += path('M'+(bx+10)+' 122 L'+(bx+38)+' 102', {c:INK, w:1.8, dash:'3 3'});
  s += path('M'+(bx+58)+' 96 L'+(bx+86)+' 116', {c:INK, w:1.8});
  s += path('M'+(bx+58)+' 102 L'+(bx+86)+' 122', {c:INK, w:1.8, dash:'3 3'});
  s += atomDot(bx, 120, 'O', {}, INK, 12);
  s += atomDot(bx+48, 92, 'O', {}, INK, 12);
  s += atomDot(bx+96, 120, 'O', {}, INK, 12);
  s += t(bx+48, 142, 'both bonds identical', {size:9, fill:GR, weight:700});
  s += t(bx+48, 155, '1.5 bonds each', {size:9, fill:INK3, mono:true});

  s += t(290, 26, 'Resonance: when one Lewis structure is not enough', {size:12, fill:INK2, weight:700});
  s += rect(30, 178, 520, 34, {r:8, fill:'var(--violet-soft)'});
  s += t(290, 194, 'The molecule does NOT flip back and forth between structures.', {size:10.5, fill:VI, weight:700});
  s += t(290, 208, 'It is a single average — the resonance hybrid. Measured O–O bonds are equal length.', {size:9.5, fill:INK3});
  return svg(W, H, s);
});

V.reg('vseprShapes', function(){
  const W = 640, H = 616;
  let s = '';
  const cx0 = 76, cy0 = 104, COLW = 156, ROWH = 134;
  function draw(cx, cy, bonds, lps, label, ang, sn){
    let r = '';
    const R = 30;
    bonds.forEach(function(a){
      const rad = a * Math.PI / 180;
      const ex = cx + R*Math.cos(rad), ey = cy + R*Math.sin(rad);
      r += line(cx, cy, ex, ey, {c:INK2, w:2});
      r += circ(ex, ey, 8, {fill:SURF2, c:INK3, w:1.3});
    });
    lps.forEach(function(a){
      const rad = a * Math.PI / 180;
      const ex = cx + 22*Math.cos(rad), ey = cy + 22*Math.sin(rad);
      r += ell(ex, ey, 12, 8, {fill:VI, op:.28, c:VI, w:1.2, rot:a});
      r += circ(ex - 3.5*Math.sin(rad), ey + 3.5*Math.cos(rad), 2, {fill:VI});
      r += circ(ex + 3.5*Math.sin(rad), ey - 3.5*Math.cos(rad), 2, {fill:VI});
    });
    r += circ(cx, cy, 11, {fill:'var(--accent-soft)', c:A, w:1.6});
    r += t(cx, cy + 4, 'A', {size:11, fill:'var(--accent-ink)', weight:800});
    r += t(cx, cy - 46, 'SN ' + sn, {size:8.5, fill:VI, weight:700});
    r += t(cx, cy + 54, label, {size:10, fill:INK, weight:700});
    r += t(cx, cy + 67, ang, {size:8.5, fill:INK3, mono:true});
    return r;
  }
  const items = [
    { b:[0,180], l:[], lab:'linear', ang:'180°', sn:2 },
    { b:[-90,30,150], l:[], lab:'trigonal planar', ang:'120°', sn:3 },
    { b:[30,150], l:[-90], lab:'bent', ang:'<120°', sn:3 },
    { b:[-90,30,150,270], l:[], lab:'tetrahedral', ang:'109.5°', sn:4 },
    { b:[30,150,270], l:[-90], lab:'trigonal pyramidal', ang:'~107°', sn:4 },
    { b:[35,145], l:[-60,-120], lab:'bent', ang:'~104.5°', sn:4 },
    { b:[-90,90,0,120,240], l:[], lab:'trig. bipyramidal', ang:'90°, 120°', sn:5 },
    { b:[-90,90,0,180], l:[240], lab:'seesaw', ang:'<90°, <120°', sn:5 },
    { b:[-90,90,0], l:[150,210], lab:'T-shaped', ang:'<90°', sn:5 },
    { b:[-90,90], l:[0,150,210], lab:'linear', ang:'180°', sn:5 },
    { b:[0,60,120,180,240,300], l:[], lab:'octahedral', ang:'90°', sn:6 },
    { b:[0,60,120,180,300], l:[240], lab:'square pyramidal', ang:'<90°', sn:6 },
    { b:[0,60,180,240], l:[120,300], lab:'square planar', ang:'90°', sn:6 }
  ];
  items.forEach(function(it, i){
    const col = i % 4, row = Math.floor(i / 4);
    s += draw(cx0 + col*COLW, cy0 + row*ROWH, it.b, it.l, it.lab, it.ang, it.sn);
  });
  s += rect(268, 512, 344, 88, {r:11, fill:SURF, c:LINE, w:1.3});
  s += t(440, 532, 'The two-name trap', {size:11, fill:RO, weight:800});
  s += t(282, 552, 'ELECTRON arrangement counts lone pairs.', {size:9.5, fill:INK3, anchor:'start'});
  s += t(282, 568, 'MOLECULAR shape only counts atoms.', {size:9.5, fill:INK3, anchor:'start'});
  s += t(282, 586, 'H₂O: tetrahedral arrangement, BENT shape.', {size:9.5, fill:RO, anchor:'start', weight:700});
  s += t(320, 24, 'Every VSEPR geometry  ·  purple lobes = lone pairs', {size:12, fill:INK2, weight:700});
  s += t(320, 42, 'Steric number SN = (atoms bonded) + (lone pairs on the central atom)', {size:9.5, fill:INK3, mono:true});
  return svg(W, H, s);
});

V.reg('polarity', function(){
  const W = 580, H = 250;
  let s = defsArrow('poA', RO);
  function mol(x, y, title, atoms, dipoles, net, verdict, vc){
    let r = t(x, y - 46, title, {size:11, fill:INK2, weight:700});
    atoms.forEach(function(a){
      if (a[3]) r += line(x, y, x + a[0], y + a[1], {c:INK2, w:2});
    });
    atoms.forEach(function(a){
      r += circ(x + a[0], y + a[1], a[4] || 13, {fill: a[5] || SURF2, c:INK3, w:1.4});
      r += t(x + a[0], y + a[1] + 4, a[2], {size:11, fill:INK, weight:700});
    });
    dipoles.forEach(function(d){
      r += line(x + d[0], y + d[1], x + d[2], y + d[3], {c:RO, w:1.8, marker:'poA'});
    });
    if (net) r += line(x + net[0], y + net[1], x + net[2], y + net[3], {c:GR, w:2.6, marker:'poA'});
    r += rect(x - 74, y + 52, 148, 24, {r:6, fill: vc === GR ? 'var(--green-soft)' : 'var(--rose-soft)'});
    r += t(x, y + 68, verdict, {size:9.5, fill:vc, weight:700});
    return r;
  }
  // CO2 - linear, cancels
  s += mol(110, 96, 'CO₂ — linear',
    [[-44,0,'O',1,13,'var(--rose-soft)'],[0,0,'C',0,13],[44,0,'O',1,13,'var(--rose-soft)']],
    [[-6,-22,-40,-22],[6,-22,40,-22]], null,
    'NONPOLAR — dipoles cancel', RO);
  // H2O - bent, adds
  s += mol(300, 96, 'H₂O — bent',
    [[-38,26,'H',1,11,SURF2],[0,-8,'O',0,14,'var(--rose-soft)'],[38,26,'H',1,11,SURF2]],
    [[-30,10,-8,-14],[30,10,8,-14]], [0,-24,0,-46],
    'POLAR — dipoles add up', GR);
  // CCl4
  s += mol(490, 96, 'CCl₄ — tetrahedral',
    [[-36,24,'Cl',1,12,'var(--rose-soft)'],[36,24,'Cl',1,12,'var(--rose-soft)'],
     [0,-34,'Cl',1,12,'var(--rose-soft)'],[0,0,'C',0,13]],
    [], null, 'NONPOLAR — symmetric', RO);

  s += rect(24, 190, 532, 50, {r:9, fill:SURF, c:LINE, w:1.2});
  s += t(290, 208, 'Two conditions for a POLAR molecule', {size:11, fill:INK2, weight:700});
  s += t(290, 226, '1. polar bonds (ΔEN ≳ 0.4)   AND   2. an asymmetric shape so they do not cancel',
    {size:10, fill:INK3});
  s += t(290, 24, 'Bond polarity vs MOLECULAR polarity — shape decides', {size:12, fill:INK2, weight:700});
  return svg(W, H, s);
});

V.reg('electronegScale', function(){
  const W = 560, H = 180;
  let s = '';
  const x0 = 60, x1 = 500;
  s += line(x0, 92, x1, 92, {c:INK3, w:2});
  const bands = [
    { a:0,   b:0.4, lab:'NONPOLAR covalent',  c:BL,  ex:'H–H, Cl–Cl' },
    { a:0.4, b:1.8, lab:'POLAR covalent',     c:VI,  ex:'H–Cl, O–H' },
    { a:1.8, b:3.3, lab:'IONIC',              c:RO,  ex:'Na–Cl, K–F' }
  ];
  bands.forEach(function(b){
    const bx = x0 + (b.a/3.3)*(x1-x0), bw = ((b.b-b.a)/3.3)*(x1-x0);
    s += rect(bx, 76, bw, 32, {r:5, fill:b.c, op:.22, c:b.c, w:1.3});
    s += t(bx + bw/2, 66, b.lab, {size:10, fill:b.c, weight:800});
    s += t(bx + bw/2, 126, b.ex, {size:9.5, fill:INK3, mono:true});
  });
  [0, 0.4, 1.8, 3.3].forEach(function(v){
    const vx = x0 + (v/3.3)*(x1-x0);
    s += line(vx, 108, vx, 116, {c:INK3, w:1.4});
    s += t(vx, 150, String(v), {size:10, fill:INK2, weight:700, mono:true});
  });
  s += t(280, 168, 'ΔEN  =  |EN₁ − EN₂|', {size:11, fill:INK2, weight:700, mono:true});
  s += t(280, 24, 'Bond type is a spectrum, not three boxes', {size:12, fill:INK2, weight:700});
  s += t(280, 42, 'The cutoffs are conventions — 1.7 and 2.0 are also used', {size:9.5, fill:INK3, style:'italic'});
  return svg(W, H, s);
});

V.reg('hybridization', function(){
  const W = 600, H = 250;
  let s = defsArrow('hyA', A);
  const kinds = [
    { x:20,  name:'sp',   sn:2, geo:'linear',          angs:[0,180],           ex:'BeCl₂, C in C₂H₂', c:A },
    { x:210, name:'sp²',  sn:3, geo:'trigonal planar', angs:[-90,30,150],      ex:'BF₃, C in C₂H₄',  c:VI },
    { x:400, name:'sp³',  sn:4, geo:'tetrahedral',     angs:[-90,30,150,270],  ex:'CH₄, NH₃, H₂O',   c:GR }
  ];
  kinds.forEach(function(k){
    const cx = k.x + 90, cy = 118;
    s += rect(k.x, 44, 180, 178, {r:11, fill:SURF, c:k.c, w:1.4});
    k.angs.forEach(function(a){
      const rad = a*Math.PI/180;
      s += ell(cx + 26*Math.cos(rad), cy + 26*Math.sin(rad), 22, 11,
        {fill:k.c, op:.28, c:k.c, w:1.3, rot:a});
    });
    s += circ(cx, cy, 10, {fill:SURF, c:INK3, w:1.4});
    s += t(cx, 68, k.name + '  ·  SN ' + k.sn, {size:12, fill:k.c, weight:800, mono:true});
    s += t(cx, 178, k.geo, {size:10, fill:INK2, weight:700});
    s += t(cx, 194, k.angs.length + ' hybrid orbitals', {size:9, fill:INK3});
    s += t(cx, 210, k.ex, {size:9, fill:INK3, mono:true});
  });
  s += t(300, 24, 'Hybridization = mixing atomic orbitals to match the observed geometry', {size:12, fill:INK2, weight:700});
  s += t(300, 240, 'Shortcut: steric number 2 → sp,  3 → sp²,  4 → sp³,  5 → sp³d,  6 → sp³d²',
    {size:10.5, fill:RO, weight:700, mono:true});
  return svg(W, H, s);
});

V.reg('sigmaPi', function(){
  const W = 560, H = 240;
  let s = '';
  // sigma
  s += t(140, 30, 'SIGMA (σ) bond', {size:12, fill:A, weight:800});
  s += t(140, 46, 'head-on overlap along the axis', {size:9.5, fill:INK3, style:'italic'});
  s += ell(96, 100, 30, 20, {fill:A, op:.28, c:A, w:1.5});
  s += ell(184, 100, 30, 20, {fill:A, op:.28, c:A, w:1.5});
  s += ell(140, 100, 22, 17, {fill:A, op:.5});
  s += circ(96, 100, 3, {fill:INK});
  s += circ(184, 100, 3, {fill:INK});
  s += line(60, 100, 220, 100, {c:LINE, w:1, dash:'3 3'});
  s += t(140, 140, 'electron density ON the internuclear axis', {size:9.5, fill:INK3});
  s += t(140, 155, 'free rotation · stronger', {size:9.5, fill:A, weight:700});

  // pi
  s += t(400, 30, 'PI (π) bond', {size:12, fill:VI, weight:800});
  s += t(400, 46, 'side-on overlap of parallel p orbitals', {size:9.5, fill:INK3, style:'italic'});
  s += ell(360, 78, 26, 14, {fill:VI, op:.28, c:VI, w:1.5});
  s += ell(360, 122, 26, 14, {fill:VI, op:.28, c:VI, w:1.5});
  s += ell(440, 78, 26, 14, {fill:VI, op:.28, c:VI, w:1.5});
  s += ell(440, 122, 26, 14, {fill:VI, op:.28, c:VI, w:1.5});
  s += ell(400, 78, 20, 12, {fill:VI, op:.45});
  s += ell(400, 122, 20, 12, {fill:VI, op:.45});
  s += circ(360, 100, 3, {fill:INK});
  s += circ(440, 100, 3, {fill:INK});
  s += line(340, 100, 460, 100, {c:INK, w:1.8});
  s += t(400, 155, 'density ABOVE and BELOW the axis', {size:9.5, fill:INK3});
  s += t(400, 170, 'no rotation · weaker', {size:9.5, fill:VI, weight:700});

  s += rect(24, 186, 512, 46, {r:9, fill:SURF2, c:LINE, w:1.2});
  s += t(280, 204, 'single bond = 1 σ    double = 1 σ + 1 π    triple = 1 σ + 2 π',
    {size:11.5, fill:INK, weight:800, mono:true});
  s += t(280, 222, 'The FIRST bond between two atoms is always sigma. Extra bonds are always pi.',
    {size:9.5, fill:INK3, style:'italic'});
  return svg(W, H, s);
});

V.reg('moDiagram', function(o){
  o = o || {};
  const which = o.which || 'O2';
  const W = 480, H = 340;
  let s = '';
  const cx = 240, lx = 82, rx = 398;

  const cfg = {
    O2: { title:'O₂  molecular orbital diagram', ve:12, order:'σ2s σ*2s σ2p π2p π*2p σ*2p',
          bo:'BO = (8 − 4)/2 = 2', mag:'PARAMAGNETIC — 2 unpaired e⁻ in π*',
          sigmaBelowPi:true },
    N2: { title:'N₂  molecular orbital diagram', ve:10, order:'σ2s σ*2s π2p σ2p π*2p σ*2p',
          bo:'BO = (8 − 2)/2 = 3', mag:'DIAMAGNETIC — all electrons paired',
          sigmaBelowPi:false }
  }[which];

  // levels (y positions)
  const L = cfg.sigmaBelowPi
    ? [ {n:'σ*2p', y:44,  cap:2, w:60}, {n:'π*2p', y:76, cap:4, w:110},
        {n:'π2p',  y:150, cap:4, w:110}, {n:'σ2p',  y:118, cap:2, w:60},
        {n:'σ*2s', y:206, cap:2, w:60}, {n:'σ2s',   y:262, cap:2, w:60} ]
    : [ {n:'σ*2p', y:44,  cap:2, w:60}, {n:'π*2p', y:76, cap:4, w:110},
        {n:'σ2p',  y:118, cap:2, w:60}, {n:'π2p',  y:150, cap:4, w:110},
        {n:'σ*2s', y:206, cap:2, w:60}, {n:'σ2s',   y:262, cap:2, w:60} ];

  // atomic levels
  [[lx,'2p',96],[rx,'2p',96],[lx,'2s',236],[rx,'2s',236]].forEach(function(a){
    const w = a[1] === '2p' ? 56 : 26;
    if (a[1] === '2p'){
      for (let k = 0; k < 3; k++) s += line(a[0]-28+k*22, a[2], a[0]-10+k*22, a[2], {c:INK2, w:2.2});
    } else {
      s += line(a[0]-13, a[2], a[0]+13, a[2], {c:INK2, w:2.2});
    }
    s += t(a[0] + (a[0] === lx ? -44 : 44), a[2] + 4, a[1], {size:10, fill:INK3, mono:true});
  });
  s += t(lx, 22, 'atom A', {size:10.5, fill:INK3, weight:700});
  s += t(rx, 22, 'atom B', {size:10.5, fill:INK3, weight:700});
  s += t(cx, 22, 'molecular orbitals', {size:10.5, fill:A, weight:700});

  // fill electrons: bottom-up
  let left = cfg.ve;
  const sorted = L.slice().sort(function(a,b){ return b.y - a.y; });
  sorted.forEach(function(lv){
    const slots = lv.cap / 2;
    lv.fill = [];
    for (let i = 0; i < slots; i++) lv.fill.push(0);
    // Hund
    for (let pass = 1; pass <= 2 && left > 0; pass++){
      for (let i = 0; i < slots && left > 0; i++){ lv.fill[i]++; left--; }
    }
  });

  L.forEach(function(lv){
    const slots = lv.cap / 2;
    const anti = lv.n.indexOf('*') >= 0;
    for (let i = 0; i < slots; i++){
      const bx = cx - (slots-1)*26 + i*52;
      s += line(bx - 20, lv.y, bx + 20, lv.y, {c: anti ? RO : GR, w:2.4});
      const f = lv.fill[i] || 0;
      if (f >= 1) s += path('M'+(bx-8)+' '+(lv.y+9)+' L'+(bx-8)+' '+(lv.y-9)+
        ' M'+(bx-11)+' '+(lv.y-6)+' L'+(bx-8)+' '+(lv.y-9)+' L'+(bx-5)+' '+(lv.y-6), {c:INK, w:1.5});
      if (f >= 2) s += path('M'+(bx+8)+' '+(lv.y-9)+' L'+(bx+8)+' '+(lv.y+9)+
        ' M'+(bx+5)+' '+(lv.y+6)+' L'+(bx+8)+' '+(lv.y+9)+' L'+(bx+11)+' '+(lv.y+6), {c:INK, w:1.5});
    }
    s += t(cx - (slots-1)*26 - 32, lv.y + 4, lv.n, {size:9.5, fill: anti ? RO : GR, anchor:'end', mono:true, weight:700});
  });

  // connectors
  [[lx,96],[rx,96],[lx,236],[rx,236]].forEach(function(a){
    L.forEach(function(lv){
      const near = (a[1] === 96) ? (lv.n.indexOf('2p') > 0) : (lv.n.indexOf('2s') > 0);
      if (!near) return;
      s += line(a[0] + (a[0]===lx?18:-18), a[1], cx + (a[0]===lx?-56:56), lv.y, {c:LINE, w:.8, op:.45, dash:'2 3'});
    });
  });

  s += t(cx, 300, cfg.bo, {size:12, fill:A, weight:800, mono:true});
  s += t(cx, 318, cfg.mag, {size:10.5, fill: which === 'O2' ? RO : BL, weight:700});
  s += t(cx, 334, 'green = bonding (lower E)   ·   red = antibonding (higher E)', {size:8.5, fill:INK3});
  return svg(W, H, s);
});

/* ---------------- CH 11 liquids and solids ---------------- */

V.reg('imfLadder', function(){
  const W = 600, H = 300;
  let s = '';
  const forces = [
    { y:52,  name:'Ion–dipole',        str:'40–600', ex:'Na⁺ in water', c:RO,
      note:'ion + polar molecule (dissolving salts)' },
    { y:104, name:'Hydrogen bonding',  str:'10–40',  ex:'H₂O, NH₃, HF', c:VI,
      note:'H bonded to N, O, or F only' },
    { y:156, name:'Dipole–dipole',     str:'5–25',   ex:'HCl, CH₃Cl', c:A,
      note:'between permanent dipoles (polar molecules)' },
    { y:208, name:'London dispersion', str:'0.05–40',ex:'all molecules', c:GR,
      note:'temporary dipoles — grows with size / electrons' }
  ];
  forces.forEach(function(f, i){
    const w = 380 - i*0;
    s += rect(120, f.y - 18, 370, 40, {r:8, fill:f.c, op:.16});
    s += rect(120, f.y - 18, 370 * (1 - i*0.18), 40, {r:8, fill:f.c, op:.2});
    s += t(132, f.y + 1, f.name, {size:12, fill:f.c, weight:800, anchor:'start'});
    s += t(132, f.y + 15, f.note, {size:9, fill:INK3, anchor:'start'});
    s += t(478, f.y - 2, f.str + ' kJ/mol', {size:9.5, fill:INK2, anchor:'end', mono:true, weight:600});
    s += t(478, f.y + 12, f.ex, {size:9, fill:INK3, anchor:'end', mono:true});
  });
  s += t(300, 28, 'Intermolecular forces, strongest to weakest', {size:12.5, fill:INK2, weight:700});
  s += t(70, 130, 'STRONGER', {size:10, fill:RO, weight:800, rotate:-90});
  s += t(70, 200, 'weaker', {size:10, fill:GR, weight:800, rotate:-90});

  s += rect(28, 246, 544, 46, {r:9, fill:SURF2, c:LINE, w:1.2});
  s += t(300, 264, 'Every molecule has London dispersion. Only some also have the others.',
    {size:10.5, fill:INK2, weight:700});
  s += t(300, 281, 'Stronger IMFs ⟶ higher boiling point, higher viscosity, higher surface tension, LOWER vapor pressure.',
    {size:9.5, fill:INK3});
  return svg(W, H, s);
});

V.reg('hydrogenBond', function(){
  const W = 500, H = 230;
  let s = '';
  function water(cx, cy, rot){
    const rad = rot*Math.PI/180;
    function rp(dx, dy){
      return [cx + dx*Math.cos(rad) - dy*Math.sin(rad), cy + dx*Math.sin(rad) + dy*Math.cos(rad)];
    }
    const O = rp(0,0), H1 = rp(-24,18), H2 = rp(24,18);
    let r = line(O[0],O[1],H1[0],H1[1],{c:INK2,w:2}) + line(O[0],O[1],H2[0],H2[1],{c:INK2,w:2});
    r += circ(O[0],O[1],15,{fill:'var(--rose-soft)',c:RO,w:1.5});
    r += t(O[0],O[1]+5,'O',{size:13,fill:RO,weight:800});
    r += t(O[0]-20,O[1]-12,'δ−',{size:10,fill:RO,weight:800,mono:true});
    [H1,H2].forEach(function(Hp){
      r += circ(Hp[0],Hp[1],10,{fill:'var(--accent-soft)',c:A,w:1.4});
      r += t(Hp[0],Hp[1]+4,'H',{size:11,fill:A,weight:800});
    });
    r += t(H2[0]+16,H2[1]+6,'δ+',{size:10,fill:A,weight:800,mono:true});
    return { svg:r, O:O, H1:H1, H2:H2 };
  }
  const w1 = water(130, 78, 0);
  const w2 = water(300, 150, 180);
  s += w1.svg + w2.svg;
  // hydrogen bond
  s += line(w1.H2[0]+8, w1.H2[1]+6, w2.O[0]-10, w2.O[1]-8, {c:VI, w:2.4, dash:'5 4'});
  s += t(240, 108, 'HYDROGEN BOND', {size:10.5, fill:VI, weight:800});
  s += t(240, 122, '~20 kJ/mol', {size:9, fill:INK3, mono:true});

  s += rect(370, 40, 118, 156, {r:10, fill:SURF, c:VI, w:1.4});
  s += t(429, 60, 'H-bond needs:', {size:10, fill:VI, weight:800});
  ['H bonded to','N, O, or F','','AND a lone pair','on N, O, or F','nearby'].forEach(function(l, i){
    s += t(429, 80 + i*18, l, {size:9.5, fill: i<2?INK:INK3, weight: i<2?700:400});
  });
  s += t(250, 216, 'This is why water boils at 100 °C while H₂S — twice the mass — boils at −60 °C.',
    {size:10, fill:INK3, style:'italic'});
  s += t(250, 24, 'The hydrogen bond', {size:12.5, fill:INK2, weight:700});
  return svg(W, H, s);
});

V.reg('phaseDiagram', function(o){
  o = o || {};
  const water = o.which !== 'CO2';
  const W = 500, H = 320;
  let s = '';
  const X0 = 62, Y0 = 262, X1 = 430, Y1 = 44;
  s += line(X0, Y0, X1 + 14, Y0, {c:INK3, w:1.6});
  s += line(X0, Y0, X0, Y1 - 8, {c:INK3, w:1.6});
  s += t((X0+X1)/2, 300, 'Temperature ⟶', {size:11.5, fill:INK2, weight:700});
  s += t(20, (Y0+Y1)/2, 'Pressure ⟶', {size:11.5, fill:INK2, weight:700, rotate:-90});

  // triple point and critical point positions
  const TP = water ? [150, 214] : [178, 190];
  const CP = water ? [356, 78]  : [330, 96];

  // regions
  s += path('M'+X0+' '+Y1+' L'+TP[0]+' '+TP[1]+' L'+(water?TP[0]-26:TP[0]+34)+' '+Y1+' Z',
    {fill:BL, op:.16});
  s += path('M'+(water?TP[0]-26:TP[0]+34)+' '+Y1+' L'+TP[0]+' '+TP[1]+' L'+CP[0]+' '+CP[1]+
    ' L'+X1+' '+CP[1]+' L'+X1+' '+Y1+' Z', {fill:VI, op:.16});
  s += path('M'+X0+' '+Y0+' L'+X0+' '+Y1+' L'+TP[0]+' '+TP[1]+' L'+CP[0]+' '+CP[1]+
    ' L'+X1+' '+Y0+' Z', {fill:'none'});
  s += path('M'+X0+' '+Y0+' L'+TP[0]+' '+TP[1]+' L'+CP[0]+' '+CP[1]+' L'+X1+' '+CP[1]+
    ' L'+X1+' '+Y0+' Z', {fill:AM, op:.13});

  // boundary lines
  s += path('M'+X0+' '+(Y0-6)+' L'+TP[0]+' '+TP[1], {c:INK, w:2.4});                 // sublimation
  s += path('M'+TP[0]+' '+TP[1]+' Q'+((TP[0]+CP[0])/2)+' '+(TP[1]-70)+' '+CP[0]+' '+CP[1],
    {c:INK, w:2.4});                                                                  // vaporization
  s += path('M'+TP[0]+' '+TP[1]+' L'+(water ? TP[0]-26 : TP[0]+34)+' '+Y1, {c:INK, w:2.4}); // fusion

  s += circ(TP[0], TP[1], 4.5, {fill:RO, c:SURF, w:1.5});
  s += t(TP[0] - 8, TP[1] + 16, 'triple point', {size:9.5, fill:RO, weight:700, anchor:'end'});
  s += circ(CP[0], CP[1], 4.5, {fill:VI, c:SURF, w:1.5});
  s += t(CP[0] + 8, CP[1] - 6, 'critical point', {size:9.5, fill:VI, weight:700, anchor:'start'});
  s += path('M'+CP[0]+' '+CP[1]+' L'+X1+' '+(CP[1]-20), {c:INK3, w:1.4, dash:'4 3'});
  s += t(X1 - 6, CP[1] - 30, 'supercritical fluid', {size:9, fill:INK3, anchor:'end', style:'italic'});

  s += t(X0 + 44, Y1 + 50, 'SOLID', {size:12, fill:BL, weight:800});
  s += t((TP[0]+CP[0])/2 + 20, Y1 + 44, 'LIQUID', {size:12, fill:VI, weight:800});
  s += t(X1 - 60, Y0 - 40, 'GAS', {size:12, fill:AM, weight:800});

  // 1 atm line
  const atmY = water ? 168 : 232;
  s += line(X0, atmY, X1, atmY, {c:GR, w:1.6, dash:'5 3'});
  s += t(X1 + 6, atmY + 4, '1 atm', {size:9, fill:GR, anchor:'start', weight:700});

  s += t((X0+X1)/2, 24, water ? 'Water phase diagram' : 'CO₂ phase diagram', {size:12.5, fill:INK2, weight:700});
  s += rect(X0, Y0 + 12, 368, 22, {r:6, fill: water ? 'var(--blue-soft)' : 'var(--amber-soft)'});
  s += t((X0+X1)/2, Y0 + 27, water
    ? 'Fusion line tilts LEFT — ice is less dense than water. Nearly unique.'
    : 'Triple point is at 5.1 atm, so CO₂ SUBLIMES at 1 atm — dry ice.',
    {size:9.5, fill: water ? BL : AM, weight:700});
  return svg(W, H, s);
});

V.reg('unitCells', function(){
  const W = 580, H = 250;
  let s = '';
  function cube(ox, oy, size, corners, faceC, bodyC, label, n, eff){
    const d = size * 0.42;
    let r = '';
    const p = {
      flb:[ox, oy+size], frb:[ox+size, oy+size], flt:[ox, oy], frt:[ox+size, oy],
      blb:[ox+d, oy+size-d], brb:[ox+size+d, oy+size-d], blt:[ox+d, oy-d], brt:[ox+size+d, oy-d]
    };
    const edges = [['flb','frb'],['frb','frt'],['frt','flt'],['flt','flb'],
                   ['blb','brb'],['brb','brt'],['brt','blt'],['blt','blb'],
                   ['flb','blb'],['frb','brb'],['frt','brt'],['flt','blt']];
    edges.forEach(function(e, i){
      r += line(p[e[0]][0], p[e[0]][1], p[e[1]][0], p[e[1]][1],
        {c:INK3, w:1.3, dash: i>=4 && i<8 ? '3 3' : null, op: i>=4&&i<8 ? .5 : 1});
    });
    if (corners) ['flb','frb','flt','frt','blb','brb','blt','brt'].forEach(function(k){
      r += circ(p[k][0], p[k][1], 8, {fill:A, op:.75, c:A, w:1});
    });
    if (bodyC) r += circ(ox + size/2 + d/2, oy + size/2 - d/2, 10, {fill:VI, op:.8, c:VI, w:1});
    if (faceC) [[ox+size/2+d/2, oy+size/2-d/2 - size/2 + 2],[ox+size/2+d/2, oy+size/2-d/2 + size/2 - 2],
                [ox+size/2, oy+size/2],[ox+size/2+d, oy+size/2-d],
                [ox+d/2, oy+size/2-d/2],[ox+size+d/2, oy+size/2-d/2]].forEach(function(q){
      r += circ(q[0], q[1], 8, {fill:GR, op:.7, c:GR, w:1});
    });
    r += t(ox + size/2 + 8, oy + size + 44, label, {size:11, fill:INK, weight:700});
    r += t(ox + size/2 + 8, oy + size + 60, n, {size:9.5, fill:INK3, mono:true});
    r += t(ox + size/2 + 8, oy + size + 74, eff, {size:9.5, fill:A, mono:true, weight:600});
    return r;
  }
  s += cube(48, 60, 88, true, false, false, 'Simple cubic', '8 × ⅛ = 1 atom', '52% packed');
  s += cube(238, 60, 88, true, false, true, 'Body-centered (BCC)', '8×⅛ + 1 = 2 atoms', '68% packed');
  s += cube(428, 60, 88, true, true, false, 'Face-centered (FCC)', '8×⅛ + 6×½ = 4 atoms', '74% packed');
  s += t(290, 26, 'Cubic unit cells — the repeating box of a crystal', {size:12.5, fill:INK2, weight:700});
  s += t(290, 42, 'corner atoms count ⅛ · face atoms ½ · body atom 1', {size:9.5, fill:INK3, mono:true});
  s += t(290, 234, 'Density = (atoms per cell × molar mass) / (N_A × cell volume)',
    {size:10.5, fill:INK2, weight:700, mono:true});
  return svg(W, H, s);
});

V.reg('vaporPressure', function(){
  const W = 500, H = 336;
  function vp(A_, B, C){ return function(T){ return Math.pow(10, A_ - B/(C + T)); }; }
  // Antoine-ish curves (mmHg), T in °C
  const water = vp(8.07131, 1730.63, 233.426);
  const eth   = vp(8.20417, 1642.89, 230.30);
  const ether = vp(6.96559, 1071.54, 227.774);
  const P = plot({
    w:W, h:280, xmin:0, xmax:110, ymin:0, ymax:900,
    xlab:'temperature (°C)', ylab:'vapor pressure (mmHg)',
    xticks:[[0,'0'],[25,'25'],[50,'50'],[75,'75'],[100,'100']],
    yticks:[[200,'200'],[400,'400'],[600,'600'],[760,'760'],[800,'']],
    series:[
      { pts:samples(function(T){ return Math.min(water(T), 900); }, 0, 110, 120), c:BL, w:2.6,
        label:'water', labelAt:[92,700], dx:-4, labelAnchor:'end' },
      { pts:samples(function(T){ return Math.min(eth(T), 900); }, 0, 90, 120), c:VI, w:2.6,
        label:'ethanol', labelAt:[70,680], dx:-6, labelAnchor:'end' },
      { pts:samples(function(T){ return Math.min(ether(T), 900); }, 0, 42, 120), c:RO, w:2.6,
        label:'diethyl ether', labelAt:[27,620], dx:-6, labelAnchor:'end' }
    ],
    notes:[
      { type:'line', x0:0, y0:760, x1:110, y1:760, c:GR, dash:'5 3' },
      { text:'1 atm = 760 mmHg', x:22, y:800, c:GR, size:9.5 }
    ]
  });
  let s = P.body;
  [[34.6,'ether'],[78.4,'ethanol'],[100,'water']].forEach(function(b){
    s += line(P.xs(b[0]), P.ys(760), P.xs(b[0]), P.ys(0), {c:INK3, w:1, dash:'2 3', op:.6});
    s += circ(P.xs(b[0]), P.ys(760), 4, {fill:GR, c:SURF, w:1.4});
    s += t(P.xs(b[0]), P.ys(0) + 30, b[0] + '°C', {size:8.5, fill:INK3, mono:true});
  });
  s += t(W/2, 16, 'Vapor pressure rises with T — boiling is where it meets the external pressure',
    {size:11, fill:INK2, weight:700});
  s += rect(56, 286, 396, 44, {r:8, fill:SURF, c:LINE, w:1.1});
  s += t(254, 303, 'Weaker IMFs ⟶ more volatile ⟶ lower boiling point', {size:9.5, fill:RO, weight:700});
  s += t(254, 320, 'ether < ethanol < water in IMF strength', {size:9, fill:INK3, mono:true});
  return svg(W, H, s);
});

})();
