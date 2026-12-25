/* «Guarda come si usa»: piccole scene in 3D con l'oggetto vero e ciò a cui si aggancia (cintura, porta, torcia…).
   Le misure sono in millimetri, nelle coordinate dell'oggetto; le scene di ogni sito stanno in uso3d-scene.js.
   Uguale nei siti della Protezione Civile di Genzano e della Misericordia di Ariccia.
   Forme: scatola [x,y,z] · cilindro [raggio, altezza, raggio in cima] · anello [raggio interno, esterno, altezza]
   · toro [raggio, spessore, gradi dell'arco]. «asse» = verso di cilindri, anelli e tori (y se manca).
   «tappe» = [tempo da 0 a 1, dx, dy, dz, giro x, giro y, giro z] (gradi): fra una tappa e l'altra il moto è dolce. */
export function creaScena(T, def) {
  const gruppo = new T.Group(), mossi = [], r = Math.PI / 180;
  const forma = p => {
    const [a, b, c] = p.d;
    let g;
    if (p.f === 'scatola') g = new T.BoxGeometry(a, b, c);
    else if (p.f === 'cilindro') g = new T.CylinderGeometry(c === undefined ? a : c, a, b, 40);
    else if (p.f === 'anello') g = new T.LatheGeometry([[a, 0], [b, 0], [b, c], [a, c], [a, 0]].map(q => new T.Vector2(q[0], q[1] - c / 2)), 96);
    else { g = new T.TorusGeometry(a, b, 14, 48, (c || 360) * r); g.rotateX(Math.PI / 2); }
    if (p.asse === 'x') g.rotateZ(-Math.PI / 2);
    if (p.asse === 'z') g.rotateX(Math.PI / 2);
    return g;
  };
  const metti = (p, padre) => {
    let o;
    if (p.pezzi) { o = new T.Group(); p.pezzi.forEach(q => metti(q, o)); }
    else {
      o = new T.Mesh(forma(p), new T.MeshStandardMaterial({ color: p.colore, roughness: p.lucido ? 0.25 : 0.75,
        metalness: p.lucido ? 0.55 : 0, flatShading: p.f === 'anello', side: p.f === 'anello' ? T.DoubleSide : T.FrontSide }));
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
function quando(tappe, t) {
  let a = tappe[0], b = a;
  for (const x of tappe) { if (x[0] <= t) a = x; b = x; if (x[0] > t) break; }
  const k = b[0] > a[0] ? Math.min(1, Math.max(0, (t - a[0]) / (b[0] - a[0]))) : 0, s = k * k * (3 - 2 * k);
  return [1, 2, 3, 4, 5, 6].map(i => (a[i] || 0) + ((b[i] || 0) - (a[i] || 0)) * s);
}
/* Frase da dire al tempo t: [[tempo, testo], …] */
export const frase = (def, t) => def.frasi.reduce((f, x) => (x[0] <= t ? x[1] : f), def.frasi[0][1]);
