// mondo.js: costruisce il mondo da mondo.json (dati) e risponde alle domande della simulazione:
// altezza del terreno, superficie sotto le ruote, ostacoli, grafo stradale, punti notevoli.
// Nessun testo e nessun numero «vero» qui dentro: tutto viene dai file di dati.
// Convenzione: x = est, z = sud (il nord è -z), y = alto; direzione di marcia = (sin psi, cos psi).

import { Grafo } from './grafo.js';
import { creaRng, hash32, rumore2, clamp, lerp, liscia } from './util.js';

const CELLA = 48;       // lato delle celle dell'indice stradale (m)
const CELLA_OST = 32;   // lato delle celle degli ostacoli (m)

function distSeg(px, pz, ax, az, bx, bz) {
  const dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz;
  let t = l2 > 0 ? ((px - ax) * dx + (pz - az) * dz) / l2 : 0;
  t = clamp(t, 0, 1);
  const cx = ax + dx * t, cz = az + dz * t;
  return { d: Math.hypot(px - cx, pz - cz), t, x: cx, z: cz };
}

function dentroPoligono(x, z, poly) {
  let dentro = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0], zi = poly[i][1], xj = poly[j][0], zj = poly[j][1];
    if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) dentro = !dentro;
  }
  return dentro;
}

function esadecimale(h) { return [parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255]; }

function catmull(p0, p1, p2, p3, t) {
  const t2 = t * t, t3 = t2 * t;
  const f = (a, b, c, d) => 0.5 * ((2 * b) + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
  return [f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])];
}

export function costruisciMondo(dMondo, dSuper, dRegole) {
  const R = dRegole.mondo;
  const sc = dMondo.scala_distanze, sq = dMondo.scala_quote;
  const lat0 = dMondo.origine.lat, lon0 = dMondo.origine.lon;
  const kLat = 110574, kLon = 111320 * Math.cos(lat0 * Math.PI / 180);
  const aMetri = (lat, lon) => ({ x: (lon - lon0) * kLon * sc, z: -(lat - lat0) * kLat * sc });
  const aGeo = (x, z) => ({ lat: lat0 - z / (kLat * sc), lon: lon0 + x / (kLon * sc) });
  const QUOTA0 = 300;
  const quotaY = (q) => (q - QUOTA0) * sq;

  const M = { dati: dMondo, provvisorio: !!dMondo.provvisorio, aMetri, aGeo, scala: sc };
  const larg = dSuper.larghezza_strada_m;

  // ---- comuni e laghi
  M.comuni = dMondo.comuni.map((c) => {
    const p = aMetri(c.lat, c.lon);
    return Object.assign({}, c, p, { y: quotaY(c.quota), rot: creaRng(hash32(c.id))() * Math.PI / 2 });
  });
  M.quoteExtra = (dMondo.quote_extra || []).map((q) => Object.assign({}, aMetri(q.lat, q.lon), { y: quotaY(q.quota) }));
  M.comuneById = {}; for (const c of M.comuni) M.comuneById[c.id] = c;
  M.laghi = dMondo.laghi.map((l) => Object.assign({}, l, aMetri(l.lat, l.lon), { r: l.raggio_m * sc, livello: quotaY(l.quota), prof: l.profondita_m }));
  M.boschi = dMondo.boschi.map((b) => {
    const poly = b.poligono.map((q) => { const m = aMetri(q[0], q[1]); return [m.x, m.z]; });
    let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
    for (const q of poly) { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); z0 = Math.min(z0, q[1]); z1 = Math.max(z1, q[1]); }
    return { id: b.id, poly, x0, x1, z0, z1 };
  });
  const a = aMetri(dMondo.limiti_geo.lat_max, dMondo.limiti_geo.lon_min), b = aMetri(dMondo.limiti_geo.lat_min, dMondo.limiti_geo.lon_max);
  M.limiti = { x0: a.x, x1: b.x, z0: a.z, z1: b.z };

  // ---- altezza del terreno
  M.altezza = function (x, z) {
    let sw = 0, sy = 0;
    for (const c of M.comuni) {
      const d2 = (x - c.x) * (x - c.x) + (z - c.z) * (z - c.z);
      const w = 1 / (d2 + 900);
      sw += w; sy += w * c.y;
    }
    for (const c of M.quoteExtra) {
      const d2 = (x - c.x) * (x - c.x) + (z - c.z) * (z - c.z);
      const w = 1 / (d2 + 900);
      sw += w; sy += w * c.y;
    }
    let y = sy / sw;
    let piatto = 0, yp = 0;
    for (const c of M.comuni) {
      const d = Math.hypot(x - c.x, z - c.z);
      const f = 1 - liscia(c.raggio * 0.5, c.raggio * 1.5, d);
      if (f > piatto) { piatto = f; yp = c.y; }
    }
    y = lerp(y + rumore2(x / 85, z / 85) * R.rumore_quota_m + rumore2(x / 30, z / 30) * R.rumore_quota_m * 0.25, yp, piatto);
    for (const l of M.laghi) {
      const d = Math.hypot(x - l.x, z - l.z);
      if (d < l.r) y = l.livello - l.prof * (1 - (d / l.r) * (d / l.r)) - 0.3;
      else if (d < l.r * 1.6) y = Math.max(y, l.livello + 2.2 * (1 - liscia(l.r, l.r * 1.6, d)));
    }
    return y;
  };
  /** Pendenza (sen dell'angolo) nella direzione (fx, fz). */
  M.pendenza = function (x, z, fx, fz) {
    const e = 1.5;
    return (M.altezza(x + fx * e, z + fz * e) - M.altezza(x - fx * e, z - fz * e)) / (2 * e);
  };

  // ---- strade e grafo
  const G = new Grafo(); M.grafo = G;
  const risolvi = (p) => (Array.isArray(p) ? aMetri(p[0], p[1]) : { x: M.comuneById[p.rif].x, z: M.comuneById[p.rif].z });
  function aggiungiPolilinea(punti, tipo, extra, passo, inMetri) {
    let pts = inMetri ? punti : punti.map((p) => { const r = risolvi(p); return [r.x, r.z]; });
    if (passo) {
      const out = [pts[0]];
      for (let i = 0; i < pts.length - 1; i++) {
        const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
        const n = Math.max(1, Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / passo));
        for (let k = 1; k <= n; k++) out.push(k === n ? p2 : catmull(p0, p1, p2, p3, k / n));
      }
      pts = out;
    }
    let prec = G.nodo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) {
      const n = G.nodo(pts[i][0], pts[i][1]);
      G.arco(prec, n, tipo, larg[tipo], extra);
      prec = n;
    }
  }
  for (const s of dMondo.strade) aggiungiPolilinea(s.punti, s.tipo, { stretta: !!s.stretta, strada: s.id, nome: s.nome }, s.curve === false ? 0 : 40);

  // strade interne dei paesi (a croce, anello e vicoli), deterministiche
  for (const c of M.comuni) {
    const r = c.raggio, rot = c.rot, centro = [c.x, c.z];
    const P = (ang, rr) => [c.x + Math.sin(ang) * rr, c.z + Math.cos(ang) * rr];
    for (let k = 0; k < 4; k++) {
      const ang = rot + k * Math.PI / 2, tipo = k % 2 === 0 ? 'asfalto' : 'vicolo';
      aggiungiPolilinea([centro, P(ang, r * 0.55), P(ang, r * 0.95)], tipo, { paese: c.id, braccio: k }, 0, true);
    }
    const tipoAnello = c.grande ? 'asfalto' : 'vicolo';
    for (let k = 0; k < 8; k++) {
      const a0 = rot + k * Math.PI / 4, a1 = rot + (k + 1) * Math.PI / 4;
      aggiungiPolilinea([P(a0, r * 0.55), P(a1, r * 0.55)], tipoAnello, { paese: c.id, anello: true }, 0, true);
    }
    for (let k = 0; k < 4; k++) {
      const ang = rot + Math.PI / 4 + k * Math.PI / 2;
      aggiungiPolilinea([P(ang, r * 0.55), P(ang, r * 0.92)], 'vicolo', { paese: c.id }, 0, true);
    }
  }

  // collegamento di ogni paese alla strada principale più vicina (le strade vere passano vicino ai centri, non sopra)
  for (const c of M.comuni) {
    const centro = G.nodo(c.x, c.z);
    const migliori = new Map();   // una candidata per ogni strada vera che passa vicino
    for (const e of G.archi) {
      if (e.paese || e.collegamento || !e.strada) continue;
      const A = G.nodi[e.a], B = G.nodi[e.b];
      const sg = distSeg(c.x, c.z, A.x, A.z, B.x, B.z);
      const b0 = migliori.get(e.strada);
      if (!b0 || sg.d < b0.d) migliori.set(e.strada, { d: sg.d, e, x: sg.x, z: sg.z, t: sg.t });
    }
    for (const best of migliori.values()) {
      if (best.d > (dMondo.collegamento_paesi_m || 200)) continue;
      let nodo;
      if (best.d < 4) { nodo = best.t < 0.5 ? best.e.a : best.e.b; if (Math.hypot(G.nodi[nodo].x - c.x, G.nodi[nodo].z - c.z) > 12) nodo = G.dividi(best.e.id, best.x, best.z); }
      else if (best.t * best.e.len < 12) nodo = best.e.a; else if ((1 - best.t) * best.e.len < 12) nodo = best.e.b; else nodo = G.dividi(best.e.id, best.x, best.z);
      G.arco(centro, nodo, 'asfalto', larg.asfalto, { collegamento: true });
    }
  }

  // punti notevoli: agganciati alla strada più vicina (spezzando l'arco se serve)
  M.punti = {};
  for (const p of dMondo.punti) {
    const pos = aMetri(p.lat, p.lon);
    let best = null;
    for (const e of G.archi) {
      const A = G.nodi[e.a], B = G.nodi[e.b];
      const s = distSeg(pos.x, pos.z, A.x, A.z, B.x, B.z);
      if (!best || s.d < best.d) best = { d: s.d, e, x: s.x, z: s.z, t: s.t };
    }
    let nodo;
    const e = best.e;
    if (best.t * e.len < 10) nodo = e.a; else if ((1 - best.t) * e.len < 10) nodo = e.b; else nodo = G.dividi(e.id, best.x, best.z);
    const N = G.nodi[nodo];
    const inc = G.archi[G.adiacenza[nodo][0]];
    M.punti[p.id] = Object.assign({}, p, { x: N.x, z: N.z, x0: pos.x, z0: pos.z, nodo, psi: Math.atan2(inc.dx * (inc.a === nodo ? 1 : -1), inc.dz * (inc.a === nodo ? 1 : -1)) });
  }
  for (const e of G.archi) { e.stretta = !!e.stretta; }

  // ---- indice spaziale delle strade
  const indice = new Map();
  const chiave = (i, j) => i * 100000 + j;
  for (const e of G.archi) {
    const A = G.nodi[e.a], B = G.nodi[e.b];
    const m = e.larghezza / 2 + 1;
    const i0 = Math.floor((Math.min(A.x, B.x) - m) / CELLA), i1 = Math.floor((Math.max(A.x, B.x) + m) / CELLA);
    const j0 = Math.floor((Math.min(A.z, B.z) - m) / CELLA), j1 = Math.floor((Math.max(A.z, B.z) + m) / CELLA);
    for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
      const k = chiave(i, j);
      if (!indice.has(k)) indice.set(k, []);
      indice.get(k).push(e.id);
    }
  }
  M.archiVicini = function (x, z, raggio) {
    const i0 = Math.floor((x - raggio) / CELLA), i1 = Math.floor((x + raggio) / CELLA);
    const j0 = Math.floor((z - raggio) / CELLA), j1 = Math.floor((z + raggio) / CELLA);
    const out = [];
    for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
      const l = indice.get(chiave(i, j));
      if (l) for (const id of l) if (out.indexOf(id) < 0) out.push(id);
    }
    return out;
  };
  /** Strada più vicina entro maxd metri: {e, d, t, x, z} o null. */
  M.stradaVicina = function (x, z, maxd) {
    let best = null;
    for (const id of M.archiVicini(x, z, maxd)) {
      const e = G.archi[id], A = G.nodi[e.a], B = G.nodi[e.b];
      const s = distSeg(x, z, A.x, A.z, B.x, B.z);
      if (s.d <= maxd && (!best || s.d < best.d)) best = { e, d: s.d, t: s.t, x: s.x, z: s.z };
    }
    return best;
  };

  // ---- superficie
  const aLago = (x, z) => { for (const l of M.laghi) { const d = Math.hypot(x - l.x, z - l.z); if (d < l.r) return l; } return null; };
  M.lagoIn = aLago;
  M.inBosco = (x, z) => { for (const b of M.boschi) if (x >= b.x0 && x <= b.x1 && z >= b.z0 && z <= b.z1 && dentroPoligono(x, z, b.poly)) return b; return null; };
  const mappaTipo = { asfalto: 'asfalto', bianca: 'sterrato', vicolo: 'vicolo' };
  /** Superficie sotto un punto. Restituisce un oggetto riusato: {tipo, strada, d, profondita}. */
  const SUP = { tipo: 'erba', strada: null, d: 0, profondita: 0, lago: null };
  M.superficie = function (x, z) {
    const s = M.stradaVicina(x, z, 8);
    SUP.profondita = 0; SUP.lago = null; SUP.strada = null; SUP.d = s ? s.d : 99;
    if (s && s.d <= s.e.larghezza / 2 + 0.2) { SUP.tipo = mappaTipo[s.e.tipo]; SUP.strada = s.e; }
    else SUP.tipo = 'erba';
    const l = aLago(x, z);
    if (l && !SUP.strada) { SUP.lago = l; SUP.profondita = Math.max(0, l.livello - M.altezza(x, z) + 0.3 > 0 ? (l.livello - (l.livello - l.prof * (1 - (Math.hypot(x - l.x, z - l.z) / l.r) ** 2))) : 0); SUP.tipo = 'acqua'; }
    return SUP;
  };

  // ---- colore del terreno (sRGB 0..1)
  const pal = {}; for (const k of Object.keys(dMondo.palette)) if (typeof dMondo.palette[k] === 'string') pal[k] = esadecimale(dMondo.palette[k]);
  M.coloreTerreno = function (x, z, y) {
    let c;
    const l = aLago(x, z);
    if (l) c = pal.fondo_lago;
    else if (M.inBosco(x, z)) { const n = rumore2(x / 12, z / 12) * 0.5 + 0.5; c = pal.bosco.map((v, i) => lerp(v, pal.campo[i], 0.18 * n)); }
    else {
      const n = rumore2(x / 40, z / 40) * 0.5 + 0.5;
      c = pal.campo.map((v, i) => lerp(v, pal.campo2[i], n));
      for (const co of M.comuni) {
        const d = Math.hypot(x - co.x, z - co.z);
        if (d < co.raggio * 1.15) { const f = 1 - liscia(co.raggio * 0.5, co.raggio * 1.15, d); c = c.map((v, i) => lerp(v, pal.urbano[i], f * 0.7)); }
      }
    }
    const k = clamp((y || 0) / 160, 0, 1) * 0.12;
    return [c[0] + k, c[1] + k, c[2] + k];
  };

  // ---- ostacoli statici: case (rettangoli orientati) e alberi (cerchi)
  const rngM = creaRng(hash32('mondo'));
  M.case = []; M.alberi = [];
  const ostacoli = new Map();
  const aggOst = (tipo, idx, x, z, ext) => {
    const i0 = Math.floor((x - ext) / CELLA_OST), i1 = Math.floor((x + ext) / CELLA_OST);
    const j0 = Math.floor((z - ext) / CELLA_OST), j1 = Math.floor((z + ext) / CELLA_OST);
    for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) { const k = chiave(i, j); if (!ostacoli.has(k)) ostacoli.set(k, []); ostacoli.get(k).push([tipo, idx]); }
  };
  const lontanoDaStrade = (x, z, margine) => { const s = M.stradaVicina(x, z, 30); return !s || s.d > s.e.larghezza / 2 + margine; };

  for (const c of M.comuni) {
    const passo = R.case_passo_m, r = rngM;
    const ext = c.raggio * 1.15;
    for (let gx = -ext; gx <= ext; gx += passo) for (let gz = -ext; gz <= ext; gz += passo) {
      const x = c.x + gx + r.fra(-3, 3), z = c.z + gz + r.fra(-3, 3);
      const d = Math.hypot(x - c.x, z - c.z);
      if (d < 13 || d > ext * (0.8 + 0.2 * r())) continue;
      if (r() < 0.12) continue;
      const w = r.fra(7, 12), p = r.fra(7, 11);
      if (!lontanoDaStrade(x, z, 4.5 + Math.max(w, p) * 0.5)) continue;
      if (aLago(x, z)) continue;
      const s = M.stradaVicina(x, z, 30);
      const rot = s ? Math.atan2(s.e.dx, s.e.dz) : 0;
      const h = (d < c.raggio * 0.5 ? r.fra(7, 12) : r.fra(4.5, 8)) * (r() < 0.2 ? 1.3 : 1);
      const idx = M.case.length;
      M.case.push({ x, z, w, p, h, rot, y: M.altezza(x, z), cos: Math.cos(rot), sin: Math.sin(rot), colore: r.scegli(dMondo.palette.casa), tetto: r.scegli(dMondo.palette.tetto), comune: c.id, r: r() });
      aggOst('r', idx, x, z, Math.max(w, p));
    }
  }
  for (const b of M.boschi) {
    const passo = Math.sqrt(R.alberi_ogni_m2);
    for (let x = b.x0; x <= b.x1; x += passo) for (let z = b.z0; z <= b.z1; z += passo) {
      const xx = x + rngM.fra(-passo * 0.45, passo * 0.45), zz = z + rngM.fra(-passo * 0.45, passo * 0.45);
      if (!dentroPoligono(xx, zz, b.poly)) continue;
      if (!lontanoDaStrade(xx, zz, 3.2) || aLago(xx, zz)) continue;
      let vicino = false;
      for (const co of M.comuni) if (Math.hypot(xx - co.x, zz - co.z) < co.raggio * 0.9) { vicino = true; break; }
      if (vicino) continue;
      M.alberi.push({ x: xx, z: zz, y: M.altezza(xx, zz), s: rngM.fra(0.8, 1.5), r: 1.0, k: rngM() });
    }
  }
  // sottoinsieme uniforme: l'ordine casuale permette di usarne solo i primi N secondo la qualità
  M.alberi = creaRng(hash32('alberi')).mescola(M.alberi).slice(0, dRegole.qualita.max_alberi);
  M.case = M.case.slice(0, dRegole.qualita.max_case);
  M.alberi.forEach((t, i) => aggOst('c', i, t.x, t.z, 1.5));
  /** Chiama fn(tipo, oggetto) per gli ostacoli statici vicini a (x,z). */
  M.ostacoliVicini = function (x, z, fn) {
    const i = Math.floor(x / CELLA_OST), j = Math.floor(z / CELLA_OST);
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) {
      const l = ostacoli.get(chiave(i + a, j + b));
      if (l) for (const o of l) fn(o[0], o[0] === 'r' ? M.case[o[1]] : M.alberi[o[1]]);
    }
  };

  // ---- elementi di paese: dossi, strisce, semafori, fermate, candidati a seme
  M.dossi = []; M.strisce = []; M.fermate = []; M.segnali = []; M.controllori = []; M.candidati = { cantiere: [], doppiaFila: [] };
  const archiPaese = (c) => G.archi.filter((e) => e.paese === c.id);
  for (const c of M.comuni) {
    const rg = creaRng(hash32('paese' + c.id));
    const bracci = archiPaese(c).filter((e) => e.braccio !== undefined);
    // il primo tratto di ogni braccio parte dal centro: nodo centro
    const centro = G.nodo(c.x, c.z);
    const dalCentro = bracci.filter((e) => e.a === centro || e.b === centro);
    const fuori = bracci.filter((e) => e.a !== centro && e.b !== centro);
    const orient = (e, daNodo) => (e.a === daNodo ? { dx: e.dx, dz: e.dz, x: G.nodi[e.a].x, z: G.nodi[e.a].z } : { dx: -e.dx, dz: -e.dz, x: G.nodi[e.b].x, z: G.nodi[e.b].z });
    // dossi sui tratti esterni di due bracci
    for (const e of rg.mescola(fuori).slice(0, R.dossi_per_comune)) {
      const A = G.nodi[e.a], B = G.nodi[e.b];
      M.dossi.push({ x: (A.x + B.x) / 2, z: (A.z + B.z) / 2, dx: e.dx, dz: e.dz, larg: e.larghezza, arco: e.id, prec: 0 });
    }
    // strisce pedonali sul primo braccio asfaltato
    const asf = dalCentro.filter((e) => e.tipo === 'asfalto');
    if (asf.length) {
      const e = asf[0], o = orient(e, centro), t = e.len * 0.45;
      M.strisce.push({ x: o.x + o.dx * t, z: o.z + o.dz * t, dx: o.dx, dz: o.dz, larg: e.larghezza, arco: e.id, comune: c.id });
    }
    // fermata dell'autobus (paesi grandi)
    if (c.grande && asf.length > 1) {
      const e = asf[1], o = orient(e, centro), t = e.len * 0.78;
      M.fermate.push({ x: o.x + o.dx * t, z: o.z + o.dz * t, dx: o.dx, dz: o.dz, arco: e.id, t, comune: c.id });
    }
    // candidati per cantieri e doppia fila (scelti a seme dalla simulazione)
    for (const e of G.archi) if (e.paese === c.id && e.tipo === 'asfalto' && e.len > 26) { M.candidati.cantiere.push(e.id); M.candidati.doppiaFila.push(e.id); }
    // semaforo al centro: un segnale per ogni arco entrante, gruppi per asse
    if (c.semaforo) {
      const ctr = { nodo: centro, offset: rg.fra(0, 10), id: 'sem-' + c.id };
      M.controllori.push(ctr);
      for (const ei of G.adiacenza[centro]) {
        const e = G.archi[ei];
        if (e.len < 14) continue;
        const verso = e.b === centro ? 1 : -1;       // direzione di marcia verso il centro
        const dx = e.b === centro ? e.dx : -e.dx, dz = e.b === centro ? e.dz : -e.dz;
        const stop = Math.min(R.altezza_strada_m * 0 + dRegole.traffico.semaforo.distanza_stop_m, e.len * 0.4);
        M.segnali.push({ tipo: 'semaforo', ctr, arco: e.id, verso, dx, dz, x: c.x - dx * stop, z: c.z - dz * stop, t: e.b === centro ? e.len - stop : stop, gruppo: Math.abs(dx) > Math.abs(dz) ? 0 : 1, prec: 0 });
      }
    }
  }

  /** Stato di un semaforo ('verde' | 'giallo' | 'rosso') all'istante t. */
  const S = dRegole.traffico.semaforo;
  const fase = S.verde_s + S.giallo_s + S.tutto_rosso_s;
  M.statoSemaforo = function (seg, t) {
    const ciclo = fase * 2;
    const u = (t + seg.ctr.offset) % ciclo;
    const mio = seg.gruppo === 0 ? 0 : fase;
    const v = ((u - mio) % ciclo + ciclo) % ciclo;
    if (v < S.verde_s) return 'verde';
    if (v < S.verde_s + S.giallo_s) return 'giallo';
    return 'rosso';
  };

  /** Comune più vicino (per le frasi «vicino a …»). */
  M.comunePiuVicino = function (x, z) {
    let best = null, bd = Infinity;
    for (const c of M.comuni) { const d = Math.hypot(x - c.x, z - c.z); if (d < bd) { bd = d; best = c; } }
    return best;
  };
  M.coloreMappa = dSuper.colore_mappa; M.palette = dMondo.palette;
  return M;
}
