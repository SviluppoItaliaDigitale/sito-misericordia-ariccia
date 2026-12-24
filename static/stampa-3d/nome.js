/* Targhetta con l'incarico e il nome, fatta nel browser: il nome non lascia il dispositivo.
   Parte dal file «-base.stl» (la lastra con la cornice) e ci scrive sopra: rifà la faccia superiore con i
   contorni delle lettere e le alza. Nessuna unione di solidi: la superficie resta chiusa e in un pezzo solo. */
import { ShapeUtils, Vector2 } from '/giochi/motore-castelli/vendor/three.module.min.js';

const f = Math.fround, RILIEVO = 1, MINIMO = 4;       // sotto 4 mm il tratto delle lettere è troppo sottile
// largo = spazio dentro la cornice (come SPAZIO in genera.py), alto = [centro, altezza] della zona delle scritte
const ZONE = {
  incarico: { largo: 80, centro: -0.2, alto: 25, incarico: 10, nome: 7 },
  chiaveincarico: { largo: 59, centro: 0, alto: 18.6, incarico: 7, nome: 5.6 },
};
const larga = (t, l) => [...t].reduce((s, c) => s + l[c][0], 0) / 1000 * 100 / 72;

// quanto una riga sale e scende davvero (accenti, coda della Q), in proporzione all'altezza
const estremi = (t, l) => { const y = [...t].flatMap(c => l[c][1].flatMap(g => g[0].filter((_, i) => i % 2))); return [Math.max(...y) / 720, -Math.min(0, ...y) / 720]; };

/* Righe da scrivere, con altezza e posizione; lancia un errore leggibile se non ci stanno. */
export function impagina(tipo, incarico, nome, lettere) {
  const z = ZONE[tipo], righe = incarico.map(t => ({ t: t.toUpperCase(), c: z.incarico }));
  righe.push({ t: nome.trim().replace(/\s+/g, ' ').toUpperCase(), c: z.nome });
  for (const r of righe) {
    const strano = [...r.t].find(c => !lettere[c]);
    if (strano) throw new Error('Il segno «' + strano + '» non si può stampare: usa solo lettere, spazi, apostrofi e trattini.');
    r.c = Math.min(r.c, z.largo / larga(r.t, lettere));
  }
  const stacco = 0.34;
  righe.forEach(r => { [r.su, r.giu] = estremi(r.t, lettere); });
  const somma = () => righe.reduce((s, r, i) => s + r.c * (r.su + r.giu + (i ? stacco : 0)), 0);
  const k = Math.min(1, z.alto / somma());
  righe.forEach(r => { r.c *= k; });
  if (righe.some(r => r.c < MINIMO - 0.01)) throw new Error('Il nome è troppo lungo per essere leggibile: prova con il solo nome o con l\'iniziale.');
  let y = z.centro + somma() / 2;
  righe.forEach((r, i) => { if (i) y -= r.c * stacco; r.y = y - r.c * r.su; y = r.y - r.c * r.giu; });
  return righe;
}

/* Forme delle lettere in millimetri: [esterno, foro, foro…], punti [x, y] */
function forme(righe, lettere) {
  const tutte = [];
  for (const { t, c, y } of righe) {
    const s = c * 100 / 72 / 1000;
    let x = -larga(t, lettere) * c / 2;
    for (const l of t) {
      for (const giri of lettere[l][1]) tutte.push(giri.map(g => { const p = []; for (let i = 0; i < g.length; i += 2) p.push([f(x + g[i] * s), f(y + g[i + 1] * s)]); return p; }));
      x += lettere[l][0] * s;
    }
  }
  return tutte;
}

export function scrivi(base, quota, righe, lettere) {
  // 1. la zona piana più grande alla quota delle scritte (dentro la cornice)
  const chiave = i => base[i] + ',' + base[i + 1], n = base.length / 9, piani = [], lati = new Map();
  for (let i = 0; i < n; i++) {
    const o = i * 9;
    if ([2, 5, 8].some(k => Math.abs(base[o + k] - quota) > 1e-3)) continue;
    const area = (base[o + 3] - base[o]) * (base[o + 7] - base[o + 1]) - (base[o + 6] - base[o]) * (base[o + 4] - base[o + 1]);
    if (area <= 0) continue;
    piani.push({ i, area });
    for (let k = 0; k < 3; k++) lati.set(chiave(o + k * 3) + '>' + chiave(o + (k + 1) % 3 * 3), piani.length - 1);
  }
  const gruppo = new Array(piani.length).fill(-1), aree = [];
  piani.forEach((_, p) => {
    if (gruppo[p] >= 0) return;
    const coda = [p]; gruppo[p] = aree.length; let area = 0;
    while (coda.length) {
      const q = coda.pop(), o = piani[q].i * 9; area += piani[q].area;
      for (let k = 0; k < 3; k++) {
        const v = lati.get(chiave(o + (k + 1) % 3 * 3) + '>' + chiave(o + k * 3));
        if (v !== undefined && gruppo[v] < 0) { gruppo[v] = gruppo[q]; coda.push(v); }
      }
    }
    aree.push(area);
  });
  const g = aree.indexOf(Math.max(...aree)), tolti = new Set(), dopo = new Map(), Z = base[piani[gruppo.indexOf(g)].i * 9 + 2];
  piani.forEach((p, k) => {
    if (gruppo[k] !== g) return;
    tolti.add(p.i);
    for (let e = 0; e < 3; e++) {
      const a = p.i * 9 + e * 3, b = p.i * 9 + (e + 1) % 3 * 3;
      if (!lati.has(chiave(b) + '>' + chiave(a))) dopo.set(chiave(a), b);
    }
  });
  // 2. i suoi contorni: il più largo è l'esterno, gli altri sono fori
  const giri = [];
  while (dopo.size) {
    const giro = []; let k = dopo.keys().next().value;
    while (dopo.has(k)) { const b = dopo.get(k); dopo.delete(k); giro.push([base[b], base[b + 1]]); k = chiave(b); }
    giri.push(giro);
  }
  const area = p => p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0) / 2;
  giri.sort((a, b) => Math.abs(area(b)) - Math.abs(area(a)));
  // 3. faccia rifatta con le lettere come fori, pareti e sommità delle lettere
  const lettera = forme(righe, lettere), nuovi = [], alto = f(Z + RILIEVO);
  // la triangolazione salta i punti allineati (i piedi delle lettere sulla stessa riga): si rimettono dividendo i triangoli
  const triangolo = (a, b, c, punti, z) => {
    for (const [p, q, r] of [[a, b, c], [b, c, a], [c, a, b]]) {
      const dx = q[0] - p[0], dy = q[1] - p[1], l2 = dx * dx + dy * dy;
      for (const m of punti) {
        const t = ((m[0] - p[0]) * dx + (m[1] - p[1]) * dy) / l2;
        if (t <= 1e-7 || t >= 1 - 1e-7 || Math.abs((m[0] - p[0]) * dy - (m[1] - p[1]) * dx) > 1e-6 * Math.sqrt(l2)) continue;
        if ([p, q, r].some(x => x[0] === m[0] && x[1] === m[1])) continue;
        triangolo(p, m, r, punti, z); triangolo(m, q, r, punti, z);
        return;
      }
    }
    nuovi.push(a[0], a[1], z, b[0], b[1], z, c[0], c[1], z);
  };
  const faccia = (fuori, fori, z) => {
    const punti = [...fuori, ...fori.flat()], v = a => a.map(p => new Vector2(p[0], p[1]));
    for (const t of ShapeUtils.triangulateShape(v(fuori), fori.map(v))) {
      const [a, b, c] = t.map(i => punti[i]);
      const giusto = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1]) > 0;
      triangolo(a, giusto ? b : c, giusto ? c : b, punti, z);
    }
  };
  faccia(giri[0], [...giri.slice(1), ...lettera.map(l => l[0])], Z);
  for (const [fuori, ...fori] of lettera) {
    faccia(fuori, fori, alto);
    fori.forEach(b => faccia(b, [], Z));
    for (const giro of [fuori, ...fori]) giro.forEach((a, i) => {
      const b = giro[(i + 1) % giro.length];
      nuovi.push(a[0], a[1], Z, b[0], b[1], Z, b[0], b[1], alto, a[0], a[1], Z, b[0], b[1], alto, a[0], a[1], alto);
    });
  }
  const v = new Float32Array((n - tolti.size) * 9 + nuovi.length);
  let o = 0;
  for (let i = 0; i < n; i++) if (!tolti.has(i)) { v.set(base.subarray(i * 9, i * 9 + 9), o); o += 9; }
  v.set(nuovi, o);
  // 4. controllo: ogni lato appartiene a due facce, altrimenti il file non si consegna
  const conta = new Map(), nodo = i => v[i] + ',' + v[i + 1] + ',' + v[i + 2];
  for (let i = 0; i < v.length; i += 9) for (let e = 0; e < 9; e += 3) {
    const a = nodo(i + e), b = nodo(i + (e + 3) % 9), k = a < b ? a + '|' + b : b + '|' + a;
    conta.set(k, (conta.get(k) || 0) + (a < b ? 1 : -1));
  }
  for (const c of conta.values()) if (c) throw new Error('Con questo nome il file non viene bene: prova a scriverlo in un altro modo.');
  return v;
}

export function stl(v) {
  const n = v.length / 9, b = new ArrayBuffer(84 + n * 50), d = new DataView(b);
  d.setUint32(80, n, true);
  for (let i = 0; i < n; i++) for (let k = 0; k < 9; k++) d.setFloat32(96 + i * 50 + k * 4, v[i * 9 + k], true);
  return b;
}
