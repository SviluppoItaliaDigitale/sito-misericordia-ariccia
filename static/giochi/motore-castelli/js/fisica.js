// fisica.js: fisica arcade ma credibile del veicolo e misura del comfort di chi è a bordo.
// Tutti i numeri vengono dai dati del mezzo (mezzi.json), della superficie (superfici.json) e dalle regole (regole.json).
// Convenzione: direzione di marcia f = (sin psi, cos psi); sinistra l = (cos psi, -sin psi); psi cresce girando a sinistra.

import { clamp, lerp, rumore2 } from './util.js';

const G = 9.81;

export function creaVeicolo(mezzo, x, z, psi, y) {
  return {
    mezzo, x, z, psi, y: y || 0,
    vel: 0, latVel: 0, yawRate: 0, sterzo: 0, carico: 0, aBordo: false,
    accLong: 0, accLat: 0, scossone: 0, bump: 0,
    rischio: 0, rapportoRib: 0, ribaltato: false, sbandando: false, fermoAcqua: false, inAcqua: false,
    pitch: 0, roll: 0, ruota: 0, freno: 0, accelera: 0,
    sirena: false, frecce: 0, ultimoSicuro: { x, z, psi }, tFermo: 0
  };
}

/**
 * Un passo di fisica.
 * inp = {acc: -1..1, freno: 0..1, sterzo: -1..1 (+ = destra)}
 * amb = {mu, resistenza, rugosita, velFattore, pendenza, vento, profondita, assistita, assist, tempo}
 */
export function passoVeicolo(v, inp, dt, amb) {
  const m = v.mezzo;
  if (v.ribaltato) { v.vel *= Math.max(0, 1 - 4 * dt); v.latVel = 0; v.accLong = 0; v.accLat = 0; v.scossone = 0; v.freno = 0; v.accelera = 0; return; }
  const massa = m.massa_kg + v.carico * m.massa_carico_kg;
  const hcg = lerp(m.cg_altezza_m, m.cg_altezza_carico_m, v.carico);
  const mu = amb.mu * m.aderenza * (amb.assistita ? 1.1 : 1);
  const L = m.passo;
  const velPrima = v.vel;

  // ---- sterzo (la rapidità del volante è nei dati; con la guida assistita è più dolce)
  const rate = amb.assistita ? amb.assist.sterzo_rate : m.sterzo_rate;
  v.sterzo += clamp(inp.sterzo - v.sterzo, -rate * dt, rate * dt);

  // ---- spinta, freno, resistenze
  const vmax = m.vel_max_ms * amb.velFattore * (amb.assistita ? amb.assist.vel_fattore : 1);
  const trazione = m.trazione === 'integrale' ? 1 : 0.72;
  const Fmax = mu * massa * G * 0.7 * trazione;
  let acc = inp.acc, freno = inp.freno;
  let aSpinta = 0;
  if (acc > 0) {
    if (v.vel < vmax) aSpinta = Math.min((m.potenza_kw * 1000) / Math.max(Math.abs(v.vel), 2.5), Fmax) / massa * acc;
  } else if (acc < 0) {
    if (v.vel > 0.6) freno = Math.max(freno, -acc);
    else if (v.vel > -m.vel_retro_ms) aSpinta = -Math.min((m.potenza_kw * 400) / Math.max(Math.abs(v.vel), 2), Fmax) / massa * (-acc);
  }
  const segno = v.vel >= 0 ? 1 : -1;
  const aResist = m.resist_aria * v.vel * Math.abs(v.vel) + amb.resistenza * G * segno;
  const aPend = -G * amb.pendenza;
  let a = aSpinta - aResist + aPend;
  if (v.vel > vmax) a -= 3 * (v.vel - vmax) / Math.max(vmax, 1);   // oltre il tetto di velocità si rallenta da sé
  if (amb.profondita > 0.05) a -= segno * 5 * (amb.profondita / Math.max(m.guado_max_m, 0.1)) * Math.min(1, Math.abs(v.vel) / 2);
  let vnuova = v.vel + a * dt;
  if (acc === 0 && freno === 0 && Math.sign(vnuova) !== Math.sign(v.vel) && Math.abs(v.vel) < 0.5) vnuova = 0;
  if (freno > 0) {
    const dec = freno * Math.min(m.frenata_ms2 * (amb.assistita ? 1.05 : 1), mu * G) * dt;
    if (Math.abs(vnuova) <= dec) vnuova = 0; else vnuova -= Math.sign(vnuova) * dec;
  }
  v.vel = vnuova;
  v.freno = freno; v.accelera = Math.max(0, acc);

  // ---- acqua: oltre la profondità massima il mezzo si ferma
  v.inAcqua = amb.profondita > 0.05;
  v.fermoAcqua = amb.profondita > m.guado_max_m;
  if (v.fermoAcqua) v.vel *= Math.exp(-6 * dt);

  // ---- curva: sterzo ridotto con la velocità, limite di aderenza, scivolamento
  const vs = m.sterzo_vel_rif;
  const delta = v.sterzo * m.sterzo_max_rad / (1 + (v.vel / vs) * (v.vel / vs));
  let yaw = -(v.vel / L) * Math.tan(delta);
  const aLatMax = mu * G;
  const limite = amb.assistita ? Math.min(aLatMax, amb.assist.limite_acc_lat) : aLatMax;
  let aLat = v.vel * yaw;
  let sbanda = false;
  if (Math.abs(aLat) > limite && Math.abs(v.vel) > 0.5) {
    const eccesso = Math.abs(aLat) - limite;
    yaw = Math.sign(yaw) * limite / Math.abs(v.vel);
    if (!amb.assistita || limite >= aLatMax) {
      v.latVel += -Math.sign(aLat) * eccesso * 0.9 * dt;
      v.vel -= Math.sign(v.vel) * eccesso * 0.12 * dt;
      sbanda = true;
    }
    aLat = v.vel * yaw;
  }
  v.latVel *= Math.exp(-2.6 * dt);
  v.sbandando = sbanda || Math.abs(v.latVel) > 0.8;
  v.yawRate = yaw;

  // ---- ribaltamento: dipende da accelerazione laterale, altezza del baricentro e carico
  const aLatTot = Math.abs(aLat) + (amb.vento || 0) * 1.0 + v.bump * 0.12;
  const rapporto = aLatTot / (G * (m.carreggiata_m / 2) / hcg);
  v.rapportoRib = rapporto;
  const rb = m.ribaltamento;
  if (rapporto > rb.soglia && Math.abs(v.vel) > 3) v.rischio += (rapporto - rb.soglia) * rb.guadagno * dt;
  else v.rischio = Math.max(0, v.rischio - rb.recupero * 0.4 * dt);
  if (v.rischio >= 1) v.ribaltato = true;

  // ---- spostamento
  const fx = Math.sin(v.psi), fz = Math.cos(v.psi), lx = Math.cos(v.psi), lz = -Math.sin(v.psi);
  v.x += (fx * v.vel + lx * v.latVel) * dt;
  v.z += (fz * v.vel + lz * v.latVel) * dt;
  v.psi += yaw * dt;
  v.ruota += v.vel * dt / 0.4;

  // ---- misure per comfort e immagine (filtrate)
  const aLongIstantanea = (v.vel - velPrima) / dt;
  const k = 1 - Math.exp(-dt / 0.18);
  v.accLong += (aLongIstantanea - v.accLong) * k;
  v.accLat += (aLat - v.accLat) * k;
  const rug = amb.rugosita * (Math.min(Math.abs(v.vel), 22) / 10) * 2.2 * (0.4 + 0.6 * Math.abs(rumore2(amb.tempo * 5, 11))) * m.scossone_fattore;
  v.bump = Math.max(0, v.bump - 25 * dt);
  v.scossone = Math.max(rug, v.bump);
  v.pitch += (clamp(-v.accLong * 0.012 - Math.atan(amb.pendenza), -0.15, 0.15) - v.pitch) * Math.min(1, dt * 6);
  v.roll += (clamp(-v.accLat * 0.01 * (hcg / 1.1), -0.18, 0.18) - v.roll) * Math.min(1, dt * 6);
  v.tFermo = Math.abs(v.vel) < 0.3 ? v.tFermo + dt : 0;
}

/** Comfort di chi è a bordo: un indicatore neutro 0..100 (0 = tranquillo) che sale con accelerazioni e scossoni. */
export function creaComfort() { return { disagio: 0, totale: 0, picco: 0, interrotto: false }; }

export function aggiornaComfort(c, v, dt, R, attivo) {
  if (!attivo) { c.disagio = Math.max(0, c.disagio - (100 / R.recupero_s) * dt); return; }
  const ecc = Math.max(0, (Math.abs(v.accLong) - R.acc_long_soglia) / R.acc_long_soglia)
    + Math.max(0, (Math.abs(v.accLat) - R.acc_lat_soglia) / R.acc_lat_soglia)
    + Math.max(0, (v.scossone - R.scossone_soglia) / R.scossone_soglia);
  if (ecc > 0) { const d = ecc * R.guadagno * dt; c.disagio += d; c.totale += d; }
  else c.disagio = Math.max(0, c.disagio - (100 / R.recupero_s) * dt);
  c.disagio = Math.min(c.disagio, 120);
  c.picco = Math.max(c.picco, c.disagio);
  if (c.disagio >= R.interrompe_a) c.interrotto = true;
}

export function etichettaComfort(c, R) {
  for (const l of R.livelli) if (c.disagio < l.fino_a) return l.etichetta;
  return R.livelli[R.livelli.length - 1].etichetta;
}
