// ui.js: interfaccia in DOM (nessun testo scritto qui: tutto da testi.json). Niente script o stili inline: gli stili stanno in motore.css,
// i valori che cambiano a ogni frame si impostano da JS. Tutto raggiungibile da tastiera; messaggi importanti in una regione aria-live.
// Il tempo è una barra neutra (mai rossa); nessuna classifica; il comfort è una parola, non un numero clinico.

import { mmss, sostituisci } from './util.js';

function el(tag, att, figli) {
  const e = document.createElement(tag);
  if (att) for (const k of Object.keys(att)) { if (k === 'testo') e.textContent = att[k]; else if (k === 'classe') e.className = att[k]; else e.setAttribute(k, att[k]); }
  if (figli) for (const f of figli) if (f) e.appendChild(typeof f === 'string' ? document.createTextNode(f) : f);
  return e;
}

export function creaUI(radice, T, H) {
  const U = T.ui, ref = {};
  const bottone = (testo, fn, classe, aria) => { const b = el('button', { type: 'button', testo, classe: classe || 'btn' }); if (aria) b.setAttribute('aria-label', aria); b.addEventListener('click', fn); return b; };
  radice.textContent = '';
  const area = el('div', { classe: 'mc-area' });
  ref.canvas = el('canvas', { classe: 'mc-scena', 'aria-label': T.titolo_prova, role: 'img' });
  ref.mini = el('canvas', { classe: 'mc-mini', 'aria-hidden': 'true' });
  ref.annunci = el('div', { classe: 'mc-annunci', 'aria-live': 'polite', role: 'status' });
  ref.sottotitoli = el('div', { classe: 'mc-sottotitoli', 'aria-hidden': 'true', hidden: '' }); // solo visivi: per i lettori di schermo annuncia «mc-annunci»
  ref.hud = el('div', { classe: 'mc-hud' });
  ref.freccia = el('div', { classe: 'mc-freccia', 'aria-hidden': 'true' }, [el('span', { testo: '▲' })]);
  ref.dest = el('div', { classe: 'mc-dest' });
  ref.vel = el('div', { classe: 'mc-vel' });
  ref.barraTempo = el('div', { classe: 'mc-barra', 'aria-hidden': 'true' }); ref.barraTempoDentro = el('div', { classe: 'mc-barra-dentro' }); ref.barraTempo.appendChild(ref.barraTempoDentro);
  ref.tempoTesto = el('div', { classe: 'mc-tempo' });
  ref.comfort = el('div', { classe: 'mc-comfort' });
  ref.hud.append(el('div', { classe: 'mc-hud-sx' }, [ref.freccia, ref.dest]), el('div', { classe: 'mc-hud-dx' }, [ref.tempoTesto, ref.barraTempo, ref.comfort]));
  ref.bassa = el('div', { classe: 'mc-bassa' }, [ref.vel]);

  // pulsanti di gioco (grandi per il touch)
  ref.bSirena = bottone(U.sirena, H.sirena, 'btn mc-btn-gioco'); ref.bLamp = bottone(T.ui.lampeggiante, H.lampeggiante, 'btn mc-btn-gioco');
  ref.bRadio = bottone(U.radio, H.radio, 'btn mc-btn-gioco'); ref.bAzione = bottone(U.azione, H.azione, 'btn mc-btn-gioco mc-btn-azione');
  ref.bMappa = bottone(U.mappa, H.mappa, 'btn mc-btn-gioco'); ref.bPausa = bottone(U.pausa, H.pausa, 'btn mc-btn-gioco'); ref.bVista = bottone(U.vista, H.vista, 'btn mc-btn-gioco');
  ref.bAzione.hidden = true;
  ref.pulsanti = el('div', { classe: 'mc-pulsanti' }, [ref.bAzione, ref.bRadio, ref.bSirena, ref.bLamp, ref.bMappa, ref.bVista, ref.bPausa]);
  ref.guida = el('div', { classe: 'mc-guida', hidden: '' });
  ref.invito = el('div', { classe: 'mc-invito', hidden: '' }); // avviso piccolo: sparisce da solo dopo 4 s, oppure col tasto di chiusura
  { const chiudi = el('button', { type: 'button', classe: 'mc-invito-x', 'aria-label': 'Chiudi l\u2019avviso', testo: '\u00d7' }); chiudi.addEventListener('click', () => { ref.invito.hidden = true; });
    ref.invito.append(el('span', { testo: T.ruota_telefono }), chiudi); }
  const stretto = () => !!(window.matchMedia && window.matchMedia('(max-width: 700px), (max-height: 420px)').matches); // telefono, anche in orizzontale
  ref.touch = el('div', { classe: 'mc-touch', 'aria-hidden': 'true' });
  for (const k of ['acc', 'freno', 'sx', 'dx']) {
    const b = el('button', { type: 'button', tabindex: '-1', classe: 'mc-tp mc-tp-' + k, 'aria-label': { acc: 'Accelera', freno: 'Freno', sx: 'Sinistra', dx: 'Destra' }[k], testo: { acc: '▲', freno: '■', sx: '◀', dx: '▶' }[k] });
    b.addEventListener('pointerdown', (e) => { H.bott[k] = true; e.preventDefault(); }); b.addEventListener('pointerup', () => { H.bott[k] = false; }); b.addEventListener('pointerleave', () => { H.bott[k] = false; }); b.addEventListener('pointercancel', () => { H.bott[k] = false; });
    ref.touch.appendChild(b);
  }
  ref.mappaGrande = el('canvas', { classe: 'mc-mappa-grande', hidden: '', 'aria-label': U.mappa });
  ref.pannelli = el('div', { classe: 'mc-pannelli' });
  area.append(ref.canvas, ref.mini, ref.hud, ref.bassa, ref.sottotitoli, ref.annunci, ref.guida, ref.touch, ref.pulsanti, ref.invito, ref.mappaGrande, ref.pannelli);
  radice.appendChild(area);
  // la fila dei pulsanti cambia altezza (schermo, sirena, azione): motore.css mette pedali e radio sopra l'altezza misurata, così non si coprono mai
  const misura = () => area.style.setProperty('--mc-fila', Math.ceil(ref.pulsanti.offsetHeight) + 'px');
  if (window.ResizeObserver) new ResizeObserver(misura).observe(ref.pulsanti);
  else if (window.MutationObserver) new MutationObserver(misura).observe(ref.pulsanti, { attributes: true, childList: true, subtree: true }); // LIM con browser vecchio: si rimisura quando i pulsanti compaiono o cambiano
  window.addEventListener('resize', misura); misura();

  // ---- pannelli modali
  let aperto = null, focusPrima = null;
  // con un pannello aperto il resto dell'area non si raggiunge con Tab (inert) e alla chiusura il focus torna dov'era
  const sfondo = (on) => { for (const c of area.children) if (c !== ref.pannelli && c !== ref.annunci) { if (on) c.setAttribute('inert', ''); else c.removeAttribute('inert'); } };
  function pannello(titolo, corpo, azioni, classe) {
    if (!aperto) { const a = document.activeElement; focusPrima = a && a !== document.body && !ref.pannelli.contains(a) ? a : null; }
    chiudiPannello(true);
    const p = el('div', { classe: 'mc-pannello ' + (classe || ''), role: 'dialog', 'aria-modal': 'true', 'aria-label': titolo });
    p.append(el('h2', { testo: titolo }), corpo);
    if (azioni) p.appendChild(el('div', { classe: 'mc-azioni' }, azioni));
    ref.pannelli.appendChild(p); ref.pannelli.classList.add('aperto'); aperto = p; sfondo(true);
    // Tab e Maiusc+Tab girano dentro il pannello
    p.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab') return;
      const f = [...p.querySelectorAll('button, input, select, textarea, a[href], [tabindex]:not([tabindex="-1"])')].filter((x) => !x.disabled && x.getClientRects().length > 0);
      if (!f.length) return;
      const i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    });
    const primo = p.querySelector('button, input, select'); if (primo) primo.focus();
    return p;
  }
  function chiudiPannello(passaggio) {
    const cera = !!aperto;
    if (aperto) { aperto.remove(); aperto = null; } ref.pannelli.classList.remove('aperto');
    if (passaggio === true) return;
    sfondo(false);
    if (!cera) return;
    const visibile = (x) => x && x.isConnected && !x.closest('[hidden]') && x.getClientRects().length > 0;
    let dest = visibile(focusPrima) ? focusPrima : null;
    if (!dest) dest = [ref.bAzione, ref.bRadio, ref.bPausa].find(visibile) || null;
    focusPrima = null;
    if (dest) dest.focus();
  }
  const p = (testo, classe) => el('p', { testo, classe });

  // ---- radio
  const registro = [];
  ref.radioPanel = el('div', { classe: 'mc-radio', hidden: '', role: 'region', 'aria-label': U.radio });
  ref.radioLog = el('ul', { classe: 'mc-radio-log', 'aria-label': U.registro_radio, tabindex: '0' });
  ref.radioBtn = el('div', { classe: 'mc-radio-btn' });
  ref.radioPanel.append(el('h2', { testo: U.radio }), ref.radioLog, ref.radioBtn); area.appendChild(ref.radioPanel);
  function radioLog(chi, testo) { registro.push([chi, testo]); const li = el('li', null, [el('strong', { testo: chi + ': ' }), testo]); ref.radioLog.appendChild(li); ref.radioLog.scrollTop = 1e6; }
  function radioRisposte(msgId, usate) {
    ref.radioBtn.textContent = '';
    for (const k of Object.keys(T.radio.risposte)) {
      const b = bottone(T.radio.risposte[k].pulsante, () => H.rispondi(msgId, k), 'btn mc-btn-radio');
      ref.radioBtn.appendChild(b);
    }
    // su telefono stretto il pannello resta chiuso (non copre i comandi): si apre col pulsante Radio, che segnala la risposta attesa
    if (stretto()) { ref.bRadio.classList.add('mc-attesa'); } else ref.radioPanel.hidden = false;
  }
  function radioChiudi() { ref.radioBtn.textContent = ''; ref.bRadio.classList.remove('mc-attesa'); if (stretto()) ref.radioPanel.hidden = true; }

  // ---- errori spiegati: per ogni tipo di errore registrato, se il gioco ha il testo (T.errori), esito, momento, che cosa fare di diverso, perché con la fonte, da ricordare
  function errori(r) {
    const E = T.errori; if (!E) return null;
    const visti = {}, blocchi = [];
    for (const ev of r.eventi) {
      const d = E[ev.tipo]; if (!d || visti[ev.tipo]) continue; visti[ev.tipo] = 1;
      blocchi.push(el('li', { classe: 'mc-errore' }, [el('strong', { testo: d.esito }), p(sostituisci(d.momento || '', { tempo: mmss(ev.t), luogo: r.luogo })), p(U.che_fare + ': ' + d.diverso), p(U.perche + ': ' + d.perche + (d.fonte ? ' (' + d.fonte + ')' : '')), p(U.da_ricordare + ': ' + d.ricorda)]));
    }
    if (!blocchi.length) return null;
    return el('section', { classe: 'mc-fine-sez' }, [el('h3', { testo: U.da_rivedere || 'Da rivedere' }), el('ul', { classe: 'mc-errori' }, blocchi)]);
  }

  // ---- fine missione
  function fine(r) {
    const t = r.testo, ps = r.punteggio, V = T.voci;
    const f = (tit, txt) => (txt ? el('section', { classe: 'mc-fine-sez' }, [el('h3', { testo: tit }), p(sostituisci(txt, { tempo: mmss(r.tempo), luogo: r.luogo }))]) : null);
    const voci = el('ul', { classe: 'mc-voci' });
    for (const k of ['tempo', 'pulizia', 'comfort', 'azioni']) voci.appendChild(el('li', null, [V[k] + ': ', el('strong', { testo: String(ps.voci[k]) })]));
    const corpo = el('div', { classe: 'mc-fine' }, [
      p(sostituisci(t.esito, { tempo: mmss(r.tempo), luogo: r.luogo }), 'mc-esito'),
      f(U.il_momento, t.momento), f(U.che_fare, t.diverso), f(U.perche, t.perche + (t.fonte ? ' (' + t.fonte + ')' : '')), f(U.da_ricordare, t.ricorda),
      el('section', { classe: 'mc-fine-sez' }, [el('h3', { testo: U.voci }), voci,
        p(U.medaglia + ': ' + T.medaglie[ps.medaglia] + (ps.comportamento.length ? ' - ' + ps.comportamento.map((c) => T.medaglie_comportamento[c]).join(', ') : '')),
        p(U.record + ': ' + r.record.migliore)]),
      errori(r),
      p(T.chiusura.comune, 'mc-nota'), p(T.chiusura.piccolo, 'mc-nota'), p(T.guida_reale_breve, 'mc-nota')
    ]);
    pannello(r.vinta ? T.titolo_prova : U.spiega_titolo, corpo,
      [bottone(U.riprova_stesso, H.riprovaStesso), bottone(U.nuovo_caso, H.nuovoCaso), bottone(U.riprova_aiuto, H.riprovaAiuto)], 'mc-pannello-fine');
  }

  // ---- inizio, pausa, impostazioni
  function inizio(stato) {
    const cinture = el('input', { type: 'checkbox', id: 'mc-cinture' });
    const scelte = el('fieldset', { classe: 'mc-scelte' }, [el('legend', { testo: U.modalita })]);
    const mk = (id, testo, sel) => { const r = el('input', { type: 'radio', name: 'mc-modalita', id: 'mc-m-' + id, value: id }); if (sel) r.checked = true; scelte.appendChild(el('div', null, [r, el('label', { for: 'mc-m-' + id, testo })])); return r; };
    const rA = mk('con-aiuto', T.modalita['con-aiuto'], true), rL = mk('libera', T.modalita.libera, false);
    const go = bottone(U.inizia, () => { H.inizia({ modalita: rL.checked ? 'libera' : 'con-aiuto', cinture: cinture.checked }); }, 'btn mc-btn-primario');
    go.disabled = true; cinture.addEventListener('change', () => { go.disabled = !cinture.checked; });
    const corpo = el('div', null, [p(T.prova.avviso, 'mc-prova'), p(T.avviso_iniziale), p(T.modalita.intro), p(T.modalita.nota_piccoli), scelte,
      el('fieldset', { classe: 'mc-scelte' }, [el('legend', { testo: U.mezzi_controlli }), el('div', null, [cinture, el('label', { for: 'mc-cinture', testo: U.cinture })])]),
      p(T.guida_reale), p(stato.senzaWebgl ? U.senza_webgl : '', 'mc-nota'), p(T.nota_docenti, 'mc-nota'), p(T.simulazione_radio, 'mc-nota')]);
    pannello(T.titolo_prova, corpo, [go, bottone(U.impostazioni, () => impostazioni(() => inizio(stato)))]);
  }
  function pausa() {
    pannello(U.pausa_titolo, p(T.guida_reale_breve), [bottone(U.riprendi, H.riprendi, 'btn mc-btn-primario'), bottone(U.impostazioni, () => impostazioni(pausa)), bottone(U.esci, H.esci)]);
  }
  function impostazioni(indietro) {
    const S = H.impostazioniAttuali();
    const campo = (etichetta, ctrl) => el('div', { classe: 'mc-campo' }, [el('label', { for: ctrl.id, testo: etichetta }), ctrl]);
    const cb = (id, v, fn) => { const c = el('input', { type: 'checkbox', id }); c.checked = !!v; c.addEventListener('change', () => fn(c.checked)); return c; };
    const rng = (id, v, fn, min, max, step) => { const c = el('input', { type: 'range', id, min: min === undefined ? 0 : min, max: max === undefined ? 1 : max, step: step || 0.05 }); c.value = v; c.addEventListener('input', () => fn(+c.value)); return c; };
    const sel = (id, opz, v, fn) => { const s = el('select', { id }); for (const [val, tx] of opz) { const o = el('option', { value: val, testo: tx }); if (String(val) === String(v)) o.selected = true; s.appendChild(o); } s.addEventListener('change', () => fn(s.value)); return s; };
    const tasti = el('div', { classe: 'mc-tasti' });
    for (const az of Object.keys(H.comandiDati.azioni)) {
      const b = bottone(H.comandiDati.azioni[az].etichetta + ': ' + H.tastiDi(az).join(' / '), () => { b.textContent = U.premi_tasto; H.rimappa(az, (code) => { b.textContent = H.comandiDati.azioni[az].etichetta + ': ' + code; }); }, 'btn mc-btn-piccolo');
      tasti.appendChild(b);
    }
    const corpo = el('div', { classe: 'mc-impost' }, [
      campo(U.suoni_on, cb('mc-suoni', S.suoni, H.suoni)), campo(U.volume_master, rng('mc-v1', S.volumi.master, (x) => H.volume('master', x))), campo(U.volume_sirena, rng('mc-v2', S.volumi.sirena, (x) => H.volume('sirena', x))),
      campo(U.volume_radio, rng('mc-v3', S.volumi.radio, (x) => H.volume('radio', x))), campo(U.volume_effetti, rng('mc-v4', S.volumi.effetti, (x) => H.volume('effetti', x))),
      campo(U.qualita, sel('mc-q', [['auto', U.auto], ['bassa', U.bassa], ['media', U.media], ['alta', U.alta]], S.qualita, H.qualita)),
      campo(U.movimento_ridotto, cb('mc-rid', S.ridotto, H.ridotto)), campo(U.guida_assistita, cb('mc-ass', S.assistita, H.assistita)),
      campo(U.campo_visivo, rng('mc-fov', S.fov, H.fov, R_FOV[0], R_FOV[1], 1)), campo(U.testo_grande, cb('mc-grande', S.grande, H.grande)),
      campo(U.tempo_x, sel('mc-tx', H.moltiplicatori.map((m) => [m, 'x' + m]), S.tempoX, H.tempoX)),
      el('h3', { testo: U.pannello_comandi }), p(U.aiuto_pulsanti, 'mc-nota'), tasti, el('p', { classe: 'mc-nota', testo: T.suono_indicativo }), H.crediti()
    ]);
    pannello(U.impostazioni, corpo, [bottone(U.chiudi, indietro || chiudiPannello, 'btn mc-btn-primario')]);
  }
  const R_FOV = [50, 90];

  // ---- annunci e sottotitoli
  let tAnn = 0;
  function annuncia(testo, secondi) { ref.annunci.textContent = testo; tAnn = secondi || 5; }
  function sottotitolo(chi, testo, s) { ref.sottotitoli.textContent = ''; ref.sottotitoli.append(el('strong', { testo: chi + ': ' }), testo); ref.sottotitoli.hidden = false; ref.tSub = s || 6; }

  // ---- aggiornamento HUD
  function aggiorna(sim, dt) {
    const v = sim.v, o = sim.obiettivi[sim.iObj];
    ref.vel.textContent = U.velocita + ': ' + Math.round(Math.abs(v.vel) * 3.6) + ' km/h';
    ref.dest.textContent = o ? (o.testo_hud + ' - ' + Math.round(sim.nav.dist) + ' m') : '';
    ref.freccia.firstChild.style.transform = 'rotate(' + (-(sim.nav.freccia || 0)) + 'rad)'; // psi cresce girando a sinistra: angolo positivo = a sinistra, quindi rotazione antioraria
    ref.freccia.style.visibility = o && sim.regoleModalita.suggerimento ? 'visible' : o ? 'visible' : 'hidden';
    const cr = sim.regoleModalita.cronometro;
    ref.tempoTesto.textContent = cr ? U.tempo + ': ' + mmss(sim.tempoUtile) : U.senza_tempo;
    ref.barraTempo.style.visibility = cr ? 'visible' : 'hidden';
    ref.barraTempoDentro.style.width = Math.min(100, 100 * sim.tempoUtile / sim.limite) + '%';
    ref.comfort.textContent = v.aBordo ? U.comfort + ': ' + T.comfort[H.etichettaComfort()] : '';
    ref.bAzione.hidden = !sim.vicinoObiettivo(); ref.bAzione.textContent = sim.inCorso ? T.aiuto.in_corso : (sim.obiettivi[sim.iObj] ? T.azioni[sim.obiettivi[sim.iObj].azione] : U.azione);
    ref.bSirena.hidden = ref.bLamp.hidden = !(sim.mezzo.luci_blu && (sim.regoleModalita.sirena || sim.urgenteConsentito));
    ref.bSirena.setAttribute('aria-pressed', v.sirena ? 'true' : 'false'); ref.bLamp.setAttribute('aria-pressed', v.lampeggiante ? 'true' : 'false');
    if (tAnn > 0) { tAnn -= dt; if (tAnn <= 0) ref.annunci.textContent = ''; }
    if (ref.tSub > 0) { ref.tSub -= dt; if (ref.tSub <= 0) ref.sottotitoli.hidden = true; }
  }

  return { el, p, bottone, ref, pannello, chiudiPannello, inizio, pausa, impostazioni, fine, annuncia, sottotitolo, aggiorna, radioLog, radioRisposte, radioChiudi, registro, aperto: () => !!aperto, mostraGioco(on) { ref.hud.hidden = ref.pulsanti.hidden = ref.bassa.hidden = !on; if (on && !aperto && (!document.activeElement || document.activeElement === document.body)) ref.bRadio.focus(); if (on && !ref.invitoVisto) { ref.invitoVisto = true; ref.invito.hidden = false; setTimeout(() => { ref.invito.hidden = true; }, 4000); } } };
}
