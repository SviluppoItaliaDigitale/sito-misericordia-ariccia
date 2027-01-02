/* scena.js — puntata 10 sulle ossa e le fratture. Scheletro vero dell'atlante; osso ingrandito, aperto a metà, disegnato qui:
   osso compatto, parte interna, rottura irregolare con i due lati che combaciano. Nervi, vasi e muscoli corrono accanto.
   Frattura chiusa: la pelle resta intera. Nessuna manovra sull'arto. Alessandro Cuollo, 1/1/2027. */
(function () {
  'use strict';
  const K = window.CORPO(Object.assign({ senzaCervello: true, titolo: 'Fratture: perché non raddrizzare', firmaFondo: true, frasi: 9, coda: 5 }, window.TORACE.cfg));
  const { THREE, A, clamp, mix, morb, liscia: ss, fin, v3, P, F, TP, TOTAL, VERT, std, hash, dentro, KIT, PARTI } = K;
  const T_FINE = F(9, 0.55), T_ROT = TP(2, 'rompersi', 0.7) - 0.4, T_FR = TP(3, 'frammenti', 0.6) - 0.2;
  const T = TORACE.monta(K, TORACE.respiri([{ da: 0, a: TOTAL + 4, periodo: 4.4 }])), battito = FLUSSI.fase([[0, 1.15]]);
  const OSSA = ['cranio', 'cinto', 'braccia', 'mani', 'bacino', 'femori', 'gambe', 'piedi'], acO = { value: 0 }; OSSA.forEach(n => { K.parte(n, K.prepara(std(0xeee6d2), {})).renderOrder = 3; });

  /* ============================================================ osso ingrandito: due pezzi che combaciano lungo una linea irregolare */
  const PM = v3([0.105, 0.24, 0.07]), UB = 0.0030, macro = new THREE.Group(); dentro.add(macro); macro.position.copy(PM); macro.scale.setScalar(UB);
  const mOs = std(0xf1e8d2, { roughness: 0.6, emissive: 0x2c2820 }), mTa = std(0xfff8e6, { roughness: 0.75, emissive: 0x3a362c }), mMi = std(0xd98a6c, { roughness: 0.8, emissive: 0x3a1a10 }), mFr = std(0xe6b79c, { roughness: 0.9, emissive: 0x2a1810 });
  const X0 = VERT ? -0.55 : -1.2, RI = 0.60, L = 4.2, J = (x, z) => 0.20 * Math.sin(4.3 * x + 0.8) + 0.11 * Math.sin(9.5 * x + 2) + 0.10 * Math.sin(6 * z + 3 * x), NT = 40, NV = 30;
  const griglia = (n, m, f, mat, o = 3) => { const pos = [], idx = []; for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) { pos.push(...f(i / n, j / m)); if (i < n && j < m) { const k = i * (m + 1) + j; idx.push(k, k + 1, k + m + 1, k + 1, k + m + 2, k + m + 1); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); const me = new THREE.Mesh(g, mat); me.frustumCulled = false; me.renderOrder = o; return me; };
  const PEZZI = [1, -1].map(s => { const g = new THREE.Group(); macro.add(g); const y = (x, z, v) => mix(J(x, z), s * L, v), R = v => 1 + 0.28 * Math.pow(v, 4);
    g.add(griglia(NV, NT, (v, u) => { const a = Math.PI * u, r = R(v), x = r * Math.cos(a), z = -r * Math.sin(a); return [x, y(x / r, z / r, v), z]; }, mOs), griglia(NV, NT, (v, u) => { const a = Math.PI * u, x = RI * Math.cos(a), z = -RI * Math.sin(a); return [x, y(x, z, v), z]; }, mMi));
    for (const q of [1, -1]) g.add(griglia(NV, 8, (v, u) => { const x = q * mix(RI, R(v), u); return [x, y(clamp(x, -1, 1), 0, v), 0.004]; }, mTa, 4));
    g.add(griglia(6, NT, (v, u) => { const a = Math.PI * u, r = mix(RI, 1, v), x = r * Math.cos(a), z = -r * Math.sin(a); return [x, J(x, z), z]; }, mFr));
    return { g, s }; });
  // parte interna viva: trabecole e piccoli vasi
  const mTr = std(0xf3e3c2, { roughness: 0.7, emissive: 0x2c261a }), mVa = std(0xe0453a, { roughness: 0.5, emissive: 0x4a100c }), tub = (pts, r, m, g, o = 4) => { const me = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(v3)), 60, r, 12), m); me.renderOrder = o; me.frustumCulled = false; g.add(me); return me; };
  PEZZI.forEach(({ g, s }, k) => { for (let i = 0; i < 46; i++) { const y = s * (0.34 + 3.7 * hash(i * 3.1 + k)), a = Math.PI * hash(i * 5.3 + k), b = Math.PI * hash(i * 7.7 + k), r = 0.56; tub([[r * Math.cos(a), y, -r * Math.sin(a)], [0.3 * (hash(i) - 0.5), y + 0.12 * s, -0.25], [r * Math.cos(b), y + 0.45 * (hash(i * 2.2) - 0.5), -r * Math.sin(b)]], 0.028, mTr, g); }
    tub([[0.02, 0, -0.2], [0.10, s * 0.5, -0.22], [-0.08, s * 1.6, -0.18], [0.10, s * 2.8, -0.2], [0, s * 4.1, -0.2]], 0.065, mVa, g, 5); });
  // accanto all'osso: nervo, arteria, vena, muscoli, pelle
  const XN = X0 + 1.75, mNe = std(0xFCEB0C, { roughness: 0.5, emissive: 0x4a4200 }), mAr = std(0xd8342c, { roughness: 0.45, emissive: 0x3a0806 }), mVe = std(0x3f6fe0, { roughness: 0.45, emissive: 0x0a1a4a }), mMu = std(0xb5483f, { roughness: 0.6, emissive: 0x2c0a08 }), mPe = std(0xf1cdb8, { roughness: 0.8, emissive: 0x3a2c24 });
  const lungo = (x, z, r, m, f) => tub([-L, -2.6, -1.2, 0, 1.2, 2.6, L].map((y, i) => [x + 0.10 * Math.sin(y * 1.1 + f), y, z]), r, m, macro, 3); lungo(XN, 0.0, 0.16, mNe, 0); lungo(XN + 0.46, -0.05, 0.19, mAr, 1); lungo(XN + 0.96, -0.1, 0.21, mVe, 2);
  const MX = VERT ? [X0 - 1.85, XN + 1.95] : [X0 - 2.15, XN + 2.3], MW = VERT ? 0.72 : 0.95; MX.forEach(x => { const g = new THREE.SphereGeometry(1, 48, 32), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const a = p.getX(i), y = p.getY(i), z = p.getZ(i), w = 1 + 0.045 * Math.sin(14 * Math.atan2(z, a)); p.setXYZ(i, a * w * MW, y * 4.4, z * w * 0.9); } g.computeVertexNormals(); const me = new THREE.Mesh(g, mMu); me.position.set(x, 0, -0.35); me.renderOrder = 1; macro.add(me); });
  const PX = [MX[0] - MW - 0.18, MX[1] + MW + 0.18]; PX.forEach(x => { const me = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2 * L + 1, 1.2), mPe); me.position.set(x, 0, -0.4); macro.add(me); });
  const SCH = [[0.35, 0.16, 0.10, 0.13], [-0.5, -0.05, 0.06, 0.10], [0.75, -0.02, 0.05, 0.11]].map(([x, y, z, r], i) => { const g = new THREE.IcosahedronGeometry(r, 0), me = new THREE.Mesh(g, mTa); me.renderOrder = 5; macro.add(me); return { me, x, y, z, i }; }), MAT = [mOs, mTa, mMi, mFr, mTr, mVa, mNe, mAr, mVe, mMu, mPe];

  /* ============================================================ telecamera */
  const cT = VERT ? [0, 0.87, 0.08] : [-0.30, 0.83, 0.08], cM = [PM.x + UB * (VERT ? 0.35 : 0.3), PM.y, PM.z], M1 = F(2, -0.10), E1 = F(4, -0.05), dM = VERT ? 0.0530 : 0.0330;
  const CAM = K.riempi([
    { t: 0, c: cT, az: -30, el: 4, d: 4.6, dv: 0.86 },
    { t: F(1, 0.80), az: 26, el: 4, d: 4.4, facilita: 'lineare' },
    { t: M1, c: [0.09, 0.30, 0.07], az: 12, el: 3, d: 1.1, dv: 1 },
    { t: M1 + 1.3, c: cM, az: 0, el: 2, d: dM, dv: 1 },
    { t: E1, az: 7, el: 4, d: dM * 0.95, facilita: 'lineare' },
    { t: F(4, 0.14), c: VERT ? [0.03, 0.66, 0.06] : [0.42, 0.42, 0.06], az: 14, el: 3, d: VERT ? 2.9 : 2.4, dv: 1.0 },
    { t: F(7, -0.03), az: -12, el: 3, d: VERT ? 2.8 : 2.3, facilita: 'lineare' },
    { t: F(7, 0.14), c: VERT ? [0, 1.14, 0.06] : [0.34, 1.20, 0.06], az: 12, el: 3, d: 2.6, dv: 1.0 },
    { t: F(9, 0.5), az: -22, el: 3, d: 2.45, facilita: 'lineare' },
    { t: TOTAL, az: 14, el: 5, d: 2.9 }]);

  /* ============================================================ schede */
  const mac = (p, o) => Object.assign({ gruppo: macro, punto: v3(p) }, o);
  const SCHEDE = [
    { id: 'vivo', titolo: 'Tessuto vivo', punto: [0.10, 0.62, 0.10], verso: { dx: 380, dy: 60 }, versoV: { dx: 150, dy: 160 }, inizio: TP(1, 'vivi', 0.3) - 0.3, fine: VERT ? TP(1, 'permettono', 0.75) - 0.5 : F(1, 0.82) },
    { id: 'sostiene', titolo: 'Sostengono il corpo', punto: [0.0, 1.0, 0.10], verso: { dx: 380, dy: -10 }, versoV: { dx: 120, dy: 190 }, inizio: TP(1, 'sostengono', 0.4) - 0.1, fine: TP(1, 'permettono', 0.75) - 0.65 },
    { id: 'protegge', titolo: 'Proteggono gli organi', punto: [0.06, 1.24, 0.17], verso: { dx: 380, dy: -70 }, versoV: { dx: 130, dy: 60 }, inizio: TP(1, 'proteggono', 0.52) - 0.1, fine: F(1, 0.82) },
    { id: 'muove', titolo: 'Permettono il movimento', sotto: 'con muscoli e articolazioni', punto: [-0.09, VERT ? 0.58 : 0.54, 0.12], verso: { dx: -400, dy: -20 }, versoV: { dx: -90, dy: -230 }, inizio: TP(1, 'permettono', 0.75) - 0.6, fine: F(1, 0.92) - 0.05 },
    mac([X0 + 0.25, VERT ? 1.5 : 1.0, 0.05], { id: 'osso', titolo: 'Osso', sotto: 'aperto a metà', verso: { dx: -430, dy: -120 }, versoV: { dx: -190, dy: -130 }, inizio: M1 + 1.1, fine: T_ROT + 0.1 }),
    mac([X0 + 0.5, -0.1, 0.1], { id: 'frattura', titolo: 'Frattura', colore: '#FF9B8F', verso: { dx: -450, dy: -60 }, versoV: { dx: -170, dy: 190 }, inizio: T_ROT + 0.6, fine: E1 }),
    ...(VERT ? [] : [mac([PX[0], -0.55, 0.2], { id: 'pelle', titolo: 'Pelle intera', sotto: 'frattura chiusa', verso: { dx: 190, dy: 210 }, inizio: T_ROT + 1.6, fine: E1 })]),
    mac([XN, VERT ? 1.7 : 1.0, 0.15], { id: 'nervo', titolo: 'Nervo', verso: { dx: 430, dy: -130 }, versoV: { dx: 190, dy: -150 }, inizio: TP(3, 'nervi', 0.2), fine: E1 }),
    mac([XN + 0.46, VERT ? 0.5 : 0.2, 0.15], { id: 'vasi', titolo: 'Vasi sanguigni', verso: { dx: 430, dy: 20 }, versoV: { dx: 150, dy: 190 }, inizio: TP(3, 'vasi', 0.4), fine: E1 }),
    mac([MX[1], VERT ? -1.2 : -1.0, 0.6], { id: 'muscoli', titolo: 'Muscoli', verso: { dx: 330, dy: 110 }, versoV: { dx: -60, dy: 170 }, inizio: TP(3, 'muscoli', 0.3), fine: E1 })];
  const SCENE = [{ nome: 'Ossa vive', inizio: 0 }, { nome: 'Quando l’osso si rompe', inizio: F(2, -0.10) }, { nome: 'Che cosa c’è vicino', inizio: F(3, -0.03) }, { nome: 'Come si riconosce', inizio: F(4, -0.03) }, { nome: 'Che cosa non fare', inizio: F(5, -0.03) }, { nome: 'Che cosa fare', inizio: F(6, -0.03) }, { nome: 'Quando chiamare il 112', inizio: F(7, -0.03) }, { nome: 'Poi tocca ai sanitari', inizio: F(8, -0.03) }];

  function aggiorna(t, s2) {
    TORACE.uResp.value = T.resp(t); const d = K.telecamera(CAM, t), lon = ss(0.08, 0.40, d); FLUSSI.corpo(K, T, t, lon, 0.5, { fase: battito(t), coste: 1, polmoni: 0.10, cervello: 0 });
    K.opacita('colonna', lon); K.opacita('arterie', 0.16 * lon); K.opacita('vene', 0.12 * lon); K.opacita('diaframma', 0.08 * lon); OSSA.forEach(n => K.opacita(n, lon)); K.opacita('cranio', lon);
    const vis = 1 - ss(0.07, 0.22, d); macro.visible = vis > 0.01; if (macro.visible) { MAT.forEach(m => { m.opacity = vis; m.depthWrite = vis > 0.6; }); const c = ss(T_ROT, T_ROT + 0.9, t) + 0.35 * ss(T_FR, T_FR + 1.2, t);
      PEZZI.forEach(({ g, s }) => { g.position.set(X0 + s * 0.11 * c, s * 0.07 * c, 0); g.rotation.z = -s * 0.055 * c; }); SCH.forEach(q => { q.me.visible = c > 0.05; q.me.position.set(X0 + q.x * (1 + 0.25 * c), q.y + 0.02 * q.i, q.z + 0.1); q.me.rotation.set(q.i, q.i * 2 + 0.4 * c, 0.5); q.me.scale.setScalar(Math.max(0.01, clamp(c * 2))); }); }
    const Z = VERT ? { y: 850, h: 360 } : { y: 270, h: 380 };
    FIGURE.elenco(K, s2, t, { titolo: 'Può provocare', inizio: TP(4, 'dolore', 0.15) - 0.5, fine: F(5, -0.04), voci: [['dolore', TP(4, 'dolore', 0.15)], ['gonfiore', TP(4, 'gonfiore', 0.25)], ['difficoltà a muovere la parte', TP(4, 'difficoltà', 0.35)]], nota: ['non sempre la forma cambia', TP(4, 'sempre', 0.65)] });
    K.azione(s2, t, { zona: Z, inizio: F(5, 0.05), fine: F(6, -0.04), numero: '!', titolo: 'Non raddrizzarla', righe: ['nessuna manovra improvvisata'] });
    K.azione(s2, t, { zona: Z, inizio: F(6, 0.03), fine: F(7, -0.04), numero: '1', titolo: 'Tienila ferma', righe: ['nella posizione in cui si trova,', 'senza forzarla'] });
    FIGURE.elenco(K, s2, t, { titolo: 'Chiama il 112 se c’è', inizio: F(7, 0.01), fine: F(8, -0.04), voci: [['un trauma importante', TP(7, 'trauma', 0.1)], ['un’emorragia', TP(7, 'emorragia', 0.25)], ['una sospetta lesione alla colonna', TP(7, 'sospetta', 0.35)], ['dolore grave', TP(7, 'grave', 0.55) - 0.1]] });
    K.azione(s2, t, { zona: Z, inizio: F(8, 0.03), fine: T_FINE + 0.2, numero: '2', titolo: 'Ai sanitari la cura', righe: ['diagnosi e trattamento', 'sono compito loro'] });
    K.chiusura(s2, t, T_FINE, { frase: 'Ferma la parte,\nnon raddrizzarla' });
  }
  const EFF = []; for (const e of [[M1 + 0.5, 'tuffo'], [T_ROT + 0.3, 'passaggio'], [F(4, 0.03), 'tuffo'], [F(7, 0.03), 'passaggio'], [T_FINE + 0.4, 'passaggio']]) EFF.push({ file: e[1], evento: e[0] });
  for (const s of SCHEDE) EFF.push({ file: 'scheda', evento: s.inizio + 0.12 }); for (const e of [F(5, 0.05) + 0.1, F(6, 0.03) + 0.1, F(8, 0.03) + 0.1]) EFF.push({ file: 'scheda', evento: e });
  window.__audio = { effetti: EFF, finale: T_FINE + 0.5, totale: TOTAL, sezioni: [0, F(2), F(3), F(4), F(5), F(6), F(8), T_FINE] };
  K.avvia(SCENE, aggiorna, SCHEDE);
})();
