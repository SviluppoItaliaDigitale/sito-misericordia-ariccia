// veicolo3d.js: mezzi low-poly parametrici. La forma dipende da «sagoma», le misure e la livrea vengono dai dati (mezzi.json).
// Sagome: furgone-alto, furgone-pedana, utilitaria, pickup, autobotte, camion-piccolo. Fiancate texturizzate con la livrea (fasce, diagonali, scritte).

import * as THREE from '../vendor/three.module.min.js';

function texLivrea(L, W, H) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = L.base; g.fillRect(0, 0, 512, 128);
  for (const f of (L.fasce || [])) { g.fillStyle = f.colore; g.fillRect(0, 128 * (1 - f.y1), 512, 128 * (f.y1 - f.y0)); }
  for (const d of (L.diagonali || [])) {
    const y0 = 128 * (1 - d.y1), h = 128 * (d.y1 - d.y0), p = d.passo * 512;
    g.save(); g.beginPath(); g.rect(0, y0, 512, h); g.clip();
    for (let x = -h; x < 512 + h; x += p * 2) { g.fillStyle = d.colore; g.beginPath(); g.moveTo(x, y0 + h); g.lineTo(x + p, y0 + h); g.lineTo(x + p + h, y0); g.lineTo(x + h, y0); g.fill(); g.fillStyle = d.colore2 || d.colore; g.beginPath(); g.moveTo(x + p, y0 + h); g.lineTo(x + 2 * p, y0 + h); g.lineTo(x + 2 * p + h, y0); g.lineTo(x + p + h, y0); g.fill(); }
    g.restore();
  }
  for (const s of (L.scritte || [])) { g.fillStyle = s.colore; g.font = 'bold ' + Math.round(128 * s.dim) + 'px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s.testo, 512 * s.u, 128 * (1 - s.v)); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 2; return t;
}

const matCache = new Map();
const mat = (c) => { if (!matCache.has(c)) matCache.set(c, new THREE.MeshLambertMaterial({ color: c })); return matCache.get(c); };
const MRUOTA = new THREE.MeshLambertMaterial({ color: '#1d1f22' });
const MVETRO = new THREE.MeshLambertMaterial({ color: '#27384a' });
const GRUOTA = new THREE.CylinderGeometry(0.42, 0.42, 0.3, 10); GRUOTA.rotateZ(Math.PI / 2);

/** Crea il gruppo del mezzo, rivolto verso +z. Restituisce {gruppo, luciBlu[], ruote[]}. */
export function creaVeicolo3d(m, sagoma, colore) {
  const L = m.livrea || {}, W = m.larghezza, Ln = m.lunghezza, H = m.altezza;
  const g = new THREE.Group(), ruote = [], luci = [];
  const base = colore || L.base || '#dddddd';
  const tex = L.fasce || L.scritte ? texLivrea(Object.assign({}, L, { base }), W, H) : null;
  const matLato = tex ? new THREE.MeshLambertMaterial({ map: tex }) : mat(base);
  const sc = (w, h, d, x, y, z, materiale, lati) => {
    const geo = new THREE.BoxGeometry(w, h, d);
    const mm = lati ? [lati, lati, mat(L.tetto || base), mat(L.paraurti || '#666'), mat(base), mat(base)] : materiale;
    const me = new THREE.Mesh(geo, mm); me.position.set(x, y, z); g.add(me); return me;
  };
  const rd = Ln * 0.5, alt0 = 0.45;
  const nruote = sagoma === 'camion-piccolo' || sagoma === 'autobotte' ? 6 : 4;
  const posRuote = nruote === 6 ? [-0.34, -0.1, 0.32] : [-0.3, 0.3];
  const front = (dz) => dz * Ln;
  switch (sagoma) {
    case 'utilitaria': {
      sc(W, H * 0.45, Ln, 0, alt0 + H * 0.22, 0, null, matLato);
      sc(W * 0.9, H * 0.38, Ln * 0.5, 0, alt0 + H * 0.62, -Ln * 0.05, MVETRO);
      break;
    }
    case 'pickup': {
      sc(W, H * 0.45, Ln, 0, alt0 + H * 0.22, 0, null, matLato);
      sc(W * 0.9, H * 0.4, Ln * 0.34, 0, alt0 + H * 0.64, Ln * 0.1, MVETRO);
      break;
    }
    case 'furgone-pedana':
    case 'furgone-alto': {
      sc(W, H * 0.62, Ln * 0.72, 0, alt0 + H * 0.31 + 0.1, -Ln * 0.14, null, matLato);
      sc(W * 0.96, H * 0.5, Ln * 0.26, 0, alt0 + H * 0.25 + 0.1, Ln * 0.36, null, matLato);
      sc(W * 0.9, H * 0.25, 0.08, 0, alt0 + H * 0.42 + 0.1, Ln * 0.495, MVETRO);
      break;
    }
    case 'autobotte': {
      sc(W * 0.95, H * 0.55, Ln * 0.28, 0, alt0 + H * 0.28, Ln * 0.34, null, matLato);
      const cil = new THREE.Mesh(new THREE.CylinderGeometry(W * 0.42, W * 0.42, Ln * 0.62, 14), matLato); cil.rotation.x = Math.PI / 2; cil.position.set(0, alt0 + H * 0.5, -Ln * 0.15); g.add(cil);
      break;
    }
    default: { // camion-piccolo / bus
      sc(W, H * 0.7, Ln * 0.8, 0, alt0 + H * 0.35, -Ln * 0.1, null, matLato);
      sc(W * 0.96, H * 0.5, Ln * 0.18, 0, alt0 + H * 0.25, Ln * 0.41, null, matLato);
    }
  }
  const raggio = 0.42;
  for (const fz of posRuote) for (const lx of [-1, 1]) {
    const r = new THREE.Mesh(GRUOTA, MRUOTA); r.position.set(lx * (W / 2 - 0.1), raggio, fz * Ln); g.add(r); ruote.push(r);
  }
  // fari e lampeggianti blu
  const faro = new THREE.MeshBasicMaterial({ color: '#fff6c8' });
  for (const lx of [-1, 1]) { const f = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.16, 0.05), faro); f.position.set(lx * W * 0.32, alt0 + 0.35, rd + 0.01); g.add(f); }
  if (m.luci_blu) {
    for (const lx of [-1, 1]) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.14, 0.14), new THREE.MeshBasicMaterial({ color: '#1c7bd6' }));
      b.position.set(lx * W * 0.25, alt0 + H + 0.05, Ln * 0.2); g.add(b); luci.push(b);
    }
  }
  g.userData = { ruote, luci };
  return { gruppo: g, ruote, luciBlu: luci };
}
