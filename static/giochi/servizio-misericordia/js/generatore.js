// generatore.js: costruisce, dal seme, un servizio della Misericordia: sempre nuovo, sempre risolvibile. Nessun disegno e nessun DOM:
// si prova da Node con 1000 semi (prove/prova-semi.mjs). La sala radio ASSEGNA il mezzo; chi gioca non lo sceglie.
// Persone: solo nome di battesimo ed età indicativa, nessun dato sanitario. Indirizzi privati: sempre di fantasia, dichiarati tali.
// Strutture sanitarie: solo gli ospedali veri del mondo più strutture generiche DI FANTASIA dichiarate come tali.

import { creaRng } from '../../motore-castelli/js/util.js';
import { scegliMeteo } from '../../motore-castelli/js/scenario.js';

export const NOMI = ['Maria', 'Giuseppe', 'Anna', 'Luigi', 'Rosa', 'Franco', 'Elena', 'Pietro', 'Lucia', 'Mario', 'Carla', 'Antonio', 'Giulia', 'Sergio', 'Paola', 'Bruno', 'Teresa', 'Aldo', 'Nadia', 'Renato'];
export const VIE = ['Via dei Castagni', 'Via delle Ginestre', 'Via del Poggio', 'Vicolo del Forno', 'Via Piana', 'Via dei Lecci', 'Via delle Fontane', 'Largo dell\u2019Olmo', 'Via dei Pini', 'Via della Cerreta', 'Via Collinare', 'Via dei Tigli', 'Via del Mandorlo', 'Via delle Rose', 'Via del Ciliegio'];
const STRUTTURE = {
  dialisi: ['Centro dialisi', 'Reparto di dialisi, accoglienza al piano terra'],
  ambulatorio: ['Ambulatorio specialistico', 'Sportello accettazione, piano terra'],
  farmacia: ['Farmacia', 'Banco della farmacia'],
  diurno: ['Centro diurno', 'Ingresso del centro, dalla persona di turno'],
  riabilitazione: ['Struttura di riabilitazione', 'Accettazione della struttura, piano terra']
};
const ORE = ['07:30', '08:00', '08:30', '09:00', '09:30', '10:00', '11:00', '14:30', '15:00', '16:00'];
const ORE_TRAMONTO = ['16:30', '17:00'];

/** Tipi di servizio: quali mezzi, che persona, da dove a dove. */
export const TIPI = {
  dialisi: { nome: 'Trasporto a un centro dialisi', mezzi: ['berlingo', 'doblo', 'punto'], da: 'casa', a: 'dialisi', second: ['sociale', 'visita'] },
  dimissione: { nome: 'Dimissione da una struttura sanitaria', mezzi: ['ambulanza', 'doblo', 'punto'], da: 'ospedale', a: 'casa', second: ['visita', 'carrozzina'] },
  visita: { nome: 'Accompagnamento a una visita', mezzi: ['punto', 'berlingo', 'doblo'], da: 'casa', a: 'ambulatorio', second: ['sociale', 'dialisi'] },
  sociale: { nome: 'Accompagnamento sociale', mezzi: ['punto', 'berlingo'], da: 'casa', a: 'farmacia', second: ['visita', 'sociale'] },
  carrozzina: { nome: 'Trasporto di una persona in carrozzina', mezzi: ['berlingo', 'doblo'], da: 'casa', a: 'diurno', second: ['visita', 'dialisi'] },
  trasferimento: { nome: 'Trasferimento in barella', mezzi: ['ambulanza'], da: 'ospedale', a: 'riabilitazione', second: ['dimissione'] }
};

function mezziDi(dMezzi) { const m = {}; for (const x of dMezzi.mezzi) m[x.famiglia] = (m[x.famiglia] || []).concat(x); return m; }

/** Nodi del grafo adatti a un indirizzo: raggiungibili dalla sede con l'accesso del mezzo, lontani dalla sede e vicini a un centro abitato. Calcolati una volta per mondo e per classe di accesso. */
export function candidati(M, mezzo) {
  const chiave = JSON.stringify(mezzo.accesso);
  M._cand = M._cand || {};
  if (M._cand[chiave]) return M._cand[chiave];
  const G = M.grafo, sede = M.punti['sede-misericordia'], a = mezzo.accesso, out = [];
  const ammesso = (e) => (e.tipo === 'bianca' ? (e.stretta ? !!a.stretta : !!a.bianca) : e.tipo === 'vicolo' ? !!a.vicolo : !!a.asfalto);
  const gia = new Set([sede.nodo]), coda = [sede.nodo];
  while (coda.length) { const n = coda.pop(); for (const ei of G.adiacenza[n]) { const e = G.archi[ei]; if (!ammesso(e)) continue; const m = e.a === n ? e.b : e.a; if (!gia.has(m)) { gia.add(m); coda.push(m); } } }
  for (const n of gia) {
    const N = G.nodi[n];
    if (G.adiacenza[n].length < 2 || Math.hypot(N.x - sede.x, N.z - sede.z) < 250) continue;
    let best = null, bd = 1e9; for (const c of M.comuni) { const d = Math.hypot(N.x - c.x, N.z - c.z); if (d < bd) { bd = d; best = c; } }
    if (bd > (best.raggio || 600) * 1.2) continue;
    const e = G.archi[G.adiacenza[n][0]];
    out.push({ nodo: n, x: N.x, z: N.z, psi: Math.atan2(e.dx * (e.a === n ? 1 : -1), e.dz * (e.a === n ? 1 : -1)), comune: best.nome || best.id });
  }
  M._cand[chiave] = out;
  return out;
}

/** Il comune si scrive solo se il nome del luogo non lo contiene già (es. «Ospedale San Giuseppe, Marino»). */
function s_non_in(nome, comune) { return nome.indexOf(comune) >= 0 ? '' : comune; }
export const dove = (L) => L.nome.split(' (')[0] + (L.comune ? ', ' + L.comune : '');

export function creaPunto(M, id, c, nome) { M.punti[id] = { id, nome, x: c.x, z: c.z, nodo: c.nodo, psi: c.psi, comune: c.comune }; return M.punti[id]; }
export const indirizzo = (r) => r.scegli(VIE) + ' ' + r.intero(2, 58);

/** Un servizio: da dove, a dove, con chi. */
function costruisciServizio(M, r, tipoId, mezzo, ospedali, idBase, prefisso, partenzaNodo) {
  const T = TIPI[tipoId], C = candidati(M, mezzo);
  const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
  const pose = tipoId === 'trasferimento' || (tipoId === 'dimissione' && mezzo.famiglia === 'ambulanza') ? 'barella'
    : mezzo.pedana && (['carrozzina'].includes(tipoId) || r() < 0.55) ? 'carrozzina' : 'in-piedi';
  // prelievo e consegna
  const luogo = (tipo) => {
    if (tipo === 'ospedale') { const h = r.scegli(ospedali); const c = M.punti[h.id]; const cm = M.comunePiuVicino(c.x, c.z); return { punto: c, nome: h.nome, nodo: c.nodo, fantasia: false, comune: (cm && s_non_in(h.nome, cm.nome || cm.id)) || '', reparto: 'Reparto indicato dalla sala radio (nome di fantasia), dal personale di turno' }; }
    const c = r.scegli(C);
    if (tipo === 'casa') return { c, nome: 'Casa della persona, ' + indirizzo(r) + ' (indirizzo di fantasia)', comune: c.comune, fantasia: true, reparto: 'Portone: con un familiare o accompagnando la persona fino alla porta' };
    const S = STRUTTURE[tipo]; return { c, nome: S[0] + ' di ' + c.comune + ' (struttura di fantasia)', comune: c.comune, fantasia: true, reparto: S[1] };
  };
  let A = luogo(T.da), B, giri = 0;
  do { B = luogo(T.a); giri++; } while (giri < 30 && dist(A.c || A.punto, B.c || B.punto) < 450);
  const mk = (L, id) => L.punto ? L.punto : creaPunto(M, id, L.c, L.nome);
  const pA = mk(A, idBase + '-a'), pB = mk(B, idBase + '-b');
  const nome = NOMI[r.intero(0, NOMI.length - 1)], eta = r.intero(6, 9) * 10 + r.intero(-4, 4), sesso = ['Maria', 'Anna', 'Rosa', 'Elena', 'Lucia', 'Carla', 'Giulia', 'Paola', 'Teresa', 'Nadia'].indexOf(nome) >= 0 ? 'f' : 'm';
  // ostacoli sul posto
  const ostacoli = [];
  if (pose === 'carrozzina' && r() < 0.5) ostacoli.push('scalini');
  if (pose === 'in-piedi' && r() < 0.35) ostacoli.push('portone-lontano');
  if (r() < 0.4) ostacoli.push('doppia-fila');
  if (r() < 0.35) ostacoli.push('persona-non-pronta');
  return { tipoId, T, pose, A, B, pA, pB, nome, eta, sesso, ostacoli, persona: { id: r.intero(0, 60), pose: pose === 'carrozzina' ? 'carrozzina' : 'in-piedi', giacca: r.scegli(['#8a5a6a', '#4f6f8f', '#7d8a5a', '#a07c4a', '#6b6f7a']), alt: sesso === 'f' ? 1.58 : 1.7 } };
}

/** Segno distintivo del caso per non ripetere i recenti: tipo, mezzo, luoghi, meteo, ora, secondo servizio. */
export function firma(m) { return [m.scheda.tipo, m.mezzo, m.scheda.da.nodo, m.scheda.a.nodo, m.scheda.secondo.tipo, m.scheda.secondo.da.nodo, m.scheda.secondo.a.nodo, m.scheda.ora].join('|'); }

export function generaServizio(dati, seme, scelte) {
  const M = dati.mondo, r = creaRng((seme ^ 0x51ed270b) >>> 0), fam = mezziDi(dati.mezzi);
  const ospedali = ['ospedale-castelli', 'ospedale-marino', 'ospedale-frascati', 'ospedale-velletri'].map((id) => ({ id, nome: M.punti[id].nome.replace(/ \(pronto soccorso\)/, '') }));
  const tipoId = r.scegli(Object.keys(TIPI)), T = TIPI[tipoId];
  const famiglia = r.scegli(T.mezzi), mezzo = r.scegli(fam[famiglia]);
  const s1 = costruisciServizio(M, r, tipoId, mezzo, ospedali, 's' + seme + '-1', '1', M.punti['sede-misericordia'].nodo);
  // secondo servizio al rientro: un tipo compatibile con lo stesso mezzo, dal luogo dove si è appena consegnata la persona
  const ammessi = T.second.filter((t) => TIPI[t].mezzi.indexOf(famiglia) >= 0); const tipo2 = ammessi.length ? r.scegli(ammessi) : tipoId;
  const s2 = costruisciServizio(M, r, tipo2, mezzo, ospedali, 's' + seme + '-2', '2');
  // luce della scena coerente con l'ora del servizio: servizi programmati solo di giorno o al tramonto (mai di notte)
  const mt = scegliMeteo(dati.meteo, seme, null), luce = mt.ora === 'tramonto' ? 'tramonto' : 'giorno';
  const ora = luce === 'tramonto' ? r.scegli(ORE_TRAMONTO) : r.scegli(ORE);
  const obiettivi = [], messaggi = {}, eventi = [], azioni = [];
  const fasi = [[s1, 1], [s2, 2]];
  const sede = M.punti['sede-misericordia'];
  const raggioDi = (s) => (s.ostacoli.indexOf('doppia-fila') >= 0 ? 12 : 17);
  for (const [s, k] of fasi) {
    obiettivi.push({ id: 'prelievo' + k, tipo: 'sosta', punto: s.pA.id, raggio: raggioDi(s), azione: 'carico', durata_s: s.ostacoli.indexOf('persona-non-pronta') >= 0 ? 12 : 4, testo_hud: 'Servizio ' + k + ': ' + s.A.nome.split(' (')[0], passeggero_dopo: true, risposta_attesa: 'sul_posto', dialogo: 'prelievo' + k, persona: s.persona });
    obiettivi.push({ id: 'consegna' + k, tipo: 'sosta', punto: s.pB.id, raggio: 17, azione: 'scarico', durata_s: 4, testo_hud: 'Servizio ' + k + ': consegna a ' + s.B.nome.split(' (')[0], passeggero_dopo: false, risposta_attesa: 'sul_posto', dialogo: 'consegna' + k, persona: { id: 7 + k, pose: 'in-piedi', giacca: '#e8eef5', fluo: false, alt: 1.68 } });
    azioni.push('prelievo' + k, 'consegna' + k);
  }
  obiettivi.push({ id: 'rientro', tipo: 'sosta', punto: 'sede-misericordia', raggio: 20, azione: 'rientro', durata_s: 2, testo_hud: 'Rientra alla sede, Piazzale Aldo Moro, Ariccia', risposta_attesa: 'concluso' });
  azioni.push('rientro');
  const fraseOst = (s) => s.ostacoli.map((o) => ({ 'scalini': 'ingresso con scalini', 'portone-lontano': 'portone a circa 80 metri dal punto in cui si ferma il mezzo', 'doppia-fila': 'auto ferma davanti al portone: fermarsi poco prima', 'persona-non-pronta': 'la persona ha bisogno di qualche minuto per prepararsi' }[o])).join('; ') || 'nessun ostacolo segnalato';
  const aggiornamenti = [
    'Il reparto ha spostato l\u2019accoglienza: andate al banco indicato nella scheda. Proseguite, cambio.',
    'Ingresso principale chiuso per lavori: accesso dal lato indicato dai cartelli. Proseguite, cambio.',
    'Orario di accoglienza posticipato di dieci minuti. Nessuna fretta, cambio.'
  ];
  messaggi.m1 = { chiamato: 'Servizio Uno', chiamante: 'Sala radio', corpo: 'servizio programmato, ' + s1.T.nome.toLowerCase() + '. Ritiro: ' + dove(s1.A) + ', alle ' + ora + '. Destinazione: ' + dove(s1.B) + '. Mezzo assegnato: ' + mezzo.nome.replace(/ \(livrea provvisoria\)/, '') + '. Cambio.', attesa: 'ricevuto', chiusura: 'Ricevuto Servizio Uno, buon lavoro, chiudo.' };
  messaggi.m2 = { chiamato: 'Servizio Uno', chiamante: 'Sala radio', corpo: r.scegli(aggiornamenti), attesa: 'ricevuto', chiusura: 'Ricevuto, chiudo.' };
  messaggi.m3 = { chiamato: 'Servizio Uno', chiamante: 'Sala radio', corpo: 'secondo servizio al rientro: ' + s2.T.nome.toLowerCase() + '. Ritiro: ' + dove(s2.A) + '. Destinazione: ' + dove(s2.B) + '. Stesso mezzo. Cambio.', attesa: 'ricevuto', chiusura: 'Ricevuto Servizio Uno, chiudo.' };
  messaggi.m4 = { chiamato: 'Servizio Uno', chiamante: 'Sala radio', corpo: 'servizi conclusi, rientrate alla sede. Cambio.', attesa: 'in_movimento', chiusura: 'Ricevuto, buon rientro, chiudo.' };
  eventi.push({ id: 'e1', quando: { tipo: 'inizio' }, azioni: [{ tipo: 'radio', msg: 'm1' }] });
  eventi.push({ id: 'e2', quando: { tipo: 'obiettivo_completato', id: 'prelievo1' }, azioni: [{ tipo: 'radio', msg: 'm2' }] });
  eventi.push({ id: 'e3', quando: { tipo: 'obiettivo_completato', id: 'consegna1' }, azioni: [{ tipo: 'radio', msg: 'm3' }] });
  eventi.push({ id: 'e4', quando: { tipo: 'obiettivo_completato', id: 'consegna2' }, azioni: [{ tipo: 'radio', msg: 'm4' }] });
  // tempo: stessa formula del motore, per mostrare nella scheda il tempo a disposizione
  const G = M.grafo, ammesso = (e) => (e.tipo === 'bianca' ? (e.stretta ? !!mezzo.accesso.stretta : !!mezzo.accesso.bianca) : e.tipo === 'vicolo' ? !!mezzo.accesso.vicolo : !!mezzo.accesso.asfalto);
  let totale = 0, da = sede.nodo, raggiungibile = true;
  for (const o of obiettivi) { const p = M.punti[o.punto]; const pc = G.percorso([{ nodo: da, costo: 0 }], p.nodo, { ammesso }); if (!pc) { raggiungibile = false; break; } totale += pc.lunghezza; da = p.nodo; }
  const tempo = { velocita_media_ms: 9.0, margine: 1.5, minimo_s: 240 };
  const limite = Math.max(tempo.minimo_s, totale / tempo.velocita_media_ms * tempo.margine);
  // controlli prima di partire: lo stato di ogni voce dipende dal seme
  const controlli = {
    carburante: r() < 0.3 ? 'basso' : 'ok',
    pedana: mezzo.pedana ? (r() < 0.22 ? 'guasta' : 'ok') : null,
    dae: mezzo.dae ? (r() < 0.25 ? 'elettrodi-scaduti' : 'ok') : null,
    barella: mezzo.famiglia === 'ambulanza' ? 'ok' : null
  };
  // attrezzatura che serve davvero in questo caso
  const serve = {};
  for (const [s] of fasi) {
    if (s.ostacoli.indexOf('scalini') >= 0) serve.portantina = true;
    if (s.ostacoli.indexOf('portone-lontano') >= 0) serve.carrozzina = true;
  }
  serve.coperta = mt.meteo === 'neve' || ((mt.meteo === 'nebbia' || mt.meteo === 'pioggia') && luce === 'tramonto');
  const miss = {
    id: 'servizio-' + seme, nome: 'Servizio della Misericordia', mezzo: mezzo.id, partenza: { punto: 'sede-misericordia' }, meteo: { meteo: mt.meteo, ora: luce },
    carico_a_bordo: 0.6, tempo, obiettivi, messaggi, eventi, zone: [], strade_chiuse: r.intero(1, 2), cantieri: 1, doppia_fila: 1,
    azioni_punteggio: azioni, esito: { mezzo_giusto: true }, urgenteConsentito: false, raggiungibile, lunghezza_m: Math.round(totale), tempo_previsto_s: Math.round(limite),
    scheda: {
      tipo: tipoId, ora, mezzo: mezzo.nome, mezzo_famiglia: famiglia, pedana: !!mezzo.pedana,
      da: { nodo: s1.pA.nodo, nome: s1.A.nome, comune: s1.A.comune, fantasia: s1.A.fantasia, reparto: s1.A.reparto },
      a: { nodo: s1.pB.nodo, nome: s1.B.nome, comune: s1.B.comune, fantasia: s1.B.fantasia, reparto: s1.B.reparto },
      persona: { nome: s1.nome, eta: s1.eta, pose: s1.pose, sesso: s1.sesso }, ostacoli_sul_posto: fraseOst(s1), ostacoli: s1.ostacoli,
      secondo: { tipo: tipo2, nome: TIPI[tipo2].nome, da: { nodo: s2.pA.nodo, nome: s2.A.nome, comune: s2.A.comune, reparto: s2.A.reparto }, a: { nodo: s2.pB.nodo, nome: s2.B.nome, comune: s2.B.comune, reparto: s2.B.reparto }, persona: { nome: s2.nome, eta: s2.eta, pose: s2.pose }, ostacoli: s2.ostacoli, ostacoli_sul_posto: fraseOst(s2) },
      controlli, serve, nome_tipo: T.nome
    },
    seme_servizio: seme
  };
  return miss;
}
