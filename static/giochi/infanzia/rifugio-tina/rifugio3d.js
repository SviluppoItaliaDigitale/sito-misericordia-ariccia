// rifugio3d.js: «Il Rifugio di Tina» in 3D. La pagina resta la guida (scene, risposte, punti): qui si disegna la stanza,
// Tina va a ripararsi nel posto giusto e, vicino ai posti sbagliati, si vede che cosa può cadere o rompersi. Nessun oggetto colpisce Tina.
// I posti si scelgono con pulsanti veri sopra la scena; senza 3D, o su un computer lento, torna il disegno della pagina.
import { THREE, creaScena, ferma, caso, dolce, mat, vetro, lucido, smusso, palla, cilindro, capsula, anello, pezzo, gruppo, tela } from '../../assets/js/scena3d.js';
import { OGGETTI } from '../../assets/js/oggetti3d.js';
const P = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z), X = 2.75;
const B = (w, h, d, r, c, x, y, z, rx, ry, rz) => pezzo(smusso(w, h, d, r), c, x, y, z, rx, ry, rz);
const C = (a, b, h, c, x, y, z, rx, ry, rz) => pezzo(cilindro(a, b, h), c, x, y, z, rx, ry, rz);
const Q = (r, c, x, y, z, sx, sy, sz) => { const o = pezzo(palla(r), c, x, y, z); if (sx) o.scale.set(sx, sy, sz); return o; };
const posa = (o, x, y, z, s, ry) => { o.position.set(x, y, z); if (s) o.scale.setScalar(s); if (ry) o.rotation.y = ry; return o; };

// ---------- Tina: guscio verde a placche, caschetto rosso come nei disegni, occhi grandi
function creaTina() {
  const pelle = mat('#8abf78', 0.7), scuro = mat('#4e8b3e', 0.55), placca = mat('#69ad55', 0.5), chiaro = mat('#f1e3b0', 0.8), g = gruppo(), corpo = gruppo(), testa = gruppo();
  const cupola = pezzo(new THREE.SphereGeometry(0.46, 32, 16, 0, P * 2, 0, P / 2), scuro, 0, 0.26, -0.06); cupola.scale.set(1, 0.9, 1.12); corpo.add(cupola, B(0.94, 0.1, 1.04, 0.05, chiaro, 0, 0.24, -0.06));
  const piatti = [[0, 0]]; for (let i = 0; i < 6; i++) piatti.push([0.72, i * P / 3 + 0.5]); // placche esagonali sul guscio
  piatti.forEach(([a, b]) => { const o = pezzo(new THREE.CylinderGeometry(0.13, 0.16, 0.05, 6), placca), n = V(Math.sin(a) * Math.cos(b), Math.cos(a), Math.sin(a) * Math.sin(b)); o.position.set(n.x * 0.46, 0.26 + n.y * 0.42, -0.06 + n.z * 0.51); o.quaternion.setFromUnitVectors(V(0, 1, 0), n); corpo.add(o); });
  const zampe = [[-0.33, 0.3], [0.33, 0.3], [-0.33, -0.4], [0.33, -0.4]].map(([x, z]) => { const o = gruppo(pezzo(capsula(0.105, 0.1), pelle, 0, -0.05, 0), Q(0.12, pelle, 0, -0.14, 0.04, 1, 0.5, 1.25)); o.position.set(x, 0.2, z); corpo.add(o); return o; });
  corpo.add(Q(0.07, pelle, 0, 0.2, -0.66, 0.8, 0.7, 1.6));
  testa.add(Q(0.24, pelle, 0, 0.12, 0.08, 1, 0.95, 1)); const occhi = [];
  for (const l of [-1, 1]) { const o = gruppo(Q(0.085, lucido('#ffffff'), 0, 0, 0), Q(0.05, lucido('#1f2b22'), 0, 0, 0.05), Q(0.016, mat('#ffffff', 0.3, 0, '#ffffff'), 0.02, 0.025, 0.093)); o.position.set(l * 0.1, 0.13, 0.27); o.rotation.x = -0.25; occhi.push(o); testa.add(o, Q(0.045, mat('#f0a58c', 0.9), l * 0.17, 0.06, 0.25, 1, 0.7, 0.4)); }
  testa.add(pezzo(anello(0.075, 0.013, P), mat('#355c2b', 0.6), 0, 0.075, 0.305, 0.25, 0, P));
  const casco = pezzo(new THREE.SphereGeometry(0.265, 28, 14, 0, P * 2, 0, P / 2), lucido('#d9364f'), 0, 0.235, 0.02), tesa = C(0.3, 0.3, 0.025, lucido('#b32740'), 0, 0.24, 0.03); testa.add(casco, tesa, B(0.06, 0.05, 0.46, 0.02, lucido('#b32740'), 0, 0.49, 0.02)); testa.children[testa.children.length - 1].scale.z = 0.8;
  const collo = pezzo(capsula(0.11, 0.16), pelle, 0, 0.3, 0.46, 0.75); testa.position.set(0, 0.42, 0.52); corpo.add(collo, testa); g.add(corpo);
  g.userData = { corpo, testa, collo, zampe, occhi, dentro: 0 }; return g;
}

// ---------- pezzi che cadono o si rompono: ognuno torna al suo posto quando la dimostrazione finisce
function cadono(lista) { // [oggetto, dx, dz, altezza finale]
  const da = lista.map(([o]) => [o.position.clone(), o.rotation.clone()]);
  return (k) => lista.forEach(([o, dx, dz, y], i) => {
    const [p, r] = da[i], t = Math.min(1, Math.max(0, k * 1.35 - i * 0.07)), h = p.y - y; // caduta con un rimbalzo
    const c = t < 0.6 ? 1 - Math.pow(t / 0.6, 2) : 0.12 * Math.sin((t - 0.6) / 0.4 * P); o.position.set(p.x + dx * t, y + h * c, p.z + dz * t); o.rotation.set(r.x + t * (1.2 + caso(i) * 2), r.y + t * 2, r.z + t * (caso(i, 2) * 4 - 2));
  });
}
function rompe(lastra, w, h, z) { // vetro che si incrina e va in pezzi
  const m = new THREE.MeshPhysicalMaterial({ color: '#c4e9fb', roughness: 0.08, transparent: true, opacity: 0.92, emissive: '#4f8fb0', emissiveIntensity: 0.35, side: THREE.DoubleSide, clearcoat: 1 }), g = gruppo(), pz = []; const nx = 4, ny = Math.max(3, Math.round(h / w * 4)), nodo = (i, j) => [(i / nx - 0.5) * w + (i % nx ? (caso(i, j) - 0.5) * w * 0.16 : 0), (j / ny - 0.5) * h + (j % ny ? (caso(j, i, 4) - 0.5) * h * 0.12 : 0)];
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const a = nodo(i, j), b = nodo(i + 1, j), c = nodo(i + 1, j + 1), d = nodo(i, j + 1); for (const t of [[a, b, c], [a, c, d]]) { const x = (t[0][0] + t[1][0] + t[2][0]) / 3, y = (t[0][1] + t[1][1] + t[2][1]) / 3, s = new THREE.Shape(t.map((q) => new THREE.Vector2((q[0] - x) * 0.93, (q[1] - y) * 0.93))), o = new THREE.Mesh(new THREE.ShapeGeometry(s), m); o.position.set(x, y, z); o.userData.c = [x, y, caso(x, y) * 0.9 + 0.35, caso(y, x) * 5 - 2.5]; pz.push(o); g.add(o); } }
  g.visible = false; lastra.parent.add(g); g.position.copy(lastra.position); const terra = 0.03 - g.position.y - (lastra.parent.position.y || 0);
  return (k) => { g.visible = k > 0; lastra.visible = k === 0; pz.forEach((o, i) => { const [x, y, dz, gi] = o.userData.c, t = Math.max(0, Math.min(1, (k - 0.12 - caso(i) * 0.15) * 1.6)); o.position.set(x + (x + caso(i, 7) - 0.5) * 0.25 * t, Math.max(terra, y - 7 * t * t), z + dz * t); o.rotation.set(o.position.y === terra ? -P / 2 : gi * t, 0, gi * t); }); };
}

// ---------- arredi
const legno = tela(512, 256, (g, w, h) => { g.fillStyle = '#c08a52'; g.fillRect(0, 0, w, h); for (let i = 0; i < 70; i++) { g.strokeStyle = i % 3 ? 'rgba(112,64,24,.22)' : 'rgba(255,226,178,.25)'; g.lineWidth = 1 + caso(i) * 3; const y = caso(i, 1) * h; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(w * 0.3, y + caso(i, 2) * 20 - 10, w * 0.7, y + caso(i, 3) * 20 - 10, w, y); g.stroke(); } });
const mLegno = new THREE.MeshStandardMaterial({ map: legno, roughness: 0.6 }), mLegnoC = new THREE.MeshStandardMaterial({ map: legno, roughness: 0.6, color: '#ffe3bd' });
const panorama = tela(512, 512, (g, w) => { const q = g.createLinearGradient(0, 0, 0, w); q.addColorStop(0, '#79c2ee'); q.addColorStop(0.65, '#eaf6fb'); g.fillStyle = q; g.fillRect(0, 0, w, w); g.fillStyle = '#ffffff'; [[90, 90, 26], [125, 80, 34], [165, 95, 24], [360, 150, 22], [392, 142, 28]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }); g.fillStyle = '#93c574'; g.beginPath(); g.moveTo(0, w); g.lineTo(0, w * 0.7); g.quadraticCurveTo(w * 0.4, w * 0.45, w, w * 0.68); g.lineTo(w, w); g.fill(); g.fillStyle = '#6aa24c'; g.beginPath(); g.moveTo(0, w); g.lineTo(0, w * 0.86); g.quadraticCurveTo(w * 0.6, w * 0.66, w, w * 0.88); g.lineTo(w, w); g.fill(); });
function tavolo(w, h, d, c) { const g = gruppo(B(w, 0.14, d, 0.05, c || mLegno, 0, h, 0), B(w - 0.3, 0.12, d - 0.3, 0.02, c || mLegno, 0, h - 0.12, 0)); for (const a of [-1, 1]) for (const b of [-1, 1]) g.add(B(0.17, h, 0.17, 0.04, c || mLegno, a * (w / 2 - 0.16), h / 2, b * (d / 2 - 0.16))); return g; }
function finestra(w, h, y, telaio) { // sul muro di fondo; guasto = il vetro
  const g = gruppo(), T = mat(telaio || '#fffaf0', 0.5), v = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: panorama, toneMapped: false })); v.position.z = 0.03; const lastra = pezzo(new THREE.PlaneGeometry(w, h), vetro('#dff4ff', 0.22), 0, 0, 0.1); lastra.castShadow = false;
  g.add(v, lastra, B(w + 0.24, 0.13, 0.2, 0.03, T, 0, h / 2 + 0.05, 0.06), B(w + 0.5, 0.12, 0.42, 0.03, T, 0, -h / 2 - 0.05, 0.16), B(0.13, h + 0.2, 0.2, 0.03, T, -w / 2 - 0.05, 0, 0.06), B(0.13, h + 0.2, 0.2, 0.03, T, w / 2 + 0.05, 0, 0.06), B(0.08, h, 0.12, 0.02, T, 0, 0, 0.05), B(w, 0.08, 0.12, 0.02, T, 0, h * 0.1, 0.05)); g.position.y = y; g.userData.rompi = rompe(lastra, w, h, 0.02); return g;
}
function tenda(x, w, h, c) { const g = gruppo(); for (let i = 0; i < 5; i++) g.add(pezzo(capsula(w / 9, h), mat(c, 0.95), x + (i - 2) * w / 6, 0, 0.26 + (i % 2) * 0.05)); return g; }
function scatola(w, h, d, c, fascia) { const g = gruppo(B(w, h, d, 0.025, mat(c, 0.65), 0, 0, 0), B(w * 1.005, h * 0.3, d * 1.01, 0.02, mat(fascia, 0.6), 0, h * 0.08, 0), Q(Math.min(w, h) * 0.16, mat('#ffffff', 0.6), 0, h * 0.08, d / 2, 1, 1, 0.12)); return g; }
const tazza = (c) => gruppo(C(0.13, 0.1, 0.22, lucido(c), 0, 0, 0), C(0.112, 0.112, 0.01, mat('#6b3f22', 0.4), 0, 0.107, 0), pezzo(anello(0.07, 0.02), lucido(c), 0.14, 0, 0));
const libro = (w, h, c) => gruppo(B(w, h, 0.42, 0.015, mat(c, 0.6), 0, 0, 0), B(w * 0.6, h * 0.92, 0.43, 0.008, '#fbf3df', 0, 0, 0.005), B(w * 1.02, h * 0.07, 0.425, 0.01, mat('#f6e3a1', 0.5), 0, h * 0.28, 0));

// ---------- le cinque scene: {muro, terra, posti: {nome: {x, z, guasto, dentro}}}; x di Tina quando si ripara o si avvicina
const pavimento = (fn, rx, ry) => { const t = tela(512, 512, fn); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return new THREE.MeshStandardMaterial({ map: t, roughness: 0.5 }); };
const parquet = (a, b) => pavimento((g, w) => { for (let i = 0; i < 8; i++) { g.fillStyle = [a, b][i % 2]; g.fillRect(0, i * w / 8, w, w / 8); g.fillStyle = 'rgba(70,35,10,.4)'; g.fillRect(0, i * w / 8, w, 2); g.fillRect(caso(i, 5) * w, i * w / 8, 2, w / 8); } }, 5, 3);
const piastrelle = (a, b) => pavimento((g, w) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = (i + j) % 2 ? a : b; g.fillRect(i * w / 4, j * w / 4, w / 4 - 3, w / 4 - 3); } }, 6, 4);
function stanza(g, muro, base, mPav) { g.add(pezzo(new THREE.PlaneGeometry(40, 14), mat(muro, 0.95), 0, 6, -1.8), B(40, 0.28, 0.1, 0.02, mat(base, 0.6), 0, 0.14, -1.74), pezzo(new THREE.PlaneGeometry(40, 16), mPav, 0, 0, 6, -P / 2)); }

const SCENE = {
  cucina(g) {
    stanza(g, '#ffdf86', '#ffffff', piastrelle('#f7f0e0', '#e3b98c'));
    const mob = gruppo(B(2.1, 1.25, 0.8, 0.04, lucido('#5fb3a8'), 0, 0.72, 0), B(2.2, 0.12, 0.95, 0.03, mat('#f4efe4', 0.35), 0, 1.4, 0.03), B(0.9, 0.95, 0.04, 0.03, lucido('#7cc7bd'), -0.5, 0.7, 0.41), B(0.9, 0.95, 0.04, 0.03, lucido('#7cc7bd'), 0.5, 0.7, 0.41), C(0.03, 0.03, 0.5, mat('#c9d1d6', 0.25, 0.9), 0.5, 1.7, -0.15), pezzo(anello(0.12, 0.03, P), mat('#c9d1d6', 0.25, 0.9), 0.38, 1.95, -0.15)); mob.position.set(-X, 0, -1.3);
    const pens = gruppo(B(2.1, 1.1, 0.7, 0.04, mLegno, 0, 0, 0), B(0.98, 0.98, 0.05, 0.03, mLegnoC, -0.52, 0, 0.36), B(0.98, 0.98, 0.05, 0.03, mLegnoC, 0.52, 0, 0.36), Q(0.05, mat('#c9d1d6', 0.25, 0.9), -0.12, -0.2, 0.42), Q(0.05, mat('#c9d1d6', 0.25, 0.9), 0.12, -0.2, 0.42)); pens.position.set(-X, 3.05, -1.4);
    const cose = ['#e2574c', '#3f8fc4', '#f6c90e'].map((c, i) => posa(tazza(c), -X - 0.7 + i * 0.62, 3.72, -1.2)); cose.push(posa(C(0.24, 0.17, 0.2, lucido('#ffffff')), -X + 0.85, 3.7, -1.3));
    const fin = finestra(1.9, 1.9, 2.75); fin.position.x = X; fin.position.z = -1.76; fin.add(tenda(-1.25, 0.5, 2.1, '#e2574c'), tenda(1.25, 0.5, 2.1, '#e2574c'), C(0.04, 0.04, 3.2, mLegno, 0, 1.25, 0.28, 0, 0, P / 2));
    const t = tavolo(2.3, 1.42, 1.5); t.position.z = -0.1; const frutta = gruppo(pezzo(new THREE.SphereGeometry(0.34, 28, 12, 0, P * 2, P / 2, P / 2), lucido('#3f8fc4'), 0, 0.33, 0), Q(0.15, lucido('#d9322e'), -0.12, 0.4, 0.05), Q(0.15, lucido('#8fc93a'), 0.13, 0.4, 0.06), Q(0.14, lucido('#f59a23'), 0, 0.42, -0.13)); frutta.position.set(0.3, 1.5, -0.1);
    g.add(mob, pens, ...cose, fin, t, frutta, posa(OGGETTI.vaso(), X + 0.1, 1.76, -1.55, 0.7));
    return { pensile: { alto: 3.9, basso: 0, guasto: cadono(cose.map((o, i) => [o, 0.1 * i - 0.1, 1.15 + caso(i) * 0.5, 0.13])) }, finestra: { alto: 3.9, basso: 0, guasto: fin.userData.rompi }, tavolo: { alto: 2.1, basso: 0, x: 0, z: -0.1, sicuro: 1 } };
  },
  scuola(g) {
    stanza(g, '#9fd4f5', '#ffffff', parquet('#d7a76f', '#cc9a62'));
    const lav = gruppo(B(2.7, 1.5, 0.08, 0.03, mLegno, 0, 0, 0), B(2.5, 1.3, 0.04, 0.02, mat('#2f6b52', 0.85), 0, 0, 0.04), B(1.2, 0.05, 0.14, 0.02, mLegno, 0, -0.76, 0.08)); lav.position.set(0, 2.35, -1.72); const gesso = pezzo(new THREE.PlaneGeometry(2.3, 1.1), new THREE.MeshBasicMaterial({ transparent: true, map: tela(460, 220, (c, w, h) => { c.strokeStyle = '#f7f7ee'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.arc(90, 70, 34, 0, 7); for (let i = 0; i < 8; i++) { c.moveTo(90 + Math.cos(i * 0.785) * 46, 70 + Math.sin(i * 0.785) * 46); c.lineTo(90 + Math.cos(i * 0.785) * 62, 70 + Math.sin(i * 0.785) * 62); } c.moveTo(250, 170); c.lineTo(250, 100); c.lineTo(310, 55); c.lineTo(370, 100); c.lineTo(370, 170); c.closePath(); c.moveTo(20, 190); c.lineTo(440, 190); c.stroke(); }) }), 0, 0, 0.07); gesso.castShadow = false; lav.add(gesso);
    const lamp = gruppo(C(0.025, 0.025, 1.5, '#4c5560', 0, 0.95, 0), pezzo(new THREE.CylinderGeometry(0.14, 0.62, 0.42, 32, 1, true), new THREE.MeshPhysicalMaterial({ color: '#f59a23', roughness: 0.35, clearcoat: 0.8, side: THREE.DoubleSide }), 0, 0.05, 0), Q(0.17, mat('#fff7d8', 0.4, 0, '#ffe39a'), 0, -0.08, 0)); lamp.position.set(0, 3.95, 0.1);
    const vet = finestra(2, 3.1, 1.95, '#4c7fa8'); vet.position.x = X; vet.position.z = -1.76;
    const b = tavolo(2, 1.4, 1.35, mLegnoC); b.position.set(-X, 0, -0.1); const l = ['#e2574c', '#3f8fc4'].map((c, i) => posa(libro(0.16, 0.62, c), -X - 0.45, 1.56 + i * 0.17, 0.05)); l.forEach((o, i) => o.rotation.set(0, 0.3 * i, P / 2)); const mela = gruppo(Q(0.15, lucido('#d9322e'), 0, 0, 0), C(0.012, 0.012, 0.12, '#5a3a1c', 0, 0.18, 0)); mela.position.set(-X + 0.5, 1.61, 0.1);
    g.add(lav, lamp, vet, b, ...l, mela, posa(OGGETTI.pallone(), -1.3, 0.02, -1.3, 0.9));
    return { lampadario: { alto: 4.5, basso: 0, guasto: cadono([[lamp, 0.1, 0.7, 0.3]]), dondola: lamp }, vetrata: { alto: 3.8, basso: 0, guasto: vet.userData.rompi }, banco: { alto: 2.1, basso: 0, x: -X, z: -0.1, sicuro: 1 } };
  },
  giardino(g) {
    const cielo = pezzo(new THREE.PlaneGeometry(44, 18), new THREE.MeshBasicMaterial({ toneMapped: false, map: tela(1024, 420, (c, w, h) => { const q = c.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#6bb8ea'); q.addColorStop(0.75, '#e6f5fc'); c.fillStyle = q; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(255,255,255,.95)'; for (let i = 0; i < 9; i++) for (let j = 0; j < 4; j++) { c.beginPath(); c.arc(w * (0.06 + i * 0.12) + j * 16, h * (0.42 + caso(i) * 0.24) - (j % 3) * 6, 10 + caso(i, j) * 9, 0, 7); c.fill(); } }) }), 0, 5.6, -9); cielo.receiveShadow = false; const erba = pavimento((c, w) => { c.fillStyle = '#7fbf5a'; c.fillRect(0, 0, w, w); for (let i = 0; i < 1500; i++) { c.strokeStyle = ['#6bab48', '#92cf6b', '#74b650'][i % 3]; c.lineWidth = 2; const x = caso(i) * w, y = caso(i, 1) * w; c.beginPath(); c.moveTo(x, y); c.lineTo(x + caso(i, 2) * 6 - 3, y - 9); c.stroke(); } }, 9, 6); erba.roughness = 0.95;
    g.add(cielo, pezzo(new THREE.PlaneGeometry(44, 26), erba, 0, 0, 1.5, -P / 2)); [[-9, 5.5], [-2, 6.5], [6, 5.8], [12, 6]].forEach(([x, r], i) => g.add(Q(r, mat(['#86c063', '#79b556'][i % 2], 1), x, -r * 0.62, -8.2, 1.3, 0.8, 0.3)));
    for (let i = 0; i < 26; i++) { const x = caso(i, 3) * 9 - 4.5, z = caso(i, 8) * 4.4 - 1.6; if (Math.abs(x) < 0.7 && z > -0.8) continue; g.add(C(0.012, 0.012, 0.18, '#4f8f35', x, 0.09, z), Q(0.055, mat(['#ffffff', '#f6c90e', '#ec7b9a'][i % 3], 0.8), x, 0.2, z, 1, 0.55, 1)); }
    const alb = gruppo(pezzo(new THREE.CylinderGeometry(0.2, 0.36, 2.4, 16), mat('#8a5a34', 0.95), 0, 1.2, 0)); [[0, 3.2, 0, 1.02], [-0.75, 2.8, 0.1, 0.72], [0.78, 2.85, 0, 0.75], [0.3, 3.8, -0.1, 0.72], [-0.4, 3.7, 0.1, 0.7]].forEach(([x, y, z, r], i) => alb.add(pezzo(new THREE.IcosahedronGeometry(r, 3), mat(['#4f9a3e', '#5bab47', '#448a35'][i % 3], 0.95), x, y, z))); alb.position.set(-X, 0, -1); const ramo = gruppo(pezzo(cilindro(0.05, 0.09, 1.2), mat('#8a5a34', 0.95), 0, 0, 0, 0, 0, 1.2), Q(0.32, mat('#5bab47', 0.95), 0.55, 0.22, 0, 1.2, 0.8, 1), Q(0.22, mat('#4f9a3e', 0.95), 0.25, 0.25, 0.1)); ramo.position.set(-X + 0.35, 2.5, -0.35);
    const muro = gruppo(), sassi = []; for (let r = 0; r < 9; r++) for (let c = 0; c < 4; c++) { const o = B(0.6, 0.32, 0.5, 0.04, mat(['#c9764f', '#bd6a45', '#d3835c', '#b8623f'][Math.floor(caso(r, c) * 4)], 0.9), X - 0.95 + c * 0.63 + (r % 2 ? 0.16 : 0), 0.17 + r * 0.345, -1); muro.add(o); if (r > 6 && caso(r, c, 3) > 0.25) sassi.push(o); } muro.add(B(2.75, 3.1, 0.3, 0.02, mat('#e6d8c3', 1), X + 0.06, 1.52, -1.04));
    g.add(alb, ramo, muro, posa(OGGETTI.pallone(), -1.35, 0.02, -0.5, 0.9));
    return { albero: { alto: 4.4, basso: 0, guasto: cadono([[ramo, 0.1, 1.2, 0.3]]) }, muro: { alto: 3.4, basso: 0, guasto: cadono(sassi.map((o, i) => [o, caso(i) * 0.6 - 0.3, 0.5 + caso(i, 1) * 0.4, 0.17])) }, prato: { alto: 1.5, basso: 0, x: 0, z: 0.4, sicuro: 1 } };
  },
  cameretta(g) {
    stanza(g, '#ffc2b8', '#ffffff', parquet('#dcae7a', '#d3a26c'));
    const lib = gruppo(B(1.9, 3.9, 0.06, 0.02, mLegnoC, 0, 1.95, -0.3), B(0.1, 3.9, 0.7, 0.02, mLegno, -0.95, 1.95, 0), B(0.1, 3.9, 0.7, 0.02, mLegno, 0.95, 1.95, 0)), li = []; for (let r = 0; r < 5; r++) lib.add(B(1.9, 0.09, 0.7, 0.02, mLegno, 0, 0.1 + r * 0.95, 0)); lib.position.set(-X, 0, -1.35);
    for (let r = 0; r < 4; r++) { let x = -0.82; const fine = r === 1 ? 0.1 : 0.78; for (let i = 0; x < fine; i++) { const w = 0.11 + caso(r, i) * 0.09, h = 0.52 + caso(i, r, 2) * 0.2, o = libro(w, h, ['#e2574c', '#3f8fc4', '#f6c90e', '#3f9a56', '#ee8a3a', '#4fb3a5'][(i + r * 2) % 6]); o.position.set(-X + x + w / 2, 0.15 + r * 0.95 + h / 2, -1.28); g.add(o); if (r > 1 && i % 2) li.push([o, caso(i, r) * 0.5 - 0.25, 0.9 + caso(r, i, 4) * 0.8, 0.1]); x += w + 0.015; } }
    const fin = finestra(1.8, 1.8, 2.75); fin.position.x = X; fin.position.z = -1.76; fin.add(tenda(-1.2, 0.5, 2, '#5fa9d6'), tenda(1.2, 0.5, 2, '#5fa9d6'), C(0.04, 0.04, 3.1, mLegno, 0, 1.2, 0.28, 0, 0, P / 2));
    const s = tavolo(2.3, 1.42, 1.4, mLegnoC); s.position.z = -0.1; const lum = gruppo(C(0.17, 0.2, 0.06, lucido('#e2574c'), 0, 0.03, 0), C(0.025, 0.025, 0.55, mat('#c9d1d6', 0.25, 0.9), 0, 0.3, 0), pezzo(new THREE.CylinderGeometry(0.1, 0.25, 0.27, 28, 1, true), new THREE.MeshPhysicalMaterial({ color: '#e2574c', roughness: 0.35, clearcoat: 0.8, side: THREE.DoubleSide }), 0, 0.62, 0), Q(0.09, mat('#fff7d8', 0.4, 0, '#ffe39a'), 0, 0.55, 0)); lum.position.set(-0.75, 1.49, -0.2);
    const tap = C(1.5, 1.5, 0.03, mat('#7fc0d8', 1), 0, 0.015, 1.5), tap2 = C(1.1, 1.1, 0.035, mat('#fdf1cf', 1), 0, 0.018, 1.5); g.add(lib, fin, s, lum, tap, tap2, posa(OGGETTI.orso(), -X + 0.48, 1.13, -1.2, 0.75), posa(OGGETTI.penna(), 0.45, 1.49, 0, 0.9), posa(OGGETTI.pallone(), X + 0.5, 0.02, -0.9, 0.9));
    return { libreria: { alto: 4.1, basso: 0, guasto: cadono(li) }, finestra: { alto: 3.9, basso: 0, guasto: fin.userData.rompi }, scrivania: { alto: 2.1, basso: 0, x: 0, z: -0.1, sicuro: 1 } };
  },
  supermercato(g) {
    stanza(g, '#ffedc2', '#4c7fa8', piastrelle('#eef1f2', '#d9dfe2')); g.add(B(40, 0.4, 0.06, 0.02, mat('#3f9a56', 0.7), 0, 4.6, -1.76));
    const F = mat('#aab4bb', 0.4, 0.6), alto = gruppo(B(2.1, 4, 0.06, 0.02, mat('#d7dde0', 0.6), 0, 2, -0.32), B(0.09, 4, 0.75, 0.02, F, -1.05, 2, 0), B(0.09, 4, 0.75, 0.02, F, 1.05, 2, 0)), cad = []; for (let r = 0; r < 4; r++) alto.add(B(2.1, 0.07, 0.75, 0.02, F, 0, 0.12 + r * 1.02, 0)); alto.position.set(-X, 0, -1.35);
    const T = [['#f6c90e', '#e2574c'], ['#e2574c', '#fff1c9'], ['#3f8fc4', '#f6c90e'], ['#3f9a56', '#fff1c9'], ['#ee8a3a', '#3f8fc4']]; for (let r = 0; r < 4; r++) for (let i = 0; i < 4; i++) { const h = 0.52 + caso(r, i) * 0.26, t = T[(i + r * 2) % 5], o = scatola(0.42, h, 0.46, t[0], t[1]); o.position.set(-X - 0.75 + i * 0.5, 0.16 + r * 1.02 + h / 2, -1.25); g.add(o); if (r > 1 && (i + r) % 2) cad.push([o, caso(i) * 0.4 - 0.2, 1 + caso(i, r) * 0.7, 0.24]); }
    const fr = gruppo(B(2.1, 3.7, 0.9, 0.06, mat('#eef3f6', 0.4), 0, 1.86, -0.1), new THREE.Mesh(new THREE.PlaneGeometry(1.8, 3), mat('#dff3fb', 0.6, 0, '#5f8ea3'))); fr.children[1].position.set(0, 1.95, 0.36); for (let r = 0; r < 4; r++) { fr.add(B(1.8, 0.04, 0.3, 0.01, F, 0, 0.62 + r * 0.72, 0.42)); for (let i = 0; i < 6; i++) fr.add(C(0.09, 0.1, 0.36, lucido(['#ffffff', '#f6a5b8', '#8fd0f2', '#f6c90e'][(i + r) % 4]), -0.72 + i * 0.29, 0.83 + r * 0.72, 0.44), C(0.05, 0.07, 0.08, mat('#3f8fc4', 0.5), -0.72 + i * 0.29, 1.04 + r * 0.72, 0.44)); }
    const lastra = pezzo(new THREE.PlaneGeometry(1.86, 3.05), vetro('#e6f7ff', 0.25), 0, 1.95, 0.64); lastra.castShadow = false; fr.add(lastra, B(0.09, 3.2, 0.12, 0.03, F, -0.97, 1.95, 0.6), B(0.09, 3.2, 0.12, 0.03, F, 0.97, 1.95, 0.6), B(0.05, 0.7, 0.07, 0.02, F, 0.75, 1.9, 0.7)); fr.position.set(X, 0, -1.35); const rompi = rompe(lastra, 1.86, 3.05, 0.02);
    const b = gruppo(B(2.4, 0.09, 0.75, 0.02, mLegno, 0, 0.12, 0), B(2.4, 0.09, 0.75, 0.02, mLegno, 0, 0.95, 0), B(0.09, 0.95, 0.75, 0.02, mLegno, -1.2, 0.5, 0), B(0.09, 0.95, 0.75, 0.02, mLegno, 1.2, 0.5, 0), B(2.4, 0.9, 0.05, 0.01, mLegnoC, 0, 0.5, -0.33)); b.position.set(0, 0, -1.2); for (let i = 0; i < 5; i++) b.add(Q(0.17, lucido(['#d9322e', '#8fc93a', '#f59a23', '#d9322e', '#f6c90e'][i]), -0.85 + i * 0.42, 1.12, 0.05), Q(0.17, lucido(['#8fc93a', '#f59a23', '#d9322e', '#f6c90e', '#8fc93a'][i]), -0.85 + i * 0.42, 0.32, 0.05));
    g.add(alto, fr, b); return { scaffale: { alto: 4.1, basso: 0, guasto: cadono(cad) }, frigo: { alto: 3.8, basso: 0, guasto: rompi }, basso: { alto: 1.9, basso: 0, x: 0, z: -0.15, sicuro: 1 } };
  }
};

// ---------- montaggio nella pagina
const pagina = document.getElementById('scena-container'), cornice = pagina.closest('.scena-wrap'), stage = document.createElement('div'), strato = document.createElement('div'); stage.className = 'tina-3d'; strato.className = 'tina-3d-posti';
let S = null, set = null, posti = {}, tina = null, scossa = 0, scelta = null, nome = '', bottoni = {}, turno = 0;
const CASA = V(1.36, 0, 0.7); // dove Tina aspetta la risposta
function misura(a) { const t = Math.tan(S.cam.fov * P / 360), d = Math.max(8.3 / 2 / (t * a), 5.1 / 2 / t) + 0.4, y = 1.85; S.cam.position.set(0, y + 1.9, d); S.base = S.cam.position.clone(); S.mira = V(0, y - 0.02, 0); S.cam.lookAt(S.mira); }
function etichette() { if (!set) return; S.cam.position.copy(S.base); S.cam.lookAt(S.mira); S.cam.updateMatrixWorld(); for (const k in posti) { const p = posti[k], x = p.sicuro ? p.x : p.lato, a = S.proietta(V(x - 1.22, p.alto, -0.4)), b = S.proietta(V(x + 1.22, p.basso - 0.32, 0.5)), s = bottoni[k].style; s.left = a[0] + 'px'; s.top = Math.max(0, a[1]) + 'px'; s.width = b[0] - a[0] + 'px'; s.height = b[1] - Math.max(0, a[1]) + 'px'; } }
function passo(dt, t) {
  if (!tina) return; const u = tina.userData, m = scossa > 0 ? Math.min(1, scossa) : 0; if (scossa > 0) scossa = Math.max(0, scossa - dt);
  S.cam.position.set(S.base.x + Math.sin(t * 0.35) * 0.16 + Math.sin(t * 34) * 0.045 * m, S.base.y + Math.sin(t * 41) * 0.03 * m, S.base.z); S.cam.lookAt(S.mira);
  for (const k in posti) if (posti[k].dondola && !posti[k].rotto) posti[k].dondola.rotation.z = Math.sin(t * 5) * (0.02 + 0.22 * m);
  const c = u.dentro; u.corpo.position.y = -0.03 * c + Math.sin(t * 2.2) * 0.012 * (1 - c); u.testa.position.set(Math.sin(t * 40) * 0.012 * m, 0.42 - 0.13 * c + Math.sin(t * 2.2 + 0.6) * 0.014, 0.52 - 0.12 * c); u.testa.rotation.set(0.12 * c, u.no ? Math.sin(t * 13) * 0.35 : Math.sin(t * 0.9) * 0.22 * (1 - c), u.si ? Math.sin(t * 9) * 0.1 : 0);
  const batte = (t % 3.4) < 0.12 ? 0.1 : 1; u.occhi.forEach((o) => { o.scale.y = batte; }); u.zampe.forEach((z, i) => { z.rotation.x = u.cammina ? Math.sin(t * 15 + (i % 3 ? P : 0)) * 0.6 : 0; });
}
function cammina(a, z, secondi, dopo) { const da = tina.position.clone(), r0 = tina.rotation.y, dir = Math.atan2(a - da.x, z - da.z); tina.userData.cammina = true; S.anima(secondi, (k) => { const q = dolce(k); tina.position.set(da.x + (a - da.x) * q, Math.abs(Math.sin(k * P * 5)) * 0.05, da.z + (z - da.z) * q); let g = dir - r0; g = Math.atan2(Math.sin(g), Math.cos(g)); tina.rotation.y = k < 0.7 ? r0 + g * Math.min(1, k * 5) : dir + (-dir) * dolce((k - 0.7) / 0.3); }, () => { tina.userData.cammina = false; tina.position.y = 0; tina.rotation.y = 0; if (dopo) dopo(); }); }
const guasta = (p, s, torna) => { if (!p.guasto || p.rotto || ferma()) return; p.rotto = true; S.anima(s, (k) => p.guasto(k), () => { if (torna) S.anima(1.1, () => {}, () => { p.guasto(0); p.rotto = false; }); }); };

function scena() {
  const d = window.RifugioTina.attuale; if (!d || !SCENE[d.nome]) return; S.svuotaAnimazioni(); if (set) S.libera(set); set = gruppo(); turno++; nome = d.nome; posti = SCENE[nome](set); S.scena.add(set); strato.textContent = ''; bottoni = {}; scelta = null;
  const lati = { pensile: -X, finestra: X, lampadario: 0, vetrata: X, albero: -X, muro: X, libreria: -X, scaffale: -X, frigo: X };
  d.posti.forEach((q) => { const p = posti[q.pos]; p.lato = lati[q.pos]; const b = document.createElement('button'), s = document.createElement('span'), n = document.createElement('span'); b.type = 'button'; b.className = 'tina-posto'; s.className = 'tina-nome'; s.textContent = q.nome; n.className = 'visually-hidden'; n.textContent = ': ' + q.dove; s.appendChild(n); b.appendChild(s); b.addEventListener('click', () => q.el.dispatchEvent(new MouseEvent('click', { bubbles: true }))); strato.appendChild(b); bottoni[q.pos] = b; });
  Object.assign(tina.userData, { dentro: 0, no: false, si: false, cammina: false }); tina.position.copy(CASA); tina.rotation.y = -0.3; scossa = ferma() ? 0 : 2.4; S.misura();
}
function risposta(ev) {
  const d = ev.detail, p = posti[d.pos], b = bottoni[d.pos], u = tina.userData, mio = turno; if (!S || !p) return;
  if (d.giusto) { d.attesa = 4300; b.classList.add('giusto'); u.no = false; scossa = 0; S.svuotaAnimazioni(); cammina(p.x, p.z, 0.95, () => { if (mio !== turno) return; S.anima(0.3, (k) => { u.dentro = k; }, () => { scossa = ferma() ? 0 : 1.1; for (const k in posti) if (!posti[k].sicuro) guasta(posti[k], 1.1); S.anima(1.5, () => {}, () => { if (mio !== turno) return; u.si = true; S.coriandoli(p.x, 1.9, 1.2, 160); S.anima(0.3, (k) => { u.dentro = 1 - k * 0.7; }); }); }); }); } else { b.classList.add('sbagliato'); setTimeout(() => b.classList.remove('sbagliato'), 1600); u.no = true; setTimeout(() => { u.no = false; }, 1300); scossa = ferma() ? 0 : 0.9; guasta(p, 1.2, true); }
}
function spegni() { document.removeEventListener('tina:scena', scena); document.removeEventListener('tina:scelta', risposta); if (S) S.attiva = false; S = null; stage.remove(); strato.remove(); cornice.classList.remove('in-3d'); document.querySelector('.inf-main').classList.remove('tina-largo'); if (window.RifugioTina.aree) window.RifugioTina.aree(); }
cornice.classList.add('in-3d'); document.querySelector('.inf-main').classList.add('tina-largo'); cornice.append(stage, strato); S = creaScena(stage, { sfondo: '#cfe9f7', fov: 30, ampiezza: 6.5, esposizione: 1.06, sole: [-3.5, 8, 7.5], passo, misura, dopoMisura: etichette, troppoLento: spegni });
if (S) { tina = creaTina(); tina.scale.setScalar(1.14); S.scena.add(tina); document.addEventListener('tina:scena', scena); document.addEventListener('tina:scelta', risposta); scena(); window.Rifugio3D = { info: () => (S ? S.info() : null) }; } else spegni();
