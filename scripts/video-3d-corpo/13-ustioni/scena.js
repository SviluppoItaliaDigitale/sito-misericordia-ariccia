/* scena.js — puntata 13 «Ustioni: che cosa succede alla pelle». Blocco di pelle ingrandito (pelle.js): strati, vasi, nervi,
   ghiandole; l'ustione scende di strato in strato. Nessuna ferita realistica. Alessandro Cuollo, 1/1/2027. */
(function () {
  'use strict';
  const K = window.CORPO(Object.assign({ senzaCervello: true, titolo: 'Ustioni: che cosa succede alla pelle', firmaFondo: true, frasi: 11, coda: 5 }, window.TORACE.cfg));
  const { THREE, clamp, mix, liscia: ss, fin, v3, F, TP, TOTAL, VERT, std, hash, dentro } = K;
  const T_FINE = F(11, 0.55), T = TORACE.monta(K, TORACE.respiri([{ da: 0, a: TOTAL + 4, periodo: 4.4 }])), CIR = FLUSSI.circolo(K), corsa = FLUSSI.fase([[0, 0.32]]), battito = FLUSSI.fase([[0, 1.15]]), fl = FLUSSI.fase([[0, 0.28]]);
  const PM = v3([0.262, 1.02, 0.115]), UB = 0.0028, macro = new THREE.Group(); dentro.add(macro); macro.position.copy(PM); macro.scale.setScalar(UB); const B = PELLE.crea(K, macro, { largo: VERT ? 5.6 : 9.6 });
  const T_PRO = TP(4, 'protegge', 0.15) - 0.3, T_TEM = TP(4, 'temperatura', 0.5) - 1.0, T_TOC = TP(4, 'percepire', 0.75) - 0.3, T_SUP = TP(5, 'superficiale', 0.45) - 0.9, T_PROF = TP(5, 'danneggiare', 0.65) - 0.2, FP = F(6, 0.98);

  /* ============================================================ nervo che arriva sotto l'epidermide, tocco e impulsi; corpuscoli respinti */
  const NX = VERT ? 0.55 : 0.75, mN = std(0xf3d34a, { roughness: 0.5, emissive: 0xf3d34a, emissiveIntensity: 0.22 }), rami = [[[NX - 1.1, -1.5, 0.20], [NX - 0.75, -0.9, 0.22], [NX - 0.25, -0.1, 0.22], [NX - 0.08, 0.55, 0.22], [NX, 1.08, 0.20]], [[NX - 0.25, -0.1, 0.22], [NX - 0.50, 0.40, 0.22], [NX - 0.62, 0.95, 0.20]], [[NX - 0.25, -0.1, 0.22], [NX + 0.20, 0.30, 0.22], [NX + 0.52, 0.92, 0.20]]].map(p => new THREE.CatmullRomCurve3(p.map(v3)));
  rami.forEach((c, i) => FLUSSI.tubo(K, macro, c, mN, 60, 10, 7).raggio(u => (i ? 0.034 : 0.052) * (1 - 0.45 * u)));
  const gP = new THREE.SphereGeometry(1, 18, 12), mI = std(0xffffff, { emissive: 0xffffff, emissiveIntensity: 0.7 }), imp = FLUSSI.tanti(K, macro, gP, mI, 5, 8), mT = std(0x8fd3f5, { roughness: 0.35, emissive: 0x2b79a8, emissiveIntensity: 0.35 }), dito = new THREE.Mesh(gP, mT); dito.renderOrder = 8; macro.add(dito);
  const mG = std(0x8fe0a8, { roughness: 0.5, emissive: 0x2f8a52, emissiveIntensity: 0.3 }), germi = FLUSSI.tanti(K, macro, new THREE.IcosahedronGeometry(1, 0), mG, 9, 8), _v = new THREE.Vector3();
  const livello = t => ss(T_SUP, T_SUP + 1.4, t) + 1.0 * ss(T_PROF, T_PROF + 1.5, t) + 1.0 * ss(T_PROF + 1.8, T_PROF + 3.4, t), UX = VERT ? 0.1 : 0.15;

  /* ============================================================ telecamera */
  const cT = VERT ? [0, 0.87, 0.08] : [-0.30, 0.83, 0.08], cM = [PM.x, PM.y + (VERT ? -0.45 : 0.30) * UB, PM.z], M1 = F(2, -0.06), E1 = F(7, -0.04), dM = VERT ? 0.0400 : 0.0420, cD = VERT ? [0, 1.20, 0.06] : [0.34, 1.24, 0.06];
  const CAM = K.riempi([
    { t: 0, c: cT, az: -26, el: 4, d: 4.6, dv: 0.86 }, { t: F(1, 0.75), az: -4, el: 4, d: 4.1, facilita: 'lineare' },
    { t: M1 + 1.2, c: cM, az: -6, el: 9, d: dM, dv: 1 }, { t: F(3, 0.98), az: 8, el: 11, d: dM * 0.95, facilita: 'lineare' },
    { t: F(4, 0.98), az: -8, el: 10, d: dM * 0.97, facilita: 'lineare' }, { t: F(5, 0.98), az: 8, el: 9, d: dM * 0.94, facilita: 'lineare' }, { t: E1, az: -5, el: 11, d: dM * 0.98, facilita: 'lineare' },
    { t: E1 + 1.5, c: cD, az: 20, el: 3, d: VERT ? 2.6 : 2.5, dv: 1.0 }, { t: F(9, 0.10), az: -22, el: 4, d: 2.3, facilita: 'lineare' }, { t: F(10, 0.98), az: 24, el: 3, d: 2.5, facilita: 'lineare' },
    { t: F(11, 0.5), c: cT, az: 0, el: 4, d: 4.0, dv: 0.86 }, { t: TOTAL, az: 30, el: 5, d: 4.3, facilita: 'lineare' }]);

  /* ============================================================ schede */
  const mac = (p, o) => Object.assign({ gruppo: macro, punto: Array.isArray(p) ? v3(p) : p }, o), XL = VERT ? -1.7 : -3.3, XR = VERT ? 1.9 : 3.4, fS = F(4, -0.06), AN = B.ANSE[VERT ? 2 : 5][1].getPointAt(0.55), GX = B.GH[0];
  const SCHEDE = [
    mac([VERT ? XL : -2.0, 1.52, 0.02], { id: 'epidermide', titolo: 'Epidermide', sotto: 'lo strato più superficiale', verso: { dx: 190, dy: -165 }, versoV: { dx: 30, dy: -230 }, inizio: TP(2, 'epidermide', 0.1) - 0.1, fine: fS }),
    mac([VERT ? 1.2 : XL + 0.1, 0.35, 0.02], { id: 'derma', titolo: 'Derma', verso: { dx: -230, dy: 30 }, versoV: { dx: 70, dy: -330 }, inizio: TP(2, 'derma', 0.55) - 0.2, fine: fS }),
    mac([AN.x, AN.y, 0.2], { id: 'vasi', titolo: 'Vasi', verso: { dx: 250, dy: -190 }, versoV: { dx: 110, dy: 330 }, inizio: TP(2, 'vasi', 0.75) - 0.2, fine: F(3, -0.02) }),
    mac(rami[0].getPointAt(0.45), { id: 'nervi', titolo: 'Nervi', verso: { dx: 60, dy: 260 }, versoV: { dx: 20, dy: 330 }, inizio: TP(2, 'nervi', 0.85) - 0.2, fine: F(3, -0.02) }),
    mac([GX, -0.38, 0.25], { id: 'ghiandole', titolo: 'Ghiandole', verso: { dx: -90, dy: 230 }, versoV: { dx: -130, dy: 260 }, inizio: TP(2, 'ghiandole', 0.95) - 0.2, fine: F(3, -0.02) }),
    mac([VERT ? 0.2 : XR - 1.2, -1.25, 0.1], { id: 'sotto', titolo: 'Tessuto sottocutaneo', verso: { dx: 120, dy: 200 }, versoV: { dx: 120, dy: 170 }, inizio: TP(3, 'sottocutaneo', 0.7) - 0.3, fine: fS }),
    mac([VERT ? -1.4 : -2.4, 1.85, 0], { id: 'protegge', titolo: 'Ci protegge', verso: { dx: -250, dy: -150 }, versoV: { dx: -40, dy: -210 }, inizio: T_PRO, fine: F(4, 0.99) }),
    mac(t => v3([GX + (VERT ? 0 : 0.0), B.liv.sopra(GX, -0.1) - 1.0, 0.2]), { id: 'temp', titolo: 'Regola la temperatura', verso: { dx: -120, dy: 330 }, versoV: { dx: -60, dy: 380 }, inizio: T_TEM, fine: F(4, 0.99) }),
    mac(rami[0].getPointAt(0.97), { id: 'tatto', titolo: 'Ci fa sentire', sotto: 'ciò che ci tocca', verso: { dx: 360, dy: 190 }, versoV: { dx: 150, dy: 230 }, inizio: T_TOC + 0.5, fine: F(4, 0.99) }),
    mac([UX + 0.9, 1.5, 0.2], { id: 'sup', titolo: 'Solo la parte superficiale', verso: { dx: 380, dy: -130 }, versoV: { dx: 80, dy: -220 }, inizio: T_SUP - 0.5, fine: T_PROF + 0.35 }),
    mac([UX + 0.5, 0.2, 0.2], { id: 'prof', titolo: 'Strati più profondi', colore: '#FF9B8F', verso: { dx: 430, dy: 190 }, versoV: { dx: 90, dy: 400 }, inizio: T_PROF + 0.9, fine: FP }),
    mac([NX - 0.3, -0.15, 0.25], { id: 'dolore', titolo: 'Può colpire anche i nervi', sotto: 'poco dolore non vuol dire ustione lieve', colore: '#FF9B8F', verso: { dx: -500, dy: 170 }, versoV: { dx: 0, dy: -460 }, inizio: TP(6, 'dolore', 0.35) - 0.7, fine: FP })];
  const SCENE = [{ nome: 'Il confine con il mondo esterno', inizio: 0 }, { nome: 'Gli strati della pelle', inizio: F(2, -0.03) }, { nome: 'A che cosa serve la pelle', inizio: F(4, -0.03) }, { nome: 'Superficiale o profonda', inizio: F(5, -0.03) }, { nome: 'Il dolore può ingannare', inizio: F(6, -0.03) }, { nome: 'Che cosa fare subito', inizio: F(7, -0.03) }, { nome: 'Che cosa non fare', inizio: F(9, -0.03) }, { nome: 'Quando chiamare il 112', inizio: F(10, -0.03) }, { nome: 'Un organo vivo', inizio: F(11, -0.03) }];

  function aggiorna(t, s2) {
    TORACE.uResp.value = T.resp(t); const d = K.telecamera(CAM, t), lon = ss(0.06, 0.36, d), int = ss(2.0, 3.6, d / (VERT ? 0.86 : 1)); FLUSSI.corpo(K, T, t, lon, int, { fase: battito(t) }); CIR.aggiorna(corsa(t), {}, lon, mix(0.7, 1.5, int));
    const vis = 1 - ss(0.055, 0.15, d); macro.visible = vis > 0.01;
    if (macro.visible) { const ca = fin(t, T_TEM, F(5, -0.05), 0.8, 0.8); B.aggiorna({ t, f: fl(t), cal: 1 + 0.45 * ca, sudore: ca, vis }); mN.opacity = vis; B.ustione({ x: UX, liv: livello(t), vis: 1, vescica: ss(T_PROF + 0.6, T_PROF + 1.8, t) * (1 - ss(T_PROF + 2.0, T_PROF + 3.2, t)) });
      const q = t - T_TOC, su = ss(0, 0.6, q) * (1 - ss(F(5, -0.08) - T_TOC, F(5, -0.03) - T_TOC, q)); dito.visible = q > -0.6 && t < F(5, -0.02); dito.scale.setScalar(0.34); dito.position.set(NX, mix(3.6, B.liv.sopra(NX, 0) + 0.27 + 0.05 * Math.sin(q * 5), su), -0.05);
      const sen = fin(t, T_TOC + 0.6, F(5, -0.05), 0.2, 0.3) + fin(t, T_SUP + 0.6, T_PROF + 1.8, 0.3, 0.6); for (let i = 0; i < 5; i++) { const u = (t * 0.75 + i / 5) % 1; rami[0].getPointAt(1 - u, _v); _v.z += 0.06; imp.metti(i, _v, 0.062, null, clamp(sen) * clamp(u / 0.08) * clamp((1 - u) / 0.1)); } imp.fine();
      const pr = fin(t, T_PRO, F(5, -0.06), 0.5, 0.5); for (let i = 0; i < 9; i++) { const u = (t * 0.42 + hash(i * 3.3)) % 1, x = (hash(i * 7.1) - 0.5) * B.W * 0.55 - B.W * 0.16, b = u < 0.5 ? 1 - u * 2 : (u - 0.5) * 2; _v.set(x + (u - 0.5) * 0.9, B.liv.sopra(x, -0.3) + 0.14 + (VERT ? 0.75 : 1.0) * b * (2 - b) * 0.8, -0.3); germi.metti(i, _v, 0.10, null, pr * clamp(u / 0.12) * clamp((1 - u) / 0.12)); } germi.fine(); }
    const Z = VERT ? { y: 850, h: 360 } : { y: 250, h: 460 }, a1 = F(7, 0.03), a2 = TP(7, 'raffredda', 0.5) - 0.3, f7 = F(8, -0.05), v1 = fin(t, a1, a2 - 0.1, 0.45, 0.3), v2 = fin(t, a2, f7, 0.45, 0.35), t20 = TP(7, 'venti', 0.9) - 0.4;
    K.azione(s2, t, { zona: Z, inizio: a1, fine: a2 - 0.1, numero: '1', titolo: 'Via dal calore', righe: ['senza metterti in pericolo'] }); FIGURE.viaDalCalore(s2, VERT ? 800 : 1510, VERT ? 965 : 606, VERT ? 0.95 : 0.95, v1, t);
    K.azione(s2, t, { zona: Z, inizio: a2, fine: f7, numero: '2', titolo: 'Acqua corrente fresca', righe: ['subito, per almeno 20 minuti'] }); FIGURE.rubinetto(s2, VERT ? 560 : 1400, VERT ? 945 : 618, VERT ? 0.66 : 0.66, v2, t); FIGURE.orologio(s2, VERT ? 830 : 1660, VERT ? 950 : 616, VERT ? 0.72 : 0.68, v2, ss(a2 + 0.6, t20 + 1.4, t) * 20 / 60);
    const c8 = TP(8, 'copri', 0.72) - 0.4; K.azione(s2, t, { zona: Z, inizio: F(8, 0.02), fine: c8 - 0.1, numero: '3', titolo: 'Solo la parte ustionata', righe: ['attento a non raffreddare tutto', 'il corpo, specie ai bambini piccoli'] });
    K.azione(s2, t, { zona: Z, inizio: c8 + 0.1, fine: F(9, -0.05), numero: '4', titolo: 'Copri la zona', righe: ['garza sterile asciutta,', 'senza stringere'] });
    FIGURE.elenco(K, s2, t, { titolo: 'Che cosa non fare', colore: '#FF9B8F', zona: VERT ? {} : { x: 1110, w: 730 }, inizio: F(9, 0.02), fine: F(10, -0.05), voci: [['niente ghiaccio né creme', TP(9, 'ghiaccio', 0.2) - 0.3], ['non rompere le vesciche', TP(9, 'rompere', 0.45) - 0.1], ['non tirare i vestiti attaccati', TP(9, 'staccare', 0.7) - 0.1]] });
    K.azione(s2, t, { zona: VERT ? {} : { y: 300, h: 320 }, inizio: F(10, 0.03), fine: F(11, -0.05), simbolo: 'tel', titolo: 'Chiama il 112', righe: ['per ustioni gravi o nel dubbio:', 'segui le indicazioni'] });
    K.chiusura(s2, t, T_FINE, { frase: 'Proteggere la pelle\nè proteggere tutto il corpo' });
  }
  const EFF = []; for (const e of [[M1 + 0.4, 'tuffo'], [T_SUP, 'passaggio'], [T_PROF, 'passaggio'], [E1 + 0.6, 'tuffo'], [T_FINE + 0.4, 'passaggio']]) EFF.push({ file: e[1], evento: e[0] });
  for (const s of SCHEDE) EFF.push({ file: 'scheda', evento: s.inizio + 0.12 }); for (const e of [F(7, 0.03) + 0.1, TP(7, 'raffredda', 0.5) - 0.2, F(9, 0.02) + 0.1, F(10, 0.03) + 0.1]) EFF.push({ file: 'scheda', evento: e });
  window.__audio = { effetti: EFF, finale: T_FINE + 0.5, totale: TOTAL, sezioni: [0, F(2), F(4), F(5), F(6), F(7), F(10), T_FINE] };
  K.avvia(SCENE, aggiorna, SCHEDE);
})();
