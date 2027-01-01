/* scena.js — puntata 2 «Asma: quando i bronchi si restringono». Torace vero (torace.js); il bronco ingrandito è disegnato
   qui a strati: rivestimento esterno, muscolo ad anelli, parete interna, lume, muco. Nella crisi il muscolo si stringe,
   la parete si gonfia e il muco aumenta; il calibro esterno cambia poco. Alessandro Cuollo, 1/1/2027. */
(function () {
  'use strict';
  const K = window.CORPO(Object.assign({ titolo: 'Asma: quando i bronchi si restringono', frasi: 10, coda: 5 }, window.TORACE.cfg));
  const { THREE, clamp, mix, morb, liscia: ss, fin, v3, F, TP, TOTAL, VERT, W, H, hash, std, dentro, KIT, testo, pannello } = K;
  const T_FINE = F(10, 0.58), T_CRISI = TP(3, 'contraggono', 0.25) - 0.3, T_GONF = TP(3, 'infiamma', 0.4) - 0.3, T_MUCO = TP(3, 'muco', 0.5) - 0.2, T_RIL = TP(6, 'rilassare', 0.5) - 0.3;
  const Q = TORACE.respiri([{ da: 0, a: F(3) }, { da: F(3), a: F(7), periodo: 3.0, alto: 0.72, ins: 0.34 }, { da: F(7), a: TOTAL + 4, periodo: 4.0, alto: 0.9 }]);
  const T = TORACE.monta(K, Q);

  /* ============================================================ il bronco a strati, lungo l'asse z, con il taglio a gradini */
  const RAMO = T.RAMI.find(r => r.nome === 'FMA68220') || T.RAMI[0], PM = RAMO.punti[Math.round(RAMO.punti.length * 0.62)].clone(), AZ = -16, UB = 0.0036;
  const macro = new THREE.Group(); dentro.add(macro); macro.position.copy(PM); macro.scale.setScalar(UB); macro.rotation.y = AZ * Math.PI / 180;
  const MAL = BRONCO.crea(K, macro), SANO = BRONCO.crea(K, macro), OPA = { mal: 0, sano: 0 };
  /* i due bronchi compaiono e spariscono come immagini intere: nessuno strato si vede attraverso l'altro */
  K.miscele.push({ mostra: a => { MAL.g.visible = a; }, o: () => OPA.mal }, { mostra: a => { SANO.g.visible = a; }, o: () => OPA.sano });
  /* stato della crisi nel tempo: muscolo, gonfiore, muco */
  const mK = t => ss(T_CRISI, T_CRISI + 1.6, t) * (1 - 0.88 * ss(T_RIL, T_RIL + 2.4, t)), gK = t => ss(T_GONF, T_GONF + 1.6, t) * (1 - 0.10 * ss(T_RIL + 1, T_RIL + 3.5, t)), uK = t => ss(T_MUCO, T_MUCO + 1.6, t);

  /* ============================================================ telecamera */
  const X0 = VERT ? 0 : -0.26, C = PM.toArray(), CB = VERT ? C : [C[0], C[1] + 0.0007, C[2]], CC = VERT ? C : [C[0], C[1] + 0.0001, C[2]], XM = 1.34, M1 = F(2, 0.62), E1 = F(5, -0.05), M2 = F(6, 0.02), E2 = F(7, -0.10), az = AZ;
  const CAM = K.riempi([
    { t: 0, c: [X0, 1.06, 0.06], az: -30, el: 5, d: 3.2, dv: 0.95 },
    { t: F(1, 0.55), c: [X0 * 0.7, 1.20, 0.09], az: -12, el: 3, d: 1.15, dv: 1.1 },
    { t: F(2, 0.12), az: -2, el: 3, d: 1.05, facilita: 'lineare' },
    { t: F(2, 0.42), c: [C[0] * 0.8, C[1] + 0.02, C[2]], az: -10, el: 3, d: 0.26 },
    { t: M1 + 0.7, c: CB, az, el: 2, d: VERT ? 0.0215 : 0.0235, dv: 1.18 },
    { t: F(3, 0.93), az: az + 10, el: 5, d: VERT ? 0.0195 : 0.0222, facilita: 'lineare' },
    { t: F(4, 0.22), c: CC, az: -6, el: 2, d: VERT ? 0.0470 : 0.0315 },
    { t: E1, az: 4, el: 4, d: VERT ? 0.0460 : 0.0305, facilita: 'lineare' },
    { t: F(5, 0.16), c: VERT ? [0, 1.10, 0.08] : [0.20, 1.20, 0.08], az: -14, el: 3, d: VERT ? 1.5 : 1.35 },
    { t: F(5, 0.90), az: 8, el: 3, d: VERT ? 1.45 : 1.3, facilita: 'lineare' },
    { t: M2 + 0.9, c: CB, az, el: 2, d: VERT ? 0.0215 : 0.0235 },
    { t: E2, az: az + 12, el: 5, d: VERT ? 0.0200 : 0.0222, facilita: 'lineare' },
    { t: F(7, 0.10), c: VERT ? [0, 1.27, 0.06] : [0.30, 1.32, 0.06], az: 26, el: 3, d: VERT ? 2.45 : 2.2, dv: 1.0 },
    { t: F(8, -0.02), c: VERT ? [0, 1.28, 0.06] : [0.27, 1.33, 0.06], az: -26, el: 5, d: VERT ? 2.25 : 2.05, facilita: 'lineare' },
    { t: F(9, 0.95), c: VERT ? [0, 1.27, 0.06] : [0.27, 1.33, 0.06], az: 28, el: 2, d: VERT ? 2.35 : 2.1 },
    { t: F(10, 0.35), c: [0, VERT ? 1.05 : 1.2, 0.05], az: 8, el: 4, d: 3.0 },
    { t: TOTAL, az: 48, el: 5, d: 3.3, facilita: 'lineare' }]);

  /* ============================================================ schede */
  const nel = (B, f) => ({ gruppo: B.g, punto: () => v3(f(B.stato)) }), ang = a => [Math.cos(a), Math.sin(a)], pr = (r, a, z) => { const [c, s] = ang(a); return [r * c, r * s, z]; };
  const SCHEDE = [
    { id: 'bronchi', titolo: 'Bronchi', punto: t => T.respira(RAMO.punti[Math.round(RAMO.punti.length * 0.5)].clone(), T.resp(t)), verso: { dx: -420, dy: -90 }, versoV: { dx: -190, dy: 260 }, inizio: TP(1, 'bronchi', 0.6) - 0.2, fine: F(2, 0.16) },
    Object.assign({ id: 'muscolo', titolo: 'Muscolo', sotto: 'si contrae e stringe', verso: { dx: -520, dy: -140 }, fissaV: [200, 1195], inizio: T_CRISI, fine: F(3, 0.97) }, nel(MAL, s => pr(s.Rm, VERT ? -2.5 : 2.2, VERT ? 0.1 : -0.5))),
    Object.assign({ id: 'parete', titolo: 'Parete', sotto: 'si infiamma e si gonfia', verso: { dx: 560, dy: -130 }, versoV: { dx: 190, dy: -470 }, inizio: T_GONF, fine: F(3, 0.97) }, nel(MAL, s => pr((s.Rp + s.rL) / 2, 0.75, 0.56))),
    Object.assign({ id: 'muco', titolo: 'Muco', sotto: 'può aumentare', verso: { dx: 560, dy: 190 }, versoV: { dx: 190, dy: 420 }, inizio: T_MUCO + 0.4, fine: F(3, 0.97) }, nel(MAL, s => pr(s.rL * 0.86, -0.9, 0.44))),
    Object.assign({ id: 'sano', titolo: 'Bronco normale', sotto: 'l’aria passa bene', colore: '#7CFFB2', verso: { dx: 0, dy: 330 }, versoV: { dx: 0, dy: 400 }, inizio: TP(4, 'normale', 0.5) - 0.3, fine: E1 }, nel(SANO, s => pr(s.Rp - 0.04, -1.2, 0.56))),
    Object.assign({ id: 'stretto', titolo: 'Durante la crisi', sotto: 'l’aria passa a fatica', colore: '#FF9B8F', verso: { dx: 0, dy: 330 }, versoV: { dx: 0, dy: 400 }, inizio: TP(4, 'ristretto', 0.75) - 0.3, fine: E1 }, nel(MAL, s => pr(s.Rp - 0.04, -1.2, 0.56))),
    Object.assign({ id: 'rilassa', titolo: 'Il muscolo si rilassa', sotto: VERT ? 'con il farmaco prescritto' : 'con il broncodilatatore prescritto', colore: '#7CFFB2', verso: { dx: -500, dy: -140 }, fissaV: [305, 1195], inizio: T_RIL, fine: E2 - (VERT ? 0.9 : 0) }, nel(MAL, s => pr(s.Rm, VERT ? -2.5 : 2.2, VERT ? 0.1 : -0.5))),
    Object.assign({ id: 'lume', titolo: 'L’aria passa meglio', verso: { dx: 520, dy: 210 }, versoV: { dx: 120, dy: 420 }, inizio: T_RIL + 2.0, fine: E2 }, nel(MAL, s => pr(s.rL * 0.12, 0.3, 0.55)))
  ];
  const SCENE = [{ nome: 'L’aria nei bronchi', inizio: 0 }, { nome: 'Bronchi molto sensibili', inizio: F(2, -0.02) }, { nome: 'Che cosa succede in una crisi', inizio: F(3, -0.02) }, { nome: 'Il confronto', inizio: F(4, -0.02) },
    { nome: 'Come si riconosce', inizio: F(5, -0.03) }, { nome: 'Il broncodilatatore', inizio: F(6, -0.02) }, { nome: 'Che cosa fare', inizio: F(7, -0.03) }, { nome: 'Quando chiamare il 112', inizio: F(8, -0.02) }, { nome: 'L’asma si può controllare', inizio: F(10, -0.02) }];

  /* ---------- disegni: elenco dei segni e figura seduta, leggermente in avanti, con le braccia appoggiate */
  const SEGNI = [['fischi', 'fischi'], ['tosse', 'tosse'], ['fiato corto', 'fiato'], ['oppressione al petto', 'oppressione']];
  function segni(c, t) { const a = fin(t, TP(5, 'fischi', 0.35) - 0.5, F(6, -0.06), 0.45, 0.4); if (a <= 0.001) return; const Z = VERT ? { x: 110, y: 850, w: 830, r: 78 } : { x: 1230, y: 270, w: 590, r: 92 };
    c.save(); c.globalAlpha = a; pannello(c, Z.x, Z.y, Z.w, 98 + SEGNI.length * Z.r); testo(c, 'Durante la crisi', Z.x + 34, Z.y + 56, 34, 800, KIT.giallo);
    SEGNI.forEach(([s, p], i) => { const b = morb((t - TP(5, p, 0.4 + 0.1 * i) + 0.15) / 0.4); c.globalAlpha = a * b; const y = Z.y + 84 + i * Z.r + 46 + (1 - b) * 14; c.fillStyle = KIT.giallo; c.beginPath(); c.arc(Z.x + 50, y - 12, 9, 0, 7); c.fill(); testo(c, s, Z.x + 80, y, 38, 700, '#FFFFFF'); }); c.restore(); }
  function seduta(c, x, y, k, a, t) { if (a <= 0.001) return; c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(k, k); c.lineCap = c.lineJoin = 'round'; const L = (w, col, ...p) => { c.lineWidth = w; c.strokeStyle = col; c.beginPath(); p.forEach(([a, b], i) => (i ? c.lineTo(a, b) : c.moveTo(a, b))); c.stroke(); };
    L(9, '#009FE3', [-70, -66], [-70, 92]); L(9, '#009FE3', [-70, 22], [6, 22], [6, 92]); L(9, '#009FE3', [58, -8], [150, -8]); L(9, '#009FE3', [134, -8], [134, 92]);   // sedia e tavolo
    L(30, '#FFFFFF', [-44, 2], [-14, -76]); L(24, '#FFFFFF', [-44, 4], [36, 6], [38, 84], [58, 86]); L(17, '#FFFFFF', [-8, -70], [34, -22], [84, -20]); c.fillStyle = '#FFFFFF'; c.beginPath(); c.arc(12, -112, 25, 0, 7); c.fill();
    L(11, KIT.giallo, [37, -101], [50, -99]); L(20, KIT.giallo, [52, -99], [88, -95]);                                                     // distanziatore, con il boccaglio alla bocca
    L(13, KIT.giallo, [102, -94], [118, -93]); L(17, KIT.giallo, [122, -92], [124, -112]); L(13, '#009FE3', [125, -124], [126, -138]);   // inalatore: boccaglio verso il distanziatore, bomboletta in alto
    L(16, '#FFFFFF', [-12, -66], [52, -46], [112, -76]); L(11, '#FFFFFF', [112, -76], [134, -94]);          // l'altra mano lo regge
    L(3, '#009FE3', [88, -95], [52, -99]); for (let i = 0; i < 4; i++) { const u = ((t || 0) * 0.55 + i / 4) % 1; c.globalAlpha = a * Math.sin(Math.PI * u); c.fillStyle = '#FFFFFF'; c.beginPath(); c.arc(mix(88, 50, u), mix(-95, -99, u) + (i % 2 ? 3 : -3), 3.4, 0, 7); c.fill(); } c.restore(); }   // spruzzo verso la bocca: si muove

  function aggiorna(t, s2) {
    const R = T.resp(t); TORACE.uResp.value = R; const d = K.telecamera(CAM, t), dn = d / (VERT ? 1.18 : 1);
    const lon = ss(0.05, 0.18, dn), tor = 1 - ss(0.9, 1.9, dn), vicino = 1 - ss(0.3, 0.8, dn);
    T.aspetto(t, { tor, fuori: 1 - vicino, lon, bpm: 76 }); K.opacita('diaframma', lon * ss(0.40, 0.75, dn)); T.acc.bro.value = fin(t, F(1, 0.5), F(2, 0.4), 0.6, 0.5) * 0.8 + fin(t, F(5, 0.1), F(6, -0.05), 0.5, 0.4) * 0.6;
    T.aria(R, lon * (1 - 0.5 * ss(1.3, 2, dn)), clamp(d * 0.0042, 0.0006, 0.0034), t > F(5) && t < F(6) ? 0.16 : 0.33);
    const vM = 1 - ss(0.10, 0.22, dn), due = t < F(5, 0.5) ? ss(F(4, 0.02), F(4, 0.24), t) : 0;
    macro.visible = vM > 0.01; OPA.mal = vM; OPA.sano = vM * ss(0.88, 1, due); const sx = VERT ? 1.46 : XM * 1.1;
    MAL.g.position.x = sx * due; SANO.g.position.x = -sx; MAL.aggiorna({ m: mK(t), gon: gK(t), mu: uK(t), R, vis: 1, t }); SANO.aggiorna({ m: 0, gon: 0, mu: 0, R, vis: 1, t });
    segni(s2, t);
    const A7 = { zona: VERT ? { y: 838, h: 370 } : { y: 260, h: 360 }, inizio: F(7, 0.14), fine: F(8, -0.01), numero: '✓', titolo: 'Il suo inalatore', righe: ['se ha l’asma, come prescritto,', 'con il distanziatore se c’è;', 'seduto, un po’ in avanti'] }; K.azione(s2, t, A7);
    const vS = fin(t, F(7, 0.14), F(8, -0.01), 0.45, 0.35); seduta(s2, VERT ? 775 : 1690, VERT ? 1006 : 390, VERT ? 1.1 : 0.8, vS, t);
    K.azione(s2, t, { inizio: TP(8, 'chiama', 0.5) - 0.3, fine: F(10, 0.0), simbolo: 'tel', titolo: 'Chiama subito il 112', righe: ['se è grave, non migliora o non ha', 'l’inalatore: non aspettare'] });
    K.chiusura(s2, t, T_FINE, { frase: 'L’asma si può controllare\ncon le cure del medico' });
  }
  const EFF = T.respiriEffetti(T_FINE); for (const e of [[F(1, 0.3), 'passaggio'], [M1, 'tuffo'], [F(4, 0.1), 'passaggio'], [F(5, 0.03), 'tuffo'], [M2 + 0.4, 'tuffo'], [F(7, 0.0), 'tuffo'], [T_FINE + 0.4, 'passaggio']]) EFF.push({ file: e[1], evento: e[0] });
  for (const s of SCHEDE) EFF.push({ file: 'scheda', evento: s.inizio + 0.12 }); EFF.push({ file: 'scheda', evento: F(7, 0.14) + 0.1 }, { file: 'scheda', evento: TP(8, 'chiama', 0.5) - 0.2 });
  window.__audio = { effetti: EFF, finale: T_FINE + 0.5, totale: TOTAL, sezioni: [0, F(2), F(3), F(4), F(5), F(6), F(8), T_FINE] };
  K.avvia(SCENE, aggiorna, SCHEDE);
})();
