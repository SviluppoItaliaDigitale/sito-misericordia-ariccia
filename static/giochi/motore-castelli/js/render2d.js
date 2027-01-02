// render2d.js: vista dall'alto su canvas 2D. Serve come versione completa quando manca WebGL e come minimappa/mappa grande.
// Compatibile con browser datati: nessuna sintassi recente nel disegno, nessuna dipendenza.

export function creaRender2d(canvas, sim, opz) {
  const ctx = canvas.getContext('2d'), M = sim.mondo, cm = M.coloreMappa, pal = M.palette, GUIDA = sim.R.guida || null;
  let ingrandimento = opz.ingrandimento || 0, luci = false, ridotto = !!opz.ridotto;
  let scala = opz.scala || 3, orientaAvanti = opz.orientaAvanti !== false, w = 1, h = 1, intera = false;
  const P = (x, z, c) => ({ x: (x - c.x) * scala, y: (z - c.z) * scala });
  function ridimensiona() {
    if (canvas.isConnected && !canvas.clientWidth) return;   // nascosto: le misure di prima restano, altrimenti crescerebbero a ogni chiamata
    const r = window.devicePixelRatio > 1 ? Math.min(window.devicePixelRatio, GUIDA ? 2.5 : 1.5) : 1;
    w = canvas.clientWidth || canvas.width; h = canvas.clientHeight || canvas.height;
    canvas.width = Math.round(w * r); canvas.height = Math.round(h * r); ctx.setTransform(r, 0, 0, r, 0, 0);
  }
  const rect = (x, y, l, a, ang, col) => { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.fillStyle = col; ctx.fillRect(-l / 2, -a / 2, l, a); ctx.restore(); };

  // mappa grande della guida: con ingrandimento 1 inquadra tutto il percorso che resta; oltre, si centra sul mezzo
  const riquadro = (v) => {
    const P0 = daQui(sim.nav).concat([[v.x, v.z]]), o = sim.obiettivi[sim.iObj]; if (o) P0.push([o.punto.x, o.punto.z]);
    const xs = P0.map((p) => p[0]), zs = P0.map((p) => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), z0 = Math.min(...zs), z1 = Math.max(...zs);
    return { x: (x0 + x1) / 2, z: (z0 + z1) / 2, l: Math.max(300, (x1 - x0) * 1.25), a: Math.max(300, (z1 - z0) * 1.25) };
  };
  // mappa ingrandita: senza uscire dai bordi del mondo
  const mezzoMappa = (v, L) => {
    const mx = w / 2 / scala, mz = h / 2 / scala, tieni = (x, a, b, m) => (b - a < 2 * m ? (a + b) / 2 : Math.max(a + m, Math.min(b - m, x)));
    return { x: tieni(v.x, L.x0, L.x1, mx), z: tieni(v.z, L.z0, L.z1, mz) };
  };
  function disegna() {
    const v = sim.v, L = M.limiti;
    let c = { x: v.x, z: v.z }, rot = orientaAvanti ? Math.PI + v.psi : 0, sc = scala;
    if (intera) { c = { x: (L.x0 + L.x1) / 2, z: (L.z0 + L.z1) / 2 }; scala = Math.min(w / (L.x1 - L.x0), h / (L.z1 - L.z0)) * 0.95; rot = Math.PI; sc = scala; if (ingrandimento >= 1 && GUIDA) { const q = riquadro(v); scala = Math.max(scala, Math.min(w / q.l, h / q.a)) * ingrandimento; c = ingrandimento > 1 ? mezzoMappa(v, L) : q; } }
    ctx.fillStyle = pal.campo; ctx.fillRect(0, 0, w, h);
    ctx.save(); ctx.translate(w / 2, h * (opz.basso && orientaAvanti ? opz.basso : 0.5)); ctx.rotate(intera ? 0 : rot); if (intera) ctx.scale(1, 1);
    // con la rotazione di PI + psi: l'avanti del mezzo punta verso l'alto dello schermo
    const raggio = Math.hypot(w, h) * (opz.basso || 0.5) / scala + 20;
    const vis = (x, z) => Math.abs(x - c.x) < raggio && Math.abs(z - c.z) < raggio || intera;
    ctx.fillStyle = pal.bosco; ctx.globalAlpha = 0.55;
    for (const b of M.boschi) { ctx.beginPath(); b.poly.forEach((p, i) => { const q = P(p[0], p[1], c); if (i) ctx.lineTo(q.x, q.y); else ctx.moveTo(q.x, q.y); }); ctx.closePath(); ctx.fill(); }
    ctx.globalAlpha = 1;
    ctx.fillStyle = pal.fondo_lago;
    for (const l of M.laghi) { const q = P(l.x, l.z, c); ctx.beginPath(); ctx.arc(q.x, q.y, l.r * scala, 0, 6.2832); ctx.fill(); }
    for (const co of M.comuni) { const q = P(co.x, co.z, c); ctx.fillStyle = pal.urbano; ctx.globalAlpha = 0.6; ctx.beginPath(); ctx.arc(q.x, q.y, co.raggio * scala, 0, 6.2832); ctx.fill(); ctx.globalAlpha = 1; }
    if (!intera) { ctx.fillStyle = '#b9a58a'; for (const hh of M.case) if (vis(hh.x, hh.z)) { const q = P(hh.x, hh.z, c); rect(q.x, q.y, hh.w * scala, hh.p * scala, -hh.rot, '#c9b79a'); } }
    ctx.lineCap = 'round';
    for (const e of M.grafo.archi) {
      const A = M.grafo.nodi[e.a], B = M.grafo.nodi[e.b];
      if (!vis(A.x, A.z) && !vis(B.x, B.z)) continue;
      const a = P(A.x, A.z, c), b = P(B.x, B.z, c);
      ctx.strokeStyle = cm[e.tipo] || '#555'; ctx.lineWidth = Math.max(intera ? 1 : 2, e.larghezza * scala);
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    }
    // percorso del navigatore
    const N = GUIDA ? daQui(sim.nav) : sim.nav.punti;
    if (GUIDA && N.length) { ctx.strokeStyle = '#ffffff'; ctx.lineJoin = 'round'; ctx.lineWidth = Math.max(intera ? 7 : 5, 3.6 * scala); ctx.beginPath(); N.forEach((p, i) => { const q = P(p[0], p[1], c); if (i) ctx.lineTo(q.x, q.y); else ctx.moveTo(q.x, q.y); }); ctx.stroke(); }
    if (N.length) { ctx.strokeStyle = '#1c7bd6'; ctx.lineWidth = Math.max(GUIDA ? (intera ? 4 : 3) : 2, 2.5 * scala); ctx.globalAlpha = GUIDA ? 1 : 0.85; ctx.beginPath(); N.forEach((p, i) => { const q = P(p[0], p[1], c); if (i) ctx.lineTo(q.x, q.y); else ctx.moveTo(q.x, q.y); }); ctx.stroke(); ctx.globalAlpha = 1; }
    for (const b of sim.traffico.barriere) { const q = P(b.x, b.z, c); ctx.fillStyle = '#d03030'; ctx.beginPath(); ctx.arc(q.x, q.y, Math.max(3, 3 * scala), 0, 6.2832); ctx.fill(); }
    if (!intera) {
      for (const [s] of []) void s;
      for (const a of sim.traffico.agenti) { if (!vis(a.x, a.z)) continue; const q = P(a.x, a.z, c); rect(q.x, q.y, a.larg * scala, a.lung * scala, -a.psi, a.sirena ? '#f5d90a' : a.colore); }
      for (const p of sim.traffico.pedoni) { const q = P(p.x, p.z, c); ctx.fillStyle = '#222'; ctx.beginPath(); ctx.arc(q.x, q.y, Math.max(1.5, 0.5 * scala), 0, 6.2832); ctx.fill(); }
    }
    if (GUIDA && !intera) for (const s of M.segnali.concat(sim.traffico.segnaliDin)) { if (!vis(s.x, s.z)) continue; const q = P(s.x, s.z, c), st = sim.traffico.statoSegnale(s), e = Math.max(3, 1.2 * scala); ctx.fillStyle = '#1b2530'; ctx.fillRect(q.x - e - 1, q.y - e - 1, 2 * e + 2, 2 * e + 2); ctx.fillStyle = st === 'verde' ? '#19c46a' : st === 'giallo' ? '#ffd21f' : '#ff5a4f'; ctx.beginPath(); ctx.arc(q.x, q.y, e, 0, 6.2832); ctx.fill(); }
    const ob = sim.obiettivi[sim.iObj];
    if (ob) { const q = P(ob.punto.x, ob.punto.z, c); ctx.strokeStyle = '#f5d90a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(q.x, q.y, Math.max(6, ob.raggio * scala), 0, 6.2832); ctx.stroke(); ctx.fillStyle = '#f5d90a'; ctx.beginPath(); ctx.arc(q.x, q.y, 4, 0, 6.2832); ctx.fill(); }
    const m = P(v.x, v.z, c); rect(m.x, m.y, sim.mezzo.larghezza * Math.max(scala, 1.2), sim.mezzo.lunghezza * Math.max(scala, 1.2), -v.psi, '#003F85');
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(m.x + Math.sin(v.psi) * 3, m.y + Math.cos(v.psi) * 3, 2, 0, 6.2832); ctx.fill();
    if (GUIDA) {
      const fx = Math.sin(v.psi), fz = Math.cos(v.psi), g = Math.max(scala, 1.2), lx = fz, lz = -fx;
      if (v.lampeggiante) { luci = ridotto || Math.floor(sim.tempo * 4) % 2 === 0; for (const k of [-1, 1]) { ctx.fillStyle = ridotto || (k > 0) === luci ? '#39b6ff' : '#0b2b52'; ctx.beginPath(); ctx.arc(m.x + lx * k * 0.9 * g, m.y + lz * k * 0.9 * g, 0.8 * g, 0, 6.2832); ctx.fill(); } }
      // freccia bianca sul mezzo: si capisce da che parte guarda anche con il nord in alto
      const r = Math.max(intera ? 9 : 7, 1.6 * g); ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#003F85'; ctx.lineWidth = 2;
      if (intera || scala < 4) { ctx.beginPath(); ctx.moveTo(m.x + fx * r, m.y + fz * r); ctx.lineTo(m.x - fx * r * 0.7 + lx * r * 0.7, m.y - fz * r * 0.7 + lz * r * 0.7); ctx.lineTo(m.x - fx * r * 0.7 - lx * r * 0.7, m.y - fz * r * 0.7 - lz * r * 0.7); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    }
    if (GUIDA && intera) { // nomi dei paesi, sopra il disegno
      ctx.font = '700 13px Arial, sans-serif'; ctx.textAlign = 'center'; ctx.lineJoin = 'round'; ctx.lineWidth = 4; ctx.strokeStyle = '#ffffff'; ctx.fillStyle = '#10263f';
      for (const co of M.comuni) { const q = P(co.x, co.z, c), y = q.y - Math.max(10, co.raggio * scala) - 5; ctx.strokeText(co.nome, q.x, y); ctx.fillText(co.nome, q.x, y); }
    }
    ctx.restore();
  }
  // percorso ancora da fare: comincia dal punto in cui si trova il mezzo
  const daQui = (N) => {
    const P = N.punti, i = N.tratto || 0; if (i + 1 >= P.length) return P;
    const l = Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]) || 1, t = Math.min(1, (N.fatto || 0) / l);
    return [[P[i][0] + (P[i + 1][0] - P[i][0]) * t, P[i][1] + (P[i + 1][1] - P[i][1]) * t]].concat(P.slice(i + 1));
  };
  ridimensiona();
  return { disegna, ridimensiona, tipo: '2d', imposta(o) { if (o.scala) scala = o.scala; if (o.ingrandimento) ingrandimento = o.ingrandimento; if (o.avanti !== undefined) orientaAvanti = o.avanti; if (o.ridotto !== undefined) ridotto = o.ridotto; }, get vista() { return orientaAvanti ? 'direzione' : 'nord'; }, intera(b) { intera = !!b; }, qualita() {}, cambiaVista() { orientaAvanti = !orientaAvanti; return orientaAvanti ? 'dietro' : 'alto'; }, info() { return null; }, distruggi() {} };
}
