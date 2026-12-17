// veicolo3d.js: mezzi low-poly parametrici. La forma dipende da «sagoma», le misure e la livrea vengono dai dati (mezzi.json).
// Sagome a scatole (prove): furgone-alto, furgone-pedana, utilitaria, pickup, autobotte, camion-piccolo; sagome a profilo (mezzi veri): ambulanza, monovolume, berlina, pickup, camion, autobotte. Fiancate texturizzate con la livrea (fasce, diagonali, scritte).

import * as THREE from '../vendor/three.module.min.js';

function texLivrea(L, W, H) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = L.base; g.fillRect(0, 0, 512, 128);
  for (const r of (L.riquadri_neutri || [])) { g.fillStyle = r.colore; g.fillRect(512 * r.u0, 128 * (1 - r.v1), 512 * (r.u1 - r.u0), 128 * (r.v1 - r.v0)); }
  for (const f of (L.fasce || [])) { g.fillStyle = f.colore; g.fillRect(0, 128 * (1 - f.y1), 512, 128 * (f.y1 - f.y0)); }
  for (const d of (L.diagonali || [])) {
    const y0 = 128 * (1 - d.y1), h = 128 * (d.y1 - d.y0), p = d.passo * 512;
    g.save(); g.beginPath(); g.rect(0, y0, 512, h); g.clip();
    for (let x = -h; x < 512 + h; x += p * 2) { g.fillStyle = d.colore; g.beginPath(); g.moveTo(x, y0 + h); g.lineTo(x + p, y0 + h); g.lineTo(x + p + h, y0); g.lineTo(x + h, y0); g.fill(); g.fillStyle = d.colore2 || d.colore; g.beginPath(); g.moveTo(x + p, y0 + h); g.lineTo(x + 2 * p, y0 + h); g.lineTo(x + 2 * p + h, y0); g.lineTo(x + p + h, y0); g.fill(); }
    g.restore();
  }
  for (const s of (L.scritte || [])) { g.fillStyle = s.colore; adatta(g, s.testo, 128 * s.dim, 512 * 2 * (Math.min(s.u, 1 - s.u) - 0.02), 'fiancata'); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s.testo, 512 * s.u, 128 * (1 - s.v)); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 2; return t;
}

// Scritte sempre dentro il mezzo (Alessandro, 17/12/2026: «Le scritte sulle vetture falle entrare tutte sulla vettura»): ogni testo si misura e,
// se non entra nello spazio che ha (profilo della carrozzeria a quell'altezza, pannello del retro o del muso, cisterna), il carattere si riduce.
// SCRITTE registra ogni misura: la prova dei mezzi (prove/prova-mezzi.cjs) controlla che tutte entrino e che restino leggibili.
export const SCRITTE = [];
let mezzoCorrente = '';
function adatta(g, testo, px, maxW, dove) {
  let f = Math.round(px); g.font = 'bold ' + f + 'px sans-serif';
  while (f > 6 && g.measureText(testo).width > maxW) { f -= 1; g.font = 'bold ' + f + 'px sans-serif'; }
  SCRITTE.push({ mezzo: mezzoCorrente, testo, dove, px: Math.round(px), font: f, larghezza: Math.round(g.measureText(testo).width), spazio: Math.round(maxW), entra: maxW > 0 && g.measureText(testo).width <= maxW + 0.5 });
  return f;
}
/** Tratto orizzontale della carrozzeria (frazioni di lunghezza) all'altezza v del profilo p. */
function trattoA(p, v) {
  const xs = [];
  for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; if ((a[1] - v) * (b[1] - v) <= 0 && a[1] !== b[1]) xs.push(a[0] + (b[0] - a[0]) * (v - a[1]) / (b[1] - a[1])); }
  return xs.length >= 2 ? [Math.min(...xs), Math.max(...xs)] : [0.5, 0.5];
}
/** Tratto libero [x0, x1] (frazioni di lunghezza) attorno a u per una scritta centrata in v, alta hv (frazioni di altezza): dentro il profilo
 *  della carrozzeria e senza coprire finestrini e archi delle ruote, con un margine di 0,02. null se un ostacolo sta proprio sotto u. */
function liberoA(S, H, u, v, hv) {
  let x0 = 0, x1 = 1; const va = v - hv / 2, vb = v + hv / 2;
  for (const vv of [va, v, vb]) { const [a, b] = trattoA(S.p, Math.max(0.001, Math.min(0.999, vv))); x0 = Math.max(x0, a); x1 = Math.min(x1, b); }
  const ostacoli = (S.vetri || []).map((q) => [q[0], q[1], q[2], q[3]]);
  const rg = S.raggio || 0.34, Ln = S._Ln || 5, ra = rg * 1.15, hb = va * H; // arco della ruota: semicerchio di raggio ra con centro all'altezza del mozzo
  if (hb < rg + ra) for (const r of (S.ruote || [])) { const mz = (hb <= rg ? ra : Math.sqrt(ra * ra - (hb - rg) ** 2)) / Ln; ostacoli.push([r - mz, r + mz, 0, (rg + ra) / H]); }
  for (const [o0, o1, ov0, ov1] of ostacoli) {
    if (ov1 < va || ov0 > vb) continue; // non è alla stessa altezza della scritta
    if (o1 <= u) x0 = Math.max(x0, o1); else if (o0 >= u) x1 = Math.min(x1, o0); else return null;
  }
  return [x0 + 0.02, x1 - 0.02];
}
/** Metà dello spazio libero attorno a u, per le scritte centrate in u. */
function spazioScritta(S, H, u, v, hv) { const t = liberoA(S, H, u, v, hv); return t ? Math.max(0, Math.min(u - t[0], t[1] - u)) : 0; }
const matCache = new Map();
const mat = (c) => { if (!matCache.has(c)) matCache.set(c, new THREE.MeshLambertMaterial({ color: c })); return matCache.get(c); };
const MRUOTA = new THREE.MeshLambertMaterial({ color: '#1d1f22' });
const MVETRO = new THREE.MeshLambertMaterial({ color: '#27384a' });
const GRUOTA = new THREE.CylinderGeometry(0.42, 0.42, 0.3, 10); GRUOTA.rotateZ(Math.PI / 2);

// ---- sagome a profilo (dal 2026-12-17): la fiancata è un solido estruso dal profilo laterale, con vetri, archi e livrea disegnati nella texture
// Profili in frazioni (lunghezza dal retro 0 al muso 1; altezza da terra 0 al tetto 1). La texture della fiancata usa la stessa scala.
const PROFILI = {
  ambulanza: { p: [[0, 0.17], [0, 0.97], [0.66, 0.97], [0.72, 0.9], [0.78, 0.66], [0.9, 0.6], [1, 0.52], [1, 0.19], [0.95, 0.15]], vetri: [[0.7, 0.78, 0.62, 0.9]], parabrezza: [[0.725, 0.9], [0.785, 0.66]], tetto: 0.97, ruote: [0.2, 0.78] },
  monovolume: { p: [[0, 0.22], [0, 0.93], [0.08, 0.99], [0.62, 0.99], [0.76, 0.7], [0.9, 0.62], [1, 0.54], [1, 0.22], [0.95, 0.17]], vetri: [[0.12, 0.34, 0.6, 0.93], [0.4, 0.62, 0.6, 0.93], [0.66, 0.74, 0.64, 0.9]], parabrezza: [[0.64, 0.97], [0.77, 0.69]], tetto: 0.99, ruote: [0.2, 0.76] },
  // utilitaria a due volumi (portellone posteriore inclinato), come una piccola berlina compatta
  berlina: { p: [[0, 0.3], [0, 0.62], [0.05, 0.72], [0.15, 0.97], [0.58, 0.97], [0.78, 0.7], [0.94, 0.64], [1, 0.5], [1, 0.26], [0.95, 0.2]], vetri: [[0.18, 0.38, 0.72, 0.94, 14, 0], [0.41, 0.6, 0.72, 0.94]], parabrezza: [[0.58, 0.97], [0.79, 0.7]], tetto: 0.97, ruote: [0.2, 0.76] },
  // pick-up a doppia cabina con cassone aperto dietro (il carico del cassone si aggiunge con «carico» nella livrea)
  pickup: { p: [[0, 0.24], [0, 0.56], [0.4, 0.56], [0.4, 0.97], [0.63, 0.97], [0.74, 0.64], [0.9, 0.6], [1, 0.54], [1, 0.24], [0.96, 0.18]], vetri: [[0.42, 0.52, 0.64, 0.93], [0.53, 0.63, 0.64, 0.93, 0, 6]], parabrezza: [[0.63, 0.96], [0.74, 0.65]], tetto: 0.97, ruote: [0.2, 0.78], raggio: 0.38, cassone: [0.02, 0.39] },
  // autocarro con cabina avanzata e allestimento a cassa (polivalente, cestello): la cabina è la parte davanti, alta e quasi verticale
  camion: { p: [[0, 0.13], [0, 0.9], [0.74, 0.9], [0.75, 0.97], [0.975, 0.97], [1, 0.945], [1, 0.16], [0.97, 0.12]], vetri: [[0.79, 0.93, 0.6, 0.88]], parabrezza: [[0.99, 0.93], [0.99, 0.6]], tetto: 0.97, ruote: [0.2, 0.84], raggio: 0.5, muso_verticale: true },
  // autobotte: cabina avanzata e telaio basso; la cisterna si aggiunge con «cisterna» nella livrea
  autobotte: { p: [[0, 0.13], [0, 0.3], [0.78, 0.3], [0.79, 0.97], [0.975, 0.97], [1, 0.945], [1, 0.16], [0.97, 0.12]], vetri: [[0.82, 0.94, 0.6, 0.88]], parabrezza: [[0.99, 0.93], [0.99, 0.6]], tetto: 0.97, ruote: [0.14, 0.3, 0.68, 0.87], raggio: 0.52, muso_verticale: true }
};
function texFianco(L, S, Ln, H, sp) {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 256; const g = c.getContext('2d'), W = 1024, Hh = 256;
  // sp: fiancata destra. Il disegno si ribalta perché finestrini, porte e ruote cadano al loro posto; scritte, simboli e logo si raddrizzano a parte
  if (sp) { g.translate(W, 0); g.scale(-1, 1); }
  // la texture è più compressa in altezza che in lunghezza: kx riporta le forme alle proporzioni vere (metri)
  const pxm = Hh / H, kx = (W / Ln) / pxm; // pixel per metro in verticale; rapporto orizzontale/verticale
  S._Ln = Ln;
  g.fillStyle = L.base; g.fillRect(0, 0, W, Hh);
  for (const f of (L.fasce || [])) { g.fillStyle = f.colore; g.fillRect(0, Hh * (1 - f.y1), W, Hh * (f.y1 - f.y0)); }
  for (const d of (L.diagonali || [])) {
    const y0 = Hh * (1 - d.y1), h = Hh * (d.y1 - d.y0), p = d.passo * W;
    g.save(); g.beginPath(); g.rect(0, y0, W, h); g.clip();
    for (let x = -h; x < W + h; x += p * 2) { g.fillStyle = d.colore; g.beginPath(); g.moveTo(x, y0 + h); g.lineTo(x + p, y0 + h); g.lineTo(x + p + h, y0); g.lineTo(x + h, y0); g.fill(); g.fillStyle = d.colore2 || d.colore; g.beginPath(); g.moveTo(x + p, y0 + h); g.lineTo(x + 2 * p, y0 + h); g.lineTo(x + 2 * p + h, y0); g.lineTo(x + p + h, y0); g.fill(); }
    g.restore();
  }
  for (const r of (L.riquadri_neutri || [])) { g.fillStyle = r.colore; g.fillRect(W * r.u0, Hh * (1 - r.v1), W * (r.u1 - r.u0), Hh * (r.v1 - r.v0)); g.strokeStyle = '#8a9096'; g.lineWidth = 3; g.strokeRect(W * r.u0, Hh * (1 - r.v1), W * (r.u1 - r.u0), Hh * (r.v1 - r.v0)); }
  for (const q of (L.serrande || [])) { // serrande avvolgibili d'alluminio degli allestimenti: riquadro grigio con le doghe orizzontali
    const x = W * q.u0, w = W * (q.u1 - q.u0), y = Hh * (1 - q.v1), h = Hh * (q.v1 - q.v0);
    g.fillStyle = q.colore || '#b9bec3'; g.fillRect(x, y, w, h); g.strokeStyle = 'rgba(70,76,82,.55)'; g.lineWidth = 1.5;
    for (let yy = y + 5; yy < y + h; yy += 7) { g.beginPath(); g.moveTo(x, yy); g.lineTo(x + w, yy); g.stroke(); }
    g.strokeStyle = '#7c8389'; g.lineWidth = 3; g.strokeRect(x, y, w, h);
  }
  for (const q of (L.passaruota || [])) { g.fillStyle = q.colore; g.beginPath(); g.arc(W * q.u, Hh - (S.raggio || 0.34) * pxm, (S.raggio || 0.34) * pxm * 1.45, Math.PI, 0); g.fill(); } // passaruota colorati (sotto l'arco nero)
  for (const st of (L.strisce || [])) { // strisce oblique a tutta altezza (come sulla fiancata della seconda ambulanza)
    const x0 = W * st.u, w = W * st.larg, sl = Hh * (st.inclina || 0.3), y0 = Hh * (1 - (st.y1 || 0.9)), y1 = Hh * (1 - (st.y0 || 0.12));
    g.fillStyle = st.colore; g.beginPath(); g.moveTo(x0, y1); g.lineTo(x0 + w, y1); g.lineTo(x0 + w + sl, y0); g.lineTo(x0 + sl, y0); g.closePath(); g.fill();
  }
  for (const o of (L.onde || [])) { // fascia inclinata che nasce a punta davanti (u1) e sale verso il retro (u0), come sul Doblò
    const xa = W * o.u0, xb = W * o.u1, ya0 = Hh * (1 - (o.v0 + (o.sale || 0))), ya1 = Hh * (1 - (o.v1 + (o.sale || 0))), yb = Hh * (1 - (o.v0 + o.v1) / 2);
    g.fillStyle = o.colore; g.beginPath(); g.moveTo(xb, yb); g.quadraticCurveTo((xa + xb) / 2, (ya1 + yb) / 2 - Hh * 0.01, xa, ya1); g.lineTo(xa, ya0); g.quadraticCurveTo((xa + xb) / 2, (ya0 + yb) / 2 + Hh * 0.01, xb, yb); g.closePath(); g.fill();
  }
  for (const ce of (L.cerchi || [])) { g.save(); g.globalAlpha = ce.alfa || 0.5; g.fillStyle = ce.colore; g.beginPath(); g.ellipse(W * ce.u, Hh * (1 - ce.v), Hh * ce.r * kx, Hh * ce.r, 0, 0, Math.PI * 2); g.fill(); g.restore(); }
  if (L.carrozzina) { // simbolo internazionale di accessibilità, bianco su quadrato blu
    const q = Hh * L.carrozzina.dim, x = W * L.carrozzina.u - q * kx / 2, y = Hh * (1 - L.carrozzina.v) - q / 2;
    g.save(); g.translate(x, y); if (sp) { g.translate(q * kx, 0); g.scale(-1, 1); } g.scale(kx, 1); g.fillStyle = L.carrozzina.colore || '#1f5fb4'; g.fillRect(0, 0, q, q);
    g.strokeStyle = '#ffffff'; g.fillStyle = '#ffffff'; g.lineWidth = q * 0.08; g.lineCap = 'round';
    g.beginPath(); g.arc(q * 0.45, q * 0.18, q * 0.08, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.moveTo(q * 0.42, q * 0.3); g.lineTo(q * 0.42, q * 0.56); g.lineTo(q * 0.66, q * 0.56); g.lineTo(q * 0.74, q * 0.8); g.stroke();
    g.beginPath(); g.moveTo(q * 0.42, q * 0.4); g.lineTo(q * 0.6, q * 0.4); g.stroke();
    g.beginPath(); g.arc(q * 0.42, q * 0.66, q * 0.2, Math.PI * 0.6, Math.PI * 2.2); g.stroke(); g.restore();
  }
  // la scritta si disegna allargata di kx: per entrare nel tratto di carrozzeria largo 2·mezzo·W pixel deve misurare al massimo 2·mezzo·W/kx
  const scrivi = (testo, u, v, hm, colore) => { const mz = spazioScritta(S, H, u, v, hm * 0.8 / H); g.save(); g.translate(W * u, Hh * (1 - v)); if (sp) g.scale(-1, 1); g.scale(kx, 1); g.fillStyle = colore; adatta(g, testo, hm * pxm, 2 * mz * W / kx, sp ? 'fiancata destra' : 'fiancata sinistra'); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(testo, 0, 0); g.restore(); };
  for (const st of (L.scritte || [])) scrivi(st.testo, st.u, st.v, st.dim * H, st.colore);
  const LG = L.logo; let logoPos = null;
  if (LG) { // logo nazionale come file originale (proporzioni 568x472, nessun ritaglio), con area di rispetto libera da altro e nome staccato
    const hl = LG.h, wl = hl * 568 / 472, gap = hl * 0.6, nm = LG.nome;
    // il nome accanto al logo: il blocco logo + nome deve entrare nel tratto di carrozzeria all'altezza del logo (in metri la scritta vale larghezza/pxm)
    const rs = hl * 0.25, lib = liberoA(S, H, LG.u, LG.v, (hl + 2 * rs) / H) || [LG.u, LG.u]; // logo e nome stanno insieme nel tratto libero, anche non centrati su u
    const disp = (lib[1] - lib[0]) * Ln - 2 * rs;
    if (!nm) SCRITTE.push({ mezzo: mezzoCorrente, testo: '(logo)', dove: 'logo', px: 1, font: 1, larghezza: Math.round(wl * pxm), spazio: Math.round(disp * pxm), entra: wl <= disp });
    const fn = nm ? adatta(g, nm.testo, nm.h * pxm, (disp - wl - gap) * pxm, sp ? 'nome sul logo, destra' : 'nome sul logo, sinistra') : 0;
    const wn = nm ? g.measureText(nm.testo).width / pxm : 0;
    const tot = wl + (nm ? gap + wn : 0), xc = Math.min(Math.max(LG.u * Ln, lib[0] * Ln + rs + tot / 2), lib[1] * Ln - rs - tot / 2), xm = xc - tot / 2, ym = (1 - LG.v) * H; // metri dal retro e dall'alto
    g.fillStyle = LG.sfondo || L.base; g.fillRect((xm - rs) * (W / Ln), (ym - hl / 2 - rs) * pxm, (tot + 2 * rs) * (W / Ln), (hl + 2 * rs) * pxm);
    if (nm) { g.save(); g.translate(W * (xm + wl + gap + wn / 2) / Ln, ym * pxm); if (sp) g.scale(-1, 1); g.scale(kx, 1); g.fillStyle = nm.colore; g.font = 'bold ' + fn + 'px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(nm.testo, 0, 0); g.restore(); }
    logoPos = { x: xm * (W / Ln), y: (ym - hl / 2) * pxm, w: wl * (W / Ln), h: hl * pxm };
  }
  if (L.stella) { // stella della vita: sei bracci a croce, stilizzata
    const cx = W * L.stella.u, cy = Hh * (1 - L.stella.v), r = Hh * L.stella.dim; g.fillStyle = L.stella.colore;
    for (let k = 0; k < 3; k++) { g.save(); g.translate(cx, cy); g.scale(kx, 1); g.rotate(k * Math.PI / 3); g.fillRect(-r * 0.12, -r, r * 0.24, r * 2); g.restore(); }
  }
  g.fillStyle = '#26323f';
  for (const q of S.vetri) { const x0 = W * q[0], x1 = W * q[1], y0 = Hh * (1 - q[3]), y1 = Hh * (1 - q[2]); g.beginPath(); g.moveTo(x0, y1); g.lineTo(x0 + (q[4] || 0), y0); g.lineTo(x1 - (q[5] || 0), y0); g.lineTo(x1, y1); g.closePath(); g.fill(); }
  g.strokeStyle = 'rgba(20,24,28,.55)'; g.lineWidth = 3; // linee delle porte
  for (const u of (L.porte || [])) { g.beginPath(); g.moveTo(W * u, Hh * 0.2); g.lineTo(W * u, Hh * 0.86); g.stroke(); }
  g.fillStyle = '#0b0d0f'; const ra = (S.raggio || 0.34) * pxm * 1.15; for (const r of S.ruote) { g.beginPath(); g.arc(W * r, Hh - (S.raggio || 0.34) * pxm, ra, Math.PI, 0); g.fill(); } // archi ruota
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  // il logo non si specchia mai: si disegna senza il ribaltamento della fiancata destra
  if (LG && logoPos) { const im = new Image(); im.onload = () => { g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(im, sp ? W - logoPos.x - logoPos.w : logoPos.x, logoPos.y, logoPos.w, logoPos.h); t.needsUpdate = true; }; im.src = new URL(LG.file, import.meta.url).href; }
  return t;
}
const MFARO = new THREE.MeshBasicMaterial({ color: '#fff6c8' }), MFANALE = new THREE.MeshBasicMaterial({ color: '#c0322a' }), MCROMO = new THREE.MeshLambertMaterial({ color: '#c3c8cd' });
const GRUOTA2 = new THREE.CylinderGeometry(0.34, 0.34, 0.26, 14); GRUOTA2.rotateZ(Math.PI / 2);
const GCERCHIONE = new THREE.CylinderGeometry(0.2, 0.2, 0.28, 8); GCERCHIONE.rotateZ(Math.PI / 2);
const MPNEU = new THREE.MeshLambertMaterial({ color: '#17191c' }), MCERCH = new THREE.MeshLambertMaterial({ color: '#b8bec4' });

function creaConProfilo(m, sagoma) {
  const L = m.livrea || {}, W = m.larghezza, Ln = m.lunghezza, H = m.altezza, S = Object.assign({}, PROFILI[sagoma], m.profilo || {}, m.vetri ? { vetri: m.vetri } : {}); // un mezzo può correggere ruote, raggio e finestrini della sua sagoma
  const g = new THREE.Group(), ruote = [], luci = [], alt0 = 0.0;
  const pts = S.p.map((q) => new THREE.Vector2((q[0] - 0.5) * Ln, q[1] * H));
  const geo = new THREE.ExtrudeGeometry(new THREE.Shape(pts), { depth: W - 0.1, bevelEnabled: false });
  geo.translate(0, 0.0, -(W - 0.1) / 2); geo.rotateY(-Math.PI / 2); // profilo → (z avanti, y alto); estrusione lungo x
  // UV delle due fiancate: u lungo l'auto, v in altezza; sul lato +x (sinistro) u si ribalta perché la scritta si legga da fuori
  const pos = geo.attributes.position, uv = geo.attributes.uv, nrm = geo.attributes.normal;
  for (let i = 0; i < pos.count; i++) {
    if (Math.abs(nrm.getX(i)) > 0.9) { let u = pos.getZ(i) / Ln + 0.5; if (nrm.getX(i) > 0) u = 1 - u; uv.setXY(i, u, pos.getY(i) / H); }
  }
  const matF = (t) => new THREE.MeshLambertMaterial({ map: t, emissive: '#ffffff', emissiveMap: t, emissiveIntensity: 0.35 }); // la livrea resta leggibile anche sul lato in ombra
  const matL = matF(texFianco(L, S, Ln, H, false)), matR = matF(texFianco(L, S, Ln, H, true));
  const matCorpo = new THREE.MeshLambertMaterial({ color: L.base || '#dddddd' });
  // gruppi di ExtrudeGeometry: 0 = le due fiancate (tappi, metà per lato), 1 = pareti dell'estrusione (tetto, muso, coda, sotto)
  const g0 = geo.groups[0], meta = g0.count / 2, primaPiuX = nrm.getX(geo.index ? geo.index.getX(g0.start) : g0.start) > 0;
  geo.groups.splice(0, 1, { start: g0.start, count: meta, materialIndex: primaPiuX ? 2 : 0 }, { start: g0.start + meta, count: meta, materialIndex: primaPiuX ? 0 : 2 });
  const corpo = new THREE.Mesh(geo, [matL, matCorpo, matR]); corpo.position.y = 0.06; g.add(corpo);
  // parabrezza (piano inclinato scuro) e luna posteriore
  const [a, b] = S.parabrezza, za = (a[0] - 0.5) * Ln, zb = (b[0] - 0.5) * Ln, ya = a[1] * H, yb = b[1] * H;
  const lp = Math.hypot(zb - za, yb - ya), pb = new THREE.Mesh(new THREE.PlaneGeometry(W * 0.88, lp), new THREE.MeshLambertMaterial({ color: '#2a3b4d', side: THREE.DoubleSide }));
  pb.position.set(0, 0.08 + (ya + yb) / 2, (za + zb) / 2 + 0.02); pb.rotation.x = Math.atan2(za - zb, ya - yb); g.add(pb);
  if (S.muso_verticale) { pb.rotation.x = 0; pb.geometry = new THREE.PlaneGeometry(W * 0.86, Math.abs(ya - yb)); pb.position.set(0, 0.06 + (ya + yb) / 2, Ln * 0.5 + 0.02); } // cabina avanzata: il parabrezza è sulla faccia davanti
  for (const q of [].concat(L.calandra || [])) { const cl = new THREE.Mesh(new THREE.PlaneGeometry(W * (q.larg || 0.6), H * (q.v1 - q.v0)), new THREE.MeshLambertMaterial({ color: q.colore })); cl.position.set(0, 0.06 + H * (q.v0 + q.v1) / 2, Ln * 0.5 + 0.022); g.add(cl); } // calandra e pannelli del muso (anche più d'uno)
  if (L.retro) { // scritta sul retro (sponda del pick-up, coda dei camion)
    const cr2 = document.createElement('canvas'); cr2.width = 512; cr2.height = 64; const gr3 = cr2.getContext('2d'); gr3.fillStyle = L.retro.colore; adatta(gr3, L.retro.testo, 46, 512 * 0.92, 'retro'); gr3.textAlign = 'center'; gr3.textBaseline = 'middle'; gr3.fillText(L.retro.testo, 256, 34);
    const trr = new THREE.CanvasTexture(cr2); trr.colorSpace = THREE.SRGBColorSpace;
    const pr = new THREE.Mesh(new THREE.PlaneGeometry(W * 0.86, W * 0.11), new THREE.MeshBasicMaterial({ map: trr, transparent: true })); pr.position.set(0, 0.06 + H * (L.retro.v || 0.45), -Ln * 0.5 - 0.02); pr.rotation.y = Math.PI; g.add(pr);
  }
  if (L.visiera) { // parte alta del parabrezza coperta dalla fascia colorata (tetto alto)
    const f = L.visiera.quota || 0.3, zv = za + (zb - za) * f / 2, yv = ya + (yb - ya) * f / 2;
    const vi = new THREE.Mesh(new THREE.PlaneGeometry(W * 0.9, lp * f), new THREE.MeshLambertMaterial({ color: L.visiera.colore, side: THREE.DoubleSide })); vi.position.set(0, 0.08 + yv, zv + 0.03); vi.rotation.x = pb.rotation.x; g.add(vi);
  }
  if (L.frontale) { // scritta sul muso: a specchio sull'ambulanza («AMBULANZA», da leggere negli specchietti), dritta se specchio: false
    const cf = document.createElement('canvas'); cf.width = 512; cf.height = 64; const gf = cf.getContext('2d');
    if (L.frontale.specchio !== false) { gf.translate(512, 0); gf.scale(-1, 1); } gf.fillStyle = L.frontale.colore; const righe = L.frontale.righe || [L.frontale.testo]; const ff = Math.min(...righe.map((rg) => adatta(gf, rg, L.frontale.righe ? 26 : 50, 512 * 0.92, 'muso'))); gf.font = 'bold ' + ff + 'px sans-serif'; gf.textAlign = 'center'; gf.textBaseline = 'middle'; righe.forEach((rg, i) => gf.fillText(rg, 256, 34 + (i - (righe.length - 1) / 2) * 30 * (righe.length > 1 ? 1 : 0)));
    const tf = new THREE.CanvasTexture(cf); tf.colorSpace = THREE.SRGBColorSpace;
    const fr = new THREE.Mesh(new THREE.PlaneGeometry(W * 0.72, W * 0.09), new THREE.MeshBasicMaterial({ map: tf, transparent: true })); fr.position.set(0, 0.06 + H * (L.frontale.v || 0.48), Ln * 0.5 + 0.025); g.add(fr);
  }
  // luna posteriore solo su monovolume e utilitaria (l'ambulanza ha le porte cieche; pick-up e camion non hanno lunotto dietro la cassa): inclinata sull'utilitaria, verticale sul monovolume
  if (sagoma === 'monovolume' || sagoma === 'berlina') {
    const mv = new THREE.MeshLambertMaterial({ color: '#2a3b4d', side: THREE.DoubleSide });
    if (sagoma === 'berlina') {
      const za2 = (0.05 - 0.5) * Ln, ya2 = 0.72 * H, zb2 = (0.15 - 0.5) * Ln, yb2 = 0.97 * H, lp2 = Math.hypot(zb2 - za2, yb2 - ya2);
      const lr = new THREE.Mesh(new THREE.PlaneGeometry(W * 0.8, lp2 * 0.8), mv); lr.position.set(0, 0.06 + (ya2 + yb2) / 2, (za2 + zb2) / 2 - 0.02); lr.rotation.x = Math.atan2(zb2 - za2, yb2 - ya2) + Math.PI; g.add(lr);
    } else {
      const lr = new THREE.Mesh(new THREE.PlaneGeometry(W * 0.74, H * 0.26), mv); lr.position.set(0, 0.06 + H * 0.72, -Ln * 0.5 - 0.012); lr.rotation.y = Math.PI; g.add(lr);
    }
  }
  // fari, fanali, paraurti, specchi
  for (const lx of [-1, 1]) {
    const f = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.16, 0.06), MFARO); f.position.set(lx * W * 0.33, 0.1 + H * 0.4, Ln * 0.5 + 0.02); g.add(f);
    const fa = new THREE.Mesh(new THREE.BoxGeometry(0.14, sagoma === 'ambulanza' ? 0.5 : 0.22, 0.05), MFANALE); fa.position.set(lx * (W / 2 - 0.12), 0.1 + H * (sagoma === 'ambulanza' ? 0.45 : 0.5), -Ln * 0.5 - 0.02); g.add(fa);
    const sp = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.18, 0.12), MPNEU); sp.position.set(lx * (W / 2 + 0.08), 0.1 + H * 0.66, Ln * 0.24); g.add(sp);
  }
  const pa = new THREE.Mesh(new THREE.BoxGeometry(W * 0.96, 0.2, 0.14), L.paraurti_colore ? mat(L.paraurti_colore) : MCROMO); pa.position.set(0, 0.34, Ln * 0.5); g.add(pa); // paraurti cromato, o del colore della livrea (bianco sull'Atego)
  const pp = pa.clone(); pp.position.z = -Ln * 0.5; g.add(pp);
  const gr = new THREE.Mesh(new THREE.BoxGeometry(W * 0.5, 0.12, 0.04), MPNEU); gr.position.set(0, 0.1 + H * 0.34, Ln * 0.5 + 0.045); g.add(gr);
  // ruote con cerchio
  const raggio = S.raggio || 0.34, kr = raggio / 0.34;
  for (const fz of S.ruote) for (const lx of [-1, 1]) {
    const r = new THREE.Group(); r.position.set(lx * (W / 2 - 0.1), raggio, (fz - 0.5) * Ln); r.scale.set(1, kr, kr);
    r.add(new THREE.Mesh(GRUOTA2, MPNEU)); const ce = new THREE.Mesh(GCERCHIONE, MCERCH); ce.position.x = lx * 0.02; r.add(ce);
    g.add(r); ruote.push(r);
  }
  // sagome speciali
  if (sagoma === 'ambulanza') {
    for (const lx of [-1, 1]) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.12, 0.16), new THREE.MeshBasicMaterial({ color: '#1c7bd6' })); b.position.set(lx * W * 0.22, 0.1 + H * 0.97 + 0.07, Ln * 0.22); g.add(b); luci.push(b); }
    const barra = new THREE.Mesh(new THREE.BoxGeometry(W * 0.7, 0.06, 0.2), MPNEU); barra.position.set(0, 0.1 + H * 0.97 + 0.03, Ln * 0.22); g.add(barra);
    if (L.stella) { // stella della vita anche sul cofano, appoggiata sul piano inclinato del muso
      const cs = document.createElement('canvas'); cs.width = cs.height = 128; const gs = cs.getContext('2d'); gs.translate(64, 64); gs.fillStyle = L.stella.colore;
      for (let k = 0; k < 3; k++) { gs.save(); gs.rotate(k * Math.PI / 3); gs.fillRect(-9, -60, 18, 120); gs.restore(); }
      const ts = new THREE.CanvasTexture(cs); ts.colorSpace = THREE.SRGBColorSpace;
      const th = Math.atan2(0.08 * H, 0.1 * Ln), st = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.55), new THREE.MeshLambertMaterial({ map: ts, transparent: true }));
      st.position.set(0, 0.06 + H * 0.56 + 0.015, (0.95 - 0.5) * Ln); st.rotation.x = th - Math.PI / 2; g.add(st);
    }
    // ante posteriori: stesse fasce della fiancata e stella della vita (fascia arancione e simbolo di soccorso vanno anche dietro: DM 9/9/2008, p. 2.2-2.3, sul modello del DM 553/1987)
    const v0 = 0.06, v1 = 0.94, cr = document.createElement('canvas'); cr.width = cr.height = 256; const gr2 = cr.getContext('2d');
    gr2.fillStyle = L.base || '#ffffff'; gr2.fillRect(0, 0, 256, 256);
    const yPx = (v) => 256 * (1 - (v - v0) / (v1 - v0));
    for (const f of (L.fasce || [])) { const a = yPx(Math.min(f.y1, v1)), b = yPx(Math.max(f.y0, v0)); gr2.fillStyle = f.colore; gr2.fillRect(0, a, 256, b - a); }
    if (L.stella) { gr2.save(); gr2.translate(128, yPx(0.76)); gr2.fillStyle = L.stella.colore; for (let k = 0; k < 3; k++) { gr2.save(); gr2.rotate(k * Math.PI / 3); gr2.fillRect(-6, -38, 12, 76); gr2.restore(); } gr2.restore(); }
    gr2.fillStyle = 'rgba(0,0,0,0.35)'; gr2.fillRect(127, 0, 2, 256); // fessura fra le due ante
    const tr = new THREE.CanvasTexture(cr); tr.colorSpace = THREE.SRGBColorSpace;
    const p = new THREE.Mesh(new THREE.PlaneGeometry(W * 0.92, H * (v1 - v0)), new THREE.MeshLambertMaterial({ map: tr, emissive: '#ffffff', emissiveMap: tr, emissiveIntensity: 0.35 }));
    p.position.set(0, 0.06 + H * (v0 + v1) / 2, -Ln * 0.5 - 0.012); p.rotation.y = Math.PI; g.add(p);
  }
  if (m.pedana) { // pedana posteriore: piano ribassato con rampa, simbolo della sedia a rotelle sul portellone
    const rampa = new THREE.Mesh(new THREE.BoxGeometry(W * 0.74, 0.05, 0.62), new THREE.MeshLambertMaterial({ color: '#9aa2a8' })); rampa.position.set(0, 0.36, -Ln * 0.5 - 0.3); rampa.rotation.x = 0.12; g.add(rampa);
    const sim = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.34), new THREE.MeshBasicMaterial({ map: texSimboloCarrozzina() })); sim.position.set(0, 0.1 + H * 0.4, -Ln * 0.5 - 0.03); sim.rotation.y = Math.PI; g.add(sim);
  }
  // tratto di tetto: i punti del profilo alla quota del tetto (serve per tetto di colore diverso e lampeggianti)
  const tt = S.p.filter((q) => q[1] >= S.tetto - 0.035), tu0 = Math.min.apply(null, tt.map((q) => q[0])), tu1 = Math.max.apply(null, tt.map((q) => q[0]));
  if (L.tetto && L.tetto !== L.base) { const tp = new THREE.Mesh(new THREE.BoxGeometry(W - 0.08, 0.03, (tu1 - tu0) * Ln), new THREE.MeshLambertMaterial({ color: L.tetto })); tp.position.set(0, 0.06 + H * S.tetto + 0.015, ((tu0 + tu1) / 2 - 0.5) * Ln); g.add(tp); }
  for (const k of (L.carico || [])) { // carico sul cassone o sul pianale: serbatoi, motopompe, roll-bar (telaio di tubi), naspi (rulli), cestello
    const zc = ((k.u0 + k.u1) / 2 - 0.5) * Ln, yb = 0.06 + H * k.v0, yh = 0.06 + H * k.v1, mk = new THREE.MeshLambertMaterial({ color: k.colore });
    if (k.tipo === 'telaio') { // gabbia di tubi: montanti ai quattro angoli e correnti in alto
      const wx = W * (k.larg || 0.9) / 2, z0 = (k.u0 - 0.5) * Ln, z1 = (k.u1 - 0.5) * Ln, tb = 0.05;
      for (const x of [-wx, wx]) for (const z of [z0, z1]) { const t = new THREE.Mesh(new THREE.BoxGeometry(tb, yh - yb, tb), mk); t.position.set(x, (yb + yh) / 2, z); g.add(t); }
      for (const z of [z0, z1]) { const t = new THREE.Mesh(new THREE.BoxGeometry(wx * 2, tb, tb), mk); t.position.set(0, yh, z); g.add(t); }
      for (const x of [-wx, wx]) { const t = new THREE.Mesh(new THREE.BoxGeometry(tb, tb, z1 - z0), mk); t.position.set(x, yh, (z0 + z1) / 2); g.add(t); const t2 = t.clone(); t2.position.y = (yb + yh) / 2; g.add(t2); }
      continue;
    }
    if (k.tipo === 'rullo') { const rr = H * (k.v1 - k.v0) / 2, cy = new THREE.Mesh(new THREE.CylinderGeometry(rr, rr, W * (k.larg || 0.4), 14), mk); cy.rotation.z = Math.PI / 2; cy.position.set((k.x || 0) * W, (yb + yh) / 2, zc); g.add(cy); continue; }
    if (k.tipo === 'cilindro') { const rr = W * (k.larg || 0.3) / 2, cy = new THREE.Mesh(new THREE.CylinderGeometry(rr, rr, yh - yb, 14), mk); cy.position.set((k.x || 0) * W, (yb + yh) / 2, zc); g.add(cy); continue; }
    const bx = new THREE.Mesh(new THREE.BoxGeometry(W * (k.larg || 0.8), H * (k.v1 - k.v0), Ln * (k.u1 - k.u0)), new THREE.MeshLambertMaterial({ color: k.colore }));
    bx.position.set((k.x || 0) * W, 0.06 + H * (k.v0 + k.v1) / 2, ((k.u0 + k.u1) / 2 - 0.5) * Ln); if (k.inclina) bx.rotation.x = k.inclina; g.add(bx);
  }
  if (L.cisterna) { // cisterna dell'autobotte, con la sua fascia e la scritta sui due fianchi
    const C = L.cisterna, lc = (C.u1 - C.u0) * Ln, rc = H * C.r, yc = 0.06 + H * C.v;
    // texture: larghezza = giro della cisterna, altezza = lunghezza; le scritte si allargano di 1/kc per tornare alle proporzioni vere
    const cv = document.createElement('canvas'); cv.width = 512; cv.height = 1024; const gc = cv.getContext('2d'); gc.fillStyle = C.colore; gc.fillRect(0, 0, 512, 1024);
    const kc = (lc / 1024) / (2 * Math.PI * rc / 512);
    if (C.scritta) { gc.fillStyle = C.scritta.colore; const fc = Math.min(...C.scritta.righe.map((rg) => adatta(gc, rg, 26, 1024 * 0.9 * kc, 'cisterna'))); gc.font = 'bold ' + fc + 'px sans-serif'; gc.textAlign = 'center'; gc.textBaseline = 'middle'; for (const ang of [0.25, 0.75]) { gc.save(); gc.translate(512 * ang, 512); gc.rotate(ang < 0.5 ? Math.PI / 2 : -Math.PI / 2); gc.scale(1 / kc, 1); C.scritta.righe.forEach((rg, i) => gc.fillText(rg, 0, (i - (C.scritta.righe.length - 1) / 2) * 30)); gc.restore(); } }
    const tc = new THREE.CanvasTexture(cv); tc.colorSpace = THREE.SRGBColorSpace;
    const ci = new THREE.Mesh(new THREE.CylinderGeometry(rc, rc, lc, 20, 1, false), [new THREE.MeshLambertMaterial({ map: tc, emissive: '#ffffff', emissiveMap: tc, emissiveIntensity: 0.3 }), mat(C.colore), mat(C.colore)]);
    ci.rotation.x = Math.PI / 2; ci.position.set(0, yc, ((C.u0 + C.u1) / 2 - 0.5) * Ln); g.add(ci);
  }
  if (m.luci_blu && sagoma !== 'ambulanza') { // barra lampeggianti sul tetto, dietro il parabrezza (sulla cabina nei pick-up e nei camion)
    const zt = PROFILI[sagoma].cassone || sagoma === 'camion' || sagoma === 'autobotte' ? ((tu1 - 0.05) - 0.5) * Ln : -Ln * 0.02, yt = 0.06 + H * (sagoma === 'berlina' ? 0.97 : S.tetto);
    const barra = new THREE.Mesh(new THREE.BoxGeometry(W * 0.62, 0.05, 0.2), MPNEU); barra.position.set(0, yt + 0.025, zt); g.add(barra);
    for (const lx of [-1, 1]) { const b = new THREE.Mesh(new THREE.BoxGeometry(W * 0.26, 0.1, 0.17), new THREE.MeshBasicMaterial({ color: '#1c7bd6' })); b.position.set(lx * W * 0.17, yt + 0.09, zt); g.add(b); luci.push(b); }
  }
  g.userData = { ruote, luci };
  return { gruppo: g, ruote, luciBlu: luci };
}
let _simb = null;
function texSimboloCarrozzina() {
  if (_simb) return _simb;
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
  g.fillStyle = '#1c5fae'; g.fillRect(0, 0, 64, 64); g.strokeStyle = '#fff'; g.fillStyle = '#fff'; g.lineWidth = 5; g.lineCap = 'round';
  g.beginPath(); g.arc(26, 12, 5, 0, 7); g.fill(); g.beginPath(); g.moveTo(26, 20); g.lineTo(26, 38); g.lineTo(42, 38); g.lineTo(46, 52); g.stroke(); g.beginPath(); g.arc(26, 42, 12, 0.7, 4.6); g.stroke();
  _simb = new THREE.CanvasTexture(c); _simb.colorSpace = THREE.SRGBColorSpace; return _simb;
}

/** Crea il gruppo del mezzo, rivolto verso +z. Restituisce {gruppo, luciBlu[], ruote[]}. */
export function creaVeicolo3d(m, sagoma, colore) {
  mezzoCorrente = m.id || m.nome || "";
  if (PROFILI[sagoma]) return creaConProfilo(m, sagoma);
  const L = m.livrea || {}, W = m.larghezza, Ln = m.lunghezza, H = m.altezza;
  const g = new THREE.Group(), ruote = [], luci = [];
  const base = colore || L.base || '#dddddd';
  const tex = L.fasce || L.scritte ? texLivrea(Object.assign({}, L, { base }), W, H) : null;
  const matLato = tex ? new THREE.MeshLambertMaterial({ map: tex, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 0.35 }) : mat(base);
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
