/* torace.js — torace che respira, condiviso dalle puntate su polmoni, cuore e vasi (la 1 ha la sua copia originale).
   Uso: K = CORPO(Object.assign({…}, TORACE.cfg)); T = TORACE.monta(K, RESPIRI). Il diaframma scende quando si inspira,
   le coste vanno in fuori e in alto, l'aria entra solo inspirando ed esce solo espirando. Alessandro Cuollo, 1/1/2027. */
window.TORACE = (function () {
  'use strict';
  const uResp = { value: 0 };
  const glsl = `vec3 respira(vec3 p) {
    float g = smoothstep(1.00, 1.17, p.y) * (1.0 - smoothstep(1.17, 1.34, p.y));
    float w = smoothstep(0.96, 1.10, p.y) * (1.0 - smoothstep(1.27, 1.40, p.y));
    float fr = smoothstep(0.05, 0.20, p.z), pan = smoothstep(0.80, 0.90, p.y) * (1.0 - smoothstep(0.96, 1.06, p.y));
    float dentro = 1.0 - smoothstep(0.125, 0.15, abs(p.x));
    return p + uResp * vec3(sign(p.x) * 0.0065 * w * min(abs(p.x) / 0.12, 1.0),
                            -0.021 * g * dentro * (1.0 - 0.75 * smoothstep(0.17, 0.2, p.z)) + 0.007 * w * fr, 0.010 * w * fr + 0.006 * pan * fr); }
    vec3 respiraCuore(vec3 p) { return p + uResp * vec3(0.0, -0.013, 0.003); }`;
  /* respiri(pezzi): costruisce la curva R(t). pezzi = [{da, a, periodo}] cicli regolari, oppure [{t, r}] punti fissati */
  function respiri(pezzi) {
    const Q = [[0, 0]], metti = (t, r) => { if (t > Q[Q.length - 1][0] + 0.05) Q.push([t, r]); };
    for (const p of pezzi) { if (p.t != null) { metti(p.t, p.r); continue; }
      const n = Math.max(1, Math.round((p.a - p.da) / (p.periodo || 4.4))), T = (p.a - p.da) / n, alto = p.alto == null ? 1 : p.alto, ins = p.ins || 0.40;
      metti(p.da, 0); for (let i = 0; i < n; i++) { metti(p.da + (i + ins) * T, alto); metti(p.da + (i + 1) * T - 0.06 * T, 0); } metti(p.a, 0); }
    return Q;
  }
  function monta(K, Q, o = {}) {
    const { THREE, A, P, clamp, mix, morb, liscia: ss, v3, hash, std, prepara, parte, PARTI, opacita, dentro } = K;
    const resp = t => { let i = 0; while (i < Q.length - 2 && t >= Q[i + 1][0]) i++; const a = Q[i], b = Q[i + 1]; return mix(a[1], b[1], morb((t - a[0]) / (b[0] - a[0]))); };
    function respira(p, R) { const g = ss(1, 1.17, p.y) * (1 - ss(1.17, 1.34, p.y)), w = ss(0.96, 1.1, p.y) * (1 - ss(1.27, 1.4, p.y)), fr = ss(0.05, 0.2, p.z), d = 1 - ss(0.125, 0.15, Math.abs(p.x));
      p.x += R * Math.sign(p.x) * 0.0065 * w * Math.min(Math.abs(p.x) / 0.12, 1); p.y += R * (-0.021 * g * d * (1 - 0.75 * ss(0.17, 0.2, p.z)) + 0.007 * w * fr); p.z += R * 0.010 * w * fr; return p; }
    const acc = { dia: { value: 0 }, pol: { value: 0 }, cuo: { value: 0 }, cer: { value: 0 }, bro: { value: 0 } }, aPelle = { value: 1 };
    const V = 'transformed = respira(transformed);', VC = 'transformed = respiraCuore(transformed);', OSSA = 0xeee6d2;
    parte('pelle', prepara(std(0x6fa8e8, { depthWrite: false, roughness: 0.4 }), { olo: true, alfa: aPelle, vertice: V })).renderOrder = 9;
    parte('costole', prepara(std(OSSA), { vertice: V })).renderOrder = 6; parte('colonna', prepara(std(OSSA), {}));
    const LOBI = ['lobo_dx_sup', 'lobo_dx_medio', 'lobo_dx_inf', 'lobo_sx_sup', 'lobo_sx_inf'], COL = [0xf0a0a2, 0xe98f94, 0xf4aeb0, 0xf0a0a2, 0xe98f94];
    LOBI.forEach((n, i) => { const m = parte(n, prepara(std(COL[i], { depthWrite: false, side: THREE.FrontSide }), { lobo: true, vertice: V, acceso: acc.pol, tinta: [0.30, 0.10, 0.10] })); m.renderOrder = 4; m.userData.mai = true; });
    parte('trachea', prepara(std(0xdfeaf2), { vertice: V, acceso: acc.bro, tinta: [0.10, 0.30, 0.42] })).renderOrder = 2; parte('laringe', prepara(std(0xcfe0ea), {})).renderOrder = 2; PARTI.trachea.userData.mai = PARTI.laringe.userData.mai = true;
    parte('diaframma', prepara(std(0xc24a52, { roughness: 0.7 }), { vertice: V, acceso: acc.dia, tinta: [0.34, 0.07, 0.10] })).renderOrder = 1;
    // le punte dei bronchi che nell'atlante bucano la cupola del diaframma si tolgono: da fuori sembravano un frammento bianco (puntata 3)
    { const D = PARTI.diaframma.geometry.attributes.position, G = new Map(), c = 0.006, ch = (x, z) => Math.round(x / c) + ',' + Math.round(z / c); for (let i = 0; i < D.count; i++) { const k = ch(D.getX(i), D.getZ(i)), y = D.getY(i); if (!(G.get(k) > y)) G.set(k, y); }
      const g = PARTI.trachea.geometry, p = g.attributes.position, ix = g.index ? Array.from(g.index.array) : [...Array(p.count).keys()], sotto = i => { const y = G.get(ch(p.getX(i), p.getZ(i))); return y != null && p.getY(i) < y + 0.004; }, B = []; for (let i = 0; i < ix.length; i += 3) if (!sotto(ix[i]) && !sotto(ix[i + 1]) && !sotto(ix[i + 2])) B.push(ix[i], ix[i + 1], ix[i + 2]); window.__punte = (ix.length - B.length) / 3; g.setIndex(B); }
    const CUORE = ['atrio_dx', 'atrio_sx', 'ventricolo_dx', 'ventricolo_sx', 'coronarie', 'vene_cuore'], CC = [0xb34a42, 0xb34a42, 0xb34a42, 0xb34a42, 0xe23b30, 0x4f7fe8];
    CUORE.forEach((n, i) => parte(n, prepara(std(CC[i]), { vertice: VC, acceso: acc.cuo, tinta: [0.4, 0.1, 0.06] })));
    for (const n of CUORE) PARTI[n].userData.unico = true;   // in trasparenza le pareti interne si disegnavano in ordine sparso: triangoli scuri sul cuore (puntata 15)
    parte('cervello', prepara(std(0xf0b8bd), { acceso: acc.cer, tinta: [0.34, 0.20, 0.23] })).userData.unico = true;
    parte('arterie', prepara(std(0xd32f2f), {})); parte('vene', prepara(std(0x4f7fe8), {})); parte('arterie_polm', prepara(std(0x4f7fe8), { vertice: V })); parte('vene_polm', prepara(std(0xd32f2f), { vertice: V }));
    const VASI = ['arterie', 'vene', 'arterie_polm', 'vene_polm'], cc = v3(P.cuore);
    /* opacità dell'insieme: tor 0 = figura intera, 1 = dettaglio del torace; fuori 0 = solo bronchi e profili; lon 0 = nascosto */
    function aspetto(t, { tor = 0, fuori = 1, lon = 1, coste = 1, bpm = 72, fase = null, forza = 1, pelle = 1 }) {
      K.stile.lon = lon;
      aPelle.value = clamp(mix(1, 0.42, tor) * fuori * pelle); PARTI.pelle.visible = aPelle.value > 0.01;
      opacita('costole', clamp(mix(0.72, 0.30, tor) * fuori * coste)); opacita('colonna', clamp(mix(0.85, 0.5, tor) * lon));
      for (const n of LOBI) opacita(n, clamp(mix(0.16, mix(0.9, 0.85, tor), fuori) * lon));
      opacita('trachea', lon * (fuori < 1 ? mix(0.38, 1, fuori) : mix(0.9, 0.55, tor))); opacita('laringe', lon * 0.9); opacita('diaframma', lon);
      for (const n of CUORE) opacita(n, clamp(lon * mix(1, 0.34, tor) * mix(0.25, 1, fuori)));
      const ph = (fase == null ? t * bpm / 60 : fase) % 1, batt = 0.045 * forza * Math.exp(-Math.pow((ph - 0.3) / 0.1, 2)); for (const n of CUORE) { const m = PARTI[n]; m.scale.setScalar(1 - batt); m.position.copy(cc).multiplyScalar(batt); }
      opacita('cervello', lon * fuori); for (const n of VASI) opacita(n, clamp(lon * mix(0.55, 0, tor) * fuori));
    }
    /* aria nei bronchi veri */
    const RAMI = A.bronchi.map(b => ({ lato: b.lato, nome: b.nome, lung: b.lung + 0.016, punti: [[0, 1.412, 0.106], [0, 1.410, 0.106], [0, 1.408, 0.106], [0, 1.405, 0.106]].concat(b.punti).map(v3), raggio: [0.005, 0.005, 0.005, 0.006].concat(b.raggio) })), PER = 26;
    const matAria = new THREE.MeshStandardMaterial({ color: 0x9fe8ff, emissive: 0x49c8ff, emissiveIntensity: 0.9, transparent: true, depthWrite: false });
    const im = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 12, 9), matAria, RAMI.length * PER); im.frustumCulled = false; im.renderOrder = 7; dentro.add(im); const fA = K.sfuma(im);
    const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _v = new THREE.Vector3();
    function aria(R, vis, dim, corsa = 0.33) { im.visible = vis > 0.01; matAria.opacity = 0.9 * vis; if (!im.visible) return; let k = 0;
      for (let b = 0; b < RAMI.length; b++) { const r = RAMI[b], m = r.punti.length - 1; for (let i = 0; i < PER; i++) { const s = b * 97 + i, u = (((i + hash(s * 1.3)) / PER + R * corsa / r.lung) % 1 + 1) % 1, x = u * m, j = Math.min(m - 1, Math.floor(x)), f = x - j;
        _v.copy(r.punti[j]).lerp(r.punti[j + 1], f); const ra = mix(r.raggio[j], r.raggio[j + 1], f) * 0.62 * Math.sqrt(hash(s * 3.1)), an = hash(s * 5.7) * 6.283; _v.x += ra * Math.cos(an); _v.z += ra * Math.sin(an); respira(_v, R);
        _s.setScalar(Math.max(1e-7, dim * (0.7 + 0.6 * hash(s * 7.9)) * (1 - 0.45 * u))); fA(k, clamp(u / 0.04) * clamp((1 - u) / 0.05)); _m.compose(_v, _q, _s); im.setMatrixAt(k++, _m); } } fA.fine(); im.instanceMatrix.needsUpdate = true; }
    return { resp, respira, acc, aspetto, aria, RAMI, LOBI, CUORE, VASI, respiriEffetti(fine) { const E = []; for (let i = 1; i < Q.length; i++) { const [a, r0] = Q[i - 1], [b, r1] = Q[i]; if (r1 !== r0 && b < fine) E.push({ file: r1 > r0 ? 'inspira' : 'espira', inizio: a, durata: b - a }); } return E; } };
  }
  return { cfg: { uniformi: { uResp }, glsl }, uResp, respiri, monta };
})();
