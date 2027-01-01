/* scena.js — puntata 7 «Svenimento: perché si perde conoscenza». Corpo, cuore, cervello e vasi veri. Il flusso al cervello
   si riduce e poi riprende; il cuore continua sempre a battere (fermo sarebbe un arresto). Nessuna caduta in scena.
   Alessandro Cuollo, 1/1/2027. */
(function () {
  'use strict';
  const K = window.CORPO(Object.assign({ titolo: 'Svenimento: perché si perde conoscenza', frasi: 10, coda: 5 }, window.TORACE.cfg));
  const { THREE, clamp, mix, morb, liscia: ss, fin, v3, P, F, TP, TOTAL, VERT, std, dentro, KIT, PARTI } = K;
  const T_FINE = F(10, 0.66), T_RID = TP(2, 'riduce', 0.4) - 0.4, T_SDR = F(5, -0.02), T_REC = TP(5, 'recuperare', 0.3) - 0.8;
  const T = TORACE.monta(K, TORACE.respiri([{ da: 0, a: TOTAL + 4, periodo: 4.4 }])), CIR = FLUSSI.circolo(K);
  const battito = FLUSSI.fase([[0, 1.15], [T_RID, 1.15], [T_RID + 2, 0.85], [T_REC, 0.85], [T_REC + 3, 1.15]]), corsa = FLUSSI.fase([[0, 0.34], [T_RID, 0.34], [T_RID + 1.5, 0.20], [T_REC, 0.20], [T_REC + 2, 0.34]]);
  const piano = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.012, 1.95), std(0x009FE3, { roughness: 0.8 })); piano.position.set(0, -0.062, -0.78); K.scena.add(piano);
  const VO = F(6, 0.0);                                          // dalle indicazioni in poi il corpo torna in vista frontale

  /* ============================================================ telecamera: in piedi, poi la stessa persona sdraiata (di lato) */
  const cT = VERT ? [0, 0.87, 0.08] : [-0.30, 0.83, 0.08], cL = [0, VERT ? 0.14 : 0.16, VERT ? -0.80 : -0.80];
  const CAM = K.riempi([
    { t: 0, c: VERT ? [0, 1.40, 0.06] : [-0.06, 1.40, 0.06], az: -24, el: 4, d: 1.25, dv: 1.0 },
    { t: F(2, -0.03), az: 6, el: 4, d: 1.15, facilita: 'lineare' },
    { t: F(2, 0.25), c: cT, az: -6, el: 4, d: 4.5, dv: 0.86 },
    { t: F(3, 0.0), az: 10, el: 4, d: 4.3, facilita: 'lineare' },
    { t: F(3, 0.16), c: VERT ? [0, 1.14, 0.06] : [0.34, 1.27, 0.06], az: 14, el: 3, d: 2.5, dv: 1.0 },
    { t: T_SDR, az: -16, el: 3, d: 2.4, facilita: 'lineare' },
    { t: T_SDR + 0.01, c: cL, az: 76, el: 10, d: VERT ? 4.4 : 3.5, dv: 1 },
    { t: F(6, -0.05), az: 96, el: 12, d: VERT ? 4.3 : 3.4, facilita: 'lineare' },
    { t: VO + 0.02, c: VERT ? [0, 1.14, 0.06] : [0.34, 1.27, 0.06], az: 16, el: 3, d: 2.5, dv: 1.0 },
    { t: F(10, 0.70), az: -26, el: 3, d: 2.35, facilita: 'lineare' },
    { t: TOTAL, az: 20, el: 5, d: 2.9 }]);

  /* ============================================================ schede */
  const SCHEDE = [
    { id: 'cervello', titolo: 'Cervello', sotto: 'ha bisogno di sangue e ossigeno', punto: [0.02, 1.57, 0.10], verso: { dx: 420, dy: 30 }, versoV: { dx: 130, dy: 300 }, inizio: TP(1, 'cervello', 0.05), fine: F(2, -0.02) },
    { id: 'poco', titolo: 'Meno sangue al cervello', sotto: 'per poco tempo', colore: '#FF9B8F', punto: [0.02, 1.55, 0.10], verso: { dx: 400, dy: 60 }, versoV: { dx: 210, dy: 130 }, inizio: T_RID + 0.4, fine: F(3, -0.03) },
    { id: 'batte', titolo: 'Il cuore continua a battere', punto: v3(P.cuore), verso: { dx: 400, dy: 40 }, versoV: { dx: -130, dy: 260 }, inizio: T_RID + 1.8, fine: F(3, -0.03) },
    { id: 'torna', titolo: 'Il sangue torna al cervello', colore: '#7CFFB2', punto: [0.0, 1.54, 0.16], verso: { dx: -260, dy: -230 }, versoV: { dx: -250, dy: -260 }, inizio: T_REC + 0.3, fine: TP(5, 'episodi', 0.6) - 0.2 }];
  const SCENE = [{ nome: 'Il cervello ha bisogno di sangue', inizio: 0 }, { nome: 'Che cos’è uno svenimento', inizio: F(2, -0.02) }, { nome: 'Quando può accadere', inizio: F(3, -0.02) }, { nome: 'I segnali che lo precedono', inizio: F(4, -0.02) }, { nome: 'Da sdraiati', inizio: T_SDR }, { nome: 'Non risponde, non respira bene', inizio: F(6, -0.03) }, { nome: 'Non risponde, ma respira', inizio: F(7, -0.03) }, { nome: 'Si riprende, ma…', inizio: F(9, -0.03) }, { nome: 'Che cosa non fare', inizio: F(10, -0.03) }];

  function aggiorna(t, s2) {
    // il cambio fra in piedi e sdraiato avviene a corpo trasparente: nessuna caduta
    const velo = Math.min(clamp(Math.abs(t - T_SDR) / 0.45), clamp(Math.abs(t - VO) / 0.45)), giu = t >= T_SDR && t < VO; dentro.rotation.x = giu ? -Math.PI / 2 : 0; piano.visible = giu && velo > 0.02; piano.material.opacity = 0.5 * velo;
    TORACE.uResp.value = T.resp(t); const d = K.telecamera(CAM, t), int = ss(2.0, 3.6, d / (VERT ? 0.9 : 1)), capo = 1 - ss(1.3, 2.0, d);
    const rid = ss(T_RID, T_RID + 1.6, t) * (1 - ss(T_REC, T_REC + 2.2, t)); FLUSSI.corpo(K, T, t, velo, int, { fase: battito(t) });
    T.acc.cer.value = 0.55 * (1 - rid) * (fin(t, 0.6, F(2, 0.1), 0.6, 0.6) + fin(t, T_REC, VO - 0.5, 0.8, 0.4)); PARTI.cervello.material.color.setHex(0xf0b8bd).lerp(new THREE.Color(0x8a93b8), 0.75 * rid);
    CIR.aggiorna(corsa(t), { testa: mix(1, 0.16, rid), braccia: mix(1, 0.75, rid), gambe: 1, pancia: mix(1, 0.85, rid) }, velo, mix(capo > 0.5 ? 0.5 : 0.7, 1.55, int));
    FIGURE.elenco(K, s2, t, { titolo: 'Per esempio', inizio: TP(3, 'esempio', 0.1), fine: F(4, -0.04), voci: [['dopo molto tempo in piedi', TP(3, 'permanenza', 0.35)], ['per una reazione vagale', TP(3, 'reazione', 0.75)]], nota: ['cioè un riflesso del corpo', TP(3, 'vagale', 0.85) + 0.2] });
    FIGURE.elenco(K, s2, t, { titolo: 'Segnali tipici', inizio: F(4, 0.03), fine: T_SDR - 0.35, voci: [['pallore', TP(4, 'pallida', 0.35)], ['nausea', TP(4, 'nausea', 0.5)], ['sudorazione', TP(4, 'sudare', 0.6)], ['vista offuscata', TP(4, 'vedere', 0.75)]] });
    if (VERT) FIGURE.elenco(K, s2, t, { zona: { y: 950 }, titolo: 'Attenzione', colore: '#FF9B8F', inizio: TP(5, 'episodi', 0.6) - 0.2, fine: VO - 0.4, voci: [['non sempre è uno svenimento', TP(5, 'episodi', 0.6) + 0.2]] });
    else FIGURE.elenco(K, s2, t, { zona: { x: 665, y: 180 }, titolo: 'Attenzione', colore: '#FF9B8F', inizio: TP(5, 'episodi', 0.6) - 0.2, fine: VO - 0.4, voci: [['non sempre è uno svenimento', TP(5, 'episodi', 0.6) + 0.2]] });
    const Z = VERT ? { y: 850, h: 360 } : { y: 250, h: 480 }, fig = (f, i, e, x, y, k, xv, yv, kv) => FIGURE[f](s2, VERT ? xv : x, VERT ? yv : y, VERT ? kv : k, fin(t, i, e, 0.45, 0.35));
    K.azione(s2, t, { zona: VERT ? { y: 820, h: 400 } : Z, inizio: F(6, 0.06), fine: F(7, -0.04), simbolo: 'tel', titolo: '112 e rianimazione', righe: ['guidati dall’operatore'] }); fig('rianima', F(6, 0.06), F(7, -0.04), 1560, 640, 0.95, 730, 1125, 0.95);
    K.azione(s2, t, { zona: Z, inizio: F(7, 0.02), fine: F(8, -0.05), simbolo: 'tel', titolo: 'Chiama il 112', righe: ['e segui le indicazioni'] });
    const p8 = TP(8, 'rianimazione', 0.9) - 2.2; K.azione(s2, t, { zona: Z, inizio: F(8, 0.02), fine: p8 - 0.1, numero: '!', titolo: 'Su un fianco', righe: ['se non ha avuto un trauma'] }); fig('fianco', F(8, 0.02), p8 - 0.1, 1610, 635, 0.95, 800, 1030, 0.72);
    K.azione(s2, t, { zona: Z, inizio: p8 + 0.1, fine: F(9, -0.04), numero: '!', titolo: 'Non respira più bene?', righe: ['inizia la rianimazione'] }); fig('rianima', p8 + 0.1, F(9, -0.04), 1560, 640, 0.95, 820, 1145, 0.62);
    FIGURE.elenco(K, s2, t, { titolo: 'Chiama il 112 anche se…', inizio: F(9, 0.04), fine: F(10, -0.04), voci: [['è successo durante uno sforzo', TP(9, 'sforzo', 0.45) - 0.4], ['ha dolore al petto', TP(9, 'dolore', 0.55)], ['è caduta', TP(9, 'caduta', 0.7) - 0.3]] });
    K.azione(s2, t, { zona: Z, inizio: F(10, 0.03), fine: T_FINE + 0.3, numero: '!', titolo: 'Niente da bere', righe: VERT ? ['a chi non è', 'pienamente vigile'] : ['a chi non è pienamente vigile'] }); fig('nienteBere', F(10, 0.03), T_FINE + 0.3, 1660, 610, 0.82, 830, 1085, 0.85);
    K.chiusura(s2, t, T_FINE, { frase: 'Non risponde?\nControlla se respira' });
  }
  const EFF = []; for (const e of [[F(2, 0.08), 'passaggio'], [F(3, 0.05), 'passaggio'], [T_SDR, 'passaggio'], [VO, 'passaggio'], [T_FINE + 0.4, 'passaggio']]) EFF.push({ file: e[1], evento: e[0] });
  for (const s of SCHEDE) EFF.push({ file: 'scheda', evento: s.inizio + 0.12 }); for (const e of [F(6, 0.06) + 0.1, F(7, 0.02) + 0.1, F(10, 0.03) + 0.1]) EFF.push({ file: 'scheda', evento: e });
  window.__audio = { effetti: EFF, finale: T_FINE + 0.5, totale: TOTAL, sezioni: [0, F(2), F(3), F(4), F(5), F(6), F(9), T_FINE] };
  K.avvia(SCENE, aggiorna, SCHEDE);
})();
