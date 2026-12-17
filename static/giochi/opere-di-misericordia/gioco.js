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
    var g = el('g', { transform: 'translate(' + x + ',141) scale(' + (s * 0.9) + ')' }, svg);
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

  /* La scena: sfondo dipinto del luogo (CSS, classe luogo-NOME), due veli di colore per stagione e momento,
     personaggi vettoriali con ombra a terra, didascalia su fascia piena. Il viewBox e largo 400: sui telefoni
     il riquadro e piu stretto e si tagliano i lati, dove non c'e nessuno. */
  function scena(contenitore, luogo, stagione, momento, personaggi) {
    contenitore.textContent = '';
    contenitore.className = 'scena luogo-' + luogo + ' stagione-' + stagione + ' momento-' + momento;
    var quadro = document.createElement('div');
    quadro.className = 'quadro';
    var v1 = document.createElement('div'); v1.className = 'velo velo-stagione';
    var v2 = document.createElement('div'); v2.className = 'velo velo-momento';
    quadro.appendChild(v1); quadro.appendChild(v2);
    var svg = el('svg', { viewBox: '0 0 400 150', 'class': 'figure', 'aria-hidden': 'true', focusable: 'false', preserveAspectRatio: 'xMidYMax slice' });
    var defs = el('defs', {}, svg);
    var gr = el('radialGradient', { id: 'ombra-terra' }, defs);
    el('stop', { offset: '0', 'stop-color': '#0b1a33', 'stop-opacity': '0.55' }, gr);
    el('stop', { offset: '1', 'stop-color': '#0b1a33', 'stop-opacity': '0' }, gr);
    /* Posizioni sul pavimento dello sfondo; alla stazione tutti sulla banchina, lontano dai binari. */
    var xs = luogo === 'stazione' ? (personaggi.length > 1 ? [84, 136, 184] : [96, 168])
      : (personaggi.length > 1 ? [118, 214, 280] : [118, 236]);
    var i;
    xs.slice(0, personaggi.length + 1).forEach(function (x, n) {
      var s = n === 0 ? 0.92 : ({ adulto: 1, anziano: 0.94, ragazzo: 0.82, bimbo: 0.58 }[personaggi[n - 1].k] || 1);
      el('ellipse', { cx: x, cy: 141, rx: 24 * s, ry: 4.5 * s, fill: 'url(#ombra-terra)' }, svg);
    });
    figura(svg, xs[0], { n: 'Tu', k: 'ragazzo' }, true);
    for (i = 0; i < personaggi.length && i < 2; i++) { figura(svg, xs[i + 1], personaggi[i], false); }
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

  function inizia() {
    partita = nuovaPartita();
    fiduciaMostrata = 0;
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

    hud('progresso', 'Episodio', partita.i + 1, 'di ' + partita.episodi.length);
    $('barra-riempi').style.width = Math.round((partita.i / partita.episodi.length) * 100) + '%';
    mostraFiducia(partita.fiducia);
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
      mostraFiducia(partita.fiducia);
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
    /* Il fuoco va al titolo senza far scorrere la pagina: si riparte dall'alto, con la scena in vista. */
    window.scrollTo(0, 0);
    try { titolo.focus({ preventScroll: true }); } catch (e) { titolo.focus(); }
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

    mostraFiducia(partita.fiducia);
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
