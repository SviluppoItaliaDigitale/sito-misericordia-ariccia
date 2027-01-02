// vista3d.js: la scuola del Labirinto di evacuazione in 3D (three.js r160, copia locale del motore dei simulatori).
// Solo disegno: regole, punteggi e testi stanno in index.html, che chiama window.Lab3D (sync, errore, arrivo).
// Se WebGL manca, il computer è troppo lento o si preferisce, resta la mappa semplice: la griglia è sempre nella pagina.
import * as THREE from '../../motore-castelli/vendor/three.module.min.js';

const V = THREE.Vector3, PI = Math.PI;
const ferma = () => document.documentElement.classList.contains('a11y-pause-anim') || document.documentElement.classList.contains('a11y-pause-animations') ||
  !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
const caso = (r, c, k) => { const x = Math.sin(r * 127.1 + c * 311.7 + k * 74.7) * 43758.5453; return x - Math.floor(x); };
const dolce = (t) => t * t * (3 - 2 * t);

// ---------- materiali, forme e immagini disegnate qui
const mats = {};
function mat(c, ruv, met, em) { const k = [c, ruv, met, em].join(); if (!mats[k]) mats[k] = new THREE.MeshStandardMaterial({ color: c, roughness: ruv === undefined ? 0.75 : ruv, metalness: met || 0, emissive: em || '#000', emissiveIntensity: em ? 1 : 0 }); return mats[k]; }
const forme = {};
function smusso(w, h, d, r) { // parallelepipedo con gli spigoli arrotondati, centrato
  const k = [w, h, d, r].join(); if (forme[k]) return forme[k];
  const a = w / 2 - r, b = h / 2 - r, s = new THREE.Shape();
  s.moveTo(-a, -b - r); s.lineTo(a, -b - r); s.absarc(a, -b, r, -PI / 2, 0); s.lineTo(a + r, b); s.absarc(a, b, r, 0, PI / 2); s.lineTo(-a, b + r); s.absarc(-a, b, r, PI / 2, PI); s.lineTo(-a - r, -b); s.absarc(-a, -b, r, PI, PI * 1.5);
  const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(0.001, d - 2 * r), bevelEnabled: true, bevelSize: 0, bevelThickness: r, bevelSegments: 3, curveSegments: 5 }); g.translate(0, 0, -(d - 2 * r) / 2); g.computeVertexNormals();
  forme[k] = g; return g;
}
function pezzo(geo, m, x, y, z, ombra) { const o = new THREE.Mesh(geo, m); o.position.set(x || 0, y || 0, z || 0); o.castShadow = ombra !== false; o.receiveShadow = true; return o; }
function tela(w, h, disegna, srgb) { const c = document.createElement('canvas'); c.width = w; c.height = h; disegna(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); if (srgb !== false) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
const capsula = (r, l) => { const k = 'cap' + r + ',' + l; if (!forme[k]) forme[k] = new THREE.CapsuleGeometry(r, l, 5, 12); return forme[k]; };
const palla = (r) => { const k = 'pal' + r; if (!forme[k]) forme[k] = new THREE.SphereGeometry(r, 24, 18); return forme[k]; };
const cilindro = (a, b, h) => { const k = 'cil' + [a, b, h]; if (!forme[k]) forme[k] = new THREE.CylinderGeometry(a, b, h, 20); return forme[k]; };

const tPavimento = tela(512, 512, (g, w) => { // graniglia, come nei corridoi delle scuole: quattro mattonelle
  for (let i = 0; i < 4; i++) { const x = (i % 2) * w / 2, y = (i >> 1) * w / 2; g.fillStyle = ['#e9e2d3', '#e4dccb', '#e2dac9', '#ebe4d6'][i]; g.fillRect(x, y, w / 2, w / 2); }
  for (let i = 0; i < 2600; i++) { g.fillStyle = ['#b9a98c', '#8f8a80', '#f8f4ea', '#c98f6a', '#7d8a92'][i % 5]; g.globalAlpha = 0.25 + caso(i, 1, 2) * 0.45; const s = 1 + caso(i, 3, 1) * 3.2; g.beginPath(); g.ellipse(caso(i, 7, 1) * w, caso(i, 9, 4) * w, s, s * 0.6, caso(i, 2, 2) * 3, 0, 7); g.fill(); }
  g.globalAlpha = 1; g.strokeStyle = '#c3b8a2'; g.lineWidth = 3; g.strokeRect(0, 0, w / 2, w / 2); g.strokeRect(w / 2, w / 2, w / 2, w / 2); g.strokeRect(0, 0, w, w);
});
tPavimento.wrapS = tPavimento.wrapT = THREE.RepeatWrapping;
const tPrato = tela(256, 256, (g, w) => { g.fillStyle = '#6fa650'; g.fillRect(0, 0, w, w); for (let i = 0; i < 1500; i++) { g.strokeStyle = ['#5d9441', '#83b95f', '#76ad54', '#94c56c'][i % 4]; g.globalAlpha = 0.55; g.beginPath(); const x = caso(i, 1, 1) * w, y = caso(i, 2, 1) * w; g.moveTo(x, y); g.lineTo(x + caso(i, 3, 1) * 6 - 3, y - 4 - caso(i, 4, 1) * 5); g.stroke(); } });
tPrato.wrapS = tPrato.wrapT = THREE.RepeatWrapping;
const tNuvola = tela(128, 128, (g) => { for (let i = 0; i < 16; i++) { const a = i * 2.4, r = i * 1.7, x = 64 + Math.cos(a) * r, y = 64 + Math.sin(a) * r, q = g.createRadialGradient(x, y, 0, x, y, 34); q.addColorStop(0, 'rgba(255,255,255,.26)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); } });
const tAlone = tela(128, 128, (g) => { const q = g.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.35, 'rgba(255,255,255,.35)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); });
const tFreccia = tela(256, 256, (g) => { g.fillStyle = '#0a8f4f'; g.beginPath(); g.roundRect ? g.roundRect(14, 14, 228, 228, 34) : g.rect(14, 14, 228, 228); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(128, 46); g.lineTo(208, 132); g.lineTo(156, 132); g.lineTo(156, 210); g.lineTo(100, 210); g.lineTo(100, 132); g.lineTo(48, 132); g.closePath(); g.fill(); });
const tBacheca = [0, 1, 2].map((k) => tela(256, 160, (g) => { g.fillStyle = '#b98a57'; g.fillRect(0, 0, 256, 160); for (let i = 0; i < 9; i++) { g.save(); g.translate(26 + (i % 5) * 50 + caso(i, k, 1) * 8, 36 + Math.floor(i / 5) * 72 + caso(i, k, 2) * 10); g.rotate((caso(i, k, 3) - 0.5) * 0.25); g.fillStyle = ['#fffdf5', '#ffe08a', '#a9d8f5', '#f7b7a3', '#bfe5b0'][(i + k) % 5]; g.fillRect(-19, -24, 38, 48); g.fillStyle = ['#e0633f', '#2f7fb8', '#3f9a56', '#e3a72f'][(i * 3 + k) % 4]; g.beginPath(); if (i % 3 === 0) { g.arc(0, -4, 10, 0, 7); } else if (i % 3 === 1) { g.moveTo(-12, 8); g.lineTo(0, -14); g.lineTo(12, 8); } else g.rect(-11, -14, 22, 16); g.fill(); g.restore(); } }));

const condivise = [tPavimento, tPrato, tNuvola, tAlone, tFreccia].concat(tBacheca);

// ---------- personaggio: alunno di fantasia, tondo e con cinque dita per mano (pollice di due falangi, le altre di tre)
function creaMano(pelle, lato) {
  const g = new THREE.Group(), M = mat(pelle, 0.6);
  g.add(pezzo(smusso(0.05, 0.05, 0.026, 0.012), M, 0, -0.022, 0));
  const dito = (x, y, l, r, rot, n) => { const d = new THREE.Group(); d.position.set(x, y, 0); d.rotation.z = rot; d.userData.dito = n; for (let i = 0; i < n; i++) d.add(pezzo(capsula(r, l / n), M, 0, -(i + 0.5) * l / n, 0, false)); g.add(d); };
  [-0.019, -0.0065, 0.0065, 0.019].forEach((x, i) => dito(x, -0.044, [0.026, 0.031, 0.029, 0.023][i], 0.0062, x * 3, 3)); dito(-lato * 0.026, -0.016, 0.024, 0.0075, -lato * 0.75, 2);
  if (g.children.filter((o) => o.userData.dito).length !== 5) throw new Error('mano senza cinque dita');
  return g;
}
const FIGURE = {
  maestro: { maglia:'#0b6380', pantalone:'#304d5b', pelle:'#b97b52', capelli:'#302824', adulto:true, tipo:1 },
  maestra: { maglia:'#7047a1', pantalone:'#405363', pelle:'#e2b48a', capelli:'#4a3326', adulto:true, tipo:2 },
  alunno: { maglia:'#f2b61f', pantalone:'#2f5f98', pelle:'#e8b48c', capelli:'#4a2c1a', adulto:false, tipo:0 },
  alunna: { maglia:'#14775d', pantalone:'#315b81', pelle:'#bd855a', capelli:'#302824', adulto:false, tipo:3 },
  compagno: { maglia:'#d97728', pantalone:'#365a9e', pelle:'#d6a177', capelli:'#4a2c1a', adulto:false, tipo:1 },
  assistenza: { maglia:'#6d82ad', pantalone:'#45536b', pelle:'#e4ae88', capelli:'#3b2822', adulto:false, tipo:2 }
};
function creaAlunno(ruolo) {
  const fig=FIGURE[ruolo]||FIGURE.alunno;
  const g = new THREE.Group(), corpo = new THREE.Group(); g.add(corpo);
  const pelle = fig.pelle, maglia = mat(fig.maglia, 0.8), jeans = mat(fig.pantalone, 0.85), capelli = mat(fig.capelli, 0.65);
  corpo.add(pezzo(capsula(0.115, 0.13), maglia, 0, 0.42, 0)); corpo.add(pezzo(cilindro(0.118, 0.12, 0.06), jeans, 0, 0.3, 0));
  const testa = new THREE.Group(); testa.position.y = 0.72; corpo.add(testa);
  const cranio = pezzo(palla(0.165), mat(pelle, 0.6)); cranio.scale.set(1, 0.98, 0.95); testa.add(cranio);
  const calotta = pezzo(new THREE.SphereGeometry(0.177, 28, 18, 0, PI * 2, 0, PI * 0.52), capelli, 0, 0.012, -0.012); calotta.rotation.x = -0.32; testa.add(calotta);
  if (fig.tipo === 2 || fig.tipo === 3) { const dietro=pezzo(palla(0.135),capelli,0,-0.025,-0.095); dietro.scale.set(.85,1.25,.78); testa.add(dietro); }
  if (fig.tipo === 1) { const ciuffo=pezzo(palla(0.045),capelli,.04,.14,.08); ciuffo.scale.set(1.5,.7,1); testa.add(ciuffo); }
  if (fig.adulto) { corpo.add(pezzo(smusso(.075,.085,.014,.006),mat('#f6f7f5',.7),0,.41,.13,false)); corpo.add(pezzo(smusso(.028,.014,.016,.005),mat('#003F85',.8),0,.46,.13,false)); }
  for (let i = 0; i < 5; i++) { const cf = pezzo(palla(0.05), capelli, -0.09 + i * 0.045, 0.105 - Math.abs(i - 2) * 0.012, 0.118); cf.scale.set(1, 0.65, 0.7); testa.add(cf); }
  for (const l of [-1, 1]) {
    testa.add(pezzo(palla(0.034), mat(pelle, 0.6), l * 0.162, -0.012, 0)); const oc = pezzo(palla(0.026), mat('#1d1712', 0.15), l * 0.058, 0.0, 0.146, false); oc.scale.set(0.8, 1.15, 0.5); testa.add(oc);
    testa.add(pezzo(palla(0.008), mat('#ffffff', 0.2, 0, '#ffffff'), l * 0.058 + 0.007, 0.012, 0.16, false)); const g1 = pezzo(palla(0.026), mat('#ee9c85', 0.8), l * 0.098, -0.05, 0.12, false); g1.scale.set(1, 0.6, 0.35); testa.add(g1);
  }
  testa.add(pezzo(palla(0.018), mat('#dda17b', 0.6), 0, -0.028, 0.16, false)); const boc = pezzo(new THREE.TorusGeometry(0.03, 0.006, 8, 16, PI), mat('#a34b3c', 0.6), 0, -0.058, 0.143, false); boc.rotation.set(-0.35, 0, PI); testa.add(boc);
  const arti = { b: [], g: [] };
  for (const l of [-1, 1]) {
    const br = new THREE.Group(); br.position.set(l * 0.135, 0.52, 0); br.rotation.z = l * 0.22; br.add(pezzo(capsula(0.036, 0.075), maglia, 0, -0.05, 0)); const av = new THREE.Group(); av.position.y = -0.105; av.add(pezzo(capsula(0.028, 0.06), mat(pelle, 0.6), 0, -0.035, 0)); const m = creaMano(pelle, l); m.position.y = -0.082; m.rotation.y = -l * PI / 2.4; av.add(m); av.rotation.x = -0.45; br.add(av); corpo.add(br); arti.b.push(br);
    const ga = new THREE.Group(); ga.position.set(l * 0.06, 0.29, 0); ga.add(pezzo(capsula(0.05, 0.1), jeans, 0, -0.08, 0)); const gi = new THREE.Group(); gi.position.y = -0.14; gi.add(pezzo(capsula(0.043, 0.06), jeans, 0, -0.05, 0)); const sc = pezzo(smusso(0.085, 0.055, 0.15, 0.024), mat('#d8402b', 0.5), 0, -0.118, 0.025); gi.add(sc); gi.add(pezzo(smusso(0.09, 0.02, 0.156, 0.009), mat('#ffffff', 0.7), 0, -0.14, 0.025)); ga.add(gi); corpo.add(ga); arti.g.push([ga, gi]);
  }
  corpo.scale.setScalar(fig.adulto?1.38:1.12); g.userData = { corpo, testa, arti }; return g;
}

// ---------- fuoco: fiamme calcolate dalla scheda grafica
const matFuoco = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { t: { value: 0 } },
  vertexShader: 'varying vec2 u; varying float s; void main(){ u=uv; vec4 o=modelMatrix*vec4(0.,0.,0.,1.); s=o.x*3.1+o.z*1.7; vec4 c=viewMatrix*o; c.xyz+=vec3(position.x,position.y*.93,position.y*.36); gl_Position=projectionMatrix*c; }',
  fragmentShader: `varying vec2 u; varying float s; uniform float t;
  float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
  float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
  float fb(vec2 p){ return n(p)*.55+n(p*2.1)*.3+n(p*4.3)*.15; }
  void main(){ vec2 p=vec2((u.x-.5)*2.,u.y); float q=fb(vec2(p.x*2.6+s,p.y*2.6-t*2.3)); float q2=fb(vec2(p.x*5.+s,p.y*4.-t*3.6));
    p.x+=(q-.5)*.75*p.y; float w=(1.-p.y)*(.62+.25*sin(p.y*3.)); float d=1.-abs(p.x)/max(w,.001); float f=d*1.25+(q2-.5)*1.3*p.y-p.y*.42;
    f*=smoothstep(0.,.07,p.y); float a=smoothstep(.12,.34,f); vec3 c=mix(vec3(.86,.11,.02),vec3(1.,.46,.05),smoothstep(.2,.5,f)); c=mix(c,vec3(1.,.83,.28),smoothstep(.45,.8,f)); c=mix(c,vec3(1.,.98,.82),smoothstep(.8,1.1,f)); gl_FragColor=vec4(c*1.25,a*.96);
  #include <colorspace_fragment>
  }` });

// ---------- scena
function crea(contenitore) {
  let R; try { R = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' }); } catch (e) { return null; }
  R.outputColorSpace = THREE.SRGBColorSpace; R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 0.92; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
  R.domElement.className = 'lab-tela'; R.domElement.setAttribute('aria-hidden', 'true'); contenitore.appendChild(R.domElement);
  const scena = new THREE.Scene(), cam = new THREE.PerspectiveCamera(32, 1, 0.1, 90);
  scena.background = new THREE.Color('#bfe0f2'); scena.fog = new THREE.Fog('#bfe0f2', 34, 70);
  { // luce d'ambiente ricavata da una piccola stanza: dà i riflessi a pavimento, metallo e scarpe
    const st = new THREE.Scene(); st.background = new THREE.Color('#4d6273'); const pan = (x, y, z, w, h, c, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); st.add(m); };
    pan(0, 8, 0, 12, 12, '#dcebf7', 0.9); pan(-8, 4, 5, 6, 6, '#ffdca6', 2.6); pan(8, 3, -4, 8, 5, '#8fb9e2', 0.8); pan(0, -6, 0, 20, 20, '#6d6450', 0.35);
    const pm = new THREE.PMREMGenerator(R); scena.environment = pm.fromScene(st, 0.03).texture; pm.dispose();
  }
  const sole = new THREE.DirectionalLight('#ffdfae', 3.1); sole.castShadow = true; sole.shadow.mapSize.set(2048, 2048); sole.shadow.bias = -0.0004; sole.shadow.normalBias = 0.025; sole.shadow.radius = 5; scena.add(sole, sole.target);
  scena.add(new THREE.HemisphereLight('#dcefff', '#8d7a5c', 0.5));
  const carica = new THREE.TextureLoader(), segnale = (u) => { const t = carica.load(u); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
  const sRaccolta = segnale('/giochi/comune/pittogrammi/iso7010/punto-raccolta.svg'), sAscensore = segnale('/giochi/comune/pittogrammi/arasaac/ascensore.png');

  const modelliGiocatore = {}; let ruoloGiocatore='alunno';
  let mondo = null, stato = null, alunno = modelliGiocatore.alunno=creaAlunno('alunno'), tempo = 0, prec = 0, viva = true, visibile = true, lento = 0, quadri = 0, livello = 0;
  let fuochi = [], fumi = [], vivi = [], orme = null, coriandoli = null, festa = 0, volo = 0;
  let persone=[], seguito=null, limiteOrme=200;
  const gioc = { x: 0, z: 0, da: null, a: null, k: 1, rot: 0, rotA: 0, passo: 0, urto: 0, ux: 0, uz: 0 }, mira = new V(), camP = new V(); let scossa = 0;
  const m4 = new THREE.Matrix4(), q0 = new THREE.Quaternion(), uno = new V(1, 1, 1);

  function istanze(geo, m, punti, ombra) { if (!punti.length) return; const im = new THREE.InstancedMesh(geo, m, punti.length); punti.forEach((p, i) => { im.setMatrixAt(i, m4.compose(new V(p[0], p[1], p[2]), p[3] || q0, p[4] || uno)); if (p[5]) im.setColorAt(i, new THREE.Color(p[5])); }); im.castShadow = ombra !== false; im.receiveShadow = true; im.frustumCulled = false; mondo.add(im); }
  const HM = 0.6;

  function scuola(M) {
    const nr = M.length, nc = M[0].length, muri = [], cime = [], fasce = [], zoccoli = [], arm = [], arm2 = [], man = [];
    // giardino intorno: la scuola è aperta in alto, come un plastico
    const tp = tPrato.clone(); tp.repeat.set(30, 30); tp.needsUpdate = true; const prato = pezzo(new THREE.PlaneGeometry(90, 90), new THREE.MeshStandardMaterial({ map: tp, roughness: 1 }), nc / 2, -0.12, nr / 2, false); prato.rotation.x = -PI / 2; mondo.add(prato);
    mondo.add(pezzo(smusso(nc + 0.9, 0.16, nr + 0.9, 0.06), mat('#cfc6b6', 0.95), (nc - 1) / 2, -0.09, (nr - 1) / 2));
    const tf = tPavimento.clone(); tf.repeat.set(nc / 2, nr / 2); tf.needsUpdate = true; const pav = pezzo(new THREE.PlaneGeometry(nc, nr), new THREE.MeshStandardMaterial({ map: tf, roughness: 0.32, metalness: 0.02, envMapIntensity: 0.9 }), (nc - 1) / 2, 0, (nr - 1) / 2, false); pav.rotation.x = -PI / 2; mondo.add(pav);
    for (let r = 0; r < nr; r++) for (let c = 0; c < nc; c++) {
      const ch = M[r][c];
      if (ch === '#') {
        muri.push([c, HM / 2, r]); cime.push([c, HM + 0.018, r]); fasce.push([c, 0.13, r]); zoccoli.push([c, 0.03, r]);
        if (r + 1 < nr && M[r + 1][c] !== '#') arredo(r, c, arm, arm2, man);
      } else cella(ch, r, c);
    }
    istanze(new THREE.BoxGeometry(1, HM, 1), mat('#f4e3c3', 0.9), muri); istanze(new THREE.BoxGeometry(1, 0.036, 1), mat('#3f8ba5', 0.7), cime); tetti(M);
    istanze(new THREE.BoxGeometry(1.012, 0.26, 1.012), mat('#e58a3c', 0.6), fasce, false); istanze(new THREE.BoxGeometry(1.03, 0.06, 1.03), mat('#7a4220', 0.6), zoccoli, false);
    istanze(smusso(0.27, 0.5, 0.1, 0.018), new THREE.MeshStandardMaterial({ color: '#fff', roughness: 0.35, metalness: 0.25 }), arm); istanze(new THREE.BoxGeometry(0.15, 0.012, 0.004), mat('#233038', 0.6), arm2, false); istanze(smusso(0.016, 0.07, 0.02, 0.007), mat('#e8eef0', 0.2, 0.9), man, false);
    for (let i = 0; i < 46; i++) { // alberi e cespugli fuori dalla scuola, mai davanti alla visuale
      const lato = i % 3, a = caso(i, 1, 9), b = 1.3 + caso(i, 2, 9) * 5; let x, z; if (lato === 0) { x = -1.2 - b; z = a * (nr + 4) - 3; } else if (lato === 1) { x = nc + b; z = a * (nr + 4) - 3; } else { x = a * (nc + 10) - 5; z = -1.6 - b; }
      caso(i, 5, 5) > 0.45 ? albero(x, z, 0.75 + caso(i, 6, 1) * 0.6, i) : cespuglio(x, z, i);
    }
    for (let i = 0; i < Math.ceil(nc / 2.2); i++) cespuglio(i * 2.2 + caso(i, 1, 4) * 0.7 - 0.3, nr + 0.75, i + 60);
  }
  function tetti(M) { // cordolo chiaro solo sul bordo vero dei tetti; sopra, lucernari, pannelli solari e vasi
    const oriz = [], vert = [], vuoto = (r, c) => !M[r] || M[r][c] === undefined || M[r][c] !== '#';
    M.forEach((riga, r) => riga.forEach((ch, c) => {
      if (ch !== '#') return; const y = HM + 0.045;
      for (const l of [-1, 1]) { if (vuoto(r + l, c)) oriz.push([c, y, r + l * 0.475]); if (vuoto(r, c + l)) vert.push([c + l * 0.475, y, r]); }
      const q = caso(r, c, 11), g = new THREE.Group(); g.position.set(c, HM + 0.036, r);
      if (q < 0.1) { g.add(pezzo(smusso(0.56, 0.07, 0.56, 0.02), mat('#e9e4d6', 0.7), 0, 0.03, 0)); g.add(pezzo(smusso(0.46, 0.03, 0.46, 0.012), mat('#a9dcf5', 0.08, 0.1, '#1d4c63'), 0, 0.07, 0)); } else if (q < 0.22) { const p = new THREE.Group(); p.rotation.x = 0.28; p.position.y = 0.12; p.add(pezzo(smusso(0.78, 0.03, 0.6, 0.01), mat('#c9d2d8', 0.3, 0.7), 0, 0, 0)); for (let i = 0; i < 6; i++) p.add(pezzo(new THREE.BoxGeometry(0.23, 0.01, 0.26), mat('#17335e', 0.18, 0.4), -0.25 + (i % 3) * 0.25, 0.018, i < 3 ? -0.14 : 0.14, false)); g.add(p); } else if (q < 0.29) { for (const x of [-0.2, 0.2]) { g.add(pezzo(cilindro(0.11, 0.085, 0.13), mat('#c8683f', 0.85), x, 0.06, 0.05)); g.add(pezzo(new THREE.IcosahedronGeometry(0.15, 2), mat(x < 0 ? '#5d9f45' : '#74b352', 0.95), x, 0.22, 0.05)); } } else return;
      mondo.add(g);
    }));
    istanze(new THREE.BoxGeometry(1, 0.06, 0.05), mat('#f3ead6', 0.7), oriz); istanze(new THREE.BoxGeometry(0.05, 0.06, 1), mat('#f3ead6', 0.7), vert);
  }
  function albero(x, z, s, i) { const g = new THREE.Group(); g.position.set(x, -0.12, z); g.scale.setScalar(s); g.add(pezzo(cilindro(0.09, 0.14, 0.9), mat('#7b5636', 0.95), 0, 0.45, 0)); const v = ['#4f8f3f', '#5d9f45', '#6fae4b'][i % 3]; [[0, 1.35, 0, 0.55], [0.32, 1.12, 0.1, 0.38], [-0.3, 1.18, -0.08, 0.4], [0.06, 1.72, -0.05, 0.36]].forEach((p) => { const f = pezzo(new THREE.IcosahedronGeometry(p[3], 2), mat(v, 0.95), p[0], p[1], p[2]); f.scale.y = 0.9; g.add(f); }); g.userData.onda = i; vivi.push((t) => { g.rotation.z = Math.sin(t * 0.9 + i) * 0.018; }); mondo.add(g); }
  function cespuglio(x, z, i) { const g = new THREE.Group(); g.position.set(x, -0.1, z); for (let k = 0; k < 3; k++) { const f = pezzo(new THREE.IcosahedronGeometry(0.2 + caso(i, k, 3) * 0.1, 2), mat(['#5f9a48', '#72ad52'][i % 2], 0.95), (k - 1) * 0.2, 0.12, caso(i, k, 6) * 0.12); g.add(f); } if (i % 3 === 0) for (let k = 0; k < 4; k++) g.add(pezzo(palla(0.035), mat(['#f4c33d', '#ee7f6b'][i % 2], 0.7), k * 0.13 - 0.2, 0.32, 0.14, false)); mondo.add(g); }
  function arredo(r, c, arm, arm2, man) { // parete che guarda chi gioca: armadietti, finestre, bacheche, appendiabiti
    const q = caso(r, c, 1), z = r + 0.506;
    if (q < 0.36) { const col = [['#e8743b', '#f0b13c', '#e8743b'], ['#3f8fc4', '#69b3dc', '#3f8fc4'], ['#4fa56a', '#8cc665', '#4fa56a']][Math.floor(caso(r, c, 4) * 3)]; for (let k = -1; k <= 1; k++) { arm.push([c + k * 0.29, 0.27, z + 0.05, null, null, col[k + 1]]); for (let j = 0; j < 3; j++) arm2.push([c + k * 0.29, 0.45 - j * 0.03, z + 0.103]); man.push([c + k * 0.29 + 0.09, 0.3, z + 0.108]); } } else if (q < 0.6) { // finestra
      mondo.add(pezzo(smusso(0.66, 0.34, 0.05, 0.02), mat('#ffffff', 0.5), c, 0.4, z + 0.012, false)); const v = pezzo(new THREE.PlaneGeometry(0.58, 0.26), mat('#a8d8f0', 0.08, 0.1, '#4c7f99'), c, 0.4, z + 0.04, false); mondo.add(v); mondo.add(pezzo(new THREE.BoxGeometry(0.022, 0.26, 0.02), mat('#fff', 0.5), c, 0.4, z + 0.045, false)); mondo.add(pezzo(smusso(0.72, 0.03, 0.12, 0.012), mat('#f3ead8', 0.6), c, 0.235, z + 0.05));
      if (caso(r, c, 7) > 0.4) { mondo.add(pezzo(cilindro(0.05, 0.038, 0.07), mat('#c8683f', 0.8), c + 0.2, 0.285, z + 0.06)); mondo.add(pezzo(palla(0.06), mat('#5ba04c', 0.9), c + 0.2, 0.36, z + 0.06)); }
    } else if (q < 0.8) { mondo.add(pezzo(smusso(0.72, 0.36, 0.035, 0.014), mat('#8a5f3a', 0.7), c, 0.4, z + 0.01, false)); mondo.add(pezzo(new THREE.PlaneGeometry(0.66, 0.31), new THREE.MeshStandardMaterial({ map: tBacheca[Math.floor(caso(r, c, 5) * 3)], roughness: 0.9 }), c, 0.4, z + 0.03, false)); } else if (q < 0.93) { mondo.add(pezzo(smusso(0.76, 0.06, 0.03, 0.012), mat('#b98a57', 0.7), c, 0.52, z + 0.01, false)); [['#d8533b', -0.24], ['#f2c14a', 0], ['#4a83bd', 0.25]].forEach((g) => { const b = pezzo(smusso(0.17, 0.3, 0.07, 0.03), mat(g[0], 0.95), c + g[1], 0.35, z + 0.045); mondo.add(b); }); }
  }
  const cartello = (t, w, h) => pezzo(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, roughness: 0.5, transparent: true }), 0, 0, 0, false);
  function cella(ch, r, c) {
    const g = new THREE.Group(); g.position.set(c, 0, r); mondo.add(g);
    if (ch === 'S') { g.add(pezzo(smusso(0.86, 0.02, 0.86, 0.009), mat('#4a83bd', 0.95), 0, 0.006, 0)); g.add(pezzo(smusso(0.72, 0.022, 0.72, 0.009), mat('#6aa3d8', 0.95), 0, 0.01, 0)); } else if (ch === 'E') {
      const tq = tPrato.clone(); tq.needsUpdate = true; const p = pezzo(new THREE.PlaneGeometry(1, 1), new THREE.MeshStandardMaterial({ map: tq, roughness: 1 }), 0, 0.012, 0, false); p.rotation.x = -PI / 2; g.add(p);
      g.add(pezzo(cilindro(0.022, 0.022, 1.15), mat('#aeb8bd', 0.3, 0.8), 0.33, 0.575, -0.33)); g.add(pezzo(smusso(0.54, 0.54, 0.03, 0.013), mat('#fff', 0.5), 0.2, 1.12, -0.31)); const s = cartello(sRaccolta, 0.5, 0.5); s.position.set(0.2, 1.12, -0.292); g.add(s);
      const an = new THREE.Mesh(new THREE.RingGeometry(0.34, 0.42, 48), new THREE.MeshBasicMaterial({ color: '#19c46b', transparent: true, opacity: 0.8, depthWrite: false })); an.rotation.x = -PI / 2; an.position.y = 0.03; g.add(an); const lu = new THREE.Sprite(new THREE.SpriteMaterial({ map: tAlone, color: '#5dffa8', transparent: true, opacity: 0.32, depthWrite: false, blending: THREE.AdditiveBlending })); lu.scale.set(1.5, 1.5, 1); lu.position.y = 0.25; g.add(lu);
      vivi.push((t) => { const k = 1 + Math.sin(t * 2.4) * 0.09; an.scale.set(k, k, 1); an.material.opacity = 0.6 + Math.sin(t * 2.4) * 0.25; });
    } else if (ch === 'X') { // rampa di scale con corrimano e strisce antiscivolo
      const vuoto = pezzo(new THREE.PlaneGeometry(0.92, 0.98), mat('#41535f', 0.9), 0, 0.004, 0, false); vuoto.rotation.x = -PI / 2; g.add(vuoto);
      for (let i = 0; i < 6; i++) { const y = 0.13 - i * 0.022; g.add(pezzo(smusso(0.76, y, 0.165, 0.008), mat(i % 2 ? '#6d8494' : '#5b7181', 0.7), 0, y / 2, -0.41 + i * 0.163)); g.add(pezzo(new THREE.BoxGeometry(0.76, 0.006, 0.028), mat('#f6c90e', 0.6, 0, '#5a4700'), 0, y + 0.002, -0.41 + i * 0.163 + 0.064, false)); }
      for (const l of [-1, 1]) { const co = pezzo(capsula(0.018, 0.9), mat('#0b8f51', 0.35, 0.1), l * 0.43, 0.42, 0); co.rotation.x = PI / 2 + 0.11; g.add(co); for (const zz of [-0.4, 0, 0.4]) g.add(pezzo(cilindro(0.012, 0.012, 0.42), mat('#c3ccd1', 0.25, 0.85), l * 0.43, 0.21, zz)); }
    } else if (ch === 'A') { // ascensore: porte d'acciaio, luce rossa e divieto
      g.add(pezzo(smusso(0.98, 0.9, 0.9, 0.03), mat('#59656d', 0.5, 0.4), 0, 0.45, -0.03)); for (const l of [-1, 1]) g.add(pezzo(smusso(0.36, 0.7, 0.04, 0.01), mat('#cfd7db', 0.22, 0.85), l * 0.19, 0.37, 0.425)); g.add(pezzo(new THREE.BoxGeometry(0.008, 0.68, 0.045), mat('#1c2326', 0.8), 0, 0.37, 0.427, false));
      const tetto = cartello(sAscensore, 0.5, 0.5); tetto.rotation.x = -PI / 2; tetto.position.set(0, 0.915, -0.02); const base = pezzo(new THREE.CircleGeometry(0.4, 40), mat('#ffffff', 0.6), 0, 0.905, -0.02, false); base.rotation.x = -PI / 2; const an = pezzo(new THREE.RingGeometry(0.33, 0.41, 48), mat('#d3202a', 0.5, 0, '#5a0408'), 0, 0.922, -0.02, false); an.rotation.x = -PI / 2; const ba = pezzo(new THREE.PlaneGeometry(0.075, 0.68), mat('#d3202a', 0.5, 0, '#5a0408'), 0, 0.923, -0.02, false); ba.rotation.set(-PI / 2, 0, PI / 4); g.add(base, tetto, an, ba);
      const sp = pezzo(smusso(0.13, 0.05, 0.03, 0.012), new THREE.MeshStandardMaterial({ color: '#ff3b30', emissive: '#ff2018', emissiveIntensity: 2 }), 0, 0.79, 0.43, false); g.add(sp); vivi.push((t) => { sp.material.emissiveIntensity = 1.4 + Math.sin(t * 3) * 0.9; });
    } else if (ch === 'B') { // zaino caduto e sedia rovesciata
      const z = new THREE.Group(); z.position.set(-0.17, 0.13, 0.15); z.rotation.set(-1.15, 0.5, 0.15); z.add(pezzo(smusso(0.3, 0.38, 0.17, 0.07), mat('#d3493a', 0.85), 0, 0, 0)); z.add(pezzo(smusso(0.22, 0.17, 0.08, 0.03), mat('#a93427', 0.85), 0, -0.07, 0.1)); z.add(pezzo(new THREE.TorusGeometry(0.045, 0.012, 8, 18), mat('#7d231a', 0.8), 0, 0.2, 0)); z.add(pezzo(smusso(0.05, 0.012, 0.012, 0.004), mat('#f6c90e', 0.4, 0.5), 0.05, 0.02, 0.145, false)); g.add(z);
      const s = new THREE.Group(); s.position.set(0.13, 0.2, -0.12); s.rotation.set(0.1, -0.6, 1.45); const le = mat('#d79a52', 0.6), fe = mat('#3f6f87', 0.35, 0.6); s.add(pezzo(smusso(0.34, 0.03, 0.32, 0.013), le, 0, 0, 0)); s.add(pezzo(smusso(0.34, 0.17, 0.025, 0.011), le, 0, 0.3, -0.17)); for (const a of [-1, 1]) { s.add(pezzo(cilindro(0.013, 0.013, 0.32), fe, a * 0.15, -0.16, 0.13)); s.add(pezzo(cilindro(0.013, 0.013, 0.7), fe, a * 0.15, 0.03, -0.16)); } g.add(s);
    } else if (ch === 'N' || ch === 'H') {
      // Persone sulla via percorribile: non bloccano né obbligano a soccorrerle.
      const persona=creaAlunno(ch==='H'?'assistenza':'compagno');persona.scale.setScalar(.85);
      persona.position.set(ch==='H'?-.23:.14,0,0);g.add(persona);
      if(ch==='H'){const adulto=creaAlunno(((r+c)>>1)%2?'maestro':'maestra');adulto.scale.setScalar(.85);adulto.position.set(.23,0,0);g.add(adulto);}
      persone.push({r,c,ch,g,persona});
    } else if (ch === 'F') {
      g.add(pezzo(cilindro(0.2, 0.15, 0.28), mat('#4c565c', 0.55, 0.5), 0, 0.14, 0)); g.add(pezzo(cilindro(0.215, 0.215, 0.025), mat('#2f373b', 0.6, 0.4), 0, 0.28, 0));
      const f = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 1.25).translate(0, 0.58, 0), matFuoco); f.position.set(0, 0.16, 0.06); f.renderOrder = 5; f.frustumCulled = false; g.add(f); const f2 = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.75).translate(0, 0.35, 0), matFuoco); f2.position.set(0.17, 0.03, 0.24); f2.renderOrder = 6; f2.frustumCulled = false; g.add(f2);
      const al = new THREE.Sprite(new THREE.SpriteMaterial({ map: tAlone, color: '#ff7a22', transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending })); al.scale.set(2.5, 2.5, 1); al.position.y = 0.4; g.add(al); const lu = new THREE.PointLight('#ff7a2a', 5, 4, 1.7); lu.position.set(0, 0.8, 0.2); g.add(lu);
      const bru = new THREE.Mesh(new THREE.CircleGeometry(0.46, 32), new THREE.MeshBasicMaterial({ map: tAlone, color: '#1a0f08', transparent: true, opacity: 0.75, depthWrite: false })); bru.rotation.x = -PI / 2; bru.position.y = 0.005; g.add(bru);
      const pf = []; for (let i = 0; i < 7; i++) { const s = nube('#55504d', 0.5); s.userData.k = i / 7; g.add(s); pf.push(s); } fuochi.push({ al, lu, pf, s: r * 7 + c });
    } else if ('UDLR'.indexOf(ch) >= 0) { const f = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.8), new THREE.MeshStandardMaterial({ map: tFreccia, emissive: '#ffffff', emissiveMap: tFreccia, emissiveIntensity: 0.5, transparent: true, roughness: 0.4 })); f.rotation.set(-PI / 2, 0, { U: 0, D: PI, L: PI / 2, R: -PI / 2 }[ch]); f.position.y = 0.012; g.add(f); vivi.push((t) => { f.material.emissiveIntensity = 0.45 + Math.sin(t * 2.6) * 0.3; }); }
  }
  function nube(c, o) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tNuvola, color: c, transparent: true, opacity: o, depthWrite: false })); s.renderOrder = 8; return s; }
  function aggiungiFumo(r, c) { const g = new THREE.Group(); g.position.set(c, 0, r); const l = []; for (let i = 0; i < 9; i++) { const s = nube(['#8b8885', '#a19e9b', '#75716e'][i % 3], 0); s.userData = { a: i * 2.4, r: 0.1 + caso(i, r, c) * 0.24, y: 0.12 + caso(i, c, r) * 0.5, d: 0.75 + caso(i, 4, c) * 0.4 }; g.add(s); l.push(s); } mondo.add(g); fumi.push({ g, l, n: 0, s: r + c, r, c }); }
  function lascia() { // libera la memoria grafica dello scenario; forme, materiali e immagini condivisi restano nelle cache
    if (!mondo) return; scena.remove(mondo);
    const tieniForme = new Set(Object.values(forme)), tieniMat = new Set(Object.values(mats).concat(matFuoco)), tieniImg = new Set(condivise.concat(sRaccolta, sAscensore));
    mondo.traverse((o) => {
      if (o.isInstancedMesh) o.dispose(); if (o.geometry && !o.isSprite && !tieniForme.has(o.geometry)) o.geometry.dispose();
      if (!o.material || tieniMat.has(o.material)) return; if (o.material.map && !tieniImg.has(o.material.map)) o.material.map.dispose(); o.material.dispose();
    });
    if (coriandoli) { scena.remove(coriandoli); coriandoli.geometry.dispose(); coriandoli.material.dispose(); coriandoli = null; }
  }

  function costruisci(s) {
    lascia(); mondo = new THREE.Group(); scena.add(mondo); fuochi = []; fumi = []; vivi = []; festa = 0; persone=[]; seguito=null;
    scuola(s.mappa); const nr = s.mappa.length, nc = s.mappa[0].length, D = Math.max(nr, nc) * 0.72 + 2;
    sole.position.set(nc / 2 - 7, 13, nr / 2 + 6); sole.target.position.set(nc / 2, 0, nr / 2); const sc = sole.shadow.camera; sc.left = -D; sc.right = D; sc.top = D; sc.bottom = -D; sc.near = 1; sc.far = Math.max(34,Math.max(nr,nc)*1.6); sc.updateProjectionMatrix();
    limiteOrme=Math.max(200,nr*nc*2);
    orme = new THREE.InstancedMesh(new THREE.CircleGeometry(0.5, 20).scale(0.13, 0.13, 1).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ color: '#1fb56b', transparent: true, opacity: 0.55, depthWrite: false }), limiteOrme); orme.count = 0; orme.frustumCulled = false; mondo.add(orme);
    if(persone.some(p=>p.ch==='N')){seguito=creaAlunno('compagno');seguito.scale.setScalar(.82);seguito.visible=false;mondo.add(seguito);}
    scena.add(alunno); gioc.x = s.c; gioc.z = s.r; gioc.k = 1; gioc.rot = gioc.rotA = 0; volo = ferma() ? 0 : 1; mira.set(s.c, 0, s.r); inquadra(1);
  }

  // inquadratura ravvicinata che segue l'alunno; la pianta intera sta nella minimappa (la griglia della pagina)
  function inquadra(k) {
    const M = stato.mappa, nr = M.length, nc = M[0].length, inc = 0.96, tan = Math.tan(cam.fov * PI / 360), stretto = cam.aspect < 0.95;
    const largo = Math.min(nc, stretto ? 6.4 : 11) + 0.7, dist = largo / 2 / (tan * cam.aspect) + 0.9;
    const meta = dist * tan / Math.sin(inc) * 0.9, metaX = dist * tan * cam.aspect; // mezza scena visibile, in caselle
    const tra = (v, a, b) => (a > b ? (a + b) / 2 : Math.max(a, Math.min(b, v)));
    const cz = tra(gioc.z + (stretto ? 0.7 : 0.2), meta - (stretto ? 3 : 3.4), nr - meta + (stretto ? 1.6 : 0.4)), cx = tra(gioc.x, metaX - 1, nc - metaX);
    const p = new V(cx, 0, cz); if (k >= 1) mira.copy(p); else mira.lerp(p, k); const d = dist * (1 + dolce(volo) * 0.7), a = inc + dolce(volo) * 0.35, q = scossa * 0.06; camP.set(mira.x + Math.sin(tempo * 61) * q, Math.sin(a) * d, mira.z + Math.cos(a) * d); cam.position.copy(camP); cam.lookAt(mira.x, 0, mira.z);
  }

  function passo(dt) {
    const fm = ferma(); if (!fm) tempo += dt; const U = alunno.userData; if (volo > 0) volo = Math.max(0, volo - dt / 1.5); if (scossa > 0) scossa = Math.max(0, scossa - dt * 3.5);
    let vel = 0; if (gioc.k < 1) { gioc.k = Math.min(1, gioc.k + dt / (fm ? 0.08 : 0.26)); gioc.x = gioc.da[0] + (gioc.a[0] - gioc.da[0]) * gioc.k; gioc.z = gioc.da[1] + (gioc.a[1] - gioc.da[1]) * gioc.k; vel = 1; gioc.passo += dt * 13; }
    let dr = gioc.rotA - gioc.rot; dr = Math.atan2(Math.sin(dr), Math.cos(dr)); gioc.rot += dr * Math.min(1, dt * 14); if (gioc.urto > 0) gioc.urto = Math.max(0, gioc.urto - dt * 3.2);
    const ur = Math.sin(gioc.urto * PI) * 0.2, qui = stato.mappa[Math.round(gioc.z)] && stato.mappa[Math.round(gioc.z)][Math.round(gioc.x)], sulle = qui === 'X' ? 0.075 : 0;
    alunno.position.set(gioc.x + gioc.ux * ur, sulle + (festa && !fm ? Math.abs(Math.sin(tempo * 7)) * 0.2 : 0), gioc.z + gioc.uz * ur); alunno.rotation.y = gioc.rot;
    if(seguito&&seguito.visible){
      seguito.position.set(gioc.x+.27*Math.cos(gioc.rot)-.2*Math.sin(gioc.rot),sulle,gioc.z+.27*Math.sin(gioc.rot)-.2*Math.cos(gioc.rot));seguito.rotation.y=gioc.rot;
      seguito.userData.corpo.position.y=Math.abs(Math.cos(gioc.passo))*.02*vel;
    }
    const o = Math.sin(gioc.passo) * vel; U.corpo.position.y = Math.abs(Math.cos(gioc.passo)) * 0.035 * vel + (vel ? 0 : Math.sin(tempo * 2.2) * 0.006); U.corpo.rotation.x = vel * 0.1; U.testa.rotation.y = vel ? 0 : Math.sin(tempo * 0.8) * 0.25; U.testa.rotation.z = Math.sin(tempo * 0.6) * 0.03;
    U.arti.g.forEach((g, i) => { const s = i ? -o : o; g[0].rotation.x = -s * 0.85; g[1].rotation.x = Math.max(0, s) * 0.9; }); U.arti.b.forEach((b, i) => { const s = i ? -o : o; b.rotation.x = festa ? -2.7 + Math.sin(tempo * 9 + i) * 0.25 : s * 0.8; });
    matFuoco.uniforms.t.value = tempo; for (const f of fuochi) { const b = 0.82 + Math.sin(tempo * 11 + f.s) * 0.1 + Math.sin(tempo * 17.3 + f.s) * 0.08; f.lu.intensity = 5 * b; f.al.material.opacity = 0.42 * b; f.pf.forEach((s, i) => { const k = (s.userData.k + tempo * 0.16) % 1; s.position.set(Math.sin(k * 5 + i + f.s) * 0.16 * k, 0.75 + k * 1.5, -0.12 - k * 0.3); s.scale.setScalar(0.35 + k * 0.95); s.material.opacity = Math.sin(k * PI) * 0.42; }); }
    for (const f of fumi) { f.n = Math.min(1, f.n + dt * (fm ? 9 : 1.1)); f.l.forEach((s) => { const u = s.userData, a = u.a + tempo * 0.22; s.position.set(Math.cos(a) * u.r, u.y + Math.sin(tempo * 0.8 + u.a) * 0.05, Math.sin(a) * u.r + 0.05); s.scale.setScalar(u.d * (0.5 + f.n * 0.5)); s.material.opacity = f.n * 0.8; s.material.rotation = a * 0.4; }); }
    for (const v of vivi) v(tempo); if (coriandoli && !fm) { const a = coriandoli.geometry.attributes.position, w = coriandoli.userData.w; for (let i = 0; i < a.count; i++) { w[i * 3 + 1] -= dt * 2.6; const at = 1 - dt * 1.3; w[i * 3] *= at; w[i * 3 + 2] *= at; if (w[i * 3 + 1] < -0.9) w[i * 3 + 1] = -0.9; a.setXYZ(i, a.getX(i) + w[i * 3] * dt, Math.max(0.02, a.getY(i) + w[i * 3 + 1] * dt), a.getZ(i) + w[i * 3 + 2] * dt); } a.needsUpdate = true; }
    inquadra(Math.min(1, dt * 5)); R.render(scena, cam);
  }
  function misura() { const w = contenitore.clientWidth, h = contenitore.clientHeight; if (!w || !h) return; R.setPixelRatio(Math.min(window.devicePixelRatio || 1, [1.75, 1.25, 0.9][livello])); R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); if (stato) inquadra(1); }
  function giro(ora) {
    if (!viva) return; requestAnimationFrame(giro); if (!stato || !visibile || document.hidden || !contenitore.clientWidth) { prec = ora; return; } const ms = ora - prec; prec = ora; passo(Math.min(0.05, ms / 1000));
    if (ms < 3000) { lento = quadri ? lento * 0.9 + ms * 0.1 : 16; quadri++; } if (volo > 0 || window.labResta3d) return; // macchina lenta: prima meno dettaglio, poi si torna alla mappa semplice
    if (lento > 150 && quadri > 14 && api.troppoLento) { api.troppoLento(); return; }
    if (lento > 55 && quadri > 14) { quadri = 1; if (livello < 2) { livello++; lento = 30; if (livello === 2) { R.shadowMap.enabled = false; scena.traverse((o) => { if (o.material) o.material.needsUpdate = true; }); } misura(); } else if (lento > 130 && api.troppoLento) { api.troppoLento(); } }
  }
  if (window.IntersectionObserver) new IntersectionObserver((e) => { visibile = e[0].isIntersecting; }).observe(contenitore); if (window.ResizeObserver) new ResizeObserver(misura).observe(contenitore); window.addEventListener('resize', misura);
  R.domElement.addEventListener('webglcontextlost', (e) => { e.preventDefault(); viva = false; if (api.troppoLento) api.troppoLento(); });

  const api = {
    sync(s) {
      const ruolo=FIGURE[s.personaggio]&&['maestro','maestra','alunno','alunna'].includes(s.personaggio)?s.personaggio:'alunno';
      if(ruolo!==ruoloGiocatore){scena.remove(alunno);ruoloGiocatore=ruolo;alunno=modelliGiocatore[ruolo]||(modelliGiocatore[ruolo]=creaAlunno(ruolo));}
      const nuovo = !stato || stato.id !== s.id; stato = { id: s.id, mappa: s.mappa, r: s.r, c: s.c }; if (nuovo) { misura(); costruisci(s); } else if (gioc.a === null || gioc.a[0] !== s.c || gioc.a[1] !== s.r || nuovo) { const dx = s.c - gioc.x, dz = s.r - gioc.z; if (Math.abs(dx) + Math.abs(dz) > 0.01) { gioc.da = [gioc.x, gioc.z]; gioc.a = [s.c, s.r]; gioc.k = 0; gioc.rotA = Math.atan2(dx, dz); } }
      if (nuovo) gioc.a = [s.c, s.r]; for (let r = 0; r < s.mappa.length; r++) for (let c = 0; c < s.mappa[r].length; c++) if (s.mappa[r][c] === 'M' && !fumi.some((f) => f.r === r && f.c === c)) aggiungiFumo(r, c);
      const azioni=s.aiutati||{};for(const p of persone){const a=azioni[p.r+','+p.c];p.g.visible=a!=='accompagna';}
      if(seguito)seguito.visible=!!s.scorta;
      let n = 0; for (let i = 0; i < s.traccia.length; i++) { const p = s.traccia[i], q = s.traccia[i + 1] || [s.r, s.c]; for (const k of [0.25, 0.75]) if (n < limiteOrme) { orme.setMatrixAt(n++, m4.makeTranslation(p[1] + (q[1] - p[1]) * k, 0.014, p[0] + (q[0] - p[0]) * k)); } } orme.count = n; orme.instanceMatrix.needsUpdate = true;
    },
    errore(dir) { const d = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }[dir]; gioc.ux = d[0]; gioc.uz = d[1]; gioc.rotA = Math.atan2(d[0], d[1]); gioc.urto = 1; if (!ferma()) scossa = 1; },
    arrivo() { festa = 1; gioc.rotA = 0; if (ferma()) return; const n = 260, p = new Float32Array(n * 3), col = new Float32Array(n * 3), w = new Float32Array(n * 3), C = ['#f6c90e', '#19c46b', '#e8743b', '#3f8fc4', '#ffffff'].map((x) => new THREE.Color(x)); for (let i = 0; i < n; i++) { p.set([stato.c, 0.9, stato.r], i * 3); const a = Math.random() * 6.3, v = 0.6 + Math.random() * 2.4; w.set([Math.cos(a) * v, 1.6 + Math.random() * 2.4, Math.sin(a) * v], i * 3); C[i % 5].toArray(col, i * 3); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); coriandoli = new THREE.Points(g, new THREE.PointsMaterial({ size: 0.085, vertexColors: true })); coriandoli.frustumCulled = false; coriandoli.userData.w = w; scena.add(coriandoli); },
    troppoLento: null, info: () => ({ ruolo:ruoloGiocatore, persone:persone.length, scorta:!!(seguito&&seguito.visible), ms: lento, livello, disegni: R.info.render.calls, triangoli: R.info.render.triangles, forme: R.info.memory.geometries, immagini: R.info.memory.textures })
  };
  requestAnimationFrame(giro); return api;
}
window.Lab3DCrea = crea; document.dispatchEvent(new Event('lab3d-pronto'));
