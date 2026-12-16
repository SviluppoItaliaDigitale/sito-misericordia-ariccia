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
  var PELLI = ['#f1c9a5', '#d9a077', '#b07a52', '#7a4a2c'];
  var VESTI = [BLU, AZZ, '#2e7d4f', '#4a5568', '#7a8aa0'];
  var CAPELLI = ['#2b1d14', '#5a3a22', '#1c1c1c', '#8a6a3c'];

  function figura(svg, x, p, tu) {
    var s = tu ? 0.92 : { adulto: 1, anziano: 0.94, ragazzo: 0.82, bimbo: 0.58 }[p.k] || 1;
    var h = hash(p.n);
    var pelle = PELLI[h % PELLI.length];
    var veste = tu ? GIALLO : VESTI[(h >> 3) % VESTI.length];
    var capelli = (p.k === 'anziano') ? '#e9edf2' : CAPELLI[(h >> 5) % CAPELLI.length];
    var g = el('g', { transform: 'translate(' + x + ',134) scale(' + s + ')' }, svg);
    el('rect', { x: -8, y: -30, width: 7, height: 30, rx: 2, fill: '#2d3748' }, g);
    el('rect', { x: 1, y: -30, width: 7, height: 30, rx: 2, fill: '#2d3748' }, g);
    el('line', { x1: -11, y1: -58, x2: -15, y2: -34, stroke: veste, 'stroke-width': 7, 'stroke-linecap': 'round' }, g);
    el('line', { x1: 11, y1: -58, x2: 15, y2: -34, stroke: veste, 'stroke-width': 7, 'stroke-linecap': 'round' }, g);
    el('rect', { x: -12, y: -64, width: 24, height: 38, rx: 9, fill: veste }, g);
    if (tu) { el('rect', { x: -12, y: -48, width: 24, height: 5, fill: BLU }, g); }
    el('circle', { cx: 0, cy: -75, r: 10, fill: pelle }, g);
    el('path', { d: 'M-10,-77 A10,10 0 0 1 10,-77 Q0,-83 -10,-77 Z', fill: capelli }, g);
    if (p.g === 'f') {
      el('rect', { x: -11, y: -79, width: 5, height: 18, rx: 2.5, fill: capelli }, g);
      el('rect', { x: 6, y: -79, width: 5, height: 18, rx: 2.5, fill: capelli }, g);
    }
    if (p.k === 'anziano') {
      el('line', { x1: 21, y1: -34, x2: 21, y2: 0, stroke: '#7a5a3a', 'stroke-width': 3, 'stroke-linecap': 'round' }, g);
    }
  }

  function albero(svg, x, stagione, sera) {
    el('rect', { x: x - 3, y: 82, width: 6, height: 32, fill: sera ? '#4a3a2c' : '#7a5a3a' }, svg);
    if (stagione === 'inverno') {
      el('path', { d: 'M' + x + ',90 L' + (x - 14) + ',70 M' + x + ',86 L' + (x + 15) + ',68 M' + x + ',96 L' + (x - 12) + ',84', stroke: '#7a5a3a', 'stroke-width': 3, 'stroke-linecap': 'round', fill: 'none' }, svg);
      return;
    }
    var col = { primavera: '#7cc27a', estate: '#3f9a54', autunno: '#c9a400' }[stagione];
    el('circle', { cx: x, cy: 72, r: 20, fill: col }, svg);
    el('circle', { cx: x - 13, cy: 82, r: 14, fill: col }, svg);
    el('circle', { cx: x + 13, cy: 82, r: 14, fill: col }, svg);
    if (stagione === 'primavera') { el('circle', { cx: x + 4, cy: 66, r: 3, fill: '#ffffff' }, svg); el('circle', { cx: x - 10, cy: 80, r: 3, fill: '#ffffff' }, svg); }
  }

  function scena(contenitore, luogo, stagione, momento, personaggi) {
    contenitore.textContent = '';
    var sera = momento === 'sera';
    var svg = el('svg', { viewBox: '0 0 320 150', 'aria-hidden': 'true', focusable: 'false', preserveAspectRatio: 'xMidYMid slice' });
    var cielo = { mattina: '#cfe9f7', pomeriggio: '#b9dff4', sera: '#3d5a8c' }[momento];
    el('rect', { x: 0, y: 0, width: 320, height: 150, fill: cielo }, svg);
    if (sera) {
      el('circle', { cx: 270, cy: 28, r: 11, fill: '#f4f1de' }, svg);
      el('circle', { cx: 60, cy: 20, r: 1.5, fill: '#fff' }, svg);
      el('circle', { cx: 120, cy: 34, r: 1.5, fill: '#fff' }, svg);
      el('circle', { cx: 200, cy: 16, r: 1.5, fill: '#fff' }, svg);
    } else {
      el('circle', { cx: momento === 'mattina' ? 270 : 60, cy: 28, r: 14, fill: GIALLO }, svg);
    }
    var terra = { primavera: '#9ccf8e', estate: '#7fb36d', autunno: '#d2c27a', inverno: '#e7eef5' }[stagione];
    if (sera) { terra = { primavera: '#5f8d5a', estate: '#4f7d4a', autunno: '#8e8451', inverno: '#a9b6c6' }[stagione]; }
    var mur = sera ? '#2f4570' : '#d3e0ee';
    var mur2 = sera ? '#243759' : '#b9cde2';
    var fin = sera ? GIALLO : '#8fb2d6';
    var i, x;

    if (luogo === 'piazza') {
      el('rect', { x: 0, y: 40, width: 90, height: 72, fill: mur }, svg);
      el('rect', { x: 230, y: 30, width: 90, height: 82, fill: mur2 }, svg);
      for (i = 0; i < 3; i++) {
        el('rect', { x: 14 + i * 24, y: 54, width: 12, height: 16, fill: fin }, svg);
        el('rect', { x: 244 + i * 24, y: 46, width: 12, height: 16, fill: fin }, svg);
        el('rect', { x: 14 + i * 24, y: 80, width: 12, height: 16, fill: fin }, svg);
        el('rect', { x: 244 + i * 24, y: 74, width: 12, height: 16, fill: fin }, svg);
      }
    } else if (luogo === 'portici') {
      el('rect', { x: 0, y: 36, width: 320, height: 76, fill: mur }, svg);
      for (i = 0; i < 5; i++) {
        x = 18 + i * 62;
        el('path', { d: 'M' + x + ',112 V76 a22,22 0 0 1 44,0 V112 Z', fill: sera ? '#16233f' : '#6f8bb0' }, svg);
      }
      el('rect', { x: 0, y: 30, width: 320, height: 8, fill: mur2 }, svg);
    } else if (luogo === 'mercato') {
      for (i = 0; i < 3; i++) {
        x = 14 + i * 100;
        el('rect', { x: x + 4, y: 60, width: 4, height: 52, fill: '#5d6b7a' }, svg);
        el('rect', { x: x + 72, y: 60, width: 4, height: 52, fill: '#5d6b7a' }, svg);
        for (var s = 0; s < 4; s++) {
          el('rect', { x: x + s * 20, y: 50, width: 20, height: 16, fill: (s % 2 === 0) ? BLU : '#ffffff' }, svg);
        }
        el('rect', { x: x + 8, y: 88, width: 64, height: 24, fill: sera ? '#6b5236' : '#b99a74' }, svg);
        el('circle', { cx: x + 22, cy: 86, r: 5, fill: '#2e7d4f' }, svg);
        el('circle', { cx: x + 38, cy: 86, r: 5, fill: GIALLO }, svg);
        el('circle', { cx: x + 54, cy: 86, r: 5, fill: '#3f9a54' }, svg);
      }
    } else if (luogo === 'scuola') {
      el('rect', { x: 36, y: 36, width: 248, height: 8, fill: mur2 }, svg);
      el('rect', { x: 40, y: 44, width: 240, height: 68, fill: mur }, svg);
      for (i = 0; i < 6; i++) {
        if (i === 2 || i === 3) { continue; }
        el('rect', { x: 52 + i * 38, y: 54, width: 18, height: 18, fill: fin }, svg);
        el('rect', { x: 52 + i * 38, y: 84, width: 18, height: 18, fill: fin }, svg);
      }
      el('rect', { x: 148, y: 80, width: 24, height: 32, fill: BLU }, svg);
    } else if (luogo === 'parrocchia') {
      el('rect', { x: 50, y: 66, width: 140, height: 46, fill: mur }, svg);
      el('polygon', { points: '44,66 120,34 196,66', fill: mur2 }, svg);
      el('path', { d: 'M108,112 V92 a12,12 0 0 1 24,0 V112 Z', fill: BLU }, svg);
      el('rect', { x: 210, y: 36, width: 36, height: 76, fill: mur2 }, svg);
      el('path', { d: 'M221,66 V56 a7,7 0 0 1 14,0 V66 Z', fill: sera ? '#16233f' : '#6f8bb0' }, svg);
      el('polygon', { points: '206,36 228,14 250,36', fill: mur }, svg);
      el('line', { x1: 228, y1: 14, x2: 228, y2: 4, stroke: mur2, 'stroke-width': 2 }, svg);
      el('line', { x1: 224, y1: 8, x2: 232, y2: 8, stroke: mur2, 'stroke-width': 2 }, svg);
    } else if (luogo === 'sede') {
      el('rect', { x: 30, y: 46, width: 260, height: 66, fill: mur }, svg);
      el('rect', { x: 90, y: 50, width: 140, height: 18, fill: BLU }, svg);
      var t = el('text', { x: 160, y: 63, 'text-anchor': 'middle', fill: '#ffffff', 'font-size': 10, 'font-family': 'Montserrat, sans-serif', 'font-weight': 600 }, svg);
      t.textContent = 'Misericordia di Ariccia';
      el('rect', { x: 148, y: 80, width: 24, height: 32, fill: BLU }, svg);
      for (i = 0; i < 2; i++) {
        el('rect', { x: 50 + i * 40, y: 80, width: 20, height: 18, fill: fin }, svg);
        el('rect', { x: 210 + i * 40, y: 80, width: 20, height: 18, fill: fin }, svg);
      }
    } else if (luogo === 'casariposo') {
      el('rect', { x: 20, y: 56, width: 200, height: 56, fill: mur }, svg);
      el('rect', { x: 14, y: 50, width: 212, height: 8, fill: mur2 }, svg);
      for (i = 0; i < 5; i++) { el('rect', { x: 32 + i * 38, y: 70, width: 20, height: 18, fill: fin }, svg); }
      el('rect', { x: 100, y: 88, width: 20, height: 24, fill: BLU }, svg);
      el('rect', { x: 240, y: 98, width: 50, height: 6, fill: '#7a5a3a' }, svg);
      el('rect', { x: 244, y: 104, width: 4, height: 10, fill: '#7a5a3a' }, svg);
      el('rect', { x: 282, y: 104, width: 4, height: 10, fill: '#7a5a3a' }, svg);
    } else { /* stazione */
      el('rect', { x: 0, y: 40, width: 320, height: 6, fill: mur2 }, svg);
      el('rect', { x: 36, y: 62, width: 200, height: 44, rx: 8, fill: sera ? '#c9d6e6' : '#f3f6fa' }, svg);
      el('rect', { x: 36, y: 86, width: 200, height: 6, fill: BLU }, svg);
      for (i = 0; i < 6; i++) { el('rect', { x: 48 + i * 31, y: 68, width: 20, height: 14, fill: sera ? GIALLO : '#8fb2d6' }, svg); }
      el('rect', { x: 276, y: 56, width: 4, height: 58, fill: '#5d6b7a' }, svg);
      el('circle', { cx: 278, cy: 54, r: 10, fill: '#ffffff', stroke: BLU, 'stroke-width': 2 }, svg);
      el('line', { x1: 278, y1: 54, x2: 278, y2: 48, stroke: BLU, 'stroke-width': 1.5 }, svg);
      el('line', { x1: 278, y1: 54, x2: 283, y2: 56, stroke: BLU, 'stroke-width': 1.5 }, svg);
    }

    el('rect', { x: 0, y: 112, width: 320, height: 38, fill: luogo === 'stazione' ? '#98a6b5' : terra }, svg);
    if (luogo === 'piazza') {
      el('ellipse', { cx: 160, cy: 112, rx: 34, ry: 7, fill: '#9db7d1' }, svg);
      el('rect', { x: 157, y: 88, width: 6, height: 24, fill: '#9db7d1' }, svg);
      el('ellipse', { cx: 160, cy: 88, rx: 16, ry: 4, fill: '#b7cde2' }, svg);
      el('path', { d: 'M160,86 Q148,76 144,98 M160,86 Q172,76 176,98', stroke: AZZ, 'stroke-width': 2, fill: 'none' }, svg);
    }
    if (luogo === 'scuola' || luogo === 'parrocchia' || luogo === 'mercato' || luogo === 'casariposo') {
      albero(svg, luogo === 'casariposo' ? 262 : (luogo === 'mercato' ? 306 : 20), stagione, sera);
    }
    if (stagione === 'inverno' && luogo !== 'stazione') {
      el('ellipse', { cx: 80, cy: 132, rx: 30, ry: 3, fill: '#ffffff', opacity: 0.8 }, svg);
    }

    figura(svg, 62, { n: 'Tu', k: 'ragazzo' }, true);
    for (i = 0; i < personaggi.length; i++) {
      figura(svg, 150 + i * 70, personaggi[i], false);
    }
    contenitore.appendChild(svg);
  }

  /* ---------- Scelta degli episodi di una partita ---------- */
  function nuovaPartita() {
    contaPartite += 1;
    var seed = seedFisso !== null ? (seedFisso + contaPartite - 1) >>> 0 : seedCasuale();
    var rng = mulberry32(seed);
    var viste = leggiViste();
    var tutti = D.episodi, i;

    /* Se tutti gli episodi sono stati visti, si ricomincia da capo. */
    var nuoviTot = 0;
    for (i = 0; i < tutti.length; i++) { if (viste.indexOf(tutti[i].id) < 0) { nuoviTot += 1; } }
    if (nuoviTot === 0) { viste = []; }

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
    var episodi = mescola(rng, scelte).map(function (n) {
      var nuovi = perOpera[n].filter(function (e) { return viste.indexOf(e.id) < 0; });
      return pesca(rng, nuovi.length ? nuovi : perOpera[n]);
    });

    return {
      rng: rng, seed: seed, episodi: episodi, i: -1, fiducia: 0, punti: 0,
      amici: [], pendenti: [], esiti: [], usati: {}, viste: viste, corrente: null
    };
  }

  /* Prepara le variabili di un episodio: persone, luogo, momento, stagione. */
  function preparaEpisodio(p, ep) {
    var rng = p.rng, v = {}, k, pool, cand, c;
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
    var amico = null;
    if (!ep.nosp && p.amici.length && rng() < 0.6) {
      var possibili = p.amici.filter(function (a) {
        return (!v.A || a.n !== v.A.n) && (!v.B || a.n !== v.B.n);
      });
      if (possibili.length) { amico = pesca(rng, possibili); v.R = amico; }
    }
    var voci = ep.scelte.map(function (s) {
      return { t: riempi(s[0], v), v: s[1], x: riempi(s[2], v), speciale: false };
    });
    if (amico) {
      voci.push({ t: riempi(D.speciale.t, v), v: 2, x: riempi(D.speciale.x, v), speciale: true });
    }
    return {
      ep: ep, vars: v, luogoId: luogoId, stagione: stagione, momento: momento,
      titolo: ep.titolo,
      riga: pesca(rng, L.riga) + ' ' + pesca(rng, D.stagioni[stagione].riga),
      testo: riempi(ep.intro, v),
      voci: mescola(rng, voci),
      persone: ['A', 'B'].filter(function (n) { return v[n]; }).map(function (n) { return v[n]; })
    };
  }

  /* ---------- Interfaccia ---------- */
  function $(id) { return document.getElementById(id); }
  var partita = null;
  var inAttesa = false;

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

  function inizia() {
    partita = nuovaPartita();
    mostra('game');
    prossimo();
  }

  function prossimo() {
    partita.i += 1;
    if (partita.i >= partita.episodi.length) { fine(); return; }
    var ep = partita.episodi[partita.i];
    var c = preparaEpisodio(partita, ep);
    partita.corrente = c;
    if (partita.viste.indexOf(ep.id) < 0) { partita.viste.push(ep.id); scriviViste(partita.viste); }

    $('progresso').textContent = 'Episodio ' + (partita.i + 1) + ' di ' + partita.episodi.length;
    $('barra-riempi').style.width = Math.round((partita.i / partita.episodi.length) * 100) + '%';
    $('fiducia').textContent = 'Fiducia nel paese: ' + partita.fiducia;
    scena($('scena'), c.luogoId, c.stagione, c.momento, c.persone);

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
      $('fiducia').textContent = 'Fiducia nel paese: ' + partita.fiducia;
      rit.hidden = false;
    } else { rit.hidden = true; }

    $('ep-testo').textContent = c.testo;
    var box = $('scelte');
    svuota(box);
    c.voci.forEach(function (voce, n) {
      var b = crea('button', 'scelta');
      b.type = 'button';
      var num = crea('span', 'scelta-num', String(n + 1));
      num.setAttribute('aria-hidden', 'true');
      b.appendChild(num);
      b.appendChild(crea('span', 'scelta-testo', voce.t));
      b.addEventListener('click', function () { scegli(n); });
      box.appendChild(b);
    });
    box.hidden = false;
    $('ep-scelta-titolo').hidden = false;
    var es = $('esito');
    svuota(es);
    inAttesa = true;
    titolo.focus();
  }

  function etichetta(v) {
    return v === 2 ? 'Ottimo gesto' : (v === 1 ? 'Bene, ma si pu\u00f2 fare di pi\u00f9' : 'Da rivedere');
  }

  function scegli(n) {
    if (!inAttesa) { return; }
    inAttesa = false;
    var c = partita.corrente, voce = c.voci[n], ep = c.ep, opera = D.opere[ep.opera];
    partita.punti += voce.v;
    if (voce.v === 2) { partita.fiducia += 1; }
    if (voce.v === 2 && ep.ritorno) {
      var chiave = ep.amico || 'A';
      partita.pendenti.push({ testo: riempi(ep.ritorno, c.vars) });
      if (c.vars[chiave]) { partita.amici.push(c.vars[chiave]); }
    }
    partita.esiti.push({ opera: ep.opera, v: voce.v, titolo: ep.titolo });

    $('fiducia').textContent = 'Fiducia nel paese: ' + partita.fiducia;
    $('scelte').hidden = true;
    $('ep-scelta-titolo').hidden = true;

    var es = $('esito');
    svuota(es);
    var ver = crea('h3', 'verdetto v' + voce.v, etichetta(voce.v));
    ver.tabIndex = -1;
    es.appendChild(ver);
    es.appendChild(crea('p', 'tua-scelta', 'Hai scelto: ' + voce.t));
    es.appendChild(crea('p', '', voce.x));
    if (voce.v < 2) {
      var migliore = null;
      c.voci.forEach(function (x) { if (x.v === 2 && !x.speciale && !migliore) { migliore = x; } });
      if (migliore) {
        es.appendChild(crea('p', 'migliore', 'Il gesto pi\u00f9 utile: ' + migliore.t));
      }
    }
    var ob = crea('div', 'opera-box');
    ob.appendChild(crea('p', 'opera-tipo', 'Opera di misericordia ' + opera.tipo));
    ob.appendChild(crea('p', 'opera-nome', opera.nome));
    ob.appendChild(crea('p', '', opera.frase));
    ob.appendChild(crea('p', 'opera-legame', opera.legame));
    es.appendChild(ob);
    var ultimo = partita.i + 1 >= partita.episodi.length;
    var avanti = crea('button', 'bottone', ultimo ? 'Vedi come \u00e8 andata' : 'Avanti');
    avanti.type = 'button';
    avanti.addEventListener('click', prossimo);
    es.appendChild(avanti);
    ver.focus();
  }

  function fine() {
    var max = partita.episodi.length * 2;
    var perc = partita.punti / max;
    var msg = perc >= 0.75
      ? 'Hai scelto quasi sempre il gesto che mette al centro la persona.'
      : (perc >= 0.45
        ? 'Molti gesti giusti. Ogni partita ti porta in storie nuove: puoi provare altri modi di aiutare.'
        : 'Capita a chi comincia: ogni errore qui spiega qualcosa. Gioca di nuovo, troverai storie diverse.');
    $('fine-punti').textContent = partita.punti + ' punti su ' + max + ' \u00b7 Fiducia nel paese: ' + partita.fiducia;
    $('fine-msg').textContent = msg;
    var lista = $('fine-opere');
    svuota(lista);
    partita.esiti.forEach(function (e) {
      var o = D.opere[e.opera];
      var li = crea('li', 'opera-riga');
      li.appendChild(crea('span', 'riga-nome', o.nome));
      li.appendChild(crea('span', 'riga-tipo', ' (' + o.tipo + ')')); 
      li.appendChild(crea('span', 'riga-esito', ' \u2014 ' + (e.v === 2 ? 'gesto riuscito' : (e.v === 1 ? 'quasi' : 'da riprovare')) + ' \u00b7 episodio \u00ab' + e.titolo + '\u00bb'));
      lista.appendChild(li);
    });
    mostra('end');
    $('fine-titolo').focus();
  }

  function init() {
    $('btn-inizia').addEventListener('click', inizia);
    $('btn-ancora').addEventListener('click', inizia);
    $('btn-azzera').addEventListener('click', function () {
      scriviViste([]);
      $('azzera-msg').textContent = 'Fatto: gli episodi gi\u00e0 visti sono stati dimenticati.';
    });
    $('cit-testo').textContent = '\u00ab' + D.ref.cat_testo + '\u00bb';
    $('cit-fonte').textContent = D.ref.cat;
    document.addEventListener('keydown', function (ev) {
      if (!inAttesa || ev.ctrlKey || ev.metaKey || ev.altKey) { return; }
      var n = parseInt(ev.key, 10);
      if (n >= 1 && partita && partita.corrente && n <= partita.corrente.voci.length) { ev.preventDefault(); scegli(n - 1); }
    });
    mostra('intro');
  }

  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', init); } else { init(); }
})();
