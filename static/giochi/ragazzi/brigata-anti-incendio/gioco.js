/* Squadra antincendio — interfaccia del gioco.
 * Le regole stanno in motore.js, i testi e i dati in dati.js: qui solo schermate,
 * mappa, pannello, tastiera e scelta della stagione (sempre diversa).
 * JavaScript entro ECMAScript 2018 (regola LIM del sito). Nessun dato esce dal browser.
 */
(function () {
  'use strict';

  var D = window.BAI_DATI;
  var M = window.BAI_MOTORE;
  var W = M.W, H = M.H, GIORNI = M.GIORNI;

  var S = null;            // stato della partita
  var sel = -1;            // casella scelta
  var foc = 0;             // casella raggiungibile con Tab (roving tabindex)
  var ZOOM = [44, 56, 68];
  var zoomIdx = 1;
  var cellEls = [];
  var logIdx = 0;
  var cartaEsito = null;   // esito dell'ultima decisione, mostrato finché non si chiude
  var ultimaAzione = '';
  var sceltaSeme = null;
  var modo = 'aiuto';      // 'aiuto' (predefinita dal 17/12/2026) o 'libera'
  var MODO_CHIAVE = 'bai-modo-v1';
  var snapGiorno = null;   // copia della partita all'inizio della giornata (per «Rigioca la giornata»)
  var snapPrima = null;    // copia della giornata appena chiusa
  var percorso = {};       // caselle del percorso del fuoco, evidenziate dopo un'interruzione
  var cartaScartate = {};  // modalità con aiuto: risposte già provate e spiegate
  var cartaSpiega = null;  // modalità con aiuto: spiegazione della risposta appena provata

  function $(id) { return document.getElementById(id); }
  function esc(t) {
    return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function mostra(el) { el.classList.remove('hide'); }
  function nascondi(el) { el.classList.add('hide'); }
  function ridotto() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  var FONTI_ETICHETTE = {
    F1: 'legge 353/2000',
    F2: 'legge 353/2000, art. 10',
    F3: 'Protezione Civile, «In caso di incendio boschivo»',
    F4: 'Regione Lazio, numero unico di emergenza 112',
    F5: 'Io non rischio, «Incendi boschivi»',
    F6: 'Io non rischio, «Incendi boschivi»',
    F7: 'Regione Lazio, Campagna antincendio boschivo 2026',
    F8: 'D.Lgs. 1/2018, artt. 3 e 12'
  };
  function fontiTesto(codici) {
    var visti = {}, out = [];
    String(codici).split(',').forEach(function (c) {
      var e = FONTI_ETICHETTE[c.trim()];
      if (e && !visti[e]) { visti[e] = true; out.push(e); }
    });
    return out.join('; ');
  }

  /* ------------------------------------------------------------------ */
  /*  Scelta della stagione: mai la stessa di quelle giocate di recente   */
  /* ------------------------------------------------------------------ */
  var CHIAVE = 'bai-storico-v1';
  var STORICO_MAX = 8;
  var storicoMem = [];

  function leggiStorico() {
    try {
      var v = JSON.parse(window.localStorage.getItem(CHIAVE));
      if (Array.isArray(v)) return v;
    } catch (e) { /* archivio non disponibile: si usa la memoria della pagina */ }
    return storicoMem;
  }
  function scriviStorico(v) {
    storicoMem = v;
    try { window.localStorage.setItem(CHIAVE, JSON.stringify(v)); } catch (e) { /* ignorato */ }
  }

  var LET = { bosco: 'b', prato: 'p', coltivo: 'c', casa: 'C', borgo: 'B', lago: 'l', strada: 's', roccia: 'r' };
  function firmaTerreno(P) {
    return P.celle.map(function (c) { return LET[c.t] + c.h; });
  }
  function firmaMeteo(P) {
    var out = [], g;
    for (g = 1; g <= GIORNI; g++) { var m = P.meteo.giorni[g]; out.push(m.dir + '' + m.v + m.cond.charAt(0)); }
    return out;
  }
  function somiglianza(a, b) {
    var n = Math.min(a.length, b.length), k, uguali = 0;
    for (k = 0; k < n; k++) if (a[k] === b[k]) uguali++;
    return n ? uguali / n : 0;
  }
  function seme32() {
    try {
      if (window.crypto && window.crypto.getRandomValues) {
        var a = new Uint32Array(1);
        window.crypto.getRandomValues(a);
        return a[0] >>> 0;
      }
    } catch (e) { /* si ripiega sul generatore del browser */ }
    return ((Date.now() ^ Math.floor(Math.random() * 4294967296)) >>> 0);
  }

  /* Restituisce una partita nuova. Con ?seme=N (solo per le prove) usa quel seme e non lo ricorda. */
  function nuovaStagione(opz) {
    var m = /[?&]seme=(\d+)/.exec(window.location.search);
    if (opz && typeof opz.seme === 'number') return M.nuovaPartita(opz.seme, opz);
    if (m) return M.nuovaPartita(parseInt(m[1], 10) >>> 0, opz);
    var storico = leggiStorico();
    var migliore = null, mp = 9, tent;
    for (tent = 0; tent < 40; tent++) {
      var P = M.nuovaPartita(seme32(), opz);
      var ft = firmaTerreno(P), fm = firmaMeteo(P);
      var st = 0, sm = 0;
      storico.forEach(function (e) {
        st = Math.max(st, somiglianza(ft, e.t));
        sm = Math.max(sm, somiglianza(fm, e.m));
      });
      var punti = Math.max(st / 0.6, sm / 0.34);
      P.__firme = { t: ft, m: fm };
      if (punti < mp) { mp = punti; migliore = P; }
      if (punti <= 1) break;
    }
    var nuovo = storico.slice();
    nuovo.push({ t: migliore.__firme.t, m: migliore.__firme.m, s: migliore.seme });
    while (nuovo.length > STORICO_MAX) nuovo.shift();
    scriviStorico(nuovo);
    return migliore;
  }

  /* ------------------------------------------------------------------ */
  /*  Disegno delle caselle (SVG in linea, simboli definiti in index.html) */
  /* ------------------------------------------------------------------ */
  /* Colori di riserva sotto le sfumature definite in index.html (g-<terreno>) */
  var FILL = {
    bosco: '#5f8e3d', prato: '#dfc169', coltivo: '#c5c786', casa: '#bfcb92',
    borgo: '#d9cdb0', lago: '#3a78ab', strada: '#b9c08a', roccia: '#b3ab9b'
  };
  function BG(t) { return 'url(#g-' + t + ') ' + FILL[t]; }
  var VIC8 = [[0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1]];

  var G = {
    fiamme: function (n) {
      if (n <= 1) return '<use class="bai-fiamma bai-f1" href="#f-fiamma" x="19" y="19" width="62" height="62"/>';
      if (n === 2) return '<use class="bai-fiamma bai-f1" href="#f-fiamma" x="2" y="24" width="56" height="56"/><use class="bai-fiamma bai-f2" href="#f-fiamma" x="42" y="20" width="56" height="56"/>';
      return '<use class="bai-fiamma bai-f1" href="#f-fiamma" x="0" y="34" width="52" height="52"/><use class="bai-fiamma bai-f2" href="#f-fiamma" x="48" y="34" width="52" height="52"/><use class="bai-fiamma bai-f3" href="#f-fiamma" x="24" y="6" width="54" height="54"/>';
    },
    bordoFuoco: '<rect x="3" y="3" width="94" height="94" fill="none" stroke="#9d2a06" stroke-width="6" stroke-dasharray="12 7"/>',
    tag112: '<rect x="48" y="3" width="49" height="27" rx="3" fill="#fff" stroke="#17324d" stroke-width="3"/><text x="72.5" y="24" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="21" fill="#17324d">112</text>',
    spento: '<rect width="100" height="100" fill="#6f6a64" opacity=".72"/><circle cx="34" cy="40" r="13" fill="#4a4540" opacity=".8"/><circle cx="58" cy="30" r="16" fill="#4a4540" opacity=".8"/><circle cx="70" cy="56" r="12" fill="#4a4540" opacity=".8"/>',
    braci: '<circle class="bai-brace" cx="30" cy="76" r="6" fill="#ff7a1a" stroke="#ffd166" stroke-width="2"/><circle class="bai-brace bai-b2" cx="52" cy="84" r="6" fill="#ff7a1a" stroke="#ffd166" stroke-width="2"/><circle class="bai-brace bai-b3" cx="74" cy="76" r="6" fill="#ff7a1a" stroke="#ffd166" stroke-width="2"/>',
    bruciato: '<rect width="100" height="100" fill="url(#g-bruciato) #2c2925"/><g fill="#5a544c" opacity=".7"><circle cx="18" cy="70" r="3"/><circle cx="64" cy="18" r="2.5"/><circle cx="82" cy="78" r="3"/><circle cx="40" cy="90" r="2"/></g>',
    croce: '<path d="M8 8 L92 92 M92 8 L8 92" stroke="#bdb5a7" stroke-width="5" stroke-linecap="round"/><path d="M0 34 L34 0 M0 68 L68 0 M0 100 L100 0 M32 100 L100 32 M66 100 L100 66" stroke="#4d4841" stroke-width="3"/>',
    /* animazioni leggere: bagliore del fuoco, increspature del lago, fumo */
    bagliore: '<rect class="bai-bagliore" width="100" height="100" fill="url(#g-bagliore) #ff9a62"/>',
    onda: function (i) {
      return '<g class="bai-onda bai-o' + (i % 3) + '" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".55">' +
        '<path d="M-40 44 q10 -6 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0"/><path d="M-30 86 q10 -6 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0"/></g>' +
        '<ellipse class="bai-riflesso bai-o' + (i % 3) + '" cx="64" cy="22" rx="16" ry="3" fill="#fff" opacity=".35"/>';
    },
    fumo: function (i) {
      return '<g class="bai-fumo bai-o' + (i % 3) + '" fill="#d8d2c8"><circle cx="38" cy="58" r="10"/><circle cx="50" cy="48" r="13"/><circle cx="62" cy="58" r="9"/></g>';
    },
    taglio: '<path d="M-6 82 L106 22" stroke="#6e5a2c" stroke-width="28"/><path d="M-6 82 L106 22" stroke="#f6f1dd" stroke-width="19"/><path d="M-6 82 L106 22" stroke="#9c8a55" stroke-width="3" stroke-dasharray="9 7"/>',
    vasca: '<circle cx="50" cy="50" r="25" fill="#1e6fb0" stroke="#fff" stroke-width="5"/><path d="M50 32 C59 45 63 50 63 57 A13 13 0 0 1 37 57 C37 50 41 45 50 32 Z" fill="#fff"/>',
    rifornita: '<circle cx="50" cy="50" r="35" fill="none" stroke="#1e6fb0" stroke-width="5" stroke-dasharray="7 5"/>',
    vedetta: '<path d="M32 92 L43 48 H57 L68 92 M37 74 H63" stroke="#3d2c16" stroke-width="6" fill="none" stroke-linejoin="round"/><rect x="35" y="22" width="30" height="26" fill="#fff" stroke="#3d2c16" stroke-width="5"/><path d="M42 35 H58" stroke="#3d2c16" stroke-width="5"/>',
    staz: '<path d="M10 44 L50 14 L90 44 Z" fill="#b3261e"/><rect x="16" y="44" width="68" height="42" fill="#fff" stroke="#b3261e" stroke-width="5"/><text x="50" y="78" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="34" fill="#b3261e">D</text>',
    blocco: '<rect x="0" y="38" width="100" height="26" fill="#b3261e"/><path d="M8 64 L30 38 M32 64 L54 38 M56 64 L78 38 M80 64 L102 38" stroke="#fff" stroke-width="7"/>',
    fascia: '<rect x="6" y="6" width="88" height="88" fill="none" stroke="#fff" stroke-width="10" stroke-dasharray="14 8" stroke-dashoffset="2" opacity=".9"/><rect x="6" y="6" width="88" height="88" fill="none" stroke="#1b6b32" stroke-width="6" stroke-dasharray="14 8"/>',
    pattuglia: '<ellipse cx="50" cy="16" rx="17" ry="10" fill="#fff" stroke="#17324d" stroke-width="3.5"/><circle cx="50" cy="16" r="5" fill="#17324d"/>',
    prio: '<circle cx="50" cy="50" r="45" fill="none" stroke="#0b3d91" stroke-width="7"/><circle cx="50" cy="50" r="38" fill="none" stroke="#fff" stroke-width="3"/>',
    persona: function (stato) {
      var cx = 22, cy = 78, forma;
      if (stato === 'ignara') {
        forma = '<path d="M' + cx + ' ' + (cy - 20) + ' L' + (cx + 20) + ' ' + (cy + 14) + ' H' + (cx - 20) + ' Z" fill="#f2a900" stroke="#3d2c16" stroke-width="3" stroke-linejoin="round"/>' +
          '<text x="' + cx + '" y="' + (cy + 10) + '" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="22" fill="#3d2c16">!</text>';
      } else if (stato === 'allertata') {
        forma = '<circle cx="' + cx + '" cy="' + cy + '" r="17" fill="#fff" stroke="#0b4f8a" stroke-width="4"/>' +
          '<text x="' + cx + '" y="' + (cy + 8) + '" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="24" fill="#0b4f8a">i</text>';
      } else if (stato === 'evacuando') {
        forma = '<circle cx="' + cx + '" cy="' + cy + '" r="17" fill="#0b4f8a"/>' +
          '<path d="M' + (cx - 9) + ' ' + cy + ' H' + (cx + 8) + ' M' + (cx + 1) + ' ' + (cy - 8) + ' L' + (cx + 9) + ' ' + cy + ' L' + (cx + 1) + ' ' + (cy + 8) + '" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
      } else {
        forma = '<circle cx="' + cx + '" cy="' + cy + '" r="17" fill="#1b7f3a"/>' +
          '<path d="M' + (cx - 9) + ' ' + cy + ' L' + (cx - 2) + ' ' + (cy + 8) + ' L' + (cx + 10) + ' ' + (cy - 8) + '" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
      }
      return forma;
    },
    escursionisti: function (stato) {
      var col = stato === 'ignara' ? '#8a4b00' : '#1b7f3a';
      return '<circle cx="78" cy="76" r="19" fill="#fff" stroke="' + col + '" stroke-width="4"/>' +
        '<g style="color:' + col + '"><use href="#s-persona" x="62" y="60" width="32" height="32"/></g>' +
        (stato === 'ignara' ? '<text x="94" y="62" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="24" fill="#8a1c0c">!</text>' : '');
    }
  };

  function stradaCella(P, x, y) {
    if (x < 0 || y < 0 || x >= W || y >= H) return false;
    var t = P.celle[y * W + x];
    return t.t === 'strada';
  }
  function strada(P, i) {
    var c = P.celle[i], out = '', k;
    for (k = 0; k < VIC8.length; k++) {
      var dx = VIC8[k][0], dy = VIC8[k][1];
      if (!stradaCella(P, c.x + dx, c.y + dy)) continue;
      /* una diagonale si disegna solo se le due caselle accanto non sono strada */
      if (dx !== 0 && dy !== 0 && (stradaCella(P, c.x + dx, c.y) || stradaCella(P, c.x, c.y + dy))) continue;
      out += 'M50 50 L' + (50 + dx * 50) + ' ' + (50 + dy * 50) + ' ';
    }
    return '<path d="' + out + '" stroke="#8d8472" stroke-width="22" stroke-linecap="round" fill="none"/>' +
      '<path d="' + out + '" stroke="#faf7ee" stroke-width="13" stroke-linecap="round" fill="none"/>' +
      '<circle cx="50" cy="50" r="11" fill="#faf7ee" stroke="#8d8472" stroke-width="5"/>';
  }

  function svgCella(i) {
    var c = S.celle[i], p = [];
    p.push('<rect width="100" height="100" fill="' + BG(c.t) + '"/>');
    if (c.h > 0) p.push('<rect width="100" height="100" fill="#3b2f18" opacity="' + (c.h * 0.05) + '"/>');
    var visto = c.stato === 'fuoco' && c.vis;
    if (visto) p.push(G.bagliore);
    var opaco = c.stato === 'bruciato' ? ' opacity=".28"' : '';
    if (c.stato === 'bruciato') p.push(G.bruciato);
    if (c.t === 'strada') p.push('<g' + opaco + '>' + strada(S, i) + '</g>');
    else p.push('<g' + opaco + '><use href="#t-' + c.t + '" width="100" height="100"/></g>');
    if (c.t === 'lago' && c.stato !== 'bruciato') p.push(G.onda(i));
    if (c.stato === 'bruciato') { p.push(G.croce); p.push(G.fumo(i)); }
    if (c.stato === 'spento') { p.push(G.spento); if (c.braci > 0) { p.push(G.fumo(i)); p.push(G.braci); } }
    var vegetale = (c.t === 'bosco' || c.t === 'prato' || c.t === 'coltivo');
    if (c.taglio) p.push(G.taglio);
    if (c.fascia) p.push(G.fascia);
    if (c.staz) p.push(G.staz);
    if (c.vasca) { p.push(G.vasca); if (c.rifornita === S.giorno) p.push(G.rifornita); }
    if (c.vedetta) p.push(G.vedetta);
    if (c.blocco > 0) p.push(G.blocco);
    if (visto) { p.push(G.fiamme(c.int)); p.push(G.bordoFuoco); if (c.segn !== null) p.push(G.tag112); }
    if (c.pattuglia === S.giorno && S.giorno > 0) p.push(G.pattuglia);
    if (c.pers > 0 && c.stato === 'ok') p.push(G.persona(c.pstato));
    if (c.tur && c.stato !== 'bruciato') p.push(G.escursionisti(c.tur.stato));
    if (S.prio === i) p.push(G.prio);
    var k;
    for (k = 0; k < c.h; k++) p.push('<path d="M5 ' + (9 + k * 7) + ' H22" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".85"/><path d="M5 ' + (9 + k * 7) + ' H22" stroke="#3b2f18" stroke-width="3.5" stroke-linecap="round"/>');
    if (vegetale && c.stato === 'ok' && c.fuel > 0 && !c.taglio && !c.vasca) {
      for (k = 0; k < c.fuel; k++) p.push('<rect x="' + (60 + k * 12) + '" y="86" width="9" height="9" fill="#7a5a12" stroke="#fff" stroke-width="1.5"/>');
    }
    return '<svg viewBox="0 0 100 100" focusable="false" aria-hidden="true">' + p.join('') + '</svg>';
  }


  /* ------------------------------------------------------------------ */
  /*  Vista 3D (diorama): la casella resta lo stesso pulsante; il suolo è */
  /*  disegnato sulla faccia superiore e gli oggetti stanno in piedi come */
  /*  sagome che guardano chi gioca. Non cambia nulla del gioco.         */
  /* ------------------------------------------------------------------ */
  var VISTA_CHIAVE = 'bai-vista-v1';
  var PUO_3D = !!(window.CSS && CSS.supports && CSS.supports('transform-style', 'preserve-3d') &&
    CSS.supports('perspective', '100px'));
  var vista3d = PUO_3D;
  try { if (window.localStorage.getItem(VISTA_CHIAVE) === 'alto') vista3d = false; } catch (e) { /* ignorato */ }

  function svgSuolo(i) {
    var c = S.celle[i], p = [], k;
    var bruc = c.stato === 'bruciato';
    p.push('<rect width="100" height="100" fill="' + BG(c.t) + '"/>');
    if (c.h > 0 && c.t !== 'lago') p.push('<rect width="100" height="100" fill="#fff6d8" opacity="' + (c.h * 0.05) + '"/>');
    var visto = c.stato === 'fuoco' && c.vis;
    if (visto) p.push(G.bagliore);
    if (bruc) p.push(G.bruciato);
    var op = bruc ? ' opacity=".28"' : '';
    if (c.t === 'strada') p.push('<g' + op + '>' + strada(S, i) + '</g>');
    else if (c.t === 'prato' || c.t === 'lago') p.push('<g' + op + '><use href="#t-' + c.t + '" width="100" height="100"/></g>');
    else if (c.t === 'coltivo') p.push('<g stroke="#8f9350" stroke-width="2.5" opacity=".7"' + '><path d="M0 34 H100 M0 60 H100 M0 86 H100"/></g>');
    else if (c.t === 'borgo') p.push('<g stroke="#a99a7a" stroke-width="1.5" opacity=".7"><path d="M0 25 H100 M0 50 H100 M0 75 H100 M25 0 V25 M70 25 V50 M40 50 V75 M80 75 V100"/></g>');
    if (c.t === 'lago' && !bruc) p.push(G.onda(i));
    if (bruc) p.push(G.croce);
    if (c.stato === 'spento') { p.push(G.spento); if (c.braci > 0) p.push(G.braci); }
    var vegetale = (c.t === 'bosco' || c.t === 'prato' || c.t === 'coltivo');
    if (c.taglio) p.push(G.taglio);
    if (c.fascia) p.push(G.fascia);
    if (c.vasca) { p.push(G.vasca); if (c.rifornita === S.giorno) p.push(G.rifornita); }
    if (c.blocco > 0) p.push(G.blocco);
    if (visto) p.push(G.bordoFuoco);
    if (c.pattuglia === S.giorno && S.giorno > 0) p.push(G.pattuglia);
    if (S.prio === i) p.push(G.prio);
    for (k = 0; k < c.h; k++) p.push('<path d="M5 ' + (9 + k * 7) + ' H22" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".85"/><path d="M5 ' + (9 + k * 7) + ' H22" stroke="#3b2f18" stroke-width="3.5" stroke-linecap="round"/>');
    if (vegetale && c.stato === 'ok' && c.fuel > 0 && !c.taglio && !c.vasca) {
      for (k = 0; k < c.fuel; k++) p.push('<rect x="' + (60 + k * 12) + '" y="86" width="9" height="9" fill="#7a5a12" stroke="#fff" stroke-width="1.5"/>');
    }
    return '<svg class="bai-suolo" viewBox="0 0 100 100" focusable="false" aria-hidden="true">' + p.join('') + '</svg>';
  }

  /* x, y: punto d'appoggio in % della casella; l, a: larghezza e altezza in frazioni della casella */
  function su(x, y, l, a, inner, vb, cls) {
    return '<span class="bai-su' + (cls ? ' ' + cls : '') + '" style="left:' + x + '%;top:' + y + '%;width:' + Math.round(l * 100) + '%;height:' + Math.round(a * 100) + '%">' +
      '<svg viewBox="' + (vb || '0 0 100 100') + '" preserveAspectRatio="xMidYMax meet" focusable="false" aria-hidden="true">' + inner + '</svg></span>';
  }
  function og(nome) { return '<use href="#o-' + nome + '" width="100" height="100"/>'; }

  function sagome(i) {
    var c = S.celle[i], out = [];
    var bruc = c.stato === 'bruciato', spento = c.stato === 'spento';
    var visto = c.stato === 'fuoco' && c.vis;
    var libero = !(c.taglio || c.vasca || c.vedetta || c.staz);
    if (c.t === 'bosco' || c.t === 'coltivo') {
      if (bruc || spento) {
        out.push(su(32, 70, 0.42, 0.38, og('tronchi')));
        if (libero) out.push(su(70, 90, 0.42, 0.38, og('tronchi')));
      } else if (c.t === 'bosco') {
        out.push(su(27, 58, 0.56, 0.52, og('castagno')));
        out.push(su(74, 54, 0.56, 0.52, og('castagno')));
        if (libero) out.push(su(50, 88, 0.62, 0.58, og('castagno')));
      } else {
        out.push(su(27, 46, 0.42, 0.32, og('ulivo')));
        out.push(su(73, 46, 0.42, 0.32, og('ulivo')));
        if (libero) { out.push(su(27, 80, 0.42, 0.32, og('ulivo'))); out.push(su(73, 80, 0.42, 0.32, og('ulivo'))); }
      }
    }
    if (c.t === 'casa') out.push(su(50, 86, 0.84, 0.7, og('casa'), null, bruc ? 'bai-su-bruc' : ''));
    if (c.t === 'borgo') out.push(su(50, 92, 1.04, 0.8, og('borgo'), null, bruc ? 'bai-su-bruc' : ''));
    if (c.t === 'roccia') out.push(su(50, 84, 0.86, 0.56, og('roccia')));
    if (c.staz) out.push(su(50, 90, 0.82, 0.72, og('distaccamento')));
    if (c.vedetta) out.push(su(50, 80, 0.46, 0.72, og('vedetta')));
    if (bruc || (spento && c.braci > 0)) out.push(su(50, 62, 0.6, 0.6, G.fumo(i), null, 'bai-su-fumo'));
    if (visto) {
      out.push(su(50, 96, 1.04, 0.98, G.fiamme(c.int), null, 'bai-su-fuoco'));
      if (c.segn !== null) out.push(su(50, 99, 0.5, 0.27, G.tag112, '46 1 53 31'));
    }
    if (c.pers > 0 && c.stato === 'ok') out.push(su(22, 99, 0.36, 0.36, G.persona(c.pstato), '1 56 42 42'));
    if (c.tur && !bruc) {
      var col = c.tur.stato === 'ignara' ? '#8a4b00' : '#1b7f3a';
      out.push(su(80, 99, 0.3, 0.42, '<g style="color:' + col + '">' + og('escursionista') + '</g>' +
        (c.tur.stato === 'ignara' ? '<circle cx="86" cy="12" r="11" fill="#fff" stroke="#8a1c0c" stroke-width="3"/><text x="86" y="19" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="20" fill="#8a1c0c">!</text>' : '')));
    }
    return out.join('');
  }

  function applicaVista() {
    var cont = $('mappa-contenitore'), bt = $('z-vista');
    if (cont) cont.classList.toggle('bai-vista-3d', vista3d);
    if (bt) {
      if (PUO_3D) mostra(bt); else nascondi(bt);
      bt.setAttribute('aria-pressed', vista3d ? 'true' : 'false');
    }
  }

  /* Sui dispositivi lenti la mappa inclinata con i disegni animati scatta. Dopo ogni cambio della mappa
     in 3D si misurano 40 fotogrammi: se sono lenti, le animazioni della mappa si fermano
     (i disegni restano in piedi e colorati). */
  var campionando = false;
  function provaFluidita() {
    var cont = $('mappa-contenitore');
    if (campionando || !vista3d || !cont || cont.classList.contains('bai-quieto') || ridotto() || !window.requestAnimationFrame) return;
    campionando = true;
    var tempi = [], prima = 0;
    function passo(ora) {
      if (prima) tempi.push(ora - prima);
      prima = ora;
      if (tempi.length < 40) { window.requestAnimationFrame(passo); return; }
      campionando = false;
      tempi.sort(function (x, y) { return x - y; });
      if (tempi[20] > 22 && vista3d) cont.classList.add('bai-quieto');
    }
    window.requestAnimationFrame(passo);
  }

  /* Parole per descrivere una casella (etichetta vocale e pannello) */
  var STATO_PERSONE = {
    ignara: 'non sono state avvisate',
    allertata: 'sono state avvisate',
    evacuando: 'stanno evacuando',
    evacuata: 'sono al sicuro'
  };
  function parole(i, lungo) {
    var c = S.celle[i], out = [];
    out.push(D.TERRENI[c.t].nome);
    out.push('quota: ' + D.QUOTA[c.h]);
    var vegetale = (c.t === 'bosco' || c.t === 'prato' || c.t === 'coltivo');
    if (vegetale && c.stato === 'ok') out.push('vegetazione secca: ' + D.COMBUSTIBILE[c.fuel]);
    if (c.staz) out.push('distaccamento dei Vigili del Fuoco');
    if (c.taglio) out.push('viale tagliafuoco');
    if (c.vasca) out.push('punto d\'acqua' + (c.rifornita === S.giorno ? ' rifornito oggi' : ''));
    if (c.vedetta) out.push('posto di avvistamento');
    if (c.fascia) out.push('fascia di sicurezza attorno alla casa');
    if (c.blocco > 0) out.push('strada interrotta');
    if (c.pattuglia === S.giorno && S.giorno > 0) out.push('pattuglia di avvistamento oggi');
    if (c.stato === 'fuoco' && c.vis) out.push('INCENDIO in corso, intensità ' + c.int + ' su 3' + (c.segn !== null ? ', segnalato al 112' : ', non ancora segnalato'));
    if (c.stato === 'spento') out.push('zona spenta ma con braci: può riprendere');
    if (c.stato === 'bruciato') out.push('zona bruciata');
    if (c.pers > 0 && c.stato === 'ok') out.push(c.pers + ' persone, ' + STATO_PERSONE[c.pstato] + (c.necessita ? ' (alcune con specifiche necessità)' : ''));
    if (c.tur) out.push('gruppo di ' + c.tur.n + ' escursionisti ' + (c.tur.stato === 'ignara' ? 'non avvisati' : 'avvisati'));
    if (S.prio === i) out.push('segnalata alla sala operativa: vicino ci sono case e persone');
    if (lungo) out.push(c.rif ? 'riferimento per la telefonata: ' + c.rif : 'nessun riferimento vicino per la telefonata');
    return out;
  }

  /* ------------------------------------------------------------------ */
  /*  Costruzione e aggiornamento della mappa                            */
  /* ------------------------------------------------------------------ */
  function costruisciMappa() {
    var mappa = $('mappa');
    mappa.innerHTML = '';
    cellEls = [];
    var y, x;
    for (y = 0; y < H; y++) {
      var riga = document.createElement('div');
      riga.className = 'bai-riga';
      riga.setAttribute('role', 'row');
      for (x = 0; x < W; x++) {
        var i = y * W + x;
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'bai-cella';
        b.setAttribute('role', 'gridcell');
        b.setAttribute('data-i', String(i));
        b.setAttribute('tabindex', i === foc ? '0' : '-1');
        b.setAttribute('aria-selected', 'false');
        riga.appendChild(b);
        cellEls.push(b);
      }
      mappa.appendChild(riga);
    }
  }

  function aggiornaCelle() {
    var i;
    for (i = 0; i < cellEls.length; i++) {
      var b = cellEls[i];
      if (vista3d) {
        var c = S.celle[i];
        b.className = 'bai-cella bai-t-' + c.t + ' bai-h' + c.h + (c.stato === 'bruciato' ? ' bai-bruc' : '');
        b.innerHTML = '<span class="bai-lato bai-lato-e"></span><span class="bai-lato bai-lato-o"></span>' + svgSuolo(i) + sagome(i);
      } else {
        b.className = 'bai-cella';
        b.innerHTML = svgCella(i);
      }
      if (percorso[i]) b.className += ' bai-percorso';
      b.setAttribute('aria-label', M.nomeCasella(i) + ': ' + parole(i, false).join(', ') + (percorso[i] ? ', percorso del fuoco' : ''));
      b.setAttribute('aria-selected', i === sel ? 'true' : 'false');
      b.setAttribute('tabindex', i === foc ? '0' : '-1');
    }
    if (vista3d) provaFluidita();
  }

  function spostaFocus(i) {
    if (i < 0 || i >= W * H) return;
    cellEls[foc].setAttribute('tabindex', '-1');
    foc = i;
    cellEls[foc].setAttribute('tabindex', '0');
    cellEls[foc].focus();
  }

  function scegli(i, daTocco) {
    sel = i;
    foc = i;
    aggiornaCelle();
    pannello();
    if (daTocco) {
      var pan = $('azioni');
      if (pan && pan.scrollIntoView && window.innerWidth < 1000) {
        pan.scrollIntoView({ block: 'nearest', behavior: ridotto() ? 'auto' : 'smooth' });
      }
    }
  }

  function tastiera(e) {
    var t = e.target;
    if (!t || !t.classList || !t.classList.contains('bai-cella')) return;
    var i = parseInt(t.getAttribute('data-i'), 10);
    var x = i % W, y = Math.floor(i / W), n = -1;
    switch (e.key) {
      case 'ArrowRight': n = x < W - 1 ? i + 1 : i; break;
      case 'ArrowLeft': n = x > 0 ? i - 1 : i; break;
      case 'ArrowDown': n = y < H - 1 ? i + W : i; break;
      case 'ArrowUp': n = y > 0 ? i - W : i; break;
      case 'Home': n = y * W; break;
      case 'End': n = y * W + W - 1; break;
      default: return;
    }
    e.preventDefault();
    spostaFocus(n);
  }

  function impostaZoom(idx) {
    zoomIdx = Math.max(0, Math.min(ZOOM.length - 1, idx));
    $('mappa').style.setProperty('--cs', ZOOM[zoomIdx] + 'px');
    $('z-meno').setAttribute('aria-disabled', zoomIdx === 0 ? 'true' : 'false');
    $('z-piu').setAttribute('aria-disabled', zoomIdx === ZOOM.length - 1 ? 'true' : 'false');
  }
  function zoomPredefinito() {
    var cont = $('mappa-contenitore');
    var larg = cont ? cont.clientWidth : 0, k, best = 0;
    for (k = 0; k < ZOOM.length; k++) if (ZOOM[k] * W + 18 <= larg) best = k;
    return best;
  }

  /* ------------------------------------------------------------------ */
  /*  Barra della situazione, stato, cronaca                             */
  /* ------------------------------------------------------------------ */
  function testoVento(m) {
    return m.v === 0 ? 'calmo' : 'da ' + D.DIR_NOMI[m.dir] + ', ' + D.VENTO_NOMI[m.v];
  }
  function classePeric(m) { return 'bai-p-' + D.PERICOLO[M.pericolo(m)]; }
  function nomePeric(m) {
    var p = D.PERICOLO[M.pericolo(m)];
    return p.charAt(0).toUpperCase() + p.slice(1);
  }

  function hud() {
    var g = S.giorno;
    var m = S.meteo.giorni[g === 0 ? 1 : g];
    $('h-giorno').textContent = g === 0 ? 'Preparazione' : 'Giorno ' + g + ' di ' + GIORNI;
    $('h-azioni').textContent = S.pa + ' su ' + S.paMax;
    gettoni();
    $('h-vento').textContent = testoVento(m) + (g === 0 ? ' (previsto per il giorno 1)' : '');
    var fr = $('h-freccia-segno');
    fr.setAttribute('transform', 'rotate(' + (m.dir * 45) + ' 20 20)');
    fr.setAttribute('opacity', m.v === 0 ? '0.25' : '1');
    $('h-freccia').setAttribute('class', 'bai-vento-' + m.v);
    var pe = $('h-peric');
    pe.textContent = nomePeric(m);
    pe.className = classePeric(m);
    var cond = 'Condizione: ' + D.CONDIZIONI[m.cond] + '.';
    if (m.cond === 'secco') cond += ' Possibili fulmini senza pioggia: un incendio può nascere da solo.';
    if (m.cond === 'pioggia') cond += ' La pioggia rallenta e spegne gli incendi.';
    if (m.cond === 'caldo') cond += ' Caldo e vegetazione secca: il fuoco corre più veloce.';
    $('h-cond').textContent = cond;
    var pv = $('h-prev'), pet = $('h-prev-et');
    if (g === 0) {
      pet.textContent = 'Stagione prevista';
      pv.textContent = { normale: 'nella norma', calda: 'più calda del solito', variabile: 'variabile' }[S.meteo.tipo] || 'variabile';
      pv.className = '';
    } else if (g < GIORNI) {
      var d = S.meteo.giorni[g + 1];
      pet.textContent = 'Domani (previsione)';
      pv.textContent = testoVento(d) + ', ' + D.CONDIZIONI[d.cond].toLowerCase() + ', pericolosità ' + D.PERICOLO[M.pericolo(d)];
      pv.className = classePeric(d);
    } else {
      pet.textContent = 'Domani';
      pv.textContent = 'ultimo giorno della stagione';
      pv.className = '';
    }
  }

  function statoLista() {
    var ul = $('stato'), righe = [], avv = 0, seg = 0;
    S.celle.forEach(function (c) { if (c.stato === 'fuoco' && c.vis) { avv++; if (c.segn !== null) seg++; } });
    if (S.giorno === 0) {
      righe.push(['Campagne informative', S.campagne + ' su ' + D.CAMPAGNE_MAX]);
      var op = { taglio: 0, vasca: 0, vedetta: 0, fascia: 0 };
      S.celle.forEach(function (c) { if (c.taglio) op.taglio++; if (c.vasca) op.vasca++; if (c.vedetta) op.vedetta++; if (c.fascia) op.fascia++; });
      righe.push(['Viali tagliafuoco', op.taglio]);
      righe.push(['Punti d\'acqua', op.vasca]);
      righe.push(['Posti di avvistamento', op.vedetta]);
      righe.push(['Case con fascia di sicurezza', op.fascia]);
    } else {
      righe.push(['Caselle in fiamme avvistate', avv + (avv ? ' (segnalate: ' + seg + ')' : '')]);
      righe.push(['Squadre antincendio oggi', S.sq - (S.giorno <= S.sqImp ? 1 : 0)]);
      righe.push(['Elicotteri ancora richiedibili', S.aerei]);
      righe.push(['Segnalazioni al 112', S.cont.segnalazioni]);
      righe.push(['Evacuazioni supportate', S.cont.evacuazioni]);
    }
    ul.innerHTML = righe.map(function (r) { return '<li><span>' + esc(r[0]) + '</span><strong>' + esc(r[1]) + '</strong></li>'; }).join('');
    /* «+N» che sale e svanisce quando un conteggio cresce (solo decorazione) */
    var lis = ul.children, nuovi = {}, k;
    for (k = 0; k < righe.length; k++) {
      var val = parseInt(String(righe[k][1]), 10), chiave = S.giorno === 0 ? 'p' : 'g';
      chiave += righe[k][0];
      nuovi[chiave] = val;
      if (statoPrima !== null && typeof statoPrima[chiave] === 'number' && val > statoPrima[chiave] && !/fiamme|Squadre|Elicotteri/.test(righe[k][0])) {
        sale(lis[k].lastChild, '+' + (val - statoPrima[chiave]), 'bai-sale-piu');
      }
    }
    statoPrima = nuovi;
  }

  var statoPrima = null, gettoniPrima = -1;
  function sale(el, testo, cls) {
    if (!el || ridotto()) return;
    var f = document.createElement('span');
    f.className = 'bai-sale ' + cls;
    f.setAttribute('aria-hidden', 'true');
    f.textContent = testo;
    el.appendChild(f);
    setTimeout(function () { if (f.parentNode) f.parentNode.removeChild(f); }, 1300);
  }
  /* Gettoni delle azioni: pieni quelli ancora da spendere (solo decorazione,
     il numero resta scritto accanto) */
  function gettoni() {
    var box = $('h-gettoni'), k, html = '';
    for (k = 0; k < S.paMax; k++) html += '<span class="bai-gettone' + (k < S.pa ? ' pieno' : '') + '"></span>';
    box.innerHTML = html;
    if (gettoniPrima >= 0 && S.pa < gettoniPrima) sale($('h-azioni').parentNode, '\u2212' + (gettoniPrima - S.pa), 'bai-sale-meno');
    gettoniPrima = S.pa;
  }

  function sincronizzaCronaca() {
    var ol = $('cronaca');
    var k;
    for (k = logIdx; k < S.log.length; k++) {
      var e = S.log[k];
      var li = document.createElement('li');
      if (e.imp) li.className = 'imp';
      var g = document.createElement('span');
      g.className = 'g';
      g.textContent = e.g === 0 ? 'Prep.' : 'G' + e.g;
      li.appendChild(g);
      li.appendChild(document.createTextNode(e.t));
      ol.appendChild(li);
    }
    logIdx = S.log.length;
    while (ol.children.length > 80) ol.removeChild(ol.firstChild);
    ol.scrollTop = ol.scrollHeight;
  }

  /* ------------------------------------------------------------------ */
  /*  Pannello delle azioni e decisioni                                  */
  /* ------------------------------------------------------------------ */
  function pannello() {
    var descr = $('sel-descr'), box = $('azioni');
    box.innerHTML = '';
    if (S.fine || bloccoAiuto) {
      descr.textContent = S.fine ? 'La stagione è ferma.' : 'Leggi la spiegazione qui sopra, poi scegli come continuare.';
    } else if (sel < 0) {
      descr.textContent = 'Nessuna casella scelta. Tocca la mappa.';
    } else {
      descr.textContent = M.nomeCasella(sel) + ': ' + parole(sel, true).join('; ') + '.';
      var nonOk = [];
      M.azioni(S, sel).forEach(function (a) {
        if (!a.ok) { nonOk.push(a); return; }
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'bai-azione';
        b.setAttribute('data-id', a.id);
        b.setAttribute('aria-disabled', 'false');
        var txt = document.createElement('span');
        txt.textContent = a.etichetta;
        var cs = document.createElement('span');
        cs.className = 'c';
        cs.textContent = a.costo + (a.costo === 1 ? ' azione' : ' azioni');
        b.appendChild(txt);
        b.appendChild(cs);
        b.addEventListener('click', function () { eseguiAzione(a.id); });
        box.appendChild(b);
      });
      if (nonOk.length) {
        var det = document.createElement('details');
        det.className = 'bai-nonposs';
        var sm = document.createElement('summary');
        sm.textContent = box.children.length ? 'Altre azioni, non disponibili qui' : 'Nessuna azione possibile qui: perché';
        det.appendChild(sm);
        var ul = document.createElement('ul');
        nonOk.forEach(function (a) {
          var li = document.createElement('li');
          li.textContent = a.etichetta + ': ' + a.motivo;
          ul.appendChild(li);
        });
        det.appendChild(ul);
        box.appendChild(det);
      }
    }
    var inPrep = S.giorno === 0;
    var bc = $('b-campagna'), ba = $('b-annulla');
    if (inPrep) { mostra(bc); mostra(ba); } else { nascondi(bc); nascondi(ba); }
    bc.setAttribute('aria-disabled', (S.pa < D.COSTI.campagna || S.campagne >= D.CAMPAGNE_MAX) ? 'true' : 'false');
    ba.setAttribute('aria-disabled', S.undo.length ? 'false' : 'true');
    var av = $('b-avanti'), avt = $('b-avanti-testo');
    if (inPrep) avt.textContent = 'Inizia la stagione';
    else avt.textContent = S.giorno < GIORNI ? 'Fine giornata ' + S.giorno : 'Concludi la stagione';
    av.setAttribute('aria-disabled', (S.carta && S.modo === 'aiuto') || S.fine || bloccoAiuto ? 'true' : 'false');
    statoLista();
  }

  function cartaDef() {
    var cr = null;
    D.CARTE.forEach(function (x) { if (S.carta && x.id === S.carta.id) cr = x; });
    return cr;
  }

  /* Decisioni con i cittadini.
     Libera: nessun verdetto e nessun blocco; senza risposta, a fine giornata vale la risposta passiva.
     Con aiuto: una risposta sbagliata viene spiegata subito e si sceglie di nuovo. */
  function disegnaCarta() {
    var box = $('carta');
    if (S.carta) {
      var cr = cartaDef(), aiuto = S.modo === 'aiuto';
      var html = '<h2 id="carta-titolo">Decisione: ' + esc(cr.titolo) + '</h2><p>' + esc(cr.testo) + '</p>';
      if (aiuto && cartaSpiega) {
        html += '<div class="esito-ko" role="status"><p><strong>«' + esc(cartaSpiega.scelta) + '» non è la scelta giusta.</strong></p><p>' + esc(cr.perche) +
          '</p><p class="small mb-0">Fonte: ' + esc(fontiTesto(cr.fonte)) + '. Scegli di nuovo.</p></div>';
      }
      html += '<div role="group" aria-label="Come rispondi?">';
      S.carta.ordine.forEach(function (idx, k) {
        var via = aiuto && cartaScartate[k];
        html += '<button type="button" class="btn btn-outline-primary bai-opz" data-k="' + k + '"' + (via ? ' aria-disabled="true"' : '') + '>' + esc(cr.opzioni[idx].t) + '</button>';
      });
      html += '</div><p class="small mb-0">' + (aiuto ? 'Con aiuto: rispondi prima di chiudere la giornata.' :
        'Puoi rispondere ora o lasciarla aperta: se a fine giornata non c\'è risposta, succede ciò che succede senza nessun intervento.') + '</p>';
      box.innerHTML = html;
      mostra(box);
      Array.prototype.forEach.call(box.querySelectorAll('.bai-opz'), function (b) {
        b.addEventListener('click', function () {
          if (b.getAttribute('aria-disabled') === 'true') return;
          rispondi(parseInt(b.getAttribute('data-k'), 10));
        });
      });
    } else if (cartaEsito) {
      if (cartaEsito.ok && S.modo === 'aiuto') {
        box.innerHTML = '<h2 id="carta-titolo">Decisione: ' + esc(cartaEsito.titolo) + '</h2>' +
          '<div class="esito-ok"><p><strong>Scelta giusta.</strong></p><p>' + esc(cartaEsito.perche) + '</p><p class="small mb-0">Fonte: ' + esc(fontiTesto(cartaEsito.fonte)) + '.</p></div>' +
          '<button type="button" class="btn btn-primary bai-opz mt-2" id="carta-ok">Ho capito</button>';
      } else {
        box.innerHTML = '<h2 id="carta-titolo">Decisione: ' + esc(cartaEsito.titolo) + '</h2>' +
          '<p class="mb-2">È stata scelta: «' + esc(cartaEsito.scelta) + '». Che cosa ha cambiato lo scopri alla fine della stagione.</p>' +
          '<button type="button" class="btn btn-outline-primary bai-opz" id="carta-ok">Chiudi</button>';
      }
      mostra(box);
      $('carta-ok').addEventListener('click', function () {
        cartaEsito = null; disegnaCarta(); pannello();
        if (sel >= 0) cellEls[sel].focus();
      });
    } else {
      box.innerHTML = '';
      nascondi(box);
    }
  }

  function rispondi(k) {
    if (!S.carta) return;
    var cr = cartaDef();
    if (S.modo === 'aiuto') {
      var op = cr.opzioni[S.carta.ordine[k]];
      if (!op.ok) {
        cartaScartate[k] = true;
        cartaSpiega = { scelta: op.t };
        annuncia('«' + op.t + '» non è la scelta giusta. ' + cr.perche + ' Scegli di nuovo.');
        disegnaCarta();
        var prima = $('carta').querySelector('.bai-opz[aria-disabled="false"], .bai-opz:not([aria-disabled])');
        if (prima) prima.focus();
        return;
      }
    }
    var es = M.rispondiCarta(S, k);
    if (!es) return;
    cartaScartate = {}; cartaSpiega = null;
    cartaEsito = es;
    annuncia(S.modo === 'aiuto' ? 'Scelta giusta. ' + es.perche : 'È stata scelta: «' + es.scelta + '».');
    disegnaCarta();
    tutto();
    var okBtn = $('carta-ok');
    if (okBtn) okBtn.focus();
  }

  function annuncia(t) { $('bai-annuncio').textContent = t; }

  function tutto() {
    aggiornaCelle();
    hud();
    pannello();
    sincronizzaCronaca();
  }

  function eseguiAzione(id) {
    if (!S || sel < 0 || S.fine || bloccoAiuto) return;
    var r = M.esegui(S, id, sel);
    if (!r.ok) { annuncia(r.msg); return; }
    ultimaAzione = id;
    annuncia(r.msg);
    tutto();
    var b = document.querySelector('.bai-azione[data-id="' + id + '"][aria-disabled="false"]');
    if (b && document.activeElement && document.activeElement.classList.contains('bai-azione')) b.focus();
    else if (document.activeElement === document.body && cellEls[sel]) cellEls[sel].focus();
  }

  /* Copia della partita senza il generatore (che non si salva): serve a rigiocare una giornata */
  function fotografa() { return JSON.stringify(S); }
  function ripristina(snap) {
    S = JSON.parse(snap);
    S.rng = M.creaRng(((S.seme ^ (S.giorno * 2654435761)) >>> 0) || 1);
    logIdx = 0; statoPrima = null; gettoniPrima = -1;
    $('cronaca').innerHTML = '';
    cartaEsito = null; cartaScartate = {}; cartaSpiega = null;
  }

  function nuovaGiornataAnnunciata() {
    var m = S.meteo.giorni[S.giorno];
    annuncia('Giorno ' + S.giorno + ' di ' + GIORNI + '. Vento ' + testoVento(m) + ', pericolosità ' + D.PERICOLO[M.pericolo(m)] + '. Hai ' + S.pa + ' azioni.');
  }

  function avanti() {
    if (!S || S.fine || bloccoAiuto) return;
    if (S.giorno === 0) {
      M.iniziaGiorno(S, 1);
      snapGiorno = fotografa();
      cartaEsito = null; cartaScartate = {}; cartaSpiega = null;
      annuncia('Comincia la stagione. Giorno 1 di ' + GIORNI + '. Hai ' + S.pa + ' azioni.');
      disegnaCarta();
      tutto();
      if (S.carta) $('carta').focus();
      return;
    }
    if (S.carta && S.modo === 'aiuto') { annuncia('Con aiuto: prima rispondi alla decisione.'); $('carta').focus(); return; }
    cartaEsito = null; cartaScartate = {}; cartaSpiega = null;
    snapPrima = snapGiorno;
    var r = M.fineGiorno(S);
    if (r === 'sconfitta') { ferma(); return; }
    if (r === 'aiuto') { fermaAiuto(); return; }
    if (r) { fine(); return; }
    snapGiorno = fotografa();
    nuovaGiornataAnnunciata();
    disegnaCarta();
    tutto();
    if (S.carta) $('carta').focus();
  }

  function analisi() {
    var es = S.esito;
    if (S.sconfitta) S.esito = 'sconfitta';
    var a = M.analisiErrore(S);
    S.esito = es;
    return a;
  }
  function segnaPercorso(a) {
    percorso = {};
    (a.percorso || []).forEach(function (i) { percorso[i] = true; });
  }

  /* Modalità libera: la scena si ferma, attenua i colori, compare un pannello neutro */
  function ferma() {
    var a = analisi();
    segnaPercorso(a);
    $('game').classList.add('bai-ferma');
    sel = -1; cartaEsito = null;
    disegnaCarta();
    tutto();
    nascondi($('b-avanti'));
    var box = $('bai-stop');
    box.innerHTML = '<p class="bai-stop-t"><strong>' + esc(a.titolo) + '</strong></p>' +
      (a.dettaglio ? '<p>' + esc(a.dettaglio) + '</p>' : '') +
      '<p class="small">Sulla mappa le caselle con il contorno bianco e nero segnano la strada fatta dal fuoco.</p>' +
      '<button type="button" class="btn btn-primary" id="bai-stop-vai">Vedi che cosa è successo</button>';
    mostra(box);
    annuncia(a.titolo);
    $('bai-stop-vai').addEventListener('click', fine);
    box.focus();
  }

  /* Modalità con aiuto: nessuna sconfitta, si spiega subito e si può rigiocare la giornata */
  var bloccoAiuto = false;
  function fermaAiuto() {
    var a = analisi(), gChiuso = S.sconfitta ? S.sconfitta.g : S.giorno;
    segnaPercorso(a);
    bloccoAiuto = true;
    tutto();
    var box = $('bai-aiuto-stop');
    var g = snapPrima ? JSON.parse(snapPrima).giorno : gChiuso;
    box.innerHTML = '<h2 id="aiuto-stop-titolo" class="h6">Fermiamoci un momento</h2>' +
      '<p>' + esc(maiuscola(a.titolo.replace(/^Stagione interrotta: /, ''))) + '</p>' +
      (a.dettaglio ? '<p>' + esc(a.dettaglio) + '</p>' : '') +
      '<p><strong>Che cosa fare di diverso.</strong> ' + esc(a.fare) + '</p>' +
      '<p><strong>Perché.</strong> ' + esc(a.perche) + (a.fonte ? ' <span class="small">(' + esc(fontiTesto(a.fonte)) + ')</span>' : '') + '</p>' +
      '<p class="small">Sulla mappa le caselle con il contorno bianco e nero segnano la strada fatta dal fuoco.</p>' +
      '<div class="bai-aiuto-bt">' +
      (snapPrima ? '<button type="button" class="btn btn-primary" id="bai-rigioca">Rigioca la giornata ' + g + '</button>' : '') +
      '<button type="button" class="btn btn-outline-primary" id="bai-continua">Continua la stagione</button></div>';
    mostra(box);
    annuncia('Con aiuto: ' + a.titolo);
    if ($('bai-rigioca')) $('bai-rigioca').addEventListener('click', function () {
      ripristina(snapPrima);
      snapGiorno = snapPrima;
      chiudiAiuto();
      nuovaGiornataAnnunciata();
      disegnaCarta();
      tutto();
      if (S.carta) $('carta').focus(); else if (cellEls[foc]) cellEls[foc].focus();
    });
    $('bai-continua').addEventListener('click', function () {
      S.sconfitta = null;
      chiudiAiuto();
      if (S.fine) { fine(); return; }
      snapGiorno = fotografa();
      nuovaGiornataAnnunciata();
      disegnaCarta();
      tutto();
      if (S.carta) $('carta').focus(); else if (cellEls[foc]) cellEls[foc].focus();
    });
    box.focus();
  }
  function maiuscola(t) { return t ? t.charAt(0).toUpperCase() + t.slice(1) : t; }
  function chiudiAiuto() {
    bloccoAiuto = false;
    percorso = {};
    var box = $('bai-aiuto-stop');
    box.innerHTML = '';
    nascondi(box);
  }

  function impostaModo(nuovo, salva) {
    modo = nuovo === 'aiuto' ? 'aiuto' : 'libera';
    if (S) S.modo = modo;
    if (salva) { try { window.localStorage.setItem(MODO_CHIAVE, modo); } catch (e) { /* ignorato */ } }
    Array.prototype.forEach.call(document.querySelectorAll('.bai-bt-modo'), function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-modo') === modo ? 'true' : 'false');
    });
    Array.prototype.forEach.call(document.querySelectorAll('input[name="bai-modo"]'), function (r) { r.checked = r.value === modo; });
    if (S && !S.fine) { cartaScartate = {}; cartaSpiega = null; disegnaCarta(); pannello(); }
  }

  /* ------------------------------------------------------------------ */
  /*  Fine della stagione                                                */
  /* ------------------------------------------------------------------ */
  /* Mappa piccola con il percorso del fuoco (decorativa: c'è sempre l'elenco testuale) */
  function miniMappa(perc) {
    var L = 12, out = '<svg viewBox="0 0 ' + (W * L) + ' ' + (H * L) + '" width="' + (W * L * 2) + '" height="' + (H * L * 2) + '" role="presentation" focusable="false" class="bai-minimappa">';
    S.celle.forEach(function (c, i) {
      var x = (i % W) * L, y = Math.floor(i / W) * L;
      var f = c.stato === 'bruciato' ? '#3a332b' : (c.stato === 'fuoco' ? '#c4561c' : FILL[c.t]);
      out += '<rect x="' + x + '" y="' + y + '" width="' + L + '" height="' + L + '" fill="' + f + '" stroke="#ffffff" stroke-width=".4"/>';
    });
    if (perc.length > 1) {
      var pts = perc.map(function (i) { return ((i % W) * L + L / 2) + ',' + (Math.floor(i / W) * L + L / 2); }).join(' ');
      out += '<polyline points="' + pts + '" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>';
      out += '<polyline points="' + pts + '" fill="none" stroke="#1d1a16" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="3 2"/>';
    }
    perc.forEach(function (i, k) {
      if (k !== 0 && k !== perc.length - 1) return;
      var cx = (i % W) * L + L / 2, cy = Math.floor(i / W) * L + L / 2;
      out += '<circle cx="' + cx + '" cy="' + cy + '" r="4.2" fill="#ffffff" stroke="#1d1a16" stroke-width="1.2"/>' +
        '<text x="' + cx + '" y="' + (cy + 2.6) + '" font-size="7" font-family="sans-serif" font-weight="700" text-anchor="middle" fill="#1d1a16">' + (k === 0 ? '1' : '2') + '</text>';
    });
    return out + '</svg>';
  }

  function fine() {
    var p = S.punteggio || M.punteggio(S);
    var a = analisi();
    var vinto = S.esito !== 'sconfitta';
    nascondi($('bai-stop'));
    $('game').classList.remove('bai-ferma');
    percorso = {};

    var parti = '<p class="small">Una misura per chi vuole rivedere la stagione, non una classifica.</p>' + p.parti.map(function (x) {
      var perc = Math.round(100 * x.val / x.max);
      return '<div class="bai-parte"><span>' + esc(x.nome) + '</span><span class="barra" aria-hidden="true"><span style="width:' + perc + '%"></span></span><span class="n">' + x.val + ' / ' + x.max + '</span></div>';
    }).join('');

    var fatti = [];
    var cont = S.cont, tot = S.totali;
    if (cont.coinvolte > 0) fatti.push('Alcune persone avrebbero avuto ancora bisogno di un avviso.');
    fatti.push('Case e borghi toccati dal fuoco: ' + cont.caseperse + ' su ' + tot.case + '.');
    fatti.push('Bosco, prati e coltivi bruciati: ' + S.bruciato + ' caselle su ' + tot.veg + '.');
    fatti.push('Segnalazioni al 112: ' + cont.segnalazioni + '; avvisi alla popolazione: ' + cont.avvisi + '; evacuazioni supportate: ' + cont.evacuazioni + '.');
    var cause = {};
    S.calendario.forEach(function (e) { if (e.esito === 'acceso') cause[e.causa] = (cause[e.causa] || 0) + 1; });
    var elencoCause = Object.keys(cause).map(function (k) { return cause[k] + ' per ' + D.CAUSE[k]; });
    fatti.push(elencoCause.length ? 'Come sono nati gli incendi: ' + elencoCause.join('; ') + '.' : 'In questa stagione non è nato nessun incendio.');
    if (cont.evitati) fatti.push('Comportamenti a rischio evitati grazie alla campagna informativa: ' + cont.evitati + '.');
    var ok = S.risposteCarte.filter(function (x) { return x.ok; }).length;
    if (S.risposteCarte.length) fatti.push('Decisioni prese con i cittadini: ' + S.risposteCarte.length + ', di cui ' + ok + ' come prevede la buona regola.');
    fatti.push('Nella realtà il piano di emergenza si prepara insieme alla protezione civile del Comune.');

    var lezioni = '<ul>' + D.LEZIONI.map(function (l) {
      return '<li>' + esc(l.t) + ' <span class="small text-muted">(' + esc(fontiTesto(l.f)) + ')</span></li>';
    }).join('') + '</ul>';
    var bosco = 0;
    S.celle.forEach(function (c) { if (c.t === 'bosco' && c.stato === 'bruciato') bosco++; });
    if (bosco > 0) {
      var vinc = null;
      D.LEZIONI.forEach(function (l) { if (l.id === 'vincoli') vinc = l; });
      if (vinc) lezioni += '<p class="small mb-0">Nella realtà un bosco bruciato non torna com\'era subito. ' + esc(vinc.t) + ' (' + esc(fontiTesto(vinc.f)) + ')</p>';
    }

    var seme = S.seme, tentativo = S.tentativo || 0;
    nascondi($('game')); nascondi($('intro')); mostra($('end'));
    if (vinto && window.GiochiPC && typeof window.GiochiPC.salvaRisultato === 'function') {
      try { window.GiochiPC.salvaRisultato('brigata-anti-incendio', p.totale, p.max); } catch (e) { /* accessorio */ }
    }
    window.EsitoPartita.mostra('#end-esito', {
      esito: a.esito === 'sconfitta' ? 'sconfitta' : 'vittoria',
      titolo: a.titolo,
      dettaglio: a.dettaglio,
      momento: a.momento,
      fare: a.fare,
      perche: a.perche,
      fonte: a.fonte ? fontiTesto(a.fonte) : '',
      ricordare: a.ricordare,
      altri: a.altri,
      bene: a.bene,
      diario: S.log.map(function (e) { return (e.g === 0 ? 'Preparazione' : 'Giorno ' + e.g) + ': ' + e.t; }),
      linea: (a.linea || []).map(function (x) { return { quando: x.g <= 0 ? 'Preparazione' : 'Giorno ' + x.g, testo: x.t }; }),
      lineaSvg: (a.percorso && a.percorso.length > 1) ? miniMappa(a.percorso) : '',
      sezioni: [
        { titolo: 'Che cosa è successo nella stagione', html: '<ul>' + fatti.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' },
        { titolo: 'Che cosa ricordare', html: lezioni },
        { titolo: 'La stagione in sei parti', html: parti }
      ],
      protezioneCivile: true,
      corsi: { testo: 'Formazione e corsi della Protezione Civile', href: '/bambini-e-scuole/' },
      codice: 'Codice di questa stagione: ' + seme + '.',
      riprova: function () { inizia({ seme: seme, tentativo: tentativo + 1 }); },
      nuovo: function () { inizia(); },
      conAiuto: function () { impostaModo('aiuto', true); inizia({ seme: seme, tentativo: tentativo + 1 }); },
      etichette: { riprova: 'Riprova la stessa stagione', nuovo: 'Nuova stagione' },
      attestato: { idGioco: 'brigata-anti-incendio' },
      esci: { testo: 'Torna ai giochi', href: '../index.html' }
    });
  }

  /* ------------------------------------------------------------------ */
  /*  Legenda                                                            */
  /* ------------------------------------------------------------------ */
  function legenda() {
    function v(inner, bg) { return '<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false"><rect width="100" height="100" fill="' + bg + '"/>' + inner + '</svg>'; }
    function t(nome) { return '<use href="#t-' + nome + '" width="100" height="100"/>'; }
    var voci = [
      [v(t('bosco'), BG('bosco')), 'Bosco: vegetazione media'],
      [v(t('prato'), BG('prato')), 'Prato e incolto secco: brucia in fretta'],
      [v(t('coltivo'), BG('coltivo')), 'Oliveto o vigneto: brucia meno, ma l\'erba secca tra le file sì'],
      [v(t('casa'), BG('casa')), 'Casa isolata'],
      [v(t('borgo'), BG('borgo')), 'Borgo'],
      [v(t('lago'), BG('lago')), 'Lago: non brucia'],
      [v('<path d="M0 50 H100" stroke="#8d8472" stroke-width="22"/><path d="M0 50 H100" stroke="#faf7ee" stroke-width="13"/>', BG('strada')), 'Strada'],
      [v(t('roccia'), BG('roccia')), 'Terreno roccioso: non brucia'],
      [v('<rect width="100" height="100" fill="#3b2f18" opacity=".15"/><path d="M5 9 H22 M5 16 H22 M5 23 H22" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".85"/><path d="M5 9 H22 M5 16 H22 M5 23 H22" stroke="#3b2f18" stroke-width="3.5" stroke-linecap="round"/>', BG('bosco')), 'Tacche in alto a sinistra: più tacche, più in alto (il fuoco sale in fretta)'],
      [v('<rect x="60" y="43" width="9" height="9" fill="#7a5a12" stroke="#fff" stroke-width="1.5"/><rect x="72" y="43" width="9" height="9" fill="#7a5a12" stroke="#fff" stroke-width="1.5"/>', BG('bosco')), 'Quadratini in basso a destra: vegetazione secca (1 poca, 3 molta)'],
      [v(G.fiamme(2) + G.bordoFuoco + G.tag112, '#f6b88f'), 'Incendio avvistato: fiamme (più sono, più è intenso), bordo tratteggiato; «112» = già segnalato'],
      [v(G.spento + G.braci, BG('bosco')), 'Zona spenta con braci: può riprendere, va bonificata'],
      [v(G.bruciato + G.croce, '#2c2925'), 'Zona bruciata'],
      [v(G.taglio, BG('bosco')), 'Viale tagliafuoco'],
      [v(G.vasca, BG('bosco')), 'Punto d\'acqua (anello tratteggiato: rifornito oggi)'],
      [v(G.vedetta, BG('bosco')), 'Posto di avvistamento'],
      [v(G.staz, BG('strada')), 'Distaccamento dei Vigili del Fuoco'],
      [v(G.blocco, BG('strada')), 'Strada interrotta'],
      [v(G.fascia + t('casa'), BG('casa')), 'Fascia di sicurezza attorno alla casa'],
      [v(G.persona('ignara'), BG('casa')), 'Persone non avvisate'],
      [v(G.persona('allertata'), BG('casa')), 'Persone avvisate'],
      [v(G.persona('evacuando'), BG('casa')), 'Evacuazione in corso'],
      [v(G.persona('evacuata'), BG('casa')), 'Persone al sicuro'],
      [v(G.escursionisti('ignara'), BG('bosco')), 'Escursionisti (non avvisati)'],
      [v(G.pattuglia, BG('bosco')), 'Pattuglia di avvistamento di oggi'],
      [v(G.prio, BG('bosco')), 'Zona segnalata alla sala operativa: vicino ci sono case e persone']
    ];
    $('legenda').innerHTML = voci.map(function (x) { return '<li>' + x[0] + '<span>' + esc(x[1]) + '</span></li>'; }).join('');
  }

  /* ------------------------------------------------------------------ */
  /*  Avvio                                                              */
  /* ------------------------------------------------------------------ */
  function inizia(opz) {
    opz = opz || {};
    opz.modo = modo;
    S = nuovaStagione(opz);
    sceltaSeme = S.seme;
    sel = -1;
    foc = Math.floor(H / 2) * W + Math.floor(W / 2);
    logIdx = 0;
    cartaEsito = null; cartaScartate = {}; cartaSpiega = null;
    snapGiorno = null; snapPrima = null; percorso = {}; bloccoAiuto = false;
    nascondi($('bai-stop')); chiudiAiuto(); mostra($('b-avanti')); $('game').classList.remove('bai-ferma');
    $('cronaca').innerHTML = '';
    statoPrima = null; gettoniPrima = -1;
    costruisciMappa();
    nascondi($('intro')); nascondi($('end')); mostra($('game'));
    impostaZoom(zoomPredefinito());
    disegnaCarta();
    S.log.push({ g: 0, t: 'Prima della stagione hai ' + S.pa + ' azioni per preparare il territorio. ' + D.TESTI.ruoloSpegnimento, imp: true });
    S.log.push({ g: 0, t: D.TESTI.numero, imp: false });
    S.log.push({ g: 0, t: D.TESTI.campagna, imp: false });
    S.log.push({ g: 0, t: D.TESTI.evacuazione, imp: false });
    tutto();
    annuncia('Nuova stagione. Preparazione: hai ' + S.pa + ' azioni.');
    cellEls[foc].focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  function collega() {
    try { if (window.localStorage.getItem(MODO_CHIAVE) === 'libera') modo = 'libera'; } catch (e) { /* ignorato */ }
    impostaModo(modo, false);
    $('start').addEventListener('click', function () {
      var r = document.querySelector('input[name="bai-modo"]:checked');
      impostaModo(r ? r.value : 'aiuto', true);
      inizia();
    });
    Array.prototype.forEach.call(document.querySelectorAll('input[name="bai-modo"]'), function (r) {
      r.addEventListener('change', function () { if (r.checked) impostaModo(r.value, true); });
    });
    Array.prototype.forEach.call(document.querySelectorAll('.bai-bt-modo'), function (b) {
      b.addEventListener('click', function () {
        impostaModo(b.getAttribute('data-modo'), true);
        annuncia(modo === 'aiuto' ? 'Modalità con aiuto: nessuna interruzione, le spiegazioni arrivano subito.' : 'Modalità libera: puoi sbagliare e scopri alla fine che cosa è successo.');
      });
    });
    $('b-avanti').addEventListener('click', avanti);
    $('b-campagna').addEventListener('click', function () {
      if (!S || this.getAttribute('aria-disabled') === 'true') return;
      if (M.campagna(S)) { annuncia('Campagna informativa fatta.'); tutto(); }
    });
    $('b-annulla').addEventListener('click', function () {
      if (!S || this.getAttribute('aria-disabled') === 'true') return;
      if (M.annulla(S)) { annuncia('Ultima azione annullata.'); tutto(); }
    });
    $('z-meno').addEventListener('click', function () { impostaZoom(zoomIdx - 1); });
    $('z-piu').addEventListener('click', function () { impostaZoom(zoomIdx + 1); });
    $('z-reset').addEventListener('click', function () { impostaZoom(zoomPredefinito()); });
    $('z-vista').addEventListener('click', function () {
      vista3d = !vista3d;
      try { window.localStorage.setItem(VISTA_CHIAVE, vista3d ? '3d' : 'alto'); } catch (e) { /* ignorato */ }
      applicaVista();
      if (S) aggiornaCelle();
    });
    applicaVista();
    $('mappa').addEventListener('click', function (e) {
      var t = e.target;
      while (t && t !== this && !(t.classList && t.classList.contains('bai-cella'))) t = t.parentNode;
      if (!t || t === this) return;
      scegli(parseInt(t.getAttribute('data-i'), 10), true);
    });
    $('mappa').addEventListener('keydown', tastiera);
    /* anche quando la mappa torna in vista scorrendo, perché fuori vista non costa */
    window.addEventListener('scroll', function () { if (S) provaFluidita(); }, { passive: true });
    legenda();
  }

  collega();

  /* Lettura dello stato per le prove automatiche; non modifica nulla. */
  window.BAI_GIOCO = { stato: function () { return S; }, seme: function () { return sceltaSeme; } };
})();
