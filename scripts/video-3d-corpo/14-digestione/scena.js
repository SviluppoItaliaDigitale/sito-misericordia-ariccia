/* scena.js — puntata 14 «Digestione: il viaggio del cibo». Organi veri dell'atlante; il boccone segue l'esofago vero, con il
   muscolo che si stringe dietro; villi ingranditi (villi.js). Alessandro Cuollo, 1/1/2027. */
(function () {
  'use strict';
  const K = window.CORPO(Object.assign({ senzaCervello: true, titolo: 'Digestione: il viaggio del cibo', frasi: 9, coda: 5 }, window.TORACE.cfg));
  const { THREE, A, P, clamp, mix, liscia: ss, fin, v3, F, TP, TOTAL, VERT, std, hash, dentro, PARTI } = K;
  const T_FINE = F(9, 0.62), T = TORACE.monta(K, TORACE.respiri([{ da: 0, a: TOTAL + 4, periodo: 4.4 }])), CIR = FLUSSI.circolo(K), corsa = FLUSSI.fase([[0, 0.32]]), battito = FLUSSI.fase([[0, 1.15]]);
  const acc = { ten: { value: 0 }, cra: { value: 0 }, pan: { value: 0 }, cis: { value: 0 }, duo: { value: 0 }, sto: { value: 0 } }, MOR = { depthWrite: false, side: THREE.FrontSide };
  const org = (n, col, o, mat = {}, ord = 4) => { K.parte(n, K.prepara(std(col, mat), o)).renderOrder = ord; if (mat.depthWrite === false) PARTI[n].userData.mai = true; };
  org('cranio', 0xeee6d2, { lobo: true }, MOR, 8); org('lingua', 0xd97b74, {}, {}, 3); org('stomaco', 0xe29a8c, { lobo: true, acceso: acc.sto, tinta: [0.32, 0.12, 0.13] }, MOR, 6); org('fegato', 0x9c4a3c, { lobo: true }, MOR, 5); org('cistifellea', 0x6fb06a, { acceso: acc.cis, tinta: [0.14, 0.34, 0.12] }, {}, 3); org('pancreas', 0xf2c46a, { acceso: acc.pan, tinta: [0.40, 0.30, 0.05] }, {}, 3);
  org('biliari', 0x6fb06a, { acceso: acc.cis, tinta: [0.14, 0.34, 0.12] }, {}, 3);
  org('duodeno', 0xe6a79a, { lobo: true, acceso: acc.duo, tinta: [0.32, 0.14, 0.15] }, MOR, 6); for (const n of ['digiuno', 'ileo']) org(n, 0xe89d95, { acceso: acc.ten, tinta: [0.32, 0.13, 0.14] }, {}, 3); org('crasso', 0xc98480, { lobo: true, acceso: acc.cra, tinta: [0.26, 0.10, 0.11] }, MOR, 6);

  /* ============================================================ esofago: linea centrale presa dalla maglia vera; il tubo si stringe dietro il boccone */
  const GE = K.geometria(A.gruppi.esofago).attributes.position, NY = 13, Y0 = 1.386, Y1 = 1.122, som = [...Array(NY)].map(() => [0, 0, 0, 0]); for (let i = 0; i < GE.count; i++) { const k = Math.round((Y0 - GE.getY(i)) / (Y0 - Y1) * (NY - 1)); if (k >= 0 && k < NY) { const q = som[k]; q[0] += GE.getX(i); q[1] += GE.getY(i); q[2] += GE.getZ(i); q[3]++; } }
  const ESO = som.filter(q => q[3] > 3).map(q => new THREE.Vector3(q[0] / q[3], q[1] / q[3], q[2] / q[3])), cE = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 1.432, 0.098), new THREE.Vector3(0.001, 1.408, 0.084), ...ESO]), mE = std(0xe2958a, { roughness: 0.6, depthWrite: false }); mE.emissive = mE.color.clone(); mE.emissiveIntensity = 0.16; const tE = FLUSSI.tubo(K, dentro, cE, mE, 130, 18, 6);
  const BOC = new THREE.CatmullRomCurve3([[0, 1.463, 0.160], [0, 1.464, 0.140], [0, 1.455, 0.116], [0, 1.432, 0.098]].map(v3)), T_B = TP(2, 'bocca', 0.35), T_E0 = F(3, 0.02), T_E1 = TP(3, 'stomaco', 0.5) + 0.1;
  const gS = new THREE.SphereGeometry(1, 24, 16), mBo = std(0xe8c27a, { roughness: 0.7, emissive: 0x8a6420, emissiveIntensity: 0.35 }), bolo = new THREE.Mesh(gS, mBo); bolo.renderOrder = 5; dentro.add(bolo);
  const bri = FLUSSI.tanti(K, dentro, gS, mBo, 14, 5), mSa = std(0xa8e6ff, { roughness: 0.2, emissive: 0x3a9cc8, emissiveIntensity: 0.4 }), sal = FLUSSI.tanti(K, dentro, gS, mSa, 16, 5), mCh = std(0xe8c27a, { roughness: 0.7, emissive: 0x8a6420, emissiveIntensity: 0.35 }), chi = FLUSSI.tanti(K, dentro, gS, mCh, 46, 5), _v = new THREE.Vector3(), _w = new THREE.Vector3();

  /* stomaco: il contenuto gira; dotti: bile (verde) e succo pancreatico (ambra) arrivano nel duodeno */
  const cS = new THREE.CatmullRomCurve3([[0.030, 1.128, 0.108], [0.062, 1.112, 0.118], [0.066, 1.088, 0.145], [0.038, 1.068, 0.164], [0.002, 1.064, 0.160]].map(v3)), cBi = new THREE.CatmullRomCurve3([[-0.046, 1.076, 0.150], [-0.030, 1.092, 0.138], [-0.022, 1.085, 0.137], [-0.022, 1.076, 0.128], [-0.027, 1.062, 0.116], [-0.028, 1.048, 0.109], [-0.030, 1.036, 0.112], [-0.042, 1.021, 0.119]].map(v3)), cPa = new THREE.CatmullRomCurve3([[0.060, 1.066, 0.110], [0.030, 1.056, 0.122], [0.000, 1.046, 0.128], [-0.026, 1.030, 0.122], [-0.042, 1.021, 0.119]].map(v3));
  const mBi = std(0x6fd06a, { roughness: 0.3, emissive: 0x2f8a30, emissiveIntensity: 0.5 }), mPa = std(0xffd75a, { roughness: 0.3, emissive: 0xb07a10, emissiveIntensity: 0.5 }), gB = FLUSSI.tanti(K, dentro, gS, mBi, 16, 7), gP = FLUSSI.tanti(K, dentro, gS, mPa, 20, 7);

  /* crasso: acqua che esce verso il corpo e microrganismi all'interno, sui vertici veri */
  const GC = PARTI.crasso.geometry.attributes, SC = [...Array(150)].map((_, i) => { const k = Math.floor(hash(i * 7.7) * GC.position.count); return { p: new THREE.Vector3().fromBufferAttribute(GC.position, k), n: new THREE.Vector3().fromBufferAttribute(GC.normal, k) }; }).filter(s => s.p.y > 0.80), NA = 60, acq = FLUSSI.tanti(K, dentro, gS, mSa, NA, 7), mMi = std(0x6fe0d0, { roughness: 0.4, emissive: 0x1f8a80, emissiveIntensity: 0.45 }), NM = SC.length - NA, mic = FLUSSI.tanti(K, dentro, new THREE.CapsuleGeometry(0.5, 1.2, 6, 10), mMi, NM, 5);

  /* ============================================================ villi */
  const PV = v3([0.045, 0.965, 0.190]), UV = 0.0030, macro = new THREE.Group(); dentro.add(macro); macro.position.copy(PV); macro.scale.setScalar(UV); const V = VILLI.crea(K, macro, { largo: VERT ? 3 : 5 });
  const T_NU = TP(5, 'attraversa', 0.3) - 0.3;

  /* ============================================================ telecamera */
  const M5 = F(5, 0.0), E5 = F(6) - 1.7, cT = VERT ? [0, 0.87, 0.08] : [-0.30, 0.83, 0.08], cA = (y, x = 0.13) => VERT ? [0, y, 0.12] : [x, y, 0.12], dV = VERT ? 0.0375 : 0.0400, cV = [PV.x, PV.y + (VERT ? 0.45 : 0.62) * UV, PV.z];
  const CAM = K.riempi([
    { t: 0, c: cT, az: -22, el: 4, d: 4.6, dv: 0.86 }, { t: F(1, 0.85), az: 4, el: 4, d: 4.0, facilita: 'lineare' },
    { t: F(2, 0.25), c: VERT ? [0, 1.455, 0.10] : [0.03, 1.455, 0.10], az: 58, el: 5, d: VERT ? 0.62 : 0.56, dv: 1 }, { t: F(2, 0.98), az: 44, el: 6, d: VERT ? 0.60 : 0.54, facilita: 'lineare' },
    { t: F(3, 0.18), c: cA(1.29, 0.06), az: 34, el: 3, d: VERT ? 0.92 : 0.86 }, { t: T_E1, c: cA(1.16, 0.08), az: 22, el: 4, d: VERT ? 0.90 : 0.78, facilita: 'lineare' }, { t: F(3, 0.98), c: cA(1.11, 0.10), az: 6, el: 5, d: VERT ? 0.74 : 0.64 },
    { t: F(4, 0.25), c: cA(0.99, 0.10), az: -6, el: 5, d: VERT ? 1.02 : 0.90 }, { t: F(4, 0.62), c: cA(1.045, 0.06), az: -12, el: 4, d: VERT ? 0.66 : 0.58 }, { t: F(4, 0.98), az: 4, el: 4, d: VERT ? 0.66 : 0.58, facilita: 'lineare' },
    { t: M5 + 1.3, c: cV, az: -8, el: 6, d: dV * (VERT ? 1.1 : 1), dv: 1 }, { t: E5, az: 9, el: 8, d: dV * (VERT ? 1.05 : 0.95), facilita: 'lineare' },
    { t: F(6, 0.06), c: cA(0.93, 0.13), az: -10, el: 4, d: VERT ? 1.05 : 0.98 }, { t: F(7, 0.98), az: 16, el: 5, d: VERT ? 0.98 : 0.92, facilita: 'lineare' },
    { t: F(8, 0.18), c: VERT ? [0, 0.90, 0.08] : [0.34, 0.96, 0.08], az: -16, el: 4, d: 4.6, dv: 0.9 }, { t: F(9, 0.5), az: 20, el: 4, d: 4.4, facilita: 'lineare' }, { t: TOTAL, c: cT, az: 44, el: 5, d: 4.2, facilita: 'lineare' }]);

  /* ============================================================ schede */
  const posB = t => t < T_E0 ? BOC.getPointAt(clamp((t - T_E0 + 0.9) / 0.9) * 0.9 + 0.05) : cE.getPointAt(Math.min(0.995, avE(t))), avE = t => ss(0, 1, (t - T_E0) / (T_E1 - T_E0)) * 0.6 + 0.4 * clamp((t - T_E0) / (T_E1 - T_E0));
  const mac = (p, o) => Object.assign({ gruppo: macro, punto: v3(p) }, o), A0 = V.AN[VERT ? 2 : 3], SX = V.AN[0];
  const SCHEDE = [
    { id: 'bocca', titolo: 'Denti e saliva', sotto: 'preparano il cibo', punto: [0.012, 1.458, 0.165], verso: { dx: 330, dy: -110 }, versoV: { dx: 60, dy: -260 }, inizio: TP(2, 'denti', 0.45), fine: F(2, 0.99) },
    { id: 'esofago', titolo: 'Esofago', sotto: 'spinge il cibo in basso', punto: () => posB(Math.min(window.__ts, T_E1)), verso: { dx: 400, dy: -60 }, versoV: { dx: 180, dy: -160 }, inizio: TP(3, 'esofago', 0.1) - 0.3, fine: T_E1 + 0.8 },
    { id: 'stomaco', titolo: 'Stomaco', sotto: 'mescola con i succhi digestivi', punto: [0.085, 1.100, 0.150], verso: { dx: 360, dy: 90 }, versoV: { dx: 110, dy: -270 }, inizio: T_E1 + 1.0, fine: F(3, 0.99) },
    { id: 'tenue', titolo: 'Intestino tenue', punto: [0.060, 0.930, 0.178], verso: { dx: 420, dy: 40 }, versoV: { dx: -420, dy: 60 }, inizio: TP(4, 'tenue', 0.15) - 0.2, fine: F(4, 0.45) },
    { id: 'bile', titolo: 'Bile', sotto: 'dal fegato e dalla cistifellea', colore: '#7CFFB2', punto: [-0.050, 1.066, 0.172], verso: { dx: -330, dy: -150 }, versoV: { dx: -120, dy: -330 }, inizio: TP(4, 'bile', 0.7) - 0.2, fine: F(4, 0.99) },
    { id: 'pancreas', titolo: 'Pancreas', sotto: 'produce enzimi', punto: [0.040, 1.056, 0.132], verso: { dx: 430, dy: 60 }, versoV: { dx: 190, dy: -190 }, inizio: TP(4, 'enzimi', 0.5) - 0.2, fine: F(4, 0.99) },
    mac([SX.x - 0.40, SX.h - 0.5, 0.2], { id: 'villi', titolo: 'Villi', sotto: 'aumentano la superficie', verso: { dx: -210, dy: -130 }, versoV: { dx: -30, dy: -230 }, inizio: TP(5, 'villi', 0.55) - 0.2, fine: E5 }),
    mac([A0.x + 0.30, 0.3, 0.2], { id: 'sangue', titolo: 'Nel sangue', colore: '#FF9B8F', verso: { dx: 330, dy: -130 }, versoV: { dx: 90, dy: -330 }, inizio: TP(5, 'sangue', 0.8) - 0.2, fine: E5 }),
    mac(VERT ? [0, -0.1, 0.4] : [1.9, -1.32, 0.4], { id: 'linfa', titolo: 'Nella linfa', sotto: 'gran parte dei grassi', colore: '#7CFFB2', verso: { dx: 330, dy: 60 }, versoV: { dx: 130, dy: 360 }, inizio: TP(5, 'linfa', 0.95) - 0.7, fine: E5 + 0.3 }),
    { id: 'crasso', titolo: 'Intestino crasso', sotto: 'assorbe ancora acqua', colore: '#6fdcff', punto: [0.108, 0.980, 0.120], verso: { dx: 390, dy: -110 }, versoV: { dx: 120, dy: -290 }, inizio: TP(6, 'crasso', 0.1), fine: F(6, 0.99) },
    { id: 'microbi', titolo: 'Microrganismi', sotto: 'aiutano in alcuni processi', punto: [0.100, 0.900, 0.130], verso: { dx: 400, dy: 60 }, versoV: { dx: 120, dy: 330 }, inizio: TP(7, 'microrganismi', 0.05), fine: F(7, 0.99) }];
  const SCENE = [{ nome: 'Dal cibo alle cellule', inizio: 0 }, { nome: 'Si comincia dalla bocca', inizio: F(2, -0.03) }, { nome: 'Dall’esofago allo stomaco', inizio: F(3, -0.03) }, { nome: 'L’intestino tenue', inizio: F(4, -0.03) }, { nome: 'L’assorbimento', inizio: F(5, -0.03) }, { nome: 'L’intestino crasso', inizio: F(6) }, { nome: 'Un aiuto da dentro', inizio: F(7, -0.03) }, { nome: 'Digerire, assorbire, distribuire', inizio: F(8, -0.03) }, { nome: 'Mantenerlo in salute', inizio: F(9, -0.03) }];

  function aggiorna(t, s2) {
    window.__ts = t; TORACE.uResp.value = T.resp(t) * 0.5; const d = K.telecamera(CAM, t), lon = ss(0.05, 0.30, d), int = ss(2.0, 3.6, d / (VERT ? 0.86 : 1)), q = K.opacita, testa = fin(t, F(2, 0.02), F(3, 0.15), 0.6, 0.8), vic = lon * (1 - int);
    FLUSSI.corpo(K, T, t, lon, int, { fase: battito(t), polmoni: 0.10, coste: mix(0.10, 0.30, int), cervello: mix(1, 0.25, testa) }); q('diaframma', 0.12 * lon); q('arterie', mix(0.12, 0.42, int) * lon); q('vene', mix(0.10, 0.34, int) * lon);
    CIR.aggiorna(corsa(t), {}, lon * int, mix(0.7, 1.5, int));
    const ten = fin(t, F(4, 0.06), F(5, 0.1), 0.6, 0.6), vie = fin(t, TP(4, 'enzimi', 0.5) - 0.9, F(5, 0.1), 0.6, 0.6), cra = fin(t, F(6) - 1.0, F(8, 0.1), 0.6, 0.8), st = fin(t, T_E1 - 0.3, F(4, 0.1), 0.5, 0.8);
    acc.ten.value = 0.8 * ten * (1 - vie); acc.pan.value = 0.8 * vie; acc.cis.value = 0.8 * vie; acc.duo.value = 0.6 * vie; acc.cra.value = 0.5 * cra; acc.sto.value = 0.35 * st;
    q('cranio', 0.36 * testa * lon); q('lingua', testa * lon); q('stomaco', lon * mix(0.62, 0.16, Math.max(ten * 0.6, vie, cra))); q('fegato', lon * mix(0.30, 0.16, Math.max(vie, cra, st * 0.8))); q('cistifellea', lon * mix(1, 0.55, cra)); q('biliari', lon * mix(1, 0.4, cra)); q('pancreas', lon * mix(1, 0.45, vie) * (st > 0.5 ? 0.9 : 1)); q('duodeno', lon * mix(0.85, 0.45, vie)); q('crasso', lon * mix(0.42, 0.60, cra) * mix(1, 0.5, ten)); for (const n of ['digiuno', 'ileo']) q(n, lon * mix(1, 0.35, cra));
    mE.opacity = lon * (0.34 + 0.16 * fin(t, F(3, -0.05), F(4), 0.5, 0.5)); const ub = avE(t), corre = t > T_E0 - 0.05 && t < T_E1; tE.raggio(u => 0.0074 * (1 + (corre ? 0.42 * Math.exp(-Math.pow((u - ub) / 0.035, 2)) - 0.55 * Math.exp(-Math.pow((u - ub + 0.085) / 0.030, 2)) : 0)));
    /* bocca: pezzetti che si riducono e si uniscono nel boccone */
    const vb = fin(t, F(2, 0.0), T_E0, 0.4, 0.1) * lon, unito = ss(T_E0 - 1.8, T_E0 - 0.7, t); for (let i = 0; i < 14; i++) { const a = hash(i * 3.1) * 6.28 + t * (0.9 + hash(i)), r = 0.011 * (1 - unito) * (0.4 + 0.6 * hash(i * 5.3)); _v.set(r * Math.cos(a) * 1.3, 1.4665 + 0.0028 * Math.abs(Math.sin(t * 5 + i)) * (1 - unito), 0.150 + r * Math.sin(a)); bri.metti(i, _v, mix(0.0036, 0.0020, ss(F(2, 0.1), T_E0 - 1, t)), null, vb * (1 - ss(0.6, 1, unito))); } bri.fine();
    for (let i = 0; i < 16; i++) { const u = (t * 0.55 + hash(i * 2.9)) % 1; _v.set((i % 2 ? 1 : -1) * mix(0.024, 0.006, u), 1.460 + 0.008 * Math.sin(3.1 * u), 0.136 + 0.030 * hash(i * 4.1)); sal.metti(i, _v, 0.0015, null, vb * Math.sin(3.14 * u) * (1 - unito)); } sal.fine();
    const mostra = ss(0.5, 1, unito) * (1 - ss(T_E1 - 0.05, T_E1 + 0.35, t)) * lon; bolo.visible = mostra > 0.01; if (bolo.visible) { bolo.position.copy(posB(t)); bolo.scale.set(0.0066 * mostra, (t > T_E0 ? 0.0092 : 0.0066) * mostra, 0.0066 * mostra); }
    const ps = ss(T_E1, T_E1 + 0.9, t) * (1 - ss(F(4, 0.45), F(4, 0.6), t)) * lon; for (let i = 0; i < 46; i++) { const u = clamp(0.04 + 0.92 * hash(i * 3.3) + 0.06 * Math.sin(t * 0.9 + i)), a = t * (1 + hash(i * 5)) + i, r = 0.026 * Math.sqrt(hash(i * 8.1)) * Math.sin(Math.PI * clamp(0.15 + 0.7 * u)); cS.getPointAt(clamp(u), _v); _v.x += r * Math.cos(a) * 0.7; _v.y += r * Math.sin(a) * 0.8; _v.z += r * Math.sin(a + 1) * 0.6; chi.metti(i, _v, ps * (0.0022 + 0.0014 * hash(i * 2.2))); } chi.fine();
    for (const [G, c, n, t0] of [[gB, cBi, 16, TP(4, 'bile', 0.7) - 0.4], [gP, cPa, 20, TP(4, 'enzimi', 0.5) - 0.4]]) { const a = fin(t, t0, F(5, 0.05), 0.5, 0.4) * lon; for (let i = 0; i < n; i++) { const u = (t * 0.28 + i / n) % 1; c.getPointAt(u, _v); _v.z += 0.004; G.metti(i, _v, 0.0026, null, a * clamp(u / 0.08) * clamp((1 - u) / 0.1)); } G.fine(); }
    const aw = fin(t, TP(6, 'acqua', 0.45) - 0.3, F(7, 0.05), 0.6, 0.6) * lon, am = fin(t, F(7, 0.0), F(8, 0.05), 0.8, 0.6) * lon; for (let i = 0; i < NA; i++) { const s = SC[i], u = (t * 0.38 + hash(i * 6.1)) % 1; _v.copy(s.p).addScaledVector(s.n, 0.002 + 0.020 * u); acq.metti(i, _v, 0.0027, null, aw * clamp(u / 0.15) * clamp((1 - u) / 0.3)); } acq.fine();
    for (let i = 0; i < NM; i++) { const s = SC[NA + i]; _v.copy(s.p).addScaledVector(s.n, -0.008); _v.x += 0.002 * Math.sin(t * 1.3 + i); _v.y += 0.002 * Math.cos(t * 1.1 + i * 2); mic.metti(i, _v, 0.0034, [t * 0.5 + i, i * 2.1, t * 0.4 + i * 3], am); } mic.fine();
    const vis = 1 - ss(0.07, 0.20, d); macro.visible = vis > 0.01 && t > F(4, 0.8) && t < F(6, 0.5); if (macro.visible) V.aggiorna({ t, assorbe: t > T_NU ? 1 : 0, vis });
    FIGURE.elenco(K, s2, t, { titolo: 'Non basta mangiare', inizio: TP(8, 'digerire', 0.5) - 0.6, fine: F(9, -0.04), voci: [['digerire', TP(8, 'digerire', 0.5)], ['assorbire', TP(8, 'assorbire', 0.7)], ['distribuire', TP(8, 'distribuire', 0.9)]] });
    K.chiusura(s2, t, T_FINE, { frase: 'Mangiare vario\naiuta tutto il corpo' });
  }
  const EFF = []; for (const e of [[F(2, 0.05), 'tuffo'], [T_E0, 'passaggio'], [F(4, 0.1), 'passaggio'], [M5 + 0.5, 'tuffo'], [F(6, 0.03), 'tuffo'], [F(8, 0.03), 'passaggio'], [T_FINE + 0.4, 'passaggio']]) EFF.push({ file: e[1], evento: e[0] });
  for (const s of SCHEDE) EFF.push({ file: 'scheda', evento: s.inizio + 0.12 }); EFF.push({ file: 'scheda', evento: TP(8, 'digerire', 0.5) - 0.5 });
  window.__audio = { effetti: EFF, finale: T_FINE + 0.5, totale: TOTAL, sezioni: [0, F(2), F(3), F(4), F(5), F(6), F(8), T_FINE] };
  K.avvia(SCENE, aggiorna, SCHEDE);
})();
