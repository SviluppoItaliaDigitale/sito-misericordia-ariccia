/* Targhetta con l'incarico e il nome, fatta nel browser: il nome non lascia il dispositivo.
   Parte dal file «-base.stl» (la lastra con la cornice) e ci scrive sopra: rifà la faccia superiore con i
   contorni delle lettere e le alza. Nessuna unione di solidi: la superficie resta chiusa e in un pezzo solo. */
import { ShapeUtils, Vector2 } from '/giochi/motore-castelli/vendor/three.module.min.js';

const f = Math.fround, RILIEVO = 1, MINIMO = 4;       // sotto 4 mm il tratto delle lettere è troppo sottile
// largo = spazio dentro la cornice (come SPAZIO in genera.py), alto = [centro, altezza] della zona delle scritte
const ZONE = {
  incarico: { largo: 80, centro: -0.2, alto: 25, incarico: 10, nome: 7 },
  chiaveincarico: { largo: 59, centro: 0, alto: 18.6, incarico: 7, nome: 5.6 },
  'chiaveincarico-grande': { largo: 75, centro: 0, alto: 22.6, incarico: 8, nome: 6.4 },
  sangue: { largo: 55, centro: 0, alto: 31, incarico: [13, 5.4], nome: 5.4 },      // gruppo in grande, poi «Rh …»
  'sangue-grande': { largo: 75, centro: 0, alto: 31, incarico: [13, 5.4], nome: 6 },
};
for (const g of ['', '-grande']) ZONE['carrello' + g] = ZONE['chiaveincarico' + g];     // stesso manico
const larga = (t, l) => [...t].reduce((s, c) => s + l[c][0], 0) / 1000 * 100 / 72;

// quanto una riga sale e scende davvero (accenti, coda della Q), in proporzione all'altezza
const estremi = (t, l) => { const y = [...t].flatMap(c => l[c][1].flatMap(g => g[0].filter((_, i) => i % 2))); return [Math.max(...y) / 720, -Math.min(0, ...y) / 720]; };

const STRETTO = 0.8;   // un cognome lunghissimo si può stringere fino all'80%: il tratto resta sopra 0,6 mm

/* Tutti i modi di mandare a capo un nome su una, due o tre righe */
function aCapo(nome) {
  const parole = nome.split(' '), modi = [];
  const prova = (da, righe) => {
    if (da === parole.length) { modi.push(righe); return; }
    if (righe.length < 3) for (let a = da + 1; a <= parole.length; a++) prova(a, [...righe, parole.slice(da, a).join(' ')]);
  };
  prova(0, []);
  return modi;
}

/* impagina: righe da scrivere, con altezza, larghezza e posizione. Prova ogni modo di andare a capo e tiene il nome più
   grande, a parità su meno righe; lancia un errore leggibile solo se non ci sta in nessun modo. */
export function impagina(tipo, incarico, nome, lettere) {
  const z = ZONE[tipo];
  nome = nome.trim().replace(/\s+/g, ' ').toUpperCase();
  const strano = [...nome].find(c => !lettere[c] || c === 'h');
  if (strano) throw new Error('Il segno «' + strano + '» non si può stampare: usa solo lettere, spazi, apostrofi e trattini.');
  let scelta = null;
  for (const parti of aCapo(nome)) for (const stacco of [0.34, 0.2]) {
    const righe = [...incarico.map((t, i) => ({ t: t.toUpperCase().replace(/^RH /, 'Rh '), c: [].concat(z.incarico)[i] || z.incarico })), ...parti.map(t => ({ t, c: z.nome, nome: true }))];
    for (const r of righe) {
      const piena = larga(r.t, lettere);
      r.c = Math.min(r.c, Math.max(z.largo / piena, Math.min(MINIMO, z.largo / piena / STRETTO)));
      [r.su, r.giu] = estremi(r.t, lettere);
    }
    const alta = c => righe.reduce((s, r, i) => s + c(r) * (r.su + r.giu + (i ? stacco : 0)), 0);
    if (alta(() => MINIMO) > z.alto || righe.some(r => r.c < MINIMO - 1e-6)) continue;
    // se in altezza non ci stanno si riducono insieme, mai sotto il minimo
    let k = 1;
    while (alta(r => Math.max(MINIMO, r.c * k)) > z.alto + 1e-6) k -= 0.01;
    righe.forEach(r => { r.c = Math.max(MINIMO, r.c * k); r.stretta = Math.min(1, z.largo / (larga(r.t, lettere) * r.c)); });
    const nomi = righe.filter(r => r.nome), voto = Math.min(...nomi.map(r => r.c * r.stretta)) - 0.5 * (parti.length - 1);
    if (!scelta || voto > scelta.voto + 1e-6) scelta = { voto, righe, stacco };
  }
  if (!scelta) {
    const p = nome.split(' '), corto = p.length > 1 ? p[0][0] + '. ' + p[p.length - 1] : p[0];
    throw new Error('Il nome è troppo lungo per essere leggibile.' + (corto !== nome ? ' Prova con «' + corto + '».' : ''));
  }
  const { righe, stacco } = scelta, tot = righe.reduce((s, r, i) => s + r.c * (r.su + r.giu + (i ? stacco : 0)), 0);
  let y = z.centro + tot / 2;
  righe.forEach((r, i) => { if (i) y -= r.c * stacco; r.y = y - r.c * r.su; y = r.y - r.c * r.giu; });
  return righe;
}

/* Righe e file di partenza: se il nome non entra e c'è il formato grande, usa quello */
export function prepara(tipo, incarico, nome, lettere) {
  try { return { righe: impagina(tipo, incarico, nome, lettere), base: '-base.stl' }; } catch (e) {
    if (!ZONE[tipo + '-grande'] || !/lungo/.test(e.message)) throw e;
    return { righe: impagina(tipo + '-grande', incarico, nome, lettere), base: '-base-grande.stl' };
  }
}

/* Forme delle lettere in millimetri: [esterno, foro, foro…], punti [x, y] */
function forme(righe, lettere) {
  const tutte = [];
  for (const { t, c, y, stretta } of righe) {
    const s = c * 100 / 72 / 1000, sx = s * stretta;
    let x = -larga(t, lettere) * c * stretta / 2;
    for (const l of t) {
      for (const giri of lettere[l][1]) tutte.push(giri.map(g => { const p = []; for (let i = 0; i < g.length; i += 2) p.push([f(x + g[i] * sx), f(y + g[i + 1] * s)]); return p; }));
      x += lettere[l][0] * sx;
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
