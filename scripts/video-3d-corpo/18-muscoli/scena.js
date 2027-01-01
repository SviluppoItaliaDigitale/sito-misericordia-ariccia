/* scena.js — puntata 18 «Muscoli, tendini e articolazioni: la meccanica dei movimenti». Braccio sinistro vero dell'atlante (omero,
   ulna, radio, mano, bicipite, brachiale, tricipite): l'avambraccio gira sul gomito e i muscoli si accorciano e si ingrossano restando
   attaccati alle ossa. Articolazione e fascio di fibre disegnati come schema. Alessandro Cuollo, 1/1/2027. */
(function () {
  'use strict';
  const K = window.CORPO(Object.assign({ titolo: 'Muscoli, tendini, articolazioni', firmaFondo: true, frasi: 10, coda: 5 }, window.TORACE.cfg));
  const { THREE, clamp, mix, morb, liscia: ss, fin, v3, F, TP, TOTAL, VERT, std, hash, dentro, PARTI } = K;
  const T_FINE = F(10, 0.62), T = TORACE.monta(K, TORACE.respiri([{ da: 0, a: TOTAL + 4, periodo: 4.4 }])), battito = FLUSSI.fase([[0, 1.15]]);
  const em = (m, e) => { m.emissive = m.color.clone(); m.emissiveIntensity = e; return m; }, chiavi = P => t => { if (t <= P[0][0]) return P[0][1]; for (let i = 1; i < P.length; i++) if (t < P[i][0]) return mix(P[i - 1][1], P[i][1], morb((t - P[i - 1][0]) / (P[i][0] - P[i - 1][0]))); return P[P.length - 1][1]; };

  /* ============================================================ il braccio: l'avambraccio gira attorno all'asse del gomito */
  const H = new THREE.Vector3(0.2085, 1.0455, 0.0675), ASSE = new THREE.Vector3(1, 0.10, 0).normalize(), av = new THREE.Group(), giu = new THREE.Group(); av.position.copy(H); giu.position.copy(H).negate(); av.add(giu); dentro.add(av);
  const osso = (n, g) => { const m = K.parte(n, K.prepara(std(0xeee6d2, { roughness: 0.6 }), {}), g); m.renderOrder = 3; return m; }; osso('cinto', dentro); osso('omero', dentro); osso('ulna', giu); osso('radio', giu); osso('mano', giu);
  const acc = { flex: { value: 0 }, est: { value: 0 } }, _v = new THREE.Vector3(), _w = new THREE.Vector3(), _q = new THREE.Quaternion();
  /* muscolo: u 0-1 dall'origine all'inserzione; la parte finale segue l'osso che si muove, la pancia si ingrossa attorno alla sua linea */
  function muscolo(nome, I, o) {
    const me = K.parte(nome, K.prepara(std(0xffffff, { roughness: 0.55, vertexColors: true }), { acceso: acc[o.acc], tinta: [0.40, 0.10, 0.03] })); me.renderOrder = 4; const p = me.geometry.attributes.position, n = p.count, R = Float32Array.from(p.array), NB = 24, C = Array.from({ length: NB + 1 }, () => [0, 0, 0, 0]);
    let hi = -9, lo = 9; for (let i = 0; i < n; i++) { hi = Math.max(hi, R[3 * i + 1]); lo = Math.min(lo, R[3 * i + 1]); } const U = new Float32Array(n), col = new Float32Array(3 * n), cen = new Float32Array(3 * n), ro = new THREE.Color(0xb5483f), te = new THREE.Color(0xf4ead6), cc = new THREE.Color();
    for (let i = 0; i < n; i++) { U[i] = (hi - R[3 * i + 1]) / (hi - lo); const b = C[Math.round(U[i] * NB)]; for (let k = 0; k < 3; k++) b[k] += R[3 * i + k]; b[3]++; } for (const b of C) if (b[3]) for (let k = 0; k < 3; k++) b[k] /= b[3];
    for (let i = 0; i < n; i++) { const x = U[i] * NB, a = Math.min(NB - 1, Math.floor(x)); for (let k = 0; k < 3; k++) cen[3 * i + k] = mix(C[a][k], C[a + 1][k], x - a); const q = Math.max(ss(o.ten[0], o.ten[1], U[i]), 1 - ss(0.04, 0.13, U[i])); cc.copy(ro).lerp(te, q).toArray(col, 3 * i); }
    me.geometry.setAttribute('color', new THREE.BufferAttribute(col, 3)); const I0 = v3(I);
    return (ang, grosso) => { _q.setFromAxisAngle(ASSE, -ang); _w.copy(I0).sub(H).applyQuaternion(_q).add(H).sub(I0);
      for (let i = 0; i < n; i++) { const u = U[i], b = 1 + grosso * Math.pow(Math.sin(Math.PI * clamp((u - 0.08) / 0.80)), 1.3), s = o.arco ? 0 : u; let x = cen[3 * i] + (R[3 * i] - cen[3 * i]) * b + s * _w.x, y = R[3 * i + 1] + s * _w.y, z = cen[3 * i + 2] + (R[3 * i + 2] - cen[3 * i + 2]) * b + s * _w.z;
        if (o.arco && u > o.arco) { _q.setFromAxisAngle(ASSE, -ang * ss(o.arco, 1, u)); _v.set(x, y, z).sub(H).applyQuaternion(_q).add(H); x = _v.x; y = _v.y; z = _v.z; } p.setXYZ(i, x, y, z); }
      p.needsUpdate = true; me.geometry.computeVertexNormals(); }; }
  const BIC = muscolo('bicipite', [0.226, 0.999, 0.083], { acc: 'flex', ten: [0.80, 0.90] }), BRA = muscolo('brachiale', [0.214, 1.002, 0.074], { acc: 'flex', ten: [0.90, 0.99] }), TRI = muscolo('tricipite', [0.206, 1.035, 0.050], { acc: 'est', ten: [0.80, 0.92], arco: 0.84 });

  /* ============================================================ articolazione aperta a metà e fascio di fibre (schema) */
  const UB = 0.0030, macro = new THREE.Group(); dentro.add(macro); macro.position.copy(H); macro.scale.setScalar(UB); const sotto = new THREE.Group(), sopra = new THREE.Group(); macro.add(sopra, sotto);
  const mCo = em(std(0xf1e8d2, { roughness: 0.65 }), 0.16), mSp = em(std(0xe3b48c, { roughness: 0.85 }), 0.16), mCa = em(std(0x9fe3f2, { roughness: 0.25 }), 0.22), mLe = em(std(0xf7efd9, { roughness: 0.5 }), 0.20), mRo = em(std(0xff6a5a, { roughness: 0.5 }), 0.35), mFi = em(std(0xb5483f, { roughness: 0.55 }), 0.18), mTe = em(std(0xf4ead6, { roughness: 0.5 }), 0.20), MAT = [mCo, mSp, mCa, mLe, mRo, mFi, mTe];
  const arco = (r, a0, a1, n = 24) => [...Array(n + 1)].map((_, i) => { const a = mix(a0, a1, i / n); return [r * Math.sin(a), -r * Math.cos(a)]; });
  /* profilo destro (x ≥ 0) → faccia tagliata piatta e, dietro, mezza superficie di rotazione */
  const pezzo = (g, prof, m, z, ord, guscio = true) => { const P = prof.map(a => new THREE.Vector2(a[0], a[1])), S = new THREE.Shape(P.concat(P.slice().reverse().map(a => new THREE.Vector2(-a.x, a.y)))), f = new THREE.Mesh(new THREE.ShapeGeometry(S), m); f.position.z = z; f.renderOrder = ord; g.add(f);
    if (guscio) { const l = new THREE.Mesh(new THREE.LatheGeometry(P, 40, Math.PI / 2, Math.PI), m); l.renderOrder = ord - 1; l.frustumCulled = false; g.add(l); } m.side = THREE.DoubleSide; };
  const L = 4.6, su = [[0.62, 1.75], [0.56, 2.6], [0.56, L]], RT = 1.0, AP = 1.30;
  pezzo(sopra, [...arco(RT - 0.16, 0, 1.75), [0.80, 0.75], ...su], mCo, 0, 3); pezzo(sopra, [...arco(RT - 0.27, 0, 1.70), [0.66, 0.70], [0.44, 1.75], [0.36, 2.6], [0.36, L]], mSp, 0.012, 4, false);
  { const a = arco(RT, 0, AP), b = arco(RT - 0.16, 0, AP).reverse(), P = a.concat(b), sh = new THREE.Shape([...a, ...b, ...b.slice().reverse().map(p => [-p[0], p[1]]), ...a.slice().reverse().map(p => [-p[0], p[1]])].map(p => new THREE.Vector2(...p))), f = new THREE.Mesh(new THREE.ShapeGeometry(sh), mCa); f.position.z = 0.02; f.renderOrder = 5; sopra.add(f); const l = new THREE.Mesh(new THREE.LatheGeometry(P.map(p => new THREE.Vector2(...p)), 40, Math.PI / 2, Math.PI), mCa); l.renderOrder = 4; sopra.add(l); mCa.side = THREE.DoubleSide; }
  const RB = 1.10, AB = 0.92, piatto = arco(RB + 0.16, 0, AB);
  pezzo(sotto, [...piatto, [1.06, -0.98], [0.98, -1.45], [0.62, -2.15], [0.54, -2.9], [0.54, -L]], mCo, 0, 3); pezzo(sotto, [...arco(RB + 0.29, 0, 0.66), [0.80, -1.45], [0.44, -2.15], [0.34, -2.9], [0.34, -L]], mSp, 0.012, 4, false);
  { const a = piatto, b = arco(RB, 0, AB).reverse(), sh = new THREE.Shape([...a, ...b, ...b.slice().reverse().map(p => [-p[0], p[1]]), ...a.slice().reverse().map(p => [-p[0], p[1]])].map(p => new THREE.Vector2(...p))), f = new THREE.Mesh(new THREE.ShapeGeometry(sh), mCa); f.position.z = 0.02; f.renderOrder = 5; sotto.add(f); const l = new THREE.Mesh(new THREE.LatheGeometry(a.concat(b).map(p => new THREE.Vector2(...p)), 40, Math.PI / 2, Math.PI), mCa); l.renderOrder = 4; sotto.add(l); }
  /* fibra: tubo che si ridisegna a ogni istante da una funzione u → punto */
  const NA = 18, NC = 8; function fibra(m, ord) { const g = new THREE.BufferGeometry(), idx = []; g.setAttribute('position', new THREE.BufferAttribute(new Float32Array((NA + 1) * (NC + 1) * 3), 3)); for (let i = 0; i < NA; i++) for (let j = 0; j < NC; j++) { const k = i * (NC + 1) + j; idx.push(k, k + NC + 1, k + 1, k + 1, k + NC + 1, k + NC + 2); } g.setIndex(idx); const me = new THREE.Mesh(g, m); me.frustumCulled = false; me.renderOrder = ord; macro.add(me);
    const a = new THREE.Vector3(), b = new THREE.Vector3(), d = new THREE.Vector3(), e = new THREE.Vector3(), Z = new THREE.Vector3(0, 0, 1); return { me, traccia(f, u0, u1, r) { const p = g.attributes.position; for (let i = 0; i <= NA; i++) { const u = mix(u0, u1, i / NA); f(u, a); f(u + 0.002, b); d.copy(b).sub(a).normalize(); e.crossVectors(Z, d).normalize(); const q = r * Math.sqrt(clamp(Math.min(i, NA - i) / 1.5, 0.02, 1)); for (let j = 0; j <= NC; j++) { const w = j / NC * 2 * Math.PI, c = Math.cos(w) * q, s = Math.sin(w) * q; p.setXYZ(i * (NC + 1) + j, a.x + e.x * c, a.y + e.y * c, a.z + e.z * c + s); } } p.needsUpdate = true; g.computeVertexNormals(); } }; }
  const NL = 9, LEG = []; for (const s of [-1, 1]) for (let i = 0; i < NL; i++) LEG.push({ s, i, k: (i / (NL - 1) - 0.5), rotto: s > 0 && i >= 4, f: [fibra(mLe, 6), fibra(mLe, 6)] });
  const legAlto = (s, k, o) => o.set(s * 0.70, 1.28 + 0.10 * k, 0.10 + 0.42 * k), legBasso = (s, k, o) => o.set(s * 0.86, -1.68 + 0.10 * k, 0.10 + 0.42 * k), PA = new THREE.Vector3(), PB = new THREE.Vector3();
  function legamenti(danno) { for (const l of LEG) { legAlto(l.s, l.k, PA); legBasso(l.s, l.k, PB); sotto.updateMatrix(); PB.applyMatrix4(sotto.matrix); const D = PA.distanceTo(PB), a = PA.clone(), b = PB.clone(), lento = clamp((2.95 - D) * 0.35, 0, 0.3), f = (u, o) => { o.copy(a).lerp(b, u); const g = Math.sin(Math.PI * clamp(u)); o.x += l.s * Math.pow(g, 0.7) * (0.42 + lento); o.y += 0; o.z += 0.05 * g; };
      const r = 0.075, g = l.rotto ? danno * (0.10 + 0.05 * hash(l.i * 3.3)) : 0, m = 0.50 + 0.10 * (hash(l.i * 7.1) - 0.5), fr = (u, o) => { f(u, o); const e = g > 0 ? clamp(1 - Math.abs(u - m) / 0.20) * danno : 0; o.x += l.s * e * 0.16 * Math.sin(l.i * 2.1); o.z += e * 0.14 * Math.cos(l.i * 1.7); }; const intera = g < 0.004; l.f[0].traccia(fr, 0, intera ? 1 : m - g, r); l.f[1].me.visible = !intera; if (!intera) l.f[1].traccia(fr, m + g, 1, r); for (const x of l.f) x.me.material = l.rotto && danno > 0.02 ? mRo : mLe; } }
  const XM = VERT ? 2.85 : 3.45, NM = 19, FAS = [...Array(NM)].map((_, i) => { const a = i * 2.39996, r = Math.sqrt(i / NM); return { i, a, r, rotto: [3, 6, 8, 11, 14, 16].includes(i), f: [fibra(mFi, 5), fibra(mFi, 5)] }; }), TEN = [1, -1].map(s => { const t = fibra(mTe, 4); t.traccia((u, o) => o.set(XM, s * mix(1.75, L, u), 0), 0, 1, 0.27); return t; });
  function fascio(danno) { for (const x of FAS) { const f = (u, o) => { const y = mix(2.0, -2.0, u), g = 0.16 + 0.60 * Math.pow(Math.sin(Math.PI * clamp(u, 0.0, 1)), 0.8); o.set(XM + g * x.r * Math.cos(x.a), y, g * x.r * Math.sin(x.a)); }, m = 0.48 + 0.10 * (hash(x.i * 5.7) - 0.5), g = x.rotto ? danno * (0.055 + 0.03 * hash(x.i * 2.3)) : 0; const intera = g < 0.004; x.f[0].traccia(f, 0, intera ? 1 : m - g, 0.125); x.f[1].me.visible = !intera; if (!intera) x.f[1].traccia(f, m + g, 1, 0.125); for (const q of x.f) q.me.material = x.rotto && danno > 0.02 ? mRo : mFi; } }

  /* ============================================================ tempi: angolo del gomito (gradi) e inclinazione dello schema */
  const T_PIE = Math.max(3.0, TP(1, 'strutture', 0.4)), M3 = F(3, -0.08), E3 = F(4, -0.07), M5 = F(5, -0.06), E7 = F(8, -0.06), T_FL = TP(4, 'flessione', 0.65) - 0.5, T_ES = TP(4, 'estensione', 0.85) - 0.3, T_SUP = TP(6, 'supera', 0.2), T_DAN = TP(6, 'danneggiarsi', 0.5) - 0.2, T_DIS = TP(7, 'distorsione', 0.15) - 0.2, T_LES = TP(7, 'lesione', 0.7) - 0.2;
  const ANG = chiavi([[0, 0], [T_PIE, 0], [T_PIE + 2.0, 92], [F(2, 0.02), 30], [TP(2, 'contrae', 0.2), 30], [TP(2, 'contrae', 0.2) + 2.2, 100], [F(2, 0.72), 42], [F(2, 1), 84], [E3, 20], [F(4, 0.16), 20], [F(4, 0.34), 96], [F(4, 0.50), 24], [T_FL, 24], [Math.min(T_FL + 1.3, T_ES - 0.05), 104], [T_ES, 104], [T_ES + 1.5, 10], [E7, 90], [F(9, 1), 90], [F(10, 0.16), 24], [F(10, 0.42), 96], [T_FINE, 14], [T_FINE + 0.8, 0]]);
  const gr = Math.PI / 180, oscilla = t => 13 * Math.sin((t - M3) * 1.35), TILT = t => t < T_SUP - 0.6 ? oscilla(t) * (1 - ss(F(6, -0.10), T_SUP - 0.6, t)) : 25 * ss(T_SUP, T_DAN + 0.3, t) - 13 * ss(T_DAN + 1.0, T_DAN + 2.2, t), DANNO = t => ss(T_DAN - 0.1, T_DAN + 0.7, t);

  /* ============================================================ telecamera: il braccio si guarda di lato, dal lato sinistro */
  const cB = (y, z) => [0.215, y, z + (VERT ? 0.075 : 0)], az0 = 58, O = VERT ? 0 : 1, J = [H.x, H.y, H.z], mc = (x, y) => [H.x + UB * x, H.y + UB * y, H.z], dJ = VERT ? 0.0300 : 0.0290, dD = VERT ? 0.0405 : 0.0310;
  const CAM = K.riempi([
    { t: 0, c: VERT ? [0, 0.90, 0.08] : [-0.20, 0.88, 0.08], az: -14, el: 4, d: 4.4, dv: 0.86 }, { t: Math.max(1.6, T_PIE - 1.6), az: 6, el: 4, d: 4.0, facilita: 'lineare' },
    { t: T_PIE + 0.5, c: cB(1.02, 0.14), az: az0, el: 5, d: VERT ? 1.55 : 1.45, dv: 1 }, { t: F(2, 0.02), az: az0 + 8, el: 5, d: VERT ? 1.50 : 1.30, facilita: 'lineare' },
    { t: F(2, 0.24), c: cB(VERT ? 1.075 : 1.125, 0.115), az: az0 + 12, el: 4, d: VERT ? 1.30 : 0.84 }, { t: M3, az: az0 + 22, el: 4, d: VERT ? 1.26 : 0.80, facilita: 'lineare' },
    { t: M3 + 1.4, c: J, az: 0, el: 2, d: dJ }, { t: E3, az: 9, el: 3, d: dJ * 0.96, facilita: 'lineare' },
    { t: F(4, 0.10), c: cB(1.07, 0.13), az: az0 + 20, el: 5, d: VERT ? 1.50 : 1.20 }, { t: M5, az: az0 + 2, el: 5, d: VERT ? 1.46 : 1.14, facilita: 'lineare' },
    { t: M5 + 1.3, c: J, az: -8, el: 2, d: dJ }, { t: F(6, -0.10), az: 4, el: 3, d: dJ * 0.92, facilita: 'lineare' },
    { t: F(6, 0.22), c: mc(XM * 0.47, -0.2), az: 0, el: 2, d: dD }, { t: E7, az: 7, el: 3, d: dD * 0.96, facilita: 'lineare' },
    { t: F(8, 0.22), c: VERT ? cB(1.00, 0.14) : [0.215 - 0.10, 1.05, -0.06], az: az0 + 14, el: 5, d: VERT ? 1.60 : 1.35 }, { t: F(9, 1), az: az0 + 2, el: 5, d: VERT ? 1.56 : 1.30, facilita: 'lineare' },
    { t: F(10, 0.12), c: cB(1.07, 0.13), az: az0 + 12, el: 5, d: VERT ? 1.50 : 1.20 }, { t: T_FINE - 0.3, az: az0 - 6, el: 5, d: VERT ? 1.46 : 1.15, facilita: 'lineare' }, { t: T_FINE + 1.5, c: VERT ? [0, 0.90, 0.08] : [-0.20, 0.88, 0.08], az: 8, el: 4, d: 4.0, dv: 0.86 }, { t: TOTAL, az: -10, el: 5, d: 4.2, facilita: 'lineare' }]);

  /* ============================================================ schede */
  const suMus = (n, y, dz = 0) => t => { const p = PARTI[n].geometry.attributes.position; let b = 9, k = 0; if (!suMus[n + y]) { for (let i = 0; i < p.count; i++) { const e = Math.abs(p.getY(i) - y) - p.getX(i) * 0.6 - dz * p.getZ(i); if (e < b) { b = e; k = i; } } suMus[n + y] = k + 1; } return new THREE.Vector3().fromBufferAttribute(p, suMus[n + y] - 1); };
  const mac = (p, o) => Object.assign({ gruppo: macro, punto: typeof p === 'function' ? p : v3(p) }, o), medLeg = (s, danno) => () => { const l = LEG.find(x => x.s === s && x.i === (danno ? 7 : 6)), p = l.f[0].me.geometry.attributes.position, k = (danno ? NA - 1 : 11) * (NC + 1); return new THREE.Vector3((p.getX(k) + p.getX(k + 4)) / 2, (p.getY(k) + p.getY(k + 4)) / 2, p.getZ(k) + 0.06); };
  const SCHEDE = [
    { id: 'muscolo', titolo: 'Muscolo', sotto: 'si contrae: sviluppa una forza', punto: suMus('bicipite', 1.17, 1), verso: { dx: -420, dy: -60 }, versoV: { dx: -120, dy: -210 }, inizio: TP(2, 'contrae', 0.2) + 0.2, fine: M3 },
    { id: 'tendine', titolo: 'Tendine', sotto: 'la trasmette all’osso', punto: suMus('bicipite', 1.022, 1), verso: { dx: 400, dy: 150 }, versoV: { dx: 200, dy: -150 }, inizio: TP(2, 'tendine', 0.6) - 0.2, fine: M3 },
    mac([-0.2, 1.3, 0.06], { id: 'osso', titolo: 'Ossa', sotto: 'aperte a metà', verso: { dx: -430, dy: -60 }, versoV: { dx: -190, dy: -130 }, inizio: TP(3, 'ossa', 0.2), fine: E3 }),
    mac(medLeg(1), { id: 'legamenti', titolo: 'Legamenti', sotto: 'tengono stabili le ossa', verso: { dx: 400, dy: 60 }, versoV: { dx: 130, dy: 260 }, inizio: TP(3, 'legamenti', 0.55) - 0.2, fine: E3 }),
    { id: 'flette', titolo: 'Flessione', sotto: 'muscoli davanti', punto: suMus('bicipite', 1.18, 1), verso: { dx: -420, dy: -60 }, versoV: { dx: -120, dy: -200 }, inizio: T_FL - 0.9, fine: T_ES + 0.7 },
    { id: 'estende', titolo: 'Estensione', sotto: 'muscolo dietro', punto: suMus('tricipite', 1.17, -1), verso: { dx: 400, dy: -60 }, versoV: { dx: 120, dy: -200 }, inizio: T_ES + 0.75, fine: M5 + 0.1 },
    mac([0.62, -0.72, 0.06], { id: 'cartilagine', titolo: 'Cartilagine', sotto: 'scorre e sopporta i carichi', colore: '#9fe3f2', verso: { dx: 430, dy: -130 }, versoV: { dx: 130, dy: -250 }, inizio: TP(5, 'cartilagine', 0.05) + 0.3, fine: F(6, -0.30) }),
    mac(medLeg(1, true), { id: 'distorsione', titolo: 'Distorsione', sotto: 'danno a un legamento', colore: '#FF9B8F', verso: { dx: 150, dy: -230 }, versoV: { dx: -190, dy: 280 }, inizio: T_DIS, fine: E7 }),
    mac([XM + 0.3, 0.1, 0.75], { id: 'lesione', titolo: 'Lesione muscolare', sotto: 'danno a un muscolo', colore: '#FF9B8F', verso: { dx: 330, dy: 200 }, versoV: { dx: -60, dy: -330 }, inizio: T_LES, fine: E7 })];
  const SCENE = [{ nome: 'Piegare il braccio', inizio: 0 }, { nome: 'Muscolo e tendine', inizio: F(2, -0.03) }, { nome: 'Dentro l’articolazione', inizio: F(3, -0.03) }, { nome: 'Flettere ed estendere', inizio: F(4, -0.03) }, { nome: 'La cartilagine', inizio: F(5, -0.03) }, { nome: 'Quando il movimento è troppo', inizio: F(6, -0.03) }, { nome: 'Due danni diversi', inizio: F(7, -0.03) }, { nome: 'Dopo un trauma', inizio: F(8, -0.03) }, { nome: 'Un lavoro di squadra', inizio: F(10, -0.03) }];

  function aggiorna(t, s2) {
    TORACE.uResp.value = T.resp(t) * 0.5; const d = K.telecamera(CAM, t), lon = ss(0.06, 0.34, d), fig = ss(1.9, 3.0, d / (VERT ? 0.86 : 1)), q = K.opacita, a = ANG(t), a1 = ANG(t + 0.04);
    FLUSSI.corpo(K, T, t, fig, 1, { fase: battito(t), polmoni: 0.06, coste: 0.20 }); q('costole', mix(0.10, 0.24, fig) * lon); q('colonna', mix(0.10, 0.34, fig) * lon); q('cinto', mix(0.55, 0.9, fig) * lon);
    for (const n of ['omero', 'ulna', 'radio', 'mano']) q(n, lon); for (const n of ['bicipite', 'brachiale', 'tricipite']) q(n, lon);
    av.quaternion.setFromAxisAngle(ASSE, -a * gr); const su = ss(0, 0.5, a1 - a), gi = ss(0, 0.5, a - a1), k = a / 104, chi = fin(t, F(4, 0), M5 + 0.3, 0.3, 0.3);
    acc.flex.value = 0.9 * Math.max(su, fin(t, T_FL, T_ES, 0.3, 0.3)) * lon; acc.est.value = 0.9 * Math.max(gi * chi, fin(t, T_ES, T_ES + 2.2, 0.3, 0.5)) * lon;
    if (lon > 0.01) { BIC(a * gr, 0.34 * k); BRA(a * gr, 0.26 * k); TRI(a * gr, 0.16 * (1 - k) * Math.max(acc.est.value, 0.2) - 0.10 * k); }
    const vis = 1 - ss(0.06, 0.18, d); macro.visible = vis > 0.01; if (macro.visible) { for (const m of MAT) { m.opacity = vis; m.depthWrite = vis > 0.6; } const ti = TILT(t) * gr, dan = DANNO(t), due = ss(F(6, -0.10), F(6, 0.10), t);
      const pv = ss(0, 25, TILT(t)) * ss(T_SUP - 0.6, T_SUP, t); sotto.rotation.z = -ti; sotto.position.set(-0.10 * pv, -0.22 * pv, 0); sopra.position.y = -0.035 * (0.5 - 0.5 * Math.cos((t - M5) * 1.35)) * fin(t, M5, F(6, -0.1), 0.5, 0.5);
      legamenti(dan); const mostra = due > 0.01; if (!mostra) for (const x of FAS) for (const z of x.f) z.me.visible = false; else FAS.forEach(x => { x.f[0].me.visible = true; }); TEN.forEach(z => { z.me.visible = mostra; }); if (mostra) fascio(ss(T_DAN + 0.5, T_DAN + 1.3, t)); }
    FIGURE.elenco(K, s2, t, { titolo: 'Possono esserci', inizio: Math.max(TP(8, 'dolore', 0.02) - 0.4, F(8, 0.12)), fine: F(9, -0.05), voci: [['dolore', TP(8, 'dolore', 0.02)], ['gonfiore', TP(8, 'gonfiore', 0.15)]], nota: ['ma non dicono sempre qual è il danno', TP(8, 'riconoscere', 0.5) - 0.3] });
    const Z = VERT ? { y: 850, h: 360 } : { y: 270, h: 380 }; K.azione(s2, t, { zona: Z, inizio: TP(9, 'forzare', 0.4) - 0.6, fine: F(10, -0.05), numero: '!', titolo: 'Non forzarla', righe: ['se il trauma è importante, chiedi', 'una valutazione sanitaria'] });
    K.chiusura(s2, t, T_FINE, { frase: 'Ogni movimento\nè un lavoro di squadra' });
  }
  const EFF = []; for (const e of [[T_PIE - 0.4, 'passaggio'], [M3 + 0.6, 'tuffo'], [F(4, 0.0), 'passaggio'], [M5 + 0.5, 'tuffo'], [T_DAN, 'passaggio'], [F(8, 0.03), 'passaggio'], [T_FINE + 0.4, 'passaggio']]) EFF.push({ file: e[1], evento: e[0] });
  for (const s of SCHEDE) EFF.push({ file: 'scheda', evento: s.inizio + 0.12 }); EFF.push({ file: 'scheda', evento: TP(9, 'forzare', 0.4) - 0.5 });
  window.__audio = { effetti: EFF, finale: T_FINE + 0.5, totale: TOTAL, sezioni: [0, F(2), F(3), F(4), F(5), F(6), F(8), T_FINE] };
  K.avvia(SCENE, aggiorna, SCHEDE);
})();
