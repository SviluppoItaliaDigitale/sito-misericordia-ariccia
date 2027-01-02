/* scena.js — puntata 6 «Pancreas e glicemia: quando lo zucchero scende troppo». Organi veri dell'addome; vaso, cellule,
   glucosio (esagoni gialli) e insulina (azzurra) ingranditi. L'insulina va dal pancreas al sangue, il glucosio dal sangue
   alle cellule. Nessun numero di glicemia, nessuna marca. Alessandro Cuollo, 1/1/2027. */
(function () {
  'use strict';
  const K = window.CORPO(Object.assign({ titolo: 'Pancreas e glicemia', frasi: 9, coda: 5 }, window.TORACE.cfg));
  const { THREE, clamp, mix, morb, liscia: ss, fin, v3, P, F, TP, TOTAL, VERT, std, hash, dentro, KIT, testo, pannello, PARTI } = K;
  const T_FINE = F(9, 0.72), T_PASTO = TP(2, 'pasto', 0.2) - 0.2, T_INS = F(3, 0.42), T_GIU = TP(4, 'abbassarsi', 0.35) - 0.4;
  const T = TORACE.monta(K, TORACE.respiri([{ da: 0, a: TOTAL + 4, periodo: 4.4 }])), CIR = FLUSSI.circolo(K), corsa = FLUSSI.fase([[0, 0.32]]), battito = FLUSSI.fase([[0, 1.15], [F(6), 1.15], [F(6) + 2, 1.5]]);
  const acc = { pan: { value: 0 }, sto: { value: 0 }, duo: { value: 0 } };
  K.parte('fegato', K.prepara(std(0x9c4a3c, { depthWrite: false, side: THREE.FrontSide }), { lobo: true })).renderOrder = 5; PARTI.fegato.userData.mai = true; K.parte('stomaco', K.prepara(std(0xe29a8c, { depthWrite: false, side: THREE.FrontSide }), { lobo: true, acceso: acc.sto, tinta: [0.32, 0.12, 0.13] })).renderOrder = 4; PARTI.stomaco.userData.mai = true;
  K.parte('duodeno', K.prepara(std(0xe6a79a), { acceso: acc.duo, tinta: [0.32, 0.14, 0.15] })).renderOrder = 3; K.parte('pancreas', K.prepara(std(0xf2c46a, { roughness: 0.65 }), { acceso: acc.pan, tinta: [0.40, 0.30, 0.05] })).renderOrder = 3; K.parte('reni', std(0x8f4038)).renderOrder = 2;

  /* ============================================================ vaso e cellule ingranditi */
  const PM = v3([0.02, 1.046, 0.13]), UB = 0.003, macro = new THREE.Group(); dentro.add(macro); macro.position.copy(PM); macro.scale.setScalar(UB);
  const LV = VERT ? 3.2 : 4.4, YV = VERT ? 1.40 : 1.38, YC = VERT ? -1.20 : -1.42, V = FLUSSI.vaso(K, macro, { seme: 6, lungo: LV, globuli: VERT ? 40 : 54, gocce: 1 }); V.g.position.set(0, YV, 0); const fv = FLUSSI.fase([[0, 1.0]]);
  const XC = VERT ? [-1.45, 1.45] : [-2.8, 0, 2.8], MC = { mem: K.prepara(std(0xf1a79c, { depthWrite: false, roughness: 0.35, side: THREE.FrontSide }), { vetro: true, acceso: { value: 0 } }), nuc: std(0xa24a5e) }, acC = { value: 0 }; MC.mem = K.prepara(std(0xf1a79c, { depthWrite: false, roughness: 0.35, side: THREE.FrontSide }), { vetro: true, acceso: acC, tinta: [0.35, 0.28, 0.05] });
  XC.forEach((x, k) => { const g = new THREE.SphereGeometry(1, 56, 40), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const v = [p.getX(i), p.getY(i), p.getZ(i)], n = Math.pow(Math.abs(v[0]) ** 3.2 + Math.abs(v[1]) ** 3.2 + Math.abs(v[2]) ** 3.2, 1 / 3.2); p.setXYZ(i, v[0] / n * 1.28, v[1] / n * 0.92, v[2] / n * 0.9); } g.computeVertexNormals();
    const a = new THREE.Mesh(g, MC.mem), b = new THREE.Mesh(new THREE.SphereGeometry(0.34, 28, 20), MC.nuc); a.position.set(x, YC, 0); b.position.set(x - 0.35, YC - 0.25, -0.2); a.renderOrder = 6; b.renderOrder = 3; macro.add(a, b); });
  const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3(), _v = new THREE.Vector3();
  const inst = (g, c, em, n, o) => { const m = std(c, { roughness: 0.35, emissive: em, emissiveIntensity: 0.6 }), im = new THREE.InstancedMesh(g, m, n); im.frustumCulled = false; im.renderOrder = o; macro.add(im); return { im, m, f: K.sfuma(im) }; };
  const NZ = 110, NI = 30, zuc = inst(new THREE.CylinderGeometry(1, 1, 0.5, 6), 0xFCEB0C, 0x8a7a00, NZ, 7), ins = inst(new THREE.SphereGeometry(1, 16, 12), 0x35c4ff, 0x0070b0, NI, 7);
  const qG = FLUSSI.fase, livello = t => mix(0.50, 0.92, ss(T_PASTO, T_PASTO + 2.5, t)) * (1 - 0.48 * ss(T_INS + 1, T_INS + 5, t)) * (1 - 0.78 * ss(T_GIU, T_GIU + 2.5, t)), insul = t => 0.30 + 0.70 * ss(T_INS, T_INS + 1.5, t);
  function molecole(t, vis) {
    const f = fv(t), L = LV - 0.35, lv = livello(t), iv = insul(t), vaCell = (u, i, k) => { const c = XC[Math.floor(hash(i * 3.3 + k) * XC.length)], x0 = c + (hash(i * 5.9 + k) - 0.5) * 1.2; return [x0, clamp((u * 2 * L - L - (x0 - 1.5)) / 3.0)]; };
    for (let i = 0; i < NZ; i++) { const u = ((hash(i * 2.1) + f * 0.55 / (2 * L)) % 1 + 1) % 1, x = u * 2 * L - L, r = 0.70 * Math.sqrt(hash(i * 4.7)), a = Math.PI * hash(i * 6.1), esce = clamp((iv * 0.62 - hash(i * 8.7)) / 0.08 + 0.5), [x0, e0] = vaCell(u, i, 1), e = ss(0, 1, e0) * esce, q = clamp((lv - hash(i * 9.9)) / 0.06 + 0.5) * clamp(u / 0.05) * clamp((1 - u) / 0.05);
      _v.set(mix(x, x0, e), mix(YV + r * Math.cos(a), YC + 0.5 * (hash(i * 7.3) - 0.3), e), mix(0.28 + 0.10 * Math.sin(a), 0.25, e)); _e.set(1.2 + 0.4 * Math.sin(t + i), t * 0.5 + i, 0.3 * Math.sin(t * 0.8 + i)); _q.setFromEuler(_e); _s.setScalar(0.125); zuc.f(i, q * (1 - ss(0.80, 1, e0) * esce)); _m.compose(_v, _q, _s); zuc.im.setMatrixAt(i, _m); } zuc.f.fine(); zuc.im.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < NI; i++) { const u = ((hash(i * 12.1) + f * 0.55 / (2 * L)) % 1 + 1) % 1, x = u * 2 * L - L, [x0, e0] = vaCell(u, i, 7), e = ss(0, 1, e0) * (i % 3 ? 1 : 0), q = clamp((iv - 0.32 - 0.66 * hash(i * 3.9)) / 0.06) * clamp(u / 0.05) * clamp((1 - u) / 0.05);
      _v.set(mix(x, x0, e), mix(YV + 0.6 * (hash(i * 5.1) - 0.5), YC + 0.98, e), mix(0.34, 0.2, e)); _q.identity(); _s.setScalar(0.10); ins.f(i, q); _m.compose(_v, _q, _s); ins.im.setMatrixAt(i, _m); } ins.f.fine(); ins.im.instanceMatrix.needsUpdate = true;
    [zuc.m, ins.m].forEach(m => { m.opacity = vis; m.depthWrite = vis > 0.6; }); }

  /* ============================================================ telecamera */
  const cT = VERT ? [0, 0.87, 0.08] : [-0.30, 0.83, 0.08], cM = [PM.x + (VERT ? 0 : 0.0022), PM.y + (VERT ? -0.0016 : 0.0006), PM.z], cA = [VERT ? 0 : -0.02, 1.085, 0.12], M1 = F(1, 0.22), E1 = F(2, -0.05), M2 = T_INS - 0.9, E2 = F(5, -0.05), dM = VERT ? 0.049 : 0.0475;
  const CAM = K.riempi([
    { t: 0, c: cT, az: -24, el: 4, d: 4.6, dv: 0.86 },
    { t: M1, c: [0, 1.06, 0.1], az: -12, el: 4, d: 1.6, dv: 0.95 },
    { t: M1 + 1.2, c: cM, az: 0, el: 3, d: dM, dv: 1 },
    { t: E1, az: 7, el: 5, d: dM * 0.96, facilita: 'lineare' },
    { t: F(2, 0.18), c: cA, az: -8, el: 4, d: 0.74, dv: 1.05 },
    { t: F(3, 0.0), c: [cA[0], cA[1] - 0.03, cA[2]], az: 10, el: 4, d: 0.68, facilita: 'lineare' },
    { t: M2, c: [cA[0], cA[1] - 0.06, cA[2]], az: 16, el: 2, d: VERT ? 0.56 : 0.52, dv: 1.05 },
    { t: M2 + 1.3, c: cM, az: 0, el: 3, d: dM, dv: 1 },
    { t: E2, az: 9, el: 5, d: dM * 0.96, facilita: 'lineare' },
    { t: F(5, 0.20), c: VERT ? [0, 1.45, 0.06] : [0.0, 1.44, 0.06], az: -18, el: 4, d: 0.95, dv: 1.1 },
    { t: F(6, -0.03), az: 6, el: 4, d: 0.88, facilita: 'lineare' },
    { t: F(6, 0.14), c: VERT ? [0, 1.14, 0.06] : [0.34, 1.27, 0.06], az: 14, el: 3, d: 2.5, dv: 1.0 },
    { t: F(9, 0.70), az: -26, el: 3, d: 2.4, facilita: 'lineare' },
    { t: TOTAL, az: 20, el: 5, d: 2.9 }]);

  /* ============================================================ schede */
  const mac = (p, o) => Object.assign({ gruppo: macro, punto: v3(p) }, o), XD = XC[XC.length - 1];
  const SCHEDE = [
    mac([VERT ? -0.8 : -1.6, YV - 0.2, 0.1], { id: 'zucchero', titolo: 'Glucosio', sotto: 'nel sangue', verso: { dx: -330, dy: 210 }, versoV: { dx: -60, dy: 170 }, inizio: M1 + 1.2, fine: E1 }),
    mac([XD + 0.5, YC + 0.2, 0.9], { id: 'cellula', titolo: 'Cellula', sotto: 'lo usa come energia', verso: { dx: 210, dy: -190 }, versoV: { dx: 20, dy: 210 }, inizio: Math.max(M1 + 1.5, TP(1, 'cellule', 0.9) - 0.3), fine: E1 }),
    { id: 'stomaco', titolo: 'Stomaco e intestino', sotto: 'digeriscono il pasto', punto: [0.06, 1.10, 0.18], verso: { dx: 430, dy: -90 }, versoV: { dx: 130, dy: -250 }, inizio: T_PASTO + 0.45, fine: F(3, -0.05) },
    { id: 'pancreas', titolo: 'Pancreas', sotto: 'produce l’insulina', punto: [0.035, 1.055, 0.14], verso: { dx: 430, dy: 60 }, versoV: { dx: 150, dy: 270 }, inizio: TP(3, 'insulina', 0.02) + 0.3, fine: M2 + 0.1 },
    mac([0.4, (YV + YC) / 2 + 0.05, 0.2], { id: 'insulina', titolo: 'Insulina', sotto: 'aiuta il glucosio a entrare', colore: '#6fdcff', verso: { dx: 430, dy: 10 }, versoV: { dx: 150, dy: -170 }, inizio: M2 + 1.5, fine: F(4, -0.04) }),
    { id: 'cervello', titolo: 'Cervello', sotto: 'molto sensibile alla carenza', punto: [0.02, 1.57, 0.10], verso: { dx: 420, dy: 40 }, versoV: { dx: 170, dy: 290 }, inizio: TP(5, 'cervello', 0.05) + 0.85, fine: F(6, -0.05) }];
  const SCENE = [{ nome: 'Il glucosio, fonte di energia', inizio: 0 }, { nome: 'Dopo un pasto', inizio: F(2, -0.03) }, { nome: 'Il lavoro dell’insulina', inizio: F(3, -0.03) }, { nome: 'Quando scende troppo', inizio: F(4, -0.03) }, { nome: 'Il cervello ne risente', inizio: F(5, -0.03) }, { nome: 'Come si riconosce', inizio: F(6, -0.03) }, { nome: 'Se è vigile e deglutisce', inizio: F(7, -0.03) }, { nome: 'Se non è vigile', inizio: F(8, -0.03) }, { nome: 'Mai insulina', inizio: F(9, -0.03) }];
  /* indicatore senza numeri: quanto glucosio c'è nel sangue */
  function indicatore(c, t) { const a = fin(t, M2 + 1.3, E2 + 0.1, 0.5, 0.4); if (a <= 0.001) return; const lv = livello(t), basso = lv < 0.25, col = basso ? '#FF9B8F' : KIT.giallo; c.save(); c.globalAlpha = a;
    if (VERT) { const x = 110, y = 1206, w = 830; pannello(c, x, y, w, 104, col); testo(c, 'Glucosio nel sangue', x + 28, y + 42, 32, 700, '#FFFFFF'); if (basso) testo(c, 'troppo basso', x + w - 28, y + 42, 32, 800, col, 'right');
      c.fillStyle = 'rgba(255,255,255,.18)'; K.rett(c, x + 28, y + 62, w - 56, 22, 11); c.fill(); c.fillStyle = col; K.rett(c, x + 28, y + 62, Math.max(24, (w - 56) * lv), 22, 11); c.fill(); }
    else { const x = 1630, y = 200, w = 222, h = 560; pannello(c, x, y, w, h, col); testo(c, 'Glucosio', x + w / 2, y + 46, 31, 700, '#FFFFFF', 'center'); testo(c, 'nel sangue', x + w / 2, y + 84, 31, 700, '#FFFFFF', 'center'); const H = 380, y0 = y + 112; c.fillStyle = 'rgba(255,255,255,.18)'; K.rett(c, x + w / 2 - 24, y0, 48, H, 24); c.fill(); const q = Math.max(48, H * lv); c.fillStyle = col; K.rett(c, x + w / 2 - 24, y0 + H - q, 48, q, 24); c.fill(); if (basso) testo(c, 'troppo basso', x + w / 2, y + h - 24, 29, 800, col, 'center'); } c.restore(); }

  function aggiorna(t, s2) {
    TORACE.uResp.value = T.resp(t); const d = K.telecamera(CAM, t), lon = ss(0.06, 0.42, d), int = ss(2.0, 3.6, d / (VERT ? 0.86 : 1)), add = (1 - ss(0.9, 1.7, d)) * (t < E2 ? 1 : 0), capo = (1 - ss(1.1, 1.8, d)) * (t > E2 ? 1 : 0), cos = mix(0.34, 0.08, add);
    T.aspetto(t, { tor: 0.45 * (1 - int), fuori: 1, lon, pelle: lon, fase: battito(t) }); T.aria(0, 0, 0.001);  K.opacita('costole', cos * lon); K.opacita('colonna', 0.4 * lon); for (const n of T.LOBI) K.opacita(n, mix(0.16, 0.05, add) * lon); K.opacita('diaframma', mix(0.18, 0.06, add) * lon); K.opacita('trachea', 0.3 * lon); K.opacita('laringe', 0.3 * lon); K.opacita('arterie', 0.42 * lon); K.opacita('vene', 0.34 * lon); K.opacita('arterie_polm', 0.2 * lon); K.opacita('vene_polm', 0.2 * lon);
    const pan = fin(t, TP(3, 'pancreas', 0.15) - 0.6, M2 + 1, 0.6, 0.4); K.opacita('fegato', lon * mix(0.38, 0.22, pan)); K.opacita('stomaco', lon * mix(0.85, 0.28, pan)); K.opacita('duodeno', lon); K.opacita('pancreas', lon); K.opacita('reni', 0.55 * lon); K.opacita('cervello', lon);
    acc.sto.value = 0.7 * fin(t, T_PASTO, F(3, -0.02), 0.5, 0.5); acc.duo.value = 0.7 * fin(t, T_PASTO + 0.8, F(3, -0.02), 0.5, 0.5); acc.pan.value = pan * 0.8; T.acc.cer.value = 0.7 * fin(t, TP(5, 'cervello', 0.05), F(6, -0.05), 0.5, 0.5);
    CIR.aggiorna(corsa(t), {}, lon, mix(capo > 0.5 ? 0.45 : 0.7, 1.55, int));
    const vis = (1 - ss(0.07, 0.22, d)); macro.visible = vis > 0.01; if (macro.visible) { V.aggiorna({ t, f: fv(t) * 0.9, pieno: 1, vis }); MC.mem.opacity = vis; MC.nuc.opacity = vis; acC.value = 0.5 * clamp(livello(t) * 1.4 - 0.2) * insul(t); molecole(t, vis); }
    indicatore(s2, t); const Z = VERT ? { y: 850, h: 360 } : { y: 250, h: 470 }, fx = VERT ? 790 : 1600, fy = VERT ? 1060 : 640;
    FIGURE.elenco(K, s2, t, { titolo: 'Possono comparire', inizio: TP(6, 'sudorazione', 0.15) - 0.5, fine: F(7, -0.05), voci: [['sudorazione', TP(6, 'sudorazione', 0.15)], ['tremori', TP(6, 'tremori', 0.3)], ['confusione', TP(6, 'confusione', 0.45)], ['perdita di coscienza', TP(6, 'perdita', 0.75)]] });
    K.azione(s2, t, { zona: Z, inizio: F(7, 0.04), fine: F(8, -0.04), numero: '✓', titolo: 'Zuccheri rapidi', righe: ['secondo il suo', 'piano di cura'] }); FIGURE.beve(s2, VERT ? 800 : 1700, VERT ? 1060 : 610, VERT ? 1.05 : 0.92, fin(t, F(7, 0.04), F(8, -0.04), 0.45, 0.35));
    K.azione(s2, t, { zona: Z, inizio: F(8, 0.02), fine: F(9, -0.04), simbolo: 'tel', titolo: 'Chiama subito il 112', righe: VERT ? ['niente cibo', 'né bevande'] : ['niente cibo né bevande'] }); FIGURE.nienteBere(s2, VERT ? 830 : 1660, VERT ? 1085 : 610, VERT ? 0.85 : 0.82, fin(t, F(8, 0.02), F(9, -0.04), 0.45, 0.35));
    K.azione(s2, t, { zona: Z, inizio: F(9, 0.02), fine: T_FINE + 0.3, numero: '!', titolo: 'Mai insulina', righe: VERT ? ['per un sospetto calo', 'dello zucchero'] : ['per un sospetto calo', 'dello zucchero nel sangue'] }); FIGURE.nienteSiringa(s2, VERT ? 830 : 1700, VERT ? 1085 : 620, VERT ? 0.85 : 0.72, fin(t, F(9, 0.02), T_FINE + 0.3, 0.45, 0.35));
    K.chiusura(s2, t, T_FINE, { frase: 'Vigile e deglutisce: zuccheri.\nAltrimenti 112' });
  }
  const EFF = []; for (const e of [[M1 + 0.5, 'tuffo'], [F(2, 0.05), 'tuffo'], [M2 + 0.6, 'tuffo'], [F(5, 0.05), 'tuffo'], [F(6, 0.03), 'passaggio'], [T_FINE + 0.4, 'passaggio']]) EFF.push({ file: e[1], evento: e[0] });
  for (const s of SCHEDE) EFF.push({ file: 'scheda', evento: s.inizio + 0.12 }); for (const e of [F(7, 0.04) + 0.1, F(8, 0.02) + 0.1, F(9, 0.02) + 0.1]) EFF.push({ file: 'scheda', evento: e });
  window.__audio = { effetti: EFF, finale: T_FINE + 0.5, totale: TOTAL, sezioni: [0, F(2), F(3), F(4), F(5), F(6), F(8), T_FINE] };
  K.avvia(SCENE, aggiorna, SCHEDE);
})();
