// persone3d.js: figure low-poly con proporzioni naturali (testa circa 1/7,5 dell'altezza), usate per pedoni, persone da prendere in carico e personale del reparto.
// Le mani sono guanti semplici e corretti (un blocco con il pollice staccato): da vicino non si vedono dita deformi. Nessun volto, nessun dato di persone vere.
// Pose: 'in-piedi', 'carrozzina' (persona seduta su una carrozzina con freni, ruote e spingi-mano), 'cammina' (si anima con il tempo).

import * as THREE from '../vendor/three.module.min.js';

const mats = new Map();
const mat = (c) => { if (!mats.has(c)) mats.set(c, new THREE.MeshLambertMaterial({ color: c })); return mats.get(c); };
const PELLI = ['#e2b896', '#c89870', '#a67650', '#f0cfb2'];
const CAPELLI = ['#2b211b', '#6b4a2e', '#b9b2a6', '#cfcac0', '#8a5a34'];

function arto(w, l, c) { const g = new THREE.BoxGeometry(w, l, w); g.translate(0, -l / 2, 0); return new THREE.Mesh(g, mat(c)); }
/** Mano: palmo + pollice (due falangi) + quattro dita (tre falangi ciascuna, come nel corpo vero). lato = -1/+1: il pollice sta verso il corpo. */
function mano(pelle, lato) {
  const g = new THREE.Group(), M = mat(pelle);
  const palmo = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.075, 0.034), M); palmo.position.y = -0.0375; g.add(palmo);
  const dito = (x, lung, larg, y0, rotz, falangi) => { // gruppo «dito»: falangi in fila, ognuna più corta della precedente
    const d = new THREE.Group(); d.userData.dito = true; d.position.set(x, y0, 0); d.rotation.z = rotz;
    let y = 0; for (let i = 0; i < falangi; i++) { const l = lung * (i === 0 ? 0.42 : i === 1 ? 0.33 : 0.25) * (falangi === 2 ? 1.2 : 1), f = new THREE.Mesh(new THREE.BoxGeometry(larg * (1 - i * 0.1), l * 0.96, larg * 0.9), M); f.position.y = y - l / 2; d.add(f); y -= l; }
    g.add(d); return d;
  };
  const lunghezze = [0.052, 0.062, 0.058, 0.046], xs = [-0.03, -0.01, 0.01, 0.03];
  for (let i = 0; i < 4; i++) dito(xs[i], lunghezze[i], 0.017, -0.075, 0, 3); // indice, medio, anulare, mignolo
  dito(-lato * 0.05, 0.048, 0.022, -0.02, lato * 0.5, 2); // pollice, staccato e inclinato
  g.userData.dita = g.children.filter((c) => c.userData.dito).length;
  return g;
}
/** Controllo automatico: ogni mano creata ha cinque dita; altrimenti l'errore ferma il caricamento. */
export function contaDita(g) { let n = 0; g.traverse((o) => { if (o.userData && o.userData.dito) n++; }); return n; }
function manoControllata(pelle, lato) { const m = mano(pelle, lato); if (contaDita(m) !== 5) throw new Error('Mano con ' + contaDita(m) + ' dita invece di 5'); return m; }

/** opz: {alt (m), giacca, pantaloni, pelle, capelli, pose, fluo (gilet), id} */
export function creaPersona(opz) {
  const o = opz || {}, H = o.alt || 1.7, k = H / 1.7, pelle = o.pelle || PELLI[(o.id || 0) % PELLI.length];
  const g = new THREE.Group(), pose = o.pose || 'in-piedi';
  const giacca = o.giacca || '#2e6fa8', pant = o.pantaloni || '#2d3340';
  const busto = new THREE.Mesh(new THREE.BoxGeometry(0.42 * k, 0.58 * k, 0.24 * k), mat(giacca));
  const seduta = pose === 'carrozzina';
  const yAnca = seduta ? 0.5 : 0.9 * k;
  busto.position.set(0, yAnca + 0.29 * k, 0); g.add(busto);
  if (o.fluo) { const f = new THREE.Mesh(new THREE.BoxGeometry(0.44 * k, 0.4 * k, 0.26 * k), mat('#e6ef2a')); f.position.set(0, yAnca + 0.3 * k, 0); g.add(f); }
  const collo = new THREE.Mesh(new THREE.CylinderGeometry(0.05 * k, 0.055 * k, 0.08 * k, 6), mat(pelle)); collo.position.set(0, yAnca + 0.62 * k, 0); g.add(collo);
  const testa = new THREE.Mesh(new THREE.SphereGeometry(0.115 * k, 10, 8), mat(pelle)); testa.scale.set(0.9, 1.1, 1); testa.position.set(0, yAnca + 0.76 * k, 0); g.add(testa);
  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.12 * k, 10, 6, 0, Math.PI * 2, 0, Math.PI * 0.55), mat(o.capelli || CAPELLI[(o.id || 0) % CAPELLI.length])); cap.scale.set(0.92, 1.1, 1.02); cap.position.set(0, yAnca + 0.775 * k, -0.005); g.add(cap);
  const spalle = yAnca + 0.52 * k;
  const bracci = [], gomiti = [];
  for (const lx of [-1, 1]) {
    const b = new THREE.Group(); b.position.set(lx * 0.255 * k, spalle, 0);
    const su = arto(0.09 * k, 0.28 * k, giacca); b.add(su);
    const gomito = new THREE.Group(); gomito.position.y = -0.28 * k; const giu = arto(0.075 * k, 0.26 * k, giacca); gomito.add(giu); const m = manoControllata(pelle, lx); m.position.y = -0.26 * k; gomito.add(m); b.add(gomito);
    // pose naturali: in piedi braccia lungo i fianchi, appena scostate e con il gomito piegato; seduta: avambracci sui braccioli
    if (seduta) { b.rotation.x = 0.12; gomito.rotation.x = -1.45; b.rotation.z = lx * 0.04; }
    else { b.rotation.x = 0.05; b.rotation.z = lx * 0.07; gomito.rotation.x = -0.28; }
    g.add(b); bracci.push(b); gomiti.push(gomito);
  }
  const gambe = [];
  for (const lx of [-1, 1]) {
    const l = new THREE.Group(); l.position.set(lx * 0.1 * k, yAnca, 0);
    const co = arto(0.14 * k, 0.44 * k, pant); l.add(co);
    const gi = new THREE.Group(); gi.position.y = -0.44 * k; const ti = arto(0.115 * k, 0.4 * k, pant); gi.add(ti);
    const piede = new THREE.Mesh(new THREE.BoxGeometry(0.1 * k, 0.07 * k, 0.26 * k), mat('#24262a')); piede.position.set(0, -0.42 * k, 0.07 * k); gi.add(piede); l.add(gi);
    if (seduta) { l.rotation.x = -1.5; gi.rotation.x = 1.5; l.position.z = 0.05; }
    g.add(l); gambe.push(l);
  }
  if (seduta) { // carrozzina: telaio, schienale, due ruote grandi con cerchio, ruotine, freni inseriti
    const tel = mat('#3a3f45');
    const sed = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.05, 0.46), tel); sed.position.set(0, 0.48, 0.02); g.add(sed);
    const sch = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.46, 0.04), tel); sch.position.set(0, 0.72, -0.2); g.add(sch);
    for (const lx of [-1, 1]) {
      const r = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.018, 6, 18), tel); r.rotation.y = Math.PI / 2; r.position.set(lx * 0.27, 0.32, -0.05); g.add(r);
      const rt = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.015, 5, 10), tel); rt.rotation.y = Math.PI / 2; rt.position.set(lx * 0.23, 0.08, 0.3); g.add(rt);
      const br = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.035, 0.34), tel); br.position.set(lx * 0.255, 0.665, 0.02); g.add(br);
      const mn = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.04, 0.2), tel); mn.position.set(lx * 0.25, 0.95, -0.28); g.add(mn);
    }
    g.position.y = 0; g.userData.carrozzina = true;
  }
  g.userData.bracci = bracci; g.userData.gomiti = gomiti; g.userData.gambe = gambe; g.userData.pose = pose;
  return g;
}

/** Cammino semplice: braccia e gambe in controfase. */
export function animaPersona(g, t, vel) {
  if (g.userData.pose !== 'cammina') return;
  const a = Math.sin(t * 6) * 0.5 * Math.min(1, vel), U = g.userData;
  U.gambe[0].rotation.x = a; U.gambe[1].rotation.x = -a; // braccia in controfase rispetto alle gambe, con il gomito sempre un po' piegato
  U.bracci[0].rotation.x = -a * 0.7; U.bracci[1].rotation.x = a * 0.7;
  U.gomiti[0].rotation.x = -0.28 - Math.max(0, -a) * 0.5; U.gomiti[1].rotation.x = -0.28 - Math.max(0, a) * 0.5;
}
