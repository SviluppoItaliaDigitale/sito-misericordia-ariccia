/* comune.js — parte comune delle puntate «Il corpo umano in 3D» della Misericordia di Ariccia.
   window.CORPO(cfg) prepara tempi, scena three.js, anatomia, telecamera, testata, schede, cartello finale e restituisce
   gli strumenti; la puntata disegna con K.avvia(aggiorna). Tutto dipende solo da t: nessuno stato fra i fotogrammi.
   Riprende l'impianto di scripts/video-3d-infarto/infarto-3d.src.html (20/11/2026). Alessandro Cuollo, 1/1/2027. */
window.CORPO = function (cfg) {
  'use strict';
  const M3 = window.Motore3D, IMP = window.IMP, THREE = window.THREE;
  const dato = n => { const e = document.getElementById('dato-' + n), s = e ? e.textContent.trim() : '';
                      return !s || s.startsWith('/*DATO:') ? null : JSON.parse(s); };
  const A = dato('anatomia'), FRASI = dato('sottotitoli') || [], P = A.punti;
  const { clamp, mix } = M3;
  const morb = u => 0.5 - 0.5 * Math.cos(Math.PI * clamp(u));
  const liscia = (a, b, x) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
  const fin = (t, a, b, e = 0.4, u = 0.4) => clamp(Math.min((t - a) / e, (b - t) / u));
  const KIT = { blu: '#003F85', giallo: '#FCEB0C', azzurro: '#009FE3', notte: '#061633' };
  const v3 = a => new THREE.Vector3(a[0], a[1], a[2]);
  const q = new URLSearchParams(location.search);

  /* ---------- tempi: tutto è legato alle frasi della voce (senza voce, anteprima, 7 s a frase) */
  const N = cfg.frasi, RIGHE = [];
  FRASI.forEach((f, i) => { const r = f.riga || i + 1; if (!RIGHE[r - 1]) RIGHE[r - 1] = { inizio: f.inizio, fine: f.fine }; else RIGHE[r - 1].fine = f.fine; });
  const VOCE = RIGHE.length === N;
  const S = VOCE ? RIGHE.map(r => r.inizio) : Array.from({ length: N }, (_, i) => 1 + i * 7);
  const FINE_VOCE = VOCE ? RIGHE[N - 1].fine : S[N - 1] + 6;
  const TOTAL = FINE_VOCE + (cfg.coda || 4);
  S.push(FINE_VOCE + 0.6);
  const F = (i, u = 0) => (i <= 1 && u <= 0 ? 0 : S[i - 1] + u * (S[i] - S[i - 1]));
  const TP = (riga, parola, riserva) => { for (const f of FRASI) if ((f.riga || 0) === riga && Array.isArray(f.parole))
      for (const p of f.parole) { const w = p.w.toLowerCase(), q = x => x.replace(/[^a-zàèéìòù0-9]/g, ''); if (q(w) === parola || w.split(/[’']/).some(x => q(x) === parola)) return p.t0; } (window.__senzaParola = window.__senzaParola || []).push(riga + ' ' + parola); return F(riga, riserva); };   // vale anche la parola dopo l'apostrofo; __senzaParola: quelle non trovate nella voce
  window.TOTAL = TOTAL;

  /* ---------- formato */
  const FORMATO = q.get('formato') === 'verticale' ? 'verticale' : 'orizzontale', VERT = FORMATO === 'verticale';
  const L = IMP.layout(FORMATO), W = L.W, H = L.H;
  window.STAGE_W = W; window.STAGE_H = H;
  for (const id of ['fondo', 'sopra', 'cornice']) { const e = document.getElementById(id); e.width = W; e.height = H; }
  const stage = document.getElementById('stage');
  const stato = IMP.monta(stage, { ente: 'misericordia', formato: FORMATO, hud: null, nota: null });
  IMP.anteprima(stage);
  if (q.get('pulito') === '1') { const st = document.createElement('style'); st.textContent = '#sopra,#cornice,#imp-radice{display:none!important}'; document.head.appendChild(st); }

  /* ---------- fondo, renderer, luci */
  const fondo = document.getElementById('fondo'), fctx = fondo.getContext('2d');
  { const g = fctx.createRadialGradient(W * 0.5, VERT ? 820 : 470, 60, W * 0.5, VERT ? 820 : 470, VERT ? 1500 : 1250);
    g.addColorStop(0, '#0B3D7E'); g.addColorStop(0.5, '#082B5E'); g.addColorStop(1, KIT.notte); fctx.fillStyle = g; fctx.fillRect(0, 0, W, H); }
  const vicino = M3.creaRenderer(document.getElementById('livello-scena'), W, H, { scala: +q.get('scala') || cfg.scala || 1.5 });
  const scena = new THREE.Scene(), camera = M3.creaCamera(W, H, { fov: VERT ? 42 : 30, zona: L.zona });
  scena.add(new THREE.HemisphereLight(0xdfe8ff, 0x46587e, 1.3));
  const luce = new THREE.DirectionalLight(0xffffff, 1.5), luce2 = new THREE.DirectionalLight(0x9fc4ff, 0.55);
  scena.add(luce, luce.target, luce2, luce2.target);
  const dentro = new THREE.Group(); scena.add(dentro);

  /* ---------- anatomia */
  function b64(s, T) { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return new T(u.buffer); }
  function geometria(g) {
    const qq = b64(g.pos, Uint16Array), n = b64(g.nor, Int8Array), p = new Float32Array(qq.length), nn = new Float32Array(qq.length);
    for (let i = 0; i < qq.length; i++) { const k = i % 3; p[i] = g.lo[k] + qq[i] / 65535 * g.sc[k]; nn[i] = n[i] / 127; }
    const G = new THREE.BufferGeometry();
    G.setAttribute('position', new THREE.BufferAttribute(p, 3)); G.setAttribute('normal', new THREE.BufferAttribute(nn, 3));
    G.setIndex(new THREE.BufferAttribute(b64(g.idx, g.i32 ? Uint32Array : Uint16Array), 1)); G.computeBoundingSphere(); return G;
  }
  const U = Object.assign({ uT: { value: 0 } }, cfg.uniformi || {});
  const dichiara = Object.keys(U).map(k => 'uniform float ' + k + ';').join(' ');
  /* o: { olo, alfa:{value}, acceso:{value}, tinta:[r,g,b], vertice:'GLSL che cambia transformed' } */
  function prepara(mat, o = {}) {
    mat.onBeforeCompile = sh => {
      Object.assign(sh.uniforms, U, { uAlfa: o.alfa || { value: 1 }, uAcceso: o.acceso || { value: 0 } });
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\n' + dichiara + (cfg.glsl || '') + (cfg.piega || ''))
        .replace('#include <begin_vertex>', '#include <begin_vertex>\n' + (o.vertice || '') + (cfg.piega ? 'transformed = piega(transformed, transformed);' : ''));
      if (cfg.piega) sh.vertexShader = sh.vertexShader.replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nobjectNormal = piega(position, objectNormal) - piega(position, vec3(0.0));');
      let extra = '';
      if (o.olo) { sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vPosOlo;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvPosOlo = position;'); sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vPosOlo;'); }
      // i contorni degli occhi chiusi cadevano sui lobi temporali e confondevano (puntata 1, giro del 2/1/2027): si smorzano, salvo dove gli occhi servono (cfg.occhi)
      if (o.olo) extra += `float rim = ${cfg.occhi ? '1.0' : '(1.0 - 0.94 * (1.0 - smoothstep(0.016, 0.024, distance(vec3(abs(vPosOlo.x), vPosOlo.y, vPosOlo.z), vec3(0.0315, 1.520, 0.160)))))'} *  pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.4);
        diffuseColor.a = clamp((0.035 + 0.75 * rim) * uAlfa, 0.0, 1.0); totalEmissiveRadiance += vec3(0.45, 0.78, 1.0) * rim * 0.9;`;
      if (o.vetro) extra += `float vr = pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 1.6);
        diffuseColor.a *= clamp(0.30 + 0.9 * vr, 0.0, 1.0);`;
      if (o.lobo) extra += `float lr = pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.0);
        diffuseColor.a *= 0.62 + 0.38 * lr; totalEmissiveRadiance += diffuseColor.rgb * (0.10 + 0.35 * lr);`;
      if (o.acceso) extra += `totalEmissiveRadiance += vec3(${(o.tinta || [0.35, 0.3, 0.08]).map(x => x.toFixed(3)).join(',')}) * uAcceso;`;
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uAlfa, uAcceso;')
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + extra);
    };
    mat.customProgramCacheKey = () => JSON.stringify([o.olo, !!cfg.occhi, o.vetro, o.lobo, o.vertice, !!o.acceso, o.tinta]);
    return mat;
  }
  /* dissolvenza per particella: f = K.sfuma(mesh); f(i, a) con a 0-1; f.fine(). La misura resta costante, cambia solo
     l'opacità (giro 1 della puntata 2). L'attributo dice quanto è SPENTA: chi non lo imposta resta pieno */
  function sfuma(im) {
    const n = im.instanceMatrix.count, at = new THREE.InstancedBufferAttribute(new Float32Array(n), 1); at.setUsage(THREE.DynamicDrawUsage);
    im.geometry = im.geometry.clone(); im.geometry.setAttribute('aSpento', at);
    const m = im.material; if (!m.userData.sfuma) { m.userData.sfuma = true; const prima = m.onBeforeCompile, chiave = m.customProgramCacheKey.bind(m);
      m.onBeforeCompile = (sh, r) => { if (prima) prima.call(m, sh, r);
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float aSpento; varying float vSpento;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvSpento = aSpento;');
        sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vSpento;').replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.a *= 1.0 - vSpento; if (diffuseColor.a < 0.02) discard;'); };
      m.customProgramCacheKey = () => chiave() + '|sfuma'; }
    /* chi sta sfumando si disegna a parte, dopo i pieni e senza scrivere la profondità: altrimenti un globulo quasi invisibile «morsicava»
       quello dietro (puntata 4, giro del 2/1/2027). Il gemello condivide posizioni, colori e materiale */
    const ge = im.geometry.clone(), ag = new THREE.InstancedBufferAttribute(new Float32Array(n).fill(1), 1); ag.setUsage(THREE.DynamicDrawUsage); ge.setAttribute('aSpento', ag);
    const ve = new THREE.InstancedMesh(ge, m, 1); ve.instanceMatrix = im.instanceMatrix; ve.frustumCulled = false; ve.visible = false; ve.userData.gemello = true; ve.raycast = () => {};
    Object.defineProperty(ve, 'count', { get: () => im.count, set: () => {} }); Object.defineProperty(ve, 'renderOrder', { get: () => im.renderOrder + 0.01, set: () => {} }); Object.defineProperty(ve, 'instanceColor', { get: () => im.instanceColor, set: () => {} });
    let pd = false; ve.onBeforeRender = () => { pd = m.depthWrite; m.depthWrite = false; }; ve.onAfterRender = () => { m.depthWrite = pd; }; im.add(ve);
    const f = (i, a) => { const k = clamp(a), pieno = k > 0.985; at.array[i] = pieno ? 0 : 1; ag.array[i] = pieno ? 1 : 1 - k; };
    f.fine = () => { at.needsUpdate = ag.needsUpdate = true; let c = false; for (let i = 0; i < n && !c; i++) c = ag.array[i] < 0.98; ve.visible = c; }; return f;
  }
  const PARTI = {};
  /* un materiale a cui la scena riscrive depthWrite a ogni fotogramma («m.depthWrite = vis > 0.6») è un pezzo che compare o sparisce:
     lo fonde pieni(), come immagine intera, e non si vedono le facce interne. gestito = fotogramma in cui è stato riscritto. */
  const std = (colore, o = {}) => { const m = new THREE.MeshStandardMaterial(Object.assign({ color: colore, roughness: 0.55, metalness: 0, side: THREE.DoubleSide, transparent: true }, o)); let d = m.depthWrite;
    m.userData.gestito = -1; Object.defineProperty(m, 'depthWrite', { enumerable: true, configurable: true, get: () => d, set: v => { d = v; m.userData.gestito = quadro; } }); m.clone = () => std(colore, o).copy(m); return m; };
  function parte(nome, mat, gruppo = dentro) { const g = A.gruppi[nome]; if (!g) { problemi.push({ tipo: 'anatomia', dettagli: 'manca il gruppo ' + nome }); return null; }
    const me = new THREE.Mesh(geometria(g), mat); me.frustumCulled = false; gruppo.add(me); PARTI[nome] = me; if (['colonna', 'rachide', 'trachea', 'laringe', 'diaframma'].includes(nome)) velo(me, nome); if (/^lobo_/.test(nome)) velo(me, nome, true); if (['arterie', 'vene', 'arterie_polm', 'vene_polm'].includes(nome)) velo(me, 'vasi'); else if (!SOPRA.test(nome)) dietro(me, 'vasi'); if (nome === 'colonna') me.renderOrder = -1; return me; }
  /* superfici fitte in trasparenza (colonna, trachea e bronchi): si vedevano a caso le facce interne, come triangoli mancanti (puntata 1, revisione del 2/1/2027).
     Prima di ogni immagine si misura a parte la distanza della faccia davanti, e nella scena si colora solo quella,
     con l'opacità che avevano insieme la faccia davanti e quella dietro. La profondità della
     scena non si tocca: azzerarla metteva in disordine gli organi pieni disegnati prima (diaframma, capillari, vasi). */
  /* Arterie e vene hanno la stessa misura (gruppo «vasi»): davanti si vede il vaso più vicino, non l'ultimo disegnato. Gli organi che si
     disegnano dopo (costole, colonna, polmoni, addome) si attenuano dove passano dietro un vaso (puntata 1, terzo e quarto giro: renale e
     vertebra davanti alla cava, costola davanti all'aorta). Il diaframma è una lamina doppia e i lobi hanno pieghe: anche loro si velano, altrimenti
     sfumando facevano strisce nere e scaglie chiare (puntata 2, terzo giro). */
  const VELATI = [], MISURE = {}, misura = k => MISURE[k] = MISURE[k] || { mira: null, T: { value: null }, A: { value: 0 } };
  function velo(me, gruppo, unaFaccia) {   // unaFaccia: materiale che disegna già solo le facce davanti (lobi dei polmoni): niente compenso, si tolgono solo le pieghe interne
    const m = me.material, prima = m.onBeforeCompile, chiave = m.customProgramCacheKey.bind(m), e = { me, M: misura(gruppo), Q: { value: 0 }, modo: unaFaccia ? 2 : 1 }; VELATI.push(e);
    m.onBeforeCompile = (sh, r) => { if (prima) prima.call(m, sh, r); sh.uniforms.uVT = e.M.T; sh.uniforms.uVQ = e.Q;
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform highp sampler2D uVT; uniform float uVQ;').replace('#include <color_fragment>', '#include <color_fragment>\nif (uVQ > 0.5) { if (gl_FragCoord.z > texelFetch(uVT, ivec2(gl_FragCoord.xy), 0).r + 2e-6) discard; if (uVQ < 1.5) diffuseColor.a = 1.0 - (1.0 - diffuseColor.a) * (1.0 - diffuseColor.a); }'); };
    m.customProgramCacheKey = () => chiave() + '|velo'; }
  const SOPRA = /^(colonna|pelle|cervello|atrio_|ventricolo_|coronarie|vene_cuore|papillari|valvole|sangue_)/;   // si disegnano prima dei vasi, o scrivono da sé la profondità
  function dietro(me, gruppo) {
    if (me.material.userData.dietro) return; me.material.userData.dietro = true; const m = me.material, prima = m.onBeforeCompile, chiave = m.customProgramCacheKey.bind(m), M = misura(gruppo);
    m.onBeforeCompile = (sh, r) => { if (prima) prima.call(m, sh, r); sh.uniforms.uDT = M.T; sh.uniforms.uDA = M.A;
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform highp sampler2D uDT; uniform float uDA;').replace('#include <opaque_fragment>', 'if (uDA > 0.0 && gl_FragCoord.z > texelFetch(uDT, ivec2(gl_FragCoord.xy), 0).r + 2e-6) diffuseColor.a *= 1.0 - uDA;\n#include <opaque_fragment>'); };
    m.customProgramCacheKey = () => chiave() + '|dietro'; }
  function disegnaScena() {
    const r = vicino.renderer, auto = r.autoClear; let pronta = false; for (const k in MISURE) { MISURE[k].A.value = 0; MISURE[k].usata = false; }
    for (const e of VELATI) { const m = e.me.material, M = e.M; e.Q.value = 0; if (!e.me.visible || m.depthWrite || m.opacity <= 0.004) continue;
      if (!M.mira) { M.mira = new THREE.WebGLRenderTarget(r.domElement.width, r.domElement.height); M.mira.depthTexture = new THREE.DepthTexture(M.mira.width, M.mira.height, THREE.FloatType); }
      if (!pronta) { scena.updateMatrixWorld(); pronta = true; } M.T.value = null; r.setRenderTarget(M.mira); if (!M.usata) r.clear(true, true, false); M.usata = true; r.autoClear = false;
      const g = m.userData.gestito; m.depthWrite = true; r.render(e.me, camera); m.depthWrite = false; m.userData.gestito = g; r.autoClear = auto; }
    for (const e of VELATI) { const m = e.me.material, M = e.M; if (!M.usata || !e.me.visible || m.depthWrite || m.opacity <= 0.004) continue; M.T.value = M.mira.depthTexture; e.Q.value = e.modo; M.A.value = Math.max(M.A.value, 1 - (1 - m.opacity) * (1 - m.opacity)); }
    if (pronta) r.setRenderTarget(null); vicino.disegna(scena, camera); }
  function opacita(nome, a) { const m = PARTI[nome]; if (!m) return; if (nome === 'cervello' && cfg.senzaCervello) a = 0;   // il cervello si vede solo nelle puntate che ne parlano
    m.material.opacity = a; m.visible = a > 0.004; m.userData.a = a; m.material.depthWrite = a > 0.97 && !m.userData.mai; }

  /* ---------- telecamera a fotogrammi chiave: c bersaglio, az/el gradi, d distanza, dv fattore nel verticale */
  function riempi(CAM) { let p = Object.assign({ fov: 30, dv: 1 }, CAM[0]); for (const k of CAM) { for (const x of ['c', 'az', 'el', 'd', 'fov', 'dv']) if (k[x] == null) k[x] = p[x]; p = k; }
    for (let i = 1; i < CAM.length; i++) if (CAM[i].t <= CAM[i - 1].t) problemi.push({ tipo: 'telecamera', dettagli: 'fotogrammi chiave fuori ordine: ' + i }); return CAM; }
  const _b = new THREE.Vector3(); let camDist = 1, CIMA = null;
  function telecamera(CAM, t) {
    let i = 0; while (i < CAM.length - 2 && t >= CAM[i + 1].t) i++;
    const a = CAM[i], b = CAM[i + 1], u0 = clamp((t - a.t) / Math.max(1e-6, b.t - a.t)), u = b.facilita === 'lineare' ? u0 : morb(u0);
    // bersaglio e distanza insieme: avvicinandosi molto, il bersaglio segue la distanza e non scappa dal quadro
    const d0 = Math.exp(mix(Math.log(a.d), Math.log(b.d), u)), uc = Math.abs(Math.log(a.d / b.d)) > 0.7 ? clamp((a.d - d0) / (a.d - b.d)) : u;
    _b.set(mix(a.c[0], b.c[0], uc), mix(a.c[1], b.c[1], uc), mix(a.c[2], b.c[2], uc));
    const az = mix(a.az, b.az, u) * Math.PI / 180, el = mix(a.el, b.el, u) * Math.PI / 180;
    const d = d0 * (VERT ? mix(a.dv, b.dv, u) : 1), fov = mix(a.fov, b.fov, u) * (VERT ? 1.4 : 1);
    camera.position.set(_b.x + d * Math.sin(az) * Math.cos(el), _b.y + d * Math.sin(el), _b.z + d * Math.cos(az) * Math.cos(el));
    camera.up.set(0, 1, 0); camera.lookAt(_b); camera.near = d * 0.02; camera.far = d * 10 + (d < 0.06 ? 0.02 : 3); camera.fov = fov;
    const sale = cfg.centroZona ? H / 2 - (L.zona.alto + L.zona.basso) / 2 : 0; if (sale) camera.setViewOffset(W, H, 0, sale, W, H); else camera.clearViewOffset(); camera.updateProjectionMatrix(); camera.updateMatrixWorld();   // centroZona: il bersaglio sta al centro della zona delle animazioni (puntate 1 e 2)
    // la testa non finisce dietro la fascia del titolo: l'immagine scende quanto serve, in modo continuo; nei primi piani non cambia niente
    if (PARTI.pelle) { if (!CIMA) { const g = PARTI.pelle.geometry, q = g.attributes.position; CIMA = new THREE.Vector3(0, -9, 0); for (let i = 0; i < q.count; i++) if (q.getY(i) > CIMA.y) CIMA.fromBufferAttribute(q, i); }
      const p = proietta(CIMA), largo = H * 0.11 / (2 * d * Math.tan(fov * Math.PI / 360)), lim = VERT ? 322 : 150; if (p) { const giu = (lim - p.y) * liscia(lim - 620, lim - 230, p.y) * (VERT ? 1 : 1 - liscia(1000, 1130, p.x - largo)) * liscia(1.0, 1.5, d); if (giu > 0.5 && p.y < lim) { camera.setViewOffset(W, H, 0, sale - giu, W, H); camera.updateMatrixWorld(); } } }
    luce.position.copy(camera.position).add(_v.set(0.6 * d, 1.2 * d, 0.4 * d)); luce.target.position.copy(_b);
    luce2.position.copy(_b).add(_v.set(-d, -0.3 * d, -0.5 * d)); luce2.target.position.copy(_b); camDist = d;
    return d;
  }
  const _v = new THREE.Vector3();
  function proietta(pt, gruppo = dentro) { _v.copy(pt.isVector3 ? pt : v3(pt)); gruppo.updateWorldMatrix(true, false); gruppo.localToWorld(_v); _v.project(camera);
    return _v.z > 1 || _v.z < -1 ? null : { x: (_v.x + 1) / 2 * W, y: (1 - _v.y) / 2 * H }; }

  /* ---------- disegni 2D */
  const s2 = document.getElementById('sopra').getContext('2d'), stemma = new Image(); stemma.src = '/*STEMMA*/';
  function testo(c, t, x, y, corpo, peso, colore, alline = 'left') { c.font = `${peso} ${corpo}px Montserrat`; c.fillStyle = colore; c.textAlign = alline; c.fillText(t, x, y); if (window.__scritte) window.__scritte.push([String(t), c.globalAlpha]); }
  function entra(c, t, corpo, peso, largo, minimo = 24) { c.font = `${peso} ${corpo}px Montserrat`; while (corpo > minimo && c.measureText(t).width > largo) { corpo--; c.font = `${peso} ${corpo}px Montserrat`; } return corpo; }
  function rett(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  const tasti = [], tondo = s2.roundRect.bind(s2); s2.roundRect = (x, y, w, h, r) => { if (w > 200 && y > 320) tasti.push([x, y, w, h, s2.globalAlpha]); tondo(x, y, w, h, r); };   // targhe scritte sopra la scena: un’etichetta non deve coprirle (1/1/2027, puntata 21)
  const aperti = [];   // pannelli del fotogramma: due accesi uno sull'altro sono un problema (1/1/2027, puntata 13)
  function pannello(c, x, y, w, h, bordo = KIT.giallo) { aperti.push([x, y, w, h, c.globalAlpha]); rett(c, x, y, w, h, 20); c.fillStyle = 'rgba(0,40,92,.92)'; c.fill(); c.strokeStyle = bordo; c.lineWidth = 3; c.stroke(); }
  const LAY = VERT
    ? { fascia: { y: 150, h: 102, w: 1010, sx: 52, dx: 200, stemma: 112 }, firma: { x: 56, y: 266, corpo: 30 }, nota: { y: 268 }, azione: { x: 96, y: 880, w: 864, h: 328 } }
    : { fascia: { y: 40, h: 84, w: 940, sx: 46, dx: 170, stemma: 92 }, firma: { x: 48, y: 134, corpo: 28 }, nota: { y: 64 }, azione: { x: 1190, y: 300, w: 640, h: 320 } };
  function testata(c, nomeScena) {
    const Fa = LAY.fascia, libero = Fa.w - Fa.sx - Fa.dx; c.save();
    if (VERT) { const yF = Fa.y - Math.round(Fa.h * 0.11), x = Fa.w + 18, g = c.createLinearGradient(0, yF, 0, yF + 70); g.addColorStop(0, 'rgba(6,22,51,1)'); g.addColorStop(1, 'rgba(6,22,51,0)'); c.fillStyle = 'rgb(6,22,51)'; c.fillRect(0, 0, W, yF + 1); c.fillStyle = g; c.fillRect(x, yF + 1, W - x, 70); }   // piena fino al filo giallo: sopra la testata non spunta la scena
    c.fillStyle = KIT.giallo; c.fillRect(0, Fa.y - Math.round(Fa.h * 0.11), Fa.w + 18, Math.round(Fa.h * 0.9));
    c.fillStyle = KIT.blu; c.fillRect(0, Fa.y, Fa.w, Fa.h);
    const corpo = Math.min(entra(c, cfg.titolo, VERT ? 40 : 34, 600, libero), entra(c, nomeScena, VERT ? 40 : 34, 700, libero * 1.1));
    const Lh = corpo * 1.1, top = Fa.y + (Fa.h - 2 * Lh) / 2 + corpo * 0.88;
    testo(c, cfg.titolo, Fa.sx, top, corpo, 600, '#FFFFFF'); testo(c, nomeScena, Fa.sx, top + Lh, corpo * 0.86, 700, KIT.giallo);
    if (stemma.naturalWidth) { const sw = Fa.stemma, sh = sw * stemma.naturalHeight / stemma.naturalWidth; c.drawImage(stemma, Fa.w - Fa.dx + (Fa.dx - sw) / 2 + 6, Fa.y + Fa.h / 2 - sh / 2, sw, sh); }
    const fr = LAY.firma;
    if (cfg.firmaFondo !== false) { c.font = `600 ${fr.corpo}px Montserrat`; const l = c.measureText('Misericordia di Ariccia').width; c.fillStyle = 'rgba(0,38,84,.86)'; c.beginPath(); c.roundRect(fr.x - 14, fr.y - 8, l + 28, fr.corpo + 20, 10); c.fill(); }   // targhetta dove dietro passano parti chiare
    c.shadowColor = 'rgba(0,22,54,.6)'; c.shadowBlur = 6; c.shadowOffsetY = 1;
    testo(c, 'Misericordia di Ariccia', fr.x, fr.y + fr.corpo, fr.corpo, 600, '#FFFFFF'); c.shadowColor = 'transparent';
    window.FIRMA_BOX = { x: fr.x, y: fr.y, w: Math.round(c.measureText('Misericordia di Ariccia').width), h: fr.corpo, corpo: fr.corpo };
    c.font = '700 20px Montserrat'; const nt = 'SCHEMA · NON IN SCALA', nw = c.measureText(nt).width + 36, nx = W - L.margine - nw;
    rett(c, nx, LAY.nota.y, nw, 38, 19); c.fillStyle = KIT.giallo; c.fill(); testo(c, nt, nx + 18, LAY.nota.y + 26, 20, 700, KIT.blu); c.restore();
  }
  const simboli = { tel(c, x, y, col) { c.save(); c.translate(x, y - 10); c.rotate(-Math.PI / 4); c.fillStyle = c.strokeStyle = col; c.lineWidth = 11; c.lineCap = 'butt';
    c.beginPath(); c.arc(0, 20, 32, Math.PI * 1.14, Math.PI * 1.86); c.stroke(); for (const s of [-1, 1]) { rett(c, s * 27 - 10, 2, 20, 17, 5); c.fill(); } c.restore(); } };
  /* scheda grande di un'azione: numero o simbolo, titolo, righe sotto */
  function azione(c, t, o) {
    const a = fin(t, o.inizio, o.fine, 0.45, 0.35); if (a <= 0.001) return;
    const Z = Object.assign({}, LAY.azione, o.zona || {}), y = Z.y + (1 - morb((t - o.inizio) / 0.45)) * 24, col = o.colore || KIT.giallo;
    c.save(); c.globalAlpha = a; pannello(c, Z.x, y, Z.w, Z.h, col);
    c.fillStyle = col; c.beginPath(); c.arc(Z.x + 82, y + 84, 48, 0, 7); c.fill();
    if (o.simbolo) simboli[o.simbolo](c, Z.x + 82, y + 94, KIT.blu); else testo(c, o.numero, Z.x + 82, y + 104, 54, 900, KIT.blu, 'center');
    testo(c, o.titolo, Z.x + 36, y + 196, entra(c, o.titolo, VERT ? 50 : 46, 800, Z.w - 72, 30), 800, '#FFFFFF');
    (o.righe || []).forEach((r, i) => testo(c, r, Z.x + 36, y + 246 + i * 40, VERT ? 32 : 29, 600, 'rgba(255,255,255,.92)')); c.restore();
  }
  /* cartello finale della collana: frase della puntata, 112, corsi */
  function chiusura(c, t, T0, o) {
    const a = morb((t - T0) / 0.8); if (a <= 0) return 0;
    const cy = VERT ? 0 : -140, e = k => morb((t - T0 - 0.35 * k) / 0.5);
    c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(0,40,92,.80)'; c.fillRect(0, 0, W, H);
    c.globalAlpha = a * e(1); const riga = o.frase.split('\n'), corpo = VERT ? 62 : 66; riga.forEach((r, i) => testo(c, r, W / 2, (VERT ? 520 : 290) + i * corpo * 1.15, entra(c, r, corpo, 800, W - 2 * L.margine - 40), 800, '#FFFFFF', 'center'));
    c.globalAlpha = a * e(2); const y1 = VERT ? 760 : 470; c.fillStyle = KIT.giallo; c.fillRect(W / 2 - 60, y1 - 62, 120, 6);
    testo(c, 'In ogni emergenza chiama il 112', W / 2, y1 + 10, VERT ? 42 : 42, 800, KIT.giallo, 'center');
    c.globalAlpha = a * e(3); const y2 = VERT ? 910 : 590; 
    if (VERT) { testo(c, 'Impara il primo soccorso', W / 2, y2, 34, 700, '#FFFFFF', 'center'); testo(c, 'con la Misericordia di Ariccia', W / 2, y2 + 44, 34, 700, '#FFFFFF', 'center'); }
    else testo(c, 'Impara il primo soccorso con la Misericordia di Ariccia', W / 2, y2 + 30, 34, 700, '#FFFFFF', 'center');
    testo(c, '328 8105399', W / 2, y2 + (VERT ? 140 : 114), 64, 900, KIT.giallo, 'center');
    testo(c, 'oppure 06 933 3717', W / 2, y2 + (VERT ? 190 : 162), 30, 600, '#FFFFFF', 'center');
    testo(c, 'misericordia-ariccia.it/video-corsi', W / 2, y2 + (VERT ? 260 : 222), 30, 600, '#FFFFFF', 'center'); c.restore(); return a;
  }

  /* ---------- ciclo di disegno */
  const problemi = []; const telaCornice = document.getElementById('cornice');
  if (!VOCE && FRASI.length) problemi.push({ tipo: 'voce', dettagli: 'i sottotitoli non hanno ' + N + ' frasi' });
  /* dissolvenze vere: K.miscele.push({ mostra: acceso => …, o: () => opacità }). Nei fotogrammi di passaggio si disegna la scena
     intera con e senza ogni gruppo e si fondono le immagini: niente grana, niente pezzi che si tagliano a vicenda. */
  /* K.intero(g) (o un elenco di pezzi con la stessa presenza): un pezzo condiviso (vaso, bronco, cellula…) compare e sparisce come immagine intera. const I = K.intero(g); poi, nel suo
     aggiorna, vis = I(vis): restituisce 1 o 0 e la dissolvenza la fa miscele. Se in un fotogramma non viene aggiornato, non si vede. */
  let quadro = 0; const intero = g => { const s = { v: 0, q: -1 }, L = [].concat(g); L.forEach(x => { x.userData.intero = true; }); miscele.push({ mostra: a => { L.forEach(x => { x.visible = a; }); }, o: () => s.q === quadro ? s.v : 0 }); return vis => { s.v = clamp(vis); s.q = quadro; return vis > 0.01 ? 1 : 0; }; };
  /* organi pieni (opacità sopra 0,97: cervello, cuore, ossa…): quando sfumano si fondono come immagine intera. Abbassando la sola
     opacità si vedevano di colpo le facce interne. K.lon = quanto è presente il corpo intero (lo scrive torace.js a ogni fotogramma);
     dentro un organo che diventa trasparente (da 1 a 0,86) si fonde l'immagine piena con quella trasparente. Trovato nella puntata 4. */
  const stile = { lon: 1 }; let PEZZI = null;
  function pieni() {
    const G = {}, lon = clamp(stile.lon); for (const n in PARTI) { const m = PARTI[n], a = m && m.userData.a; if (a == null || a <= 0.004) continue;
      if (m.userData.mai) { if (lon > 0.004 && lon < 0.996) (G.corpo = G.corpo || { v: lon, L: [] }).L.push(on => { m.visible = on; m.material.opacity = Math.min(1, a / lon); }); continue; }   // velati: mentre il corpo torna entrano nella stessa immagine, così nulla si vede attraverso ciò che compare
      const conLon = a <= lon * 1.02, s = conLon ? a / lon : a, f0 = clamp((s - 0.86) / 0.11), f = f0 >= 1 || !conLon ? f0 : f0 * clamp((lon - 0.85) / 0.14), posa = (o, d) => { m.visible = true; m.material.opacity = o; m.material.depthWrite = d; };
      if (m.userData.unico && a < 0.996) { const k = 'u' + Math.round(a * 50); (G[k] = G[k] || { v: a, L: [] }).L.push(on => { if (on) posa(1, true); else m.visible = false; }); continue; }   // il cervello trasparente mostrerebbe le facce interne: sempre pieno, fuso alla sua opacità
      if (f >= 1 && !(conLon && lon < 0.996)) { posa(Math.min(a, 1), true); continue; } if (f <= 0) continue;
      const k = f >= 1 ? 'corpo' : 'f' + Math.round(f * 50); (G[k] = G[k] || { v: f >= 1 ? lon : f, L: [] }).L.push(f >= 1 ? on => { if (on) posa(1, true); else m.visible = false; } : on => on ? posa(conLon ? lon : 1, true) : posa(0.86 * (conLon ? lon : 1), false)); }
    if (!PEZZI) { PEZZI = new Map(); const mie = new Set(Object.values(PARTI).map(m => m.material)); scena.traverse(m => { if (m.isMesh && !Array.isArray(m.material) && m.material.userData.gestito != null && !mie.has(m.material)) PEZZI.set(m.material, (PEZZI.get(m.material) || []).concat(m)); }); }
    for (const [mat, L] of PEZZI) { const o = mat.opacity, viste = L.filter(m => m.visible); if (mat.userData.gestito !== quadro || mat.userData.vetro || o < 0.01 || !viste.length) continue; if (o >= 0.996) { mat.depthWrite = true; continue; }
      const k = 'p' + Math.round(o * 50); (G[k] = G[k] || { v: o, L: [] }).L.push(on => { mat.opacity = 1; mat.depthWrite = true; viste.forEach(m => { m.visible = on; }); }); }
    window.__fusioni = Math.max(window.__fusioni || 0, Object.keys(G).length);
    return Object.values(G).slice(0, 4).map(g => ({ v: g.v, mostra: on => g.L.forEach(x => x(on)) }));
  }
  const miscele = [], telaGL = document.getElementById('livello-scena'), misto = document.createElement('canvas'); let cm = null;
  function disegna3D() {
    const att = miscele.filter(m => { m.v = m.o(); m.mostra(m.v >= 0.996); return m.v > 0.004 && m.v < 0.996; }); att.push(...pieni());
    if (!att.length) { misto.style.display = 'none'; telaGL.style.visibility = 'visible'; disegnaScena(); return; }
    if (!cm) { misto.width = telaGL.width; misto.height = telaGL.height; misto.style.cssText = 'position:absolute;left:0;top:0;z-index:2;width:' + W + 'px;height:' + H + 'px'; telaGL.after(misto); cm = misto.getContext('2d', { colorType: 'float16' }); }
    cm.globalCompositeOperation = 'copy'; cm.globalAlpha = 1; cm.clearRect(0, 0, misto.width, misto.height); cm.globalCompositeOperation = 'lighter';
    for (let k = 0; k < 1 << att.length; k++) { let w = 1; att.forEach((m, i) => { const on = !!(k >> i & 1); m.mostra(on); w *= on ? m.v : 1 - m.v; }); if (w < 0.002) continue; disegnaScena(); cm.globalAlpha = w; cm.drawImage(telaGL, 0, 0); }
    misto.style.display = 'block'; telaGL.style.visibility = 'hidden';
  }
  /* ordine di disegno fisso: three.js misura il centro degli oggetti al primo fotogramma in cui li disegna, quindi con il render a
     blocchi l'ordine poteva cambiare fra un blocco e l'altro e un colore saltare di scatto; qui il centro si fissa prima. */
  function fissaOrdine() { scena.traverse(o => { if (!o.isMesh) return; if (o.isInstancedMesh) { if (!o.boundingSphere) o.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e3); o.frustumCulled = false; } else if (o.geometry && !o.geometry.boundingSphere) o.geometry.computeBoundingSphere(); }); }
  function avvia(SCENE, aggiorna, schede = [], controlla = null) {
    fissaOrdine();
    const quale = t => { let k = 0; SCENE.forEach((s, i) => { if (t >= s.inizio) k = i; }); return k; };
    const render = tempo => {
      const t = clamp(tempo, 0, TOTAL); U.uT.value = t; aperti.length = tasti.length = 0; stile.lon = 1; s2.clearRect(0, 0, W, H); quadro++;
      aggiorna(t, s2); if (!window.__senza3D) disegna3D();
      const k = quale(t); testata(s2, SCENE[k].nome);
      IMP.aggiorna(stato, t, { passoHUD: k, notaVisibile: true, hud: SCENE[k].nome });
      IMP.sottotitoli(stato, t, FRASI, { modo: 'parole' });
      for (const s of schede) { const attiva = t > s.inizio - 0.5 && t < s.fine + 0.5, p = attiva ? proietta(typeof s.punto === 'function' ? s.punto(t) : s.punto, s.gruppo) : null;
        const fissa = VERT ? s.fissaV : s.fissa, vs = fissa && p ? { dx: fissa[0] - p.x, dy: fissa[1] - p.y } : VERT && s.versoV ? s.versoV : s.verso;
        IMP.scheda(stato, t, { id: s.id, titolo: s.titolo, sotto: s.sotto, colore: s.colore, punto: p, verso: vs, inizio: s.inizio, fine: s.fine, visibile: !!p });
        if (s.anello && p) { const e = stato.schede[s.id]; if (e && e.geo && e.geo.fine) { const f = e.geo.fine, l = Math.hypot(f.x - p.x, f.y - p.y) || 1, r = s.anello;   // anello vuoto: quello che si indica resta visibile
          e.pallino.setAttribute('r', r); e.pallino.setAttribute('fill', 'none'); e.pallino.setAttribute('stroke', '#ffffff'); e.pallino.setAttribute('stroke-width', 4); for (const x of [e.ombra, e.riga]) { x.setAttribute('x1', (p.x + (f.x - p.x) / l * r).toFixed(1)); x.setAttribute('y1', (p.y + (f.y - p.y) / l * r).toFixed(1)); } } } }
      window.__t = t;
    };
    window.renderFrame = render; window.ETICHETTE = schede.map(s => ({ id: s.id, testo: s.titolo + ' ' + (s.sotto || ''), dura: s.fine - s.inizio, inizio: s.inizio }));
    const sovrapposti = () => { const e = aperti.filter(p => p[4] > 0.12), o = []; e.forEach((a, i) => e.slice(i + 1).forEach(b => { if (a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3]) o.push({ tipo: 'pannelli', dettagli: 'due schede accese una sull’altra' }); }));
      for (const s of schede) { const g = (stato.schede[s.id] || {}).geo; if (!g || !(window.__t > s.inizio + 0.3 && window.__t < s.fine - 0.2)) continue; for (const b of [...e, ...tasti.filter(p => p[4] > 0.5)]) if (g.x < b[0] + b[2] && b[0] < g.x + g.w && g.y < b[1] + b[3] && b[1] < g.y + g.h) o.push({ tipo: 'pannelli', dettagli: 'l’etichetta ' + s.id + ' copre una targa' }); } return o; };
    /* i globuli rossi sono sempre rossi: vivo con l'ossigeno, cupo senza, mai blu (1/1/2027). Vale per ogni geometria con userData.globulo */
    const _gl = new THREE.Color(), _gi = new THREE.Color(), _gh = {}, nonRossi = () => { const o = []; scena.traverseVisible(m => { if (!m.isMesh || m.userData.gemello || !m.geometry.userData.globulo || (m.material.transparent && m.material.opacity < 0.02)) return; const ic = m.instanceColor; for (let i = 0, n = ic ? m.count : 1; i < n; i++) { _gl.copy(m.material.color); if (ic) _gl.multiply(_gi.fromArray(ic.array, 3 * i)); _gl.getHSL(_gh, THREE.SRGBColorSpace); const g = _gh.h * 360; if ((g > 14 && g < 344) || _gh.s < 0.45) { o.push({ tipo: 'globuli', dettagli: 'un globulo rosso ha una tinta fuori dal rosso (#' + _gl.getHexString() + ')' }); break; } } }); return o; };
    /* due globuli che si attraversano: distanza dei centri minore della somma delle mezze larghezze lungo la congiungente (ellissoidi) */
    const _um = new THREE.Matrix4(), urtano = () => { const o = []; scena.traverseVisible(m => { if (!m.isInstancedMesh || m.userData.gemello || !m.geometry.userData.globulo || m.material.opacity < 0.3) return; const sp = m.geometry.attributes.aSpento, L = []; for (let i = 0; i < m.count; i++) { if (sp && sp.array[i] > 0.4) continue; m.getMatrixAt(i, _um); const e = _um.elements; if (Math.hypot(e[0], e[1], e[2]) > 1e-4) L.push(e.slice()); }
      let peggio = 1; const mezza = (e, x, y, z) => Math.hypot(e[0] * x + e[1] * y + e[2] * z, 0.5 * (e[4] * x + e[5] * y + e[6] * z), e[8] * x + e[9] * y + e[10] * z);
      for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { const a = L[i], b = L[j], x = b[12] - a[12], y = b[13] - a[13], z = b[14] - a[14], d = Math.hypot(x, y, z) || 1e-9, s = mezza(a, x / d, y / d, z / d) + mezza(b, x / d, y / d, z / d); peggio = Math.min(peggio, d / s); } if (peggio < 0.72) o.push({ tipo: 'urti', dettagli: 'due globuli rossi si attraversano (' + peggio.toFixed(2) + ')' }); }); return o; };
    /* salti: un pezzo che cambia modo di disegno (profondità) o compare/sparisce quando è già ben visibile cambia aspetto in un fotogramma.
       Gli organi di PARTI li fonde pieni(), i gruppi di K.intero li fonde miscele. Si confronta con il fotogramma prima (fitto.py). */
    const PRIMA = new Map(), fusi = new Set(Object.values(PARTI).filter(m => !m.userData.mai)); let tP = -9;
    const _b = new THREE.Vector3(), _k = new THREE.Vector3(), grande = m => { if (m.isInstancedMesh) return 1; m.updateWorldMatrix(true, false); const b = m.geometry.boundingSphere; if (!b) return 1; _b.copy(b.center).applyMatrix4(m.matrixWorld); _k.setFromMatrixScale(m.matrixWorld);
      const r = b.radius * Math.max(_k.x, _k.y, _k.z), dd = _b.distanceTo(camera.position); _b.project(camera); if (_b.z > 1 || Math.abs(_b.x) > 1.3 || Math.abs(_b.y) > 1.3) return -1; return clamp((r / Math.max(dd, 1e-6) * H / (2 * Math.tan(camera.fov * Math.PI / 360)) - 4) / 14); };   // quanto è grande a schermo
    const salti = () => { const o = {}, vicini = Math.abs(window.__t - tP) < 0.08; tP = window.__t; scena.traverse(m => { if (!m.isMesh || m.userData.gemello || fusi.has(m) || Array.isArray(m.material)) return; let v = true, im = false; for (let g = m; g; g = g.parent) { if (g.userData.intero || g.userData.miscela) im = true; if (!g.visible) v = false; }
      const q = [v ? m.material.opacity : 0, m.material.depthWrite, grande(m)], p = PRIMA.get(m); PRIMA.set(m, q); if (!vicini || window.__t < 0.1 || !p || im || p[2] < 0 || q[2] < 0 || m.material.userData.gestito >= 0) return; const nome = m.name || m.userData.nome || (m.geometry.type + ' #' + m.material.color.getHexString());
      if (p[0] > 0.15 && q[0] > 0.15 && p[1] !== q[1]) o['cambia aspetto: ' + nome] = 1; if (!m.isInstancedMesh && Math.abs(p[0] * p[2] - q[0] * q[2]) > 0.45) o['compare o sparisce di colpo: ' + nome] = 1; }); return Object.keys(o).map(k => ({ tipo: 'salto', dettagli: k })); };
    /* vuoto: per più di mezzo secondo niente da guardare, solo lo sfondo (puntata 29, 2/1/2027: 1,3 secondi di blu in un passaggio) */
    const _im = new THREE.Matrix4(); let tV = -1, tU = -9; const vuoto = () => { const t = window.__t; let c = aperti.some(p => p[4] > 0.3);
      if (!c) scena.traverseVisible(m => { if (c || !m.isMesh || [].concat(m.material)[0].opacity < 0.12) return; m.updateWorldMatrix(true, false);
        if (m.isInstancedMesh) { for (let i = 0, k = Math.max(1, Math.floor(m.count / 60)); i < m.count && !c; i += k) { m.getMatrixAt(i, _im); _k.setFromMatrixScale(_im); if (_k.x < 1e-5) continue; _b.setFromMatrixPosition(_im).applyMatrix4(m.matrixWorld); const d = _b.distanceTo(camera.position); _b.project(camera); c = _b.z < 1 && Math.abs(_b.x) < 0.95 && Math.abs(_b.y) < 0.95 && _k.x * m.matrixWorld.getMaxScaleOnAxis() * (m.geometry.boundingSphere ? m.geometry.boundingSphere.radius : 1) / d * H / (2 * Math.tan(camera.fov * Math.PI / 360)) > 5; } return; }
        if (!m.geometry.boundingSphere || m.geometry.attributes.position.version > 0) m.geometry.computeBoundingSphere(); const b = m.geometry.boundingSphere; _b.copy(b.center).applyMatrix4(m.matrixWorld); const px = b.radius * m.matrixWorld.getMaxScaleOnAxis() / Math.max(1e-9, _b.distanceTo(camera.position)) * H / (2 * Math.tan(camera.fov * Math.PI / 360)); _b.project(camera); c = _b.z < 1 && px > 45 && Math.abs(_b.x) < 0.95 + 2 * px / W && Math.abs(_b.y) < 0.95 + 2 * px / H; });
      if (c || t - tU > 0.3 || t < tU) tV = -1; if (!c && tV < 0) tV = t; tU = t; return !c && t - tV > 0.5 ? [{ tipo: 'vuoto', dettagli: 'niente da guardare, solo lo sfondo' }] : []; };
    /* senza disegno 3D i gruppi che sfumano interi restano nascosti: per controllarli si mostrano il tempo di guardarli */
    const conGruppi = f => { if (!window.__senza3D) return f(); const g = miscele.filter(x => x.o() > 0.02); g.forEach(x => x.mostra(true)); const q = f(); g.forEach(x => x.mostra(false)); return q; };
    if (window.__cercaSalti) window.__salti = () => salti().concat(conGruppi(vuoto));
    window.__controlli = () => conGruppi(() => IMP.controlli(stato).concat(problemi, sovrapposti(), nonRossi(), urtano(), controlla ? controlla(window.__t) : []));
    Promise.all([IMP.caricaFont(), new Promise(r => { if (stemma.complete) r(); else stemma.onload = r; })]).then(() => {
      render(0); window.CORNICE_ESITO = window.corniceSovrapposta(telaCornice, fondo); window.__ready = true; });
  }
  const SANGUE = { vivo: 0xd8342c, cupo: 0x86101f };   // globuli rossi con e senza ossigeno
  return { SANGUE, THREE, A, P, FRASI, KIT, clamp, mix, morb, liscia, fin, v3, S, F, TP, TOTAL, VOCE, VERT, W, H, L, U, scena, dentro, camera, geometria, prepara, std, parte, PARTI,
           opacita, riempi, telecamera, proietta, testo, entra, rett, pannello, azione, chiusura, simboli, avvia, miscele, stile, intero, sfuma, problemi, hash: M3.hash, renderer: vicino, distanza: () => camDist };
};
