// prova-cruscotto.mjs: prova da Node del cruscotto facoltativo (js/cruscotto.js) in tutte le modalità vicine che hanno la sezione «cruscotto».
// Uso: node prove/prova-cruscotto.mjs. Controlla: dati e testi completi, un volante per ogni mezzo, fondo scala oltre la velocità massima,
// verso del volante con la fisica vera (avanti e in retromarcia), tasto e gamepad liberi, e che il motore da solo resti senza cruscotto.
import fs from 'fs';
const B = new URL('../', import.meta.url).pathname, G = new URL('../../', import.meta.url).pathname;
const J = (b, f) => fs.existsSync(b + 'dati/' + f + '.json') ? JSON.parse(fs.readFileSync(b + 'dati/' + f + '.json')) : {};
const oggetto = (a) => a !== null && typeof a === 'object' && !Array.isArray(a);
const fondi = (a, b) => !oggetto(a) || !oggetto(b) ? b : Object.keys(b).reduce((o, k) => { o[k] = k in a ? fondi(a[k], b[k]) : b[k]; return o; }, Object.assign({}, a));
const { datiCruscotto, fondoScala, giroVolante } = await import(B + 'js/cruscotto.js');
const { risolviMezzo } = await import(B + 'js/sim.js');
const { creaVeicolo, passoVeicolo } = await import(B + 'js/fisica.js');
let ko = 0, ok = 0; const vero = (c, m) => { if (c) ok++; else { ko++; console.log('KO', m); } };

vero(!('cruscotto' in J(B, 'regole')), 'il regole.json comune non accende il cruscotto');
const modi = fs.readdirSync(G).filter((n) => fs.existsSync(G + n + '/dati/regole.json') && n !== 'motore-castelli' && J(G + n + '/', 'regole').cruscotto);
vero(modi.length > 0, 'almeno una modalità con il cruscotto');
for (const n of modi) {
  const P = G + n + '/', C = J(P, 'regole').cruscotto, T = fondi(J(B, 'testi'), J(P, 'testi')).cruscotto, K = fondi(J(B, 'comandi'), J(P, 'comandi')), M = fondi(J(B, 'mezzi'), J(P, 'mezzi')), mezzi = M.mezzi.map((m) => risolviMezzo(M, m.id));
  const STATI = ['spento', 'compatto', 'completo'];
  vero(C.iniziale.telefono === 'spento' && C.iniziale.computer === 'compatto', n + ': spento sul telefono, compatto sul computer');
  for (const s of STATI) vero(!!(T.stati && T.stati[s]), n + ': testo dello stato ' + s);
  for (const k of ['nome', 'navigatore', 'freno', 'retro', 'non_ora', 'non_ammessi', 'radio_ascolto', 'radio_rispondi', 'mancano']) vero(!!T[k], n + ': testo ' + k);
  for (const k of ['tra', 'ora', 'lontana', 'dritto', 'arrivo', 'qui', 'inversione', 'fine']) vero(!!T.svolta[k], n + ': testo svolta.' + k);
  // nessun altro comando usa lo stesso tasto o pulsante
  const a = K.azioni.cruscotto; vero(a && a.tasti.length > 0, n + ': tasto dichiarato');
  for (const k of Object.keys(K.azioni)) if (k !== 'cruscotto') for (const t of K.azioni[k].tasti) vero(a.tasti.indexOf(t) < 0, n + ': il tasto ' + t + ' serve anche a ' + k);
  for (const k of Object.keys(K.gamepad)) if (k !== 'cruscotto') vero(K.gamepad[k] !== K.gamepad.cruscotto, n + ': il pulsante ' + K.gamepad.cruscotto + ' del gamepad serve anche a ' + k);
  for (const f of Object.keys(C.famiglie)) vero(mezzi.some((m) => m.famiglia === f), n + ': la famiglia ' + f + ' non è di nessun mezzo');
  for (const m of mezzi) {
    const d = datiCruscotto(C, m), chi = n + ', ' + m.nome, fs0 = fondoScala(m);
    vero([2, 3, 4].indexOf(d.razze) >= 0 && ['auto', 'furgone', 'fuoristrada', 'camion'].indexOf(d.plancia) >= 0, chi + ': disegno della plancia');
    vero(d.volante_gradi >= 90 && d.volante_gradi < 180, chi + ': giro del volante leggibile, fra 90 e 180 gradi');
    vero(fs0 > m.vel_max_ms * 3.6 && fs0 - m.vel_max_ms * 3.6 <= 21 && fs0 % 20 === 0, chi + ': fondo scala ' + fs0);
    // il volante segue la fisica: destra oraria e sinistra antioraria, avanti e in retromarcia; a comando lasciato torna al centro
    for (const [marcia, acc] of [['avanti', 1], ['retromarcia', -1]]) for (const lato of [1, -1]) {
      const v = creaVeicolo(m, 0, 0, 0, 0); muovi(v, acc, lato, 90);
      vero(Math.sign(v.vel) === acc, chi + ': si muove in ' + marcia);
      vero(Math.sign(giroVolante(v, d)) === lato && Math.abs(giroVolante(v, d) - v.sterzo * d.volante_gradi) < 1e-9 && Math.abs(v.sterzo) <= 1, chi + ': volante in ' + marcia + ' verso ' + lato);
      vero(Math.sign(-v.psi) === lato * acc, chi + ': il mezzo gira dalla parte giusta in ' + marcia);
      muovi(v, 0, 0, 150); vero(Math.abs(giroVolante(v, d)) < 0.5, chi + ': volante al centro dopo ' + marcia);
    }
  }
}
function muovi(v, acc, sterzo, passi) {
  const amb = { mu: 0.9, resistenza: 0.015, rugosita: 0, velFattore: 1, pendenza: 0, vento: 0, profondita: 0, assistita: false, assist: {}, tempo: 0 };
  for (let i = 0; i < passi; i++) passoVeicolo(v, { acc, freno: 0, sterzo }, 1 / 60, amb);
}
console.log('Cruscotto: ' + modi.join(', ') + '; ' + ok + ' verifiche a posto' + (ko ? ', ' + ko + ' KO' : ''));
process.exit(ko ? 1 : 0);
