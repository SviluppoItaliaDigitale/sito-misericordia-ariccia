// grafo.js: grafo stradale e ricerca del percorso (A*) per navigatore e traffico.
// Nodi = incroci/vertici; archi = tratti rettilinei con tipo, larghezza e stato (chiuso).

class Mucchio { // coda di priorità binaria
  constructor() { this.a = []; }
  get n() { return this.a.length; }
  push(k, v) {
    const a = this.a; a.push([k, v]); let i = a.length - 1;
    while (i > 0) { const p = (i - 1) >> 1; if (a[p][0] <= a[i][0]) break; const t = a[p]; a[p] = a[i]; a[i] = t; i = p; }
  }
  pop() {
    const a = this.a, top = a[0], last = a.pop();
    if (a.length) {
      a[0] = last; let i = 0;
      for (;;) {
        let l = 2 * i + 1, r = l + 1, m = i;
        if (l < a.length && a[l][0] < a[m][0]) m = l;
        if (r < a.length && a[r][0] < a[m][0]) m = r;
        if (m === i) break; const t = a[m]; a[m] = a[i]; a[i] = t; i = m;
      }
    }
    return top;
  }
}

export class Grafo {
  constructor() { this.nodi = []; this.archi = []; this.adiacenza = []; this._chiave = new Map(); }

  /** Crea o riusa un nodo entro `raggio` metri dalla posizione. */
  nodo(x, z, raggio) {
    raggio = raggio === undefined ? 2.5 : raggio;
    const k = Math.round(x / 6) + ',' + Math.round(z / 6);
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
      const l = this._chiave.get((Math.round(x / 6) + i) + ',' + (Math.round(z / 6) + j));
      if (l) for (const id of l) { const n = this.nodi[id]; if (Math.hypot(n.x - x, n.z - z) <= raggio) return id; }
    }
    const id = this.nodi.length;
    this.nodi.push({ id, x, z });
    this.adiacenza.push([]);
    if (!this._chiave.has(k)) this._chiave.set(k, []);
    this._chiave.get(k).push(id);
    return id;
  }

  /** Aggiunge un arco fra due nodi (non duplicato). Restituisce l'arco. */
  arco(a, b, tipo, larghezza, extra) {
    if (a === b) return null;
    for (const ei of this.adiacenza[a]) { const e = this.archi[ei]; if ((e.a === a && e.b === b) || (e.a === b && e.b === a)) return e; }
    const A = this.nodi[a], B = this.nodi[b];
    const len = Math.hypot(B.x - A.x, B.z - A.z);
    if (len < 0.5) return null;
    const e = Object.assign({ id: this.archi.length, a, b, len, tipo, larghezza, chiuso: false, dx: (B.x - A.x) / len, dz: (B.z - A.z) / len, stretta: false }, extra || {});
    this.archi.push(e);
    this.adiacenza[a].push(e.id); this.adiacenza[b].push(e.id);
    return e;
  }

  /** Spezza un arco in due nel punto (x,z): restituisce il nuovo nodo. */
  dividi(arcoId, x, z) {
    const e = this.archi[arcoId];
    const n = this.nodo(x, z, 0.01);
    if (n === e.a || n === e.b) return n;
    const a = e.a, b = e.b;
    this.adiacenza[b] = this.adiacenza[b].filter((i) => i !== e.id);
    const A = this.nodi[a], N = this.nodi[n];
    e.b = n; e.len = Math.hypot(N.x - A.x, N.z - A.z);
    this.adiacenza[n].push(e.id);
    const { id, a: _a, b: _b, len, dx, dz, ...resto } = e;
    this.arco(n, b, e.tipo, e.larghezza, resto);
    return n;
  }

  altroCapo(e, n) { return e.a === n ? e.b : e.a; }

  /**
   * A* da uno o più nodi di partenza (con costo iniziale) a un nodo.
   * opzioni.ammesso(arco) → bool; opzioni.costo(arco) → metri equivalenti.
   */
  percorso(partenze, meta, opzioni) {
    opzioni = opzioni || {};
    const ammesso = opzioni.ammesso || (() => true);
    const costo = opzioni.costo || ((e) => e.len);
    const M = this.nodi[meta];
    const h = (n) => Math.hypot(this.nodi[n].x - M.x, this.nodi[n].z - M.z) * 0.6;
    const g = new Map(), prec = new Map(), chiusi = new Set(), coda = new Mucchio();
    for (const p of partenze) { if (!g.has(p.nodo) || p.costo < g.get(p.nodo)) { g.set(p.nodo, p.costo); coda.push(p.costo + h(p.nodo), p.nodo); } }
    while (coda.n) {
      const [, n] = coda.pop();
      if (chiusi.has(n)) continue;
      chiusi.add(n);
      if (n === meta) {
        const nodi = [n]; let c = n;
        while (prec.has(c)) { c = prec.get(c); nodi.push(c); }
        nodi.reverse();
        let lunghezza = 0;
        for (let i = 1; i < nodi.length; i++) { const A = this.nodi[nodi[i - 1]], B = this.nodi[nodi[i]]; lunghezza += Math.hypot(A.x - B.x, A.z - B.z); }
        return { nodi, lunghezza, costo: g.get(n), punti: nodi.map((id) => [this.nodi[id].x, this.nodi[id].z]) };
      }
      for (const ei of this.adiacenza[n]) {
        const e = this.archi[ei];
        if (e.chiuso || !ammesso(e)) continue;
        const m = this.altroCapo(e, n);
        if (chiusi.has(m)) continue;
        const nuovo = g.get(n) + costo(e);
        if (!g.has(m) || nuovo < g.get(m)) { g.set(m, nuovo); prec.set(m, n); coda.push(nuovo + h(m), m); }
      }
    }
    return null;
  }

  /** Nodo più vicino a un punto (ricerca lineare: i nodi sono poche migliaia). */
  piuVicino(x, z, filtro) {
    let best = -1, bd = Infinity;
    for (const n of this.nodi) {
      const d = (n.x - x) * (n.x - x) + (n.z - z) * (n.z - z);
      if (d < bd && (!filtro || filtro(n))) { bd = d; best = n.id; }
    }
    return best;
  }

  /** Vero se esiste un percorso (ignora gli archi chiusi). */
  raggiungibile(a, b, ammesso) { return !!this.percorso([{ nodo: a, costo: 0 }], b, { ammesso }); }
}
