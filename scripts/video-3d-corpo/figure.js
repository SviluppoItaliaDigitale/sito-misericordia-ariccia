/* figure.js — figure semplici e simboli delle schede «Che cosa fare», disegnati in 2D e condivisi dalle puntate.
   FIGURE.<nome>(c, x, y, k, a): c contesto, x y centro, k scala, a opacità. FIGURE.elenco(K, c, t, o): scheda con elenco
   puntato che compare con la voce. Nessun volto, nessuna marca. Alessandro Cuollo, 1/1/2027. */
window.FIGURE = (function () {
  'use strict';
  const B = '#FFFFFF', G = '#FCEB0C', Z = '#009FE3', R = '#FF9B8F';
  const tratto = (c, w, col, ...p) => { c.lineWidth = w; c.strokeStyle = col; c.beginPath(); p.forEach(([a, b], i) => (i ? c.lineTo(a, b) : c.moveTo(a, b))); c.stroke(); };
  const testa = (c, x, y, r = 25) => { c.fillStyle = B; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
  const quadro = f => (c, x, y, k, a) => { if (a <= 0.001) return; c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(k, k); c.lineCap = c.lineJoin = 'round'; f(c); c.restore(); };
  return {
    sdraiata: quadro(c => { tratto(c, 8, Z, [-190, 40], [190, 40]); tratto(c, 30, B, [-96, 16], [-14, 18]); tratto(c, 22, B, [-14, 19], [70, 19], [156, 19], [158, 0]); tratto(c, 16, B, [-88, 4], [-40, -4], [8, 6]); testa(c, -142, 12); }),
    gambeAlte: quadro(c => { tratto(c, 8, Z, [-190, 40], [190, 40]); tratto(c, 8, Z, [84, 36], [84, -18], [168, -18], [168, 36]); tratto(c, 30, B, [-96, 16], [-14, 18]); tratto(c, 22, B, [-14, 19], [78, -36], [160, -36], [162, -56]); tratto(c, 16, B, [-88, 4], [-40, -4], [8, 6]); testa(c, -142, 12); }),
    sedutaTerra: quadro(c => { tratto(c, 8, Z, [-190, 40], [190, 40]); tratto(c, 9, Z, [-112, 36], [-112, -110]); tratto(c, 30, B, [-76, 10], [-86, -72]); tratto(c, 22, B, [-76, 16], [40, 18], [140, 18], [146, 0]); tratto(c, 16, B, [-84, -62], [-40, -22], [2, -2]); testa(c, -84, -112); }),
    beve: quadro(c => { tratto(c, 9, Z, [-62, -76], [-62, 92]); tratto(c, 9, Z, [-62, 22], [22, 22], [22, 92]); tratto(c, 30, B, [-34, 2], [-32, -72]); tratto(c, 24, B, [-34, 4], [46, 6], [48, 84], [70, 86]); tratto(c, 16, B, [-28, -66], [18, -34], [34, -84]); testa(c, -24, -114);
      c.fillStyle = G; c.beginPath(); c.moveTo(18, -128); c.lineTo(50, -128); c.lineTo(45, -84); c.lineTo(23, -84); c.closePath(); c.fill(); }),
    nienteBere: quadro(c => { c.fillStyle = B; c.beginPath(); c.moveTo(-42, -62); c.lineTo(42, -62); c.lineTo(30, 62); c.lineTo(-30, 62); c.closePath(); c.fill(); c.lineWidth = 14; c.strokeStyle = R; c.beginPath(); c.arc(0, 0, 100, 0, 7); c.stroke(); tratto(c, 14, R, [-70, -70], [70, 70]); }),
    nienteSiringa: quadro(c => { c.rotate(-0.78); c.fillStyle = B; c.fillRect(-46, -18, 80, 36); tratto(c, 7, B, [34, 0], [78, 0]); tratto(c, 9, B, [-46, 0], [-76, 0]); tratto(c, 9, B, [-76, -16], [-76, 16]); c.rotate(0.78); c.lineWidth = 14; c.strokeStyle = R; c.beginPath(); c.arc(0, 0, 100, 0, 7); c.stroke(); tratto(c, 14, R, [-70, -70], [70, 70]); }),
    rianima: quadro(c => { tratto(c, 8, Z, [-190, 62], [190, 62]); tratto(c, 30, B, [-96, 38], [-14, 40]); tratto(c, 22, B, [-14, 41], [70, 41], [156, 41], [158, 22]); testa(c, -142, 34);
      tratto(c, 15, G, [-52, 14], [-30, -66]); tratto(c, 26, G, [-26, -66], [30, -22]); tratto(c, 20, G, [30, -20], [20, 48], [74, 50]); c.fillStyle = G; c.beginPath(); c.arc(-48, -98, 23, 0, 7); c.fill(); }),
    cuscino: quadro(c => { tratto(c, 8, Z, [-190, 40], [190, 40]); c.fillStyle = G; c.beginPath(); c.ellipse(-142, 24, 46, 17, 0, 0, 7); c.fill(); tratto(c, 30, B, [-92, 16], [-14, 18]); tratto(c, 22, B, [-14, 19], [70, 19], [156, 19], [158, 0]); tratto(c, 16, B, [-88, 4], [-40, -4], [8, 6]); testa(c, -142, -6); }),
    nienteBocca: quadro(c => { c.rotate(-0.6); c.fillStyle = B; c.beginPath(); c.ellipse(-46, 0, 30, 20, 0, 0, 7); c.fill(); tratto(c, 11, B, [-20, 0], [74, 0]); c.rotate(0.6); c.lineWidth = 14; c.strokeStyle = R; c.beginPath(); c.arc(0, 0, 100, 0, 7); c.stroke(); tratto(c, 14, R, [-70, -70], [70, 70]); }),
    orologio: (c, x, y, k, a, giro = 0) => quadro(c => { c.fillStyle = B; c.beginPath(); c.arc(0, 0, 84, 0, 7); c.fill(); c.fillStyle = B; c.fillRect(-12, -112, 24, 24); c.fillStyle = G; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 70, -Math.PI / 2, -Math.PI / 2 + giro * 2 * Math.PI); c.closePath(); c.fill(); const an = giro * 2 * Math.PI - Math.PI / 2; tratto(c, 9, '#003F85', [0, 0], [60 * Math.cos(an), 60 * Math.sin(an)]); c.fillStyle = '#003F85'; c.beginPath(); c.arc(0, 0, 9, 0, 7); c.fill(); })(c, x, y, k, a),
    /* o: { zona, titolo, voci: [[testo, istante]], inizio, fine, nota: [testo, istante], colore } */
    elenco(K, c, t, o) { const a = K.fin(t, o.inizio, o.fine, 0.45, 0.4); if (a <= 0.001) return; const V = K.VERT, col = o.colore || G, r = o.passo || (V ? 70 : 82), h = 88 + o.voci.length * r + (o.nota ? 62 : 0), Q = Object.assign(V ? { x: 110, y: 1190 - h, w: 830 } : { x: 1230, y: 480 - h / 2, w: 590 }, o.zona || {});
      c.save(); c.globalAlpha = a; K.pannello(c, Q.x, Q.y, Q.w, h, col); K.testo(c, o.titolo, Q.x + 34, Q.y + 56, K.entra(c, o.titolo, 34, 800, Q.w - 68), 800, col);
      o.voci.forEach(([s, t0], i) => { const b = K.morb((t - t0 + 0.1) / 0.4); c.globalAlpha = a * b; const y = Q.y + 82 + i * r + 46 + (1 - b) * 14; c.fillStyle = col; c.beginPath(); c.arc(Q.x + 50, y - 12, 9, 0, 7); c.fill(); K.testo(c, s, Q.x + 80, y, K.entra(c, s, 37, 700, Q.w - 116), 700, B); });
      if (o.nota) { c.globalAlpha = a * K.morb((t - o.nota[1]) / 0.4); K.testo(c, o.nota[0], Q.x + 34, Q.y + 122 + o.voci.length * r, K.entra(c, o.nota[0], 31, 700, Q.w - 68), 700, col); } c.restore(); }
  };
})();
