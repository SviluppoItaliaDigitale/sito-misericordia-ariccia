/* scena.js — puntata 8 «Epilessia: i segnali elettrici del cervello». Cervello vero dell'atlante; rete di neuroni disegnata qui.
   I segnali sono palline che scorrono lungo i prolungamenti: nella crisi sono tanti e insieme. Nessun lampo e nessun lampeggio:
   i colori cambiano lentamente. Nessun tracciato da leggere. Alessandro Cuollo, 1/1/2027. */
(function () {
  'use strict';
  const K = window.CORPO(Object.assign({ titolo: 'Epilessia: i segnali elettrici del cervello', frasi: 10, coda: 5 }, window.TORACE.cfg));
  const { THREE, clamp, mix, morb, liscia: ss, fin, v3, P, F, TP, TOTAL, VERT, std, hash, dentro, KIT, PARTI } = K;
  const T_FINE = F(10, 0.74), T_CRI = TP(2, 'crisi', 0.1), T_CAL = F(4, -0.1);
  const T = TORACE.monta(K, TORACE.respiri([{ da: 0, a: TOTAL + 4, periodo: 4.4 }])), CIR = FLUSSI.circolo(K), corsa = FLUSSI.fase([[0, 0.32]]), battito = FLUSSI.fase([[0, 1.15]]);

  /* ============================================================ rete di neuroni, nella corteccia */
  const PM = v3([0.035, 1.575, 0.09]), UB = 0.0022, macro = new THREE.Group(); dentro.add(macro); macro.position.copy(PM); macro.scale.setScalar(UB);
  const mN = std(0x8fb4ff, { roughness: 0.45, emissive: 0x16306a }), mNu = std(0x2c4f9e), mS = std(0xFCEB0C, { roughness: 0.4, emissive: 0x9a8800, emissiveIntensity: 0.8 }), NORM = new THREE.Color(0x8fb4ff), CRI = new THREE.Color(0xff9b8f), SE = new THREE.Color(0xFCEB0C), SC = new THREE.Color(0xff7a66);
  const POS = (VERT ? [[-1.5, 2.3, 0], [1.4, 2.5, -0.8], [0.1, 1.1, 0.4], [-1.9, 0.1, -0.5], [1.9, 0.5, 0], [0.2, -0.9, -0.6], [-1.4, -1.9, 0.2], [1.5, -1.6, 0.3], [0.3, -2.9, -0.4]]
    : [[-4.6, 1.3, -0.4], [-4.3, -1.4, 0.2], [-2.3, 0.0, 0.3], [-0.9, 1.7, -0.7], [-0.6, -1.5, -0.3], [0.9, 0.3, 0.4], [2.5, 1.6, -0.2], [2.7, -1.3, 0.1], [4.5, 0.3, -0.5]]).map(v3);
  const LEG = []; POS.forEach((a, i) => POS.map((b, j) => [a.distanceTo(b), j]).sort((x, y) => x[0] - y[0]).slice(1, 4).forEach(([, j]) => { if (!LEG.some(l => l.i === j && l.j === i)) LEG.push({ i, j }); }));
  const assottiglia = (cur, r, n = 46, k = 12) => { const g = new THREE.TubeGeometry(cur, n, 1, k), p = g.attributes.position, c = new THREE.Vector3(); for (let a = 0; a <= n; a++) { cur.getPointAt(a / n, c); for (let b = 0; b <= k; b++) { const q = a * (k + 1) + b, w = r(a / n); p.setXYZ(q, c.x + (p.getX(q) - c.x) * w, c.y + (p.getY(q) - c.y) * w, c.z + (p.getZ(q) - c.z) * w); } } return g; };
  const aggiungi = (g, m, o = 3) => { const me = new THREE.Mesh(g, m); me.renderOrder = o; me.frustumCulled = false; macro.add(me); return me; };
  LEG.forEach((l, n) => { const a = POS[l.i], b = POS[l.j], d = b.clone().sub(a), lato = new THREE.Vector3(-d.y, d.x, 0.4 * d.length() * (hash(n) - 0.5)).multiplyScalar(0.16 * (hash(n * 3.1) > 0.5 ? 1 : -1)); l.cur = new THREE.CatmullRomCurve3([a, a.clone().addScaledVector(d, 0.33).add(lato), a.clone().addScaledVector(d, 0.68).addScaledVector(lato, -0.5), b.clone().addScaledVector(d, -0.42 / d.length())]); l.lung = l.cur.getLength();
    aggiungi(assottiglia(l.cur, u => mix(0.17, 0.055, ss(0, 0.45, u)) + 0.055 * ss(0.90, 1, u)), mN); });
  POS.forEach((p, i) => { const g = new THREE.SphereGeometry(0.40, 40, 28), q = g.attributes.position; for (let k = 0; k < q.count; k++) { const x = q.getX(k), y = q.getY(k), z = q.getZ(k), w = 1 + 0.10 * Math.sin(9 * x + i) * Math.sin(8 * y + 2 * i) + 0.07 * Math.sin(10 * z); q.setXYZ(k, x * w, y * w, z * w); } g.computeVertexNormals(); aggiungi(g, mN).position.copy(p);
    for (let k = 0; k < 4; k++) { const an = hash(i * 7 + k) * 6.283, L = 0.75 + 0.5 * hash(i * 3 + k * 5), d = new THREE.Vector3(Math.cos(an), Math.sin(an), 0.7 * (hash(i + k * 9) - 0.5)).normalize(); aggiungi(assottiglia(new THREE.CatmullRomCurve3([p, p.clone().addScaledVector(d, L * 0.55).add(v3([0.1 * Math.sin(k), 0.1, 0])), p.clone().addScaledVector(d, L)]), u => mix(0.15, 0.022, Math.sqrt(u)), 24), mN); } });
  const PER = 7, NS = LEG.length * PER, seg = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 16, 12), mS, NS); seg.frustumCulled = false; seg.renderOrder = 5; macro.add(seg); const fSeg = K.sfuma(seg); const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _v = new THREE.Vector3();
  const crisi = t => ss(T_CRI, T_CRI + 2.5, t) * (1 - ss(T_CAL, T_CAL + 1, t));
  function segnali(t, cr) { let k = 0; LEG.forEach((l, n) => { for (let i = 0; i < PER; i++) { const solo = i === 0, vel = 0.42 / Math.max(1, l.lung * 0.5), u = ((t * vel + (solo ? hash(n * 5.3) : mix(hash(n * 5.3), 0, 0) + i * 0.085 * 1.6)) % 1 + 1) % 1, q = solo ? 1 : clamp((cr - 0.12 * i) / 0.25); l.cur.getPointAt(u, _v); _s.setScalar(0.118); fSeg(k, q * clamp(u / 0.06) * clamp((1 - u) / 0.05)); _m.compose(_v, _q, _s); seg.setMatrixAt(k++, _m); } }); fSeg.fine(); seg.instanceMatrix.needsUpdate = true; }

  /* ============================================================ telecamera */
  const cH = [VERT ? 0 : -0.03, 1.46, 0.06], cM = PM.toArray().map((v, i) => i === 1 && VERT ? v - 0.0028 : v), M1 = F(1, 0.34), E1 = F(3, -0.05), dM = VERT ? 0.0395 : 0.0290;
  const CAM = K.riempi([
    { t: 0, c: cH, az: -28, el: 5, d: 1.15, dv: 1.0 },
    { t: M1, az: -6, el: 4, d: 0.90, facilita: 'lineare' },
    { t: M1 + 1.3, c: cM, az: 0, el: 3, d: dM, dv: 1 },
    { t: F(2, 0.0), az: 6, el: 5, d: dM * 0.97, facilita: 'lineare' },
    { t: E1, az: -6, el: 4, d: dM * 0.95, facilita: 'lineare' },
    { t: F(3, 0.14), c: VERT ? [0, 1.14, 0.06] : [0.34, 1.27, 0.06], az: 14, el: 3, d: 2.5, dv: 1.0 },
    { t: F(7, -0.03), az: -22, el: 3, d: 2.4, facilita: 'lineare' },
    { t: F(10, 0.66), az: 20, el: 3, d: 2.35, facilita: 'lineare' },
    { t: TOTAL, az: 40, el: 5, d: 2.9 }]);

  /* ============================================================ schede */
  const mac = (p, o) => Object.assign({ gruppo: macro, punto: p }, o), SX = VERT ? 0 : 2, A0 = LEG.find(l => l.i === (VERT ? 2 : 5)) || LEG[4];
  const SCHEDE = [
    { id: 'cervello', titolo: 'Cervello', sotto: 'reti di cellule nervose', punto: [0.03, 1.58, 0.10], verso: { dx: 420, dy: 30 }, versoV: { dx: 130, dy: 300 }, inizio: TP(1, 'cervello', 0.03), fine: M1 + 0.2 },
    mac(POS[SX], { id: 'neurone', titolo: 'Cellula nervosa', verso: { dx: VERT ? 0 : -60, dy: 290 }, versoV: { dx: 190, dy: -130 }, inizio: M1 + 1.3, fine: F(2, -0.05) }),
    mac(A0.cur.getPointAt(0.5), { id: 'segnale', titolo: 'Segnali', sotto: 'elettrici e chimici', verso: { dx: 300, dy: 260 }, versoV: { dx: 190, dy: 220 }, inizio: TP(1, 'segnali', 0.7), fine: F(2, -0.05) }),
    mac(POS[VERT ? 4 : 6], { id: 'crisi', titolo: 'Attività anomala', sotto: 'troppi segnali insieme', colore: '#FF9B8F', verso: { dx: 300, dy: -60 }, versoV: { dx: 60, dy: -230 }, inizio: TP(2, 'anomala', 0.5) - 0.2, fine: E1 })];
  const SCENE = [{ nome: 'Una rete che comunica', inizio: 0 }, { nome: 'Che cos’è una crisi', inizio: F(2, -0.02) }, { nome: 'Non tutte le crisi sono uguali', inizio: F(3, -0.03) }, { nome: 'Una sola crisi', inizio: F(4, -0.03) }, { nome: 'Che cosa fare', inizio: F(5, -0.03) }, { nome: 'Che cosa non fare', inizio: F(6, -0.03) }, { nome: 'Quando chiamare il 112', inizio: F(7, -0.03) }, { nome: 'Alla fine della crisi', inizio: F(8, -0.03) }, { nome: 'Rispetto, non stigma', inizio: F(10, -0.03) }];

  function aggiorna(t, s2) {
    TORACE.uResp.value = T.resp(t); const d = K.telecamera(CAM, t), lon = ss(0.08, 0.40, d), cr = crisi(t); FLUSSI.corpo(K, T, t, lon, 0.4, { fase: battito(t) });
    T.acc.cer.value = 0.4; CIR.aggiorna(corsa(t), {}, lon, d < 1.4 ? 0.5 : 0.9);
    const vis = 1 - ss(0.06, 0.20, d); macro.visible = vis > 0.01; if (macro.visible) { for (const m of [mN, mS]) { m.opacity = vis; m.depthWrite = vis > 0.6; } mN.color.copy(NORM).lerp(CRI, 0.75 * cr); mN.emissive.setHex(0x16306a).lerp(new THREE.Color(0x5a1c18), cr); mS.color.copy(SE).lerp(SC, 0.0 * cr); segnali(t, cr); }
    FIGURE.elenco(K, s2, t, { titolo: 'Può esserci', inizio: TP(3, 'alcune', 0.2), fine: F(4, -0.04), voci: [['movimenti involontari', TP(3, 'movimenti', 0.3)], ['perdita di coscienza', TP(3, 'perdita', 0.45)], ['sguardo fisso', TP(3, 'sguardo', 0.7)], ['sintomi più circoscritti', TP(3, 'sintomi', 0.85)]] });
    FIGURE.elenco(K, s2, t, { titolo: 'Una singola crisi', inizio: F(4, 0.03), fine: F(5, -0.04), voci: [['non è sempre epilessia', TP(4, 'necessariamente', 0.5)]], nota: ['lo stabilisce il medico', TP(4, 'epilessia', 0.8)] });
    const Z = VERT ? { y: 830, h: 380 } : { y: 250, h: 480 }, fig = (f, i, e, x, y, k, xv, yv, kv, g) => FIGURE[f](s2, VERT ? xv : x, VERT ? yv : y, VERT ? kv : k, fin(t, i, e, 0.45, 0.35), g), a1 = TP(5, 'allontana', 0.2) - 0.55, a2 = TP(5, 'proteggi', 0.42) - 0.05, a3 = TP(5, 'osserva', 0.82) - 0.3;
    K.azione(s2, t, { zona: Z, inizio: a1, fine: a2 - 0.1, numero: '1', titolo: 'Allontana gli oggetti', righe: ['che possono ferirla'] });
    K.azione(s2, t, { zona: Z, inizio: a2, fine: a3 - 0.1, numero: '2', titolo: 'Proteggi la testa', righe: ['senza immobilizzare la persona'] }); fig('cuscino', a2, a3 - 0.1, 1560, 660, 0.95, 740, 1145, 0.95);
    K.azione(s2, t, { zona: Z, inizio: a3, fine: F(6, -0.04), numero: '3', titolo: 'Guarda l’ora', righe: ['e osserva quanto dura'] }); fig('orologio', a3, F(6, -0.04), 1690, 620, 0.85, 820, 1090, 0.95, clamp((t - a3) / (F(6) - a3)) * 0.4);
    K.azione(s2, t, { zona: Z, inizio: F(6, 0.03), fine: F(7, -0.04), numero: '!', titolo: 'Niente in bocca', righe: ['e non bloccare i movimenti'] }); fig('nienteBocca', F(6, 0.03), F(7, -0.04), 1670, 620, 0.82, 820, 1090, 0.85);
    FIGURE.elenco(K, s2, t, { titolo: 'Chiama il 112 se…', passo: VERT ? 62 : 72, inizio: F(7, 0.03), fine: F(8, -0.04), voci: [['è una prima crisi', TP(7, 'prima', 0.2) - 0.3], ['dura più di cinque minuti', TP(7, 'dura', 0.32)], ['si ripete', TP(7, 'ripete', 0.5) - 0.2], ['non si riprende', TP(7, 'riprende', 0.65) - 0.4], ['è ferita o respira male', TP(7, 'lesione', 0.8) - 0.1]] });
    K.azione(s2, t, { zona: Z, inizio: F(8, 0.03), fine: F(9, -0.05), numero: '4', titolo: 'Controlla il respiro', righe: ['e segui le indicazioni', 'dei soccorsi'] });
    const p9 = TP(9, 'inizia', 0.85) - 1.9; K.azione(s2, t, { zona: Z, inizio: F(9, 0.02), fine: p9 - 0.1, numero: '5', titolo: 'Mettila su un fianco', righe: ['se respira normalmente', 'e non ha avuto un trauma'] }); fig('fianco', F(9, 0.02), p9 - 0.1, 1640, 648, 0.74, 830, 1010, 0.58);
    K.azione(s2, t, { zona: Z, inizio: p9 + 0.1, fine: F(10, -0.04), numero: '!', titolo: 'Non respira bene?', righe: ['inizia la rianimazione'] }); fig('rianima', p9 + 0.1, F(10, -0.04), 1560, 660, 0.90, 820, 1145, 0.62);
    FIGURE.elenco(K, s2, t, { titolo: 'Ha bisogno di', inizio: TP(10, 'sicurezza', 0.25) - 0.5, fine: T_FINE + 0.3, voci: [['sicurezza', TP(10, 'sicurezza', 0.25)], ['rispetto', TP(10, 'rispetto', 0.35)], ['assistenza', TP(10, 'assistenza', 0.45) - 0.35]] });
    K.chiusura(s2, t, T_FINE, { frase: 'Proteggi la testa,\nguarda l’ora, resta vicino' });
  }
  const EFF = []; for (const e of [[M1 + 0.6, 'tuffo'], [T_CRI + 0.8, 'passaggio'], [F(3, 0.04), 'tuffo'], [T_FINE + 0.4, 'passaggio']]) EFF.push({ file: e[1], evento: e[0] });
  for (const s of SCHEDE) EFF.push({ file: 'scheda', evento: s.inizio + 0.12 }); for (const e of [TP(5, 'allontana', 0.2) - 0.2, TP(5, 'proteggi', 0.42) - 0.2, TP(5, 'osserva', 0.82) - 0.2, F(6, 0.03) + 0.1, F(8, 0.03) + 0.1]) EFF.push({ file: 'scheda', evento: e });
  window.__audio = { effetti: EFF, finale: T_FINE + 0.5, totale: TOTAL, sezioni: [0, F(2), F(3), F(4), F(5), F(6), F(8), T_FINE] };
  K.avvia(SCENE, aggiorna, SCHEDE);
})();
