/* scena.js — puntata 3 «Sangue: perché una ferita smette di sanguinare». Corpo e vasi veri (torace.js); il vaso ingrandito,
   aperto a metà, è disegnato qui: parete, lesione, globuli, piastrine, rete di fibrina, medicazione che preme.
   Il coagulo chiude la lesione della parete e non il vaso. Nessuna scena cruenta. Alessandro Cuollo, 1/1/2027. */
(function () {
  'use strict';
  const K = window.CORPO(Object.assign({ senzaCervello: true, titolo: 'Sangue: perché una ferita smette di sanguinare', firmaFondo: true, frasi: 10, coda: 5 }, window.TORACE.cfg));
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
  const N_R = 66, N_B = 4, N_P = 33, N_U = 21, N_T = 260, N_C = 5, N_F = 190;
  const rossi = inst(disco, mR, N_R), bianchi = inst(gB, mB, N_B), piastr = inst(new THREE.SphereGeometry(1, 24, 16), mP, N_P), usciti = inst(disco, mR, N_U), tappo = inst(new THREE.SphereGeometry(1, 32, 22), mP, N_T, 6), presi = inst(disco, mR, N_C, 6.5), fibre = inst(new THREE.CylinderGeometry(1, 1, 1, 7), mF, N_F, 7);
  const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3(), _v = new THREE.Vector3(), SU = new THREE.Vector3(0, 1, 0), h = (i, k) => hash(i * 7.13 + k * 3.71);
  const pos = (im, i, x, y, z, s, a = 0, b = 0, c = 0, al = 1) => { im.f(i, al); _e.set(a, b, c); _q.setFromEuler(_e); _s.setScalar(Math.max(1e-6, s)); _v.set(x, y, z); _m.compose(_v, _q, _s); im.setMatrixAt(i, _m); };
  const [POS_R, POS_B, POS_P] = FLUSSI.impacca(K, [[N_R, 0.222, 0.78, 0.34], [N_B, 0.30, 0.56, 0.23], [N_P, 0.076, 0.90, 0.46]], LX, 3);   // stessa velocità: non si attraversano mai; sopra restano liberi la corsia delle piastrine e i globuli della rete
  const scorre = (P, i, t) => (((P[i][0] + LX + VEL * t) % (2 * LX)) + 2 * LX) % (2 * LX) - LX, VEL = 0.95, bordo = x => clamp((LX - 0.30 - Math.abs(x)) / 0.45);
  const punto = (fx, th, r, w) => [fx * Math.max(larg(w, th), 0.05), r * Math.cos(th), -r * Math.sin(th) - 0.02];
  // globuli presi nella rete, contro la faccia del tappo che guarda il lume: arrivano scorrendo lungo la parete, il più lontano per primo
  const PRESI = [[0.38, 0.15, 0], [-0.02, 0.15, 0.16], [-0.42, 0.15, 0.32], [0.20, 0.62, 0.10], [-0.24, 0.62, 0.28]];
  // tappo: piastrine a file sfalsate su quattro strati, senza vuoti; prima i bordi della lesione, poi il centro
  const POSTI = []; [0.92, 1.05, 1.18, 1.31].forEach((r, s) => { for (let q = 0; q < 7; q++) { const th = 0.02 + q * 0.145, l = larg(0.62, th) - 0.10, n = Math.max(1, Math.round(2 * l / 0.158)); for (let k = 0; k <= n; k++) { const i = POSTI.length, x = clamp(-l + 2 * l * (k + ((q + s) % 2 ? 0.5 : 0)) / n, -l, l) + 0.075 * (h(i, 1) - 0.5), fx = x / larg(0.62, th); POSTI.push({ fx, th: clamp(th + 0.07 * (h(i, 2) - 0.5), 0.005, 0.97), r: r + 0.08 * (h(i, 3) - 0.5) + (s === 3 ? 0.05 - 0.16 * h(k + 9 * q, 6) * Math.abs(fx) : 0), o: Math.abs(fx) > 0.55 ? 0.62 * (1 - Math.abs(fx)) / 0.45 + 0.10 * h(i, 4) : 0.84 + 0.12 * h(i, 4) - 0.10 * Math.abs(fx), d: 0.092 + 0.022 * h(i, 5), strato: s }); } } }); POSTI.length = Math.min(POSTI.length, N_T);
  // le pareti dell'apertura salgono dritte: a quella profondità z il bordo sta a murata(w, z). I posti sepolti nel muro si tolgono
  const murata = (w, z) => larg(w, Math.asin(clamp(-z / 1.06))); { const V = POSTI.filter(p => { const q = punto(p.fx, p.th, p.r, 0.62); return Math.abs(q[0]) < murata(0.62, q[2]) + 0.35 * p.d; }); window.__sepolte = POSTI.length - V.length; POSTI.length = 0; POSTI.push(...V); } tappo.count = POSTI.length;
  // come arriva ogni piastrina: «viaggia» = scorre a misura intera da fuori quadro lungo la parete; le altre si staccano da una già
  // attaccata, dai bordi verso il centro. Il centro si chiude per ultimo, uno strato dopo l'altro dietro l'ultimo globulo che esce
  const T_CH = T_PIA + 2.85, V_P = 2.8, D_E = 0.42, D_G = 0.26;
  POSTI.forEach((p, i) => { const f = Math.abs(p.fx); p.s = f > 0.55 ? T_PIA + 0.35 + 2.0 * (1 - f) / 0.45 + 0.25 * h(i, 4) : T_CH + 0.18 * p.strato + 0.12 * f; p.P = punto(p.fx, p.th, p.r, 0.62); });
  { const V = []; [...POSTI].sort((a, b) => a.s - b.s).forEach((p, n, L) => { let m = null, dm = 0.30; for (let j = 0; j < n; j++) { const q = L[j], d = Math.hypot(...p.P.map((v, k) => v - q.P[k])); if (q.s < p.s - 0.02 && d < dm) { dm = d; m = q; } } p.da = m; if (!m || (Math.abs(p.fx) > 0.55 && p.strato < 2 && n % 4 === 0)) { p.da = null; V.push(p); } });
    V.sort((a, b) => a.s - b.s).forEach((p, n) => { p.corsia = [0.545 + 0.03 * (n * 2 % 3), -0.40 - 0.06 * (n % 3)]; p.xw = p.P[0] + (p.fx < 0 ? 0.26 : -0.16); p.tp = p.s - D_E - p.xw / V_P; }); V.sort((a, b) => a.tp - b.tp).forEach((p, n) => { if (n) p.tp = Math.max(p.tp, V[n - 1].tp + 0.09); p.s = p.tp + D_E + p.xw / V_P; }); for (let k = 0, m = 1; m && k < 60; k++) { m = 0; for (const p of POSTI) if (p.da && p.s < p.da.s + D_G - 1e-6) { p.s = p.da.s + D_G; m = 1; } } window.__tappoS = [T_PIA, T_CH, T_TAPPO, T_FIB, Math.max(...POSTI.filter(p => Math.abs(p.fx) > 0.55).map(p => p.s)), Math.max(...POSTI.map(p => p.s))]; window.__viaggia = V.length; }
  // rete di fibrina: maglia continua davanti al tappo, ancorata ai bordi della lesione; stringe anche i globuli presi
  const FIBRE = [], NODI = {}; for (let j = 0; j < 6; j++) for (let i = 0; i < 9; i++) { const k = j * 9 + i, mx = [0.40, 0.48, 0.55, 0.58, 0.56, 0.54][j], x = (i / 4 - 1) * mx + (i % 8 ? 0.08 * (h(k, 11) - 0.5) : 0); NODI[i + '-' + j] = [x / 0.62, 0, 0.66 + j * 0.145 + 0.11 * (h(k, 12) - 0.5) + (j === 0 ? 0.14 * (i / 4 - 1) * (i / 4 - 1) : 0), 0.05 * (h(k, 13) - 0.5)]; }
  for (let j = 0; j < 6; j++) for (let i = 0; i < 9; i++) for (const [a, b, sempre] of [[1, 0, 1], [0, 1, 1], [(i + j) % 2 ? 1 : -1, 1, 0]]) { const A1 = NODI[i + '-' + j], B1 = NODI[(i + a) + '-' + (j + b)], k = FIBRE.length; if (!B1 || h(i * 9 + j * 5 + a, 17) < (sempre ? 0.10 : 0.30)) continue; FIBRE.push({ a: A1, b: B1, o: 0 }); }
  // la rete sta nel varco e cresce da un punto per lato, attaccato al bordo: un filo nasce solo da un nodo già raggiunto
  { const D = new Map(); for (const k in NODI) { const [i, j] = k.split('-').map(Number); D.set(NODI[k], i % 8 === 0 && j === 3 ? 0 : 99); } for (let g = 0; g < 20; g++) for (const f of FIBRE) { const a = D.get(f.a), b = D.get(f.b); if (a + 1 < b) D.set(f.b, a + 1); if (b + 1 < a) D.set(f.a, b + 1); } const M = Math.max(...[...D.values()].filter(x => x < 99)); FIBRE.forEach(f => { if (D.get(f.a) > D.get(f.b)) [f.a, f.b] = [f.b, f.a]; f.o = Math.min(1, D.get(f.a) / (M + 0.5)); }); }
  fibre.count = FIBRE.length;   // le istanze in più resterebbero a misura intera

  /* stato nel tempo: w larghezza della lesione, perdita, tappo, fibrina, medicazione. Dalla frase 5 la ferita è più grande */
  // T_ULT: ultimo globulo che parte, in tempo per superare il tappo prima che arrivino le piastrine del centro
  const T_ULT = T_CH - 0.60, T_GR = F(5, 0.05), stato = t => { const g = t >= T_GR, press = ss(T_PRESS + 0.5, T_PRESS + 2.0, t);
    return g ? { w: 1.35 * (1 - 0.42 * press), perd: 1.0 * (1 - 0.86 * ss(T_CALA, T_CALA + 2.2, t)), tap: 0.34, fib: 0, press, g } : { w: 0.62 * ss(T_DANNO, T_DANNO + 0.7, t), perd: ss(T_DANNO + 0.3, T_DANNO + 1, t) * mix(0.62, 0.5, ss(T_PIA, T_PIA + 0.5, t)) / 0.62 * (t < T_ULT ? 1 : 0) * 0.62, tap: ss(T_PIA, T_TAPPO + 1.2, t), fib: ss(T_FIB, T_CONS + 1.0, t), press: 0, g }; };
  // fondo del canale: dietro l'apertura c'è sempre tessuto, mai lo sfondo
  { const f = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.10), mat.tess); f.position.set(0, 1.47, -1.0); f.renderOrder = 1; macro.add(f); }
  // medicazione: blocco di garza, sulla ferita
  const garza = new THREE.Group(); macro.add(garza); for (let i = 0; i < 5; i++) { const r = new THREE.Mesh(new THREE.BoxGeometry(3.3 - 0.03 * (i % 2), 0.084, 1.7), i % 2 ? std(0xd9e1ea, { roughness: 0.95 }) : mG); r.position.set(0, -0.168 + i * 0.084, -0.7); r.renderOrder = 8; garza.add(r); }
  const MATG = []; garza.traverse(o => { if (o.material) MATG.push(o.material); });
  const fr = [-0.95, 0.95].map(x => { const g = new THREE.Group(), m = new THREE.MeshBasicMaterial({ color: 0xFCEB0C, transparent: true }); const a = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.10, 0.36, 18), m), b = new THREE.Mesh(new THREE.ConeGeometry(0.27, 0.46, 26), m); a.position.y = 0.62; b.rotation.x = Math.PI; b.position.y = 0.24; a.renderOrder = b.renderOrder = 9; g.add(a, b); g.position.x = x; macro.add(g); return { g, m }; });

  const USC = [], TAP = [], unito = K.intero(macro);
  function aggiornaVaso(t, vis) {
    vis = unito(vis); macro.visible = vis > 0.01; if (!macro.visible) return; const S = stato(t), sch = 0.16 * S.press, w = S.w, dY = 0.30 * S.press;
    for (const m of [...Object.values(mat), mR, mB, mP, mF, ...MATG]) { m.opacity = vis; m.depthWrite = vis > 0.6; }
    posaGuscio(gInt, RI, w, sch); posaGuscio(gEst, RE, w, sch); const yS = (x, r) => r * (1 - sch * Math.exp(-x * x / 1.6));
    sotto.posa(u => { const x = mix(-LX, LX, u); return [[x, -RI, 0.004], [x, -RE, 0.004]]; });
    [-1, 1].forEach((s, k) => { const X = u => s * mix(w, LX, u * u * 0.6 + u * 0.4), yP = x => Y_PELLE - dY * Math.exp(-x * x / 3); sopraL[k].posa(u => { const x = X(u); return [[x, yS(x, RI), 0.004], [x, yS(x, RE), 0.004]]; }); tess[k].posa(u => { const x = X(u); return [[x, yS(x, RE) - 0.05, 0], [x, yP(x) - 0.12, 0]]; }); cute[k].posa(u => { const x = X(u); return [[x, yP(x) - 0.16, 0.002], [x, yP(x), 0.002]]; });
      lati[k].me.visible = w > 0.001; lati[k].posa(u => { const th = TH * Math.sin(u * Math.PI / 2), x = s * larg(w, th), z = -RE * Math.sin(th); return [[x, yS(x, RI * Math.cos(th)), -RI * Math.sin(th)], [x, yP(x), z]]; }); });
    for (let i = 0; i < N_R; i++) { const x = scorre(POS_R, i, t); pos(rossi, i, x, POS_R[i][1] * (1 - sch), POS_R[i][2] - 0.10, 0.20, 1.1 + t * 0.5 + i, i, 0.4 * Math.sin(t + i), bordo(x)); }
    for (let i = 0; i < N_B; i++) { const x = scorre(POS_B, i, t); pos(bianchi, i, x, POS_B[i][1] * (1 - sch), POS_B[i][2] - 0.10, 0.27, t * 0.3, i, t * 0.2, bordo(x)); }
    for (let i = 0; i < N_P; i++) { const x = scorre(POS_P, i, t); pos(piastr, i, x, POS_P[i][1] * (1 - sch), POS_P[i][2] - 0.10, 0.066, 0, 0, 0, bordo(x)); }
    // ogni globulo parte solo se in quel momento il varco è aperto, e poi finisce la sua corsa: il sangue si ferma quando il tappo chiude, non prima
    // arriva scorrendo lungo la parete da fuori quadro, piatto come gli altri, e in corrispondenza del varco sale: nessun globulo nasce nell'apertura
    const NN = S.g ? 18 : N_U, VIAG = 2.1, per = S.g ? 3.4 : 2.2, pas = per + VIAG, vy = mix(1.60, 1.05, S.press) / per; for (let i = 0; i < N_U; i++) { const ph = (t / pas + (i + 0.12 * h(i, 31)) / NN) % 1, s = ph * pas - VIAG, tA = t - s, Q = stato(S.g ? Math.max(tA, T_GR) : tA), via = i < NN && Q.g === S.g && (!S.g && Q.tap > 0.01 ? Q.perd > 0 && i % 2 === 0 : ((i * 5) % NN) / NN < Q.perd), largo = S.g ? clamp(0.80 * w - 0.30, 0.30, 0.55) : Math.min(0.348, mix(0.36, 0.11, ss(0, 0.02, Q.tap)));
      const xa = (i % 3 - 1 + 0.10 * (h(i, 32) - 0.5)) * largo, V = (LX - 0.3 + xa) / VIAG, x = s < -0.3 ? xa + V * s : s < 0.3 ? xa - V * (0.3 - s) * (0.3 - s) / 1.2 : xa, y = 0.70 * (1 - sch) + (s < -0.3 ? 0 : s < 0.3 ? vy * (s + 0.3) * (s + 0.3) / 1.2 : vy * s), z = (S.g ? [-0.10, -0.26, -0.44] : Q.tap > 0.01 ? [-0.05, -0.13, -0.28] : [-0.07, -0.19, -0.33])[i % 3], gi = ss(-0.25, 0.7, s);
      const al = via ? clamp((x + LX - 0.3) / 0.45) * clamp((per - s) / (0.18 * per)) : 0; pos(usciti, i, x, y, z, 0.17, gi * (0.9 + 0.5 * Math.sin(t * 1.3 + i)), i, gi * 0.5, al); USC[i] = [x, y, z, al]; }
    POSTI.forEach((p, i) => { const Q = punto(p.fx, p.th, p.r, w); let X, d = p.d, al = 1; if (S.g) { X = Q; al = Math.abs(p.fx) > 0.80 && p.strato < 3 ? 1 : 0; }
      else if (p.da) { const k = ss(p.s - D_G, p.s, t), q = punto(p.da.fx, p.da.th, p.da.r, w); q[2] -= 0.085; X = Q.map((v, j) => mix(q[j], v, k)); d = Math.min(p.d, mix(p.da.d * 0.8, p.d, k)); al = t > p.s - D_G ? 1 : 0; }
      else { const x = (t - p.tp) * V_P, b = ss(0, 1, clamp((t - p.s + D_E) / D_E)); X = [b > 0 ? mix(p.xw, Q[0], b) : x, mix(p.corsia[0], Q[1], b), mix(p.corsia[1], Q[2], b)]; d = mix(0.07, p.d, b); al = x > -LX ? bordo(X[0]) : 0; }
      // in viaggio restano dentro l'apertura: nello spessore della parete non escono mai dai suoi bordi (prima sparivano nel muro)
      if (!S.g && t < p.s) { const lar = murata(w, X[2]) - 0.085, f = ss(0.72, 0.86, Math.hypot(X[1], X[2])); if (f > 0 && Math.abs(X[0]) > Math.max(0, lar)) X[0] = mix(X[0], Math.sign(X[0]) * Math.max(0, lar), f); }
      pos(tappo, i, X[0], X[1], X[2], al > 0 ? d : 0, i, i * 2, i * 3, al); TAP[i] = [X[0], X[1], X[2], al]; });
    for (let i = 0; i < N_C; i++) { const [x, th, da] = PRESI[i]; if (S.g) { pos(presi, i, 0, 0, 0, 0, 0, 0, 0, 0); continue; } const k = clamp((t - T_FIB - 0.2 - da * 4) / 1.9), u = 1 - Math.pow(1 - k, 1.6); pos(presi, i, mix(x - 4.4, x, u), 0.775 * Math.cos(th), -0.775 * Math.sin(th) - 0.10, 0.17, 0.25 + 0.1 * i, i * 1.3 + 3 * (1 - u), 0.15 * (i % 3 - 1), clamp(k * 12)); }
    FIBRE.forEach((f, i) => { const k = ss(f.o * 0.7, f.o * 0.7 + 0.3, S.fib), a = v3(punto(f.a[0], 0, f.a[2], w)), b = v3(punto(f.b[0], 0, f.b[2], w)); a.z += 0.17 + f.a[3]; b.z += 0.17 + f.b[3]; b.lerp(a, 1 - k); const d = b.clone().sub(a), l = Math.max(1e-5, d.length()); _q.setFromUnitVectors(SU, d.multiplyScalar(1 / l)); _v.copy(a).add(b).multiplyScalar(0.5); _m.compose(_v, _q, _s.set(0.0085 * clamp(k * 6) + 1e-6, l, 0.0085 * clamp(k * 6) + 1e-6)); fibre.setMatrixAt(i, _m); });
    for (const x of [rossi, bianchi, piastr, usciti, tappo, presi, fibre]) { x.f.fine(); x.instanceMatrix.needsUpdate = true; }
    const gk = S.g ? ss(T_PRESS - 0.2, T_PRESS + 1.0, t) : 0; garza.visible = gk > 0.01; garza.position.y = mix(4.6, Y_PELLE + 0.21 - dY, gk); MATG.forEach(m => { m.opacity = vis * clamp(gk * 3); });
    fr.forEach(f => { f.g.visible = gk > 0.9; f.m.opacity = vis * fin(t, T_PRESS + 1.0, F(7), 0.4, 0.4); f.g.position.y = Y_PELLE - dY + 0.47 + 0.08 * (0.5 + 0.5 * Math.cos(t * 3)); });
  }

  /* ============================================================ telecamera */
  const C = [PM.x, PM.y, PM.z], M1 = F(1, 0.86), E1 = F(4, 0.86), M2 = F(5, 0.30), E2 = F(7, -0.08), cM = VERT ? [C[0], C[1] + 0.37 * UB, C[2]] : [C[0] - 0.9 * UB, C[1] + 0.95 * UB, C[2]], dM = VERT ? 0.0235 : 0.0212;
  const CAM = K.riempi([
    { t: 0, c: VERT ? [0, 0.98, 0.05] : [-0.42, 1.10, -0.15], az: -26, el: 5, d: 3.3, dv: 0.98 },
    { t: F(1, 0.45), c: VERT ? [0.08, 1.21, 0.05] : [-0.24, 1.24, 0.05], az: 4, el: 4, d: 2.3 },
    { t: M1, c: cM, az: AZ - 8, el: 5, d: dM },
    { t: F(3, 0.1), az: AZ + 4, el: 7, d: dM * 0.92, facilita: 'lineare' },
    { t: F(3, 0.6), c: [C[0], C[1] + (VERT ? 0.95 : 1.05) * UB, C[2]], az: AZ + 2, el: 7, d: dM * (VERT ? 0.74 : 0.84) },
    { t: E1, az: AZ - 10, el: 6, d: dM * (VERT ? 0.70 : 0.80), facilita: 'lineare' },
    { t: F(5, 0.02), c: [C[0] - 0.05, C[1] + 0.08, C[2]], az: 2, el: 4, d: 0.75 },
    { t: M2 + 0.5, c: [C[0], C[1] + (VERT ? 1.30 : 1.35) * UB, C[2]], az: AZ + 6, el: 6, d: dM * (VERT ? 1.60 : 1.50) },
    { t: E2, az: AZ - 8, el: 7, d: dM * (VERT ? 1.54 : 1.45), facilita: 'lineare' },
    { t: F(7, 0.10), c: VERT ? [0, 1.20, 0.06] : [0.30, 1.32, 0.06], az: 16, el: 3, d: 2.25, dv: 1.0 },
    { t: F(9, 0.95), az: -24, el: 3, d: 2.1, facilita: 'lineare' },
    { t: F(10, 0.22), c: VERT ? [0, 1.12, 0.05] : [0.30, 1.26, 0.05], az: -10, el: 4, d: 2.5 },
    { t: TOTAL, az: 40, el: 5, d: 2.9, facilita: 'lineare' }]);

  /* ============================================================ schede ed elenchi */
  const mac = (p, o) => Object.assign({ gruppo: macro, punto: typeof p === 'function' ? t => v3(p(t)) : v3(p) }, o);
  const I_P = POSTI.map((p, i) => [Math.abs(p.fx - 0.86) + 3 * p.th + Math.abs(p.r - 1.05), i]).sort((a, b) => a[0] - b[0])[0][1];      // una piastrina del bordo, che arriva fra le prime
  const SCHEDE = [
    mac([VERT ? -1.0 : -1.35, 1.06, 0.01], { id: 'vaso', titolo: 'Un vaso sanguigno', sotto: 'aperto a metà', verso: { dx: -380, dy: -90 }, versoV: { dx: -60, dy: -260 }, inizio: M1 - 0.45, fine: T_DANNO + 0.35 }),
    mac(t => punto(POSTI[I_P].fx, POSTI[I_P].th, POSTI[I_P].r, 0.62).map((v, k) => v + (k === 2 ? 0.08 : 0)), { id: 'piastrine', titolo: 'Piastrine', sotto: 'formano un primo tappo', verso: { dx: 520, dy: -60 }, versoV: { dx: 330, dy: 230 }, inizio: T_PIA + 1.6, fine: T_FIB - 0.2 }),
    mac(t => [NODI['7-4'][0] * 0.62, NODI['7-4'][2], 0.16], { id: 'fibrina', titolo: 'Rete di fibrina', sotto: 'consolida il coagulo', verso: { dx: 540, dy: -40 }, versoV: { dx: 330, dy: 330 }, inizio: T_FIB + 0.9, fine: E1 - 0.1 }),
    mac([-0.7, 1.8, 0], { id: 'grande', titolo: 'Ferita più grande', sotto: 'il coagulo può non bastare', colore: '#FF9B8F', verso: { dx: -480, dy: -40 }, versoV: { dx: -60, dy: -270 }, inizio: M2 + 0.6, fine: T_PRESS - 0.1 }),
    mac(VERT ? [0, 2.17, 0.17] : [1.3, 2.25, 0], { id: 'pressione', titolo: 'Pressione diretta', sotto: 'sulla ferita', verso: { dx: 360, dy: -70 }, versoV: { dx: 0, dy: -330 }, inizio: T_PRESS + 1.1, fine: E2 - 0.05 }) ];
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
  K.avvia(SCENE, aggiorna, SCHEDE, t => { let n = 0, x = 9; if (!macro.visible) return []; for (const a of USC) if (a[3] > 0.25) for (const b of TAP) if (b[3] > 0.25) { const d = Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]); if (d < 0.14) { n++; x = Math.min(x, d); } } const o = n ? [{ tipo: 'urti', dettagli: 'globuli che escono dentro le piastrine: ' + n + ', distanza ' + x.toFixed(2) }] : []; if (t > T_DANNO + 1 && t < T_CH && !USC.some(a => a[3] > 0.25 && a[1] < 2.2)) o.push({ tipo: 'perdita', dettagli: 'il varco è aperto ma non esce sangue' }); return o; });
})();
