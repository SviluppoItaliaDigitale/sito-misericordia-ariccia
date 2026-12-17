// scenario.js: meteo e ora presi dalla tabella dei dati (meteo.json), firma del caso per non ripetere gli ultimi giochi.
// Nulla di scritto qui dentro: le combinazioni valide stanno nei dati (parere del meteorologo, 17/12/2026).

import { creaRng, hash32 } from './util.js';

/** Sceglie meteo e ora dal seme, solo fra le combinazioni valide; la missione può imporle ({meteo, ora}). */
export function scegliMeteo(dMeteo, seme, imposto) {
  if (imposto && imposto.meteo) return { meteo: imposto.meteo, ora: imposto.ora || 'giorno' };
  const r = creaRng((seme ^ 0x9e3779b9) >>> 0);
  const c = r.peso(dMeteo.combinazioni);
  return { meteo: c.meteo, ora: r.scegli(c.ore) };
}

/** Firma breve del caso: serve a non riproporre subito lo stesso scenario. */
export function firmaCaso(missioneId, seme, dMeteo, dRegole, imposto) {
  const m = scegliMeteo(dMeteo, seme, imposto);
  const r = creaRng((seme ^ 0x5bd1e995) >>> 0);
  return missioneId + '|' + m.meteo + '|' + m.ora + '|' + r.intero(0, 3);
}

/** Nuovo seme con firma diversa dalle ultime partite (memoria = creaMemoria). */
export function nuovoSeme(missioneId, dMeteo, dRegole, memoria, imposto) {
  const recenti = memoria.leggi('recenti', []);
  let seme = 0, firma = '';
  for (let i = 0; i < 40; i++) {
    seme = (Math.random() * 4294967296) >>> 0;
    firma = firmaCaso(missioneId, seme, dMeteo, dRegole, imposto);
    if (recenti.indexOf(firma) < 0) break;
  }
  recenti.push(firma);
  while (recenti.length > 5) recenti.shift();
  memoria.scrivi('recenti', recenti);
  return seme;
}

/** Superficie effettiva con il meteo: asfalto bagnato con la pioggia, ghiaccio di notte con la neve, ecc. */
export function superficieEffettiva(dMeteo, meteo, ora, tipo) {
  const tab = dMeteo.superficie_effettiva;
  const t = meteo === 'neve' && ora === 'notte' ? tab.neve_notte : tab[meteo];
  return (t && t[tipo]) || tipo;
}

export { hash32 };
