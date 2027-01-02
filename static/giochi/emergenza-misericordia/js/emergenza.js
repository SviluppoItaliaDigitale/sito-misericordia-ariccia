// emergenza.js: la modalità «Emergenza» (SIMULATA) della Misericordia di Ariccia sopra il motore comune (../motore-castelli).
// Tre missioni in fila dalla «Centrale operativa (simulata)», codici di invio, sirena e lampeggiante solo con giallo e rosso (regola di gioco
// dichiarata), cambio di priorità via radio, consegna al pronto soccorso e ripristino del mezzo. Nessuna scena con ferite, nessun testo clinico.
// Gli errori sono spiegati nel riepilogo finale (dati/testi.json, «errori»).

import { avvia } from '../../motore-castelli/js/main.js?v=20270102c';
import { generaEmergenza, firma } from './generatore.js?v=20270102a';
import { creaRng } from '../../motore-castelli/js/util.js';
import { creaPartenza } from '../../servizio-misericordia/js/partenza.js';

function nuovoSeme(mem, dati) {
  const recenti = mem.leggi('firme-em', []);
  let seme = 0, f = '';
  for (let i = 0; i < 80; i++) {
    seme = (Math.random() * 4294967296) >>> 0;
    const m = generaEmergenza(dati, seme);
    f = firma(m);
    if (m.raggiungibile && recenti.indexOf(f) < 0) break;
  }
  recenti.push(f); while (recenti.length > 5) recenti.shift(); mem.scrivi('firme-em', recenti);
  return seme;
}

function inizio(ctx) {
  const { ui, H, dati, T } = ctx, M = dati.missione, S = M.scheda, m1 = S.missioni[0], el = ui.el, p = ui.p;
  const modo = el('fieldset', { classe: 'mc-scelte' }, [el('legend', { testo: T.ui.modalita })]);
  const rb = (id, tx, sel) => { const r = el('input', { type: 'radio', name: 'em-modo', id: 'em-m-' + id, value: id }); if (sel) r.checked = true; modo.appendChild(el('div', null, [r, el('label', { for: 'em-m-' + id, testo: tx })])); return r; };
  rb('con-aiuto', T.modalita['con-aiuto'], true); const rL = rb('libera', T.modalita.libera, false);
  const riga = (a, b) => el('li', { classe: 'sv-voce' }, [el('strong', { testo: a + ': ' }), b]);
  const scheda = el('ul', { classe: 'sv-scheda em-scheda', 'aria-label': 'Prima missione della centrale operativa simulata' }, [
    riga('Mezzo', S.mezzo),
    riga('Prima missione', 'codice di invio ' + m1.codice + ' (' + m1.criticita + ')'),
    riga('Luogo', m1.luogo),
    riga('Persona', m1.nome + (m1.codice === 'giallo' || m1.codice === 'rosso' ? '' : ', circa ' + m1.eta + ' anni') + ', ha chiesto soccorso'),
    riga('Destinazione', 'la indica la centrale quando la persona è a bordo'),
    riga('Dopo', 'altre due missioni arrivano via radio, senza rientrare in sede; la centrale può cambiare le priorità'),
    riga('Sirena e lampeggiante', T.regola_sirena),
    riga('Tempo a disposizione', 'circa ' + Math.round(M.tempo_previsto_s / 60) + ' minuti per tutto il turno (solo in modalità Libera)')
  ]);
  const scelte = { controlli: {} }, voci = [];
  const stato = { carburante: { ok: 'Carburante: metà serbatoio', basso: 'Carburante: spia della riserva accesa' }, dae: { ok: 'DAE: indicatore verde, elettrodi in corso di validità', 'elettrodi-scaduti': 'DAE: indicatore verde, elettrodi con data scaduta' }, ossigeno: { ok: 'Bombola dell’ossigeno di bordo: manometro sulla carica piena', 'quasi-vuota': 'Bombola dell’ossigeno di bordo: manometro quasi a zero' }, barella: { ok: 'Barella: scatto di aggancio al pianale verificato, cinghie integre' } };
  const ctrlBox = el('div', { classe: 'sv-controlli' });
  const { nota, go, aggiorna } = creaPartenza(ui, voci, () => H.inizia({ modalita: rL.checked ? 'libera' : 'con-aiuto', cinture: true, scelte }));
  for (const k of ['carburante', 'dae', 'ossigeno', 'barella']) {
    const s = S.controlli[k];
    const gr = el('fieldset', { classe: 'mc-scelte sv-ctrl' }, [el('legend', { testo: stato[k][s] })]);
    voci.push({ nodo: gr, fatto: () => scelte.controlli[k] !== undefined });
    for (const [v, tx] of [['va', 'Va bene'], ['segnala', 'Non va bene: lo segnalo']]) {
      const r = el('input', { type: 'radio', name: 'em-c-' + k, id: 'em-c-' + k + '-' + v, value: v }); r.addEventListener('change', () => { scelte.controlli[k] = v; aggiorna(); });
      gr.appendChild(el('div', null, [r, el('label', { for: 'em-c-' + k + '-' + v, testo: tx })]));
    }
    ctrlBox.appendChild(gr);
  }
  aggiorna();
  const corpo = el('div', null, [p(T.dichiarazione, 'em-dichiarazione'), p(T.avviso_iniziale), p(T.modalita.intro), p(T.modalita.nota_piccoli), modo,
    el('h3', { testo: 'Centrale operativa (simulata)' }), scheda, p(T.codici_spiegati, 'mc-nota'), p(T.regola_rosso, 'em-regola'),
    el('h3', { testo: 'Controlli prima della partenza' }), ctrlBox, p(T.guida_reale), p(ctx.stato.senzaWebgl ? T.ui.senza_webgl : '', 'mc-nota'), p(T.nota_docenti, 'mc-nota'), p(T.simulazione_radio, 'mc-nota')]);
  ui.pannello(T.titolo_prova, corpo, [nota, go, ui.bottone(T.ui.nuovo_caso, H.nuovoCaso), ui.bottone(T.ui.impostazioni, () => ui.impostazioni(() => inizio(ctx)))], 'sv-pannello');
}

/** Obiettivo affidato a un altro mezzo (cambio di priorità): si salta e si passa al successivo. */
function salta(sim, o) {
  if (sim.finita || o.fatto) return;
  o.fatto = true; o.saltato = true; sim.inCorso = null; sim.iObj++;
  sim._valutaEventi({ tipo: 'obiettivo_completato', id: o.id });
  sim.emetti('obiettivo', { id: o.id, nome: o.testo_hud + ' (affidata a un altro mezzo)' });
  sim._navCalcola();
  if (sim.iObj >= sim.obiettivi.length) sim._termina('vittoria');
}

/** Urgenza della tappa in corso: con giallo e rosso sirena e lampeggiante sono consentiti; altrimenti si spengono. */
function urgenzaDi(sim) {
  const o = sim.obiettivi[sim.iObj], u = !!(o && sim.miss.urgenza[o.id]);
  if (u && !sim.urgenteConsentito) { sim.urgenteConsentito = true; sim.emetti('urgente_abilitato', {}); }
  else if (!u && sim.urgenteConsentito) { sim.urgenteConsentito = false; sim.spegniDispositivi(); }
}

/** Per il navigatore: quale missione del turno è in corso e dove si va. */
function tappa(sim) {
  const o = sim.obiettivi[sim.iObj], S = sim.miss.scheda;
  if (o.id === 'rientro') return { titolo: 'Fine turno: rientro', luogo: 'Sede, Piazzale Aldo Moro, Ariccia' };
  const k = o.id === 'annullata' ? '2' : o.id.slice(-1), m = o.id === 'annullata' ? S.annullata : S.missioni.find((x) => x.k === k);
  return { titolo: 'Missione ' + k + ' di 3, codice ' + m.codice, luogo: o.azione === 'scarico' ? 'Pronto soccorso, ' + m.psNome : maiuscola(m.luogo.split(' (')[0]) };
}
const maiuscola = (t) => t.charAt(0).toUpperCase() + t.slice(1);

/** Perché sirena e lampeggianti non si accendono in questa tappa. */
function perche_spenti(sim) {
  const o = sim.obiettivi[sim.iObj], G = sim.dati.testi.guida, S = sim.miss.scheda;
  if (!o || o.id === 'rientro') return G.negato_rientro;
  const m = o.id === 'annullata' ? S.annullata : S.missioni.find((x) => x.k === o.id.slice(-1));
  return G.negato_codice.replace('{codice}', m.codice);
}

function dopoCreazione(sim, scelte) {
  const C = sim.miss.scheda.controlli, sc = scelte.controlli || {};
  sim.flag.mezzo_giusto = true;
  if (C.carburante === 'basso') { if (sc.carburante === 'segnala') sim.limite += 30; else { sim.errore('carburante_ignorato'); sim.flag.carburante = true; } }
  if (C.dae === 'elettrodi-scaduti') { if (sc.dae === 'segnala') sim.limite += 45; else { sim.errore('dae_ignorato'); sim.flag.dae = true; } }
  if (C.ossigeno === 'quasi-vuota') { if (sc.ossigeno === 'segnala') sim.limite += 45; else sim.errore('ossigeno_ignorato'); }
  for (const [k, s] of Object.entries(C)) if (s === 'ok' && sc[k] === 'segnala') sim.limite += 20; // segnalare ciò che va bene costa solo tempo
  urgenzaDi(sim);
  sim.su('obiettivo', () => urgenzaDi(sim));
  // cambio di priorità: poco dopo la partenza verso la missione annullata, la centrale la affida a un altro mezzo
  const oA = sim.obiettivi.find((o) => o.id === 'annullata');
  let t0 = null, inviato = false;
  const f0 = sim._regole.bind(sim);
  sim._regole = function (h) {
    f0(h);
    if (this.finita) return;
    if (this.flag.carburante && this.tempoUtile > this.limite * 0.45) { this._fallimento('carburante'); return; }
    if (oA && !inviato && this.obiettivi[this.iObj] === oA) {
      if (t0 === null) t0 = this.tempoUtile;
      const letto = this.radio.risposte.n2 !== undefined;
      if ((letto && this.tempoUtile - t0 > 12) || this.tempoUtile - t0 > 40) { inviato = true; this._valutaEventi({ tipo: 'cambio_priorita' }); }
    }
  };
  sim.su('radio_risposta', (e) => {
    if (e.id !== 'ca' || !oA) return;
    if (e.chiave === 'ricevuto') setTimeout(() => salta(sim, oA), 1200);
    else { sim.errore('radio_non_ascoltata'); sim.flag.annullata_errata = true; }
  });
}

function dialogo(sim, id, ui, chiudi) {
  const r = creaRng((sim.seme ^ (id.charCodeAt(0) * 977 + id.length)) >>> 0), el = ui.el, passi = [];
  const sc = (testo, ok, err, ritenuta) => ({ t: testo, ok, err, ritenuta });
  // DAE con elettrodi scaduti dato per buono: alla prima missione il turno si sospende (spiegato nel riepilogo)
  if (id === 'posto1' && sim.flag.dae) { sim.flag.dae = false; sim.inCorso = null; ui.chiudiPannello(); sim._fallimento('dae'); return; }
  if (id === 'annullata') {
    passi.push({ testo: 'Qui la centrale ha già mandato un altro mezzo, quindi non c’è nessuno da caricare. Si riparte verso la nuova missione, senza fretta.', info: true, err: 'radio_non_ascoltata' });
  } else if (id.indexOf('posto') === 0) {
    passi.push({ testo: 'Si è arrivati sul posto. Prima di scendere?', scelte: [
      sc('Fermare l’ambulanza in un punto sicuro e visibile, guardare se il posto è sicuro (traffico, animali, fumo) e poi avvicinarsi', true),
      sc('Scendere di corsa e attraversare la strada senza guardare', false, 'scena_non_sicura')] });
    passi.push({ testo: 'Prima di toccare la persona?', scelte: [sc('Indossare i guanti monouso', true), sc('Non servono: si fa prima', false, 'guanti_omessi')] });
    passi.push({ testo: 'La squadra fa quello per cui è preparata e la persona è sulla barella. Prima di muoverla?', scelte: [sc('Chiudere le cinghie sulla persona e controllarle', true), sc('Lasciarle aperte: la persona sta ferma', false, 'ritenuta_mancante', true)] });
    passi.push({ testo: 'La barella viene caricata sull’ambulanza: come si procede?', scelte: [sc('Verificare lo scatto di aggancio al pianale', true), sc('Chiudere il portellone senza verificare lo scatto', false, 'ritenuta_mancante', true)] });
    passi.push({ testo: 'Prima di partire?', scelte: [sc('Dire alla persona dove la si porta e che si parte', true), sc('Partire subito senza dire niente', false, 'persona_non_avvisata')] });
  } else {
    passi.push({ testo: 'Si è arrivati al pronto soccorso. Come si consegna la persona?', scelte: [
      sc('Accompagnare la persona al triage o all’accettazione del pronto soccorso e consegnarla al personale sanitario, riferendo quello che si è visto e saputo', true),
      sc('Lasciare la barella nel corridoio e tornare al mezzo', false, 'consegna_corridoio'),
      sc('Affidarla al primo che passa', false, 'consegna_corridoio')] });
    passi.push({ testo: 'Prima di dire alla centrale che il mezzo è libero?', scelte: [
      sc('Pulire e disinfettare barella e vano sanitario secondo la procedura dell’associazione, rimettere a posto il materiale usato, poi comunicare «mezzo libero»', true),
      sc('Ripartire subito così com’è', false, 'mezzo_non_ripristinato')] });
  }
  let i = 0;
  const mostra = () => {
    if (i >= passi.length) { chiudi(); return; }
    const P = passi[i], corpo = el('div', { classe: 'sv-dialogo' }, [ui.p(P.testo)]), bott = [];
    if (P.info) { if (P.err) sim.errore(P.err); bott.push(ui.bottone('Avanti', () => { i++; mostra(); }, 'btn mc-btn-primario')); }
    else {
      const s2 = P.scelte.slice(); for (let j = s2.length - 1; j > 0; j--) { const q = r.intero(0, j); const t = s2[j]; s2[j] = s2[q]; s2[q] = t; }
      for (const s of s2) bott.push(ui.bottone(s.t, () => {
        if (!s.ok) { sim.errore(s.err); if (s.ritenuta) sim.flag.ritenuta_mancante = true; ui.annuncia('Passo da rivedere: il perché è nel riepilogo finale.', 4); }
        i++; mostra();
      }, 'btn sv-scelta'));
    }
    ui.pannello(id === 'annullata' ? 'Missione affidata a un altro mezzo' : id.indexOf('posto') === 0 ? 'Sul posto' : 'Al pronto soccorso', corpo, bott, 'sv-pannello');
  };
  mostra();
}

export { salta, dopoCreazione, dialogo, urgenzaDi, tappa, perche_spenti };
export function avviaEmergenza(radice) {
  return avvia(radice, { propri: ['mezzi', 'regole', 'testi', 'comandi'], generatore: generaEmergenza, nuovoSeme, inizio, dopoCreazione, dialogo, titolo: 'emergenza', tappa, perche_spenti });
}
if (typeof document !== 'undefined') { const r = document.getElementById('gioco'); if (r) avviaEmergenza(r).catch((e) => { r.textContent = 'Il gioco non si è avviato: ' + e.message; if (window.console) console.error(e); }); }
