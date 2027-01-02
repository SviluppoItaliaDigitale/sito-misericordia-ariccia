// cruscotto.js: cruscotto del mezzo, facoltativo (regole.json, sezione «cruscotto»): volante, tachimetro, navigatore, radio e comandi di bordo.
// Tre stati scelti da chi gioca e ricordati sul dispositivo: spento, compatto, completo. Mostra solo ciò che la simulazione sa davvero:
// il volante segue v.sterzo (+1 = tutto a destra = senso orario, anche in retromarcia), il tachimetro |v.vel|, le spie freno e retromarcia.
// I pulsanti non sono copie: la fila dei comandi si sposta dentro il cruscotto e torna al suo posto quando si spegne.
// Nessun testo scritto qui (testi.json, «cruscotto»); senza la sezione in regole.json questo file non si usa.

import { sostituisci } from './util.js';
import { arrivato, prossimaSvolta } from './guida.js?v=20270102d';

const SVG = 'http://www.w3.org/2000/svg', STATI = ['spento', 'compatto', 'completo'];
const GIRO_TACH = 100; // gradi a sinistra e a destra della verticale
function svg(tag, att, figli) {
  const e = document.createElementNS(SVG, tag);
  for (const k of Object.keys(att || {})) { if (k === 'testo') e.textContent = att[k]; else e.setAttribute(k, att[k]); }
  for (const f of figli || []) e.appendChild(f);
  return e;
}
const polare = (r, gradi) => { const a = (gradi - 90) * Math.PI / 180; return [100 + r * Math.cos(a), 100 + r * Math.sin(a)].map((n) => Math.round(n * 10) / 10); };

/** Dati del cruscotto di un mezzo: quelli predefiniti con sopra quelli della sua famiglia. */
export function datiCruscotto(C, mezzo) { return Object.assign({}, C.predefinito, (C.famiglie || {})[mezzo.famiglia] || {}); }
/** Fondo scala del tachimetro: la prima ventina sopra la velocità massima del mezzo. */
export const fondoScala = (mezzo) => Math.ceil((mezzo.vel_max_ms * 3.6 + 1) / 20) * 20;
/** Rotazione del volante in gradi (positiva = oraria = a destra). */
export const giroVolante = (v, d) => v.sterzo * d.volante_gradi;

/** Per il navigatore comune, che parte dal primo nodo: il tratto dal mezzo a quel nodo si aggiunge davanti. Con regole.guida c'è già. */
function daQui(sim) {
  const N = sim.nav, v = sim.v;
  if (!N.nodi || N.nodi[0] === -1 || N.tratto || N.fatto || !N.punti.length || Math.hypot(N.punti[0][0] - v.x, N.punti[0][1] - v.z) < 8) return sim;
  return { nav: Object.assign({}, N, { punti: [[v.x, v.z]].concat(N.punti), nodi: [-1].concat(N.nodi), tratto: 0, fatto: 0 }), v, mondo: sim.mondo, obiettivi: sim.obiettivi, iObj: sim.iObj };
}

function disegnaVolante(razze) {
  // angoli delle razze a volante dritto, in gradi dall'alto
  const ANG = { 2: [95, 265], 3: [98, 180, 262], 4: [80, 128, 232, 280] }[razze] || [98, 180, 262];
  const g = svg('g', { class: 'cr-ruota' });
  for (const a of ANG) { const q = svg('g', { transform: 'rotate(' + a + ' 100 100)' }); q.append(svg('path', { class: 'cr-razza', d: 'M87 82 91 20H109L113 82Z' }), svg('path', { class: 'cr-razza-luce', d: 'M93 74 95 26H98L97 74Z' })); g.appendChild(q); }
  g.append(svg('circle', { class: 'cr-corona', cx: 100, cy: 100, r: 86 }), svg('circle', { class: 'cr-corona-luce', cx: 100, cy: 100, r: 91 }), svg('circle', { class: 'cr-corona-ombra', cx: 100, cy: 100, r: 79 }));
  for (const a of [62, 298]) { const [x, y] = polare(86, a); g.appendChild(svg('circle', { class: 'cr-presa', cx: x, cy: y, r: 9 })); }
  const [x0, y0] = polare(86, -5), [x1, y1] = polare(86, 5);
  g.append(svg('path', { class: 'cr-tacca', d: 'M' + x0 + ' ' + y0 + 'A86 86 0 0 1 ' + x1 + ' ' + y1 }), svg('path', { class: 'cr-mozzo', d: 'M70 84Q100 70 130 84L126 120Q100 134 74 120Z' }), svg('path', { class: 'cr-mozzo-luce', d: 'M76 88Q100 77 124 88' }));
  const s = svg('svg', { viewBox: '0 0 200 200', class: 'cr-volante', 'aria-hidden': 'true', focusable: 'false' }, [g]);
  return { s, g };
}
function disegnaTach(max) {
  const s = svg('svg', { viewBox: '0 0 200 138', class: 'cr-tach', 'aria-hidden': 'true', focusable: 'false' });
  s.appendChild(svg('path', { class: 'cr-quadrante', d: 'M4 118A97 97 0 1 1 196 118L190 134H10Z' }));
  for (let k = 0; k <= max; k += 10) {
    const a = -GIRO_TACH + 2 * GIRO_TACH * k / max, lungo = k % 20 === 0, [x0, y0] = polare(91, a), [x1, y1] = polare(lungo ? 79 : 85, a);
    s.appendChild(svg('path', { class: lungo ? 'cr-tacche' : 'cr-tacchine', d: 'M' + x0 + ' ' + y0 + 'L' + x1 + ' ' + y1 }));
    if (lungo) { const [x, y] = polare(66, a); s.appendChild(svg('text', { x, y: y + 5, class: 'cr-num', 'text-anchor': 'middle', testo: String(k) })); }
  }
  const ago = svg('g', { class: 'cr-ago' }, [svg('path', { d: 'M96 54 99 20H101L104 54Z' })]), cifre = svg('text', { x: 100, y: 95, class: 'cr-cifre', 'text-anchor': 'middle', testo: '0' });
  s.append(ago, cifre, svg('text', { x: 100, y: 113, class: 'cr-unita', 'text-anchor': 'middle', testo: 'km/h' }));
  return { s, ago, cifre };
}

/** ui: quella di ui.js; H: comandi del gioco; C: regole.cruscotto; ridisegna(): la scena ha cambiato altezza. */
export function creaCruscotto(ui, T, H, C, mem, ridisegna) {
  const TC = T.cruscotto, { el, ref } = ui, area = ref.canvas.parentNode, radice = area.parentNode, guidata = !!H.guida;
  const stretto = !!(window.matchMedia && window.matchMedia('(max-width: 700px), (max-height: 420px)').matches);
  let stato = mem.leggi('cruscotto', null), sim = null, d = null, max = 120, volante = null, tach = null, inizioRegistro = 0, tNav = 0, tRadio = '', altezza = -1;
  if (STATI.indexOf(stato) < 0) stato = stretto ? C.iniziale.telefono : C.iniziale.computer;
  const scrivi = (n, t) => { if (n.textContent !== t) n.textContent = t; };

  const quadro = el('div', { classe: 'cr-quadro' }), freccia = svg('path', {}), svolta = el('p', { classe: 'cr-svolta' }), resto = el('p', { classe: 'cr-resto' }), meta = el('p', { classe: 'cr-meta' }), vel = el('p', { classe: 'cr-vel', 'aria-hidden': 'true' }), carta = el('div', { classe: 'cr-carta' });
  const sF = svg('svg', { viewBox: '0 0 48 48', class: 'cr-freccia', 'aria-hidden': 'true', focusable: 'false' }, [freccia]);
  const navi = el('section', { classe: 'cr-schermo cr-navi', 'aria-label': TC.navigatore }, [el('div', { classe: 'cr-navi-testo' }, [sF, el('div', { classe: 'cr-righe' }, [svolta, resto, meta]), vel]), carta]);
  const sFreno = el('span', { classe: 'cr-spia cr-spia-freno', testo: TC.freno }), sRetro = el('span', { classe: 'cr-spia cr-spia-retro', testo: TC.retro }), targa = el('span', { classe: 'cr-targa' });
  const spie = el('div', { classe: 'cr-spie', 'aria-hidden': 'true' }, [targa, sFreno, sRetro]);
  const radioStato = el('p', { classe: 'cr-radio-stato' }), radioTesto = el('p', { classe: 'cr-radio-testo' });
  const radio = el('section', { classe: 'cr-schermo cr-radio', 'aria-label': T.ui.radio }, [radioStato, radioTesto]);
  const tasti = el('div', { classe: 'cr-tasti' });
  const nodo = el('div', { classe: 'mc-cruscotto', role: 'group', 'aria-label': TC.nome, hidden: '' }, [quadro, el('div', { classe: 'cr-centro' }, [spie, navi, radio]), tasti]);
  area.insertBefore(nodo, ref.pannelli);

  // comando per cambiare stato, nella stessa fila degli altri
  const bStato = el('span', { classe: 'mc-stato' }), bTasto = el('kbd', { classe: 'mc-tasto', 'aria-hidden': 'true' });
  const comando = ui.bottone('', H.cruscotto, 'btn mc-btn-gioco cr-comando'); comando.append(el('span', { classe: 'mc-nome', testo: TC.nome }), bStato, bTasto);
  comando.addEventListener('click', (e) => { if (guidata && e.detail > 0) area.focus({ preventScroll: true }); });
  ref.pulsanti.insertBefore(comando, ref.bPausa); radice.classList.add('mc-con-cr');
  // sirena e lampeggiante: dove la fila non scrive già lo stato (ui.js con la guida), lo scrive il cruscotto finché è acceso
  const scritte = guidata ? [] : [[ref.bSirena, 'sirena', el('span', { classe: 'mc-stato' })], [ref.bLamp, 'lampeggiante', el('span', { classe: 'mc-stato' })]];

  const casaPulsanti = ref.pulsanti.nextSibling, casaMini = ref.mini.nextSibling, casaAzione = ref.bAzione.parentNode === ref.pulsanti ? ref.bAzione.nextSibling : null;
  const acceso = () => stato !== 'spento';
  function applica() {
    const fuoco = document.activeElement, dentro = ref.pulsanti.contains(fuoco), su = acceso();
    for (const s of STATI) radice.classList.toggle('mc-cr-' + s, s === stato);
    radice.classList.toggle('mc-cr-acceso', su);
    if (su) {
      if (ref.pulsanti.parentNode !== tasti) tasti.appendChild(ref.pulsanti);
      if (casaAzione) nodo.appendChild(ref.bAzione);
      for (const [b, , s] of scritte) b.appendChild(s);
    } else {
      if (ref.pulsanti.parentNode === tasti) area.insertBefore(ref.pulsanti, casaPulsanti);
      if (casaAzione) ref.pulsanti.insertBefore(ref.bAzione, casaAzione);
      for (const [b, , s] of scritte) { s.remove(); b.removeAttribute('aria-disabled'); }
    }
    if (stato === 'completo') carta.appendChild(ref.mini); else if (ref.mini.parentNode === carta) area.insertBefore(ref.mini, casaMini);
    nodo.hidden = !su || ref.pulsanti.hidden;
    scrivi(bStato, TC.stati[stato]); comando.setAttribute('aria-label', TC.nome + ': ' + TC.stati[stato]);
    if (dentro && fuoco.isConnected) fuoco.focus({ preventScroll: true });
    misura(true);
  }
  /** La scena finisce dove comincia il cruscotto: niente resta coperto. I comandi a tocco e la radio si appoggiano sopra (--mc-fila). */
  function misura(subito) {
    const h = nodo.hidden ? 0 : nodo.offsetHeight;
    ui.misura(h);
    if (h === altezza && !subito) return;
    altezza = h; area.style.setProperty('--cr-alta', h + 'px'); ridisegna();
  }
  if (window.ResizeObserver) new ResizeObserver(() => misura()).observe(nodo);
  window.addEventListener('resize', () => misura(true));

  function navigatore() {
    const o = sim.obiettivi[sim.iObj]; if (!o) { scrivi(svolta, TC.svolta.fine); scrivi(resto, ''); return; }
    const sv = prossimaSvolta(daQui(sim)), N = sim.nav, qui = arrivato(sim), arr = qui || sv.verso === 'dritto', vicino = arr && N.dist < 60;
    const k = qui ? 'qui' : arr ? (vicino ? 'arrivo' : 'dritto') : sv.verso === 'inversione' ? 'inversione' : sv.dist <= 20 ? 'ora' : sv.dist > 150 ? 'lontana' : 'tra';
    freccia.setAttribute('d', ui.FRECCE[qui || vicino ? 'arrivo' : k === 'lontana' ? 'dritto' : sv.verso]);
    scrivi(svolta, sostituisci(TC.svolta[k], { verso: TC.verso[sv.verso] || '', metri: ui.metri(sv.dist) }));
    scrivi(resto, qui ? '' : sostituisci(TC.mancano, { metri: ui.metri(N.dist) }));
    const t = H.tappa ? H.tappa(sim).luogo : o.testo_hud; scrivi(meta, t); meta.title = t;
  }
  return {
    get stato() { return stato; }, acceso, nodo,
    /** Passa allo stato successivo e lo ricorda. */
    avanti() { stato = STATI[(STATI.indexOf(stato) + 1) % 3]; mem.scrivi('cruscotto', stato); applica(); return TC.stati[stato]; },
    /** Partita nuova: il cruscotto del mezzo scelto. */
    nuovo(s) {
      sim = s; d = datiCruscotto(C, sim.mezzo); max = fondoScala(sim.mezzo); inizioRegistro = ui.registro.length; tNav = 0; tRadio = null;
      quadro.textContent = ''; tach = disegnaTach(max); volante = disegnaVolante(d.razze); quadro.append(tach.s, volante.s);
      scrivi(targa, sim.mezzo.sigla || sim.mezzo.nome.split(' (')[0]);
      nodo.setAttribute('data-plancia', d.plancia); nodo.classList.toggle('cr-notte', sim.ora === 'notte');
    },
    mostra() {
      applica(); const a = document.activeElement;
      if (!guidata && !nodo.hidden && !ui.aperto() && (!a || a === document.body)) ref.bRadio.focus({ preventScroll: true }); // la fila era in una plancia ancora nascosta: il focus si dà adesso
    },
    aggiorna(dt) {
      if (!sim || nodo.hidden) return;
      const v = sim.v, kmh = Math.abs(v.vel) * 3.6, si = sim.urgenteConsentito;
      volante.g.setAttribute('transform', 'rotate(' + giroVolante(v, d).toFixed(1) + ' 100 100)');
      tach.ago.setAttribute('transform', 'rotate(' + (-GIRO_TACH + 2 * GIRO_TACH * Math.min(1, kmh / max)).toFixed(1) + ' 100 100)');
      const cifre = String(Math.round(kmh)); scrivi(tach.cifre, cifre); scrivi(vel, cifre + ' km/h'); // nel completo le razze girate coprono il tachimetro: la velocità si legge anche nel navigatore
      sFreno.classList.toggle('accesa', v.freno > 0.05); sRetro.classList.toggle('accesa', v.vel < -0.1);
      scrivi(bTasto, (H.tastiDi('cruscotto')[0] || '').replace(/^Key/, ''));
      for (const [b, campo, s] of scritte) {
        b.hidden = !sim.mezzo.luci_blu;
        scrivi(s, si ? TC[campo][v[campo] ? 'si' : 'no'] : TC.non_ora);
        if (b.getAttribute('aria-disabled') !== String(!si)) b.setAttribute('aria-disabled', String(!si));
      }
      if ((tNav -= dt) <= 0) { tNav = 0.2; navigatore(); }
      const r = ui.registro, ult = r.length > inizioRegistro ? r[r.length - 1] : null, aspetta = ref.radioBtn.childElementCount > 0, chiave = (ult ? ult[0] + ult[1] : '') + aspetta;
      if (chiave !== tRadio) { tRadio = chiave; radio.classList.toggle('cr-attesa', aspetta); radice.classList.toggle('mc-cr-risposte', aspetta); scrivi(radioStato, aspetta ? TC.radio_rispondi : TC.radio_ascolto); scrivi(radioTesto, ult ? ult[0] + ': ' + ult[1] : ''); }
    }
  };
}
