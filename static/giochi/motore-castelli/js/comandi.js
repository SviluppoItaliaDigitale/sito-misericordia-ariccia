// comandi.js: tastiera (tasti rimappabili), mouse (trascinare = joystick), gamepad, touch (joystick o pulsanti da almeno 48 px).
// Restituisce a ogni frame {acc, freno, sterzo} e chiama le azioni a scatto (sirena, radio, azione, mappa, pausa, camera).
// Nessun testo scritto qui: etichette e tasti predefiniti stanno in comandi.json e testi.json.

import { clamp } from './util.js';

export function creaComandi(dCom, memoria, elArea, azioni) {
  const stato = { tasti: {}, acc: 0, freno: 0, sterzo: 0, touch: null, modo: dCom.touch.schema_predefinito };
  const mappa = Object.assign({}, memoria.leggi('tasti', null) || {});
  const tastiDi = (az) => mappa[az] || dCom.azioni[az].tasti;
  const azioneDelTasto = (code) => { for (const k of Object.keys(dCom.azioni)) if (tastiDi(k).indexOf(code) >= 0) return k; return null; };
  const giu = (az) => { const t = tastiDi(az); for (const c of t) if (stato.tasti[c]) return true; return false; };

  const aScatto = { sirena: 1, radio: 1, azione: 1, mappa: 1, pausa: 1, camera: 1, lampeggiante: 1, zoom_piu: 1, zoom_meno: 1, suggerimenti: 1, cruscotto: 1 }; // gli ultimi quattro solo se comandi.json della modalità li definisce
  let inRimappa = null;
  window.addEventListener('keydown', (e) => {
    if (inRimappa) { e.preventDefault(); mappa[inRimappa.az] = [e.code]; memoria.scrivi('tasti', mappa); const f = inRimappa.fine; inRimappa = null; f(e.code); return; }
    if (e.target && /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
    const az = azioneDelTasto(e.code);
    if (!az) return;
    // con un pannello aperto (dialogo, pausa, fine) i tasti di gioco non agiscono: resta solo la pausa
    if (azioni.pannelloAperto && azioni.pannelloAperto() && az !== 'pausa' && !(azioni.anchePannello && azioni.anchePannello(az))) return;
    // Spazio e Invio su un pulsante devono premere il pulsante, non frenare (WCAG 2.1.1)
    if (e.target && e.target.closest && e.target.closest('button, a, [role="button"]') && (e.code === 'Space' || e.code === 'Enter' || e.code === 'NumpadEnter')) return;
    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].indexOf(e.code) >= 0) e.preventDefault();
    if (!stato.tasti[e.code] && aScatto[az] && azioni[az]) azioni[az]();
    stato.tasti[e.code] = true;
  });
  window.addEventListener('keyup', (e) => { stato.tasti[e.code] = false; });
  window.addEventListener('blur', () => { stato.tasti = {}; });

  // mouse: si tiene premuto sull'area e si trascina (orizzontale = sterzo, verticale = acceleratore/freno)
  let mouse = null;
  elArea.addEventListener('mousedown', (e) => { if (e.target.tagName === 'CANVAS') mouse = { x: e.clientX, y: e.clientY }; });
  window.addEventListener('mouseup', () => { mouse = null; });
  window.addEventListener('mousemove', (e) => { if (mouse) { mouse.dx = clamp((e.clientX - mouse.x) / 90, -1, 1); mouse.dy = clamp((e.clientY - mouse.y) / 90, -1, 1); } });

  // touch: joystick sinistro (sterzo) e destro (acceleratore/freno), oppure pulsanti
  const dita = {};
  const TJ = dCom.touch.joystick_raggio_px;
  // schede, radio e fila dei pulsanti scorrono col dito: lì il trascinamento non guida il mezzo e non va fermato (24/12/2026, scheda iniziale bloccata sul telefono)
  const scorre = (e) => !!(e.target.closest && e.target.closest('.mc-pannelli, .mc-radio, .mc-pulsanti'));
  elArea.addEventListener('touchstart', () => document.documentElement.classList.add('mc-tocco'), { passive: true, once: true }); // mostra i pulsanti a tocco anche sugli schermi larghi (LIM)
  elArea.addEventListener('touchstart', (e) => {
    if (e.target.tagName === 'BUTTON' || scorre(e)) return;
    for (const t of e.changedTouches) { const sx = t.clientX < window.innerWidth / 2 ? 'sx' : 'dx'; dita[t.identifier] = { lato: sx, x: t.clientX, y: t.clientY, dx: 0, dy: 0 }; }
  }, { passive: true });
  elArea.addEventListener('touchmove', (e) => {
    if (scorre(e)) return;
    for (const t of e.changedTouches) { const d = dita[t.identifier]; if (d) { d.dx = clamp((t.clientX - d.x) / TJ, -1, 1); d.dy = clamp((t.clientY - d.y) / TJ, -1, 1); } }
    if (e.cancelable) e.preventDefault();
  }, { passive: false });
  const fineDito = (e) => { for (const t of e.changedTouches) delete dita[t.identifier]; };
  elArea.addEventListener('touchend', fineDito); elArea.addEventListener('touchcancel', fineDito);

  // pulsanti a schermo (creati da ui.js): premuti = flag
  const bott = azioni._bott || { acc: false, freno: false, sx: false, dx: false };

  function leggiGamepad() {
    const gp = (navigator.getGamepads ? navigator.getGamepads() : [])[0];
    if (!gp) return null;
    const G = dCom.gamepad, zm = G.zona_morta;
    const ax = gp.axes[G.sterzo_asse] || 0;
    const btn = (i) => (gp.buttons[i] ? gp.buttons[i].value || (gp.buttons[i].pressed ? 1 : 0) : 0);
    const pressed = {};
    for (const k of ['sirena', 'azione', 'radio', 'pausa', 'mappa', 'lampeggiante', 'camera', 'zoom_piu', 'zoom_meno', 'cruscotto']) if (G[k] !== undefined) pressed[k] = btn(G[k]) > 0.5;
    return { sterzo: Math.abs(ax) < zm ? 0 : ax, acc: btn(G.acceleratore), freno: Math.max(btn(G.freno), btn(G.freno_alt) > 0.5 ? 1 : 0), pressed };
  }
  const gpPrec = {};

  return {
    stato, bott, tastiDi,
    rimappa(az, fine) { inRimappa = { az, fine }; },
    azzeraRimappa() { memoria.scrivi('tasti', {}); for (const k of Object.keys(mappa)) delete mappa[k]; },
    /** Da chiamare a ogni frame: {acc, freno, sterzo}. */
    leggi() {
      let acc = 0, freno = 0, sterzo = 0;
      if (giu('avanti')) acc += 1;
      if (giu('indietro')) acc -= 1;
      if (giu('freno')) freno = 1;
      if (giu('destra')) sterzo += 1;
      if (giu('sinistra')) sterzo -= 1;
      if (mouse && mouse.dx !== undefined) { sterzo += mouse.dx; acc += -mouse.dy; }
      for (const id of Object.keys(dita)) {
        const d = dita[id];
        if (stato.modo === 'joystick') { if (d.lato === 'sx') sterzo += d.dx; else { acc += -d.dy > 0 ? -d.dy : 0; if (d.dy > 0.25) freno = Math.max(freno, d.dy); } }
      }
      if (bott.acc) acc += 1; if (bott.freno) freno = 1; if (bott.sx) sterzo -= 1; if (bott.dx) sterzo += 1;
      const g = leggiGamepad();
      if (g) {
        sterzo += g.sterzo; acc += g.acc; freno = Math.max(freno, g.freno);
        const fermo = azioni.anchePannello && azioni.pannelloAperto(); // con regole.guida un pannello aperto ferma anche i pulsanti del gamepad
        for (const k of Object.keys(g.pressed)) { if (g.pressed[k] && !gpPrec[k] && azioni[k] && !(fermo && k !== 'pausa' && !azioni.anchePannello(k))) azioni[k](); gpPrec[k] = g.pressed[k]; }
      }
      return { acc: clamp(acc, -1, 1), freno: clamp(freno, 0, 1), sterzo: clamp(sterzo, -1, 1) };
    }
  };
}
