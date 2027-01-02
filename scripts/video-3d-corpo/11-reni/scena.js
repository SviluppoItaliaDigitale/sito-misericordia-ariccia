/* scena.js — puntata 11 «Reni: i filtri intelligenti del nostro corpo». Reni, ureteri, vescica e vasi veri; nefrone disegnato
   qui. Globuli e proteine restano nel vaso; acqua e sostanze utili tornano in gran parte al sangue, gli scarti proseguono.
   L'urina non torna mai indietro. Nessuna quantità d'acqua a schermo. Alessandro Cuollo, 1/1/2027. */
(function () {
  'use strict';
  const K = window.CORPO(Object.assign({ senzaCervello: true, titolo: 'Reni: i filtri intelligenti del nostro corpo', frasi: 8, coda: 5, firmaFondo: true }, window.TORACE.cfg));
  const { THREE, A, clamp, mix, morb, liscia: ss, fin, v3, P, F, TP, TOTAL, VERT, std, hash, dentro, KIT, PARTI } = K;
  const T_FINE = F(8, 0.60), T_ART = TP(2, 'arterie', 0.15) - 0.2, T_NEF = TP(2, 'innumerevoli', 0.5) - 0.3, T_FIL = TP(3, 'filtra', 0.2) - 0.3, T_TUB = TP(3, 'tubulo', 0.5) - 0.3, T_REC = TP(3, 'recuperate', 0.85) - 1.2, T_URI = TP(4, 'ureteri', 0.55) - 0.2, T_VES = TP(4, 'vescica', 0.85) - 0.4;
  const T = TORACE.monta(K, TORACE.respiri([{ da: 0, a: TOTAL + 4, periodo: 4.4 }])), CIR = FLUSSI.circolo(K), corsa = FLUSSI.fase([[0, 0.32]]), battito = FLUSSI.fase([[0, 1.15]]), acR = { value: 0 }, acU = { value: 0 };
  K.parte('reni', K.prepara(std(0xa5483e, { roughness: 0.5 }), { acceso: acR, tinta: [0.30, 0.10, 0.06] })).renderOrder = 3; K.parte('ureteri', K.prepara(std(0xf2d98a), { acceso: acU, tinta: [0.30, 0.26, 0.04] })).renderOrder = 3; K.parte('vescica', K.prepara(std(0xf0c987, { roughness: 0.5 }), { acceso: acU, tinta: [0.25, 0.20, 0.04] })).renderOrder = 3;
  const RSX = v3([0.056, 1.045, 0.088]), RDX = v3([-0.055, 1.02, 0.085]);

  /* ============================================================ il nefrone: glomerulo nella sua capsula, tubulo, capillare che lo segue */
  const UB = 0.0030, macro = new THREE.Group(); dentro.add(macro); macro.position.copy(RSX); macro.scale.setScalar(UB); const M = (x, y, z = 0) => VERT ? [x * 0.56, y * 1.12, z] : [x, y, z], SC = VERT ? 0.74 : 1;
  const G0 = v3(M(-2.9, 0.75)), RG = 0.74 * SC, curva = p => new THREE.CatmullRomCurve3(p.map(a => (Array.isArray(a) ? v3(a) : a)), false, 'centripetal');
  const gomitolo = []; for (let i = 0; i <= 46; i++) { const u = i / 46, a = u * 2 * Math.PI * 5.0, b = -Math.cos(Math.PI * u), r = Math.sqrt(1 - 0.85 * b * b); gomitolo.push(new THREE.Vector3(G0.x + RG * (r * Math.cos(a) * 0.95), G0.y + RG * (0.92 * Math.sin(1.6 * a + 0.4) * 0.75 + 0.15 * b), RG * (r * Math.sin(a)) * 0.9)); }
  const ENTRA = curva([M(-5.9, 2.55), M(-4.6, 2.35), M(-3.5, 2.0), M(-3.1, 1.65), ...gomitolo.slice(0, 1)]), GLO = curva(gomitolo), SEGUE = curva([gomitolo[46], M(-2.4, 1.75), M(-1.7, 2.25), M(-0.5, 1.95), M(0.5, 2.25), M(1.5, 1.95), M(2.4, 2.05), M(3.4, 1.75), M(4.3, 2.1), M(5.9, 2.3)]);
  const TUB = VERT ? curva([[-2.15, 0.35], [-1.5, 0.20], [-0.6, 0.72], [0.45, 0.80], [1.05, 0.2], [1.10, -0.6], [1.10, -1.05], [1.75, -1.68], [2.40, -1.05], [2.45, -0.2], [2.75, 0.55], [3.55, 0.84], [4.35, 0.5], [4.66, -0.4], [4.66, -1.2], [4.66, -2.7]].map(p => M(...p))) : curva([M(-2.15, 0.35), M(-1.5, 0.30), M(-0.75, 0.88), M(0.0, 0.35), M(0.72, 0.86), M(1.30, 0.45), M(1.45, -0.3), M(1.45, -1.3), M(1.90, -1.90), M(2.35, -1.3), M(2.40, 0.0), M(2.90, 0.72), M(3.55, 0.32), M(4.15, 0.62), M(4.60, 0.0), M(4.66, -0.9), M(4.66, -2.7)]);
  const vetro = c => K.prepara(std(c, { depthWrite: false, roughness: 0.75, side: THREE.FrontSide }), { vetro: true }), mSa = vetro(0xe8605a), mGl = K.prepara(std(0xe8453c, { depthWrite: false, roughness: 0.9, side: THREE.FrontSide }), { vetro: true }), mTu = vetro(0xf3d79a), mCa = vetro(0xffc9a8), mR = std(0xd8342c, { roughness: 0.4 }), mA = std(0x6fdcff, { roughness: 0.3, emissive: 0x0f6a90 }), mU = std(0x7CFFB2, { roughness: 0.4, emissive: 0x106a3c }), mS = std(0xFCEB0C, { roughness: 0.4, emissive: 0x857600 });
  FLUSSI.tubo(K, macro, ENTRA, mSa, 60, 18, 6).raggio(0.30 * SC); FLUSSI.tubo(K, macro, GLO, mGl, 420, 12, 5).raggio(0.155 * SC); FLUSSI.tubo(K, macro, SEGUE, mSa, 160, 18, 6).raggio(u => mix(0.20, 0.27, ss(0, 0.15, u)) * SC); FLUSSI.tubo(K, macro, TUB, mTu, 260, 18, 7).raggio(u => (0.23 - 0.05 * ss(0.40, 0.46, u) * (1 - ss(0.62, 0.68, u)) + 0.06 * ss(0.88, 1, u)) * SC);
  const caps = new THREE.Mesh(new THREE.SphereGeometry(1.03 * SC, 56, 40), mCa); caps.position.copy(G0); caps.renderOrder = 8; macro.add(caps);
  const NR = 15, NF = 120, ros = FLUSSI.tanti(K, macro, FLUSSI.globulo(K), mR, NR, 4), sfe = new THREE.SphereGeometry(1, 14, 10), acq = FLUSSI.tanti(K, macro, sfe, mA, NF, 5), uti = FLUSSI.tanti(K, macro, sfe, mU, NF, 5), sca = FLUSSI.tanti(K, macro, sfe, mS, NF, 5), _v = new THREE.Vector3(), _w = new THREE.Vector3();
  const LE = ENTRA.getLength(), LG = GLO.getLength() * 0.55, LS = SEGUE.getLength(), LT = LE + LG + LS, lungoSangue = (u, v) => { const s = u * LT; return s < LE ? ENTRA.getPointAt(clamp(s / LE), v) : s < LE + LG ? GLO.getPointAt(clamp((s - LE) / LG), v) : SEGUE.getPointAt(clamp((s - LE - LG) / LS), v); };
  const vicino = (() => { const t = []; for (let i = 0; i <= 60; i++) { const p = TUB.getPointAt(i / 60); let b = [99, 0]; for (let k = 0; k <= 120; k++) { const d = SEGUE.getPointAt(k / 120).distanceTo(p); if (d < b[0]) b = [d, k / 120]; } t.push(b[1]); } return u => t[Math.round(clamp(u) * 60)]; })();
  const PERIODO = 15, tipo = i => (i % 6 < 3 ? 'a' : i % 6 < 5 ? 'u' : 's');
  function nefrone(t) {
    for (let i = 0; i < NR; i++) { const u = ((i / NR + t * 0.042) % 1 + 1) % 1, a = hash(i * 3.3) * 6.28; lungoSangue(u, _v); const dentroG = u * LT > LE && u * LT < LE + LG; const r = (dentroG ? 0 : 0.03) * SC; _v.x += r * Math.cos(a); _v.y += r * Math.sin(a); ros.metti(i, _v, mix(0.108, 0.042, ss(LE - 0.5, LE, u * LT) * (1 - ss(LE + LG, LE + LG + 0.5, u * LT))) * SC, [1.1 + 0.3 * t + i, i, 0.3 * Math.sin(t + i)], clamp(u / 0.02) * clamp((1 - u) / 0.02)); } ros.fine();
    for (let i = 0; i < NF; i++) { const q = tipo(i), h0 = t / PERIODO + hash(i * 2.7), ph = h0 % 1, g = Math.floor(h0), nasce = t - ph * PERIODO, h = hash(i * 5.9 + g * 1.3), a = hash(i * 7.7 + g) * 6.28, torna = q === 's' ? 0 : q === 'a' ? (h < 0.90 ? 1 : 0) : 1, uT = 0.06 + 0.50 * hash(i * 9.1 + g); let sc = 1;
      const e1 = ss(0.0, 0.10, ph), corsaT = clamp((ph - 0.10) / 0.72);                     // esce dal gomitolo, entra nella capsula, poi nel tubulo
      _w.copy(G0).add(_v.set(Math.cos(a) * 0.45 * RG, Math.sin(a) * 0.5 * RG, 0.4 * RG)); if (ph < 0.10) { _v.set(G0.x + Math.cos(a) * 0.90 * SC, G0.y + Math.sin(a) * 0.90 * SC, 0.25 * SC); _w.lerp(_v, e1); if (ph > 0.05) _w.lerp(TUB.getPointAt(0), ss(0.05, 0.10, ph)); sc = clamp(ph / 0.02); }
      else { const uA = corsaT, x = torna ? ss(uT, uT + 0.10, uA) : 0; TUB.getPointAt(clamp(torna ? Math.min(uA, uT + 0.05) : uA), _w); const r = 0.10 * SC; _w.x += r * Math.cos(a) * ss(0.10, 0.14, ph); _w.y += r * Math.sin(a) * ss(0.10, 0.14, ph);
        if (x > 0) { const s0 = vicino(uT), s1 = clamp(s0 + Math.max(0, uA - uT - 0.05) * 1.2); SEGUE.getPointAt(s1, _v); _w.lerp(_v, x); sc = clamp((0.98 - s1) / 0.04) * clamp((1 - ph) / 0.05); } else sc = clamp((1 - uA) / 0.03) * clamp((1 - ph) / 0.02); }
      if (nasce < T_FIL) sc = 0; const gr = { a: acq, u: uti, s: sca }; for (const k of 'aus') gr[k].metti(i, _w, (k === 's' ? 0.098 : 0.088) * SC, null, k === q ? sc : 0); }
    acq.fine(); uti.fine(); sca.fine(); }
  const MAT = [mSa, mGl, mTu, mCa, mR, mA, mU, mS];

  /* ---------- urina: gocce che scendono negli ureteri fino alla vescica */
  const gocce = [['sx', 1], ['dx', -1]].map(([, s]) => { const R = s > 0 ? RSX : RDX; return curva(scendi(s).slice(5).concat([[0.006 * s, 0.815, 0.085]])); });
  function scendi(s) { const g = PARTI.ureteri.geometry.attributes.position, B = []; for (let k = 0; k < 14; k++) B.push([0, 0, 0, 0]); let y0 = 9, y1 = -9; for (let i = 0; i < g.count; i++) if (g.getX(i) * s > 0) { y0 = Math.min(y0, g.getY(i)); y1 = Math.max(y1, g.getY(i)); } for (let i = 0; i < g.count; i++) if (g.getX(i) * s > 0) { const k = Math.min(13, Math.floor((y1 - g.getY(i)) / (y1 - y0) * 14)); B[k][0] += g.getX(i); B[k][1] += g.getY(i); B[k][2] += g.getZ(i); B[k][3]++; } return B.filter(b => b[3]).map(b => [b[0] / b[3], b[1] / b[3], b[2] / b[3]]); }
  const mG = std(0xFCEB0C, { emissive: 0xa08e00, depthTest: false }), gut = FLUSSI.tanti(K, dentro, sfe, mG, 36, 8);

  /* ============================================================ telecamera: i reni stanno dietro, quindi si parte da dietro */
  const cR = [VERT ? 0 : 0.10, 1.03, 0.085], cM = [RSX.x, RSX.y + (VERT ? -0.15 : 0.1) * UB, RSX.z], M1 = T_NEF, E1 = TP(4, 'urina', 0.35) - 0.1, dM = VERT ? 0.0440 : 0.0425, cU = [VERT ? 0 : -0.10, 0.93, 0.09];
  const CAM = K.riempi([
    { t: 0, c: [VERT ? 0 : 0.16, 1.08, 0.08], az: 150, el: 5, d: 1.9, dv: 1.0 },
    { t: F(1, 0.85), c: cR, az: 186, el: 4, d: 0.95, dv: 1.05 },
    { t: M1, c: [0.03, 1.035, 0.088], az: 182, el: 3, d: 0.50, facilita: 'lineare' },
    { t: M1 + 0.01, c: [0.03, 1.035, 0.088], az: 182, el: 3, d: 0.499 },
    { t: M1 + 0.9, c: cM, az: 180, el: 1, d: 0.12, dv: 1 },
    { t: M1 + 0.92, c: cM, az: 0, el: 1, d: 0.119, dv: 1 },
    { t: M1 + 1.7, c: cM, az: 0, el: 2, d: dM, dv: 1 },
    { t: E1, az: 7, el: 4, d: dM * 0.96, facilita: 'lineare' },
    { t: E1 + 1.3, c: cU, az: -8, el: 4, d: 1.05, dv: 1.0 },
    { t: F(5, -0.03), az: 8, el: 4, d: 0.98, facilita: 'lineare' },
    { t: F(5, 0.14), c: VERT ? [0, 1.14, 0.06] : [0.34, 1.20, 0.06], az: 14, el: 3, d: 2.6, dv: 1.0 },
    { t: F(8, 0.55), az: -24, el: 3, d: 2.45, facilita: 'lineare' },
    { t: TOTAL, az: 14, el: 5, d: 2.9 }]);

  /* ============================================================ schede */
  const mac = (p, o) => Object.assign({ gruppo: macro, punto: Array.isArray(p) ? v3(p) : p }, o);
  const SCHEDE = [
    { id: 'reni', titolo: 'Reni', sotto: 'dietro, ai lati della colonna', punto: [-0.055, 1.03, 0.062], verso: { dx: 420, dy: -110 }, versoV: { dx: 130, dy: -250 }, inizio: TP(1, 'reni', 0.85) - 0.3, fine: T_ART - 0.1 },
    { id: 'arteria', titolo: 'Arteria renale', punto: [0.030, 1.044, 0.084], verso: { dx: -420, dy: -100 }, versoV: { dx: -60, dy: -270 }, inizio: T_ART - 0.8, fine: M1 + 0.1 },
    mac([G0.x - 0.15, G0.y - 0.3, RG], { id: 'glomerulo', titolo: 'Glomerulo', sotto: 'filtra il liquido del sangue', verso: { dx: 30, dy: 270 }, versoV: { dx: -60, dy: 230 }, inizio: TP(3, 'glomerulo', 0.12), fine: E1 }),
    mac(TUB.getPointAt(VERT ? 0.24 : 0.50), { id: 'tubulo', titolo: 'Tubulo', sotto: 'acqua e sostanze utili tornano', verso: { dx: -330, dy: 90 }, versoV: { dx: 75, dy: 430 }, inizio: T_TUB, fine: VERT ? TP(4, 'scarti', 0.02) - 0.5 : E1 }),
    mac(SEGUE.getPointAt(0.62), { id: 'torna', titolo: 'Nel sangue', sotto: 'acqua e sostanze utili', colore: '#7CFFB2', verso: { dx: 380, dy: -80 }, versoV: { dx: 90, dy: 170 }, inizio: T_REC, fine: E1 }),
    mac(TUB.getPointAt(VERT ? 0.84 : 0.88), { id: 'urina', titolo: 'Urina', verso: { dx: -210, dy: 20 }, versoV: { dx: -190, dy: 10 }, inizio: TP(4, 'scarti', 0.02), fine: E1 }),
    { id: 'ureteri', titolo: 'Ureteri', punto: [0.030, 0.93, 0.10], verso: { dx: 400, dy: -60 }, versoV: { dx: 190, dy: -130 }, inizio: Math.max(T_URI, E1 + 1.0), fine: F(5, -0.04) },
    { id: 'vescica', titolo: 'Vescica', sotto: 'raccoglie l’urina', punto: [0.012, 0.815, 0.125], verso: { dx: 400, dy: 10 }, versoV: { dx: 190, dy: 130 }, inizio: Math.max(T_VES, E1 + 1.6), fine: F(5, -0.04) }];
  const SCENE = [{ nome: 'Due organi instancabili', inizio: 0 }, { nome: 'Il sangue arriva ai reni', inizio: F(2, -0.03) }, { nome: 'Dentro il nefrone', inizio: M1 + 0.9 }, { nome: 'Dal filtro all’urina', inizio: F(4, -0.03) }, { nome: 'Non solo urina', inizio: F(5, -0.03) }, { nome: 'Più di un colino', inizio: F(6, -0.03) }, { nome: 'Bere secondo le esigenze', inizio: F(7, -0.03) }, { nome: 'Prendersene cura', inizio: F(8, -0.03) }];

  function aggiorna(t, s2) {
    TORACE.uResp.value = T.resp(t); const d = K.telecamera(CAM, t), lon = ss(0.10, 0.42, d), int = ss(1.6, 2.6, d), add = 1 - ss(1.3, 2.2, d); FLUSSI.corpo(K, T, t, lon, 0.5 * int, { fase: battito(t), coste: mix(0.34, 0.16, add), polmoni: mix(0.16, 0.06, add) });
    K.opacita('reni', lon); K.opacita('ureteri', lon); K.opacita('vescica', lon); K.opacita('arterie', mix(0.42, 0.75, add) * lon); K.opacita('vene', mix(0.34, 0.6, add) * lon); acR.value = 0.5 + 0.4 * fin(t, TP(1, 'reni', 0.85), M1, 0.5, 0.5); acU.value = 0.9 * fin(t, E1 + 0.6, F(5, 0), 0.5, 0.5);
    CIR.aggiorna(corsa(t), {}, lon * (1 - 0.75 * add), 0.9);
    const gv = fin(t, E1 + 0.6, F(5, 0.05), 0.6, 0.5) * lon; gut.im.visible = gv > 0.01; mG.opacity = gv; if (gut.im.visible) { for (let i = 0; i < 36; i++) { const u = (i / 2 | 0) / 18 + 0, q = ((u + t * 0.11) % 1); gocce[i % 2].getPointAt(q, _v); gut.metti(i, _v, 0.0028, null, clamp(q / 0.05) * clamp((1 - q) / 0.05)); } gut.fine(); }
    const vis = 1 - ss(0.07, 0.22, d); macro.visible = vis > 0.01; if (macro.visible) { MAT.forEach(m => { m.opacity = vis; }); [mR, mA, mU, mS].forEach(m => { m.depthWrite = vis > 0.6; }); nefrone(t); }
    FIGURE.elenco(K, s2, t, { titolo: 'I reni aiutano anche', inizio: F(5, 0.10), fine: F(6, -0.04), voci: [['l’equilibrio dei sali', TP(5, 'equilibrio', 0.3)], ['la pressione del sangue', TP(5, 'pressione', 0.5)], ['la produzione di globuli rossi', TP(5, 'produzione', 0.7)]] });
    FIGURE.elenco(K, s2, t, { titolo: 'Regolano', inizio: F(6, 0.05), fine: F(7, -0.04), voci: [['quanto trattenere', TP(6, 'trattenere', 0.6) - 0.3], ['quanto eliminare', TP(6, 'eliminare', 0.85) - 0.3]] });
    FIGURE.elenco(K, s2, t, { titolo: 'Quanto bere?', inizio: F(7, 0.03), fine: F(8, -0.04), voci: [['secondo le proprie esigenze', TP(7, 'esigenze', 0.2) - 0.5]], nota: ['problemi a reni o cuore: decide il medico', TP(7, 'medico', 0.75) - 1.5] });
    K.chiusura(s2, t, T_FINE, { frase: 'Conoscere i reni\naiuta a proteggerli' });
  }
  const EFF = []; for (const e of [[M1 + 0.9, 'tuffo'], [T_FIL, 'passaggio'], [E1 + 0.5, 'tuffo'], [F(5, 0.03), 'passaggio'], [T_FINE + 0.4, 'passaggio']]) EFF.push({ file: e[1], evento: e[0] });
  for (const s of SCHEDE) EFF.push({ file: 'scheda', evento: s.inizio + 0.12 });
  window.__audio = { effetti: EFF, finale: T_FINE + 0.5, totale: TOTAL, sezioni: [0, F(2), F(3), F(4), F(5), F(6), F(7), T_FINE] };
  K.avvia(SCENE, aggiorna, SCHEDE);
})();
