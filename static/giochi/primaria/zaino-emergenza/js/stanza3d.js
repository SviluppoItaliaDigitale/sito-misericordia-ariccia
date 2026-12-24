// stanza3d.js: «Lo Zaino di Emergenza» in 3D. Gli oggetti stanno sugli scaffali; scelti, volano nello zaino o cadono.
// Le regole restano in script.js; le schede della pagina diventano pulsanti trasparenti sopra gli oggetti, così tastiera e lettore di schermo non cambiano.
import { THREE, creaScena, ferma, caso, dolce, molla, mat, smusso, pezzo, gruppo, tela, tAlone } from '../../../assets/js/scena3d.js';
import { OGGETTI, creaZaino } from '../../../assets/js/oggetti3d.js';
const NOMI = { 'Acqua': 'acqua', 'Torcia': 'torcia', 'Fischietto': 'fischietto', 'Coperta': 'coperta', 'Medicinali': 'medicinali', 'Documenti': 'documenti', 'Radio a pile': 'radio', 'Scarpe chiuse': 'scarpe', 'Cibo a lunga conservazione': 'scatolette', 'Caricatore portatile': 'caricatore', 'Kit primo soccorso': 'soccorso', 'Vestiti di ricambio': 'vestiti', 'Videogiochi': 'videogiochi', 'Gelato': 'gelato', 'Pallone': 'pallone', 'Televisore': 'televisore', 'Skateboard': 'skateboard', 'Peluche gigante': 'orso', 'Album figurine': 'album', 'Ombrellone': 'ombrellone', 'Mascherina FFP2': 'mascherina', 'Contanti': 'contanti', 'Penna e blocco': 'penna', 'Chiavi di scorta': 'chiavi', 'Occhiali di scorta': 'occhiali', 'Foto di famiglia': 'foto', 'Sacchetti di plastica': 'sacchetti', 'Console videogiochi': 'console', 'Libri di scuola': 'libri', 'Vasetto di fiori': 'vaso', 'Bicicletta': 'bicicletta', 'Animaletto di peluche': 'coniglio', 'Smalto per unghie': 'smalto' };
const CX = 1.12, CY = 1.34; // passo degli scaffali
const legno = tela(512, 512, (g, w) => { g.fillStyle = '#c98f55'; g.fillRect(0, 0, w, w); for (let i = 0; i < 90; i++) { g.strokeStyle = i % 3 ? 'rgba(122,72,30,.22)' : 'rgba(255,226,178,.25)'; g.lineWidth = 1 + caso(i) * 3; g.beginPath(); const y = caso(i, 1) * w; g.moveTo(0, y); g.bezierCurveTo(w * 0.3, y + caso(i, 2) * 26 - 13, w * 0.7, y + caso(i, 3) * 26 - 13, w, y); g.stroke(); } });
const assi = tela(1024, 512, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = ['#b67a45', '#ae7340', '#be8350', '#a96e3b'][i % 4]; g.fillRect(0, i * h / 8, w, h / 8); g.fillStyle = 'rgba(70,35,10,.55)'; g.fillRect(0, i * h / 8, w, 2); g.fillRect((caso(i, 5) * w) | 0, i * h / 8, 2, h / 8); for (let k = 0; k < 12; k++) { g.strokeStyle = 'rgba(80,42,14,.18)'; g.beginPath(); const y = (i + caso(i, k, 3)) * h / 8; g.moveTo(0, y); g.lineTo(w, y + caso(k, i) * 5); g.stroke(); } } }); assi.wrapS = assi.wrapT = THREE.RepeatWrapping; assi.repeat.set(3, 2);

const schermo = document.getElementById('game-screen'), griglia = document.getElementById('items-grid');
let S = null, cose = [], schede = [], mobile = null, zaino = null, col = 6, righe = 3, stretto = false, presi = 0, salto = 0, mosso = null, scelteTot = 1;
const contenitore = document.createElement('div'); contenitore.className = 'stanza-3d';

function inquadra(aspetto) {
  if (!cose.length) return; const n = cose.length; stretto = aspetto < 0.95;
  if (stretto) { col = n > 20 ? 5 : 4; } else { const liberi = aspetto > 1.35; col = n > 20 ? (liberi ? 9 : 8) : (liberi ? 6 : 5); } const r = Math.ceil(n / col); if (r !== righe || !mobile || mobile.userData.col !== col) { righe = r; arreda(); }
  const W = col * CX + 0.35, H = righe * CY + 0.3, zw = stretto ? 0 : 2.3, larg = W + zw, alto = H + (stretto ? 2.15 : 0.5), t = Math.tan(S.cam.fov * Math.PI / 360);
  const d = Math.max(larg / 2 / (t * aspetto), alto / 2 / t) * 1.03 + 0.7, cx = stretto ? 0 : zw / 2 - 0.05, cy = stretto ? H / 2 - 0.88 : H / 2 + 0.02;
  S.cam.position.set(cx, cy + d * 0.1, d); S.cam.lookAt(cx, cy, 0);
  zaino.position.set(stretto ? 0 : W / 2 + 1.12, stretto ? -1.98 : 0, stretto ? 0.8 : 0.75); zaino.userData.y = zaino.position.y; zaino.rotation.y = stretto ? 0 : -0.3; zaino.scale.setScalar(stretto ? 1.18 : Math.min(1.75, righe * 0.46));
  zaino.userData.s = zaino.scale.x; S.pavimento.position.y = stretto ? -2 : 0; S.sole.target.position.set(cx, H / 2, 0); S.sole.position.set(cx - 5, H / 2 + 6.5, 9);
}
function arreda() { // libreria di legno grande quanto serve
  if (mobile) S.libera(mobile); mobile = gruppo(); mobile.userData.col = col; const W = col * CX + 0.2, H = righe * CY + 0.1, L = new THREE.MeshStandardMaterial({ map: legno, roughness: 0.62 }), F = new THREE.MeshStandardMaterial({ map: legno, color: '#e2bd90', roughness: 0.85 });
  mobile.add(pezzo(new THREE.BoxGeometry(W, H, 0.06), F, 0, H / 2, -0.52)); for (const l of [-1, 1]) mobile.add(pezzo(smusso(0.12, H + 0.12, 1.02, 0.03), L, l * (W / 2 + 0.04), H / 2 + 0.03, -0.04));
  for (let r = 0; r <= righe; r++) mobile.add(pezzo(smusso(W + 0.16, r === righe ? 0.12 : 0.09, 1.04, 0.025), L, 0, r * CY + 0.03, -0.03));
  if (!stretto) { const pianta = OGGETTI.vaso(); pianta.position.set(-W / 2 + 0.6, H + 0.02, -0.1); const lib = OGGETTI.libri(); lib.position.set(W / 2 - 0.7, H + 0.02, -0.12); mobile.add(pianta, lib); }
  S.scena.add(mobile); cose.forEach((c, i) => { const r = righe - 1 - Math.floor(i / col), inRiga = Math.min(col, cose.length - Math.floor(i / col) * col); c.casa.set((i % col - (inRiga - 1) / 2) * CX, r * CY + 0.08, 0.02); if (!c.scelto) c.g.position.copy(c.casa); });
}
function targhette() { // ogni scheda della pagina copre il suo oggetto
  const v = new THREE.Vector3(); S.scena.updateMatrixWorld(); cose.forEach((c) => { const a = S.proietta(v.set(c.casa.x - CX * 0.48, c.casa.y + CY * 0.9, 0.45)), b = S.proietta(v.set(c.casa.x + CX * 0.48, c.casa.y - 0.11, 0.5)); const s = c.scheda.style; s.left = a[0] + 'px'; s.top = a[1] + 'px'; s.width = b[0] - a[0] + 'px'; s.height = b[1] - a[1] + 'px'; });
}
function passo(dt, t) {
  for (const c of cose) { if (c.scelto) continue; const su = c === mosso ? 1 : 0; c.k += (su - c.k) * Math.min(1, (dt || 1) * 10); c.g.position.set(c.casa.x, c.casa.y + c.k * 0.1, c.casa.z + c.k * 0.32); c.g.rotation.y = Math.sin(t * 0.7 + c.n * 1.7) * 0.13 + (c.k ? Math.sin(t * 3) * 0.35 * c.k : 0); c.g.scale.setScalar(c.s * (1 + c.k * 0.1)); }
  if (!zaino) return; const u = zaino.userData; if (salto > 0) salto = Math.max(0, salto - (dt || 1) * 2.6); const q = Math.sin(salto * Math.PI * 3) * salto * 0.13; zaino.scale.set(u.s * (1 + q + presi * 0.05), u.s * (1 - q), u.s * (1 + q + presi * 0.12)); zaino.position.y = u.y + (u.festa ? Math.abs(Math.sin(t * 6)) * 0.22 : 0); u.patta.rotation.x += ((u.chiusa ? -0.04 : -1.95 + Math.sin(t * 1.3) * 0.05) - u.patta.rotation.x) * Math.min(1, (dt || 1) * 7);
}
function costruisci() {
  S = creaScena(contenitore, { sfondo: '#ecd3a8', fov: 26, ampiezza: 8, esposizione: 0.9, passo, misura: inquadra, dopoMisura: targhette, troppoLento: spegni }); if (!S) return false;
  const muro = pezzo(new THREE.PlaneGeometry(60, 30), mat('#eccf9f', 0.95), 0, 8, -0.62); const base = pezzo(smusso(60, 0.26, 0.08, 0.02), mat('#fff6e2', 0.6), 0, 0.13, -0.57);
  const pav = pezzo(new THREE.PlaneGeometry(40, 16), new THREE.MeshStandardMaterial({ map: assi, roughness: 0.42 }), 0, 0, 7.3, -Math.PI / 2); S.pavimento = gruppo(pav, base); const fin = gruppo(); // finestra con il paese
  const vista = tela(512, 512, (g, w) => { const q = g.createLinearGradient(0, 0, 0, w); q.addColorStop(0, '#7cc3ec'); q.addColorStop(0.62, '#e6f4fb'); g.fillStyle = q; g.fillRect(0, 0, w, w); g.fillStyle = '#7fb05f'; g.beginPath(); g.moveTo(0, w); g.lineTo(0, w * 0.72); g.quadraticCurveTo(w * 0.4, w * 0.42, w, w * 0.66); g.lineTo(w, w); g.fill(); ['#d98f5c', '#e8b07a', '#c97b4e', '#edc694', '#d99e6a'].forEach((c, i) => { const x = w * (0.22 + i * 0.1), y = w * (0.54 - (i % 3) * 0.05); g.fillStyle = c; g.fillRect(x, y, w * 0.085, w * 0.13); g.fillStyle = '#a14f32'; g.beginPath(); g.moveTo(x - 6, y); g.lineTo(x + w * 0.042, y - 24); g.lineTo(x + w * 0.085 + 6, y); g.fill(); g.fillStyle = '#6a4a35'; g.fillRect(x + 12, y + 20, 10, 14); }); g.fillStyle = '#5b933f'; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(w * (0.05 + i * 0.12), w * (0.8 + caso(i) * 0.12), 34, 0, 7); g.fill(); } });
  fin.add(pezzo(smusso(2.5, 2.8, 0.14, 0.05), mat('#fffaf0', 0.55), 0, 0, 0), new THREE.Mesh(new THREE.PlaneGeometry(2.16, 2.46), new THREE.MeshBasicMaterial({ map: vista })), pezzo(smusso(0.09, 2.5, 0.1, 0.02), mat('#fffaf0', 0.55), 0, 0, 0.08), pezzo(smusso(2.2, 0.09, 0.1, 0.02), mat('#fffaf0', 0.55), 0, 0.2, 0.08), pezzo(smusso(2.8, 0.1, 0.42, 0.03), mat('#fffaf0', 0.55), 0, -1.43, 0.15)); fin.children[1].position.z = 0.075; S.finestra = fin; S.scena.add(muro, S.pavimento, fin);
  zaino = creaZaino(); S.scena.add(zaino); const luce = new THREE.Sprite(new THREE.SpriteMaterial({ map: tAlone, color: '#fff0c8', transparent: true, opacity: 0.35, depthWrite: false, blending: THREE.AdditiveBlending })); luce.scale.set(3.4, 3.4, 1); luce.position.set(0, 1, -0.7); zaino.add(luce); return true;
}
const largo = (si) => { const c = schermo.closest('[class*="col-"]'); if (c) c.classList.toggle('zaino-largo', si); };
function spegni() { schermo.classList.remove('zaino-3d'); largo(false); if (S) S.attiva = false; S = null; contenitore.remove(); document.removeEventListener('zaino:inizio', inizio); schede.forEach((s) => s.removeAttribute('style')); }

function inizio(ev) {
  const d = ev.detail; schede = d.schede; if (!S) { schermo.insertBefore(contenitore, schermo.firstChild); schermo.classList.add('zaino-3d'); largo(true); if (!costruisci()) { spegni(); return; } }
  S.svuotaAnimazioni(); cose.forEach((c) => S.libera(c.g)); presi = salto = 0; mosso = null; scelteTot = d.daTrovare; Object.assign(zaino.userData, { festa: false, chiusa: false });
  cose = d.oggetti.map((o, n) => { const g = OGGETTI[NOMI[o.name]](), b = new THREE.Box3().setFromObject(g), q = b.getSize(new THREE.Vector3()), s = Math.min(1.5, 0.96 / q.x, 1.0 / q.y); g.scale.setScalar(s); S.scena.add(g); const c = { g, s, n, k: 0, casa: new THREE.Vector3(), scheda: d.schede[n], scelto: false }; const su = () => { mosso = c; }, giu = () => { if (mosso === c) mosso = null; }; c.scheda.addEventListener('pointerenter', su); c.scheda.addEventListener('pointerleave', giu); c.scheda.addEventListener('focus', su); c.scheda.addEventListener('blur', giu); return c; });
  righe = 0; S.misura(); const W = col * CX; S.finestra.position.set(stretto ? 0 : W / 2 + 1.25, Math.max(righe * CY - 0.9, 3.1), -0.55); S.finestra.visible = !stretto && righe > 2;
  cose.forEach((c) => { c.g.visible = false; S.anima(0.12 + c.n * 0.03, () => {}, () => { c.g.visible = true; const s = c.s; S.anima(0.5, (k) => { if (!c.scelto) c.s = s * Math.max(0.01, molla(k)); }, () => { c.s = s; }); }); });
}
document.addEventListener('zaino:scelta', (ev) => {
  const c = cose.find((x) => x.scheda === ev.detail.scheda); if (!S || !c) return; c.scelto = true; if (mosso === c) mosso = null; const da = c.g.position.clone(), r0 = c.g.rotation.y, s0 = c.s;
  if (ev.detail.giusto) { const a = zaino.localToWorld(zaino.userData.bocca.clone()), cima = Math.max(da.y, a.y) + 0.9; S.anima(0.75, (k) => { const q = dolce(k), u = 1 - q; c.g.position.set(da.x * u + a.x * q, da.y * u * u + 2 * cima * u * q + a.y * q * q, da.z * u * u + 2 * 2.1 * u * q + a.z * q * q); c.g.rotation.set(q * 2.2, r0 + q * 5, 0); c.g.scale.setScalar(s0 * (1 - q * 0.45)); }, () => { c.g.visible = false; presi += 1 / scelteTot; salto = 1; }); } else { S.anima(1.05, (k) => { if (k < 0.4) { c.g.position.set(da.x + Math.sin(k * 45) * 0.07, da.y, da.z + k); return; } const q = (k - 0.4) / 0.6; c.g.position.set(da.x, da.y + 0.35 * q - 7 * q * q, da.z + 0.4 + q * 1.3); c.g.rotation.set(q * 3, r0, q * 1.6); }, () => { c.g.visible = false; }); }
});
document.addEventListener('zaino:fine', () => { if (!S) return; zaino.userData.chiusa = true; zaino.userData.festa = !ferma(); S.coriandoli(zaino.position.x, zaino.position.y + 1.6 * zaino.userData.s, 1.2); });
document.addEventListener('zaino:inizio', inizio); window.Zaino3D = { info: () => (S ? S.info() : null) };

