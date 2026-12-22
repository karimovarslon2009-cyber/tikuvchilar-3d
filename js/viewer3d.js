// 3D ko'rinish: tikuvchi manekeni ustida parametrik ko'ylak.
// Birlik — santimetr, y = 0 bel chizig'i, θ = 0 old markaz (+z), θ = π/2 o'ng yon (+x).
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const TAU = Math.PI * 2;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const smooth = (e0, e1, x) => { const t = clamp((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); };

// Ellips aylanasidan (Ramanujan) yarim o'qlarni topish: a = k·b
function ellipseFromCirc(C, k) {
  const f = Math.PI * (3 * (k + 1) - Math.sqrt((3 * k + 1) * (k + 3)));
  const b = C / f;
  return { a: k * b, b };
}

// ---------- mato teksturasi ----------
function makeFabricTexture(print, c1, c2) {
  const S = 512, cv = document.createElement('canvas'); cv.width = cv.height = S;
  const g = cv.getContext('2d');
  g.fillStyle = c1; g.fillRect(0, 0, S, S);
  if (print === 'yollar') {
    g.fillStyle = c2; for (let x = 0; x < S; x += 64) g.fillRect(x, 0, 22, S);
    g.globalAlpha = 0.5; g.fillStyle = '#ffffff'; for (let x = 30; x < S; x += 64) g.fillRect(x, 0, 4, S); g.globalAlpha = 1;
  } else if (print === 'noxat') {
    g.fillStyle = c2;
    for (let y = 0; y < S; y += 64) for (let x = 0; x < S; x += 64) {
      g.beginPath(); g.arc(x + ((y / 64) % 2) * 32 + 16, y + 16, 9, 0, TAU); g.fill();
    }
  } else if (print === 'katak') {
    g.globalAlpha = 0.55; g.fillStyle = c2;
    for (let x = 0; x < S; x += 64) g.fillRect(x, 0, 32, S);
    for (let y = 0; y < S; y += 64) g.fillRect(0, y, S, 32);
    g.globalAlpha = 1;
  } else if (print === 'atlas') {
    // Ikat (abr) uslubi: vertikal naqshlar, chetlari gorizontal «yoyilgan»
    const cols = [c2, '#f7efe2', '#b8323e', c2];
    const motifs = [];
    for (let i = 0; i < 4; i++) motifs.push({ cx: i * 128 + 64, w: 52, col: cols[i % cols.length] });
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let y = 0; y < S; y += 2) {
      motifs.forEach((m, i) => {
        const phase = ((y + (i % 2) * 128) % 256) / 256;           // romb shakli
        const hw = m.w * (1 - Math.abs(phase * 2 - 1)) + 4;
        const j = (rnd() - 0.5) * 10;                                // ikat titrashi
        g.fillStyle = m.col; g.fillRect(m.cx - hw + j, y, hw * 2, 2);
        const ihw = hw * 0.45; g.fillStyle = c1; g.fillRect(m.cx - ihw + j * 0.6, y, ihw * 2, 2);
      });
      const j2 = (rnd() - 0.5) * 6; g.fillStyle = '#f7efe2'; g.globalAlpha = 0.8;
      g.fillRect(((y * 0) + 128) - 2 + j2, y, 4, 2); g.fillRect(384 - 2 + j2, y, 4, 2); g.globalAlpha = 1;
    }
  }
  // to'qima tuzilishi (shovqin)
  const id = g.getImageData(0, 0, S, S), p = id.data;
  for (let i = 0; i < p.length; i += 4) {
    const x = (i / 4) % S, y = Math.floor(i / 4 / S);
    const n = ((x % 2) ^ (y % 2)) * 6 - 3 + (Math.random() - 0.5) * 8;
    p[i] = clamp(p[i] + n, 0, 255); p[i + 1] = clamp(p[i + 1] + n, 0, 255); p[i + 2] = clamp(p[i + 2] + n, 0, 255);
  }
  g.putImageData(id, 0, 0);
  const t = new THREE.CanvasTexture(cv);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

export class Viewer {
  constructor(el) {
    this.el = el;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
    this.renderer.setPixelRatio(Math.min(2, window.devicePixelRatio));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    el.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#ece6dc');
    this.camera = new THREE.PerspectiveCamera(32, 1, 1, 3000);
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.minDistance = 60; this.controls.maxDistance = 600;
    this.controls.maxPolarAngle = Math.PI * 0.62;

    this.scene.add(new THREE.HemisphereLight('#fff8ee', '#8a7a68', 1.1));
    const key = new THREE.DirectionalLight('#ffffff', 2.2);
    key.position.set(120, 220, 180); key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    Object.assign(key.shadow.camera, { left: -120, right: 120, top: 120, bottom: -160, near: 10, far: 700 });
    this.scene.add(key);
    const rim = new THREE.DirectionalLight('#ffe2c4', 0.9); rim.position.set(-160, 120, -200); this.scene.add(rim);

    this.root = new THREE.Group(); this.scene.add(this.root);
    this.pulse = 0; this.hl = new Set(); this.showSeams = false; this.showForm = true;
    this._resize = () => this.resize(); window.addEventListener('resize', this._resize);
    new ResizeObserver(this._resize).observe(el);
    this.resize();
    const loop = () => { requestAnimationFrame(loop); this.tick(); };
    loop();
  }

  resize() {
    const w = this.el.clientWidth || 600, h = this.el.clientHeight || 600;
    this.renderer.setSize(w, h, false);
    this.renderer.domElement.style.width = '100%'; this.renderer.domElement.style.height = '100%';
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
  }

  tick() {
    this.pulse += 0.06;
    const k = 0.35 + 0.35 * Math.sin(this.pulse);
    this.meshes?.forEach((m) => {
      const on = this.hl.has('all') || this.hl.has(m.userData.part);
      m.material.emissive.setRGB(on ? 0.55 * k : 0, on ? 0.22 * k : 0, 0);
    });
    this.seams?.forEach((s) => {
      const on = this.hl.has('seams') || this.hl.has(s.userData.part);
      s.visible = on || this.showSeams;
      s.material.color.set(on ? '#ff5a1f' : '#3b2f29');
      s.material.opacity = on ? 0.6 + 0.4 * Math.sin(this.pulse * 1.3) : 0.55;
      s.scale.setScalar(1);
    });
    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  }

  // ---------- tana profili ----------
  makeBody(m) {
    const nr = m.neck / TAU;
    const snpY = m.backWaist + 2, shY = snpY - 4;
    const armY = snpY - (2 + m.bust / 10 + 10.5), bustY = armY - 3;
    const aSh = m.neck / 6 + 0.5 + m.shoulder - 1.5;
    const e = (C, k, dlt) => { const r = ellipseFromCirc(C, k); return { a: r.a, bf: r.b * (1 + dlt), bb: r.b * (1 - dlt) }; };
    const prof = [
      { y: -34, ...e(m.hip * 0.9, 1.2, -0.05) },
      { y: -19, ...e(m.hip, 1.28, -0.1) },
      { y: -9, ...e((m.hip + m.waist) / 2, 1.33, -0.05) },
      { y: 0, ...e(m.waist, 1.38, 0) },
      { y: bustY - 7, ...e(m.waist + (m.bust - m.waist) * 0.55, 1.36, 0.07) },
      { y: bustY, ...e(m.bust, 1.3, 0.15) },
      { y: armY, ...e(m.bust * 0.95, 1.45, 0.05) },
      { y: shY - 2, a: aSh - 0.6, bf: 8.6, bb: 8.6 },
      { y: shY, a: aSh, bf: 7.6, bb: 7.6 },
      { y: shY + 1.6, a: aSh * 0.72, bf: 6.8, bb: 6.8 },
      { y: snpY, a: nr * 1.12, bf: nr, bb: nr * 1.05 },
      { y: snpY + 9, a: nr * 0.93, bf: nr * 0.93, bb: nr * 0.93 },
    ];
    const at = (y) => {
      y = clamp(y, prof[0].y, prof[prof.length - 1].y);
      let i = 0; while (i < prof.length - 2 && prof[i + 1].y < y) i++;
      const p0 = prof[Math.max(0, i - 1)], p1 = prof[i], p2 = prof[i + 1], p3 = prof[Math.min(prof.length - 1, i + 2)];
      const t = (y - p1.y) / (p2.y - p1.y);
      const cr = (k) => { // Catmull-Rom, monotonlikni buzmaslik uchun cheklangan
        const v = 0.5 * ((2 * p1[k]) + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t * t + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t * t * t);
        return clamp(v, Math.min(p1[k], p2[k]) - 0.6, Math.max(p1[k], p2[k]) + 0.6);
      };
      return { a: cr('a'), bf: cr('bf'), bb: cr('bb') };
    };
    return { at, snpY, shY, armY, bustY, aSh, nr, bottom: -34, top: snpY + 9 };
  }

  update(m, d, dr) {
    this.root.clear();
    this.meshes = []; this.seams = [];
    const B = this.makeBody(m), I = dr.info;
    this.B = B;
    const sleeveless = d.sleeve === 'yoq';
    const tex = makeFabricTexture(d.print, d.color, d.color2);
    const tile = d.print === 'atlas' ? 34 : 18;
    tex.repeat.set(1 / tile, 1 / tile);
    const fabricMat = (part) => {
      const shiny = d.fabric === 'shoyi';
      const mat = new THREE.MeshStandardMaterial({
        map: tex, side: THREE.DoubleSide, roughness: shiny ? 0.42 : d.fabric === 'jun' ? 0.95 : 0.82,
        metalness: 0, emissive: new THREE.Color(0, 0, 0),
      });
      return mat;
    };

    // ---------- manekin ----------
    const formGroup = new THREE.Group(); formGroup.visible = this.showForm; this.formGroup = formGroup;
    {
      const NU = 96, NV = 90, pos = [], idx = [];
      for (let j = 0; j <= NV; j++) {
        const y = B.bottom + (B.top - B.bottom) * j / NV, s = B.at(y);
        for (let i = 0; i <= NU; i++) {
          const t = i / NU * TAU, c = Math.cos(t);
          pos.push(s.a * Math.sin(t), y, (c > 0 ? s.bf : s.bb) * c);
        }
      }
      for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) {
        const a = j * (NU + 1) + i, b = a + NU + 1; idx.push(a, b, a + 1, b, b + 1, a + 1);
      }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
      const linen = new THREE.MeshStandardMaterial({ color: '#d9c9ad', roughness: 0.95 });
      const form = new THREE.Mesh(g, linen); form.castShadow = true; formGroup.add(form);
      const capTop = new THREE.Mesh(new THREE.CircleGeometry(B.nr * 0.93, 32), new THREE.MeshStandardMaterial({ color: '#6b4f3a', roughness: 0.6 }));
      capTop.rotation.x = -Math.PI / 2; capTop.position.y = B.top + 0.01; formGroup.add(capTop);
      const knob = new THREE.Mesh(new THREE.SphereGeometry(2.2, 20, 12), capTop.material); knob.position.y = B.top + 1.6; formGroup.add(knob);
      const sb = B.at(B.bottom);
      const capBot = new THREE.Mesh(new THREE.CircleGeometry(1, 48), capTop.material);
      capBot.scale.set(sb.a, sb.bf, 1); capBot.rotation.x = Math.PI / 2; capBot.position.y = B.bottom; formGroup.add(capBot);
    }
    const floorY = -Math.max(I.skirtLen + 8, 60);
    {
      const wood = new THREE.MeshStandardMaterial({ color: '#4a3628', roughness: 0.5, metalness: 0.1 });
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.3, B.bottom - floorY, 16), wood);
      pole.position.y = (B.bottom + floorY) / 2; pole.castShadow = true; formGroup.add(pole);
      const base = new THREE.Mesh(new THREE.CylinderGeometry(16, 18, 3, 40), wood);
      base.position.y = floorY + 1.5; base.castShadow = true; formGroup.add(base);
    }
    this.root.add(formGroup);
    const floor = new THREE.Mesh(new THREE.CircleGeometry(260, 64), new THREE.ShadowMaterial({ opacity: 0.18 }));
    floor.rotation.x = -Math.PI / 2; floor.position.y = floorY; floor.receiveShadow = true; this.root.add(floor);

    // ---------- ko'ylak sirti ----------
    const offB = I.eB / TAU + 0.35, offW = I.eW / TAU + 0.35, offH = I.eH / TAU + 0.35;
    const bodiceOff = (y) => y <= B.bustY ? offW + (offB - offW) * smooth(0, B.bustY, y)
      : offB + (0.3 - offB) * smooth(B.bustY, B.shY, y);
    const L = I.skirtLen;
    const sk = d.skirt;
    const waistR = B.at(0);
    const skirtRad = (th, y) => { // qo'shimcha radial kenglik + vertikal etak to'lqini
      const t = -y, base = B.at(Math.max(y, -19)), body = B.at(y);
      let add = 0, wave = 0;
      const hipOff = Math.max(0, base.a - body.a) * 0 + offH;
      if (sk === 'tugri') add = (y > -19 ? bodiceOff(0) + (offH - bodiceOff(0)) * smooth(0, -19, y) : offH) + Math.max(0, (base.a - body.a));
      else if (sk === 'trapetsiya') add = hipOff + Math.max(0, base.a - body.a) + 0.15 * Math.max(0, t - 6);
      else {
        const half = sk === 'yarimKlyosh', bur = sk === 'burmali';
        const k = bur ? 0.2 : half ? 0.36 : 0.58;
        const A = bur ? 0.7 + t * 0.035 : t * (half ? 0.085 : 0.13);
        const n = bur ? 28 : half ? 9 : 12;
        const ph = 0.35 * Math.sin(t * 0.05) + (bur ? 0 : 0.2);
        wave = A * Math.sin(n * th + ph);
        add = (bur ? 2.0 : 0.6) + k * t + wave;
        const need = (B.at(Math.max(y, -19)).a - waistR.a) + offH + 0.4; // son ustidan o'tishi kerak
        if (y > -24) add = Math.max(add, need * smooth(0, -19, y) + offW * (1 - smooth(0, -19, y)) + wave * 0.3);
      }
      return { add, wave };
    };
    const surfPoint = (th, y, extra = 0) => {
      const c = Math.cos(th), s = Math.sin(th);
      if (y >= 0) {
        const b = B.at(y), o = bodiceOff(y) + extra;
        return new THREE.Vector3((b.a + o) * s, y, ((c > 0 ? b.bf : b.bb) + o) * c);
      }
      const yb = Math.max(y, -19);
      const ref = sk === 'tugri' || sk === 'trapetsiya' ? B.at(y > -19 ? y : -19) : waistR;
      const r = skirtRad(th, y), o = r.add + extra;
      const base = (sk === 'tugri' || sk === 'trapetsiya') ? B.at(y) : waistR;
      void yb; void ref;
      return new THREE.Vector3((base.a + o) * s, y, ((c > 0 ? base.bf : base.bb) + o) * c);
    };
    this.surfPoint = surfPoint;

    // bo'yin o'yig'i chizig'i
    const nwAdd = { dumaloq: 0, v: 1, kvadrat: 2.5, yoqa: 0 }[d.neckline] || 0;
    const bd = { dumaloq: 2, v: 2.5, kvadrat: 3, yoqa: 2 }[d.neckline] || 2;
    const fnd = I.fnd;
    const neckEdge = (th) => {
      const phi = Math.abs(Math.atan2(Math.sin(th), Math.cos(th))); // 0 old ... π orqa
      let drop;
      if (phi <= Math.PI / 2) {
        const u = phi / (Math.PI / 2);
        if (d.neckline === 'v') drop = fnd * Math.max(0, 1 - u * 1.25);
        else if (d.neckline === 'kvadrat') drop = fnd * smooth(0.62, 0.48, u);
        else drop = fnd * Math.pow(Math.cos(phi), 1.6);
      } else drop = bd * Math.pow(-Math.cos(phi), 1.5);
      return B.snpY - 1.3 - drop - nwAdd * 0.45 * Math.pow(Math.sin(phi), 2);
    };
    this.neckEdge = neckEdge;

    // yengsiz o'miz teshigi
    const armTop = B.shY - 0.6, armBot = B.armY + 1.5;
    const inArmhole = (th, y) => {
      if (!sleeveless) return false;
      const ds = Math.abs(Math.abs(Math.atan2(Math.sin(th), Math.cos(th))) - Math.PI / 2);
      const arcd = ds * B.at(y).a;
      const yc = (armTop + armBot) / 2, rh = (armTop - armBot) / 2, rw = 6.8;
      return (arcd / rw) ** 2 + ((y - yc) / rh) ** 2 < 1;
    };

    const gridMesh = (NU, NV, yOf, part, skip) => {
      const pos = [], uv = [], idx = [], inside = [];
      for (let j = 0; j <= NV; j++) {
        let arcAcc = 0, prev = null;
        for (let i = 0; i <= NU; i++) {
          const th = -Math.PI + i / NU * TAU; // orqa markazdan boshlab (molniya choki)
          const y = yOf(th, j / NV);
          const p = surfPoint(th, y);
          if (prev) arcAcc += p.distanceTo(prev); prev = p;
          pos.push(p.x, p.y, p.z); uv.push(arcAcc, y);
          inside.push(skip ? skip(th, y) : false);
        }
      }
      for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) {
        const a = j * (NU + 1) + i, b = a + NU + 1;
        if (inside[a] || inside[b] || inside[a + 1] || inside[b + 1]) continue;
        idx.push(a, a + 1, b, b, a + 1, b + 1);
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      g.setIndex(idx); g.computeVertexNormals();
      const mesh = new THREE.Mesh(g, fabricMat(part));
      mesh.castShadow = true; mesh.receiveShadow = true; mesh.userData.part = part;
      this.root.add(mesh); this.meshes.push(mesh);
      return mesh;
    };
    gridMesh(220, 90, (th, v) => v * neckEdge(th), 'bodice', inArmhole);
    const hemY = (th) => {
      const r = skirtRad(th, -L);
      return -L + (sk === 'klyosh' || sk === 'yarimKlyosh' ? r.wave * 0.22 : 0);
    };
    gridMesh(sk === 'burmali' ? 300 : 240, 80, (th, v) => hemY(th) * (1 - v), 'skirt');

    // ---------- yenglar ----------
    if (!sleeveless && I.sleeve) {
      const S = I.sleeve;
      const rTop = S.bw / TAU + 0.2, rBot = S.bot / TAU;
      const capH = 4.5, len = Math.max(4, S.sl - capH);
      const ang = (d.sleeve === 'kalta' ? 16 : 9) * Math.PI / 180;
      [1, -1].forEach((side) => {
        const NU = 48, NV = 40, pos = [], idx = [], uv = [];
        const top = new THREE.Vector3(side * (B.aSh - 2.6), B.shY - 2.2, -0.6);
        const dir = new THREE.Vector3(side * Math.sin(ang), -Math.cos(ang), 0);
        const ax1 = new THREE.Vector3(0, 0, 1), ax2 = new THREE.Vector3().crossVectors(dir, ax1).normalize();
        for (let j = 0; j <= NV; j++) {
          const s = -capH + (len + capH) * j / NV;
          let r, cshift = 0;
          if (s < 0) { const q = -s / capH; r = rTop * Math.sqrt(Math.max(0.04, 1 - q * q)); cshift = -side * q * q * 1.5; }
          else r = rTop + (rBot - rTop) * (s / len);
          const c = top.clone().addScaledVector(dir, s); c.x += cshift;
          for (let i = 0; i <= NU; i++) {
            const t = i / NU * TAU;
            const p = c.clone().addScaledVector(ax1, Math.cos(t) * r * 1.05).addScaledVector(ax2, Math.sin(t) * r);
            pos.push(p.x, p.y, p.z); uv.push(t * r, -s);
          }
        }
        for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) { const a = j * (NU + 1) + i, b = a + NU + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
        g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
        g.setIndex(idx); g.computeVertexNormals();
        const mesh = new THREE.Mesh(g, fabricMat('sleeves')); mesh.castShadow = true; mesh.userData.part = 'sleeves';
        this.root.add(mesh); this.meshes.push(mesh);
        // o'miz choki (yeng boshi atrofi) va etak chizig'i
        const ring = (s, part) => {
          const r = s < 0 ? rTop : rTop + (rBot - rTop) * (s / len);
          const c = top.clone().addScaledVector(dir, s); const pts = [];
          for (let i = 0; i <= 40; i++) { const t = i / 40 * TAU; pts.push(c.clone().addScaledVector(ax1, Math.cos(t) * (r * 1.05 + 0.15)).addScaledVector(ax2, Math.sin(t) * (r + 0.15))); }
          this.addSeam(pts, part, true);
        };
        ring(0.2, 'armhole'); ring(len - 0.3, 'sleeves');
      });
    }

    // ---------- yoqa ----------
    if (d.neckline === 'yoqa') {
      const NU = 120, NV = 6, pos = [], idx = [], uv = [];
      const gap = 0.16;
      for (let j = 0; j <= NV; j++) for (let i = 0; i <= NU; i++) {
        const th = gap + (TAU - 2 * gap) * i / NU; // old markazda tirqish
        const phi = Math.abs(Math.atan2(Math.sin(th), Math.cos(th)));
        const endF = smooth(0, 0.35, Math.min(th - gap, TAU - gap - th));
        const w = (6.3 * Math.abs(Math.cos(phi)) + 2.6 * Math.abs(Math.sin(phi))) * (0.35 + 0.65 * endF);
        const v = j / NV;
        const y0 = neckEdge(th) + 0.6;
        const p = surfPoint(th, y0 - w * v, 0.45 + 0.25 * Math.sin(v * Math.PI));
        pos.push(p.x, p.y, p.z); uv.push(i, j);
      }
      for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) { const a = j * (NU + 1) + i, b = a + NU + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      g.setIndex(idx); g.computeVertexNormals();
      const mat = new THREE.MeshStandardMaterial({ color: '#fbf7f0', side: THREE.DoubleSide, roughness: 0.8, emissive: new THREE.Color(0, 0, 0) });
      const mesh = new THREE.Mesh(g, mat); mesh.castShadow = true; mesh.userData.part = 'collar';
      this.root.add(mesh); this.meshes.push(mesh);
    }

    // ---------- chok chiziqlari ----------
    const line = (fn, n, part) => { const pts = []; for (let i = 0; i <= n; i++) pts.push(fn(i / n)); this.addSeam(pts, part); };
    [Math.PI / 2, -Math.PI / 2].forEach((th) => {
      line((t) => { const y = hemY(th) + (B.armY - (sleeveless ? -1.5 : 0) - hemY(th)) * t; return surfPoint(th, y, 0.2); }, 60, 'side');
      line((t) => surfPoint(th, B.shY + (B.snpY - 0.3 - B.shY) * t, 0.2), 10, 'shoulder');
    });
    line((t) => surfPoint(-Math.PI + t * TAU, 0, 0.25), 120, 'waist');
    line((t) => { const th = -Math.PI + t * TAU; return surfPoint(th, hemY(th) + 0.4, 0.25); }, 200, 'hem');
    line((t) => { const th = -Math.PI + t * TAU; return surfPoint(th, neckEdge(th) - 0.3, 0.25); }, 160, 'neck');
    const zipTop = neckEdge(Math.PI) - 1.5, zipBot = zipTop - I.zipLen;
    line((t) => surfPoint(Math.PI, zipTop + (zipBot - zipTop) * t, 0.3), 30, 'zip');
    // vitochkalar
    const bpTh = Math.asin(clamp((m.bust * 0.1 - 0.5) / B.at(B.bustY).a, 0, 0.9));
    [bpTh, -bpTh].forEach((th) => {
      line((t) => surfPoint(th, -0.2 + (B.bustY - 2.5) * t, 0.25), 20, 'darts');
      line((t) => surfPoint(Math.sign(th) * (Math.PI / 2 - (Math.PI / 2 - Math.abs(th) - 0.15) * t), B.armY - 3.5 - 2 * t, 0.25), 16, 'darts');
      const bth = Math.sign(th) * (Math.PI - Math.asin(clamp((I.backW * 0.47) / B.at(B.bustY).a, 0, 0.9)));
      line((t) => surfPoint(bth, -0.2 + (B.armY + 2 - 0.2) * t * 0.8, 0.25), 20, 'darts');
      if (sk === 'tugri' || sk === 'trapetsiya') line((t) => surfPoint(th * 1.05, -0.3 - (9 * t), 0.3), 10, 'darts');
    });
    if (sleeveless) {
      [1, -1].forEach((side) => {
        const pts = []; const yc = (armTop + armBot) / 2, rh = (armTop - armBot) / 2;
        for (let i = 0; i <= 60; i++) {
          const t = i / 60 * TAU, y = yc + Math.sin(t) * rh;
          const ds = Math.cos(t) * 6.8 / B.at(y).a;
          pts.push(surfPoint(side * (Math.PI / 2) + ds, y, 0.25));
        }
        this.addSeam(pts, 'armhole', true);
      });
    }

    this.fitCamera(L);
  }

  addSeam(pts, part, closed = false) {
    if (pts.length < 2) return;
    const curve = new THREE.CatmullRomCurve3(pts, closed);
    const g = new THREE.TubeGeometry(curve, Math.min(400, pts.length * 2), 0.28, 6, closed);
    const mat = new THREE.MeshBasicMaterial({ color: '#3b2f29', transparent: true, opacity: 0.55, depthTest: true });
    const mesh = new THREE.Mesh(g, mat); mesh.userData.part = part; mesh.renderOrder = 2;
    this.root.add(mesh); this.seams.push(mesh);
  }

  fitCamera(L) {
    const top = this.B.top, bot = -L;
    this.center = new THREE.Vector3(0, (top + bot) / 2, 0);
    this.dist = (top - bot) * 3.1 + 60;
    if (!this._placed) { this._placed = true; this.setView('front34', true); }
    else { this.controls.target.copy(this.center); }
  }

  setView(name, instant = false) {
    const c = this.center || new THREE.Vector3(0, 0, 0), D = this.dist || 250;
    const dirs = { front: [0, 0.08, 1], back: [0, 0.08, -1], side: [1, 0.06, 0.12], front34: [0.6, 0.15, 0.8] };
    const v = new THREE.Vector3(...(dirs[name] || dirs.front)).normalize().multiplyScalar(D).add(c);
    const target = c.clone();
    if (instant) { this.camera.position.copy(v); this.controls.target.copy(target); return; }
    const from = this.camera.position.clone(), fromT = this.controls.target.clone();
    let k = 0;
    const step = () => { k = Math.min(1, k + 0.05); const e = k * k * (3 - 2 * k);
      this.camera.position.lerpVectors(from, v, e); this.controls.target.lerpVectors(fromT, target, e);
      if (k < 1) requestAnimationFrame(step); };
    step();
  }

  setHighlight(parts) { this.hl = new Set(parts || []); }
  setSeams(on) { this.showSeams = on; }
  setForm(on) { this.showForm = on; if (this.formGroup) this.formGroup.visible = on; }
  setAutoRotate(on) { this.controls.autoRotate = on; this.controls.autoRotateSpeed = 1.6; }
  snapshot() { this.renderer.render(this.scene, this.camera); return this.renderer.domElement.toDataURL('image/png'); }
}
