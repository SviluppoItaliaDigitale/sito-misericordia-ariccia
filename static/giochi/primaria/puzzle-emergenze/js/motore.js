/* Puzzle delle emergenze: motore comune ai siti che lo usano.
   Scene, testi, fonti, logo e colori NON stanno qui: li dà ente/pacchetto.js, che ogni ente tiene per sé.
   Regola LIM: sintassi fino a Chrome 64, tutto si fa col solo tocco. Nessuna risorsa esterna; nel browser resta solo l'impronta dell'ultima mescolata. */
(function () {
  'use strict';
  var ENTE = window.PUZZLE_ENTE;
  var $ = function (id) { return document.getElementById(id); };
  var LIVELLI = [{ n: 2, nome: 'Facilissimo' }, { n: 3, nome: 'Facile' }, { n: 4, nome: 'Medio' }, { n: 6, nome: 'Difficile' }, { n: 8, nome: 'Esperto' }];
  var ZOOM = [1, 1.35, 1.8, 2.4, 3.2], MARGINE = 0.3, LATO = 4 / 3, ALTO = 0.84;   // LATO e ALTO: proporzioni dell'immagine e delle caselle del vassoio
  var scelta = { scena: 0, livello: 1 }, tema = '';   // tema: gruppo di scene mostrato, '' = tutte
  var S = null;            // partita in corso
  var generazione = 0;     // cresce a ogni partita: ciò che arriva in ritardo dalla precedente si ignora
  var M = {};              // misure della pagina
  var immagini = {};       // scene già caricate
  var presa = null;        // trascinamento in corso
  var ultimaPresa = 0, suoniAccesi = false, audio = null, orologio = 0, attesaFine = 0, attesaMisure = 0;

  // ---- utilità
  function crea(tag, classe, testo) { var e = document.createElement(tag); if (classe) e.className = classe; if (testo !== undefined) e.textContent = testo; return e; }
  function ridotto() {
    var h = document.documentElement;
    return (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) || h.classList.contains('a11y-pause-anim') || h.classList.contains('a11y-pause-animations');
  }
  // Numero a caso da 0 a n-1, senza seme e senza preferenze; se il browser non ha «crypto» si usa Math.random.
  function caso(n) {
    var c = window.crypto || window.msCrypto, v, giri = 0, tetto = Math.floor(4294967296 / n) * n;
    try { if (c && c.getRandomValues) { v = new Uint32Array(1); do { c.getRandomValues(v); } while (v[0] >= tetto && ++giri < 50); return v[0] % n; } } catch (e) { /* si prosegue con Math.random */ }
    return Math.floor(Math.random() * n);
  }
  function mescola(a) { for (var i = a.length - 1; i > 0; i--) { var j = caso(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  // Impronta dell'ultima mescolata di ogni immagine e livello: in memoria e, se il browser lo permette, fra un'apertura e l'altra.
  // Con l'archivio negato la tiene la voce di cronologia della scheda, che resta dopo una ricarica della pagina.
  // È un codice breve sull'ordine dei pezzi: niente sulla persona né sulla partita.
  var ULTIME = {}, CHIAVE = 'puzzle-emergenze-' + ENTE.id;
  // Le due copie portano l'ora: si legge prima la più vecchia, così vince sempre la più recente.
  function prendi(o) { if (o) for (var k in o) if (typeof o[k] === 'string') ULTIME[k] = o[k]; }
  (function () {
    var a = null, c = null;
    try { a = JSON.parse(window.localStorage.getItem(CHIAVE)); } catch (e) { /* archivio negato o rovinato */ }
    try { c = window.history.state && window.history.state[CHIAVE]; } catch (e) { /* senza cronologia */ }
    if (a && c && a.ora > c.ora) { prendi(c); prendi(a); } else { prendi(a); prendi(c); }
  })();
  function conserva() {
    var s, tutto = Object.assign({}, ULTIME, { ora: Date.now() }), fatto = false;
    try { window.localStorage.setItem(CHIAVE, JSON.stringify(tutto)); fatto = true; } catch (e) { /* archivio negato o pieno: si usa la cronologia */ }
    try {
      s = window.history.state; if (fatto && !(s && s[CHIAVE])) return;
      s = Object.assign({}, s); if (fatto) delete s[CHIAVE]; else s[CHIAVE] = tutto;
      window.history.replaceState(s, '');
    } catch (e) { /* resta la memoria */ }
  }
  function impronta(a) { for (var h = 2166136261, i = 0; i < a.length; i++) h = Math.imul(h ^ (a[i] + 1), 16777619); return (h >>> 0).toString(36); }
  // Ordine del vassoio: sempre nuovo, mai uguale a quello di prima per la stessa immagine e lo stesso livello.
  // Nessun pezzo resta al numero che avrebbe nell'immagine, quindi non è mai già in ordine.
  function mescolaTutto(quanti, scena) {
    var a = [], i, fissi, k = scena + '-' + quanti, nuova, giri = 0;
    for (i = 0; i < quanti; i++) a.push(i);
    do { mescola(a); fissi = false; for (i = 0; i < quanti; i++) if (a[i] === i) fissi = true; nuova = impronta(a); } while ((fissi || nuova === ULTIME[k]) && ++giri < 300);
    // Via di riserva, se la casualità del browser è guasta: i pezzi scalano di uno o più posti, quindi nessuno è al suo e l'ordine è un altro.
    for (var passo = 1; (fissi || nuova === ULTIME[k]) && passo < quanti; passo++) { for (i = 0; i < quanti; i++) a[i] = (i + passo) % quanti; fissi = false; nuova = impronta(a); }
    ULTIME[k] = nuova;
    conserva();
    return a;
  }
  function anno() {
    try { return new Intl.DateTimeFormat('it-IT', { timeZone: 'Europe/Rome', year: 'numeric' }).format(new Date()).replace(/\D/g, ''); } catch (e) { return String(new Date().getFullYear()); }
  }
  function dice(t) { $('messaggio').textContent = t; }
  function dpr() { return Math.min(3, window.devicePixelRatio || 1); }
  function fuoco(e) { if (!e) return; try { e.focus({ preventScroll: true }); } catch (x) { e.focus(); } }
  function riga(id) { return Math.floor(id / S.n); }
  function colonna(id) { return id % S.n; }
  function plurale(n, uno, molti) { return n + ' ' + (n === 1 ? uno : molti); }

  // ---- suoni: pochi toni calcolati al momento, spenti finché non li accende chi gioca
  function suona(note) {
    if (!suoniAccesi) return;
    try {
      if (!audio) audio = new (window.AudioContext || window.webkitAudioContext)();
      if (audio.state === 'suspended') audio.resume();
      var t = audio.currentTime + 0.02;
      note.forEach(function (q) {
        var o = audio.createOscillator(), g = audio.createGain();
        o.type = q[3] || 'triangle'; o.frequency.value = q[0];
        g.gain.setValueAtTime(0.0001, t + q[1]); g.gain.exponentialRampToValueAtTime(0.16, t + q[1] + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + q[1] + q[2]);
        o.connect(g); g.connect(audio.destination); o.start(t + q[1]); o.stop(t + q[1] + q[2] + 0.05);
      });
    } catch (e) { suoniAccesi = false; segnaSuoni(); }
  }
  var PRENDI = [[420, 0, 0.07]], GIUSTO = [[587, 0, 0.1], [880, 0.07, 0.18]], TORNA = [[240, 0, 0.12, 'sine']], FESTA = [[523, 0, 0.18], [659, 0.14, 0.18], [784, 0.28, 0.2], [1047, 0.44, 0.5]];
  function segnaSuoni() {
    var b = $('gioco-suoni-btn');
    b.setAttribute('aria-pressed', String(suoniAccesi));
    b.querySelector('i').className = 'bi ' + (suoniAccesi ? 'bi-volume-up-fill' : 'bi-volume-mute-fill');
  }

  // ---- sagome a incastro: ogni bordo interno ha una linguetta sola, condivisa dai due pezzi vicini
  function bordo() { var c = function (a) { return (Math.random() * 2 - 1) * a; }; return { s: Math.random() < 0.5 ? -1 : 1, a: c(0.03), b: c(0.06), c: c(0.025), d: c(0.03), e: c(0.03) }; }
  function bordi(n) {
    var o = [], v = [], r, c;
    for (r = 0; r <= n; r++) { o.push([]); for (c = 0; c < n; c++) o[r].push(r === 0 || r === n ? null : bordo()); }
    for (r = 0; r < n; r++) { v.push([]); for (c = 0; c <= n; c++) v[r].push(c === 0 || c === n ? null : bordo()); }
    return { o: o, v: v };
  }
  function punti(e, L, m) {
    var t = 0.094 * m, x = L / 2 + e.b * m, d = e.d * m, c = e.c * m, s = e.s;
    return [[0, 0], [0.2 * L, s * e.a * m], [x + d, s * (c - t)], [x - t, s * (c + t)], [x - 2 * t - d, s * (c + 3 * t)], [x + 2 * t - d, s * (c + 3 * t)], [x + t, s * (c + t)], [x + d, s * (c - t)], [0.8 * L, s * e.e * m], [L, 0]];
  }
  // verso: 1 da sinistra a destra o dall'alto in basso, -1 al contrario; asse 'x' o 'y'
  function lato(g, e, x, y, L, m, asse, verso) {
    if (!e) { if (asse === 'x') g.lineTo(x + (verso > 0 ? L : 0), y); else g.lineTo(x, y + (verso > 0 ? L : 0)); return; }
    var p = punti(e, L, m).map(function (q) { return asse === 'x' ? [x + q[0], y + q[1]] : [x + q[1], y + q[0]]; });
    if (verso < 0) p.reverse();
    for (var i = 1; i < 10; i += 3) g.bezierCurveTo(p[i][0], p[i][1], p[i + 1][0], p[i + 1][1], p[i + 2][0], p[i + 2][1]);
  }
  function sagoma(g, r, c, w, h, x, y) {
    var m = Math.min(w, h), B = S.bordi;
    g.beginPath(); g.moveTo(x, y);
    lato(g, B.o[r][c], x, y, w, m, 'x', 1);
    lato(g, B.v[r][c + 1], x + w, y, h, m, 'y', 1);
    lato(g, B.o[r + 1][c], x, y + h, w, m, 'x', -1);
    lato(g, B.v[r][c], x, y, h, m, 'y', -1);
    g.closePath();
  }
  // Disegna un pezzo con la cella (w x h) in (x, y); «f» è l'immagine già disegnata alla misura che serve.
  function pezzo(g, f, r, c, w, h, x, y, posato) {
    var m = Math.min(w, h), o = MARGINE * m, W = w * S.n, H = h * S.n;
    var x0 = Math.max(0, c * w - o), y0 = Math.max(0, r * h - o), x1 = Math.min(W, (c + 1) * w + o), y1 = Math.min(H, (r + 1) * h + o);
    g.save();
    sagoma(g, r, c, w, h, x, y); g.clip();
    g.drawImage(f, x0 / W * f.width, y0 / H * f.height, (x1 - x0) / W * f.width, (y1 - y0) / H * f.height, x + x0 - c * w, y + y0 - r * h, x1 - x0, y1 - y0);
    var sp = Math.max(1, m * (posato ? 0.018 : 0.035));
    g.lineWidth = sp * 2;
    g.translate(sp * 0.5, sp * 0.5); g.strokeStyle = posato ? 'rgba(255,255,255,.28)' : 'rgba(255,255,255,.6)'; g.stroke();
    g.translate(-sp, -sp); g.strokeStyle = posato ? 'rgba(0,15,40,.16)' : 'rgba(0,15,40,.34)'; g.stroke();
    g.restore();
    sagoma(g, r, c, w, h, x, y); g.lineWidth = Math.max(0.75, m * 0.008); g.strokeStyle = posato ? 'rgba(0,20,50,.3)' : 'rgba(0,20,50,.75)'; g.stroke();
  }

  // ---- immagine: la scena è vettoriale e si disegna ogni volta alla misura dello schermo
  function carica(i, poi, guasto) {
    var s = ENTE.scene[i];
    if (immagini[s.id]) { poi(immagini[s.id]); return; }
    var im = new Image();
    im.onload = function () { immagini[s.id] = im; poi(im); };
    im.onerror = guasto;
    im.src = ENTE.cartella + 'scene/' + s.id + '.svg?v=' + ENTE.versione;
  }
  function tela(w, h) { var c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; }
  function fondo() {
    var tetto = window.innerWidth * dpr() > 2200 ? 3840 : 2880;
    var serve = Math.min(tetto, Math.ceil(Math.max(M.w * S.zoom, S.n * M.posto / 1.3) * dpr()));
    if (!S.fondo || S.fondo.width !== serve) {
      if (S.fondo) S.fondo.width = 0;
      S.fondo = tela(serve, serve / LATO);
      S.fondo.getContext('2d').drawImage(S.img, 0, 0, S.fondo.width, S.fondo.height);
    }
    return S.fondo;
  }

  // ---- misure: tavolo e vassoio stanno insieme nello schermo, qualunque forma abbia
  function misure() {
    var g = $('game'), barra = $('gioco-barra'), sotto = 0;
    var nav = document.querySelector('.bottom-nav'); if (nav && nav.offsetHeight && getComputedStyle(nav).position === 'fixed') sotto = nav.offsetHeight;
    var larg = g.clientWidth, alto = window.innerHeight - (barra ? barra.offsetHeight : 0) - sotto - 12;
    var fianco = larg >= 600 && larg / alto > 1.12;
    g.classList.toggle('pz-fianco', fianco);
    var cor = Math.round(Math.max(9, Math.min(26, larg * 0.013))), firma = Math.round(Math.max(26, Math.min(56, larg * 0.032)));
    var sopra = $('strumenti').offsetHeight + $('stato').offsetHeight + 14, w, tw, th, posto, pag = 52;
    if (fianco) {
      w = Math.min((alto - sopra - firma - 2 * cor) * LATO, larg * 0.74 - 2 * cor);
      w = Math.max(256, Math.floor(w));
      tw = Math.min(larg - w - 2 * cor - 14, Math.max(230, w * 0.62, Math.min(380, larg * 0.36))); th = w / LATO + 2 * cor + firma;
      // la casella più grande con cui stanno insieme tutti i pezzi, o almeno ventiquattro
      for (posto = Math.min(Math.floor((tw - 12) / 2), Math.floor((th - pag - 12) / ALTO), 420); posto > 76; posto -= 2) if (Math.floor((tw - 12) / posto) * Math.floor((th - pag - 12) / (posto * ALTO)) >= Math.min(S.n * S.n, 24)) break;
    } else {
      w = Math.max(256, Math.floor(Math.min(larg - 2 * cor, (alto - sopra - firma - 2 * cor - pag - 110) * LATO)));
      tw = larg; posto = S.n === 2 ? 150 : S.n === 3 ? 110 : S.n === 4 ? 90 : 73;
      posto = Math.min(posto * Math.max(1, Math.min(1.8, larg / 600)), (larg - 12) / (S.n === 2 ? 2 : S.n === 3 ? 3 : S.n === 4 ? 4 : 5));
      th = Math.max(posto * ALTO + 12, alto - sopra - firma - 2 * cor - w / LATO - pag - 4);
    }
    var col = Math.max(1, Math.floor((tw - 12) / posto)), righe = Math.max(1, Math.floor((th - (fianco ? pag : 0) - 12) / (posto * ALTO)));
    if (S.n === 2) col = Math.min(col, righe > 1 ? 2 : 4);
    posto = Math.floor(posto);
    M = { w: w, h: w / LATO, cor: cor, firma: firma, tw: tw, th: fianco ? th : 0, posto: posto, alto: Math.floor(posto * ALTO), col: col, righe: righe, perPagina: col * righe, fianco: fianco };
  }
  function disponi() {
    // Se cambiano i posti per pagina, resta in vista il pezzo scelto o, se non c'è, il primo della pagina aperta
    var primo = S.scelto === null ? S.pagina * (M.perPagina || 1) : S.vassoio.indexOf(S.scelto);
    misure(); S.pagina = Math.floor(primo / M.perPagina);
    var c = $('cornice'), v = $('tavolo');
    c.style.width = (M.w + 2 * M.cor) + 'px'; c.style.padding = M.cor + 'px ' + M.cor + 'px 0';
    v.style.width = M.w + 'px'; v.style.height = M.h + 'px';
    $('firma').style.height = M.firma + 'px'; $('firma').style.fontSize = Math.max(11, Math.min(20, M.firma * 0.4)) + 'px';
    var va = $('area-vassoio'); va.style.width = M.fianco ? M.tw + 'px' : ''; va.style.minHeight = M.fianco ? M.th + 'px' : '';
    incornicia($('cornice-disegno'), M.w + 2 * M.cor, M.h + 2 * M.cor + M.firma, M.cor);
    piano(); vassoio();
  }
  // Cornice di microtesto con il nome dell'ente, il sito e l'anno corrente a Roma
  function incornicia(c, w, h, cor) {
    var d = dpr(), g, t = ENTE.micro.replace('{anno}', anno()), corpo = Math.max(4, cor * 0.42), lungo;
    c.width = Math.round(w * d); c.height = Math.round(h * d); c.style.width = w + 'px'; c.style.height = h + 'px';
    g = c.getContext('2d'); g.scale(d, d);
    g.fillStyle = ENTE.colori.cornice; g.fillRect(0, 0, w, h);
    g.fillStyle = ENTE.colori.filo; g.fillRect(cor - 2, cor - 2, w - 2 * cor + 4, 2); g.fillRect(cor - 2, cor - 2, 2, h - 2 * cor); g.fillRect(w - cor, cor - 2, 2, h - 2 * cor);
    g.font = '600 ' + corpo + 'px ' + ENTE.carattere; g.fillStyle = ENTE.colori.micro; g.textBaseline = 'middle';
    lungo = t; while (g.measureText(lungo).width < Math.max(w, h)) lungo += t;
    [[0, 0, 0, w], [w, 0, Math.PI / 2, h], [w, h, Math.PI, w], [0, h, -Math.PI / 2, h]].forEach(function (q) {
      g.save(); g.translate(q[0], q[1]); g.rotate(q[2]); g.beginPath(); g.rect(cor * 0.6, 0, q[3] - cor * 1.2, cor - 2); g.clip(); g.fillText(lungo, cor * 0.6, (cor - 2) / 2); g.restore();
    });
  }
  function piano() {
    var W = M.w * S.zoom, H = W / LATO, d = Math.min(dpr(), 3840 / W), c = $('disegno'), g, i;
    $('piano').style.width = W + 'px'; $('piano').style.height = H + 'px';
    c.width = Math.round(W * d); c.height = Math.round(H * d);
    g = c.getContext('2d'); g.scale(d, d);
    var f = fondo(), w = W / S.n, h = H / S.n;
    g.fillStyle = ENTE.colori.tavolo; g.fillRect(0, 0, W, H);
    if (S.guarda) { g.drawImage(f, 0, 0, W, H); return; }
    if (S.traccia) { g.globalAlpha = 0.24; g.drawImage(f, 0, 0, W, H); g.globalAlpha = 1; }
    for (i = 0; i < S.n * S.n; i++) if (!S.posati[i]) { sagoma(g, riga(i), colonna(i), w, h, colonna(i) * w, riga(i) * h); g.lineWidth = 1.2; g.strokeStyle = ENTE.colori.segno; g.stroke(); }
    for (i = 0; i < S.n * S.n; i++) if (S.posati[i]) pezzo(g, f, riga(i), colonna(i), w, h, colonna(i) * w, riga(i) * h, true);
  }
  function celle() {
    var p = $('celle'), i, b, lati = 100 / S.n;
    p.textContent = '';
    for (i = 0; i < S.n * S.n; i++) {
      b = crea('button', 'pz-cella'); b.type = 'button'; b.setAttribute('data-cella', i); b.tabIndex = i === S.cella ? 0 : -1;
      b.style.left = colonna(i) * lati + '%'; b.style.top = riga(i) * lati + '%'; b.style.width = lati + '%'; b.style.height = lati + '%';
      p.appendChild(b); nomeCella(i);
    }
  }
  function cella(i) { return $('celle').children[i]; }
  function nomeCella(i) {
    var b = cella(i);
    b.setAttribute('aria-label', 'Riga ' + (riga(i) + 1) + ', colonna ' + (colonna(i) + 1) + (S.posati[i] ? ', completata' : ', vuota'));
    b.classList.toggle('pz-piena', !!S.posati[i]);
  }

  // ---- vassoio a pagine
  function pagine() { return Math.max(1, Math.ceil(S.vassoio.length / M.perPagina)); }
  function tipo(id) { var r = riga(id), c = colonna(id), u = S.n - 1, b = (r === 0 || r === u ? 1 : 0) + (c === 0 || c === u ? 1 : 0); return b === 2 ? 'd’angolo' : b ? 'di bordo' : 'interno'; }
  function mini(id, lw, lh) {
    var w = Math.min((lw - 4) / (1 + 2 * 0.27 / LATO), (lh - 4) * LATO / (1 + 2 * 0.27)), h = w / LATO, d = dpr(), c = tela(lw * d, lh * d), g = c.getContext('2d');
    g.scale(d, d); pezzo(g, fondo(), riga(id), colonna(id), w, h, (lw - w) / 2, (lh - h) / 2, false);
    c.style.width = lw + 'px'; c.style.height = lh + 'px';
    return c;
  }
  function vassoio() {
    var v = $('vassoio'), da, i, b, id, c;
    S.pagina = Math.max(0, Math.min(S.pagina, pagine() - 1)); da = S.pagina * M.perPagina;
    v.textContent = ''; v.style.gridTemplateColumns = 'repeat(' + M.col + ', ' + M.posto + 'px)'; v.style.minHeight = (M.fianco ? 0 : Math.min(M.righe, Math.ceil(S.n * S.n / M.col)) * M.alto + 12) + 'px';
    for (i = da; i < Math.min(S.vassoio.length, da + M.perPagina); i++) {
      id = S.vassoio[i];
      b = crea('button', 'pz-pezzo' + (id === S.scelto ? ' pz-scelto' : '')); b.type = 'button'; b.setAttribute('data-pezzo', id);
      b.setAttribute('aria-pressed', String(id === S.scelto)); b.setAttribute('aria-label', 'Pezzo ' + S.numeri[id] + ', ' + tipo(id));
      b.style.width = M.posto + 'px'; b.style.height = M.alto + 'px'; b.tabIndex = -1;
      c = mini(id, M.posto - 4, M.alto - 4); c.setAttribute('aria-hidden', 'true'); b.appendChild(c); v.appendChild(b);
    }
    var attivo = v.querySelector('.pz-scelto') || v.firstElementChild; if (attivo) attivo.tabIndex = 0;
    var n = pagine(), p = $('pagine');
    p.style.visibility = n > 1 ? 'visible' : 'hidden'; $('quale-pagina').textContent = 'Pagina ' + (S.pagina + 1) + ' di ' + n;
    $('prima').disabled = S.pagina === 0; $('dopo').disabled = S.pagina >= n - 1;
  }
  function bottone(id) { return $('vassoio').querySelector('[data-pezzo="' + id + '"]'); }
  function gira(passo) { S.pagina += passo; vassoio(); var u = $(passo > 0 ? 'dopo' : 'prima'); if (u.disabled) fuoco($(passo > 0 ? 'prima' : 'dopo')); }

  function scegli(id, daTastiera) {
    if (S.guarda) guarda(false);
    togliSuggerimento();
    var era = S.scelto;
    S.scelto = era === id ? null : id;
    Array.prototype.forEach.call($('vassoio').children, function (b) { var si = Number(b.getAttribute('data-pezzo')) === S.scelto; b.classList.toggle('pz-scelto', si); b.setAttribute('aria-pressed', String(si)); b.tabIndex = si || (S.scelto === null && Number(b.getAttribute('data-pezzo')) === id) ? 0 : -1; });
    $('tavolo').classList.toggle('pz-aspetta', S.scelto !== null);
    if (S.scelto === null) { dice('Pezzo lasciato. Scegline un altro.'); return; }
    suona(PRENDI);
    dice('Pezzo ' + S.numeri[id] + ' scelto: tocca il suo posto.');
    if (daTastiera) { var i; if (S.posati[S.cella]) for (i = 0; i < S.n * S.n; i++) if (!S.posati[i]) { S.cella = i; break; } vai(S.cella); }
  }
  function vai(i) {
    Array.prototype.forEach.call($('celle').children, function (b, k) { b.tabIndex = k === i ? 0 : -1; });
    S.cella = i; fuoco(cella(i)); inVista(i);
  }
  function inVista(i) {
    var v = $('tavolo'), w = M.w * S.zoom / S.n, h = w / LATO, x = colonna(i) * w, y = riga(i) * h;
    if (x < v.scrollLeft) v.scrollLeft = x - 8; else if (x + w > v.scrollLeft + M.w) v.scrollLeft = x + w - M.w + 8;
    if (y < v.scrollTop) v.scrollTop = y - 8; else if (y + h > v.scrollTop + M.h) v.scrollTop = y + h - M.h + 8;
  }

  // ---- la regola del gioco: il pezzo si aggancia solo al suo posto, altrimenti torna nel vassoio
  function prova(id, i, daTastiera) {
    if (!S || S.finita || S.posati[id] || S.vassoio.indexOf(id) < 0) return false;
    if (i !== id) {
      S.tentativi++; suona(TORNA);
      dice(S.posati[i] ? 'Posto già completo: torna nel vassoio.' : 'Non è il suo posto: torna nel vassoio.');
      if (!ridotto()) { var b = cella(i); b.classList.remove('pz-no'); void b.offsetWidth; b.classList.add('pz-no'); }
      if (S.tentativi % 3 === 0 && window.GameCoach && window.GameCoach.hint) window.GameCoach.hint('Guarda la forma e i colori del pezzo. Il pulsante «Suggerimento» ti mostra il posto giusto.');
      return false;
    }
    var k = S.vassoio.indexOf(id);
    S.vassoio.splice(k, 1); S.posati[id] = true; S.scelto = null; S.cella = id;
    $('tavolo').classList.remove('pz-aspetta'); togliSuggerimento();
    if (window.GameCoach && window.GameCoach.clearHint) window.GameCoach.clearHint();
    suona(GIUSTO); piano(); vassoio(); nomeCella(id); avanzamento();
    if (!ridotto()) cella(id).classList.add('pz-si');
    if (!S.vassoio.length) { vinta(); return true; }
    dice('Giusto! ' + (S.vassoio.length === 1 ? 'Ne manca 1.' : 'Ne mancano ' + S.vassoio.length + '.'));
    if (daTastiera) { var v = $('vassoio'), b2 = v.children[Math.min(k - S.pagina * M.perPagina, v.children.length - 1)] || v.firstElementChild; if (b2) { Array.prototype.forEach.call(v.children, function (x) { x.tabIndex = x === b2 ? 0 : -1; }); fuoco(b2); } }
    return true;
  }
  function avanzamento() {
    var tot = S.n * S.n, fatti = tot - S.vassoio.length, p = $('progresso');
    $('conta').textContent = fatti + ' di ' + tot; p.setAttribute('aria-valuenow', fatti); p.setAttribute('aria-valuemax', tot); p.setAttribute('aria-valuetext', fatti + ' pezzi su ' + tot);
    p.firstElementChild.style.width = (100 * fatti / tot) + '%';
  }

  // ---- aiuti
  function togliSuggerimento() { var s = $('celle').querySelector('.pz-qui'); if (s) s.classList.remove('pz-qui'); }
  function suggerisci() {
    if (!S || S.finita) return;
    annulla();
    if (S.guarda) guarda(false);
    if (S.scelto === null) {
      var da = S.pagina * M.perPagina, qui = S.vassoio.slice(da, da + M.perPagina);
      scegli(qui[caso(qui.length)], false);
    } else if (!bottone(S.scelto)) { S.pagina = Math.floor(S.vassoio.indexOf(S.scelto) / M.perPagina); vassoio(); }
    var id = S.scelto;
    togliSuggerimento(); cella(id).classList.add('pz-qui'); inVista(id); S.aiuti++;
    Array.prototype.forEach.call($('celle').children, function (b, k) { b.tabIndex = k === id ? 0 : -1; }); S.cella = id;
    dice('Il pezzo ' + S.numeri[id] + ' va in riga ' + (riga(id) + 1) + ', colonna ' + (colonna(id) + 1) + '.');
  }
  function guarda(si) { S.guarda = si; $('guarda').setAttribute('aria-pressed', String(si)); $('tavolo').classList.toggle('pz-guarda', si); piano(); if (si) dice('Immagine completa. Toccala per continuare.'); else dice('Scegli un pezzo dal vassoio.'); }
  function traccia(si) { S.traccia = si; $('traccia').setAttribute('aria-pressed', String(si)); piano(); }
  function zoom(k) {
    k = Math.max(0, Math.min(ZOOM.length - 1, k));
    var v = $('tavolo'), cx = (v.scrollLeft + M.w / 2) / (M.w * S.zoom), cy = (v.scrollTop + M.h / 2) / (M.h * S.zoom);
    S.passo = k; S.zoom = ZOOM[k];
    $('livello').textContent = Math.round(S.zoom * 100) + '%'; $('meno').disabled = k === 0; $('piu').disabled = k === ZOOM.length - 1; $('intero').disabled = k === 0;
    piano(); vassoio();
    v.scrollLeft = cx * M.w * S.zoom - M.w / 2; v.scrollTop = cy * M.h * S.zoom - M.h / 2;
  }
  function tempo() { var m = Math.floor(S.secondi / 60), s = S.secondi % 60; $('tempo-testo').textContent = m + ':' + (s < 10 ? '0' : '') + s; }

  // ---- trascinamento con mouse, dito e penna; alternativa-al-trascinamento: tocca il pezzo, poi il posto (eventi «click»), o tastiera
  function inizia(e) {
    if (!S || S.finita || presa || (e.pointerType === 'mouse' && e.button !== 0) || e.isPrimary === false) return;
    var b = e.target.closest ? e.target.closest('.pz-pezzo') : null;
    if (!b) return;
    presa = { id: Number(b.getAttribute('data-pezzo')), dito: e.pointerId, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, mosso: false, rect: b.getBoundingClientRect() };
  }
  function solleva() {
    var id = presa.id, w = M.w * S.zoom / S.n, h = w / LATO, o = MARGINE * h, g, c = $('fantasma'), d = dpr(), r = presa.rect;
    if (S.guarda) guarda(false);
    if (S.scelto !== null && S.scelto !== id) scegli(S.scelto, false);
    presa.mosso = true;
    c.width = Math.round((w + 2 * o) * d); c.height = Math.round((h + 2 * o) * d); c.style.width = (w + 2 * o) + 'px'; c.style.height = (h + 2 * o) + 'px';
    g = c.getContext('2d'); g.scale(d, d); pezzo(g, fondo(), riga(id), colonna(id), w, h, o, o, false);
    // il pezzo resta sotto il dito nel punto in cui è stato preso
    var f = (presa.x0 - r.left - r.width / 2) / r.width, k = (presa.y0 - r.top - r.height / 2) / r.height;
    presa.dx = f * w; presa.dy = k * h; presa.mw = w / 2 + o; presa.mh = h / 2 + o;
    c.classList.remove('pz-rientro'); c.style.display = 'block';
    var b = bottone(id); if (b) b.classList.add('pz-via');
    document.documentElement.classList.add('pz-trascina'); suona(PRENDI);
  }
  function porta() { $('fantasma').style.transform = 'translate(' + (presa.x - presa.dx - presa.mw) + 'px,' + (presa.y - presa.dy - presa.mh) + 'px)'; }
  function muovi(e) {
    if (!presa || e.pointerId !== presa.dito) return;
    presa.x = e.clientX; presa.y = e.clientY;
    if (!presa.mosso) { if (Math.abs(presa.x - presa.x0) + Math.abs(presa.y - presa.y0) < 7) return; solleva(); ai_bordi(); }
    if (e.cancelable) e.preventDefault();
    porta();
  }
  // Con il tavolo ingrandito, vicino al bordo la vista scorre da sola
  function ai_bordi() {
    if (!presa || !presa.mosso) return;
    if (S.zoom > 1) {
      var v = $('tavolo'), r = v.getBoundingClientRect(), z = 34, p = 9;
      if (presa.x > r.left - 10 && presa.x < r.right + 10 && presa.y > r.top - 10 && presa.y < r.bottom + 10) {
        if (presa.x < r.left + z) v.scrollLeft -= p; else if (presa.x > r.right - z) v.scrollLeft += p;
        if (presa.y < r.top + z) v.scrollTop -= p; else if (presa.y > r.bottom - z) v.scrollTop += p;
      }
    }
    window.requestAnimationFrame(ai_bordi);
  }
  function sotto(x, y) {
    var r = $('tavolo').getBoundingClientRect(), p = $('piano').getBoundingClientRect(), c, q;
    if (x < r.left || x > r.right || y < r.top || y > r.bottom) return -1;
    c = Math.floor((x - p.left) / p.width * S.n); q = Math.floor((y - p.top) / p.height * S.n);
    return c < 0 || q < 0 || c >= S.n || q >= S.n ? -1 : q * S.n + c;
  }
  function lascia(e) {
    if (!presa || e.pointerId !== presa.dito) return;
    var p = presa, i, j;
    if (!p.mosso) { presa = null; return; }
    p.x = e.clientX; p.y = e.clientY;
    i = sotto(p.x - p.dx, p.y - p.dy); j = sotto(p.x, p.y);   // centro del pezzo, poi punta del dito
    ultimaPresa = Date.now();
    if (i === p.id || j === p.id) { annulla(); prova(p.id, p.id, false); return; }
    rientra(p);
    if (i >= 0 || j >= 0) prova(p.id, i >= 0 ? i : j, false); else { suona(TORNA); dice('Il pezzo è tornato nel vassoio.'); }
  }
  function rientra(p) {
    var c = $('fantasma'), b = bottone(p.id), r = b && b.getBoundingClientRect(), g = generazione;
    if (!r || ridotto()) { annulla(); return; }
    presa = null; document.documentElement.classList.remove('pz-trascina');
    c.classList.add('pz-rientro');
    c.style.transform = 'translate(' + (r.left + r.width / 2 - p.mw) + 'px,' + (r.top + r.height / 2 - p.mh) + 'px) scale(.5)';
    setTimeout(function () { if (!presa && g === generazione) annulla(); }, 230);
  }
  // Chiude qualunque trascinamento: il pezzo è sempre rimasto nell'elenco del vassoio, quindi non si perde mai
  function annulla() {
    presa = null; $('fantasma').style.display = 'none'; $('fantasma').classList.remove('pz-rientro'); document.documentElement.classList.remove('pz-trascina');
    Array.prototype.forEach.call(document.querySelectorAll('.pz-via'), function (b) { b.classList.remove('pz-via'); });
  }

  // ---- schermate
  function mostra(quale) { ['intro', 'game', 'end'].forEach(function (k) { $(k).hidden = k !== quale; }); document.body.classList.toggle('pz-gioca', quale === 'game'); document.body.classList.toggle('pz-finita', quale === 'end'); }
  function inCima(e) { var b = $('gioco-barra'); window.scrollTo(0, Math.max(0, e.getBoundingClientRect().top + window.pageYOffset - (b ? b.offsetHeight : 0) - 12)); }
  function partita(scena, livello) {
    var g = ++generazione, n = LIVELLI[livello].n, i;
    annulla(); clearTimeout(attesaFine); clearInterval(orologio);
    scelta.scena = scena; scelta.livello = livello;
    $('conferma').hidden = true; $('nuova').setAttribute('aria-expanded', 'false');
    S = null; mostra('game'); $('carica').hidden = false; $('carica').textContent = 'Preparo il puzzle…'; $('campo').style.visibility = 'hidden'; $('game').setAttribute('data-stato', 'carica');
    $('quale').textContent = ENTE.scene[scena].titolo;
    carica(scena, function (im) {
      if (g !== generazione) return;
      S = { scena: scena, livello: livello, n: n, img: im, bordi: bordi(n), vassoio: mescolaTutto(n * n, ENTE.scene[scena].id), numeri: {}, posati: {}, scelto: null, pagina: 0, cella: 0, zoom: 1, passo: 0, tentativi: 0, aiuti: 0, secondi: 0, tempo: $('tempo').getAttribute('aria-pressed') === 'true', guarda: false, traccia: n <= 3, finita: false, fondo: null };
      for (i = 0; i < n * n; i++) S.numeri[S.vassoio[i]] = i + 1;
      $('guarda').setAttribute('aria-pressed', 'false'); $('tavolo').classList.remove('pz-guarda', 'pz-aspetta'); $('traccia').setAttribute('aria-pressed', String(S.traccia));
      $('livello').textContent = '100%'; $('meno').disabled = $('intero').disabled = true; $('piu').disabled = false; $('tavolo').scrollLeft = $('tavolo').scrollTop = 0;
      $('tavolo').setAttribute('aria-label', 'Tavolo del puzzle «' + ENTE.scene[scena].titolo + '», ' + n + ' righe per ' + n + ' colonne. Con più e meno cambi lo zoom, con le frecce cambi posto.');
      $('carica').hidden = true; $('campo').style.visibility = '';
      celle(); avanzamento(); tempo(); disponi();
      $('game').setAttribute('data-stato', 'gioca'); $('game').setAttribute('data-partita', g);
      dice('Scegli un pezzo, poi il suo posto.');
      fuoco($('vassoio').firstElementChild); inCima($('game'));
      orologio = setInterval(function () { if (S && !S.finita && !document.hidden) { S.secondi++; tempo(); } }, 1000);
    }, function () {
      if (g !== generazione) return;
      $('game').setAttribute('data-stato', 'guasto');
      $('carica').textContent = 'L’immagine non si è caricata. Controlla la connessione, poi premi «Nuova partita» o scegline un’altra.';
    });
  }
  function vinta() {
    var g = generazione;
    S.finita = true; clearInterval(orologio); $('game').setAttribute('data-stato', 'vinta');
    dice('Puzzle completato!'); suona(FESTA);
    attesaFine = setTimeout(function () { if (g === generazione) fine(); }, ridotto() ? 0 : 900);
  }
  function fine() {
    var s = ENTE.scene[S.scena], tot = S.n * S.n, a;
    mostra('end');
    $('fine-titolo').textContent = 'Puzzle completato: ' + s.titolo;
    $('fine-testo').textContent = 'Hai messo a posto ' + tot + ' pezzi' + (S.aiuti ? ' con ' + plurale(S.aiuti, 'suggerimento', 'suggerimenti') : ' senza suggerimenti') + (S.tempo ? ' in ' + (S.secondi >= 60 ? plurale(Math.floor(S.secondi / 60), 'minuto', 'minuti') + ' e ' : '') + plurale(S.secondi % 60, 'secondo', 'secondi') : '') + '.';
    $('consiglio').textContent = s.consiglio;
    a = $('fonte'); a.textContent = s.fonte.nome; a.href = s.fonte.url;
    $('anche').hidden = !s.fonte2; if (s.fonte2) { a = $('fonte2'); a.textContent = s.fonte2.nome; a.href = s.fonte2.url; }
    $('difficile').hidden = S.livello >= LIVELLI.length - 1;
    if (S.livello < LIVELLI.length - 1) $('difficile').textContent = 'Stessa immagine, ' + LIVELLI[S.livello + 1].n * LIVELLI[S.livello + 1].n + ' pezzi';
    quadro(); fuoco($('fine-titolo')); inCima($('end'));
  }
  function quadro() {
    var s = ENTE.scene[S.scena], box = $('quadro'), W = box.clientWidth, H = Math.min(window.innerHeight * 0.66, W / LATO), w = Math.min(W, H * LATO), cor = Math.max(9, Math.round(w * 0.016)), f = Math.max(26, Math.round(w * 0.045)), d = dpr(), c = $('quadro-disegno'), g;
    var iw = w - 2 * cor, ih = iw / LATO;
    incornicia(c, w, ih + 2 * cor + f, cor); g = c.getContext('2d'); g.drawImage(S.img, cor, cor, iw, ih);
    c.setAttribute('aria-label', s.alt);
    var fi = $('quadro-firma'); fi.style.width = w + 'px'; fi.style.height = f + 'px'; fi.style.marginTop = -(f + cor) + 'px'; fi.style.fontSize = Math.max(11, f * 0.42) + 'px';
  }

  // ---- avvio
  function segna(gruppo, k) { Array.prototype.forEach.call(gruppo.children, function (b, i) { b.setAttribute('aria-pressed', String(i === k)); }); }
  function firma(e) { var i = crea('img'); i.src = ENTE.logo; i.alt = ''; e.appendChild(i); e.appendChild(crea('span', '', ENTE.nome)); }
  // ---- temi, facoltativi: pulsanti che mostrano solo le scene di un gruppo. Con meno di due gruppi pieni la pagina resta com'è senza.
  function prossima(i) { var k = i, n = ENTE.scene.length; do { k = (k + 1) % n; } while (tema && ENTE.scene[k].gruppo !== tema && k !== i); return k; }
  function scegliScena(i) { scelta.scena = i; segna($('scene'), i); diTema(); }
  function diTema() {
    var b = $('temi').querySelector('[aria-pressed="true"]'), q;
    if (!b) return;
    q = Number(b.querySelector('span').textContent);
    $('temi-stato').textContent = b.firstChild.textContent.trim() + ': ' + q + (q === 1 ? ' immagine' : ' immagini') + '. Scelta: ' + ENTE.scene[scelta.scena].titolo + '.';
  }
  function filtra(id) {
    var primo = -1;
    tema = id;
    Array.prototype.forEach.call($('scene').children, function (b, i) { var si = !id || ENTE.scene[i].gruppo === id; b.hidden = !si; if (si && primo < 0) primo = i; });
    Array.prototype.forEach.call($('temi').children, function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-tema') === id)); });
    scegliScena($('scene').children[scelta.scena].hidden ? primo : scelta.scena);
  }
  function temi() {
    var g = $('temi'), quante = {}, pieni;
    ENTE.scene.forEach(function (s) { if (s.gruppo) quante[s.gruppo] = (quante[s.gruppo] || 0) + 1; });
    pieni = (ENTE.gruppi || []).filter(function (x) { return quante[x.id]; });
    if (pieni.length < 2) return;
    [{ id: '', titolo: 'Tutte' }].concat(pieni).forEach(function (x) {
      var b = crea('button', 'pz-tema', x.titolo + ' '); b.type = 'button'; b.setAttribute('data-tema', x.id); b.setAttribute('aria-pressed', String(!x.id));
      b.appendChild(crea('span', '', String(x.id ? quante[x.id] : ENTE.scene.length))); b.appendChild(crea('span', 'visually-hidden', ' immagini'));
      b.addEventListener('click', function () { filtra(x.id); }); g.appendChild(b);
    });
    g.hidden = false; $('temi-stato').hidden = false; diTema();
  }
  function prepara() {
    var gi = $('scene'), gl = $('livelli'), fo = $('fonti'), viste = {};
    ENTE.scene.forEach(function (s, i) {
      var b = crea('button', 'pz-scena'), im = crea('img');
      b.type = 'button'; b.setAttribute('data-scena', s.id); im.setAttribute('loading', 'lazy'); im.src = ENTE.cartella + 'mini/' + s.id + '.jpg?v=' + ENTE.versione; im.alt = ''; im.width = 480; im.height = 360;
      b.appendChild(im); b.appendChild(crea('span', '', s.titolo)); b.addEventListener('click', function () { scegliScena(i); }); gi.appendChild(b);
      [s.fonte, s.fonte2].forEach(function (f) { if (f && !viste[f.url]) { viste[f.url] = 1; var li = crea('li'), a = crea('a', '', f.nome); a.href = f.url; li.appendChild(a); fo.appendChild(li); } });
    });
    LIVELLI.forEach(function (l, i) {
      var b = crea('button', 'pz-livello'); b.type = 'button'; b.setAttribute('data-livello', l.n * l.n);
      b.appendChild(crea('strong', '', l.n * l.n + ' pezzi')); b.appendChild(crea('small', '', l.nome)); b.addEventListener('click', function () { scelta.livello = i; segna(gl, i); }); gl.appendChild(b);
    });
    temi(); segna(gi, 0); segna(gl, 1); firma($('firma')); firma($('quadro-firma'));
    var r = document.documentElement.style; r.setProperty('--pz-1', ENTE.colori.primo); r.setProperty('--pz-2', ENTE.colori.scuro); r.setProperty('--pz-3', ENTE.colori.accento); r.setProperty('--pz-4', ENTE.colori.tenue);

    $('inizia').addEventListener('click', function () { partita(scelta.scena, scelta.livello); });
    $('continua').addEventListener('click', function () { if (!S) return; mostra('game'); disponi(); inCima($('game')); });
    $('cambia').addEventListener('click', scelte); $('fine-cambia').addEventListener('click', scelte);
    $('nuova').addEventListener('click', function () {
      if (!S || S.vassoio.length === S.n * S.n || S.finita) { partita(scelta.scena, scelta.livello); return; }
      var c = $('conferma'); c.hidden = !c.hidden; this.setAttribute('aria-expanded', String(!c.hidden)); if (!c.hidden) $('nuova-si').focus();
    });
    $('nuova-si').addEventListener('click', function () { partita(scelta.scena, scelta.livello); });
    $('nuova-no').addEventListener('click', function () { $('conferma').hidden = true; $('nuova').setAttribute('aria-expanded', 'false'); $('nuova').focus(); });
    $('ancora').addEventListener('click', function () { partita(S.scena, S.livello); });
    $('altra').addEventListener('click', function () { partita(prossima(S.scena), S.livello); });
    $('difficile').addEventListener('click', function () { partita(S.scena, S.livello + 1); });
    $('guarda').addEventListener('click', function () { if (S) { annulla(); guarda(!S.guarda); } });
    $('traccia').addEventListener('click', function () { if (S) traccia(!S.traccia); });
    $('aiuto').addEventListener('click', suggerisci);
    $('piu').addEventListener('click', function () { if (S) { annulla(); zoom(S.passo + 1); } });
    $('meno').addEventListener('click', function () { if (S) { annulla(); zoom(S.passo - 1); } });
    $('intero').addEventListener('click', function () { if (S) { annulla(); zoom(0); } });
    $('prima').addEventListener('click', function () { if (S) gira(-1); }); $('dopo').addEventListener('click', function () { if (S) gira(1); });
    $('gioco-suoni-btn').addEventListener('click', function () { suoniAccesi = !suoniAccesi; segnaSuoni(); suona(GIUSTO); });
    $('tempo').addEventListener('click', function () { var si = this.getAttribute('aria-pressed') !== 'true'; this.setAttribute('aria-pressed', String(si)); $('tempo-testo').hidden = !si; if (S) S.tempo = si; });

    $('altro').addEventListener('click', function () { var si = this.getAttribute('aria-expanded') !== 'true'; this.setAttribute('aria-expanded', String(si)); $('strumenti').classList.toggle('pz-tutti', si); if (S) { annulla(); disponi(); } });

    var v = $('vassoio'), p = $('celle');
    v.addEventListener('pointerdown', inizia);
    document.addEventListener('pointermove', muovi, { passive: false }); document.addEventListener('pointerup', lascia);
    document.addEventListener('pointercancel', function (e) { if (presa && e.pointerId === presa.dito) annulla(); });
    window.addEventListener('blur', function () { if (presa && presa.mosso) { annulla(); dice('Il pezzo è tornato nel vassoio.'); } });
    v.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    v.addEventListener('click', function (e) { var b = e.target.closest('.pz-pezzo'); if (!b || !S || S.finita || Date.now() - ultimaPresa < 350) return; scegli(Number(b.getAttribute('data-pezzo')), e.detail === 0); });
    p.addEventListener('click', function (e) {
      var b = e.target.closest('.pz-cella'), i; if (!b || !S || S.finita) return;
      if (S.guarda) { guarda(false); return; }
      i = Number(b.getAttribute('data-cella'));
      if (S.scelto === null) { if (Date.now() - ultimaPresa > 350) dice(S.posati[i] ? 'Questo posto è già completo.' : 'Prima scegli un pezzo dal vassoio.'); return; }
      prova(S.scelto, i, e.detail === 0);
    });
    // tasto tenuto premuto: un'azione sola
    $('game').addEventListener('keydown', function (e) { if (e.repeat && (e.key === 'Enter' || e.key === ' ')) e.preventDefault(); });
    v.addEventListener('keydown', function (e) {
      var b = e.target.closest('.pz-pezzo'); if (!b || !S) return;
      var passi = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: M.col, ArrowUp: -M.col }, k = S.vassoio.indexOf(Number(b.getAttribute('data-pezzo'))), q;
      if (e.key === 'Escape' && S.scelto !== null) { scegli(S.scelto, false); return; }
      if (!passi[e.key]) return;
      e.preventDefault(); q = Math.max(0, Math.min(S.vassoio.length - 1, k + passi[e.key]));
      if (Math.floor(q / M.perPagina) !== S.pagina) { S.pagina = Math.floor(q / M.perPagina); vassoio(); }
      q = bottone(S.vassoio[q]); Array.prototype.forEach.call(v.children, function (x) { x.tabIndex = x === q ? 0 : -1; }); fuoco(q);
    });
    p.addEventListener('keydown', function (e) {
      if (!S) return;
      var r = riga(S.cella), c = colonna(S.cella), u = S.n - 1;
      if (e.key === 'ArrowRight') c = Math.min(u, c + 1); else if (e.key === 'ArrowLeft') c = Math.max(0, c - 1); else if (e.key === 'ArrowDown') r = Math.min(u, r + 1); else if (e.key === 'ArrowUp') r = Math.max(0, r - 1);
      else if (e.key === 'Escape') { if (S.scelto !== null) { var id = S.scelto; scegli(id, false); fuoco(bottone(id) || v.firstElementChild); } return; }
      else if (e.key === '+') { zoom(S.passo + 1); inVista(S.cella); return; } else if (e.key === '-') { zoom(S.passo - 1); inVista(S.cella); return; } else if (e.key === '0') { zoom(0); return; }
      else return;
      e.preventDefault(); vai(r * S.n + c);
    });
    window.addEventListener('resize', function () {
      clearTimeout(attesaMisure);
      attesaMisure = setTimeout(function () {
        if (!S) return;
        annulla();
        if (!$('game').hidden) { disponi(); } else if (!$('end').hidden) quadro();
      }, 120);
    });
  }
  function scelte() {
    annulla(); clearTimeout(attesaFine);
    $('continua').hidden = !S || S.finita; scegliScena(scelta.scena); segna($('livelli'), scelta.livello);
    mostra('intro'); inCima($('scegli')); fuoco($('scegli'));
  }
  prepara();
})();
