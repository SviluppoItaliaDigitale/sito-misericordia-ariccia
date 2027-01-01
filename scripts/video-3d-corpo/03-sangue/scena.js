/* scena.js — puntata 3 «Sangue: perché una ferita smette di sanguinare». Corpo e vasi veri (torace.js); il vaso ingrandito,
   aperto a metà, è disegnato qui: parete, lesione, globuli, piastrine, rete di fibrina, medicazione che preme.
   Il coagulo chiude la lesione della parete e non il vaso. Nessuna scena cruenta. Alessandro Cuollo, 1/1/2027. */
(function () {
  'use strict';
  const K = window.CORPO(Object.assign({ titolo: 'Sangue: perché una ferita smette di sanguinare', frasi: 10, coda: 5 }, window.TORACE.cfg));
  const { THREE, A, clamp, mix, morb, liscia: ss, fin, v3, F, TP, TOTAL, VERT, hash, std, dentro, KIT, testo, pannello } = K;
  const T_FINE = F(10, 0.995), T_DANNO = TP(2, 'danneggia', 0.2) - 0.2, T_PIA = TP(2, 'piastrine', 0.5) - 0.3, T_TAPPO = TP(2, 'formano', 0.8), T_FIB = TP(3, 'rete', 0.5) - 0.3, T_CONS = TP(3, 'consolida', 0.75);
  const T_PRESS = TP(6, 'pressione', 0.05) + 0.2, T_CALA = TP(6, 'diminuire', 0.5) - 0.3;
  const T = TORACE.monta(K, TORACE.respiri([{ da: 0, a: TOTAL + 4, periodo: 4.4 }]));

  /* ============================================================ il vaso aperto a metà, nell'avambraccio sinistro */
  const via = A.percorsi.find(p => p.tipo === 'arterie' && p.nome === 'braccio_sx'), PM = v3(via.punti[Math.round(via.punti.length * 0.90)]), AZ = 14, UB = 0.0026;
  const macro = new THREE.Group(); dentro.add(macro); macro.position.copy(PM); macro.scale.setScalar(UB); macro.rotation.y = AZ * Math.PI / 180;
  const RI = 1, RE = 1.13, LX = 6.6, NT = 40, NX = 46, TH = 1.0;
  const mat = { int: std(0xa83a3c, { roughness: 0.5 }), est: std(0xd98a80, { roughness: 0.7 }), taglio: std(0xf3c1b2, { roughness: 0.8 }), tess: std(0xe0a894, { roughness: 0.9 }), pelle: std(0xf1cdb8, { roughness: 0.8 }) };
  for (const [k, e] of [['int', 0.10], ['taglio', 0.20], ['tess', 0.20], ['pelle', 0.20]]) { mat[k].emissive = mat[k].color.clone(); mat[k].emissiveIntensity = e; }
  const larg = (w, th) => (th < TH ? w * Math.sqrt(1 - (th / TH) * (th / TH)) : 0);
  // superficie cilindrica dietro il piano di taglio, con l'apertura della lesione in alto: due metà, a sinistra e a destra
  function guscio(m) { const g = new THREE.BufferGeometry(), n = 2 * (NT + 1) * (NX + 1), idx = []; g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    for (let s = 0; s < 2; s++) for (let i = 0; i < NT; i++) for (let j = 0; j < NX; j++) { const k = s * (NT + 1) * (NX + 1) + i * (NX + 1) + j; idx.push(k, k + 1, k + NX + 1, k + 1, k + NX + 2, k + NX + 1); } g.setIndex(idx); const me = new THREE.Mesh(g, m); me.frustumCulled = false; me.renderOrder = 2; macro.add(me); return me; }
  function posaGuscio(me, r, w, sch) { const p = me.geometry.attributes.position; for (let s = 0; s < 2; s++) { const sg = s ? 1 : -1; for (let i = 0; i <= NT; i++) { const th = Math.PI * i / NT, l = larg(w, th); for (let j = 0; j <= NX; j++) { const u = j / NX, x = sg * mix(l, LX, u * u * 0.6 + u * 0.4), y = r * Math.cos(th), c = y > 0 ? 1 - sch * Math.exp(-x * x / 1.6) : 1; p.setXYZ(s * (NT + 1) * (NX + 1) + i * (NX + 1) + j, x, y * c, -r * Math.sin(th)); } } } p.needsUpdate = true; me.geometry.computeVertexNormals(); }
  const gInt = guscio(mat.int), gEst = guscio(mat.est);
  // strisce del taglio (z = 0): parete sopra e sotto; tessuto sopra il vaso fino alla pelle, con il canale della ferita
  function striscia(m, n = 60, o = 3) { const g = new THREE.BufferGeometry(), idx = []; g.setAttribute('position', new THREE.BufferAttribute(new Float32Array((n + 1) * 6), 3)); for (let i = 0; i < n; i++) idx.push(2 * i, 2 * i + 1, 2 * i + 2, 2 * i + 1, 2 * i + 3, 2 * i + 2); g.setIndex(idx); const me = new THREE.Mesh(g, m); me.frustumCulled = false; me.renderOrder = o; macro.add(me); return { me, posa(f) { const p = g.attributes.position; for (let i = 0; i <= n; i++) { const [a, b] = f(i / n); p.setXYZ(2 * i, ...a); p.setXYZ(2 * i + 1, ...b); } p.needsUpdate = true; g.computeVertexNormals(); } }; }
  const sotto = striscia(mat.taglio), sopraL = [-1, 1].map(() => striscia(mat.taglio)), tess = [-1, 1].map(() => striscia(mat.tess, 60, 1)), cute = [-1, 1].map(() => striscia(mat.pelle)), lati = [-1, 1].map(() => striscia(mat.tess, 20, 1));
  const Y_PELLE = 2.25;

  /* ---------- cellule: globuli rossi, globuli bianchi, piastrine, fibrina */
  const disco = new THREE.SphereGeometry(1, 26, 16); { const p = disco.attributes.position; for (let i = 0; i < p.count; i++) { const r = Math.hypot(p.getX(i), p.getZ(i)); p.setY(i, p.getY(i) * (0.24 + 0.34 * r * r)); } disco.computeVertexNormals(); disco.userData.globulo = true; }
  const gB = new THREE.SphereGeometry(1, 64, 44); { const p = gB.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + 0.05 * Math.sin(9 * x + 2) * Math.sin(8 * y + 1) + 0.05 * Math.sin(11 * z + 5 * x) * Math.cos(10 * y - 3 * z) + 0.03 * Math.sin(19 * x - 13 * z) * Math.sin(17 * y); p.setXYZ(i, x * k, y * k, z * k); } gB.computeVertexNormals(); }
  const inst = (g, m, n, o = 5) => { const x = new THREE.InstancedMesh(g, m, n); x.frustumCulled = false; x.renderOrder = o; macro.add(x); x.f = K.sfuma(x); return x; };
  const mR = std(0xd8342c, { roughness: 0.4 }), mB = std(0xf4f0ff, { roughness: 0.6 }), mP = std(0xffd98a, { roughness: 0.5 }), mF = std(0xfff3cf, { roughness: 0.6 }), mG = std(0xffffff, { roughness: 0.95 });
  const N_R = 74, N_B = 4, N_P = 33, N_U = 12, N_T = 130, N_C = 8, N_F = 190;
  const rossi = inst(disco, mR, N_R), bianchi = inst(gB, mB, N_B), piastr = inst(new THREE.SphereGeometry(1, 14, 10), mP, N_P), usciti = inst(disco, mR, N_U), tappo = inst(new THREE.DodecahedronGeometry(1, 1), mP, N_T, 6), presi = inst(disco, mR, N_C, 6.5), fibre = inst(new THREE.CylinderGeometry(1, 1, 1, 7), mF, N_F, 7);
  const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3(), _v = new THREE.Vector3(), SU = new THREE.Vector3(0, 1, 0), h = (i, k) => hash(i * 7.13 + k * 3.71);
  const pos = (im, i, x, y, z, s, a = 0, b = 0, c = 0, al = 1) => { im.f(i, al); _e.set(a, b, c); _q.setFromEuler(_e); _s.setScalar(Math.max(1e-6, s)); _v.set(x, y, z); _m.compose(_v, _q, _s); im.setMatrixAt(i, _m); };
  const [POS_R, POS_B, POS_P] = FLUSSI.impacca(K, [[N_R, 0.196, 0.78, 0.42], [N_B, 0.285, 0.56, 0.25], [N_P, 0.072, 0.90, 0.60]], LX, 3);   // stessa velocità: non si attraversano mai
  const scorre = (P, i, t) => (((P[i][0] + LX + VEL * t) % (2 * LX)) + 2 * LX) % (2 * LX) - LX, VEL = 0.95, bordo = x => clamp((LX - Math.abs(x)) / 0.5);
  const punto = (fx, th, r, w) => [fx * Math.max(larg(w, th), 0.05), r * Math.cos(th), -r * Math.sin(th) - 0.02];
  // posizioni del tappo: dentro l'apertura, poco oltre la parete, mai in mezzo al lume
  // globuli presi nella rete: staccati fra loro; le piastrine lasciano libero il loro posto
  const PRESI = (() => { const L = [], P = p => punto(p[0], p[1], p[2], 0.62); for (let i = 0; i < 4000 && L.length < N_C; i++) { const p = [(h(i, 62) * 2 - 1) * 0.72, TH * 0.85 * h(i, 63), 0.98 + 0.34 * h(i, 64)]; if (L.every(q => { const a = P(p), b = P(q); return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) > 0.33; })) L.push(p); } while (L.length < N_C) L.push(null); return L; })();
  const POSTI = Array.from({ length: N_T * 4 }, (_, i) => { const a = h(i, 1), th = TH * 0.95 * Math.sqrt(h(i, 2)); return { fx: (a * 2 - 1) * 0.96, th, r: 0.90 + 0.42 * h(i, 3), o: 0.75 * Math.abs(a * 2 - 1) < 0.35 ? 0.35 + 0.65 * h(i, 4) : 0.5 * h(i, 4), d: 0.068 + 0.022 * h(i, 5) }; }).filter(p => { const a = punto(p.fx, p.th, p.r, 0.62); return PRESI.every(q => { if (!q) return true; const b = punto(...q, 0.62); return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) > 0.19; }); }).slice(0, N_T);
  const NODI = Array.from({ length: 62 }, (_, i) => [h(i, 11) * 2.16 - 1.08, TH * 0.96 * h(i, 12), 0.86 + 0.58 * h(i, 13)]), FIBRE = [];
  { const visti = new Set(); NODI.forEach((a, i) => NODI.map((b, k) => [Math.hypot((a[0] - b[0]) * 0.62, a[1] - b[1], a[2] - b[2]), k]).sort((x, y) => x[0] - y[0]).slice(1, 5).forEach(([dd, k]) => { if (dd > 0.42) return; const c = Math.min(i, k) + '-' + Math.max(i, k); if (visti.has(c) || FIBRE.length >= N_F) return; visti.add(c); FIBRE.push({ a, b: NODI[k], o: clamp(0.15 + 0.5 * h(i, 19) + 0.2 * Math.abs(a[0])) }); })); }
  fibre.count = FIBRE.length;   // le istanze in più resterebbero a misura intera

  /* stato nel tempo: w larghezza della lesione, perdita, tappo, fibrina, medicazione. Dalla frase 5 la ferita è più grande */
  const T_GR = F(5, 0.05), stato = t => { const g = t >= T_GR, press = ss(T_PRESS + 0.5, T_PRESS + 2.0, t);
    return g ? { w: 1.35 * (1 - 0.42 * press), perd: 1.0 * (1 - 0.86 * ss(T_CALA, T_CALA + 2.2, t)), tap: 0.34, fib: 0.22, press, g } : { w: 0.62 * ss(T_DANNO, T_DANNO + 0.7, t), perd: ss(T_DANNO + 0.3, T_DANNO + 1, t) * (1 - ss(T_PIA + 0.8, T_TAPPO + 0.3, t)) * 0.62, tap: ss(T_PIA, T_TAPPO + 1.2, t), fib: ss(T_FIB, T_CONS + 1.0, t), press: 0, g }; };
  // medicazione: blocco di garza, sulla ferita
  const garza = new THREE.Group(); macro.add(garza); { const b = new THREE.Mesh(new THREE.BoxGeometry(3.3, 0.42, 1.7, 1, 1, 1), mG); b.position.z = -0.7; b.renderOrder = 8; garza.add(b); for (let i = 0; i < 9; i++) { const r = new THREE.Mesh(new THREE.BoxGeometry(3.32, 0.02, 1.72), std(0xd5dde6)); r.position.set(0, -0.17 + i * 0.042, -0.7); r.renderOrder = 8; garza.add(r); } }
  const MATG = []; garza.traverse(o => { if (o.material) MATG.push(o.material); });
  const fr = [-0.95, 0.95].map(x => { const g = new THREE.Group(), m = new THREE.MeshBasicMaterial({ color: 0xFCEB0C, transparent: true }); const a = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.10, 0.36, 18), m), b = new THREE.Mesh(new THREE.ConeGeometry(0.27, 0.46, 26), m); a.position.y = 0.62; b.rotation.x = Math.PI; b.position.y = 0.24; a.renderOrder = b.renderOrder = 9; g.add(a, b); g.position.x = x; macro.add(g); return { g, m }; });

  function aggiornaVaso(t, vis) {
    macro.visible = vis > 0.01; if (!macro.visible) return; const S = stato(t), sch = 0.16 * S.press, w = S.w, dY = 0.30 * S.press;
    for (const m of [...Object.values(mat), mR, mB, mP, mF, ...MATG]) { m.opacity = vis; m.depthWrite = vis > 0.6; }
    posaGuscio(gInt, RI, w, sch); posaGuscio(gEst, RE, w, sch); const yS = (x, r) => r * (1 - sch * Math.exp(-x * x / 1.6));
    sotto.posa(u => { const x = mix(-LX, LX, u); return [[x, -RI, 0.004], [x, -RE, 0.004]]; });
    [-1, 1].forEach((s, k) => { const X = u => s * mix(w, LX, u * u * 0.6 + u * 0.4), yP = x => Y_PELLE - dY * Math.exp(-x * x / 3); sopraL[k].posa(u => { const x = X(u); return [[x, yS(x, RI), 0.004], [x, yS(x, RE), 0.004]]; }); tess[k].posa(u => { const x = X(u); return [[x, yS(x, RE) - 0.05, 0], [x, yP(x) - 0.12, 0]]; }); cute[k].posa(u => { const x = X(u); return [[x, yP(x) - 0.16, 0.002], [x, yP(x), 0.002]]; });
      lati[k].me.visible = w > 0.03; lati[k].posa(u => { const th = TH * Math.sin(u * Math.PI / 2), x = s * larg(w, th), z = -RE * Math.sin(th); return [[x, yS(x, RI * Math.cos(th)), -RI * Math.sin(th)], [x, yP(x), z]]; }); });
    for (let i = 0; i < N_R; i++) { const x = scorre(POS_R, i, t); pos(rossi, i, x, POS_R[i][1] * (1 - sch), POS_R[i][2] - 0.10, 0.20, 1.1 + t * 0.5 + i, i, 0.4 * Math.sin(t + i), bordo(x)); }
    for (let i = 0; i < N_B; i++) { const x = scorre(POS_B, i, t); pos(bianchi, i, x, POS_B[i][1] * (1 - sch), POS_B[i][2] - 0.10, 0.27, t * 0.3, i, t * 0.2, bordo(x)); }
    for (let i = 0; i < N_P; i++) { const x = scorre(POS_P, i, t); pos(piastr, i, x, POS_P[i][1] * (1 - sch), POS_P[i][2] - 0.10, 0.066, 0, 0, 0, bordo(x)); }
    for (let i = 0; i < N_U; i++) { const ph = (t / 3.4 + i / N_U) % 1, on = clamp((S.perd * 1.06 - ((i * 5) % N_U) / N_U) / 0.06), xe = (i % 3 - 1) * 0.58 * w, xs = xe - 0.35, u1 = ss(0, 0.45, ph), y = 0.70 + mix(1.70, 1.15, S.press) * ph; pos(usciti, i, mix(xs, xe, u1), y, -0.16 - 0.26 * (i % 2), 0.17, 1 + t + i, i, 0.5, on * clamp(ph / 0.1) * clamp((1 - ph) / 0.18)); }
    POSTI.forEach((p, i) => { const k = S.g ? (S.tap > p.o * 0.75 + 0.12 ? 1 : 0) : ss(p.o * 0.75, p.o * 0.75 + 0.25, S.tap), [x, y, z] = punto(p.fx, p.th, p.r, w), da = [x - 2.2, 0.3 - 0.5 * h(i, 51), z * 0.6 - 0.1], u = 1 - Math.pow(1 - k, 2); pos(tappo, i, mix(da[0], x, u), mix(da[1], y, u), mix(da[2], z, u), p.d, i, i * 2, i * 3, clamp(k * 5)); });
    for (let i = 0; i < N_C; i++) { if (!PRESI[i] || S.g) { pos(presi, i, 0, 0, 0, 0, 0, 0, 0, 0); continue; } const k = ss(h(i, 61) * 0.6, h(i, 61) * 0.6 + 0.4, S.fib), [x, y, z] = punto(...PRESI[i], w); const u = 1 - Math.pow(1 - k, 2); pos(presi, i, x, mix(y - 0.35, y, u), z, 0.17, i, i * 1.3, i * 0.7, clamp(k * 6)); }
    FIBRE.forEach((f, i) => { const k = ss(f.o * 0.7, f.o * 0.7 + 0.3, S.fib), a = v3(punto(...f.a, w)), b = v3(punto(...f.b, w)); a.z += 0.16; b.z += 0.16; b.lerp(a, 1 - k); const d = b.clone().sub(a), l = Math.max(1e-5, d.length()); _q.setFromUnitVectors(SU, d.multiplyScalar(1 / l)); _v.copy(a).add(b).multiplyScalar(0.5); _m.compose(_v, _q, _s.set(0.011 * clamp(k * 6) + 1e-6, l, 0.011 * clamp(k * 6) + 1e-6)); fibre.setMatrixAt(i, _m); });
    for (const x of [rossi, bianchi, piastr, usciti, tappo, presi, fibre]) { x.f.fine(); x.instanceMatrix.needsUpdate = true; }
    const gk = S.g ? ss(T_PRESS - 0.2, T_PRESS + 1.0, t) : 0; garza.visible = gk > 0.01; garza.position.y = mix(4.6, Y_PELLE + 0.21 - dY, gk); MATG.forEach(m => { m.opacity = vis * clamp(gk * 3); });
    fr.forEach(f => { f.g.visible = gk > 0.9; f.m.opacity = vis * fin(t, T_PRESS + 1.0, F(7), 0.4, 0.4); f.g.position.y = Y_PELLE - dY + 0.47 + 0.08 * (0.5 + 0.5 * Math.cos(t * 3)); });
  }

  /* ============================================================ telecamera */
  const C = [PM.x, PM.y, PM.z], M1 = F(1, 0.86), E1 = F(4, 0.86), M2 = F(5, 0.30), E2 = F(7, -0.08), cM = VERT ? [C[0], C[1] + 0.30 * UB, C[2]] : [C[0] - 0.9 * UB, C[1] + 0.95 * UB, C[2]], dM = VERT ? 0.0235 : 0.0212;
  const CAM = K.riempi([
    { t: 0, c: VERT ? [0, 0.98, 0.05] : [-0.42, 1.10, -0.15], az: -26, el: 5, d: 3.3, dv: 0.98 },
    { t: F(1, 0.45), c: VERT ? [0.08, 1.21, 0.05] : [-0.24, 1.24, 0.05], az: 4, el: 4, d: 2.3 },
    { t: M1, c: cM, az: AZ - 8, el: 5, d: dM },
    { t: F(3, 0.1), az: AZ + 4, el: 7, d: dM * 0.92, facilita: 'lineare' },
    { t: F(3, 0.6), c: [C[0], C[1] + 0.72 * UB, C[2]], az: AZ + 2, el: 9, d: dM * 0.66 },
    { t: E1, az: AZ - 10, el: 7, d: dM * 0.62, facilita: 'lineare' },
    { t: F(5, 0.02), c: [C[0] - 0.05, C[1] + 0.08, C[2]], az: 2, el: 4, d: 0.75 },
    { t: M2 + 0.5, c: [C[0], C[1] + (VERT ? 1.70 : 1.75) * UB, C[2]], az: AZ + 6, el: 6, d: dM * (VERT ? 1.42 : 1.22) },
    { t: E2, az: AZ - 8, el: 7, d: dM * (VERT ? 1.36 : 1.17), facilita: 'lineare' },
    { t: F(7, 0.10), c: VERT ? [0, 1.20, 0.06] : [0.30, 1.32, 0.06], az: 16, el: 3, d: 2.25, dv: 1.0 },
    { t: F(9, 0.95), az: -24, el: 3, d: 2.1, facilita: 'lineare' },
    { t: F(10, 0.22), c: VERT ? [0, 1.12, 0.05] : [0.30, 1.26, 0.05], az: -10, el: 4, d: 2.5 },
    { t: TOTAL, az: 40, el: 5, d: 2.9, facilita: 'lineare' }]);

  /* ============================================================ schede ed elenchi */
  const mac = (p, o) => Object.assign({ gruppo: macro, punto: typeof p === 'function' ? t => v3(p(t)) : v3(p) }, o);
  const SCHEDE = [
    mac([VERT ? -1.0 : -1.35, 1.06, 0.01], { id: 'vaso', titolo: 'Un vaso sanguigno', sotto: 'aperto a metà', verso: { dx: -380, dy: -90 }, versoV: { dx: -60, dy: -260 }, inizio: M1 - 0.45, fine: T_DANNO + 0.35 }),
    mac(t => [0.1, 1.05, 0], { id: 'piastrine', titolo: 'Piastrine', sotto: 'formano un primo tappo', verso: { dx: 520, dy: -60 }, versoV: { dx: 200, dy: -330 }, inizio: T_PIA + 0.9, fine: T_FIB - 0.2 }),
    mac(t => [0.2, 1.22, 0], { id: 'fibrina', titolo: 'Rete di fibrina', sotto: 'consolida il coagulo', verso: { dx: 540, dy: -40 }, versoV: { dx: 180, dy: -360 }, inizio: T_FIB + 0.9, fine: E1 - 0.1 }),
    mac([-0.7, 1.8, 0], { id: 'grande', titolo: 'Ferita più grande', sotto: 'il coagulo può non bastare', colore: '#FF9B8F', verso: { dx: -480, dy: -40 }, versoV: { dx: -60, dy: -270 }, inizio: M2 + 0.6, fine: T_PRESS - 0.1 }),
    mac(VERT ? [0, 2.50, 0.2] : [1.3, 2.25, 0], { id: 'pressione', titolo: 'Pressione diretta', sotto: 'sulla ferita', verso: { dx: 360, dy: -70 }, versoV: { dx: 0, dy: -330 }, inizio: T_PRESS + 1.1, fine: E2 - 0.05 }) ];
  const SCENE = [{ nome: 'Che cosa trasporta il sangue', inizio: 0 }, { nome: 'Le piastrine', inizio: F(2, -0.02) }, { nome: 'La fibrina', inizio: F(3, -0.03) }, { nome: 'La ferita si ripara', inizio: F(4, -0.02) }, { nome: 'Quando la perdita è importante', inizio: F(5, -0.03) }, { nome: 'La pressione sulla ferita', inizio: F(6, -0.02) }, { nome: 'Che cosa fare', inizio: F(7, -0.03) }, { nome: 'Il coagulo nel posto sbagliato', inizio: F(10, -0.02) }];
  function elenco(c, t, titolo, voci, t0, t1, col = KIT.giallo) { const a = fin(t, t0, t1, 0.45, 0.4); if (a <= 0.001) return; const Z = VERT ? { x: 110, y: 850, w: 830, r: 78 } : { x: 1230, y: 290, w: 590, r: 88 };
    c.save(); c.globalAlpha = a; pannello(c, Z.x, Z.y, Z.w, 84 + voci.length * Z.r, col); testo(c, titolo, Z.x + 34, Z.y + 56, 34, 800, col); voci.forEach(([s, tv], i) => { const b = morb((t - tv) / 0.4); c.globalAlpha = a * b; const y = Z.y + 84 + i * Z.r + 46 + (1 - b) * 14; c.fillStyle = col; c.beginPath(); c.arc(Z.x + 50, y - 12, 9, 0, 7); c.fill(); testo(c, s, Z.x + 80, y, 36, 700, '#FFFFFF'); }); c.restore(); }

  function aggiorna(t, s2) {
    TORACE.uResp.value = T.resp(t); const d = K.telecamera(CAM, t), dn = d / (VERT ? 1 : 1), lon = ss(0.06, 0.30, dn), tor = 0;
    T.aspetto(t, { tor, fuori: 1, lon, pelle: lon, bpm: 72 }); K.PARTI.pelle.material.opacity = 1; T.aria(0, 0, 0.001);
    for (const n of T.VASI) K.opacita(n, lon * mix(0.55, 0.95, fin(t, 0, F(1, 0.9), 0.5, 0.6))); K.opacita('costole', 0.45 * lon); T.acc.cuo.value = 0;
    aggiornaVaso(t, 1 - ss(0.05, 0.14, dn));
    const Z = VERT ? {} : { y: 270, h: 380 };
    K.azione(s2, t, { zona: Z, inizio: F(7, -0.01), fine: TP(7, 'proteggiti', 0.4) - 0.25, simbolo: 'tel', titolo: 'Chiama il 112', righe: ['se l’emorragia è grave'] });
    K.azione(s2, t, { zona: Z, inizio: TP(7, 'proteggiti', 0.4) - 0.2, fine: TP(7, 'comprimi', 0.65) - 0.1, numero: '1', titolo: 'Proteggiti', righe: ['guanti, se li hai'] });
    K.azione(s2, t, { zona: Z, inizio: TP(7, 'comprimi', 0.65), fine: F(8, -0.06), numero: '2', titolo: 'Comprimi sulla ferita', righe: ['con una medicazione pulita,', 'se ce l’hai'] });
    K.azione(s2, t, { zona: Z, inizio: F(8, 0.02), fine: F(9, -0.10), numero: '3', titolo: 'Mantieni la pressione', righe: ['senza sollevare la medicazione', 'per guardare'] });
    K.azione(s2, t, { zona: Z, inizio: F(9, -0.06), fine: F(10, -0.02), simbolo: 'tel', titolo: 'Segui l’operatore', righe: ['del 112'] });
    elenco(s2, t, 'Nel posto sbagliato', [['può chiudere un vaso', TP(10, 'pericoloso', 0.5) - 0.9], ['infarto, ictus, embolia', TP(10, 'pericoloso', 0.5) - 0.3]], TP(10, 'pericoloso', 0.5) - 1.4, T_FINE + 0.2, '#FF9B8F');
    K.chiusura(s2, t, T_FINE, { frase: 'Il sangue si difende,\ntu puoi aiutarlo' });
  }
  const EFF = T.respiriEffetti(0); for (const e of [[M1 - 0.5, 'tuffo'], [F(3, 0.35), 'passaggio'], [F(5, -0.02), 'tuffo'], [M2, 'tuffo'], [T_PRESS + 0.6, 'passaggio'], [F(7, 0.02), 'tuffo'], [T_FINE + 0.4, 'passaggio']]) EFF.push({ file: e[1], evento: e[0] });
  for (const s of SCHEDE) EFF.push({ file: 'scheda', evento: s.inizio + 0.12 }); for (const e of [TP(7, 'chiama', 0.25) - 0.2, TP(7, 'proteggiti', 0.4) + 0.1, TP(7, 'comprimi', 0.65) + 0.1]) EFF.push({ file: 'scheda', evento: e });
  window.__audio = { effetti: EFF, finale: T_FINE + 0.5, totale: TOTAL, sezioni: [0, F(2), F(3), F(4), F(5), F(6), F(9), T_FINE] };
  K.avvia(SCENE, aggiorna, SCHEDE);
})();
