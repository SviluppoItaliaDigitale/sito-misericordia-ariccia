// prova-guida.mjs: prova da Node dell'aiuto alla guida (regole.json, sezione «guida»). Uso: node prove/prova-guida.mjs [turni_guidati=1]
// 1) sirena e lampeggianti indipendenti, rifiutati senza urgenza, spenti da soli quando l'urgenza finisce; 2) il traffico fa spazio solo con tutti e due;
// 3) semaforo rosso: passaggio consentito, veloce, occupato, pedoni, senza dispositivi, senza urgenza, lentissimo, cantiere; 4) navigatore: svolta, distanza
// lungo il percorso, ricalcolo, strada chiusa, frase di «Adesso» per ogni stato; 5) senza la sezione «guida» il motore si comporta come prima;
// 6) turni interi guidati da prove/pilota.mjs seguendo solo il navigatore, senza salti di posizione (il traffico cambia con il caso: si provano fino a tre semi).
import fs from 'fs';
const B = new URL('../../motore-castelli/', import.meta.url).pathname, P = new URL('../', import.meta.url).pathname;
const J = (b, f) => JSON.parse(fs.readFileSync(b + 'dati/' + f + '.json'));
const fondi = (a, b) => (Array.isArray(b) || b === null || typeof b !== 'object' || typeof a !== 'object' || a === null || Array.isArray(a)) ? b : Object.keys(b).reduce((o, k) => { o[k] = k in a ? fondi(a[k], b[k]) : b[k]; return o; }, Object.assign({}, a));
const { costruisciMondo } = await import(B + 'js/mondo.js');
const { Simulazione } = await import(B + 'js/sim.js');
const guida = await import(B + 'js/guida.js');
const { generaEmergenza } = await import(P + 'js/generatore.js');
const E = await import(P + 'js/emergenza.js');
const { creaPilota } = await import(P + 'prove/pilota.mjs');

const regole = fondi(J(B, 'regole'), J(P, 'regole')), testi = fondi(J(B, 'testi'), J(P, 'testi'));
const dati = { superfici: J(B, 'superfici'), mezzi: fondi(J(B, 'mezzi'), J(P, 'mezzi')), regole, meteo: J(B, 'meteo'), testi };
const mondo = dati.mondo = costruisciMondo(J(B, 'mondo'), dati.superfici, regole);
const senzaGuida = Object.assign({}, regole); delete senzaGuida.guida;
let ko = 0, ok = 0;
const vero = (c, m) => { if (c) ok++; else { ko++; console.log('KO', m); } };
const uguale = (a, b, m) => vero(a === b, m + ': atteso ' + b + ', trovato ' + a);

// un turno che comincia con un codice urgente e uno che comincia senza
let semeU = null, semeN = null;
for (let i = 0; semeU === null || semeN === null; i++) { const s = (i * 104729 + 3) >>> 0; if (generaEmergenza(dati, s).urgenteConsentito) { if (semeU === null) semeU = s; } else if (semeN === null) semeN = s; }
function crea(seme, R) {
  const d = Object.assign({}, dati, { regole: R || regole }); d.missione = generaEmergenza(dati, seme);
  const s = new Simulazione(d, { seme, modalita: 'con-aiuto', cinture: true });
  E.dopoCreazione(s, { controlli: { carburante: 'segnala', dae: 'segnala', ossigeno: 'segnala', barella: 'va' } });
  s.visti = []; for (const n of ['rosso', 'semaforo_rosso', 'emergenza_senza_rallentare', 'linea_rosso', 'dispositivo_negato', 'dispositivi_spenti', 'urgente_abilitato', 'ricalcolo']) s.su(n, (e) => s.visti.push([n, e]));
  s.avvia(); return s;
}
const quanti = (s, n) => s.visti.filter((x) => x[0] === n).length, errori = (s, n) => s.reg.lista.filter((e) => e.tipo === n).length;
const DT = 1 / 30;
/** Mette il mezzo sulla strada, rivolto verso (dx, dz), e toglie il traffico. */
function metti(s, x, z, dx, dz, vel) { Object.assign(s.v, { x, z, psi: Math.atan2(dx, dz), vel }); s.traffico.agenti = []; s.traffico.pedoni = []; }

// ---- 1) sirena e lampeggianti
{
  const s = crea(semeU);
  s.alternaSirena(); vero(s.v.sirena && !s.v.lampeggiante && !s.emergenza(), 'solo sirena: i lampeggianti restano spenti e non c’è deroga');
  s.alternaSirena(); s.alternaLampeggiante(); vero(!s.v.sirena && s.v.lampeggiante && !s.emergenza(), 'solo lampeggianti: la sirena resta spenta e non c’è deroga');
  s.alternaSirena(); vero(s.emergenza(), 'con tutti e due accesi e la missione urgente vale la modalità emergenza');
  while (s.iObj < s.obiettivi.length && s.miss.urgenza[s.obiettivi[s.iObj].id]) E.salta(s, s.obiettivi[s.iObj]);
  vero(!s.v.sirena && !s.v.lampeggiante && !s.urgenteConsentito, 'finita l’urgenza i dispositivi si spengono da soli');
  uguale(quanti(s, 'dispositivi_spenti'), 1, 'avvisi di spegnimento automatico');
  const n = crea(semeN); n.alternaSirena(); n.alternaLampeggiante();
  vero(!n.v.sirena && !n.v.lampeggiante, 'senza urgenza non si accendono'); uguale(quanti(n, 'dispositivo_negato'), 2, 'rifiuti con il motivo');
  uguale(errori(n, 'sirena_non_dovuta'), 0, 'il rifiuto non è un errore'); vero(/codice (bianco|verde)/.test(E.perche_spenti(n)), 'il motivo nomina il codice della missione');
  while (n.iObj < n.obiettivi.length - 1) E.salta(n, n.obiettivi[n.iObj]);
  n.alternaSirena(); vero(!n.v.sirena && E.perche_spenti(n) === testi.guida.negato_rientro, 'al rientro restano spenti, con il motivo giusto');
}

// ---- 2) il traffico fa spazio solo con tutti e due
const segnale = mondo.segnali.find((s) => s.ctr), nodo = mondo.grafo.nodi[segnale.ctr.nodo];
function cedono(sirena, lampeggiante) {
  const s = crea(semeU); s.v.sirena = sirena; s.v.lampeggiante = lampeggiante;
  // un arco lungo: il giocatore dietro, un automobilista davanti nello stesso verso
  const e = mondo.grafo.archi.find((a) => a.len > 120 && a.tipo === 'asfalto'), A = mondo.grafo.nodi[e.a];
  metti(s, A.x + e.dx * 30, A.z + e.dz * 30, e.dx, e.dz, 6);
  let cede = false, attento = null;
  for (let i = 0; i < 2000 && !attento; i++) { s.traffico.passo(DT); attento = s.traffico.agenti.find((a) => !a.statico && !a.fermo && !a.sirena && !s.traffico._distratto(a)); }
  s.traffico.agenti = [attento]; Object.assign(attento, { arco: e.id, verso: 1, da: e.a, a: e.b, prox: null, t: 50, vel: 6 }); s.traffico._posiziona(attento, 1);
  for (let i = 0; i < 20; i++) { s.traffico.agenti = s.traffico.agenti.filter((a) => a === attento); s.traffico.passo(DT); cede = cede || attento.cedere; }
  return cede;
}
vero(cedono(true, true), 'con sirena e lampeggianti l’auto davanti fa spazio');
vero(!cedono(true, false), 'con la sola sirena nessuno fa spazio'); vero(!cedono(false, true), 'con i soli lampeggianti nessuno fa spazio'); vero(!cedono(false, false), 'senza dispositivi nessuno fa spazio');

/** Al semaforo arriva un'auto con il verde mentre il giocatore si avvicina di traverso: si ferma? */
function traversoCede(acceso) {
  const s = crea(semeU), arr = mondo.segnali.find((x) => x.ctr === segnale.ctr && Math.abs(x.dx * segnale.dx + x.dz * segnale.dz) < 0.5);
  s.v.sirena = s.v.lampeggiante = acceso; metti(s, segnale.x - segnale.dx * 14, segnale.z - segnale.dz * 14, segnale.dx, segnale.dz, 3); s.traffico.statoSegnale = (x) => x === arr ? 'verde' : 'rosso';
  const e = mondo.grafo.archi[arr.arco]; let auto = null; for (let i = 0; i < 2000 && !auto; i++) { s.traffico.passo(DT); auto = s.traffico.agenti.find((a) => !a.statico && !a.fermo && !a.sirena && !s.traffico._distratto(a)); }
  const avanti = e.dx * arr.dx + e.dz * arr.dz > 0, tA = avanti ? arr.t : e.len - arr.t;
  Object.assign(auto, { arco: e.id, verso: avanti ? 1 : -1, da: avanti ? e.a : e.b, a: avanti ? e.b : e.a, prox: null, t: Math.max(0, tA - 18), vel: 5 }); s.traffico._scegliProssimo(auto); s.traffico._posiziona(auto, 1);
  for (let t = 0; t < 8; t += DT) { s.traffico.agenti = [auto]; s.traffico.pedoni = []; s.traffico.passo(DT); if (auto.arco !== e.id) return false; }
  return auto.vel < 0.5;
}
vero(traversoCede(true), 'con sirena e lampeggianti chi arriva di traverso con il verde lascia libero l’incrocio'); vero(!traversoCede(false), 'senza dispositivi chi ha il verde passa');

// ---- 3) semaforo rosso
/** Passa sulla linea del segnale a velocità costante e restituisce l'esito. */
function passa(o) {
  const s = crea(o.urgente === false ? semeN : semeU, o.regole), sg = o.segnale || segnale;
  if (o.cantiere) { s.traffico.segnaliDin = [sg]; }
  s.v.sirena = o.sirena !== false; s.v.lampeggiante = o.luci !== false;
  s.traffico.statoSegnale = (x) => x === sg ? (o.stato || 'rosso') : 'verde';
  metti(s, sg.x - sg.dx * 9, sg.z - sg.dz * 9, sg.dx, sg.dz, o.vel);
  for (let t = 0; t < 16 / o.vel; t += DT) {
    s.traffico.agenti = o.auto ? [o.auto] : []; s.traffico.pedoni = o.pedone ? [o.pedone] : [];
    s.v.vel = o.vel; s.v.psi = Math.atan2(sg.dx, sg.dz); s.v.x += sg.dx * o.vel * DT; s.v.z += sg.dz * o.vel * DT; s.traffico.controllaSemafori();
  }
  return s;
}
const esito = (s) => s.visti.filter((x) => x[0] === 'rosso').map((x) => x[1].esito).join();
const caso = (nome, o, atteso) => { const s = passa(o); uguale(esito(s), atteso, nome); uguale(errori(s, atteso), atteso && atteso !== 'rosso_consentito' ? 1 : 0, nome + ', errori nel riepilogo'); uguale(errori(s, 'semaforo_rosso'), 0, nome + ', vecchio errore generico'); };
const V = regole.emergenza.vel_incrocio_ms, traverso = { x: nodo.x - segnale.dz * 6, z: nodo.z + segnale.dx * 6, dx: segnale.dz, dz: -segnale.dx, vel: 8, psi: 0 };
caso('rosso piano, urgente, dispositivi accesi', { vel: V - 0.5 }, 'rosso_consentito');
caso('rosso a passo d’uomo (sotto 1,5 m/s) in regola', { vel: 0.8 }, 'rosso_consentito');
caso('rosso troppo veloce', { vel: V + 2 }, 'rosso_veloce');
caso('rosso con un’auto di traverso', { vel: 3, auto: traverso }, 'rosso_occupato');
caso('rosso con un pedone che attraversa', { vel: 3, pedone: { stato: 'attraversa', x: nodo.x, z: nodo.z + 2, zebra: { x: nodo.x, z: nodo.z } } }, 'rosso_occupato');
caso('rosso con la sola sirena', { vel: 3, luci: false }, 'rosso_senza_dispositivi');
caso('rosso con i soli lampeggianti', { vel: 3, sirena: false }, 'rosso_senza_dispositivi');
caso('rosso senza dispositivi a passo d’uomo (sotto 1,5 m/s)', { vel: 0.8, sirena: false, luci: false }, 'rosso_senza_dispositivi');
caso('rosso senza urgenza', { vel: 3, urgente: false, sirena: false, luci: false }, 'rosso_senza_urgenza');
caso('verde', { vel: 8 , stato: 'verde' }, '');
caso('giallo', { vel: 8, stato: 'giallo' }, '');
const cantiere = { tipo: 'cantiere', x: segnale.x, z: segnale.z, dx: segnale.dx, dz: segnale.dz };
caso('rosso di cantiere, piano e con i dispositivi', { vel: 2, cantiere: true, segnale: cantiere }, 'rosso_cantiere');
for (const k of ['rosso_consentito', 'rosso_veloce', 'rosso_occupato', 'rosso_senza_dispositivi', 'rosso_senza_urgenza', 'rosso_cantiere']) {
  const t = testi.guida.rosso[k] || ''; vero(t.indexOf(k === 'rosso_consentito' ? 'Passaggio consentito' : k === 'rosso_veloce' ? 'Passaggio troppo veloce' : 'Passaggio vietato') === 0, 'le parole distinguono l’esito ' + k);
}
vero(!/passa(re)? col rosso/i.test(JSON.stringify(testi)), 'nessun testo dice in generale di passare col rosso');

// ---- 4) navigatore
{
  // distanza lungo il percorso, mai in linea d'aria; destra e sinistra controllate con la geometria della strada
  let girate = 0;
  for (let i = 0; i < 60; i++) {
    const s = crea((i * 40503 + 77) >>> 0), N = s.nav, o = s.obiettivi[s.iObj];
    let L = 0; for (let k = 0; k + 1 < N.punti.length; k++) L += Math.hypot(N.punti[k + 1][0] - N.punti[k][0], N.punti[k + 1][1] - N.punti[k][1]);
    vero(Math.abs(N.dist - L) < 2, 'distanza lungo il percorso: ' + N.dist + ' contro ' + L); vero(N.dist >= Math.hypot(s.v.x - o.punto.x, s.v.z - o.punto.z) - o.raggio - 15, 'la distanza non è più corta della linea d’aria');
    vero(N.nodi.length === N.punti.length, 'un nodo per ogni punto del percorso');
    const t = guida.prossimaSvolta(s); if (t.verso !== 'destra' && t.verso !== 'sinistra') continue;
    let d = 0, k = 0; while (k + 2 < N.punti.length && d + Math.hypot(N.punti[k + 1][0] - N.punti[k][0], N.punti[k + 1][1] - N.punti[k][1]) < t.dist - 0.5) { d += Math.hypot(N.punti[k + 1][0] - N.punti[k][0], N.punti[k + 1][1] - N.punti[k][1]); k++; }
    const a = N.punti[k], b = N.punti[k + 1], c = N.punti[k + 2], croce = (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]);
    if (Math.hypot(c[0] - b[0], c[1] - b[1]) < 12 || Math.hypot(b[0] - a[0], b[1] - a[1]) < 12) continue;
    girate++; uguale(t.verso, croce > 0 ? 'destra' : 'sinistra', 'verso della svolta (x est, z sud), seme ' + s.seme);   // con z verso sud il prodotto positivo è una svolta a destra
  }
  vero(girate > 15, 'svolte controllate: ' + girate);
  // fuori percorso: nuovo percorso dalla posizione attuale
  const s = crea(semeU); const e = mondo.grafo.archi.filter((a) => a.tipo === 'asfalto' && a.len > 80).map((a) => { const A = mondo.grafo.nodi[a.a]; return { a, x: A.x + a.dx * 40, z: A.z + a.dz * 40 }; }).find((q) => s.nav.punti.every((p) => Math.hypot(p[0] - q.x, p[1] - q.z) > 250));
  metti(s, e.x, e.z, e.a.dx, e.a.dz, 0); for (let i = 0; i < 90; i++) { s.traffico.agenti = []; s.passo(DT, { acc: 0, freno: 1, sterzo: 0 }); }
  uguale(quanti(s, 'ricalcolo'), 1, 'ricalcoli dopo l’uscita dal percorso'); vero(Math.hypot(s.nav.punti[0][0] - s.v.x, s.nav.punti[0][1] - s.v.z) < 20, 'il percorso nuovo parte da dove si trova il mezzo');
  // strada chiusa: il percorso la evita
  const k = s.nav.nodi.findIndex((n, i) => i > 1 && s.nav.nodi[i + 1] !== undefined), n1 = s.nav.nodi[k], n2 = s.nav.nodi[k + 1], arco = mondo.grafo.archi.find((a) => (a.a === n1 && a.b === n2) || (a.a === n2 && a.b === n1));
  arco.chiuso = true; s._navCalcola(); vero(!s.nav.nodi.some((n, i) => (n === n1 && s.nav.nodi[i + 1] === n2) || (n === n2 && s.nav.nodi[i + 1] === n1)), 'il percorso evita la strada chiusa'); arco.chiuso = false;
}
{
  // «Adesso»: una frase per ogni stato
  const s = crea(semeU), o = s.obiettivi[0], dice = (attesa, m) => { const a = guida.adesso(s); uguale(a.chiave, attesa, m); };
  for (const r of s.radio.ricevuti.slice()) s.rispondiRadio(r, s.miss.messaggi[r].attesa);
  metti(s, o.punto.x, o.punto.z, 1, 0, 6); dice('fermati', 'nel punto giusto ma in movimento'); s.v.vel = 0; dice('azione', 'fermo nel punto giusto');
  const P0 = s.nav.punti, q = P0[P0.length - 2], u = P0[P0.length - 1], l = Math.hypot(u[0] - q[0], u[1] - q[1]), dx = (u[0] - q[0]) / l, dz = (u[1] - q[1]) / l;
  metti(s, u[0] - dx * (o.raggio + 8), u[1] - dz * (o.raggio + 8), dx, dz, 12); dice('rallenta', 'vicino e veloce'); s.v.vel = 3; dice('avvicinati', 'vicino e piano');
  metti(s, segnale.x - segnale.dx * 15, segnale.z - segnale.dz * 15, segnale.dx, segnale.dz, 8); s.traffico.statoSegnale = (x) => x === segnale ? 'rosso' : 'verde'; guida.aggiornaBracci(s);
  dice('rosso_dispositivi', 'rosso con i dispositivi spenti'); s.v.sirena = s.v.lampeggiante = true; dice('rosso_rallenta', 'rosso, veloce'); s.v.vel = 2; dice('rosso_piano', 'rosso, piano e libero');
  s.traffico.agenti = [traverso]; dice('rosso_occupato', 'rosso con incrocio occupato'); s.urgenteConsentito = false; dice('rosso_fermati', 'rosso senza urgenza');
  const sorgente = fs.readFileSync(B + 'js/guida.js', 'utf8'), corpo = sorgente.slice(sorgente.indexOf('export function adesso'), sorgente.indexOf('export function cameraLibera'));
  for (const m of corpo.matchAll(/'(fine|scegli|in_corso|azione|fermati|pedoni|rosso_\w+|giallo|rallenta|avvicinati|radio|inversione|fuori_percorso|torna_strada|accendi|segui\w*)'/g)) vero(!!testi.guida.adesso[m[1]], 'frase di «Adesso» mancante: ' + m[1]);
}

// ---- 5) senza la sezione «guida» il motore si comporta come prima
{
  const veloce = passa({ vel: 6, regole: senzaGuida }); uguale(quanti(veloce, 'semaforo_rosso'), 1, 'senza guida: evento di prima'); uguale(quanti(veloce, 'rosso') + quanti(veloce, 'linea_rosso'), 0, 'senza guida: nessun evento nuovo'); uguale(quanti(veloce, 'emergenza_senza_rallentare'), 1, 'senza guida: in emergenza veloce');
  const via = passa({ vel: 3, sirena: false, regole: senzaGuida }); uguale(errori(via, 'semaforo_rosso'), 1, 'senza guida: errore di prima');
  uguale(quanti(passa({ vel: 1, sirena: false, regole: senzaGuida }), 'semaforo_rosso'), 0, 'senza guida: soglia di prima (1,5 m/s)');
  const s = crea(semeN, senzaGuida); s.regoleModalita = Object.assign({}, s.regoleModalita, { sirena: true }); s.alternaSirena(); vero(s.v.sirena && quanti(s, 'dispositivo_negato') === 0 && errori(s, 'sirena_non_dovuta') === 1, 'senza guida: la sirena si accende e l’errore si segna come prima');
  vero(s.nav.nodi[0] >= 0 && quanti(s, 'ricalcolo') === 0, 'senza guida: percorso calcolato come prima');
  vero(!('guida' in J(B, 'regole')), 'le regole comuni non hanno la sezione «guida»');
  const S = P + '../servizio-misericordia/dati/regole.json'; if (fs.existsSync(S)) vero(!('guida' in JSON.parse(fs.readFileSync(S))), 'il Servizio non ha la sezione «guida»');
}

// ---- 6) turni interi guidati seguendo solo il navigatore
// ogni semaforo della mappa vale per chi arriva dal suo braccio, al centro e nella propria corsia (1,7 m), anche dove i bracci distano 14 gradi
for (const lato of [0, 1.7, -1.7]) for (const q of mondo.segnali) {
  if (!q.ctr) continue;
  const arrivo = { mondo, traffico: {}, v: { psi: Math.atan2(q.dx, q.dz) } };
  for (let d = 45; d >= -0.2; d -= 0.2) { arrivo.v.x = q.x - q.dx * d - q.dz * lato; arrivo.v.z = q.z - q.dz * d + q.dx * lato; guida.aggiornaBracci(arrivo); }
  vero(guida.segnaleMio(arrivo, q), 'semaforo ignorato arrivando dal suo braccio: incrocio ' + q.ctr.id + ', strada ' + q.arco + ', a ' + lato + ' m dal centro');
}
// incrocio ingombro: conta la carrozzeria, non la velocità né il verso. Su tutti i semafori della mappa
for (const q of mondo.segnali) {
  if (!q.ctr) continue;
  const c = mondo.grafo.nodi[q.ctr.nodo], linea = (c.x - q.x) * q.dx + (c.z - q.z) * q.dz, dove = ' (incrocio ' + q.ctr.id + ', strada ' + q.arco + ')';
  const auto = (d, vel, verso) => ({ x: c.x - q.dx * d, z: c.z - q.dz * d, dx: q.dx * (verso || 1), dz: q.dz * (verso || 1), vel, fermo: !vel, lung: 4.2, larg: 1.75 });
  const libero = (agenti, pedoni) => guida.incrocioLibero({ mondo, R: regole, traffico: { agenti, pedoni: pedoni || [] } }, q);
  vero(libero([]), 'incrocio vuoto: libero' + dove);
  for (const [vel, come] of [[0, 'fermo'], [0.4, 'lento'], [2, 'nello stesso verso'], [8, 'veloce']]) vero(!libero([auto(0, vel)]), 'veicolo ' + come + ' al centro: occupato' + dove);
  vero(!libero([auto(0, 0, -1)]), 'veicolo fermo al centro in senso opposto: occupato' + dove);
  for (const oltre of [0.7, 1.5, 3]) vero(!libero([auto(linea + 2.1 - oltre, 0)]), 'muso ' + oltre + ' m oltre la linea: occupato' + dove);
  for (const prima of [0, 0.5, 3]) vero(libero([auto(linea + 2.1 + prima, 0)]), 'muso ' + prima + ' m prima della linea: libero' + dove);
  vero(!libero([], [{ stato: 'attraversa', x: c.x, z: c.z }]), 'persona che attraversa: occupato' + dove);
}
const SERVE = process.argv[2] === undefined ? 1 : Math.min(3, +process.argv[2]); let arrivati = 0;
for (const seme of [5, 121586, 777]) {
  if (arrivati >= SERVE) break;
  const s = crea(seme), pilota = creaPilota(s); let t = 0;
  for (const r of s.radio.ricevuti.slice()) s.rispondiRadio(r, s.miss.messaggi[r].attesa);
  s.su('dialogo', () => s.completaDialogo());
  s.su('radio', (e) => { s.rispondiRadio(e.id, e.msg.attesa); if (e.id === 'ca') E.salta(s, s.obiettivi.find((o) => o.id === 'annullata')); });
  while (!s.finita && t < 6000) { const c = pilota(DT); if (s.vicinoObiettivo()) s.azione(); s.passo(DT, c); t += DT; }
  console.log('turno guidato, seme', seme, s.risultato && s.risultato.causa, Math.round(t) + ' s, tappe ' + s.iObj + '/' + s.obiettivi.length);
  if (s.risultato && s.risultato.causa === 'vittoria') arrivati++;
}
vero(arrivati >= SERVE, 'turni arrivati alla fine seguendo il navigatore: ' + arrivati + ' su ' + SERVE);
console.log(ok + ' verifiche a posto');
console.log(ko ? 'ESITO: ' + ko + ' problemi' : 'ESITO: tutto a posto');
process.exit(ko ? 1 : 0);
