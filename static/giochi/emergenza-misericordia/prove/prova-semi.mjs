// prova-semi.mjs: prova da Node del generatore di servizi. Uso: node prove/prova-semi.mjs [numero_semi=1000] [partite_complete=12]
// 1) ogni turno è risolvibile (percorso con l'ambulanza assegnata per ogni tappa), con tempo largo, codici e urgenza coerenti, solo ospedali con pronto soccorso
// confermato, nessuna parola vietata nei messaggi; 2) nessun turno uguale ai 5 precedenti; 3) mezzi.json identico a quello del Servizio;
// 4) partite intere con pilota automatico, risposte radio giuste, cambio di priorità confermato o ignorato, passi giusti e sbagliati.
import fs from 'fs';
const B = new URL('../../motore-castelli/', import.meta.url).pathname, P = new URL('../', import.meta.url).pathname;
const J = (b, f) => JSON.parse(fs.readFileSync(b + 'dati/' + f + '.json'));
const fondi = (a, b) => (Array.isArray(b) || b === null || typeof b !== 'object' || typeof a !== 'object' || a === null || Array.isArray(a)) ? b : Object.keys(b).reduce((o, k) => { o[k] = k in a ? fondi(a[k], b[k]) : b[k]; return o; }, Object.assign({}, a));
const { costruisciMondo } = await import(B + 'js/mondo.js');
const { Simulazione } = await import(B + 'js/sim.js');
const { generaEmergenza, firma, CODICI } = await import(P + 'js/generatore.js');
const { dopoCreazione, dialogo, salta } = await import(P + 'js/emergenza.js');
const regole = fondi(J(B, 'regole'), J(P, 'regole'));
const dati = { superfici: J(B, 'superfici'), mezzi: fondi(J(B, 'mezzi'), J(P, 'mezzi')), regole, meteo: J(B, 'meteo'), testi: fondi(J(B, 'testi'), J(P, 'testi')) };
dati.mondo = costruisciMondo(J(B, 'mondo'), dati.superfici, regole);
const N = +process.argv[2] || 1000, GIOCATE = process.argv[3] === undefined ? 10 : +process.argv[3];
let ko = 0; const firme = [], codici = {}, mezzi = {}, ps = {}, ore = {}; let annullate = 0;
const falli = (m) => { ko++; console.log('KO', m); };
if (fs.readFileSync(P + 'dati/mezzi.json', 'utf8') !== fs.readFileSync(P + '../servizio-misericordia/dati/mezzi.json', 'utf8')) falli('dati/mezzi.json diverso da quello del Servizio: vanno tenuti identici');
const PSOK = ['ospedale-castelli', 'ospedale-frascati', 'ospedale-velletri'];
for (let i = 0; i < N; i++) {
  const seme = (i * 2654435761 + 12345) >>> 0;
  const m = generaEmergenza(dati, seme);
  const mezzo = dati.mezzi.mezzi.find((x) => x.id === m.mezzo);
  if (!m.raggiungibile) falli('seme ' + seme + ': tappa non raggiungibile con ' + m.mezzo);
  if (mezzo.famiglia !== 'ambulanza') falli('seme ' + seme + ': il mezzo non è un’ambulanza');
  if (m.obiettivi.length !== (m.annullata ? 8 : 7)) falli('seme ' + seme + ': obiettivi ' + m.obiettivi.length);
  if (m.tempo_previsto_s < m.lunghezza_m / 9 * 1.3) falli('seme ' + seme + ': tempo ' + m.tempo_previsto_s + ' s per ' + m.lunghezza_m + ' m');
  for (const x of m.scheda.missioni) {
    if (PSOK.indexOf(x.ps) < 0) falli('seme ' + seme + ': ospedale senza pronto soccorso confermato ' + x.ps);
    if (!CODICI[x.codice]) falli('seme ' + seme + ': codice ' + x.codice);
    if (m.urgenza['posto' + x.k] !== CODICI[x.codice].urgente || m.urgenza['ps' + x.k] !== CODICI[x.codice].urgente) falli('seme ' + seme + ': urgenza non coerente con il codice');
    if (x.eta < 18) falli('seme ' + seme + ': persona minorenne');
    codici[x.codice] = (codici[x.codice] || 0) + 1; ps[x.ps] = (ps[x.ps] || 0) + 1;
  }
  if (m.annullata) { annullate++; if (CODICI[m.scheda.annullata.codice].urgente) falli('seme ' + seme + ': missione annullata con codice urgente'); if (!CODICI[m.scheda.missioni[1].codice].urgente) falli('seme ' + seme + ': la missione che la sostituisce deve essere gialla o rossa'); if (m.urgenza.annullata !== false) falli('seme ' + seme + ': urgenza della missione annullata'); }
  if (m.urgenza.rientro !== false) falli('seme ' + seme + ': rientro con urgenza');
  const testo = JSON.stringify(m.messaggi);
  if (/ARES|118|diagnos|ferit|sangue|morto|incoscien/i.test(testo)) falli('seme ' + seme + ': parole vietate nei messaggi radio');
  for (const k of Object.keys(m.messaggi)) { const c = m.messaggi[k].corpo; if (/\. [a-zàèéìòù]/.test(c)) falli('seme ' + seme + ': messaggio ' + k + ' con minuscola dopo il punto: ' + c); if (!/passo\.$/i.test(c)) falli('seme ' + seme + ': messaggio ' + k + ' non finisce con «passo»'); if (m.messaggi[k].chiamante !== 'Centrale operativa (simulata)') falli('seme ' + seme + ': chiamante non dichiarato simulato'); }
  ore[m.meteo.ora] = (ore[m.meteo.ora] || 0) + 1; mezzi[m.mezzo] = (mezzi[m.mezzo] || 0) + 1;
  const f = firma(m);
  if (firme.slice(-5).indexOf(f) >= 0) falli('seme ' + seme + ': turno uguale a uno dei 5 precedenti');
  firme.push(f);
}
const distinte = new Set(firme).size;
console.log('semi', N, 'KO', ko, 'firme distinte', distinte, '(' + (100 * distinte / N).toFixed(1) + '%)', 'codici', JSON.stringify(codici), 'ospedali', JSON.stringify(ps), 'mezzi', JSON.stringify(mezzi), 'ore', JSON.stringify(ore), 'annullate', annullate);
if (distinte < N * 0.97) falli('varietà troppo bassa: ' + distinte + ' firme distinte su ' + N);
for (const c of Object.keys(CODICI)) if (!codici[c]) falli('codice mai uscito: ' + c);
// testi: ogni errore che il gioco può dare ha la sua spiegazione completa
for (const k of ['sirena_non_dovuta', 'scena_non_sicura', 'guanti_omessi', 'mezzo_non_ripristinato', 'radio_non_ascoltata', 'ossigeno_ignorato', 'dae_ignorato', 'carburante_ignorato', 'ritenuta_mancante', 'persona_non_avvisata', 'consegna_corridoio', 'rosso_senza_urgenza', 'rosso_senza_dispositivi', 'rosso_veloce', 'rosso_occupato', 'rosso_cantiere']) {
  const e = dati.testi.errori[k]; if (!e) { falli('manca il testo dell’errore ' + k); continue; }
  for (const c of ['esito', 'momento', 'diverso', 'perche', 'fonte', 'ricorda']) if (!e[c]) falli('errore ' + k + ': manca ' + c);
  if (!(k in dati.regole.punteggio.pulizia) && !(k in J(B, 'regole').punteggio.pulizia)) falli('errore ' + k + ' senza penalità');
}
for (const k of ['vittoria', 'tempo', 'dae', 'carburante', 'ritenuta']) if (!dati.testi.fine[k]) falli('manca il testo di fine ' + k);

// finta interfaccia: i passi sul posto si scelgono da soli (giusti o sbagliati)
function finta(scelgoGiusto, log) {
  let corrente = null;
  return {
    el: () => ({}), p: () => ({}), annuncia: () => {}, chiudiPannello: () => {},
    bottone: (t, fn) => ({ t, fn }),
    pannello: (tit, corpo, bott) => { corrente = bott; const giusti = bott.filter((b) => b._ok !== false); log.push(tit); const scelto = bott.length === 1 ? bott[0] : (scelgoGiusto ? bott.find((b) => b._ok) : bott.find((b) => b._ok === false)) || bott[0]; scelto.fn(); void giusti; void corrente; }
  };
}
function gioca(seme, scelgoGiusto, modalita, confermo) {
  const m = generaEmergenza(dati, seme);
  dati.missione = m;
  const s = new Simulazione(dati, { seme, modalita: modalita || 'con-aiuto', cinture: true, tempoX: 2 });
  const C = m.scheda.controlli, ctrl = {}; for (const k of Object.keys(C)) ctrl[k] = scelgoGiusto ? (C[k] === 'ok' ? 'va' : 'segnala') : 'va';
  dopoCreazione(s, { controlli: ctrl });
  const log = [], usaUrgenza = { volte: 0 };
  s.su('dialogo', (e) => {
    // le scelte giuste sono quelle con ok: true; la finta interfaccia sceglie in base a ok tramite un bottone marcato
    const ui = { el: () => ({}), p: () => ({}), annuncia: () => {}, chiudiPannello: () => {}, bottone: (t, fn) => ({ t, fn }),
      pannello: (tit, corpo, bott) => { log.push(tit); setImmediateLike(() => scegli(bott)); } };
    let coda = [];
    const setImmediateLike = (f) => coda.push(f);
    const scegli = (bott) => { const b = bott.length === 1 ? bott[0] : (scelgoGiusto ? bott.find((x) => GIUSTE.some((g) => x.t.indexOf(g) === 0)) : bott.find((x) => !GIUSTE.some((g) => x.t.indexOf(g) === 0))) || bott[0]; b.fn(); };
    dialogo(s, e.id, ui, () => s.completaDialogo());
    while (coda.length) coda.shift()();
  });
  s.su('radio', (e) => {
    const msg = e.msg;
    if (e.id === 'ca') { if (confermo) { s.rispondiRadio('ca', 'ricevuto'); const oA = s.obiettivi.find((o) => o.id === 'annullata'); salta(s, oA); } return; }
    s.rispondiRadio(e.id, scelgoGiusto ? msg.attesa : 'ripetere');
  });
  s.su('urgente_abilitato', () => { usaUrgenza.volte++; if (scelgoGiusto) { s.alternaSirena(); s.alternaLampeggiante(); } });
  s.avvia();
  const pilota=()=>{
    const v=s.v,P=s.nav.punti,o=s.obiettivi[s.iObj]; if(!o) return {acc:0,freno:1,sterzo:0};
    let best=1e9,bi=0; for(let i=0;i+1<P.length;i++){const ax=P[i][0],az=P[i][1],bx=P[i+1][0],bz=P[i+1][1];const l2=(bx-ax)**2+(bz-az)**2||1;const t=Math.max(0,Math.min(1,((v.x-ax)*(bx-ax)+(v.z-az)*(bz-az))/l2));const d=Math.hypot(v.x-ax-(bx-ax)*t,v.z-az-(bz-az)*t);if(d<best){best=d;bi=i;}}
    let tx=o.punto.x,tz=o.punto.z,rest=11; if(P.length>1){const ax=P[bi][0],az=P[bi][1],bx=P[bi+1][0],bz=P[bi+1][1];const l2=(bx-ax)**2+(bz-az)**2||1;const t=Math.max(0,Math.min(1,((v.x-ax)*(bx-ax)+(v.z-az)*(bz-az))/l2));rest+=t*Math.sqrt(l2);}
    for(let i=bi;i+1<P.length;i++){const sg=Math.hypot(P[i+1][0]-P[i][0],P[i+1][1]-P[i][1]);const from=i==bi?Math.hypot(v.x-P[i][0],v.z-P[i][1]):0;if(rest<=sg){const t=rest/sg;tx=P[i][0]+(P[i+1][0]-P[i][0])*t;tz=P[i][1]+(P[i+1][1]-P[i][1])*t;break;}rest-=sg;}
    let a=Math.atan2(tx-v.x,tz-v.z)-v.psi; while(a>Math.PI)a-=2*Math.PI; while(a<-Math.PI)a+=2*Math.PI;
    const dd=Math.hypot(v.x-o.punto.x,v.z-o.punto.z);
    let vt=Math.abs(a)>0.6?3:Math.abs(a)>0.25?5.5:9; vt=Math.min(vt,Math.max(0.5,(dd-8)/2.5));
    return {acc:v.vel<vt?1:0,freno:v.vel>vt+1.5?0.6:0,sterzo:-Math.max(-1,Math.min(1,a*2))};
  };
  const pil = pilota;
  let T = 0; const dt = 1 / 30;
  let fermo = 0, retro = 0, ultimo = 0, iUlt = 0, salti = 0;
  let miraMax = 0, ultimaMira = null; const avanti = s.R.navigatore.freccia_avanti_m + s.R.navigatore.ricalcolo_dist_m - 15; // fino a 28 m fuori dal percorso il mezzo non ricalcola: il punto può stare a 30 + 28 m // il punto della freccia non deve mai restare indietro
  while (!s.finita && T < 4000) { if (process.env.TRACCIA && Math.round(T * 30) % 900 === 0) console.log(T | 0, s.v.x | 0, s.v.z | 0, 'v', s.v.vel.toFixed(1), 'dist', s.nav.dist | 0, 'obj', s.iObj, s.tipoSup, s.inCorso ? 'inCorso' : ''); if (s.iObj !== iUlt) { iUlt = s.iObj; ultimo = T; }
    if (T - ultimo > 500 && s.obiettivi[s.iObj]) { const o = s.obiettivi[s.iObj]; s.v.x = o.punto.x; s.v.z = o.punto.z; s.v.vel = 0; ultimo = T; salti++; }
    let c = pil(); fermo = s.v.vel < 0.4 && !s.inCorso ? fermo + dt : 0; if (fermo > 6) { retro = 2.5; fermo = 0; } if (retro > 0) { retro -= dt; c = { acc: -1, freno: 0, sterzo: 0.6 }; } if (s.vicinoObiettivo()) { s.azione(); c.acc = 0; c.freno = 1; } s.passo(dt, c); T += dt; if (s.nav.mira && s.nav.mira !== ultimaMira) { ultimaMira = s.nav.mira; if (s.nav.fuori === 0) miraMax = Math.max(miraMax, Math.hypot(s.nav.mira.x - s.v.x, s.nav.mira.z - s.v.z)); } }
  const errl = s.reg.lista.map((e) => e.tipo);
  if (scelgoGiusto && confermo && errl.indexOf('sirena_non_dovuta') >= 0) falli('seme ' + seme + ': sirena segnata come non dovuta con il codice giusto');
  return { salti, causa: s.risultato && s.risultato.causa, t: T | 0, medaglia: s.risultato && s.risultato.punteggio.medaglia, obiettivi: s.iObj + '/' + s.obiettivi.length, annullata: m.annullata, urgenze: usaUrgenza.volte, errori: Object.entries(errl.reduce((o, e) => (o[e] = (o[e] || 0) + 1, o), {})).map((x) => x.join('x')).join(','), errlista: errl };
}
const GIUSTE = ['Fermare l’ambulanza', 'Indossare', 'Verificare', 'Chiudere le cinghie', 'Dire alla persona', 'Accompagnare', 'Pulire e disinfettare'];
let vinte = 0, conAnnullata = 0;
for (let i = 0; i < GIOCATE; i++) {
  const seme = (i * 40503 + 77) >>> 0, r = gioca(seme, true, 'con-aiuto', true);
  console.log('giusto  seme', seme, JSON.stringify(Object.assign({}, r, { errlista: undefined })));
  if (r.annullata) { conAnnullata++; if (r.errlista.indexOf('radio_non_ascoltata') >= 0) falli('seme ' + seme + ': cambio di priorità confermato ma segnato come non ascoltato'); }
  if (r.errlista.some((e) => ['scena_non_sicura', 'guanti_omessi', 'mezzo_non_ripristinato', 'consegna_corridoio', 'ritenuta_mancante', 'persona_non_avvisata'].indexOf(e) >= 0)) falli('seme ' + seme + ': errore di procedura con i passi giusti: ' + r.errori);
  if (r.causa === 'vittoria') vinte++; else if (r.causa !== 'comfort' && r.causa !== 'tempo') falli('partita ' + seme + ' non conclusa: ' + r.causa);
}
console.log('partite giuste vinte', vinte, 'su', GIOCATE, '(con cambio di priorità:', conAnnullata + ')');
if (GIOCATE && vinte < GIOCATE) falli('troppe partite non vinte dal pilota automatico');
if (GIOCATE) {
  // un turno con la missione annullata: senza confermare il cambio di priorità si arriva sul posto vuoto, l'errore è spiegato e il turno resta fattibile
  let semeA = null; for (let i = 0; i < 200 && semeA === null; i++) { const sx = (i * 7919 + 5) >>> 0; if (generaEmergenza(dati, sx).annullata) semeA = sx; }
  const ra = gioca(semeA, true, 'con-aiuto', false); console.log('cambio non confermato', JSON.stringify(Object.assign({}, ra, { errlista: undefined })));
  if (ra.errlista.indexOf('radio_non_ascoltata') < 0) falli('cambio di priorità ignorato senza errore');
  if (ra.causa !== 'vittoria' && ra.causa !== 'comfort' && ra.causa !== 'tempo') falli('turno con cambio ignorato non concluso: ' + ra.causa);
  const rr = gioca(777, false, 'con-aiuto', true); console.log('passi sbagliati', JSON.stringify(Object.assign({}, rr, { errlista: undefined })));
  for (const e of ['consegna_corridoio', 'scena_non_sicura', 'guanti_omessi', 'carburante_ignorato']) if (rr.errlista.indexOf(e) < 0 && !(e === 'carburante_ignorato' && generaEmergenza(dati, 777).scheda.controlli.carburante === 'ok')) { if (rr.causa === 'dae' || rr.causa === 'carburante' || rr.causa === 'ritenuta') break; falli('errore non registrato: ' + e); }
  if (rr.medaglia && rr.medaglia !== 'nessuna') falli('medaglia data sotto le soglie: ' + rr.medaglia);
}
// sirena e lampeggianti: senza urgenza (bianco, verde) non si accendono, il gioco dice perché e non segna errori; con giallo o rosso si accendono
{
  let sv = null, sg = null; for (let i = 0; i < 300 && (sv === null || sg === null); i++) { const sx = (i * 104729 + 3) >>> 0, mm = generaEmergenza(dati, sx); if (mm.urgenteConsentito) { if (sg === null) sg = sx; } else if (sv === null) sv = sx; }
  for (const [sx, urgente] of [[sv, false], [sg, true]]) for (const modalita of ['libera', 'con-aiuto']) {
    dati.missione = generaEmergenza(dati, sx); const s = new Simulazione(dati, { seme: sx, modalita, cinture: true }); dopoCreazione(s, { controlli: { carburante: 'segnala', dae: 'segnala', ossigeno: 'segnala', barella: 'va' } }); s.avvia();
    let negati = 0; s.su('dispositivo_negato', () => negati++);
    s.alternaSirena(); s.alternaLampeggiante();
    if (!!s.v.sirena !== urgente || !!s.v.lampeggiante !== urgente) falli('dispositivi con urgenza ' + urgente + ' (' + modalita + '): sirena ' + s.v.sirena + ', lampeggianti ' + s.v.lampeggiante);
    if (negati !== (urgente ? 0 : 2)) falli('rifiuti segnalati con urgenza ' + urgente + ': ' + negati);
    if (s.reg.lista.some((e) => e.tipo === 'sirena_non_dovuta')) falli('sirena con urgenza ' + urgente + ': errore segnato');
  }
}
console.log(ko ? 'ESITO: ' + ko + ' problemi' : 'ESITO: tutto a posto');
process.exit(ko ? 1 : 0);
