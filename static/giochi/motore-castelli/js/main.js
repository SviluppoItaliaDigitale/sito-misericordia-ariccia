// main.js: avvio, ciclo di gioco e collegamento fra simulazione, disegno, suoni, comandi e interfaccia.
// Carica i dati (JSON) con un percorso relativo; sceglie 3D o 2D secondo WebGL; ferma tutto quando la scheda è nascosta.
// Per i test espone window.motoreCastelli (solo lettura dello stato).

import { creaMemoria, clamp } from './util.js';
import { costruisciMondo } from './mondo.js';
import { Simulazione } from './sim.js';
import { nuovoSeme } from './scenario.js';
import { etichettaComfort } from './fisica.js';
import { haWebGL, creaQualita } from './qualita.js';
import { creaComandi } from './comandi.js';
import { creaAudio } from './audio.js';
import { creaUI } from './ui.js';
import { creaRender2d } from './render2d.js';

const FILE = ['mondo', 'superfici', 'mezzi', 'regole', 'meteo', 'audio', 'comandi', 'testi'];

async function carica(base, missione) {
  const out = {};
  await Promise.all(FILE.map(async (f) => { const r = await fetch(base + 'dati/' + f + '.json'); if (!r.ok) throw new Error(f + ': ' + r.status); out[f] = await r.json(); }));
  const r = await fetch(missione); if (!r.ok) throw new Error('missione: ' + r.status);
  out.missione = await r.json();
  return out;
}

export async function avvia(radice) {
  const base = radice.getAttribute('data-base') || './';
  const D = await carica(base, radice.getAttribute('data-missione') || base + 'dati/missione-prova.json');
  const T = D.testi, R = D.regole;
  const mem = creaMemoria('motore-castelli.');
  const mondo = costruisciMondo(D.mondo, D.superfici, R);
  const dati = { mondo, superfici: D.superfici, mezzi: D.mezzi, regole: R, meteo: D.meteo, testi: T, missione: D.missione };
  const senzaWebgl = !haWebGL();
  const ridottoSistema = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const S = Object.assign({ ridotto: ridottoSistema, assistita: false, fov: R.camera.fov, grande: false, tempoX: 1 }, mem.leggi('impostazioni', {}));
  const salva = () => mem.scrivi('impostazioni', S);
  const audio = creaAudio(D.audio, mem);

  let sim = null, rend = null, mini = null, cont = true, inGioco = false, pausa = false, ultimo = 0, tempoTot = 0, seme = 0, modalita = 'con-aiuto', cinture = false;
  let ui = null, com = null, qual = null, vistaMappa = false;

  const H = {
    bott: null, moltiplicatori: R.tempo.moltiplicatori, comandiDati: D.comandi,
    inizia: (o) => { modalita = o.modalita; cinture = o.cinture; ui.chiudiPannello(); partenza(seme || nuovoSeme(D.missione.id, D.meteo, R, mem), modalita); },
    riprendi: () => { ui.chiudiPannello(); pausa = false; sim.pausa = false; },
    esci: () => { ui.chiudiPannello(); if (sim) sim.annulla(); },
    riprovaStesso: () => { ui.chiudiPannello(); partenza(seme, modalita); },
    nuovoCaso: () => { ui.chiudiPannello(); partenza(nuovoSeme(D.missione.id, D.meteo, R, mem), modalita); },
    riprovaAiuto: () => { ui.chiudiPannello(); modalita = 'con-aiuto'; partenza(seme, 'con-aiuto'); },
    rispondi: (id, k) => { const parl = T.radio.risposte[k].parlato; ui.radioLog(T.radio.squadra, parl); ui.sottotitolo(T.radio.squadra, parl, 4); audio.radio(parl); sim.rispondiRadio(id, k); ui.radioChiudi(); },
    sirena: () => { if (sim && sim.alternaSirena()) audio.avvia(); }, lampeggiante: () => { if (sim) sim.alternaLampeggiante(); },
    radio: () => { ui.ref.radioPanel.hidden = !ui.ref.radioPanel.hidden; }, azione: () => { if (sim) sim.azione(); },
    mappa: () => { vistaMappa = !vistaMappa; ui.ref.mappaGrande.hidden = !vistaMappa; if (vistaMappa) { mini2(); } },
    pausa: () => { if (!inGioco || sim.finita) return; pausa = !pausa; sim.pausa = pausa; if (pausa) ui.pausa(); else ui.chiudiPannello(); },
    vista: () => { if (rend) rend.cambiaVista(); },
    impostazioniAttuali: () => ({ suoni: audio.attivo, volumi: audio.volumi, qualita: qual.scelta, ridotto: S.ridotto, assistita: S.assistita, fov: S.fov, grande: S.grande, tempoX: S.tempoX }),
    suoni: (b) => audio.imposta(b), volume: (n, v) => audio.volume(n, v), qualita: (s) => qual.imposta(s),
    ridotto: (b) => { S.ridotto = b; salva(); if (rend) rend.imposta({ ridotto: b }); }, assistita: (b) => { S.assistita = b; salva(); if (sim) sim.assistita = b; },
    fov: (n) => { S.fov = n; salva(); if (rend) rend.imposta({ fov: n }); }, grande: (b) => { S.grande = b; salva(); radice.classList.toggle('mc-grande', b); },
    tempoX: (x) => { S.tempoX = +x; salva(); },
    rimappa: (az, fn) => com.rimappa(az, fn), tastiDi: (az) => com.tastiDi(az),
    etichettaComfort: () => etichettaComfort(sim.comfort, R.comfort),
    crediti: () => { const d = document.createElement('div'); d.className = 'mc-crediti'; const a = document.createElement('p'); a.textContent = D.mondo.attribuzione; const b = document.createElement('p'); b.textContent = (D.mondo.distanze_dichiarate || '') + ' Three.js r160, licenza MIT.'; d.append(a, b); return d; }
  };
  H.bott = { acc: false, freno: false, sx: false, dx: false };
  ui = creaUI(radice, T, H);
  radice.classList.toggle('mc-grande', S.grande);
  com = creaComandi(D.comandi, mem, ui.ref.canvas.parentNode, {
    _bott: H.bott, sirena: H.sirena, lampeggiante: H.lampeggiante, radio: H.radio, azione: H.azione, mappa: H.mappa, pausa: H.pausa, camera: H.vista
  });
  ui.mostraGioco(false);

  qual = creaQualita(R.qualita, mem, (nome, L) => { if (rend) rend.qualita(L); if (sim) sim.qualita = L; });

  async function creaScena() {
    const vecchio = ui.ref.canvas, nuovo = document.createElement('canvas');
    nuovo.className = vecchio.className; nuovo.setAttribute('aria-label', vecchio.getAttribute('aria-label')); nuovo.setAttribute('role', 'img');
    vecchio.parentNode.replaceChild(nuovo, vecchio); ui.ref.canvas = nuovo;
    if (rend) rend.distruggi();
    rend = null;
    if (!senzaWebgl) {
      try { const m = await import('./render3d.js'); rend = m.creaRender3d(nuovo, sim, { fov: S.fov, ridotto: S.ridotto }); }
      catch (e) { rend = null; if (window.console) console.warn('3D non disponibile, si passa al 2D', e); }
    }
    if (!rend) rend = creaRender2d(nuovo, sim, { scala: 3 });
    mini = creaRender2d(ui.ref.mini, sim, { scala: 0.35, orientaAvanti: false });
    radice.setAttribute('data-vista', rend.tipo);
  }
  function mini2() { const g = creaRender2d(ui.ref.mappaGrande, sim, {}); g.intera(true); g.disegna(); }

  async function partenza(s, mod) {
    seme = s >>> 0; modalita = mod; pausa = false; inGioco = false;
    sim = new Simulazione(dati, { seme, modalita: mod, qualita: qual.dati(), assistita: S.assistita, tempoX: S.tempoX, memoria: mem, cinture: true });
    sim.su('radio', (e) => {
      const m = e.msg, testo = m.chiamato + ' da ' + m.chiamante + ', ' + m.corpo;
      ui.radioLog(T.radio.sala, testo); ui.sottotitolo(T.radio.sala, testo, 9); ui.annuncia(T.radio.sala + ': ' + m.corpo, 8); audio.radio(testo); ui.radioRisposte(e.id);
    });
    sim.su('radio_risposta', (e) => { if (e.chiusura) { ui.radioLog(T.radio.sala, e.chiusura); ui.sottotitolo(T.radio.sala, e.chiusura, 5); } });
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
    sim.avvia();
    ui.mostraGioco(true); ui.annuncia(T.aiuto.vai_a.replace('{dest}', sim.obiettivi[0].testo_hud), 6);
    audio.avvia(); inGioco = true; ultimo = performance.now();
  }
  const sostituisciT = (t, v) => String(t).replace(/\{(\w+)\}/g, (m, k) => (v[k] !== undefined ? v[k] : m));

  // scheda nascosta: niente lavoro
  document.addEventListener('visibilitychange', () => { if (document.hidden) { if (inGioco && !pausa) H.pausa(); } else ultimo = performance.now(); });
  window.addEventListener('resize', () => { if (rend) rend.ridimensiona(); if (mini) mini.ridimensiona(); });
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
      ui.aggiorna(sim, dt);
      qual.frame(ms, dt);
    }
    if (rend && sim) { rend.disegna(dt, tempoTot); if (mini) mini.disegna(); if (vistaMappa) mini2(); }
  }

  window.motoreCastelli = { get sim() { return sim; }, get vista() { return rend && rend.tipo; }, get qualita() { return qual.livello; }, ui, partenza, H, mem, dati, get rend() { return rend; } };
  seme = nuovoSeme(D.missione.id, D.meteo, R, mem);
  // il primo disegno serve già a mostrare la scena dietro il pannello di inizio
  sim = new Simulazione(dati, { seme, modalita: 'con-aiuto', qualita: qual.dati(), cinture: false });
  await creaScena();
  ui.inizio({ senzaWebgl });
  radice.setAttribute('data-pronto', '1');
  requestAnimationFrame((t) => { ultimo = t; ciclo(t); });
}
