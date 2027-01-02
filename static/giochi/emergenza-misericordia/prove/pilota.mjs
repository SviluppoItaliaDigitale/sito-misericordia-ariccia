// pilota.mjs: guidatore automatico prudente per le prove (Node e browser). Segue la linea del navigatore tenendo la destra, rallenta prima
// delle curve, si ferma a rossi, pedoni e veicoli, aggira le auto in doppia fila e si ferma alla destinazione. Non fa parte del gioco.
import { segnaleDavanti } from '../../motore-castelli/js/guida.js';

export function creaPilota(sim) {
  const st = { fermo: 0, retro: 0, giri: 0, lato: 1, attesa: 0, spinge: 0 };
  const ang = (a) => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };
  return function (dt, opz) {
    const v = sim.v, N = sim.nav, P = N.punti, o = sim.obiettivi[sim.iObj]; opz = opz || {};
    if (!o || P.length < 2) return { acc: 0, freno: 1, sterzo: 0 };
    const fx = Math.sin(v.psi), fz = Math.cos(v.psi), vel = Math.abs(v.vel);
    // punto proiettato sul percorso (dal tratto in cui il navigatore dice che siamo)
    let bi = N.tratto || 0, bt = 0, bd = 1e9;
    for (let i = bi; i < Math.min(P.length - 1, (N.tratto || 0) + 4); i++) { const dx = P[i + 1][0] - P[i][0], dz = P[i + 1][1] - P[i][1], l2 = dx * dx + dz * dz || 1, t = Math.max(0, Math.min(1, ((v.x - P[i][0]) * dx + (v.z - P[i][1]) * dz) / l2)), d = Math.hypot(v.x - P[i][0] - dx * t, v.z - P[i][1] - dz * t); if (d < bd - 0.01) { bd = d; bi = i; bt = t; } }
    const punto = (m) => { let i = bi, r = m + bt * Math.hypot(P[bi + 1][0] - P[bi][0], P[bi + 1][1] - P[bi][1]); for (; i + 1 < P.length; i++) { const dx = P[i + 1][0] - P[i][0], dz = P[i + 1][1] - P[i][1], l = Math.hypot(dx, dz); if (l < 0.01) continue; if (r <= l || i + 2 >= P.length) { const t = Math.min(1, r / l); return [P[i][0] + dx * t, P[i][1] + dz * t, dx / l, dz / l]; } r -= l; } return [P[P.length - 1][0], P[P.length - 1][1], fx, fz]; };
    // velocità: curva più stretta nei prossimi metri, arrivo, segnali, pedoni, veicoli
    let vt = 12; const q0 = punto(1);
    for (const m of [8, 14, 20, 28, 36]) { const q = punto(m), c = Math.abs(ang(Math.atan2(q[2], q[3]) - Math.atan2(q0[2], q0[3]))); if (c > 0.35) vt = Math.min(vt, Math.sqrt((c > 1 ? 9 : 25) + 5 * Math.max(0, m - 8))); }
    const dArr = Math.hypot(v.x - o.punto.x, v.z - o.punto.z); if (dArr < o.raggio - 4) return { acc: 0, freno: 0.7, sterzo: 0 }; vt = Math.min(vt, 3 + Math.max(0, dArr - o.raggio) * 0.25);
    const fermaA = (d) => { vt = Math.min(vt, d < 2.5 ? 0 : Math.sqrt(2 * 2.2 * (d - 2.5))); };
    const sg = segnaleDavanti(sim, 40); if (sg && sg.stato !== 'verde') { if (opz.passa && opz.passa(sg)) vt = Math.min(vt, 3); else fermaA(sg.d); }
    for (const p of sim.traffico.pedoni) { if (p.stato !== 'attraversa') continue; const rx = p.zebra.x - v.x, rz = p.zebra.z - v.z, d = rx * fx + rz * fz; if (d > -1 && d < 30 && Math.abs(rx * fz - rz * fx) < 6) fermaA(d - 6); }
    let corsia = 1.7, traffico = false;
    for (const a of sim.traffico.agenti) {
      const rx = a.x - v.x, rz = a.z - v.z, d = rx * fx + rz * fz, l = -(rx * fz - rz * fx);           // l > 0: a destra
      if (d < -4 || d > 32) continue;
      if (a.statico || a.fermo) { if (Math.abs(a.dx * fx + a.dz * fz) > 0.6 && l > -3.2 && l < 5.5) { corsia = -1.6; vt = Math.min(vt, 4); } continue; }
      if (Math.abs(l) < 1.9 && d > 2 && d < 22) { const stesso = a.dx * fx + a.dz * fz > 0.3; if (st.spinge > 0) vt = Math.min(vt, 2.5); else if (d - 7 + (stesso ? a.vel : 0) < 12) { traffico = true; } if (st.spinge <= 0) fermaA(d - 7 + (stesso ? a.vel : 0)); }
    }
    for (const c of sim.traffico.cantieri) { const e = sim.mondo.grafo.archi[c.arco], A = sim.mondo.grafo.nodi[e.a], cx = A.x + e.dx * c.tm, cz = A.z + e.dz * c.tm; if (Math.hypot(cx - v.x, cz - v.z) < c.mezza + 16 && e.dx * fx + e.dz * fz > 0.3) corsia = -1.7; }
    // punto da inseguire, spostato sulla corsia
    const ahead = 5 + vel * 0.6, q = punto(ahead), tx = q[0] - q[3] * corsia, tz = q[1] + q[2] * corsia, a = ang(Math.atan2(tx - v.x, tz - v.z) - v.psi);
    if (Math.abs(a) > 0.5) vt = Math.min(vt, 3.5);
    // in coda da troppo: si passa piano dietro o accanto agli altri
    st.spinge -= dt; st.attesa = traffico && vel < 0.5 ? st.attesa + dt : 0; if (st.attesa > 5) { st.spinge = 5; st.attesa = 0; }
    // fermo senza motivo: una breve retromarcia
    if (vel < 0.3 && vt > 1) st.fermo += dt; else st.fermo = Math.max(0, st.fermo - dt * 2);
    if (st.fermo > 3) { st.retro = 2.2; st.fermo = 0; st.giri++; st.lato = a > 0 ? 1 : -1; }
    if (Math.abs(a) > 2 && st.retro <= 0 && vel < 1) { st.retro = 1.6; st.lato = a > 0 ? 1 : -1; }
    if (st.retro > 0) { st.retro -= dt; return { acc: -1, freno: 0, sterzo: st.lato }; }
    return { acc: v.vel < vt - 0.2 ? Math.min(1, 0.35 + (vt - v.vel) * 0.3) : 0, freno: v.vel > vt + 0.4 ? Math.min(0.55, 0.15 + (v.vel - vt) * 0.15) : vt === 0 ? 0.6 : 0, sterzo: -Math.max(-1, Math.min(1, a * 1.8)) };
  };
}
