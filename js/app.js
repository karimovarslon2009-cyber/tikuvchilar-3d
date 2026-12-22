import { draft, layout, DEFAULT_MEAS, DEFAULT_DESIGN, MEAS_INFO, SKIRTS, SLEEVES, NECKLINES, FITS, FABRICS } from './pattern.js';
import { buildSteps } from './steps.js';
import { Viewer } from './viewer3d.js';

const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const f1 = (v) => (Math.round(v * 10) / 10).toString();

const PRINTS = { silliq: "Silliq", atlas: "Atlas (abr naqsh)", yollar: "Yo'l-yo'l", noxat: "No'xatli", katak: "Katak" };
const SIZES = {
  42: { bust: 84, waist: 66, hip: 92, neck: 34, backWaist: 38.5, frontWaist: 41, shoulder: 12, sleeveLen: 57, bicep: 25, wrist: 15 },
  44: { bust: 88, waist: 70, hip: 96, neck: 35, backWaist: 39, frontWaist: 42, shoulder: 12.3, sleeveLen: 57.5, bicep: 26.5, wrist: 15.5 },
  46: { bust: 92, waist: 74, hip: 100, neck: 36, backWaist: 40, frontWaist: 43, shoulder: 12.5, sleeveLen: 58, bicep: 28, wrist: 16 },
  48: { bust: 96, waist: 78, hip: 104, neck: 37, backWaist: 40.5, frontWaist: 44, shoulder: 12.8, sleeveLen: 58.5, bicep: 29.5, wrist: 16.5 },
  50: { bust: 100, waist: 82, hip: 108, neck: 38, backWaist: 41, frontWaist: 45, shoulder: 13, sleeveLen: 59, bicep: 31, wrist: 17 },
  52: { bust: 104, waist: 87, hip: 112, neck: 39, backWaist: 41.5, frontWaist: 46, shoulder: 13.2, sleeveLen: 59.5, bicep: 32.5, wrist: 17.5 },
  54: { bust: 108, waist: 92, hip: 116, neck: 40, backWaist: 42, frontWaist: 47, shoulder: 13.5, sleeveLen: 60, bicep: 34, wrist: 18 },
};

const load = (k, def) => { try { return { ...def, ...JSON.parse(localStorage.getItem(k) || '{}') }; } catch { return { ...def }; } };
const state = { m: load('tk_meas', DEFAULT_MEAS), d: load('tk_design', DEFAULT_DESIGN), step: 0, tab: 'andoza' };
let DR, LAY, STEPS;

const viewer = new Viewer($('#viewer'));
window.tikuvchi = { viewer, state };

// ---------------- boshqaruv elementlari ----------------
function optionGroup(key, opts, label) {
  return `<div class="field"><div class="flabel">${label}</div><div class="chips" data-key="${key}">${
    Object.entries(opts).map(([v, o]) => `<button class="chip${state.d[key] === v ? ' on' : ''}" data-v="${v}">${esc(o.name || o)}</button>`).join('')
  }</div></div>`;
}
function slider(key, label, min, max, step, unit, obj = 'd') {
  const v = state[obj][key];
  return `<div class="field"><div class="flabel">${label}<output id="o_${key}">${v} ${unit}</output></div>
    <input type="range" data-obj="${obj}" data-key="${key}" min="${min}" max="${max}" step="${step}" value="${v}"></div>`;
}
function renderDesign() {
  const d = state.d;
  $('#pane-design').innerHTML = `
    ${optionGroup('skirt', SKIRTS, "Yubka shakli")}
    ${optionGroup('sleeve', SLEEVES, "Yeng")}
    ${optionGroup('neckline', NECKLINES, "Bo'yin o'yig'i")}
    ${slider('neckDepth', "Bo'yin o'yig'i chuqurligi (oldda)", 6, 26, 0.5, 'sm')}
    ${slider('dressLen', "Ko'ylak uzunligi", 70, 150, 1, 'sm', 'm')}
    ${optionGroup('fit', FITS, "Tanaga yopishishi (erkinlik)")}
    <div class="sep"></div>
    ${optionGroup('fabric', FABRICS, "Mato turi")}
    ${optionGroup('print', PRINTS, "Naqsh")}
    <div class="field row2">
      <label class="color"><span>Asosiy rang</span><input type="color" data-key="color" value="${d.color}"></label>
      <label class="color"><span>Naqsh rangi</span><input type="color" data-key="color2" value="${d.color2}"></label>
    </div>
    <div class="field"><div class="flabel">Mato eni</div><div class="chips" data-key="fabricWidth">${
      [90, 110, 140, 150].map((w) => `<button class="chip${+d.fabricWidth === w ? ' on' : ''}" data-v="${w}">${w} sm</button>`).join('')}</div></div>
    ${slider('seam', "Chok haqi (yon, yelka, bel)", 1, 2, 0.5, 'sm')}
    ${slider('hem', "Etak bukilishi", 2, 5, 0.5, 'sm')}
  `;
}
function renderMeas() {
  $('#pane-meas').innerHTML = `
    <div class="field"><div class="flabel">Tayyor o'lcham (ruscha razmer)</div><div class="chips" id="sizes">${
      Object.keys(SIZES).map((s) => `<button class="chip" data-size="${s}">${s}</button>`).join('')}</div></div>
    <p class="muted">Yoki mijozning shaxsiy o'lchovlarini kiriting. Har bir maydon yonidagi <b>?</b> qanday o'lchashni ko'rsatadi.</p>
    <div class="meas">${Object.entries(MEAS_INFO).map(([k, i]) => `
      <label class="mrow"><span>${i.label} <i class="q" title="${esc(i.hint)}">?</i></span>
      <input type="number" step="0.5" min="${i.min}" max="${i.max}" data-mkey="${k}" value="${state.m[k]}"><em>sm</em></label>`).join('')}
    </div>
    <div id="measWarn"></div>`;
}

document.addEventListener('click', (e) => {
  const chip = e.target.closest('.chips[data-key] .chip');
  if (chip) {
    const key = chip.parentElement.dataset.key; let v = chip.dataset.v;
    if (key === 'fabricWidth') v = +v;
    state.d[key] = v;
    if (key === 'neckline') state.d.neckDepth = NECKLINES[v].depth;
    renderDesign(); recompute(); return;
  }
  const sz = e.target.closest('[data-size]');
  if (sz) { Object.assign(state.m, SIZES[sz.dataset.size]); renderMeas(); recompute(); return; }
  const tab = e.target.closest('[data-tab]');
  if (tab) { state.tab = tab.dataset.tab; showTab(); return; }
  const side = e.target.closest('[data-side]');
  if (side) {
    document.querySelectorAll('[data-side]').forEach((b) => b.classList.toggle('on', b === side));
    $('#pane-design').hidden = side.dataset.side !== 'design';
    $('#pane-meas').hidden = side.dataset.side !== 'meas';
    return;
  }
  const view = e.target.closest('[data-view]');
  if (view) { viewer.setView(view.dataset.view); return; }
  const st = e.target.closest('[data-step]');
  if (st) { goStep(+st.dataset.step); return; }
});
document.addEventListener('input', (e) => {
  const t = e.target;
  if (t.matches('input[type=range]')) {
    const obj = t.dataset.obj, key = t.dataset.key;
    state[obj][key] = +t.value;
    const o = $('#o_' + key); if (o) o.textContent = `${t.value} sm`;
    scheduleRecompute();
  } else if (t.matches('input[type=color]')) { state.d[t.dataset.key] = t.value; scheduleRecompute(); }
  else if (t.matches('[data-mkey]')) {
    const v = parseFloat(t.value); const info = MEAS_INFO[t.dataset.mkey];
    const ok = Number.isFinite(v) && v >= info.min && v <= info.max;
    t.classList.toggle('bad', !ok);
    if (ok) { state.m[t.dataset.mkey] = v; scheduleRecompute(); }
  }
});
let timer = 0;
function scheduleRecompute() { clearTimeout(timer); timer = setTimeout(recompute, 120); }

$('#tgSeams').addEventListener('change', (e) => viewer.setSeams(e.target.checked));
$('#tgForm').addEventListener('change', (e) => viewer.setForm(e.target.checked));
$('#tgRotate').addEventListener('change', (e) => viewer.setAutoRotate(e.target.checked));
$('#btnSvg').addEventListener('click', downloadSvg);
$('#btnPrint').addEventListener('click', () => { renderPrint(); window.print(); });
$('#zoom').addEventListener('input', () => { const z = +$('#zoom').value; $('#patternSvg svg')?.style.setProperty('width', `${z}%`); });

// ---------------- qayta hisoblash ----------------
function recompute() {
  localStorage.setItem('tk_meas', JSON.stringify(state.m));
  localStorage.setItem('tk_design', JSON.stringify(state.d));
  const m = state.m, d = state.d;
  const w = [];
  if (m.waist > m.bust + 10) w.push("Bel ko'krakdan ancha katta — andoza bel bo'yicha kengaytirildi, vitochkalar olib tashlandi.");
  if (m.frontWaist < m.backWaist) w.push("Old bel uzunligi odatda orqadagidan 1–5 sm katta bo'ladi. O'lchovni qayta tekshiring.");
  if (m.hip < m.waist) w.push("Son aylanasi beldan kichik — o'lchovni tekshiring.");
  const mw = $('#measWarn'); if (mw) mw.innerHTML = w.map((x) => `<div class="warn">${esc(x)}</div>`).join('');
  DR = draft(m, d);
  LAY = layout(DR, d);
  DR.layout = LAY;
  STEPS = buildSteps(d, DR);
  state.step = Math.min(state.step, STEPS.length - 1);
  viewer.update(m, d, DR);
  renderSummary(); renderPattern(); renderLayout(); renderSteps(); renderCalc();
  showTab();
}

function renderSummary() {
  const d = state.d;
  $('#summary').innerHTML = `
    <span><b>${SKIRTS[d.skirt].name}</b> · ${SLEEVES[d.sleeve].name} · ${NECKLINES[d.neckline].name}</span>
    <span class="pill">Mato: <b>${LAY.meters.toFixed(1)} m</b> (eni ${LAY.FW} sm)</span>
    <span class="pill">${DR.pieces.length} xil bo'lak · ${DR.pieces.reduce((s, p) => s + p.cut, 0)} ta</span>
    <span class="pill">≈ ${Math.round(STEPS.reduce((s, x) => s + x.time, 0) / 60 * 2) / 2} soat ish</span>`;
}

// ---------------- SVG: andoza bo'laklari ----------------
const ptsStr = (pts) => pts.map((p) => `${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(' ');
function pieceSvg(p, { labels = true, mirror = false } = {}) {
  const b = p.bbox;
  let s = `<g class="piece">`;
  s += `<polygon points="${ptsStr(p.cutLine)}" fill="${p.color}" fill-opacity="0.16" stroke="#1d1a17" stroke-width="0.25"/>`;
  s += `<polygon points="${ptsStr(p.poly)}" fill="none" stroke="#1d1a17" stroke-width="0.12" stroke-dasharray="0.8 0.6"/>`;
  p.edges.filter((e) => e.fold).forEach((e) => {
    s += `<polyline points="${ptsStr(e.pts)}" fill="none" stroke="#c0392b" stroke-width="0.5" stroke-dasharray="2 1"/>`;
  });
  p.darts.forEach((dt) => { s += `<polyline points="${ptsStr(dt)}" fill="none" stroke="#1d1a17" stroke-width="0.18"/>`; });
  p.notches.forEach((n) => { s += `<circle cx="${n.x.toFixed(2)}" cy="${n.y.toFixed(2)}" r="0.45" fill="#1d1a17"/>`; });
  if (p.bp) s += `<g stroke="#1d1a17" stroke-width="0.15"><line x1="${p.bp.x - 1}" y1="${p.bp.y}" x2="${p.bp.x + 1}" y2="${p.bp.y}"/><line x1="${p.bp.x}" y1="${p.bp.y - 1}" x2="${p.bp.x}" y2="${p.bp.y + 1}"/></g>`;
  if (p.grain.length === 2) {
    const [a, c] = p.grain;
    s += `<g stroke="#1d1a17" stroke-width="0.2" fill="none"><line x1="${a.x}" y1="${a.y}" x2="${c.x}" y2="${c.y}"/>
      <polyline points="${a.x - 0.8},${a.y + 1.6} ${a.x},${a.y} ${a.x + 0.8},${a.y + 1.6}"/><polyline points="${c.x - 0.8},${c.y - 1.6} ${c.x},${c.y} ${c.x + 0.8},${c.y - 1.6}"/></g>`;
  }
  if (labels) {
    const cx = (b.x + b.X) / 2, cy = b.y + b.h * 0.42, fs = Math.max(1.3, Math.min(2.6, b.w / 9));
    const tx = (t, dy, size, w = 600) => `<text x="${cx}" y="${cy + dy}" font-size="${size}" font-weight="${w}" text-anchor="middle" ${mirror ? `transform="translate(${2 * cx},0) scale(-1,1)"` : ''}>${esc(t)}</text>`;
    s += tx(p.name, 0, fs);
    s += tx(`${p.cut} ta${p.fold ? ' · buklamada' : ''}`, fs * 1.3, fs * 0.75, 400);
    const fe = p.edges.find((e) => e.fold);
    if (fe) {
      const m = fe.pts[0], n = fe.pts[fe.pts.length - 1];
      s += `<text x="${(m.x + n.x) / 2 + 1.2}" y="${(m.y + n.y) / 2}" font-size="1.3" fill="#c0392b" transform="rotate(90 ${(m.x + n.x) / 2 + 1.2} ${(m.y + n.y) / 2})" text-anchor="middle">BUKLAMA</text>`;
    }
  }
  return s + '</g>';
}

function sheetSvg(forPrint = false) {
  // bo'laklarni ko'rgazma varag'iga qatorlab joylash
  const pad = 4, maxW = 150;
  let x = pad, y = pad + 14, rowH = 0, W = 0;
  const parts = [];
  [...DR.pieces].sort((a, b) => b.bbox.h - a.bbox.h).forEach((p) => {
    if (x + p.bbox.w > maxW && x > pad) { x = pad; y += rowH + pad; rowH = 0; }
    parts.push(`<g transform="translate(${(x - p.bbox.x).toFixed(2)},${(y - p.bbox.y).toFixed(2)})">${pieceSvg(p)}</g>`);
    x += p.bbox.w + pad; rowH = Math.max(rowH, p.bbox.h); W = Math.max(W, x);
  });
  const H = y + rowH + pad;
  W = Math.max(W, 60);
  const test = `<g transform="translate(${pad},${pad})"><rect width="10" height="10" fill="none" stroke="#1d1a17" stroke-width="0.2"/>
    <text x="5" y="5.6" font-size="1.4" text-anchor="middle">10×10 sm</text></g>
    <text x="${pad + 13}" y="${pad + 4}" font-size="2.2" font-weight="700">Ko'ylak andozasi — masshtab 1:1</text>
    <text x="${pad + 13}" y="${pad + 7.5}" font-size="1.4">Qalin chiziq — kesish (chok haqi bilan), uzuq — tikish chizig'i. Qizil — buklama. Strelka — ip yo'nalishi.</text>`;
  const attrs = forPrint ? `width="${W}cm" height="${H}cm"` : `width="100%"`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W.toFixed(1)} ${H.toFixed(1)}" ${attrs} font-family="Arial, sans-serif">
    <rect width="100%" height="100%" fill="#fffdf8"/>${test}${parts.join('')}</svg>`;
}

function renderPattern() {
  $('#patternSvg').innerHTML = sheetSvg();
  $('#patternSvg svg').style.width = `${$('#zoom').value}%`;
  $('#checks').innerHTML = DR.checks.map((c) => `<li class="${c.ok ? 'ok' : 'bad'}">${esc(c.text)}</li>`).join('')
    + DR.warn.map((w) => `<li class="warnli">${esc(w)}</li>`).join('');
  $('#pieceList').innerHTML = DR.pieces.map((p) => `<li><i style="background:${p.color}"></i><b>${esc(p.name)}</b> — ${p.cut} ta${p.fold ? ', buklamada' : ''}. <span class="muted">${esc(p.note || '')}</span></li>`).join('');
}

function downloadSvg() {
  const blob = new Blob([sheetSvg(true)], { type: 'image/svg+xml' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `koylak-andoza-${state.m.bust}-${state.d.skirt}.svg`;
  a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

// ---------------- SVG: matoga joylash ----------------
function renderLayout() {
  const L = LAY, pad = 2;
  const dblLen = L.double.length, sglLen = L.single.length;
  const H = dblLen + sglLen + pad * 2 + (sglLen ? 6 : 0), W = L.FW + 2;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 ${W} ${H}" width="100%" font-family="Arial, sans-serif">`;
  // ikki qavatli (buklangan) qism
  if (dblLen) {
    s += `<rect x="0" y="0" width="${L.HW}" height="${dblLen}" fill="#efe6d6" stroke="#8a7a68" stroke-width="0.3"/>`;
    s += `<rect x="${L.HW}" y="0" width="${L.HW}" height="${dblLen}" fill="url(#hatch)" opacity="0.5"/>`;
    s += `<line x1="0" y1="0" x2="0" y2="${dblLen}" stroke="#c0392b" stroke-width="0.8" stroke-dasharray="3 2"/>`;
    s += `<text x="${L.HW + L.HW / 2}" y="${Math.min(dblLen / 2, 30)}" font-size="3" text-anchor="middle" fill="#8a7a68">mato buklangan</text>`;
    s += `<text x="${L.HW + L.HW / 2}" y="${Math.min(dblLen / 2, 30) + 4}" font-size="2.2" text-anchor="middle" fill="#8a7a68">(ikki qavat, yuzi ichkarida)</text>`;
  }
  L.double.placed.forEach((it) => {
    s += `<g transform="translate(${it.x - it.p.bbox.x},${it.y - it.p.bbox.y})">${pieceSvg(it.p)}</g>`;
  });
  const oy = dblLen + (sglLen ? 6 : 0);
  if (sglLen) {
    s += `<text x="0" y="${dblLen + 4}" font-size="2.6" fill="#5b4a3c">↓ Ochiq mato (bir qavat), eni ${L.FW} sm</text>`;
    s += `<rect x="0" y="${oy}" width="${L.FW}" height="${sglLen}" fill="#e9eef0" stroke="#8a7a68" stroke-width="0.3"/>`;
    L.single.placed.forEach((it) => {
      const bx = it.p.bbox.x, by = it.p.bbox.y;
      if (it.unfold) {
        const cx = it.x + it.w / 2;
        s += `<g transform="translate(${cx},${oy + it.y - by})">${pieceSvg(it.p)}</g>`;
        s += `<g transform="translate(${cx},${oy + it.y - by}) scale(-1,1)">${pieceSvg(it.p, { mirror: true })}</g>`;
      } else if (it.mirror) {
        s += `<g transform="translate(${it.x + it.p.bbox.X},${oy + it.y - by}) scale(-1,1)">${pieceSvg(it.p, { mirror: true })}</g>`;
      } else s += `<g transform="translate(${it.x - bx},${oy + it.y - by})">${pieceSvg(it.p)}</g>`;
    });
  }
  // o'lchov chizig'i
  s += `<defs><pattern id="hatch" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="3" stroke="#cbbfa9" stroke-width="0.6"/></pattern></defs></svg>`;
  $('#layoutSvg').innerHTML = s;
  $('#layoutInfo').innerHTML = `
    <div class="big">${L.meters.toFixed(1)} m</div>
    <div>mato kerak (eni ${L.FW} sm). Sof joylash: ${(L.rawCm / 100).toFixed(2)} m + kirishish ${Math.round(FABRICS[state.d.fabric].shrink * 100)}% + tekislash uchun zaxira${state.d.print === 'atlas' || state.d.print === 'katak' ? " + naqsh moslash uchun 10 sm" : ''}.</div>
    ${L.warns.map((w) => `<div class="warn">${esc(w)}</div>`).join('')}
    <ul class="legend"><li><i class="f"></i> Qizil uzuq chiziq — mato buklamasi</li><li>Barcha strelkalar mato chetiga (kromkaga) parallel</li><li>Oynadek aks ettirilgan bo'laklar — ochiq matoda juftining ikkinchisi</li></ul>`;
}

// ---------------- Tikish bosqichlari ----------------
function renderSteps() {
  $('#stepList').innerHTML = STEPS.map((s, i) => `<li data-step="${i}" class="${i === state.step ? 'on' : ''}"><span>${i + 1}</span>${esc(s.title)}</li>`).join('');
  const s = STEPS[state.step];
  const fab = FABRICS[state.d.fabric];
  $('#stepCard').innerHTML = `
    <div class="stephead"><div class="num">${state.step + 1}/${STEPS.length}</div><h3>${esc(s.title)}</h3><div class="time">⏱ ~${s.time} daq</div></div>
    <p>${esc(s.text)}</p>
    ${s.tips.length ? `<ul class="tips">${s.tips.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
    <div class="machine">Mashina: igna ${esc(fab.needle)} · chok ${esc(fab.stitch)} · dazmol: ${esc(fab.iron)}</div>
    <div class="stepnav">
      <button class="btn ghost" data-step="${Math.max(0, state.step - 1)}" ${state.step === 0 ? 'disabled' : ''}>← Oldingi</button>
      <button class="btn" data-step="${Math.min(STEPS.length - 1, state.step + 1)}" ${state.step === STEPS.length - 1 ? 'disabled' : ''}>Keyingi →</button>
    </div>`;
  if (state.tab === 'tikish') { viewer.setHighlight(s.parts); }
}
function goStep(i) {
  state.step = i; renderSteps();
  const s = STEPS[i];
  viewer.setHighlight(s.parts);
  viewer.setView(s.view === 'back' ? 'back' : s.view === 'side' ? 'side' : 'front');
  $('#stepList li.on')?.scrollIntoView({ block: 'nearest' });
}

// ---------------- Hisob va materiallar ----------------
function renderCalc() {
  const I = DR.info, d = state.d, m = state.m;
  const rows = [
    ["Asosiy mato", `${LAY.meters.toFixed(1)} m (eni ${LAY.FW} sm)`],
    ["Dublerin (yelimli qistirma)", d.neckline === 'yoqa' ? "0.4 m" : "0.3 m"],
    ["Yashirin molniya", `${I.zipLen} sm, mato rangida`],
    ["Ilgak (kryuchok)", "1 juft"],
    ["Iplar", "2 g'altak (mashina) + overlok uchun 3–4 ta konus"],
  ];
  if (d.sleeve === 'yoq') rows.push(["Qiyshiq bekka (o'zi bichiladi)", `${(I.armLen * 2 + 10).toFixed(0)} sm`]);
  if (d.skirt === 'klyosh' || d.skirt === 'yarimKlyosh') rows.push(["Kromka lenta (staylent)", `${Math.ceil(m.waist + 10)} sm`]);
  const F = FITS[d.fit];
  $('#calc').innerHTML = `
    <h4>Materiallar ro'yxati</h4>
    <table>${rows.map(([a, b]) => `<tr><td>${a}</td><td><b>${b}</b></td></tr>`).join('')}</table>
    <h4>Konstruksiya hisobi</h4>
    <table>
      <tr><td>Erkinlik qo'shimchasi (${F.name.toLowerCase()})</td><td>ko'krak +${I.eB}, bel +${I.eW}, son +${I.eH} sm</td></tr>
      <tr><td>Lif eni (yarim)</td><td>${f1(I.halfB)} sm = orqa ${f1(I.backW)} + old ${f1(I.frontW)}</td></tr>
      <tr><td>Qo'ltiq o'mizi chuqurligi</td><td>${f1(I.chestY)} sm (bo'yin nuqtasidan: Ko'/10 + 10.5 + erkinlik/4)</td></tr>
      <tr><td>Bo'yin eni / old chuqurligi</td><td>${f1(I.nw)} / ${f1(I.fnd)} sm</td></tr>
      <tr><td>Yubka uzunligi</td><td>${f1(I.skirtLen)} sm</td></tr>
      ${I.sleeve ? `<tr><td>Yeng: eni / boshi balandligi / uzunligi</td><td>${f1(I.sleeve.bw)} / ${f1(I.sleeve.ch)} / ${f1(I.sleeve.sl)} sm</td></tr>` : ''}
    </table>
    <h4>Avtomatik tekshiruvlar</h4>
    <ul class="checks">${DR.checks.map((c) => `<li class="${c.ok ? 'ok' : 'bad'}">${esc(c.text)}</li>`).join('')}</ul>
    <p class="muted">Andoza soddalashtirilgan asosiy chizma bo'yicha qurilgan. Har doim smetka va primerka qiling — har bir tana o'ziga xos.</p>`;
}

function showTab() {
  document.querySelectorAll('[data-tab]').forEach((b) => b.classList.toggle('on', b.dataset.tab === state.tab));
  document.querySelectorAll('.tabpane').forEach((p) => { p.hidden = p.id !== 'tab-' + state.tab; });
  if (state.tab === 'tikish') viewer.setHighlight(STEPS[state.step].parts);
  else if (state.tab === 'andoza' || state.tab === 'joylash') viewer.setHighlight([]);
  else viewer.setHighlight([]);
}

function renderPrint() {
  const img = viewer.snapshot();
  $('#printArea').innerHTML = `
    <h1>Ko'ylak: ${esc(SKIRTS[state.d.skirt].name)}, ${esc(SLEEVES[state.d.sleeve].name.toLowerCase())}, ${esc(NECKLINES[state.d.neckline].name.toLowerCase())} bo'yin</h1>
    <img src="${img}" style="width:45%;float:right">
    ${$('#calc').innerHTML}
    <div style="clear:both"></div>
    <h2>Tikish ketma-ketligi</h2>
    <ol>${STEPS.map((s) => `<li><b>${esc(s.title)}</b> (~${s.time} daq). ${esc(s.text)}${s.tips.length ? `<ul>${s.tips.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}</li>`).join('')}</ol>
    <h2>Matoga joylash</h2>${$('#layoutSvg').innerHTML}`;
}

renderDesign(); renderMeas(); recompute();
