// audio.js: suoni con Web Audio, tutti sintetizzati (nessun file, nessuna licenza). Parametri in audio.json.
// - Sirena spenta di default e «indicativa» (due toni alternati, non è quella ufficiale).
// - Catena radio: clic del PTT, portante, voce sintetica a sillabe (segnaposto) passata da filtri e compressore, cicalino di fine, coda di squelch.
// - Si parte solo dopo un gesto dell'utente (regole dei browser); se Web Audio manca, il gioco funziona lo stesso (sottotitoli sempre).

export function creaAudio(dAudio, memoria) {
  const AC = window.AudioContext || window.webkitAudioContext;
  const volumi = Object.assign({}, dAudio.volumi_predefiniti, memoria.leggi('volumi', {}));
  let ctx = null, master = null, bus = {}, nodi = {}, attivo = !!AC && memoria.leggi('suoni', true);

  function avvia() {
    if (!AC || !attivo) return false;
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return true; }
    try { ctx = new AC(); } catch (e) { ctx = null; return false; }
    master = ctx.createGain(); master.gain.value = volumi.master; master.connect(ctx.destination);
    for (const k of ['sirena', 'radio', 'effetti']) { bus[k] = ctx.createGain(); bus[k].gain.value = volumi[k]; bus[k].connect(master); }
    // rumore bianco condiviso
    const buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    nodi.rumore = buf;
    const rum = (freq, liv, tipo) => { const s = ctx.createBufferSource(); s.buffer = buf; s.loop = true; const f = ctx.createBiquadFilter(); f.type = tipo || 'lowpass'; f.frequency.value = freq; const g = ctx.createGain(); g.gain.value = 0; s.connect(f); f.connect(g); g.connect(bus.effetti); s.start(); return { g, f, liv }; };
    nodi.pioggia = rum(dAudio.pioggia.filtro_hz, dAudio.pioggia.livello, 'highpass');
    nodi.vento = rum(dAudio.vento.filtro_hz, dAudio.vento.livello, 'lowpass');
    // motore
    const o = ctx.createOscillator(); o.type = 'sawtooth'; const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 600;
    const g = ctx.createGain(); g.gain.value = 0; o.connect(f); f.connect(g); g.connect(bus.effetti); o.start();
    nodi.motore = { o, f, g };
    // sirena: due toni che si alternano
    const s1 = ctx.createOscillator(); s1.type = dAudio.sirena.forma; const sg = ctx.createGain(); sg.gain.value = 0;
    const sf = ctx.createBiquadFilter(); sf.type = 'lowpass'; sf.frequency.value = dAudio.sirena.filtro_hz; s1.connect(sf); sf.connect(sg); sg.connect(bus.sirena); s1.start();
    nodi.sirena = { o: s1, g: sg };
    return true;
  }

  function tono(freq, dur, liv, tipo, dest, quando) {
    if (!ctx) return;
    const t0 = ctx.currentTime + (quando || 0), o = ctx.createOscillator(), g = ctx.createGain();
    o.type = tipo || 'sine'; o.frequency.value = freq; g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(liv, t0 + 0.005); g.gain.setValueAtTime(liv, t0 + dur - 0.01); g.gain.linearRampToValueAtTime(0, t0 + dur);
    o.connect(g); g.connect(dest || bus.effetti); o.start(t0); o.stop(t0 + dur + 0.02);
  }
  function soffio(dur, liv, freq, dest, quando) {
    if (!ctx) return;
    const t0 = ctx.currentTime + (quando || 0), s = ctx.createBufferSource(); s.buffer = nodi.rumore;
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq; const g = ctx.createGain();
    g.gain.setValueAtTime(liv, t0); g.gain.linearRampToValueAtTime(0, t0 + dur); s.connect(f); f.connect(g); g.connect(dest || bus.effetti); s.start(t0); s.stop(t0 + dur + 0.02);
  }

  /** Catena radio: restituisce la durata in secondi. `testo` serve solo a stimare la lunghezza (parole al secondo). */
  function radio(testo) {
    const R = dAudio.radio, parole = Math.max(1, String(testo).trim().split(/\s+/).length), durata = parole / R.parole_al_secondo;
    if (!avvia()) return durata;
    const ingresso = ctx.createGain(); ingresso.gain.value = R.voce_normalizzazione;
    const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = R.passa_alto_hz; hp.Q.value = R.q;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = R.passa_basso_hz; lp.Q.value = R.q;
    const sat = ctx.createWaveShaper(), curva = new Float32Array(256);
    for (let i = 0; i < 256; i++) { const x = i / 128 - 1; curva[i] = Math.tanh(x * R.saturazione); } sat.curve = curva;
    const comp = ctx.createDynamicsCompressor(); const C = R.compressore;
    comp.threshold.value = C.soglia_db; comp.ratio.value = C.rapporto; comp.attack.value = C.attacco_s; comp.release.value = C.rilascio_s; comp.knee.value = C.ginocchio;
    ingresso.connect(hp); hp.connect(lp); lp.connect(sat); sat.connect(comp); comp.connect(bus.radio);
    // 1 clic PTT, 2 portante, 3 voce, 4 cicalino (roger beep), 5 squelch
    soffio(R.clic_s, 0.5, 2500, ingresso, 0);
    let t = R.clic_s + R.portante_s;
    soffio(R.portante_s, Math.pow(10, R.rumore_db / 20) * 2, 1800, ingresso, R.clic_s);
    // voce segnaposto: sillabe con formanti che cambiano (non è parlato vero)
    const sill = Math.round(durata * 4.2);
    for (let i = 0; i < sill; i++) {
      const f0 = 110 + Math.random() * 40, dur = 0.12 + Math.random() * 0.06;
      const at = t + i * (durata / sill);
      const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f0;
      const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 500 + Math.random() * 1500; bp.Q.value = 3;
      const g = ctx.createGain(); const t0 = ctx.currentTime + at;
      g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(0.45, t0 + 0.02); g.gain.linearRampToValueAtTime(0, t0 + dur);
      o.connect(bp); bp.connect(g); g.connect(ingresso); o.start(t0); o.stop(t0 + dur + 0.02);
    }
    soffio(durata, Math.pow(10, R.rumore_db / 20) * 3, 2000, ingresso, t);
    t += durata;
    const Cz = R.cicalino;
    tono(Cz.f1, Cz.durata_s, Cz.livello, 'sine', ingresso, t);
    if (Cz.tipo === 'doppio') { tono(Cz.f3, Cz.durata_s, Cz.livello, 'sine', ingresso, t + Cz.durata_s + 0.03); }
    t += Cz.durata_s + (Cz.tipo === 'doppio' ? Cz.durata_s + 0.03 : 0);
    soffio(R.squelch_s, 0.4, 2200, ingresso, t);
    return t + R.squelch_s;
  }

  return {
    avvia, radio, volumi,
    get attivo() { return attivo; },
    imposta(on) { attivo = !!on && !!AC; memoria.scrivi('suoni', attivo); if (!attivo && ctx) ctx.suspend(); else avvia(); },
    volume(nome, v) { volumi[nome] = v; memoria.scrivi('volumi', volumi); if (!ctx) return; if (nome === 'master') master.gain.value = v; else if (bus[nome]) bus[nome].gain.value = v; },
    effetto(nome) {
      if (!avvia()) return;
      const A = dAudio;
      if (nome === 'dosso') tono(A.dosso.f, A.dosso.durata_s, A.dosso.livello, 'sine');
      else if (nome === 'urto') soffio(0.18, A.urto.livello, 180);
      else if (nome === 'freccia') tono(900, 0.04, 0.15, 'square');
      else if (nome === 'ok') { tono(660, 0.1, 0.2); tono(880, 0.12, 0.2, 'sine', null, 0.1); }
    },
    /** Aggiornamento a ogni frame: stato del mezzo e del meteo. */
    frame(v, meteo, sirenaAcc, vistaDentro) {
      if (!ctx || !attivo) return;
      const t = ctx.currentTime, M = dAudio.motore, k = Math.min(1, Math.abs(v.vel) / 24);
      nodi.motore.o.frequency.setTargetAtTime(M.f_min + (M.f_max - M.f_min) * (0.15 + 0.85 * k) * (1 + 0.2 * v.accelera), t, 0.08);
      nodi.motore.g.gain.setTargetAtTime(M.livello * (0.5 + 0.5 * k), t, 0.1);
      nodi.pioggia.g.gain.setTargetAtTime(meteo.pioggia * dAudio.pioggia.livello, t, 0.3);
      nodi.vento.g.gain.setTargetAtTime((meteo.vento * 0.8 + k * 0.2) * dAudio.vento.livello, t, 0.3);
      const S = dAudio.sirena, ciclo = (t % S.periodo_s) / S.periodo_s;
      nodi.sirena.o.frequency.setTargetAtTime(ciclo < 0.5 ? S.f1 : S.f2, t, 0.02);
      nodi.sirena.g.gain.setTargetAtTime(sirenaAcc ? 0.6 : 0, t, 0.06);
    }
  };
}
