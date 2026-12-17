// generatore.js: costruisce, dal seme, un turno della modalità «Emergenza» (SIMULATA) della Misericordia: tre missioni in fila
// assegnate dalla «Centrale operativa (simulata)», sempre nuove e sempre risolvibili. Nessun disegno e nessun DOM: si prova da Node
// (prove/prova-semi.mjs). La Misericordia di Ariccia NON fa soccorso di emergenza (decisione di Alessandro del 17/12/2026: missioni
// inventate e dichiarate come simulazione, mai «ARES 118»). Codici colore = «codice di invio» del DM 15/05/1992, all. A, punto 2.1:
// criticità dell'evento decisa dalla centrale, mai diagnosi. Persone: solo nome ed età indicativa, nessun dato sanitario.
// Ospedali di destinazione: solo quelli con pronto soccorso confermato dalla Regione Lazio (Castelli, Frascati, Velletri; Marino no).

import { creaRng } from '../../motore-castelli/js/util.js';
import { scegliMeteo } from '../../motore-castelli/js/scenario.js';
import { NOMI, candidati, creaPunto, indirizzo } from '../../servizio-misericordia/js/generatore.js';

/** Codici di invio (DM 15/05/1992, all. A, p. 2.1). urgente = regola di gioco dichiarata: sirena e lampeggiante solo con giallo e rosso. */
export const CODICI = {
  bianco: { nome: 'bianco', criticita: 'non critico', urgente: false, peso: 15 },
  verde: { nome: 'verde', criticita: 'poco critico', urgente: false, peso: 35 },
  giallo: { nome: 'giallo', criticita: 'mediamente critico', urgente: true, peso: 35 },
  rosso: { nome: 'rosso', criticita: 'molto critico', urgente: true, peso: 15 }
};
const LUOGHI = {
  casa: (r, c) => 'abitazione in ' + indirizzo(r) + ', ' + c.comune + ' (indirizzo di fantasia)',
  strada: (r, c) => 'marciapiede di ' + indirizzo(r) + ', ' + c.comune + ' (indirizzo di fantasia)',
  negozio: (r, c) => 'negozio di alimentari di ' + c.comune + ' (luogo di fantasia)',
  giardino: (r, c) => 'giardino pubblico di ' + c.comune + ' (luogo di fantasia)'
};
const PS = ['ospedale-castelli', 'ospedale-frascati', 'ospedale-velletri'];
const NUMERI = ['uno', 'due', 'tre'];

function pesato(r, tab) { const ks = Object.keys(tab); let t = 0; for (const k of ks) t += tab[k].peso; let x = r() * t; for (const k of ks) { x -= tab[k].peso; if (x <= 0) return k; } return ks[ks.length - 1]; }

/** Segno distintivo del turno, per non ripetere i recenti. */
export function firma(m) { return [m.mezzo, m.meteo.ora, m.annullata ? 'A' : '-'].concat(m.scheda.missioni.map((x) => x.codice + ':' + x.nodo + ':' + x.ps)).join('|'); }

export function generaEmergenza(dati, seme) {
  const M = dati.mondo, r = creaRng((seme ^ 0x2f6b3a91) >>> 0);
  const ambulanze = dati.mezzi.mezzi.filter((x) => x.famiglia === 'ambulanza'), mezzo = r.scegli(ambulanze);
  const C = candidati(M, mezzo), sede = M.punti['sede-misericordia'];
  const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
  // missione: luogo di fantasia, codice di invio, pronto soccorso di destinazione (nel gioco il più vicino in linea d'aria; nei testi non si scrive «più vicino»: nella realtà lo sceglie la centrale)
  const usati = [];
  const missione = (k, codice) => {
    let c, giri = 0; do { c = r.scegli(C); giri++; } while (giri < 40 && usati.some((u) => dist(u, c) < 300));
    usati.push(c);
    const tipo = r.scegli(Object.keys(LUOGHI)), luogo = LUOGHI[tipo](r, c);
    const p = creaPunto(M, 'e' + seme + '-' + k, c, luogo);
    let ps = PS[0], bd = 1e12; for (const id of PS) { const d = dist(M.punti[id], c); if (d < bd) { bd = d; ps = id; } }
    const nome = NOMI[r.intero(0, NOMI.length - 1)];
    return { k, codice, tipo, luogo, comune: c.comune, punto: p, nodo: c.nodo, ps, psNome: M.punti[ps].nome.replace(/ \(pronto soccorso\)/, ''), nome, eta: r.intero(3, 9) * 10 + r.intero(-4, 4) };
  };
  const annullata = r() < 0.4;
  const mis = [];
  mis.push(missione('1', pesato(r, CODICI)));
  // con l'annullamento: la missione due parte con un codice bianco o verde e la centrale la sostituisce con una gialla o rossa
  let mA = null;
  if (annullata) { mA = missione('a', r() < 0.5 ? 'bianco' : 'verde'); mis.push(missione('2', r() < 0.6 ? 'giallo' : 'rosso')); }
  else mis.push(missione('2', pesato(r, CODICI)));
  mis.push(missione('3', pesato(r, CODICI)));
  // ora del turno: l'emergenza c'è a ogni ora, anche di notte
  const mt = scegliMeteo(dati.meteo, seme, null);
  const obiettivi = [], messaggi = {}, eventi = [], azioni = [], urgenza = {};
  const raggio = 16;
  const fraseMiss = (m) => 'missione ' + NUMERI[+m.k - 1] + ', codice di invio ' + m.codice + ': ' + m.luogo + '. Persona che ha chiesto soccorso. Cambio.';
  for (const m of mis) {
    if (m.k === '2' && mA) {
      obiettivi.push({ id: 'annullata', tipo: 'sosta', punto: mA.punto.id, raggio, azione: 'carico', durata_s: 3, testo_hud: 'Missione due, codice di invio ' + mA.codice + ': ' + mA.luogo.split(' (')[0], passeggero_dopo: false, risposta_attesa: 'sul_posto', dialogo: 'annullata' });
      urgenza.annullata = false;
    }
    obiettivi.push({ id: 'posto' + m.k, tipo: 'sosta', punto: m.punto.id, raggio, azione: 'carico', durata_s: 5, testo_hud: 'Missione ' + NUMERI[+m.k - 1] + ', codice di invio ' + m.codice + ': ' + m.luogo.split(' (')[0], passeggero_dopo: true, risposta_attesa: 'sul_posto', dialogo: 'posto' + m.k, persona: { id: r.intero(0, 60), pose: 'in-piedi', giacca: r.scegli(['#8a5a6a', '#4f6f8f', '#7d8a5a', '#a07c4a', '#6b6f7a']), alt: 1.66 } });
    obiettivi.push({ id: 'ps' + m.k, tipo: 'sosta', punto: m.ps, raggio: 18, azione: 'scarico', durata_s: 4, testo_hud: 'Missione ' + NUMERI[+m.k - 1] + ': pronto soccorso, ' + m.psNome, passeggero_dopo: false, risposta_attesa: 'sul_posto', dialogo: 'ps' + m.k, persona: { id: 70 + +m.k, pose: 'in-piedi', giacca: '#e8eef5', fluo: false, alt: 1.68 } });
    urgenza['posto' + m.k] = urgenza['ps' + m.k] = CODICI[m.codice].urgente;
    azioni.push('posto' + m.k, 'ps' + m.k);
  }
  obiettivi.push({ id: 'rientro', tipo: 'sosta', punto: 'sede-misericordia', raggio: 20, azione: 'rientro', durata_s: 2, testo_hud: 'Rientra alla sede, Piazzale Aldo Moro, Ariccia', risposta_attesa: 'concluso' });
  urgenza.rientro = false; azioni.push('rientro');
  // radio della centrale (simulata): ogni messaggio finisce con «cambio»
  const chi = { chiamato: 'Ambulanza Uno', chiamante: 'Centrale operativa (simulata)' };
  messaggi.m1 = Object.assign({}, chi, { corpo: 'inizio turno con ' + mezzo.nome.replace(/ \(livrea provvisoria\)/, '') + ': ' + fraseMiss(mis[0]), attesa: 'ricevuto', chiusura: 'Ricevuto Ambulanza Uno, chiudo.' });
  eventi.push({ id: 'e1', quando: { tipo: 'inizio' }, azioni: [{ tipo: 'radio', msg: 'm1' }] });
  for (const m of mis) {
    messaggi['b' + m.k] = Object.assign({}, chi, { corpo: 'quando la persona è a bordo, confermate. Destinazione: pronto soccorso, ' + m.psNome + '. Cambio.', attesa: 'rifornimento', chiusura: 'Ricevuto, chiudo.' });
    eventi.push({ id: 'eb' + m.k, quando: { tipo: 'obiettivo_completato', id: 'posto' + m.k }, azioni: [{ tipo: 'radio', msg: 'b' + m.k }] });
  }
  // dopo la consegna: la missione successiva arriva via radio, senza rientrare (purché il mezzo sia libero e pronto)
  const dopo1 = mA ? mA : mis[1];
  messaggi.n2 = Object.assign({}, chi, { corpo: 'ricevuto mezzo libero. Nuova ' + fraseMiss(Object.assign({}, dopo1, { k: '2' })), attesa: 'ricevuto', chiusura: 'Ricevuto, chiudo.' });
  eventi.push({ id: 'en2', quando: { tipo: 'obiettivo_completato', id: 'ps1' }, azioni: [{ tipo: 'radio', msg: 'n2' }] });
  if (mA) {
    messaggi.ca = Object.assign({}, chi, { corpo: 'cambio di priorità: la missione due, codice di invio ' + mA.codice + ', è affidata a un altro mezzo. Nuova ' + fraseMiss(mis[1]), attesa: 'ricevuto', chiusura: 'Ricevuto Ambulanza Uno, chiudo.' });
    eventi.push({ id: 'eca', quando: { tipo: 'cambio_priorita' }, azioni: [{ tipo: 'radio', msg: 'ca' }] });
  }
  messaggi.n3 = Object.assign({}, chi, { corpo: 'ricevuto mezzo libero. Nuova ' + fraseMiss(mis[2]), attesa: 'ricevuto', chiusura: 'Ricevuto, chiudo.' });
  eventi.push({ id: 'en3', quando: { tipo: 'obiettivo_completato', id: 'ps2' }, azioni: [{ tipo: 'radio', msg: 'n3' }] });
  messaggi.fine = Object.assign({}, chi, { corpo: 'turno concluso, rientrate alla sede a dispositivi spenti. Cambio.', attesa: 'in_movimento', chiusura: 'Ricevuto, buon rientro, chiudo.' });
  eventi.push({ id: 'efine', quando: { tipo: 'obiettivo_completato', id: 'ps3' }, azioni: [{ tipo: 'radio', msg: 'fine' }] });
  // tempo: stessa formula del motore
  const G = M.grafo, a = mezzo.accesso, ammesso = (e) => (e.tipo === 'bianca' ? (e.stretta ? !!a.stretta : !!a.bianca) : e.tipo === 'vicolo' ? !!a.vicolo : !!a.asfalto);
  let totale = 0, da = sede.nodo, raggiungibile = true;
  for (const o of obiettivi) { const p = M.punti[o.punto]; const pc = G.percorso([{ nodo: da, costo: 0 }], p.nodo, { ammesso }); if (!pc) { raggiungibile = false; break; } totale += pc.lunghezza; da = p.nodo; }
  const tempo = { velocita_media_ms: 9.0, margine: 1.5, minimo_s: 300 };
  const limite = Math.max(tempo.minimo_s, totale / tempo.velocita_media_ms * tempo.margine);
  const controlli = { carburante: r() < 0.3 ? 'basso' : 'ok', dae: r() < 0.25 ? 'elettrodi-scaduti' : 'ok', barella: 'ok', ossigeno: r() < 0.25 ? 'quasi-vuota' : 'ok' };
  return {
    id: 'emergenza-' + seme, nome: 'Emergenza simulata della Misericordia', mezzo: mezzo.id, partenza: { punto: 'sede-misericordia' }, meteo: { meteo: mt.meteo, ora: mt.ora },
    carico_a_bordo: 0.6, tempo, obiettivi, messaggi, eventi, zone: [], strade_chiuse: r.intero(1, 2), cantieri: 1, doppia_fila: 1,
    azioni_punteggio: azioni, esito: { mezzo_giusto: true }, urgenteConsentito: urgenza[obiettivi[0].id], urgenza, annullata,
    raggiungibile, lunghezza_m: Math.round(totale), tempo_previsto_s: Math.round(limite),
    scheda: { mezzo: mezzo.nome, missioni: mis.map((m) => ({ k: m.k, codice: m.codice, criticita: CODICI[m.codice].criticita, luogo: m.luogo, comune: m.comune, nodo: m.nodo, ps: m.ps, psNome: m.psNome, nome: m.nome, eta: m.eta })), annullata: mA && { codice: mA.codice, luogo: mA.luogo }, controlli },
    seme_servizio: seme
  };
}
