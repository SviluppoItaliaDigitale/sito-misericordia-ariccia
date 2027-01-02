// main.js: avvio, ciclo di gioco e collegamento fra simulazione, disegno, suoni, comandi e interfaccia.
// Carica i dati (JSON) con un percorso relativo; sceglie 3D o 2D secondo WebGL; ferma tutto quando la scheda è nascosta.
// Per i test espone window.motoreCastelli (solo lettura dello stato).

import { creaMemoria, clamp } from './util.js';
import { costruisciMondo } from './mondo.js';
import { Simulazione } from './sim.js?v=20270102c';
import { nuovoSeme } from './scenario.js';
import { etichettaComfort } from './fisica.js';
import { haWebGL, creaQualita } from './qualita.js';
import { creaComandi } from './comandi.js?v=20270102c';
import { creaAudio } from './audio.js';
import { creaUI } from './ui.js?v=20270102c';
import { creaCruscotto } from './cruscotto.js?v=20270102c';
import { creaRender2d } from './render2d.js?v=20270102c';

const FILE = ['mondo', 'superfici', 'mezzi', 'regole', 'meteo', 'audio', 'comandi', 'testi'];

// unione di un file «proprio» di una modalità sopra quello comune: gli oggetti si fondono, gli elenchi si sostituiscono
function fondi(a, b) {
  if (Array.isArray(b) || b === null || typeof b !== 'object' || a === null || typeof a !== 'object' || Array.isArray(a)) return b;
  const o = Object.assign({}, a);
  for (const k of Object.keys(b)) o[k] = k in a ? fondi(a[k], b[k]) : b[k];
  return o;
}

async function carica(base, missione, proprio) {
  const out = {};
  const leggi = async (b, f) => { const r = await fetch(b + 'dati/' + f + '.json', { cache: 'no-cache' }); if (!r.ok) throw new Error(f + ': ' + r.status); return r.json(); };
  await Promise.all(FILE.map(async (f) => {
    out[f] = await leggi(base, f);
    // una modalità può avere i suoi regole.json, mezzi.json, testi.json (e gli altri) accanto ai comuni: si fondono sopra
    if (proprio && proprio.indexOf(f) >= 0) out[f] = fondi(out[f], await leggi(proprio.base, f));
  }));
  if (missione) { const r = await fetch(missione, { cache: 'no-cache' }); if (!r.ok) throw new Error('missione: ' + r.status); out.missione = await r.json(); }
  return out;
}

/**
 * cfg (facoltativo, per le modalità): {
 *   propri: ['mezzi','regole','testi'],            file in dati/ della modalità, fusi sopra i comuni (data-base-proprio = cartella della modalità)
 *   generatore(dati, seme, scelte) -> missione,     missione costruita dal seme (sempre nuova, sempre risolvibile)
 *   nuovoSeme(mem, dati) -> numero,                 scelta del seme (evita i casi uguali ai recenti)
 *   inizio(ctx),                                    pannello iniziale della modalità al posto di quello di prova (ctx: ui, H, T, dati, seme, stato, rigenera(seme))
 *   dopoCreazione(sim, scelte), dialogo(sim, id, ui, fine), titolo,
 *   tappa(sim) -> {titolo, luogo}, perche_spenti(sim) -> testo }   solo con regole.guida: navigatore e motivo dei dispositivi spenti
 */
export async function avvia(radice, cfg) {
  cfg = cfg || {};
  const base = radice.getAttribute('data-base') || './';
  const proprio = cfg.propri ? Object.assign(cfg.propri.slice(), { base: radice.getAttribute('data-base-proprio') || './' }) : null;
  const D = await carica(base, cfg.generatore ? null : (radice.getAttribute('data-missione') || base + 'dati/missione-prova.json'), proprio);
  const T = D.testi, R = D.regole;
  const mem = creaMemoria('motore-castelli.');
  const mondo = costruisciMondo(D.mondo, D.superfici, R);
  const dati = { mondo, superfici: D.superfici, mezzi: D.mezzi, regole: R, meteo: D.meteo, testi: T, missione: D.missione };
  const crea = (s) => { if (cfg.generatore) { dati.missione = cfg.generatore(dati, s >>> 0, scelte); } return dati.missione; };
  let scelte = {};
  const senzaWebgl = !haWebGL();
  const ridottoSistema = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const S = Object.assign({ ridotto: ridottoSistema, assistita: false, fov: R.camera.fov, grande: false, tempoX: 1 }, mem.leggi('impostazioni', {}));
  const salva = () => mem.scrivi('impostazioni', S);
  // regole.guida: visuali, navigatore, dispositivi sempre visibili, aiuti passo per passo. Le scelte restano sul dispositivo.
  const GU = R.guida || null, TG = T.guida || {}, PG = GU ? Object.assign({ vista3d: GU.viste[0], vista2d: 'direzione', zoom2d: GU.zoom2d_iniziale, aiuti: false }, mem.leggi('guida', {})) : null;
  const salvaPG = () => mem.scrivi('guida', PG);
  // regole.cruscotto: il cruscotto del mezzo, facoltativo e indipendente da regole.guida
  const CR = R.cruscotto || null;
  let cruscotto = null, mappaAperta = false, zoomMappa = 0;
  const audio = creaAudio(D.audio, mem);

  const nuovo = () => (cfg.nuovoSeme ? cfg.nuovoSeme(mem, dati) : nuovoSeme(dati.missione.id, D.meteo, R, mem));
  let sim = null, rend = null, mini = null, cont = true, inGioco = false, pausa = false, ultimo = 0, tempoTot = 0, seme = 0, modalita = 'con-aiuto', cinture = false;
  let ui = null, com = null, qual = null, vistaMappa = false;

  const H = {
    bott: null, moltiplicatori: R.tempo.moltiplicatori, comandiDati: D.comandi,
    inizia: (o) => { modalita = o.modalita; cinture = o.cinture; scelte = o.scelte || {}; ui.chiudiPannello(); partenza(seme || nuovo(), modalita); },
    riprendi: () => { ui.chiudiPannello(); pausa = false; sim.pausa = false; },
    esci: () => { ui.chiudiPannello(); if (sim) sim.annulla(); },
    riprovaStesso: () => { ui.chiudiPannello(); if (cfg.inizio) { crea(seme); cfg.inizio(ctx()); } else partenza(seme, modalita); },
    nuovoCaso: () => { ui.chiudiPannello(); if (cfg.inizio) { seme = nuovo(); crea(seme); ui.chiudiPannello(); cfg.inizio(ctx()); } else partenza(nuovo(), modalita); },
    riprovaAiuto: () => { ui.chiudiPannello(); modalita = 'con-aiuto'; partenza(seme, 'con-aiuto'); },
    rispondi: (id, k) => { const parl = T.radio.risposte[k].parlato; ui.radioLog(T.radio.squadra, parl); ui.sottotitolo(T.radio.squadra, parl, 4); audio.radio(parl); sim.rispondiRadio(id, k); ui.radioChiudi(); },
    cruscotto: () => { if (cruscotto && inGioco && !ui.aperto()) ui.annuncia(T.cruscotto.nome + ': ' + cruscotto.avanti(), 2, true); }, cruscottoAcceso: () => !!cruscotto && cruscotto.acceso(),
    sirena: () => { nonAmmesso(); if (sim && sim.alternaSirena()) { audio.avvia(); if (GU) ui.annuncia(TG.detto[sim.v.sirena ? 'sirena_si' : 'sirena_no'], 2, true); } }, lampeggiante: () => { nonAmmesso(); if (sim && sim.alternaLampeggiante() && GU) ui.annuncia(TG.detto[sim.v.lampeggiante ? 'luci_si' : 'luci_no'], 2, true); },
    guida: GU, tappa: cfg.tappa || null, vistaAttiva: () => (rend ? rend.vista : ''), due_d: () => !!rend && rend.tipo === '2d', aiutiAttivi: () => !!PG && PG.aiuti,
    suggerimenti: () => { if (!GU || !inGioco || sim.regoleModalita.suggerimento) return; PG.aiuti = !PG.aiuti; salvaPG(); ui.annuncia(TG.detto[PG.aiuti ? 'aiuti_si' : 'aiuti_no'], 3); },
    zoom: (n) => {
      if (!GU) return;
      if (mappaAperta) { zoomMappa = clamp(zoomMappa + n, 0, GU.zoom_mappa.length - 1); disegnaMappa(); return; }
      if (!rend || rend.tipo !== '2d') return;
      PG.zoom2d = clamp(PG.zoom2d + n, 0, GU.zoom2d.length - 1); salvaPG(); rend.imposta({ scala: GU.zoom2d[PG.zoom2d] });
    },
    radio: () => { ui.ref.radioPanel.hidden = !ui.ref.radioPanel.hidden; if (GU && !ui.ref.radioPanel.hidden) ui.ref.sottotitoli.hidden = true; }, azione: () => { if (sim) sim.azione(); },
    mappa: () => { if (GU) { mappaGuida(); return; } vistaMappa = !vistaMappa; ui.ref.mappaGrande.hidden = !vistaMappa; if (vistaMappa) { mini2(); } },
    pausa: () => { if (mappaAperta) { mappaGuida(); return; } if (!inGioco || sim.finita) return; if (!pausa && ui.aperto()) return; pausa = !pausa; sim.pausa = pausa; if (pausa) ui.pausa(); else ui.chiudiPannello(); },
    vista: () => { if (!rend) return; rend.cambiaVista(); if (GU) { PG[rend.tipo === '3d' ? 'vista3d' : 'vista2d'] = rend.vista; salvaPG(); ui.annuncia(TG.vista + ': ' + TG.viste[rend.vista], 2, true); } },
    impostazioniAttuali: () => ({ suoni: audio.attivo, volumi: audio.volumi, qualita: qual.scelta, ridotto: S.ridotto, assistita: S.assistita, fov: S.fov, grande: S.grande, tempoX: S.tempoX }),
    suoni: (b) => audio.imposta(b), volume: (n, v) => audio.volume(n, v), qualita: (s) => qual.imposta(s),
    ridotto: (b) => { S.ridotto = b; salva(); if (rend) rend.imposta({ ridotto: b }); if (GU && mini) mini.imposta({ ridotto: b }); }, assistita: (b) => { S.assistita = b; salva(); if (sim) sim.assistita = b; },
    fov: (n) => { S.fov = n; salva(); if (rend) rend.imposta({ fov: n }); }, grande: (b) => { S.grande = b; salva(); radice.classList.toggle('mc-grande', b); },
    tempoX: (x) => { S.tempoX = +x; salva(); },
    rimappa: (az, fn) => com.rimappa(az, fn), tastiDi: (az) => com.tastiDi(az),
    etichettaComfort: () => etichettaComfort(sim.comfort, R.comfort),
    crediti: () => { const d = document.createElement('div'); d.className = 'mc-crediti'; const a = document.createElement('p'); a.textContent = D.mondo.attribuzione; const b = document.createElement('p'); b.textContent = (D.mondo.distanze_dichiarate || '') + ' Three.js r160, licenza MIT.'; d.append(a, b); return d; }
  };
  // con il cruscotto i due comandi si vedono anche quando non sono ammessi: si dice perché (con regole.guida lo dice già l'evento dispositivo_negato)
  const nonAmmesso = () => { if (!GU && H.cruscottoAcceso() && inGioco && sim.mezzo.luci_blu && !sim.urgenteConsentito && !sim.regoleModalita.sirena) ui.annuncia(T.cruscotto.non_ammessi, 5); };
  H.bott = { acc: false, freno: false, sx: false, dx: false };
  ui = creaUI(radice, T, H);
  radice.classList.toggle('mc-grande', S.grande);
  com = creaComandi(D.comandi, mem, ui.ref.canvas.parentNode, {
    _bott: H.bott, sirena: H.sirena, lampeggiante: H.lampeggiante, radio: H.radio, azione: H.azione, mappa: H.mappa, pausa: H.pausa, camera: H.vista, pannelloAperto: () => ui.aperto(),
    zoom_piu: () => H.zoom(1), zoom_meno: () => H.zoom(-1), suggerimenti: H.suggerimenti, cruscotto: H.cruscotto,
    anchePannello: GU ? (az) => mappaAperta && ['mappa', 'zoom_piu', 'zoom_meno'].indexOf(az) >= 0 : null
  });
  if (CR) cruscotto = creaCruscotto(ui, T, H, CR, mem, () => { if (rend) { rend.ridimensiona(); rend.disegna(0, tempoTot); } if (mini) mini.ridimensiona(); });
  ui.mostraGioco(false); if (cruscotto) cruscotto.mostra();

  qual = creaQualita(R.qualita, mem, (nome, L) => { if (rend) rend.qualita(L); if (sim) sim.qualita = L; });

  async function creaScena() {
    const vecchio = ui.ref.canvas, nuovo = document.createElement('canvas');
    nuovo.className = vecchio.className; nuovo.setAttribute('aria-label', vecchio.getAttribute('aria-label')); nuovo.setAttribute('role', 'img');
    vecchio.parentNode.replaceChild(nuovo, vecchio); ui.ref.canvas = nuovo;
    if (rend) rend.distruggi();
    rend = null;
    if (!senzaWebgl) {
      try { const m = await import('./render3d.js?v=20270102c'); rend = m.creaRender3d(nuovo, sim, { fov: S.fov, ridotto: S.ridotto, vista: PG && PG.vista3d }); }
      catch (e) { rend = null; if (window.console) console.warn('3D non disponibile, si passa al 2D', e); }
    }
    if (!rend) rend = creaRender2d(nuovo, sim, GU ? { scala: GU.zoom2d[PG.zoom2d] || 3, orientaAvanti: PG.vista2d !== 'nord', ridotto: S.ridotto, basso: 0.62 } : { scala: 3 });
    mini = creaRender2d(ui.ref.mini, sim, GU ? { scala: GU.scala_mini, ridotto: S.ridotto } : { scala: 0.35, orientaAvanti: false });
    radice.setAttribute('data-vista', rend.tipo);
  }
  function mini2() { const g = creaRender2d(ui.ref.mappaGrande, sim, {}); g.intera(true); g.disegna(); }

  // mappa grande della guida: il gioco si ferma mentre la si guarda
  function disegnaMappa() {
    const g = creaRender2d(ui.ref.mappaGuida, sim, { ingrandimento: GU.zoom_mappa[zoomMappa] }); g.intera(true); g.disegna();
    ui.ref.mappaMeno.disabled = zoomMappa === 0; ui.ref.mappaPiu.disabled = zoomMappa === GU.zoom_mappa.length - 1;
    if (document.activeElement === document.body) (zoomMappa ? ui.ref.mappaMeno : ui.ref.mappaPiu).focus();
  }
  function mappaGuida() {
    if (mappaAperta) { mappaAperta = false; ui.chiudiPannello(); sim.pausa = pausa; return; }
    if (!inGioco || sim.finita || ui.aperto()) return;
    mappaAperta = true; zoomMappa = 1; sim.pausa = true; ui.mappa(sim); disegnaMappa();
  }

  async function partenza(s, mod) {
    seme = s >>> 0; modalita = mod; pausa = false; inGioco = false; mappaAperta = false;
    crea(seme);
    sim = new Simulazione(dati, { seme, modalita: mod, qualita: qual.dati(), assistita: S.assistita, tempoX: S.tempoX, memoria: mem, cinture: true });
    if (cfg.dopoCreazione) cfg.dopoCreazione(sim, scelte);
    sim.su('dialogo', (e) => { if (cfg.dialogo) cfg.dialogo(sim, e.id, ui, () => { ui.chiudiPannello(); sim.completaDialogo(); }); else sim.completaDialogo(); });
    sim.su('errore', () => audio.effetto('urto'));
    sim.su('radio', (e) => {
      const m = e.msg, testo = m.chiamato + ' da ' + m.chiamante + ', ' + m.corpo;
      if (GU) { ui.radioLog(T.radio.sala, testo); ui.annuncia(T.radio.sala + ': ' + m.corpo, 8, true); audio.radio(testo); ui.radioRisposte(e.id, null, sim.regoleModalita.suggerimento || PG.aiuti ? m.attesa : null); if (ui.ref.radioPanel.hidden) ui.sottotitolo(T.radio.sala, testo, 9); return; } // con il riquadro della radio aperto il testo è già lì
      ui.radioLog(T.radio.sala, testo); ui.sottotitolo(T.radio.sala, testo, 9); ui.annuncia(T.radio.sala + ': ' + m.corpo, 8); audio.radio(testo); ui.radioRisposte(e.id);
    });
    if (GU) {
      sim.su('dispositivo_negato', () => ui.annuncia(cfg.perche_spenti ? cfg.perche_spenti(sim) : TG.negato, 6));
      sim.su('dispositivi_spenti', () => ui.annuncia(TG.spenti_da_soli, 7));
      sim.su('urgente_abilitato', () => ui.annuncia(TG.urgenza_si, 7));
      sim.su('ricalcolo', () => ui.annuncia(TG.ricalcolo, 3));
      sim.su('rosso', (e) => { ui.annuncia(TG.rosso[e.esito], 7); if (e.esito !== 'rosso_consentito') audio.effetto('urto'); });
    }
    sim.su('radio_risposta', (e) => { if (GU && e.chiusura) { ui.radioLog(T.radio.sala, e.chiusura); ui.sottotitolo(T.radio.sala, e.chiusura, 5); ui.annuncia(T.radio.sala + ': ' + e.chiusura, 5, true); } else if (e.chiusura) { ui.radioLog(T.radio.sala, e.chiusura); ui.sottotitolo(T.radio.sala, e.chiusura, 5); ui.annuncia(T.radio.sala + ': ' + e.chiusura, 5); } });
    sim.su('obiettivo', (e) => { ui.annuncia(sostituisciT(T.eventi_diario.obiettivo, { nome: e.nome }), 4); audio.effetto('ok'); });
    sim.su('urto', () => audio.effetto('urto')); sim.su('dosso', () => audio.effetto('dosso'));
    sim.su('spiegazione', (e) => { const t = T.fine[e.causa]; ui.annuncia((T.aiuto.ripristino) + ' ' + t.perche, 10); });
    sim.su('fuori_strada', () => ui.annuncia(T.eventi_diario.fuori_strada, 3));
    sim.su('frenata_brusca', () => ui.annuncia(T.eventi_diario.frenata_brusca, 2));
    sim.su('semaforo_rosso', () => ui.annuncia(T.eventi_diario.semaforo_rosso, 3));
    sim.su('sirena_non_dovuta', () => ui.annuncia(T.eventi_diario.sirena_non_dovuta, 4));
    sim.su('emergenza_senza_rallentare', () => ui.annuncia(T.eventi_diario.emergenza_senza_rallentare, 4));
    sim.su('fine', (r) => { inGioco = false; ui.radioChiudi(); ui.fine(r); });
    await creaScena();
    ui.ref.radioPanel.hidden = true; ui.ref.radioLog.textContent = '';
    if (cruscotto) cruscotto.nuovo(sim);
    ui.mostraGioco(true);   // prima dell'avvio: azzera gli annunci, e il primo messaggio radio deve restare
    sim.avvia();
    if (cruscotto) cruscotto.mostra(); if (!GU) ui.annuncia(T.aiuto.vai_a.replace('{dest}', sim.obiettivi[0].testo_hud), 6);
    if (cfg.titolo) radice.setAttribute('data-servizio', String(seme));
    audio.avvia(); inGioco = true; ultimo = performance.now();
  }
  const sostituisciT = (t, v) => String(t).replace(/\{(\w+)\}/g, (m, k) => (v[k] !== undefined ? v[k] : m));

  // scheda nascosta: niente lavoro
  document.addEventListener('visibilitychange', () => { if (document.hidden) { if (inGioco && !pausa && !mappaAperta) H.pausa(); } else ultimo = performance.now(); });
  window.addEventListener('resize', () => { if (rend) rend.ridimensiona(); if (mini) mini.ridimensiona(); if (mappaAperta) disegnaMappa(); });
  window.addEventListener('orientationchange', () => { if (rend) setTimeout(() => rend.ridimensiona(), 200); });

  function ciclo(t) {
    requestAnimationFrame(ciclo);
    if (document.hidden) return;
    const ms = t - ultimo; ultimo = t;
    const dt = clamp(ms / 1000, 0, 0.1);
    if (inGioco && sim && !sim.pausa) {
      tempoTot += dt;
      const inp = com.leggi();
      sim.passo(dt, inp);
      audio.frame(sim.v, sim.meteo, sim.v.sirena, false);
      ui.aggiorna(sim, dt); if (cruscotto) cruscotto.aggiorna(dt);
      qual.frame(ms, dt);
    } else if (GU && inGioco && sim && sim.pausa) com.leggi(); // il gamepad può chiudere la mappa o la pausa
    if (rend && sim) { rend.disegna(dt, tempoTot); if (mini) mini.disegna(); if (vistaMappa) mini2(); }
  }

  window.motoreCastelli = { get sim() { return sim; }, get vista() { return rend && rend.tipo; }, get qualita() { return qual.livello; }, ui, partenza, H, mem, dati, get rend() { return rend; }, get seme() { return seme; } };
  const ctx = () => ({ ui, H, T, dati, seme, stato: { senzaWebgl }, mem, rigenera: (s) => { seme = s >>> 0; crea(seme); if (sim) { sim = new Simulazione(dati, { seme, modalita: 'con-aiuto', qualita: qual.dati(), cinture: false }); } return dati.missione; } });
  if (cfg.generatore) { seme = nuovo(); crea(seme); } else seme = nuovoSeme(D.missione.id, D.meteo, R, mem);
  // il primo disegno serve già a mostrare la scena dietro il pannello di inizio
  sim = new Simulazione(dati, { seme, modalita: 'con-aiuto', qualita: qual.dati(), cinture: false });
  await creaScena();
  if (cfg.inizio) cfg.inizio(ctx()); else ui.inizio({ senzaWebgl });
  radice.setAttribute('data-pronto', '1');
  requestAnimationFrame((t) => { ultimo = t; ciclo(t); });
}
