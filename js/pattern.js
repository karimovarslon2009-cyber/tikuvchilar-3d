// Ko'ylak andozasi konstruksiyasi (barcha o'lchamlar santimetrda).
// Asos: yelkali buyum asosiy chizmasi (EMKO SEV uslubiga yaqin soddalashtirilgan usul).
// Bu modul brauzerga ham, Node testlariga ham bog'liq emas — sof hisob.

export const DEFAULT_MEAS = {
  bust: 92,        // ko'krak aylanasi
  waist: 74,       // bel aylanasi
  hip: 100,        // son (bo'ksa) aylanasi
  neck: 36,        // bo'yin aylanasi
  backWaist: 40,   // orqa bel uzunligi (7-umurtqadan belgacha)
  frontWaist: 43,  // old bel uzunligi (yelka-bo'yin nuqtasidan ko'krak orqali belgacha)
  shoulder: 12.5,  // yelka eni (bitta yelka)
  sleeveLen: 58,   // yeng uzunligi
  bicep: 28,       // yelka (qo'l yuqori qismi) aylanasi
  wrist: 16,       // bilak aylanasi
  dressLen: 105,   // ko'ylak uzunligi (7-umurtqadan etakkacha)
};

export const MEAS_INFO = {
  bust:      { label: "Ko'krak aylanasi", min: 70, max: 140, hint: "Lenta ko'krakning eng bo'rtiq nuqtalari, qo'ltiq ostidan va kuraklar ustidan gorizontal o'tadi." },
  waist:     { label: "Bel aylanasi", min: 50, max: 130, hint: "Tananing eng ingichka joyidan, lentani tortmasdan o'lchang." },
  hip:       { label: "Son aylanasi", min: 76, max: 150, hint: "Dumbaning eng bo'rtiq nuqtalaridan gorizontal o'lchanadi (beldan ~18–20 sm pastda)." },
  neck:      { label: "Bo'yin aylanasi", min: 28, max: 50, hint: "Bo'yin asosidan, 7-umurtqa va o'mrov chuqurchasidan o'tkazib o'lchang." },
  backWaist: { label: "Orqa bel uzunligi", min: 32, max: 50, hint: "7-bo'yin umurtqasidan umurtqa bo'ylab bel chizig'igacha." },
  frontWaist:{ label: "Old bel uzunligi", min: 34, max: 56, hint: "Yelka-bo'yin nuqtasidan ko'krak uchi orqali bel chizig'igacha. Orqa bel uzunligidan farqi ko'krak vitochkasini belgilaydi." },
  shoulder:  { label: "Yelka eni", min: 9, max: 17, hint: "Bo'yin asosidan yelka uchigacha (bitta yelka)." },
  sleeveLen: { label: "Yeng uzunligi", min: 40, max: 70, hint: "Yelka uchidan bir oz bukilgan tirsak orqali bilak suyagigacha." },
  bicep:     { label: "Qo'l aylanasi", min: 20, max: 45, hint: "Qo'lning yuqori, eng yo'g'on qismidan (qo'ltiq ostidan) o'lchanadi." },
  wrist:     { label: "Bilak aylanasi", min: 13, max: 22, hint: "Bilak suyagi ustidan o'lchanadi." },
  dressLen:  { label: "Ko'ylak uzunligi", min: 70, max: 150, hint: "7-bo'yin umurtqasidan kerakli etak chizig'igacha (orqa tomondan)." },
};

export const DEFAULT_DESIGN = {
  skirt: 'trapetsiya',
  sleeve: 'kalta',
  neckline: 'dumaloq',
  neckDepth: 8,
  fit: 'yarim',
  fabric: 'paxta',
  print: 'silliq',
  color: '#2f6f73',
  color2: '#f2c14e',
  fabricWidth: 150,
  seam: 1.5,
  hem: 3,
};

export const SKIRTS = {
  tugri:      { name: "To'g'ri (qalam)" },
  trapetsiya: { name: "Trapetsiya (A-siluet)" },
  yarimKlyosh:{ name: "Yarim klyosh (180°)" },
  klyosh:     { name: "To'liq klyosh (360°)" },
  burmali:    { name: "Burmali (yig'ma)" },
};
export const SLEEVES = {
  yoq:      { name: "Yengsiz" },
  kalta:    { name: "Kalta yeng" },
  uchchorak:{ name: "3/4 yeng" },
  uzun:     { name: "Uzun yeng" },
};
export const NECKLINES = {
  dumaloq: { name: "Dumaloq", depth: 8 },
  v:       { name: "V-simon", depth: 16 },
  kvadrat: { name: "Kvadrat", depth: 11 },
  yoqa:    { name: "Yassi yoqa (Piter Pen)", depth: 7.5 },
};
export const FITS = {
  yopishgan: { name: "Yopishgan", b: 4,  w: 2, h: 3, s: 4, cap: 1.5 },
  yarim:     { name: "Yarim yopishgan", b: 6, w: 4, h: 4, s: 6, cap: 2 },
  erkin:     { name: "Erkin", b: 10, w: 8, h: 6, s: 8, cap: 2.5 },
};
export const FABRICS = {
  paxta:    { name: "Paxta (chit, satin, poplin)", capK: 1,   stretch: false, shrink: 0.05, needle: "80/12 universal", stitch: "2.5 mm", iron: "Yuqori harorat (paxta rejimi), bug' bilan" },
  shoyi:    { name: "Shoyi / atlas / krepdeshin",   capK: 0.6, stretch: false, shrink: 0.02, needle: "60/8 – 70/10 Microtex", stitch: "2.0 mm", iron: "Past harorat, faqat yupqa mato (doka) orqali" },
  trikotaj: { name: "Trikotaj (cho'ziluvchan)",     capK: 0.25,stretch: true,  shrink: 0.03, needle: "75/11 Stretch yoki Jersey", stitch: "2.5 mm + juda kichik zigzag (0.5)", iron: "O'rta harorat, bug'siz, bosib (surmasdan)" },
  jun:      { name: "Jun / kostyumbop mato",        capK: 1.2, stretch: false, shrink: 0.03, needle: "90/14 universal", stitch: "2.8 mm", iron: "O'rta harorat, nam doka orqali" },
};

// ---------- geometriya yordamchilari ----------
const P = (x, y) => ({ x, y });
const add = (a, b) => P(a.x + b.x, a.y + b.y);
const sub = (a, b) => P(a.x - b.x, a.y - b.y);
const mul = (a, k) => P(a.x * k, a.y * k);
const len = (a) => Math.hypot(a.x, a.y);
const norm = (a) => { const l = len(a) || 1; return P(a.x / l, a.y / l); };
const lerp = (a, b, t) => P(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export function bez(p0, p1, p2, p3, n = 24) {
  const r = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, u = 1 - t;
    r.push(P(
      u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x,
      u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y));
  }
  return r;
}
const seg = (a, b) => [P(a.x, a.y), P(b.x, b.y)];
export function plen(pts) { let s = 0; for (let i = 1; i < pts.length; i++) s += len(sub(pts[i], pts[i - 1])); return s; }
function arc(c, r, a0, a1, n = 40) { const o = []; for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; o.push(P(c.x + r * Math.cos(a), c.y + r * Math.sin(a))); } return o; }
function signedArea(poly) { let s = 0; for (let i = 0; i < poly.length; i++) { const a = poly[i], b = poly[(i + 1) % poly.length]; s += a.x * b.y - b.x * a.y; } return s / 2; }

// Chiziqni bir tomonga siljitish (normal bo'yicha). side=+1 / -1.
function offsetPolyline(pts, d, side) {
  const out = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    const t = norm(sub(b, a));
    out.push(add(pts[i], mul(P(t.y, -t.x), d * side)));
  }
  return out;
}
function lineIntersect(p, r, q, s) {
  const den = r.x * s.y - r.y * s.x;
  if (Math.abs(den) < 1e-9) return null;
  const t = ((q.x - p.x) * s.y - (q.y - p.y) * s.x) / den;
  return add(p, mul(r, t));
}

// Bo'lak: ketma-ket ulangan qirralar (har birida o'z chok haqi).
// Chok haqi bilan kesish chizig'ini quradi (burchaklar qirralar kesishmasi bo'yicha).
function buildPiece(piece) {
  const poly = [];
  piece.edges.forEach((e) => { for (let i = 0; i < e.pts.length - 1; i++) poly.push(e.pts[i]); });
  const orient = signedArea(poly) > 0 ? 1 : -1;
  const offs = piece.edges.map((e) => {
    const o = [];
    for (let i = 0; i < e.pts.length; i++) {
      const a = e.pts[Math.max(0, i - 1)], b = e.pts[Math.min(e.pts.length - 1, i + 1)];
      const t = norm(sub(b, a));
      const n = orient > 0 ? P(t.y, -t.x) : P(-t.y, t.x);
      o.push(add(e.pts[i], mul(n, e.sa)));
    }
    return o;
  });
  const cut = [];
  const maxSa = Math.max(...piece.edges.map((e) => e.sa), 0.5);
  for (let k = 0; k < offs.length; k++) {
    const cur = offs[k], nxt = offs[(k + 1) % offs.length];
    cut.push(...cur.slice(1, cur.length - 1));
    // burchak: joriy qirraning oxirgi yo'nalishi va keyingisining boshlanishi kesishmasi
    const p = cur[cur.length - 1], r = sub(cur[cur.length - 1], cur[cur.length - 2]);
    const q = nxt[0], s = sub(nxt[1], nxt[0]);
    const corner = piece.edges[k].pts[piece.edges[k].pts.length - 1];
    const x = lineIntersect(p, r, q, s);
    if (x && len(sub(x, corner)) < maxSa * 3.2) cut.push(x);
    else { cut.push(p); cut.push(q); }
  }
  piece.poly = poly;
  piece.cutLine = cut;
  const xs = cut.map((p) => p.x).concat(poly.map((p) => p.x));
  const ys = cut.map((p) => p.y).concat(poly.map((p) => p.y));
  piece.bbox = { x: Math.min(...xs), y: Math.min(...ys), X: Math.max(...xs), Y: Math.max(...ys) };
  piece.bbox.w = piece.bbox.X - piece.bbox.x;
  piece.bbox.h = piece.bbox.Y - piece.bbox.y;
  return piece;
}

// Kubik egri chiziq uchun yuqori balandlikni (cap) ikkiga bo'lish usulida topish
function sleeveCap(bw, ch) {
  const h1 = bez(P(0, ch), P(0.22 * bw, ch * 0.93), P(0.30 * bw, 0), P(0.5 * bw, 0), 40);
  const h2 = bez(P(0.5 * bw, 0), P(0.72 * bw, 0), P(0.76 * bw, ch * 0.88), P(bw, ch), 40);
  return { back: h1, front: h2, length: plen(h1) + plen(h2) };
}

// ================== ASOSIY KONSTRUKSIYA ==================
export function draft(m, d) {
  const F = FITS[d.fit] || FITS.yarim;
  const fab = FABRICS[d.fabric] || FABRICS.paxta;
  const sa = +d.seam || 1.5;
  const eB = fab.stretch ? Math.max(0, F.b - 4) : F.b;
  const eW = fab.stretch ? Math.max(0, F.w - 2) : F.w;
  const eH = fab.stretch ? Math.max(0, F.h - 2) : F.h;
  const sleeveless = d.sleeve === 'yoq';
  const checks = [];
  const warn = [];

  const halfB = (m.bust + eB) / 2;
  const backW = halfB / 2 - 1, frontW = halfB / 2 + 1;
  const nw0 = m.neck / 6 + 0.5;
  const NK = { dumaloq: { wAdd: 0, bd: 2 }, v: { wAdd: 1, bd: 2.5 }, kvadrat: { wAdd: 2.5, bd: 3 }, yoqa: { wAdd: 0, bd: 2 } }[d.neckline] || { wAdd: 0, bd: 2 };
  const nw = nw0 + NK.wAdd;
  const fnd = Math.max(+d.neckDepth || 8, nw0 + 0.5);
  // qo'ltiq o'mizi chuqurligi orqa bo'yin nuqtasidan: Ko'/10 + 10.5 + erkinlikning chorak qismi
  let chestY = NK.bd + m.bust / 10 + 10.5 + eB / 4;
  if (sleeveless) chestY -= 1.5; // yengsizda qo'ltiq o'mizi 1.5 sm ko'tariladi
  const shL = m.shoulder - NK.wAdd - (sleeveless ? 1 : 0);
  const bShL = shL + 0.5; // orqa yelkada 0.5 sm posadka
  const waistYb = 2 + m.backWaist;

  // --- bel qisqarishi (vitochkalar, yon choklar) ---
  const Wh = (m.waist + eW) / 2;
  const S = halfB - Wh;
  let cbIn = 0, side = 0, db = 0, df = 0;
  if (S <= 0) { side = S; }
  else {
    cbIn = (d.fit === 'erkin' || S < 4) ? 0 : 1;
    const rem = S - cbIn;
    side = Math.min(rem * 0.36, 5);
    db = Math.min(rem * 0.34, 4);
    df = Math.min(rem * 0.30, 3.5);
    side += rem - side - db - df;
  }
  const sB = side / 2, sF = side / 2;
  const dd = clamp(2.5 + (m.frontWaist - m.backWaist - 3), 1.5, 6); // ko'krak vitochkasi

  // ---------- ORQA BO'LAK ----------
  const bCBn = P(0, NK.bd), bSNP = P(nw, 0);
  const bST = P(nw + Math.sqrt(Math.max(1, bShL * bShL - 16)), 4);
  const bSide = P(backW, chestY), bWS = P(backW - sB, waistYb), bCBw = P(cbIn, waistYb);
  const backNeck = bez(bCBn, P(nw * 0.6, NK.bd), P(nw, NK.bd * 0.5), bSNP, 16);
  const backArm = bez(bST, P(bST.x - 0.4, 4 + (chestY - 4) * 0.5), P(bST.x - 0.4 + (backW - bST.x + 0.4) * 0.25, chestY), bSide, 24);
  const backSideLen = len(sub(bWS, bSide));
  const bdx = (cbIn + bWS.x) * 0.5;
  const back = buildPiece({
    id: 'back', name: "Orqa bo'lak", cut: 2, fold: false, color: '#5b8def',
    note: "Orqa markaz — yashirin molniya choki (2 sm chok haqi)",
    edges: [
      { pts: backNeck, sa: 1, label: "bo'yin" },
      { pts: seg(bSNP, bST), sa, label: 'yelka' },
      { pts: backArm, sa: sleeveless ? 0.7 : 1, label: "yeng o'mizi" },
      { pts: seg(bSide, bWS), sa, label: 'yon' },
      { pts: seg(bWS, bCBw), sa, label: 'bel' },
      { pts: [bCBw, P(0, chestY), bCBn], sa: 2, label: 'orqa markaz' },
    ],
    darts: db > 0.3 ? [[P(bdx - db / 2, waistYb), P(bdx, chestY + 2), P(bdx + db / 2, waistYb)]] : [],
    grain: [P(bdx, 8), P(bdx, waistYb - 6)],
    notches: [backArm[Math.round(backArm.length * 0.55)], backArm[Math.round(backArm.length * 0.62)]],
  });

  // ---------- OLD BO'LAK ----------
  const fCFn = P(0, fnd), fSNP = P(nw, 0);
  const fST = P(nw + Math.sqrt(Math.max(1, shL * shL - 4.5 * 4.5)), 4.5);
  const fSide = P(frontW, chestY);
  let frontNeck;
  if (d.neckline === 'v') frontNeck = [fCFn, P(nw * 0.5, fnd * 0.5), fSNP];
  else if (d.neckline === 'kvadrat') frontNeck = [fCFn, P(nw - 0.6, fnd), P(nw, fnd - 0.6), P(nw, fnd * 0.5), fSNP];
  else frontNeck = bez(fCFn, P(nw * 0.55, fnd), P(nw, fnd * 0.55), fSNP, 16);
  const frontArm = bez(fST, P(fST.x - 1.2, 4.5 + (chestY - 4.5) * 0.55), P(fST.x - 1.2 + (frontW - fST.x + 1.2) * 0.3, chestY), fSide, 24);
  const dirv = norm(P(-sF, waistYb - chestY));
  const fU = add(fSide, mul(dirv, 3.5));
  const fL = add(fU, mul(dirv, dd));
  const fWS = add(fL, mul(dirv, backSideLen - 3.5));
  const fCFw = P(0, fWS.y + 1);
  const bpX = Math.max(8, m.bust * 0.1 - 0.5), bpY = chestY + 2.5;
  const fwAt = (x) => fCFw.y + (fWS.y - fCFw.y) * (x / fWS.x);
  const front = buildPiece({
    id: 'front', name: "Old bo'lak", cut: 1, fold: true, color: '#e0685c',
    note: "Old markaz buklamada bichiladi",
    edges: [
      { pts: frontNeck, sa: 1, label: "bo'yin" },
      { pts: seg(fSNP, fST), sa, label: 'yelka' },
      { pts: frontArm, sa: sleeveless ? 0.7 : 1, label: "yeng o'mizi" },
      { pts: seg(fSide, fU), sa, label: 'yon' },
      { pts: seg(fU, fL), sa, label: 'vitochka' },
      { pts: seg(fL, fWS), sa, label: 'yon' },
      { pts: seg(fWS, fCFw), sa, label: 'bel' },
      { pts: seg(fCFw, fCFn), sa: 0, label: 'BUKLAMA', fold: true },
    ],
    darts: [
      [fU, P(bpX + 2.5, bpY), fL],
      ...(df > 0.3 ? [[P(bpX - df / 2, fwAt(bpX - df / 2)), P(bpX, bpY + 2.5), P(bpX + df / 2, fwAt(bpX + df / 2))]] : []),
    ],
    grain: [P(bpX * 0.55, fnd + 4), P(bpX * 0.55, fCFw.y - 5)],
    notches: [frontArm[Math.round(frontArm.length * 0.6)]],
    bp: P(bpX, bpY),
  });

  const backWS = (bWS.x - bCBw.x) - db;
  const frontWS = len(sub(fWS, fCFw)) - df;
  const armLen = plen(backArm) + plen(frontArm);
  const neckLen = plen(backNeck) + plen(frontNeck);
  checks.push({ ok: Math.abs(len(sub(fWS, fL)) + 3.5 - backSideLen) < 0.05, text: `Yon choklar: orqa ${backSideLen.toFixed(1)} sm = old ${(len(sub(fWS, fL)) + 3.5).toFixed(1)} sm (vitochka yopilgandan keyin)` });
  checks.push({ ok: true, text: `Ko'krak vitochkasi: ${dd.toFixed(1)} sm; bel vitochkalari: orqa ${db.toFixed(1)} sm, old ${df.toFixed(1)} sm; yon choklarda ${Math.max(0, side).toFixed(1)} sm` });
  checks.push({ ok: Math.abs(2 * (backWS + frontWS) - (m.waist + eW)) < 1.5, text: `Ko'ylak beli: ${(2 * (backWS + frontWS)).toFixed(1)} sm (bel ${m.waist} + erkinlik ${eW} = ${m.waist + eW} sm)` });

  const pieces = [front, back];

  // ---------- YUBKA ----------
  const skirtLen = Math.max(15, m.dressLen - m.backWaist);
  const isCircle = d.skirt === 'klyosh' || d.skirt === 'yarimKlyosh';
  const ha = isCircle ? 1 : (+d.hem || 3);
  let skirtWaistTotal = 0;
  if (d.skirt === 'tugri' || d.skirt === 'trapetsiya') {
    const hipQ = (m.hip + eH) / 4;
    const hd = Math.min(19, skirtLen - 5);
    const mk = (isFront) => {
      const hipW = isFront ? hipQ + 0.5 : hipQ - 0.5;
      const ws = isFront ? frontWS : backWS;
      const diff = hipW - ws;
      const dart = d.skirt === 'tugri' ? clamp(diff * 0.45, 0, 3) : clamp(diff * 0.25, 0, 2);
      const inset = diff - dart;
      const flare = d.skirt === 'trapetsiya' ? skirtLen * 0.22 : (skirtLen > 60 ? -1 : 0);
      const WS = P(hipW - inset, -0.8);
      const H = P(hipW, hd);
      const hemSide = P(hipW + flare, skirtLen - (flare > 0 ? flare * flare / (2 * skirtLen) * 2.2 : 0));
      const sideCurve = bez(WS, P(WS.x + inset * 0.6, hd * 0.25), P(hipW, hd * 0.55), H, 16);
      const hem = flare > 0 ? bez(hemSide, P(hemSide.x * 0.6, skirtLen + 0.2), P(hemSide.x * 0.3, skirtLen), P(0, skirtLen), 20) : seg(hemSide, P(0, skirtLen));
      const dx = Math.max(dart + 1, hipW * 0.42);
      const waistEdge = [P(0, 0), P(dx, -0.1), WS];
      const edges = [
        { pts: waistEdge, sa, label: 'bel' },
        { pts: sideCurve, sa, label: 'yon' },
        { pts: seg(H, hemSide), sa, label: 'yon' },
        { pts: hem, sa: ha, label: 'etak' },
      ];
      const vent = !isFront && d.skirt === 'tugri' && skirtLen > 50;
      if (isFront) edges.push({ pts: seg(P(0, skirtLen), P(0, 0)), sa: 0, label: 'BUKLAMA', fold: true });
      else if (vent) {
        edges.push({ pts: [P(0, skirtLen), P(-4, skirtLen)], sa: ha, label: 'shlitsa etagi' });
        edges.push({ pts: [P(-4, skirtLen), P(-4, skirtLen - 18)], sa: 1, label: 'shlitsa' });
        edges.push({ pts: [P(-4, skirtLen - 18), P(0, skirtLen - 21)], sa: 1.5, label: 'shlitsa' });
        edges.push({ pts: seg(P(0, skirtLen - 21), P(0, 0)), sa: 2, label: 'orqa markaz' });
      } else edges.push({ pts: seg(P(0, skirtLen), P(0, 0)), sa: 2, label: 'orqa markaz' });
      skirtWaistTotal += 2 * (dx + len(sub(WS, P(dx, -0.1))) - dart);
      return buildPiece({
        id: isFront ? 'skirtF' : 'skirtB', name: isFront ? "Yubka oldi" : "Yubka orqasi",
        cut: isFront ? 1 : 2, fold: isFront, color: isFront ? '#f0a94b' : '#58b38a',
        note: vent ? "Orqa markazda shlitsa (yurish uchun kesik) bor" : (isFront ? "Old markaz buklamada" : "Orqa markaz — molniya davomi"),
        edges,
        darts: dart > 0.3 ? [[P(dx - dart / 2, -0.05), P(dx, isFront ? 9 : 12), P(dx + dart / 2, -0.15)]] : [],
        grain: [P(hipW * 0.5, hd + 4), P(hipW * 0.5, skirtLen - 8)],
        notches: [H],
      });
    };
    pieces.push(mk(true), mk(false));
    if (d.skirt === 'tugri') {
      const hemCirc = 4 * ((m.hip + eH) / 4) + (skirtLen > 60 ? -4 : 0);
      checks.push({ ok: true, text: `Etak aylanasi ≈ ${hemCirc.toFixed(0)} sm. ${skirtLen > 50 ? "Yurish uchun orqada 18 sm shlitsa qo'shildi." : ''}` });
    }
  } else if (isCircle) {
    const Wtot = 2 * (frontWS + backWS);
    const thetaTot = d.skirt === 'klyosh' ? 2 * Math.PI : Math.PI;
    const r = Wtot / thetaTot, R = r + skirtLen;
    const a = thetaTot / 4;
    const mk = (isFront) => {
      const a0 = Math.PI / 2, a1 = Math.PI / 2 - a;
      const inner = arc(P(0, 0), r, a0, a1, 30);
      const outer = arc(P(0, 0), R, a1, a0, 60);
      const edges = [
        { pts: inner, sa: 1, label: 'bel' },
        { pts: seg(inner[inner.length - 1], outer[0]), sa, label: 'yon' },
        { pts: outer, sa: 1, label: 'etak' },
        isFront ? { pts: seg(P(0, R), P(0, r)), sa: 0, label: 'BUKLAMA', fold: true }
                : { pts: seg(P(0, R), P(0, r)), sa: 2, label: 'orqa markaz' },
      ];
      const mid = (a0 + a1) / 2;
      return buildPiece({
        id: isFront ? 'skirtF' : 'skirtB', name: isFront ? "Yubka oldi (klyosh)" : "Yubka orqasi (klyosh)",
        cut: isFront ? 1 : 2, fold: isFront, color: isFront ? '#f0a94b' : '#58b38a',
        note: `Bel radiusi r = ${r.toFixed(1)} sm, etak radiusi R = ${R.toFixed(1)} sm`,
        edges, darts: [],
        grain: [P((r + 4) * Math.cos(mid), (r + 4) * Math.sin(mid)), P((R - 6) * Math.cos(mid), (R - 6) * Math.sin(mid))],
        notches: [],
      });
    };
    pieces.push(mk(true), mk(false));
    skirtWaistTotal = Wtot;
    checks.push({ ok: true, text: `Klyosh: bel radiusi r = bel choki / burchak = ${Wtot.toFixed(1)} / ${thetaTot.toFixed(3)} = ${r.toFixed(2)} sm` });
    warn.push("Klyosh yubka bel chizig'i qiyshiq ip bo'ylab cho'ziladi: bichgandan so'ng belga darhol kromka lenta (staylent) yopishtiring.");
  } else if (d.skirt === 'burmali') {
    const ratio = fab.stretch ? 1.6 : 2;
    const mk = (isFront) => {
      const w = (isFront ? frontWS : backWS) * ratio;
      const edges = [
        { pts: seg(P(0, 0), P(w, 0)), sa, label: 'bel (burma)' },
        { pts: seg(P(w, 0), P(w, skirtLen)), sa, label: 'yon' },
        { pts: seg(P(w, skirtLen), P(0, skirtLen)), sa: ha, label: 'etak' },
        isFront ? { pts: seg(P(0, skirtLen), P(0, 0)), sa: 0, label: 'BUKLAMA', fold: true }
                : { pts: seg(P(0, skirtLen), P(0, 0)), sa: 2, label: 'orqa markaz' },
      ];
      return buildPiece({
        id: isFront ? 'skirtF' : 'skirtB', name: isFront ? "Yubka oldi (burmali)" : "Yubka orqasi (burmali)",
        cut: isFront ? 1 : 2, fold: isFront, color: isFront ? '#f0a94b' : '#58b38a',
        note: `Burma koeffitsienti ×${ratio}: ${w.toFixed(1)} sm → ${(w / ratio).toFixed(1)} sm ga yig'iladi`,
        edges, darts: [], grain: [P(w * 0.5, 6), P(w * 0.5, skirtLen - 6)], notches: [],
      });
    };
    pieces.push(mk(true), mk(false));
    skirtWaistTotal = 2 * (frontWS + backWS);
  }
  if (skirtWaistTotal) checks.push({ ok: Math.abs(skirtWaistTotal - 2 * (frontWS + backWS)) < 0.6, text: `Bel choki mosligi: lif ${(2 * (frontWS + backWS)).toFixed(1)} sm, yubka ${skirtWaistTotal.toFixed(1)} sm${d.skirt === 'burmali' ? ' (burma yig\'ilgandan keyin)' : ''}` });

  // ---------- YENG ----------
  let sleeveInfo = null;
  if (!sleeveless) {
    const target = armLen + F.cap * fab.capK;
    let bw = m.bicep + F.s * (fab.stretch ? 0.5 : 1);
    let lo = 6, hi = 24, cap;
    if (sleeveCap(bw, lo).length > target) { bw = Math.max(m.bicep, bw - 3); }
    while (sleeveCap(bw, hi).length < target) bw += 1;
    for (let i = 0; i < 50; i++) { const mid = (lo + hi) / 2; if (sleeveCap(bw, mid).length < target) lo = mid; else hi = mid; }
    const ch = (lo + hi) / 2; cap = sleeveCap(bw, ch);
    const longBot = Math.max(m.wrist + 9, 24);
    const sl = d.sleeve === 'kalta' ? 22 : d.sleeve === 'uchchorak' ? m.sleeveLen * 0.75 : m.sleeveLen;
    const bot = d.sleeve === 'kalta' ? bw - 2 : d.sleeve === 'uchchorak' ? (bw + longBot) / 2 : longBot;
    const hemL = P(bw / 2 - bot / 2, sl), hemR = P(bw / 2 + bot / 2, sl);
    const sleeveHa = d.sleeve === 'kalta' ? 2.5 : 3;
    const sleeve = buildPiece({
      id: 'sleeve', name: 'Yeng', cut: 2, fold: false, color: '#9a7fd1',
      note: `Yeng boshi balandligi ${ch.toFixed(1)} sm. Bitta kertik — old, ikkita — orqa.`,
      edges: [
        { pts: cap.back, sa: 1, label: 'yeng boshi (orqa)' },
        { pts: cap.front, sa: 1, label: 'yeng boshi (old)' },
        { pts: seg(P(bw, ch), hemR), sa, label: 'yeng choki' },
        { pts: seg(hemR, hemL), sa: sleeveHa, label: 'yeng etagi' },
        { pts: seg(hemL, P(0, ch)), sa, label: 'yeng choki' },
      ],
      darts: [],
      grain: [P(bw / 2, ch + 2), P(bw / 2, sl - 5)],
      notches: [P(bw / 2, 0), cap.front[Math.round(cap.front.length * 0.55)], cap.back[Math.round(cap.back.length * 0.42)], cap.back[Math.round(cap.back.length * 0.5)]],
    });
    pieces.push(sleeve);
    sleeveInfo = { bw, ch, capLen: cap.length, sl, bot };
    const ease = cap.length - armLen;
    checks.push({ ok: ease > -0.3 && ease < 4, text: `Yeng o'mizi ${armLen.toFixed(1)} sm; yeng boshi ${cap.length.toFixed(1)} sm → posadka ${ease.toFixed(1)} sm (${fab.name.split(' ')[0].toLowerCase()} uchun tavsiya ${(F.cap * fab.capK).toFixed(1)} sm)` });
    if (bot < m.wrist + 6 && d.sleeve === 'uzun') warn.push("Yeng etagi tor: qo'l sig'ishi uchun manjet va tirqish (razrez) qo'shing.");
  } else {
    checks.push({ ok: true, text: `Yengsiz: qo'ltiq o'mizi 1.5 sm ko'tarildi, yelka 1 sm qisqardi. O'miz uzunligi ${armLen.toFixed(1)} sm — qiyshiq bekka ${(armLen * 2 + 10).toFixed(0)} sm kerak.` });
  }

  // ---------- BO'YIN OBTACHKALARI ----------
  const facingW = 5;
  const mkFacing = (neck, isFront, id, name) => {
    const mid = neck[Math.floor(neck.length / 2)];
    let o = offsetPolyline(neck, facingW, 1);
    if (len(sub(o[Math.floor(o.length / 2)], P(0, 0))) < len(mid)) o = offsetPolyline(neck, facingW, -1);
    o[0] = P(0, o[0].y);
    // yelka tomondagi uchini yelka chizig'iga tortish
    const end = neck[neck.length - 1];
    const sh = isFront ? fST : bST;
    const shDir = norm(sub(sh, end));
    o[o.length - 1] = add(end, mul(shDir, facingW));
    const outer = o.slice().reverse();
    return buildPiece({
      id, name, cut: isFront ? 1 : 2, fold: isFront, color: '#c9b37e',
      note: "Dublerin (yelimli qistirma) bilan",
      edges: [
        { pts: neck, sa: 1, label: "bo'yin" },
        { pts: seg(end, outer[0]), sa, label: 'yelka' },
        { pts: outer, sa: 0.5, label: 'ichki chet (overlok)' },
        isFront ? { pts: seg(outer[outer.length - 1], neck[0]), sa: 0, label: 'BUKLAMA', fold: true }
                : { pts: seg(outer[outer.length - 1], neck[0]), sa: 2, label: 'orqa markaz' },
      ],
      darts: [], grain: [], notches: [],
    });
  };
  pieces.push(mkFacing(frontNeck, true, 'facingF', "Old obtachka"));
  pieces.push(mkFacing(backNeck, false, 'facingB', "Orqa obtachka"));

  // ---------- YASSI YOQA (Piter Pen) ----------
  if (d.neckline === 'yoqa') {
    // Old bo'lak ko'zgu aksida aylantirilib, yelka choklari ustma-ust qo'yiladi
    const ub = norm(sub(bST, bSNP));
    const uf = norm(sub(fST, fSNP));
    const ufm = P(-uf.x, uf.y);
    const ang = Math.atan2(ub.y, ub.x) - Math.atan2(ufm.y, ufm.x) + (8 * Math.PI / 180); // 8° — yoqa biroz tik turishi uchun
    const tf = (p) => {
      const q = P(-(p.x - fSNP.x), p.y - fSNP.y);
      return P(bSNP.x + q.x * Math.cos(ang) - q.y * Math.sin(ang), bSNP.y + q.x * Math.sin(ang) + q.y * Math.cos(ang));
    };
    const fn = frontNeck.map(tf).reverse(); // SNP → CF
    const inner = backNeck.concat(fn.slice(1));
    let o = offsetPolyline(inner, 7, 1);
    const si = backNeck.length - 1;
    if ((o[si].x - inner[si].x) * (bST.x - bSNP.x) + (o[si].y - inner[si].y) * (bST.y - bSNP.y) < 0) o = offsetPolyline(inner, 7, -1);
    const k = 8, n = o.length;
    const round = [];
    const A = o[n - 1 - k], C = o[n - 1], B = inner[n - 1];
    for (let i = 1; i <= 12; i++) { const t = i / 12; round.push(P((1 - t) * (1 - t) * A.x + 2 * (1 - t) * t * C.x + t * t * B.x, (1 - t) * (1 - t) * A.y + 2 * (1 - t) * t * C.y + t * t * B.y)); }
    const outerFull = o.slice(0, n - k).concat(round); // CB → CF
    const outerRev = outerFull.slice().reverse(); // CF → CB
    const collar = buildPiece({
      id: 'collar', name: 'Yoqa', cut: 4, fold: false, color: '#e58fb1',
      note: "4 ta (2 ustki + 2 ostki) + 2 ta dublerin. Ostki yoqani 0.2 sm kichraytiring.",
      edges: [
        { pts: inner, sa: 1, label: "bo'yin" },
        { pts: outerRev, sa: 0.7, label: 'tashqi chet' },
        { pts: seg(outerRev[outerRev.length - 1], inner[0]), sa: 1, label: 'orqa markaz' },
      ],
      darts: [], grain: [P(inner[0].x + 2, inner[0].y + 1), P(inner[0].x + 2, inner[0].y + 6)], notches: [inner[si]],
    });
    pieces.push(collar);
  }

  const zipLen = [40, 45, 50, 55, 60].find((z) => z >= (waistYb - NK.bd) + 12) || 60;

  return {
    pieces, checks, warn, sa,
    info: {
      halfB, backW, frontW, chestY, waistYb, nw, fnd, dd, db, df, side, cbIn, skirtLen,
      armLen, neckLen, frontWS, backWS, sleeve: sleeveInfo, eB, eW, eH, zipLen, ha,
    },
  };
}

// ================== MATOGA JOYLASH ==================
// Qavat-qavat (shelf) joylash: ip yo'nalishi saqlanadi (faqat 180° burish mumkin).
export function layout(dr, d) {
  const FW = +d.fabricWidth || 150, HW = FW / 2, gap = 1.5;
  const items = [];
  dr.pieces.forEach((p) => {
    const w = p.bbox.w, h = p.bbox.h;
    if (p.fold) {
      if (w + gap <= HW) items.push({ p, w, h, zone: 'double', n: p.cut, fold: true });
      else for (let i = 0; i < 2; i++) items.push({ p, w, h, zone: 'single', n: 1, fold: false, split: true });
    } else {
      const placements = Math.ceil(p.cut / 2);
      if (w + gap <= HW) for (let i = 0; i < placements; i++) items.push({ p, w, h, zone: 'double', n: 2, fold: false });
      else for (let i = 0; i < p.cut; i++) items.push({ p, w, h, zone: 'single', n: 1, fold: false });
    }
  });
  const pack = (list, width) => {
    const shelves = []; const placed = [];
    list.sort((a, b) => (b.fold - a.fold) || (b.h - a.h));
    let y = 0;
    for (const it of list) {
      let s = null;
      if (!it.fold) s = shelves.find((sh) => sh.x + it.w + gap <= width && it.h <= sh.h + 0.01);
      if (!s) { s = { y, x: 0, h: it.h }; shelves.push(s); y += it.h + gap; }
      placed.push({ ...it, x: s.x, y: s.y });
      s.x += it.w + gap;
    }
    return { placed, length: y };
  };
  const sgl = pack(items.filter((i) => i.zone === 'single'), FW);
  // Ochiq matodagi qatorlarda bo'sh joy qolsa, kichik juft bo'laklarni u yerga (2 nusxada, oyna aksida) joylash
  const shelfFree = [];
  sgl.placed.forEach((it) => {
    let s = shelfFree.find((f) => f.y === it.y);
    if (!s) { s = { y: it.y, h: it.h, x: 0 }; shelfFree.push(s); }
    s.x = Math.max(s.x, it.x + it.w + gap);
    s.h = Math.max(s.h, it.h);
  });
  const rest = [];
  items.filter((i) => i.zone === 'double').sort((a, b) => b.h - a.h).forEach((it) => {
    if (it.fold) { // buklama bo'lakni ochiq holda (ikki yarmi yonma-yon) joylash
      const s = shelfFree.find((f) => f.x + 2 * it.w + gap <= FW && it.h <= f.h);
      if (s) { sgl.placed.push({ ...it, n: 1, zone: 'single', x: s.x, y: s.y, unfold: true, w: 2 * it.w }); s.x += 2 * it.w + gap; }
      else rest.push(it);
      return;
    }
    let done = 0;
    for (let c = 0; c < 2; c++) {
      const s = shelfFree.find((f) => f.x + it.w + gap <= FW && it.h <= f.h);
      if (s) { sgl.placed.push({ ...it, n: 1, zone: 'single', x: s.x, y: s.y, mirror: c === 1 }); s.x += it.w + gap; done++; }
    }
    if (done === 1) { // ikkinchi nusxa sig'madi — birinchisini qaytarib, ikki qavatli qismda bichamiz
      const back = sgl.placed.pop();
      const s = shelfFree.find((f) => f.y === back.y);
      if (s && Math.abs(s.x - (back.x + it.w + gap)) < 1e-6) s.x = back.x;
      rest.push(it);
    } else if (done === 0) rest.push(it);
  });
  const dbl = pack(rest, HW);
  const raw = dbl.length + sgl.length;
  const fab = FABRICS[d.fabric] || FABRICS.paxta;
  const withShrink = raw * (1 + fab.shrink) + (d.print === 'atlas' || d.print === 'katak' ? 15 : 5);
  const meters = Math.ceil(withShrink / 10) / 10;
  const warns = [];
  if (sgl.placed.length) warns.push("Ba'zi bo'laklar mato yarmiga sig'madi — ular ochiq (bir qavat) matoda bichiladi; ikkinchisini oyna aksida qo'ying.");
  if (sgl.placed.some((x) => x.split)) warns.push("Buklamadagi katta bo'lak ikki qismga bo'linadi: old markazga qo'shimcha chok (1.5 sm chok haqi qo'shing).");
  if (sgl.placed.some((x) => x.w > FW)) warns.push(`Bo'lak eni ${FW} sm matodan keng! Kengroq mato tanlang yoki uzunlikni qisqartiring.`);
  return { FW, HW, double: dbl, single: sgl, rawCm: raw, meters, warns };
}
