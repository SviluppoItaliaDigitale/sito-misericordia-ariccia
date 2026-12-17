// punteggio.js: barra neutra (mai classifiche), medaglie, medaglie di comportamento.
// Pesi e soglie in regole.json (punteggio): il tempo pesa al massimo un terzo; comfort e guida pulita almeno metà.
// Niente oro sotto le soglie di comfort e guida pulita.

import { clamp } from './util.js';

export function creaRegistro() { return { penalita: 0, eventi: {}, lista: [] }; }

export function annota(reg, tipo, R, quando, info) {
  const P = R.punteggio.pulizia;
  const peso = P[tipo] === undefined ? 0 : P[tipo];
  reg.eventi[tipo] = (reg.eventi[tipo] || 0) + 1;
  reg.penalita += peso;
  reg.lista.push({ tipo, t: quando, peso, info: info || null });
}

/** s = {tempoUtile, limite, comfortPicco, azioniFatte, azioniTotali, reg, flag, nonConclusa} */
export function calcola(R, s) {
  const PR = R.punteggio, W = PR.pesi;
  let tempo = 100;
  if (s.limite > 0) {
    const r = s.tempoUtile / s.limite, T = PR.tempo;
    if (r <= T.pieno_fino_a) tempo = 100;
    else if (r >= T.minimo_a) tempo = T.minimo;
    else tempo = 100 - (100 - T.minimo) * (r - T.pieno_fino_a) / (T.minimo_a - T.pieno_fino_a);
  }
  const pulizia = clamp(100 - s.reg.penalita, 0, 100);
  const comfort = clamp(100 - s.comfortPicco, 0, 100);
  const azioni = s.azioniTotali ? 100 * s.azioniFatte / s.azioniTotali : 100;
  const totale = Math.round(tempo * W.tempo + pulizia * W.pulizia + comfort * W.comfort + azioni * W.azioni);
  let medaglia = 'nessuna';
  const M = PR.medaglie;
  const sotto = pulizia < (M.minimo_pulizia || 0) || comfort < (M.minimo_comfort || 0); // sotto le soglie nessuna medaglia
  if (!s.nonConclusa && !sotto) {
    if (totale >= M.oro && comfort >= M.oro_comfort_min && pulizia >= M.oro_pulizia_min) medaglia = 'oro';
    else if (totale >= M.argento && comfort >= (M.argento_comfort_min || 0) && pulizia >= (M.argento_pulizia_min || 0)) medaglia = 'argento';
    else if (totale >= M.bronzo) medaglia = 'bronzo';
  }
  const comp = [];
  if (!s.nonConclusa) for (const m of PR.medaglie_comportamento) {
    if (m.comfort_min !== undefined) { if (comfort >= m.comfort_min && (s.reg.eventi.frenata_brusca || 0) <= m.frenate_max) comp.push(m.id); }
    else if (m.flag && s.flag && s.flag[m.flag]) comp.push(m.id);
  }
  return { voci: { tempo: Math.round(tempo), pulizia: Math.round(pulizia), comfort: Math.round(comfort), azioni: Math.round(azioni) }, totale, medaglia, comportamento: comp };
}

/** Il record resta solo sul dispositivo. Restituisce {nuovo, migliore}. */
export function salvaRecord(memoria, chiave, totale) {
  const prec = memoria.leggi('record-' + chiave, null);
  const nuovo = prec === null || totale > prec;
  if (nuovo) memoria.scrivi('record-' + chiave, totale);
  return { nuovo, migliore: nuovo ? totale : prec };
}
