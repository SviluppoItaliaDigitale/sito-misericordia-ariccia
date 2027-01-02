/* scena.js — puntata 15 «Il fegato: un laboratorio silenzioso». Fegato, vena porta, vie biliari e cistifellea veri dell'atlante;
   il sangue entra dalla vena porta e dall'arteria, esce verso la vena cava; la bile scende nel duodeno. Alessandro Cuollo, 1/1/2027. */
(function () {
  'use strict';
  const K = window.CORPO(Object.assign({ senzaCervello: true, titolo: 'Il fegato: un laboratorio silenzioso', frasi: 10, coda: 5, firmaFondo: true }, window.TORACE.cfg));
  const { THREE, clamp, mix, liscia: ss, fin, v3, F, TP, TOTAL, VERT, std, hash, dentro, PARTI } = K;
  const T_FINE = F(10, 0.60), T = TORACE.monta(K, TORACE.respiri([{ da: 0, a: TOTAL + 4, periodo: 4.4 }])), CIR = FLUSSI.circolo(K), corsa = FLUSSI.fase([[0, 0.32]]), battito = FLUSSI.fase([[0, 1.15]]);
  const acc = { feg: { value: 0 }, cis: { value: 0 }, por: { value: 0 }, ten: { value: 0 } }, MOR = { depthWrite: false, side: THREE.FrontSide };
  const org = (n, col, o, mat = {}, ord = 4) => { K.parte(n, K.prepara(std(col, mat), o)).renderOrder = ord; if (mat.depthWrite === false) PARTI[n].userData.mai = true; };
  org('fegato', 0xa04a3a, { lobo: true, acceso: acc.feg, tinta: [0.28, 0.06, 0.07] }, MOR, 6); org('porta', 0x6f7fd8, { acceso: acc.por, tinta: [0.12, 0.16, 0.42] }, {}, 3); org('biliari', 0x6fb06a, { acceso: acc.cis, tinta: [0.14, 0.34, 0.12] }, {}, 3); org('cistifellea', 0x6fb06a, { acceso: acc.cis, tinta: [0.14, 0.34, 0.12] }, {}, 3);
  org('stomaco', 0xe29a8c, { lobo: true }, MOR, 5); org('duodeno', 0xe6a79a, { lobo: true }, MOR, 5); org('pancreas', 0xf2c46a, {}, {}, 2); for (const n of ['digiuno', 'ileo']) org(n, 0xe89d95, { acceso: acc.ten, tinta: [0.32, 0.13, 0.14] }, {}, 3); org('crasso', 0xc98480, { lobo: true }, MOR, 5);

  /* ============================================================ particelle lungo i percorsi */
  const C = p => new THREE.CatmullRomCurve3(p.map(v3)), ILO = [[-0.010, 1.066, 0.127], [-0.013, 1.084, 0.118], [-0.020, 1.102, 0.118]], DX = [[-0.045, 1.104, 0.130], [-0.072, 1.095, 0.148], [-0.088, 1.110, 0.130]], SX = [[-0.008, 1.116, 0.138], [0.016, 1.126, 0.160], [0.040, 1.136, 0.155]];
  const PORTA = [[[0.045, 0.960, 0.160], [0.018, 1.010, 0.150], ...ILO, ...DX], [[-0.030, 0.930, 0.160], [-0.008, 1.010, 0.146], ...ILO, ...SX], [[0.020, 0.900, 0.160], [0.006, 1.000, 0.148], ...ILO, ...DX.slice(0, 2), [-0.070, 1.130, 0.120]]].map(C);
  const ARTE = [[[0.002, 1.105, 0.100], [-0.006, 1.088, 0.124], [-0.022, 1.096, 0.130], ...DX], [[0.002, 1.105, 0.100], [-0.006, 1.088, 0.124], [-0.014, 1.104, 0.134], ...SX]].map(C);
  const USCITA = [[[-0.085, 1.110, 0.125], [-0.060, 1.140, 0.105], [-0.030, 1.162, 0.088], [-0.018, 1.180, 0.088], [-0.014, 1.215, 0.095]], [[0.040, 1.132, 0.150], [0.010, 1.150, 0.125], [-0.012, 1.166, 0.095], [-0.018, 1.182, 0.088], [-0.014, 1.215, 0.095]], [[-0.050, 1.090, 0.150], [-0.040, 1.130, 0.120], [-0.025, 1.160, 0.092], [-0.018, 1.180, 0.088], [-0.014, 1.215, 0.095]]].map(C);
  const CIST = [[-0.030, 1.092, 0.138], [-0.022, 1.085, 0.137]], COLE = [[-0.022, 1.076, 0.128], [-0.027, 1.062, 0.116], [-0.028, 1.048, 0.109], [-0.030, 1.036, 0.112], [-0.042, 1.021, 0.119]], BILE = C([[-0.060, 1.118, 0.150], [-0.030, 1.103, 0.147], [-0.024, 1.094, 0.140], ...COLE]), VERSO = C([[-0.060, 1.118, 0.150], [-0.030, 1.103, 0.147], [-0.024, 1.093, 0.140], ...CIST.slice(0, 1), [-0.040, 1.078, 0.145], [-0.052, 1.060, 0.165]]);
  const gS = new THREE.SphereGeometry(1, 16, 12), gE = new THREE.IcosahedronGeometry(1, 0), pt = (c, e, i = 0.5) => std(c, { roughness: 0.35, emissive: e, emissiveIntensity: i }), crea = (n, c, e, g = gS) => FLUSSI.tanti(K, dentro, g, pt(c, e), n, 7);
  const nut = crea(54, 0xfceb0c, 0x8a7c00, gE), art = crea(26, 0xff5a4a, 0xb02018), usc = crea(42, 0x8fb4ff, 0x2450d0), zuc = crea(27, 0xfceb0c, 0x8a7c00, gE), bil = crea(30, 0x6fd06a, 0x2f8a30), pro = crea(27, 0xffffff, 0x7f8fa8), sos = crea(30, 0xffffff, 0x555555), _v = new THREE.Vector3(), _c = new THREE.Color(), c0 = new THREE.Color(0x9aa0ac), c1 = new THREE.Color(0x6fdcff);
  const scorri = (G, vie, n, t, vel, r, a, o = {}) => { G.im.visible = a > 0.005; if (!G.im.visible) return; for (let i = 0; i < n; i++) { const cu = vie[i % vie.length], u = ((t * vel + (i + 0.6 * hash(i * 3.1)) / n * (o.giri || 1)) % 1 + 1) % 1; cu.getPointAt(u, _v); const q = 0.0022 * (1 + 2 * ss(0.6, 1, u) * (o.apri || 0)); _v.x += q * (hash(i * 5.1) - 0.5) * 2; _v.y += q * (hash(i * 7.3) - 0.5) * 2; _v.z += q * hash(i * 9.1) + 0.003; G.metti(i, _v, r, null, a * clamp(u / 0.08) * clamp((1 - u) / 0.12)); if (o.colora) { _c.copy(c0).lerp(c1, ss(0.42, 0.58, u)); G.im.setColorAt(i, _c); } } if (o.colora) G.im.instanceColor.needsUpdate = true; G.fine(); };
  const deposito = [...Array(27)].map((_, i) => new THREE.Vector3(-0.055 + 0.050 * (hash(i * 3.7) - 0.5), 1.112 + 0.038 * (hash(i * 5.9) - 0.5), 0.150 + 0.030 * (hash(i * 8.3) - 0.5))), SOS = PORTA.slice(0, 2).map((p, k) => C([...p.points.slice(1, 6).map(q => q.toArray()), ...USCITA[k].points.slice(1).map(q => q.toArray())]));

  /* ============================================================ tempi e telecamera */
  const T_TRA = TP(3, 'trasforma', 0.15) - 0.2, T_IMM = TP(3, 'immagazzina', 0.4) - 0.2, T_RES = TP(3, 'restituisce', 0.7) - 0.3, T_PRO = TP(4, 'proteine', 0.45) - 0.3;
  const cT = VERT ? [0, 0.87, 0.08] : [-0.30, 0.83, 0.08], cA = (x, y) => VERT ? [x, y, 0.12] : [x + 0.055, y, 0.12], dD = VERT ? 2.6 : 2.5, cD = VERT ? [0, 1.20, 0.06] : [0.34, 1.24, 0.06];
  const CAM = K.riempi([
    { t: 0, c: cT, az: -26, el: 4, d: 4.4, dv: 0.86 }, { t: F(1, 0.25), az: -10, el: 4, d: 3.4, facilita: 'lineare' }, { t: F(1, 0.98), c: cA(-0.01, 1.11), az: -8, el: 5, d: VERT ? 0.78 : 0.68 },
    { t: F(2, 0.25), c: cA(0, 1.045), az: -2, el: 4, d: VERT ? 0.72 : 0.60 }, { t: F(2, 0.98), az: 10, el: 4, d: VERT ? 0.70 : 0.58, facilita: 'lineare' },
    { t: F(3, 0.15), c: cA(-0.01, 1.125), az: 4, el: 6, d: VERT ? 0.60 : 0.50 }, { t: F(3, 0.98), az: -14, el: 7, d: VERT ? 0.58 : 0.49, facilita: 'lineare' },
    { t: F(4, 0.20), c: cA(-0.02, 1.085), az: -16, el: 3, d: VERT ? 0.56 : 0.47 }, { t: F(4, 0.98), c: cA(-0.015, 1.105), az: 6, el: 6, d: VERT ? 0.60 : 0.50, facilita: 'lineare' }, { t: F(5, 0.98), c: cA(-0.01, 1.110), az: -10, el: 6, d: VERT ? 0.62 : 0.52, facilita: 'lineare' },
    { t: F(6, 0.20), c: cA(-0.03, 1.075), az: -26, el: 0, d: VERT ? 0.44 : 0.37 }, { t: F(7, 0.98), az: -6, el: 2, d: VERT ? 0.52 : 0.44, facilita: 'lineare' },
    { t: F(8, 0.15), c: cD, az: 16, el: 3, d: dD }, { t: F(9, 0.98), az: -22, el: 3, d: dD * 0.95, facilita: 'lineare' }, { t: F(10, 0.55), c: cT, az: -10, el: 4, d: 4.0, dv: 0.9 }, { t: TOTAL, az: 20, el: 5, d: 4.3, facilita: 'lineare' }]);

  /* ============================================================ schede */
  const SCHEDE = [
    { id: 'fegato', titolo: 'Fegato', sotto: 'sotto il diaframma', punto: [-0.070, 1.125, 0.190], verso: { dx: -330, dy: -130 }, versoV: { dx: -60, dy: -290 }, inizio: TP(1, 'fegato', 0.7) - 0.2, fine: F(2, 0.05) },
    { id: 'porta', titolo: 'Vena porta', sotto: 'porta le sostanze assorbite', colore: '#9fb4ff', punto: [-0.009, 1.068, 0.134], verso: { dx: 430, dy: 90 }, versoV: { dx: 130, dy: 330 }, inizio: TP(2, 'digerente', 0.35), fine: F(2, 0.99) },
    { id: 'arteria', titolo: 'Arteria epatica', sotto: 'porta ossigeno', colore: '#FF9B8F', punto: [-0.006, 1.090, 0.128], verso: { dx: 400, dy: -130 }, versoV: { dx: 130, dy: -330 }, inizio: TP(2, 'sostanze', 0.7), fine: F(2, 0.99) },
    { id: 'trasforma', titolo: 'Trasforma', punto: [0.030, 1.130, 0.180], verso: { dx: 330, dy: -90 }, versoV: { dx: 130, dy: -270 }, inizio: T_TRA, fine: F(3, 0.99) },
    { id: 'immagazzina', titolo: 'Immagazzina', punto: [-0.060, 1.110, 0.180], verso: { dx: -300, dy: 70 }, versoV: { dx: -60, dy: 330 }, inizio: T_IMM, fine: F(3, 0.99) },
    { id: 'restituisce', titolo: 'Restituisce', sotto: 'verso il sangue', colore: '#9fb4ff', punto: [-0.016, VERT ? 1.176 : 1.190, 0.095], verso: { dx: 330, dy: -60 }, versoV: { dx: -250, dy: -70 }, inizio: T_RES, fine: F(3, 0.99) },
    { id: 'bile', titolo: 'Bile', sotto: 'aiuta a digerire i grassi', colore: '#7CFFB2', punto: [-0.027, 1.060, 0.118], verso: { dx: -400, dy: 90 }, versoV: { dx: -200, dy: -250 }, inizio: TP(4, 'bile', 0.1) - 0.2, fine: F(4, 0.99) },
    { id: 'proteine', titolo: 'Proteine del sangue', sotto: 'anche per la coagulazione', punto: [-0.018, 1.158, 0.095], verso: { dx: 380, dy: -40 }, versoV: { dx: 210, dy: 215 }, inizio: T_PRO + 0.5, fine: F(4, 0.99) },
    { id: 'sostanze', titolo: 'Sostanze da eliminare', sotto: 'le trasforma', colore: '#6fdcff', punto: [-0.020, 1.115, 0.185], verso: { dx: 390, dy: -120 }, versoV: { dx: 130, dy: -330 }, inizio: TP(5, 'sostanze', 0.45) - 0.3, fine: F(5, 0.99) },
    { id: 'cisti', titolo: 'Cistifellea', sotto: 'conserva e concentra la bile', colore: '#7CFFB2', punto: [-0.052, 1.058, 0.178], verso: { dx: -350, dy: 110 }, versoV: { dx: -190, dy: -270 }, inizio: TP(6, 'cistifellea', 0.05), fine: F(7, 0.99) },
    { id: 'feg2', titolo: 'Fegato', sotto: 'produce la bile', punto: VERT ? [-0.107, 1.120, 0.190] : [0.010, 1.130, 0.190], verso: { dx: 380, dy: -90 }, versoV: { dx: 240, dy: -130 }, inizio: TP(7, 'fegato', 0.05), fine: F(7, 0.99) },
    { id: 'silenzio', titolo: 'Può non dare segnali', sotto: 'all’inizio', colore: '#FF9B8F', punto: [-0.060, 1.110, 0.190], verso: { dx: 520, dy: -40 }, versoV: { dx: 120, dy: 290 }, inizio: TP(8, 'compromessa', 0.5), fine: F(8, 0.99) }];
  const SCENE = [{ nome: 'Dove si trova', inizio: 0 }, { nome: 'Il sangue che arriva', inizio: F(2, -0.03) }, { nome: 'Trasforma, conserva, restituisce', inizio: F(3, -0.03) }, { nome: 'Bile e proteine', inizio: F(4, -0.03) }, { nome: 'Le sostanze da eliminare', inizio: F(5, -0.03) }, { nome: 'La cistifellea', inizio: F(6, -0.03) }, { nome: 'Due organi diversi', inizio: F(7, -0.03) }, { nome: 'Un organo silenzioso', inizio: F(8, -0.03) }, { nome: 'Come proteggerlo', inizio: F(9, -0.03) }, { nome: 'Tanto lavoro chimico', inizio: F(10, -0.03) }];

  function aggiorna(t, s2) {
    TORACE.uResp.value = T.resp(t) * 0.35; const d = K.telecamera(CAM, t), int = ss(2.0, 3.4, d / (VERT ? 0.86 : 1)), q = K.opacita, vic = 1 - ss(0.75, 1.6, d), lon = 1;
    FLUSSI.corpo(K, T, t, lon, Math.max(int, 1 - vic), { fase: battito(t), polmoni: mix(0.16, 0.06, vic), coste: mix(0.26, 0.06, vic) }); q('diaframma', mix(0.20, 0.14, vic)); q('arterie', mix(0.42, 0.34, vic)); q('vene', mix(0.34, 0.30, vic)); CIR.aggiorna(corsa(t), {}, 1 - vic, mix(0.7, 1.5, int));
    const arr = fin(t, F(2, 0.05), F(3, 0.10), 0.6, 0.6), bi = fin(t, F(4, 0.0), F(5, 0.02), 0.6, 0.6), ci = fin(t, F(6, 0), F(8, 0.02), 0.7, 0.7), apre = Math.max(arr * 0.6, bi * 0.55, ci * 0.5, fin(t, F(3, 0), F(6, 0), 0.6, 0.6) * 0.45);
    acc.feg.value = 0.5 * fin(t, TP(1, 'fegato', 0.7) - 0.3, F(2, 0.05), 0.5, 0.5) + 0.35 * fin(t, T_TRA, T_TRA + 2, 0.5, 0.6) + 0.25 * fin(t, F(8, 0.05), F(10), 0.5, 0.5); acc.por.value = 0.7 * arr; acc.cis.value = 0.55 * Math.max(bi * 0.7, ci); acc.ten.value = 0.5 * arr;
    q('fegato', mix(0.92, 0.48, apre)); q('porta', mix(0.5, 1, vic)); q('biliari', mix(0.6, 1, vic)); q('cistifellea', 1); q('stomaco', mix(0.34, 0.12, Math.max(vic * 0.8, arr))); q('duodeno', mix(0.45, 0.30, arr)); q('pancreas', mix(0.8, 0.30, vic)); for (const n of ['digiuno', 'ileo']) q(n, mix(0.55, 1, arr) * mix(1, 0.35, ci)); q('crasso', 0.22);
    scorri(nut, PORTA, 54, t, 0.22, 0.0024, arr, { giri: 3, apri: 1 }); scorri(art, ARTE, 26, t, 0.34, 0.0019, fin(t, TP(2, 'sostanze', 0.7) - 0.3, F(3, 0.10), 0.5, 0.5), { giri: 2, apri: 1 });
    const res = fin(t, T_RES, F(4, 0.02), 0.5, 0.5); scorri(usc, USCITA, 42, t, 0.30, 0.0023, Math.max(res, 0.7 * fin(t, T_PRO, F(6, 0), 0.5, 0.5)), { giri: 3 });
    for (let i = 0; i < 27; i++) { const e = ss(0, 1, (t - T_IMM - 0.05 * i) / 0.9), r = ss(0, 1, (t - T_RES - 0.13 * i) / 1.3), cu = USCITA[i % 3]; cu.getPointAt(Math.min(0.999, r), _v); _v.lerp(deposito[i], 1 - ss(0, 0.35, r)); zuc.metti(i, _v, 0.0031, null, e * (1 - ss(0.85, 1, r)) * fin(t, T_IMM - 0.2, F(4, 0.05), 0.2, 0.4)); } zuc.fine();
    scorri(bil, [ci > 0.5 ? VERSO : BILE], 30, t, 0.20, 0.0023, Math.max(bi, ci), { giri: 1 }); scorri(pro, USCITA, 27, t + 0.7, 0.26, 0.0026, fin(t, T_PRO, F(5, 0), 0.5, 0.5), { giri: 3 }); scorri(sos, SOS, 30, t, 0.15, 0.0028, fin(t, F(5, 0.02), F(6, -0.02), 0.5, 0.5), { giri: 2, colora: true });
    FIGURE.elenco(K, s2, t, { titolo: 'Per il tuo fegato', passo: VERT ? 62 : 72, inizio: TP(9, 'prevenzione', 0.15) - 0.6, fine: F(10, 0.06), voci: [['prevenzione', TP(9, 'prevenzione', 0.15)], ['valutazioni mediche', TP(9, 'valutazioni', 0.35)], ['attenzione ai farmaci', TP(9, 'farmaci', 0.6)], ['attenzione all’alcol', TP(9, 'alcol', 0.75) - 0.15]] });
    K.chiusura(s2, t, T_FINE, { frase: 'Il fegato lavora in silenzio:\nproteggilo' });
  }
  const EFF = []; for (const e of [[F(1, 0.6), 'tuffo'], [F(2, 0.1), 'passaggio'], [T_RES, 'passaggio'], [F(4, 0.1), 'passaggio'], [F(6, 0.05), 'tuffo'], [F(8, 0.03), 'tuffo'], [T_FINE + 0.4, 'passaggio']]) EFF.push({ file: e[1], evento: e[0] });
  for (const s of SCHEDE) EFF.push({ file: 'scheda', evento: s.inizio + 0.12 }); EFF.push({ file: 'scheda', evento: TP(9, 'prevenzione', 0.15) - 0.5 });
  window.__audio = { effetti: EFF, finale: T_FINE + 0.5, totale: TOTAL, sezioni: [0, F(2), F(3), F(4), F(5), F(6), F(8), T_FINE] };
  K.avvia(SCENE, aggiorna, SCHEDE);
})();
