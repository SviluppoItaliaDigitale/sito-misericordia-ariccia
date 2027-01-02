// render3d.js: disegno 3D con Three.js (r160, locale). Terreno, strade, case e alberi istanziati, laghi, traffico, pedoni, meteo, camere.
// Lavora solo in lettura sulla simulazione. Tutto ciò che dipende dalla qualità (pixel, ombre, vista, precipitazioni) si cambia a caldo con qualita().
// Convenzioni: x est, z sud, y alto; modelli rivolti a +z, rotation.y = psi.

import * as THREE from '../vendor/three.module.min.js';
import { creaVeicolo3d } from './veicolo3d.js';
import { creaPersona, animaPersona } from './persone3d.js';
import { clamp, lerp } from './util.js';
import { cameraLibera } from './guida.js?v=20270102e';

const col = (c) => new THREE.Color(c);
const srgb = (r, g, b) => new THREE.Color().setRGB(r, g, b, THREE.SRGBColorSpace);

export function creaRender3d(canvas, sim, opz) {
  const M = sim.mondo, R = sim.R, CAM = R.camera, GUIDA = R.guida || null; // GUIDA: visuali, percorso blu e destinazione evidenti (solo dove regole.guida c'è)
  const rend = new THREE.WebGLRenderer({ canvas, antialias: !!GUIDA, powerPreference: 'high-performance' });
  rend.shadowMap.enabled = false;
  const scena = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(opz.fov || CAM.fov, 1, 0.3, 900);
  const luce = sim.luce, meteo = sim.meteo;
  const cielo = col(luce.cielo);
  scena.background = cielo.clone().lerp(col('#a8b0b8'), meteo.pioggia || meteo.neve || meteo.nebbia_m > 100 ? 0.5 : 0);
  scena.fog = new THREE.Fog(scena.background, 30, 400);
  // cielo: cupola con gradiente dall'orizzonte (colore della nebbia) allo zenit, più il disco del sole; segue la camera
  const cupola = new THREE.Mesh((() => {
    const geo = new THREE.SphereGeometry(700, 20, 12), p = geo.attributes.position, cl = new Float32Array(p.count * 3), zen = col(luce.cielo).multiplyScalar(0.72), oriz = scena.background.clone();
    for (let i = 0; i < p.count; i++) { const t = Math.pow(Math.max(0, p.getY(i) / 700), 0.55), c = oriz.clone().lerp(zen, t); cl[i * 3] = c.r; cl[i * 3 + 1] = c.g; cl[i * 3 + 2] = c.b; }
    geo.setAttribute('color', new THREE.BufferAttribute(cl, 3)); return geo;
  })(), new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false }));
  cupola.renderOrder = -2; scena.add(cupola);
  const disco = new THREE.Mesh(new THREE.CircleGeometry(24, 18), new THREE.MeshBasicMaterial({ color: col(luce.colore_sole), fog: false, depthWrite: false, transparent: true, opacity: luce.fari ? 0 : 0.85 }));
  disco.renderOrder = -1; scena.add(disco);
  const hemi = new THREE.HemisphereLight(col('#dfe8f5'), col('#6a7058'), 0.85 * luce.luce * (0.6 + 0.4 * meteo.luce));
  scena.add(hemi);
  const sole = new THREE.DirectionalLight(col(luce.colore_sole), 1.0 * luce.luce * meteo.luce);
  sole.position.set(luce.sole[0] * 200, luce.sole[1] * 200, luce.sole[2] * 200); scena.add(sole); scena.add(sole.target);
  sole.shadow.mapSize.set(1024, 1024); const sc = sole.shadow.camera; sc.left = -60; sc.right = 60; sc.top = 60; sc.bottom = -60; sc.near = 10; sc.far = 500;
  const faroG = new THREE.SpotLight(col('#fff3cf'), luce.fari ? 2.2 : 0, 80, 0.5, 0.5); scena.add(faroG); scena.add(faroG.target);

  // ---- terreno
  {
    const L = M.limiti, passo = R.mondo.cella_terreno_m, nx = Math.ceil((L.x1 - L.x0) / passo) + 1, nz = Math.ceil((L.z1 - L.z0) / passo) + 1;
    const pos = new Float32Array(nx * nz * 3), colr = new Float32Array(nx * nz * 3), idx = new Uint32Array((nx - 1) * (nz - 1) * 6);
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const x = L.x0 + i * passo, z = L.z0 + j * passo, y = M.altezza(x, z), k = (j * nx + i) * 3;
      pos[k] = x; pos[k + 1] = y; pos[k + 2] = z;
      const c = M.coloreTerreno(x, z, y), cc = srgb(c[0], c[1], c[2]); colr[k] = cc.r; colr[k + 1] = cc.g; colr[k + 2] = cc.b;
    }
    let q = 0;
    for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) { const a = j * nx + i, b = a + 1, c = a + nx, d = c + 1; idx[q++] = a; idx[q++] = c; idx[q++] = b; idx[q++] = b; idx[q++] = c; idx[q++] = d; }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.BufferAttribute(colr, 3)); geo.setIndex(new THREE.BufferAttribute(idx, 1)); geo.computeVertexNormals();
    const me = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ vertexColors: true })); me.receiveShadow = true; scena.add(me);
  }
  // ---- laghi
  for (const l of M.laghi) {
    const me = new THREE.Mesh(new THREE.CircleGeometry(l.r, 40), new THREE.MeshPhongMaterial({ color: col('#3d86ad').lerp(col(luce.cielo), 0.35), specular: col('#dfeaf2'), shininess: 120, transparent: true, opacity: 0.9 }));
    me.rotation.x = -Math.PI / 2; me.position.set(l.x, l.livello + 0.05, l.z); scena.add(me);
  }
  // ---- strade: nastri sudivisi ogni 12 m che seguono il terreno
  {
    const pos = [], colr = [], idx = [];
    const cm = M.coloreMappa, colTipo = { asfalto: col(cm.asfalto || '#4a4f57'), bianca: col(cm.bianca || '#cdb99a'), vicolo: col(cm.vicolo || '#9a9186') };
    for (const e of M.grafo.archi) {
      const A = M.grafo.nodi[e.a], B = M.grafo.nodi[e.b], n = Math.max(1, Math.ceil(e.len / 12)), hw = e.larghezza / 2, c = colTipo[e.tipo] || colTipo.asfalto, nx = -e.dz, nz = e.dx;
      const base = pos.length / 3;
      for (let s = 0; s <= n; s++) {
        const x = A.x + e.dx * e.len * s / n, z = A.z + e.dz * e.len * s / n, y = M.altezza(x, z) + 0.08 + (e.tipo === 'asfalto' ? 0.02 : 0);
        pos.push(x + nx * hw, y, z + nz * hw, x - nx * hw, y, z - nz * hw); colr.push(c.r, c.g, c.b, c.r, c.g, c.b);
        if (s > 0) { const a = base + (s - 1) * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(colr, 3)); geo.setIndex(idx); geo.computeVertexNormals();
    const mt = new THREE.MeshLambertMaterial({ vertexColors: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, side: THREE.DoubleSide });
    scena.add(new THREE.Mesh(geo, mt));
  }
  // ---- case e alberi istanziati
  const nCase = M.case.length, nAlb = M.alberi.length;
  const facciata = (() => { // facciata di centro storico: intonaco chiaro, finestre con cornice e persiane, portone
    const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
    g.fillStyle = '#fbf8f1'; g.fillRect(0, 0, 128, 128);
    for (let riga = 0; riga < 2; riga++) for (let colo = 0; colo < 3; colo++) {
      const x = 14 + colo * 38, y = 14 + riga * 48;
      g.fillStyle = '#e8e1d2'; g.fillRect(x - 3, y - 3, 26, 36); g.fillStyle = '#26384a'; g.fillRect(x, y, 20, 30);
      g.fillStyle = '#6e5a3c'; g.fillRect(x - 8, y, 6, 30); g.fillRect(x + 22, y, 6, 30); g.fillStyle = '#9fb7c9'; g.fillRect(x + 2, y + 2, 7, 12);
    }
    g.fillStyle = '#e8e1d2'; g.fillRect(0, 112, 128, 16);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 2; return t;
  })();
  const iCase = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshLambertMaterial({ color: '#ffffff', map: facciata }), Math.max(1, nCase));
  const iTetto = new THREE.InstancedMesh(new THREE.ConeGeometry(0.75, 1, 4), new THREE.MeshLambertMaterial({ color: '#ffffff' }), Math.max(1, nCase));
  { const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
    M.case.forEach((h, i) => {
      q.setFromAxisAngle(up, h.rot);
      // la casa poggia sul punto più basso dei quattro angoli (e scende un po' sotto terra): sui pendii non resta sospesa
      let yMin = h.y; for (const [ax, az] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const lx = ax * h.w / 2, lz = az * h.p / 2, wx = h.x + lx * Math.cos(h.rot) + lz * Math.sin(h.rot), wz = h.z - lx * Math.sin(h.rot) + lz * Math.cos(h.rot); yMin = Math.min(yMin, M.altezza(wx, wz)); }
      const base = yMin - 0.4, alt = h.y + h.h - base;
      p.set(h.x, base + alt / 2, h.z); s.set(h.w, alt, h.p); m4.compose(p, q, s); iCase.setMatrixAt(i, m4); iCase.setColorAt(i, col(h.colore));
      const q2 = q.clone().multiply(new THREE.Quaternion().setFromAxisAngle(up, Math.PI / 4)); p.set(h.x, h.y + h.h + 1.1, h.z); s.set(h.w * 1.38, 2.2, h.p * 1.38); m4.compose(p, q2, s); iTetto.setMatrixAt(i, m4); iTetto.setColorAt(i, col(h.tetto));
    }); }
  scena.add(iCase, iTetto);
  // alberi: pini (cono) quando k è alto, castagni e altre latifoglie (chioma tondeggiante a facce piatte) altrimenti
  const pini = M.alberi.filter((t) => t.k >= 0.5), lat = M.alberi.filter((t) => t.k < 0.5);
  const iChioma = new THREE.InstancedMesh(new THREE.ConeGeometry(1.5, 5, 7), new THREE.MeshLambertMaterial({ color: '#ffffff' }), Math.max(1, pini.length));
  const geoLat = new THREE.IcosahedronGeometry(2.1, 0); geoLat.scale(1, 0.85, 1);
  const iLat = new THREE.InstancedMesh(geoLat, new THREE.MeshLambertMaterial({ color: '#ffffff', flatShading: true }), Math.max(1, lat.length));
  const iTronco = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.2, 0.28, 1.6, 6), new THREE.MeshLambertMaterial({ color: '#5a4630' }), Math.max(1, nAlb));
  { const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v1 = new THREE.Vector3(), v2 = new THREE.Vector3();
    pini.forEach((t, i) => { m4.compose(v1.set(t.x, t.y + 3.3 * t.s, t.z), q, v2.set(t.s, t.s, t.s)); iChioma.setMatrixAt(i, m4); iChioma.setColorAt(i, col('#2f5f34').lerp(col('#3f7036'), t.k)); });
    lat.forEach((t, i) => { m4.compose(v1.set(t.x, t.y + 3.4 * t.s, t.z), q, v2.set(t.s * 1.15, t.s, t.s * 1.15)); iLat.setMatrixAt(i, m4); iLat.setColorAt(i, col('#5b8a37').lerp(col('#8a9a3a'), t.k * 1.4)); });
    M.alberi.forEach((t, i) => { m4.compose(v1.set(t.x, t.y + 0.8 * t.s, t.z), q, v2.set(t.s, t.s, t.s)); iTronco.setMatrixAt(i, m4); }); }
  scena.add(iChioma, iLat, iTronco);

  // ---- elementi della scena: strisce, dossi, fermate, semafori, coni, barriere, marcatori
  const dinamici = new THREE.Group(); scena.add(dinamici);
  const MBIANCO = new THREE.MeshLambertMaterial({ color: '#f0f0f0' });
  for (const s of M.strisce) {
    const nx = -s.dz, nz = s.dx;
    for (let k = -3; k <= 3; k++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.03, 3.4), MBIANCO); b.position.set(s.x + nx * k * 1.0, M.altezza(s.x, s.z) + 0.13, s.z + nz * k * 1.0); b.rotation.y = Math.atan2(s.dx, s.dz); scena.add(b); }
  }
  for (const d of M.dossi) { const b = new THREE.Mesh(new THREE.BoxGeometry(d.larg, 0.12, 0.9), new THREE.MeshLambertMaterial({ color: '#d8c04a' })); b.position.set(d.x, M.altezza(d.x, d.z) + 0.12, d.z); b.rotation.y = Math.atan2(d.dx, d.dz) + Math.PI / 2; scena.add(b); }
  for (const f of M.fermate) { const b = new THREE.Mesh(new THREE.BoxGeometry(1.6, 2.4, 0.2), new THREE.MeshLambertMaterial({ color: '#2a6fb0' })); b.position.set(f.x - f.dz * 5, M.altezza(f.x, f.z) + 1.2, f.z + f.dx * 5); scena.add(b); }
  const lampade = [];
  for (const s of M.segnali) {
    const palo = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 4, 6), new THREE.MeshLambertMaterial({ color: '#333' })); palo.position.set(s.x - s.dz * 4.5, M.altezza(s.x, s.z) + 2, s.z + s.dx * 4.5); scena.add(palo);
    const lam = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 0.5), new THREE.MeshBasicMaterial({ color: '#00aa44' })); lam.position.set(palo.position.x, palo.position.y + 2.2, palo.position.z); scena.add(lam); lampade.push([s, lam]);
  }
  const MCONO = new THREE.MeshLambertMaterial({ color: '#f07a10' });
  for (const k of sim.traffico.cantieri) for (const c of k.coni) { const m = new THREE.Mesh(new THREE.ConeGeometry(0.4, 1, 8), MCONO); m.position.set(c.x, M.altezza(c.x, c.z) + 0.5, c.z); scena.add(m); }
  for (const b of sim.traffico.barriere) { const m = new THREE.Mesh(new THREE.BoxGeometry(b.larg + 1, 0.9, 0.15), new THREE.MeshLambertMaterial({ color: '#e8e0d0' })); m.position.set(b.x, M.altezza(b.x, b.z) + 0.6, b.z); m.rotation.y = Math.atan2(b.dx, b.dz) + Math.PI / 2; scena.add(m); }
  // segnali dei cantieri (semaforo a due luci), aggiunti dal traffico
  for (const s of sim.traffico.segnaliDin) { const lam = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.4, 0.4), new THREE.MeshBasicMaterial({ color: '#00aa44' })); lam.position.set(s.x - s.dz * 3, M.altezza(s.x, s.z) + 2.2, s.z + s.dx * 3); scena.add(lam); lampade.push([s, lam]); }
  for (const z of sim.zone) {
    if (z.tipo === 'fumo') { for (let i = 0; i < 6; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(z.raggio * (0.25 + 0.1 * (i % 3)), 10, 8), new THREE.MeshLambertMaterial({ color: '#555a5e', transparent: true, opacity: 0.55 })); s.position.set(z.p.x + Math.cos(i * 1.7) * z.raggio * 0.3, M.altezza(z.p.x, z.p.z) + z.raggio * 0.3 + i, z.p.z + Math.sin(i * 1.7) * z.raggio * 0.3); scena.add(s); } }
    else if (z.tipo === 'acqua') { const d = new THREE.Mesh(new THREE.CircleGeometry(z.raggio, 30), new THREE.MeshLambertMaterial({ color: '#3a82b0', transparent: true, opacity: 0.7 })); d.rotation.x = -Math.PI / 2; d.position.set(z.p.x, M.altezza(z.p.x, z.p.z) + 0.2, z.p.z); scena.add(d); }
  }
  const marc = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 40, 16, 1, true), new THREE.MeshBasicMaterial({ color: '#f5d90a', transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false })); scena.add(marc);

  // percorso blu sulla strada e destinazione gialla (anello a terra e freccia che indica il punto)
  let nastro = null, nastroRev = -1, inizi = [], anello = null, punta = null;
  const MPERCORSO = new THREE.MeshBasicMaterial({ color: '#2f8fff', transparent: true, opacity: 0.85, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6, side: THREE.DoubleSide });
  function disegnaPercorso() {
    const N = sim.nav;
    if (N.rev !== nastroRev) {
      nastroRev = N.rev; if (nastro) { scena.remove(nastro); nastro.geometry.dispose(); nastro = null; }
      const P = N.punti, pos = [], idx = []; inizi = [];
      for (let i = 0; i + 1 < P.length; i++) {
        const lx = P[i + 1][0] - P[i][0], lz = P[i + 1][1] - P[i][1], len = Math.hypot(lx, lz); inizi.push(idx.length);
        if (len < 0.05) continue;
        const n = Math.max(1, Math.ceil(len / 6)), nx = -lz / len * 0.65, nz = lx / len * 0.65, base = pos.length / 3;
        for (let s = 0; s <= n; s++) { const x = P[i][0] + lx * s / n, z = P[i][1] + lz * s / n, y = M.altezza(x, z) + 0.24; pos.push(x + nx, y, z + nz, x - nx, y, z - nz); if (s) { const a = base + (s - 1) * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } }
      }
      if (idx.length) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); nastro = new THREE.Mesh(g, MPERCORSO); nastro.frustumCulled = false; nastro.renderOrder = 1; scena.add(nastro); }
    }
    if (nastro) { const da = inizi[Math.min(N.tratto || 0, inizi.length - 1)] || 0; nastro.geometry.setDrawRange(da, Infinity); }
  }
  if (GUIDA) {
    marc.material.opacity = 0.5;
    anello = new THREE.Mesh(new THREE.RingGeometry(0.955, 1, 64), new THREE.MeshBasicMaterial({ color: '#FCEB0C', transparent: true, opacity: 0.9, side: THREE.DoubleSide, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -7, polygonOffsetUnits: -7 })); anello.rotation.x = -Math.PI / 2; anello.renderOrder = 2; scena.add(anello);
    punta = new THREE.Mesh(new THREE.ConeGeometry(1.8, 4, 12), new THREE.MeshBasicMaterial({ color: '#FCEB0C' })); punta.rotation.x = Math.PI; scena.add(punta);
  }

  // ---- mezzo del giocatore, traffico, pedoni
  const mio = creaVeicolo3d(sim.mezzo, sim.mezzo.sagoma, null); scena.add(mio.gruppo);
  const agenti = new Map(), pedoni = new Map();
  const GIACCHE = ['#c2453a', '#2e6fa8', '#d9b43a', '#4a8a52', '#8a5aa0', '#7a7f86'];
  // persone da prendere in carico e personale del reparto: figure vere dalla scheda del servizio
  const gente = [];
  for (const o of sim.obiettivi) if (o.persona) {
    const pp = o.persona, fig = creaPersona({ id: pp.id || 0, pose: pp.pose, giacca: pp.giacca, fluo: pp.fluo, alt: pp.alt }), nx = Math.cos(o.punto.psi), nz = -Math.sin(o.punto.psi);
    fig.position.set(o.punto.x + nx * 4.2, M.altezza(o.punto.x + nx * 4.2, o.punto.z + nz * 4.2), o.punto.z + nz * 4.2); fig.rotation.y = Math.atan2(-nx, -nz); scena.add(fig); gente.push([o, fig]);
  }

  // ---- precipitazioni
  let prec = null;
  function creaPrec(n) {
    if (prec) { scena.remove(prec); prec.geometry.dispose(); prec = null; }
    if (!n || !(meteo.pioggia || meteo.neve)) return;
    const pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { pos[i * 3] = (Math.random() - 0.5) * 60; pos[i * 3 + 1] = Math.random() * 25; pos[i * 3 + 2] = (Math.random() - 0.5) * 60; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    prec = new THREE.Points(g, new THREE.PointsMaterial({ color: meteo.neve ? '#ffffff' : '#bcd0e0', size: meteo.neve ? 0.18 : 0.1, transparent: true, opacity: 0.8, depthWrite: false })); prec.frustumCulled = false; scena.add(prec);
  }

  const VISTE = GUIDA ? GUIDA.viste : null;
  const posa = { p: new THREE.Vector3(), g: new THREE.Vector3(), daP: new THREE.Vector3(), daG: new THREE.Vector3(), t: 1, libera: 1 };
  let vista = VISTE ? (VISTE.indexOf(opz.vista) >= 0 ? opz.vista : VISTE[0]) : 'dietro', cx = 0, cy = 0, cz = 0, cpsi = null, ridotto = !!opz.ridotto, w = 1, h = 1;
  const q = { };
  function qualita(L) {
    q.L = L;
    rend.setPixelRatio(Math.min(window.devicePixelRatio || 1, L.pixel_max));
    rend.shadowMap.enabled = !!L.ombre; sole.castShadow = !!L.ombre;
    // case e alberi si urtano: restano tutti visibili a ogni qualità (sono istanze, costano poco); la qualità cambia ombre, distanza e pioggia
    iCase.count = nCase; iTetto.count = nCase; iChioma.count = pini.length; iLat.count = lat.length; iTronco.count = nAlb;
    iCase.castShadow = iTetto.castShadow = !!L.ombre;
    cam.far = L.vista_m; cam.updateProjectionMatrix(); cupola.scale.setScalar(L.vista_m * 0.97 / 700); disco.scale.setScalar(L.vista_m / 700);
    const nebb = meteo.nebbia_m > 0 ? Math.min(meteo.nebbia_m, L.vista_m) : L.vista_m * 0.95;
    scena.fog.near = nebb * 0.1; scena.fog.far = nebb;
    creaPrec(Math.floor(L.precipitazioni)); ridimensiona();
  }
  function ridimensiona() {
    w = canvas.clientWidth || canvas.width; h = canvas.clientHeight || canvas.height;
    rend.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
  }
  const ensure = (mappa, id, crea) => { let o = mappa.get(id); if (!o) { o = crea(); mappa.set(id, o); scena.add(o.gruppo || o); } return o; };

  function disegna(dt, t) {
    const v = sim.v;
    // mezzo del giocatore
    mio.gruppo.position.set(v.x, v.y + 0.1, v.z); mio.gruppo.rotation.set(v.pitch * -1, v.psi, v.roll + (v.ribaltato ? 1.45 : 0), 'YXZ');
    mio.ruote.forEach((r) => { r.rotation.x = v.ruota; });
    // con regole.cruscotto le ruote davanti girano come il volante (+ = destra; psi cresce a sinistra, quindi segno opposto)
    if (sim.R.cruscotto) for (const r of mio.ruote) if (r.position.z > 0) { r.rotation.order = 'YXZ'; r.rotation.y = -v.sterzo * sim.mezzo.sterzo_max_rad; }
    const lampeggia = (v.lampeggiante || v.sirena) && Math.floor(t * 6) % 2 === 0;
    mio.luciBlu.forEach((l, i) => { l.visible = !!(v.lampeggiante || v.sirena) && (i % 2 ? lampeggia : !lampeggia); });
    // con GUIDA la luce blu dipende solo dai lampeggianti (la sirena è un suono); lampi lenti, fissa con il movimento ridotto
    if (GUIDA) mio.luciBlu.forEach((l, i) => { l.visible = !!v.lampeggiante && (ridotto || Math.floor(t * 4) % 2 === i % 2); });
    faroG.position.set(v.x, v.y + 1.2, v.z); faroG.target.position.set(v.x + Math.sin(v.psi) * 20, v.y, v.z + Math.cos(v.psi) * 20);
    sole.position.set(v.x + luce.sole[0] * 200, luce.sole[1] * 200, v.z + luce.sole[2] * 200); sole.target.position.set(v.x, 0, v.z);
    // traffico
    const vivi = new Set();
    for (const a of sim.traffico.agenti) {
      vivi.add(a.id);
      const o = ensure(agenti, a.id, () => { const m = Object.assign({}, sim.mezzo, { larghezza: a.larg, lunghezza: a.lung, altezza: a.kind === 'bus' ? 3.1 : a.sagoma === 'utilitaria' ? 1.45 : 2.5, luci_blu: a.sirena, livrea: {} }); return creaVeicolo3d(m, a.sagoma, a.colore); });
      o.gruppo.position.set(a.x, M.altezza(a.x, a.z) + 0.1, a.z); o.gruppo.rotation.y = a.psi; o.ruote.forEach((r) => { r.rotation.x += a.vel * dt / 0.4; });
      o.luciBlu.forEach((l, i) => { l.visible = a.sirena && (i % 2 ? Math.floor(t * 6) % 2 === 0 : Math.floor(t * 6) % 2 !== 0); });
    }
    for (const [id, o] of agenti) if (!vivi.has(id)) { scena.remove(o.gruppo); agenti.delete(id); }
    const vp = new Set();
    for (const p of sim.traffico.pedoni) {
      vp.add(p.id);
      const o = ensure(pedoni, p.id, () => ({ gruppo: creaPersona({ id: p.id, pose: 'cammina', giacca: GIACCHE[p.id % GIACCHE.length], alt: 1.55 + (p.id % 5) * 0.06 }) }));
      o.gruppo.position.set(p.x, M.altezza(p.x, p.z), p.z); if (p.dx !== undefined) o.gruppo.rotation.y = Math.atan2(p.dx, p.dz); animaPersona(o.gruppo, t + p.id, 1);
    }
    for (const [id, o] of pedoni) if (!vp.has(id)) { scena.remove(o.gruppo); pedoni.delete(id); }
    for (const [o, fig] of gente) fig.visible = !(o.fatto && o.azione === 'carico');
    cupola.position.set(v.x, 0, v.z); { const dd = (q.L ? q.L.vista_m : 400) * 0.9; disco.position.set(v.x + luce.sole[0] * dd, luce.sole[1] * dd, v.z + luce.sole[2] * dd); } disco.lookAt(cam.position);
    // semafori e marcatore dell'obiettivo
    for (const [s, lam] of lampade) { const st = sim.traffico.statoSegnale(s); lam.material.color.set(st === 'verde' ? '#00aa44' : st === 'giallo' ? '#e8b800' : '#d03030'); }
    const ob = sim.obiettivi[sim.iObj];
    marc.visible = !!ob; if (ob) marc.position.set(ob.punto.x, M.altezza(ob.punto.x, ob.punto.z) + 20, ob.punto.z);
    if (GUIDA) {
      disegnaPercorso(); anello.visible = punta.visible = !!ob;
      if (ob) { anello.scale.setScalar(ob.raggio); anello.position.set(ob.punto.x, marc.position.y - 19.6, ob.punto.z); punta.position.set(ob.punto.x, marc.position.y - 11 + (ridotto ? 0 : Math.sin(t * 2) * 0.6), ob.punto.z); }
    }
    // precipitazioni attorno alla camera
    if (prec) {
      const p = prec.geometry.attributes.position, vcad = meteo.neve ? 2 : 18;
      for (let i = 0; i < p.count; i++) { let y = p.getY(i) - vcad * dt; if (y < 0) { y += 25; } p.setY(i, y); }
      p.needsUpdate = true; prec.position.set(cx, cy - 8, cz);
    }
    // camera
    const d = CAM.distanza, al = CAM.altezza, f = [Math.sin(v.psi), Math.cos(v.psi)];
    if (cpsi === null) { cpsi = v.psi; cx = v.x; cy = v.y; cz = v.z; }
    const k = 1 - Math.exp(-dt * (ridotto ? CAM.smorzamento_ridotto : CAM.smorzamento));
    let da = v.psi - cpsi; while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI; cpsi += da * k;
    cx = lerp(cx, v.x, Math.min(1, k * 2)); cy = lerp(cy, v.y, k); cz = lerp(cz, v.z, Math.min(1, k * 2));
    if (VISTE) inquadra(dt, v);
    else if (vista === 'alto') { cam.position.set(v.x, v.y + CAM.alto_altezza, v.z + 0.01); cam.lookAt(v.x, v.y, v.z); }
    else {
      const sx = Math.sin(cpsi), sz = Math.cos(cpsi), tr = ridotto ? 0 : v.scossone * CAM.scossone * (Math.random() - 0.5);
      cam.position.set(cx - sx * d, cy + al + tr, cz - sz * d); cam.lookAt(cx + sx * CAM.guarda_avanti, cy + 1.5, cz + sz * CAM.guarda_avanti);
    }
    rend.render(scena, cam);
  }

  /** Visuali con GUIDA: il passaggio da una all'altra è graduale (immediato con il movimento ridotto). */
  function inquadra(dt, v) {
    const C = GUIDA.camere[vista], sx = Math.sin(cpsi), sz = Math.cos(cpsi), fx = Math.sin(v.psi), fz = Math.cos(v.psi);
    mio.gruppo.visible = vista !== 'cofano';
    if (vista === 'cofano') {
      const a = sim.mezzo.lunghezza * C.avanti;
      posa.p.set(v.x + fx * a, v.y + C.altezza, v.z + fz * a); posa.g.set(v.x + fx * (a + 20), v.y + C.altezza - 1.2 + Math.sin(-v.pitch) * 20, v.z + fz * (a + 20));
    } else {
      // schermo in verticale: la scena è stretta, la camera si allontana perché il mezzo non riempia la strada
      const largo = vista === 'obliqua' ? 1 : Math.min(1.7, Math.max(1, 1.15 / cam.aspect)), D = C.distanza * largo, H = C.altezza * largo;
      const k = cameraLibera(M, cx, cz, cx - sx * D, cz - sz * D, cy + H);
      posa.libera += (k - posa.libera) * Math.min(1, dt * (k < posa.libera ? 8 : 2));
      const d = D * posa.libera, tr = ridotto ? 0 : v.scossone * CAM.scossone * (Math.random() - 0.5);
      posa.p.set(cx - sx * d, Math.max(cy + H, M.altezza(cx - sx * d, cz - sz * d) + 1.2) + tr, cz - sz * d); posa.g.set(cx + sx * C.guarda, cy + 1.5, cz + sz * C.guarda);
    }
    if (posa.t < 1) {
      posa.t = Math.min(1, posa.t + dt / 0.45); const u = posa.t * posa.t * (3 - 2 * posa.t);
      cam.position.lerpVectors(posa.daP, posa.p, u); cam.lookAt(posa.daG.lerp(posa.g, u));
    } else { cam.position.copy(posa.p); cam.lookAt(posa.g); }
  }
  function scegliVista(id) {
    if (!VISTE || VISTE.indexOf(id) < 0 || id === vista) return vista;
    if (!ridotto && cpsi !== null) { posa.daP.copy(cam.position); posa.daG.copy(cam.position).add(cam.getWorldDirection(new THREE.Vector3()).multiplyScalar(15)); posa.t = 0; }
    vista = id; return vista;
  }

  ridimensiona(); qualita(sim.qualita);
  return {
    disegna, qualita, ridimensiona, tipo: '3d',
    imposta(o) { if (o.fov) { cam.fov = o.fov; cam.updateProjectionMatrix(); } if (o.ridotto !== undefined) ridotto = o.ridotto; },
    get vista() { return vista; },
    cambiaVista() { if (VISTE) return scegliVista(VISTE[(VISTE.indexOf(vista) + 1) % VISTE.length]); vista = vista === 'dietro' ? 'alto' : 'dietro'; return vista; },
    info() { return rend.info.render; },
    distruggi() { rend.dispose(); }
  };
}
