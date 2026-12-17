/* «Chiamata al 112» · Misericordia di Ariccia
   Logica del gioco. Contenuti in dati.js. Nessuna libreria, nessun invio di dati.
   Compatibile con Chrome 64 (ECMAScript 2018). */
(function () {
  'use strict';

  var D = window.DATI112;
  var CHIAVE = 'misericordia-112-recenti';
  var $ = function (id) { return document.getElementById(id); };

  /* ---------- Numeri casuali ---------- */
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function semeIniziale() {
    var m = /[?&]seme=(\d+)/.exec(window.location.search);
    if (m) { return { valore: parseInt(m[1], 10), fisso: true }; }
    var v = Date.now() % 4294967296;
    try {
      var buf = new Uint32Array(1);
      (window.crypto || window.msCrypto).getRandomValues(buf);
      v = buf[0];
    } catch (e) { /* si resta sull'orologio */ }
    return { valore: v, fisso: false };
  }
  var SEME = semeIniziale();
  var rng = mulberry32(SEME.valore);

  function pick(arr) { return arr[Math.floor(rng() * arr.length)]; }
  function mischia(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rng() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function intero(a, b) { return a + Math.floor(rng() * (b - a + 1)); }
  function campiona(arr, n) { return mischia(arr).slice(0, n); }
  function riempi(s, v) {
    return s.replace(/\{(\w+)\}/g, function (m, k) { return (v[k] !== undefined) ? v[k] : m; });
  }
  function maiuscola(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  /* ---------- Ricordo degli ultimi scenari (solo su questo dispositivo) ---------- */
  function leggiRecenti() {
    try {
      var r = JSON.parse(window.localStorage.getItem(CHIAVE) || '[]');
      return Array.isArray(r) ? r : [];
    } catch (e) { return []; }
  }
  function salvaRecenti(r) {
    try { window.localStorage.setItem(CHIAVE, JSON.stringify(r.slice(-14))); } catch (e) { /* ignora */ }
  }

  /* ---------- Disegni in 2.5D (SVG con sfumature: luce fissa da sinistra in alto) ---------- */
  function lg(id, c1, c2, x2, y2, c3) {
    /* gradiente lineare dalla luce (in alto a sinistra) all'ombra */
    return '<linearGradient id="' + id + '" x1="0" y1="0" x2="' + x2 + '" y2="' + y2 + '">' +
      '<stop offset="0" stop-color="' + c1 + '"/>' + (c3 ? '<stop offset=".55" stop-color="' + c3 + '"/>' : '') +
      '<stop offset="1" stop-color="' + c2 + '"/></linearGradient>';
  }
  function rg(id, c1, c2, cx, cy) {
    return '<radialGradient id="' + id + '" cx="' + (cx || '.35') + '" cy="' + (cy || '.3') + '" r=".75">' +
      '<stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></radialGradient>';
  }
  var OMBRA_DEF = '<radialGradient id="ID"><stop offset="0" stop-color="#0A1424" stop-opacity=".5"/>' +
    '<stop offset=".6" stop-color="#0A1424" stop-opacity=".22"/><stop offset="1" stop-color="#0A1424" stop-opacity="0"/></radialGradient>';
  function ombraDef(id) { return OMBRA_DEF.replace('ID', id); }

  /* Pittogrammi del luogo: piccoli oggetti con volume (muri e tetto visibili, chioma sferica) */
  var LINEA = ' stroke="#1B2A40" stroke-opacity=".38" stroke-width=".6" stroke-linejoin="round"';
  var GLIFI = {
    casa: lg('g3a', '#FFF4DE', '#E2CDA6', 1, 1) + lg('g3b', '#CDB58C', '#A48C66', 1, 1) +
      lg('g3c', '#A9503F', '#6E2A21', 1, 1) + lg('g3v', '#8FD3F4', '#2F7DB5', 0, 1) + ombraDef('g3o'),
    edificio: lg('g3a', '#FBF3E3', '#DCCFB4', 1, 1) + lg('g3b', '#C6B597', '#9C8B6E', 1, 1) +
      lg('g3c', '#9A4A3D', '#5E241C', 1, 1) + lg('g3v', '#8FD3F4', '#2F7DB5', 0, 1) + ombraDef('g3o'),
    albero: lg('g3t', '#A07650', '#5A3B22', 1, 0) + rg('g3c', '#A6D98A', '#2C6A2D') +
      rg('g3d', '#8CC774', '#245A26') + ombraDef('g3o'),
    strada: lg('g3s', '#D9ECFA', '#9CCBEA', 0, 1) + lg('g3a', '#6B7685', '#3A4352', 0, 1) +
      lg('g3e', '#9CCB6E', '#4F8A3A', 0, 1) + lg('g3m', '#E6E9EE', '#AEB6C1', 1, 0),
    negozio: lg('g3a', '#F7F1E6', '#DCD2C0', 1, 1) + lg('g3b', '#CFC4B0', '#A89C86', 1, 1) +
      lg('g3c', '#FFFFFF', '#D8DEE6', 1, 1) + lg('g3v', '#A8E0F8', '#2F7DB5', 0, 1) + ombraDef('g3o'),
    campo: lg('g3e', '#8FD06A', '#3F8A34', 1, 1) + lg('g3f', '#5C8F3C', '#3B6327', 0, 1) +
      lg('g3g', '#4A7A30', '#2C4E1D', 0, 1) + rg('g3p', '#FFFFFF', '#9AA4B0') + ombraDef('g3o')
  };
  var FORME = {
    casa: '<ellipse cx="46" cy="58" rx="32" ry="7" fill="url(#g3o)"/>' +
      '<path d="M12 46 L38 58 L38 38 L12 26 Z" fill="url(#g3a)"' + LINEA + '/>' +
      '<path d="M38 58 L68 44 L68 24 L38 38 Z" fill="url(#g3b)"' + LINEA + '/>' +
      '<path d="M12 26 L38 38 L25 16 Z" fill="url(#g3a)"' + LINEA + '/>' +
      '<path d="M38 38 L68 24 L55 2 L25 16 Z" fill="url(#g3c)"' + LINEA + '/>' +
      '<path d="M25 16 L55 2" stroke="#F2C9B8" stroke-width="1" stroke-opacity=".7"/>' +
      '<path d="M54.5 50.3 L60.5 47.5 L60.5 36.5 L54.5 39.3 Z" fill="#5A3A24"/>' +
      '<path d="M21.1 42.2 L28.9 45.8 L28.9 38.8 L21.1 35.2 Z" fill="url(#g3v)" stroke="#FFFFFF" stroke-width=".8"/>' +
      '<path d="M42.5 46.9 L48.5 44.1 L48.5 38.1 L42.5 40.9 Z" fill="url(#g3v)" stroke="#EDE3CF" stroke-width=".8"/>',
    edificio: '<ellipse cx="46" cy="59" rx="32" ry="7" fill="url(#g3o)"/>' +
      '<path d="M14 48 L36 58 L36 32 L14 22 Z" fill="url(#g3a)"' + LINEA + '/>' +
      '<path d="M36 58 L66 44 L66 18 L36 32 Z" fill="url(#g3b)"' + LINEA + '/>' +
      '<path d="M14 22 L36 32 L25 15 Z" fill="url(#g3a)"' + LINEA + '/>' +
      '<path d="M36 32 L66 18 L55 1 L25 15 Z" fill="url(#g3c)"' + LINEA + '/>' +
      '<circle cx="25" cy="24.5" r="2.4" fill="url(#g3v)" stroke="#FFFFFF" stroke-width=".7"/>' +
      '<path d="M22.4 51.8 L27.6 54.2 L27.6 44.5 Q25 40.5 22.4 42.1 Z" fill="#5A3A24"/>' +
      '<path d="M42 43.5 L45.6 41.8 L45.6 34 L42 35.7 Z M54 37.9 L57.6 36.2 L57.6 28.4 L54 30.1 Z" fill="url(#g3v)" stroke="#E5DAC4" stroke-width=".7"/>',
    albero: '<ellipse cx="47" cy="60" rx="24" ry="5.5" fill="url(#g3o)"/>' +
      '<path d="M37 36 H44 V59 Q40.5 61 37 59 Z" fill="url(#g3t)"' + LINEA + '/>' +
      '<circle cx="51" cy="33" r="11" fill="url(#g3d)"' + LINEA + '/>' +
      '<circle cx="29" cy="33" r="10" fill="url(#g3d)"' + LINEA + '/>' +
      '<circle cx="40" cy="25" r="17" fill="url(#g3c)"' + LINEA + '/>' +
      '<path d="M29 18 Q33 11 40 10" fill="none" stroke="#E4F5D8" stroke-width="1.6" stroke-linecap="round" stroke-opacity=".8"/>',
    strada: '<rect x="0" y="0" width="80" height="12" fill="url(#g3s)"/>' +
      '<path d="M0 12 H80 V70 H0 Z" fill="url(#g3e)"/>' +
      '<path d="M2 70 L33 12 H47 L78 70 Z" fill="url(#g3m)"/>' +
      '<path d="M7 70 L34.5 12 H45.5 L73 70 Z" fill="url(#g3a)"' + LINEA + '/>' +
      '<path d="M38.6 70 H41.4 L41 60 H39 Z M39.2 50 H40.8 L40.6 42 H39.4 Z M39.6 34 H40.4 L40.3 28 H39.7 Z M39.8 22 H40.2 L40.15 18 H39.85 Z" fill="#FCEB0C"/>',
    negozio: '<ellipse cx="46" cy="57" rx="32" ry="7" fill="url(#g3o)"/>' +
      '<path d="M12 46 L36 57 L36 35 L12 24 Z" fill="url(#g3a)"' + LINEA + '/>' +
      '<path d="M36 57 L68 42 L68 20 L36 35 Z" fill="url(#g3b)"' + LINEA + '/>' +
      '<path d="M12 24 L36 35 L68 20 L44 9 Z" fill="url(#g3c)"' + LINEA + '/>' +
      '<path d="M39.8 53.2 L64.2 41.8 L64.2 32.4 L39.8 43.8 Z" fill="url(#g3v)" stroke="#FFFFFF" stroke-width=".8"/>' +
      '<path d="M36 41.2 L68 26.2 L73 32.5 L41 47.5 Z" fill="#FFFFFF"' + LINEA + '/>' +
      '<path d="M41.3 38.7 L46.6 36.2 L51.6 42.5 L46.3 45 Z M51.9 33.7 L57.2 31.2 L62.2 37.5 L56.9 40 Z M62.5 28.8 L68 26.2 L73 32.5 L67.5 35.1 Z M36 41.2 L36 41.2 Z" fill="#003F85"/>' +
      '<path d="M41 47.5 L73 32.5" stroke="#002B5C" stroke-width="1"/>',
    campo: '<ellipse cx="44" cy="58" rx="38" ry="8" fill="url(#g3o)"/>' +
      '<path d="M4 44 L40 60 L40 64 L4 48 Z" fill="url(#g3f)"' + LINEA + '/>' +
      '<path d="M40 60 L76 44 L76 48 L40 64 Z" fill="url(#g3g)"' + LINEA + '/>' +
      '<path d="M4 44 L40 28 L76 44 L40 60 Z" fill="url(#g3e)"' + LINEA + '/>' +
      '<path d="M10 44 L40 31 L70 44 L40 57 Z M22 36 L58 52" fill="none" stroke="#FFFFFF" stroke-width="1.1" stroke-opacity=".9"/>' +
      '<ellipse cx="40" cy="44" rx="7.5" ry="3.6" fill="none" stroke="#FFFFFF" stroke-width="1.1" stroke-opacity=".9"/>' +
      '<ellipse cx="52" cy="44.6" rx="3.6" ry="1.2" fill="#0A1424" fill-opacity=".35"/>' +
      '<circle cx="51" cy="41" r="3.4" fill="url(#g3p)" stroke="#33404F" stroke-width=".5"/>'
  };
  function svgGlifo(nome) {
    var n = FORME[nome] ? nome : 'edificio';
    return '<svg class="glifo" viewBox="0 0 80 70" width="80" height="70" aria-hidden="true" focusable="false">' +
      '<defs>' + GLIFI[n] + '</defs>' + FORME[n] + '</svg>';
  }

  /* ---------- Persone della scena, in prospettiva ----------
     Chi chiama e la persona colpita sono scheletri in metri, messi in posa e proiettati con
     la stessa camera dello sfondo dipinto: così scala, scorcio e appoggio vengono dalla
     pittura. Per ogni sfondo (immagine 1280×714) sono misurati a vista:
     oy = y dell'orizzonte, dove convergono le fughe del pavimento;
     h  = altezza della camera in metri, ricavata da porte, tavoli, panchine, distributori dipinti;
     suolo = poligono del pavimento libero (niente mobili, muri, aiuole, scalini).
     La persona colpita non ha tratti del volto; le mani sono guanti chiusi con il pollice,
     perché a questa scala le dita non si leggono. Le pose cambiano con la partita, ma con una
     casualità propria (dalla firma dello scenario), che non tocca quella del gioco. */
  var FOCALE = 1100, CX = 640;
  var SFONDI = {
    casa: { pav: '#844B34', oy: 290, h: 1.25, ginocchio: true, fascia: [0, 0.7], riserva: [[[380, 590], [560, 600]], [[360, 600], [470, 575]], [[340, 610], [520, 580]], [[360, 620], [540, 590]]], suolo: [[0, 545], [230, 540], [395, 556], [598, 562], [598, 594], [690, 634], [952, 600], [958, 568], [1180, 566], [1182, 612], [1280, 612], [1280, 714], [0, 714]] },  // fughe del battiscopa e del soffitto; tavolino 0,45 m, piedi del tavolino e del divano misurati sulla pittura
    ristorante: { pav: '#8E5A3F', oy: 385, h: 1.2, suolo: [[100, 522], [300, 516], [545, 566], [868, 566], [868, 714], [95, 714]] },  // due tavoli da 0,75 m a profondità diverse
    giardino: { pav: '#6B682A', oy: 300, h: 1.8, suolo: [[365, 585], [600, 472], [880, 472], [1045, 620], [1060, 714], [232, 714], [242, 600]] },  // tavolo da 0,75 m e cancello da 2,2 m
    piazza: { pav: '#856D59', oy: 448, h: 1.7, suolo: [[40, 560], [530, 548], [760, 548], [1220, 588], [1280, 714], [0, 714]] },  // fughe dei marciapiedi; porte da 2,4 m
    parco: { pav: '#A5916B', oy: 350, h: 1.5, suolo: [[250, 545], [580, 498], [760, 462], [900, 522], [1048, 626], [1196, 714], [0, 714], [0, 605]] },  // lampione da 3,5 m e panchina
    parrocchia: { pav: '#AE9472', oy: 380, h: 1.7, suolo: [[312, 572], [700, 538], [978, 538], [1098, 602], [1148, 714], [300, 714]] },  // portale da 2,6 m; fuga del vicolo
    fermata: { pav: '#716557', oy: 380, h: 1.7, suolo: [[20, 622], [330, 604], [540, 546], [736, 524], [548, 714], [0, 714]] },  // pensilina da 2,4 m; il bordo del marciapiede non si supera
    distributore: { pav: '#997852', oy: 350, h: 3.0, suolo: [[132, 532], [640, 518], [1150, 532], [1198, 640], [1100, 714], [120, 714], [82, 600]] },  // colonnine da 1,8 m: vista dall'alto
    parcheggio: { pav: '#756C65', oy: 365, h: 1.7, suolo: [[30, 506], [1250, 506], [1280, 714], [0, 714]] },  // porte scorrevoli da 2,2 m e pensilina dei carrelli
    campo: { pav: '#525C2B', oy: 328, h: 1.6, suolo: [[60, 432], [878, 432], [978, 562], [1046, 714], [0, 714], [0, 522]] }  // porta da calcio da 2,44 m e panchina
  };
  var ZONE_COPERTE = [[0, 0, 380, 380], [800, 0, 1280, 135]];  // francobollo e didascalia

  function dentro(pt, poly) {
    var c = false;
    for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      var a = poly[i], b = poly[j];
      if (((a[1] > pt[1]) !== (b[1] > pt[1])) && (pt[0] < (b[0] - a[0]) * (pt[1] - a[1]) / (b[1] - a[1]) + a[0])) { c = !c; }
    }
    return c;
  }
  function coperto(pt) {
    return ZONE_COPERTE.some(function (z) { return pt[0] > z[0] && pt[0] < z[2] && pt[1] > z[1] && pt[1] < z[3]; });
  }

  /* vettori in metri: x a destra della persona, y in alto, z avanti */
  function v3(x, y, z) { return [x, y, z]; }
  function somma(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
  function diff(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function per(a, k) { return [a[0] * k, a[1] * k, a[2] * k]; }
  function lung(a) { return Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2]); }
  function norm(a) { var l = lung(a) || 1; return per(a, 1 / l); }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  /* gomito o ginocchio: due ossa di lunghezza l1 e l2 fra a e c, piegate verso «polo» */
  function piega(a, c, l1, l2, polo) {
    var d = diff(c, a), dist = Math.min(lung(d), l1 + l2 - 0.001), u = norm(d);
    var x = (l1 * l1 - l2 * l2 + dist * dist) / (2 * dist), hh = Math.sqrt(Math.max(0, l1 * l1 - x * x));
    var p = diff(polo, per(u, dot(polo, u))); p = norm(p);
    return somma(a, somma(per(u, x), per(p, hh)));
  }

  /* ---- pose (coordinate locali in metri, persona adulta di 1,70 m) ---- */
  function braccio(sp, polso, polo, mano) { return { sp: sp, gomito: piega(sp, polso, 0.29, 0.26, polo), polso: polso, mano: mano }; }
  function manoDa(gomito, polso, k) { return somma(polso, per(norm(diff(polso, gomito)), k || 0.07)); }
  function gamba(anca, cav, polo, punta) { return { anca: anca, gin: piega(anca, cav, 0.44, 0.43, polo), cav: cav, punta: punta }; }

  function posaChiama(o) {
    /* in piedi: peso su una gamba (anca alta da quel lato, spalla bassa), una mano al telefono,
       l'altra fa un gesto; oppure in ginocchio accanto alla persona stesa */
    var p = o.peso, t = o.tel, g = -o.tel, sch, A;
    if (o.ginocchio) {
      var k = o.ginocchio;  // lato del ginocchio a terra
      sch = { bacino: v3(0, 0.52, 0), petto: v3(0, 1.0, 0.13) };
      A = [gamba(v3(k * 0.1, 0.5, -0.04), v3(k * 0.1, 0.07, -0.37), v3(0, 0, 1), v3(k * 0.1, 0.03, -0.55)),
        gamba(v3(-k * 0.1, 0.5, -0.04), v3(-k * 0.15, 0.08, 0.4), v3(0, 1, 0.4), v3(-k * 0.16, 0.03, 0.56))];
      A[0].gin = v3(k * 0.1, 0.06, 0.05);
    } else {
      var px = 0.035 * p;
      sch = { bacino: v3(px, 0.92, 0), petto: v3(px - 0.03 * p, 1.48, 0.02) };
      var ancaP = v3(px + 0.1 * p, 0.935, 0), ancaL = v3(px - 0.1 * p, 0.905, 0);
      var cavP = v3(px * 1.6 + 0.05 * p, 0.08, 0), cavL = v3(-p * 0.19, 0.08, o.passo ? 0.24 : 0.05);
      A = [gamba(ancaP, cavP, v3(0, 0, 1), somma(cavP, v3(0.04 * p, -0.04, 0.16))),
        gamba(ancaL, cavL, v3(-p * 0.25, 0, 1), somma(cavL, v3(-0.06 * p, -0.04, 0.15)))];
    }
    var c = sch.petto, inclin = o.ginocchio ? 0 : 0.028 * p;
    sch.spD = v3(c[0] + 0.19, c[1] - 0.06 - inclin, c[2] - 0.01);
    sch.spS = v3(c[0] - 0.19, c[1] - 0.06 + inclin, c[2] - 0.01);
    sch.testa = somma(c, v3(0, 0.15, 0.03));
    var spT = t > 0 ? sch.spD : sch.spS, spG = t > 0 ? sch.spS : sch.spD;
    /* la testa gira verso la persona colpita: orecchio, mano e telefono la seguono */
    var gr = o.giro || 0, cg = Math.cos(gr), sg = Math.sin(gr);
    function gira(v) { return v3(v[0] * cg + v[2] * sg, v[1], -v[0] * sg + v[2] * cg); }
    var orecchio = somma(sch.testa, gira(v3(t * 0.095, -0.01, 0)));
    var bT = braccio(spT, somma(orecchio, gira(v3(t * 0.035, -0.08, 0.04))), v3(t * 0.6, -1, 0.5), somma(orecchio, gira(v3(t * 0.03, -0.015, 0.025))));
    var polsoG, poloG;
    if (o.gesto === 'tende') { polsoG = somma(c, v3(g * 0.24, o.ginocchio ? -0.42 : -0.36, 0.3)); poloG = v3(g * 0.7, -1, -0.3); } else if (o.gesto === 'fianco') { polsoG = v3(g * 0.18 + sch.bacino[0], sch.bacino[1] + 0.07, -0.02); poloG = v3(g, -0.15, -0.12); /* mano sul fianco: gomito in fuori, non all'indietro */ } else { polsoG = somma(c, v3(-g * 0.01, -0.2, 0.15)); poloG = v3(g, -1, 0.1); }
    var bG = braccio(spG, polsoG, poloG, null);
    bG.mano = manoDa(bG.gomito, bG.polso, o.gesto === 'fianco' ? 0.04 : 0.07);
    sch.braccia = [bT, bG]; sch.gambe = A; sch.telefono = { su: somma(orecchio, gira(v3(t * 0.022, 0.05, 0.03))), giu: somma(orecchio, gira(v3(t * 0.022, -0.065, 0.05))) };
    return sch;
  }
  function posaStesa(o) {
    /* supina: testa verso +z, schiena a terra; gambe e braccia rilassate in modi diversi */
    var s = o.lato, sch = { bacino: v3(0, 0.11, 0), petto: v3(0, 0.13, 0.5), steso: true };
    sch.spD = v3(0.19, 0.1, 0.47); sch.spS = v3(-0.19, 0.1, 0.47);
    sch.testa = v3(0.02 * s, 0.11, 0.76);
    var gD = gamba(v3(0.1, 0.1, 0), v3(0.15, 0.07, -0.84), v3(0, 1, 0), v3(0.19, 0.17, -0.88));
    var cavS = o.ginocchioFuori ? v3(-0.3, 0.07, -0.68) : v3(-0.14, 0.07, -0.84);
    var gS = gamba(v3(-0.1, 0.1, 0), cavS, o.ginocchioFuori ? v3(-1, 0.6, 0) : v3(0, 1, 0), somma(cavS, v3(-0.05, 0.1, -0.03)));
    sch.gambe = s > 0 ? [gD, gS] : [gS, gD];
    if (s < 0) { sch.gambe.forEach(function (g) { ['anca', 'gin', 'cav', 'punta'].forEach(function (k) { g[k] = [-g[k][0], g[k][1], g[k][2]]; }); }); }
    var b1 = braccio(sch.spD, v3(0.31, 0.05, 0.14), v3(1, 0, 0.2));
    var polso2 = o.braccio === 'pancia' ? v3(-0.04, 0.25, 0.2) : (o.braccio === 'fuori' ? v3(-0.6, 0.05, 0.42) : v3(-0.31, 0.05, 0.14));
    var b2 = braccio(sch.spS, polso2, o.braccio === 'pancia' ? v3(-1, 0.4, 0) : v3(-1, 0, -0.3));
    [b1, b2].forEach(function (b) { b.mano = manoDa(b.gomito, b.polso); });
    sch.braccia = [b1, b2];
    sch.volto = v3(0.35 * s, 1, 0.1);
    return sch;
  }
  function posaSeduta(o) {
    /* seduta a terra, busto inclinato indietro e sorretto da una o due mani dietro di sé */
    var a = o.inclina, s = o.lato, sch = { bacino: v3(0, 0.13, 0) };
    sch.petto = v3(0, 0.13 + 0.5 * Math.cos(a), -0.5 * Math.sin(a));
    sch.spD = v3(0.18, sch.petto[1] - 0.04, sch.petto[2]); sch.spS = v3(-0.18, sch.petto[1] - 0.04, sch.petto[2]);
    sch.testa = somma(sch.petto, v3(0, 0.14, 0.05));
    var gambe = [1, -1].map(function (x) {
      if (o.ginocchioSu === x) { return gamba(v3(x * 0.1, 0.12, 0.04), v3(x * 0.16, 0.08, 0.6), v3(x * 0.75, 1, 0.2), v3(x * 0.17, 0.03, 0.76)); }  // ginocchio alzato che cade un po' in fuori, così si legge come una gamba
      return gamba(v3(x * 0.1, 0.12, 0.04), v3(x * 0.13 + x * 0.04, 0.07, 0.86), v3(0, 1, 0), v3(x * 0.2, 0.19, 0.9));
    });
    sch.gambe = gambe;
    var dietro = function (x) { var b = braccio(x > 0 ? sch.spD : sch.spS, v3(x * 0.27, 0.04, sch.petto[2] - 0.2), v3(x, 0.1, -0.6)); b.mano = somma(b.polso, v3(x * 0.02, -0.02, -0.06)); return b; };
    var bS = dietro(s), bA;
    if (o.altra === 'dietro') { bA = dietro(-s); } else {
      var spA = -s > 0 ? sch.spD : sch.spS, polso;
      if (o.altra === 'ginocchio' && o.ginocchioSu === -s) { polso = somma(gambe[-s > 0 ? 0 : 1].gin, v3(s * 0.04, 0.06, -0.02)); } else if (o.altra === 'petto') { polso = somma(sch.petto, v3(s * 0.02, -0.14, 0.15)); } else { polso = v3(-s * 0.12, 0.21, 0.34); }
      bA = braccio(spA, polso, v3(-s, -1, 0)); bA.mano = manoDa(bA.gomito, bA.polso);
    }
    sch.braccia = [bS, bA];
    return sch;
  }

  /* ---- proiezione e disegno ---- */
  function disegnaScena(sc, persone) {
    var idn = 0, defs = '', parti = [], ombre = '', contatti = '', chi = 0;  // chi: 0 persona colpita, 1 chi chiama (data-p, per i controlli)
    var f2 = function (v) { return Math.round(v * 10) / 10; };
    function proietta(w) { return [CX + FOCALE * w[0] / w[2], sc.oy + FOCALE * (sc.h - w[1]) / w[2], FOCALE / w[2]]; }
    function distanza(w) { return lung([w[0], w[1] - sc.h, w[2]]); }
    function sfuma(p0, p1, col) {
      var id = 'p3n' + (idn++);
      defs += '<linearGradient id="' + id + '" gradientUnits="userSpaceOnUse" x1="' + f2(p0[0]) + '" y1="' + f2(p0[1]) + '" x2="' + f2(p1[0]) + '" y2="' + f2(p1[1]) + '">' +
        '<stop offset="0" stop-color="' + col[1] + '"/><stop offset=".25" stop-color="' + col[0] + '"/><stop offset=".68" stop-color="' + col[1] + '"/><stop offset="1" stop-color="' + col[2] + '"/></linearGradient>';
      return 'url(#' + id + ')';
    }
    function sfumaSfera(c, r, col) {
      var id = 'p3n' + (idn++);
      defs += '<radialGradient id="' + id + '" gradientUnits="userSpaceOnUse" cx="' + f2(c[0] - r * 0.35) + '" cy="' + f2(c[1] - r * 0.4) + '" r="' + f2(r * 1.5) + '">' +
        '<stop offset="0" stop-color="' + col[0] + '"/><stop offset=".55" stop-color="' + col[1] + '"/><stop offset="1" stop-color="' + col[2] + '"/></radialGradient>';
      return 'url(#' + id + ')';
    }
    function lato(dx, dy) { /* normale dell'asse rivolta verso la luce (in alto a sinistra) */
      var l = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / l, ny = dx / l;
      if (nx * -0.6 + ny * -0.8 < 0) { nx = -nx; ny = -ny; }
      return [nx, ny];
    }
    function arto(ws, rs, col, extra) {
      var P = ws.map(proietta), R = rs.map(function (r, i) { return r * P[i][2]; }), n = P.length, sx = [], dx = [];
      for (var i = 0; i < n; i++) {
        var a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)];
        var ux = b[0] - a[0], uy = b[1] - a[1], l = Math.sqrt(ux * ux + uy * uy) || 1;
        ux /= l; uy /= l;
        sx.push([P[i][0] - uy * R[i], P[i][1] + ux * R[i]]); dx.push([P[i][0] + uy * R[i], P[i][1] - ux * R[i]]);
      }
      var d = 'M' + f2(sx[0][0]) + ' ' + f2(sx[0][1]);
      for (i = 1; i < n; i++) { d += ' L' + f2(sx[i][0]) + ' ' + f2(sx[i][1]); }
      d += ' A' + f2(R[n - 1]) + ' ' + f2(R[n - 1]) + ' 0 0 0 ' + f2(dx[n - 1][0]) + ' ' + f2(dx[n - 1][1]);
      for (i = n - 2; i >= 0; i--) { d += ' L' + f2(dx[i][0]) + ' ' + f2(dx[i][1]); }
      d += ' A' + f2(R[0]) + ' ' + f2(R[0]) + ' 0 0 0 ' + f2(sx[0][0]) + ' ' + f2(sx[0][1]) + ' Z';
      var m = Math.floor((n - 1) / 2), q = P[m], q2 = P[m + 1] || P[m], nn = lato(q2[0] - P[0][0] || 0.01, q2[1] - P[0][1]);
      var rm = R[m], fill = sfuma([q[0] + nn[0] * rm, q[1] + nn[1] * rm], [q[0] - nn[0] * rm, q[1] - nn[1] * rm], col);
      var dist = 0; ws.forEach(function (w) { dist += distanza(w); }); dist /= n;
      parti.push({ d: dist - (extra || 0), s: '<path data-p="' + chi + '" d="' + d + '" fill="' + fill + '"' + LINEA + '/>' });
      ombraArto(ws, rs);
    }
    function suolo(w) { return [w[0] + 0.6 * w[1], 0, w[2] + 0.4 * w[1]]; }
    function ombraArto(ws, rs) {
      var P = ws.map(function (w) { return proietta(suolo(w)); });
      var r = rs[0] * P[0][2];
      ombre += '<path d="M' + P.map(function (p) { return f2(p[0]) + ' ' + f2(p[1]); }).join(' L') + '" stroke-width="' + f2(r * 2) + '"/>';
    }
    function contatto(w, r) {
      var p = proietta([w[0], 0, w[2]]), rx = r * p[2], ry = r * FOCALE * sc.h / (w[2] * w[2]);
      contatti += '<ellipse cx="' + f2(p[0]) + '" cy="' + f2(p[1]) + '" rx="' + f2(rx) + '" ry="' + f2(Math.max(ry, rx * 0.12)) + '"/>';
    }
    persone.forEach(function (pp, ip) {
      chi = ip;
      var k = pp.scala, yaw = pp.yaw, cy = Math.cos(yaw), sy = Math.sin(yaw);
      var W = function (l) { var x = l[0] * k, z = l[2] * k; return [pp.x + x * cy + z * sy, l[1] * k, pp.z - x * sy + z * cy]; };
      var sch = pp.sch, col = pp.colori;
      /* bacino: unisce le due cosce, così la gamba lontana non resta staccata dal busto */
      arto([W(sch.gambe[0].anca), W(somma(sch.bacino, v3(0, -0.01, 0))), W(sch.gambe[1].anca)], [0.1 * k, 0.115 * k, 0.1 * k], col.calzoni, 0.005);
      sch.gambe.forEach(function (g) {
        arto([W(g.anca), W(g.gin), W(g.cav)], [0.1, 0.07, 0.052].map(function (r) { return r * k; }), col.calzoni);
        arto([W(g.cav), W(g.punta)], [0.05 * k, 0.042 * k], col.scarpe, 0.02);
        if (g.cav[1] < 0.12 || g.punta[1] < 0.06) { contatto(W(g.punta), 0.07 * k); contatto(W(g.cav), 0.06 * k); }
        if (g.gin[1] < 0.1) { contatto(W(g.gin), 0.07 * k); }
      });
      /* busto: quadrilatero spalle-anche ingrossato dello spessore del torace */
      /* spalle più larghe della vita: sei punti, rientrati dello spessore del tratto */
      var vita = function (x) { var t = 0.36; return somma(per(sch.bacino, 1 - t), per(somma(x > 0 ? sch.spD : sch.spS, v3(-x * 0.06, 0, 0)), t)); };
      var spIn = function (sp, x) { return somma(sp, v3(-x * 0.07, -0.02, 0)); };
      var Q = [W(spIn(sch.spD, 1)), W(spIn(sch.spS, -1)), W(somma(vita(-1), v3(0.035, 0, 0))), W(somma(sch.bacino, v3(-0.055, 0, 0))), W(somma(sch.bacino, v3(0.055, 0, 0))), W(somma(vita(1), v3(-0.035, 0, 0)))];
      var QP = Q.map(proietta), spess = 0.1 * k * (QP[0][2] + QP[3][2]) / 2;
      var xs = QP.map(function (p) { return p[0]; }), ys = QP.map(function (p) { return p[1]; });
      var x0 = Math.min.apply(null, xs) - spess, x1 = Math.max.apply(null, xs) + spess, y0 = Math.min.apply(null, ys) - spess, y1 = Math.max.apply(null, ys) + spess;
      var fb = sfuma([x0, y0], [x1, y1 + (x1 - x0) * 0.2], col.busto);
      var db = 'M' + QP.map(function (p) { return f2(p[0]) + ' ' + f2(p[1]); }).join(' L') + ' Z';
      var dd = 0; Q.forEach(function (w) { dd += distanza(w); });
      parti.push({ d: dd / Q.length, s: '<path data-p="' + chi + '" d="' + db + '" fill="none" stroke="#1B2A40" stroke-opacity=".38" stroke-linejoin="round" stroke-width="' + f2(spess * 2 + 1.2) + '"/>' +
        '<path d="' + db + '" fill="' + fb + '" stroke="' + fb + '" stroke-linejoin="round" stroke-width="' + f2(spess * 2) + '"/>' });
      ombre += '<path d="M' + Q.map(function (w) { var p = proietta(suolo(w)); return f2(p[0]) + ' ' + f2(p[1]); }).join(' L') + ' Z" stroke-width="' + f2(spess * 2) + '" stroke-linejoin="round"/>';
      if (sch.steso || sch.bacino[1] < 0.2) { contatto(W(sch.bacino), 0.2 * k); }
      if (sch.steso) { contatto(W(sch.petto), 0.22 * k); }
      /* braccia, mani a guanto con il pollice */
      sch.braccia.forEach(function (b, i) {
        var manica = pp.maniche === 'corte' ? col.pelle : col.busto;
        arto([W(b.sp), W(b.gomito)], [0.066 * k, 0.054 * k], col.busto, 0.01);
        arto([W(b.gomito), W(b.polso)], [0.052 * k, 0.04 * k], manica, 0.015);
        var mn = b.mano || manoDa(b.gomito, b.polso);
        arto([W(b.polso), W(mn)], [0.036 * k, 0.042 * k], col.pelle, 0.03);
        var dirm = norm(diff(mn, b.gomito)), lat = norm([dirm[2], 0, -dirm[0]]);
        var pol = somma(b.polso, per(lat, (i ? -1 : 1) * 0.03 * pp.verso));
        arto([W(pol), W(somma(pol, somma(per(dirm, 0.045), v3(0, 0.01, 0))))], [0.014 * k, 0.013 * k], col.pelle, 0.04);
        if (b.polso[1] < 0.08) { contatto(W(mn), 0.06 * k); }
      });
      if (sch.telefono) { arto([W(sch.telefono.su), W(sch.telefono.giu)], [0.022 * k, 0.022 * k], ['#4A5A70', '#1C2533', '#05080D'], 0.025); }
      /* collo e testa: capelli sulla nuca, viso senza tratti */
      var tl = sch.testa, rt = pp.raggioTesta;
      arto([W(sch.petto), W(somma(tl, v3(0, -0.06, -0.01)))], [0.05 * k, 0.045 * k], col.pelle, -0.01);
      var Tw = W(tl), T = proietta(Tw), r = rt * T[2];
      var volto = pp.volto;  // direzione del viso nel mondo
      var Vp = proietta(somma(Tw, per(volto, rt))), vx = Vp[0] - T[0], vy = Vp[1] - T[1];
      var versoCamera = dot(volto, norm(per(diff(Tw, [0, sc.h, 0]), -1)));
      var s = '';
      if (pp.capelliLunghi) {
        var nuca = proietta(somma(Tw, somma(per(volto, -rt * 0.6), v3(0, -rt * 1.5, 0))));
        s += '<path d="M' + f2(T[0] - r) + ' ' + f2(T[1]) + ' L' + f2(nuca[0] - r * 0.8) + ' ' + f2(nuca[1]) + ' L' + f2(nuca[0] + r * 0.8) + ' ' + f2(nuca[1]) + ' L' + f2(T[0] + r) + ' ' + f2(T[1]) + ' Z" fill="' + sfuma([T[0] - r, T[1]], [T[0] + r, T[1] + r], col.capelli) + '"' + LINEA + '/>';
      }
      if (sch.steso) {
        /* testa appoggiata a terra: capelli verso la nuca e la sommità, viso rivolto in alto senza tratti */
        var Cp = proietta(W(somma(tl, v3(0, -0.03, 0.07)))), cx = T[0] + (Cp[0] - T[0]) * 0.8, cyy = T[1] + (Cp[1] - T[1]) * 0.8;
        s += '<circle cx="' + f2(cx) + '" cy="' + f2(cyy) + '" r="' + f2(r * 0.96) + '" fill="' + sfumaSfera([cx, cyy], r, col.capelli) + '"' + LINEA + '/>';
        s += '<circle cx="' + f2(T[0]) + '" cy="' + f2(T[1]) + '" r="' + f2(r * 0.86) + '" fill="' + sfumaSfera(T, r * 0.86, col.pelle) + '"' + LINEA + '/>';
      } else {
      s += '<circle cx="' + f2(T[0]) + '" cy="' + f2(T[1]) + '" r="' + f2(r) + '" fill="' + sfumaSfera(T, r, col.capelli) + '"' + LINEA + '/>';
      }
      if (!sch.steso && versoCamera > -0.35) {
        var off = 0.62 * Math.max(0.15, 1 - Math.max(0, versoCamera)), rf = r * (0.72 + 0.12 * Math.max(0, versoCamera));
        var fx = T[0] + vx * off, fy = T[1] + vy * off + r * 0.16, taglio = '';
        if (pp.senzaVolto) {
          /* persona colpita: la pelle resta dentro la sagoma della testa, una falce di profilo e non un disco */
          var idc = 'p3n' + (idn++);
          defs += '<clipPath id="' + idc + '"><circle cx="' + f2(T[0]) + '" cy="' + f2(T[1]) + '" r="' + f2(r * 0.98) + '"/></clipPath>';
          taglio = ' clip-path="url(#' + idc + ')"';
        }
        s += '<circle cx="' + f2(fx) + '" cy="' + f2(fy) + '" r="' + f2(rf) + '" fill="' + sfumaSfera([fx, fy], rf, col.pelle) + '"' + taglio + '/>';
      }
      s += '<path d="M' + f2(T[0] - r * 0.7) + ' ' + f2(T[1] - r * 0.25) + ' A' + f2(r * 0.76) + ' ' + f2(r * 0.76) + ' 0 0 1 ' + f2(T[0] - r * 0.22) + ' ' + f2(T[1] - r * 0.72) + '" fill="none" stroke="#FFFFFF" stroke-opacity=".45" stroke-width="' + f2(Math.max(0.6, r * 0.1)) + '" stroke-linecap="round"/>';
      parti.push({ d: distanza(Tw) - (sch.steso ? 0 : 0.06), s: '<g data-p="' + chi + '">' + s + '</g>' });
      if (sch.steso) { contatto(Tw, rt * 0.8); }
    });
    parti.sort(function (a, b) { return b.d - a.d; });
    return '<defs>' + defs + '</defs><g fill="none" stroke="#0A1424" stroke-opacity="1" stroke-linecap="round" opacity=".2">' + ombre + '</g>' +
      '<g fill="#0A1424" fill-opacity=".38">' + contatti + '</g>' + parti.map(function (p) { return p.s; }).join('');
  }

  /* abiti: tono chiaro, medio, scuro. Si scelgono solo coppie che si distinguono dalla pelle, dal
     pavimento dello sfondo (pav, colore medio misurato sul poligono del suolo) e fra maglia e calzoni */
  var MAGLIE = [['#5B9BD0', '#2D6CA2', '#1A426A'], ['#6FAE8B', '#3C7A5A', '#244B37'], ['#F4F6F9', '#C9D0DA', '#8E99A8'], ['#D97A72', '#B0413E', '#6E2422'],
    ['#7CC3D6', '#2F8AA6', '#1B5466'], ['#5872A0', '#2F4A6E', '#1B2C44'], ['#F2DC6E', '#D8BC2E', '#857116']];
  var PANTALONI = [['#6E8DB8', '#3B5578', '#22344B'], ['#6A6F78', '#3A3F47', '#1E2126'], ['#4A4D55', '#25272C', '#0E0F12']];
  var PELLI = [['#F6D2B6', '#D9A47F', '#A06E4E'], ['#E8BC94', '#C28A5E', '#8A5A36'], ['#C99572', '#9A6644', '#62402A']];
  var SCARPE = ['#6A6F78', '#30343B', '#121418'];
  function distanzaColore(a, b) {  // «redmean»: distanza percepita fra due colori esadecimali
    var x = [1, 3, 5].map(function (i) { return parseInt(a.substr(i, 2), 16); }), y = [1, 3, 5].map(function (i) { return parseInt(b.substr(i, 2), 16); });
    var rm = (x[0] + y[0]) / 2, dr = x[0] - y[0], dg = x[1] - y[1], db = x[2] - y[2];
    return Math.sqrt((2 + rm / 256) * dr * dr + 4 * dg * dg + (2 + (255 - rm) / 256) * db * db);
  }
  function abiti(r, pav, pelle, evita) {
    var lontano = function (c, d) { return distanzaColore(c[1], d) >= 110; }, coppie = [];
    MAGLIE.forEach(function (m) {
      PANTALONI.forEach(function (p) {
        if ([pav, pelle[1], p[1]].every(function (d) { return lontano(m, d); }) && lontano(p, pav) && lontano(p, pelle[1]) &&
          (!evita || lontano(m, evita[1]))) { coppie.push([m, p]); }
      });
    });
    return coppie[Math.floor(r() * coppie.length)] || [MAGLIE[2], PANTALONI[2]];
  }

  function svgPersone(s) {
    var v = s.variante, sc = SFONDI[s.luogo.sfondo] || SFONDI.piazza;
    var semeF = 7; for (var i = 0; i < s.firma.length; i++) { semeF = (Math.imul(semeF, 31) + s.firma.charCodeAt(i)) | 0; }
    var r = mulberry32(semeF >>> 0), scegli = function (a) { return a[Math.floor(r() * a.length)]; };
    var eta = parseInt((/(\d+) ann/.exec(v.chi) || [0, 40])[1], 10);
    var femP = /\b(una|la) |donna|signora|ragazza|bambina/.test(v.chi) && !/\bun /.test(v.chi);
    var femC = /^Sei (una|la|sua) |amica|figlia|madre|nonna|zia|moglie|sorella|badante|compagna|passante\./.test(v.ruolo) && !/^Sei (un|il|uno) /.test(v.ruolo);
    var steso = { terra: 1, caduta: 1, convulsioni: 1 }[s.caso.id] || (s.caso.id === 'malore' && s.iv < 2);
    var bimbo = /bambin/.test(v.chi), kP = bimbo ? (eta <= 4 ? 0.56 : 0.68) : 1;
    var capP = eta >= 65 ? ['#ECEFF2', '#BFC5CC', '#848B94'] : scegli([['#8A6346', '#5A3B28', '#2E1E14'], ['#5C4A40', '#33261F', '#140E0B'], ['#C9A56B', '#9C7A42', '#5E4622']]);
    var pelleP = scegli(PELLI), pelleC = scegli(PELLI);
    var abP = abiti(r, sc.pav, pelleP), abC = abiti(r, sc.pav, pelleC, abP[0]);
    var colP = { pelle: pelleP, capelli: capP, busto: abP[0], calzoni: abP[1], scarpe: SCARPE };
    var colC = { pelle: pelleC, capelli: scegli([['#9A7356', '#5E4330', '#2B1D14'], ['#4E4038', '#2A201B', '#0F0B09'], ['#B99868', '#8A6A3C', '#4F3B1E']]), busto: abC[0], calzoni: abC[1], scarpe: SCARPE };
    var oC = { peso: scegli([1, -1]), tel: scegli([1, -1]), gesto: scegli(['tende', 'fianco', 'petto']), passo: r() < 0.35, ginocchio: 0 };
    var schC = posaChiama(oC);
    var schP = steso ? posaStesa({ lato: scegli([1, -1]), ginocchioFuori: r() < 0.5, braccio: scegli(['fianco', 'pancia', 'fuori']) }) :
      posaSeduta({ inclina: 0.25 + r() * 0.22, lato: scegli([1, -1]), ginocchioSu: scegli([0, 1, -1]), altra: scegli(['dietro', 'coscia', 'petto', 'ginocchio']) });
    var ymin = 714; sc.suolo.forEach(function (p) { ymin = Math.min(ymin, p[1]); });
    function aTerra(x, y) { var z = FOCALE * sc.h / (y - sc.oy); return [(x - CX) * z / FOCALE, z]; }
    function aImmagine(X, Y, Z) { return [CX + FOCALE * X / Z, sc.oy + FOCALE * (sc.h - Y) / Z]; }
    function puntiLocali(sch) {
      var pts = [sch.testa, sch.bacino, sch.spD, sch.spS];
      sch.gambe.forEach(function (g) { pts.push(g.cav, g.punta, g.gin); });
      sch.braccia.forEach(function (b) { pts.push(b.polso, b.gomito); });
      return pts;
    }
    function mondo(pp, l) { var c = Math.cos(pp.yaw), sn = Math.sin(pp.yaw), x = l[0] * pp.scala, z = l[2] * pp.scala; return [pp.x + x * c + z * sn, l[1] * pp.scala, pp.z - x * sn + z * c]; }
    function valida(pp, sch) {
      return puntiLocali(sch).every(function (l) {
        var w = mondo(pp, l), base = aImmagine(w[0], 0, w[2]), img = aImmagine(w[0], w[1], w[2]);
        return w[2] > 1 && dentro(base, sc.suolo) && !coperto(img);
      });
    }
    /* tutta la figura dentro la cartolina, ad almeno l'8% dai bordi (con lo spessore degli arti e la testa) */
    var MX = 0.08 * 1280, MY = 0.08 * 714;
    function nelQuadro(pp, sch) {
      return puntiLocali(sch).every(function (l) {
        var w = mondo(pp, l), q = aImmagine(w[0], w[1], w[2]), pad = (l === sch.testa ? 0.16 : 0.1) * pp.scala * FOCALE / w[2];
        return q[0] - pad >= MX && q[0] + pad <= 1280 - MX && q[1] - pad >= MY && q[1] + pad <= 714 - MY;
      });
    }
    var scelta = null, riserva = false;
    var tent = sc.ginocchio ? 8000 : 400;
    for (var t = 0; t < tent && !scelta; t++) {
      /* dove il pavimento libero lontano è poco (casa), dopo un terzo dei tentativi chi chiama si inginocchia
         accanto alla persona: in ginocchio è alto 1,3 m e può stare anche più vicino alla camera */
      if (t === 300 && sc.ginocchio) { oC.ginocchio = scegli([1, -1]); schC = posaChiama(oC); }
      var fa = sc.fascia || [0.4, 0.95], y = ymin + (714 - ymin) * (fa[0] + (fa[1] - fa[0]) * r()), x = 80 + r() * 1120, g = aTerra(x, y);
      if (!dentro([x, y], sc.suolo)) { continue; }
      var pP = { x: g[0], z: g[1], scala: kP, sch: schP };
      /* seduta: di profilo o di tre quarti di spalle, così il viso non si vede mai di fronte */
      pP.yaw = steso ? scegli([1, -1]) * (Math.PI / 2 + (r() - 0.5) * (sc.ginocchio ? 1.7 : 1.3)) : Math.PI + (r() < 0.5 ? -1 : 1) * (1.25 + r() * 0.75);
      if (!valida(pP, schP) || !nelQuadro(pP, schP)) { continue; }
      /* per ogni posto valido della persona colpita, più tentativi per chi chiama (il pavimento libero può essere una striscia sottile) */
      for (var kc = 0; kc < (sc.ginocchio ? 40 : 12) && !scelta; kc++) {
        /* chi chiama: accanto alla persona, dal lato verso cui è girata la testa o di fronte */
        var testaP = mondo(pP, schP.testa), ang = sc.ginocchio ? (r() < 0.5 ? 0 : Math.PI) + (r() - 0.5) * 1.3 : r() * Math.PI * 2, dist = oC.ginocchio ? 0.75 + r() * 0.4 : (steso ? 1.0 + r() * 0.9 : 1.0 + r() * 0.5);
        var bersaglio = steso ? mondo(pP, schP.petto) : testaP;
        var pC = { x: bersaglio[0] + Math.cos(ang) * dist, z: bersaglio[2] + Math.sin(ang) * dist, scala: 1, sch: schC };
        var vers = Math.atan2(testaP[0] - pC.x, testaP[2] - pC.z);  // direzione verso la persona
        /* corpo di tre quarti rispetto a chi guarda: fra 25° e 70° dalla direzione della camera */
        var cam = Math.atan2(-pC.x, -pC.z), rel = Math.atan2(Math.sin(vers - cam), Math.cos(vers - cam));
        var segno = rel < 0 ? -1 : 1, mod = Math.min(Math.max(Math.abs(rel), 0.45), 1.2);
        pC.yaw = cam + segno * mod;
        if (!valida(pC, schC) || !nelQuadro(pC, schC)) { continue; }
        var sepX = pC.x - testaP[0], sepZ = pC.z - testaP[2];
        if (Math.sqrt(sepX * sepX + sepZ * sepZ) < 0.45) { continue; }
        /* nessun piede o ginocchio sopra il corpo della persona a terra */
        var terraP = puntiLocali(schP).map(function (l) { return mondo(pP, l); });
        var tocca = schC.gambe.some(function (gm) {
          return [gm.cav, gm.punta, gm.gin].some(function (l) {
            var w = mondo(pC, l);
            return terraP.some(function (q) { var a = w[0] - q[0], b = w[2] - q[2]; return Math.sqrt(a * a + b * b) < 0.3; });
          });
        });
        if (tocca) { continue; }
        /* sulla cartolina chi chiama non copre la testa della persona colpita */
        var iC = aImmagine(pC.x, 0, pC.z), iT = aImmagine(testaP[0], testaP[1], testaP[2]);
        if (Math.abs(iC[0] - iT[0]) < 0.32 * FOCALE / pC.z) { continue; }
        /* niente figure giganti in primo piano: chi chiama resta entro il 60% dell'altezza della cartolina */
        if ((oC.ginocchio ? 1.3 : 1.75) * FOCALE / pC.z > 430) { continue; }
        /* se sta davanti, le sue gambe non passano sopra il corpo steso */
        var xs = terraP.map(function (q) { return aImmagine(q[0], 0, q[2])[0]; }), zmin = Math.min.apply(null, terraP.map(function (q) { return q[2]; }));
        var marg = 0.12 * FOCALE / pC.z;
        if (pC.z < zmin + 0.2 && iC[0] > Math.min.apply(null, xs) - marg && iC[0] < Math.max.apply(null, xs) + marg) { continue; }
        /* sulla cartolina i piedi di chi chiama non cadono sopra la sagoma della persona colpita */
        var imP = terraP.map(function (q) { return aImmagine(q[0], q[1], q[2]); });
        var bx0 = Math.min.apply(null, imP.map(function (q) { return q[0]; })), bx1 = Math.max.apply(null, imP.map(function (q) { return q[0]; }));
        var by0 = Math.min.apply(null, imP.map(function (q) { return q[1]; })), by1 = Math.max.apply(null, imP.map(function (q) { return q[1]; }));
        var sopra = schC.gambe.some(function (gm) {
          return [gm.cav, gm.punta].some(function (l) { var w = mondo(pC, l), q = aImmagine(w[0], 0, w[2]); return q[0] > bx0 && q[0] < bx1 && q[1] > by0 && q[1] < by1; });
        });
        if (sopra) { continue; }
        pC.volto = norm([testaP[0] - pC.x, (testaP[1] - 1.55) * 0.6, testaP[2] - pC.z]);
        var rel2 = Math.atan2(Math.sin(vers - pC.yaw), Math.cos(vers - pC.yaw));
        if (Math.abs(rel2) > 1.0) { rel2 = rel2 < 0 ? -1.0 : 1.0; var yv = pC.yaw + rel2; pC.volto = norm([Math.sin(yv), pC.volto[1], Math.cos(yv)]); }
        oC.giro = rel2; pC.sch = posaChiama(oC);
        scelta = [pP, pC];
      }
    }
    if (!scelta) {
      /* riserva, sempre sul pavimento di ogni sfondo. Ogni voce: [persona colpita], [chi chiama, 1 se in ginocchio]; più voci = più disposizioni.
         Si parte da una voce a caso e si prende la prima che sta tutta dentro la cartolina */
      riserva = true;
      var voci = sc.riserva || [[[520, 668], [1040, 645]]], v0 = Math.floor(r() * voci.length);
      for (var vi = 0; vi < voci.length && !(scelta && scelta.ok); vi++) {
        var ris = voci[(v0 + vi) % voci.length], gp = aTerra(ris[0][0], ris[0][1]), gc = aTerra(ris[1][0], ris[1][1]);
        oC.ginocchio = ris[1][2] ? (oC.ginocchio || scegli([1, -1])) : 0; oC.giro = 0; schC = posaChiama(oC);
        var pC2 = { x: gc[0], z: gc[1], scala: 1, sch: schC };
        /* fra i due versi possibili, la testa della persona colpita va dalla parte di chi chiama */
        var pP2 = [1, -1].map(function (sg) { return { x: gp[0], z: gp[1], scala: kP, sch: schP, yaw: steso ? sg * Math.PI / 2 : Math.PI + sg * 1.5 }; })
          .sort(function (a, b) {
            var ta = mondo(a, schP.testa), tb = mondo(b, schP.testa);
            return Math.hypot(ta[0] - pC2.x, ta[2] - pC2.z) - Math.hypot(tb[0] - pC2.x, tb[2] - pC2.z);
          })[0];
        var tp = mondo(pP2, schP.testa), vr = Math.atan2(tp[0] - pC2.x, tp[2] - pC2.z), cm = Math.atan2(-pC2.x, -pC2.z);
        var dr = Math.atan2(Math.sin(vr - cm), Math.cos(vr - cm));
        pC2.yaw = cm + (dr < 0 ? -1 : 1) * Math.min(Math.max(Math.abs(dr), 0.45), 1.2);
        oC.giro = Math.max(-1, Math.min(1, Math.atan2(Math.sin(vr - pC2.yaw), Math.cos(vr - pC2.yaw)))); pC2.sch = posaChiama(oC);
        pC2.volto = norm([Math.sin(pC2.yaw + oC.giro), -0.3, Math.cos(pC2.yaw + oC.giro)]);
        scelta = [pP2, pC2]; scelta.ok = nelQuadro(pP2, schP) && nelQuadro(pC2, pC2.sch);
      }
    }
    var pp1 = scelta[0], pp2 = scelta[1];
    pp1.colori = colP; pp1.raggioTesta = bimbo ? 0.09 : 0.11; pp1.capelliLunghi = femP; pp1.maniche = r() < 0.5 ? 'corte' : 'lunghe'; pp1.verso = 1; pp1.senzaVolto = true;
    var vl = schP.volto || [0, 0.2, 1];
    pp1.volto = norm([vl[0] * Math.cos(pp1.yaw) + vl[2] * Math.sin(pp1.yaw), vl[1], -vl[0] * Math.sin(pp1.yaw) + vl[2] * Math.cos(pp1.yaw)]);
    pp2.colori = colC; pp2.raggioTesta = 0.11; pp2.capelliLunghi = femC; pp2.maniche = 'lunghe'; pp2.verso = 1;
    return '<svg class="persone"' + (riserva ? ' data-riserva="1"' : '') + ' viewBox="0 0 1280 714" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' +
      disegnaScena(sc, [pp1, pp2]) + '</svg>';
  }

  /* ---------- Costruzione dello scenario ---------- */
  function costruisci() {
    var caso = pick(D.CASI);
    var iv = Math.floor(rng() * caso.varianti.length);
    var variante = caso.varianti[iv];
    var luogoId = pick(caso.luoghi);
    var luogo = D.LUOGHI[luogoId];
    var via = pick(D.VIE);
    var via2 = pick(D.VIE.filter(function (x) { return x !== via; }));
    var civ = intero(2, 58);
    var civ2 = civ + intero(2, 9);
    var vars = { via: via, via2: via2, civ: civ, civ2: civ2, scala: pick(['A', 'B', 'C']), piano: pick(D.PIANI) };
    var ignoto = luogo.esterno && rng() < 0.4;
    var rif = ignoto ? campiona(luogo.rif, 2) : [];
    var evento = pick([null, 'rete', 'rumore', 'agitato']);
    var altrui = rng() < 0.3;
    var primi = mischia(['luogo', 'cosa']);
    var altri = mischia(['persone', 'pericoli', 'numero']);
    return {
      caso: caso, variante: variante, iv: iv, luogoId: luogoId, luogo: luogo, vars: vars,
      ignoto: ignoto, rif: rif, evento: evento, altrui: altrui, ordine: primi.concat(altri),
      firma: caso.id + ':' + iv + ':' + luogoId + ':' + (ignoto ? 'i' : 'n') + ':' + (evento || '-') + ':' + (altrui ? 'a' : 'm')
    };
  }

  function nuovoScenario() {
    var rec = leggiRecenti();
    var ultimi = rec.slice(-4);
    var s, tent = 0, ok;
    do {
      s = costruisci(); tent++;
      var firmaUsata = rec.some(function (r) { return r.s === s.firma; });
      var casoRecente = ultimi.some(function (r) { return r.c === s.caso.id; });
      var luogoRecente = ultimi.some(function (r) { return r.l === s.luogoId; });
      ok = !firmaUsata && (tent > 24 || (!casoRecente && !luogoRecente));
    } while (!ok && tent < 60);
    rec.push({ s: s.firma, c: s.caso.id, l: s.luogoId });
    salvaRecenti(rec);
    return s;
  }

  /* ---------- Testi derivati dallo scenario ---------- */
  function testoScena(s) {
    if (s.ignoto) {
      return 'Non conosci la zona e non sai il nome della via. Sai solo di essere nel territorio di Ariccia. Vedi: ' + s.rif[0] + ' e ' + s.rif[1] + '.';
    }
    return riempi(s.luogo.scena, s.vars);
  }
  function luogoGiusto(s) {
    if (s.ignoto) {
      return 'Non conosco il nome della via. Sono in zona Ariccia e vedo ' + s.rif[0] + ' e ' + s.rif[1] + '.';
    }
    return riempi(s.luogo.giusta, s.vars);
  }
  function luogoBreve(s) {
    if (s.ignoto) { return 'Confermo: sono in zona Ariccia, vedo ' + s.rif[0] + ' e ' + s.rif[1] + '.'; }
    return 'Confermo: ' + riempi(s.luogo.breve, s.vars) + '.';
  }
  function luoghiSbagliati(s) {
    if (s.ignoto) {
      return [
        'Non so dove sono, non posso aiutarvi.',
        'Sono sulla strada principale.',
        'Sono in ' + s.vars.via + ', numero ' + s.vars.civ + '.'
      ];
    }
    return s.luogo.sbagliate.map(function (t) { return riempi(t, s.vars); });
  }
  function pericoloTesto(s) {
    return s.variante.pericolo || s.luogo.pericolo || null;
  }
  function eventoOK(s) { return s.evento ? D.EVENTI[s.evento] : null; }

  /* ---------- Passi della telefonata ---------- */
  function opz(t, ok, extra) {
    var o = { t: t, ok: ok };
    if (extra) { for (var k in extra) { if (Object.prototype.hasOwnProperty.call(extra, k)) { o[k] = extra[k]; } } }
    return o;
  }
  function sceltaPasso(chiave, cat, op, giusta, sbagliate, perche, n) {
    var tutte = [opz(giusta, true)].concat(campiona(sbagliate, (n || 4) - 1).map(function (t) { return opz(t, false); }));
    return { tipo: 'scelta', chiave: chiave, cat: cat, op: op, opzioni: mischia(tutte), perche: perche[0], f: perche[1] };
  }

  /* prima mossa e ordine dipendono dalle istruzioni: si possono ricostruire se cambiano durante la chiamata */
  function passoPrimaMossa(chiave) {
    var istr = D.ISTRUZIONI[chiave];
    var tutte = [opz(istr.passi[0], true)].concat(istr.sbagliati.map(function (t, k) { return opz(t, false, { eff: istr.eff[k] }); }));
    return { tipo: 'scelta', chiave: 'prima_mossa', cat: 'comp', op: D.OPERATORE.prima_mossa, opzioni: mischia(tutte), perche: istr.perche, f: istr.f, sanitario: true, istr: chiave };
  }
  function passoOrdine(chiave) {
    var istr = D.ISTRUZIONI[chiave];
    return { tipo: 'ordine', chiave: 'ordine', cat: 'ord', op: D.OPERATORE.ordine, passi: istr.passi, perche: istr.perche, f: istr.f, sanitario: true, istr: chiave };
  }
  /* passo aggiunto quando il caso diventa arresto (regola di gioco dichiarata in FONTI.md) */
  function passoArresto() {
    var istr = D.ISTRUZIONI.arresto;
    var tutte = [opz(istr.passi[1], true)].concat(istr.sbagliati.map(function (t, k) { return opz(t, false, { eff: istr.eff[k] }); }));
    return { tipo: 'scelta', chiave: 'arresto', cat: 'comp', op: D.LIBERO.op_arresto, opzioni: mischia(tutte), perche: istr.perche, f: istr.f, sanitario: true, istr: 'arresto' };
  }

  function costruisciPassi(s) {
    var passi = [];
    var v = s.variante;
    var OP = D.OPERATORE;

    passi.push(sceltaPasso('apertura', 'ord', pick(OP.saluto),
      'Serve un\'ambulanza. ' + v.apertura + ' Siamo ad Ariccia.', D.APERTURE_SBAGLIATE, D.PERCHE.apertura));

    var cur = [];
    s.ordine.forEach(function (k) {
      var g, sb, pr;
      if (k === 'luogo') {
        g = luogoGiusto(s); sb = luoghiSbagliati(s);
        pr = s.ignoto ? D.PERCHE.luogo_ignoto : (s.luogo.tipo === 'indirizzo' ? D.PERCHE.luogo_indirizzo : D.PERCHE.luogo_punto);
      } else if (k === 'cosa') {
        g = v.cosa;
        sb = ['Sta male, fate presto!', 'Non so, è successo e basta.', 'Non saprei raccontarlo, è tutto confuso.', 'È una persona come tante, niente di particolare.'];
        pr = D.PERCHE.cosa;
      } else if (k === 'persone') {
        g = v.n; sb = D.PERSONE_SBAGLIATE; pr = D.PERCHE.persone;
      } else if (k === 'pericoli') {
        var p = pericoloTesto(s);
        if (p) { g = p; sb = D.PERICOLI_SBAGLIATE_SI; } else { g = 'Nessun pericolo: siamo in un posto sicuro.'; sb = D.PERICOLI_SBAGLIATE_NO; }
        pr = D.PERCHE.pericoli;
      } else {
        g = s.altrui
          ? 'Il numero è quello di questo telefono, che mi ha prestato un passante. Lo lascio libero per le vostre richiamate.'
          : 'Il numero è quello da cui sto chiamando. Tengo il telefono libero per le vostre richiamate.';
        sb = D.NUMERO_SBAGLIATE; pr = D.PERCHE.numero;
      }
      cur.push(sceltaPasso(k, 'comp', pick(OP.domande[k]), g, sb, pr));
    });

    var ev = eventoOK(s);
    if (ev) {
      var pos = intero(1, cur.length);
      cur.splice(pos, 0, sceltaPasso('evento', 'comp', ev.op, ev.giusta, ev.sbagliate, [ev.perche, ev.f]));
    }
    passi = passi.concat(cur);

    passi.push({
      tipo: 'scelta', chiave: 'trasferimento', cat: 'comp', op: OP.trasferimento, nota: OP.nota_trasferimento,
      opzioni: mischia([
        opz('Resto in linea.', true),
        opz('Riattacco e richiamo più tardi.', false, { tipo: 'riattacco' }),
        opz('Riattacco: mi richiamate voi quando avete l\'ambulanza.', false, { tipo: 'riattacco' }),
        opz('Resto in linea ma metto il telefono in tasca e mi allontano.', false, { tipo: 'tasca' })
      ]),
      perche: D.PERCHE.trasferimento[0], f: D.PERCHE.trasferimento[1]
    });

    var san1 = sceltaPasso('san_luogo', 'comp', OP.san_apertura, luogoBreve(s),
      ['Ve l\'ho già detto, perché lo chiedete di nuovo?', 'Non ricordo più dove sono.', 'Guardate la posizione del mio telefono e basta.'],
      D.PERCHE.san_luogo);
    san1.sanitario = true;
    passi.push(san1);

    mischia(v.clin).forEach(function (c) {
      var tutte = [opz(c[1], true), opz(c[2], false, { contraria: true })].concat(campiona(D.CLIN_GENERICHE, 2).map(function (t) { return opz(t, false); }));
      passi.push({ tipo: 'scelta', chiave: 'clin', cat: 'comp', op: c[0], opzioni: mischia(tutte), perche: D.PERCHE.clin[0], f: D.PERCHE.clin[1],
        sanitario: true, respira: /^Respira/.test(c[0]) });
    });

    passi.push(passoPrimaMossa(v.istr));
    passi.push(passoOrdine(v.istr));

    var ch = sceltaPasso('chiusura', 'comp', OP.chiusura,
      'Resto in linea con il telefono libero e riaggancio solo quando me lo dice l\'operatore.',
      ['Riattacco appena sento la sirena dell\'ambulanza.', 'Riattacco e uso il telefono per avvisare i parenti.', 'Riattacco per lasciare libera la linea ai soccorsi.'],
      D.PERCHE.chiusura);
    ch.sanitario = true;
    passi.push(ch);
    return passi;
  }

  /* ---------- Gioco libero: regole di gioco (dichiarate in FONTI.md, «Conseguenze e sconfitte») ----------
     Il tempo della scena avanza a ogni risposta, non con l'orologio (WCAG 2.2.1): nessuna fretta. */
  var L = D.LIBERO;
  var LIBERA = 'libera', AIUTO = 'aiuto';
  var PASSO_MIN = 0.25, ORDINE_MIN = 0.5;          // minuti di scena per una risposta e per l'ordine dei passi
  var V0 = 12, V1 = 4, VP = 5;                     // punti persi al minuto: nessun aiuto, aiuto giusto, aiuto in parte
  var PAVIMENTO = 30;                              // con l'aiuto giusto in corso l'indicatore non scende sotto «in calo»
  var VITA = { arresto: true, soffocamento: true, emorragia: true, anafilassi: true };
  var PASSA_ARRESTO = { plsicurezza: true, svenimento: true };

  /* ---------- Stato e interfaccia ---------- */
  var st = null;
  var ultima = null;
  var suoni = false;
  var audio = null;
  var riduci = false;
  try { riduci = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { riduci = false; }

  var el = {
    intro: $('intro'), game: $('game'), end: $('end'),
    log: $('log'), scelte: $('scelte'), scena: $('scena'), avanza: $('avanzamento'),
    suoniBtn: $('btn-suoni'), suoniGioco: $('btn-suoni-gioco')
  };

  function mostra(nome) {
    ['intro', 'game', 'end'].forEach(function (n) { el[n].hidden = (n !== nome); });
    window.scrollTo(0, 0);
    var h = el[nome].querySelector('h1, h2');
    if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
  }

  function beep(freq, dur, tipo) {
    if (!suoni) { return; }
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) { return; }
      if (!audio) { audio = new AC(); }
      if (audio.state === 'suspended') { audio.resume(); }
      var o = audio.createOscillator(); var g = audio.createGain();
      o.type = tipo || 'sine'; o.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, audio.currentTime);
      g.gain.exponentialRampToValueAtTime(0.12, audio.currentTime + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + dur);
      o.connect(g); g.connect(audio.destination);
      o.start(); o.stop(audio.currentTime + dur + 0.02);
    } catch (e) { /* suoni facoltativi */ }
  }
  function squillo() { beep(440, 0.25); setTimeout(function () { beep(440, 0.25); }, 380); }

  function aggiornaSuoni() {
    [el.suoniBtn, el.suoniGioco].forEach(function (b) {
      if (!b) { return; }
      b.setAttribute('aria-pressed', suoni ? 'true' : 'false');
      b.textContent = suoni ? 'Suoni: accesi' : 'Suoni: spenti';
    });
  }
  function commutaSuoni() { suoni = !suoni; aggiornaSuoni(); if (suoni) { beep(660, 0.12); } }

  function due(n) { return (n < 10 ? '0' : '') + n; }
  function mmss(t) { var sec = Math.max(0, Math.round(t * 60)); return due(Math.floor(sec / 60)) + ':' + due(sec % 60); }

  function riga(classe, chi, testo, extra) {
    var d = document.createElement('div');
    d.className = 'riga ' + classe;
    var c = document.createElement('span');
    c.className = 'chi';
    c.textContent = chi;
    var p = document.createElement('p');
    p.className = 'testo';
    p.textContent = testo;
    d.appendChild(c); d.appendChild(p);
    if (extra) { d.appendChild(extra); }
    el.log.appendChild(d);
    if (st) { st.diario.push({ t: st.t, chi: chi, testo: testo }); }
    return d;
  }
  function sistema(testo) { var r = riga('op sistema', 'Scena', testo); return r; }
  function nomeOp(passo) { return passo.sanitario ? 'Operatore sanitario' : 'Operatore 112'; }
  function scorri(nodo) {
    try { nodo.scrollIntoView({ block: 'nearest', behavior: riduci ? 'auto' : 'smooth' }); } catch (e) { nodo.scrollIntoView(); }
  }
  function fonteBreve(sigla) {
    return D.FONTI_BREVI[sigla] ? ' (Fonte: ' + D.FONTI_BREVI[sigla] + '.)' : '';
  }
  /* un passo lungo, citato nel resoconto, si ferma alla prima frase o al primo inciso */
  function inBreve(t) {
    var m = /^(.{20,}?)(\. |: | \()/.exec(t);
    return m ? m[1] + (m[2] === '. ' ? '.' : '…') : t;
  }
  function primaFrase(t) { var i = t.indexOf('. '); return i > 0 ? t.slice(0, i + 1) : t; }
  function nota(esito, titolo, testo) {
    var d = document.createElement('div');
    d.className = 'nota ' + esito;
    var s = document.createElement('strong');
    s.textContent = titolo + ' ';
    d.appendChild(s);
    d.appendChild(document.createTextNode(testo));
    el.log.appendChild(d);
    return d;
  }
  function annuncia(t) { var a = $('annuncio'); a.textContent = ''; setTimeout(function () { a.textContent = t; }, 60); }

  function mostraScheda(s) {
    var v = s.variante;
    var righe = [
      ['Chi sei', v.ruolo],
      ['Dove sei', testoScena(s)],
      ['Che cosa succede', v.cosa],
      ['Telefono', s.altrui ? 'Chiami dal cellulare di un passante: il tuo è scarico.' : 'Chiami dal tuo cellulare.']
    ];
    var circ = [];
    if (s.ignoto) { circ.push('zona che non conosci'); }
    if (s.evento === 'rete') { circ.push('rete debole'); }
    if (s.evento === 'rumore') { circ.push('molto rumore intorno'); }
    if (s.evento === 'agitato') { circ.push('sei molto agitato'); }
    if (pericoloTesto(s)) { circ.push(pericoloTesto(s).charAt(0).toLowerCase() + pericoloTesto(s).slice(1).replace(/\.$/, '')); }
    if (circ.length) { righe.push(['Intorno a te', maiuscola(circ.join('; ')) + '.']); }
    var fatti = v.clin.map(function (c) { return c[1]; });
    righe.push(['Sulla persona', fatti.join(' ')]);

    el.scena.innerHTML = '';
    /* Cartolina del luogo: sfondo illustrato e francobollo con il pittogramma */
    var img = $('cartolina-img');
    img.style.backgroundImage = s.luogo.sfondo ? 'url("/giochi/sfondi/' + s.luogo.sfondo + '.jpg")' : '';
    var vecchio = img.querySelector('.scena-glifo');
    if (vecchio) { img.removeChild(vecchio); }
    var g = document.createElement('div');
    g.className = 'scena-glifo';
    g.innerHTML = svgGlifo(s.luogo.glifo);
    img.appendChild(g);
    var vecchie = img.querySelector('.persone');
    if (vecchie) { img.removeChild(vecchie); }
    img.insertAdjacentHTML('beforeend', svgPersone(s));
    var dl = document.createElement('dl');
    righe.forEach(function (r) {
      var dt = document.createElement('dt'); dt.textContent = r[0];
      var dd = document.createElement('dd'); dd.textContent = r[1];
      dl.appendChild(dt); dl.appendChild(dd);
    });
    el.scena.appendChild(dl);
  }

  function pulisciScelte() { el.scelte.innerHTML = ''; }

  /* ---------- Tempo della scena, soccorsi e persona ---------- */
  function hash(t) { var h = 2166136261; for (var i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function arrivo() { return st.partenza === null ? Infinity : st.partenza + st.arrivoBase + st.ritardoSoccorsi; }
  function livello() {
    if (st.vita) { return st.poss > 60 ? 0 : (st.poss >= 30 ? 1 : 2); }
    return st.livello;
  }
  function avanza(min) {
    if (st.vita) {
      st.poss -= st.ritmo * min;
      if (st.ritmo === V1 && st.poss < st.pavimento) { st.poss = st.pavimento; }  // aiuto giusto: non scende sotto «in calo» (o sotto dov'era)
      if (st.modo === AIUTO && st.poss < 1) { st.poss = 1; }     // «Con aiuto»: nessuna sconfitta
    }
    st.t += min;
    aggiornaHud();
  }
  function aggiornaHud() {
    $('crono').textContent = mmss(st.t);
    var arr = arrivo();
    $('soccorsi').textContent = st.partenza === null ? 'non ancora partiti' : (st.t >= arr ? 'arrivati' : 'in viaggio');
    var lv = livello();
    $('persona-et').textContent = st.vita ? 'Possibilità di farcela' : 'Come sta';
    var v = $('persona');
    v.textContent = (st.vita ? L.livelli_vita : L.livelli_altri)[lv];
    v.className = 'hud-val lv' + lv;
    var chiave = (st.vita ? 'v' : 'a') + lv;
    if (st.ultimoLivello !== null && chiave !== st.ultimoLivello) {
      annuncia((st.vita ? 'Possibilità di farcela: ' : 'Come sta la persona: ') + v.textContent + '.');
    }
    st.ultimoLivello = chiave;
  }
  function impostaModo(m) {
    if (st) { st.modo = m; }
    $('modo-hud').textContent = 'Modalità: ' + (m === AIUTO ? 'Con aiuto' : 'Libera');
    Array.prototype.forEach.call(document.querySelectorAll('input[name="modo-g"]'), function (r) { r.checked = (r.value === m); });
  }
  function modoScelto() {
    var r = document.querySelector('input[name="modo"]:checked');
    return r && r.value === AIUTO ? AIUTO : LIBERA;
  }
  function marca(testo, prio) { st.marcatori.push({ t: st.t, testo: testo, prio: prio }); }

  function intestazioneTelefono(sanitario) {
    /* il numero chiamato resta sempre il 112: il passaggio alla centrale sanitaria lo fa
       l'operatore, il cittadino non chiama un altro numero */
    $('tel-numero').textContent = '112';
    $('tel-sotto').textContent = sanitario ? 'Passata alla centrale sanitaria (ARES 118)' : 'Numero Unico di Emergenza';
    el.game.classList.toggle('sanitaria', !!sanitario);
  }

  function inizia(modo, scenario) {
    chiudi('pausa'); chiudi('aiuto');
    var scen = scenario || nuovoScenario();
    var istr = scen.variante.istr;
    st = {
      s: scen, passi: costruisciPassi(scen), i: 0, modo: modo,
      t: 0, istr: istr, istrIniziale: istr, vita: !!VITA[istr], poss: 100, ritmo: V0, livello: 0,
      partenza: null, arrivoBase: 9 + hash(scen.firma) % 6, ritardoSoccorsi: 0,
      luogoErrato: false, luogoConfermato: false, respiraErrata: false, arresto: false, pavimento: PAVIMENTO, risposto: {},
      errori: [], bene: {}, diario: [], marcatori: [], sconfitta: null, finita: false, ultimoLivello: null
    };
    ultima = { s: scen, modo: modo };
    el.log.innerHTML = '';
    el.game.classList.remove('ferma');
    pulisciScelte();
    mostraScheda(scen);
    intestazioneTelefono(false);
    impostaModo(modo);
    aggiornaHud();
    mostra('game');
    squillo();
    riga('op sistema', 'Linea', 'Chiamata in corso al 112…');
    marca('Inizio della chiamata al 112', 9);
    vaiPasso();
  }

  function aggiornaAvanzamento() {
    var tot = st.passi.length;
    el.avanza.textContent = 'Domanda ' + Math.min(st.i + 1, tot) + ' di ' + tot;
    $('barra-riemp').style.width = Math.round(st.i / tot * 100) + '%';
  }

  function vaiPasso() {
    if (st.vita && st.modo === LIBERA && st.poss <= 0) { return sconfitta(); }
    if (st.t >= arrivo()) { return fineChiamata(true); }
    if (st.i >= st.passi.length) { return fineChiamata(false); }
    var p = st.passi[st.i];
    aggiornaAvanzamento();
    intestazioneTelefono(p.sanitario);
    var r = riga('op', nomeOp(p), p.op);
    p.riga = r;
    p.sbagliate = 0;
    if (p.tipo === 'ordine') { mostraOrdine(p); } else { mostraScelte(p); }
    scorri(r);
  }

  function mostraScelte(p) {
    pulisciScelte();
    el.scelte.setAttribute('aria-label', 'Che cosa rispondi? Usa i tasti da 1 a ' + p.opzioni.length + ' o tocca una risposta.');
    var ol = document.createElement('div');
    ol.className = 'opzioni';
    p.opzioni.forEach(function (o, k) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'opz';
      var n = document.createElement('span'); n.className = 'num'; n.setAttribute('aria-hidden', 'true'); n.textContent = String(k + 1);
      var t = document.createElement('span'); t.className = 'txt'; t.textContent = o.t;
      b.appendChild(n); b.appendChild(t);
      b.addEventListener('click', function () { scegli(p, o, b); });
      o.btn = b;
      ol.appendChild(b);
    });
    el.scelte.appendChild(ol);
    var primo = el.scelte.querySelector('button');
    if (primo) { primo.focus({ preventScroll: true }); }
  }

  /* conseguenza di una risposta che non aiuta: [testo, minuti di scena persi, minuti di ritardo dei soccorsi, peso, causa] */
  /* errori gravi, i soli che da soli fanno finire male la simulazione (regola di gioco):
     «respira normalmente» quando la persona è in arresto, e chiudere la linea prima che arrivino le istruzioni salvavita */
  function lineaGrave(p, o) {
    return st.vita && st.ritmo === V0 && ((p.chiave === 'evento' && /^Riattacco/.test(o.t)) || (p.chiave === 'trasferimento' && o.tipo === 'riattacco'));
  }
  function erroreGrave(p, o) {
    return !o.ok && ((p.chiave === 'clin' && o.contraria && p.respira && st.istr === 'arresto') || lineaGrave(p, o));
  }
  function conseguenza(p, o) {
    var C = L.conseguenze, k = p.chiave;
    if (lineaGrave(p, o)) { return [k === 'evento' ? C.evento_riattacco : C.trasferimento_riattacco, 7, 0, 90, 'linea']; }
    if (k === 'apertura') { return [C.apertura, 0.5, 0, 6, 'tempo']; }
    if (k === 'luogo') { return [C.luogo, 0, 4, 16, 'luogo']; }
    if (k === 'cosa') { return [C.cosa, 1, 0, 12, 'tempo']; }
    if (k === 'persone') { return [C.persone, 0.5, 0, 6, 'tempo']; }
    if (k === 'pericoli') { return pericoloTesto(st.s) ? [C.pericoli_si, 0, 1.5, 8, 'tempo'] : [C.pericoli_no, 0.5, 0, 6, 'tempo']; }
    if (k === 'numero') { return st.s.evento === 'rete' ? [C.numero_rete, 1, 0, 12, 'linea'] : [C.numero, 0, 0, 2, 'tempo']; }
    if (k === 'evento') { return /^Riattacco/.test(o.t) ? [C.evento_riattacco, 1.5, 0, 18, 'linea'] : [C.evento, 0.5, 0, 6, 'tempo']; }
    if (k === 'trasferimento') { return o.tipo === 'riattacco' ? [C.trasferimento_riattacco, 2, 0, 24, 'linea'] : [C.trasferimento_tasca, 1, 0, 12, 'linea']; }
    if (k === 'san_luogo') { return [C.san_luogo, 0.5, 0, 6, 'tempo']; }
    if (k === 'clin') {
      if (o.contraria && p.respira && st.istr === 'arresto') { return [C.respira_contraria, 0, 0, 100, 'respira']; }
      if (o.contraria) { return [C.clin_contraria, 1, 0, 30, 'tempo']; }
      return [C.clin, 0.5, 0, 6, 'tempo'];
    }
    if (k === 'prima_mossa') { return [o.eff, 1, 0, 40, p.istr]; }
    if (k === 'arresto') { return [o.eff, 0, 0, 100, 'arresto']; }
    if (k === 'chiusura') { return [C.chiusura, 0, 0, 20, st.vita ? st.istr : 'linea']; }
    return [C.persone, 0.5, 0, 6, 'tempo'];
  }

  function registraErrore(p, scelta, giusta, cons) {
    st.errori.push({ chiave: p.chiave, domanda: p.op, scelta: scelta, giusta: giusta, perche: p.perche, f: p.f, istr: p.istr || st.istr,
      t: st.t, peso: cons[3], causa: cons[4], effetto: cons[0] });
  }

  function peggiora() {
    if (st.vita || st.livello >= 2) { return; }
    st.livello++;
    sistema(L.peggiora);
    marca('La persona sta peggio', 5);
    if (st.livello === 2 && PASSA_ARRESTO[st.istrIniziale] && !st.arresto) {
      /* regola di gioco: se perde conoscenza si passa al caso dell'arresto (parere del medico) */
      st.arresto = true; st.vita = true; st.istr = 'arresto'; st.poss = 100; st.ritmo = V0;
      sistema(L.peggiora_arresto);
      marca('La persona non respira normalmente', 8);
      st.passi.splice(st.i + 1, 0, passoArresto());
    }
    aggiornaHud();
  }

  function controllaPartenza() {
    if (st.partenza === null && st.risposto.luogo && st.risposto.cosa) {
      st.partenza = st.t;
      sistema(L.soccorsi_partiti);
      marca('Soccorsi partiti', 7);
      aggiornaHud();
    }
  }

  function iniziaAiuto(p) {
    if (VITA[p.istr] && !st.respiraErrata && st.vita && st.ritmo === V0) {
      st.ritmo = V1; st.pavimento = Math.min(st.poss, PAVIMENTO);
      marca(p.istr === 'arresto' ? 'Rianimazione iniziata' : 'Aiuto giusto iniziato', 8);
    }
  }

  function prossimo() { st.i++; vaiPasso(); }

  function scegli(p, o, b) {
    if (b.disabled || st.finita) { return; }
    riga('tu', 'Tu', o.t);
    if (o.ok) {
      beep(880, 0.15);
      if (p.sbagliate === 0) { st.bene[p.chiave] = true; }
      pulisciScelte();
      if (st.modo === AIUTO) { nota('ok', 'Giusto.', p.perche + fonteBreve(p.f)); }
      if (p.nota) { var nn = document.createElement('div'); nn.className = 'sep'; nn.textContent = p.nota; el.log.appendChild(nn); }
      if (p.chiave === 'trasferimento') { marca('Passaggio alla centrale sanitaria', 6); }
      if (p.chiave === 'san_luogo' && st.luogoErrato && !st.luogoConfermato) { st.luogoConfermato = true; st.ritardoSoccorsi -= 2; }
      if (p.chiave === 'prima_mossa' || p.chiave === 'arresto') { iniziaAiuto(p); }
      st.risposto[p.chiave] = true;
      avanza(PASSO_MIN);
      controllaPartenza();
      return prossimo();
    }
    beep(220, 0.25, 'square');
    p.sbagliate++;
    var giusta = p.opzioni.filter(function (x) { return x.ok; })[0];
    var cons = conseguenza(p, o);
    if (p.sbagliate === 1) { registraErrore(p, o.t, giusta ? giusta.t : '', cons); }
    if (st.modo === AIUTO) {
      /* «Con aiuto»: il passo si ripropone subito, con il perché */
      b.disabled = true;
      b.classList.add('sbagliata');
      nota('no', 'Così non aiuta.', cons[0] + ' ' + L.aiuto_titolo + ' ' + p.perche + fonteBreve(p.f));
      riga('op', nomeOp(p), pick(D.OPERATORE.ripeti));
      avanza(PASSO_MIN);
      var prox = el.scelte.querySelector('button:not([disabled])');
      if (prox) { prox.focus({ preventScroll: true }); }
      scorri(el.scelte);
      return;
    }
    /* «Libera»: nessun verdetto, la chiamata va avanti e la scena mostra la conseguenza */
    pulisciScelte();
    sistema(cons[0]);
    if (p.chiave === 'trasferimento') { marca('Passaggio alla centrale sanitaria', 6); }
    if (p.chiave === 'luogo') { st.luogoErrato = true; }
    st.ritardoSoccorsi += cons[2];
    if (cons[4] === 'respira') {
      /* le istruzioni diventano quelle di un altro quadro: nessuna compressione */
      st.respiraErrata = true;
      for (var j = st.i + 1; j < st.passi.length; j++) {
        if (st.passi[j].chiave === 'prima_mossa') { st.passi[j] = passoPrimaMossa('plsicurezza'); }
        else if (st.passi[j].chiave === 'ordine') { st.passi[j] = passoOrdine('plsicurezza'); }
      }
    }
    if (p.chiave === 'chiusura' && st.vita && st.ritmo === V1) { st.ritmo = VP; }
    if (!st.vita && (p.chiave === 'prima_mossa' || (p.chiave === 'clin' && o.contraria))) { peggiora(); }
    st.risposto[p.chiave] = true;
    avanza(PASSO_MIN + cons[1]);
    controllaPartenza();
    prossimo();
  }

  /* ---------- Passo a ordine: tocca i passi nell'ordine giusto ---------- */
  function mostraOrdine(p) {
    pulisciScelte();
    el.scelte.setAttribute('aria-label', 'Tocca i passi nell\'ordine in cui li fai.');
    var scelti = [];
    var mescolati = mischia(p.passi.map(function (t, k) { return { t: t, k: k }; }));
    if (mescolati.every(function (x, j) { return x.k === j; })) { mescolati.reverse(); }

    var wrap = document.createElement('div');
    wrap.className = 'ordine';
    var h1 = document.createElement('p'); h1.className = 'ordine-tit'; h1.textContent = 'Passi da fare';
    var disp = document.createElement('div'); disp.className = 'opzioni';
    var h2 = document.createElement('p'); h2.className = 'ordine-tit'; h2.textContent = 'La tua sequenza';
    var seq = document.createElement('ol'); seq.className = 'sequenza'; seq.setAttribute('aria-live', 'polite');
    var vuoto = document.createElement('li'); vuoto.className = 'vuoto'; vuoto.textContent = 'Ancora nessun passo scelto.';
    seq.appendChild(vuoto);
    var az = document.createElement('div'); az.className = 'azioni';
    var undo = document.createElement('button'); undo.type = 'button'; undo.className = 'btn secondario'; undo.textContent = 'Togli l\'ultimo'; undo.disabled = true;
    var ok = document.createElement('button'); ok.type = 'button'; ok.className = 'btn primario'; ok.textContent = 'Conferma l\'ordine'; ok.disabled = true;

    function ridisegna() {
      seq.innerHTML = '';
      if (!scelti.length) { seq.appendChild(vuoto); }
      scelti.forEach(function (x) {
        var li = document.createElement('li'); li.textContent = x.t; seq.appendChild(li);
      });
      undo.disabled = scelti.length === 0;
      ok.disabled = scelti.length !== p.passi.length;
    }
    mescolati.forEach(function (x, j) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'opz';
      var n = document.createElement('span'); n.className = 'num'; n.setAttribute('aria-hidden', 'true'); n.textContent = String(j + 1);
      var t = document.createElement('span'); t.className = 'txt'; t.textContent = x.t;
      b.appendChild(n); b.appendChild(t);
      b.addEventListener('click', function () {
        if (b.disabled) { return; }
        b.disabled = true; x.btn = b; scelti.push(x); ridisegna();
        var prossimoB = disp.querySelector('button:not([disabled])');
        (prossimoB || ok).focus({ preventScroll: true });
      });
      x.btn = b;
      disp.appendChild(b);
    });
    undo.addEventListener('click', function () {
      var x = scelti.pop();
      if (x) { x.btn.disabled = false; }
      ridisegna();
      if (x) { x.btn.focus({ preventScroll: true }); }
    });
    ok.addEventListener('click', function () {
      if (st.finita) { return; }
      var giuste = 0;
      scelti.forEach(function (x, j) { if (x.k === j) { giuste++; } });
      var tutto = giuste === p.passi.length;
      riga('tu', 'Tu', scelti.map(function (x, j) { return (j + 1) + '. ' + x.t; }).join(' '));
      pulisciScelte();
      if (tutto) {
        beep(880, 0.15);
        if (p.sbagliate === 0) { st.bene.ordine = true; }
        if (st.modo === AIUTO) { nota('ok', 'Giusto.', 'Ordine giusto. ' + p.perche + fonteBreve(p.f)); }
        iniziaAiuto(p);
        avanza(ORDINE_MIN);
        return prossimo();
      }
      beep(220, 0.25, 'square');
      p.sbagliate = (p.sbagliate || 0) + 1;
      var cons = [L.conseguenze.ordine, 0, 0, 25, VITA[p.istr] && !st.respiraErrata ? p.istr : 'tempo'];
      if (p.sbagliate === 1) {
        /* si riporta solo il primo passo fuori posto, non l'intera sequenza */
        var j0 = 0; while (j0 < scelti.length && scelti[j0].k === j0) { j0++; }
        registraErrore(p, 'Passo ' + (j0 + 1) + ': ' + inBreve(scelti[j0].t), 'Passo ' + (j0 + 1) + ': ' + inBreve(p.passi[j0]), cons);
      }
      if (st.modo === AIUTO) {
        nota('no', 'Da rivedere.', 'Passi in ordine giusto: ' + giuste + ' su ' + p.passi.length + '. L\'ordine corretto: ' +
          p.passi.map(function (t, j) { return (j + 1) + '. ' + t; }).join(' ') + ' ' + p.perche + fonteBreve(p.f) + ' Riprova.');
        avanza(PASSO_MIN);
        return mostraOrdine(p);
      }
      sistema(cons[0]);
      /* aiuto fatto in disordine: conta «in parte» (regola di gioco) */
      if (VITA[p.istr] && !st.respiraErrata && st.vita) { st.ritmo = VP; }
      if (!st.vita) { peggiora(); }
      avanza(ORDINE_MIN);
      prossimo();
    });
    az.appendChild(undo); az.appendChild(ok);
    wrap.appendChild(h1); wrap.appendChild(disp); wrap.appendChild(h2); wrap.appendChild(seq); wrap.appendChild(az);
    el.scelte.appendChild(wrap);
    var primo = disp.querySelector('button');
    if (primo) { primo.focus({ preventScroll: true }); }
  }

  /* ---------- Fine della chiamata ---------- */
  function fineChiamata(arrivatiPrima) {
    if (!arrivatiPrima) { riga('op', 'Operatore sanitario', D.OPERATORE.fine); }
    pulisciScelte();
    el.avanza.textContent = 'Chiamata conclusa';
    $('barra-riemp').style.width = '100%';
    /* il tempo della scena arriva all'arrivo dei soccorsi */
    var arr = arrivo();
    if (arr === Infinity) { arr = st.t + st.arrivoBase; st.partenza = st.t; }
    var resto = Math.max(0, arr - st.t);
    if (st.vita && st.modo === LIBERA && st.poss - st.ritmo * resto <= 0) {
      avanza(st.poss / st.ritmo);
      return sconfitta();
    }
    avanza(resto);
    st.finita = true;
    if (!st.vita && st.ritardoSoccorsi >= 4) { peggiora(); }
    sistema(L.soccorsi_arrivati);
    marca('Soccorsi arrivati', 9);
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'btn primario'; b.textContent = 'Vedi il risultato';
    b.addEventListener('click', mostraRisultato);
    el.scelte.setAttribute('aria-label', 'Fine della chiamata');
    el.scelte.appendChild(b);
    b.focus({ preventScroll: true });
    scorri(b);
  }

  /* Sconfitta: la scena si ferma con i colori attenuati (mai bianco e nero), poi un pannello neutro. La persona non si vede. */
  function sconfitta() {
    st.finita = true;
    st.sconfitta = { t: st.t };
    marca('Fine della simulazione', 9);
    pulisciScelte();
    el.game.classList.add('ferma');
    el.avanza.textContent = 'Simulazione ferma';
    var d = document.createElement('div');
    d.className = 'pannello-neutro';
    var p = document.createElement('p'); p.textContent = L.sconfitta;
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'btn primario'; b.textContent = 'Vedi che cosa è successo';
    b.addEventListener('click', mostraRisultato);
    d.appendChild(p); d.appendChild(b);
    el.scelte.setAttribute('aria-label', 'Fine della simulazione');
    el.scelte.appendChild(d);
    annuncia(L.sconfitta);
    b.focus({ preventScroll: true });
    scorri(d);
  }

  /* ---------- Schermata di fine ---------- */
  function ricordaPer(e) {
    var istr = D.ISTRUZIONI[e.istr || st.istr];
    if (e.chiave === 'prima_mossa' || e.chiave === 'ordine' || e.chiave === 'arresto') { return istr.passi[e.istr === 'arresto' ? 1 : 0]; }
    if (e.chiave === 'luogo' || e.chiave === 'san_luogo') { return st.s.ignoto ? L.ricorda.luogo_ignoto : L.ricorda.luogo; }
    if (e.chiave === 'pericoli') { return L.ricorda.pericoli; }
    if (e.chiave === 'cosa' || e.chiave === 'persone') { return L.ricorda[e.chiave]; }
    if (e.chiave === 'trasferimento' || e.chiave === 'evento') { return L.ricorda.riattacco; }
    if (e.chiave === 'chiusura' || e.chiave === 'numero') { return L.ricorda.linea; }
    return L.ricorda.domande;
  }
  /* luogo in breve per il momento decisivo: senza Comune e senza scala o piano (l'indirizzo intero è nella riga «Scenario») */
  function luogoFine() { var s = st.s; return s.ignoto ? 'zona sconosciuta' : riempi(s.luogo.breve, s.vars).replace(/^Ariccia, /, '').split(',')[0]; }
  function blocco(cont, titolo, testo) {
    if (titolo) { var h = document.createElement('h3'); h.textContent = titolo; cont.appendChild(h); }
    var p = document.createElement('p'); p.textContent = testo; cont.appendChild(p); return p;
  }
  function lista(id, voci, vuota) {
    var ul = $(id); ul.innerHTML = '';
    if (!voci.length) { voci = [vuota]; }
    voci.forEach(function (v) { var li = document.createElement('li'); li.textContent = v; ul.appendChild(li); });
  }

  function effettoBreve(e) {
    var E = L.effetto_breve;
    if (e.chiave === 'chiusura' || e.causa === 'linea') { return E.linea; }
    return E[e.causa] || (VITA[e.causa] || D.ISTRUZIONI[e.causa] ? E.aiuto : E.tempo);
  }
  function mostraRisultato() {
    var s = st.s;
    var ordinati = st.errori.slice().sort(function (a, b) { return b.peso - a.peso || a.t - b.t; });
    var dec = ordinati[0] || null;
    var cont = $('fine-blocco');
    cont.innerHTML = '';
    cont.className = 'fine-blocco' + (st.sconfitta ? ' neutro' : '');
    $('titolo-end').textContent = st.sconfitta ? 'Fine della simulazione' : 'Chiamata conclusa';

    /* 1. Esito */
    var es, dopoEsito = null, chiusuraSubito = false;
    var frasiMedico = st.istrIniziale === 'arresto' || st.arresto ? L.chiusura_arresto : L.chiusura_altri;
    if (st.sconfitta) {
      es = blocco(cont, null, L.sconfitta);
      /* che cosa avrebbe aiutato di più: con un errore lo dice il momento decisivo, qui solo se non ce n'è */
      if (!dec) { blocco(cont, null, L.causa_pre + (L.causa[st.istr] || L.causa.tempo) + '.'); }
    } else if (st.vita) {
      if (st.errori.length) { es = blocco(cont, null, riempi(L.vita_errori, { t: mmss(st.t), l: L.livelli_vita[livello()] })); }
      else {
        es = blocco(cont, null, riempi(L.vita_ok, { t: mmss(st.t) }));
        /* nessun errore: niente livello, solo l'aiuto giusto e le frasi del medico sull'esito non garantito */
        dopoEsito = blocco(cont, null, L.vita_perfetta);
        chiusuraSubito = true;
      }
    } else {
      es = blocco(cont, null, riempi(st.livello ? L.altro_peggio : (st.errori.length ? L.altro_errori : L.altro_ok), { t: mmss(st.t) }));
    }
    es.className = 'fine-esito';
    /* subito sotto l'esito, in corpo normale: non è colpa di nessuno (fuori dal conteggio delle 60-80 parole) */
    var sos = document.createElement('p'); sos.className = 'fine-sostegno'; sos.textContent = L.sostegno; (dopoEsito || es).insertAdjacentElement('afterend', sos);
    /* in piccolo, vicino ai minuti e alle possibilità: sono regole di gioco, non dati clinici (fuori dal conteggio) */
    var reg = document.createElement('p'); reg.className = 'fine-regole'; reg.textContent = L.regole_gioco; sos.insertAdjacentElement('afterend', reg);
    /* subito sotto l'esito senza errori, le frasi del medico: l'esito vero non è mai garantito */
    var med = $('fine-medico'); med.innerHTML = ''; med.hidden = !chiusuraSubito;
    if (chiusuraSubito) { frasiMedico.forEach(function (t) { blocco(med, null, t); }); }

    /* 2-5. Momento decisivo, che cosa fare di diverso, perché, da ricordare */
    if (dec) {
      /* se la regola da ricordare è proprio la risposta giusta, la si scrive una volta sola, per ultima */
      var ric = ricordaPer(dec), g0 = dec.giusta.replace(/^Passo \d+: /, ''), doppia = g0 === ric || g0 === inBreve(ric);
      var conta = function (t) { return t.trim().split(/\s+/).length; };
      /* una citazione troppo lunga si accorcia alle prime parole, con i puntini */
      var taglia = function (t, n) { var w = t.split(' '); return w.length > n ? w.slice(0, n).join(' ').replace(/[,;:.]$/, '') + '…' : t; };
      var prima = Array.prototype.map.call(cont.querySelectorAll('p:not(.fine-sostegno):not(.fine-regole)'), function (q) { return q.textContent; }).join(' ') + ' ';
      var perche1 = primaFrase(dec.perche) + fonteBreve(dec.f);
      var lf = luogoFine(), lb = lf.split(' in ')[0];
      var varianti = [[dec.scelta, dec.giusta, lf], [taglia(dec.scelta, 10), dec.giusta, lf], [taglia(dec.scelta, 10), taglia(dec.giusta, 14), lf],
        [taglia(dec.scelta, 10), taglia(dec.giusta, 14), lb], [taglia(dec.scelta, 8), taglia(dec.giusta, 10), lb]];
      var pesato = st.sconfitta ? L.causa_pre + (L.causa[dec.causa] || L.causa.tempo) + '.' : '';
      var md, resto, gia, eff = null;
      var prepara = function (v) {
        md = 'Minuto ' + mmss(dec.t) + ', ' + v[2] + '. Risposta: «' + v[0] + '»';
        resto = [doppia ? '' : '«' + v[1] + '»', perche1, ric];
        gia = prima + resto.join(' ') + ' ';
      };
      /* blocco principale in 60-80 parole: prima si tiene l'effetto (nella sconfitta, che cosa avrebbe aiutato di più), poi si accorciano le citazioni */
      [dec.effetto + (pesato ? ' ' + pesato : ''), pesato || effettoBreve(dec), effettoBreve(dec), ''].some(function (c) {
        return varianti.some(function (v) { prepara(v); if (conta(gia + md + ' ' + c) <= 80) { eff = c; return true; } return false; });
      });
      if (eff === null) { eff = ''; }
      /* sotto le 60 parole, il perché prende anche le frasi seguenti, una alla volta */
      var pfE = primaFrase(dec.perche), altra;
      while (conta(gia + md + ' ' + eff) < 60 && (altra = primaFrase(dec.perche.slice(pfE.length).trim()))) { pfE += ' ' + altra; gia += altra + ' '; }
      resto[1] = pfE + fonteBreve(dec.f);
      blocco(cont, 'Il momento decisivo', md + (eff ? ' ' + eff : ''));
      if (!doppia) { blocco(cont, 'Che cosa fare di diverso', resto[0]); }
      blocco(cont, 'Perché', resto[1]);
      blocco(cont, doppia ? 'Che cosa fare, da ricordare' : 'Da ricordare', ric);
    } else {
      var istr = D.ISTRUZIONI[st.istr], ricP = ricordaPer({ chiave: 'prima_mossa', istr: st.istr });
      blocco(cont, 'Il momento decisivo', L.nessun_errore);
      /* sotto le 60 parole, il perché prende anche le frasi seguenti, una alla volta */
      var base = Array.prototype.map.call(cont.querySelectorAll('p:not(.fine-sostegno):not(.fine-regole)'), function (q) { return q.textContent; }).join(' ') + ' ' + ricP + ' ';
      var pf = primaFrase(istr.perche), seconda;
      while ((base + pf + fonteBreve(istr.f)).trim().split(/\s+/).length < 60 && (seconda = primaFrase(istr.perche.slice(pf.length).trim()))) { pf += ' ' + seconda; }
      blocco(cont, 'Perché', pf + fonteBreve(istr.f));
      blocco(cont, 'Da ricordare', ricP);
    }
    $('scenario-fatto').textContent = s.caso.titolo + ' · ' + (s.ignoto ? 'zona che non conoscevi' : riempi(s.luogo.breve, s.vars)) +
      ' · modalità ' + (st.modo === AIUTO ? 'Con aiuto' : 'Libera');

    /* sezioni da aprire */
    lista('fine-altri', ordinati.slice(1, 4).map(function (e) {
      return 'Minuto ' + mmss(e.t) + '. Risposta data: «' + e.scelta + '» Meglio: «' + e.giusta + '» ' + primaFrase(e.perche) + fonteBreve(e.f);
    }), 'Nessun altro errore.');
    var bene = ['prima_mossa', 'luogo', 'trasferimento', 'ordine', 'cosa', 'chiusura', 'pericoli', 'numero']
      .filter(function (k) { return st.bene[k]; }).slice(0, 3).map(function (k) { return L.bene[k]; });
    lista('fine-bene', bene, 'La prossima volta andrà meglio: si impara anche così.');
    var diario = $('fine-diario'); diario.innerHTML = '';
    st.diario.forEach(function (d) { var li = document.createElement('li'); li.textContent = mmss(d.t) + ' · ' + d.chi + ': ' + d.testo; diario.appendChild(li); });
    var marc = st.marcatori.slice();
    var testa = dec ? [{ t: dec.t, testo: 'Il momento decisivo', prio: 7 }] : [];
    marc = marc.concat(testa).sort(function (a, b) { return b.prio - a.prio; }).slice(0, 6).sort(function (a, b) { return a.t - b.t; });
    var linea = $('fine-linea'); linea.innerHTML = '';
    marc.forEach(function (m) {
      var li = document.createElement('li');
      var tt = document.createElement('strong'); tt.textContent = mmss(m.t);
      li.appendChild(tt); li.appendChild(document.createTextNode(' ' + m.testo));
      linea.appendChild(li);
    });

    /* chiusura comune, in vittoria e in sconfitta */
    var ch = $('fine-chiusura'); ch.innerHTML = '';
    if (!chiusuraSubito) { frasiMedico.forEach(function (t) { blocco(ch, null, t); }); }

    /* attestato di partecipazione, uguale per ogni esito */
    var oggi = new Date();
    $('att-data').textContent = due(oggi.getDate()) + '/' + due(oggi.getMonth() + 1) + '/' + oggi.getFullYear();
    $('att-caso').textContent = 'Caso: ' + s.caso.titolo + '. Modalità: ' + (st.modo === AIUTO ? 'Con aiuto' : 'Libera') + '.';
    mostra('end');
  }

  /* ---------- Pausa e aiuto ---------- */
  function apri(id) {
    var d = $(id);
    if (d.open) { return; }
    if (typeof d.showModal === 'function') { d.showModal(); } else { d.setAttribute('open', ''); }
    var b = d.querySelector('button');
    if (b) { b.focus(); }
  }
  function chiudi(id) {
    var d = $(id);
    if (!d) { return; }
    if (typeof d.close === 'function' && d.open) { d.close(); } else { d.removeAttribute('open'); }
  }
  function dialogoAperto() { return $('pausa').open || $('aiuto').open; }

  /* ---------- Tastiera: 1-4 scelgono la risposta, Esc mette in pausa ---------- */
  document.addEventListener('keydown', function (e) {
    if (el.game.hidden || e.ctrlKey || e.metaKey || e.altKey) { return; }
    if (e.key === 'Escape' || e.key === 'Esc') {
      if (!dialogoAperto()) { e.preventDefault(); apri('pausa'); }
      return;
    }
    if (dialogoAperto()) { return; }
    var n = parseInt(e.key, 10);
    if (isNaN(n) || n < 1 || n > 4) { return; }
    var bottoni = el.scelte.querySelectorAll('.opz');
    var b = bottoni[n - 1];
    if (b && !b.disabled) { e.preventDefault(); b.click(); }
  });

  /* ---------- Collegamenti ---------- */
  $('btn-inizia').addEventListener('click', function () { inizia(modoScelto(), null); });
  $('btn-nuovo').addEventListener('click', function () { inizia(ultima ? ultima.modo : modoScelto(), null); });
  $('btn-stesso').addEventListener('click', function () { inizia(ultima.modo, ultima.s); });
  $('btn-aiuto-fine').addEventListener('click', function () { inizia(AIUTO, ultima.s); });
  $('btn-pausa').addEventListener('click', function () { apri('pausa'); });
  $('btn-aiuto').addEventListener('click', function () { apri('aiuto'); });
  $('btn-riprendi').addEventListener('click', function () { chiudi('pausa'); });
  $('btn-chiudi-aiuto').addEventListener('click', function () { chiudi('aiuto'); });
  $('btn-esci').addEventListener('click', function () { chiudi('pausa'); mostra('intro'); });
  $('btn-esci-barra').addEventListener('click', function () { mostra('intro'); });
  $('btn-stampa').addEventListener('click', function () { window.print(); });
  Array.prototype.forEach.call(document.querySelectorAll('input[name="modo-g"]'), function (r) {
    r.addEventListener('change', function () { if (r.checked) { impostaModo(r.value); } });
  });
  el.suoniBtn.addEventListener('click', commutaSuoni);
  el.suoniGioco.addEventListener('click', commutaSuoni);
  aggiornaSuoni();

  /* Aiuto per i test automatici: attivo solo con ?seme=N */
  if (SEME.fisso) {
    window.__chiamata112 = {
      scenario: function () { return st ? st.s.firma : null; },
      passi: function () { return st ? st.passi.length : 0; },
      giusta: function () {
        var p = st && st.passi[st.i];
        if (!p || p.tipo !== 'scelta') { return null; }
        return p.opzioni.filter(function (o) { return o.ok; })[0].t;
      },
      sbagliata: function () {
        var p = st && st.passi[st.i];
        if (!p || p.tipo !== 'scelta') { return null; }
        return p.opzioni.filter(function (o) { return !o.ok; })[0].t;
      },
      ordine: function () {
        var p = st && st.passi[st.i];
        return p && p.tipo === 'ordine' ? p.passi.slice() : null;
      },
      opzioni: function () {
        var p = st && st.passi[st.i];
        if (!p || p.tipo !== 'scelta') { return null; }
        return p.opzioni.map(function (o) { return { t: o.t, ok: o.ok, grave: erroreGrave(p, o) }; });
      },
      stato: function () { return st ? { modo: st.modo, t: st.t, poss: st.poss, vita: st.vita, livello: st.livello, sconfitta: !!st.sconfitta, finita: st.finita, istr: st.istr } : null; },
      nuoviScenari: function (n) {
        var out = [];
        for (var i = 0; i < n; i++) { out.push(costruisci().firma); }
        return out;
      }
    };
  }
})();
