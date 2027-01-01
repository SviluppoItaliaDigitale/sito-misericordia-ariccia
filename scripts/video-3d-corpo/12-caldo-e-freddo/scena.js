/* scena.js — puntata 12 «Caldo e freddo: il termostato del corpo». Corpo vero e blocco di pelle ingrandito (pelle.js): con il
   caldo i vasi si dilatano e il sudore evapora, con il freddo i vasi si restringono e i muscoli tremano. Nessuna temperatura e
   nessuna termocamera a schermo. Alessandro Cuollo, 1/1/2027. */
(function () {
  'use strict';
  const K = window.CORPO(Object.assign({ titolo: 'Caldo e freddo: il termostato del corpo', frasi: 11, coda: 5 }, window.TORACE.cfg));
  const { THREE, clamp, mix, morb, liscia: ss, fin, v3, P, F, TP, TOTAL, VERT, std, hash, dentro, KIT, PARTI } = K;
  const T_FINE = F(11, 0.55), T_CAL = TP(2, 'aumenta', 0.25) - 0.3, T_SUD = TP(2, 'sudore', 0.55) - 0.3, T_FRE = TP(3, 'vasi', 0.25) - 0.4, T_BRI = TP(3, 'brividi', 0.65) - 0.3, T_COL = F(5, 0.02), T_IPO = F(8, 0.02);
  const T = TORACE.monta(K, TORACE.respiri([{ da: 0, a: TOTAL + 4, periodo: 4.4 }])), CIR = FLUSSI.circolo(K), corsa = FLUSSI.fase([[0, 0.32]]), battito = FLUSSI.fase([[0, 1.15], [F(5), 1.15], [F(5) + 2, 1.7], [F(8), 1.6], [F(8) + 2, 1.0]]);
  const PM = v3([0.262, 1.02, 0.115]), UB = 0.0028, macro = new THREE.Group(); dentro.add(macro); macro.position.copy(PM); macro.scale.setScalar(UB); const B = PELLE.crea(K, macro, { largo: VERT ? 5.6 : 9.6 });
  const fl = FLUSSI.fase([[0, 0.28], [T_CAL, 0.28], [T_CAL + 2, 0.50], [T_FRE, 0.40], [T_FRE + 2, 0.12]]);
  const calibro = t => mix(1, 1.65, ss(T_CAL, T_CAL + 2, t)) * (1 - 0.68 * ss(T_FRE, T_FRE + 2.2, t)), sud = t => ss(T_SUD, T_SUD + 2, t) * (1 - ss(F(3, -0.10), F(3, 0.05), t)), bri = t => ss(T_BRI, T_BRI + 0.6, t);

  /* ============================================================ telecamera */
  const cT = VERT ? [0, 0.87, 0.08] : [-0.30, 0.83, 0.08], cM = [PM.x, PM.y + (VERT ? -0.40 : 0.10) * UB, PM.z], M1 = F(1, 0.72), E1 = F(4, 0.0), dM = VERT ? 0.0400 : 0.0395, cD = VERT ? [0, 1.14, 0.06] : [0.34, 1.20, 0.06];
  const CAM = K.riempi([
    { t: 0, c: cT, az: -26, el: 4, d: 4.6, dv: 0.86 },
    { t: M1, az: -4, el: 4, d: 4.2, facilita: 'lineare' },
    { t: M1 + 1.8, c: cM, az: 0, el: 9, d: dM, dv: 1 },
    { t: F(3, -0.05), az: 9, el: 12, d: dM * 0.96, facilita: 'lineare' },
    { t: E1, az: -7, el: 9, d: dM * 0.96, facilita: 'lineare' },
    { t: E1 + 1.5, c: cT, az: -10, el: 4, d: 4.4, dv: 0.86 },
    { t: F(5, 0.10), c: cD, az: 14, el: 3, d: 2.6, dv: 1.0 },
    { t: F(11, 0.5), az: -22, el: 3, d: VERT ? 2.4 : 2.62, facilita: 'lineare' },
    { t: TOTAL, az: 14, el: 5, d: 2.9 }]);

  /* ============================================================ schede */
  const mac = (p, o) => Object.assign({ gruppo: macro, punto: Array.isArray(p) ? v3(p) : p }, o), AN = B.ANSE[Math.floor(B.ANSE.length * (VERT ? 0.4 : 0.66))][0], GX = B.GH[B.GH.length - 1];
  const SCHEDE = [
    { id: 'centro', titolo: 'Temperatura stabile', sotto: 'la regola il cervello', punto: [0.01, 1.53, 0.09], verso: { dx: 380, dy: 50 }, versoV: { dx: 120, dy: 230 }, inizio: TP(1, 'temperatura', 0.25), fine: M1 },
    mac(AN.getPointAt(0.6), { id: 'dilata', titolo: 'I vasi si dilatano', sotto: 'più sangue alla pelle', colore: '#FF9B8F', verso: { dx: 330, dy: 170 }, versoV: { dx: 90, dy: 330 }, inizio: T_CAL + 0.8, fine: F(3, -0.06) }),
    mac(t => v3([GX, B.liv.sopra(GX, -0.1) + 0.12, 0]), { id: 'sudore', titolo: 'Il sudore evapora', sotto: 'e porta via calore', colore: '#6fdcff', verso: { dx: -400, dy: -70 }, versoV: { dx: -170, dy: -130 }, inizio: T_SUD + 1.0, fine: F(3, -0.06) }),
    mac(AN.getPointAt(0.6), { id: 'stringe', titolo: 'I vasi si restringono', sotto: 'meno calore disperso', colore: '#6fdcff', verso: { dx: 330, dy: 150 }, versoV: { dx: 150, dy: -330 }, inizio: T_FRE + 1.0, fine: E1 }),
    mac([VERT ? -1.2 : -2.6, -1.85, 0.1], { id: 'brividi', titolo: 'I brividi', sotto: 'i muscoli producono calore', verso: { dx: -40, dy: -210 }, versoV: { dx: -30, dy: -210 }, inizio: T_BRI + 0.3, fine: E1 })];
  const SCENE = [{ nome: 'Una temperatura stabile', inizio: 0 }, { nome: 'Quando fa caldo', inizio: F(2, -0.05) }, { nome: 'Quando fa freddo', inizio: F(3, -0.03) }, { nome: 'Risposte che hanno un limite', inizio: F(4, -0.03) }, { nome: 'Il colpo di calore', inizio: F(5, -0.03) }, { nome: 'Caldo: che cosa fare', inizio: F(6, -0.03) }, { nome: 'Freddo: che cosa fare', inizio: F(8, -0.03) }, { nome: 'Chi non è vigile', inizio: F(10, -0.03) }, { nome: 'Meglio prevenire', inizio: F(11, -0.03) }];

  function aggiorna(t, s2) {
    TORACE.uResp.value = T.resp(t); const d = K.telecamera(CAM, t), lon = ss(0.06, 0.36, d), int = ss(2.0, 3.6, d / (VERT ? 0.86 : 1)); FLUSSI.corpo(K, T, t, lon, int, { fase: battito(t) }); T.acc.cer.value = 0.5 * fin(t, TP(1, 'temperatura', 0.25), M1, 0.5, 0.5);
    const fr = ss(F(8), F(8) + 2, t); CIR.aggiorna(corsa(t), { braccia: mix(1, 0.35, fr), gambe: mix(1, 0.35, fr) }, lon, mix(0.7, 1.5, int));
    const vis = 1 - ss(0.055, 0.15, d); macro.visible = vis > 0.01; if (macro.visible) B.aggiorna({ t, f: fl(t), cal: calibro(t), sudore: sud(t), brivido: bri(t), vis });
    FIGURE.elenco(K, s2, t, { titolo: 'Colpo di calore: può comparire', colore: '#FF9B8F', inizio: TP(5, 'confusione', 0.55) - 0.6, fine: F(6, -0.04), voci: [['confusione', TP(5, 'confusione', 0.55)], ['agitazione', TP(5, 'agitazione', 0.65)], ['convulsioni', TP(5, 'convulsioni', 0.75)], ['perdita di coscienza', TP(5, 'perdita', 0.85)]] });
    const Z = VERT ? { y: 850, h: 360 } : { y: 260, h: 440 }, a2 = TP(6, 'raffreddare', 0.4) - 0.5;
    K.azione(s2, t, { zona: Z, inizio: F(6, 0.02), fine: a2 - 0.1, simbolo: 'tel', titolo: 'Chiama il 112', righe: ['e segui l’operatore'] });
    K.azione(s2, t, { zona: Z, inizio: a2, fine: F(7, -0.05), numero: '!', titolo: 'Raffredda subito', righe: ['con quello che hai', 'e senza rischi'] });
    FIGURE.elenco(K, s2, t, { titolo: 'Come raffreddarla', passo: VERT ? 62 : 72, inizio: F(7, 0.01), fine: F(8, -0.05), voci: [['all’ombra', TP(7, 'ombra', 0.1) - 0.2], ['via i vestiti in eccesso', TP(7, 'togli', 0.3) - 0.1], ['acqua fresca sulla pelle', TP(7, 'bagnala', 0.6) - 0.1], ['aria, sventolando', TP(7, 'falle', 0.85) - 0.1]] });
    FIGURE.elenco(K, s2, t, { titolo: 'Se il freddo è intenso', passo: VERT ? 62 : 72, inizio: TP(8, 'proteggi', 0.3) - 0.6, fine: F(9, -0.05), voci: [['via da vento e umidità', TP(8, 'proteggi', 0.3)], ['isola dal suolo', TP(8, 'isola', 0.45)], ['coperte e vestiti asciutti', TP(8, 'copri', 0.55)]] });
    K.azione(s2, t, { zona: Z, inizio: F(9, 0.02), fine: F(10, -0.05), simbolo: 'tel', titolo: 'Ipotermia? Chiama il 112', righe: ['e muovi la persona', 'con delicatezza'] });
    K.azione(s2, t, { zona: Z, inizio: F(10, 0.03), fine: F(11, -0.04), numero: '!', titolo: 'Niente cibo o bevande', righe: VERT ? ['a chi non è vigile'] : ['a chi non è vigile'] }); FIGURE.nienteBere(s2, VERT ? 830 : 1670, VERT ? 1115 : 595, VERT ? 0.80 : 0.80, fin(t, F(10, 0.03), F(11, -0.04), 0.45, 0.35));
    K.chiusura(s2, t, T_FINE, { frase: 'Proteggersi prima\nè la scelta migliore' });
  }
  const EFF = []; for (const e of [[M1 + 1.0, 'tuffo'], [T_FRE, 'passaggio'], [E1 + 0.6, 'tuffo'], [F(5, 0.03), 'passaggio'], [T_FINE + 0.4, 'passaggio']]) EFF.push({ file: e[1], evento: e[0] });
  for (const s of SCHEDE) EFF.push({ file: 'scheda', evento: s.inizio + 0.12 }); for (const e of [F(6, 0.02) + 0.1, TP(6, 'raffreddare', 0.4) - 0.4, F(10, 0.03) + 0.1]) EFF.push({ file: 'scheda', evento: e });
  window.__audio = { effetti: EFF, finale: T_FINE + 0.5, totale: TOTAL, sezioni: [0, F(2), F(3), F(4), F(5), F(6), F(10), T_FINE] };
  K.avvia(SCENE, aggiorna, SCHEDE);
})();
