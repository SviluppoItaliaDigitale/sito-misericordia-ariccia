// render2d.js: vista dall'alto su canvas 2D. Serve come versione completa quando manca WebGL e come minimappa/mappa grande.
// Compatibile con browser datati: nessuna sintassi recente nel disegno, nessuna dipendenza.

export function creaRender2d(canvas, sim, opz) {
  const ctx = canvas.getContext('2d'), M = sim.mondo, cm = M.coloreMappa, pal = M.palette;
  let scala = opz.scala || 3, orientaAvanti = opz.orientaAvanti !== false, w = 1, h = 1, intera = false;
  const P = (x, z, c) => ({ x: (x - c.x) * scala, y: (z - c.z) * scala });
  function ridimensiona() {
    const r = window.devicePixelRatio > 1 ? Math.min(window.devicePixelRatio, 1.5) : 1;
    w = canvas.clientWidth || canvas.width; h = canvas.clientHeight || canvas.height;
    canvas.width = Math.round(w * r); canvas.height = Math.round(h * r); ctx.setTransform(r, 0, 0, r, 0, 0);
  }
  const rect = (x, y, l, a, ang, col) => { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.fillStyle = col; ctx.fillRect(-l / 2, -a / 2, l, a); ctx.restore(); };

  function disegna() {
    const v = sim.v, L = M.limiti;
    let c = { x: v.x, z: v.z }, rot = orientaAvanti ? Math.PI + v.psi : 0, sc = scala;
    if (intera) { c = { x: (L.x0 + L.x1) / 2, z: (L.z0 + L.z1) / 2 }; scala = Math.min(w / (L.x1 - L.x0), h / (L.z1 - L.z0)) * 0.95; rot = Math.PI; sc = scala; }
    ctx.fillStyle = pal.campo; ctx.fillRect(0, 0, w, h);
    ctx.save(); ctx.translate(w / 2, h / 2); ctx.rotate(intera ? 0 : rot); if (intera) ctx.scale(1, 1);
    // con la rotazione di PI + psi: l'avanti del mezzo punta verso l'alto dello schermo
    const raggio = Math.hypot(w, h) / 2 / scala + 20;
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
    const N = sim.nav.punti;
    if (N.length) { ctx.strokeStyle = '#1c7bd6'; ctx.lineWidth = Math.max(2, 2.5 * scala); ctx.globalAlpha = 0.85; ctx.beginPath(); N.forEach((p, i) => { const q = P(p[0], p[1], c); if (i) ctx.lineTo(q.x, q.y); else ctx.moveTo(q.x, q.y); }); ctx.stroke(); ctx.globalAlpha = 1; }
    for (const b of sim.traffico.barriere) { const q = P(b.x, b.z, c); ctx.fillStyle = '#d03030'; ctx.beginPath(); ctx.arc(q.x, q.y, Math.max(3, 3 * scala), 0, 6.2832); ctx.fill(); }
    if (!intera) {
      for (const [s] of []) void s;
      for (const a of sim.traffico.agenti) { if (!vis(a.x, a.z)) continue; const q = P(a.x, a.z, c); rect(q.x, q.y, a.larg * scala, a.lung * scala, -a.psi, a.sirena ? '#f5d90a' : a.colore); }
      for (const p of sim.traffico.pedoni) { const q = P(p.x, p.z, c); ctx.fillStyle = '#222'; ctx.beginPath(); ctx.arc(q.x, q.y, Math.max(1.5, 0.5 * scala), 0, 6.2832); ctx.fill(); }
    }
    const ob = sim.obiettivi[sim.iObj];
    if (ob) { const q = P(ob.punto.x, ob.punto.z, c); ctx.strokeStyle = '#f5d90a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(q.x, q.y, Math.max(6, ob.raggio * scala), 0, 6.2832); ctx.stroke(); ctx.fillStyle = '#f5d90a'; ctx.beginPath(); ctx.arc(q.x, q.y, 4, 0, 6.2832); ctx.fill(); }
    const m = P(v.x, v.z, c); rect(m.x, m.y, sim.mezzo.larghezza * Math.max(scala, 1.2), sim.mezzo.lunghezza * Math.max(scala, 1.2), -v.psi, '#003F85');
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(m.x + Math.sin(v.psi) * 3, m.y + Math.cos(v.psi) * 3, 2, 0, 6.2832); ctx.fill();
    ctx.restore();
  }
  ridimensiona();
  return { disegna, ridimensiona, tipo: '2d', imposta(o) { if (o.scala) scala = o.scala; }, intera(b) { intera = !!b; }, qualita() {}, cambiaVista() { orientaAvanti = !orientaAvanti; return orientaAvanti ? 'dietro' : 'alto'; }, info() { return null; }, distruggi() {} };
}
