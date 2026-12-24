// scena3d.js: base comune delle scene 3D dei giochi (three.js r160, copia locale del motore dei simulatori).
// Dà materiali, forme smussate, luci, ombre, coriandoli e un ciclo di disegno che cala di dettaglio sui computer lenti e poi
// chiama troppoLento(): ogni gioco che la usa deve funzionare anche senza (la pagina normale resta sempre sotto).
import * as THREE from '../../motore-castelli/vendor/three.module.min.js';
export { THREE };

export const ferma = () => { const c = document.documentElement.classList; return c.contains('a11y-pause-anim') || c.contains('a11y-pause-animations') || !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); };
export const caso = (a, b, c) => { const x = Math.sin((a || 0) * 127.1 + (b || 0) * 311.7 + (c || 0) * 74.7) * 43758.5453; return x - Math.floor(x); };
export const dolce = (t) => t * t * (3 - 2 * t);
export const molla = (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -9 * t) * Math.cos(t * 11));

// ---------- materiali e forme, in memoria una volta sola
const mats = new Map(), forme = new Map();
const prendi = (m, k, f) => { if (!m.has(k)) m.set(k, f()); return m.get(k); };
export const mat = (c, ruv, met, em) => prendi(mats, [c, ruv, met, em].join(), () => new THREE.MeshStandardMaterial({ color: c, roughness: ruv === undefined ? 0.7 : ruv, metalness: met || 0, emissive: em || '#000000' }));
export const vetro = (c, op) => prendi(mats, 'v' + c + op, () => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.06, metalness: 0, transparent: true, opacity: op || 0.45, clearcoat: 1, clearcoatRoughness: 0.05 }));
export const lucido = (c) => prendi(mats, 'l' + c, () => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.32, clearcoat: 0.8, clearcoatRoughness: 0.18 }));
export function smusso(w, h, d, r) { // parallelepipedo con gli spigoli arrotondati, centrato
  r = Math.min(r, w / 2 - 1e-4, h / 2 - 1e-4, d / 2 - 1e-4);
  return prendi(forme, ['s', w, h, d, r].join(), () => {
    const a = w / 2 - r, b = h / 2 - r, s = new THREE.Shape(), P = Math.PI;
    s.moveTo(-a, -b - r); s.lineTo(a, -b - r); s.absarc(a, -b, r, -P / 2, 0); s.lineTo(a + r, b); s.absarc(a, b, r, 0, P / 2); s.lineTo(-a, b + r); s.absarc(-a, b, r, P / 2, P); s.lineTo(-a - r, -b); s.absarc(-a, -b, r, P, P * 1.5);
    const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(1e-4, d - 2 * r), bevelEnabled: true, bevelSize: 0, bevelThickness: r, bevelSegments: 3, curveSegments: 5 }); g.translate(0, 0, -(d - 2 * r) / 2); g.computeVertexNormals(); return g;
  });
}
export const palla = (r) => prendi(forme, 'p' + r, () => new THREE.SphereGeometry(r, 28, 20));
export const cilindro = (a, b, h, n) => prendi(forme, ['c', a, b, h, n].join(), () => new THREE.CylinderGeometry(a, b, h, n || 28));
export const capsula = (r, l) => prendi(forme, ['k', r, l].join(), () => new THREE.CapsuleGeometry(r, l, 6, 16));
export const anello = (r, s, arco) => prendi(forme, ['a', r, s, arco].join(), () => new THREE.TorusGeometry(r, s, 12, 32, arco || Math.PI * 2));
export function tornio(punti) { return prendi(forme, 't' + punti.join(), () => new THREE.LatheGeometry(punti.map((p) => new THREE.Vector2(p[0], p[1])), 32)); }
export function pezzo(geo, m, x, y, z, rx, ry, rz) { const o = new THREE.Mesh(geo, typeof m === 'string' ? mat(m) : m); o.position.set(x || 0, y || 0, z || 0); o.rotation.set(rx || 0, ry || 0, rz || 0); o.castShadow = o.receiveShadow = true; return o; }
export const gruppo = (...figli) => { const g = new THREE.Group(); if (figli.length) g.add(...figli); return g; };
export function tela(w, h, disegna) { const c = document.createElement('canvas'); c.width = w; c.height = h; disegna(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
export const stampa = (w, h, px, disegna) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tela(Math.round(w * px), Math.round(h * px), disegna), roughness: 0.6 }));
export const tAlone = tela(128, 128, (g) => { const q = g.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.35, 'rgba(255,255,255,.35)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); });

/** Scena pronta: opz {sfondo, sole:[x,y,z], ampiezza (metà lato delle ombre), fov, passo(dt, tempo), misura(aspetto), troppoLento()} */
export function creaScena(contenitore, opz) {
  let R; try { R = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' }); } catch (e) { return null; }
  R.outputColorSpace = THREE.SRGBColorSpace; R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = opz.esposizione || 0.95; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
  const tl = R.domElement; tl.className = 's3d-tela'; tl.setAttribute('aria-hidden', 'true'); tl.style.cssText = 'display:block;width:100%;height:100%'; contenitore.appendChild(tl);
  const scena = new THREE.Scene(), cam = new THREE.PerspectiveCamera(opz.fov || 30, 1, 0.1, 100); scena.background = new THREE.Color(opz.sfondo || '#f1dfc2');
  { // luce d'ambiente da una stanza finta: riflessi su metallo, vetro e plastica
    const st = new THREE.Scene(); st.background = new THREE.Color('#5b5348'); const pan = (x, y, z, w, h, c, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); st.add(m); };
    pan(0, 8, 2, 12, 12, '#fff3df', 1.1); pan(-8, 4, 6, 6, 7, '#ffe0b0', 3.4); pan(8, 3, 4, 7, 6, '#a9cdf0', 1.1); pan(0, 2, 9, 5, 3, '#ffffff', 1.4); pan(0, -6, 0, 20, 20, '#6f5a40', 0.5);
    const pm = new THREE.PMREMGenerator(R); scena.environment = pm.fromScene(st, 0.03).texture; pm.dispose();
  }
  const sole = new THREE.DirectionalLight('#ffe4bd', 2.7), A = opz.ampiezza || 6, p = opz.sole || [-4, 8, 7]; sole.position.set(p[0], p[1], p[2]); sole.castShadow = true; sole.shadow.mapSize.set(2048, 2048); sole.shadow.bias = -0.0004; sole.shadow.normalBias = 0.02; sole.shadow.radius = 5;
  const sc = sole.shadow.camera; sc.left = -A; sc.right = A; sc.top = A; sc.bottom = -A; sc.near = 0.5; sc.far = 40; scena.add(sole, sole.target, new THREE.HemisphereLight('#fff4e2', '#8a6b49', 0.45));

  let viva = true, vista = true, prec = 0, tempo = 0, lento = 16, quadri = 0, livello = 0, extra = []; // extra: animazioni a termine
  const S = { scena, cam, R, sole, attiva: true,
    /** Animazione: f(0..1) per s secondi, poi fine(). Con il movimento ridotto si salta subito alla fine. */
    anima(s, f, fine) { if (ferma()) { f(1); if (fine) fine(); return; } extra.push({ s, f, fine, t: 0 }); },
    coriandoli(x, y, z, n) {
      if (ferma()) return; n = n || 220; const pos = new Float32Array(n * 3), col = new Float32Array(n * 3), v = []; const C = ['#f6c90e', '#19c46b', '#e8543b', '#3f8fc4', '#ffffff'].map((q) => new THREE.Color(q));
      for (let i = 0; i < n; i++) { pos.set([x, y, z], i * 3); const a = Math.random() * 6.3, q = 0.5 + Math.random() * 2.4; v.push([Math.cos(a) * q, 1.8 + Math.random() * 3, Math.sin(a) * q * 0.7]); C[i % 5].toArray(col, i * 3); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); const via = () => { scena.remove(m); g.dispose(); m.material.dispose(); }, m = new THREE.Points(g, new THREE.PointsMaterial({ size: 0.075, vertexColors: true, transparent: true })); m.frustumCulled = false; scena.add(m); let u = 0;
      extra.push({ s: 2.8, t: 0, f(k) { const dt = k * 2.8 - u; u = k * 2.8; for (let i = 0; i < n; i++) { v[i][1] = Math.max(-1.4, v[i][1] - dt * 4.2); for (let j = 0; j < 3; j++) pos[i * 3 + j] += v[i][j] * dt; } g.attributes.position.needsUpdate = true; m.material.opacity = Math.min(1, (1 - k) * 4); }, fine: via, pulisci: via });
    },
    /** Punto della scena in pixel del contenitore. */
    proietta(v) { const q = v.clone().project(cam); return [(q.x + 1) / 2 * contenitore.clientWidth, (1 - q.y) / 2 * contenitore.clientHeight]; },
    /** Libera un oggetto tolto dalla scena; forme e materiali condivisi restano. */
    libera(o) { if (o.parent) o.parent.remove(o); const F = new Set(forme.values()), M = new Set(mats.values()); o.traverse((q) => { if (q.geometry && !F.has(q.geometry)) q.geometry.dispose(); if (q.material && !M.has(q.material)) { if (q.material.map && q.material.map !== tAlone) q.material.map.dispose(); q.material.dispose(); } }); },
    svuotaAnimazioni() { const e = extra; extra = []; e.forEach((a) => { if (a.pulisci) a.pulisci(); }); }, info: () => ({ ms: lento, livello, triangoli: R.info.render.triangles, forme: R.info.memory.geometries, immagini: R.info.memory.textures }) };
  function misura() { const w = contenitore.clientWidth, h = contenitore.clientHeight; if (!w || !h) return; R.setPixelRatio(Math.min(window.devicePixelRatio || 1, [1.75, 1.25, 0.9][livello])); R.setSize(w, h, false); cam.aspect = w / h; if (opz.misura) opz.misura(cam.aspect); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); if (opz.dopoMisura) opz.dopoMisura(); }
  S.misura = misura;
  function giro(ora) {
    if (!viva) return; requestAnimationFrame(giro); const ms = ora - prec; prec = ora; if (!S.attiva || !vista || document.hidden || !contenitore.clientWidth) return;
    const dt = Math.min(0.05, ms / 1000), f = ferma(); if (!f) tempo += dt;
    for (const a of extra.slice()) { a.t = f ? a.s : a.t + Math.min(0.1, ms / 1000); const k = Math.min(1, a.t / a.s); a.f(k); if (k >= 1) { extra.splice(extra.indexOf(a), 1); if (a.fine) a.fine(); } }
    opz.passo(f ? 0 : dt, tempo); R.render(scena, cam);
    if (ms < 3000) { lento = quadri ? lento * 0.9 + ms * 0.1 : 16; quadri++; } if (window.labResta3d || quadri < 15 || lento <= 55) return; // sui computer lenti prima meno dettaglio, poi la pagina normale
    if (lento > 150 || livello === 2) { if (lento > 130) opz.troppoLento(); return; }
    quadri = 1; livello++; if (livello === 2) { R.shadowMap.enabled = false; scena.traverse((o) => { if (o.material) o.material.needsUpdate = true; }); } misura();
  }
  if (window.IntersectionObserver) new IntersectionObserver((e) => { vista = e[e.length - 1].isIntersecting; }).observe(contenitore); if (window.ResizeObserver) new ResizeObserver(misura).observe(contenitore); window.addEventListener('resize', misura);
  tl.addEventListener('webglcontextlost', (e) => { e.preventDefault(); viva = false; opz.troppoLento(); }); requestAnimationFrame(giro); return S;
}
