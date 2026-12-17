/* Le opere di misericordia: motore del gioco.
   Compatibile ECMAScript 2018. Nessuna libreria, nessun invio di dati.
   Salva sul dispositivo solo l'elenco degli episodi già visti (localStorage). */
(function () {
  'use strict';

  var D = window.DATI;
  var PER_PARTITA = 8;
  var CHIAVE = 'opere-di-misericordia:viste';
  var SVGNS = 'http://www.w3.org/2000/svg';
  var BLU = '#003F85', GIALLO = '#FCEB0C', AZZ = '#009FE3';

  /* ---------- Numeri casuali ---------- */
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function seedCasuale() {
    try {
      var b = new Uint32Array(1);
      window.crypto.getRandomValues(b);
      return b[0];
    } catch (e) {
      return Math.floor(Math.random() * 4294967296);
    }
  }
  var seedFisso = null;
  (function () {
    var m = /[?&]seme=(\d+)/.exec(window.location.search);
    if (m) { seedFisso = parseInt(m[1], 10) >>> 0; }
  })();
  var contaPartite = 0;

  function pesca(rng, arr) { return arr[Math.floor(rng() * arr.length)]; }
  function mescola(rng, arr) {
    var a = arr.slice(), i, j, t;
    for (i = a.length - 1; i > 0; i--) {
      j = Math.floor(rng() * (i + 1));
      t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  /* ---------- Memoria degli episodi visti ---------- */
  function leggiViste() {
    try {
      var v = JSON.parse(window.localStorage.getItem(CHIAVE) || '[]');
      return Array.isArray(v) ? v : [];
    } catch (e) { return []; }
  }
  function scriviViste(v) {
    try { window.localStorage.setItem(CHIAVE, JSON.stringify(v)); } catch (e) { /* memoria non disponibile: si gioca lo stesso */ }
  }

  /* ---------- Testi con segnaposto ---------- */
  function maiusc(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function attr(p, a) {
    var cap = a.charAt(0) !== a.charAt(0).toLowerCase();
    var k = a.toLowerCase(), f = p.g === 'f', r;
    if (k === 'lui') { r = f ? 'lei' : 'lui'; }
    else if (k === 'lo') { r = f ? 'la' : 'lo'; }
    else if (k === 'gli') { r = f ? 'le' : 'gli'; }
    else if (k === 'o') { r = f ? 'a' : 'o'; }
    else if (k === 'suo') { r = f ? 'sua' : 'suo'; }
    else if (k === 'il') { r = f ? 'la' : 'il'; }
    else if (k === 'eta') { r = String(p.e); }
    else { r = p.n; }
    return cap ? maiusc(r) : r;
  }
  function riempi(testo, v) {
    /* Davanti a una vocale "lo/la" diventa "l'" ("{A:Lo} ascolti" -> "L'ascolti"). */
    return testo.replace(/\{([A-Za-z]+)(?::([A-Za-z]+))?\}( (?=[aeiouAEIOU\u00e0\u00e8\u00e9\u00ec\u00f2\u00f9]))?/g, function (tutto, nome, a, spazio, pos, intero) {
      var x = v[nome];
      if (x === undefined) { return tutto; }
      if (typeof x === 'string') { return x + (spazio || ''); }
      if (!a) { return x.n + (spazio || ''); }
      var r = attr(x, a);
      if (spazio && !/[A-Za-z\u00e0-\u00f9]/.test(intero.charAt(pos - 1)) && (r === 'lo' || r === 'la' || r === 'Lo' || r === 'La')) { return r.charAt(0) + '\u2019'; }
      return r + (spazio || '');
    });
  }

  /* ---------- Disegno ---------- */
  /* Figure in 2.5D: forme arrotondate con sfumature, luce fissa da sinistra in alto, bordi in luce e in ombra,
     ombra portata a terra verso destra e occlusione ai contatti. Tutto in SVG, senza librerie. */
  function el(nome, att, padre) {
    var e = document.createElementNS(SVGNS, nome), k;
    for (k in att) { if (Object.prototype.hasOwnProperty.call(att, k)) { e.setAttribute(k, att[k]); } }
    if (padre) { padre.appendChild(e); }
    return e;
  }
  function hash(s) {
    var h = 0, i;
    for (i = 0; i < s.length; i++) { h = (h * 31 + s.charCodeAt(i)) | 0; }
    return Math.abs(h);
  }
  function rgb(h) { return [parseInt(h.substr(1, 2), 16), parseInt(h.substr(3, 2), 16), parseInt(h.substr(5, 2), 16)]; }
  function mix(c, t, a) {
    var x = rgb(c), y = rgb(t), s = '#', i, v;
    for (i = 0; i < 3; i++) { v = Math.round(x[i] + (y[i] - x[i]) * a); s += ('0' + v.toString(16)).slice(-2); }
    return s;
  }
  function chiaro(c, a) { return mix(c, '#ffffff', a); }
  function scuro(c, a) { return mix(c, '#0b1a33', a); }
  function f1(n) { return Math.round(n * 100) / 100; }

  /* Ogni SVG ha le sue sfumature, con un prefisso unico: la copertina nascosta non le "ruba" alla scena. */
  var contaSvg = 0;
  function Pittore(svg) {
    contaSvg += 1;
    this.defs = el('defs', {}, svg);
    this.pre = 'om' + contaSvg + '-';
    this.fatte = {};
    this.n = 0;
  }
  Pittore.prototype.sfum = function (tipo, chiave, att, stop) {
    var id = this.pre + chiave.replace(/[^a-z0-9]/gi, '');
    if (!this.fatte[id]) {
      att.id = id;
      var g = el(tipo, att, this.defs);
      stop.forEach(function (s) { el('stop', { offset: s[0], 'stop-color': s[1], 'stop-opacity': s[2] === undefined ? 1 : s[2] }, g); });
      this.fatte[id] = true;
    }
    return 'url(#' + id + ')';
  };
  /* Cilindro: luce a sinistra, ombra a destra, un filo di riflesso sul bordo in ombra. */
  Pittore.prototype.cil = function (c) {
    return this.sfum('linearGradient', 'c' + c, { x1: 0, y1: 0, x2: 1, y2: 0 },
      [[0, chiaro(c, 0.12)], [0.16, chiaro(c, 0.3)], [0.45, c], [0.84, scuro(c, 0.4)], [1, scuro(c, 0.22)]]);
  };
  /* Sfera: punto di luce in alto a sinistra. */
  Pittore.prototype.sfe = function (c) {
    return this.sfum('radialGradient', 's' + c, { cx: 0.4, cy: 0.36, r: 0.72, fx: 0.32, fy: 0.26 },
      [[0, chiaro(c, 0.3)], [0.42, c], [0.82, scuro(c, 0.3)], [1, scuro(c, 0.45)]]);
  };
  /* Luce dall'alto sui volumi grandi (busto, gonna, valigia). */
  Pittore.prototype.luce = function () {
    return this.sfum('linearGradient', 'luce', { x1: 0, y1: 0, x2: 0.35, y2: 1 },
      [[0, '#ffffff', 0.32], [0.35, '#ffffff', 0.06], [0.7, '#0b1a33', 0], [1, '#0b1a33', 0.22]]);
  };
  Pittore.prototype.terra = function () {
    return this.sfum('radialGradient', 'terra', {}, [[0, '#0b1a33', 0.5], [0.6, '#0b1a33', 0.2], [1, '#0b1a33', 0]]);
  };
  Pittore.prototype.id = function () { this.n += 1; return this.pre + 'k' + this.n; };

  /* Arto a capsula fra due punti, con larghezze diverse ai capi. */
  function capsula(x1, y1, w1, x2, y2, w2) {
    var dx = x2 - x1, dy = y2 - y1, l = Math.sqrt(dx * dx + dy * dy) || 1;
    var nx = -dy / l, ny = dx / l, r1 = w1 / 2, r2 = w2 / 2;
    return 'M' + f1(x1 + nx * r1) + ',' + f1(y1 + ny * r1) +
      ' L' + f1(x2 + nx * r2) + ',' + f1(y2 + ny * r2) +
      ' A' + f1(r2) + ',' + f1(r2) + ' 0 0 0 ' + f1(x2 - nx * r2) + ',' + f1(y2 - ny * r2) +
      ' L' + f1(x1 - nx * r1) + ',' + f1(y1 - ny * r1) +
      ' A' + f1(r1) + ',' + f1(r1) + ' 0 0 0 ' + f1(x1 + nx * r1) + ',' + f1(y1 + ny * r1) + ' Z';
  }

  /* Arto intero (spalla-gomito-polso, anca-ginocchio-caviglia) in un solo contorno, senza giunture visibili. */
  function arto(pts) {
    var L = [], Rr = [], i, n = pts.length, nx, ny, dx, dy, l, ax, ay;
    function norm(a, b) { dx = b[0] - a[0]; dy = b[1] - a[1]; l = Math.sqrt(dx * dx + dy * dy) || 1; return [-dy / l, dx / l]; }
    for (i = 0; i < n; i++) {
      if (i === 0) { ax = norm(pts[0], pts[1]); } else if (i === n - 1) { ax = norm(pts[n - 2], pts[n - 1]); } else {
        var a1 = norm(pts[i - 1], pts[i]), a2 = norm(pts[i], pts[i + 1]);
        nx = a1[0] + a2[0]; ny = a1[1] + a2[1]; l = Math.sqrt(nx * nx + ny * ny) || 1; ax = [nx / l, ny / l];
      }
      ay = pts[i][2] / 2;
      L.push([pts[i][0] + ax[0] * ay, pts[i][1] + ax[1] * ay]);
      Rr.push([pts[i][0] - ax[0] * ay, pts[i][1] - ax[1] * ay]);
    }
    var d = 'M' + f1(L[0][0]) + ',' + f1(L[0][1]);
    for (i = 1; i < n; i++) { d += ' L' + f1(L[i][0]) + ',' + f1(L[i][1]); }
    var re = f1(pts[n - 1][2] / 2), rs = f1(pts[0][2] / 2);
    d += ' A' + re + ',' + re + ' 0 0 0 ' + f1(Rr[n - 1][0]) + ',' + f1(Rr[n - 1][1]);
    for (i = n - 2; i >= 0; i--) { d += ' L' + f1(Rr[i][0]) + ',' + f1(Rr[i][1]); }
    d += ' A' + rs + ',' + rs + ' 0 0 0 ' + f1(L[0][0]) + ',' + f1(L[0][1]) + ' Z';
    return d;
  }

  var PELLI = ['#f1c9a5', '#d9a077', '#b07a52', '#7a4a2c'];
  var VESTI = [BLU, AZZ, '#2e7d4f', '#4a5568', '#7a8aa0', '#8b3a3a', '#3d5a6c', '#6b5544'];
  var CAPELLI = ['#2b1d14', '#5a3a22', '#1c1c1c', '#8a6a3c'];
  var BASSI = ['#2d3748', '#34495e', '#3b4a63', '#4a4036', '#556070'];
  var GRIGI = ['#d3d8de', '#b8bec7', '#c9cdd3'];
  var BORSE = ['#2e7d4f', '#c9b48f', '#3d5a6c', '#7a8aa0'];
  var DIVISA_BLU = '#123f7a';
  var LINEA = 'rgba(11,26,51,.55)';

  /* Prospettiva degli sfondi dipinti (immagini 1280 x 714): oriz = linea dell'orizzonte, misurata dove convergono
     le fughe del pavimento; k = altezza di un adulto in piedi divisa per la distanza piedi-orizzonte, ricavata da
     porte, panchine, tavoli e barili dipinti; tu, uno, due = punti del pavimento dove poggiano i piedi
     (protagonista, una persona, due persone), lontani da muri, scalini, banchi e dal bordo del binario. */
  var PROSPETTIVA = {
    piazza:     { oriz: 445, k: 1.15, tu: [330, 668], uno: [505, 656], due: [[500, 652], [650, 626]] },
    portici:    { oriz: 405, k: 1.35, tu: [400, 672], uno: [585, 660], due: [[580, 658], [735, 630]] },
    mercato:    { oriz: 370, k: 0.92, tu: [330, 676], uno: [500, 664], due: [[495, 662], [640, 634]] },
    scuola:     { oriz: 360, k: 1.28, tu: [450, 634], uno: [640, 624], due: [[630, 622], [775, 596]] },
    parrocchia: { oriz: 400, k: 1.1,  tu: [470, 672], uno: [650, 662], due: [[640, 660], [790, 632]] },
    sede:       { oriz: 380, k: 1.45, tu: [250, 640], uno: [470, 630], due: [[460, 628], [640, 606]] },
    casariposo: { oriz: 400, k: 1.42, tu: [470, 668], uno: [655, 656], due: [[645, 654], [770, 622]] },
    stazione:   { oriz: 410, k: 1.33, tu: [230, 668], uno: [415, 658], due: [[410, 656], [540, 630]] }
  };

  function inPool(nome, pool) {
    var l = D.persone[pool] || [], i;
    for (i = 0; i < l.length; i++) { if (l[i].n === nome) { return true; } }
    return false;
  }

  /* Posa scelta dal ruolo e dallo stato d'animo dell'episodio, con un generatore a semi separato:
     non consuma i numeri della partita. Opere tristi: 4 infermi, 6 morti, 10 consolare, 13 pregare. */
  function scegliPosa(p, tu, opera, rng) {
    var triste = [4, 6, 10, 13].indexOf(opera) >= 0;
    var freddo = opera === 2, fame = opera === 0;
    var r = rng();
    var posa = { peso: rng() < 0.5 ? 'vicino' : 'lontano', china: false, lontano: 'giu', vicino: 'giu', borsa: null };
    if (tu) {
      posa.lontano = triste ? (r < 0.5 ? 'petto' : 'tende') : (r < 0.6 ? 'tende' : (r < 0.8 ? 'petto' : 'giunte'));
      posa.vicino = posa.lontano === 'giunte' ? 'giunte' : 'giu';
      posa.inclina = triste ? 4 : 1.5;
      return posa;
    }
    if (inPool(p.n, 'viaggiatore')) {
      posa.vicino = 'valigia'; posa.lontano = r < 0.5 ? 'petto' : 'giu';
      return posa;
    }
    if (inPool(p.n, 'volontario')) {
      posa.lontano = r < 0.5 ? 'tende' : 'giu'; posa.vicino = r < 0.75 ? 'giu' : 'tasca';
      return posa;
    }
    var k = p.k;
    if (k === 'anziano' && (hash(p.n) % 3 === 0 || rng() < 0.3)) {
      posa.vicino = 'bastone'; posa.lontano = triste ? 'petto' : 'giu'; posa.inclina = 4; posa.china = triste;
      return posa;
    }
    if (triste) {
      posa.china = true;
      if (r < 0.45) { posa.vicino = 'giunte'; posa.lontano = 'giunte'; } else if (r < 0.75) { posa.lontano = 'petto'; } else { posa.vicino = 'conserte'; posa.lontano = 'conserte'; }
      posa.inclina = 3;
      return posa;
    }
    if (freddo || fame) {
      if (r < 0.65) { posa.vicino = 'conserte'; posa.lontano = 'conserte'; } else { posa.vicino = 'tasca'; posa.lontano = 'tasca'; }
      posa.china = fame && rng() < 0.4;
      return posa;
    }
    if (k === 'bimbo') {
      posa.lontano = r < 0.55 ? 'alza' : 'giu'; posa.vicino = 'giu';
      return posa;
    }
    if (k === 'ragazzo') {
      if (r < 0.35) { posa.vicino = 'tasca'; posa.lontano = 'tasca'; } else if (r < 0.6) { posa.vicino = 'conserte'; posa.lontano = 'conserte'; } else { posa.lontano = 'tasca'; }
      return posa;
    }
    if (r < 0.35) { posa.vicino = 'borsa'; posa.borsa = BORSE[Math.floor(rng() * BORSE.length)]; posa.lontano = rng() < 0.5 ? 'giu' : 'petto'; }
    else if (r < 0.6) { posa.lontano = 'petto'; }
    else if (r < 0.8) { posa.vicino = 'tasca'; posa.lontano = 'tasca'; }
    else { posa.vicino = 'conserte'; posa.lontano = 'conserte'; }
    return posa;
  }

  /* Una persona di tre quarti. x, y = piedi sul pavimento dipinto; alto = altezza in pixel dell'immagine;
     d = verso cui guarda (1 destra, -1 sinistra). Disegno in unità locali (adulto alto 100, piedi a y = 0),
     scritto per chi guarda a destra e specchiato con X(); la luce resta sempre da sinistra in alto. */
  function figura(svg, pt, x, y, alto, p, tu, d, posa, ritardo) {
    var h = hash(p.n);
    var volont = tu || inPool(p.n, 'volontario');
    var viaggia = !tu && inPool(p.n, 'viaggiatore');
    var k = volont ? 'giovane' : p.k;
    var testaS = { ragazzo: 1.06, bimbo: 1.3 }[k] || 1;
    var f = p.g === 'f';
    var pelle = PELLI[h % PELLI.length];
    var capelli = k === 'anziano' ? GRIGI[(h >> 2) % GRIGI.length] : CAPELLI[(h >> 5) % CAPELLI.length];
    var veste = volont ? GIALLO : VESTI[(h >> 3) % VESTI.length];
    var basso = volont ? DIVISA_BLU : (k === 'anziano' ? ['#8c7f6a', '#5d6470', '#3f4756'][(h >> 4) % 3] : BASSI[(h >> 4) % BASSI.length]);
    var gonna = f && !volont && (k === 'anziano' ? (h % 3) !== 0 : (k === 'adulto' || k === 'bimbo') && (h % 3) === 1);
    var occhiali = (k === 'anziano' && (h % 2) === 0) || (k === 'adulto' && (h % 5) === 2);
    var corte = k === 'bimbo';
    var scarpa = k === 'ragazzo' || k === 'bimbo' || k === 'giovane' ? '#f4f6f8' : '#2a2320';
    var s = alto / 100;
    function X(v) { return f1(v * d); }
    function P(v, w) { return X(v) + ',' + f1(w); }

    /* Ombra portata (cade a destra, allungata sul pavimento) e occlusione sotto i piedi. */
    el('ellipse', { cx: f1(x + 13 * s), cy: f1(y), rx: f1(28 * s), ry: f1(4.2 * s), fill: pt.terra() }, svg);
    el('ellipse', { cx: f1(x + 1 * s), cy: f1(y - 0.6 * s), rx: f1(10.5 * s), ry: f1(2 * s), fill: '#0b1a33', 'fill-opacity': 0.42 }, svg);

    var g = el('g', { transform: 'translate(' + f1(x) + ',' + f1(y) + ') scale(' + f1(s) + ')' }, svg);
    var corpo = el('g', {}, g);

    /* ---- Gambe: peso su una gamba, l'altra appena piegata e in avanti. ---- */
    var pesoVicino = posa.peso === 'vicino';
    var anca = { x: pesoVicino ? -1.1 : 1.1, y: -47 };
    var ancaV = [anca.x - 4.3, anca.y + (pesoVicino ? -0.9 : 0.9)];
    var ancaL = [anca.x + 3.3, anca.y + (pesoVicino ? 0.9 : -0.9)];
    var caviglie = pesoVicino ? [[-2.4, -3.4], [5.6, -5.2]] : [[-4.2, -3.2], [4.2, -5.4]];
    if (posa.vicino === 'bastone') { caviglie = [[-1.2, -3.4], [3.6, -5.2]]; }
    var gambe = [{ h: ancaL, a: caviglie[1], piega: pesoVicino, lato: 'L' }, { h: ancaV, a: caviglie[0], piega: !pesoVicino, lato: 'V' }];
    gambe.forEach(function (gb) {
      var hx = X(gb.h[0]), hy = gb.h[1], ax = X(gb.a[0]), ay = gb.a[1];
      var kx = X((gb.h[0] + gb.a[0]) / 2 + (gb.piega ? 2.4 : 0.7)), ky = (hy + ay) / 2 - 0.5;
      var colCoscia = gonna ? (k === 'bimbo' ? pelle : '#6b625a') : basso;
      var colGamba = corte ? pelle : (gonna ? (k === 'anziano' ? '#7b7066' : (k === 'bimbo' ? pelle : '#5e5650')) : basso);
      if (corte && !gonna) { colCoscia = basso; }
      var scuroL = gb.lato === 'L' ? 0.12 : 0;
      if (colCoscia === colGamba) {
        el('path', { d: arto([[hx, hy, 9.2], [kx, ky, 6.8], [ax, ay, 5]]), fill: pt.cil(scuro(colGamba, scuroL)), stroke: LINEA, 'stroke-width': 0.35 }, corpo);
      } else {
        el('path', { d: arto([[kx, ky - 1, 6.6], [ax, ay, 5]]), fill: pt.cil(scuro(colGamba, scuroL)), stroke: LINEA, 'stroke-width': 0.35 }, corpo);
        el('path', { d: arto([[hx, hy, 9.2], [kx, ky, 6.8]]), fill: pt.cil(scuro(colCoscia, scuroL)), stroke: LINEA, 'stroke-width': 0.35 }, corpo);
      }
      if (corte && !gonna) { el('path', { d: arto([[hx, hy, 9.8], [f1(hx + (kx - hx) * 0.55), hy + (ky - hy) * 0.55, 8.6]]), fill: pt.cil(scuro(basso, scuroL)), stroke: LINEA, 'stroke-width': 0.35 }, corpo); }
      /* Scarpa di tre quarti, punta verso dove guarda. */
      var a0 = gb.a[0], b0 = gb.a[1] + 3.4;
      var sc = scuro(scarpa, scuroL);
      el('path', { d: 'M' + P(a0 - 2.6, b0 - 0.2) + ' Q' + P(a0 - 3, b0 - 4.4) + ' ' + P(a0 + 0.2, b0 - 4.4) + ' Q' + P(a0 + 3.6, b0 - 4.2) + ' ' + P(a0 + 5.4, b0 - 1.6) + ' Q' + P(a0 + 6, b0) + ' ' + P(a0 + 4.2, b0) + ' Z', fill: pt.sfe(sc), stroke: LINEA, 'stroke-width': 0.35 }, corpo);
      el('path', { d: 'M' + P(a0 - 2.6, b0 - 0.3) + ' L' + P(a0 + 4.6, b0 - 0.3), stroke: scuro(sc, 0.45), 'stroke-width': 0.9, 'stroke-linecap': 'round' }, corpo);
    });

    /* ---- Gonna. ---- */
    if (gonna) {
      var orlo = k === 'anziano' ? -17 : (k === 'bimbo' ? -33 : -24);
      var gc = k === 'bimbo' ? veste : (['#3d5a6c', '#4a5568', '#6b5544', '#2e4a7a'][(h >> 6) % 4]);
      var dg = 'M' + P(-8.6, -50) + ' L' + P(8, -50) + ' Q' + P(11.6, orlo + 9) + ' ' + P(12.6, orlo) + ' Q' + P(0, orlo + 2.2) + ' ' + P(-12.6, orlo + 0.6) + ' Q' + P(-12, orlo + 9) + ' ' + P(-8.6, -50) + ' Z';
      el('path', { d: dg, fill: pt.cil(gc), stroke: LINEA, 'stroke-width': 0.35 }, corpo);
      el('path', { d: dg, fill: pt.luce() }, corpo);
    }

    /* ---- Parte alta, inclinata in avanti attorno all'anca. ---- */
    var altaR = el('g', { transform: 'rotate(' + f1((posa.inclina || 0) * d) + ' ' + X(anca.x) + ' ' + anca.y + ')' }, corpo);
    /* Respiro: solo il busto si alza appena (CSS, spento con prefers-reduced-motion). */
    var alta = el('g', { 'class': 'respira' }, altaR);
    if (ritardo) { alta.style.animationDelay = '-' + ritardo + 's'; }
    var tV = pesoVicino ? 1.1 : -0.8, tL = pesoVicino ? -0.8 : 1.1;
    var spV = [-9.8, -72.6 + tV], spL = [6.6, -72.2 + tL];
    var braccia = {};
    function braccio(lato) {
      var tipo = posa[lato === 'V' ? 'vicino' : 'lontano'];
      var sp = lato === 'V' ? spV : spL, e, w, mano = 'pugno';
      /* Braccio lontano davanti al petto: la spalla parte dentro la sagoma, così non sporge squadrata. */
      if (lato === 'L' && (tipo === 'conserte' || tipo === 'giunte' || tipo === 'petto')) { sp = [spL[0] - 1.8, spL[1] + 2.8]; }
      var sx = sp[0], sy = sp[1];
      switch (tipo) {
        case 'tasca': e = [sx - 3.6, sy + 14]; w = lato === 'V' ? [-6.6, -47.6] : [6.4, -48]; mano = 'nessuna'; break;
        case 'conserte': e = lato === 'V' ? [sx + 0.6, sy + 15.6] : [sx - 0.4, sy + 14.6]; w = lato === 'V' ? [6.2, -58.2] : [-5.6, -62.4]; mano = lato === 'V' ? 'pugno' : 'nessuna'; break;
        case 'petto': e = [sx + (lato === 'V' ? -2.2 : 2.4), sy + 15]; w = [2.2, -64.4]; mano = 'aperta'; break;
        case 'giunte': e = [sx + (lato === 'V' ? -1.6 : 2), sy + 15.2]; w = lato === 'V' ? [2.6, -49.6] : [4.6, -50.4]; mano = 'pugno'; break;
        case 'tende': e = [sx + 5.6, sy + 13.6]; w = [sx + 14.6, sy + 16.8]; mano = 'aperta'; break;
        case 'alza': e = [sx + 6.2, sy + 6]; w = [sx + 11, sy - 4]; mano = 'aperta'; break;
        case 'bastone': e = [sx - 1.4, sy + 14.6]; w = [sx + 9, sy + 23.8]; mano = 'pugno'; break;
        case 'valigia': e = [sx - 3.2, sy + 14.4]; w = [sx - 6.8, sy + 27]; mano = 'pugno'; break;
        case 'borsa': e = [sx - 0.8, sy + 14.8]; w = [sx + 0.8, sy + 28.4]; mano = 'pugno'; break;
        default: e = [sx - 1.6, sy + 15]; w = [sx + 0.4, sy + 28.2];
      }
      return { tipo: tipo, s: sp, e: e, w: w, mano: mano, lato: lato };
    }
    braccia.V = braccio('V'); braccia.L = braccio('L');
    var davanti = { conserte: 1, giunte: 1, petto: 1 };

    function disegnaBraccio(b) {
      var colM = scuro(veste, b.lato === 'L' ? 0.14 : 0);
      var avamb = k === 'bimbo' ? scuro(pelle, b.lato === 'L' ? 0.12 : 0) : colM;
      var S = [X(b.s[0]), b.s[1]], E = [X(b.e[0]), b.e[1]], W = [X(b.w[0]), b.w[1]];
      var dd = arto([[S[0], S[1], b.lato === 'L' ? 6.1 : 6.8], [E[0], E[1], 5.4], [W[0], W[1], 4.5]]);
      el('path', { d: dd, fill: '#0b1a33', 'fill-opacity': 0.18, transform: 'translate(1.2,0.9)' }, alta);
      el('path', { d: dd, fill: pt.cil(avamb), stroke: LINEA, 'stroke-width': 0.35 }, alta);
      if (k === 'bimbo') { el('path', { d: arto([[S[0], S[1], 7], [f1(S[0] + (E[0] - S[0]) * 0.6), S[1] + (E[1] - S[1]) * 0.6, 6.4]]), fill: pt.cil(colM), stroke: LINEA, 'stroke-width': 0.35 }, alta); }
      if (volont) {
        el('path', { d: capsula(f1(E[0] + (W[0] - E[0]) * 0.45), E[1] + (W[1] - E[1]) * 0.45, 5, f1(E[0] + (W[0] - E[0]) * 0.62), E[1] + (W[1] - E[1]) * 0.62, 4.9), fill: pt.cil('#cfd6de') }, alta);
      }
      if (b.tipo === 'bastone') {
        var bx = W[0] + X(1.6), by = W[1] + 1.6, tx = X(b.w[0] + 3.2), ty = -anca.y - 47 + 0.2;
        /* La punta poggia a terra: il gruppo è ruotato, quindi la si calcola nel sistema non ruotato. */
        var ang = -(posa.inclina || 0) * d * Math.PI / 180, ox = X(anca.x), oy = anca.y;
        var gx = f1(Math.cos(ang) * (tx - ox) - Math.sin(ang) * (-0.4 - oy) + ox), gy = f1(Math.sin(ang) * (tx - ox) + Math.cos(ang) * (-0.4 - oy) + oy);
        el('path', { d: capsula(bx, by, 1.6, gx, gy, 1.4), fill: pt.cil('#7a5a3a'), stroke: LINEA, 'stroke-width': 0.3 }, alta);
        el('path', { d: 'M' + f1(bx) + ',' + f1(by + 0.6) + ' Q' + f1(bx) + ',' + f1(by - 3) + ' ' + f1(bx - X(3.2)) + ',' + f1(by - 2.2), fill: 'none', stroke: '#6a4a2e', 'stroke-width': 1.6, 'stroke-linecap': 'round' }, alta);
        void ty;
      }
      if (b.tipo === 'borsa') {
        var c0 = W[0], c1 = W[1] + 2.4, col = posa.borsa || BORSE[0];
        el('path', { d: 'M' + f1(c0 - 3) + ',' + f1(c1 + 4) + ' Q' + f1(c0) + ',' + f1(c1 - 3) + ' ' + f1(c0 + 3) + ',' + f1(c1 + 4), fill: 'none', stroke: scuro(col, 0.35), 'stroke-width': 0.8 }, alta);
        el('path', { d: 'M' + f1(c0 - 5.4) + ',' + f1(c1 + 4) + ' L' + f1(c0 + 5.4) + ',' + f1(c1 + 4) + ' L' + f1(c0 + 6.2) + ',' + f1(c1 + 15) + ' Q' + f1(c0) + ',' + f1(c1 + 16.4) + ' ' + f1(c0 - 6.2) + ',' + f1(c1 + 15) + ' Z', fill: pt.cil(col), stroke: LINEA, 'stroke-width': 0.35 }, alta);
        el('path', { d: 'M' + f1(c0 - 4.2) + ',' + f1(c1 + 3.4) + ' Q' + f1(c0 - 2) + ',' + f1(c1) + ' ' + f1(c0 + 0.4) + ',' + f1(c1 + 3) + ' Q' + f1(c0 + 2.4) + ',' + f1(c1 + 0.6) + ' ' + f1(c0 + 4) + ',' + f1(c1 + 3.6), fill: pt.sfe('#2e7d4f'), stroke: LINEA, 'stroke-width': 0.3 }, alta);
      }
      if (b.mano === 'pugno') { manoChiusa(alta, pt, W[0], W[1], E[0], E[1], d, pelle); }
      else if (b.mano === 'aperta') { manoAperta(alta, pt, W[0], W[1], E[0], E[1], d, pelle, b.tipo); }
    }

    if (viaggia) { valigia(alta, pt, f1(X(braccia.V.w[0]) - X(0.5)), braccia.V.w[1] + 2, d); }
    if (!davanti[braccia.L.tipo]) { disegnaBraccio(braccia.L); }

    /* Busto di tre quarti: spalla vicina larga, spalla lontana scorciata, petto verso dove guarda. */
    var busto = 'M' + P(spV[0] - 1.4, spV[1] - 2.4) + ' Q' + P(spV[0] - 3.4, spV[1] - 1.4) + ' ' + P(spV[0] - 3, spV[1] + 2.6) +
      ' L' + P(-9.2, -50) + ' L' + P(-9.8, -45.2) + ' Q' + P(-1, -43.6) + ' ' + P(8.2, -45.4) + ' L' + P(7.8, -50) +
      ' Q' + P(9.4, -60) + ' ' + P(spL[0] + 2.6, spL[1] + 4.2) + ' Q' + P(spL[0] + 2.2, spL[1] - 0.8) + ' ' + P(spL[0] - 1.2, spL[1] - 2.4) +
      ' Q' + P(1, -78.4) + ' ' + P(spV[0] - 1.4, spV[1] - 2.4) + ' Z';
    var idClip = pt.id();
    var cp = el('clipPath', { id: idClip }, pt.defs);
    el('path', { d: busto }, cp);
    if (k === 'ragazzo') { el('path', { d: 'M' + P(-9.4, -75.6) + ' Q' + P(-9.6, -82) + ' ' + P(-1, -82.2) + ' Q' + P(6.4, -81.6) + ' ' + P(5.6, -76) + ' Z', fill: pt.cil(scuro(veste, 0.18)), stroke: LINEA, 'stroke-width': 0.35 }, alta); }
    el('path', { d: busto, fill: pt.cil(veste), stroke: LINEA, 'stroke-width': 0.4 }, alta);
    var dett = el('g', { 'clip-path': 'url(#' + idClip + ')' }, alta);
    /* Di spalle: colletto e bottoni non si vedono. */
    if (posa.spalle && !volont) { dett.setAttribute('visibility', 'hidden'); }
    var mezzo = 2.2; /* linea centrale del petto, spostata verso dove guarda */
    if (volont) {
      el('rect', { x: -16, y: -53, width: 32, height: 10, fill: pt.cil(DIVISA_BLU) }, dett);
      el('rect', { x: -16, y: -64.5, width: 32, height: 3.4, fill: pt.cil('#cfd6de') }, dett);
      el('rect', { x: -16, y: -55.8, width: 32, height: 2.4, fill: pt.cil('#cfd6de') }, dett);
      el('path', { d: 'M' + P(mezzo, -77) + ' L' + P(mezzo + 0.4, -44), stroke: scuro(GIALLO, 0.35), 'stroke-width': 0.5 }, dett);
      el('path', { d: 'M' + P(mezzo - 4.6, -77.6) + ' L' + P(mezzo, -72.6) + ' L' + P(mezzo + 3.6, -77.6), fill: 'none', stroke: scuro(GIALLO, 0.3), 'stroke-width': 0.9 }, dett);
    } else if (k === 'anziano') {
      el('path', { d: 'M' + P(mezzo - 4.2, -77.8) + ' L' + P(mezzo, -68) + ' L' + P(mezzo + 3.6, -77.8) + ' Z', fill: pt.cil('#eef2f6') }, dett);
      el('path', { d: 'M' + P(mezzo, -68) + ' L' + P(mezzo + 0.4, -44), stroke: scuro(veste, 0.45), 'stroke-width': 0.6 }, dett);
      [-63, -57, -51].forEach(function (yy) { el('circle', { cx: X(mezzo + 1), cy: yy, r: 0.75, fill: pt.sfe(chiaro(veste, 0.5)) }, dett); });
    } else if (k === 'ragazzo') {
      el('path', { d: 'M' + P(mezzo - 6, -56) + ' L' + P(mezzo + 5, -56) + ' L' + P(mezzo + 6, -47.5) + ' L' + P(mezzo - 7.2, -47.5) + ' Z', fill: scuro(veste, 0.18) }, dett);
      el('path', { d: 'M' + P(mezzo - 2, -76) + ' L' + P(mezzo - 2.3, -67) + ' M' + P(mezzo + 1.6, -76) + ' L' + P(mezzo + 1.8, -67), stroke: '#eef2f6', 'stroke-width': 0.55, 'stroke-linecap': 'round' }, dett);
    } else if (k === 'adulto' && (h % 2) === 0) {
      el('path', { d: 'M' + P(mezzo - 5, -78) + ' L' + P(mezzo, -60) + ' L' + P(mezzo + 4.2, -78) + ' Z', fill: pt.cil(f ? '#f1ece4' : '#e3e8ee') }, dett);
      el('path', { d: 'M' + P(mezzo - 5, -78) + ' L' + P(mezzo - 1.4, -64) + ' L' + P(mezzo - 6.4, -68) + ' Z', fill: scuro(veste, 0.22) }, dett);
      el('path', { d: 'M' + P(mezzo + 4.2, -78) + ' L' + P(mezzo + 1.2, -64) + ' L' + P(mezzo + 5.4, -68) + ' Z', fill: scuro(veste, 0.3) }, dett);
      el('path', { d: 'M' + P(mezzo, -60) + ' L' + P(mezzo + 0.3, -44), stroke: scuro(veste, 0.45), 'stroke-width': 0.5 }, dett);
    } else {
      el('path', { d: 'M' + P(mezzo - 4.4, -77.8) + ' Q' + P(mezzo, -73.4) + ' ' + P(mezzo + 4, -77.8), fill: 'none', stroke: scuro(veste, 0.3), 'stroke-width': 1.1 }, dett);
      el('rect', { x: -13, y: -47.6, width: 26, height: 2.6, fill: scuro(veste, 0.2) }, dett);
    }
    el('path', { d: busto, fill: pt.luce() }, alta);
    /* Tasca: il bordo copre il polso della mano in tasca. */
    ['V', 'L'].forEach(function (lt) {
      if (braccia[lt].tipo === 'tasca') { var w = braccia[lt].w; el('path', { d: 'M' + P(w[0] - 2.6, w[1] - 1.4) + ' L' + P(w[0] + 2.2, w[1] - 0.8), stroke: scuro(basso, 0.4), 'stroke-width': 0.8, 'stroke-linecap': 'round' }, alta); }
    });

    if (davanti[braccia.L.tipo]) { disegnaBraccio(braccia.L); }

    /* ---- Testa di tre quarti, girata verso l'altra persona; china se triste. ---- */
    var tg = 'translate(' + X(0.6) + ',-77) scale(' + testaS + ') translate(0,77)';
    if (posa.china) { tg += ' rotate(' + f1(13 * d) + ' ' + X(0.6) + ' -78)'; }
    var t = el('g', { transform: tg }, alta);
    var lunghi = f && k !== 'anziano';
    var cx = 0.9;
    if (lunghi && k !== 'bimbo') {
      var fondoC = (h % 2) ? -76.5 : -80.5;
      el('path', { d: 'M' + P(-8.6, -91) + ' Q' + P(-10, -84) + ' ' + P(-9, fondoC) + ' Q' + P(-5, fondoC + 1.2) + ' ' + P(-2.6, fondoC - 1) + ' L' + P(2, fondoC - 1) + ' Q' + P(4, fondoC + 0.6) + ' ' + P(6.6, fondoC + 2) + ' Q' + P(8.6, -84) + ' ' + P(7.6, -91) + ' Z', fill: pt.cil(scuro(capelli, 0.12)), stroke: LINEA, 'stroke-width': 0.35 }, t);
    }
    el('path', { d: 'M' + P(-2.8, -83) + ' L' + P(-3.2, -75.6) + ' Q' + P(0.4, -74) + ' ' + P(3.8, -75.6) + ' L' + P(3.4, -83) + ' Z', fill: pt.cil(scuro(pelle, 0.12)) }, t);
    el('ellipse', { cx: X(1), cy: -81, rx: 3.6, ry: 1.6, fill: '#0b1a33', 'fill-opacity': 0.22 }, t);
    el('ellipse', { cx: X(cx), cy: -89, rx: 7.3, ry: 8.4, fill: pt.sfe(pelle), stroke: LINEA, 'stroke-width': 0.4 }, t);
    /* Orecchio vicino (verso la nuca); quello lontano è nascosto dalla testa girata. */
    el('ellipse', { cx: X(cx - 4.6), cy: -88, rx: 1.4, ry: 2.2, fill: pt.sfe(scuro(pelle, 0.06)), stroke: LINEA, 'stroke-width': 0.3 }, t);
    el('path', { d: 'M' + P(cx - 4.9, -89) + ' Q' + P(cx - 4.2, -88) + ' ' + P(cx - 4.8, -86.8), fill: 'none', stroke: scuro(pelle, 0.35), 'stroke-width': 0.3 }, t);
    var calvo = !f && k === 'anziano' && (h % 4) === 1;
    if (calvo) {
      el('path', { d: 'M' + P(cx - 7.4, -85.4) + ' Q' + P(cx - 8, -93) + ' ' + P(cx - 4.6, -94.8) + ' Q' + P(cx - 5.4, -90) + ' ' + P(cx - 3.4, -85.6) + ' Z', fill: pt.sfe(capelli) }, t);
    } else if (f && k === 'anziano') {
      el('path', { d: 'M' + P(cx - 7.9, -84.6) + ' Q' + P(cx - 9.4, -91) + ' ' + P(cx - 7.8, -94.6) + ' Q' + P(cx - 5, -98.9) + ' ' + P(cx + 0.6, -98.2) + ' Q' + P(cx + 6, -98.4) + ' ' + P(cx + 7.6, -93.4) + ' Q' + P(cx + 8, -91.6) + ' ' + P(cx + 7.4, -89.6) + ' Q' + P(cx + 5.6, -93) + ' ' + P(cx + 2.6, -93.2) + ' Q' + P(cx - 1, -94.4) + ' ' + P(cx - 3, -91.6) + ' Q' + P(cx - 5.6, -89.4) + ' ' + P(cx - 5.4, -85) + ' Z', fill: pt.sfe(capelli), stroke: LINEA, 'stroke-width': 0.35 }, t);
      el('path', { d: 'M' + P(cx - 5.6, -95.4) + ' Q' + P(cx - 3.4, -96.8) + ' ' + P(cx - 1, -95.8) + ' M' + P(cx + 1.6, -96.6) + ' Q' + P(cx + 4, -97) + ' ' + P(cx + 5.8, -95), fill: 'none', stroke: scuro(capelli, 0.28), 'stroke-width': 0.4, 'stroke-linecap': 'round' }, t);
    } else if (lunghi) {
      el('path', { d: 'M' + P(cx - 8.2, -82) + ' Q' + P(cx - 9.6, -99.4) + ' ' + P(cx + 0.6, -98.8) + ' Q' + P(cx + 8.6, -98.8) + ' ' + P(cx + 7.6, -88.6) + ' Q' + P(cx + 6, -93) + ' ' + P(cx + 2, -93.4) + ' Q' + P(cx - 2.4, -94) + ' ' + P(cx - 4.4, -90.4) + ' Q' + P(cx - 5.8, -86.6) + ' ' + P(cx - 5.6, -82) + ' Z', fill: pt.sfe(capelli), stroke: LINEA, 'stroke-width': 0.35 }, t);
      if (k === 'bimbo') { el('ellipse', { cx: X(cx - 8.4), cy: -85, rx: 2, ry: 3.6, fill: pt.sfe(capelli), stroke: LINEA, 'stroke-width': 0.3 }, t); }
    } else {
      el('path', { d: 'M' + P(cx - 7.6, -86) + ' Q' + P(cx - 8.8, -99) + ' ' + P(cx + 0.6, -98.6) + ' Q' + P(cx + 8.2, -98.4) + ' ' + P(cx + 7.4, -89) + ' Q' + P(cx + 6, -93.2) + ' ' + P(cx + 2.2, -93.6) + ' Q' + P(cx - 2, -94) + ' ' + P(cx - 3.8, -91.6) + ' Q' + P(cx - 5, -88.8) + ' ' + P(cx - 5.2, -86) + ' Z', fill: pt.sfe(capelli), stroke: LINEA, 'stroke-width': 0.35 }, t);
    }
    if (posa.spalle) {
      /* Di spalle: si vede la nuca, nessun tratto del viso. */
      if (calvo) { el('path', { d: 'M' + P(cx - 7.2, -86.4) + ' Q' + P(cx, -82.6) + ' ' + P(cx + 7.2, -86.4) + ' L' + P(cx + 6.8, -84) + ' Q' + P(cx, -80.8) + ' ' + P(cx - 6.8, -84) + ' Z', fill: pt.sfe(capelli) }, t); }
      else {
        el('ellipse', { cx: X(cx), cy: -90.2, rx: 7.5, ry: 8, fill: pt.sfe(capelli), stroke: LINEA, 'stroke-width': 0.35 }, t);
        /* Ciocche e attaccatura sulla nuca: la testa si legge come vista da dietro. */
        el('path', { d: 'M' + P(cx - 4.6, -96) + ' Q' + P(cx - 1.4, -91) + ' ' + P(cx - 3.2, -84.6) + ' M' + P(cx + 0.4, -97.6) + ' Q' + P(cx + 2.4, -91.6) + ' ' + P(cx + 1.2, -83.8) + ' M' + P(cx + 4.4, -96) + ' Q' + P(cx + 5.8, -91) + ' ' + P(cx + 4.8, -85.2), fill: 'none', stroke: scuro(capelli, 0.3), 'stroke-width': 0.45, 'stroke-linecap': 'round' }, t);
        el('path', { d: 'M' + P(cx - 6.4, -85.4) + ' Q' + P(cx, -81.2) + ' ' + P(cx + 6.4, -85.4), fill: 'none', stroke: scuro(capelli, 0.35), 'stroke-width': 0.5 }, t);
        el('ellipse', { cx: X(cx - 7.2), cy: -88.4, rx: 1.2, ry: 2, fill: pt.sfe(scuro(pelle, 0.06)), stroke: LINEA, 'stroke-width': 0.3 }, t);
        el('ellipse', { cx: X(cx + 7.2), cy: -88.4, rx: 1.2, ry: 2, fill: pt.sfe(scuro(pelle, 0.1)), stroke: LINEA, 'stroke-width': 0.3 }, t);
      }
    } else {
      viso(t, pt, X, cx, pelle, capelli, occhiali, k === 'anziano', posa.china);
    }

    if (!davanti[braccia.V.tipo] || true) { disegnaBraccio(braccia.V); }
  }

  /* Viso di tre quarti: centro spostato verso dove guarda, occhio lontano più stretto, naso di profilo. */
  function viso(t, pt, X, cx, pelle, capelli, occhiali, anziano, china) {
    var tratto = scuro(GRIGI.indexOf(capelli) >= 0 ? '#8a8f98' : capelli, 0.15);
    var c = cx + 2.4;
    var occhi = [[c - 2.5, 0.8], [c + 2.1, 0.62]];
    occhi.forEach(function (o) {
      if (china) {
        el('path', { d: 'M' + X(o[0] - o[1]) + ',-88 Q' + X(o[0]) + ',-87.2 ' + X(o[0] + o[1]) + ',-88', fill: 'none', stroke: '#1d2433', 'stroke-width': 0.5, 'stroke-linecap': 'round' }, t);
      } else {
        el('ellipse', { cx: X(o[0]), cy: -88.4, rx: o[1], ry: 0.98, fill: '#1d2433' }, t);
        el('circle', { cx: f1(X(o[0]) - 0.22), cy: -88.75, r: 0.22, fill: '#ffffff', 'fill-opacity': 0.8 }, t);
      }
      el('path', { d: 'M' + X(o[0] - 1.1) + ',-90.9 Q' + X(o[0]) + ',-91.6 ' + X(o[0] + 1.1) + ',-90.9', fill: 'none', stroke: tratto, 'stroke-width': 0.55, 'stroke-linecap': 'round' }, t);
    });
    el('ellipse', { cx: X(c - 3.2), cy: -85.6, rx: 1.5, ry: 0.8, fill: '#d0685e', 'fill-opacity': 0.16 }, t);
    el('path', { d: 'M' + X(c + 0.1) + ',-88 L' + X(c + 1.5) + ',-85.6 L' + X(c + 0.2) + ',-85.2', fill: 'none', stroke: scuro(pelle, 0.38), 'stroke-width': 0.45, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, t);
    el('path', { d: 'M' + X(c - 1.6) + ',-83.3 Q' + X(c - 0.2) + ',' + (china ? '-83.6' : '-82.6') + ' ' + X(c + 1.1) + ',-83.3', fill: 'none', stroke: '#8a4b3e', 'stroke-width': 0.6, 'stroke-linecap': 'round' }, t);
    if (anziano) {
      el('path', { d: 'M' + X(c - 3) + ',-85 Q' + X(c - 3.3) + ',-83.6 ' + X(c - 2.8) + ',-82.6', fill: 'none', stroke: scuro(pelle, 0.25), 'stroke-width': 0.3, 'stroke-linecap': 'round' }, t);
    }
    if (occhiali) {
      el('ellipse', { cx: X(c - 2.5), cy: -88.4, rx: 1.9, ry: 1.8, fill: '#ffffff', 'fill-opacity': 0.12, stroke: '#2f3540', 'stroke-width': 0.42 }, t);
      el('ellipse', { cx: X(c + 2.1), cy: -88.4, rx: 1.4, ry: 1.8, fill: '#ffffff', 'fill-opacity': 0.12, stroke: '#2f3540', 'stroke-width': 0.42 }, t);
      el('path', { d: 'M' + X(c - 0.6) + ',-88.6 L' + X(c + 0.7) + ',-88.6 M' + X(c - 4.4) + ',-88.6 L' + X(c - 6.2) + ',-88', stroke: '#2f3540', 'stroke-width': 0.4 }, t);
    }
  }

  /* Mano chiusa: dorso, quattro dita piegate (tre solchi) e pollice distinto verso dove guarda. Cinque dita. */
  function manoChiusa(g, pt, wx, wy, ex, ey, d, pelle) {
    var dx = wx - ex, dy = wy - ey, l = Math.sqrt(dx * dx + dy * dy) || 1;
    var cx = wx + dx / l * 2.4, cy = wy + dy / l * 2.4;
    var ang = Math.atan2(dy, dx) * 180 / Math.PI - 90;
    var m = el('g', { transform: 'translate(' + f1(cx) + ',' + f1(cy) + ') rotate(' + f1(ang) + ') scale(1.12)' }, g);
    el('path', { d: 'M-2.3,-2.2 Q-2.6,1.6 -1.6,2.8 Q0,3.6 1.7,2.8 Q2.7,1.6 2.3,-2.2 Q0,-3.4 -2.3,-2.2 Z', fill: pt.sfe(pelle), stroke: LINEA, 'stroke-width': 0.3 }, m);
    [-0.85, 0, 0.85].forEach(function (x) {
      el('line', { x1: x, y1: 1.1, x2: f1(x * 1.05), y2: 3.1, stroke: scuro(pelle, 0.38), 'stroke-width': 0.28, 'stroke-linecap': 'round' }, m);
    });
    var ps = Math.cos(ang * Math.PI / 180) >= 0 ? d : -d;
    el('ellipse', { cx: f1(ps * 2.1), cy: 0.2, rx: 0.95, ry: 1.9, transform: 'rotate(' + f1(-ps * 18) + ' ' + f1(ps * 2.1) + ' 0.2)', fill: pt.sfe(chiaro(pelle, 0.06)), stroke: scuro(pelle, 0.4), 'stroke-width': 0.28 }, m);
  }

  /* Mano aperta: palmo, quattro dita affiancate e pollice staccato. Cinque dita anatomiche. */
  function manoAperta(g, pt, wx, wy, ex, ey, d, pelle, tipo) {
    var dx = wx - ex, dy = wy - ey;
    var ang = Math.atan2(dy, dx) * 180 / Math.PI;
    if (tipo === 'petto') { ang = d > 0 ? -8 : 188; }
    var m = el('g', { transform: 'translate(' + f1(wx) + ',' + f1(wy) + ') rotate(' + f1(ang) + ')' }, g);
    var su = Math.cos(ang * Math.PI / 180) >= 0 ? -1 : 1; /* il pollice resta in alto */
    var ombra = scuro(pelle, 0.4);
    [[3.2, -1.25, 2.1], [3.5, -0.42, 2.6], [3.5, 0.42, 2.5], [3.2, 1.22, 2.0]].forEach(function (dt) {
      var yy = dt[1] * -su;
      el('path', { d: capsula(dt[0], yy, 0.86, dt[0] + dt[2], yy * 1.08, 0.78), fill: pt.sfe(pelle), stroke: ombra, 'stroke-width': 0.22 }, m);
    });
    el('path', { d: 'M0,-1.7 Q2.6,-2.1 3.8,-1.6 L3.8,1.6 Q2.4,2.2 0,1.7 Z', fill: pt.sfe(pelle), stroke: LINEA, 'stroke-width': 0.28 }, m);
    el('path', { d: capsula(1.2, su * 1.4, 1.05, 3.2, su * 2.9, 0.92), fill: pt.sfe(chiaro(pelle, 0.05)), stroke: ombra, 'stroke-width': 0.24 }, m);
  }

  /* Valigia con le ruote tenuta per la maniglia, vista di tre quarti: fronte, fianco e coperchio estrusi. */
  function valigia(g0, pt, hx, hy, d) {
    var g = el('g', { transform: 'translate(' + f1(hx) + ',' + f1(hy) + ')' }, g0);
    var baseY = -hy - 0.4, top = baseY - 27;
    el('path', { d: 'M-1.4,' + f1(top) + ' L-1.4,0 M1.4,' + f1(top) + ' L1.4,0', stroke: '#8a94a3', 'stroke-width': 1 }, g);
    el('path', { d: 'M' + f1(-6.2 - d * 0) + ',' + f1(top + 2) + ' L' + f1(6.2) + ',' + f1(top + 2) + ' L' + f1(6.2 + 3.4) + ',' + f1(top - 0.4) + ' L' + f1(-6.2 + 3.4) + ',' + f1(top - 0.4) + ' Z', fill: chiaro('#3d5a6c', 0.25) }, g);
    el('path', { d: 'M6.2,' + f1(top + 2) + ' L9.6,' + f1(top - 0.4) + ' L9.6,' + f1(baseY - 2.4) + ' L6.2,' + f1(baseY) + ' Z', fill: scuro('#3d5a6c', 0.35) }, g);
    el('rect', { x: -6.2, y: f1(top + 2), width: 12.4, height: f1(baseY - top - 2), rx: 1.6, fill: pt.cil('#3d5a6c'), stroke: LINEA, 'stroke-width': 0.35 }, g);
    el('rect', { x: -6.2, y: f1(top + 2), width: 12.4, height: f1(baseY - top - 2), rx: 1.6, fill: pt.luce() }, g);
    [-3, 0, 3].forEach(function (dx) { el('line', { x1: dx, y1: f1(top + 4), x2: dx, y2: f1(baseY - 2), stroke: scuro('#3d5a6c', 0.3), 'stroke-width': 0.5 }, g); });
    el('circle', { cx: -4.2, cy: f1(baseY + 0.6), r: 1.3, fill: '#1c2430' }, g);
    el('circle', { cx: 4, cy: f1(baseY + 0.6), r: 1.3, fill: '#1c2430' }, g);
  }

  /* Oggetto simbolo di ogni opera, per il riquadro dell'esito: disegno a rilievo misurato in un tondo. */
  function emblema(n) {
    var svg = el('svg', { viewBox: '0 0 48 48', 'class': 'emblema', 'aria-hidden': 'true', focusable: 'false', width: 48, height: 48 });
    var pt = new Pittore(svg);
    var fondo = pt.sfum('radialGradient', 'fondo', { cx: 0.38, cy: 0.3, r: 0.75 }, [[0, '#ffffff'], [0.7, '#e3eef9'], [1, '#c3d6ea']]);
    el('circle', { cx: 24, cy: 24.6, r: 22.4, fill: '#0b1a33', 'fill-opacity': 0.18 }, svg);
    el('circle', { cx: 24, cy: 23.4, r: 22, fill: fondo, stroke: BLU, 'stroke-width': 1.6 }, svg);
    el('ellipse', { cx: 26, cy: 37.4, rx: 13, ry: 2.6, fill: pt.terra() }, svg);
    var L = 'rgba(11,26,51,.5)', g = el('g', {}, svg);
    function p(d, fill, extra) { var a = { d: d, fill: fill, stroke: L, 'stroke-width': 0.6 }, k2; for (k2 in extra || {}) { if (Object.prototype.hasOwnProperty.call(extra, k2)) { a[k2] = extra[k2]; } } return el('path', a, g); }
    switch (n) {
      case 0: /* pagnotta */
        p('M9,31 Q8,19 24,18 Q40,19 39,31 Q24,35 9,31 Z', pt.sfe('#b07a45'));
        p('M16,22 L19,27 M22,20.5 L25,26 M28,20.5 L31,25.6', 'none', { stroke: '#8a5428', 'stroke-width': 1.1, 'stroke-linecap': 'round' });
        break;
      case 1: /* bicchiere d'acqua */
        p('M15,11 L33,11 L30.5,36 Q24,38 17.5,36 Z', pt.cil('#dbe9f5'), { 'fill-opacity': 0.9 });
        p('M16.4,19 L31.6,19 L30.5,36 Q24,38 17.5,36 Z', pt.cil(AZZ), { 'fill-opacity': 0.75 });
        el('ellipse', { cx: 24, cy: 19, rx: 7.6, ry: 1.4, fill: chiaro(AZZ, 0.45) }, g);
        el('ellipse', { cx: 24, cy: 11, rx: 9, ry: 1.6, fill: 'none', stroke: '#9fb4c8', 'stroke-width': 0.8 }, g);
        p('M18,13 L19,33', 'none', { stroke: '#ffffff', 'stroke-width': 1.2, 'stroke-opacity': 0.8, 'stroke-linecap': 'round' });
        break;
      case 2: /* giacca calda */
        p('M17,10 L31,10 L39,16 L37,25 L33,23 L33,38 L15,38 L15,23 L11,25 L9,16 Z', pt.cil('#2e7d4f'));
        p('M20,10 L24,17 L28,10', 'none', { stroke: '#1e5636', 'stroke-width': 1.2 });
        p('M24,17 L24,38', 'none', { stroke: '#1e5636', 'stroke-width': 0.9 });
        [22, 27, 32].forEach(function (y) { el('circle', { cx: 25.6, cy: y, r: 0.9, fill: pt.sfe('#e9edf2') }, g); });
        break;
      case 3: /* casa con la porta aperta, estrusa */
        p('M29,22 L38,17 L38,34 L29,38 Z', scuro('#d8c3a0', 0.3));
        p('M10,22 L19.5,12 L29,22 L29,38 L10,38 Z', pt.cil('#e6d4b4'));
        p('M19.5,12 L29,22 L38,17 L28.5,8 Z', pt.cil('#a4483c'));
        p('M8.6,23 L19.5,11.4 L30.4,23', 'none', { stroke: '#7d342b', 'stroke-width': 1.6, 'stroke-linejoin': 'round' });
        p('M16,38 L16,27 L23,27 L23,38 Z', '#ffe27a');
        p('M16,27 L13.6,29 L13.6,38.8 L16,38 Z', pt.cil('#6b4a30'));
        break;
      case 4: /* tazza calda */
        p('M13,20 L33,20 L31,35 Q23,38 15,35 Z', pt.cil('#f4f6f8'));
        p('M33,23 Q39,23 38,28 Q37,32 31.6,31.4', 'none', { stroke: '#c9d1da', 'stroke-width': 2.2, 'stroke-linecap': 'round' });
        el('ellipse', { cx: 23, cy: 20, rx: 10, ry: 2, fill: '#8a5a3a' }, g);
        p('M19,16 Q17,13 19,10 M24,16 Q22,12.5 24,9 M29,16 Q27,13 29,10', 'none', { stroke: '#9fb4c8', 'stroke-width': 1.1, 'stroke-linecap': 'round' });
        break;
      case 5: /* lettera */
        p('M8,15 L40,15 L40,35 L8,35 Z', pt.cil('#f4f1ea'));
        p('M8,15 L24,27 L40,15', 'none', { stroke: '#b7ad9c', 'stroke-width': 1 });
        p('M8,35 L20,24 M40,35 L28,24', 'none', { stroke: '#d3cbbd', 'stroke-width': 0.8 });
        el('rect', { x: 31, y: 18, width: 6, height: 5, fill: AZZ }, g);
        break;
      case 6: /* mazzo di fiori bianchi */
        p('M23,38 L19,22 M24,38 L24,20 M25,38 L29,22', 'none', { stroke: '#2e7d4f', 'stroke-width': 1.3 });
        [[19, 18], [24, 15], [29, 18], [21.5, 23], [26.5, 23]].forEach(function (c) { el('circle', { cx: c[0], cy: c[1], r: 3.6, fill: pt.sfe('#f7f7f2'), stroke: L, 'stroke-width': 0.5 }, g); el('circle', { cx: c[0], cy: c[1], r: 0.9, fill: GIALLO }, g); });
        p('M20.5,30 L27.5,30 L26.5,33 L21.5,33 Z', pt.cil(BLU));
        break;
      case 7: /* cartello con due direzioni */
        p('M22.6,12 L25.4,12 L25.4,38 L22.6,38 Z', pt.cil('#7a5a3a'));
        p('M24,14 L36,14 L40,18 L36,22 L24,22 Z', pt.cil(BLU));
        p('M24,24 L12,24 L8,28 L12,32 L24,32 Z', pt.cil(AZZ));
        break;
      case 8: /* libro aperto */
        p('M24,16 Q15,12 8,15 L8,35 Q15,32 24,36 Z', pt.cil('#f7f4ec'));
        p('M24,16 Q33,12 40,15 L40,35 Q33,32 24,36 Z', pt.cil('#ece6d8'));
        p('M12,20 Q16,19 20,20.5 M12,24 Q16,23 20,24.5 M28,20.5 Q32,19 36,20 M28,24.5 Q32,23 36,24', 'none', { stroke: '#9aa6b5', 'stroke-width': 0.8 });
        p('M8,35 Q15,32 24,36 Q33,32 40,35 L40,37 Q33,34 24,38 Q15,34 8,37 Z', BLU);
        break;
      case 9: /* fumetto: parlarsi con calma */
        p('M9,13 Q9,10 12,10 L36,10 Q39,10 39,13 L39,27 Q39,30 36,30 L21,30 L14,36 L15.6,30 L12,30 Q9,30 9,27 Z', pt.cil('#f4f6f8'));
        [18, 24, 30].forEach(function (x) { el('circle', { cx: x, cy: 20, r: 1.8, fill: pt.sfe(BLU) }, g); });
        break;
      case 10: /* ombrello che ripara */
        p('M8,24 Q24,4 40,24 Q36,22 32,24 Q28,21.6 24,24 Q20,21.6 16,24 Q12,22 8,24 Z', pt.cil(BLU));
        p('M24,9 L24,34 Q24,38 20.5,37', 'none', { stroke: '#4a5568', 'stroke-width': 1.5, 'stroke-linecap': 'round' });
        break;
      case 11: /* ponte di pietra: ricucire */
        p('M6,22 L42,22 L42,36 L37,36 Q37,27 24,27 Q11,27 11,36 L6,36 Z', pt.cil('#c9bba0'));
        p('M6,22 L42,22 L42,24 L6,24 Z', chiaro('#c9bba0', 0.3));
        p('M15,22 L15,26 M24,22 L24,27 M33,22 L33,26', 'none', { stroke: '#a39478', 'stroke-width': 0.7 });
        break;
      case 12: /* clessidra: pazienza */
        p('M14,9 L34,9 L34,12 L14,12 Z', pt.cil('#7a5a3a'));
        p('M14,36 L34,36 L34,39 L14,39 Z', pt.cil('#7a5a3a'));
        p('M16,12 L32,12 Q31,20 25,24 Q31,28 32,36 L16,36 Q17,28 23,24 Q17,20 16,12 Z', pt.cil('#e3eef9'), { 'fill-opacity': 0.9 });
        p('M19,16 L29,16 Q27,20 24,22.6 Q21,20 19,16 Z', '#d9b96a');
        p('M18,35.5 Q24,29 30,35.5 Z', '#d9b96a');
        break;
      default: /* candela accesa */
        p('M19,20 L29,20 L29,37 L19,37 Z', pt.cil('#f4f1ea'));
        el('ellipse', { cx: 24, cy: 20, rx: 5, ry: 1.2, fill: '#fffbe9', stroke: L, 'stroke-width': 0.5 }, g);
        p('M24,19 L24,16.5', 'none', { stroke: '#3a2a1a', 'stroke-width': 0.8 });
        p('M24,8 Q28,13 26.4,16 Q24,18.4 21.6,16 Q20,13 24,8 Z', pt.sfe(GIALLO), { stroke: 'rgba(120,100,0,.5)' });
        el('ellipse', { cx: 24, cy: 14.6, rx: 1.1, ry: 1.8, fill: '#ffffff', 'fill-opacity': 0.85 }, g);
        p('M17,37 L31,37 L32,39 L16,39 Z', pt.cil('#9aa6b5'));
    }
    return svg;
  }

  /* Persone su un SVG con le coordinate dell'immagine di sfondo (1280 x 714): altezza secondo la distanza
     dall'orizzonte, rivolte l'una verso l'altra, disegnate dalla più lontana alla più vicina. */
  var ALTEZZA = { adulto: 1, anziano: 0.95, giovane: 0.98, ragazzo: 0.9, bimbo: 0.66 };
  function persone(svg, prosp, posti, personaggi, opera, rng, reazione) {
    var pt = new Pittore(svg), lista = [], i;
    lista.push({ p: { n: 'Tu', g: 'm', k: 'ragazzo' }, tu: true, at: posti[0] });
    for (i = 0; i < personaggi.length && i < 2; i++) { lista.push({ p: personaggi[i], tu: false, at: posti[i + 1] }); }
    lista.forEach(function (o, n) {
      o.posa = scegliPosa(o.p, o.tu, opera, rng);
      o.ritardo = f1(rng() * 3);
      var verso = n === 0 ? lista[1].at[0] : lista[0].at[0];
      o.d = verso >= o.at[0] ? 1 : -1;
      var tipo = o.tu || inPool(o.p.n, 'volontario') ? 'giovane' : o.p.k;
      o.alto = prosp.k * (o.at[1] - prosp.oriz) * (ALTEZZA[tipo] || 1);
    });
    /* Conseguenza della scelta, vista nella scena: dopo un gesto riuscito chi è stato aiutato alza la testa
       e si rivolge al volontario; dopo un gesto che lascia la persona da sola, lei si gira di spalle, a testa bassa. */
    var spalle = reazione === -1;
    if (spalle) { reazione = 0; }
    if (reazione === 2 || reazione === 0) {
      lista.forEach(function (o) {
        if (o.tu) { if (reazione === 0) { o.posa.lontano = 'giu'; o.posa.vicino = 'giu'; o.posa.inclina = 0; } return; }
        if (reazione === 2) {
          o.posa.china = false; o.posa.inclina = Math.min(o.posa.inclina || 0, 1.5);
          if (o.posa.lontano === 'conserte' || o.posa.lontano === 'giunte') { o.posa.lontano = 'petto'; o.posa.vicino = 'giu'; }
        } else {
          o.d = -o.d; o.posa.china = true;
        }
        /* Nella scena ferma di fine giornata, se non è andata bene, la persona si vede di spalle. */
        if (spalle) { o.posa.spalle = true; o.posa.china = false; if (o.posa.vicino !== 'bastone' && o.posa.vicino !== 'valigia') { o.posa.vicino = 'giu'; } o.posa.lontano = 'giu'; }
      });
    }
    lista.slice().sort(function (a, b) { return a.at[1] - b.at[1]; }).forEach(function (o) {
      figura(svg, pt, o.at[0], o.at[1], o.alto, o.p, o.tu, o.d, o.posa, o.ritardo);
    });
  }

  /* La scena: sfondo dipinto del luogo (CSS, classe luogo-NOME), due veli di colore per stagione e momento,
     persone in 2.5D nella prospettiva dello sfondo, didascalia su fascia piena. L'SVG ha le misure
     dell'immagine e il CSS lo sovrappone all'immagine esattamente come lo sfondo. */
  function scena(contenitore, luogo, stagione, momento, personaggi, opera, seme, reazione) {
    contenitore.textContent = '';
    contenitore.className = 'scena luogo-' + luogo + ' stagione-' + stagione + ' momento-' + momento;
    var quadro = document.createElement('div');
    quadro.className = 'quadro';
    var v1 = document.createElement('div'); v1.className = 'velo velo-stagione';
    var v2 = document.createElement('div'); v2.className = 'velo velo-momento';
    quadro.appendChild(v1); quadro.appendChild(v2);
    var svg = el('svg', { viewBox: '0 0 1280 714', 'class': 'figure', 'aria-hidden': 'true', focusable: 'false', preserveAspectRatio: 'xMidYMid meet' });
    var pr = PROSPETTIVA[luogo] || PROSPETTIVA.piazza;
    var posti = personaggi.length > 1 ? [pr.tu, pr.due[0], pr.due[1]] : [pr.tu, pr.uno];
    persone(svg, pr, posti, personaggi, opera, mulberry32(seme >>> 0), reazione);
    quadro.appendChild(svg);
    contenitore.appendChild(quadro);
    var cap = document.createElement('figcaption');
    cap.className = 'didascalia';
    var targa = document.createElement('span'); targa.className = 'targa';
    targa.textContent = D.luoghi[luogo] ? D.luoghi[luogo].nome : '';
    var nota = document.createElement('span'); nota.className = 'nota-img';
    nota.textContent = 'Immagini illustrative, luoghi immaginari';
    cap.appendChild(targa); cap.appendChild(nota);
    contenitore.appendChild(cap);
  }

  /* Copertina: il volontario e una signora del paese sul selciato della piazza dipinta. */
  function copertinaPersone() {
    var fig = document.querySelector('.cop-figura');
    if (!fig || fig.querySelector('.cop-persone')) { return; }
    var svg = el('svg', { viewBox: '0 0 1280 714', 'class': 'cop-persone', 'aria-hidden': 'true', focusable: 'false', preserveAspectRatio: 'xMidYMid meet' });
    persone(svg, PROSPETTIVA.piazza, [[352, 612], [500, 604]], [{ n: 'Teresa', g: 'f', k: 'anziano' }], 10, mulberry32(7));
    fig.appendChild(svg);
  }


  /* ---------- Scelta degli episodi di una partita ---------- */
  /* Ogni episodio ha un suo generatore a semi (seme della partita + posizione): così «Riprova lo stesso caso»
     ritrova le stesse persone, gli stessi luoghi e le stesse stagioni qualunque cosa si scelga. L'ordine
     delle risposte dipende anche dal numero del tentativo, per non imparare la posizione invece del gesto. */
  var LIBERA = 'libera', AIUTO = 'aiuto';
  var EPISODI_GRAVI = [1, 4, 6, 10]; /* dar da bere (caldo), visitare gli infermi, seppellire i morti, consolare */

  function scegliEpisodi(rng, viste) {
    var tutti = D.episodi, i;
    var nuoviTot = 0;
    for (i = 0; i < tutti.length; i++) { if (viste.indexOf(tutti[i].id) < 0) { nuoviTot += 1; } }
    if (nuoviTot === 0) { viste.length = 0; }
    /* Ogni opera ha una lista di episodi; si preferiscono le opere con episodi nuovi. */
    var perOpera = [];
    for (i = 0; i < D.opere.length; i++) { perOpera.push([]); }
    for (i = 0; i < tutti.length; i++) { perOpera[tutti[i].opera].push(tutti[i]); }
    var conNuovi = [], senza = [];
    mescola(rng, D.opere.map(function (o, n) { return n; })).forEach(function (n) {
      var nuovi = perOpera[n].filter(function (e) { return viste.indexOf(e.id) < 0; });
      (nuovi.length ? conNuovi : senza).push(n);
    });
    var scelte = conNuovi.concat(senza).slice(0, PER_PARTITA);
    return mescola(rng, scelte).map(function (n) {
      var nuovi = perOpera[n].filter(function (e) { return viste.indexOf(e.id) < 0; });
      return pesca(rng, nuovi.length ? nuovi : perOpera[n]);
    });
  }

  /* modo: LIBERA o AIUTO. stesso: la partita da rifare con lo stesso caso (o null per un caso nuovo). */
  function nuovaPartita(modo, stesso) {
    var seed, episodi, viste = leggiViste(), tentativo = 0;
    if (stesso) {
      seed = stesso.seed; episodi = stesso.episodi; tentativo = stesso.tentativo + 1;
    } else {
      contaPartite += 1;
      seed = seedFisso !== null ? (seedFisso + contaPartite - 1) >>> 0 : seedCasuale();
      episodi = scegliEpisodi(mulberry32(seed), viste);
    }
    return {
      seed: seed, episodi: episodi, tentativo: tentativo, riprova: !!stesso, modo: modo,
      i: -1, fiducia: 0, amici: [], pendenti: [], esiti: [], usati: {}, viste: viste, corrente: null
    };
  }

  function rngEpisodio(p, i, quale) { return mulberry32((p.seed + 104729 * (i + 1) + quale) >>> 0); }

  /* Prepara le variabili di un episodio: persone, luogo, momento, stagione. */
  function preparaEpisodio(p, ep) {
    var rng = rngEpisodio(p, p.i, 0), v = {}, k, pool, cand, c;
    for (k in ep.chi) {
      if (!Object.prototype.hasOwnProperty.call(ep.chi, k)) { continue; }
      pool = D.persone[ep.chi[k]];
      cand = pool.filter(function (x) { return !p.usati[x.n]; });
      if (!cand.length) { cand = pool; p.usati = {}; }
      c = pesca(rng, cand);
      p.usati[c.n] = true;
      v[k] = c;
    }
    var luogoId = pesca(rng, ep.luoghi);
    var stagione = pesca(rng, ep.stagioni || ['primavera', 'estate', 'autunno', 'inverno']);
    var momento = pesca(rng, ep.momenti || ['mattina', 'pomeriggio', 'sera']);
    var L = D.luoghi[luogoId];
    v.luogo = L.in;
    v.Luogo = maiusc(L.in);
    v.quando = D.momenti[momento] + ' ' + D.stagioni[stagione].di;
    var riga = pesca(rng, L.riga) + ' ' + pesca(rng, D.stagioni[stagione].riga);
    var reazioneN = Math.floor(rng() * 6);
    /* La persona aiutata nei giorni scorsi compare con un generatore a parte: i gesti scelti non cambiano il resto del caso. */
    var amico = null, rngA = rngEpisodio(p, p.i, 1);
    if (!ep.nosp && p.amici.length && rngA() < 0.6) {
      var possibili = p.amici.filter(function (a) {
        return (!v.A || a.n !== v.A.n) && (!v.B || a.n !== v.B.n);
      });
      if (possibili.length) { amico = pesca(rngA, possibili); v.R = amico; }
    }
    v.X = v[ep.amico || 'A'] || v.A;
    var voci = ep.scelte.map(function (s) {
      return { t: riempi(s[0], v), v: s[1], x: riempi(s[2], v), speciale: false };
    });
    if (amico) {
      voci.push({ t: riempi(D.speciale.t, v), v: 2, x: riempi(D.speciale.x, v), speciale: true });
    }
    return {
      ep: ep, vars: v, luogoId: luogoId, stagione: stagione, momento: momento,
      titolo: ep.titolo, riga: riga, reazioneN: reazioneN,
      testo: riempi(ep.intro, v),
      voci: mescola(mulberry32((p.seed ^ 0x5bd1e995 ^ (p.tentativo * 2654435761)) + p.i * 31 >>> 0), voci),
      persone: ['A', 'B'].filter(function (n) { return v[n]; }).map(function (n) { return v[n]; }),
      semeScena: (p.seed + 7919 * (p.i + 1)) >>> 0
    };
  }

  /* Conseguenza descrittiva di un gesto, senza verdetto. */
  function reazione(c, voce) {
    var L = D.libero;
    if (voce.v === 0 && L.caldo[c.ep.id]) { return riempi(L.caldo[c.ep.id], c.vars); }
    if (voce.speciale) { return riempi(L.reazioneSpeciale, c.vars); }
    var lista = L.reazioni[voce.v];
    return riempi(lista[c.reazioneN % lista.length], c.vars);
  }

  /* ---------- Interfaccia ---------- */
  function $(id) { return document.getElementById(id); }
  var partita = null;
  var inAttesa = false;
  var ultimaPartita = null;

  function mostra(id) {
    ['intro', 'game', 'end'].forEach(function (s) { $(s).hidden = (s !== id); });
    window.scrollTo(0, 0);
  }
  function svuota(n) { while (n.firstChild) { n.removeChild(n.firstChild); } }
  function crea(tag, classe, testo) {
    var e = document.createElement(tag);
    if (classe) { e.className = classe; }
    if (testo !== undefined) { e.textContent = testo; }
    return e;
  }
  function bottone(testo, classe, fn) {
    var b = crea('button', classe || 'bottone', testo);
    b.type = 'button';
    b.addEventListener('click', fn);
    return b;
  }
  function modoScelto() {
    var r = document.querySelector('input[name="modo"]:checked');
    return r && r.value === LIBERA ? LIBERA : AIUTO;
  }
  function impostaModo(modo) {
    ['modo', 'modo-g'].forEach(function (nome) {
      var r = document.querySelector('input[name="' + nome + '"][value="' + modo + '"]');
      if (r) { r.checked = true; }
    });
    if (partita) { partita.modo = modo; }
    $('modo-hud').textContent = 'Modalit\u00e0: ' + (modo === AIUTO ? 'Con aiuto' : 'Libera');
  }

  /* HUD: episodio e fiducia con numeri grandi; "+N" che sale quando la fiducia cresce. */
  function hud(id, etichetta, numero, coda) {
    var n = $(id);
    svuota(n);
    n.appendChild(crea('span', 'hud-et', etichetta + ' '));
    n.appendChild(crea('span', 'hud-num', String(numero)));
    if (coda) { n.appendChild(crea('span', 'hud-coda', ' ' + coda)); }
  }
  var fiduciaMostrata = 0;
  function mostraFiducia(valore) {
    hud('fiducia', 'Fiducia nel paese:', valore);
    var box = $('fiducia');
    if (valore > fiduciaMostrata) {
      box.classList.remove('cresce');
      void box.offsetWidth;
      box.classList.add('cresce');
      var piu = crea('span', 'piu', '+' + (valore - fiduciaMostrata));
      piu.setAttribute('aria-hidden', 'true');
      box.appendChild(piu);
      window.setTimeout(function () { if (piu.parentNode) { piu.parentNode.removeChild(piu); } }, 1300);
    }
    fiduciaMostrata = valore;
  }

  function inizia(modo, stesso) {
    partita = nuovaPartita(modo, stesso || null);
    ultimaPartita = partita;
    fiduciaMostrata = 0;
    impostaModo(modo);
    svuota($('diario'));
    $('diario-vuoto').hidden = false;
    mostra('game');
    prossimo();
  }

  function prossimo() {
    partita.i += 1;
    if (partita.i >= partita.episodi.length) { fine(); return; }
    var ep = partita.episodi[partita.i];
    var c = preparaEpisodio(partita, ep);
    partita.corrente = c;
    c.tentati = [];
    /* «Riprova» non scrive nulla nell'elenco delle storie già viste. */
    if (!partita.riprova && partita.viste.indexOf(ep.id) < 0) { partita.viste.push(ep.id); scriviViste(partita.viste); }

    hud('progresso', 'Episodio', partita.i + 1, 'di ' + partita.episodi.length);
    $('barra-riempi').style.width = Math.round((partita.i / partita.episodi.length) * 100) + '%';
    mostraFiducia(partita.fiducia);
    scena($('scena'), c.luogoId, c.stagione, c.momento, c.persone, ep.opera, c.semeScena);

    var titolo = $('ep-titolo');
    titolo.textContent = c.titolo;
    $('ep-quando').textContent = riempi('{quando}, {luogo}.', c.vars) + ' ' + c.riga;

    var rit = $('ep-ritorno');
    svuota(rit);
    if (partita.pendenti.length) {
      var r = partita.pendenti.shift();
      rit.appendChild(crea('p', 'rit-etichetta', 'Qualche giorno dopo'));
      rit.appendChild(crea('p', '', r.testo));
      partita.fiducia += 1;
      mostraFiducia(partita.fiducia);
      rit.hidden = false;
    } else { rit.hidden = true; }

    $('ep-testo').textContent = c.testo;
    mostraScelte();
    window.scrollTo(0, 0);
    try { titolo.focus({ preventScroll: true }); } catch (e) { titolo.focus(); }
  }

  function mostraScelte() {
    var c = partita.corrente;
    var box = $('scelte');
    svuota(box);
    c.voci.forEach(function (voce, n) {
      var b = crea('button', 'scelta');
      b.type = 'button';
      var num = crea('span', 'scelta-num', String(n + 1));
      num.setAttribute('aria-hidden', 'true');
      b.appendChild(num);
      b.appendChild(crea('span', 'scelta-testo', voce.t));
      if (c.tentati.indexOf(n) >= 0) { b.disabled = true; b.classList.add('provata'); }
      b.addEventListener('click', function () { scegli(n); });
      box.appendChild(b);
    });
    box.hidden = false;
    $('ep-scelta-titolo').hidden = false;
    svuota($('esito'));
    inAttesa = true;
  }

  function etichetta(v) {
    return v === 2 ? 'Ottimo gesto' : (v === 1 ? 'Bene, ma si pu\u00f2 fare di pi\u00f9' : 'Da rivedere');
  }

  function operaBox(ep) {
    var opera = D.opere[ep.opera];
    var ob = crea('div', 'opera-box');
    var testa = crea('div', 'opera-testa');
    testa.appendChild(emblema(ep.opera));
    var tit = crea('div', 'opera-titoli');
    tit.appendChild(crea('p', 'opera-tipo', 'Opera di misericordia ' + opera.tipo));
    tit.appendChild(crea('p', 'opera-nome', opera.nome));
    testa.appendChild(tit);
    ob.appendChild(testa);
    ob.appendChild(crea('p', '', opera.frase));
    ob.appendChild(crea('p', 'opera-legame', opera.legame));
    return ob;
  }

  function scrittaDiario(c, testo) {
    $('diario-vuoto').hidden = true;
    var li = crea('li', 'diario-voce');
    li.appendChild(crea('span', 'diario-quando', maiusc(riempi('{quando}, {luogo}', c.vars)) + ' \u00b7 ' + c.titolo + '. '));
    li.appendChild(crea('span', '', testo));
    $('diario').appendChild(li);
  }

  function scegli(n) {
    if (!inAttesa || $('pausa').open || $('aiuto').open) { return; }
    var c = partita.corrente, voce = c.voci[n], ep = c.ep;
    if (!voce || c.tentati.indexOf(n) >= 0) { return; }
    inAttesa = false;
    var es = $('esito');
    svuota(es);
    $('scelte').hidden = true;
    $('ep-scelta-titolo').hidden = true;

    /* Con aiuto: un gesto da rivedere ferma il gioco, spiega e ripropone lo stesso momento. */
    if (partita.modo === AIUTO && voce.v === 0) {
      c.tentati.push(n);
      var t0 = crea('h3', 'verdetto v0', 'Proviamo un altro gesto');
      t0.tabIndex = -1;
      es.appendChild(t0);
      es.appendChild(crea('p', 'tua-scelta', 'Gesto scelto: ' + voce.t));
      es.appendChild(crea('p', '', voce.x));
      es.appendChild(bottone('Riprova questo momento', 'bottone', function () {
        mostraScelte();
        var prima = document.querySelector('#scelte .scelta:not([disabled])');
        if (prima) { prima.focus(); }
      }));
      t0.focus();
      return;
    }

    /* Fiducia: sale con un gesto riuscito, resta uguale con uno a metà, scende con uno che lascia soli (mai sotto zero).
       La giornata continua sempre. */
    if (voce.v === 2) { partita.fiducia += 1; } else if (voce.v === 0) { partita.fiducia = Math.max(0, partita.fiducia - 1); }
    if (voce.v === 2 && ep.ritorno) {
      var chiave = ep.amico || 'A';
      partita.pendenti.push({ testo: riempi(ep.ritorno, c.vars) });
      if (c.vars[chiave]) { partita.amici.push(c.vars[chiave]); }
    }
    var cosa = reazione(c, voce);
    partita.esiti.push({ c: c, voce: voce, v: voce.v, opera: ep.opera, titolo: ep.titolo, reazione: cosa, i: partita.i });
    mostraFiducia(partita.fiducia);
    scrittaDiario(c, cosa);
    /* La conseguenza si vede nella scena: stessa scena, persone che reagiscono. */
    scena($('scena'), c.luogoId, c.stagione, c.momento, c.persone, ep.opera, c.semeScena, voce.v === 1 ? 1 : voce.v);

    var testa;
    if (partita.modo === AIUTO) {
      testa = crea('h3', 'verdetto v' + voce.v, etichetta(voce.v));
      es.appendChild(testa);
      es.appendChild(crea('p', 'tua-scelta', 'Gesto scelto: ' + voce.t));
      es.appendChild(crea('p', 'reazione', cosa));
      es.appendChild(crea('p', '', voce.x));
      if (voce.v < 2) {
        var migliore = null;
        c.voci.forEach(function (x) { if (x.v === 2 && !x.speciale && !migliore) { migliore = x; } });
        if (migliore) { es.appendChild(crea('p', 'migliore', 'Il gesto pi\u00f9 utile: ' + migliore.t)); }
      }
    } else {
      testa = crea('h3', 'che-succede', 'Che cosa succede');
      es.appendChild(testa);
      es.appendChild(crea('p', 'tua-scelta', 'Gesto scelto: ' + voce.t));
      es.appendChild(crea('p', 'reazione', cosa));
    }
    testa.tabIndex = -1;
    es.appendChild(operaBox(ep));
    var ultimo = partita.i + 1 >= partita.episodi.length;
    es.appendChild(bottone(ultimo ? 'Vedi com\u2019\u00e8 andata la giornata' : 'Continua la giornata', 'bottone', prossimo));
    testa.focus();
  }

  /* ---------- Fine della giornata ---------- */
  /* La giornata non è andata bene se una persona con un bisogno grave (caldo, malattia, lutto, tristezza)
     è rimasta senza nessuno accanto, oppure se i gesti che lasciano soli sono stati almeno due. Nessuna sconfitta:
     è uno stato di fine giornata, con il perché e la possibilità di riprovare (regola di gioco, FONTI.md). */
  function valuta(esiti) {
    var zeri = esiti.filter(function (e) { return e.v === 0; });
    var gravi = zeri.filter(function (e) { return EPISODI_GRAVI.indexOf(e.opera) >= 0; });
    var bene = gravi.length === 0 && zeri.length < 2;
    var decisivo = gravi[0] || zeri[0] || null;
    if (!decisivo) { esiti.forEach(function (e) { if (!decisivo && e.v === 1) { decisivo = e; } }); }
    if (!decisivo) { decisivo = esiti[esiti.length - 1]; }
    return { bene: bene, decisivo: decisivo };
  }
  function vars(e) {
    var v = {}, k;
    for (k in e.c.vars) { if (Object.prototype.hasOwnProperty.call(e.c.vars, k)) { v[k] = e.c.vars[k]; } }
    v.Quando = e.c.vars.quando;
    v.gesto = e.voce.t.replace(/\.$/, '');
    return v;
  }
  function primaFrase(s) { var m = /^[^.!?]*[.!?]/.exec(s); return m ? m[0] : s; }
  function contaParole(nodo) {
    var t = '';
    Array.prototype.forEach.call(nodo.querySelectorAll('p'), function (q) { t += ' ' + q.textContent; });
    return (t.match(/[A-Za-z\u00c0-\u00ff0-9]+(?:[\u2019'][A-Za-z\u00c0-\u00ff0-9]+)*/g) || []).length;
  }
  function dataOggi() {
    var mesi = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
    var d = new Date();
    return d.getDate() + ' ' + mesi[d.getMonth()] + ' ' + d.getFullYear();
  }
  function voceElenco(e, conMeglio) {
    var L = D.libero, v = vars(e);
    var li = crea('li', '', riempi(L.momento, v));
    if (conMeglio) { li.appendChild(crea('span', 'meglio-breve', ' ' + riempi(e.c.ep.meglio, e.c.vars))); }
    return li;
  }

  function fine() {
    var L = D.libero, ris = valuta(partita.esiti), e = ris.decisivo, v = vars(e);
    var ep = e.c.ep, opera = D.opere[ep.opera];
    var blocco = $('fine-blocco');
    svuota(blocco);
    blocco.appendChild(crea('p', 'fine-esito', ris.bene ? L.esitoBene : riempi(L.esitoNo, v)));
    blocco.appendChild(crea('h3', '', 'Il momento decisivo'));
    /* Un gesto riuscito si racconta con la sua forma breve; gli altri con le parole della scelta. */
    var modello = e.v === 2 ? L.momentoRiuscito + ' ' + riempi(ep.meglio, e.c.vars) : (ris.bene ? L.momento : L.momentoNo);
    var pMomento = crea('p', '', riempi(modello, v) + ' ' + e.reazione);
    blocco.appendChild(pMomento);
    blocco.appendChild(crea('h3', '', 'Che cosa fare di diverso'));
    blocco.appendChild(crea('p', '', e.v === 2 ? L.nienteDaCambiare : riempi(ep.meglio, e.c.vars)));
    blocco.appendChild(crea('h3', '', 'Perch\u00e9'));
    blocco.appendChild(crea('p', '', ep.perche || (primaFrase(opera.frase) + (ep.percheAggiunta ? ' ' + ep.percheAggiunta : '') + ' ' + riempi(L.percheOpera, { nome: opera.nome }))));
    blocco.appendChild(crea('h3', '', 'Da ricordare'));
    blocco.appendChild(crea('p', 'fine-regola', L.caldo[ep.id] ? riempi(L.ricordaCaldo, e.c.vars) : L.ricorda));
    /* Il blocco principale resta entro 80 parole (titoli esclusi): se il gesto citato è lungo, la reazione resta nel diario. */
    var caldoV0 = e.v === 0 && L.caldo[ep.id];
    if (contaParole(blocco) > 80 && !caldoV0) { pMomento.textContent = riempi(modello, v); }
    /* Se non basta, il momento si racconta senza citare il gesto (nel caldo resta l'evento del 112).
       I testi di sicurezza del caldo (Che cosa fare, Perché, Da ricordare) non si accorciano mai. */
    if (contaParole(blocco) > 80) { pMomento.textContent = riempi(L.momentoRiuscito, v) + (caldoV0 ? ' ' + e.reazione : ''); }
    blocco.setAttribute('data-parole', String(contaParole(blocco)));
    $('fine-peso').textContent = L.peso;
    $('fine-riprova').textContent = ris.bene ? '' : L.riprova;
    $('fine-riprova').hidden = ris.bene;

    /* La scena del momento decisivo, ferma; con i colori attenuati se la giornata non è andata bene. */
    var fs = $('fine-scena');
    scena(fs, e.c.luogoId, e.c.stagione, e.c.momento, e.c.persone, ep.opera, e.c.semeScena, ris.bene ? e.v : -1);
    fs.classList.add('fine-scena');
    fs.classList.toggle('grigia', !ris.bene);

    var altri = partita.esiti.filter(function (x) { return x !== e && x.v < 2; }).slice(0, 3);
    var buoni = partita.esiti.filter(function (x) { return x !== e && x.v === 2; }).slice(0, 3);
    [['fine-altri', altri, true], ['fine-bene', buoni, false]].forEach(function (r) {
      var ul = $(r[0]);
      svuota(ul);
      r[1].forEach(function (x) { ul.appendChild(voceElenco(x, r[2])); });
      ul.parentNode.hidden = r[1].length === 0;
    });
    var dia = $('fine-diario');
    svuota(dia);
    partita.esiti.forEach(function (x) {
      dia.appendChild(crea('li', '', maiusc(riempi('{quando}, {luogo}', x.c.vars)) + ' \u00b7 ' + x.titolo + '. ' + x.reazione));
    });
    var lista = $('fine-opere');
    svuota(lista);
    partita.esiti.forEach(function (x) {
      var o = D.opere[x.opera];
      var li = crea('li', 'opera-riga');
      li.appendChild(crea('span', 'riga-nome', o.nome));
      li.appendChild(crea('span', 'riga-tipo', ' (' + o.tipo + ')'));
      li.appendChild(crea('span', 'riga-frase', ': ' + o.frase));
      li.appendChild(crea('span', 'riga-esito', ' \u00b7 episodio \u00ab' + x.titolo + '\u00bb'));
      lista.appendChild(li);
    });
    $('btn-aiuto-fine').hidden = partita.modo === AIUTO;
    /* Attestato di partecipazione: non dipende dall'esito. */
    $('att-data').textContent = dataOggi();
    $('att-numeri').textContent = partita.esiti.length + ' incontri, ' + partita.esiti.length + ' opere di misericordia conosciute.';
    $('barra-riempi').style.width = '100%';
    mostra('end');
    $('fine-titolo').focus();
  }

  /* ---------- Pausa e aiuto ---------- */
  function apri(id) {
    var d = $(id);
    if (d.open) { return; }
    document.body.classList.add('in-pausa');
    if (typeof d.showModal === 'function') { d.showModal(); } else { d.setAttribute('open', ''); }
    var b = d.querySelector('button');
    if (b) { b.focus(); }
  }
  function chiudi(id) {
    var d = $(id);
    if (typeof d.close === 'function' && d.open) { d.close(); } else { d.removeAttribute('open'); }
  }
  function dopoChiusura() {
    if (!$('pausa').open && !$('aiuto').open) { document.body.classList.remove('in-pausa'); }
  }

  function init() {
    $('btn-inizia').addEventListener('click', function () { inizia(modoScelto(), null); });
    $('btn-nuovo').addEventListener('click', function () { inizia(ultimaPartita ? ultimaPartita.modo : modoScelto(), null); });
    $('btn-stesso').addEventListener('click', function () { inizia(ultimaPartita.modo, ultimaPartita); });
    $('btn-aiuto-fine').addEventListener('click', function () { inizia(AIUTO, ultimaPartita); });
    $('btn-pausa').addEventListener('click', function () { apri('pausa'); });
    $('btn-aiuto').addEventListener('click', function () { apri('aiuto'); });
    $('btn-riprendi').addEventListener('click', function () { chiudi('pausa'); });
    $('btn-chiudi-aiuto').addEventListener('click', function () { chiudi('aiuto'); });
    $('btn-esci').addEventListener('click', function () { chiudi('pausa'); inAttesa = false; mostra('intro'); $('btn-inizia').focus(); });
    $('btn-stampa').addEventListener('click', function () { window.print(); });
    ['pausa', 'aiuto'].forEach(function (id) { $(id).addEventListener('close', dopoChiusura); });
    Array.prototype.forEach.call(document.querySelectorAll('input[name="modo-g"]'), function (r) {
      r.addEventListener('change', function () { if (r.checked) { impostaModo(r.value); } });
    });
    $('btn-azzera').addEventListener('click', function () {
      scriviViste([]);
      $('azzera-msg').textContent = 'Fatto: gli episodi gi\u00e0 visti sono stati dimenticati.';
    });
    $('cit-testo').textContent = '\u00ab' + D.ref.cat_testo + '\u00bb';
    $('cit-fonte').textContent = D.ref.cat;
    $('fine-adulto').textContent = D.libero.adulto;
    document.addEventListener('keydown', function (ev) {
      if (ev.ctrlKey || ev.metaKey || ev.altKey) { return; }
      if ($('pausa').open || $('aiuto').open) { return; }
      if (ev.key === 'Escape' && !$('game').hidden) { ev.preventDefault(); apri('pausa'); return; }
      if (!inAttesa) { return; }
      var n = parseInt(ev.key, 10);
      if (n >= 1 && partita && partita.corrente && n <= partita.corrente.voci.length) { ev.preventDefault(); scegli(n - 1); }
    });
    copertinaPersone();
    mostra('intro');
  }

  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', init); } else { init(); }
})();
