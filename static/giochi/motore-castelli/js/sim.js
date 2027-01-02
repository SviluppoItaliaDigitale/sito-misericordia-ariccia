// sim.js: il cuore della simulazione, senza disegno né suoni. Mette insieme mondo, mezzo, traffico, meteo, missione e punteggio.
// Chi la usa (main.js, i test) chiama passo(dt, comandi) e ascolta gli eventi con su('nome', fn).
// Eventi: urto, frenata_brusca, fuori_strada, semaforo_rosso, soccorso_ok, mancata_precedenza_soccorso, mancata_precedenza_pedone,
//   sirena_non_dovuta, strada_non_idonea, dosso, obiettivo, radio, radio_risposta, ripristino, spiegazione, avviso, fine.
// Solo nelle modalità con regole.guida (guida.js): dispositivo_negato, dispositivi_spenti, rosso (con l'esito), ricalcolo.
// Coordinate: x est, z sud, y alto; direzione di marcia (sin psi, cos psi).
// Codice della strada (parere dell'avvocato, 17/12/2026): sirena e lampeggiante sono due interruttori; la modalità emergenza
// (deroga a semafori e precedenze) vale solo con entrambi accesi E con missione che la consente (urgenteConsentito);
// anche in deroga, passare col rosso senza rallentare è un errore. Nessun importo di sanzioni, nessuna regolazione del traffico.

import { creaEmettitore, creaRng, clamp, dist, diffAng } from './util.js';
import { creaVeicolo, passoVeicolo, creaComfort, aggiornaComfort } from './fisica.js';
import { Traffico } from './traffico.js?v=20270102e';
import { scegliMeteo, superficieEffettiva } from './scenario.js';
import { creaRegistro, annota, calcola, salvaRecord } from './punteggio.js';
import { percorsoGuida, controVerso, esitoRosso } from './guida.js?v=20270102e';

/** Dati del mezzo: i valori predefiniti (stime) con sopra quelli del mezzo scelto. */
export function risolviMezzo(dMezzi, id) {
  const m = dMezzi.mezzi.find((x) => x.id === id);
  if (!m) throw new Error('Mezzo sconosciuto: ' + id);
  return Object.assign({}, dMezzi.predefiniti, m);
}

export class Simulazione {
  /**
   * dati = {mondo (costruito), superfici, mezzi, regole, meteo, testi, missione}
   * opz = {seme, modalita:'con-aiuto'|'libera', qualita, assistita, tempoX, memoria, cinture}
   */
  constructor(dati, opz) {
    Object.assign(this, creaEmettitore());
    this.dati = dati; this.R = dati.regole; this.mondo = dati.mondo; this.M = this.mondo;
    this.seme = opz.seme >>> 0; this.opz = opz;
    this.modalita = opz.modalita || 'con-aiuto'; this.regoleModalita = this.R.modalita[this.modalita];
    this.qualita = opz.qualita || this.R.qualita.livelli[this.R.qualita.iniziale];
    this.assistita = !!opz.assistita;
    this.rng = creaRng(this.seme);
    this.miss = dati.missione;
    this.tempo = 0; this.tempoUtile = 0; this.finita = false; this.pausa = false; this.risultato = null;
    this._cd = {}; this._acc = 0; this.reg = creaRegistro(); this.spiegazioni = [];
    this.comfort = creaComfort();
    this.mezzo = risolviMezzo(dati.mezzi, this.miss.mezzo);
    // controllo prima della partenza: le cinture (conferma dell'interfaccia); finché manca il mezzo resta fermo
    this.cinture = !!opz.cinture;
    // flag di missione: uso di sirena e lampeggiante consentito (false = servizio programmato / rientro)
    this.urgenteConsentito = !!this.miss.urgenteConsentito;

    for (const e of this.M.grafo.archi) e.chiuso = false;
    for (const s of this.M.segnali) { s.prec = 0; s.visto = 0; }
    for (const d of this.M.dossi) d.prec = 0;

    const sc = scegliMeteo(dati.meteo, this.seme, this.miss.meteo && this.miss.meteo.scelta !== 'seme' ? this.miss.meteo : null);
    this.meteoTipo = sc.meteo; this.ora = sc.ora;
    this.meteo = dati.meteo.meteo[sc.meteo]; this.luce = dati.meteo.ore[sc.ora];

    const p0 = this.M.punti[this.miss.partenza.punto];
    this.v = creaVeicolo(this.mezzo, p0.x, p0.z, p0.psi, this.M.altezza(p0.x, p0.z));
    this.v.lampeggiante = false;
    this.partenzaNodo = p0.nodo;

    this.obiettivi = this.miss.obiettivi.map((o) => Object.assign({}, o, { fatto: false, punto: this.M.punti[o.punto] }));
    this.iObj = 0; this.inCorso = null;
    this.zone = (this.miss.zone || []).map((z) => Object.assign({}, z, { p: this.M.punti[z.punto] }));
    this.radio = { ricevuti: [], risposte: {}, giuste: 0 };
    this.flag = { mezzo_giusto: !!(this.miss.esito && this.miss.esito.mezzo_giusto), radio_completa: false };
    this.eventiFatti = {};

    // errori che nascono nel traffico: qui si registrano (con la deroga dell'emergenza dove spetta)
    this.su('semaforo_rosso', () => {
      if (this.emergenza()) { if (Math.abs(this.v.vel) > this.R.emergenza.vel_incrocio_ms) this._evento('emergenza_senza_rallentare', {}, true); }
      else annota(this.reg, 'semaforo_rosso', this.R, this.tempoUtile);
    });
    // con regole.guida ogni passaggio sul rosso ha il suo esito: solo «rosso_consentito» non è un errore (i semafori di cantiere non hanno deroga)
    this.su('linea_rosso', (e) => { const esito = esitoRosso(this, e.segnale); if (esito !== 'rosso_consentito') annota(this.reg, esito, this.R, this.tempoUtile); this.emetti('rosso', { esito, x: e.x, z: e.z }); });
    this.su('mancata_precedenza_soccorso', () => annota(this.reg, 'mancata_precedenza_soccorso', this.R, this.tempoUtile));
    this.su('mancata_precedenza_pedone', () => annota(this.reg, 'mancata_precedenza_pedone', this.R, this.tempoUtile));

    this.traffico = new Traffico(this);
    const catena = [this.partenzaNodo].concat(this.obiettivi.map((o) => o.punto.nodo));
    this.traffico.prepara({
      stradeChiuse: this.miss.strade_chiuse || 0, catena, ammesso: (e) => this._ammesso(e),
      protetti: catena, cantieri: this.miss.cantieri === undefined ? 1 : this.miss.cantieri,
      doppiaFila: this.miss.doppia_fila === undefined ? 1 : this.miss.doppia_fila,
      densita: this.miss.traffico === undefined ? 1 : this.miss.traffico
    });

    this.nav = { punti: [], lunghezza: 0, fuori: 0, ricalcola: 0, freccia: 0, dist: 0, idonea: true };
    this._navCalcola();
    const T = this.miss.tempo || {};
    let totale = 0, da = this.partenzaNodo;
    for (const o of this.obiettivi) {
      const pc = this.M.grafo.percorso([{ nodo: da, costo: 0 }], o.punto.nodo, { ammesso: (e) => this._ammesso(e) });
      totale += pc ? pc.lunghezza : 0; da = o.punto.nodo;
    }
    const base = Math.max(T.minimo_s || this.R.tempo.minimo_s, totale / (T.velocita_media_ms || 9) * (T.margine || this.R.tempo.margine));
    this.limite = base * (opz.tempoX || 1);
    this.lunghezzaPrevista = totale;
    this.v.carico = 0; this.v.aBordo = false;
  }

  /** Da chiamare dopo aver collegato gli ascoltatori: fa partire gli eventi di inizio (es. il primo messaggio radio). */
  avvia() { this._valutaEventi({ tipo: 'inizio' }); }

  _ammesso(e) {
    const a = this.mezzo.accesso;
    if (e.tipo === 'bianca') return e.stretta ? !!a.stretta : !!a.bianca;
    if (e.tipo === 'vicolo') return !!a.vicolo;
    return !!a.asfalto;
  }
  _puo(nome, s) { if ((this._cd[nome] || 0) > this.tempo) return false; this._cd[nome] = this.tempo + s; return true; }
  _evento(nome, dati, penalita) {
    if (penalita) annota(this.reg, penalita === true ? nome : penalita, this.R, this.tempoUtile, dati);
    this.emetti(nome, dati || {});
  }

  /** Modalità emergenza: sirena e lampeggiante insieme, solo se la missione la consente. */
  emergenza() { return !!(this.v.sirena && this.v.lampeggiante && this.urgenteConsentito); }
  allaccia() { this.cinture = true; this.emetti('cinture', {}); }

  // ---- navigatore
  _navCalcola() {
    const M = this.M, G = M.grafo, v = this.v, o = this.obiettivi[this.iObj];
    this.nav.rev = (this.nav.rev || 0) + 1; this.nav.tratto = 0; this.nav.fatto = 0;
    if (!o) { this.nav.punti = []; this.nav.dist = 0; return; }
    if (this.R.guida) {
      const pg = percorsoGuida(this, (e) => this._ammesso(e));
      if (pg) { Object.assign(this.nav, { idonea: true, punti: pg.punti, nodi: pg.nodi, lunghezza: pg.lunghezza, dist: pg.lunghezza, fuori: 0 }); return; }
    }
    const s = M.stradaVicina(v.x, v.z, 60) || { e: G.archi[0], t: 0, x: v.x, z: v.z };
    const A = G.nodi[s.e.a], B = G.nodi[s.e.b];
    const parte = [{ nodo: s.e.a, costo: dist(s.x, s.z, A.x, A.z) }, { nodo: s.e.b, costo: dist(s.x, s.z, B.x, B.z) }];
    let pc = G.percorso(parte, o.punto.nodo, { ammesso: (e) => this._ammesso(e) });
    this.nav.idonea = !!pc;
    if (!pc) pc = G.percorso(parte, o.punto.nodo, {});
    this.nav.punti = pc ? pc.punti : []; this.nav.nodi = pc ? pc.nodi : []; this.nav.lunghezza = pc ? pc.lunghezza : 0; this.nav.fuori = 0;
    this.nav.dist = pc ? pc.lunghezza : dist(v.x, v.z, o.punto.x, o.punto.z);
  }

  _navAggiorna(dt) {
    const N = this.nav, v = this.v, o = this.obiettivi[this.iObj];
    if (!o) return;
    N.ricalcola += dt;
    if (N.ricalcola < 0.25) return;
    N.ricalcola = 0;
    let best = Infinity, bi = 0, bt = 0;
    const P = N.punti;
    // con regole.guida si cerca prima nel tratto che viene adesso: dove il percorso si incrocia o torna su sé stesso non si salta avanti
    let davanti = this.R.guida ? 0 : Infinity, vicino = null;
    for (let i = 0; i + 1 < P.length; i++) {
      const ax = P[i][0], az = P[i][1], bx = P[i + 1][0], bz = P[i + 1][1];
      const l2 = (bx - ax) ** 2 + (bz - az) ** 2 || 1;
      const t = clamp(((v.x - ax) * (bx - ax) + (v.z - az) * (bz - az)) / l2, 0, 1);
      const d = Math.hypot(v.x - (ax + (bx - ax) * t), v.z - (az + (bz - az) * t));
      if (d < best) { best = d; bi = i; bt = t; }
      if (i >= N.tratto && davanti < 50) { if (d < 12 && (!vicino || d < vicino.d)) vicino = { d, i, t }; davanti += Math.sqrt(l2) * (i === N.tratto ? 1 - t : 1); }
    }
    if (vicino) { best = vicino.d; bi = vicino.i; bt = vicino.t; }
    N.fuori = best > this.R.navigatore.ricalcolo_dist_m ? N.fuori + 0.25 : 0;
    N.tratto = bi; N.fatto = P.length > 1 ? bt * Math.hypot(P[bi + 1][0] - P[bi][0], P[bi + 1][1] - P[bi][1]) : 0;
    if (this.R.guida) { // chi torna indietro lungo il percorso riceve un percorso nuovo, se ce n'è uno migliore
      N.contro = Math.abs(v.vel) > 2 && v.vel > 0 && controVerso(this) ? (N.contro || 0) + 0.25 : 0;
      if (N.fuori >= this.R.navigatore.ricalcolo_attesa_s || N.contro >= 3) {
        const prima = N.nodi.slice(-Math.max(1, N.nodi.length - bi - 1)).join(); N.contro = 0; this._navCalcola();
        if (N.nodi.slice(1).join() !== prima) this.emetti('ricalcolo', {});
        return;
      }
    }
    if (N.fuori >= this.R.navigatore.ricalcolo_attesa_s || !P.length) { this._navCalcola(); return; }
    let resto = this.R.navigatore.freccia_avanti_m, mx = o.punto.x, mz = o.punto.z, rimasto = 0;
    // la distanza in avanti si misura dalla proiezione del mezzo sul percorso, non dal nodo d'inizio del tratto
    for (let i = bi; i + 1 < P.length; i++) {
      const seg = Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]);
      const t0 = i === bi ? bt : 0, utile = seg * (1 - t0);
      rimasto += utile;
      if (resto > 0 && resto <= utile) { const t = t0 + resto / (seg || 1); mx = P[i][0] + (P[i + 1][0] - P[i][0]) * t; mz = P[i][1] + (P[i + 1][1] - P[i][1]) * t; resto = -1; }
      else if (resto > 0) resto -= utile;
    }
    N.freccia = diffAng(Math.atan2(mx - v.x, mz - v.z), v.psi);
    N.dist = rimasto; N.mira = { x: mx, z: mz };
  }

  // ---- eventi di missione (azioni: radio, testo, abilita_urgente)
  _valutaEventi(q) {
    for (const ev of (this.miss.eventi || [])) {
      const w = ev.quando;
      if (w.tipo !== q.tipo || (w.id !== undefined && w.id !== q.id) || this.eventiFatti[ev.id]) continue;
      this.eventiFatti[ev.id] = true;
      for (const a of ev.azioni) {
        if (a.tipo === 'radio') {
          const msg = this.miss.messaggi[a.msg];
          this.radio.ricevuti.push(a.msg);
          this.emetti('radio', { id: a.msg, msg });
        } else if (a.tipo === 'testo') this.emetti('avviso', { testo: a.testo });
        else if (a.tipo === 'abilita_urgente') { this.urgenteConsentito = true; this.emetti('urgente_abilitato', {}); }
      }
    }
  }

  rispondiRadio(msgId, chiave) {
    const msg = this.miss.messaggi[msgId];
    if (!msg || this.radio.risposte[msgId] !== undefined) return false;
    const giusta = chiave === msg.attesa;
    this.radio.risposte[msgId] = chiave;
    if (giusta) this.radio.giuste++;
    this.flag.radio_completa = this.radio.ricevuti.length > 0 && this.radio.ricevuti.every((m) => this.radio.risposte[m] === this.miss.messaggi[m].attesa);
    this.emetti('radio_risposta', { id: msgId, chiave, giusta, chiusura: giusta ? msg.chiusura : null });
    return giusta;
  }

  _interruttore(campo) {
    const v = this.v;
    if (!v.mezzo.luci_blu) return false;
    // con regole.guida i due comandi si vedono sempre: senza urgenza non si accendono e il gioco dice perché (nessun errore)
    if (this.R.guida && !this.urgenteConsentito) { this.emetti('dispositivo_negato', { campo }); return false; }
    if (!this.regoleModalita.sirena && !this.urgenteConsentito) return false;
    v[campo] = !v[campo];
    if (v[campo] && !this.urgenteConsentito) this._evento('sirena_non_dovuta', { codice: 'A4' }, true);
    return true;
  }
  alternaSirena() { return this._interruttore('sirena'); }
  alternaLampeggiante() { return this._interruttore('lampeggiante'); }
  /** Urgenza finita (cambio di priorità, tappa senza urgenza): i dispositivi si spengono da soli e, se erano accesi, si avvisa. */
  spegniDispositivi() {
    const v = this.v, sirena = v.sirena, lampeggiante = v.lampeggiante;
    v.sirena = false; v.lampeggiante = false;
    if (sirena || lampeggiante) this.emetti('dispositivi_spenti', { sirena, lampeggiante });
  }

  azione() {
    const o = this.obiettivi[this.iObj];
    if (!o || this.inCorso || this.finita || !this.vicinoObiettivo()) return false;
    // obiettivo con passi da scegliere (es. fissare la carrozzina, consegnare al reparto): il tempo e il mezzo restano fermi finché il gioco chiama completaDialogo()
    if (o.dialogo && !o._dialogoFatto) { this.inCorso = { t: 0, durata: 1e9, obj: o, attesa: true }; this.emetti('dialogo', { id: o.dialogo, obiettivo: o }); return true; }
    this.inCorso = { t: 0, durata: o.durata_s || 2, obj: o };
    return true;
  }
  /** Chiusura del dialogo di un obiettivo: poi parte l'azione vera (durata dell'obiettivo). */
  completaDialogo() {
    const c = this.inCorso;
    if (!c || !c.attesa) return;
    c.obj._dialogoFatto = true; c.attesa = false; c.t = 0; c.durata = c.obj.durata_s || 2;
  }
  /** Errore del giocatore deciso dal gioco (non dalla fisica): entra nel punteggio e nel riepilogo con la sua spiegazione. */
  errore(tipo, info) { annota(this.reg, tipo, this.R, this.tempoUtile, info); this.emetti('errore', { tipo, info }); }
  vicinoObiettivo() {
    const o = this.obiettivi[this.iObj], v = this.v;
    return !!o && dist(v.x, v.z, o.punto.x, o.punto.z) <= o.raggio && Math.abs(v.vel) < 1.0;
  }

  // ---- passo
  passo(dt, inp) {
    if (this.finita || this.pausa) return;
    dt = Math.min(dt, this.R.sim.dt_max);
    this._acc += dt;
    const h = this.R.sim.passo_fisico;
    let n = 0;
    while (this._acc >= h && n < 6) { this._passoFisico(h, inp); this._acc -= h; n++; if (this.finita) return; }
    if (n === 6) this._acc = 0;
  }

  _ambiente() {
    const M = this.M, v = this.v, S = this.dati.superfici.superfici;
    const s = M.superficie(v.x, v.z);
    let tipo = s.tipo, prof = s.profondita; const strada = s.strada;
    for (const z of this.zone) {
      if (z.tipo !== 'acqua') continue;
      const d = dist(v.x, v.z, z.p.x, z.p.z);
      if (d < z.raggio) prof = Math.max(prof, z.profondita * Math.min(1, (z.raggio - d) / (z.raggio * 0.4)));
    }
    if (tipo === 'acqua') tipo = 'erba';
    const nome = superficieEffettiva(this.dati.meteo, this.meteoTipo, this.ora, tipo);
    const sup = S[nome] || S.asfalto;
    const raff = this.dati.meteo.vento_laterale_ms2 * this.meteo.vento * (0.6 + 0.4 * Math.sin(this.tempo * 0.7 + this.seme % 13));
    this._amb = {
      mu: sup.mu, resistenza: sup.resistenza, rugosita: sup.rugosita, velFattore: sup.vel_fattore,
      pendenza: M.pendenza(v.x, v.z, Math.sin(v.psi), Math.cos(v.psi)), vento: Math.abs(raff), profondita: prof,
      assistita: this.assistita, assist: this.R.guida_assistita, tempo: this.tempo
    };
    this.superficieNome = nome; this.sulla = strada; this.tipoSup = tipo;
    return this._amb;
  }

  _passoFisico(h, inp) {
    const v = this.v, M = this.M, R = this.R;
    this.tempo += h;
    if (!this.inCorso && this.cinture) this.tempoUtile += h;
    const amb = this._ambiente();
    const ferma = this.inCorso || !this.cinture;
    passoVeicolo(v, ferma ? { acc: 0, freno: 1, sterzo: 0 } : inp, h, amb);
    v.y = M.altezza(v.x, v.z);
    this._collisioni();
    this._dossi();
    this.traffico.passo(h);
    this.traffico.controllaSemafori();
    this.traffico.controllaPedoni();
    this._regole(h);
    this._navAggiorna(h);
    this._obiettivi(h);
    aggiornaComfort(this.comfort, v, h, R.comfort, v.aBordo && v.carico > 0);
    if (this.comfort.interrotto && R.fallimenti.comfort) this._fallimento('comfort');
  }

  // ---- collisioni: tre cerchi sul mezzo contro case, alberi, traffico, pedoni, barriere e coni
  _cerchiMezzo() {
    const v = this.v, m = this.mezzo, r = m.larghezza / 2, a = m.lunghezza / 2 - r;
    const fx = Math.sin(v.psi), fz = Math.cos(v.psi);
    return [[v.x + fx * a, v.z + fz * a, r], [v.x, v.z, r], [v.x - fx * a, v.z - fz * a, r]];
  }
  _spingi(nx, nz, pen, vrel, forte) {
    const v = this.v;
    v.x += nx * pen; v.z += nz * pen;
    if (vrel > 0.3) {
      v.vel *= forte ? 0.35 : (1 - this.R.urto.recupero_vel);
      v.latVel *= 0.5;
      if (this._puo('urto', this.R.urto.attesa_evento_s)) {
        const U = this.R.punteggio;
        const tipo = vrel >= U.urto_forte_ms ? 'urto_forte' : vrel >= U.urto_lieve_ms ? 'urto_lieve' : null;
        if (tipo) this._evento('urto', { forza: vrel, tipo, x: v.x, z: v.z }, tipo);
        if (tipo === 'urto_forte' && this.R.fallimenti.urti_forti_max) { this._urtiForti = (this._urtiForti || 0) + 1; if (this._urtiForti >= this.R.fallimenti.urti_forti_max) this._fallimento('urti'); }
        v.bump = Math.max(v.bump, Math.min(6, vrel));
      }
    }
  }
  _collisioni() {
    const v = this.v, M = this.M, C = this._cerchiMezzo();
    const vx = Math.sin(v.psi) * v.vel, vz = Math.cos(v.psi) * v.vel;
    for (const c of C) {
      M.ostacoliVicini(c[0], c[1], (tipo, o) => {
        if (tipo === 'c') {
          const r = 0.5 * o.s, dx = c[0] - o.x, dz = c[1] - o.z, d = Math.hypot(dx, dz);
          if (d < r + c[2] && d > 0.001) { const nx = dx / d, nz = dz / d; this._spingi(nx, nz, r + c[2] - d, -(vx * nx + vz * nz), false); }
        } else {
          const dx = c[0] - o.x, dz = c[1] - o.z;
          const lx = dx * o.cos - dz * o.sin, lz = dx * o.sin + dz * o.cos;
          const hx = o.w / 2, hz = o.p / 2;
          const ex = lx - clamp(lx, -hx, hx), ez = lz - clamp(lz, -hz, hz), d = Math.hypot(ex, ez);
          if (d < c[2]) {
            let nlx, nlz, pen;
            if (d < 0.001) {
              const px = hx - Math.abs(lx), pz = hz - Math.abs(lz);
              if (px < pz) { nlx = Math.sign(lx) || 1; nlz = 0; pen = px + c[2]; } else { nlx = 0; nlz = Math.sign(lz) || 1; pen = pz + c[2]; }
            } else { nlx = ex / d; nlz = ez / d; pen = c[2] - d; }
            const nx = nlx * o.cos + nlz * o.sin, nz = -nlx * o.sin + nlz * o.cos;
            this._spingi(nx, nz, pen, -(vx * nx + vz * nz), true);
          }
        }
      });
      for (const ag of this.traffico.agenti) {
        const r = ag.larg / 2 + 0.3;
        for (const k of [-0.3, 0.3]) {
          const ax = ag.x + ag.dx * ag.lung * k, az = ag.z + ag.dz * ag.lung * k;
          const dx = c[0] - ax, dz = c[1] - az, d = Math.hypot(dx, dz);
          if (d < r + c[2] && d > 0.001) {
            const nx = dx / d, nz = dz / d;
            this._spingi(nx, nz, (r + c[2] - d) * 0.6, -((vx - ag.dx * ag.vel) * nx + (vz - ag.dz * ag.vel) * nz), false);
            ag.vel *= 0.5; ag.ignora = 2;
          }
        }
      }
      for (const b of this.traffico.barriere) {
        const px = -b.dz, pz = b.dx, mezza = b.larg / 2 + 0.5;
        const u = clamp((c[0] - b.x) * px + (c[1] - b.z) * pz, -mezza, mezza);
        const ex = c[0] - (b.x + px * u), ez = c[1] - (b.z + pz * u), d = Math.hypot(ex, ez);
        if (d < c[2] + 0.3 && d > 0.001) this._spingi(ex / d, ez / d, c[2] + 0.3 - d, -(vx * ex / d + vz * ez / d), true);
      }
      for (const k of this.traffico.cantieri) for (const cn of k.coni) {
        const dx = c[0] - cn.x, dz = c[1] - cn.z, d = Math.hypot(dx, dz);
        if (d < cn.r + c[2] && d > 0.001) this._spingi(dx / d, dz / d, cn.r + c[2] - d, -(vx * dx / d + vz * dz / d) * 0.5, false);
      }
      for (const p of this.traffico.pedoni) {
        if (dist(c[0], c[1], p.x, p.z) < c[2] + 0.45 && Math.abs(v.vel) > 0.4 && !this.finita) { if (this._puo('pedone', 4)) this._evento('pedone_investito', { x: p.x, z: p.z }); if (this.R.fallimenti.pedone) this._fallimento('pedone'); }
      }
    }
  }

  _dossi() {
    const v = this.v;
    for (const d of this.M.dossi) {
      const dx = v.x - d.x, dz = v.z - d.z;
      if (Math.abs(dx) > 8 || Math.abs(dz) > 8) { d.prec = 0; continue; }
      const lato = dx * d.dx + dz * d.dz, tr = Math.abs(dx * d.dz - dz * d.dx);
      if (tr < d.larg / 2 + 1 && d.prec * lato < 0 && Math.abs(v.vel) > 0.5) {
        const f = Math.abs(v.vel);
        v.bump = Math.max(v.bump, Math.min(6, f * 0.55));
        this.emetti('dosso', { forza: f });
      }
      d.prec = lato;
    }
  }

  _regole(h) {
    const v = this.v, R = this.R;
    if (this.sulla && !v.ribaltato && !v.fermoAcqua && this.tipoSup !== 'erba' && this._puo('sicuro', 0.5)) v.ultimoSicuro = { x: v.x, z: v.z, psi: v.psi };
    if (v.aBordo && v.accLong < -R.comfort.frenata_brusca_ms2 && this._puo('frenata', 2.5)) this._evento('frenata_brusca', {}, true);
    if (this.tipoSup === 'erba' && Math.abs(v.vel) > 2 && this._puo('fuori', 5)) this._evento('fuori_strada', {}, true);
    if (this.sulla && !this._ammesso(this.sulla) && this._puo('idonea', 8)) { this.flag.mezzo_giusto = false; this._evento('strada_non_idonea', {}, true); }
    if (v.ribaltato) { this._tRib = (this._tRib || 0) + h; if (this._tRib > 1.2 && R.fallimenti.ribaltamento) this._fallimento('ribaltamento'); }
    if (v.fermoAcqua) { this._tAcq = (this._tAcq || 0) + h; if (this._tAcq > 2.5 && R.fallimenti.acqua) this._fallimento('acqua'); } else this._tAcq = 0;
    for (const z of this.zone) if (z.tipo === 'fumo' && R.fallimenti.fumo && dist(v.x, v.z, z.p.x, z.p.z) < z.raggio * 0.7) this._fallimento('fumo');
    if (this.regoleModalita.cronometro && this.tempoUtile > this.limite && R.fallimenti.tempo) this._fallimento('tempo');
    // ritenuta mancante (barella o carrozzina non fissata): alla prima frenata decisa o al primo dosso il servizio si ferma per un controllo
    if (this.flag.ritenuta_mancante && v.aBordo && (v.accLong < -3.2 || v.bump > 1.6) && this._puo('ritenuta', 3)) this._fallimento('ritenuta');
  }

  _fallimento(causa) {
    if (this.finita) return;
    if (!this.regoleModalita.sconfitta) { this._ripristina(causa); return; }
    this._termina(causa);
  }

  /** Con aiuto: nessuna sconfitta. Il mezzo torna sull'ultimo punto sicuro e il perché si spiega subito. */
  _ripristina(causa) {
    const v = this.v, s = v.ultimoSicuro;
    if (!this._puo('ripristino', 3)) return;
    v.x = s.x; v.z = s.z; v.psi = s.psi; v.vel = 0; v.latVel = 0; v.sterzo = 0; v.rischio = 0; v.ribaltato = false; v.fermoAcqua = false; v.inAcqua = false;
    this.comfort.disagio = 0; this.comfort.interrotto = false; this._tRib = 0; this._tAcq = 0;
    if (causa === 'ritenuta') this.flag.ritenuta_mancante = false;
    this.spiegazioni.push({ causa, t: this.tempoUtile });
    this.emetti('ripristino', { causa });
    this.emetti('spiegazione', { causa });
  }

  _obiettivi(h) {
    const o = this.obiettivi[this.iObj];
    if (!o || !this.inCorso) return;
    const c = this.inCorso;
    if (Math.abs(this.v.vel) > 1.4 || dist(this.v.x, this.v.z, o.punto.x, o.punto.z) > o.raggio + 3) { this.inCorso = null; return; }
    c.t += h;
    if (c.t < c.durata) return;
    o.fatto = true; this.inCorso = null;
    if (o.azione === 'carico') { this.v.carico = this.miss.carico_a_bordo === undefined ? 1 : this.miss.carico_a_bordo; this.v.aBordo = true; }
    else if (o.azione === 'scarico') { this.v.carico = 0; this.v.aBordo = false; }
    this.iObj++;
    this._valutaEventi({ tipo: 'obiettivo_completato', id: o.id });
    this.emetti('obiettivo', { id: o.id, nome: o.testo_hud });
    this._navCalcola();
    if (this.iObj >= this.obiettivi.length) this._termina('vittoria');
  }

  _termina(causa) {
    if (this.finita) return;
    this.finita = true;
    const R = this.R, T = this.dati.testi, vinta = causa === 'vittoria';
    const fatte = this.obiettivi.filter((o) => o.fatto).length;
    const azioniTot = (this.miss.azioni_punteggio || []).length || this.obiettivi.length;
    const pun = calcola(R, {
      tempoUtile: this.tempoUtile, limite: this.regoleModalita.cronometro ? this.limite : 0, comfortPicco: this.comfort.picco,
      azioniFatte: fatte, azioniTotali: azioniTot, reg: this.reg, flag: this.flag, nonConclusa: !vinta
    });
    const rec = this.opz.memoria ? salvaRecord(this.opz.memoria, this.miss.id + '-' + this.modalita, pun.totale) : { nuovo: false, migliore: pun.totale };
    const luogo = this.M.comunePiuVicino(this.v.x, this.v.z);
    this.risultato = {
      causa, vinta, punteggio: pun, record: rec, tempo: this.tempoUtile, limite: this.limite, modalita: this.modalita,
      luogo: luogo ? (luogo.nome || luogo.id) : '', testo: T.fine[causa] || T.fine.annullata,
      eventi: this.reg.lista.slice(), spiegazioni: this.spiegazioni.slice(), seme: this.seme
    };
    this.emetti('fine', this.risultato);
  }
  annulla() { this._termina('annullata'); }
}
