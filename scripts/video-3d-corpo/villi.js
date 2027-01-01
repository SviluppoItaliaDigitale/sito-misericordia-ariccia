/* villi.js — parete dell'intestino tenue ingrandita, con i villi aperti alla vista: capillari e vaso linfatico al centro.
   B = VILLI.crea(K, gruppo, { largo }); B.aggiorna({ t, f, assorbe, vis }): i nutrienti arrivano dall'alto, attraversano la parete e
   vanno nel sangue (gialli: zuccheri e proteine digerite) o nella linfa (verdi: grassi). Alessandro Cuollo, 1/1/2027. */
window.VILLI = (function () {
  'use strict';
  function crea(K, gruppo, o = {}) {
    const { THREE, std, clamp, mix, hash, v3 } = K, N = o.largo || 7, PASSO = 1.45, g = new THREE.Group(); gruppo.add(g);
    const em = (m, e) => { m.emissive = m.color.clone(); m.emissiveIntensity = e; return m; }, X = i => (i - (N - 1) / 2) * PASSO, H = i => 2.15 + 0.22 * Math.sin(i * 2.3), mE = em(std(0xf0a79a, { roughness: 0.6, depthWrite: false }), 0.20), mP = em(std(0xe08f84, { roughness: 0.8 }), 0.18), mB = em(std(0xb5483f, { roughness: 0.8 }), 0.12);
    const rosso = em(std(0xd8342c, { roughness: 0.45 }), 0.14), blu = em(std(0x3f6fe0, { roughness: 0.45 }), 0.14), lin = em(std(0x8fd8a0, { roughness: 0.45 }), 0.16), prof = i => { const p = [], h = H(i), r = 0.50; for (let k = 0; k <= 4; k++) p.push(new THREE.Vector2(mix(0.72, r, k / 4), -0.35 + 0.35 * k / 4)); p.push(new THREE.Vector2(r, h * 0.5)); for (let k = 0; k <= 14; k++) { const a = k / 14 * Math.PI / 2; p.push(new THREE.Vector2(Math.max(0.001, r * Math.cos(a)), h - r + r * Math.sin(a))); } return p; };
    const VI = []; for (let z = 0; z < 2; z++) for (let i = 0; i < N + z; i++) { const me = new THREE.Mesh(new THREE.LatheGeometry(prof(i + z * 3), 36), z ? mP : mE); me.position.set(X(i) - z * PASSO / 2, 0, z ? -1.25 : 0); me.renderOrder = z ? 2 : 8; g.add(me); if (!z) VI.push(me); }
    const W = N * PASSO + 0.6, base = new THREE.Mesh(new THREE.BoxGeometry(W, 1.35, 2.3), mP), musc = new THREE.Mesh(new THREE.BoxGeometry(W, 0.45, 2.3), mB); base.position.set(0, -0.98, -0.95); musc.position.set(0, -1.88, -0.95); base.renderOrder = musc.renderOrder = 1; g.add(base, musc);
    const tr = (y, m) => FLUSSI.tubo(K, g, new THREE.CatmullRomCurve3([-0.5, -0.25, 0, 0.25, 0.5].map((u, k) => new THREE.Vector3(u * W, y + 0.03 * Math.sin(2 * k), 0.30))), m, 90, 14, 4).raggio(0.105); tr(-0.72, rosso); tr(-1.02, blu); tr(-1.32, lin);
    const AN = []; for (let i = 0; i < N; i++) { const x = X(i), h = H(i), a = new THREE.CatmullRomCurve3([[x - 0.30, -0.72, 0.30], [x - 0.30, 0.1, 0.14], [x - 0.31, h * 0.55, 0.10], [x - 0.22, h - 0.34, 0.10], [x, h - 0.17, 0.10]].map(v3)), b = new THREE.CatmullRomCurve3([[x, h - 0.17, 0.10], [x + 0.22, h - 0.34, 0.10], [x + 0.31, h * 0.55, 0.10], [x + 0.30, 0.1, 0.14], [x + 0.30, -1.02, 0.30]].map(v3)), c = new THREE.CatmullRomCurve3([[x, h - 0.55, 0.12], [x, h * 0.4, 0.12], [x, 0, 0.16], [x, -1.32, 0.32]].map(v3));
      FLUSSI.tubo(K, g, a, rosso, 50, 12, 4).raggio(0.062); FLUSSI.tubo(K, g, b, blu, 50, 12, 4).raggio(0.062); FLUSSI.tubo(K, g, c, lin, 50, 12, 5).raggio(u => 0.085 * Math.min(1, 0.25 + 6 * u)); AN.push({ x, h, a, b, c, ab: new THREE.CatmullRomCurve3([...a.points.slice(0, 4), ...b.points]) }); }
    const gS = new THREE.SphereGeometry(1, 16, 12), gE = new THREE.IcosahedronGeometry(1, 0), mZ = em(std(0xfceb0c, { roughness: 0.35 }), 0.25), mG = em(std(0x5fe08a, { roughness: 0.35 }), 0.25), NZ = N * 9, NG = N * 4, zu = FLUSSI.tanti(K, g, gE, mZ, NZ, 7), gr = FLUSSI.tanti(K, g, gS, mG, NG, 7), _v = new THREE.Vector3(), _w = new THREE.Vector3();
    const MAT = [mP, mB, rosso, blu, lin, mZ, mG];
    /* percorso: lume (0-0,45), dentro il villo fino al vaso (0,45-0,58), lungo il vaso (0,58-1) */
    const passo = (T, i, t, assorbe, grasso, n, r) => { const A = AN[i % N], h = (k) => hash(i * 3.7 + k * 11.3 + (grasso ? 50 : 0)), u = ((t * 0.16 + h(1)) % 1 + 1) % 1, s = h(2) < 0.5 ? -1 : 1, y = mix(0.45, A.h - 0.5, h(3)), zz = 0.25 + 0.20 * h(4), fuori = _w.set(A.x + s * 0.60, y, zz), su = [A.x + (h(5) - 0.5) * PASSO * 1.3, A.h + 0.5 + 0.9 * h(6), 0.3 + 0.5 * h(7)];
      const cu = grasso ? A.c : A.ab, u0 = grasso ? clamp(1 - (y + 1.32) / (A.h + 0.77)) : s < 0 ? 0.48 * (y + 0.72) / (A.h + 0.55) : 0.52 + 0.46 * (A.h - 0.17 - y) / (A.h + 0.85); let k = 1;
      if (u < 0.45 || !assorbe) { const q = Math.min(1, u / 0.45), e = q * q * (3 - 2 * q); _v.set(mix(su[0], fuori.x, e) + 0.05 * Math.sin(t * 2 + i), mix(su[1], fuori.y, e), mix(su[2], fuori.z, e)); k = clamp(q / 0.15); if (!assorbe) k *= clamp((1 - u) / 0.2); } else if (u < 0.58) { const q = (u - 0.45) / 0.13; cu.getPointAt(u0, _v); _v.z += 0.08; _v.lerp(fuori, 1 - q); } else { const q = (u - 0.58) / 0.42; cu.getPointAt(Math.min(1, u0 + (1 - u0) * q), _v); _v.z += 0.085; k = clamp((1 - u) / 0.06); }
      T.metti(i, _v, r, null, k); };
    const I = K.intero(g); return { g, AN, aggiorna({ t, assorbe = 1, vis = 1 }) { vis = I(vis); g.visible = vis > 0.01; if (!g.visible) return; MAT.forEach(m => { m.opacity = vis; m.depthWrite = vis > 0.6; }); mE.opacity = 0.40 * vis;
      for (let i = 0; i < NZ; i++) passo(zu, i, t, assorbe, false, NZ, 0.068); for (let i = 0; i < NG; i++) passo(gr, i, t, assorbe, true, NG, 0.075); zu.fine(); gr.fine(); } };
  }
  return { crea };
})();
