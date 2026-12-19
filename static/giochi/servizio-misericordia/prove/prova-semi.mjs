// prova-semi.mjs: prova da Node del generatore di servizi. Uso: node prove/prova-semi.mjs [numero_semi=1000] [partite_complete=12]
// 1) per ogni seme genera un servizio e verifica che sia risolvibile (percorso con il mezzo assegnato per ogni tappa, rientro compreso,
//    tempo a disposizione abbastanza largo per chi guida con attenzione), 2) che nessun servizio sia uguale a uno dei 5 precedenti,
// 3) gioca per intero alcuni servizi con un pilota automatico semplice (che urta e sbaglia strada: se resta bloccato più di 500 secondi viene portato sull'obiettivo, e i salti sono contati) e fa scegliere sempre i passi giusti (deve vincere), poi con i passi sbagliati.
import fs from 'fs';
const B = new URL('../../motore-castelli/', import.meta.url).pathname, P = new URL('../', import.meta.url).pathname;
const J = (b, f) => JSON.parse(fs.readFileSync(b + 'dati/' + f + '.json'));
const fondi = (a, b) => (Array.isArray(b) || b === null || typeof b !== 'object' || typeof a !== 'object' || a === null || Array.isArray(a)) ? b : Object.keys(b).reduce((o, k) => { o[k] = k in a ? fondi(a[k], b[k]) : b[k]; return o; }, Object.assign({}, a));
const { costruisciMondo } = await import(B + 'js/mondo.js');
const { Simulazione } = await import(B + 'js/sim.js');
const { generaServizio, firma } = await import(P + 'js/generatore.js');
const regole = fondi(J(B, 'regole'), J(P, 'regole'));
const dati = { superfici: J(B, 'superfici'), mezzi: fondi(J(B, 'mezzi'), J(P, 'mezzi')), regole, meteo: J(B, 'meteo'), testi: fondi(J(B, 'testi'), J(P, 'testi')) };
dati.mondo = costruisciMondo(J(B, 'mondo'), dati.superfici, regole);
const N = +process.argv[2] || 1000, GIOCATE = process.argv[3] === undefined ? 12 : +process.argv[3];
let ko = 0; const firme = [], tipi = {}, mezzi = {}, comuni = new Set(), meteo = {};
const falli = (m) => { ko++; console.log('KO', m); };
for (let i = 0; i < N; i++) {
  const seme = (i * 2654435761 + 12345) >>> 0;
  const m = generaServizio(dati, seme, {});
  const mezzo = dati.mezzi.mezzi.find((x) => x.id === m.mezzo);
  if (!m.raggiungibile) falli('seme ' + seme + ': tappa non raggiungibile con ' + m.mezzo);
  if (m.obiettivi.length !== 5) falli('seme ' + seme + ': obiettivi ' + m.obiettivi.length);
  // il mezzo assegnato è adatto: pedana per la carrozzina, ambulanza per la barella, mai la Punto con la carrozzina
  const pose = m.scheda.persona.pose;
  if (pose === 'carrozzina' && !mezzo.pedana) falli('seme ' + seme + ': carrozzina su mezzo senza pedana');
  if (pose === 'barella' && mezzo.famiglia !== 'ambulanza') falli('seme ' + seme + ': barella su mezzo che non è ambulanza');
  if (m.scheda.secondo.persona.pose === 'carrozzina' && !mezzo.pedana) falli('seme ' + seme + ': secondo servizio, carrozzina senza pedana');
  if (m.scheda.secondo.persona.pose === 'barella' && mezzo.famiglia !== 'ambulanza') falli('seme ' + seme + ': secondo servizio, barella senza ambulanza');
  if (m.urgenteConsentito !== false) falli('seme ' + seme + ': urgenteConsentito deve essere false');
  // tempo: chi guida con attenzione a 9 m/s medi ha almeno il 30% di margine (parere dello psicologo: 25-30%)
  if (m.tempo_previsto_s < m.lunghezza_m / 9 * 1.3) falli('seme ' + seme + ': tempo ' + m.tempo_previsto_s + ' s per ' + m.lunghezza_m + ' m');
  // nessun uso di nomi vietati nei testi della sala radio
  const testo = JSON.stringify(m.messaggi);
  if (/118|codice (rosso|giallo|verde)|chiudo\.? ?passo|cambio\b|sirena/i.test(testo.replace(/chiudo\./g, ''))) falli('seme ' + seme + ': parole vietate nei messaggi radio');
  for (const k of Object.keys(m.messaggi)) { const c = m.messaggi[k].corpo; if (!/passo\.$/i.test(c)) falli('seme ' + seme + ': messaggio ' + k + ' non finisce con «passo»'); }
  if (m.meteo.ora === 'notte') falli('seme ' + seme + ': servizio programmato di notte');
  const hh = +m.scheda.ora.slice(0, 2); if ((m.meteo.ora === 'tramonto') !== (hh >= 16 && m.scheda.ora >= '16:30')) falli('seme ' + seme + ': ora ' + m.scheda.ora + ' non coerente con la luce ' + m.meteo.ora);
  meteo[m.meteo.meteo + '/' + m.meteo.ora] = (meteo[m.meteo.meteo + '/' + m.meteo.ora] || 0) + 1;
  const f = firma(m);
  if (firme.slice(-5).indexOf(f) >= 0) falli('seme ' + seme + ': servizio uguale a uno dei 5 precedenti');
  firme.push(f);
  tipi[m.scheda.tipo] = (tipi[m.scheda.tipo] || 0) + 1; mezzi[m.mezzo] = (mezzi[m.mezzo] || 0) + 1; comuni.add(m.scheda.da.comune || 'ospedale'); comuni.add(m.scheda.a.comune || 'ospedale');
}
const distinte = new Set(firme).size;
console.log('semi', N, 'KO', ko, 'firme distinte', distinte, '(' + (100 * distinte / N).toFixed(1) + '%)', 'tipi', JSON.stringify(tipi), 'mezzi', JSON.stringify(mezzi), 'comuni', comuni.size, 'meteo', JSON.stringify(meteo));
if (distinte < N * 0.97) falli('varietà troppo bassa: ' + distinte + ' firme distinte su ' + N);

// partite complete con pilota automatico
function gioca(seme, scelgoGiusto, modalita) {
  const m = generaServizio(dati, seme, {});
  dati.missione = m;
  const s = new Simulazione(dati, { seme, modalita: modalita || 'con-aiuto', cinture: true, tempoX: 2 });
  s.su('dialogo', () => { if (!scelgoGiusto) { s.errore('consegna_corridoio'); s.flag.ritenuta_mancante = true; } s.completaDialogo(); });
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
  if (miraMax > avanti + 15) falli('seme ' + seme + ': la freccia del navigatore punta ' + Math.round(miraMax) + ' m lontano (atteso al massimo ' + (avanti + 15) + ')');
  return { salti, causa: s.risultato && s.risultato.causa, t: T | 0, medaglia: s.risultato && s.risultato.punteggio.medaglia, obiettivi: s.iObj, errori: Object.entries(s.reg.lista.reduce((o, e) => (o[e.tipo] = (o[e.tipo] || 0) + 1, o), {})).map((x) => x.join('x')).join(',') , errlista: s.reg.lista.map((e) => e.tipo) };
}
let vinte = 0;
for (let i = 0; i < GIOCATE; i++) {
  const seme = (i * 40503 + 77) >>> 0, r = gioca(seme, true);
  console.log('giusto  seme', seme, JSON.stringify(r));
  if (r.causa === 'vittoria') vinte++; else if (r.causa !== 'comfort' && r.causa !== 'tempo') falli('partita ' + seme + ' non conclusa: ' + r.causa);
}
console.log('partite giuste vinte', vinte, 'su', GIOCATE);
if (GIOCATE && vinte < GIOCATE) falli('troppe partite non vinte dal pilota automatico');
const rr = GIOCATE ? gioca(777, false) : null; if (rr) { console.log('passi sbagliati', JSON.stringify(rr)); if (rr.errlista.indexOf('consegna_corridoio') < 0) falli('gli errori non sono registrati'); }
if (rr && rr.medaglia !== 'nessuna') falli('medaglia data sotto le soglie: ' + rr.medaglia);
const rl = GIOCATE ? gioca(777, true, 'libera') : null; if (rl) { console.log('senza aiuto', rl.causa, 'urti forti', rl.errlista.filter((e) => e === 'urto_forte').length); if (rl.causa === 'vittoria' && rl.errlista.filter((e) => e === 'urto_forte').length >= 3) falli('tre urti forti senza servizio interrotto'); }
console.log(ko ? 'ESITO: ' + ko + ' problemi' : 'ESITO: tutto a posto');
process.exit(ko ? 1 : 0);
