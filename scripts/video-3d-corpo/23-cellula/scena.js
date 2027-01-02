/* scena.js — puntata 23 «La cellula: che cosa succede là dentro». Dal corpo vero si entra in una cellula schematica aperta a metà
   (cellula.js); la membrana e il ribosoma hanno un secondo ingrandimento. Alessandro Cuollo, 1/1/2027. */
(function () {
  'use strict';
  const K = window.CORPO(Object.assign({ senzaCervello: true, titolo: 'La cellula: che cosa succede là dentro', frasi: 19, coda: 5, firmaFondo: true }, window.TORACE.cfg));
  const { THREE, clamp, mix, liscia: ss, fin, v3, F, TP, TOTAL, VERT, std, hash, dentro } = K, { em } = CELLULA;
  const T_FINE = F(19, 0.50), T = TORACE.monta(K, TORACE.respiri([{ da: 0, a: TOTAL + 4, periodo: 4.4 }])), CIR = FLUSSI.circolo(K), corsa = FLUSSI.fase([[0, 0.32]]), battito = FLUSSI.fase([[0, 1.15]]);
  const mac = (p, u) => { const g = new THREE.Group(); dentro.add(g); g.position.set(...p); g.scale.setScalar(u); return g; }, UB = 0.0030, PC = [0.060, 1.030, 0.110], cel = mac(PC, UB), C = CELLULA.crea(K, cel), gS = new THREE.SphereGeometry(1, 20, 14), _v = new THREE.Vector3(), _q = new THREE.Vector3();
  const nel = (x, y, z = 0) => [PC[0] + UB * x, PC[1] + UB * y, PC[2] + UB * z];

  /* ============================================================ membrana: due strati di molecole, teste fuori e code dentro, e una proteina canale */
  const yM = C.cont(Math.PI / 2 + 0.10), PM = nel(yM[0], yM[1] * 0.983, 0.02), UM = UB * 0.055, mem = mac(PM, UM), PAS = 0.40, NX = VERT ? 40 : 46, NZ = 5, CAN = [-0.2, 5.0], LIP = [];
  for (let k = 0; k < NZ; k++) for (let i = 0; i < NX; i++) { const x = (i - (NX - 1) / 2) * PAS + (k % 2) * PAS / 2; if (CAN.some(c => Math.abs(x - c) < 0.98)) continue; for (const s of [1, -1]) LIP.push([x, s, -k * 0.36, i * 7 + k * 3 + (s > 0 ? 100 : 0)]); }
  const mTe = em(std(0xf3c1b2, { roughness: 0.45 }), 0.16), mCo = em(std(0xfce9a0, { roughness: 0.6 }), 0.14), mCa = em(std(0x3aa6d8, { roughness: 0.45 }), 0.18), mAq = em(std(0xbfeaff, { roughness: 0.25 }), 0.35), mGr = em(std(0x7fe0a0, { roughness: 0.4 }), 0.3);
  const gCo = (() => { const c = new THREE.CatmullRomCurve3([[0, 0, 0], [0.03, -0.3, 0], [-0.03, -0.6, 0], [0.02, -0.92, 0]].map(v3)); return new THREE.TubeGeometry(c, 16, 0.045, 7); })(), teste = FLUSSI.tanti(K, mem, gS, mTe, LIP.length, 5), code = FLUSSI.tanti(K, mem, gCo, mCo, LIP.length * 2, 4);
  CAN.forEach(x => [-1, 1].forEach(s => { const G = new THREE.SphereGeometry(1, 40, 30), p = G.attributes.position; for (let i = 0; i < p.count; i++) { const a = p.getX(i), b = p.getY(i); p.setXYZ(i, a * (0.40 + 0.10 * b * b), b * 1.75, p.getZ(i) * 0.95); } G.computeVertexNormals(); const me = new THREE.Mesh(G, mCa); me.position.set(x + s * 0.62, 0, -0.55); me.renderOrder = 5; mem.add(me); }));
  const NQ = 18, aqc = FLUSSI.tanti(K, mem, gS, mAq, NQ, 7), NF = 26, ferme = FLUSSI.tanti(K, mem, new THREE.IcosahedronGeometry(1, 0), mGr, NF, 7), MATM = [mTe, mCo, mCa, mAq, mGr];

  /* ============================================================ ribosoma: due parti, il filamento di RNA scorre in mezzo e la proteina si allunga */
  const PL = C.LIB.reduce((a, b) => (Math.hypot(b[0] + 0.4, b[1] + 1.6) < Math.hypot(a[0] + 0.4, a[1] + 1.6) ? b : a)), PR = nel(...PL), UR = UB * 0.040, rib = mac(PR, UR), RB = CELLULA.ribosoma(K, rib);

  /* ============================================================ confronto: fibra muscolare con molti mitocondri e globulo rosso senza nucleo */
  const PX = [0.060, 0.985, 0.110], cfr = mac(PX, UB), XS = VERT ? 0 : 3.1, YS = VERT ? 2.05 : 0, mMu = em(std(0xb3403a, { roughness: 0.55 }), 0.16), mMc = em(std(0x8f2b30, { roughness: 0.6 }), 0.16), mSt = em(std(0xf3c1b2, { roughness: 0.6 }), 0.2), mGe = em(std(0xd8342c, { roughness: 0.4 }), 0.14), mGt = em(std(0x8f1f22, { roughness: 0.6 }), 0.16), mi2 = CELLULA.materialiMito(K), mNu = em(std(0x5fa8e8, { roughness: 0.4 }), 0.18), MATX = [mMu, mMc, mSt, mGe, mGt, mNu, ...Object.values(mi2)];
  const fm = new THREE.Group(), gl = new THREE.Group(); fm.position.set(-XS, YS, 0); gl.position.set(XS, -YS, 0); cfr.add(fm, gl); { const L = 2.9, R = 1.72, G = new THREE.CylinderGeometry(R, R, 2 * L, 72, 1, true); G.rotateZ(Math.PI / 2); const p = G.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, -Math.abs(p.getZ(i))); G.computeVertexNormals(); const a = new THREE.Mesh(G, mMc); a.renderOrder = 2; fm.add(a); for (const s of [1, -1]) { const b = new THREE.Mesh(new THREE.BoxGeometry(2 * L, 0.09, 0.03), mSt); b.position.y = s * R; b.renderOrder = 5; fm.add(b); }
    [-1.28, -0.64, 0, 0.64, 1.28].forEach((y, k) => { const c = new THREE.CatmullRomCurve3([-1, -0.5, 0, 0.5, 1].map(u => new THREE.Vector3(u * L * 0.985, y, -0.35))); FLUSSI.tubo(K, fm, c, mMu, 200, 18, 3).raggio(u => 0.185 * (1 + 0.10 * Math.sin(u * 2 * Math.PI * 13 + k))); });
    for (let k = 0; k < 4; k++) for (let i = 0; i < 4; i++) { const o = CELLULA.mitocondrio(K, fm, mi2, 0.30, 0.13, 5); o.position.set((i - 1.5) * 1.38 + (k % 2 ? 0.34 : -0.34), -0.96 + k * 0.64, -0.14); } const n = new THREE.Mesh(gS, mNu); n.position.set(-1.9, 1.56, -0.10); n.scale.set(0.42, 0.11, 0.2); n.renderOrder = 6; fm.add(n); CELLULA.globulo(K, gl, mGe, mGt, 2.1); }

  /* ============================================================ tempi e telecamera */
  const M1 = F(1, 0.52), E1 = F(2, -0.06), E2 = F(3, -0.05), E3 = F(4, -0.06), M6 = F(6, -0.10), E6 = F(7, -0.05), E9 = F(11, -0.06), E11 = F(12, -0.10), E13 = F(14, -0.08), E14 = F(15, -0.06), E16 = F(17, -0.06), M18 = F(18, -0.05), E18 = F(19, -0.02);
  const cT = VERT ? [0, 0.90, 0.08] : [-0.24, 0.88, 0.08], dC = VERT ? 0.0720 : 0.0670, giu = VERT ? -0.25 : -0.10, cC = nel(0, giu, 0), zo = (x, y, d, dv) => ({ c: nel(x, y, -0.3), d: VERT ? dv : d }), dM = VERT ? 0.00200 : 0.00165, dR = VERT ? 0.00200 : 0.00180, cR = [PR[0] + UR * (VERT ? 0.4 : 0.9), PR[1] + UR * 0.35, PR[2]], dX = VERT ? 0.0600 : 0.0440;
  const CAM = K.riempi([
    { t: 0, c: cT, az: -26, el: 4, d: 4.4, dv: 0.86 }, { t: M1, az: 0, el: 4, d: 4.0, facilita: 'lineare' }, { t: M1 + 1.8, c: cC, az: -8, el: 4, d: dC, dv: 1 }, { t: E1, az: -3, el: 4, d: dC * 0.97, facilita: 'lineare' },
    { t: E1 + 1.6, c: PM, az: -6, el: 7, d: dM }, { t: E2, az: 9, el: 10, d: dM * 0.95, facilita: 'lineare' }, { t: E2 + 1.6, c: cC, az: -6, el: 4, d: dC }, { t: E3, az: 6, el: 5, d: dC * 0.96, facilita: 'lineare' },
    { t: E3 + 1.3, ...zo(VERT ? -1.3 : -0.4, 0.1, 0.0245, 0.0300), az: -8, el: 4 }, { t: M6, ...zo(VERT ? -1.1 : -0.3, 0.1, 0.0235, 0.0290), az: 8, el: 5, facilita: 'lineare' }, { t: M6 + 1.7, c: cR, az: -8, el: 4, d: dR }, { t: E6, az: 10, el: 6, d: dR * 0.95, facilita: 'lineare' },
    { t: E6 + 1.5, ...zo(0.9, 0.3, 0.0215, 0.0225), az: -10, el: 5 }, { t: F(8, 0.9), ...zo(1.5, 0.1, 0.0215, 0.0225), az: 4, el: 5, facilita: 'lineare' }, { t: F(9, 0.35), ...zo(2.3, -0.1, 0.0205, 0.0235), az: -6, el: 5 }, { t: E9, ...zo(2.3, -0.1, 0.0200, 0.0230), az: 8, el: 5, facilita: 'lineare' },
    { t: E9 + 1.3, c: nel(0.2, giu, 0), az: -4, el: 4, d: dC * 0.95 }, { t: E11, az: 4, el: 4, d: dC * 0.92, facilita: 'lineare' }, { t: E11 + 1.4, ...zo(1.05, -2.72, 0.0155, 0.0185), az: -9, el: 5 }, { t: E13, az: 9, el: 7, d: VERT ? 0.0178 : 0.0148, facilita: 'lineare' },
    { t: E13 + 1.3, ...zo(-0.85, VERT ? -2.55 : -2.75, 0.0125, 0.0165), az: -8, el: 4 }, { t: E14, az: 8, el: 5, d: VERT ? 0.0158 : 0.0120, facilita: 'lineare' }, { t: E14 + 1.4, c: cC, az: -7, el: 4, d: dC }, { t: E16, az: 9, el: 5, d: dC * 0.92, facilita: 'lineare' },
    { t: F(17, 0.6), az: 2, el: 4, d: dC }, { t: M18, az: -4, el: 4, d: dC * 1.02, facilita: 'lineare' }, { t: M18 + 1.4, c: [PX[0], PX[1] + UB * (VERT ? -0.22 : -0.35), PX[2]], az: -7, el: 5, d: dX }, { t: E18, az: 8, el: 7, d: dX * 0.96, facilita: 'lineare' },
    { t: E18 + 1.8, c: cT, az: -8, el: 4, d: 4.0, dv: 0.86 }, { t: TOTAL, az: 28, el: 5, d: 4.3, facilita: 'lineare' }]);

  /* ============================================================ schede */
  const ce = (p, o) => Object.assign({ gruppo: cel, punto: typeof p === 'function' ? p : v3(p) }, o), me2 = (p, o) => Object.assign({ gruppo: mem, punto: v3(p) }, o), ri = (p, o) => Object.assign({ gruppo: rib, punto: v3(p) }, o), cf = (g, p, o) => Object.assign({ gruppo: g, punto: v3(p) }, o);
  const T_RNA = TP(5, 'rna', 0.85) - 0.3, T_ES = TP(5, 'escono', 0.25) - 0.6, tM = TP(6, 'montano', 0.35) - 0.2, T_LIS = TP(14, 'smontano', 0.30) - 1.2, T_ATP = TP(13, 'atp', 0.95) - 0.4, T_BIN = TP(16, 'spostano', 0.55) - 0.8, scelta = (() => { let b = [9, 0]; for (let i = 0; i < 2; i++) { const u = C.posRna(i, T_RNA + 0.8).u, e = Math.abs(u - 0.62); if (e < b[0]) b = [e, i]; } return b[1]; })();
  const SCHEDE = [
    ce([yM[0], yM[1] * 0.985, 0.05], { id: 'membrana0', titolo: 'Una cellula', sotto: 'aperta a metà', verso: { dx: 560, dy: -20 }, versoV: { dx: 150, dy: -150 }, inizio: M1 + 1.45, fine: E1 }),
    me2([2.2, 1.12, 0.1], { id: 'teste', titolo: 'Membrana', sotto: 'due strati di grassi', verso: { dx: 300, dy: -190 }, versoV: { dx: 90, dy: -330 }, inizio: TP(2, 'doppio', 0.25) - 0.2, fine: E2 }),
    me2([-0.82, 1.2, 0.3], { id: 'canale', titolo: 'Proteina canale', sotto: 'lascia passare alcune sostanze', colore: '#9fe3f2', verso: { dx: -480, dy: -170 }, versoV: { dx: -130, dy: 560 }, inizio: TP(2, 'regola', 0.55) - 0.2, fine: E2 }),
    ce(VERT ? [C.N.x - 2.15, C.N.y + 0.2, 0.2] : [-2.35, -2.30, 0.0], { id: 'citosol', titolo: 'Citosol', sotto: 'il fluido che riempie la cellula', colore: '#9fe3f2', verso: { dx: -420, dy: 60 }, versoV: { dx: 150, dy: 330 }, inizio: TP(3, 'citosol', 0.25) - 0.2, fine: E3 }),
    ce([2.35, -0.1, 0.2], { id: 'organelli', titolo: 'Organelli', sotto: 'ognuno ha i suoi compiti', verso: { dx: 560, dy: 60 }, versoV: { dx: 60, dy: -430 }, inizio: TP(3, 'organelli', 0.45) - 0.2, fine: E3 }),
    ce([C.N.x - 0.75, C.N.y + 0.85, 0.45], { id: 'nucleo', titolo: 'Nucleo', verso: { dx: -400, dy: -60 }, versoV: { dx: -60, dy: -230 }, inizio: TP(4, 'nucleo', 0.25) - 0.2, fine: F(5, -0.02) }),
    ce([C.N.x - 0.25, C.N.y - 0.45, 0.55], { id: 'dna', titolo: 'DNA', sotto: 'le istruzioni della cellula', verso: { dx: -420, dy: 190 }, versoV: { dx: -60, dy: 360 }, inizio: TP(4, 'dna', 0.55) - 0.2, fine: T_ES + 0.4 }),
    ce(t => v3(C.posRna(scelta, t).p), { id: 'rna', titolo: 'RNA', sotto: 'copia di una singola istruzione', colore: '#FF9B8F', verso: { dx: 420, dy: 130 }, versoV: { dx: 90, dy: 300 }, inizio: T_RNA - 0.1, fine: M6 + 0.15 }),
    ri([-1.4, 2.25, 0.1], { id: 'ribosoma', titolo: 'Ribosoma', sotto: 'legge le istruzioni', verso: { dx: -400, dy: -80 }, versoV: { dx: -90, dy: -210 }, inizio: TP(6, 'ribosomi', 0.1) + 0.15, fine: E6 }),
    ri([VERT ? -2.6 : -3.6, -0.1, 0.35], { id: 'filo', titolo: 'RNA', colore: '#FF9B8F', verso: { dx: -200, dy: 190 }, versoV: { dx: -30, dy: 290 }, inizio: TP(6, 'leggono', 0.25) + 0.15, fine: E6 }),
    ri([2.7, 3.05, 0.45], { id: 'proteina', titolo: 'Proteina', sotto: 'un pezzo dopo l’altro', colore: '#FCEB0C', verso: { dx: 340, dy: -60 }, versoV: { dx: -40, dy: 760 }, inizio: TP(6, 'pezzo', 0.75) - 0.3, fine: E6 }),
    ce([0.62, 1.05, 0.15], { id: 'reticolo', titolo: 'Reticolo endoplasmatico', sotto: 'membrane con molti ribosomi', colore: '#9fe3f2', verso: { dx: -560, dy: -120 }, versoV: { dx: -100, dy: -260 }, inizio: TP(7, 'reticolo', 0.5) - 0.2, fine: VERT ? F(8, 0.25) : F(9, 0.05) }),
    ce([1.72, 0.0, 0.1], { id: 'destinate', titolo: 'Proteine da spedire', sotto: 'fuori o nelle membrane', verso: { dx: 440, dy: 230 }, versoV: { dx: 110, dy: 360 }, inizio: TP(8, 'uscire', 0.5) - 0.3, fine: F(9, 0.05) }),
    ce([2.55, 0.55, 0.15], { id: 'golgi', titolo: 'Apparato di Golgi', sotto: 'modifica e smista', colore: '#7CFFB2', verso: { dx: 420, dy: -150 }, versoV: { dx: 60, dy: -330 }, inizio: TP(9, 'golgi', 0.35) - 0.2, fine: E9 }),
    ce([C.LIB[3][0], C.LIB[3][1], 0.1], { id: 'liberi', titolo: 'Ribosomi liberi', sotto: 'le loro proteine restano nel citosol', verso: { dx: -520, dy: 60 }, versoV: { dx: -60, dy: 330 }, inizio: TP(11, 'formano', 0.45) - 0.3, fine: E11 }),
    ce([0.45, -2.45, 0.1], { id: 'mito', titolo: 'Mitocondrio', sotto: 'due membrane, quella interna ripiegata', colore: '#FF9B8F', verso: { dx: -400, dy: 250 }, versoV: { dx: -60, dy: -350 }, inizio: TP(13, 'mitocondri', 0.15) - 0.2, fine: E13 }),
    ce([1.95, -2.25, 0.1], { id: 'atp', titolo: 'ATP', sotto: 'energia pronta all’uso', verso: { dx: 390, dy: -110 }, versoV: { dx: 60, dy: 440 }, inizio: T_ATP, fine: E13 }),
    ce([-1.55, -2.35, 0.15], { id: 'liso', titolo: 'Lisosoma', sotto: 'contiene enzimi', colore: '#FF9B8F', verso: { dx: -420, dy: -120 }, versoV: { dx: -60, dy: -330 }, inizio: TP(14, 'lisosomi', 0.05) + 0.15, fine: E14 }),
    ce([-1.05, -2.72, 0.2], { id: 'riciclo', titolo: 'Parti consumate', sotto: 'smontate per riciclarle', verso: { dx: 420, dy: 130 }, versoV: { dx: 100, dy: 360 }, inizio: TP(14, 'consumate', 0.45) - 0.2, fine: E14 }),
    ce(() => VERT ? v3([C.N.x + 1.95, C.N.y - 2.2, 0.2]) : C.FIB[12].getPointAt(0.60), { id: 'scheletro', titolo: 'Citoscheletro', sotto: 'una rete di lunghe fibre', colore: '#9fe3f2', verso: { dx: -460, dy: 60 }, versoV: { dx: -280, dy: 95 }, inizio: TP(15, 'citoscheletro', 0.4) - 0.2, fine: E16 }),
    cf(fm, [0.35, -0.96, 0.05], { id: 'muscolare', titolo: 'Cellula muscolare', sotto: 'molti mitocondri', colore: '#FF9B8F', verso: { dx: 60, dy: 290 }, versoV: { dx: 60, dy: 175 }, inizio: TP(18, 'muscolare', 0.30) - 0.2, fine: E18 }),
    cf(gl, [0, VERT ? 0.55 : 0, 0.05], { id: 'rosso', titolo: 'Globulo rosso maturo', sotto: 'senza nucleo', colore: '#FF9B8F', verso: { dx: 60, dy: 290 }, versoV: { dx: 30, dy: 330 }, inizio: TP(18, 'rosso', 0.7) - 0.3, fine: E18 })];
  const SCENE = [{ nome: 'Migliaia di miliardi', inizio: 0 }, { nome: 'Il confine: la membrana', inizio: F(2, -0.03) }, { nome: 'All’interno', inizio: F(3, -0.03) }, { nome: 'Il nucleo', inizio: F(4, -0.03) }, { nome: 'Le copie in RNA', inizio: F(5, -0.03) }, { nome: 'I ribosomi', inizio: F(6, -0.03) }, { nome: 'Il reticolo', inizio: F(7, -0.03) }, { nome: 'L’apparato di Golgi', inizio: F(9, -0.03) }, { nome: 'Nel citosol', inizio: F(11, -0.03) }, { nome: 'I mitocondri', inizio: F(12, -0.03) }, { nome: 'I lisosomi', inizio: F(14, -0.03) }, { nome: 'Il citoscheletro', inizio: F(15, -0.03) }, { nome: 'Cellule diverse', inizio: F(17, -0.03) }, { nome: 'Ogni tessuto ha le sue', inizio: F(19, -0.03) }];

  function aggiorna(t, s2) {
    TORACE.uResp.value = T.resp(t) * 0.5; const d = K.telecamera(CAM, t), lon = ss(0.12, 0.50, d), int = ss(2.0, 3.6, d / (VERT ? 0.86 : 1)), pross = 1 - ss(0.10, 0.30, d);
    FLUSSI.corpo(K, T, t, lon, int, { fase: battito(t), polmoni: 0.10, coste: 0.24 }); CIR.aggiorna(corsa(t), {}, lon, mix(0.7, 1.5, int));
    const cX = t > M18 + 0.2 ? 1 : 0, vxo = fin(t, M18 + 0.1, E18 + 2, 0.5, 0.5), inMem = t < F(3) ? 1 - ss(dM * 1.3, dM * 3.6, d) : 0, inRib = t > F(5) && t < F(8) ? 1 - ss(dR * 1.3, dR * 3.6, d) : 0;
    /* la cellula: aria di famiglia in tutte le scene, con le parti che si accendono quando se ne parla */
    const vc = pross * (1 - Math.max(inMem, inRib)) * (cX ? 1 - ss(M18 + 0.2, M18 + 0.7, t) : 1);
    C.aggiorna({ t, vis: vc, rna: fin(t, T_ES, E6 + 1.5, 0.8, 0.8), traf: ss(F(8, 0.3), F(8, 0.6), t), fib: mix(0.16, 1, fin(t, F(15, 0.05), F(17, 0.3), 1.2, 1.0)), atp: ss(F(13, 0.15), F(13, 0.3), t), binari: fin(t, T_BIN, F(17, 0.5), 0.8, 0.8), liso: clamp((t - T_LIS) / 5.0) });
    /* membrana ingrandita */
    const vm = pross * inMem; mem.visible = vm > 0.01; if (mem.visible) { for (const m of MATM) { m.opacity = vm; m.depthWrite = vm > 0.6; }
      LIP.forEach(([x, s, z, h], i) => { const ox = 0.05 * Math.sin(t * 1.3 + h), oy = 0.05 * Math.cos(t * 1.1 + 2 * h), y = s * 1.12 + oy; teste.metti(i, _v.set(x + ox, y, z), 0.185); for (const k of [0, 1]) code.metti(2 * i + k, _v.set(x + ox + (k ? 0.075 : -0.075), y - s * 0.12, z), 1, [s > 0 ? 0 : Math.PI, (k ? 1 : -1) * (0.5 + 0.3 * Math.sin(h)), 0.05 * Math.sin(t * 1.6 + h + k)]); }); teste.fine(); code.fine();
      for (let i = 0; i < NQ; i++) { const u = (t * 0.16 + hash(i * 2.9)) % 1, c = CAN[i % 2], giuI = i % 3 === 0 ? -1 : 1, e = ss(0.30, 0.46, u) * (1 - ss(0.56, 0.72, u)), y = giuI * mix(3.3, -3.3, u), x0 = (hash(i * 5.1) - 0.5) * 2.6; aqc.metti(i, _v.set(c + x0 * (1 - Math.max(e, 1 - ss(0.35, 1.6, Math.abs(y) - 1.0))), y, mix(0.25, -0.35, Math.max(e, 1 - ss(0.2, 1.4, Math.abs(y) - 1.1)))), 0.12, null, clamp(u / 0.1) * clamp((1 - u) / 0.1)); } aqc.fine();
      for (let i = 0; i < NF; i++) { const s = i % 4 ? 1 : -1, x = (hash(i * 3.3) - 0.5) * 15 + 0.25 * Math.sin(t * 0.7 + i), y = s * (1.75 + 1.3 * Math.abs(Math.sin(t * 0.55 * (0.7 + 0.5 * hash(i)) + i * 1.9))); ferme.metti(i, _v.set(x, y, -0.3 - hash(i * 7) * 0.9), 0.20, [t * 0.6 + i, i, t * 0.4], CAN.some(c => Math.abs(x - c) < 1.0) ? 0.0 : 1); } ferme.fine(); }
    /* ribosoma ingrandito */
    const vr = pross * inRib; rib.visible = vr > 0.01; RB.aggiorna({ t, vis: vr, n: 5 + clamp((t - M6) / (E6 - M6)) * 20 });
    /* confronto */
    const vx = pross * cX * vxo; cfr.visible = vx > 0.01; if (cfr.visible) for (const m of MATX) { m.opacity = vx; m.depthWrite = vx > 0.6; }
    K.chiusura(s2, t, T_FINE, { frase: 'Ogni cellula è adatta\nal lavoro che deve fare' });
  }
  const EFF = []; for (const e of [[M1 + 0.6, 'tuffo'], [E1 + 0.5, 'tuffo'], [E2 + 0.5, 'passaggio'], [E3 + 0.4, 'passaggio'], [M6 + 0.5, 'tuffo'], [E6 + 0.5, 'passaggio'], [F(9, 0.05), 'passaggio'], [E9 + 0.4, 'passaggio'], [E11 + 0.5, 'tuffo'], [E13 + 0.4, 'passaggio'], [E14 + 0.4, 'passaggio'], [M18 + 0.4, 'passaggio'], [E18 + 0.6, 'tuffo'], [T_FINE + 0.4, 'passaggio']]) EFF.push({ file: e[1], evento: e[0] });
  for (const s of SCHEDE) EFF.push({ file: 'scheda', evento: s.inizio + 0.12 });
  window.__audio = { effetti: EFF, finale: T_FINE + 0.5, totale: TOTAL, sezioni: [0, F(2), F(4), F(6), F(9), F(12), F(15), F(17), T_FINE] };
  K.avvia(SCENE, aggiorna, SCHEDE);
})();
