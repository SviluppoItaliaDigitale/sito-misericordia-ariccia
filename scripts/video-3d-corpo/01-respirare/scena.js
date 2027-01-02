/* scena.js — puntata 1 «Respirare: il viaggio dell'ossigeno». Anatomia vera (BodyParts3D) per corpo, gabbia toracica,
   polmoni, diaframma, bronchi, cuore e cervello; grappolo di alveoli, capillari, globuli e molecole sono disegnati qui.
   L'aria va verso l'interno solo mentre il diaframma scende e verso l'esterno solo mentre risale (scheda-verita.md).
   Testo e fonti: voce/frasi.txt e scheda-verita.md. Alessandro Cuollo, 1/1/2027. */
(function () {
  'use strict';
  const uResp = { value: 0 };
  // campo del respiro, uguale per tutte le parti: il diaframma scende, le coste vanno in fuori e in alto
  const RESPIRA = `vec3 respira(vec3 p) {
    float g = smoothstep(1.00, 1.17, p.y) * (1.0 - smoothstep(1.17, 1.34, p.y));
    float w = smoothstep(0.96, 1.10, p.y) * (1.0 - smoothstep(1.27, 1.40, p.y));
    float fr = smoothstep(0.05, 0.20, p.z), pan = smoothstep(0.80, 0.90, p.y) * (1.0 - smoothstep(0.96, 1.06, p.y));
    float dentro = 1.0 - smoothstep(0.125, 0.15, abs(p.x));
    return p + uResp * vec3(sign(p.x) * 0.0065 * w * min(abs(p.x) / 0.12, 1.0),
                            -0.021 * g * dentro * (1.0 - 0.75 * smoothstep(0.17, 0.2, p.z)) + 0.007 * w * fr, 0.010 * w * fr + 0.006 * pan * fr); }
    vec3 respiraCuore(vec3 p) { return p + uResp * vec3(0.0, -0.013, 0.003); }`;
  const K = window.CORPO({ centroZona: true, titolo: 'Respirare: il viaggio dell’ossigeno', frasi: 10, coda: 5, uniformi: { uResp }, glsl: RESPIRA });
  const { THREE, A, P, KIT, clamp, mix, morb, liscia, fin, v3, F, TP, TOTAL, VERT, hash, std, prepara, parte, PARTI, opacita, dentro } = K;
  const ss = (a, b, x) => liscia(a, b, x);
  function respira(p, R) { const g = ss(1, 1.17, p.y) * (1 - ss(1.17, 1.34, p.y)), w = ss(0.96, 1.1, p.y) * (1 - ss(1.27, 1.4, p.y)), fr = ss(0.05, 0.2, p.z), d = 1 - ss(0.125, 0.15, Math.abs(p.x));
    p.x += R * Math.sign(p.x) * 0.0065 * w * Math.min(Math.abs(p.x) / 0.12, 1); p.y += R * (-0.021 * g * d * (1 - 0.75 * ss(0.17, 0.2, p.z)) + 0.007 * w * fr); p.z += R * 0.010 * w * fr; return p; }

  /* ============================================================ il respiro: R = 0 fine espirazione, 1 fine inspirazione */
  const T_CONTRAE = TP(2, 'contrae', 0.15) - 0.15, T_ENTRA = TP(2, 'polmoni', 0.75) + 0.3, T_ELIM = TP(6, 'eliminata', 0.5) - 0.1, T_RIL = TP(7, 'rilassa', 0.3) - 0.15;
  const T_X = T_ENTRA + 1.1;                                     // qui finisce la scheda «si contrae e scende» e comincia l'espirazione
  const RESPIRI = [[0, 0]];
  const metti = (t, r) => { const u = RESPIRI[RESPIRI.length - 1]; if (t > u[0] + 0.05) RESPIRI.push([t, r]); };
  function cicli(a, b) { metti(a, 0); const n = Math.max(1, Math.round((b - a) / 4.4)), T = (b - a) / n; for (let i = 0; i < n; i++) { metti(a + i * T + 0.40 * T, 1); metti(a + (i + 1) * T - 0.06 * T, 0); } metti(b, 0); }
  cicli(0, F(2, -0.03)); metti(T_CONTRAE, 0); metti(T_ENTRA, 1); metti(T_X, 1); metti(F(3, -0.03), 0);
  metti(F(3, 0.0), 0); metti(F(3, 0.97), 1); metti(F(3, 0.97) + 3.2, 0); metti(F(5, -0.08), 0); metti(T_ELIM, 1); metti(F(7, -0.12), 0.55); metti(T_RIL, 0.55); metti(F(7, 0.8), 0); cicli(F(8, 0.0), TOTAL + 4);
  const resp = t => { let i = 0; while (i < RESPIRI.length - 2 && t >= RESPIRI[i + 1][0]) i++; const a = RESPIRI[i], b = RESPIRI[i + 1]; return mix(a[1], b[1], morb((t - a[0]) / (b[0] - a[0]))); };
  const verso = t => resp(t + 0.05) - resp(t - 0.05);           // > 0 inspira, < 0 espira

  /* ============================================================ anatomia */
  const aPelle = { value: 1 }, accDia = { value: 0 }, accPol = { value: 0 }, accCuo = { value: 0 }, accCer = { value: 0 };
  const V = 'transformed = respira(transformed);', VC = 'transformed = respiraCuore(transformed);';
  parte('pelle', prepara(std(0x6fa8e8, { depthWrite: false, roughness: 0.4 }), { olo: true, alfa: aPelle, vertice: V })).renderOrder = 9;
  const OSSA = 0xeee6d2, PAR = 0xb34a42;
  parte('costole', prepara(std(OSSA), { vertice: V })).renderOrder = 6; parte('colonna', prepara(std(OSSA), {}));
  const LOBI = ['lobo_dx_sup', 'lobo_dx_medio', 'lobo_dx_inf', 'lobo_sx_sup', 'lobo_sx_inf'];   // superficie ricostruita da polmoni.py
  LOBI.forEach((n, i) => { const m = parte(n, prepara(std([0xf0a0a2, 0xe98f94, 0xf4aeb0, 0xf0a0a2, 0xe98f94][i], { depthWrite: false, roughness: 0.55, side: THREE.FrontSide }), { lobo: true, vertice: V, acceso: accPol, tinta: [0.30, 0.10, 0.10] })); if (m) { m.renderOrder = 4; m.userData.mai = true; } });
  parte('trachea', prepara(std(0xdfeaf2), { vertice: V })).renderOrder = 2; parte('laringe', prepara(std(0xcfe0ea), {})).renderOrder = 2; PARTI.trachea.userData.mai = PARTI.laringe.userData.mai = true;   // l'aria si vede dentro
  parte('diaframma', prepara(std(0xc24a52, { roughness: 0.7 }), { vertice: V, acceso: accDia, tinta: [0.34, 0.07, 0.10] })).renderOrder = 1;
  { const m = PARTI.diaframma.material; m.transparent = false; m.depthWrite = true; } let vD = 0, vGr = 0, vSe = 0;
  for (const n of ['atrio_dx', 'atrio_sx', 'ventricolo_dx', 'ventricolo_sx']) parte(n, prepara(std(PAR), { vertice: VC, acceso: accCuo, tinta: [0.4, 0.1, 0.06] }));
  parte('coronarie', prepara(std(0xe23b30), { vertice: VC })); parte('vene_cuore', prepara(std(0x4f7fe8), { vertice: VC }));
  const CUORE = ['atrio_dx', 'atrio_sx', 'ventricolo_dx', 'ventricolo_sx', 'coronarie', 'vene_cuore'];
  parte('cervello', prepara(std(0xcf8f96, { emissive: 0x6e484e }), { acceso: accCer, tinta: [0.17, 0.09, 0.10] }));
  parte('arterie', prepara(std(0xd32f2f), {})); parte('vene', prepara(std(0x4f7fe8), {}));
  parte('arterie_polm', prepara(std(0x4f7fe8), { vertice: V })); parte('vene_polm', prepara(std(0xd32f2f), { vertice: V }));
  const VASI = ['arterie', 'vene', 'arterie_polm', 'vene_polm'];

  /* ---------- aria nei bronchi: palline chiare lungo le linee centrali dell'albero vero */
  const RAMI = A.bronchi.map(b => ({ lato: b.lato, nome: b.nome, lung: b.lung + 0.016, punti: [[0, 1.412, 0.106], [0, 1.410, 0.106], [0, 1.408, 0.106], [0, 1.405, 0.106]].concat(b.punti).map(v3), raggio: [0.005, 0.005, 0.005, 0.006].concat(b.raggio) }));
  const PER_RAMO = 26, nAria = RAMI.length * PER_RAMO;
  const matAria = new THREE.MeshStandardMaterial({ color: 0x9fe8ff, emissive: 0x49c8ff, emissiveIntensity: 0.9, transparent: true, depthWrite: false });
  const aria = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 12, 9), matAria, nAria); aria.frustumCulled = false; aria.renderOrder = 7; dentro.add(aria);
  const matGiallo = matAria.clone(); matGiallo.color.set(0xFCEB0C); matGiallo.emissive.set(0xb9a200);
  const giallo = new THREE.InstancedMesh(aria.geometry, matGiallo, nAria); giallo.frustumCulled = false; giallo.renderOrder = 7.5; dentro.add(giallo); const fAria = K.sfuma(aria), fGiallo = K.sfuma(giallo); const _zero = new THREE.Matrix4().makeScale(1e-7, 1e-7, 1e-7);
  const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _v = new THREE.Vector3(), _e = new THREE.Euler(), _c = new THREE.Color();
  function aggiornaAria(R, vis, dim, co2) {          // co2 da 0 a 1: quanta parte della pallina è gialla
    giallo.visible = co2 > 0.01 && vis > 0.01; matGiallo.opacity = 0.95 * vis;
    aria.visible = vis > 0.01; matAria.opacity = 0.9 * vis; if (!aria.visible) return; let k = 0;
    for (let b = 0; b < RAMI.length; b++) { const r = RAMI[b], m = r.punti.length - 1;
      for (let i = 0; i < PER_RAMO; i++) { const s = b * 97 + i, L0 = 0.33;             // corsa di un respiro: 33 cm lungo i rami
        const u = (((i + hash(s * 1.3)) / PER_RAMO + R * L0 / r.lung) % 1 + 1) % 1, x = u * m, j = Math.min(m - 1, Math.floor(x)), f = x - j;
        _v.copy(r.punti[j]).lerp(r.punti[j + 1], f); const ra = mix(r.raggio[j], r.raggio[j + 1], f) * 0.62 * Math.sqrt(hash(s * 3.1)), an = hash(s * 5.7) * 6.283;
        _v.x += ra * Math.cos(an); _v.z += ra * Math.sin(an); respira(_v, R);
        _s.setScalar(Math.max(1e-7, dim * (0.7 + 0.6 * hash(s * 7.9)) * (1 - 0.45 * u))); { const q = clamp(u / 0.04) * clamp((1 - u) / 0.05); fAria(k, q); fGiallo(k, q); } _m.compose(_v, _q.identity(), _s); const g = i % 4 === 0 ? co2 : 0; aria.setMatrixAt(k, g ? _zero : _m); giallo.setMatrixAt(k++, g ? _m : _zero); } }
    fAria.fine(); fGiallo.fine(); giallo.instanceMatrix.needsUpdate = true;
    aria.instanceMatrix.needsUpdate = true;
  }

  // posizione della pallina i del ramo b quando il respiro è a R (stessa formula di aggiornaAria)
  function pallina(b, i, R) { const r = RAMI[b], m = r.punti.length - 1, s = b * 97 + i, u = (((i + hash(s * 1.3)) / PER_RAMO + R * 0.33 / r.lung) % 1 + 1) % 1, x = u * m, j = Math.min(m - 1, Math.floor(x)), f = x - j, p = r.punti[j].clone().lerp(r.punti[j + 1], f), ra = mix(r.raggio[j], r.raggio[j + 1], f) * 0.62 * Math.sqrt(hash(s * 3.1)), an = hash(s * 5.7) * 6.283; p.x += ra * Math.cos(an); p.z += ra * Math.sin(an) + 0.004; return { u, p: respira(p, R) }; }
  // una gialla del polmone destro che, da metà espirazione in poi, resta nei bronchi grandi e ben in vista
  const GIALLA = (() => { let best = [9, 0, 0]; RAMI.forEach((r, b) => { if (r.lato !== 'dx') return; for (let i = 0; i < PER_RAMO; i += 4) { const a = pallina(b, i, 0.5).u, z = pallina(b, i, 0).u; if (z > a || z < 0.16) continue; const p5 = pallina(b, i, 0.5).p, q = Math.abs(z - 0.30) + Math.abs(a - 0.70) * 0.2 + 9 * Math.max(0, 1.205 - p5.y) * 4; if (q < best[0]) best = [q, b, i]; } }); return best; })();

  /* ---------- frecce gialle del movimento */
  function freccia(col = 0xFCEB0C) { const g = new THREE.Group(), m = new THREE.MeshBasicMaterial({ color: col, transparent: true, depthTest: false });
    const a = new THREE.Mesh(new THREE.CylinderGeometry(0.0042, 0.0042, 1, 16), m), p = new THREE.Mesh(new THREE.ConeGeometry(0.0115, 0.022, 24), m); g.add(a, p); a.renderOrder = p.renderOrder = 11; dentro.add(g);
    return (da, dir, lung, vis) => { g.visible = vis > 0.04 && lung > 0.004; if (!g.visible) return; g.scale.setScalar(vis); g.position.copy(da); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir); a.scale.y = lung; a.position.y = lung / 2; p.position.y = lung + 0.011; }; }
  const GIU = new THREE.Vector3(0, -1, 0), SU = new THREE.Vector3(0, 1, 0), DX = new THREE.Vector3(1, 0, 0), SX = new THREE.Vector3(-1, 0, 0);
  const fDia = [freccia(), freccia()], fLat = [freccia(), freccia()];
  const PD = [new THREE.Vector3(-0.055, 1.165, 0.17), new THREE.Vector3(0.06, 1.155, 0.17)], PL = [new THREE.Vector3(-0.145, 1.15, 0.13), new THREE.Vector3(0.145, 1.15, 0.13)];

  /* ============================================================ il grappolo di alveoli, in fondo a un ramo del polmone destro */
  const RAMO = RAMI.find(r => r.nome === 'FMA68220') || RAMI[0], FINE = RAMO.punti[RAMO.punti.length - 1].clone(), AZ = -24, PT0 = RAMO.punti;
  const UG = 0.0036, grappolo = new THREE.Group(); dentro.add(grappolo); grappolo.position.copy(FINE); grappolo.scale.setScalar(UG); grappolo.rotation.y = AZ * Math.PI / 180;
  const matAlv = prepara(std(0xf2a3a0, { depthWrite: false, roughness: 0.35, side: THREE.FrontSide }), { vetro: true }), matBro = std(0xe3b7ae, { roughness: 0.6 }), matRamo = std(0xe3b7ae, { roughness: 0.6, vertexColors: true });
  const cimaSfumata = (g, da, a) => { const u = g.attributes.uv, c = new Float32Array(u.count * 4).fill(1); for (let i = 0; i < u.count; i++) c[4 * i + 3] = 1 - ss(da, a, u.getX(i)); g.setAttribute('color', new THREE.BufferAttribute(c, 4)); return g; };   // il ramo non finisce tagliato: svanisce
  const SFERE = [], rS = 0.5;
  { const n = 26; for (let i = 0; i < n; i++) { const y = 1 - 2 * (i + 0.5) / n, r = Math.sqrt(1 - y * y), a = i * 2.39996; if (y > 0.86) continue;
      SFERE.push(new THREE.Vector3(r * Math.cos(a), y, r * Math.sin(a)).multiplyScalar(0.84)); } SFERE.sort((a, b) => a.z - b.z); }
  const DAV = SFERE[SFERE.length - 1];                             // l'alveolo più vicino a chi guarda: è quello che si apre
  for (const c of SFERE) { const me = new THREE.Mesh(new THREE.SphereGeometry(rS, 40, 28), matAlv); me.position.copy(c); me.renderOrder = 3; grappolo.add(me); }
  const INDIETRO = (() => { const n = PT0.length - 1, d = PT0[n - 9].clone().sub(PT0[n]).normalize(); return d.applyAxisAngle(SU, -AZ * Math.PI / 180); })();   // direzione del ramo vero, vista dal grappolo
  const BRO = [v3([0, 0.7, 0]), v3([0.02, 1.25, 0]), v3([0.1, 1.85, -0.03]), ...[1.1, 2.6, 4.4].map(k => v3([0.1, 1.85, -0.03]).addScaledVector(INDIETRO, k))];
  { const me = new THREE.Mesh(cimaSfumata(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(BRO), 80, 0.27, 28), 0.45, 0.92), matRamo), fo = new THREE.Mesh(new THREE.SphereGeometry(0.27, 28, 20), matBro); fo.position.copy(BRO[0]); me.renderOrder = fo.renderOrder = 2; grappolo.add(me, fo); }
  // rete dei capillari sulla superficie delle sacche: punti distribuiti, ognuno unito ai vicini; da blu (arriva) a rosso (riparte)
  const pelleSacche = d => { let best = 0; for (const c of SFERE) { const b = d.dot(c), D = b * b - c.lengthSq() + rS * rS; if (D > 0) best = Math.max(best, b + Math.sqrt(D)); } return best || 0.9; };
  const BLU = new THREE.Color(0x3f6fe0), ROS = new THREE.Color(0xd8342c);
  const colSangue = (u, c = _c) => c.copy(BLU).lerp(ROS, ss(0.34, 0.66, u));
  const tratti = [];
  { const n = 150, D = []; for (let i = 0; i < n; i++) { const y = 1 - 2 * (i + 0.5) / n, r = Math.sqrt(1 - y * y), a = i * 2.39996 + 0.35 * hash(i * 3.3); D.push(new THREE.Vector3(r * Math.cos(a), y + 0.05 * (hash(i) - 0.5), r * Math.sin(a)).normalize()); }
    const tubo = e => { const p = e.clone().multiplyScalar(pelleSacche(e)); return p.y > 0.35 && (Math.hypot(p.x - 0.02, p.z) < 0.47 || (p.z < 0.1 && Math.abs(p.x) < 0.72)); }, fatto = new Set(), LATI = []; D.forEach((d, i) => { if (d.y > 0.9 || tubo(d)) return; const vic = D.map((e, j) => [d.distanceToSquared(e), j]).sort((a, b) => a[0] - b[0]).slice(1, 4);
      for (const [, j] of vic) { if (D[j].y > 0.9 || [0.25, 0.5, 0.75, 1].some(k => tubo(d.clone().lerp(D[j], k).normalize()))) continue; const key = Math.min(i, j) + '-' + Math.max(i, j); if (fatto.has(key)) continue; fatto.add(key); LATI.push([i, j]); } });
    for (let q = LATI.length - 1; q >= 0; q--) if (LATI[q].some(k => D[k].y < -0.40 && D[k].y > -0.97 && D[k].x < -0.15 && Math.abs(D[k].z) < 0.34)) LATI.splice(q, 1);
    for (let tolti = 1; tolti;) { const gr = {}; LATI.forEach(l => l.forEach(k => { gr[k] = (gr[k] || 0) + 1; })); tolti = 0; for (let q = LATI.length - 1; q >= 0; q--) if (LATI[q].some(k => gr[k] < 2)) { LATI.splice(q, 1); tolti = 1; } }   // via i rami ciechi
    for (const [i, j] of LATI) { const d = D[i]; { let p0 = null; for (let k = 0; k <= 6; k++) { const e = d.clone().lerp(D[j], k / 6).normalize(), p = e.multiplyScalar(pelleSacche(e) + 0.015); if (p0) tratti.push([p0, p]); p0 = p; } } } }
  const matCap = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.45, transparent: true });
  const rete = new THREE.InstancedMesh(new THREE.CapsuleGeometry(1, 1, 4, 8), matCap, tratti.length); rete.frustumCulled = false; rete.renderOrder = 4; grappolo.add(rete);
  tratti.forEach(([a, b], i) => { const d = b.clone().sub(a), l = d.length(); _q.setFromUnitVectors(SU, d.normalize()); _v.copy(a).add(b).multiplyScalar(0.5); _m.compose(_v, _q, _s.set(0.034, Math.max(0.02, l), 0.034)); rete.setMatrixAt(i, _m); rete.setColorAt(i, colSangue(clamp(0.5 + _v.x / 2.3)).clone()); });
  const matVasi = [BLU, ROS].map(c => std(c.getHex(), { roughness: 0.45 })), matCima = [BLU, ROS].map(c => std(c.getHex(), { roughness: 0.45, vertexColors: true }));
  const nodo = s => tratti.reduce((b, [a]) => { const q = Math.abs(a.x - s * 0.95) + Math.abs(a.y - 0.25) + Math.max(0, 0.35 - a.z); return q < b[0] ? [q, a] : b; }, [9, null])[1];
  function rastremato(cur, r, n = 80, k = 18) { const g = new THREE.TubeGeometry(cur, n, 1, k), p = g.attributes.position, c = new THREE.Vector3(); for (let a = 0; a <= n; a++) { cur.getPointAt(a / n, c); for (let b = 0; b <= k; b++) { const q = a * (k + 1) + b, w = r(a / n); p.setXYZ(q, c.x + (p.getX(q) - c.x) * w, c.y + (p.getY(q) - c.y) * w, c.z + (p.getZ(q) - c.z) * w); } } return g; }
  [-1, 1].forEach((s, i) => { const N = nodo(s), cima = [BRO[3], BRO[4]].map((p, k) => [p.x + (s * 0.42), p.y + 0.02 * k, p.z + 0.12]);
    const cur = new THREE.CatmullRomCurve3([N.toArray(), [N.x + s * 0.13, N.y + 0.28, N.z * 0.92], [s * 0.98 + 0.03, 0.98, 0.32], [s * 0.62 + 0.06, 1.42, 0.2], [s * 0.45 + BRO[2].x, BRO[2].y, BRO[2].z + 0.1], ...cima].map(v3)); const me = new THREE.Mesh(cimaSfumata(rastremato(cur, u => mix(0.034, 0.115, ss(0.02, 0.34, u))), 0.62, 0.94), matCima[i]); me.renderOrder = 4; grappolo.add(me);
    tratti.forEach(([a]) => { if (a.distanceTo(N) < 1e-6) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.045, 16, 12), matVasi[i]); b.position.copy(a); grappolo.add(b); } }); });

  // punto da indicare per «Alveoli»: la superficie di una sacca, in basso a sinistra, il più lontano possibile dai capillari
  const PUNTO_ALV = (() => { let best = [-1, null]; for (let i = 0; i < 400; i++) { const e = new THREE.Vector3((VERT ? -0.48 : -0.75) + 0.55 * hash(i), (VERT ? -0.45 : -0.75) + 0.6 * hash(i + 0.5), VERT ? 1.0 : 0.75).normalize(), p = e.multiplyScalar(pelleSacche(e)); let m = 9;
    for (const [a, b] of tratti) m = Math.min(m, p.distanceTo(a), p.distanceTo(b)); if (m > best[0]) best = [m, p.toArray()]; } return best[1]; })();

  [matBro, matCap, ...matVasi].forEach(m => { m.transparent = false; m.depthWrite = true; }); [matRamo, ...matCima].forEach(m => { m.transparent = true; m.depthWrite = true; });
  // punto da indicare per «Capillari»: un tratto sottile della rete, davanti e a destra, lontano dai vasi grandi
  const PUNTO_CAP = tratti.reduce((b, [a, c]) => { const m = a.clone().add(c).multiplyScalar(0.5), q = m.distanceTo(new THREE.Vector3(0.72, -0.30, 0.95)); return q < b[0] ? [q, m.toArray()] : b; }, [9, null])[1];

  /* ============================================================ un alveolo aperto: la metà dietro il piano z = 0, con il suo capillare */
  const US = UG * rS * 0.9, sezione = new THREE.Group(); dentro.add(sezione);
  grappolo.updateMatrixWorld(true); { const p = DAV.clone(); grappolo.localToWorld(p); sezione.position.copy(p); } sezione.scale.setScalar(US); sezione.rotation.y = AZ * Math.PI / 180;
  const RI = 1.0, RE = 1.055, GAP = 0.34;                          // parete sottile; in alto l'apertura verso il condotto (mezzo angolo)
  const matPar = std(0xf0a39c, { roughness: 0.5 }), matTag = std(0xffd0c6, { roughness: 0.8 }), matCapP = std(0xd98a86, { roughness: 0.5 }), matInt = std(0xc78d92, { roughness: 0.8 }), matDie = std(0x8d4450, { roughness: 0.9 });
  const SEZ = [matPar, matTag, matCapP, matInt, matDie], mettiS = (g, m, z = 0, o = 3) => { const me = new THREE.Mesh(g, m); me.position.z = z; me.renderOrder = o; sezione.add(me); return me; };
  mettiS(new THREE.SphereGeometry(RI, 72, 48, Math.PI, Math.PI, GAP, Math.PI - GAP), matPar); mettiS(new THREE.SphereGeometry(RE, 72, 48, Math.PI, Math.PI, GAP, Math.PI - GAP), matDie);
  mettiS(new THREE.RingGeometry(RI, RE, 96, 1, Math.PI / 2 + GAP, 2 * Math.PI - 2 * GAP), matTag, 0.012);
  // condotto in alto: mezzo tubo che si apre verso il bronchiolo
  const nastro = (bordo, n, dietro) => { const pos = [], idx = []; for (let i = 0; i <= n; i++) { const [a, b] = bordo(i / n); pos.push(...a, ...b); if (i < n) { const k = 2 * i; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g; };
  function mezzoTubo(centro, raggio, n, seg = 24) { const pos = [], idx = []; for (let i = 0; i <= n; i++) { const u = i / n, [c, nn] = centro(u), r = raggio(u); for (let j = 0; j <= seg; j++) { const a = Math.PI * j / seg; pos.push(c[0] + nn[0] * r * Math.cos(a), c[1] + nn[1] * r * Math.cos(a), -r * Math.sin(a)); if (i < n && j < seg) { const k = i * (seg + 1) + j; idx.push(k, k + 1, k + seg + 1, k + 1, k + seg + 2, k + seg + 1); } } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g; }
  const rC = RI * Math.sin(GAP), yC = RI * Math.cos(GAP), condC = u => [[0, yC + 1.3 * u], [1, 0]], condR = u => rC + 0.10 * u * u;
  mettiS(mezzoTubo(condC, condR, 20), matPar); for (const s of [-1, 1]) mettiS(nastro(u => { const r = condR(u), y = yC + 1.3 * u; return [[s * r, y, 0], [s * (r + 0.055), y, 0]]; }, 20), matTag, 0.002);
  // capillare: passa sotto l'alveolo e ne segue la parete; u 0 = arriva da sinistra, 1 = riparte a destra
  const RC = RE + 0.315, rCI = 0.27, rCE = 0.315, META = 55 * Math.PI / 180, CODA = 3.8, ARCO = 2 * RC * META, LCAP = ARCO + 2 * CODA;
  // linea centrale senza spigoli: arco a contatto, poi la direzione torna piano verso l'orizzontale; lato sinistro speculare
  const PASSI = 600, LATO = []; { let x = 0, y = -RC; for (let i = 0; i <= PASSI; i++) { LATO.push([x, y]); const s = (i + 0.5) / PASSI * LCAP / 2, a = s < ARCO / 2 ? s / RC : mix(META, 0.16, liscia(0, 1.7, s - ARCO / 2)), d = LCAP / 2 / PASSI; x += Math.cos(a) * d; y += Math.sin(a) * d; } }
  function capC(u) { const w = clamp(Math.abs(u - 0.5) * 2) * PASSI, i = Math.min(PASSI - 1, Math.floor(w)), f = w - i, a = LATO[i], b = LATO[i + 1]; return [[(u < 0.5 ? -1 : 1) * mix(a[0], b[0], f), mix(a[1], b[1], f)], null]; }
  const capN = u => { const [p] = capC(Math.max(0, u - 0.004)), [r] = capC(Math.min(1, u + 0.004)), [c] = capC(u), l = Math.hypot(r[0] - p[0], r[1] - p[1]); return [c, [-(r[1] - p[1]) / l, (r[0] - p[0]) / l]]; };
  mettiS(mezzoTubo(capN, () => rCI, 140), matInt, 0, 3); mettiS(mezzoTubo(capN, () => rCE, 140), matCapP, 0, 2);
  for (const s of [-1, 1]) mettiS(nastro(u => { const [c, n] = capN(u); return [[c[0] + s * n[0] * rCI, c[1] + s * n[1] * rCI, 0], [c[0] + s * n[0] * rCE, c[1] + s * n[1] * rCE, 0]]; }, 140), matTag, 0.003, 4);
  // globuli rossi: dischi più sottili al centro, in fila dentro il capillare
  const disco = new THREE.SphereGeometry(1, 32, 20); { const p = disco.attributes.position; for (let i = 0; i < p.count; i++) { const r = Math.hypot(p.getX(i), p.getZ(i)); p.setY(i, p.getY(i) * (0.24 + 0.34 * r * r)); } disco.computeVertexNormals(); disco.userData.globulo = true; }
  const N_GR = 22, matGR = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4, transparent: true }), gr = new THREE.InstancedMesh(disco, matGR, N_GR); gr.frustumCulled = false; gr.renderOrder = 5; sezione.add(gr); const fGR = K.sfuma(gr);
  const CUPO = new THREE.Color(K.SANGUE.cupo), VIVO = new THREE.Color(K.SANGUE.vivo);   // mai blu: il blu resta solo ai vasi, per convenzione
  for (let i = 0; i < N_GR; i++) gr.setColorAt(i, CUPO);
  const uS = s => (CODA + s) / LCAP, VEL = 0.372 / LCAP, uGR = (i, t) => ((i / N_GR + VEL * t) % 1);
  const poseGR = (i, t) => { const u = uGR(i, t), [c, n] = capN(u), w = 0.03 * Math.sin(t * 1.7 + i * 2.1); _v.set(c[0] + n[0] * w, c[1] + n[1] * w, -0.05);
      _e.set(0.95 + 0.18 * Math.sin(t * 0.9 + i), 0, Math.atan2(n[1], n[0]) - Math.PI / 2 + 0.22 * Math.sin(t * 1.1 + i * 1.9)); _q.setFromEuler(_e); _s.setScalar(0.205); return _m.compose(_v, _q, _s); };
  function aggiornaGR(t) { for (let i = 0; i < N_GR; i++) { const u = uGR(i, t); gr.setMatrixAt(i, poseGR(i, t)); fGR(i, clamp(u / 0.03) * clamp((1 - u) / 0.03));
      const A = ARRIVI.get(i + ':' + Math.round(i / N_GR + VEL * t - u)); gr.setColorAt(i, _c.copy(CUPO).lerp(VIVO, A ? A.reduce((s, x) => s + ss(x - 0.25, x + 0.45, t), 0) / Math.max(2, A.length) : 0)); } fGR.fine(); gr.instanceMatrix.needsUpdate = true; gr.instanceColor.needsUpdate = true; }
  // molecole: ossigeno (due sfere azzurre) dall'alveolo al globulo; anidride carbonica (tre sfere gialle) dal sangue all'alveolo
  function molecole(n, colori, raggi, posti) { const m = colori.map(c => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.35, roughness: 0.35, transparent: true }));
    const im = colori.map((c, k) => { const x = new THREE.InstancedMesh(new THREE.SphereGeometry(raggi[k], 16, 12), m[k], n * posti[k].length); x.frustumCulled = false; x.renderOrder = 8; sezione.add(x); return x; }), ff = im.map(x => K.sfuma(x));
    return { m, metti(i, p, ang, al, dir) { const D = dir || [Math.cos(ang), Math.sin(ang), 0]; im.forEach((x, k) => posti[k].forEach((d, j) => { _v.set(p[0] + d * D[0], p[1] + d * D[1], p[2] + d * D[2]); _m.compose(_v, _q.identity(), _s.setScalar(1)); ff[k](i * posti[k].length + j, al); x.setMatrixAt(i * posti[k].length + j, _m); })); }, fine() { ff.forEach(f => f.fine()); im.forEach(x => { x.instanceMatrix.needsUpdate = true; }); } }; }
  const N_O = 132, N_C = 34, O2 = molecole(N_O, [0x6fdcff], [0.046], [[-0.036, 0.036]]), CO2 = molecole(N_C, [0xFCEB0C, 0xb9a200], [0.040, 0.046], [[-0.062, 0.062], [0]]);
  const inArco = h => mix(uS(ARCO / 2 - 0.85), uS(ARCO / 2 + 0.85), h);                          // tratto del capillare a contatto con l'alveolo
  const T_OSS = TP(5, 'ossigeno', 0.1) - 0.3, T_CO2 = TP(6, 'anidride', 0.05) - 0.4;
  const T_O = 18, K0 = 6.4 / T_O, T_PASSA = 15.4, T_C = T_PASSA + 5.4, NATA = T_CO2 - 13.2;   // anidride carbonica: T_PASSA secondi nel sangue, poi attraversa la parete
  /* ogni molecola ha il suo posto sul globulo, appoggiata sulla faccia che si vede: niente sfere che affondano (giro 6).
     Calcolato una volta per tutto il video, in ordine di arrivo: il globulo più vicino, preferendo chi ne ha meno */
  /* sei posti sul globulo, in tre file da due davanti al disco: (lungo il vaso, verso l'alveolo) */
  const POSTI_GR = [[-0.088, 0], [0.088, 0], [-0.088, 0.098], [0.088, 0.098], [-0.088, -0.098], [0.088, -0.098]], ALT = 0.17, SALITE = new Map(), ARRIVI = new Map();
  const DAVANTI = 0.11;   // sul taglio la parete è piena: chi la attraversa passa davanti, mai dentro (giro 7)
  const _w = new THREE.Vector3(), _w2 = new THREE.Vector3();
  const posO = (i, t, prova) => { const h0 = t / T_O + hash(i * 2.3), ph = h0 % 1, giro = Math.floor(h0), h = hash(i * 7.7 + giro * 3.1), u1 = inArco(h), [c] = capN(u1), x0 = (hash(i * 3.9 + giro) - 0.5) * 0.24, tr = t - ph * T_O, l = Math.hypot(...c);
    const a = ss(0, 0.52 * K0, ph), ax = ss(0.36, 1, a), b = ss(0.50 * K0, 0.66 * K0, ph), mx = c[0] / l * 0.93, my = c[1] / l * 0.93;
    let p = [mix(x0, mx, ax) + 0.03 * Math.sin(t * 2 + i) * (1 - b), mix(1.75, my, a) + 0.05 * Math.cos(t * 1.7 + i) * (1 - b), mix(-0.06 - 0.12 * hash(i * 1.1) * (1 - a), DAVANTI, ss(0.72, 0.97, a))];   // nel condotto scende dritta, poi si allarga: mai contro la parete
    const sal = prova || SALITE.get(i + ':' + giro), ang = h * 6 + t * 0.6; let dir = [Math.cos(ang), Math.sin(ang), 0];
    if (b > 0 && sal) { const [cg, ng] = capN(uGR(sal.j, t)), [sx, sy] = sal.posto, w = 0.03 * Math.sin(t * 1.7 + sal.j * 2.1) + sy; _w.set(cg[0] + ng[0] * w + ng[1] * sx, cg[1] + ng[1] * w - ng[0] * sx, ALT); _w2.set(ng[1], -ng[0], 0);
      p = [mix(p[0], _w.x, b), mix(p[1], _w.y, b), mix(p[2], _w.z, b) + 0.10 * Math.sin(Math.PI * b)]; dir = [mix(dir[0], _w2.x, b), mix(dir[1], _w2.y, b), _w2.z * b]; const l2 = Math.hypot(...dir) || 1; dir = dir.map(q => q / l2); const r = Math.hypot(p[0], p[1]); p[2] = mix(p[2], Math.max(p[2], 0.07), 1 - ss(1.17, 1.24, r)); }
    const uG = sal ? uGR(sal.j, t) : 0, al = !sal ? 0 : b < 0.5 ? 1 : uG < uS(0) ? 0 : clamp((1 - uG) / 0.03);   // quando il globulo esce a destra la molecola esce con lui: non rientra a sinistra (giro 7)
    return { p, ph, h, dir, entra: !!sal, al }; };
  /* anidride carbonica: viaggia negli spazi fra un globulo e l'altro, due per spazio su corsie diverse, messa per il lungo; così
     non sta mai sopra l'ossigeno dei globuli (giro 8). Ogni spazio ha il suo punto di passaggio, sparso lungo l'arco */
  const GS = N_C / 2, PER = GS / (N_GR * VEL);
  const posC = (i, t) => { const g0 = i >> 1, lato = i % 2, tau = (uS(ARCO / 2 - 0.3) - (g0 + 0.5) / N_GR) / VEL, n = Math.floor((t - tau + T_PASSA + 0.4) / PER), g = g0 - GS * n, h = (((g * 0.618034) % 1 + 1) % 1) * 0.70 + (lato ? 0 : 0.28), uA = inArco(h * 0.8), tq = (uA - (g + 0.5) / N_GR) / VEL, q = t - tq, u = uA + VEL * Math.min(0, q), cor = (lato ? 1 : -1) * 0.118, [c, no] = capN(Math.max(0.002, q > 0 ? uA + VEL * Math.min(q, 1.15) : u)), k = c, r = Math.hypot(...k);   // salendo verso la parete continua a viaggiare con i globuli: resta nel suo spazio
    const b = ss(0, 1, q), s = ss(0.9, 4.4, q), sx = ss(0, 0.60, s), x1 = (hash(g * 9.1 + lato * 5.3) - 0.5) * 0.24, yF = t - q + 2.9 > T_ELIM ? 1.85 : 0.35;
    return { ph: clamp((q + T_PASSA) / T_C), q, h, ang: Math.atan2(no[1], no[0]) + (lato ? 0.5 : -0.5) * Math.max(0, q) * b, al: clamp((u - 0.002) / 0.02), nasce: tq - T_PASSA, p: [mix(mix(c[0] + no[0] * cor, k[0] / r * 0.86, b), x1, sx) + 0.03 * Math.sin(t * 1.9 + i) * b, mix(mix(c[1] + no[1] * cor, k[1] / r * 0.86, b), yF, s), mix(0.16, -0.10 - 0.08 * hash(i), ss(0.03, 0.35, s))] }; };
  const corpiO = q => [-0.036, 0.036].map(d => [q.p[0] + d * q.dir[0], q.p[1] + d * q.dir[1], 0.046]), corpiC = q => [-0.062, 0, 0.062].map(d => [q.p[0] + d * Math.cos(q.ang), q.p[1] + d * Math.sin(q.ang), d ? 0.040 : 0.046]), spazio = (A, B) => { let m = 9; for (const a of A) for (const b of B) m = Math.min(m, Math.hypot(a[0] - b[0], a[1] - b[1]) - a[2] - b[2]); return m; };
  /* ogni ossigeno sceglie globulo e posto in ordine di arrivo: si scarta chi, da quando è vicino alla parete in poi, si disegnerebbe
     sopra un'altra molecola (giro 8) */
  { const ev = [], PAS = 0.06; for (let i = 0; i < N_O; i++) for (let g = Math.floor((T_OSS - 26) / T_O); g <= Math.ceil((F(7, 0) + 2) / T_O) + 1; g++) { const tr = (g - hash(i * 2.3)) * T_O; if (verso(Math.max(0.1, tr + 0.3)) >= 0 && verso(Math.max(0.1, tr + 1.3)) >= 0) ev.push({ i, g, tr, tA: tr + 0.60 * K0 * T_O, u1: inArco(hash(i * 7.7 + g * 3.1)) }); } ev.sort((a, b) => a.tA - b.tA);
    const carico = new Map(), passo = 1 / N_GR, presi = new Map(), CC = new Map(), co2 = k => { if (!CC.has(k)) { const t = k * PAS, l = []; for (let i = 0; i < N_C; i++) { const q = posC(i, t); if (q.nasce > NATA && q.al > 0 && q.ph < 1) l.push(corpiC(q)); } CC.set(k, l); } return CC.get(k); };
    for (const e of ev) { const cand = []; for (let j = 0; j < N_GR; j++) { const x = ((uGR(j, e.tA) % 1) + 1) % 1, k = j + ':' + Math.round(j / N_GR + VEL * e.tA - x), c = carico.get(k) || []; const costo = Math.abs(x - e.u1) / passo + 0.45 * c.length; if (c.length < POSTI_GR.length && costo < 3) POSTI_GR.forEach((_, z) => { if (!c.includes(z)) cand.push([costo + 0.01 * ((z + e.i) % 6), j, k, z]); }); }
      cand.sort((a, b) => a[0] - b[0]); const k0 = Math.ceil((e.tr + 0.40 * K0 * T_O) / PAS), k1 = Math.floor((e.tr + 0.70 * K0 * T_O) / PAS); let scelto = null, via = null;
      for (const [, j, k, z] of cand.slice(0, 40)) { const sal = { j, posto: POSTI_GR[z] }; via = []; let ok = true; for (let y = k0; y <= k1 && ok; y++) { const A = corpiO(posO(e.i, y * PAS, sal)); via.push([y, A]); for (const B of co2(y)) if (spazio(A, B) < 0.004) { ok = false; break; } if (ok) for (const B of presi.get(y) || []) if (spazio(A, B) < 0.002) { ok = false; break; } } for (let y = k1 + 1; y <= k1 + 88 && ok; y++) { const A = corpiO(posO(e.i, Math.min(y * PAS, e.tr + T_O - 0.1), sal)); for (const B of co2(y)) if (spazio(A, B) < 0.004) { ok = false; break; } } if (ok) { scelto = [j, k, z]; break; } }
      if (!scelto) continue; const [j, k, z] = scelto; if (!carico.has(k)) carico.set(k, []); carico.get(k).push(z); const sal = { j, posto: POSTI_GR[z] }; SALITE.set(e.i + ':' + e.g, sal); if (!ARRIVI.has(k)) ARRIVI.set(k, []); ARRIVI.get(k).push(e.tr + 0.64 * K0 * T_O); for (const [y, A] of via) { if (!presi.has(y)) presi.set(y, []); presi.get(y).push(A); }
      for (let y = k1 + 1; y <= k1 + 112; y++) { if (!presi.has(y)) presi.set(y, []); presi.get(y).push(corpiO(posO(e.i, Math.min(y * PAS, e.tr + T_O - 0.1), sal))); } }
    window.__carico = [...carico].map(([k, c]) => [k, c.length]); window.__ev = [ev.length, SALITE.size]; }
  /* controllo: nessuna molecola visibile tocca la parete del condotto (giro 6); raggio della coppia o della terna compreso */
  const contro = t => { const E = []; const prova = (q, ing, nome, ir = ing) => { const [x, y, z] = q.p; if (y > yC && y < yC + 1.3 && Math.hypot(x, Math.min(0, z)) + ing > condR((y - yC) / 1.3)) E.push({ tipo: 'molecole', dettagli: nome + ' nella parete del condotto a y ' + y.toFixed(2) }); const r = Math.hypot(x, y); if (y < 0.9 && r > RI - ir && r < RE + 0.045 + ir && z < 0.062) E.push({ tipo: 'molecole', dettagli: nome + ' tagliata dalla parete dell’alveolo, raggio ' + r.toFixed(2) + ' z ' + z.toFixed(2) }); };
    for (let i = 0; i < N_O; i++) { const q = posO(i, t); if (q.entra && q.al > 0) { prova(q, 0.085, 'ossigeno', 0.046 + 0.036 * Math.abs(q.dir[0] * q.p[0] + q.dir[1] * q.p[1]) / Math.hypot(q.p[0], q.p[1])); if (q.p[0] < -2.2 && q.ph > 0.2) E.push({ tipo: 'molecole', dettagli: 'ossigeno sul sangue che arriva' }); } } for (let i = 0; i < N_C; i++) { const q = posC(i, t); if (q.nasce > NATA && q.al > 0) prova(q, 0.105, 'anidride carbonica'); }
    /* due molecole disegnate una sull'altra, dalla parete al globulo (giro 8) */
    const V = []; for (let i = 0; i < N_O; i++) { const q = posO(i, t); if (q.entra && q.al > 0.5 && q.ph > 0.40 * K0) V.push(['ossigeno', corpiO(q)]); } for (let i = 0; i < N_C; i++) { const q = posC(i, t); if (q.nasce > NATA && q.al > 0.5 && q.q < 1.2) V.push(['anidride carbonica', corpiC(q)]); } for (let a = 0; a < V.length; a++) for (let b = a + 1; b < V.length; b++) { const m = spazio(V[a][1], V[b][1]); if (m < -0.012) E.push({ tipo: 'molecole', dettagli: V[a][0] + ' sopra ' + V[b][0] + ' di ' + (-m).toFixed(3) + ' a ' + V[a][1][0].slice(0, 2).map(x => x.toFixed(2)) }); } /* anidride carbonica sopra un globulo mentre risale (giro 9): distanza dai globuli vicini lungo il capillare */
    for (let i = 0; i < N_C; i++) { const q = posC(i, t); if (!(q.nasce > NATA && q.al > 0.5 && q.q < 1.3)) continue; for (let j = 0; j < N_GR; j++) { const [c, n] = capN(uGR(j, t)), dx = q.p[0] - c[0], dy = q.p[1] - c[1], a = dx * n[1] - dy * n[0], b = dx * n[0] + dy * n[1]; if ((a / 0.17) ** 2 + (b / 0.15) ** 2 < 0.75) E.push({ tipo: 'molecole', dettagli: 'anidride carbonica sopra un globulo a ' + q.q.toFixed(2) + ' s dalla risalita' }); } } return E; };
  // la molecola (o il globulo) che all'istante t ha la fase più vicina a quella chiesta
  const scegli = (n, f) => { let b = [9, 0]; for (let i = 0; i < n; i++) { const d = Math.abs(f(i)); if (d < b[0]) b = [d, i]; } return b[1]; };
  function aggiornaMolecole(t, R) {
    for (let i = 0; i < N_O; i++) { const { p, ph, dir, al } = posO(i, t); O2.metti(i, p, 0, al * clamp(ph / 0.02) * clamp((1 - ph) / 0.02), dir); } O2.fine();
    for (let i = 0; i < N_C; i++) { const { p, ph, ang, nasce, al } = posC(i, t); CO2.metti(i, p, ang, (nasce > NATA ? al : 0) * clamp((1 - ph) / 0.03)); }
    CO2.fine();
  }

  /* ============================================================ telecamera */
  const C = FINE.toArray(), CS = sezione.position.toArray(), PT = RAMO.punti, pt = u => PT[Math.round(u * (PT.length - 1))].toArray();
  const M_GR = F(3, 0.86), M_SEZ = F(5, 0.02), M_ESCI = F(7, -0.30);
  const CAM = K.riempi([
    { t: 0, c: [0, 0.96, 0.05], az: -38, el: 6, d: 4.2, dv: 0.84 },
    { t: F(1, 0.55), c: [0, 1.12, 0.06], az: -16, el: 5, d: 2.9 },
    { t: F(2, 0.04), c: [VERT ? 0 : -0.045, VERT ? 1.115 : 1.17, 0.10], az: -6, el: 3, d: 1.12, dv: 1.12 },
    { t: F(2, 0.9), az: VERT ? 4 : 14, el: VERT ? 3 : 2, d: VERT ? 1.12 : 1.02, facilita: 'lineare' },
    { t: F(3, 0.10), c: [VERT ? 0 : -0.025, 1.375, 0.10], az: 20, el: 4, d: 0.55, dv: 1.0 },
    { t: F(3, 0.44), c: pt(0.42), az: 6, el: 4, d: 0.42 },
    { t: F(3, 0.72), c: pt(0.88), az: -12, el: 4, d: 0.20 },
    { t: M_GR + 0.6, c: [C[0], C[1] - (VERT ? 0.0008 : -0.0004), C[2]], az: AZ - 10, el: 4, d: VERT ? 0.0305 : 0.0255, dv: 1.12 },
    { t: F(4, 0.9), az: AZ + 16, el: 8, d: VERT ? 0.0290 : 0.0240, facilita: 'lineare' },
    { t: M_SEZ + 1.1, c: [CS[0], CS[1] - (VERT ? 0.60 : 0.42) * US, CS[2]], az: AZ, el: 0, d: 0.0126, dv: 1.16 },
    { t: F(6, 0.02), az: AZ + 7, el: 3, d: 0.0122, facilita: 'lineare' },
    { t: M_ESCI, az: AZ - 7, el: 2, d: 0.0124, facilita: 'lineare' },
    { t: F(7, 0.10), c: [VERT ? 0 : -0.045, VERT ? 1.115 : 1.17, 0.10], az: -18, el: 3, d: 1.08, dv: 1.12 },
    { t: F(7, 0.95), az: 4, el: 3, d: 1.10, facilita: 'lineare' },
    { t: F(8, 0.14), c: [0, VERT ? 1.31 : 1.37, 0.07], az: 12, el: 4, d: 1.84, dv: 0.94 },
    { t: F(8, 0.96), az: -8, el: 4, d: 1.80, facilita: 'lineare' },
    { t: F(9, 0.14), c: VERT ? [0, 1.20, 0.06] : [0.30, 1.35, 0.06], az: 14, el: 3, d: 2.25, dv: 1.0 },
    { t: F(9, 0.97), az: -30, el: 3, d: 2.05, facilita: 'lineare' },
    { t: F(10, 0.35), c: [0, VERT ? 1.05 : 1.2, 0.05], az: 10, el: 4, d: 3.0, dv: 1.0 },
    { t: TOTAL, az: 52, el: 5, d: 3.3, facilita: 'lineare' }]);

  /* ============================================================ schede */
  const conR = a => t => respira(v3(a), resp(t)), locG = a => ({ punto: v3(a), gruppo: grappolo }), locS = a => ({ punto: v3(a), gruppo: sezione });
  const capP = u => { const [c] = capN(u); return [c[0], c[1], 0.05]; }, cc = P.cuore;
  const I_G = TP(5, 'globuli', 0.8) - 0.2, M_O = scegli(N_O, i => { const q = posO(i, T_OSS + 0.6); return q.ph - 0.10 + (q.entra ? 0 : 5); }), M_C = (() => { let b = [-9, 0]; for (let i = 0; i < N_C; i++) { const q = posC(i, T_CO2 + 0.6); if (q.q < -2.6 || q.q > -0.9 || q.nasce < NATA) continue; let m = 9; for (let k = 0; k <= 16; k++) { const t = T_CO2 + 0.6 + k * 0.24, a = posC(i, t).p; for (let j = 0; j < N_O; j++) { const o = posO(j, t); if (o.entra) m = Math.min(m, Math.hypot(a[0] - o.p[0], a[1] - o.p[1])); } } m = Math.min(m, 0.15) - 0.2 * posC(i, T_CO2 + 4.4).p[0]; if (m > b[0]) b = [m, i]; } return b[1]; })(), M_G = scegli(N_GR, j => uGR(j, I_G) - uS(ARCO / 2 + (VERT ? 0.55 : 0.75)));
  const SCHEDE = [
    { id: 'diaframma', titolo: 'Diaframma', sotto: 'si contrae e scende', punto: conR([0.075, 1.15, 0.17]), verso: { dx: 430, dy: 90 }, fissaV: [850, 1245], inizio: T_CONTRAE - 0.1, fine: T_X },
    { id: 'trachea', titolo: 'Trachea', punto: () => v3(pt(0.16)), verso: { dx: 330, dy: -60 }, versoV: { dx: 230, dy: -170 }, inizio: TP(3, 'trachea', 0.25) - 0.25, fine: TP(3, 'percorre', 0.6) + 0.15 },
    { id: 'bronchi', titolo: 'Bronchi', punto: conR(pt(0.52)), verso: { dx: -360, dy: -130 }, fissaV: [180, 380], inizio: TP(3, 'bronchi', 0.45) - 0.25, fine: TP(3, 'percorre', 0.6) + 1.35 },
    Object.assign({ id: 'alveoli', titolo: 'Alveoli', sotto: 'piccole sacche d’aria', verso: { dx: -430, dy: 60 }, fissaV: [235, 1235], inizio: M_GR + 0.5, fine: F(5, -0.06) }, locG(PUNTO_ALV)),
    Object.assign({ id: 'capillari', titolo: 'Capillari', sotto: 'vasi sottilissimi', verso: { dx: 430, dy: 40 }, fissaV: [880, 1235], inizio: TP(4, 'capillari', 0.6) - 0.15, fine: F(5, -0.06) }, locG(PUNTO_CAP)),
    { id: 'ossigeno', titolo: 'Ossigeno', sotto: 'dall’alveolo al sangue', colore: '#6fdcff', gruppo: sezione, punto: t => v3(posO(M_O, t).p), fissa: [330, 690], fissaV: [300, 1232], inizio: T_OSS + 1.2, fine: I_G + 0.1 },
    { id: 'globuli', titolo: 'Globuli rossi', sotto: 'trasportano l’ossigeno', gruppo: sezione, punto: t => v3(capP(uGR(M_G, t))), fissa: [1600, 690], fissaV: [770, 1232], inizio: I_G, fine: F(6, VERT ? -0.25 : -0.02) },
    { id: 'co2', titolo: 'Anidride carbonica', sotto: 'dal sangue all’alveolo', gruppo: sezione, punto: t => v3(posC(M_C, t).p), fissa: [330, 690], fissaV: [300, 1232], inizio: T_CO2 + 0.6, fine: Math.min(T_CO2 + 0.6 + 3.9, M_ESCI - 0.55) },
    { id: 'rilassa', titolo: 'Il diaframma si rilassa', sotto: 'risale e l’aria esce', punto: conR([0.095, 1.15, 0.155]), verso: { dx: 410, dy: 90 }, fissaV: [800, 1245], inizio: T_RIL, fine: F(7, 0.95) },
    { id: 'espirata', anello: 20, titolo: 'In giallo', sotto: 'l’anidride carbonica', punto: t => pallina(GIALLA[1], GIALLA[2], resp(t)).p, verso: { dx: -360, dy: -60 }, fissaV: [250, 430], inizio: T_RIL + 1.0, fine: F(7, 0.80) },
    { id: 'muscoli', titolo: 'Muscoli', sotto: 'diaframma e altri', punto: conR(VERT ? [-0.07, 1.158, 0.17] : [-0.06, 1.13, 0.17]), verso: { dx: -470, dy: 150 }, fissaV: [185, 1235], inizio: TP(8, 'muscoli', 0.35) - 0.15, fine: F(8, 0.99) },
    { id: 'polmoni', titolo: 'Polmoni', punto: conR([-0.08, 1.24, 0.12]), verso: { dx: -430, dy: -40 }, versoV: { dx: -250, dy: 30 }, inizio: TP(8, 'polmoni', 0.5) - 0.15, fine: F(8, 0.99) },
    { id: 'cuore', titolo: 'Cuore', punto: t => v3([cc[0] + 0.03, cc[1] - 0.013 * resp(t), cc[2] + 0.03]), verso: { dx: 430, dy: 50 }, versoV: { dx: 270, dy: 110 }, inizio: TP(8, 'cuore', 0.65) - 0.15, fine: F(8, 0.99) },
    { id: 'cervello', titolo: 'Cervello', sotto: 'regola il ritmo', punto: v3([0.0, 1.486, 0.062]), verso: { dx: 400, dy: 10 }, versoV: { dx: 290, dy: 30 }, inizio: TP(8, 'cervello', 0.8) - 0.15, fine: F(8, 0.99) }
  ];
  const T_FINE = F(10, 0.62);
  const SCENE = [{ nome: 'Ogni respiro', inizio: 0 }, { nome: 'Il diaframma scende, l’aria entra', inizio: F(2, -0.03) }, { nome: 'Il viaggio dell’aria', inizio: T_X },
    { nome: 'Gli alveoli', inizio: F(4, -0.04) }, { nome: 'L’ossigeno passa nel sangue', inizio: F(5) }, { nome: 'Il viaggio dell’anidride carbonica', inizio: F(6, -0.02) },
    { nome: 'L’espirazione', inizio: F(7, -0.15) }, { nome: 'Un lavoro di squadra', inizio: F(8, -0.03) }, { nome: 'Quando chiamare il 112', inizio: F(9, -0.02) }, { nome: 'Ogni respiro conta', inizio: F(10, -0.02) }];

  /* dissolvenze: diaframma, grappolo di alveoli e alveolo aperto si fondono come immagini intere (miscele, in comune.js) */
  K.miscele.push({ mostra: a => { PARTI.diaframma.visible = a; }, o: () => vD }, { mostra: a => { grappolo.visible = a; }, o: () => vGr }, { mostra: a => { sezione.visible = a; }, o: () => vSe });
  [...SEZ, matGR, ...O2.m, ...CO2.m].forEach(m => { m.opacity = 1; m.depthWrite = true; });

  /* ============================================================ un fotogramma */
  function aggiorna(t, s2) {
    const R = resp(t); uResp.value = R; const d = K.telecamera(CAM, t);
    const dn = d / (VERT ? 1.15 : 1), macro = 1 - ss(0.045, 0.17, dn);        // 1 quando si è fra gli alveoli
    const torace = ss(F(1, 0.75), F(2, 0.05), t) * (1 - ss(F(7, 0.95), F(8, 0.1), t)), lon = 1 - macro;
    const fuori = 1 - ss(F(3, 0.1), F(3, 0.36), t) * (1 - ss(F(7, -0.01), F(7, 0.10), t));
    aPelle.value = clamp(mix(1, 0.42, torace) * fuori); PARTI.pelle.visible = aPelle.value > 0.01;
    opacita('costole', clamp(mix(0.72, 0.30, torace) * fuori * ss(0.3, 0.8, dn))); opacita('colonna', clamp(mix(0.85, 0.5, torace) * lon));
    K.stile.lon = lon;
    for (const n of LOBI) opacita(n, clamp(mix(0.16, mix(0.9, 0.85, torace), fuori) * lon)); opacita('trachea', lon * (fuori < 1 ? mix(0.38, 1, fuori) : mix(0.9, 0.55, torace))); opacita('laringe', lon * 0.9);
    { const m = PARTI.diaframma, a = lon * (t < M_GR + 1 ? 1 - ss(F(3, 0.44), F(3, 0.50), t) : ss(F(7, -0.02), F(7, 0.10), t)); if (t < M_GR + 1) { vD = a; m.userData.a = null; } else { opacita('diaframma', lon); vD = lon > 0.004 ? 1 : 0; } } accDia.value = Math.max(fin(t, F(2, 0), T_X, 0.5, 0.5) * (0.35 + 0.65 * clamp(verso(t) * 14)), 0.5 * fin(t, F(7, 0.1), F(7, 0.95)), fin(t, TP(8, 'muscoli', 0.35), F(8, 1)));
    accPol.value = fin(t, TP(8, 'polmoni', 0.5), F(8, 1)) * 0.9; accCuo.value = fin(t, TP(8, 'cuore', 0.65), F(8, 1)); accCer.value = fin(t, TP(8, 'cervello', 0.8), F(8, 1));
    const vC = lon * mix(1, 0.34, torace * (1 - 0)) * mix(0.25, 1, fuori); for (const n of CUORE) opacita(n, clamp(vC));
    const ph = (t * 72 / 60) % 1, batt = 0.045 * Math.exp(-Math.pow((ph - 0.3) / 0.1, 2)); for (const n of CUORE) { const m = PARTI[n]; if (m) { m.scale.setScalar(1 - batt); m.position.copy(v3(cc)).multiplyScalar(batt); } }
    opacita('cervello', lon * fuori * fin(t, TP(8, 'cervello', 0.8) - 0.3, F(8, 1) + 0.3, 0.6, 0.5));   // si vede solo quando se ne parla
    for (const n of VASI) opacita(n, clamp(lon * mix(0.55, 0.3, torace) * fuori));
    const vAria = lon * ss(F(1, 0.85), F(2, 0.15), t) * (1 - 0.6 * ss(F(7, 0.95), F(8, 0.2), t)) * (1 - ss(F(10, 0.3), F(10, 0.8), t));
    const T_VIA = F(7, 0.80), vSf = 1 - ss(T_VIA, T_VIA + 0.6, t) * (1 - ss(F(8, 0.04), F(8, 0.20), t));   // a fine espirazione l'aria svanisce tutta insieme, poi torna quella nuova
    aggiornaAria(R, vAria * vSf, clamp(d * 0.0042, 0.0006, 0.0034), t > M_ESCI && t < T_VIA + 0.65 ? 1 : 0);
    // frecce: in giù e in fuori mentre si inspira, in su mentre si espira
    const v2 = fin(t, T_CONTRAE + 0.3, T_ENTRA + 0.5, 0.4, 0.5), v7 = fin(t, T_RIL + 0.2, F(7, 0.8), 0.4, 0.5), vl = fin(t, TP(2, 'torace', 0.45), T_ENTRA + 0.5, 0.4, 0.5);
    fDia.forEach((f, i) => { const p = respira(PD[i].clone(), R), giu = t < F(4); if (giu) f(p, GIU, 0.050, v2); else f(p.add(_v.set(0, -0.055, 0)), SU, 0.050, v7); });
    fLat.forEach((f, i) => f(respira(PL[i].clone(), R), i ? DX : SX, 0.035, vl));
    // dentro: grappolo, poi alveolo aperto
    const esce = ss(M_ESCI - 0.30, M_ESCI + 0.25, t), vS = ss(M_SEZ + 0.35, M_SEZ + 1.0, t) * (1 - esce) * (t < F(7) ? 1 : 0), vG = (1 - ss(0.13, 0.20, dn)) * Math.max(1 - ss(M_SEZ + 0.4, M_SEZ + 1.05, t), esce);
    grappolo.position.copy(FINE).lerp(respira(_v.copy(FINE), R), ss(0.045, 0.10, dn));   // appena si vede il ramo, il grappolo respira con lui
    vGr = vG; if (vG > 0.004) { grappolo.scale.setScalar(UG * (0.94 + 0.08 * R)); matAlv.opacity = 0.95; }
    vSe = vS; if (vS > 0.004) { aggiornaGR(t); aggiornaMolecole(t, R); }
    K.azione(s2, t, { inizio: TP(9, 'chiama', 0.45) - 0.3, fine: F(10, 0.02), simbolo: 'tel', titolo: 'Chiama subito il 112', righe: ['e segui le indicazioni dell’operatore'] });
    K.chiusura(s2, t, T_FINE, { frase: 'Ogni respiro conta' });
  }
  // effetti sonori a tempo con le immagini, letti da audio.py: respiro (inspira/espira), passaggi, comparsa delle schede
  const EFF = []; for (let i = 1; i < RESPIRI.length; i++) { const [a, r0] = RESPIRI[i - 1], [b, r1] = RESPIRI[i]; if (r1 !== r0 && b < T_FINE && b - a < 7) EFF.push({ file: r1 > r0 ? 'inspira' : 'espira', inizio: a, durata: b - a }); }
  for (const e of [[F(2, -0.02), 'passaggio'], [M_GR - 0.4, 'tuffo'], [M_SEZ + 0.55, 'passaggio'], [M_ESCI + 0.9, 'tuffo'], [T_FINE + 0.4, 'passaggio']]) EFF.push({ file: e[1], evento: e[0] });
  for (const s of SCHEDE) EFF.push({ file: 'scheda', evento: s.inizio + 0.12 });
  window.__audio = { effetti: EFF, finale: T_FINE + 0.5, totale: TOTAL, sezioni: [0, F(2), F(3), M_GR, F(5), F(7), F(9), T_FINE] }; // controllo: una scheda o una freccia non può dire il contrario del movimento del diaframma
  const inVista = (id, t) => SCHEDE.some(s => s.id === id && t > s.inizio && t < s.fine);
  K.avvia(SCENE, aggiorna, SCHEDE, t => { const v = verso(t), E = [];
    if (inVista('diaframma', t) && v < -0.004) E.push({ tipo: 'respiro', dettagli: '«si contrae e scende» mentre il diaframma risale' });
    if (inVista('rilassa', t) && v > 0.004) E.push({ tipo: 'respiro', dettagli: '«risale» mentre il diaframma scende' });
    if (SCENE[1].inizio < t && t < SCENE[2].inizio && t > T_CONTRAE && v < -0.004) E.push({ tipo: 'respiro', dettagli: 'titolo «scende» mentre il diaframma risale' }); if (SCENE.find(s => s.nome === 'L’espirazione').inizio < t && t < F(8, -0.03) && v > 0.004) E.push({ tipo: 'respiro', dettagli: 'titolo «L’espirazione» mentre si inspira' });
    if (giallo.visible && v > 0.004) E.push({ tipo: 'respiro', dettagli: 'anidride carbonica che va verso l’interno' });
    return sezione.visible ? E.concat(contro(t)) : E; }); window.__contro = contro;
})();
