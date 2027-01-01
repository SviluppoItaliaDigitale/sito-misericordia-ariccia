/* scena.js — puntata 5 «Anafilassi: quando la difesa dell'organismo si scatena». Corpo e vasi veri (torace.js, flussi.js);
   mastocita, capillare e bronco ingranditi. I mediatori vanno dalla cellula al vaso, il liquido esce dal vaso ai tessuti.
   Nessuna marca né colore di autoiniettore, nessuna dose. Alessandro Cuollo, 1/1/2027. */
(function () {
  'use strict';
  const K = window.CORPO(Object.assign({ titolo: 'Anafilassi: quando la difesa si scatena', firmaFondo: true, frasi: 11, coda: 5 }, window.TORACE.cfg));
  const { THREE, clamp, mix, morb, liscia: ss, fin, v3, P, F, TP, TOTAL, VERT, std, hash, dentro, KIT, testo, pannello, PARTI } = K;
  const T_FINE = F(11, 0.66), T_REA = TP(2, 'scatenare', 0.45) - 0.3, T_LIB = TP(3, 'liberano', 0.15) - 0.1, T_DIL = TP(3, 'dilatare', 0.45) - 0.2, T_ESC = TP(3, 'fuoriuscita', 0.65) - 0.2, T_PRE = TP(4, 'pressione', 0.05) - 0.1, T_GON = TP(4, 'gonfiarsi', 0.55) - 0.3, T_RES = TP(4, 'restringersi', 0.75) - 0.4, T_ADR = TP(11, 'contrastare', 0.1);
  const T = TORACE.monta(K, TORACE.respiri([{ da: 0, a: F(4), periodo: 4.4 }, { da: F(4), a: T_ADR, periodo: 2.8, alto: 0.7, ins: 0.42 }, { da: T_ADR, a: TOTAL + 4, periodo: 3.8, alto: 0.9 }]));
  const CIR = FLUSSI.circolo(K), battito = FLUSSI.fase([[0, 1.15], [T_PRE, 1.15], [T_PRE + 2.5, 1.75], [T_ADR, 1.75], [T_ADR + 4, 1.4]]), corsa = FLUSSI.fase([[0, 0.34], [T_PRE, 0.34], [T_PRE + 1.5, 0.15], [T_ADR, 0.15], [T_ADR + 3, 0.30]]);

  /* ============================================================ mastocita e capillare, poi bronco */
  const PM = v3(K.A.percorsi[3].punti[95]), UB = 0.003, macro = new THREE.Group(); dentro.add(macro); macro.position.copy(PM); macro.scale.setScalar(UB);
  const V = FLUSSI.vaso(K, macro, { seme: 5, lungo: VERT ? 3.2 : 4.6, globuli: 90, gocce: 44 }); V.g.position.set(0, VERT ? -1.7 : -1.50, 0); const fv = FLUSSI.fase([[0, 1.2], [T_DIL, 1.2], [T_DIL + 1.5, 0.6]]);
  const cel = new THREE.Group(); macro.add(cel); cel.position.set(VERT ? -0.8 : -1.3, VERT ? 1.75 : 1.50, 0); const MCEL = { mem: K.prepara(std(0xb9a6e8, { depthWrite: false, roughness: 0.3, side: THREE.FrontSide }), { vetro: true }), nuc: std(0x5b3f9e, { roughness: 0.6 }), gra: std(0xFCEB0C, { roughness: 0.4, emissive: 0x6b6000 }) };
  { const g = new THREE.SphereGeometry(1.12, 64, 44), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + 0.035 * Math.sin(7 * x + 1) * Math.sin(8 * y) + 0.03 * Math.sin(9 * z + 4 * x); p.setXYZ(i, x * k, y * k, z * k); } g.computeVertexNormals();
    const a = new THREE.Mesh(g, MCEL.mem), b = new THREE.Mesh(new THREE.SphereGeometry(0.42, 32, 24), MCEL.nuc); b.position.set(-0.15, 0.12, -0.1); a.renderOrder = 6; b.renderOrder = 3; cel.add(a, b); }
  const NG = 120, gra = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 14, 10), MCEL.gra, NG); gra.frustumCulled = false; gra.renderOrder = 4; macro.add(gra); const fGra = K.sfuma(gra); const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _v = new THREE.Vector3();
  /* granuli: fermi nella cellula; alla liberazione una parte esce e raggiunge la parete del capillare */
  function granuli(t, vis) { for (let i = 0; i < NG; i++) { const y = 1 - 2 * hash(i * 3.1), a = hash(i * 5.7) * 6.283, r = 0.55 + 0.42 * hash(i * 7.9), c = Math.sqrt(1 - y * y), da = [cel.position.x + r * c * Math.cos(a), cel.position.y + r * y, r * c * Math.sin(a)], va = i % 5 < 3, t0 = T_LIB + (E1 - T_LIB - 0.6) * hash(i * 2.3), u = va ? clamp((t - t0) / 2.6) : 0, e = u * u * (3 - 2 * u);
      const ax = cel.position.x + (hash(i * 9.3) - 0.5) * 5.2, ay = V.g.position.y + 1.25 + 0.5 * hash(i * 4.7); _v.set(mix(da[0], ax, e), mix(da[1], ay, e) + 0.35 * Math.sin(Math.PI * u) * (hash(i) - 0.5), mix(da[2], 0.15, e)); _s.setScalar(mix(0.085, 0.060, e)); fGra(i, 1 - ss(0.85, 1, u)); _m.compose(_v, _q, _s); gra.setMatrixAt(i, _m); } fGra.fine(); gra.instanceMatrix.needsUpdate = true; }
  const RAMO = T.RAMI.find(r => r.nome === 'FMA68220') || T.RAMI[0], PB = RAMO.punti[Math.round(RAMO.punti.length * 0.62)].clone(), mb = new THREE.Group(); dentro.add(mb); mb.position.copy(PB); mb.scale.setScalar(0.0036); mb.rotation.y = -16 * Math.PI / 180; const BR = BRONCO.crea(K, mb); let vBr = 0; K.miscele.push({ mostra: a => { BR.g.visible = a; }, o: () => vBr });

  /* ============================================================ telecamera */
  const cT = VERT ? [0, 0.87, 0.08] : [-0.30, 0.83, 0.08], cM = PM.toArray(), cB = [PB.x, PB.y + (VERT ? 0 : 0.0008), PB.z], M1 = F(3, 0.02), E1 = F(4, -0.04), M2 = T_GON - 0.9, E2 = F(5, -0.05), dM = VERT ? 0.047 : 0.0455;
  const CAM = K.riempi([
    { t: 0, c: [0, VERT ? 1.02 : 1.14, 0.06], az: -26, el: 5, d: 3.0, dv: 0.95 },
    { t: F(2, 0.05), c: cT, az: -6, el: 4, d: 4.5, dv: 0.86 },
    { t: F(3, -0.05), az: 14, el: 4, d: 4.3, facilita: 'lineare' },
    { t: M1 + 1.2, c: cM, az: 0, el: 3, d: dM, dv: 1 },
    { t: E1, az: 8, el: 5, d: dM * 1.12, facilita: 'lineare' },
    { t: F(4, 0.12), c: cT, az: -10, el: 4, d: 4.4, dv: 0.86 },
    { t: M2, az: -2, el: 4, d: 4.3, facilita: 'lineare' },
    { t: M2 + 1.2, c: cB, az: -16, el: 2, d: VERT ? 0.0215 : 0.0238, dv: 1.18 },
    { t: E2, az: -8, el: 4, d: VERT ? 0.0205 : 0.0230, facilita: 'lineare' },
    { t: F(5, 0.14), c: VERT ? [0, 1.14, 0.06] : [0.34, 1.27, 0.06], az: 14, el: 3, d: 2.5, dv: 1.0 },
    { t: F(7, -0.04), az: -14, el: 3, d: 2.4, facilita: 'lineare' },
    { t: F(7, 0.14), c: VERT ? [0, 0.50, 0.06] : [0.34, 0.80, 0.06], az: 28, el: 3, d: 2.9, dv: 1.0 },
    { t: F(9, -0.05), az: 20, el: 3, d: 2.8, facilita: 'lineare' },
    { t: F(9, 0.20), c: VERT ? [0, 1.14, 0.06] : [0.34, 1.27, 0.06], az: 8, el: 3, d: 2.5 },
    { t: F(11, -0.03), az: -16, el: 3, d: 2.4, facilita: 'lineare' },
    { t: F(11, 0.16), c: cT, az: -6, el: 4, d: 4.5, dv: 0.86 },
    { t: TOTAL, az: 34, el: 5, d: 4.7, facilita: 'lineare' }]);

  /* ============================================================ schede */
  const mac = (p, o) => Object.assign({ gruppo: macro, punto: typeof p === 'function' ? p : v3(p) }, o), nel = f => ({ gruppo: BR.g, punto: () => v3(f(BR.stato)) }), pr = (r, a, z) => [r * Math.cos(a), r * Math.sin(a), z], COSCIA = [0.155, 0.60, 0.10];
  const SCHEDE = [
    { id: 'difesa', titolo: 'Sistema immunitario', sotto: 'diffuso in tutto il corpo', punto: [0.03, 1.24, 0.16], verso: { dx: 400, dy: -40 }, versoV: { dx: 120, dy: 330 }, inizio: TP(1, 'immunitario', 0.15), fine: F(2, -0.03) },
    { id: 'tutto', titolo: 'Reazione in tutto il corpo', colore: '#FF9B8F', punto: [0.05, 1.10, 0.18], verso: { dx: 400, dy: -60 }, versoV: { dx: 60, dy: 330 }, inizio: T_REA, fine: F(3, -0.05) },
    mac([cel.position.x + 0.55, cel.position.y + 0.75, 0.6], { id: 'cellula', titolo: 'Cellula di difesa', sotto: 'libera mediatori', verso: { dx: 480, dy: 10 }, versoV: { dx: 260, dy: -60 }, inizio: M1 + 1.0, fine: E1 }),
    mac([cel.position.x + 0.9, cel.position.y - 1.25, 0.2], { id: 'istamina', titolo: 'Istamina', verso: { dx: 430, dy: 30 }, versoV: { dx: 260, dy: 20 }, inizio: TP(3, 'istamina', 0.3) + 0.3, fine: E1 }),
    mac(t => v3([VERT ? 0.6 : 1.9, V.g.position.y - mix(1, 1.38, ss(T_DIL, T_DIL + 1.5, t)) + 0.35, -0.1]), { id: 'vaso', titolo: 'Il vaso si dilata', sotto: 'e il liquido esce nei tessuti', colore: '#FF9B8F', verso: { dx: 330, dy: -160 }, versoV: { dx: 120, dy: -190 }, inizio: T_DIL + 0.5, fine: E1 }),
    { id: 'press', titolo: 'La pressione può abbassarsi', colore: '#FF9B8F', punto: [0.02, 1.02, 0.15], verso: { dx: 400, dy: 20 }, versoV: { dx: 40, dy: 330 }, inizio: T_PRE + 0.3, fine: M2 - 0.1 },
    Object.assign({ id: 'gonfia', titolo: 'La parete si gonfia', colore: '#FF9B8F', verso: { dx: 540, dy: -130 }, versoV: { dx: 150, dy: -470 }, inizio: Math.max(T_GON, M2 + 0.9), fine: E2 }, nel(s => pr((s.Rp + s.rL) / 2, 0.75, 0.56))),
    Object.assign({ id: 'stringe', titolo: 'Il bronco si restringe', colore: '#FF9B8F', verso: { dx: -520, dy: 260 }, versoV: { dx: -60, dy: 430 }, inizio: T_RES + 0.3, fine: E2 }, nel(s => pr(s.rL * 0.9, 3.9, 0.55))),
    { id: 'coscia', titolo: 'Lato esterno della coscia', punto: COSCIA, verso: { dx: -520, dy: 60 }, versoV: { dx: -190, dy: -230 }, inizio: TP(7, 'usarlo', 0.5), fine: F(9, -0.06) }];
  const SCENE = [{ nome: 'La difesa del corpo', inizio: 0 }, { nome: 'Una reazione gravissima', inizio: F(2, -0.02) }, { nome: 'Che cosa succede ai vasi', inizio: F(3, -0.03) }, { nome: 'Pressione e respiro', inizio: F(4, -0.03) }, { nome: 'Come si riconosce', inizio: F(5, -0.03) }, { nome: 'Che cosa fare', inizio: F(6, -0.03) }, { nome: 'La posizione giusta', inizio: F(9, -0.03) }, { nome: 'L’adrenalina', inizio: F(11, -0.03) }];
  const SEGNI = [['difficoltà a respirare', TP(5, 'difficoltà', 0.1)], ['perdita di forza', TP(5, 'forza', 0.35) - 0.2], ['svenimento', TP(5, 'svenire', 0.5) - 0.1]];
  function segni(c, t) { const a = fin(t, SEGNI[0][1] - 0.5, F(6, -0.05), 0.45, 0.4); if (a <= 0.001) return; const Z = VERT ? { x: 110, y: 850, w: 830, r: 72 } : { x: 1230, y: 270, w: 590, r: 84 };
    c.save(); c.globalAlpha = a; pannello(c, Z.x, Z.y, Z.w, 152 + SEGNI.length * Z.r); testo(c, 'Possibili segnali', Z.x + 34, Z.y + 56, 34, 800, KIT.giallo);
    SEGNI.forEach(([s, t0], i) => { const b = morb((t - t0 + 0.1) / 0.4); c.globalAlpha = a * b; const y = Z.y + 82 + i * Z.r + 46 + (1 - b) * 14; c.fillStyle = KIT.giallo; c.beginPath(); c.arc(Z.x + 50, y - 12, 9, 0, 7); c.fill(); testo(c, s, Z.x + 80, y, 37, 700, '#FFFFFF'); });
    c.globalAlpha = a * morb((t - TP(5, 'cutanee', 0.9) + 0.9) / 0.4); testo(c, 'anche senza segni sulla pelle', Z.x + 34, Z.y + 122 + SEGNI.length * Z.r, 31, 700, KIT.giallo); c.restore(); }
  /* figure: persona sdraiata e persona seduta con le gambe distese */
  const tratto = (c, w, col, ...p) => { c.lineWidth = w; c.strokeStyle = col; c.beginPath(); p.forEach(([a, b], i) => (i ? c.lineTo(a, b) : c.moveTo(a, b))); c.stroke(); };
  function figura(c, x, y, k, a, seduta) { if (a <= 0.001) return; c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(k, k); c.lineCap = c.lineJoin = 'round'; const B = '#FFFFFF'; tratto(c, 8, KIT.azzurro, [-190, 40], [190, 40]);
    if (seduta) { tratto(c, 9, KIT.azzurro, [-112, 36], [-112, -110]); tratto(c, 30, B, [-76, 10], [-86, -72]); tratto(c, 22, B, [-76, 16], [40, 18], [140, 18], [146, 0]); tratto(c, 16, B, [-84, -62], [-40, -22], [2, -2]); c.fillStyle = B; c.beginPath(); c.arc(-84, -112, 25, 0, 7); c.fill(); }
    else { tratto(c, 30, B, [-96, 16], [-14, 18]); tratto(c, 22, B, [-14, 19], [70, 19], [156, 19], [158, 0]); tratto(c, 16, B, [-88, 4], [-40, -4], [8, 6]); c.fillStyle = B; c.beginPath(); c.arc(-142, 12, 25, 0, 7); c.fill(); } c.restore(); }

  function aggiorna(t, s2) {
    const R = T.resp(t); TORACE.uResp.value = R; const d = K.telecamera(CAM, t), lon = ss(0.06, 0.42, d), int = ss(2.0, 3.6, d / (VERT ? 0.86 : 1));
    const calo = ss(T_PRE, T_PRE + 1.5, t) * (1 - 0.8 * ss(T_ADR, T_ADR + 3, t));
    T.aspetto(t, { tor: 0.45 * (1 - int), fuori: 1, lon, fase: battito(t), forza: 1 }); T.aria(0, 0, 0.001); PARTI.pelle.visible = lon > 0.01;
    K.opacita('costole', 0.34 * lon); K.opacita('colonna', 0.4 * lon); for (const n of T.LOBI) K.opacita(n, 0.20 * lon); K.opacita('diaframma', 0.22 * lon); K.opacita('trachea', 0.6 * lon); K.opacita('laringe', 0.6 * lon); K.opacita('arterie', 0.42 * lon); K.opacita('vene', 0.34 * lon); K.opacita('arterie_polm', 0.3 * lon); K.opacita('vene_polm', 0.3 * lon);
    T.acc.bro.value = 0.8 * fin(t, M2 - 1, M2 + 1, 0.5, 0.5); const w = k => mix(1, k, calo); CIR.aggiorna(corsa(t), { testa: w(0.5), braccia: w(0.3), gambe: w(0.3), pancia: w(0.4) }, lon, mix(0.7, 1.55, int));
    const v1 = (1 - ss(0.07, 0.22, d)) * (t < F(4, 0.3) && t < M2 ? 1 : 0), v2 = (1 - ss(0.07, 0.22, d)) * (v1 > 0 || t < M2 ? 0 : 1);
    macro.visible = v1 > 0.01; if (macro.visible) { const a = ss(T_DIL, T_DIL + 1.5, t); V.aggiorna({ t, f: fv(t), cal: mix(1, 1.38, a), esce: ss(T_ESC, T_ESC + 1.5, t), vis: v1 }); MCEL.mem.opacity = v1; MCEL.nuc.opacity = MCEL.gra.opacity = v1; granuli(t, v1); }
    vBr = v2; mb.visible = v2 > 0.01; if (mb.visible) BR.aggiorna({ m: 0.9 * ss(T_RES, T_RES + 1.5, t), gon: ss(T_GON, T_GON + 1.6, t), mu: 0, R, vis: 1, t });
    segni(s2, t); const Z = VERT ? {} : { y: 270, h: 380 }, Zf = VERT ? { y: 850, h: 360 } : { y: 250, h: 470 };
    K.azione(s2, t, { zona: Z, inizio: TP(6, 'chiama', 0.4) - 0.4, fine: F(7, -0.04), simbolo: 'tel', titolo: 'Chiama subito il 112', righe: ['al primo sospetto'] });
    K.azione(s2, t, { zona: Z, inizio: F(7, 0.02), fine: F(8, -0.05), numero: '!', titolo: 'Il suo autoiniettore', righe: ['se ha l’adrenalina prescritta,', 'aiuta la persona a usarla'] });
    K.azione(s2, t, { zona: Z, inizio: F(8, 0.02), fine: F(9, -0.05), numero: '5′', titolo: 'Ancora sintomi?', righe: ['dopo 5 minuti, la seconda dose', 'se le è stata prescritta'] });
    const dis = (i, f, se, ti, ri) => { K.azione(s2, t, { zona: Zf, inizio: i, fine: f, numero: '!', titolo: ti, righe: ri }); figura(s2, VERT ? 735 : 1610, VERT ? (se ? 1002 : 960) : se ? 658 : 655, VERT ? 0.82 : se ? 0.95 : 1.05, fin(t, i, f, 0.45, 0.35), se); };
    dis(F(9, 0.0), F(10, -0.05), false, 'Sdraiata', ['non deve alzarsi né camminare']); dis(F(10, 0.0), F(11, -0.05), true, 'Se respira male', ['seduta, con le gambe distese']);
    K.chiusura(s2, t, T_FINE, { frase: 'Sospetta anafilassi?\nAgisci subito' });
  }
  const EFF = T.respiriEffetti(0); for (const e of [[F(2, -0.02), 'passaggio'], [M1 + 0.3, 'tuffo'], [F(4, 0.0), 'tuffo'], [M2 + 0.4, 'tuffo'], [F(5, 0.02), 'tuffo'], [F(7, 0.03), 'passaggio'], [F(9, 0.05), 'passaggio'], [F(11, 0.02), 'passaggio'], [T_FINE + 0.4, 'passaggio']]) EFF.push({ file: e[1], evento: e[0] });
  for (const s of SCHEDE) EFF.push({ file: 'scheda', evento: s.inizio + 0.12 }); for (const e of [TP(6, 'chiama', 0.4) - 0.3, F(7, 0.02) + 0.1, F(9, 0) + 0.1, F(10, 0) + 0.1]) EFF.push({ file: 'scheda', evento: e });
  window.__audio = { effetti: EFF, finale: T_FINE + 0.5, totale: TOTAL, sezioni: [0, F(2), F(3), F(4), F(5), F(6), F(9), T_FINE] };
  K.avvia(SCENE, aggiorna, SCHEDE);
})();
