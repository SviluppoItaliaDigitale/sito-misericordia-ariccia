// traffico.js: auto sulle corsie, semafori, strisce pedonali con pedoni, autobus alla fermata, auto in doppia fila,
// cantieri a senso unico alternato, mezzi di soccorso in sirena a cui dare strada.
// Guida semplice ma leggibile: ogni auto segue un arco del grafo, rallenta davanti a ostacoli, segnali rossi e pedoni.
// Densità e scelte nascono dal seme della partita; i numeri stanno in regole.json (sezione traffico).

import { creaRng, clamp, diffAng, dist } from './util.js';
import { aggiornaBracci, segnaleMio } from './guida.js?v=20270102d';

let PROSSIMO_ID = 1;

export class Traffico {
  constructor(sim) {
    this.sim = sim; this.M = sim.mondo; this.G = sim.mondo.grafo; this.T = sim.R.traffico;
    this.agenti = []; this.pedoni = []; this.cantieri = []; this.barriere = []; this.segnaliDin = [];
    this.segPerArco = new Map();
    for (const s of this.M.segnali) this._aggSeg(s);
    this.rng = creaRng(sim.seme ^ 0x5bd1e995);
    this.tSoccorso = this.rng.fra(this.T.soccorso.ogni_s[0], this.T.soccorso.ogni_s[1]);
    this.tSpawnPed = 0;
    this.densita = 1;
    this.presenza = {};  // per soccorso: stato di precedenza
    this.PROVA_SOCCORSO = false;
  }

  _aggSeg(s) { if (!this.segPerArco.has(s.arco)) this.segPerArco.set(s.arco, []); this.segPerArco.get(s.arco).push(s); }

  statoSegnale(s) {
    if (s.tipo === 'semaforo') return this.M.statoSemaforo(s, this.sim.tempo);
    const C = this.T.cantiere, ciclo = 2 * (C.verde_s + C.pausa_s);
    const u = (this.sim.tempo + s.offset) % ciclo;
    const ok = s.verso > 0 ? (u < C.verde_s) : (u >= C.verde_s + C.pausa_s && u < 2 * C.verde_s + C.pausa_s);
    return ok ? 'verde' : 'rosso';
  }

  // ---- impianto iniziale (a seme)
  prepara(opz) {
    const { M, G, rng } = this, T = this.T;
    const aperti = (id) => !G.archi[id].chiuso;
    // strade chiuse: sul percorso più breve non devono lasciare la meta irraggiungibile
    const nChiuse = Math.min(opz.stradeChiuse || 0, T.strade_chiuse_max);
    const cand = rng.mescola(G.archi.filter((e) => e.tipo === 'asfalto' && e.len > 20 && !(e.paese === undefined && e.len > 300)));
    let fatte = 0;
    for (const e of cand) {
      if (fatte >= nChiuse) break;
      if (opz.protetti && opz.protetti.some((n) => Math.hypot(G.nodi[e.a].x - G.nodi[n].x, G.nodi[e.a].z - G.nodi[n].z) < 60 || Math.hypot(G.nodi[e.b].x - G.nodi[n].x, G.nodi[e.b].z - G.nodi[n].z) < 60)) continue;
      e.chiuso = true;
      if (opz.catena && opz.catena.length > 1) {
        let ok = true;
        for (let i = 1; i < opz.catena.length; i++) if (!G.raggiungibile(opz.catena[i - 1], opz.catena[i], opz.ammesso)) { ok = false; break; }
        if (!ok) { e.chiuso = false; continue; }
      }
      fatte++;
      const A = G.nodi[e.a], B = G.nodi[e.b], mx = (A.x + B.x) / 2, mz = (A.z + B.z) / 2;
      this.barriere.push({ x: mx, z: mz, dx: e.dx, dz: e.dz, larg: e.larghezza, arco: e.id });
    }
    // cantieri a senso unico alternato
    const cantCand = rng.mescola(M.candidati.cantiere.filter((id) => aperti(id)));
    for (let i = 0; i < (opz.cantieri || 0) && i < cantCand.length; i++) this._creaCantiere(G.archi[cantCand[i]]);
    // auto in doppia fila
    const dfCand = rng.mescola(M.candidati.doppiaFila.filter((id) => aperti(id) && !this.cantieri.some((c) => c.arco === id)));
    for (let i = 0; i < (opz.doppiaFila || 0) && i < dfCand.length; i++) {
      const e = G.archi[dfCand[i]];
      this._spawnStatico(e, e.len * 0.5, rng() < 0.5 ? 1 : -1, 'doppia');
    }
    // autobus alla fermata
    for (const f of M.fermate) {
      if (rng() > 0.7 * (opz.densita || 1)) continue;
      const e = G.archi[f.arco];
      const da = e.dx * f.dx + e.dz * f.dz > 0 ? e.a : e.b;
      const ag = this._nuovoAgente('bus', e, da, f.t);
      ag.fermo = true; ag.sosta = rng.fra(T.bus.sosta_s[0], T.bus.sosta_s[1]) * rng.fra(0.5, 3); ag.off = ag.offT = T.corsia_m; ag.alFermo = true;
      this._posiziona(ag, 1); this.agenti.push(ag);
    }
    // popolazione iniziale
    this.densita = opz.densita === undefined ? 1 : opz.densita;
    this.riempi(true);
  }

  _creaCantiere(e) {
    const C = this.T.cantiere, tm = e.len / 2, mezza = C.lunghezza_m / 2;
    const c = { arco: e.id, tm, mezza, offset: this.rng.fra(0, 8), coni: [] };
    const A = this.G.nodi[e.a];
    for (let k = -1; k <= 1.01; k += 0.5) {
      const t = tm + k * mezza, off = e.larghezza * 0.25;
      c.coni.push({ x: A.x + e.dx * t - e.dz * off, z: A.z + e.dz * t + e.dx * off, r: 0.6 });
    }
    // la corsia destra (nel verso a→b) resta occupata dai coni: si passa a turno nell'altra
    this.cantieri.push(c);
    for (const verso of [1, -1]) {
      const t = verso > 0 ? tm - mezza - 4 : tm + mezza + 4;
      const s = { tipo: 'cantiere', verso, arco: e.id, t, dx: e.dx * verso, dz: e.dz * verso, x: A.x + e.dx * t, z: A.z + e.dz * t, offset: c.offset, prec: 0, gruppo: 0 };
      this.segnaliDin.push(s); this._aggSeg(s);
    }
  }

  _nuovoAgente(kind, e, da, t) {
    const T = this.T, md = this.sim.dati.mezzi;
    let tipo;
    if (kind === 'bus') tipo = md.traffico.find((x) => x.id === 'bus');
    else if (kind === 'soccorso') tipo = { sagoma: md.soccorso_traffico.sagoma, colori: [md.soccorso_traffico.colore] };
    else tipo = this.rng.peso(md.traffico.filter((x) => x.peso > 0));
    const larg = kind === 'bus' ? 2.5 : kind === 'soccorso' ? 2.0 : (tipo.sagoma === 'furgone-pedana' ? 2.0 : 1.75);
    const lung = kind === 'bus' ? (tipo.lunghezza || 9) : kind === 'soccorso' ? 5.4 : (tipo.sagoma === 'furgone-pedana' ? 5.0 : T.lunghezza_auto);
    return { id: PROSSIMO_ID++, kind, sagoma: tipo.sagoma, colore: this.rng.scegli(tipo.colori), lung, larg,
      arco: e.id, da, a: this.G.altroCapo(e, da), t, verso: e.a === da ? 1 : -1, off: T.corsia_m, offT: T.corsia_m,
      vel: 0, x: 0, z: 0, psi: 0, fattore: this.rng.fra(0.72, 0.95), prox: null, ferma: 0, ignora: 0, fermo: false, sirena: false, cedere: false };
  }

  _spawnStatico(e, t, verso, motivo) {
    const da = verso > 0 ? e.a : e.b;
    const ag = this._nuovoAgente('statico', e, da, verso > 0 ? t : e.len - t);
    ag.sagoma = 'utilitaria'; ag.fermo = true; ag.off = ag.offT = this.T.corsia_m + 0.9; ag.statico = true; ag.motivo = motivo;
    this._posiziona(ag, 1); this.agenti.push(ag);
  }

  _posiziona(ag, k) {
    const e = this.G.archi[ag.arco], A = this.G.nodi[ag.da];
    const dx = ag.verso > 0 ? e.dx : -e.dx, dz = ag.verso > 0 ? e.dz : -e.dz;
    ag.x = A.x + dx * ag.t - dz * ag.off; ag.z = A.z + dz * ag.t + dx * ag.off;
    const target = Math.atan2(dx, dz);
    ag.psi = k >= 1 ? target : ag.psi + diffAng(target, ag.psi) * k;
    ag.dx = dx; ag.dz = dz;
  }

  _scegliProssimo(ag) {
    const G = this.G, e = G.archi[ag.arco];
    const cand = [];
    for (const ei of G.adiacenza[ag.a]) {
      const f = G.archi[ei];
      if (f.id === e.id || f.chiuso || (f.tipo !== 'asfalto' && f.tipo !== 'vicolo')) continue;
      const dx = f.a === ag.a ? f.dx : -f.dx, dz = f.a === ag.a ? f.dz : -f.dz;
      cand.push({ f, dx, dz, peso: 1 + Math.max(0, ag.dx * dx + ag.dz * dz) * 2 });
    }
    if (!cand.length) { ag.prox = null; return; }
    ag.prox = this.rng.peso(cand);
  }

  /** Riempie fino alla densità richiesta con auto lontane dal giocatore. */
  riempi(iniziale) {
    const { M, G, sim, T } = this;
    const v = sim.v;
    const target = Math.round(T.max_auto * clamp(this.densita * sim.qualita.traffico, 0, 1));
    let n = this.agenti.filter((a) => a.kind === 'auto').length;
    let tentativi = iniziale ? 200 : 8;
    while (n < target && tentativi-- > 0) {
      const e = G.archi[this.rng.intero(0, G.archi.length - 1)];
      if (e.chiuso || (e.tipo !== 'asfalto' && e.tipo !== 'vicolo') || e.len < 12) continue;
      const verso = this.rng() < 0.5 ? 1 : -1, da = verso > 0 ? e.a : e.b;
      const t = this.rng.fra(2, e.len - 2);
      const A = G.nodi[da], x = A.x + (verso > 0 ? e.dx : -e.dx) * t, z = A.z + (verso > 0 ? e.dz : -e.dz) * t;
      const d = dist(x, z, v.x, v.z);
      if (d < T.raggio_spawn_min || d > T.raggio_spawn_max) {
        if (!(iniziale && d >= T.raggio_spawn_min && d <= T.raggio_despawn * 0.95)) continue;
      }
      if (this.agenti.some((o) => dist(o.x, o.z, x, z) < 12)) continue;
      const ag = this._nuovoAgente('auto', e, da, t);
      this._posiziona(ag, 1); this._scegliProssimo(ag);
      ag.vel = iniziale ? this.limite(e) * ag.fattore * 0.8 : 0;
      this.agenti.push(ag); n++;
    }
  }

  limite(e) { return sim_limite(this.sim, e); }

  /** Genera un mezzo di soccorso in sirena su un arco, a distanza data da un punto. */
  spawnSoccorso(arcoId, verso, t) {
    const e = this.G.archi[arcoId], da = verso > 0 ? e.a : e.b;
    const ag = this._nuovoAgente('soccorso', e, da, t);
    ag.sirena = true; ag.off = ag.offT = -1.0; ag.vel = this.T.soccorso.velocita * 0.8; ag.vita = this.T.soccorso.durata_s;
    this._posiziona(ag, 1); this._scegliProssimo(ag); this.agenti.push(ag);
    this.sim.emetti('soccorso_in_arrivo', { id: ag.id, x: ag.x, z: ag.z });
    return ag;
  }
  _spawnSoccorsoCasuale() {
    const { G, sim, T } = this, v = sim.v;
    const cand = G.archi.filter((e) => !e.chiuso && e.tipo === 'asfalto' && e.len > 20 && Math.abs(dist((G.nodi[e.a].x + G.nodi[e.b].x) / 2, (G.nodi[e.a].z + G.nodi[e.b].z) / 2, v.x, v.z) - T.soccorso.raggio_spawn) < 60);
    if (!cand.length) return;
    const e = this.rng.scegli(cand);
    this.spawnSoccorso(e.id, this.rng() < 0.5 ? 1 : -1, e.len * 0.5);
  }

  // ---- passo di simulazione
  passo(dt) {
    const { sim, T, G } = this;
    const v = sim.v;
    // ostacoli dinamici visti da tutti: giocatore e pedoni in attraversamento
    const ent = [];
    for (const ag of this.agenti) ent.push({ x: ag.x, z: ag.z, vx: ag.dx * ag.vel, vz: ag.dz * ag.vel, lung: ag.lung, larg: ag.larg, ag, statico: !!ag.statico });
    ent.push({ x: v.x, z: v.z, vx: Math.sin(v.psi) * v.vel, vz: Math.cos(v.psi) * v.vel, lung: v.mezzo.lunghezza, larg: v.mezzo.larghezza, giocatore: true });
    for (const p of this.pedoni) if (p.stato !== 'via' || true) ent.push({ x: p.x, z: p.z, vx: 0, vz: 0, lung: 0.6, larg: 0.8, ped: true });

    // soccorso: chi lo ha dietro si sposta a destra e rallenta
    const soccorsi = this.agenti.filter((a) => a.sirena);
    // il mezzo del giocatore con sirena e lampeggiante accesi (e consentiti): le auto davanti accostano, qualcuna sbaglia
    const vv = this.sim.v, vir = this.sim.emergenza() ? [{ x: vv.x, z: vv.z, dx: Math.sin(vv.psi), dz: Math.cos(vv.psi), sirena: true, giocatore: true }] : [];
    // con regole.guida anche chi arriva di traverso lascia libero l'incrocio a cui il giocatore si avvicina in emergenza (art. 177, comma 3)
    this.incrocioDaLiberare = null;
    if (sim.R.guida && vir.length) for (const c of this.M.controllori) {
      const n = G.nodi[c.nodo], rx = n.x - vv.x, rz = n.z - vv.z, d = Math.hypot(rx, rz);
      if (d < 8 || (d < sim.R.guida.incrocio_cede_m && (rx * vir[0].dx + rz * vir[0].dz) / d > 0.7)) this.incrocioDaLiberare = c;
    }
    for (const ag of this.agenti) {
      if (ag.fermo) { this._passoFermo(ag, dt); continue; }
      this._passoAgente(ag, dt, ent, soccorsi.concat(vir), vir);
    }
    // vita del soccorso e distanza
    for (const ag of this.agenti) {
      if (ag.sirena) { ag.vita -= dt; }
    }
    this.agenti = this.agenti.filter((a) => {
      if (a.sirena) return a.vita > 0;
      if (a.statico) return true;
      return dist(a.x, a.z, v.x, v.z) < T.raggio_despawn && !a.rimuovi;
    });
    this.tSoccorso -= dt;
    if (this.tSoccorso <= 0) {
      this.tSoccorso = this.rng.fra(T.soccorso.ogni_s[0], T.soccorso.ogni_s[1]);
      if (sim.soccorsoAttivo !== false) this._spawnSoccorsoCasuale();
    }
    this.riempi(false);
    this._passoPedoni(dt, ent);
    this._precedenzaSoccorso(dt, soccorsi);
  }

  _passoFermo(ag, dt) {
    ag.vel = 0;
    if (ag.kind === 'bus' && ag.alFermo) {
      ag.sosta -= dt;
      if (ag.sosta <= 0) { ag.fermo = false; ag.alFermo = false; ag.off = ag.offT = this.T.corsia_m; this._scegliProssimo(ag); }
    }
  }

  /** Qualche automobilista non si accorge della sirena: sempre lo stesso, per tutta la partita. */
  _distratto(ag) { return (ag.id * 2654435761 >>> 0) % 1000 < this.T.soccorso.probabilita_errore * 1000; }

  _passoAgente(ag, dt, ent, soccorsi, vir) {
    const { G, T, sim } = this;
    const e = G.archi[ag.arco];
    const b = T.frenata;
    let vt = (ag.kind === 'soccorso' ? T.soccorso.velocita : this.limite(e) * ag.fattore);
    // curva: rallenta verso la fine dell'arco in base all'angolo con il prossimo
    const dFine = e.len - ag.t;
    if (!ag.prox) { if (dFine < 25) vt = Math.min(vt, 2 + dFine * 0.25); }
    else if (dFine < 24) {
      const cosA = clamp(ag.dx * ag.prox.dx + ag.dz * ag.prox.dz, -1, 1), ang = Math.acos(cosA);
      vt = Math.min(vt, 3.2 + 9 * (1 - ang / Math.PI) * (1 - ang / Math.PI) + dFine * 0.1);
    }
    // ostacoli davanti (altri veicoli, giocatore, pedoni)
    let gap = Infinity, vOst = 0, statico = false;
    for (const o of ent) {
      if (o.ag === ag) continue;
      if (ag.ignora > 0 && o.ag) continue;
      const rx = o.x - ag.x, rz = o.z - ag.z;
      const along = rx * ag.dx + rz * ag.dz;
      if (along <= 0 || along > 42) continue;
      const l2 = rx * ag.dz - rz * ag.dx;          // distanza laterale con segno
      if (Math.abs(l2) > (ag.larg + o.larg) / 2 + 0.5) continue;
      if (o.ag && o.ag.sirena && !ag.sirena) continue;
      const g = along - (ag.lung + o.lung) / 2;
      if (g < gap) { gap = g; vOst = Math.max(0, o.vx * ag.dx + o.vz * ag.dz); statico = !!o.statico; }
    }
    // doppia fila davanti nella stessa corsia: si sposta nella corsia opposta
    let schiva = false;
    for (const c of this.cantieri) {
      if (c.arco !== ag.arco || ag.verso < 0) continue;
      if (ag.t > c.tm - c.mezza - 8 && ag.t < c.tm + c.mezza + 3) schiva = true;
    }
    for (const o of this.agenti) {
      if (!o.statico || o.arco !== ag.arco || o.verso !== ag.verso) continue;
      const dd = o.t - ag.t;
      if (dd > -7 && dd < 24) { schiva = true; break; }
    }
    // segnali
    const segs = this.segPerArco.get(ag.arco);
    if (segs) for (const s of segs) {
      if (s.verso !== ag.verso) continue;
      const tA = ag.verso > 0 ? ag.t : e.len - ag.t;
      const d = ag.verso > 0 ? s.t - tA : tA - s.t;
      if (d < -0.5 || d > T.semaforo.raggio_vista_m) continue;
      const st = this.statoSegnale(s);
      const cede = s.ctr && s.ctr === this.incrocioDaLiberare && d > ag.vel * ag.vel / (2 * b) && !this._distratto(ag);
      const fermati = cede || st === 'rosso' || (st === 'giallo' && d > Math.max(6, ag.vel * ag.vel / (2 * b)));
      if (fermati && d < gap) { gap = d; vOst = 0; statico = true; }
    }
    // strisce con pedoni
    for (const z of this.M.strisce) {
      if (z.arco !== ag.arco) continue;
      const attivo = this.pedoni.some((p) => p.zebra === z && p.stato !== 'via' || (p.zebra === z && p.stato === 'via' && p.t < 1.5));
      if (!attivo) continue;
      const along = (z.x - ag.x) * ag.dx + (z.z - ag.z) * ag.dz - 3.2;
      if (along > -1 && along < 32 && along < gap) { gap = along; vOst = 0; statico = true; }
    }
    // dare strada al soccorso
    ag.cedere = false;
    if (!ag.sirena && !this._distratto(ag)) for (const s of soccorsi) {
      const rx = ag.x - s.x, rz = ag.z - s.z;
      const dietro = rx * s.dx + rz * s.dz;
      if (dietro > 0 && dietro < T.soccorso.raggio_precedenza && Math.abs(rx * s.dz - rz * s.dx) < 12 && ag.dx * s.dx + ag.dz * s.dz > 0.4) { ag.cedere = true; break; }
    }
    if (vir.length && !ag.sirena) {
      const rx = ag.x - vir[0].x, rz = ag.z - vir[0].z, davanti = rx * vir[0].dx + rz * vir[0].dz;
      if (davanti < 0 && davanti > -25 && Math.abs(rx * vir[0].dz - rz * vir[0].dx) < 6) vt = Math.min(vt, this.sim.v.vel * 0.6);
    }
    ag.offT = ag.sirena ? -1.0 : ag.cedere ? T.corsia_m + 1.6 : schiva ? -T.corsia_m : T.corsia_m;
    if (ag.cedere) vt = Math.min(vt, 2.5);
    if (gap < Infinity) {
      const g = Math.max(0, gap - T.distanza_minima);
      vt = Math.min(vt, Math.sqrt(2 * b * g) * 0.9 + vOst * 0.5);
      if (gap < T.distanza_minima * 0.6) vt = Math.min(vt, vOst * 0.5);
    }
    // incastri: dopo qualche secondo fermi per un ostacolo mobile, si riparte comunque
    if (ag.vel < 0.3 && vt < 0.5 && !statico) ag.ferma += dt; else ag.ferma = Math.max(0, ag.ferma - dt);
    if (ag.ferma > 7) { ag.ignora = 3; ag.ferma = 0; }
    ag.ignora = Math.max(0, ag.ignora - dt);
    // accelerazione
    if (ag.vel < vt) ag.vel = Math.min(vt, ag.vel + T.accel * dt); else ag.vel = Math.max(vt, ag.vel - T.frenata * 1.5 * dt);
    ag.t += ag.vel * dt;
    ag.off += clamp(ag.offT - ag.off, -1.6 * dt, 1.6 * dt);
    while (ag.t >= e.len) {
      const rest = ag.t - e.len;
      if (!ag.prox) { // fondo cieco: inversione a U
        ag.verso = -ag.verso; const d = ag.da; ag.da = ag.a; ag.a = d; ag.t = 0;
        this._scegliProssimo(ag); break;
      }
      const f = ag.prox.f;
      ag.da = ag.a; ag.a = G.altroCapo(f, ag.a); ag.arco = f.id; ag.verso = f.a === ag.da ? 1 : -1; ag.t = rest;
      this._scegliProssimo(ag);
      break;
    }
    this._posiziona(ag, Math.min(1, dt * 7));
  }

  // ---- pedoni sulle strisce
  _passoPedoni(dt, ent) {
    const { T, sim, M } = this, v = sim.v, P = T.pedoni;
    const attivi = Math.round(T.max_pedoni * sim.qualita.pedoni);
    this.tSpawnPed -= dt;
    if (this.tSpawnPed <= 0 && this.pedoni.length < attivi) {
      this.tSpawnPed = this.rng.fra(P.ogni_s[0], P.ogni_s[1]) * 0.4;
      const vicine = M.strisce.filter((z) => dist(z.x, z.z, v.x, v.z) < P.raggio_attivo_m && this.pedoni.filter((p) => p.zebra === z).length < 2);
      if (vicine.length) {
        const z = this.rng.scegli(vicine), lato = this.rng() < 0.5 ? 1 : -1, mezza = z.larg / 2 + 1.7;
        this.pedoni.push({ id: PROSSIMO_ID++, zebra: z, lato, u: -lato * mezza, x: 0, z: 0, psi: 0, stato: 'attesa', t: this.rng.fra(P.attesa_min_s, P.attesa_max_s), jit: this.rng.fra(-1.2, 1.2), mezza });
        this._posPed(this.pedoni[this.pedoni.length - 1]);
      }
    }
    for (const p of this.pedoni) {
      const z = p.zebra;
      if (p.stato === 'attesa') {
        p.t -= dt;
        if (p.t <= 0) {
          let sicuro = true;
          for (const o of ent) {
            if (o.ped) continue;
            const d = dist(o.x, o.z, z.x, z.z);
            const vel = Math.hypot(o.vx, o.vz);
            if (d < 20 && (vel > 1.0 || d < 4)) { sicuro = false; break; }
          }
          if (sicuro) p.stato = 'attraversa'; else p.t = 0.6;
        }
      } else if (p.stato === 'attraversa') {
        p.u += p.lato * P.velocita * dt;
        if (p.u * p.lato >= p.mezza) { p.stato = 'via'; p.t = 3; }
      } else { p.t -= dt; p.u += p.lato * P.velocita * dt * 0.8; }
      this._posPed(p);
    }
    this.pedoni = this.pedoni.filter((p) => !(p.stato === 'via' && p.t <= 0) && dist(p.x, p.z, v.x, v.z) < P.raggio_attivo_m * 1.6);
  }
  _posPed(p) {
    const z = p.zebra, nx = -z.dz, nz = z.dx;
    p.x = z.x + nx * p.u + z.dx * p.jit; p.z = z.z + nz * p.u + z.dz * p.jit;
    p.psi = Math.atan2(nx * p.lato, nz * p.lato);
  }

  // ---- precedenza al mezzo di soccorso: valutata per il giocatore
  _precedenzaSoccorso(dt, soccorsi) {
    const v = this.sim.v, T = this.T.soccorso;
    for (const s of soccorsi) {
      const st = this.presenza[s.id] || (this.presenza[s.id] = { blocco: 0, esito: null });
      if (st.esito) continue;
      const rx = s.x - v.x, rz = s.z - v.z;
      const fx = Math.sin(v.psi), fz = Math.cos(v.psi);
      const dietro = -(rx * fx + rz * fz);              // positivo se il soccorso è alle spalle
      const lat = Math.abs(rx * fz - rz * fx);
      const vicino = dietro > -6 && dietro < T.raggio_precedenza && lat < 12 && (s.dx * fx + s.dz * fz) > 0.4;
      if (vicino && dietro > 0) {
        const road = this.M.stradaVicina(v.x, v.z, 8);
        const sulla = road && road.d < road.e.larghezza * 0.3;
        if (Math.abs(v.vel) > 3.2 || (sulla && Math.abs(v.vel) > 1)) st.blocco += dt; else st.blocco = Math.max(0, st.blocco - dt);
        if (st.blocco > 4.5) { st.esito = 'no'; this.sim.emetti('mancata_precedenza_soccorso', { id: s.id }); }
      } else if (dietro <= 0 && dietro > -8 && lat < 8 && st.blocco < 4.5) { st.esito = 'si'; this.sim.emetti('soccorso_ok', { id: s.id }); }
    }
  }

  /** Il giocatore ha attraversato una linea di stop con il rosso? Chiamata dal passo della simulazione. */
  controllaSemafori(prima) {
    const v = this.sim.v;
    const tutti = this.M.segnali.concat(this.segnaliDin), guida = !!this.sim.R.guida;
    if (guida) aggiornaBracci(this.sim);
    for (const s of tutti) {
      const d = dist(s.x, s.z, v.x, v.z);
      if (d > 25) { s.prec = 0; continue; }
      const lato = (v.x - s.x) * s.dx + (v.z - s.z) * s.dz;
      const trasv = Math.abs((v.x - s.x) * s.dz - (v.z - s.z) * s.dx);
      if (s.prec < 0 && lato >= 0 && trasv < 6 && (Math.sin(v.psi) * s.dx + Math.cos(v.psi) * s.dz) > 0.5 && v.vel > (guida ? 0 : 1.5) && this.statoSegnale(s) === 'rosso') {
        if (guida) { if (segnaleMio(this.sim, s) && !(s.visto > this.sim.tempo)) this.sim.emetti('linea_rosso', { segnale: s, x: s.x, z: s.z }); if (segnaleMio(this.sim, s)) s.visto = this.sim.tempo + 4; }
        else this.sim.emetti('semaforo_rosso', { x: s.x, z: s.z });
      }
      s.prec = lato;
    }
  }

  /** Pedone che il giocatore ha toccato o a cui non ha dato la precedenza. */
  controllaPedoni() {
    const v = this.sim.v;
    for (const p of this.pedoni) {
      if (p.stato !== 'attraversa') continue;
      const d = dist(p.x, p.z, v.x, v.z);
      if (d < 12 && Math.abs(v.vel) > 2.2 && !p.avvisato) {
        const z = p.zebra, rx = z.x - v.x, rz = z.z - v.z;
        const davanti = rx * Math.sin(v.psi) + rz * Math.cos(v.psi);
        if (davanti > -1 && davanti < 10 && dist(z.x, z.z, v.x, v.z) < 10) { p.avvisato = true; this.sim.emetti('mancata_precedenza_pedone', { x: p.x, z: p.z }); }
      }
    }
  }
}

function sim_limite(sim, e) { return sim.dati.superfici.limite_ms[e.tipo] || 8; }
