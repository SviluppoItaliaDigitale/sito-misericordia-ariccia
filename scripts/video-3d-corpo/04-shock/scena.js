/* scena.js — puntata 4 «Shock: quando agli organi non arriva abbastanza ossigeno». Corpo, cuore e vasi veri (torace.js),
   sangue che scorre e vasi ingranditi (flussi.js). Tre cause: meno sangue, vasi troppo dilatati, cuore che pompa meno.
   Nessuna scena cruenta, nessuna soglia di pressione o battito. Alessandro Cuollo, 1/1/2027. */
(function () {
  'use strict';
  const K = window.CORPO(Object.assign({ titolo: 'Shock: quando agli organi arriva poco ossigeno', frasi: 9, coda: 5 }, window.TORACE.cfg));
  const { THREE, clamp, mix, morb, liscia: ss, fin, v3, P, F, TP, TOTAL, VERT, std, dentro, KIT, testo, pannello, PARTI } = K;
  const T_FINE = F(9, 0.70), T_CALO = TP(2, 'riesce', 0.45) - 0.4, T_C1 = TP(3, 'perdita', 0.30) - 0.5, T_C2 = TP(3, 'reazione', 0.58) - 0.4, T_C3 = TP(3, 'problema', 0.82) - 0.4, T_ACC = TP(4, 'accelerare', 0.25) - 0.3, T_RID = TP(4, 'ridurre', 0.42) - 0.3, T_VIT = TP(4, 'mantenere', 0.70) - 0.3, T_PEG = TP(9, 'peggiorare', 0.15) - 0.3;
  const T = TORACE.monta(K, TORACE.respiri([{ da: 0, a: F(4), periodo: 4.4 }, { da: F(4), a: TOTAL + 4, periodo: 3.0, alto: 0.8, ins: 0.42 }]));
  const CIR = FLUSSI.circolo(K), battito = FLUSSI.fase([[0, 1.15], [T_ACC, 1.15], [T_ACC + 2.5, 1.75]]), corsa = FLUSSI.fase([[0, 0.34], [T_CALO, 0.34], [T_CALO + 1.5, 0.16], [F(3), 0.16], [F(4, 0.02), 0.30], [T_PEG, 0.26], [T_PEG + 3, 0.12]]);

  /* ============================================================ le tre cause, ingrandite */
  const CU = v3(P.cuore), UB = 0.004, macro = new THREE.Group(); dentro.add(macro); macro.position.copy(CU); macro.scale.setScalar(UB);
  const DX = VERT ? 0 : 4.1, DY = VERT ? 2.95 : 0, VX = VERT ? -2.3 : 0, V1 = FLUSSI.vaso(K, macro, { seme: 1, lungo: 1.7, globuli: 50 }), V2 = FLUSSI.vaso(K, macro, { seme: 2, lungo: 1.7, globuli: 50, corsa: VERT ? 0.02 : 0.22, sotto: !VERT });
  V1.g.position.set(VX - DX, DY, 0); V2.g.position.set(VX, 0, 0);
  const cuore = new THREE.Group(); macro.add(cuore); cuore.position.set(VX + DX, VERT ? -2.80 : 0, 0); const KC = (VERT ? 1.95 : 2.7) / 0.115, MC = [];
  T.CUORE.forEach(n => { const o = PARTI[n], m = std(o.material.color.getHex(), { emissive: o.material.color.clone(), emissiveIntensity: 0.12 }), me = new THREE.Mesh(o.geometry, m); me.position.copy(CU).multiplyScalar(-KC); me.scale.setScalar(KC); me.frustumCulled = false; me.renderOrder = 3; cuore.add(me); MC.push(m); });
  const fv = FLUSSI.fase([[0, 1.3]]), f1 = FLUSSI.fase([[0, 1.3], [T_C1, 1.3], [T_C1 + 1.5, 0.7]]), f2 = FLUSSI.fase([[0, 1.3], [T_C2, 1.3], [T_C2 + 1.5, 0.45]]);

  /* ============================================================ telecamera */
  const M1 = F(3, 0.10), E1 = F(4, -0.05), cT = VERT ? [0, 0.99, 0.08] : [-0.30, 0.83, 0.08], cB = [CU.x, CU.y - (VERT ? 0.12 * UB : 0), CU.z], dB = VERT ? 0.106 : 0.0555;
  const CAM = K.riempi([
    { t: 0, c: cT, az: -24, el: 4, d: 4.7, dv: 0.86 },
    { t: F(1, 0.34), c: [VERT ? 0.01 : -0.10, 1.24, 0.10], az: -8, el: 3, d: VERT ? 1.35 : 1.62, dv: 1.1 },
    { t: F(1, 0.55), az: 0, el: 3, d: VERT ? 1.30 : 1.55, facilita: 'lineare' },
    { t: F(2, 0.12), c: cT, az: 14, el: 4, d: 4.5, dv: 0.86 },
    { t: F(3, -0.02), az: 26, el: 4, d: 4.3, facilita: 'lineare' },
    { t: M1 + 0.9, c: cB, az: 0, el: 3, d: dB, dv: 1 },
    { t: E1, az: -5, el: 5, d: dB * 0.97, facilita: 'lineare' },
    { t: F(4, 0.14), c: cT, az: -16, el: 4, d: 4.4, dv: 0.86 },
    { t: F(5, VERT ? -0.04 : -0.11), az: 12, el: 4, d: 4.2, facilita: 'lineare' },
    { t: F(5, VERT ? 0.14 : 0.06), c: VERT ? [0, 1.14, 0.06] : [0.34, 1.27, 0.06], az: 16, el: 3, d: 2.5, dv: 1.0 },
    { t: F(9, -0.03), az: -22, el: 3, d: 2.35, facilita: 'lineare' },
    { t: F(9, 0.14), c: cT, az: -8, el: 4, d: 4.5, dv: 0.86 },
    { t: TOTAL, az: 34, el: 5, d: 4.7, facilita: 'lineare' }]);

  /* ============================================================ schede */
  const mac = (x, y, o) => Object.assign({ gruppo: macro, punto: typeof x === 'function' ? t => v3(x(t)) : v3([x, y, 0]) }, o), su = VERT ? { dx: 0, dy: -10 } : null;
  const SCHEDE = [
    { id: 'cuore', titolo: 'Il cuore', sotto: 'spinge il sangue', punto: CU, verso: { dx: 370, dy: -40 }, versoV: { dx: 200, dy: 250 }, inizio: TP(1, 'spinge', 0.08) + 0.1, fine: F(1, 0.60) },
    { id: 'poco', titolo: 'Arriva meno sangue', sotto: 'quindi meno ossigeno ai tessuti', colore: '#FF9B8F', punto: VERT ? [0.03, 1.60, 0.1] : K.A.percorsi[5].punti[190], verso: { dx: 370, dy: 30 }, versoV: { dx: 190, dy: -120 }, inizio: T_CALO + 0.5, fine: F(3, -0.03) },
    mac(VERT ? -0.75 : -DX, VERT ? DY : -1.0, { id: 'c1', titolo: 'Meno sangue nei vasi', sotto: 'per esempio un’emorragia', colore: '#FF9B8F', verso: { dx: 0, dy: 165 }, versoV: { dx: 330, dy: 0 }, inizio: T_C1, fine: E1 }),
    mac(t => (VERT ? [-0.75, 0, 0] : [0, mix(1, 1.38, ss(T_C2, T_C2 + 1.5, t)) + 0.075, 0]), null, { id: 'c2', titolo: 'Vasi dilatati, esce liquido', sotto: 'grave reazione allergica', colore: '#FF9B8F', verso: { dx: 0, dy: -185 }, versoV: { dx: 330, dy: 0 }, inizio: T_C2 + 0.15, fine: E1 - 0.12 }),
    mac(VERT ? -1.40 : DX, VERT ? -2.80 : -0.75, { id: 'c3', titolo: 'Il cuore pompa meno', sotto: 'problema cardiaco', colore: '#FF9B8F', verso: { dx: 0, dy: 205 }, versoV: { dx: 330, dy: 0 }, inizio: T_C3, fine: E1 }),
    { id: 'batt', titolo: 'Battito più veloce', punto: CU, verso: { dx: 370, dy: -30 }, versoV: { dx: 220, dy: 120 }, inizio: T_ACC, fine: F(5, VERT ? -0.06 : -0.12) },
    { id: 'pelle', titolo: 'Meno flusso', sotto: 'a pelle, braccia e gambe', colore: '#FF9B8F', punto: K.A.percorsi[5].punti[VERT ? 155 : 170], verso: { dx: 370, dy: 60 }, versoV: { dx: 290, dy: 10 }, inizio: T_RID, fine: F(5, VERT ? -0.06 : -0.12) },
    { id: 'vitali', titolo: 'Cervello', sotto: 'servito a lungo, come il cuore', colore: '#7CFFB2', punto: [-0.03, 1.55, 0.1], verso: { dx: -480, dy: 40 }, versoV: { dx: -250, dy: -135 }, inizio: T_VIT, fine: F(5, VERT ? -0.06 : -0.12) },
    { id: 'ovunque', titolo: 'Meno sangue ovunque', sotto: 'anche al cervello', colore: '#FF9B8F', punto: [-0.03, 1.55, 0.1], verso: { dx: -480, dy: 40 }, versoV: { dx: -250, dy: -135 }, inizio: TP(9, 'peggiorare', 0.2) - 0.2, fine: T_FINE - 0.15 }];
  const SCENE = [{ nome: 'Cuore, vasi e organi', inizio: 0 }, { nome: 'Che cos’è lo shock', inizio: F(2, -0.02) }, { nome: 'Perché può succedere', inizio: F(3, -0.02) }, { nome: 'La risposta del corpo', inizio: F(4, -0.03) }, { nome: 'I segnali d’allarme', inizio: F(5, -0.03) }, { nome: 'Che cosa fare', inizio: F(6, -0.03) }, { nome: 'Può peggiorare in fretta', inizio: F(9, -0.03) }];
  const SEGNI = [['pallore', 'pallore'], ['sudorazione', 'sudorazione'], ['debolezza', 'debolezza'], ['confusione', 'confusione'], ['respiro accelerato', 'respiro']];
  function segni(c, t) { const a = fin(t, TP(5, 'pallore', 0) - 0.5, F(6, -0.05), 0.45, 0.4); if (a <= 0.001) return; const Z = VERT ? { x: 110, y: 790, w: 830, r: 66 } : { x: 1230, y: 230, w: 590, r: 74 };
    c.save(); c.globalAlpha = a; pannello(c, Z.x, Z.y, Z.w, 150 + SEGNI.length * Z.r); testo(c, 'Possono essere segnali', Z.x + 34, Z.y + 56, 34, 800, KIT.giallo);
    SEGNI.forEach(([s, p], i) => { const b = morb((t - TP(5, p, 0.1 * i) + 0.15) / 0.4); c.globalAlpha = a * b; const y = Z.y + 76 + i * Z.r + 46 + (1 - b) * 14; c.fillStyle = KIT.giallo; c.beginPath(); c.arc(Z.x + 50, y - 12, 9, 0, 7); c.fill(); testo(c, s, Z.x + 80, y, 37, 700, '#FFFFFF'); });
    c.globalAlpha = a * morb((t - TP(5, 'permettono', 0.7)) / 0.4); testo(c, 'Da soli non bastano per una diagnosi', Z.x + 34, Z.y + 118 + SEGNI.length * Z.r, K.entra(c, 'Da soli non bastano per una diagnosi', 30, 600, Z.w - 68), 600, 'rgba(255,255,255,.92)'); c.restore(); }

  function aggiorna(t, s2) {
    TORACE.uResp.value = T.resp(t); const d = K.telecamera(CAM, t), lon = ss(0.14, 0.5, d), int = ss(2.0, 3.6, d / (VERT ? 0.86 : 1)), fa = battito(t);
    const calo = ss(T_CALO, T_CALO + 1.5, t) * (1 - ss(F(3, 0.1), F(3, 0.3), t)), rid = ss(T_RID, T_RID + 2, t), peg = ss(T_PEG, T_PEG + 3, t);
    T.aspetto(t, { tor: 0.45 * (1 - int), fuori: 1, lon, pelle: lon, fase: fa, forza: 1 - 0.35 * calo - 0.3 * peg }); T.aria(0, 0, 0.001);
     K.opacita('costole', 0.34 * lon); K.opacita('colonna', 0.4 * lon); for (const n of T.LOBI) K.opacita(n, 0.16 * lon); K.opacita('diaframma', 0.22 * lon); K.opacita('trachea', 0.35 * lon); K.opacita('laringe', 0.35 * lon);
    K.opacita('arterie', 0.42 * lon); K.opacita('vene', 0.34 * lon); K.opacita('arterie_polm', 0.3 * lon); K.opacita('vene_polm', 0.3 * lon);
    T.acc.cuo.value = 0.5 * fin(t, TP(1, 'spinge', 0.08), F(1, 0.6), 0.4, 0.5) + 0.5 * fin(t, T_ACC, F(5, -0.06), 0.4, 0.5); T.acc.cer.value = 0.6 * fin(t, T_VIT, F(5, -0.06), 0.4, 0.5) * (1 - peg);
    const per = k => clamp(k * (1 - 0.72 * peg)); CIR.aggiorna(corsa(t), { testa: per(mix(1, 0.45, calo) * mix(1, 0.92, rid)), braccia: per(mix(1, 0.25, calo) * mix(1, 0.28, rid)), gambe: per(mix(1, 0.25, calo) * mix(1, 0.28, rid)), pancia: per(mix(1, 0.35, calo) * mix(1, 0.45, rid)) }, lon, mix(0.7, 1.55, int));
    const vis = 1 - ss(0.13, 0.30, d); macro.visible = vis > 0.01; if (macro.visible) { const a1 = ss(T_C1, T_C1 + 1.5, t), a2 = ss(T_C2, T_C2 + 1.5, t), a3 = ss(T_C3, T_C3 + 1.2, t);
      V1.aggiorna({ t, f: f1(t), pieno: mix(1, 0.30, a1), vis }); V2.aggiorna({ t, f: f2(t), cal: mix(1, 1.38, a2), pieno: 1, esce: a2, vis });
      MC.forEach(m => { m.opacity = vis; m.depthWrite = vis > 0.6; }); const ph = (t * 1.2) % 1; cuore.scale.setScalar(1 - mix(0.10, 0.025, a3) * Math.exp(-Math.pow((ph - 0.3) / 0.12, 2))); }
    segni(s2, t); const Z = VERT ? {} : { y: 270, h: 380 };
    K.azione(s2, t, { zona: Z, inizio: TP(6, 'chiama', 0) - 0.3, fine: F(7, -0.04), simbolo: 'tel', titolo: 'Chiama il 112', righe: ['non lasciare sola la persona', 'e segui l’operatore'] });
    const p7 = TP(7, 'respira', 0.45) - 0.4; K.azione(s2, t, { zona: Z, inizio: F(7, 0.02), fine: p7 - 0.1, numero: '!', titolo: 'Sdraiata, al caldo', righe: ['sulla schiena'] }); FIGURE.sdraiata(s2, VERT ? 720 : 1510, VERT ? 1140 : 595, 0.85, fin(t, F(7, 0.02), p7 - 0.1, 0.45, 0.35));
    K.azione(s2, t, { zona: Z, inizio: p7 + 0.1, fine: F(8, -0.04), numero: '!', titolo: 'Respira male?', righe: ['o ha dolore al petto: lasciala', 'nella posizione in cui sta meglio'] });
    K.azione(s2, t, { zona: Z, inizio: F(8, 0.0), fine: F(9, -0.04), numero: '!', titolo: 'Premi sulla ferita', righe: ['se l’emorragia è importante:', 'pressione diretta, senza mollare'] });
    K.chiusura(s2, t, T_FINE, { frase: 'Anche se parla ancora,\nnon aspettare' });
  }
  const EFF = T.respiriEffetti(0); for (const e of [[F(1, 0.1), 'passaggio'], [F(2, 0.0), 'passaggio'], [M1, 'tuffo'], [F(4, 0.0), 'tuffo'], [F(5, 0.02), 'passaggio'], [F(9, 0.02), 'passaggio'], [T_FINE + 0.4, 'passaggio']]) EFF.push({ file: e[1], evento: e[0] });
  for (const s of SCHEDE) EFF.push({ file: 'scheda', evento: s.inizio + 0.12 }); for (const e of [TP(6, 'chiama', 0) - 0.2, F(8, 0) + 0.1]) EFF.push({ file: 'scheda', evento: e });
  window.__audio = { effetti: EFF, finale: T_FINE + 0.5, totale: TOTAL, sezioni: [0, F(2), F(3), F(4), F(5), F(6), F(9), T_FINE] };
  K.avvia(SCENE, aggiorna, SCHEDE);
})();
