/* scena.js — puntata 9 «Trombosi ed embolia polmonare: il viaggio di un coagulo». Corpo, vene, cuore, arterie dei polmoni e
   bronchi veri; le vene profonde delle gambe (che l'atlante non ha) seguono le arterie. Valvole aperte verso il cuore.
   Il coagulo va gamba → vena cava inferiore → cuore destro → arteria polmonare. Alessandro Cuollo, 1/1/2027. */
(function () {
  'use strict';
  const K = window.CORPO(Object.assign({ senzaCervello: true, titolo: 'Trombosi ed embolia polmonare', firmaFondo: true, frasi: 8, coda: 5 }, window.TORACE.cfg));
  const { THREE, A, clamp, mix, morb, liscia: ss, fin, v3, P, F, TP, TOTAL, VERT, std, hash, dentro, KIT, PARTI } = K;
  const T_FINE = F(8, 0.62), T_COA = TP(3, 'coagulo', 0.12) - 0.3, T_STA = TP(4, 'staccarsi', 0.2) - 0.3, T_CU = TP(4, 'cuore', 0.5), T_POL = TP(4, 'arterie', 0.75), T_AR = T_CU + 1.1;   // T_AR: il coagulo arriva al cuore, un secondo dopo la parola, per poterlo seguire
  const Q = TORACE.respiri([{ da: 0, a: TOTAL + 4, periodo: 4.4 }]), T = TORACE.monta(K, Q), CIR = FLUSSI.circolo(K), corsa = FLUSSI.fase([[0, 0.30]]), battito = FLUSSI.fase([[0, 1.15]]);

  /* ---------- vene profonde delle gambe (vasi.py): dalla caviglia al bacino */
  const perc = (tipo, nome) => A.percorsi.find(p => p.tipo === tipo && p.nome === nome).punti.map(v3);
  const gamba = lato => { const b = perc('vene', 'bacino_' + lato), g = perc('vene', 'gamba_' + lato).slice(b.length - 1).filter(p => p.y > 0.04); return { su: g.reverse(), bacino: b.slice().reverse() }; };
  const GS = gamba('sx'), GD = gamba('dx'), mVe = std(0x4f7fe8, { roughness: 0.5, depthWrite: false }), VENE = []; [GS, GD].forEach(g => { const me = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(g.su), 160, 0.0046, 12), mVe); me.renderOrder = 2; dentro.add(me); VENE.push(me); });
  const POLM = perc('arterie_polm', 'dx_basso'), VIA = new THREE.CatmullRomCurve3(GS.su.slice(Math.round(GS.su.length * 0.30)).filter((_, i) => i % 6 === 0).concat(GS.bacino.filter((_, i) => i % 6 === 0), [v3(P.cav_ad), v3(P.cav_vd), v3(P.tronco_polm)], POLM.filter((_, i) => i % 6 === 2 && i < POLM.length * 0.46)), false, 'centripetal');
  const LV = VIA.getLength(), vicinoA = p => { let b = [9, 0]; for (let i = 0; i <= 400; i++) { const d = VIA.getPointAt(i / 400).distanceTo(p); if (d < b[0]) b = [d, i / 400]; } return b[1]; }, U_CU = vicinoA(v3(P.cav_ad));
  const grumo = (n, r, seme) => { const g = new THREE.SphereGeometry(r, 40, 28), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i) / r, y = p.getY(i) / r, z = p.getZ(i) / r, w = 1 + 0.16 * Math.sin(5 * x + seme) * Math.sin(6 * y + 1) + 0.12 * Math.sin(7 * z + 2 * x + seme); p.setXYZ(i, p.getX(i) * w * 1.25, p.getY(i) * w, p.getZ(i) * w); } g.computeVertexNormals(); return g; };
  const mCo = std(0x8a1a24, { roughness: 0.6, emissive: 0x2c0306 }), mVi = std(0xc4202c, { roughness: 0.55, emissive: 0x5a0a10 }), viaggio = new THREE.Mesh(grumo(1, 0.0105, 2), mVi); viaggio.renderOrder = 8; viaggio.frustumCulled = false; dentro.add(viaggio);
  const posto = t => t < T_AR ? mix(0.0, U_CU, ss(T_STA + 0.9, T_AR, t)) : mix(U_CU, 1, ss(T_AR, T_POL + 2.2, t));

  /* ============================================================ vena ingrandita in verticale, con valvole e muscoli */
  const PM = GS.su[Math.round(GS.su.length * 0.30)].clone(), UB = 0.0026, macro = new THREE.Group(); dentro.add(macro); macro.position.copy(PM); macro.scale.setScalar(UB);
  const tubo = new THREE.Group(); macro.add(tubo); tubo.rotation.z = Math.PI / 2; const V = FLUSSI.vaso(K, tubo, { seme: 9, lungo: VERT ? 4.3 : 3.4, globuli: VERT ? 106 : 84, gocce: 1, colori: { rossi: K.SANGUE.cupo, int: 0x4b5fa8, est: 0x8ea4e0, taglio: 0xc3cff2 } });
  // spinta del muscolo: il sangue sale nella prima parte di ogni ciclo e le valvole si chiudono nella seconda
  const CIC = 2.8, pompa = t => { const p = (t / CIC) % 1; return p < 0.5 ? Math.sin(Math.PI * p / 0.5) ** 2 : 0; }, fv = t => { const n = Math.floor(t / CIC), p = (t / CIC) % 1, q = clamp(p / 0.5); return 1.5 * (n + q - Math.sin(2 * Math.PI * q) / (2 * Math.PI)); };
  const mVal = std(0xdfe6ff, { roughness: 0.5, emissive: 0x2a3566 }), XV = [-1.55, 1.05], NU = 12, NW = 14, LEM = [];
  XV.forEach(x0 => [-1, 1].forEach(s => { const g = new THREE.BufferGeometry(), idx = []; g.setAttribute('position', new THREE.BufferAttribute(new Float32Array((NU + 1) * (NW + 1) * 3), 3)); for (let i = 0; i < NU; i++) for (let j = 0; j < NW; j++) { const k = i * (NW + 1) + j; idx.push(k, k + 1, k + NW + 1, k + 1, k + NW + 2, k + NW + 1); } g.setIndex(idx); const me = new THREE.Mesh(g, mVal); me.frustumCulled = false; me.renderOrder = 4; tubo.add(me); LEM.push({ g, x0, s }); }));
  function valvole(ap, cal) { for (const { g, x0, s } of LEM) { const p = g.attributes.position; for (let i = 0; i <= NU; i++) { const u = i / NU; for (let j = 0; j <= NW; j++) { const th = (j / NW) * Math.PI / 2, yw = cal * Math.cos(th), zw = -cal * Math.sin(th), yt = yw * mix(0.02, 0.86, ap) + 0.02, c = Math.sin(Math.PI * u) * (1 - ap) * 0.16; p.setXYZ(i * (NW + 1) + j, x0 + 0.95 * u - c, s * mix(yw, yt, Math.pow(u, 0.8)), zw * mix(1, 0.94, u) + 0.004); } } p.needsUpdate = true; g.computeVertexNormals(); } }
  const mMu = std(0xb5483f, { roughness: 0.6, emissive: 0x2c0a08 }), MUS = [-1, 1].map(s => { const g = new THREE.SphereGeometry(1, 48, 32), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), w = 1 + 0.045 * Math.sin(14 * Math.atan2(z, x)); p.setXYZ(i, x * w, y, z * w); } g.computeVertexNormals(); const me = new THREE.Mesh(g, mMu); me.renderOrder = 1; macro.add(me); return { me, s }; });
  const fermo = new THREE.Mesh(grumo(1, 0.62, 5), mCo); fermo.renderOrder = 6; tubo.add(fermo); const pezzo = new THREE.Mesh(grumo(1, 0.30, 8), mCo); pezzo.renderOrder = 6; tubo.add(pezzo);

  /* ============================================================ telecamera */
  const cG = VERT ? [0.02, 0.42, 0.08] : [-0.12, 0.42, 0.08], cM = [PM.x - (VERT ? 0.0005 : 0), PM.y, PM.z], M1 = F(1, 0.40), E1 = T_STA + 0.5, dM = VERT ? 0.0455 : 0.0300, cS = [VERT ? 0 : -0.05, VERT ? 1.20 : 1.14, 0.10];
  const CAM = K.riempi([
    { t: 0, c: cG, az: -22, el: 5, d: 2.1, dv: 1.0 },
    { t: M1, az: -6, el: 4, d: 1.9, facilita: 'lineare' },
    { t: M1 + 1.4, c: cM, az: 0, el: 2, d: dM, dv: 1 },
    { t: E1, az: 8, el: 4, d: dM * 0.95, facilita: 'lineare' },
    { t: E1 + 1.1, c: VERT ? [0.02, 0.80, 0.08] : [-0.16, 0.80, 0.08], az: -8, el: 4, d: VERT ? 3.0 : 3.1, dv: 1 },
    { t: T_AR - 0.75, c: VERT ? [0.02, 0.84, 0.08] : [-0.14, 0.84, 0.08], az: -6, el: 4, d: VERT ? 2.9 : 2.9, dv: 1 },
    { t: T_AR + 0.35, c: cS, az: -4, el: 3, d: VERT ? 1.25 : 1.12, dv: 1.05 },
    { t: F(5, 0.15), c: [VERT ? -0.02 : -0.07, 1.19, 0.10], az: -12, el: 3, d: 0.92, dv: 1.1 },
    { t: F(6, -0.03), az: 8, el: 3, d: 0.88, facilita: 'lineare' },
    { t: F(6, 0.12), c: VERT ? [0, 1.14, 0.06] : [0.34, 1.27, 0.06], az: 14, el: 3, d: 2.5, dv: 1.0 },
    { t: F(8, 0.62), az: -24, el: 3, d: 2.35, facilita: 'lineare' },
    { t: TOTAL, az: 14, el: 5, d: 2.9 }]);

  /* ============================================================ schede */
  const mac = (p, o) => Object.assign({ gruppo: macro, punto: typeof p === 'function' ? p : v3(p) }, o), XF = -0.95, FER = [XF, 0.45, -0.25];
  const inMacro = (x, y, z) => v3([-y, x, z]);                    // dal tubo (asse x) al gruppo verticale
  const ARIA = (() => { const q = VIA.getPointAt(1); let b = [9, null]; T.RAMI.forEach(r => r.punti.forEach((p, i) => { const d = p.distanceTo(q); if (i > r.punti.length * 0.55 && i < r.punti.length - 8 && d > 0.030 && d < b[0]) b = [d, p]; })); return b[1]; })();
  const SCHEDE = [
    { id: 'vene', titolo: 'Vene profonde', sotto: 'riportano il sangue al cuore', punto: GS.su[Math.round(GS.su.length * 0.55)], verso: { dx: 400, dy: -30 }, versoV: { dx: 130, dy: -250 }, inizio: 0.4, fine: M1 + 0.1 },
    mac(t => inMacro(XV[1] + 0.55, -0.45, 0.02), { id: 'valvola', titolo: 'Valvola', sotto: 'si apre solo verso il cuore', verso: { dx: 420, dy: -30 }, versoV: { dx: 130, dy: 210 }, inizio: TP(2, 'valvole', 0.45), fine: T_COA - 0.1 }),
    mac(VERT ? [-2.1, 0.3, 0.9] : [2.1, -0.5, 0.9], { id: 'muscolo', titolo: 'Muscolo', sotto: 'quando si muove, spinge', verso: { dx: 330, dy: 130 }, versoV: { dx: 50, dy: 400 }, inizio: TP(2, 'muscoli', 0.25), fine: T_COA - 0.1 }),
    mac(t => inMacro(FER[0], FER[1] * 0.9, 0.35), { id: 'trombo', titolo: 'Coagulo', sotto: 'in una vena profonda', colore: '#FF9B8F', verso: { dx: -440, dy: 40 }, versoV: { dx: -180, dy: 190 }, inizio: T_COA + 1.2, fine: E1 - 0.1 }),
    { id: 'viaggia', titolo: 'Il coagulo si sposta', sotto: 'con il sangue', colore: '#FF9B8F', punto: t => VIA.getPointAt(clamp(posto(t))), verso: { dx: 400, dy: -60 }, versoV: { dx: 170, dy: -210 }, inizio: E1 + 1.1, fine: T_AR + 1.45 },
    { id: 'destro', titolo: 'Cuore destro', punto: v3(P.cav_ad), verso: { dx: -460, dy: 130 }, versoV: { dx: -190, dy: 280 }, inizio: T_AR + 0.3, fine: F(5, -0.05) },
    { id: 'aria', titolo: 'L’aria arriva', punto: t => T.respira(ARIA.clone(), T.resp(t)), verso: { dx: -420, dy: -120 }, versoV: { dx: -170, dy: -190 }, inizio: TP(5, 'aria', 0.25), fine: F(6, -0.05) },
    { id: 'blocco', titolo: 'Il sangue non passa', sotto: 'il coagulo chiude l’arteria', colore: '#FF9B8F', punto: () => VIA.getPointAt(1), verso: { dx: -420, dy: 190 }, versoV: { dx: -60, dy: 300 }, inizio: TP(5, 'sangue', 0.45) - 0.2, fine: F(6, -0.05) }];
  const SCENE = [{ nome: 'Il ritorno del sangue', inizio: 0 }, { nome: 'Muscoli e valvole', inizio: F(2, -0.03) }, { nome: 'La trombosi venosa profonda', inizio: F(3, -0.03) }, { nome: 'Il viaggio del coagulo', inizio: F(4, -0.03) }, { nome: 'L’embolia polmonare', inizio: F(5, -0.03) }, { nome: 'I segnali', inizio: F(6, -0.03) }, { nome: 'Niente fai da te', inizio: F(7, -0.03) }, { nome: 'Cure e prevenzione', inizio: F(8, -0.03) }];

  function aggiorna(t, s2) {
    TORACE.uResp.value = T.resp(t); const d = K.telecamera(CAM, t), lon = ss(0.08, 0.40, d), pol = fin(t, T_AR - 0.5, F(6, 0.1), 0.8, 0.6); FLUSSI.corpo(K, T, t, lon, 0.5 * (1 - pol), { fase: battito(t), polmoni: mix(0.16, 0.30, pol), coste: mix(0.34, 0.14, pol) });
    K.opacita('vene', mix(0.42, 0.6, pol) * lon); K.opacita('arterie_polm', mix(0.35, 1, pol) * lon); K.opacita('vene_polm', mix(0.3, 0.25, pol) * lon); mVe.opacity = 0.85 * lon; VENE.forEach(m => { m.visible = lon > 0.01; }); K.opacita('trachea', mix(0.35, 0.5, pol) * lon); T.aria(T.resp(t), pol * lon, clamp(d * 0.0042, 0.0006, 0.0034));
    CIR.aggiorna(corsa(t), {}, lon * (1 - 0.8 * pol), 0.85); const vv = fin(t, E1 + 0.3, F(6, 0.02), 0.5, 0.5) * lon; viaggio.visible = vv > 0.01; if (viaggio.visible) { viaggio.position.copy(VIA.getPointAt(clamp(posto(t)))); viaggio.scale.setScalar(mix(1.25, 0.78, pol)); viaggio.rotation.set(t * 0.3 * (posto(t) < 1 ? 1 : 0), 0.4, 0.3); }
    const vis = 1 - ss(0.07, 0.22, d); macro.visible = vis > 0.01; mCo.opacity = vis; mVi.opacity = vv; if (macro.visible) { const pm = pompa(t) * (1 - 0.75 * ss(T_COA, T_COA + 1.5, t)), cal = 1 - 0.14 * pm, co = ss(T_COA, T_COA + 3.0, t), st = ss(T_STA, T_STA + 1.4, t);
      V.aggiorna({ t: t * 0.5, f: fv(t) * 0.8, cal, vis }); valvole(ss(0.02, 0.35, pompa(t)), cal); for (const m of [mVal, mMu]) { m.opacity = vis; m.depthWrite = vis > 0.6; }
      MUS.forEach(({ me, s }) => { me.position.set(s * (2.35 - 0.20 * pm), 0, -0.3); me.scale.set(0.92 + 0.16 * pm, 3.1 - 0.12 * pm, 0.95 + 0.12 * pm); });
      fermo.visible = co > 0.01; fermo.position.set(...FER); fermo.scale.setScalar(Math.max(0.01, co)); pezzo.visible = co > 0.5; pezzo.position.set(FER[0] + 0.72 + 3.4 * st * st, mix(0.28, -0.05, st), -0.1); pezzo.scale.setScalar(Math.max(0.01, ss(0.5, 1, co))); }
    FIGURE.elenco(K, s2, t, { zona: VERT ? { y: 830 } : { y: 175 }, titolo: 'Fatti vedere dal medico', passo: 66, inizio: TP(6, 'dolore', 0.02) - 0.4, fine: VERT ? TP(6, 'improvvisa', 0.35) - 0.3 : F(7, -0.05), voci: [['gamba gonfia o dolorosa', TP(6, 'gamba', 0.1)]] });
    FIGURE.elenco(K, s2, t, { zona: VERT ? { y: 810 } : { y: 385 }, titolo: 'Chiama subito il 112', colore: '#FF9B8F', passo: 70, inizio: TP(6, 'improvvisa', 0.35) - 0.4, fine: F(7, -0.05), voci: [['respiro difficile, all’improvviso', TP(6, 'improvvisa', 0.35)], ['dolore al petto', TP(6, 'toracico', 0.55) - 0.3], ['svenimento', TP(6, 'svenimento', 0.65)]] });
    const Z = VERT ? { y: 850, h: 360 } : { y: 270, h: 380 };
    K.azione(s2, t, { zona: Z, inizio: F(7, 0.03), fine: F(8, -0.04), numero: '!', titolo: 'Niente fai da te', righe: ['né diagnosi, né anticoagulanti', 'senza prescrizione'] });
    FIGURE.elenco(K, s2, t, { titolo: 'Il medico decide', inizio: F(8, 0.03), fine: T_FINE + 0.3, voci: [['le cure', TP(8, 'cure', 0.05) + 0.2], ['la prevenzione', TP(8, 'prevenzione', 0.25) - 0.2]] });
    K.chiusura(s2, t, T_FINE, { frase: 'Respiro difficile\nall’improvviso? 112' });
  }
  const EFF = T.respiriEffetti(0); for (const e of [[M1 + 0.6, 'tuffo'], [E1 + 0.4, 'tuffo'], [T_AR - 0.4, 'passaggio'], [F(6, 0.03), 'passaggio'], [T_FINE + 0.4, 'passaggio']]) EFF.push({ file: e[1], evento: e[0] });
  for (const s of SCHEDE) EFF.push({ file: 'scheda', evento: s.inizio + 0.12 }); EFF.push({ file: 'scheda', evento: F(7, 0.03) + 0.1 });
  window.__audio = { effetti: EFF, finale: T_FINE + 0.5, totale: TOTAL, sezioni: [0, F(2), F(3), F(4), F(5), F(6), F(7), T_FINE] };
  K.avvia(SCENE, aggiorna, SCHEDE);
})();
