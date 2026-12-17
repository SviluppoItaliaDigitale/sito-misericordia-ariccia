// qualita.js: riconosce se c'è WebGL e regola da sola la qualità grafica (bassa, media, alta) misurando i tempi dei fotogrammi.
// Scende subito se il gioco va sotto l'obiettivo (circa 30 fps); sale solo dopo un po' di stabilità. Non lavora a scheda nascosta.

export function haWebGL() {
  try {
    if (/[?&]senzawebgl\b/.test(location.search)) return false;     // prova della versione 2D
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl') || c.getContext('experimental-webgl')));
  } catch (e) { return false; }
}

export function creaQualita(dQ, memoria, applica) {
  const nomi = ['bassa', 'media', 'alta'];
  let scelta = memoria.leggi('qualita', 'auto');         // 'auto' o un livello fisso
  let livello = scelta === 'auto' ? dQ.iniziale : scelta;
  let somma = 0, n = 0, stabile = 0, pausa = dQ.pausa_dopo_cambio_s, t = 0;
  const msObiettivo = 1000 / dQ.obiettivo_fps;
  return {
    get livello() { return livello; },
    get scelta() { return scelta; },
    dati() { return dQ.livelli[livello]; },
    imposta(s) { scelta = s; memoria.scrivi('qualita', s); if (s !== 'auto') { livello = s; applica(livello, dQ.livelli[livello]); } },
    /** ms = durata dell'ultimo fotogramma; dt in secondi. */
    frame(ms, dt) {
      if (scelta !== 'auto' || document.hidden) return;
      t += dt; if (t < pausa) return;
      somma += ms; n++;
      if (n * (ms / 1000) < dQ.finestra_s && n < 45) return;
      const media = somma / n; somma = 0; n = 0;
      const i = nomi.indexOf(livello);
      if (media > msObiettivo * dQ.soglia_scendi && i > 0) { livello = nomi[i - 1]; stabile = 0; t = 0; applica(livello, dQ.livelli[livello]); }
      else if (media < dQ.soglia_sali_ms && i < nomi.length - 1) { stabile += dQ.finestra_s; if (stabile >= dQ.attesa_sali_s) { livello = nomi[i + 1]; stabile = 0; t = 0; applica(livello, dQ.livelli[livello]); } }
      else stabile = 0;
    }
  };
}
