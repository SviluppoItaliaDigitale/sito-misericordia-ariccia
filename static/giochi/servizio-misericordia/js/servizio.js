// servizio.js: la modalità «Servizio» della Misericordia di Ariccia sopra il motore comune (../motore-castelli).
// Scheda della sala radio, controlli prima della partenza, attrezzatura da caricare, passi sul posto (fissare, avvisare, consegnare) e punteggio.
// Nessun testo clinico, nessuna persona vera, nessun indirizzo vero. Gli errori sono spiegati nel riepilogo finale (testi.json, «errori»).

import { avvia } from '../../motore-castelli/js/main.js?v=20261224b';
import { generaServizio, firma } from './generatore.js?v=20261224b';
import { creaRng } from '../../motore-castelli/js/util.js';
import { creaPartenza } from './partenza.js';

const ATTR = { carrozzina: 'Carrozzina in prestito', portantina: 'Sedia portantina', coperta: 'Coperta', documenti: 'Documenti e ricevuta del servizio' };
const POSE = { 'carrozzina': 'usa la carrozzina', 'in-piedi': 'cammina e preferisce salire con il braccio di un operatore', 'barella': 'viene trasportata in barella' };

function nuovoSeme(mem, dati) {
  const recenti = mem.leggi('firme', []);
  let seme = 0, f = '';
  for (let i = 0; i < 80; i++) {
    seme = (Math.random() * 4294967296) >>> 0;
    const m = generaServizio(dati, seme, {});
    f = firma(m);
    if (m.raggiungibile && recenti.indexOf(f) < 0) break;
  }
  recenti.push(f); while (recenti.length > 5) recenti.shift(); mem.scrivi('firme', recenti);
  return seme;
}

function inizio(ctx) {
  const { ui, H, dati, T, seme } = ctx, M = dati.missione, S = M.scheda, el = ui.el, p = ui.p;
  const mezzo = dati.mezzi.mezzi.find((x) => x.id === M.mezzo);
  const modo = el('fieldset', { classe: 'mc-scelte' }, [el('legend', { testo: T.ui.modalita })]);
  const rb = (id, tx, sel) => { const r = el('input', { type: 'radio', name: 'sv-modo', id: 'sv-m-' + id, value: id }); if (sel) r.checked = true; modo.appendChild(el('div', null, [r, el('label', { for: 'sv-m-' + id, testo: tx })])); return r; };
  const rA = rb('con-aiuto', T.modalita['con-aiuto'], true), rL = rb('libera', T.modalita.libera, false);
  const riga = (a, b) => el('li', { classe: 'sv-voce' }, [el('strong', { testo: a + ': ' }), b]);
  const scheda = el('ul', { classe: 'sv-scheda', 'aria-label': 'Scheda di servizio della sala radio' }, [
    riga('Tipo di servizio', S.nome_tipo + ' (programmato)'),
    riga('Mezzo assegnato', M.mezzo && mezzo.nome),
    riga('Persona', S.persona.nome + ', circa ' + S.persona.eta + ' anni, ' + POSE[S.persona.pose]),
    riga('Ritiro', S.da.nome + (S.da.comune ? ', ' + S.da.comune : '') + ', alle ' + S.ora),
    riga('Consegna', S.a.nome + (S.a.comune ? ', ' + S.a.comune : '') + '. ' + S.a.reparto),
    riga('Ostacoli sul posto', S.ostacoli_sul_posto),
    riga('Partenza', 'Sede della Misericordia, Piazzale Aldo Moro, Ariccia'),
    riga('Aggiornamenti', 'La sala radio chiama durante il servizio e al rientro assegna un secondo servizio.'),
    riga('Tempo a disposizione', 'circa ' + Math.round(M.tempo_previsto_s / 60) + ' minuti per tutto il giro (solo in modalità Libera)')
  ]);
  // controlli prima di partire: ogni voce ha lo stato letto sul mezzo; si decide se va bene o se si segnala
  const scelte = { controlli: {}, attrezzatura: {} };
  const voci = [];
  const stato = { carburante: { ok: 'Livello del carburante: metà serbatoio', basso: 'Livello del carburante: spia della riserva accesa' }, pedana: { ok: 'Pedana: sale e scende, pulita', guasta: 'Pedana: si blocca a metà corsa' }, dae: { ok: 'DAE: indicatore verde, elettrodi in corso di validità', 'elettrodi-scaduti': 'DAE: indicatore verde, elettrodi con data scaduta' }, barella: { ok: 'Barella: scatto di aggancio al pianale verificato, cinghie integre' } };
  const ctrlBox = el('div', { classe: 'sv-controlli' });
  const { nota, go, aggiorna } = creaPartenza(ui, voci, () => { scelte.attrezzatura = {}; for (const k of Object.keys(ATTR)) scelte.attrezzatura[k] = !!document.getElementById('sv-a-' + k).checked; H.inizia({ modalita: rL.checked ? 'libera' : 'con-aiuto', cinture: true, scelte }); });
  const cint = el('input', { type: 'checkbox', id: 'sv-cint' }); cint.addEventListener('change', aggiorna);
  const cintBox = el('div', { classe: 'mc-campo' }, [cint, el('label', { for: 'sv-cint', testo: 'Cinture allacciate: conducente e accompagnatore (si guida sempre con la cintura nei servizi programmati)' })]);
  ctrlBox.appendChild(cintBox); voci.push({ nodo: cintBox, fatto: () => cint.checked });
  for (const k of ['carburante', 'pedana', 'dae', 'barella']) {
    const s = S.controlli[k]; if (s === null || s === undefined) continue;
    const gr = el('fieldset', { classe: 'mc-scelte sv-ctrl' }, [el('legend', { testo: stato[k][s] })]);
    voci.push({ nodo: gr, fatto: () => scelte.controlli[k] !== undefined });
    for (const [v, tx] of [['va', 'Va bene'], ['segnala', 'Non va bene: lo segnalo']]) {
      const r = el('input', { type: 'radio', name: 'sv-c-' + k, id: 'sv-c-' + k + '-' + v, value: v }); r.addEventListener('change', () => { scelte.controlli[k] = v; aggiorna(); });
      gr.appendChild(el('div', null, [r, el('label', { for: 'sv-c-' + k + '-' + v, testo: tx })]));
    }
    ctrlBox.appendChild(gr);
  }
  const attr = el('fieldset', { classe: 'mc-scelte' }, [el('legend', { testo: 'Attrezzatura da caricare sul mezzo (leggi gli ostacoli della scheda)' })]);
  for (const k of Object.keys(ATTR)) { const c = el('input', { type: 'checkbox', id: 'sv-a-' + k }); if (k === 'documenti') c.checked = true; attr.appendChild(el('div', null, [c, el('label', { for: 'sv-a-' + k, testo: ATTR[k] })])); }
  aggiorna();
  const corpo = el('div', null, [p(T.avviso_iniziale), p(T.modalita.intro), p(T.modalita.nota_piccoli), modo, el('h3', { testo: 'Scheda della sala radio' }), scheda,
    p('Indirizzi privati e strutture diverse dagli ospedali sono di fantasia; le persone sono inventate e senza dati sanitari.', 'mc-nota'),
    el('h3', { testo: 'Controlli prima della partenza' }), ctrlBox, attr, p(T.guida_reale), p(ctx.stato.senzaWebgl ? T.ui.senza_webgl : '', 'mc-nota'), p(T.nota_docenti, 'mc-nota'), p(T.simulazione_radio, 'mc-nota')]);
  ui.pannello(T.titolo_prova, corpo, [nota, go, ui.bottone(T.ui.nuovo_caso, H.nuovoCaso), ui.bottone(T.ui.impostazioni, () => ui.impostazioni(() => inizio(ctx)))], 'sv-pannello');
  void seme;
}

function dopoCreazione(sim, scelte) {
  const S = sim.miss.scheda, C = S.controlli, sc = scelte.controlli || {}, at = scelte.attrezzatura || {};
  sim.flag.mezzo_giusto = true; sim.flag.attrezzatura = [];
  // controlli: una segnalazione costa tempo di servizio (rifornimento, cambio mezzo) ma non punti; un guasto dato per buono ha conseguenze
  if (C.carburante === 'basso') { if (sc.carburante === 'segnala') sim.limite += 30; else { sim.errore('carburante_ignorato'); sim.flag.carburante = true; } }
  if (C.pedana === 'guasta') { if (sc.pedana === 'segnala') sim.limite += 45; else { sim.errore('pedana_ignorata'); sim.flag.pedana = true; } }
  if (C.dae === 'elettrodi-scaduti') { if (sc.dae === 'segnala') sim.limite += 45; else { sim.errore('dae_ignorato'); sim.flag.dae = true; } }
  for (const k of ['portantina', 'carrozzina', 'coperta']) if (S.serve[k] && !at[k]) sim.flag.attrezzatura.push(k);
  // carburante non rifornito: il mezzo si ferma a metà del giro
  if (sim.flag.carburante) { const f0 = sim._regole.bind(sim); sim._regole = function (h) { f0(h); if (!this.finita && this.tempoUtile > this.limite * 0.45) this._fallimento('carburante'); }; }
}

function dialogo(sim, id, ui, chiudi) {
  const S = sim.miss.scheda, k = id.slice(-1), tipo = id.slice(0, -1), uno = k === '1';
  const sv = uno ? { pose: S.persona.pose, ostacoli: S.ostacoli } : { pose: S.secondo.persona.pose, ostacoli: S.secondo.ostacoli };
  const r = creaRng((sim.seme ^ (id.charCodeAt(0) * 977 + (+k))) >>> 0), el = ui.el, passi = [];
  // guasti ignorati: la persona non può salire o il servizio si sospende, spiegato nel riepilogo
  if (tipo === 'prelievo' && uno) {
    for (const [fl, causa] of [['pedana', 'pedana'], ['dae', 'dae']]) if (sim.flag[fl]) { sim.flag[fl] = false; sim.inCorso = null; ui.chiudiPannello(); sim._fallimento(causa); return; }
  }
  const info = (testo, errTipo) => passi.push({ testo, info: true, err: errTipo });
  const sc = (testo, ok, err, ritenuta) => ({ t: testo, ok, err, ritenuta });
  if (tipo === 'prelievo') {
    if (uno) {
      const mancano = sim.flag.attrezzatura || [];
      if (mancano.indexOf('portantina') >= 0 && sv.ostacoli.indexOf('scalini') >= 0) info('Ingresso con scalini: la sedia portantina non è a bordo. Si procede con l\u2019aiuto disponibile e se ne chiede una alla sala radio.', 'attrezzatura_mancante');
      else if (sv.ostacoli.indexOf('scalini') >= 0) info('Ingresso con scalini: si usa la sedia portantina caricata sul mezzo.');
      if (mancano.indexOf('carrozzina') >= 0 && sv.ostacoli.indexOf('portone-lontano') >= 0) info('Il portone è lontano dal mezzo e la carrozzina in prestito non è a bordo: la persona cammina a lungo.', 'attrezzatura_mancante');
      if (mancano.indexOf('coperta') >= 0) info('Fa freddo e la coperta non è a bordo: si procede senza.', 'attrezzatura_mancante');
    }
    if (sv.pose === 'carrozzina') {
      passi.push({ testo: 'La persona è pronta. Come si fissa la carrozzina sul pianale?', scelte: [
        sc('Agganciare la carrozzina ai punti del pianale in senso di marcia e allacciare le cinture a tre punti', true),
        sc('Inserire solo i freni della carrozzina', false, 'ritenuta_mancante', true),
        sc('Lasciare la carrozzina libera: il tragitto è breve', false, 'ritenuta_mancante', true)] });
    } else if (sv.pose === 'barella') {
      passi.push({ testo: 'La barella è caricata. Come si procede?', scelte: [sc('Verificare lo scatto di aggancio al pianale', true), sc('Chiudere il portellone senza verificare lo scatto', false, 'ritenuta_mancante', true)] });
      passi.push({ testo: 'Le cinghie della barella?', scelte: [sc('Chiudere le cinghie sulla persona e controllarle', true), sc('Lasciarle aperte: la persona sta ferma', false, 'ritenuta_mancante', true)] });
    } else {
      passi.push({ testo: 'La persona sale a bordo con un operatore accanto. La cintura?', scelte: [sc('Allacciare la cintura alla persona', true), sc('Lasciare che si sieda senza cintura', false, 'cintura_passeggero_omessa')] });
    }
    passi.push({ testo: 'Prima di partire?', scelte: [sc('Dire alla persona che si parte e che si andrà piano', true), sc('Partire subito', false, 'persona_non_avvisata')] });
  } else {
    const casa = (uno ? S.a : S.secondo.a).nome.indexOf('Casa') === 0;
    passi.push({ testo: casa ? 'Si è arrivati a casa della persona. Come si conclude?' : 'Si è arrivati al reparto o allo sportello indicato nella scheda. Come si consegna?', scelte: casa ? [
      sc('Accompagnare la persona fino alla porta e affidarla a un familiare o restare finché è al sicuro', true), sc('Lasciare la persona sul portone e ripartire', false, 'consegna_corridoio')] : [
      sc('Accompagnare la persona al personale del reparto o dello sportello e consegnare i suoi documenti', true), sc('Lasciare la persona nel corridoio e tornare al mezzo', false, 'consegna_corridoio'), sc('Lasciarla al primo che passa', false, 'consegna_corridoio')] });
    passi.push({ testo: 'Alla fine?', scelte: [sc('Ritirare la ricevuta del servizio', true), sc('Ripartire senza ricevuta', false, 'ricevuta_omessa')] });
  }
  let i = 0;
  const mostra = () => {
    if (i >= passi.length) { chiudi(); return; }
    const P = passi[i], corpo = el('div', { classe: 'sv-dialogo' }, [ui.p(P.testo)]);
    const bott = [];
    if (P.info) {
      if (P.err) sim.errore(P.err);
      bott.push(ui.bottone('Avanti', () => { i++; mostra(); }, 'btn mc-btn-primario'));
    } else {
      const sc2 = P.scelte.slice(); for (let j = sc2.length - 1; j > 0; j--) { const q = r.intero(0, j); const t = sc2[j]; sc2[j] = sc2[q]; sc2[q] = t; }
      for (const s of sc2) bott.push(ui.bottone(s.t, () => {
        if (!s.ok) { sim.errore(s.err); if (s.ritenuta) sim.flag.ritenuta_mancante = true; ui.annuncia('Passo da rivedere: il perché è nel riepilogo finale.', 4); }
        i++; mostra();
      }, 'btn sv-scelta'));
    }
    ui.pannello(tipo === 'prelievo' ? 'Presa in carico della persona' : 'Consegna della persona', corpo, bott, 'sv-pannello');
  };
  mostra();
}

export function avviaServizio(radice) {
  return avvia(radice, { propri: ['mezzi', 'regole', 'testi'], generatore: generaServizio, nuovoSeme, inizio, dopoCreazione, dialogo, titolo: 'servizio' });
}
if (typeof document !== 'undefined') { const r = document.getElementById('gioco'); if (r) avviaServizio(r).catch((e) => { r.textContent = 'Il gioco non si è avviato: ' + e.message; if (window.console) console.error(e); }); }
