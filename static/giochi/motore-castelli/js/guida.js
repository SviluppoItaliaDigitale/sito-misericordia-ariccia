// guida.js: aiuto alla guida delle modalità che lo chiedono (regole.json, sezione «guida»): percorso dal punto in cui ci si trova,
// prossima svolta, semaforo e pedoni davanti, incrocio libero, che cosa fare adesso. Solo calcoli: nessun disegno, nessun DOM, nessun testo
// (le frasi stanno nel testi.json della modalità, sezione «guida»). Senza regole.guida il motore non usa questo file.

import { clamp, diffAng, dist } from './util.js';

const GRADI = Math.PI / 180;

/** Percorso dalla posizione del mezzo: parte dalla strada su cui si trova, preferisce andare avanti e non attraversa una strada chiusa. */
export function percorsoGuida(sim, ammesso) {
  const M = sim.mondo, G = M.grafo, v = sim.v, o = sim.obiettivi[sim.iObj], R = sim.R.guida;
  const s = M.stradaVicina(v.x, v.z, 60); if (!s) return null;
  const fx = Math.sin(v.psi), fz = Math.cos(v.psi), meta = o.punto.nodo;
  let best = null;
  for (const n of [s.e.a, s.e.b]) {
    const N = G.nodi[n], d = dist(s.x, s.z, N.x, N.z);
    // strada chiusa a metà: dalla parte opposta della barriera non si passa
    if (s.e.chiuso && d > s.e.len / 2) continue;
    const pc = G.percorso([{ nodo: n, costo: d }], meta, { ammesso: (e) => e !== s.e && ammesso(e) });
    if (!pc) continue;
    const dietro = d > 3 && (N.x - s.x) * fx + (N.z - s.z) * fz < 0, costo = pc.costo + (dietro ? R.inversione_m : 0);
    if (!best || costo < best.costo) best = { costo, nodi: pc.nodi, lunghezza: pc.lunghezza + d, punti: pc.punti };
  }
  if (!best) return null;
  return { nodi: [-1].concat(best.nodi), lunghezza: best.lunghezza, punti: [[s.x, s.z]].concat(best.punti) };
}

/** Punto a `m` metri dal vertice i lungo il percorso (m negativo = indietro). */
function lungo(P, i, m) {
  const passo = m < 0 ? -1 : 1; let r = Math.abs(m);
  while (P[i + passo]) {
    const d = dist(P[i][0], P[i][1], P[i + passo][0], P[i + passo][1]);
    if (d >= r && d > 0) { const t = r / d; return [P[i][0] + (P[i + passo][0] - P[i][0]) * t, P[i][1] + (P[i + passo][1] - P[i][1]) * t]; }
    r -= d; i += passo;
  }
  return P[i];
}

/** Il mezzo guarda nel verso opposto al percorso? */
export function controVerso(sim) {
  const N = sim.nav, P = N.punti;
  for (let i = N.tratto || 0; i + 1 < P.length; i++) {
    const dx = P[i + 1][0] - P[i][0], dz = P[i + 1][1] - P[i][1];
    if (Math.hypot(dx, dz) < 1) continue;
    return Math.abs(diffAng(Math.atan2(dx, dz), sim.v.psi)) > 115 * GRADI;
  }
  return false;
}

/** Il mezzo è nel punto della tappa? (può esserci anche quando la strada da fare sarebbe ancora lunga) */
export const arrivato = (sim) => { const o = sim.obiettivi[sim.iObj]; return !!o && dist(sim.v.x, sim.v.z, o.punto.x, o.punto.z) <= o.raggio; };

/** Prossima manovra: {verso: 'destra' | 'sinistra' | 'dritto' | 'inversione', dist}. «dritto» con dist = metri fino all'arrivo. */
export function prossimaSvolta(sim) {
  const N = sim.nav, P = N.punti, G = sim.mondo.grafo;
  if (P.length < 2) return { verso: 'dritto', dist: N.dist || 0 };
  if (controVerso(sim)) return { verso: 'inversione', dist: 0 };
  let d = -(N.fatto || 0);
  for (let i = N.tratto || 0; i + 2 < P.length; i++) {
    d += dist(P[i][0], P[i][1], P[i + 1][0], P[i + 1][1]);
    const nodo = N.nodi[i + 1]; if (nodo < 0 || d < 0) continue;
    const strade = G.adiacenza[nodo]; if (strade.length < 3) continue;   // una curva senza incrocio si segue e basta
    const V = P[i + 1], A = lungo(P, i + 1, -12), B = lungo(P, i + 1, 12);
    const entra = Math.atan2(V[0] - A[0], V[1] - A[1]), ang = diffAng(Math.atan2(B[0] - V[0], B[1] - V[1]), entra);
    let gira = Math.abs(ang) > 35 * GRADI;
    if (!gira && Math.abs(ang) > 15 * GRADI) {                            // bivio: un'altra strada continua più dritta di quella da prendere
      for (const ei of strade) {
        const e = G.archi[ei], k = e.a === nodo ? 1 : -1, n2 = G.altroCapo(e, nodo);
        if (n2 === N.nodi[i] || n2 === N.nodi[i + 2]) continue;
        if (Math.abs(diffAng(Math.atan2(e.dx * k, e.dz * k), entra)) < Math.abs(ang) - 8 * GRADI) gira = true;
      }
    }
    if (gira) return { verso: ang > 0 ? 'sinistra' : 'destra', dist: Math.max(0, d) };   // psi cresce girando a sinistra
  }
  return { verso: 'dritto', dist: N.dist };
}

/**
 * A ogni incrocio con semaforo vale solo il segnale del braccio da cui si arriva: i bracci sono vicini (anche 14 gradi) e con le sole distanze si
 * leggerebbe anche il rosso di quello accanto. Conta quanto si è lontani dall'asse del braccio e quanto il mezzo è voltato rispetto a esso; da 25 m
 * dal centro in poi la scelta resta ferma, così una sterzata sulla linea non fa cambiare semaforo.
 */
export function aggiornaBracci(sim) {
  const v = sim.v, T = sim.traffico, B = T.bracci || (T.bracci = {}), fx = Math.sin(v.psi), fz = Math.cos(v.psi);
  for (const c of sim.mondo.controllori) {
    const n = sim.mondo.grafo.nodi[c.nodo], rx = v.x - n.x, rz = v.z - n.z, d = Math.hypot(rx, rz), prima = B[c.id];
    if (d > 60) { B[c.id] = null; continue; }
    if (d < 7) continue;
    const lato = (s) => Math.abs(rx * s.dz - rz * s.dx), davanti = (s) => -(rx * s.dx + rz * s.dz);
    if (prima && d < 25 && davanti(prima) > 0 && lato(prima) < 6) continue;
    let best = null, bp = Infinity;
    for (const s of sim.mondo.segnali) {
      if (s.ctr !== c || davanti(s) < d * 0.6) continue;
      const p = lato(s) + 20 * Math.abs(fx * s.dz - fz * s.dx);
      if (p < bp) { bp = p; best = s; }
    }
    B[c.id] = best;
  }
}
/** Il segnale riguarda il mezzo? (i semafori di cantiere sempre, quelli di un incrocio solo se sono del braccio da cui si arriva) */
export const segnaleMio = (sim, s) => !s.ctr || (sim.traffico.bracci || {})[s.ctr.id] === s;

/** Semaforo (o semaforo di cantiere) che regola la corsia davanti al mezzo, entro `max` metri: {s, d, stato}. */
export function segnaleDavanti(sim, max) {
  const v = sim.v, fx = Math.sin(v.psi), fz = Math.cos(v.psi); let best = null;
  for (const s of sim.mondo.segnali.concat(sim.traffico.segnaliDin)) {
    if (!segnaleMio(sim, s)) continue;
    const d = (s.x - v.x) * s.dx + (s.z - v.z) * s.dz;
    if (d < 0 || d > max || fx * s.dx + fz * s.dz < 0.5 || Math.abs((v.x - s.x) * s.dz - (v.z - s.z) * s.dx) > 6) continue;
    if (!best || d < best.d) best = { s, d, stato: sim.traffico.statoSegnale(s) };
  }
  return best;
}

/** Qualcuno attraversa sulle strisce davanti al mezzo? */
export function pedoniDavanti(sim, max) {
  const v = sim.v, fx = Math.sin(v.psi), fz = Math.cos(v.psi);
  return sim.traffico.pedoni.some((p) => {
    if (p.stato !== 'attraversa') return false;
    const rx = p.zebra.x - v.x, rz = p.zebra.z - v.z, d = rx * fx + rz * fz;
    return d > 0 && d < max && Math.abs(rx * fz - rz * fx) < 6;
  });
}

/** Il veicolo ingombra l'incrocio? Conta solo dove sta la sua carrozzeria, qualunque sia la velocità o il verso; chi aspetta prima della propria linea no. */
function ingombra(sim, ctr, a) {
  const c = sim.mondo.grafo.nodi[ctr.nodo], rx = a.x - c.x, rz = a.z - c.z, mezza = (a.lung || 4) / 2; let raggio = 0, suo = null, bp = Infinity;
  for (const q of sim.mondo.segnali) {
    if (q.ctr !== ctr) continue;
    const linea = (c.x - q.x) * q.dx + (c.z - q.z) * q.dz, lato = Math.abs(rx * q.dz - rz * q.dx), p = lato + 20 * Math.abs(a.dx * q.dz - a.dz * q.dx);
    raggio = Math.max(raggio, linea);
    // il braccio del veicolo è uno solo, quello su cui sta e verso cui è voltato: i bracci vicini hanno linee a distanze diverse
    if (a.dx * q.dx + a.dz * q.dz > 0.7 && lato < 4 && p < bp) { bp = p; suo = { davanti: -(rx * q.dx + rz * q.dz), linea }; }
  }
  if (suo && suo.davanti - mezza >= suo.linea - 0.4) return false;
  const t = clamp(-(rx * a.dx + rz * a.dz), -mezza, mezza);   // punto della carrozzeria più vicino al centro
  return Math.hypot(rx + a.dx * t, rz + a.dz * t) < raggio;
}

/**
 * L'incrocio del semaforo è libero? Falso se un veicolo lo ingombra (anche fermo, lento o nel nostro stesso verso), se uno di traverso lo sta
 * attraversando o sta per entrarci, se una persona attraversa.
 */
export function incrocioLibero(sim, s) {
  if (!s.ctr) return true;
  const c = sim.mondo.grafo.nodi[s.ctr.nodo], R = sim.R.guida;
  for (const a of sim.traffico.agenti) {
    if (ingombra(sim, s.ctr, a)) return false;
    if (a.fermo || a.vel < 0.8 || a.dx * s.dx + a.dz * s.dz > 0.7) continue;
    const rx = c.x - a.x, rz = c.z - a.z, d = Math.hypot(rx, rz);
    if (d < R.incrocio_raggio_m) { if (d < 4 || rx * a.dx + rz * a.dz > 0) return false; }
    else if (d < 30 && (rx * a.dx + rz * a.dz) / d > 0.7 && (d - R.incrocio_raggio_m) / a.vel < R.incrocio_arrivo_s) return false;
  }
  return !sim.traffico.pedoni.some((p) => p.stato === 'attraversa' && dist(p.x, p.z, c.x, c.z) < R.incrocio_raggio_m + 4);
}

/**
 * Esito del passaggio sulla linea di un semaforo rosso. Regola di gioco dichiarata, dall'art. 177 commi 1 e 2 del Codice della strada:
 * si passa solo in servizio urgente, con sirena e lampeggianti accesi insieme, piano e con l'incrocio libero. Al semaforo di cantiere ci si ferma sempre.
 */
export function esitoRosso(sim, s) {
  if (s.tipo === 'cantiere') return 'rosso_cantiere';
  if (!sim.urgenteConsentito) return 'rosso_senza_urgenza';
  if (!sim.emergenza()) return 'rosso_senza_dispositivi';
  if (Math.abs(sim.v.vel) > sim.R.emergenza.vel_incrocio_ms) return 'rosso_veloce';
  return incrocioLibero(sim, s) ? 'rosso_consentito' : 'rosso_occupato';
}

/** Che cosa fare adesso: {chiave, dati}. La chiave indica la frase in testi.json (guida.adesso); in ordine, prima la sicurezza e poi la tappa. */
export function adesso(sim) {
  const v = sim.v, o = sim.obiettivi[sim.iObj], R = sim.R.guida, vel = Math.abs(v.vel);
  if (!o) return { chiave: 'fine' };
  if (sim.inCorso) return { chiave: sim.inCorso.attesa ? 'scegli' : 'in_corso' };
  const d = dist(v.x, v.z, o.punto.x, o.punto.z);
  if (arrivato(sim)) return vel < 1 ? { chiave: 'azione', dati: { azione: o.azione } } : { chiave: 'fermati' };
  if (pedoniDavanti(sim, R.pedoni_avviso_m)) return { chiave: 'pedoni' };
  const sg = segnaleDavanti(sim, R.semaforo_avviso_m);
  if (sg && sg.stato === 'rosso') {
    if (sg.s.tipo === 'cantiere') return { chiave: 'rosso_cantiere' };
    if (!sim.urgenteConsentito) return { chiave: 'rosso_fermati' };
    if (!sim.emergenza()) return { chiave: 'rosso_dispositivi' };
    if (!incrocioLibero(sim, sg.s)) return { chiave: 'rosso_occupato' };
    return { chiave: vel > sim.R.emergenza.vel_incrocio_ms ? 'rosso_rallenta' : 'rosso_piano' };
  }
  if (sg && sg.stato === 'giallo' && sg.d > 8 && !sim.emergenza()) return { chiave: 'giallo' };
  const vicino = Math.min(sim.nav.dist || d, d * 1.6);
  if (vicino < R.arrivo_avviso_m) return { chiave: vel > R.arrivo_vel_ms ? 'rallenta' : 'avvicinati' };
  const attesa = sim.radio.ricevuti.filter((m) => sim.radio.risposte[m] === undefined).pop();
  if (attesa) return { chiave: 'radio', dati: { risposta: sim.miss.messaggi[attesa].attesa } };
  if (controVerso(sim) && sim.nav.fuori === 0) return { chiave: 'inversione' };
  if (sim.nav.fuori > 0) return { chiave: 'fuori_percorso' };
  if (sim.tipoSup === 'erba') return { chiave: 'torna_strada' };
  if (sim.urgenteConsentito && !sim.emergenza()) return { chiave: 'accendi' };
  const t = prossimaSvolta(sim);
  if ((t.verso === 'destra' || t.verso === 'sinistra') && t.dist < R.svolta_avviso_m) return { chiave: 'svolta_' + t.verso };
  return { chiave: o.azione === 'rientro' ? 'segui_rientro' : sim.urgenteConsentito ? 'segui_urgente' : 'segui' };
}

/** Di quanto avvicinare la camera al mezzo perché non finisca dentro una casa (1 = niente da correggere). */
export function cameraLibera(M, x0, z0, x1, z1, y) {
  let k = 1;
  for (const t of [0.55, 0.7, 0.85, 1]) {
    const x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t; let dentro = false;
    M.ostacoliVicini(x, z, (tipo, o) => {
      if (tipo === 'c' || y > o.y + o.h + 2.5) return;
      const dx = x - o.x, dz = z - o.z;
      if (Math.abs(dx * o.cos - dz * o.sin) < o.w / 2 + 0.6 && Math.abs(dx * o.sin + dz * o.cos) < o.p / 2 + 0.6) dentro = true;
    });
    if (dentro) { k = clamp(t - 0.15, 0.4, 1); break; }
  }
  return k;
}
