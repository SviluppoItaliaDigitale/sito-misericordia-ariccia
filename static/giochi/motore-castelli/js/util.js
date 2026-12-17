// util.js: strumenti comuni del motore (casualità a semi, matematica, memoria sul dispositivo, eventi).
// Nessuna dipendenza dal browser tranne la memoria (localStorage, con riserva in RAM).

/** Generatore pseudo-casuale riproducibile (mulberry32). Stesso seme = stessa sequenza. */
export function creaRng(seme) {
  let a = seme >>> 0;
  const f = function () {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  f.intero = (min, max) => min + Math.floor(f() * (max - min + 1));
  f.fra = (min, max) => min + f() * (max - min);
  f.scegli = (lista) => lista[Math.floor(f() * lista.length)];
  f.peso = (lista, chiave) => {
    let tot = 0;
    for (const e of lista) tot += e[chiave || 'peso'];
    let r = f() * tot;
    for (const e of lista) { r -= e[chiave || 'peso']; if (r <= 0) return e; }
    return lista[lista.length - 1];
  };
  f.mescola = (lista) => {
    const l = lista.slice();
    for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); const t = l[i]; l[i] = l[j]; l[j] = t; }
    return l;
  };
  return f;
}

/** Hash di una stringa in un numero a 32 bit (per derivare semi da nomi). */
export function hash32(s) {
  let h = 2166136261 >>> 0;
  s = String(s);
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
  return h >>> 0;
}

export const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
export const lerp = (a, b, t) => a + (b - a) * t;
export const liscia = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const dist = (ax, az, bx, bz) => Math.hypot(ax - bx, az - bz);
export const gradi = (r) => r * 180 / Math.PI;

/** Differenza fra due angoli, nell'intervallo [-pi, pi]. */
export function diffAng(a, b) {
  let d = (a - b) % (2 * Math.PI);
  if (d > Math.PI) d -= 2 * Math.PI;
  if (d < -Math.PI) d += 2 * Math.PI;
  return d;
}

/** Rumore di valore 2D deterministico (senza seme: è il terreno, uguale per tutti). */
export function rumore2(x, z) {
  const ix = Math.floor(x), iz = Math.floor(z);
  const fx = x - ix, fz = z - iz;
  const h = (i, j) => { let n = (Math.imul(i, 374761393) + Math.imul(j, 668265263)) | 0; n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };
  const u = fx * fx * (3 - 2 * fx), v = fz * fz * (3 - 2 * fz);
  return lerp(lerp(h(ix, iz), h(ix + 1, iz), u), lerp(h(ix, iz + 1), h(ix + 1, iz + 1), u), v) * 2 - 1;
}

/** Emettitore di eventi minimale: su(), via(), emetti(). */
export function creaEmettitore() {
  const m = new Map();
  return {
    su(nome, fn) { if (!m.has(nome)) m.set(nome, []); m.get(nome).push(fn); return () => this.via(nome, fn); },
    via(nome, fn) { const l = m.get(nome); if (l) { const i = l.indexOf(fn); if (i >= 0) l.splice(i, 1); } },
    emetti(nome, dati) {
      const l = m.get(nome); if (l) for (const fn of l.slice()) fn(dati);
      const t = m.get('*'); if (t) for (const fn of t.slice()) fn(nome, dati);
    }
  };
}

/** Memoria sul dispositivo (localStorage) con riserva in RAM se non disponibile. */
export function creaMemoria(prefisso) {
  const ram = {};
  let ls = null;
  try { ls = window.localStorage; ls.setItem('__t', '1'); ls.removeItem('__t'); } catch (e) { ls = null; }
  return {
    leggi(chiave, predefinito) {
      try {
        const v = ls ? ls.getItem(prefisso + chiave) : ram[chiave];
        return v === null || v === undefined ? predefinito : JSON.parse(v);
      } catch (e) { return predefinito; }
    },
    scrivi(chiave, valore) {
      try { const s = JSON.stringify(valore); if (ls) ls.setItem(prefisso + chiave, s); else ram[chiave] = s; } catch (e) { /* memoria piena: si ignora */ }
    }
  };
}

export const mmss = (s) => { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
export const sostituisci = (t, v) => { // «a» davanti a un comune che comincia per a diventa «ad»; senza luogo si toglie «, vicino a {luogo}»
  let s = String(t);
  if (v && 'luogo' in v && !v.luogo) s = s.replace(/,? ?vicino a \{luogo\}/g, '');
  if (v && typeof v.luogo === 'string' && /^[aA]/.test(v.luogo)) s = s.replace(/\ba \{luogo\}/g, 'ad {luogo}');
  return s.replace(/\{(\w+)\}/g, (m, k) => (v && v[k] !== undefined ? v[k] : m));
};
