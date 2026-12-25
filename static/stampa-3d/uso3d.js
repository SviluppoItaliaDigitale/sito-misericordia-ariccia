/* «Guarda come si usa»: piccole scene in 3D con l'oggetto vero e ciò a cui si aggancia (cintura, porta, torcia…).
   Le misure sono in millimetri, nelle coordinate dell'oggetto; le scene di ogni sito stanno in uso3d-scene.js.
   Uguale nei siti della Protezione Civile di Genzano e della Misericordia di Ariccia.
   Forme: scatola [x,y,z] · cilindro [raggio, altezza, raggio in cima] · anello [raggio interno, esterno, altezza]
   · toro [raggio, spessore, gradi dell'arco] · coppa [raggio in basso, altezza, raggio in alto] (piatti e bicchieri, con la
   base nel punto p) · sagoma [[punti x, y], spessore]. «asse» = verso di cilindri, anelli e tori (y se manca).
   «tappe» = [tempo da 0 a 1, dx, dy, dz, giro x, giro y, giro z] (gradi): fra una tappa e l'altra il moto è dolce. */
export function creaScena(T, def) {
  const gruppo = new T.Group(), mossi = [], r = Math.PI / 180;
  const forma = p => {
    const [a, b, c] = p.d;
    let g;
    if (p.f === 'scatola') g = new T.BoxGeometry(a, b, c);
    else if (p.f === 'cilindro') g = new T.CylinderGeometry(c === undefined ? a : c, a, b, 40);
    else if (p.f === 'anello') g = new T.LatheGeometry([[a, 0], [b, 0], [b, c], [a, c], [a, 0]].map(q => new T.Vector2(q[0], q[1] - c / 2)), 96);
    else if (p.f === 'coppa') g = new T.LatheGeometry([[0, 0], [a, 0], [c, b], [c - 1.6, b], [a - 1, 1.8], [0, 1.8]].map(q => new T.Vector2(q[0], q[1])), 72);
    else if (p.f === 'sagoma') {
      g = new T.ExtrudeGeometry(new T.Shape(a.map(q => new T.Vector2(q[0], q[1]))), { depth: b, bevelEnabled: true, bevelSize: 1.5, bevelThickness: 1.5, bevelSegments: 3 });
      g.translate(0, 0, -b / 2);
    } else { g = new T.TorusGeometry(a, b, 14, 48, (c || 360) * r); g.rotateX(Math.PI / 2); }
    if (p.asse === 'x') g.rotateZ(-Math.PI / 2);
    if (p.asse === 'z') g.rotateX(Math.PI / 2);
    return g;
  };
  const metti = (p, padre) => {
    let o;
    if (p.pezzi) { o = new T.Group(); p.pezzi.forEach(q => metti(q, o)); }
    else {
      o = new T.Mesh(forma(p), new T.MeshStandardMaterial({ color: p.colore, roughness: p.lucido ? 0.25 : 0.75,
        metalness: p.lucido ? 0.55 : 0, flatShading: p.f === 'anello' || p.f === 'coppa', transparent: !!p.op, opacity: p.op || 1, side: p.f === 'anello' || p.f === 'coppa' ? T.DoubleSide : T.FrontSide }));
      o.castShadow = o.receiveShadow = true;
    }
    const pos = p.p || [0, 0, 0], giro = p.r || [0, 0, 0];
    o.position.set(...pos);
    o.rotation.set(giro[0] * r, giro[1] * r, giro[2] * r);
    if (p.tappe) mossi.push([o, pos, giro, p.tappe]);
    padre.add(o);
  };
  def.cose.forEach(p => metti(p, gruppo));
  return {
    gruppo,
    /* t da 0 a 1; restituisce lo spostamento dell'oggetto [dx, dy, dz, gx, gy, gz] */
    applica(t) {
      mossi.forEach(([o, pos, giro, tappe]) => {
        const m = quando(tappe, t);
        o.position.set(pos[0] + m[0], pos[1] + m[1], pos[2] + m[2]);
        o.rotation.set((giro[0] + m[3]) * r, (giro[1] + m[4]) * r, (giro[2] + m[5]) * r);
      });
      return def.oggetto ? quando(def.oggetto, t) : [0, 0, 0, 0, 0, 0];
    },
    libera() { gruppo.traverse(o => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } }); },
  };
}
export function quando(tappe, t) {
  let a = tappe[0], b = a;
  for (const x of tappe) { if (x[0] <= t) a = x; b = x; if (x[0] > t) break; }
  const k = b[0] > a[0] ? Math.min(1, Math.max(0, (t - a[0]) / (b[0] - a[0]))) : 0, s = k * k * (3 - 2 * k);
  return [1, 2, 3, 4, 5, 6].map(i => (a[i] || 0) + ((b[i] || 0) - (a[i] || 0)) * s);
}
/* Frase da dire al tempo t: [[tempo, testo], …] */
export const frase = (def, t) => def.frasi.reduce((f, x) => (x[0] <= t ? x[1] : f), def.frasi[0][1]);

/* Quote di ingombro attorno a una scatola {min, max}: largo (x), alto (y) e spesso (z), con le frecce e la misura in mm.
   «distanza» = quanto sta lontano chi guarda, così le etichette si leggono a ogni scala. */
export function creaMisure(T, scatola, distanza, carattere, colore) {
  const { min: a, max: b } = scatola, lato = Math.max(b.x - a.x, b.y - a.y), via = lato * 0.09, gr = new T.Group();
  const riga = new T.LineBasicMaterial({ color: colore }), num = v => (Math.round(v * 10) / 10).toLocaleString('it-IT') + ' mm';
  const etichetta = (testo, alta) => {
    const c = document.createElement('canvas'), x = c.getContext('2d');
    c.width = 384; c.height = 112;
    x.fillStyle = '#ffffff'; x.strokeStyle = colore; x.lineWidth = 8;
    x.fillRect(4, 4, 376, 104); x.strokeRect(4, 4, 376, 104);
    x.fillStyle = colore; x.font = '700 60px ' + carattere; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText(testo, 192, 60);
    const mappa = new T.CanvasTexture(c);
    mappa.colorSpace = T.SRGBColorSpace;
    const s = new T.Sprite(new T.SpriteMaterial({ map: mappa, depthTest: false, toneMapped: false }));
    s.scale.set(alta * 384 / 112, alta, 1);
    s.renderOrder = 5;
    return s;
  };
  const quota = (p, q, fuori, testo) => {
    const P = new T.Vector3(...p), Q = new T.Vector3(...q), f = new T.Vector3(...fuori).multiplyScalar(via);
    const p1 = P.clone().add(f), q1 = Q.clone().add(f), giu = Q.clone().sub(P).normalize(), pt = lato * 0.022, sq = f.clone().normalize().multiplyScalar(pt * 0.5);
    const v = [P, p1.clone().addScaledVector(f, 0.2), Q, q1.clone().addScaledVector(f, 0.2), p1, q1];
    [[p1, 1], [q1, -1]].forEach(([o, s]) => [1, -1].forEach(z => v.push(o, o.clone().addScaledVector(giu, pt * s).addScaledVector(sq, z))));
    gr.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(v), riga));
    const e = etichetta(testo, distanza * 0.036);
    e.position.copy(p1).add(q1).multiplyScalar(0.5).addScaledVector(f, 0.55);
    gr.add(e);
  };
  const [x, y, z] = [b.x - a.x, b.y - a.y, b.z - a.z].map(num);
  quota([a.x, a.y, b.z], [b.x, a.y, b.z], [0, -1, 0], x);
  quota([a.x, a.y, b.z], [a.x, b.y, b.z], [-1.6, 0, 0], y);
  quota([b.x, a.y, a.z], [b.x, a.y, b.z], [1.4, -0.5, 0], z);
  gr.userData = {
    testo: `largo ${x}, alto ${y}, spesso ${z}`,
    libera() { riga.dispose(); gr.traverse(o => { if (o.isLineSegments) o.geometry.dispose(); if (o.isSprite) { o.material.map.dispose(); o.material.dispose(); } }); },
  };
  return gr;
}
