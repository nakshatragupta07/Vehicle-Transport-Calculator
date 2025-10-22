// VTC - Vehicle Transport Calculator
// VD = Vehicle Data
const VD = [
  { name: 'Maruti Suzuki Alto', tSpd: 140, eff: 22.05, cap: 35, rng: 771.75 },
  { name: 'Hyundai i20', tSpd: 180, eff: 20.35, cap: 37, rng: 753.05 },
  { name: 'Tata Nexon', tSpd: 180, eff: 17.57, cap: 44, rng: 772.68 },
  { name: 'Honda City', tSpd: 180, eff: 17.8, cap: 40, rng: 712.0 },
  { name: 'Mahindra Thar', tSpd: 155, eff: 15.2, cap: 57, rng: 866.4 },
  { name: 'Toyota Innova Crysta', tSpd: 179, eff: 11.25, cap: 55, rng: 618.75 },
  { name: 'Kia Seltos', tSpd: 170, eff: 16.8, cap: 50, rng: 840.0 },
  { name: 'Renault Kwid', tSpd: 150, eff: 22.3, cap: 28, rng: 624.4 },
  { name: 'Ford EcoSport', tSpd: 182, eff: 15.9, cap: 52, rng: 826.8 },
  { name: 'Tata Tiago', tSpd: 150, eff: 23.84, cap: 35, rng: 834.4 },
];

// rd = round to decimals
function rd(n, d = 2) {
  const f = Math.pow(10, d);
  return Math.round(n * f) / f;
}

// calc = calculate time, fuel, range
function calc(v, km) {
  const hrs = km / v.tSpd;
  const ltr = km / v.eff;
  const ok = km <= v.rng;
  return { hrs, ltr, ok };
}

// fmtT = format time (hours to "Xh Ym")
function fmtT(h) {
  if (!isFinite(h)) return '—';
  const tMins = Math.round(h * 60);
  const hPart = Math.floor(tMins / 60);
  const mPart = tMins % 60;
  if (hPart === 0) return mPart + 'm';
  if (mPart === 0) return hPart + 'h';
  return hPart + 'h ' + mPart + 'm';
}

// bldDD = build dropdown options
function bldDD(sel) {
  sel.innerHTML = '';
  VD.forEach(function(v, i) {
    const opt = document.createElement('option');
    opt.value = v.name;
    opt.textContent = v.name + ' - ' + v.tSpd + ' km/h, ' + v.eff + ' km/L, Range: ' + v.rng + ' km';
    if (i === 0) opt.selected = true;
    sel.appendChild(opt);
  });
}

// getSel = get selected vehicle
function getSel() {
  const sel = document.getElementById('vSel');
  if (!sel || !sel.value) return VD[0];
  return VD.find(function(v) { return v.name === sel.value; }) || VD[0];
}

// rndPR = render primary result
function rndPR(km, v, r) {
  const crd = document.getElementById('primRes');
  const sts = r.ok ? 'In range' : 'Out of range';
  const sC = r.ok ? 'ok' : 'warn';
  
  crd.innerHTML = '<div class="result-header">' +
    '<div>' +
      '<div class="result-title">' + v.name + '</div>' +
      '<div class="result-sub">' + rd(km, 2) + ' km</div>' +
    '</div>' +
    '<div class="badge ' + sC + '">' + sts + '</div>' +
    '</div>' +
    '<div class="result-grid">' +
      '<div>' +
        '<div class="metric-label">Time (at top speed)</div>' +
        '<div class="metric-value">' + fmtT(r.hrs) + '</div>' +
      '</div>' +
      '<div>' +
        '<div class="metric-label">Fuel needed</div>' +
        '<div class="metric-value">' + rd(r.ltr, 2) + ' L</div>' +
      '</div>' +
      '<div>' +
        '<div class="metric-label">Max range</div>' +
        '<div class="metric-value">' + v.rng + ' km</div>' +
      '</div>' +
    '</div>';
  
  crd.hidden = false;
}

// rndCmp = render comparison table
function rndCmp(km) {
  const tb = document.querySelector('#cmpTbl tbody');
  tb.innerHTML = '';
  
  VD.forEach(function(v) {
    const r = calc(v, km);
    const tr = document.createElement('tr');
    if (!r.ok) tr.classList.add('out-of-range');
    
    tr.innerHTML = '<td class="name">' + v.name + '</td>' +
      '<td>' + v.tSpd + '</td>' +
      '<td>' + v.eff + '</td>' +
      '<td>' + v.cap + '</td>' +
      '<td>' + v.rng + '</td>' +
      '<td>' + (r.ok ? fmtT(r.hrs) : '—') + '</td>' +
      '<td>' + (r.ok ? rd(r.ltr, 2) + ' L' : '—') + '</td>' +
      '<td>' + (r.ok ? 'In range' : 'Out of range') + '</td>';
    
    tb.appendChild(tr);
  });
}

// shMsg = show message
function shMsg(txt, typ) {
  const mb = document.getElementById('msgBox');
  if (!txt) {
    mb.textContent = '';
    mb.className = 'messages';
    return;
  }
  mb.textContent = txt;
  mb.className = 'messages ' + (typ || 'info');
}

// onCalc = calculate handler
function onCalc() {
  const dInp = document.getElementById('distInp');
  const raw = dInp.value.trim();
  const km = Number(raw);
  
  if (!raw || isNaN(km) || km < 0) {
    shMsg('Please enter a valid non-negative distance in km.', 'warn');
    return;
  }
  
  shMsg('');
  
  // Button color change animation
  const btn = document.getElementById('calcBtn');
  btn.classList.add('btn-clicked');
  setTimeout(function() {
    btn.classList.remove('btn-clicked');
  }, 300);
  
  const v = getSel();
  const r = calc(v, km);
  rndPR(km, v, r);
  rndCmp(km);
}

// init = initialize app
function init() {
  const vSel = document.getElementById('vSel');
  bldDD(vSel);
  
  const btn = document.getElementById('calcBtn');
  btn.addEventListener('click', onCalc);
  
  const dInp = document.getElementById('distInp');
  dInp.value = '100';
  onCalc();
}

document.addEventListener('DOMContentLoaded', init);
