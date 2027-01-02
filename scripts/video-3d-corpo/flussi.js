/* flussi.js — sangue che scorre, condiviso dalle puntate su circolazione, pressione e coaguli (dalla 4 in poi).
   FLUSSI.fase([[t, ritmo], …])  fase continua quando il ritmo cambia nel tempo (battito, velocità del flusso)
   FLUSSI.circolo(K)             particelle lungo le arterie vere (dal cuore) e le vene vere (verso il cuore)
   FLUSSI.vaso(K, gruppo, o)     tratto di vaso aperto a metà, con globuli, calibro variabile e liquido che esce
   Tutto dipende solo da t. Alessandro Cuollo, 1/1/2027. */
window.FLUSSI = (function () {
  'use strict';
  /* integrale di un ritmo lineare a tratti: la fase non salta quando il ritmo cambia */
  function fase(P) { return t => { let s = 0; if (t <= P[0][0]) return P[0][1] * (t - P[0][0]);
      for (let i = 0; i < P.length; i++) { const [a, x] = P[i], n = P[i + 1]; if (!n || t <= n[0]) { const y = n ? x + (n[1] - x) * (t - a) / (n[0] - a) : x; return s + (x + y) / 2 * (t - a); } s += (x + n[1]) / 2 * (n[0] - a); } return s; }; }
  const ZONE = { testa_dx: 'testa', testa_sx: 'testa', braccio_dx: 'braccia', braccio_sx: 'braccia', gamba_dx: 'gambe', gamba_sx: 'gambe', pancia: 'pancia', bacino_dx: 'gambe', bacino_sx: 'gambe' };
  function circolo(K, o = {}) {
    const { THREE, A, v3, clamp, mix, hash, dentro } = K, PASSO = o.passo || 0.022, r0 = o.raggio || 0.0042;
    const VIE = A.percorsi.filter(p => p.tipo === 'arterie' || p.tipo === 'vene').map(p => ({ tipo: p.tipo, zona: ZONE[p.nome], lung: p.lung, n: Math.round(p.lung / PASSO), punti: p.punti.map(v3) }));
    const crea = (tipo, col, em) => { const n = VIE.filter(v => v.tipo === tipo).reduce((s, v) => s + v.n, 0), m = new THREE.MeshStandardMaterial({ color: col, emissive: em, emissiveIntensity: 0.55, transparent: true, depthWrite: false });
      const im = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 10, 8), m, n); im.frustumCulled = false; im.renderOrder = 7; dentro.add(im); return { im, m, f: K.sfuma(im) }; };
    const AR = crea('arterie', 0xff5a4a, 0xd02018), VE = crea('vene', 0x7fa4ff, 0x2450d0), _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _v = new THREE.Vector3();
    /* f: spazio percorso in metri; pesi 0-1 per zona: quante particelle si vedono; coda: fino a dove arrivano (0-1 del percorso) */
    return { aggiorna(f, pesi, vis = 1, dim = 1) {
      for (const [tipo, G] of [['arterie', AR], ['vene', VE]]) { G.im.visible = vis > 0.01; G.m.opacity = 0.95 * vis; if (!G.im.visible) continue; let k = 0;
        VIE.forEach((v, b) => { if (v.tipo !== tipo) return; const w = pesi[v.zona] == null ? 1 : pesi[v.zona], m = v.punti.length - 1;
          for (let i = 0; i < v.n; i++) { const c = b * 131 + i, uu = (((i + 0.7 * hash(c * 1.7)) / v.n + f / v.lung) % 1 + 1) % 1, u = tipo === 'vene' ? 1 - uu : uu, x = u * m, j = Math.min(m - 1, Math.floor(x)), vivo = clamp((w - hash(c * 3.3)) / 0.06 + 0.5);
            _v.copy(v.punti[j]).lerp(v.punti[j + 1], x - j); _s.setScalar(Math.max(1e-7, r0 * dim * (tipo === 'vene' ? 0.9 : mix(1, 0.72, u)))); _m.compose(_v, _q, _s); G.f(k, vivo * clamp(uu / 0.05) * clamp((1 - uu) / 0.05)); G.im.setMatrixAt(k++, _m); } });
        G.f.fine(); G.im.instanceMatrix.needsUpdate = true; } } };
  }
  /* posti per cellule che non si toccano, in mezzo cilindro lungo x che si ripete ogni 2·LC: G = [[quante, raggio, raggio massimo dal centro, altezza massima], …]
     → un elenco per gruppo di [x, y, z] (z negativa, dietro il taglio). Scorrendo tutte alla stessa velocità restano staccate */
  function impacca(K, G, LC, seme = 0) { const { hash } = K, P = []; G.forEach(([n, r, m, alto = 9], g) => { for (let i = 0; i < n; i++) { const k = P.length + seme * 977, q = m * Math.sqrt(hash(k * 3.71 + 1.3)), a = Math.PI * hash(k * 5.13 + 2.9); P.push({ g, r, m, alto, x: (hash(k * 7.13 + 0.7) * 2 - 1) * LC, y: q * Math.cos(a), z: -q * Math.sin(a) }); } });
    for (let giro = 0; giro < 500; giro++) { let urti = 0; for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) { const A = P[i], B = P[j]; let dx = B.x - A.x; if (dx > LC) dx -= 2 * LC; else if (dx < -LC) dx += 2 * LC; const s = A.r + B.r; if (Math.abs(dx) >= s) continue; const dy = B.y - A.y, dz = B.z - A.z, d = Math.hypot(dx, dy, dz) || 1e-4; if (d >= s) continue; urti++; const u = (s - d) * 0.52 / d, wa = B.r / s, wb = A.r / s; A.x -= dx * u * wa * 1.6; A.y -= dy * u * wa; A.z -= dz * u * wa; B.x += dx * u * wb * 1.6; B.y += dy * u * wb; B.z += dz * u * wb; }
      for (const p of P) { if (p.x > LC) p.x -= 2 * LC; if (p.x < -LC) p.x += 2 * LC; p.z = Math.min(p.z, 0); p.y = Math.min(p.y, p.alto); const q = Math.hypot(p.y, p.z); if (q > p.m) { p.y *= p.m / q; p.z *= p.m / q; } } if (!urti) break; }
    return G.map((_, g) => P.filter(p => p.g === g).map(p => [p.x, p.y, p.z])); }
  /* tratto di vaso lungo l'asse x, aperto verso chi guarda; unità: raggio interno normale = 1 */
  function vaso(K, gruppo, o = {}) {
    const { THREE, std, clamp, hash } = K, L = o.lungo || 1.9, N = o.globuli || 46, NG = o.gocce || 26, sm = 0.15, NT = 36, NX = 24, h = (i, k) => hash(i * 7.13 + k * 3.71 + (o.seme || 0) * 11.9);
    const g = new THREE.Group(); gruppo.add(g); const col = o.colori || {};
    const mat = { int: std(col.int || 0xa83a3c, { roughness: 0.5 }), est: std(col.est || 0xd98a80, { roughness: 0.7 }), taglio: std(col.taglio || 0xf3c1b2, { roughness: 0.8 }), rossi: std(col.rossi || K.SANGUE.vivo, { roughness: 0.4 }), goccia: std(0xffe9a8, { roughness: 0.25 }) };
    for (const [k, e] of [['int', 0.10], ['est', 0.12], ['taglio', 0.20]]) { mat[k].emissive = mat[k].color.clone(); mat[k].emissiveIntensity = e; }
    const mezzo = (r, m) => { const G = new THREE.CylinderGeometry(r, r, 2 * L, NT, NX, true, 0, Math.PI), me = new THREE.Mesh(G, m); G.rotateZ(Math.PI / 2); me.frustumCulled = false; me.renderOrder = 2; g.add(me); return me; };
    const int = mezzo(1, mat.int), est = mezzo(1 + sm, mat.est); for (const me of [int, est]) { const p = me.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i), z = p.getZ(i); p.setXYZ(i, p.getX(i), z, -Math.abs(y)); } me.geometry.computeVertexNormals(); }
    const bordi = [1, -1].map(s => { const me = new THREE.Mesh(new THREE.BoxGeometry(2 * L, sm, 0.02), mat.taglio); me.position.y = s * (1 + sm / 2); me.renderOrder = 3; g.add(me); return me; });
    const arco = [-1, 1].map(s => { const me = new THREE.Mesh(new THREE.RingGeometry(1, 1 + sm, 48, 1, 0, Math.PI), mat.taglio); me.rotation.set(Math.PI / 2, 0, 0); me.rotation.order = 'YXZ'; me.rotation.y = Math.PI / 2; me.position.x = s * L; me.renderOrder = 3; g.add(me); return me; });
    { const p = arco.map(a => a.geometry.attributes.position); arco.forEach((a, k) => { a.rotation.set(0, 0, 0); for (let i = 0; i < p[k].count; i++) { const c = p[k].getX(i), s = p[k].getY(i); p[k].setXYZ(i, 0, c, -s); } a.geometry.computeVertexNormals(); }); }
    const disco = new THREE.SphereGeometry(1, 24, 14); { const p = disco.attributes.position; for (let i = 0; i < p.count; i++) { const r = Math.hypot(p.getX(i), p.getZ(i)); p.setY(i, p.getY(i) * (0.24 + 0.34 * r * r)); } disco.computeVertexNormals(); disco.userData.globulo = true; }
    const R = new THREE.InstancedMesh(disco, mat.rossi, N), D = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 12, 9), mat.goccia, NG); for (const x of [R, D]) { x.frustumCulled = false; x.renderOrder = 5; g.add(x); } const fR = K.sfuma(R), fD = K.sfuma(D);
    const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3(), _v = new THREE.Vector3(), LC = L + 0.05, POSTI = impacca(K, [[N, 0.205, 0.76]], LC, o.seme || 0)[0];
    /* f: spazio percorso dal sangue; cal: calibro (1 = normale); pieno: quota di globuli; esce: quota di liquido che passa la parete */
    const I = K.intero(g); return { g, mat, L, aggiorna({ t, f, cal = 1, pieno = 1, esce = 0, vis = 1 }) {
      vis = I(vis); g.visible = vis > 0.01; if (!g.visible) return; for (const m of Object.values(mat)) { m.opacity = vis; m.depthWrite = vis > 0.6; }
      int.scale.set(1, cal, cal); est.scale.set(1, (cal + sm) / (1 + sm), (cal + sm) / (1 + sm)); bordi.forEach((b, i) => { b.position.y = (i ? -1 : 1) * (cal + sm / 2); }); arco.forEach(a => a.scale.set(1, (cal + sm / 2) / (1 + sm / 2), (cal + sm / 2) / (1 + sm / 2)));
      for (let i = 0; i < N; i++) { const [px, py, pz] = POSTI[i], x = (((px + LC + f) % (2 * LC) + 2 * LC) % (2 * LC) - LC) / Math.min(1, cal * cal), q = clamp((pieno - h(i, 6)) / 0.08 + 0.5) * clamp((L - 0.28 - Math.abs(x)) / 0.26);
        _e.set(1.1 + t * 0.5 + i, i, 0.4 * Math.sin(t + i)); _q.setFromEuler(_e); _s.setScalar(0.21); fR(i, q); _v.set(x, py * cal, pz * cal - 0.1); _m.compose(_v, _q, _s); R.setMatrixAt(i, _m); } fR.fine(); R.instanceMatrix.needsUpdate = true;
      for (let i = 0; i < NG; i++) { const ph = (t / (2.6 + h(i, 11)) + h(i, 12)) % 1, s = i % 2 ? -1 : 1, lib = s > 0 ? o.libero || 0 : 0, xx = h(i, 13) * 2 - 1, x = Math.sign(xx) * (lib + Math.abs(xx) * (L - 0.25 - lib)), y = s * (cal * 0.75 + ph * (0.35 + sm + (o.corsa == null ? 0.55 : o.corsa))), q = clamp((esce - h(i, 14) * 0.9) / 0.1) * clamp(ph / 0.15) * clamp((1 - ph) / 0.3); _q.identity(); _s.setScalar(0.085); fD(i, q); _v.set(x + 0.1 * Math.sin(5 * ph + i), y, 0.08); _m.compose(_v, _q, _s); D.setMatrixAt(i, _m); } fD.fine(); D.instanceMatrix.needsUpdate = true; } };
  }
  /* tubo lungo una curva, con raggio che cambia nel tempo: T = FLUSSI.tubo(K, gruppo, curva, materiale, n, k); T.raggio(u => r) */
  function tubo(K, g, cur, m, n = 90, k = 16, ordine = 3) { const { THREE } = K, G = new THREE.TubeGeometry(cur, n, 1, k), p = G.attributes.position, C = [], N = new Float32Array(p.count * 3), c = new THREE.Vector3(); for (let a = 0; a <= n; a++) { cur.getPointAt(a / n, c); C.push(c.clone()); for (let b = 0; b <= k; b++) { const q = a * (k + 1) + b; N[3 * q] = p.getX(q) - c.x; N[3 * q + 1] = p.getY(q) - c.y; N[3 * q + 2] = p.getZ(q) - c.z; } }
    const me = new THREE.Mesh(G, m); me.frustumCulled = false; me.renderOrder = ordine; g.add(me); return { me, raggio(f) { for (let a = 0; a <= n; a++) { const r = typeof f === 'function' ? f(a / n) : f; for (let b = 0; b <= k; b++) { const q = a * (k + 1) + b; p.setXYZ(q, C[a].x + N[3 * q] * r, C[a].y + N[3 * q + 1] * r, C[a].z + N[3 * q + 2] * r); } } p.needsUpdate = true; } }; }
  /* gruppo di oggetti uguali da posare uno per uno: I = FLUSSI.tanti(K, gruppo, geometria, materiale, n); I.metti(i, pos, scala, rot, opacità); I.fine() */
  function tanti(K, g, geo, m, n, ordine = 5) { const { THREE } = K, im = new THREE.InstancedMesh(geo, m, n), _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3(); im.frustumCulled = false; im.renderOrder = ordine; g.add(im); const f = K.sfuma(im);
    return { im, m, metti(i, p, s, r, a = 1) { f(i, a); if (r) { _e.set(...r); _q.setFromEuler(_e); } else _q.identity(); _s.setScalar(Math.max(1e-6, s)); _m.compose(p, _q, _s); im.setMatrixAt(i, _m); }, fine() { f.fine(); im.instanceMatrix.needsUpdate = true; } }; }
  const globulo = K => { const d = new K.THREE.SphereGeometry(1, 24, 14), p = d.attributes.position; for (let i = 0; i < p.count; i++) { const r = Math.hypot(p.getX(i), p.getZ(i)); p.setY(i, p.getY(i) * (0.24 + 0.34 * r * r)); } d.computeVertexNormals(); d.userData.globulo = true; return d; };
  /* corpo «di vetro» comune alle puntate: lon 0-1 presenza, int 0 = busto, 1 = figura intera, o.fase battito, o.forza, o.coste */
  function corpo(K, T, t, lon, int, o = {}) { const { opacita: q, PARTI } = K; T.aspetto(t, { tor: 0.45 * (1 - int), fuori: 1, lon, pelle: lon * (o.pelle == null ? 1 : o.pelle), fase: o.fase == null ? null : o.fase, forza: o.forza == null ? 1 : o.forza }); T.aria(0, 0, 0.001);
    q('costole', (o.coste == null ? 0.34 : o.coste) * lon); q('colonna', 0.4 * lon); for (const n of T.LOBI) q(n, (o.polmoni == null ? 0.16 : o.polmoni) * lon); q('diaframma', 0.2 * lon); q('trachea', 0.35 * lon); q('laringe', 0.35 * lon); q('arterie', 0.42 * lon); q('vene', 0.34 * lon); q('arterie_polm', 0.3 * lon); q('vene_polm', 0.3 * lon); q('cervello', (o.cervello == null ? 1 : o.cervello) * lon); }
  return { impacca, fase, circolo, vaso, corpo, tubo, tanti, globulo };
})();
