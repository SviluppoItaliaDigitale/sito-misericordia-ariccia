/* bronco.js — bronco ingrandito a strati (rivestimento, muscolo ad anelli, parete, lume, muco), condiviso dalle puntate sulle
   vie respiratorie (2, 5). B = BRONCO.crea(K, gruppo); B.aggiorna({ m, gon, mu, R, vis, t }): m muscolo che stringe, gon
   parete che si gonfia, mu muco, R respiro. Il calibro esterno cambia poco: si riduce il lume. Alessandro Cuollo, 1/1/2027. */
window.BRONCO = (function () {
  'use strict';
  const SEG = 96;
  function crea(K, macro) {
    const { THREE, clamp, mix, liscia: ss, hash, std } = K, _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _v = new THREE.Vector3();
    const g = new THREE.Group(); macro.add(g); g.rotation.set(0.16, 0.62, 0, 'YXZ');
    const mat = { est: std(0xe9c9b8, { roughness: 0.7 }), mus: std(0xb3403a, { roughness: 0.55 }), par: std(0xf09a93, { roughness: 0.5 }), lume: std(0xc9605c, { roughness: 0.55 }), muco: std(0xe3dc8e, { roughness: 0.25 }), aria: new THREE.MeshStandardMaterial({ color: 0x9fe8ff, emissive: 0x49c8ff, emissiveIntensity: 0.8, transparent: true }) };
    for (const [k, e] of [['est', 0.14], ['par', 0.14], ['lume', 0.06], ['muco', 0.28]]) { mat[k].emissive = mat[k].color.clone(); mat[k].emissiveIntensity = e; }
    const nuova = n => { const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.BufferAttribute(new Float32Array((SEG + 1) * n * 3), 3)); const idx = []; for (let i = 0; i < n - 1; i++) for (let j = 0; j < SEG; j++) { const k = i * (SEG + 1) + j; idx.push(k, k + 1, k + SEG + 1, k + 1, k + SEG + 2, k + SEG + 1); } G.setIndex(idx); return G; };
    // superfici: [materiale, numero di anelli]; ogni anello è (raggio(θ), z)
    const sup = { est: [mat.est, 2], musF: [mat.est, 2], mus: [mat.mus, 2], parF: [mat.mus, 2], par: [mat.par, 2], boc: [mat.par, 2], lume: [mat.lume, 14] }, M = {};
    for (const [k, [m, n]] of Object.entries(sup)) { const me = new THREE.Mesh(nuova(n), m); me.frustumCulled = false; me.renderOrder = 3; g.add(me); M[k] = me; }
    const anelli = []; for (let i = 0; i < 11; i++) { const me = new THREE.Mesh(new THREE.TorusGeometry(1, 0.055, 14, 90), mat.mus); me.renderOrder = 3; g.add(me); anelli.push(me); }
    const geoM = new THREE.SphereGeometry(1, 20, 14), grumi = Array.from({ length: 30 }, (_, i) => { const me = new THREE.Mesh(geoM, mat.muco); me.renderOrder = 4; g.add(me); return { me, a: i < 7 ? -0.9 + i * 0.898 : hash(i * 3.7) * 6.283, z: i < 7 ? 0.34 - 0.10 * (i % 3) : 0.1 - 2.4 * hash(i * 1.9), d: 0.11 + 0.09 * hash(i * 5.3), o: i < 7 ? 0.1 * i : hash(i * 7.1) }; });
    const nA = 46, im = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 14, 10), mat.aria, nA); im.frustumCulled = false; im.renderOrder = 5; g.add(im); const fA = K.sfuma(im);
    const Z = { par: 0.55, mus: 0.0, est: -1.15, fondo: -2.9 }, stato = {};
    function posa(me, f) { const p = me.geometry.attributes.position, n = p.count / (SEG + 1); for (let i = 0; i < n; i++) { const [r, z] = f(i, n); for (let j = 0; j <= SEG; j++) { const a = j / SEG * 2 * Math.PI, q = r(a); p.setXYZ(i * (SEG + 1) + j, q * Math.cos(a), q * Math.sin(a), z); } } p.needsUpdate = true; me.geometry.computeVertexNormals(); }
    const I = K.intero(g); return { g, stato, aggiorna({ m, gon, mu, R, vis, t }) {
      vis = I(vis); g.visible = vis > 0.01; if (!g.visible) return; for (const x of Object.values(mat)) { x.opacity = vis; x.depthWrite = vis > 0.6; }
      const Re = 1 - 0.05 * m, Rm = Re - 0.06, sm = 0.11 + 0.06 * m, Rp = Rm - sm, sp = 0.12 + 0.21 * gon, rL = Math.max(0.2, Rp - sp - 0.10 * m), c = q => () => q, lume = a => rL * (1 + 0.13 * (0.35 * m + 0.65 * gon) * Math.cos(7 * a) + 0.03 * m * Math.cos(3 * a + 1));
      posa(M.est, i => [c(Re), i ? Z.fondo : Z.est]); posa(M.musF, i => [c(i ? Rp : Re), Z.est]); posa(M.mus, i => [c(Rm - 0.045), i ? Z.est - 0.02 : Z.mus]); posa(M.parF, i => [c(i ? Rp : Rm - 0.045), Z.mus]);
      posa(M.par, i => [c(Rp), i ? Z.mus - 0.02 : Z.par]); posa(M.boc, i => [i ? lume : c(Rp), Z.par]); posa(M.lume, (i, n) => [lume, mix(Z.par, Z.fondo, i / (n - 1))]);
      anelli.forEach((me, i) => { const u = (i + 0.5) / 11; me.position.z = mix(Z.est + 0.02, Z.mus - 0.02, mix(u, 0.5 + (u - 0.5) * 0.9, m)); me.scale.set(Rm - 0.045, Rm - 0.045, 1 + 0.35 * m); me.rotation.y = (i % 2 ? 1 : -1) * 0.07; });
      grumi.forEach((q, i) => { const k = ss(q.o * 0.5, q.o * 0.5 + 0.5, mu), d = q.d * k * (0.55 + 0.45 * rL / 0.72); q.me.visible = k > 0.02; const rr = Math.max(0, lume(q.a) - d * 0.35); q.me.position.set(rr * Math.cos(q.a), rr * Math.sin(q.a), Math.min(q.z, Z.par - 0.05)); q.me.scale.set(d, d, d * 1.5); q.me.rotation.z = q.a; });
      /* le sfere restano nel lume libero dal muco e a distanza fra loro */
      const dM = 0.2 * (0.55 + 0.45 * rL / 0.72), rA = Math.max(0.03, Math.min(0.66 * rL, rL - 1.35 * dM * clamp(mu * 2) - 0.05)), fl = Math.pow(rL / 0.71, 1.3); for (let i = 0; i < nA; i++) { const L = 4.2, z0 = (((((i * 17) % nA) + 0.5) / nA + (R * 1.15 * mix(0.25, 1, fl))) % 1 + 1) % 1, a = hash(i * 4.1) * 6.283 + 0.3 * Math.sin(t + i), r = rA * Math.sqrt(hash(i * 6.7)), z = 1.7 - z0 * L, es = clamp((mix(0.28, 1, fl) - i / nA) / 0.06 + 0.5);
        _s.setScalar(0.042); fA(i, es * clamp(z0 / 0.10) * clamp((1 - z0) / 0.06)); _v.set(r * Math.cos(a), r * Math.sin(a), z); _m.compose(_v, _q, _s); im.setMatrixAt(i, _m); } fA.fine(); im.instanceMatrix.needsUpdate = true;
      Object.assign(stato, { Re, Rm, Rp, rL }); } };
  }
  return { crea };
})();
