// Andoza hisob-kitoblarini barcha dizayn kombinatsiyalari va bir nechta o'lcham bo'yicha tekshiradi.
// Ishga tushirish: node tests/pattern.test.mjs
import { draft, layout, DEFAULT_MEAS, DEFAULT_DESIGN, SKIRTS, SLEEVES, NECKLINES, FITS, FABRICS } from '../js/pattern.js';

const sizes = [
  { name: '42', bust: 84, waist: 66, hip: 92, neck: 34, backWaist: 38.5, frontWaist: 41, shoulder: 12, sleeveLen: 57, bicep: 25, wrist: 15, dressLen: 95 },
  { name: '46', ...DEFAULT_MEAS },
  { name: '54', bust: 108, waist: 92, hip: 116, neck: 40, backWaist: 42, frontWaist: 47, shoulder: 13.5, sleeveLen: 60, bicep: 34, wrist: 18, dressLen: 115 },
  { name: '60 (bel>ko\'krak)', bust: 120, waist: 118, hip: 128, neck: 43, backWaist: 43, frontWaist: 49, shoulder: 14, sleeveLen: 61, bicep: 40, wrist: 20, dressLen: 120 },
];

let fails = 0, runs = 0;
const bad = (msg) => { fails++; if (fails < 30) console.log('  ✗', msg); };
for (const m of sizes) for (const skirt of Object.keys(SKIRTS)) for (const sleeve of Object.keys(SLEEVES))
for (const neckline of Object.keys(NECKLINES)) for (const fit of Object.keys(FITS)) for (const fabric of Object.keys(FABRICS)) {
  runs++;
  const d = { ...DEFAULT_DESIGN, skirt, sleeve, neckline, fit, fabric, neckDepth: NECKLINES[neckline].depth };
  const tag = `${m.name}/${skirt}/${sleeve}/${neckline}/${fit}/${fabric}`;
  let dr, lay;
  try { dr = draft(m, d); lay = layout(dr, d); } catch (e) { bad(`${tag}: xato ${e.message}`); continue; }
  for (const p of dr.pieces) {
    if (!(p.cut >= 1)) bad(`${tag}: ${p.name} bichish soni yo'q`);
    const nums = [...p.cutLine, ...p.poly].flatMap((q) => [q.x, q.y]);
    if (nums.some((v) => !Number.isFinite(v))) bad(`${tag}: ${p.name} NaN`);
    if (p.bbox.w <= 0 || p.bbox.h <= 0) bad(`${tag}: ${p.name} bo'sh`);
    // chok haqi chizig'i asosiy chiziqdan kichik bo'lmasligi kerak
    if (p.bbox.w > 400 || p.bbox.h > 400) bad(`${tag}: ${p.name} juda katta ${p.bbox.w}x${p.bbox.h}`);
  }
  for (const c of dr.checks) if (!c.ok) bad(`${tag}: ${c.text}`);
  if (!(lay.meters > 0.8 && lay.meters < 7)) bad(`${tag}: mato ${lay.meters} m`);
  const placedCount = [...lay.double.placed, ...lay.single.placed].reduce((s, x) => s + x.n, 0);
  const needed = dr.pieces.reduce((s, p) => s + p.cut, 0);
  if (placedCount < needed) bad(`${tag}: matoga ${placedCount}/${needed} bo'lak joylandi`);
}
console.log(`${runs} ta kombinatsiya, ${fails} ta muammo`);

// namunaviy natija
const dr = draft(DEFAULT_MEAS, DEFAULT_DESIGN), lay = layout(dr, DEFAULT_DESIGN);
dr.checks.forEach((c) => console.log(c.ok ? '✓' : '✗', c.text));
console.log('Bo\'laklar:', dr.pieces.map((p) => `${p.name} ${p.bbox.w.toFixed(0)}×${p.bbox.h.toFixed(0)}`).join(', '));
console.log('Mato:', lay.meters, 'm (', lay.rawCm.toFixed(0), 'sm sof)');
for (const s of ['tugri', 'klyosh', 'burmali']) { const d = { ...DEFAULT_DESIGN, skirt: s, sleeve: 'uzun' }; console.log(s, '+ uzun yeng:', layout(draft(DEFAULT_MEAS, d), d).meters, 'm'); }
process.exit(fails ? 1 : 0);
