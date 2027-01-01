/* scena.js — puntata 2 «Asma: quando i bronchi si restringono». Torace vero (torace.js); il bronco ingrandito è disegnato
   qui a strati: rivestimento esterno, muscolo ad anelli, parete interna, lume, muco. Nella crisi il muscolo si stringe,
   la parete si gonfia e il muco aumenta; il calibro esterno cambia poco. Alessandro Cuollo, 1/1/2027. */
(function () {
  'use strict';
  const K = window.CORPO(Object.assign({ titolo: 'Asma: quando i bronchi si restringono', frasi: 10, coda: 5 }, window.TORACE.cfg));
  const { THREE, clamp, mix, morb, liscia: ss, fin, v3, F, TP, TOTAL, VERT, W, H, hash, std, dentro, KIT, testo, pannello } = K;
  const T_FINE = F(10, 0.58), T_CRISI = TP(3, 'contraggono', 0.25) - 0.3, T_GONF = TP(3, 'infiamma', 0.4) - 0.3, T_MUCO = TP(3, 'muco', 0.5) - 0.2, T_RIL = TP(6, 'rilassare', 0.5) - 0.3;
  const Q = TORACE.respiri([{ da: 0, a: F(3) }, { da: F(3), a: F(7), periodo: 3.0, alto: 0.72, ins: 0.34 }, { da: F(7), a: TOTAL + 4, periodo: 4.0, alto: 0.9 }]);
  const T = TORACE.monta(K, Q);

  /* ============================================================ il bronco a strati, lungo l'asse z, con il taglio a gradini */
  const RAMO = T.RAMI.find(r => r.nome === 'FMA68220') || T.RAMI[0], PM = RAMO.punti[Math.round(RAMO.punti.length * 0.62)].clone(), AZ = -16, UB = 0.0036;
  const macro = new THREE.Group(); dentro.add(macro); macro.position.copy(PM); macro.scale.setScalar(UB); macro.rotation.y = AZ * Math.PI / 180;
  const SEG = 96, _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _v = new THREE.Vector3();
  function bronco() {
    const g = new THREE.Group(); macro.add(g); g.rotation.set(0.16, 0.62, 0, 'YXZ');
    const mat = { est: std(0xe9c9b8, { roughness: 0.7 }), mus: std(0xb3403a, { roughness: 0.55 }), par: std(0xf09a93, { roughness: 0.5 }), lume: std(0xc9605c, { roughness: 0.55 }), muco: std(0xe3dc8e, { roughness: 0.25 }), aria: new THREE.MeshStandardMaterial({ color: 0x9fe8ff, emissive: 0x49c8ff, emissiveIntensity: 0.8, transparent: true }) };
    for (const [k, e] of [['est', 0.14], ['par', 0.14], ['lume', 0.06], ['muco', 0.28]]) { mat[k].emissive = mat[k].color.clone(); mat[k].emissiveIntensity = e; }
    const nuova = n => { const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.BufferAttribute(new Float32Array((SEG + 1) * n * 3), 3)); const idx = []; for (let i = 0; i < n - 1; i++) for (let j = 0; j < SEG; j++) { const k = i * (SEG + 1) + j; idx.push(k, k + 1, k + SEG + 1, k + 1, k + SEG + 2, k + SEG + 1); } G.setIndex(idx); return G; };
    // superfici: [materiale, numero di anelli]; ogni anello è (raggio(θ), z)
    const sup = { est: [mat.est, 2], musF: [mat.est, 2], mus: [mat.mus, 2], parF: [mat.mus, 2], par: [mat.par, 2], boc: [mat.par, 2], lume: [mat.lume, 14] }, M = {};
    for (const [k, [m, n]] of Object.entries(sup)) { const me = new THREE.Mesh(nuova(n), m); me.frustumCulled = false; me.renderOrder = 3; g.add(me); M[k] = me; }
    const anelli = []; for (let i = 0; i < 11; i++) { const me = new THREE.Mesh(new THREE.TorusGeometry(1, 0.055, 14, 90), mat.mus); me.renderOrder = 3; g.add(me); anelli.push(me); }
    const geoM = new THREE.SphereGeometry(1, 20, 14), grumi = Array.from({ length: 30 }, (_, i) => { const me = new THREE.Mesh(geoM, mat.muco); me.renderOrder = 4; g.add(me); return { me, a: i < 7 ? -0.9 + i * 0.898 : hash(i * 3.7) * 6.283, z: i < 7 ? 0.34 - 0.10 * (i % 3) : 0.1 - 2.4 * hash(i * 1.9), d: 0.11 + 0.09 * hash(i * 5.3), o: i < 7 ? 0.1 * i : hash(i * 7.1) }; });
    const nA = 46, im = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 14, 10), mat.aria, nA); im.frustumCulled = false; im.renderOrder = 5; g.add(im);
    const Z = { par: 0.55, mus: 0.0, est: -1.15, fondo: -2.9 }, stato = {};
    function posa(me, f) { const p = me.geometry.attributes.position, n = p.count / (SEG + 1); for (let i = 0; i < n; i++) { const [r, z] = f(i, n); for (let j = 0; j <= SEG; j++) { const a = j / SEG * 2 * Math.PI, q = r(a); p.setXYZ(i * (SEG + 1) + j, q * Math.cos(a), q * Math.sin(a), z); } } p.needsUpdate = true; me.geometry.computeVertexNormals(); }
    return { g, stato, aggiorna({ m, gon, mu, R, vis, t }) {
      g.visible = vis > 0.01; if (!g.visible) return; for (const x of Object.values(mat)) { x.opacity = vis; x.depthWrite = vis > 0.6; }
      const Re = 1 - 0.05 * m, Rm = Re - 0.06, sm = 0.11 + 0.06 * m, Rp = Rm - sm, sp = 0.12 + 0.21 * gon, rL = Math.max(0.2, Rp - sp - 0.10 * m), c = q => () => q, lume = a => rL * (1 + 0.13 * (0.35 * m + 0.65 * gon) * Math.cos(7 * a) + 0.03 * m * Math.cos(3 * a + 1));
      posa(M.est, i => [c(Re), i ? Z.fondo : Z.est]); posa(M.musF, i => [c(i ? Rp : Re), Z.est]); posa(M.mus, i => [c(Rm - 0.045), i ? Z.est - 0.02 : Z.mus]); posa(M.parF, i => [c(i ? Rp : Rm - 0.045), Z.mus]);
      posa(M.par, i => [c(Rp), i ? Z.mus - 0.02 : Z.par]); posa(M.boc, i => [i ? lume : c(Rp), Z.par]); posa(M.lume, (i, n) => [lume, mix(Z.par, Z.fondo, i / (n - 1))]);
      anelli.forEach((me, i) => { const u = (i + 0.5) / 11; me.position.z = mix(Z.est + 0.02, Z.mus - 0.02, mix(u, 0.5 + (u - 0.5) * 0.9, m)); me.scale.set(Rm - 0.045, Rm - 0.045, 1 + 0.35 * m); me.rotation.y = (i % 2 ? 1 : -1) * 0.07; });
      grumi.forEach((q, i) => { const k = ss(q.o * 0.5, q.o * 0.5 + 0.5, mu), d = q.d * k * (0.55 + 0.45 * rL / 0.72); q.me.visible = k > 0.02; const rr = Math.max(0, lume(q.a) - d * 0.35); q.me.position.set(rr * Math.cos(q.a), rr * Math.sin(q.a), Math.min(q.z, Z.par - 0.05)); q.me.scale.set(d, d, d * 1.5); q.me.rotation.z = q.a; });
      const fl = Math.pow(rL / 0.71, 1.3); for (let i = 0; i < nA; i++) { const L = 4.2, z0 = (((hash(i * 2.9) + R * 1.15 * mix(0.25, 1, fl)) % 1) + 1) % 1, a = hash(i * 4.1) * 6.283 + 0.3 * Math.sin(t + i), r = rL * 0.66 * Math.sqrt(hash(i * 6.7)), z = 1.7 - z0 * L, es = i / nA < mix(0.28, 1, fl) ? 1 : 0;
        _s.setScalar(0.042 * es * clamp(z0 / 0.10) * clamp((1 - z0) / 0.06) + 1e-6); _v.set(r * Math.cos(a), r * Math.sin(a), z); _m.compose(_v, _q, _s); im.setMatrixAt(i, _m); } im.instanceMatrix.needsUpdate = true;
      Object.assign(stato, { Re, Rm, Rp, rL }); } };
  }
  const MAL = bronco(), SANO = bronco();
  /* stato della crisi nel tempo: muscolo, gonfiore, muco */
  const mK = t => ss(T_CRISI, T_CRISI + 1.6, t) * (1 - 0.88 * ss(T_RIL, T_RIL + 2.4, t)), gK = t => ss(T_GONF, T_GONF + 1.6, t) * (1 - 0.10 * ss(T_RIL + 1, T_RIL + 3.5, t)), uK = t => ss(T_MUCO, T_MUCO + 1.6, t);

  /* ============================================================ telecamera */
  const C = PM.toArray(), XM = 1.34, M1 = F(2, 0.62), E1 = F(5, -0.05), M2 = F(6, 0.02), E2 = F(7, -0.10), az = AZ;
  const CAM = K.riempi([
    { t: 0, c: [0, 1.06, 0.06], az: -30, el: 5, d: 3.2, dv: 0.95 },
    { t: F(1, 0.55), c: [0, 1.20, 0.09], az: -12, el: 3, d: 1.15, dv: 1.1 },
    { t: F(2, 0.12), az: -2, el: 3, d: 1.05, facilita: 'lineare' },
    { t: F(2, 0.42), c: [C[0] * 0.8, C[1] + 0.02, C[2]], az: -10, el: 3, d: 0.26 },
    { t: M1 + 0.7, c: C, az, el: 2, d: 0.0215, dv: 1.18 },
    { t: F(3, 0.93), az: az + 10, el: 5, d: 0.0195, facilita: 'lineare' },
    { t: F(4, 0.22), az, el: 2, d: VERT ? 0.0300 : 0.0268 },
    { t: E1, az: az - 8, el: 4, d: VERT ? 0.0295 : 0.0260, facilita: 'lineare' },
    { t: F(5, 0.16), c: VERT ? [0, 1.10, 0.08] : [0.20, 1.20, 0.08], az: -14, el: 3, d: VERT ? 1.5 : 1.35 },
    { t: F(5, 0.90), az: 8, el: 3, d: VERT ? 1.45 : 1.3, facilita: 'lineare' },
    { t: M2 + 0.9, c: C, az, el: 2, d: 0.0215 },
    { t: E2, az: az + 12, el: 5, d: 0.0200, facilita: 'lineare' },
    { t: F(7, 0.10), c: VERT ? [0, 1.20, 0.06] : [0.30, 1.32, 0.06], az: 16, el: 3, d: 2.25, dv: 1.0 },
    { t: F(9, 0.95), az: -30, el: 3, d: 2.1, facilita: 'lineare' },
    { t: F(10, 0.35), c: [0, VERT ? 1.05 : 1.2, 0.05], az: 8, el: 4, d: 3.0 },
    { t: TOTAL, az: 48, el: 5, d: 3.3, facilita: 'lineare' }]);

  /* ============================================================ schede */
  const nel = (B, f) => ({ gruppo: B.g, punto: () => v3(f(B.stato)) }), ang = a => [Math.cos(a), Math.sin(a)], pr = (r, a, z) => { const [c, s] = ang(a); return [r * c, r * s, z]; };
  const SCHEDE = [
    { id: 'bronchi', titolo: 'Bronchi', punto: t => T.respira(RAMO.punti[Math.round(RAMO.punti.length * 0.5)].clone(), T.resp(t)), verso: { dx: -420, dy: -90 }, versoV: { dx: -190, dy: 260 }, inizio: TP(1, 'bronchi', 0.6) - 0.2, fine: F(2, 0.16) },
    Object.assign({ id: 'muscolo', titolo: 'Muscolo', sotto: 'si contrae e stringe', verso: { dx: -520, dy: -140 }, versoV: { dx: -160, dy: -380 }, inizio: T_CRISI, fine: F(3, 0.97) }, nel(MAL, s => pr(s.Rm, 2.2, -0.5))),
    Object.assign({ id: 'parete', titolo: 'Parete', sotto: 'si infiamma e si gonfia', verso: { dx: 560, dy: -130 }, versoV: { dx: 190, dy: -470 }, inizio: T_GONF, fine: F(3, 0.97) }, nel(MAL, s => pr((s.Rp + s.rL) / 2, 0.75, 0.56))),
    Object.assign({ id: 'muco', titolo: 'Muco', sotto: 'può aumentare', verso: { dx: 560, dy: 190 }, versoV: { dx: 190, dy: 420 }, inizio: T_MUCO, fine: F(3, 0.97) }, nel(MAL, s => pr(s.rL * 0.86, -0.9, 0.44))),
    Object.assign({ id: 'sano', titolo: 'Bronco normale', sotto: 'l’aria passa bene', colore: '#7CFFB2', verso: { dx: 0, dy: 330 }, versoV: { dx: 0, dy: 400 }, inizio: TP(4, 'normale', 0.5) - 0.3, fine: E1 }, nel(SANO, s => pr(s.Rp - 0.04, -1.2, 0.56))),
    Object.assign({ id: 'stretto', titolo: 'Durante la crisi', sotto: 'l’aria passa a fatica', colore: '#FF9B8F', verso: { dx: 0, dy: 330 }, versoV: { dx: 0, dy: 400 }, inizio: TP(4, 'ristretto', 0.75) - 0.3, fine: E1 }, nel(MAL, s => pr(s.Rp - 0.04, -1.2, 0.56))),
    Object.assign({ id: 'rilassa', titolo: 'Il muscolo si rilassa', sotto: 'con il broncodilatatore prescritto', colore: '#7CFFB2', verso: { dx: -500, dy: -140 }, versoV: { dx: 0, dy: -400 }, inizio: T_RIL, fine: E2 }, nel(MAL, s => pr(s.Rm, 2.2, -0.5))),
    Object.assign({ id: 'lume', titolo: 'L’aria torna a passare', verso: { dx: 520, dy: 210 }, versoV: { dx: 120, dy: 420 }, inizio: T_RIL + 2.0, fine: E2 }, nel(MAL, s => pr(s.rL * 0.5, -0.8, 0.55)))
  ];
  const SCENE = [{ nome: 'L’aria nei bronchi', inizio: 0 }, { nome: 'Bronchi molto sensibili', inizio: F(2, -0.02) }, { nome: 'Che cosa succede in una crisi', inizio: F(3, -0.02) }, { nome: 'Il confronto', inizio: F(4, -0.02) },
    { nome: 'Come si riconosce', inizio: F(5, -0.03) }, { nome: 'Il broncodilatatore', inizio: F(6, -0.02) }, { nome: 'Che cosa fare', inizio: F(7, -0.03) }, { nome: 'Quando chiamare il 112', inizio: F(8, -0.02) }, { nome: 'L’asma si può controllare', inizio: F(10, -0.02) }];

  /* ---------- disegni: elenco dei segni e figura seduta, leggermente in avanti, con le braccia appoggiate */
  const SEGNI = [['fischi', 'fischi'], ['tosse', 'tosse'], ['fiato corto', 'fiato'], ['oppressione al petto', 'oppressione']];
  function segni(c, t) { const a = fin(t, TP(5, 'fischi', 0.35) - 0.5, F(6, -0.06), 0.45, 0.4); if (a <= 0.001) return; const Z = VERT ? { x: 110, y: 850, w: 830, r: 78 } : { x: 1230, y: 270, w: 590, r: 92 };
    c.save(); c.globalAlpha = a; pannello(c, Z.x, Z.y, Z.w, 84 + SEGNI.length * Z.r); testo(c, 'Durante la crisi', Z.x + 34, Z.y + 56, 34, 800, KIT.giallo);
    SEGNI.forEach(([s, p], i) => { const b = morb((t - TP(5, p, 0.4 + 0.1 * i) + 0.15) / 0.4); c.globalAlpha = a * b; const y = Z.y + 84 + i * Z.r + 46 + (1 - b) * 14; c.fillStyle = KIT.giallo; c.beginPath(); c.arc(Z.x + 50, y - 12, 9, 0, 7); c.fill(); testo(c, s, Z.x + 80, y, 38, 700, '#FFFFFF'); }); c.restore(); }
  function seduta(c, x, y, k, a) { if (a <= 0.001) return; c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(k, k); c.lineCap = c.lineJoin = 'round'; const L = (w, col, ...p) => { c.lineWidth = w; c.strokeStyle = col; c.beginPath(); p.forEach(([a, b], i) => (i ? c.lineTo(a, b) : c.moveTo(a, b))); c.stroke(); };
    L(9, '#009FE3', [-70, -66], [-70, 92]); L(9, '#009FE3', [-70, 22], [6, 22], [6, 92]); L(9, '#009FE3', [58, -8], [150, -8]); L(9, '#009FE3', [134, -8], [134, 92]);   // sedia e tavolo
    L(30, '#FFFFFF', [-44, 2], [-14, -76]); L(24, '#FFFFFF', [-44, 4], [36, 6], [38, 84], [58, 86]); L(17, '#FFFFFF', [-8, -70], [34, -22], [84, -20]); c.fillStyle = '#FFFFFF'; c.beginPath(); c.arc(12, -112, 25, 0, 7); c.fill();
    L(20, KIT.giallo, [46, -104], [84, -98]); L(13, KIT.giallo, [96, -120], [94, -92], [108, -90]); c.restore(); }          // distanziatore e inalatore

  function aggiorna(t, s2) {
    const R = T.resp(t); TORACE.uResp.value = R; const d = K.telecamera(CAM, t), dn = d / (VERT ? 1.18 : 1);
    const lon = ss(0.05, 0.18, dn), tor = 1 - ss(0.9, 1.9, dn), vicino = 1 - ss(0.3, 0.8, dn);
    T.aspetto(t, { tor, fuori: 1 - vicino, lon, bpm: 76 }); T.acc.bro.value = fin(t, F(1, 0.5), F(2, 0.4), 0.6, 0.5) * 0.8 + fin(t, F(5, 0.1), F(6, -0.05), 0.5, 0.4) * 0.6;
    T.aria(R, lon * (1 - 0.5 * ss(1.3, 2, dn)), clamp(d * 0.0042, 0.0006, 0.0034), t > F(5) && t < F(6) ? 0.16 : 0.33);
    const vM = 1 - ss(0.10, 0.22, dn), due = t < F(5, 0.5) ? ss(F(4, 0.02), F(4, 0.24), t) : 0;
    macro.visible = vM > 0.01; const sx = VERT ? 1.12 : XM * 1.1;
    MAL.g.position.x = sx * due; SANO.g.position.x = -sx * due; MAL.aggiorna({ m: mK(t), gon: gK(t), mu: uK(t), R, vis: vM, t }); SANO.aggiorna({ m: 0, gon: 0, mu: 0, R, vis: due > 0.35 ? vM : 0, t }); SANO.g.scale.setScalar(Math.max(0.01, ss(0.35, 1, due)));
    segni(s2, t);
    const A7 = { zona: VERT ? {} : { y: 260, h: 400 }, inizio: F(7, 0.14), fine: F(8, -0.01), numero: '1', titolo: 'Il suo inalatore', righe: ['come gli è stato indicato,', 'con il distanziatore se c’è'] }; K.azione(s2, t, A7);
    const vS = fin(t, F(7, 0.14), F(8, -0.01), 0.45, 0.35); seduta(s2, VERT ? 800 : 1660, VERT ? 1000 : 390, VERT ? 0.82 : 0.86, vS);
    K.azione(s2, t, { inizio: TP(8, 'chiama', 0.5) - 0.3, fine: F(10, 0.0), simbolo: 'tel', titolo: 'Chiama subito il 112', righe: ['se è grave o non migliora:', 'non aspettare'] });
    K.chiusura(s2, t, T_FINE, { frase: 'L’asma si può controllare\ncon le cure del medico' });
  }
  const EFF = T.respiriEffetti(T_FINE); for (const e of [[F(1, 0.3), 'passaggio'], [M1, 'tuffo'], [F(4, 0.1), 'passaggio'], [F(5, 0.03), 'tuffo'], [M2 + 0.4, 'tuffo'], [F(7, 0.0), 'tuffo'], [T_FINE + 0.4, 'passaggio']]) EFF.push({ file: e[1], evento: e[0] });
  for (const s of SCHEDE) EFF.push({ file: 'scheda', evento: s.inizio + 0.12 }); EFF.push({ file: 'scheda', evento: F(7, 0.14) + 0.1 }, { file: 'scheda', evento: TP(8, 'chiama', 0.5) - 0.2 });
  window.__audio = { effetti: EFF, finale: T_FINE + 0.5, totale: TOTAL, sezioni: [0, F(2), F(3), F(4), F(5), F(6), F(8), T_FINE] };
  K.avvia(SCENE, aggiorna, SCHEDE);
})();
