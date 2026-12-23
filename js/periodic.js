/* ChemTutor — interactive periodic table with trend colouring */
(function(){
'use strict';

const el = U.el;

const MODES = [
  { id:'category', label:'Category',        unit:'' },
  { id:'mass',     label:'Atomic mass',     unit:'amu', key:'mass' },
  { id:'en',       label:'Electronegativity', unit:'',  key:'en' },
  { id:'radius',   label:'Atomic radius',   unit:'pm',  key:'radius' },
  { id:'ie1',      label:'Ionization energy', unit:'kJ/mol', key:'ie1' },
  { id:'block',    label:'s/p/d/f block',   unit:'' }
];

const BLOCK_COLORS = { s:'#e8734a', p:'#4faf7c', d:'#c76b98', f:'#8c78d4' };

function heat(t){
  // t in 0..1 -> teal to violet ramp
  const a = [ 42, 157, 143], b = [ 138, 90, 200];
  const c = a.map(function(v, i){ return Math.round(v + (b[i] - v) * t); });
  return 'rgb(' + c.join(',') + ')';
}

function render(mode, filterCat){
  const PT = window.PT;
  const m = MODES.find(function(x){ return x.id === mode; }) || MODES[0];

  let lo = Infinity, hi = -Infinity;
  if (m.key){
    PT.elements.forEach(function(e){
      const v = e[m.key];
      if (v != null){ if (v < lo) lo = v; if (v > hi) hi = v; }
    });
  }

  const grid = el('div', { class:'ptable' });
  const cells = {};

  // 7 main rows + gap + 2 f-block rows
  for (let r = 1; r <= 10; r++){
    for (let c = 1; c <= 18; c++){
      if (r === 8) continue;
      const e = PT.elements.find(function(x){
        const p = PT.gridPos(x); return p[0] === r && p[1] === c;
      });
      if (!e){
        grid.appendChild(el('div', { style:{ gridColumn: String(c), gridRow: String(r) } }));
        continue;
      }
      const cell = el('button', {
        class:'pt-cell',
        type:'button',
        style:{ gridColumn: String(c), gridRow: String(r) },
        title: e.name + ' (' + e.sym + ')'
      });
      let bg, fg = '#fff';
      if (mode === 'category'){ bg = e.color; }
      else if (mode === 'block'){ bg = BLOCK_COLORS[e.block]; }
      else {
        const v = e[m.key];
        if (v == null){ bg = 'var(--surface-3)'; fg = 'var(--ink-3)'; }
        else bg = heat((v - lo) / (hi - lo || 1));
      }
      cell.style.background = bg;
      cell.style.color = fg;
      cell.appendChild(el('span', { class:'z', text:String(e.z) }));
      cell.appendChild(el('span', { class:'sym', text:e.sym }));
      let val = '';
      if (mode === 'mass') val = e.mass.toFixed(1);
      else if (mode === 'en') val = e.en == null ? '—' : e.en.toFixed(2);
      else if (mode === 'radius') val = e.radius == null ? '—' : String(e.radius);
      else if (mode === 'ie1') val = String(e.ie1);
      else if (mode === 'block') val = e.block;
      else val = e.mass.toFixed(1);
      cell.appendChild(el('span', { class:'val', text:val }));
      if (filterCat && e.cat !== filterCat) cell.classList.add('dim');
      cell.addEventListener('click', function(){ showDetail(e); });
      cells[e.z] = cell;
      grid.appendChild(cell);
    }
  }

  // group number labels
  const labels = el('div', { class:'pt-label-row' });
  for (let c = 1; c <= 18; c++) labels.appendChild(el('span', { text:String(c) }));

  const wrap = el('div', { class:'pt-wrap' });
  wrap.appendChild(labels);
  wrap.appendChild(grid);
  return wrap;
}

let detailHost = null;
function showDetail(e){
  if (!detailHost) return;
  const cf = window.CF.cf;
  const rows = [
    ['Atomic number', e.z],
    ['Atomic mass', e.mass + ' amu'],
    ['Category', e.catName],
    ['Group / Period', e.group + ' / ' + e.period],
    ['Block', e.block + '-block'],
    ['Electron configuration', '<span class="mono">' + e.config + '</span>'],
    ['Electronegativity', e.en == null ? '—' : e.en],
    ['Atomic radius', e.radius == null ? '—' : e.radius + ' pm'],
    ['1st ionization energy', e.ie1 + ' kJ/mol'],
    ['State at 25 °C', { s:'solid', l:'liquid', g:'gas' }[e.state]]
  ];
  let h = '<div class="row" style="gap:16px;align-items:flex-start">';
  h += '<div style="flex:none;width:88px;height:88px;border-radius:14px;display:grid;place-items:center;' +
       'background:' + e.color + ';color:#fff">' +
       '<div style="text-align:center"><div style="font-size:11px;opacity:.85">' + e.z + '</div>' +
       '<div style="font-size:30px;font-weight:700;line-height:1">' + e.sym + '</div>' +
       '<div style="font-size:9px;opacity:.85">' + e.mass.toFixed(2) + '</div></div></div>';
  h += '<div style="flex:1;min-width:200px">';
  h += '<div style="font-family:var(--font-prose);font-size:1.4rem;font-weight:700;margin-bottom:2px">' + e.name + '</div>';
  h += '<div class="small muted mb-2">' + e.catName + ' · ' + e.block + '-block</div>';
  h += '<table class="tbl" style="font-size:12px"><tbody>';
  rows.forEach(function(r){ h += '<tr><td style="width:45%">' + r[0] + '</td><td><b>' + r[1] + '</b></td></tr>'; });
  h += '</tbody></table></div></div>';
  detailHost.innerHTML = h;
}

function view(){
  const page = el('div', { class:'page' });
  page.appendChild(el('div', { class:'page-head', html:
    '<div class="eyebrow">Reference</div>' +
    '<h1 class="page-title">Periodic Table</h1>' +
    '<p class="page-sub">Click any element for its full data. Switch the colour mode to see periodic trends directly on the table.</p>' }));

  let mode = 'category', filterCat = null;
  const tableHost = el('div');
  detailHost = el('div', { class:'card pt-detail' });

  const seg = el('div', { class:'seg' });
  MODES.forEach(function(m){
    const b = el('button', { type:'button', text:m.label, class: m.id === mode ? 'on' : '' });
    b.addEventListener('click', function(){
      mode = m.id; filterCat = null;
      U.$$('button', seg).forEach(function(x){ x.classList.remove('on'); });
      b.classList.add('on');
      paint();
    });
    seg.appendChild(b);
  });

  const legend = el('div', { class:'pt-legend' });
  function buildLegend(){
    legend.innerHTML = '';
    if (mode === 'category'){
      for (const k in window.PT.cats){
        const c = window.PT.cats[k];
        const item = el('div', { class:'pt-leg' });
        item.appendChild(el('span', { class:'sw', style:{ background:c.c } }));
        item.appendChild(el('span', { text:c.name }));
        item.addEventListener('click', function(){
          filterCat = (filterCat === k) ? null : k;
          paint();
        });
        legend.appendChild(item);
      }
    } else if (mode === 'block'){
      ['s','p','d','f'].forEach(function(b){
        const item = el('div', { class:'pt-leg' });
        item.appendChild(el('span', { class:'sw', style:{ background:BLOCK_COLORS[b] } }));
        item.appendChild(el('span', { text:b + '-block' }));
        legend.appendChild(item);
      });
    } else {
      const m = MODES.find(function(x){ return x.id === mode; });
      const item = el('div', { class:'pt-leg' });
      item.appendChild(el('span', { class:'sw', style:{ background:'linear-gradient(90deg,' + heat(0) + ',' + heat(1) + ')', width:'60px' } }));
      item.appendChild(el('span', { text:'low → high ' + m.label.toLowerCase() + (m.unit ? ' (' + m.unit + ')' : '') }));
      legend.appendChild(item);
    }
  }

  function paint(){
    tableHost.innerHTML = '';
    tableHost.appendChild(render(mode, filterCat));
    buildLegend();
  }

  page.appendChild(el('div', { class:'row mb-2' }, seg));
  page.appendChild(tableHost);
  page.appendChild(legend);
  page.appendChild(el('div', { class:'mt-3' }, detailHost));
  paint();
  showDetail(window.PT.byZ[6]);

  // trend reminder
  page.appendChild(el('div', { class:'mt-3' }, el('div', { class:'card', html:
    '<h3 class="sub-h">Reading the trends</h3>' +
    '<div class="small" style="line-height:1.8">' +
    '<b>Atomic radius</b> decreases left→right (higher Z_eff pulls the same shell tighter) and increases down a group (new shell added).<br>' +
    '<b>Ionization energy</b> and <b>electronegativity</b> do the opposite: both increase toward fluorine in the upper right.<br>' +
    'Switch the colour mode above to see each of these directly.</div>' })));

  return page;
}

window.PERIODIC = { view: view };
})();
