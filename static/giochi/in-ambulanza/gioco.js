/* In ambulanza: motore del gioco.
   Niente librerie, niente script inline, nessun invio di dati. JavaScript entro ECMAScript 2018.
   I dati (dotazioni, servizi, luoghi, regole) stanno in dati.js. */
(function () {
  'use strict';
  var ATTIVAZIONE_URGENTE = false;

  var D = window.DATI;
  var CHIAVE = 'inambulanza.storico.v1';
  var CHIAVE_N = 'inambulanza.turni.v1';
  var CONSUMO = 0.45;   /* % di carburante al minuto di guida */
  var S = null;         /* stato della partita */
  var ADJ = null;       /* grafo delle strade */
  var seedProve = null; /* ?seme=N, solo per i test */
  var MODO = 'aiuto';   /* 'libera' (si può sbagliare, conseguenze e fine anticipata) o 'aiuto' (nessuna sconfitta, il perché subito) */
  var SOSTEGNO = 'Non è colpa di nessuno: è una simulazione, serve a imparare. Nella realtà chi soccorre fa del suo meglio. Se ti ha colpito, fai una pausa o parlane con un adulto di cui ti fidi.';
  var RISCHIO_GUASTO = { barella: 'A1', cinture: 'A1', dae: 'A5' }; /* guasti con «Parti lo stesso» e la loro conseguenza */

  /* ---------- utilità ---------- */
  function $(id) { return document.getElementById(id); }

  function h(tag, attrs, kids) {
    var e = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v === null || v === undefined || v === false) { return; }
        if (k === 'cl') { e.className = v; }
        else if (k === 'tx') { e.textContent = v; }
        else { e.setAttribute(k, v === true ? '' : v); }
      });
    }
    (kids || []).forEach(function (c) {
      if (c === null || c === undefined) { return; }
      e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return e;
  }
  function svuota(e) { while (e.firstChild) { e.removeChild(e.firstChild); } }
  function clic(e, fn) { e.addEventListener('click', fn); return e; }
  function btn(testo, cl, fn) {
    var b = h('button', { type: 'button', cl: 'btn ' + (cl || ''), tx: testo });
    return clic(b, fn);
  }
  function fuoco(e) { if (e && e.focus) { try { e.focus(); } catch (x) { /* niente */ } } }

  function creaRng(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function rint(r, a, b) { return a + Math.floor(r() * (b - a + 1)); }
  function scegli(r, arr) { return arr[Math.floor(r() * arr.length)]; }
  function mescola(r, arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(r() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function pesata(r, arr) {
    var tot = 0;
    arr.forEach(function (x) { tot += x.peso; });
    var n = r() * tot;
    for (var i = 0; i < arr.length; i++) {
      n -= arr[i].peso;
      if (n < 0) { return arr[i]; }
    }
    return arr[arr.length - 1];
  }
  function fmt(m) {
    m = Math.round(m);
    var hh = Math.floor(m / 60) % 24;
    var mm = m % 60;
    return (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm;
  }
  function annuncia(t) {
    var a = $('annunci');
    a.textContent = '';
    window.setTimeout(function () { a.textContent = t; }, 30);
  }
  function nome(id) { return id === 'sede' ? 'la sede' : D.LUOGHI[id].nome; }
  /* «in sede», «ad Albano Laziale», «a Nemi», «all'Ospedale dei Castelli» */
  function aNome(id) {
    if (id === 'sede') return 'in sede';
    var n = D.LUOGHI[id].nome;
    if (D.LUOGHI[id].tipo === 'ospedale') return 'all\'' + n;
    return (/^[AEIOU]/.test(n) ? 'ad ' : 'a ') + n;
  }
  /* il posto preciso di una tappa, per quando partenza e arrivo sono nello stesso luogo della mappa */
  function postoPreciso(q, leg) {
    if (q.tipo === 'evento') { return 'il luogo dell\'evento'; }
    if (q.tipo === 'attivazione') { return 'il luogo dell\'intervento'; }
    var desc = leg.fase === 'ritiro' ? q.daDesc : q.aDesc;
    if (/^casa/.test(desc || '')) { return 'la casa della persona'; }
    if (/^struttura/.test(desc || '')) { return 'la struttura sanitaria'; }
    return leg.fase === 'ritiro' ? 'il reparto dove si trova la persona' : 'il reparto di destinazione';
  }
  function nomeBreve(id) { return D.LUOGHI[id].breve; }
  /* «dalla sede», «da Genzano di Roma», «dall'Ospedale dei Castelli»; «alla sede», «a Nemi», «all'Ospedale…» */
  function prep(id, base) {
    if (id === 'sede') return base + 'lla sede';
    return (D.LUOGHI[id].tipo === 'ospedale' ? base + 'll\'' : base + ' ') + D.LUOGHI[id].nome;
  }
  /* «Sei in sede», «Sei a Genzano di Roma», «Sei all'Ospedale dei Castelli» */
  function dovesei(id) {
    if (id === 'sede') return 'in sede';
    return (D.LUOGHI[id].tipo === 'ospedale' ? 'all\'' : 'a ') + D.LUOGHI[id].nome;
  }
  function contiene(arr, x) { return arr.indexOf(x) >= 0; }
  function interseca(a, b) { return a.some(function (x) { return contiene(b, x); }); }

  /* ---------- storico degli ultimi turni (solo nel dispositivo) ---------- */
  function leggiStorico() {
    try {
      var v = JSON.parse(window.localStorage.getItem(CHIAVE) || '[]');
      return Array.isArray(v) ? v : [];
    } catch (e) { return []; }
  }
  function salvaStorico(l) {
    try { window.localStorage.setItem(CHIAVE, JSON.stringify(l.slice(-12))); } catch (e) { /* niente */ }
  }
  function leggiN() {
    try { return parseInt(window.localStorage.getItem(CHIAVE_N) || '0', 10) || 0; } catch (e) { return 0; }
  }
  function salvaN(n) {
    try { window.localStorage.setItem(CHIAVE_N, String(n)); } catch (e) { /* niente */ }
  }
  function somiglianza(a, b) {
    var inter = 0;
    a.forEach(function (x) { if (contiene(b, x)) { inter++; } });
    var uni = a.length + b.length - inter;
    return uni ? inter / uni : 0;
  }

  /* ---------- generazione del turno ---------- */
  function descLuogo(node, ruolo) {
    var L = D.LUOGHI[node];
    if (ruolo === 'casa') { return 'casa (' + L.comune + ')'; }
    if (ruolo === 'struttura') { return 'struttura sanitaria (' + L.comune + ')'; }
    return L.nome;
  }

  function generaTurno(seed) {
    var r = creaRng(seed);
    var t = { seme: seed };
    t.meteo = pesata(r, D.METEO);

    /* traffico */
    t.traffico = {};
    t.trafficoDesc = [];
    mescola(r, D.COMUNI).slice(0, rint(r, 1, 3)).forEach(function (c) {
      var tp = scegli(r, D.TRAFFICO);
      t.traffico[c] = tp.molt;
      t.trafficoDesc.push({ luogo: c, testo: tp.testo.replace('{L}', D.LUOGHI[c].nome) });
    });

    /* guasti dell'ambulanza: da 4 a 6, almeno 2 gravi */
    var idx = [];
    for (var prova = 0; prova < 30; prova++) {
      idx = mescola(r, D.DOTAZIONI.map(function (d, i) { return i; })).slice(0, rint(r, 4, 6));
      var gravi = idx.filter(function (i) {
        return D.DOTAZIONI[i].problemi.some(function (p) { return p.grave; });
      }).length;
      if (gravi >= 2) { break; }
    }
    t.guasti = {};
    t.firma = [];
    idx.forEach(function (i) {
      var d = D.DOTAZIONI[i];
      var pi = Math.floor(r() * d.problemi.length);
      t.guasti[d.id] = d.problemi[pi];
      t.firma.push('g:' + d.id + ':' + pi);
    });
    t.carb = t.guasti.carburante ? rint(r, 10, 18) : rint(r, 45, 95);
    t.sporco = scegli(r, D.SPORCO);

    /* richieste di servizio */
    t.richieste = generaRichieste(r);
    t.richieste.forEach(function (q) {
      t.firma.push('s:' + q.tipo + ':' + (q.da || '') + '>' + q.a);
    });

    /* attivazione urgente della centrale: tolta il 16/12/2026. Il sito non dice che la Misericordia faccia
       servizi di emergenza per il 118, quindi il gioco non mostra l'uso di sirena e lampeggianti (art. 177 CdS).
       Il codice resta pronto se un giorno la convenzione lo confermerà. */
    t.att = null;
    if (ATTIVAZIONE_URGENTE && r() < 0.7) {
      t.att = {
        arriva: rint(r, 9 * 60, 11 * 60 + 30),
        luogo: scegli(r, D.COMUNI),
        durata: rint(r, 35, 60),
        stato: null, vis: null, entro: null
      };
      t.firma.push('a:' + t.att.luogo);
    }
    t.firma.push('m:' + t.meteo.id);
    Object.keys(t.traffico).forEach(function (c) { t.firma.push('t:' + c); });
    return t;
  }

  function generaRichieste(r) {
    var pesi = [
      { id: 'dimissione', peso: 3 }, { id: 'dialisi', peso: 2 }, { id: 'visita', peso: 2 },
      { id: 'trasferimento', peso: 1 }, { id: 'evento', peso: 1 }
    ];
    var n = rint(r, 6, 8);
    var lista = [];
    var eventi = 0;
    var iniziali = mescola(r, D.INIZIALI);
    var arrivi = [];
    for (var k = 0; k < n; k++) {
      arrivi.push(k < 3 ? D.TURNO.inizio + rint(r, 0, 10) : rint(r, 7 * 60 + 40, 10 * 60 + 40));
    }
    arrivi.sort(function (a, b) { return a - b; });

    for (var i = 0; i < n; i++) {
      var tp = pesata(r, pesi).id;
      if (tp === 'evento' && eventi >= 2) { tp = 'dimissione'; }
      if (tp === 'evento') { eventi++; }
      var q = { id: 'r' + i, tipo: tp, needs: [], arriva: arrivi[i], stato: null,
                iniz: iniziali[i], da: null, a: null, daDesc: '', aDesc: '', durata: 0 };
      if (tp === 'dimissione') {
        q.da = scegli(r, D.OSPEDALI); q.a = scegli(r, D.COMUNI);
        q.daDesc = descLuogo(q.da, 'osp'); q.aDesc = descLuogo(q.a, 'casa');
        q.needs = r() < 0.6 ? ['barella'] : ['sedia'];
        if (q.needs[0] === 'barella' && r() < 0.25) { q.needs.push('ossigeno'); }
      } else if (tp === 'trasferimento') {
        q.da = scegli(r, D.OSPEDALI);
        if (r() < 0.5) {
          var altri = D.OSPEDALI.filter(function (o) { return o !== q.da; });
          q.a = scegli(r, altri); q.aDesc = descLuogo(q.a, 'osp');
        } else {
          q.a = scegli(r, D.COMUNI); q.aDesc = descLuogo(q.a, 'struttura');
        }
        q.daDesc = descLuogo(q.da, 'osp');
        q.needs = ['barella'];
        if (r() < 0.3) { q.needs.push('ossigeno'); }
      } else if (tp === 'dialisi') {
        q.da = scegli(r, D.COMUNI);
        q.a = r() < 0.7 ? scegli(r, D.COMUNI.filter(function (c) { return c !== q.da; })) : q.da;
        q.daDesc = descLuogo(q.da, 'casa'); q.aDesc = descLuogo(q.a, 'struttura');
        if (r() < 0.4) { q.needs = ['sedia']; }
      } else if (tp === 'visita') {
        q.da = scegli(r, D.COMUNI); q.a = scegli(r, D.OSPEDALI);
        q.daDesc = descLuogo(q.da, 'casa'); q.aDesc = descLuogo(q.a, 'osp');
        var x = r();
        q.needs = x < 0.4 ? ['barella'] : (x < 0.7 ? ['sedia'] : []);
      } else {
        q.a = scegli(r, D.COMUNI);
        q.nomeEvento = scegli(r, D.EVENTI);
        q.aDesc = q.nomeEvento + ' a ' + D.LUOGHI[q.a].comune;
        q.needs = ['dae'];
        q.durata = rint(r, 70, 120);
      }
      /* orari: arrivo entro (e ritiro dalle) */
      if (i < 3) { q.entro = rint(r, 8 * 60 + 40, 10 * 60 + 40); }
      else { q.entro = Math.min(12 * 60 + 40, q.arriva + rint(r, 70, 150)); }
      if (q.entro - q.arriva < 55) { q.entro = q.arriva + 55; }
      if (tp === 'evento') { q.entro = Math.min(q.entro, D.TURNO.fine - q.durata - 15); if (q.arriva > q.entro - 40) { q.arriva = q.entro - 40; } }
      if (tp === 'dimissione' || tp === 'trasferimento') { q.dal = q.entro - rint(r, 50, 90); }
      else if (tp !== 'evento') { q.dal = q.entro - rint(r, 35, 60); }
      lista.push(q);
    }
    return lista;
  }

  function sceltaTurno(base) {
    var st = leggiStorico();
    var migliore = null;
    var migliorSim = 9;
    for (var i = 0; i < 40; i++) {
      var t = generaTurno((base + i * 7919) >>> 0);
      var sim = 0;
      st.forEach(function (f) { sim = Math.max(sim, somiglianza(t.firma, f)); });
      if (sim < migliorSim) { migliore = t; migliorSim = sim; }
      if (sim < 0.3) { break; }
    }
    migliore.similitudine = migliorSim;
    return migliore;
  }

  /* ---------- strade, tempi ---------- */
  function costruisciGrafo() {
    ADJ = {};
    Object.keys(D.LUOGHI).forEach(function (k) { ADJ[k] = []; });
    D.STRADE.forEach(function (e) {
      var a = D.LUOGHI[e[0]], b = D.LUOGHI[e[1]];
      var dx = a.x - b.x, dy = (a.y - b.y) * 0.75;
      var m = Math.max(2, Math.sqrt(dx * dx + dy * dy) * 0.3);
      ADJ[e[0]].push({ a: e[1], m: m });
      ADJ[e[1]].push({ a: e[0], m: m });
    });
  }
  function moltNodo(n) {
    var c = (n === 'sede' || n === 'ocastelli') ? 'ariccia' : n;
    return S.t.traffico[c] || 1;
  }
  /* strat: 'rapido' (tempo con il traffico) o 'sicuro' (evita i comuni con traffico) */
  function percorso(da, a, strat) {
    if (da === a) { return { nodi: [da], min: 3, traff: false }; }
    var dist = {}, prec = {}, reale = {}, fatti = {};
    Object.keys(ADJ).forEach(function (k) { dist[k] = 1e9; });
    dist[da] = 0; reale[da] = 0;
    for (var it = 0; it < 30; it++) {
      var u = null;
      Object.keys(dist).forEach(function (k) { if (!fatti[k] && (u === null || dist[k] < dist[u])) { u = k; } });
      if (u === null || dist[u] >= 1e9) { break; }
      fatti[u] = true;
      ADJ[u].forEach(function (e) {
        var f = Math.max(moltNodo(u), moltNodo(e.a));
        var re = e.m * f * S.t.meteo.molt;
        var w = strat === 'sicuro' ? e.m * S.t.meteo.molt * (f > 1 ? f * 2.5 : 1) : re;
        if (dist[u] + w < dist[e.a]) { dist[e.a] = dist[u] + w; prec[e.a] = u; reale[e.a] = reale[u] + re; }
      });
    }
    var nodi = [a];
    var c = a;
    while (c !== da) { c = prec[c]; nodi.unshift(c); }
    var traff = nodi.some(function (n) { return moltNodo(n) > 1; });
    return { nodi: nodi, min: Math.max(3, Math.ceil(reale[a])), traff: traff };
  }
  function viaTesto(p) {
    var mid = p.nodi.slice(1, -1).map(nomeBreve);
    return mid.length ? 'via ' + mid.join(', ') : 'direttamente';
  }

  /* ---------- punteggi e schermo ---------- */
  function punto(asse, v, fb, testo) {
    S.punti[asse].push({ v: v, fb: fb || '', testo: testo || '' });
    aggHud();
  }
  function media(l) {
    if (!l.length) { return null; }
    var s = 0;
    l.forEach(function (x) { s += x.v; });
    return Math.round(s / l.length);
  }
  function aggHud() {
    if (!S) { return; }
    $('h-ora').textContent = fmt(S.clock);
    $('h-fine').textContent = 'fine turno ' + fmt(D.TURNO.fine);
    var f = Math.max(0, Math.min(100, Math.round(S.fuel)));
    var bar = $('h-carb');
    bar.style.width = f + '%';
    bar.className = f < 20 ? 'basso' : '';
    $('h-carbt').textContent = f + '%' + (f < 20 ? ' (basso)' : '');
    ['s', 'p', 'c'].forEach(function (a) {
      var m = media(S.punti[a]);
      $('h-' + a).textContent = m === null ? '–' : String(m);
      aggIndicatore(a, m);
    });
    aggScena();
  }

  /* ---------- presentazione: indicatori, scena, icone (solo grafica) ---------- */
  var HUD_PREC = {};
  function aggIndicatore(a, m) {
    var barra = $('hb-' + a);
    if (barra) {
      barra.style.width = (m === null ? 0 : m) + '%';
      barra.className = m === null ? '' : m >= 70 ? 'alto' : m >= 45 ? 'medio' : 'basso';
    }
    var prima = HUD_PREC[a];
    HUD_PREC[a] = m;
    if (prima === undefined || m === null || prima === m) { return; }
    var box = $('pt-' + a);
    if (!box) { return; }
    var d = prima === null ? null : m - prima;
    var f = h('span', { cl: 'delta' + (d !== null && d < 0 ? ' giu' : ''), 'aria-hidden': 'true',
      tx: d === null ? String(m) : (d > 0 ? '+' + d : '\u2212' + Math.abs(d)) });
    box.appendChild(f);
    window.setTimeout(function () { if (f.parentNode) { f.parentNode.removeChild(f); } }, 1300);
    box.className = 'punto';
    void box.offsetWidth;
    box.className = 'punto pulsa';
  }
  var SCENA_DI = { check: 'sede', igiene: 'sede', ripristino: 'sede', lista: 'parcheggio', dettaglio: 'parcheggio', blocco: 'parcheggio', viaggio: 'strada' };
  function aggScena() {
    var sc = $('scena');
    if (!sc || !S) { return; }
    var l = SCENA_DI[S.modo] || 'sede';
    if (sc.getAttribute('data-luogo') !== l) { sc.setAttribute('data-luogo', l); }
    posizionaFigure();
  }
  /* Figure nella stessa prospettiva dello sfondo dipinto (immagini 1280x714, misure in pixel dell'immagine):
     oriz = linea dell'orizzonte, occhio = altezza dell'occhio della scena in metri (dalla porta, 2,2 m, e dal tavolo, 0,76 m),
     piedi = punto d'appoggio a terra; l'altezza a schermo segue (piedi - oriz) / occhio, come nel dipinto. */
  var SFONDO = { w: 1280, h: 714 };
  var VISTE = {
    sede: { oriz: 380, occhio: 1.04, v1: [790, 548], v2: [960, 556] },
    parcheggio: { oriz: 330, occhio: 1.47, amb: [300, 494], v3piedi: 498 }
  };
  /* Misure dei disegni (unità del simbolo): persona alta 1,75 m = 110 unità, piedi a y 113,2 e x 30;
     furgone alto 2,6 m sul fianco = 54,6 unità, ruota posteriore a terra in (30, 80,6); mano sul portellone a x 64,4. */
  var FIG = { pU: 62.9, pPiedi: [30, 113.2], aU: 21, aRuota: [30, 80.6], aPorta: 64.4, pMano: 0.6 };
  function varianteFigure() {
    var h = Math.imul((S && S.t ? S.t.seme : 1) | 0, 2654435761) >>> 0;
    return { b: (h >>> 16) & 1, dx: ((h >>> 8) & 31) - 16 };
  }
  function usaFig(el, id) {
    var u = el.querySelector('use');
    if (u && u.getAttribute('href') !== '#' + id) { u.setAttribute('href', '#' + id); }
  }
  function mettiFig(el, x, y, w, h, piedi, ombraH) {
    el.style.left = Math.round(x) + 'px';
    el.style.top = Math.round(y) + 'px';
    el.style.width = Math.round(w) + 'px';
    el.style.height = Math.round(h) + 'px';
    var o = el.querySelector('.ombra');
    if (o) { o.style.height = Math.round(ombraH) + 'px'; o.style.bottom = Math.round(h - piedi - ombraH / 2) + 'px'; }
  }
  function posizionaFigure() {
    var sc = $('scena');
    if (!sc || !S) { return; }
    var l = sc.getAttribute('data-luogo'), v = VISTE[l];
    if (!v) { return; }
    var q = sc.querySelector('.scena-quadro');
    var W = q.clientWidth, H = q.clientHeight;
    if (!W || !H) { return; }
    var pos = window.getComputedStyle(q).backgroundPosition.split(' ');
    function perc(t) { var n = parseFloat(t); return isNaN(n) ? 0.5 : n / 100; }
    var px = perc(pos[0]), py = perc(pos[1]);
    var k = Math.max(W / SFONDO.w, H / SFONDO.h);
    var ox = (W - SFONDO.w * k) * px, oy = (H - SFONDO.h * k) * py;
    var va = varianteFigure();
    function persona(el, id, xf, yf) {
      var u = (yf - v.oriz) / v.occhio * k / FIG.pU;
      usaFig(el, id);
      mettiFig(el, ox + xf * k - FIG.pPiedi[0] * u, oy + yf * k - FIG.pPiedi[1] * u, 80 * u, 120 * u, FIG.pPiedi[1] * u, 7 * u);
    }
    if (l === 'sede') {
      persona(sc.querySelector('.fig-v1'), va.b ? 'volontaria-foglio' : 'volontario-foglio', v.v1[0] + va.dx, v.v1[1]);
      persona(sc.querySelector('.fig-v2'), va.b ? 'volontario-borsa-sx' : 'volontaria-borsa-sx', v.v2[0] - va.dx, v.v2[1]);
    } else {
      var xr = v.amb[0] + va.dx * 2, yr = v.amb[1];
      var ua = (yr - v.oriz) / v.occhio * k / FIG.aU;
      var ax = ox + xr * k - FIG.aRuota[0] * ua;
      mettiFig(sc.querySelector('.fig-amb'), ax, oy + yr * k - FIG.aRuota[1] * ua, 160 * ua, 84 * ua, FIG.aRuota[1] * ua, 9 * ua);
      var up = (v.v3piedi - v.oriz) / v.occhio * k / FIG.pU;
      var el3 = sc.querySelector('.fig-v3');
      usaFig(el3, va.b ? 'volontaria-portellone' : 'volontario-portellone');
      mettiFig(el3, ax + FIG.aPorta * ua - FIG.pMano * up, oy + v.v3piedi * k - FIG.pPiedi[1] * up, 80 * up, 120 * up, FIG.pPiedi[1] * up, 7 * up);
    }
  }
  var attesaFig = 0;
  window.addEventListener('resize', function () {
    if (attesaFig) { return; }
    attesaFig = window.requestAnimationFrame(function () { attesaFig = 0; posizionaFigure(); });
  });
  var ICONA_METEO = { sereno: 'i-sereno', pioggia: 'i-pioggia', nebbia: 'i-nebbia' };
  function icona(id, cl) {
    var NS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', cl);
    svg.setAttribute('viewBox', '0 0 32 32');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    var u = document.createElementNS(NS, 'use');
    u.setAttribute('href', '#' + id);
    svg.appendChild(u);
    return svg;
  }
  function titolo(t) {
    var e = $('t-fase');
    e.textContent = t;
    aggScena();
    fuoco(e);
    annuncia(t);
  }
  function mostra(id) {
    ['intro', 'game', 'end'].forEach(function (k) { $(k).hidden = (k !== id); });
    window.scrollTo(0, 0);
  }

  /* ---------- mappa ---------- */
  /* Vista in prospettiva: il piano della mappa si inclina e si allontana verso l'alto.
     Le coordinate dei dati (0-100) passano da proj(); edifici, alberi e mezzo restano in piedi. */
  function proj(x, y) {
    var t = y / 100;
    var s = 0.76 + 0.24 * t;
    return { x: 50 + (x - 50) * s, y: 16 + 76 * t * (0.7 + 0.3 * t), s: 0.78 + 0.32 * t };
  }
  function pl(x, y) { var p = proj(x, y); return p.x.toFixed(2) + ',' + p.y.toFixed(2); }
  var SVGNS = 'http://www.w3.org/2000/svg';
  function sv(tag, a) {
    var e = document.createElementNS(SVGNS, tag);
    Object.keys(a).forEach(function (k) { e.setAttribute(k, a[k]); });
    return e;
  }
  /* colline, laghi vulcanici (Albano e Nemi), vigne e alberi: solo disegno, non in scala */
  var COLLINE = [[72, 30, 17, 10], [12, 12, 13, 7], [91, 12, 11, 6], [6, 62, 10, 7], [60, 92, 15, 6], [24, 92, 11, 5], [94, 70, 7, 6], [46, 58, 8, 4]];
  var BOSCHI = [[78, 22, 7, 4], [18, 16, 6, 3], [5, 74, 5, 4], [66, 84, 6, 3]];
  var LAGHI = [[44, 28.5, 8, 4.4], [82, 64, 5, 3.4]];
  var VIGNE = [[16, 40, 8, 6], [60, 76, 9, 6], [92, 30, 6, 7]];
  var ALBERI = [[4, 14, 'pino'], [19, 8, 'tondo'], [74, 10, 'pino'], [96, 22, 'tondo'], [50, 46, 'pino'], [28, 44, 'tondo'],
    [8, 52, 'pino'], [64, 40, 'tondo'], [96, 58, 'pino'], [48, 70, 'tondo'], [18, 72, 'pino'], [8, 92, 'tondo'], [56, 96, 'pino'], [76, 80, 'tondo']];
  var EDIFICIO = { comune: 'm-paese', ospedale: 'm-ospedale', sede: 'm-sede' };
  /* posizione del nome dove sotto all'edificio si sovrapporrebbe ai vicini (Rocca di Papa, la sede) */
  var NOME_POS = { frascati: ' a-dx', gandolfo: ' su-stretto' };
  function ellisse(g, c, cl, dy) {
    var p = proj(c[0], c[1]);
    var p2 = proj(c[0], c[1] + c[3]);
    g.appendChild(sv('ellipse', { cx: p.x.toFixed(2), cy: (p.y + (dy || 0)).toFixed(2), rx: (c[2] * (0.76 + 0.24 * c[1] / 100)).toFixed(2), ry: Math.max(0.5, p2.y - p.y).toFixed(2), 'class': cl }));
  }
  function usa(id, vb, cl) {
    var s = document.createElementNS(SVGNS, 'svg');
    s.setAttribute('viewBox', vb);
    s.setAttribute('focusable', 'false');
    s.setAttribute('aria-hidden', 'true');
    if (cl) { s.setAttribute('class', cl); }
    var u = document.createElementNS(SVGNS, 'use');
    u.setAttribute('href', '#' + id);
    s.appendChild(u);
    return s;
  }
  function mappaVisibile(on) {
    $('blocco-mappa').hidden = !on;
    $('layout').className = 'layout' + (on ? ' con-mappa' : '');
  }
  function classeLuogo(id) {
    var t = D.LUOGHI[id].tipo;
    return 'luogo' + (t === 'ospedale' ? ' osp' : t === 'sede' ? ' sede' : '');
  }
  var MZ = { pos: null, timer: null };
  function costruisciMappa() {
    var m = $('mappa');
    svuota(m);
    if (MZ.timer) { window.clearTimeout(MZ.timer); MZ.timer = null; }
    MZ.pos = null;
    var svg = sv('svg', { 'class': 'strade', viewBox: '0 0 100 100', preserveAspectRatio: 'none', 'aria-hidden': 'true', focusable: 'false' });
    svg.appendChild(sv('rect', { x: 0, y: 0, width: 100, height: 100, 'class': 'terra' }));
    svg.appendChild(sv('rect', { x: 0, y: 0, width: 100, height: 9, 'class': 'cielo' }));
    svg.appendChild(sv('path', { d: 'M0 9.5 Q8 5.2 16 7.4 T34 6.2 Q42 3.6 50 6.8 T68 5.6 Q78 3.2 88 6.4 T100 7 L100 12 L0 12 Z', 'class': 'crinale' }));
    var g = sv('g', {});
    VIGNE.forEach(function (v) {
      var a = [pl(v[0], v[1]), pl(v[0] + v[2], v[1]), pl(v[0] + v[2], v[1] + v[3]), pl(v[0], v[1] + v[3])].join(' ');
      g.appendChild(sv('polygon', { points: a, 'class': 'campo' }));
      for (var k = 1; k < 6; k++) {
        var yy = v[1] + v[3] * k / 6;
        g.appendChild(sv('line', { x1: proj(v[0] + 0.6, yy).x, y1: proj(v[0], yy).y, x2: proj(v[0] + v[2] - 0.6, yy).x, y2: proj(v[0], yy).y, 'class': 'filare' }));
      }
    });
    COLLINE.forEach(function (c) { ellisse(g, c, 'collina-ombra', 1.4); ellisse(g, c, 'collina'); });
    BOSCHI.forEach(function (c) { ellisse(g, c, 'bosco'); });
    LAGHI.forEach(function (c) {
      ellisse(g, [c[0], c[1], c[2] * 1.45, c[3] * 1.5], 'cratere');
      ellisse(g, c, 'lago');
      ellisse(g, [c[0] - c[2] * 0.25, c[1] - c[3] * 0.3, c[2] * 0.45, c[3] * 0.18], 'riflesso');
    });
    svg.appendChild(g);
    svg.appendChild(sv('rect', { x: 0, y: 0, width: 100, height: 18, 'class': 'foschia' }));
    var gs = sv('g', {});
    ['bordo', 'asfalto', 'luce', 'mezzeria'].forEach(function (cl) {
      D.STRADE.forEach(function (e) {
        var a = D.LUOGHI[e[0]], b = D.LUOGHI[e[1]];
        var pa = proj(a.x, a.y), pb = proj(b.x, b.y);
        var w = 4 + 4 * ((a.y + b.y) / 200);
        var sp = { bordo: w + 3, asfalto: w, luce: Math.max(1, w * 0.3), mezzeria: 1 }[cl];
        var dy = cl === 'bordo' ? 0.7 : cl === 'luce' ? -0.25 : 0;
        gs.appendChild(sv('line', { x1: pa.x.toFixed(2), y1: (pa.y + dy).toFixed(2), x2: pb.x.toFixed(2), y2: (pb.y + dy).toFixed(2), 'class': cl, 'stroke-width': sp.toFixed(1) }));
      });
    });
    svg.appendChild(gs);
    svg.appendChild(sv('polyline', { id: 'rotta-ombra', 'class': 'rotta-ombra' }));
    svg.appendChild(sv('polyline', { id: 'rotta' }));
    m.appendChild(svg);
    ALBERI.forEach(function (a) {
      var p = proj(a[0], a[1]);
      var e = h('span', { cl: 'albero', 'aria-hidden': 'true' });
      e.appendChild(usa('albero-' + a[2], '0 0 24 30'));
      e.style.left = p.x + '%';
      e.style.top = p.y + '%';
      e.style.zIndex = String(20 + Math.round(p.y * 2));
      e.style.setProperty('--s', p.s.toFixed(2));
      m.appendChild(e);
    });
    Object.keys(D.LUOGHI).forEach(function (k) {
      var L = D.LUOGHI[k];
      var p = proj(L.x, L.y);
      var b = h('button', { type: 'button', cl: classeLuogo(k),
        'data-id': k, 'aria-label': L.breve === L.nome ? L.nome : L.breve + ', ' + L.nome }, [h('span', { cl: 'pt' }), h('span', { cl: 'ed' }, [usa(EDIFICIO[L.tipo] || 'm-paese', '0 0 48 52')]), h('span', { cl: 'et' + (NOME_POS[k] || ''), tx: L.breve })]);
      b.style.left = p.x + '%';
      b.style.top = p.y + '%';
      b.style.setProperty('--s', p.s.toFixed(2));
      b.childNodes[0].style.zIndex = String(19 + Math.round(p.y * 2));
      b.childNodes[1].style.zIndex = String(21 + Math.round(p.y * 2));
      clic(b, function () { infoLuogo(k); });
      m.appendChild(b);
    });
    var mz = h('div', { cl: 'mezzo', id: 'mezzo', 'aria-hidden': 'true' }, [h('span', { cl: 'mezzo-ombra' })]);
    mz.appendChild(usa('ambulanza', '0 0 160 84'));
    m.appendChild(mz);
    aggMappa(null, null, null);
  }
  /* l'ambulanza segue le strade del percorso, un tratto per volta */
  function piazzaMezzo(id) {
    var mz = $('mezzo');
    if (!mz) { return; }
    var p = proj(D.LUOGHI[id].x, D.LUOGHI[id].y);
    if (MZ.pos && MZ.pos !== id) {
      var q = proj(D.LUOGHI[MZ.pos].x, D.LUOGHI[MZ.pos].y);
      if (Math.abs(p.x - q.x) > 0.5) { mz.className = 'mezzo' + (p.x < q.x ? ' verso-sx' : ''); }
    }
    mz.style.left = p.x + '%';
    mz.style.top = p.y + '%';
    mz.style.setProperty('--s', p.s.toFixed(2));
    MZ.pos = id;
  }
  function muoviMezzo(rotta) {
    if (MZ.timer) { window.clearTimeout(MZ.timer); MZ.timer = null; }
    var dest = S.pos;
    var calmo = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var i = rotta ? rotta.indexOf(MZ.pos) : -1;
    var j = rotta ? rotta.lastIndexOf(dest) : -1;
    if (calmo || !MZ.pos || i < 0 || j <= i) { piazzaMezzo(dest); return; }
    var tappe = rotta.slice(i + 1, j + 1);
    (function passo() {
      MZ.timer = null;
      if (!tappe.length || !$('mezzo')) { return; }
      piazzaMezzo(tappe.shift());
      if (tappe.length) { MZ.timer = window.setTimeout(passo, 520); }
    }());
  }
  function aggMappa(ritiro, arrivo, rotta) {
    if (S && $('mezzo')) { muoviMezzo(rotta); }
    var bs = $('mappa').querySelectorAll('.luogo');
    for (var i = 0; i < bs.length; i++) {
      var id = bs[i].getAttribute('data-id');
      var c = classeLuogo(id) + ' ';
      if (S && moltNodo(id) > 1 && D.LUOGHI[id].tipo === 'comune') { c += 'traffico '; }
      if (id === ritiro) { c += 'ritiro '; }
      if (id === arrivo) { c += 'arrivo '; }
      bs[i].className = c;
    }
    var punti = (rotta || []).map(function (n) { return pl(D.LUOGHI[n].x, D.LUOGHI[n].y); }).join(' ');
    var r1 = $('rotta'), r2 = $('rotta-ombra');
    if (r1) { r1.setAttribute('points', punti); }
    if (r2) { r2.setAttribute('points', punti); }
  }
  function infoLuogo(id) {
    var L = D.LUOGHI[id];
    var t = L.nome;
    if (L.tipo === 'ospedale') { t += ' (ospedale della ASL Roma 6)'; }
    var tr = S.t.trafficoDesc.filter(function (x) { return x.luogo === id; })[0];
    t += tr ? '. Attenzione: ' + tr.testo + '.' : '. Nessun rallentamento segnalato.';
    var e = $('info-luogo');
    if (!e) {
      e = h('p', { cl: 'info-luogo', id: 'info-luogo' });
      $('mappa-nota').parentNode.appendChild(e);
    }
    e.textContent = t;
    annuncia(t);
  }

  /* ---------- avvio del turno ---------- */
  /* opz (solo da «Riprova»): { seme, n, tentativo, errorePrima }. Riprova rifà lo stesso caso con lo stesso seme,
     rimescola l'ordine delle risposte e non tocca lo storico né il conteggio dei turni. */
  function nuovoTurno(opz) {
    if (!opz || opz.seme === undefined) { opz = null; }
    var t, n;
    if (opz) {
      t = generaTurno(opz.seme >>> 0);
      n = opz.n;
    } else {
      var base;
      if (seedProve !== null) { base = seedProve; seedProve = seedProve + 1; }
      else {
        var a = new Uint32Array(1);
        if (window.crypto && window.crypto.getRandomValues) { window.crypto.getRandomValues(a); base = a[0]; }
        else { base = Math.floor(Math.random() * 4294967296); }
      }
      t = sceltaTurno(base >>> 0);
      var st = leggiStorico();
      st.push(t.firma);
      salvaStorico(st);
      n = leggiN() + 1;
      salvaN(n);
    }
    var tent = opz ? opz.tentativo : 0;
    S = {
      t: t, n: n, clock: D.TURNO.inizio, pos: 'sede', fuel: t.carb, r: creaRng(t.seme ^ 0x5bd1e995),
      ro: creaRng((t.seme ^ 0x2545f491 ^ Math.imul(tent + 1, 0x9e3779b1)) >>> 0),
      tentativo: tent, errorePrima: opz ? opz.errorePrima : null,
      punti: { s: [], p: [], c: [] }, usati: {}, stG: {}, req: t.richieste, att: t.att,
      guasti: t.guasti, servizi: 0, rifiutate: 0, scadute: 0, ossigeno: false, strat: 'rapido',
      modo: 'check', ripr: {}, chiusuraAvvisata: false,
      rischi: {}, reg: [], log: [], esito: null, dove: 'in sede', qCorr: null, primaScaduta: null
    };
    $('game').classList.remove('fermo');
    applicaModo();
    D.DOTAZIONI.forEach(function (d) { S.stG[d.id] = { stato: 'nuovo' }; });
    HUD_PREC = {};
    if (!ADJ) { costruisciGrafo(); }
    costruisciMappa();
    mostra('game');
    var meteo = t.meteo;
    var tr = t.trafficoDesc.map(function (x) { return x.testo; }).join('; ');
    svuota($('briefing'));
    $('briefing').appendChild(h('p', { cl: 'boll-tit' }, [h('strong', { tx: 'Turno n. ' + n + '. ' }), 'Bollettino']));
    $('briefing').appendChild(h('p', { cl: 'boll-voce boll-meteo-' + meteo.id }, [
      icona(ICONA_METEO[meteo.id] || 'i-sereno', 'boll-ic'),
      h('span', null, [h('strong', { tx: 'Meteo: ' + meteo.nome.toLowerCase() + '. ' }), meteo.nota])
    ]));
    $('briefing').appendChild(h('p', { cl: 'boll-voce boll-traffico' }, [
      icona('i-cono', 'boll-ic'),
      h('span', null, [h('strong', { tx: 'Traffico oggi: ' }), tr + '.'])
    ]));
    aggHud();
    faseCheck();
  }

  /* ---------- fase 1: controllo dell'ambulanza ---------- */
  var ST_TESTO = { nuovo: 'Da controllare', ok: 'In ordine', problema: 'Problema', risolto: 'Risolto', segnalato: 'Segnalato' };
  var ST_CL = { nuovo: '', ok: 'ok', problema: 'pr', risolto: 'ok', segnalato: 'sg' };

  function faseCheck() {
    S.modo = 'check';
    mappaVisibile(false);
    titolo('Inizio turno: controlla l\'ambulanza');
    var box = $('fase');
    svuota(box);
    box.appendChild(h('p', { tx: 'Tocca una voce per controllarla: ogni controllo costa 1 minuto. Se trovi un problema decidi se sistemarlo subito o segnalarlo. Quello che non controlli può fermarti più tardi.' }));
    var ul = h('ul', { cl: 'lista-ctrl' });
    D.DOTAZIONI.forEach(function (d) {
      var b = h('button', { type: 'button', cl: 'voce', 'aria-pressed': 'false', 'data-id': d.id });
      clic(b, function () { apriVoce(d); });
      ul.appendChild(h('li', null, [b]));
    });
    box.appendChild(ul);
    box.appendChild(h('div', { id: 'dettaglio' }));
    box.appendChild(h('div', { cl: 'riga-btn' }, [
      btn('Ho finito il controllo: passa all\'igienizzazione', 'btn-primario', fineControllo)
    ]));
    D.DOTAZIONI.forEach(aggVoce);
  }
  function aggVoce(d) {
    var b = document.querySelector('.voce[data-id="' + d.id + '"]');
    if (!b) { return; }
    var st = S.stG[d.id].stato;
    var prima = b.getAttribute('data-st');
    b.className = 'voce ' + ST_CL[st] + (prima && prima !== st ? ' cambia' : '');
    b.setAttribute('data-st', st);
    svuota(b);
    b.appendChild(icona('i-' + d.id, 'voce-ic'));
    b.appendChild(h('span', { cl: 'voce-nome', tx: d.nome }));
    b.appendChild(h('span', { cl: 'st st-' + st, tx: ST_TESTO[st] }));
  }
  function apriVoce(d) {
    var bs = document.querySelectorAll('.voce');
    for (var i = 0; i < bs.length; i++) {
      bs[i].setAttribute('aria-pressed', bs[i].getAttribute('data-id') === d.id ? 'true' : 'false');
    }
    var box = $('dettaglio');
    svuota(box);
    box.className = 'dettaglio';
    var g = S.guasti[d.id];
    var s = S.stG[d.id];
    var tit = h('h3', { tx: d.nome, tabindex: '-1' });
    box.appendChild(tit);
    if (s.stato === 'nuovo') {
      box.appendChild(h('p', { tx: 'Non l\'hai ancora controllato.' }));
      box.appendChild(btn('Controlla (1 minuto)', 'btn-primario', function () {
        S.clock += 1;
        s.stato = g ? 'problema' : 'ok';
        aggHud(); aggVoce(d); apriVoce(d);
      }));
    } else if (s.stato === 'ok') {
      box.appendChild(h('p', { cl: 'esito-ok', tx: 'In ordine. ' + d.ok }));
    } else if (s.stato === 'risolto') {
      box.appendChild(h('p', { cl: 'esito-ok', tx: 'Risolto: ' + g.fix + '.' }));
    } else if (s.stato === 'segnalato') {
      box.appendChild(h('p', { cl: 'esito-pr', tx: 'Problema: ' + g.t }));
      box.appendChild(h('p', { tx: 'L\'hai segnalato e lasciato com\'è. Resta da sistemare' + (g.blocca ? ': finché c\'è non potrai fare i servizi che lo richiedono.' : '.') }));
      box.appendChild(btn(g.fix + (g.min ? ' (' + g.min + ' min)' : ''), 'btn-primario', function () { risolvi(d); }));
    } else {
      box.appendChild(h('p', { cl: 'esito-pr', tx: 'Problema: ' + g.t }));
      if (g.blocca) { box.appendChild(h('p', { tx: 'Finché c\'è non potrai fare i servizi che lo richiedono.' })); }
      var r = h('div', { cl: 'riga-btn' });
      r.appendChild(btn(g.fix + (g.min ? ' (' + g.min + ' min)' : ''), 'btn-primario', function () { risolvi(d); }));
      r.appendChild(btn('Segnala e prosegui', '', function () {
        s.stato = 'segnalato';
        aggVoce(d); apriVoce(d);
      }));
      box.appendChild(r);
    }
    fuoco(tit);
  }
  function risolvi(d) {
    var g = S.guasti[d.id];
    S.clock += g.min || 0;
    if (g.carburante) { S.fuel = 100; }
    S.stG[d.id].stato = 'risolto';
    aggHud(); aggVoce(d); apriVoce(d);
    annuncia('Risolto: ' + d.nome);
  }
  function fineControllo() {
    D.DOTAZIONI.forEach(function (d) {
      var g = S.guasti[d.id];
      if (!g) { return; }
      var st = S.stG[d.id].stato;
      var testo = 'Controllo: ' + d.nome + '. ' + g.t;
      if (st === 'risolto') { punto('s', 100, 'Trovato e sistemato: «' + d.nome + '».', testo); }
      else if (st === 'segnalato') { punto('s', g.grave ? 25 : 70, 'Segnalare senza sistemare un problema che pesa sulla sicurezza non basta: «' + d.nome + '».', testo); }
      else if (st === 'problema') { punto('s', g.grave ? 10 : 50, 'Trovato ma lasciato lì: «' + d.nome + '».', testo); }
      else { punto('s', g.grave ? 0 : 50, 'Non controllato: «' + d.nome + '». ' + g.t, testo); }
    });
    faseIgiene();
  }

  /* ---------- fase 1b: igienizzazione ---------- */
  function faseIgiene() {
    S.modo = 'igiene';
    titolo('Igienizza il vano sanitario');
    var box = $('fase');
    svuota(box);
    S.ig = { prossimo: 0, errori: 0 };
    box.appendChild(h('p', { tx: S.t.sporco + ' Tocca i passaggi in un ordine di buona pratica: nella realtà si segue la procedura scritta della propria associazione.' }));
    var ul = h('ul', { cl: 'passi' });
    mescola(S.ro, D.IGIENE.map(function (t, i) { return i; })).forEach(function (i) {
      var b = h('button', { type: 'button', cl: 'passo', 'data-i': String(i), tx: D.IGIENE[i] });
      clic(b, function () { tocca(b, i); });
      ul.appendChild(h('li', null, [b]));
    });
    box.appendChild(ul);
    box.appendChild(h('p', { id: 'ig-msg', 'aria-live': 'polite' }));
  }
  function tocca(b, i) {
    var m = $('ig-msg');
    if (b.className.indexOf('fatto') >= 0) { return; }
    if (i === S.ig.prossimo) {
      S.ig.prossimo++;
      b.className = 'passo fatto';
      b.setAttribute('data-n', String(S.ig.prossimo));
      b.setAttribute('aria-label', D.IGIENE[i] + ', fatto, passaggio ' + S.ig.prossimo);
      m.textContent = '';
      if (S.ig.prossimo === D.IGIENE.length) {
        S.clock += 10;
        aggHud();
        punto('s', 100, 'Igienizzazione completata.', 'Igienizzazione del vano');
        if (S.stG.vano.stato === 'problema' || S.stG.vano.stato === 'segnalato' || S.stG.vano.stato === 'nuovo') { /* il vano è stato pulito ora */ }
        m.textContent = 'Fatto. Il vano è pulito (10 minuti).';
        var box = $('fase');
        box.appendChild(btn('Vai ai servizi', 'btn-primario', faseServizi));
        annuncia('Igienizzazione completata. Sono passati 10 minuti.');
      }
    } else {
      m.textContent = 'Prima viene un altro passaggio: si comincia dai guanti e si finisce lavandosi le mani.';
      annuncia(m.textContent);
    }
  }

  /* ---------- fase 2: i servizi ---------- */
  function faseServizi() {
    S.modo = 'lista';
    mappaVisibile(true);
    listaServizi();
  }

  function aggiornaScadenze() {
    S.req.forEach(function (q) {
      if (!q.stato && S.clock > q.entro) {
        q.stato = 'scaduta';
        S.scadute++;
        if (!S.primaScaduta) { S.primaScaduta = { t: q.entro, q: q }; }
        punto('p', 45, 'La richiesta «' + titoloReq(q) + '» è scaduta senza risposta: se non si può fare, si rifiuta subito avvisando la centrale.', 'Richiesta senza risposta');
        punto('c', 40, 'Chi aspettava un trasporto non ha avuto risposta e la centrale ha dovuto riassegnarlo.', 'Richiesta senza risposta');
      }
    });
    if (S.att && !S.att.stato && S.att.vis === null && S.clock >= S.att.arriva) {
      S.att.vis = S.clock;
      S.att.entro = S.clock + 35;
    }
  }
  function etichettaTipo(q) { return D.TIPI[q.tipo].corto; }
  function titoloReq(q) {
    if (q.tipo === 'evento') { return q.nomeEvento + ' a ' + D.LUOGHI[q.a].breve; }
    return etichettaTipo(q) + ' · persona ' + q.iniz;
  }
  function righeReq(q) {
    if (q.tipo === 'evento') { return 'Presidio di circa ' + q.durata + ' minuti. Devi esserci alle ' + fmt(q.entro) + '.'; }
    return 'Da ' + q.daDesc + ' a ' + q.aDesc + '. Ritiro dalle ' + fmt(q.dal) + ', arrivo entro le ' + fmt(q.entro) + '.';
  }
  function chipReq(q) {
    var c = [];
    if (contiene(q.needs, 'barella')) { c.push('Barella'); }
    if (contiene(q.needs, 'sedia')) { c.push('Sedia portantina'); }
    if (contiene(q.needs, 'ossigeno')) { c.push('Ossigeno'); }
    if (contiene(q.needs, 'dae')) { c.push('Serve il DAE'); }
    return c;
  }

  function listaServizi() {
    S.modo = 'lista';
    aggiornaScadenze();
    aggMappa(null, null, null);
    titolo('I servizi');
    var box = $('fase');
    svuota(box);
    aggHud();
    box.appendChild(h('p', { cl: 'stato-riga' }, [
      h('strong', { tx: 'Sei ' + dovesei(S.pos) + '. ' }),
      'Sono le ' + fmt(S.clock) + '. Carburante ' + Math.round(S.fuel) + '%.'
    ]));

    /* attivazione urgente della centrale */
    if (S.att && !S.att.stato && S.att.vis !== null) {
      var a = S.att;
      var card = h('div', { cl: 'scelta', role: 'group', 'aria-labelledby': 'att-t' });
      card.appendChild(h('h3', { id: 'att-t', tabindex: '-1', tx: 'La centrale ti attiva' }));
      card.appendChild(h('p', { tx: 'Richiesta urgente: ti chiedono di raggiungere ' + nome(a.luogo) + ' e di seguire le indicazioni che riceverai là. Seguirai le indicazioni della centrale e del personale sul posto. Devi rispondere subito.' }));
      var rr = h('div', { cl: 'riga-btn' });
      rr.appendChild(btn('Accetta l\'attivazione', 'btn-rosso', accettaAtt));
      rr.appendChild(btn('Non sono disponibile', '', rifiutaAtt));
      card.appendChild(rr);
      box.appendChild(card);
      annuncia('Attivazione urgente dalla centrale.');
    }

    if (S.clock >= D.TURNO.fine) {
      box.appendChild(h('p', { tx: 'Il turno è finito: è ora di rientrare in sede.' }));
    } else {
      box.appendChild(h('h3', { tx: 'Richieste' }));
      var visibili = S.req.filter(function (q) { return q.arriva <= S.clock; });
      visibili.sort(function (a, b) {
        var ca = a.stato ? 1 : 0, cb = b.stato ? 1 : 0;
        return ca !== cb ? ca - cb : a.entro - b.entro;
      });
      if (!visibili.length) { box.appendChild(h('p', { tx: 'Nessuna richiesta per ora. Attendi un po\' o fai rifornimento.' })); }
      var ul = h('ul', { cl: 'richieste' });
      visibili.forEach(function (q) {
        var chip = chipReq(q);
        var kids = [h('span', { cl: 't', tx: titoloReq(q) }), h('span', { cl: 'r', tx: righeReq(q) })];
        chip.forEach(function (c) { kids.push(h('span', { cl: 'chip', tx: c })); });
        var cl = 'rich';
        var dis = false;
        if (q.stato === 'fatta') { cl += ' fatta'; dis = true; kids.push(h('span', { cl: 'chip', tx: 'Fatto alle ' + fmt(q.fattaAlle) })); }
        else if (q.stato === 'scaduta') { cl += ' scad'; dis = true; kids.push(h('span', { cl: 'chip r', tx: 'Scaduta' })); }
        else if (q.stato === 'rifiutata') { cl += ' scad'; dis = true; kids.push(h('span', { cl: 'chip', tx: 'Rifiutata, centrale avvisata' })); }
        else { kids.push(h('span', { cl: 'chip', tx: 'Entro le ' + fmt(q.entro) })); }
        var b = h('button', { type: 'button', cl: cl }, kids);
        if (dis) { b.setAttribute('disabled', ''); }
        else { clic(b, function () { dettaglio(q); }); }
        ul.appendChild(h('li', null, [b]));
      });
      box.appendChild(ul);
    }
    var az = h('div', { cl: 'riga-btn' });
    if (S.clock < D.TURNO.fine) {
      az.appendChild(btn('Fai rifornimento (10 min)', '', function () {
        S.clock += 10; S.fuel = 100; aggHud();
        annuncia('Rifornimento fatto. Carburante al 100%.');
        listaServizi();
      }));
      az.appendChild(btn('Attendi 10 minuti', '', function () { S.clock += 10; aggHud(); listaServizi(); }));
    }
    az.appendChild(btn('Rientra in sede e chiudi il turno', 'btn-giallo', rientra));
    box.appendChild(az);
  }

  /* dettaglio di una richiesta: scelta del percorso e stima */
  function dettaglio(q) {
    S.modo = 'dettaglio';
    var box = $('fase');
    svuota(box);
    titolo('Richiesta: ' + titoloReq(q));
    var ritiro = q.tipo === 'evento' ? null : q.da;
    var rap = percorso(S.pos, ritiro || q.a, 'rapido');
    var sic = percorso(S.pos, ritiro || q.a, 'sicuro');
    var uguali = rap.nodi.join() === sic.nodi.join();
    box.appendChild(h('p', { tx: righeReq(q) }));
    var chip = chipReq(q);
    if (chip.length) { box.appendChild(h('p', { tx: 'Serve: ' + chip.join(', ').toLowerCase() + '.' })); }
    box.appendChild(h('h3', { tx: 'Scegli il percorso' }));
    var pc = h('div', { cl: 'percorsi' });
    var stima = h('div', { cl: 'stima', 'aria-live': 'polite' });
    function disegna() {
      var bs = pc.querySelectorAll('.perc');
      for (var i = 0; i < bs.length; i++) { bs[i].setAttribute('aria-pressed', bs[i].getAttribute('data-s') === S.strat ? 'true' : 'false'); }
      var st = calcolaStima(q, S.strat);
      svuota(stima);
      stima.appendChild(h('div', null, ['Arrivo previsto ' + (q.tipo === 'evento' ? 'all\'evento' : 'a destinazione') + ': ',
        h('strong', { tx: fmt(st.arrivo) })]));
      stima.appendChild(h('div', { cl: st.ritardo > 0 ? 'ko-txt' : 'ok-txt', tx: st.ritardo > 0 ? 'Previsto in ritardo di ' + st.ritardo + ' minuti (senza imprevisti).' : 'Previsto in orario (senza imprevisti).' }));
      if (st.finisce > D.TURNO.fine + 10) { stima.appendChild(h('div', { cl: 'ko-txt', tx: 'Finirai alle ' + fmt(st.finisce) + ', dopo la fine del turno: rientrerai in ritardo.' })); }
      if (st.carb > S.fuel - 3) { stima.appendChild(h('div', { cl: 'ko-txt', tx: 'Carburante probabilmente insufficiente: fai prima rifornimento.' })); }
      var pr = S.strat === 'sicuro' && !uguali ? sic : rap;
      aggMappa(ritiro, q.a, pr.nodi.concat(ritiro ? percorso(q.da, q.a, S.strat).nodi.slice(1) : []));
    }
    function opzionePerc(id, titolo2, p) {
      var b = h('button', { type: 'button', cl: 'perc', 'data-s': id, 'aria-pressed': 'false' }, [
        h('strong', { tx: titolo2 }), h('br'),
        document.createTextNode(viaTesto(p) + ', circa ' + p.min + ' min ' + (ritiro ? 'fino al ritiro' : 'fino a destinazione') + (p.traff ? ' (con rallentamenti)' : ''))
      ]);
      clic(b, function () { S.strat = id; disegna(); });
      pc.appendChild(b);
    }
    if (uguali) {
      S.strat = 'rapido';
      opzionePerc('rapido', 'Percorso unico', rap);
    } else {
      opzionePerc('rapido', 'Più rapido', rap);
      opzionePerc('sicuro', 'Più scorrevole', sic);
    }
    box.appendChild(pc);
    box.appendChild(stima);
    disegna();
    var az = h('div', { cl: 'riga-btn' });
    az.appendChild(btn('Accetta e parti', 'btn-primario', function () { accetta(q); }));
    az.appendChild(btn('Rifiuta e avvisa la centrale', '', function () { rifiuta(q); }));
    az.appendChild(btn('Indietro', '', function () { listaServizi(); }));
    box.appendChild(az);
  }
  function calcolaStima(q, strat) {
    var t1 = percorso(S.pos, q.tipo === 'evento' ? q.a : q.da, strat).min;
    var arr1 = S.clock + t1;
    var carb = t1 * CONSUMO;
    var arrivo, t2 = 0;
    if (q.tipo === 'evento') { arrivo = arr1; }
    else {
      var inizio = Math.max(arr1, q.dal);
      var carico = (D.TIPI[q.tipo].carico[0] + D.TIPI[q.tipo].carico[1]) / 2;
      t2 = percorso(q.da, q.a, strat).min;
      arrivo = inizio + carico + t2;
      carb += t2 * CONSUMO;
    }
    var finisce = arrivo + (q.tipo === 'evento' ? q.durata : D.TIPI[q.tipo].scarico);
    return { arrivo: arrivo, ritardo: Math.max(0, Math.round(arrivo - q.entro)), carb: carb, finisce: finisce };
  }

  function rifiuta(q) {
    q.stato = 'rifiutata';
    S.rifiutate++;
    punto('p', 60, 'Rifiutare avvisando la centrale va bene, ma ogni servizio fatto bene vale di più.', 'Richiesta rifiutata');
    punto('c', 85, 'La centrale è stata avvisata: la persona può essere aiutata da un altro mezzo.', 'Richiesta rifiutata');
    annuncia('Richiesta rifiutata. Centrale avvisata.');
    listaServizi();
  }
  function rifiutaAtt() {
    S.att.stato = 'rifiutata';
    punto('c', 20, 'Quando la centrale attiva i volontari e il mezzo è libero, la risposta giusta è la disponibilità.', 'Attivazione rifiutata');
    listaServizi();
  }
  function accettaAtt() {
    var a = S.att;
    a.stato = 'accettata';
    var q = { id: 'att', tipo: 'attivazione', needs: [], a: a.luogo, entro: a.entro, durata: a.durata,
              aDesc: nome(a.luogo), iniz: '', da: null, stato: 'accettata', arriva: a.arriva };
    accetta(q, true);
  }

  /* prima della partenza: i problemi che bloccano il servizio vanno risolti */
  function bloccanti(q) {
    var tag = q.needs.concat(['guida']);
    return D.DOTAZIONI.filter(function (d) {
      var g = S.guasti[d.id];
      return g && g.blocca && contiene(tag, g.blocca) && S.stG[d.id].stato !== 'risolto' && !(q.ignora && q.ignora[d.id]);
    });
  }
  function accetta(q, urgente) {
    var bl = bloccanti(q);
    if (bl.length) { risolviPrima(bl, q, urgente); return; }
    avviaViaggio(q);
  }
  function risolviPrima(bl, q, urgente) {
    S.modo = 'blocco';
    var box = $('fase');
    svuota(box);
    titolo('Prima di partire');
    var d = bl[0];
    var g = S.guasti[d.id];
    var visto = S.stG[d.id].stato !== 'nuovo';
    box.appendChild(h('p', { tx: (visto ? 'Lo sai già: ' : 'Controllando prima di partire, ti accorgi di un problema che non avevi visto: ') + d.nome + '. ' + g.t }));
    var rischio = MODO === 'libera' ? RISCHIO_GUASTO[d.id] : null;
    box.appendChild(h('p', { tx: rischio ? 'Si può sistemare adesso oppure partire lo stesso.' : 'Questo servizio non si può fare così. Devi sistemarlo.' }));
    var az = h('div', { cl: 'riga-btn' });
    az.appendChild(btn(g.fix + ' (' + g.min + ' min)', 'btn-primario', function () {
      S.clock += g.min;
      if (g.carburante) { S.fuel = 100; }
      S.stG[d.id].stato = 'risolto';
      aggHud();
      accetta(q, urgente);
    }));
    if (rischio) {
      az.appendChild(btn('Parti lo stesso', '', function () {
        q.ignora = q.ignora || {};
        q.ignora[d.id] = true;
        S.rischi[rischio] = { q: q, t: S.clock, dove: aNome(S.pos),
          azione: 'è stato scelto «Parti lo stesso» con «' + d.nome + '» da sistemare' };
        accetta(q, urgente);
      }));
    }
    if (!urgente) { az.appendChild(btn('Torna alle richieste', '', function () { listaServizi(); })); }
    box.appendChild(az);
  }

  /* ---------- viaggio ---------- */
  /* ora: facoltativa, per un fatto che avviene durante il viaggio (non alla partenza) */
  function diario(t, ora) {
    var d = $('diario');
    var riga = fmt(ora === undefined ? S.clock : ora) + '  ' + t;
    S.log.push(riga);
    if (!d) { return; }
    d.appendChild(h('li', { tx: riga }));
    d.scrollTop = d.scrollHeight;
    aggHud();
  }
  function avviaViaggio(q) {
    S.modo = 'viaggio';
    var box = $('fase');
    svuota(box);
    titolo('In servizio: ' + (q.tipo === 'attivazione' ? 'attivazione della centrale' : titoloReq(q)));
    box.appendChild(h('ul', { cl: 'diario', id: 'diario', tabindex: '0', 'aria-label': 'Diario del servizio' }));
    box.appendChild(h('div', { id: 'azione' }));
    var v = { q: q, strat: S.strat, i: 0, meteoFatto: false, ritFatto: false, legs: [] };
    if (q.tipo === 'evento' || q.tipo === 'attivazione') { v.legs = [{ da: S.pos, a: q.a, fase: 'andata' }]; }
    else { v.legs = [{ da: S.pos, a: q.da, fase: 'ritiro' }, { da: q.da, a: q.a, fase: 'consegna' }]; }
    if (contiene(q.needs, 'ossigeno')) { S.ossigeno = true; }
    S.qCorr = q;
    diario('Accetti il servizio.');
    eseguiLeg(v);
  }

  function idonei(quando, q, extra) {
    return D.SCENARI.filter(function (s) {
      if (s.quando !== quando || !contiene(s.per, q.tipo)) { return false; }
      if (s.serve && !interseca(s.serve, q.needs)) { return false; }
      if (s.solo) {
        var ok = false;
        if (contiene(s.solo, S.t.meteo.id)) { ok = true; }
        if (contiene(s.solo, 'ritardo') && extra && extra.ritardo) { ok = true; }
        if (!ok) { return false; }
      }
      return true;
    });
  }
  function prendi(lista, n) {
    var perUso = mescola(S.r, lista).sort(function (a, b) { return (S.usati[a.id] || 0) - (S.usati[b.id] || 0); });
    var out = perUso.slice(0, n);
    out.forEach(function (s) { S.usati[s.id] = (S.usati[s.id] || 0) + 1; });
    return out;
  }
  function trova(id) {
    return D.SCENARI.filter(function (s) { return s.id === id; })[0];
  }

  /* catena di scelte: esegue le situazioni una dopo l'altra, poi chiama fine(minuti totali) */
  function catena(lista, ctx, fine) {
    var tot = 0;
    var coda = lista.slice();
    (function prossimo() {
      if (!coda.length) { fine(tot); return; }
      chiedi(coda.shift(), ctx, function (m) { tot += m; prossimo(); });
    }());
  }

  function eseguiLeg(v) {
    var leg = v.legs[v.i];
    var q = v.q;
    /* A1: la barella non fissata si fa sentire alla prima frenata con la persona a bordo */
    if (leg.fase === 'consegna' && conseguenza('A1', q)) { return; }
    var p = percorso(leg.da, leg.a, v.strat);
    S.dove = leg.fase === 'consegna' ? 'in viaggio con la persona a bordo' : 'in viaggio verso ' + (leg.da === leg.a ? postoPreciso(q, leg) + ' ' + aNome(leg.a) : nome(leg.a));
    aggMappa(leg.da, leg.a, p.nodi);
    if (leg.da === leg.a) {
      /* partenza e arrivo nello stesso luogo della mappa: si nomina il posto preciso, non «da X verso X» */
      diario('Parti verso ' + postoPreciso(q, leg) + ', sempre ' + aNome(leg.a) + '. Tempo previsto: ' + p.min + ' minuti.');
    } else {
      diario('Parti ' + prep(leg.da, 'da') + ' verso ' + nome(leg.a) + ', ' + viaTesto(p) + '. Tempo previsto: ' + p.min + ' minuti.');
    }

    /* imprevisti e decisioni del viaggio */
    var lista = [];
    if (q.tipo === 'attivazione') {
      lista.push(trova('attivaavvisi'));
      lista.push(trova('attivazione'));
    }
    if (S.t.meteo.id !== 'sereno' && !v.meteoFatto && S.r() < 0.5) { lista.push(trova('meteo')); v.meteoFatto = true; }
    if (leg.fase === 'consegna' && q.tipo !== 'evento' && S.clock + p.min > q.entro + 4 && !v.ritFatto) {
      lista.push(trova('ritardo')); v.ritFatto = true;
    }
    if (leg.fase === 'consegna' && S.r() < 0.55) { lista = lista.concat(prendi(idonei('viaggio', q).filter(function (s) { return s.id === 'ansia' || s.id === 'ricordo' || s.id === 'peggiora'; }), 1)); }
    var pb = (v.strat === 'rapido' ? 0.3 : 0.12) + (p.traff ? 0.12 : 0);
    if (S.r() < pb) {
      lista = lista.concat(prendi(idonei('viaggio', q).filter(function (s) { return s.id === 'coda' || s.id === 'doppiafila' || s.id === 'telefono'; }), 1));
    }
    lista = lista.slice(0, 3);
    var ctx = titoloCtx(q, leg);
    catena(lista, ctx, function (extra) {
      var tempo = Math.max(1, p.min + extra);
      var consumo = tempo * CONSUMO;
      var fuelPrima = S.fuel;
      S.fuel -= consumo;
      if (S.fuel <= 0) {
        var tVuoto = S.clock + Math.max(0, Math.round(fuelPrima / CONSUMO));
        S.fuel = 12;
        tempo += 25;
        diario('Il serbatoio si svuota: il mezzo resta fermo in attesa del soccorso stradale (25 minuti).', tVuoto);
        punto('s', 0, 'Il carburante è finito: il livello va controllato prima di partire.', 'Carburante esaurito');
        punto('p', 40, 'Il carburante finito ha fatto perdere tempo.', 'Carburante esaurito');
        /* A6: con la persona a bordo, oltre la soglia di gioco il servizio si interrompe */
        if (MODO === 'libera' && leg.fase === 'consegna' && S.clock + tempo - q.entro > D.SOGLIA_A6) {
          S.clock += tempo;
          aggHud();
          interrompiTurno('A6', { t: tVuoto, dove: S.dove, azione: 'il serbatoio si è svuotato' });
          return;
        }
      }
      S.clock += tempo;
      S.pos = leg.a;
      aggMappa(leg.da, leg.a, p.nodi);
      diario('Arrivi ' + prep(leg.a, 'a') + ' alle ' + fmt(S.clock) + ' (' + tempo + ' minuti).');
      arrivo(v, leg);
    });
  }
  function titoloCtx(q, leg) {
    return (q.tipo === 'attivazione' ? 'Attivazione' : etichettaTipo(q)) + ' · ' + (leg.fase === 'ritiro' ? 'verso la persona' : leg.fase === 'consegna' ? 'con la persona a bordo' : 'in viaggio');
  }

  function arrivo(v, leg) {
    var q = v.q;
    if (leg.fase === 'ritiro') {
      S.dove = 'al ritiro ' + aNome(q.da);
      if (S.clock < q.dal) {
        diario('La persona non è ancora pronta: attendi fino alle ' + fmt(q.dal) + '.');
        S.clock = q.dal;
      }
      var sc = prendi(idonei('ritiro', q), 2);
      catena(sc, etichettaTipo(q) + ' · ritiro', function (extra) {
        var c = D.TIPI[q.tipo].carico;
        var caric = Math.max(2, rint(S.r, c[0], c[1]) + extra);
        S.clock += caric;
        diario('Persona sistemata e pronta alla partenza (' + caric + ' minuti).');
        v.i++;
        eseguiLeg(v);
      });
    } else if (leg.fase === 'consegna') {
      var arrDest = S.clock;
      S.dove = 'all\'arrivo ' + aNome(q.a);
      var sc2 = prendi(idonei('arrivo', q), S.r() < 0.5 ? 2 : 1);
      catena(sc2, etichettaTipo(q) + ' · arrivo', function (extra) {
        S.clock += D.TIPI[q.tipo].scarico + extra;
        valutaPuntualita(q, arrDest);
        concludi(v);
      });
    } else if (q.tipo === 'evento') {
      var arrEv = S.clock;
      /* A5: il DAE non pronto si scopre al controllo prima dell'evento */
      if (conseguenza('A5', q)) { return; }
      S.dove = 'all\'evento ' + aNome(q.a);
      if (S.clock < q.entro) { diario('Sei in anticipo: attendi l\'inizio alle ' + fmt(q.entro) + '.'); S.clock = q.entro; }
      var sce = prendi(idonei('evento', q), 2);
      catena(sce, 'Evento · ' + q.nomeEvento, function () {
        S.clock += q.durata;
        diario('L\'evento è finito.');
        valutaPuntualita(q, arrEv);
        concludi(v);
      });
    } else {
      var arrA = S.clock;
      diario('Sei sul posto. Segui le indicazioni della centrale (' + q.durata + ' minuti).');
      S.clock += q.durata;
      valutaPuntualita(q, arrA);
      concludi(v);
    }
  }
  function valutaPuntualita(q, arrivoDest) {
    var late = Math.round(arrivoDest - q.entro);
    var val = late <= 0 ? 100 : late <= 5 ? 80 : late <= 10 ? 60 : late <= 20 ? 35 : 10;
    var testo = (q.tipo === 'attivazione' ? 'Attivazione' : titoloReq(q)) + ': ' + (late <= 0 ? 'arrivo in orario' : 'arrivo con ' + late + ' minuti di ritardo');
    punto('p', val, late <= 0 ? 'In orario.' : 'Ritardo di ' + late + ' minuti: serve pianificare meglio o avvisare prima.', testo);
  }
  function concludi(v) {
    var q = v.q;
    q.stato = 'fatta';
    q.fattaAlle = S.clock;
    S.servizi++;
    S.pos = q.a;
    aggMappa(null, null, null);
    diario('Servizio concluso alle ' + fmt(S.clock) + '.');
    annuncia('Servizio concluso alle ' + fmt(S.clock));
    var az = $('azione');
    svuota(az);
    var ok = btn('Torna alle richieste', 'btn-primario', function () { listaServizi(); });
    az.appendChild(ok);
    fuoco(ok);
  }

  /* situazione con scelta.
     «Libera»: nessun verdetto; la scelta va nel diario e, se è rischiosa, porta alla sua conseguenza.
     «Con aiuto»: il perché arriva subito; dopo un errore il passo si ripropone con le altre risposte. */
  function chiedi(sc, ctxTesto, cb) {
    var az = $('azione');
    if (!az) { az = h('div', { id: 'azione' }); $('fase').appendChild(az); }
    svuota(az);
    var opz = mescola(S.ro, sc.opz);
    var migliore = sc.opz.slice().sort(function (a, b) { return valore(b) - valore(a); })[0];
    var vMax = valore(migliore);
    var wrap = h('div', { cl: 'scelta', role: 'group', 'aria-labelledby': 'sc-t' });
    wrap.appendChild(h('p', { cl: 'ctx', tx: ctxTesto }));
    var tit = h('h3', { id: 'sc-t', tabindex: '-1', tx: sc.testo });
    wrap.appendChild(tit);
    var ul = h('ul', { cl: 'opzioni' });
    var bottoni = [];
    var primo = true;
    var es = null;
    opz.forEach(function (o) {
      var b = h('button', { type: 'button', cl: 'opz', tx: o.t });
      bottoni.push(b);
      clic(b, function () {
        var v = valore(o);
        var giusta = v >= vMax - 10;
        if (primo) {
          primo = false;
          S.reg.push({ t: S.clock, dove: S.dove, sc: sc, o: o, migliore: migliore, v: v, giusta: giusta });
          if (o.s !== undefined) { punto('s', o.s, o.fb, sc.testo); }
          if (o.c !== undefined) { punto('c', o.c, o.fb, sc.testo); }
        }
        var min = o.min || 0;
        if (MODO === 'libera') {
          bottoni.forEach(function (x) { x.setAttribute('disabled', ''); });
          diario(o.t + (min > 0 ? ' (' + min + ' min)' : ''));
          svuota(az);
          if (o.rischio === 'A1') {
            S.rischi.A1 = { q: S.qCorr, t: S.clock, dove: S.dove, o: o };
          } else if (o.rischio) {
            interrompiTurno(o.rischio, { t: S.clock, dove: S.dove, o: o });
            return;
          }
          cb(min);
          return;
        }
        if (es) { wrap.removeChild(es); es = null; }
        if (!giusta) {
          b.setAttribute('disabled', '');
          b.className = 'opz scelta-no';
          es = h('div', { cl: 'esito aiuto', role: 'status' }, [
            h('span', { cl: 'tit', tx: 'Fermiamoci un momento' }), o.fb,
            h('p', { tx: 'Scegli di nuovo: le altre risposte sono ancora lì.' })
          ]);
          wrap.appendChild(es);
          annuncia('Fermiamoci un momento. ' + o.fb + ' Scegli di nuovo.');
          fuoco(tit);
          return;
        }
        bottoni.forEach(function (x) { x.setAttribute('disabled', ''); });
        b.className = 'opz scelta-ok';
        es = h('div', { cl: 'esito bene', role: 'status' }, [h('span', { cl: 'tit', tx: 'Così va bene' }), o.fb]);
        if (min) { es.appendChild(h('p', { tx: (min > 0 ? 'Costa ' : 'Si risparmiano ') + Math.abs(min) + ' minuti.' })); }
        var cont = btn('Continua', 'btn-primario', function () { svuota(az); cb(min); });
        es.appendChild(cont);
        wrap.appendChild(es);
        annuncia('Così va bene. ' + o.fb);
        fuoco(cont);
      });
      ul.appendChild(h('li', null, [b]));
    });
    wrap.appendChild(ul);
    az.appendChild(wrap);
    fuoco(tit);
    annuncia(sc.testo);
  }

  /* ---------- conseguenze e turno interrotto (solo «Libera») ---------- */
  function conseguenza(id, q) {
    var r = S.rischi[id];
    if (!r || (q && r.q !== q)) { return false; }
    delete S.rischi[id];
    if (MODO !== 'libera') {
      diario('Con aiuto: ' + D.CONSEGUENZE[id].diverso);
      return false;
    }
    interrompiTurno(id, r);
    return true;
  }
  function interrompiTurno(id, info) {
    var C = D.CONSEGUENZE[id];
    S.esito = { tipo: 'interrotto', id: id, info: info, ora: S.clock };
    S.modo = 'fermo';
    diario(C.esito);
    $('game').classList.add('fermo');
    var az = $('azione');
    if (!az) { az = h('div', { id: 'azione' }); $('fase').appendChild(az); }
    svuota(az);
    var t = h('h3', { id: 'fermo-t', tabindex: '-1', tx: C.sanitario ? 'Fine della simulazione' : 'Turno interrotto' });
    az.appendChild(h('div', { cl: 'pannello-fermo', role: 'group', 'aria-labelledby': 'fermo-t' }, [
      t,
      h('p', { tx: C.esito }),
      h('p', { cl: 'sostegno', tx: SOSTEGNO }),
      h('p', { tx: 'La scena si ferma qui. Nella pagina che segue ci sono il momento decisivo e il modo di rifarlo.' }),
      btn('Leggi com\'è andata', 'btn-primario', fine)
    ]));
    fuoco(t);
    annuncia(C.esito);
  }

  /* ---------- modalità, pausa, aiuto ---------- */
  function applicaModo() {
    var g = $('game');
    g.classList.remove('modo-libera', 'modo-aiuto');
    g.classList.add('modo-' + MODO);
    var rr = document.querySelectorAll('input[name="modo"], input[name="modo-p"]');
    for (var i = 0; i < rr.length; i++) { rr[i].checked = rr[i].value === MODO; }
  }
  function apriFinestra(d) {
    if (d.open) { return; }
    if (typeof d.showModal === 'function') { d.showModal(); } else { d.setAttribute('open', ''); }
  }
  function chiudiFinestra(d) {
    if (typeof d.close === 'function') { d.close(); } else { d.removeAttribute('open'); }
  }

  function valore(o) {
    var n = 0, s = 0;
    if (o.s !== undefined) { s += o.s; n++; }
    if (o.c !== undefined) { s += o.c; n++; }
    return n ? s / n : 50;
  }

  /* ---------- fase 3: rientro e ripristino ---------- */
  function rientra() {
    if (S.pos !== 'sede') {
      var p = percorso(S.pos, 'sede', 'rapido');
      S.modo = 'viaggio';
      var box = $('fase');
      svuota(box);
      titolo('Rientro in sede');
      box.appendChild(h('ul', { cl: 'diario', id: 'diario', tabindex: '0', 'aria-label': 'Diario del rientro' }));
      box.appendChild(h('div', { id: 'azione' }));
      aggMappa(S.pos, 'sede', p.nodi);
      diario('Rientri in sede, ' + viaTesto(p) + '. Tempo previsto: ' + p.min + ' minuti.');
      S.fuel = Math.max(5, S.fuel - p.min * CONSUMO);
      S.clock += p.min;
      S.pos = 'sede';
      aggMappa(null, null, null);
      diario('Sei in sede alle ' + fmt(S.clock) + '.');
    }
    var late = Math.max(0, S.clock - D.TURNO.fine);
    punto('p', late <= 10 ? 100 : late <= 30 ? 70 : 40, late <= 10 ? 'Rientro in sede in orario.' : 'Rientro in sede con ' + late + ' minuti di ritardo sul turno.', 'Rientro in sede');
    var az = $('azione');
    if (az) {
      var b = btn('Passa al ripristino', 'btn-primario', faseRipristino);
      az.appendChild(b); fuoco(b);
    } else { faseRipristino(); }
  }

  function faseRipristino() {
    S.modo = 'ripristino';
    S.dove = 'in sede, a fine turno';
    mappaVisibile(false);
    titolo('Fine turno: rimetti a posto il mezzo');
    var box = $('fase');
    svuota(box);
    box.appendChild(h('p', { tx: 'Prima di andare a casa il mezzo deve essere pronto per chi viene dopo di te. Tocca ogni compito per farlo.' }));
    var segnalati = D.DOTAZIONI.some(function (d) { return S.guasti[d.id] && S.stG[d.id].stato !== 'risolto' && S.guasti[d.id].blocca; });
    S.compiti = D.RIPRISTINO.filter(function (c) {
      if (c.sempre) { return true; }
      if (c.quando === 'carburante') { return S.fuel < 60; }
      if (c.quando === 'ossigeno') { return S.ossigeno; }
      if (c.quando === 'segnala') { return segnalati; }
      return false;
    });
    var ul = h('ul', { cl: 'passi' });
    S.compiti.forEach(function (c) {
      var b = h('button', { type: 'button', cl: 'passo', 'data-c': c.id, tx: c.t + ' (' + c.min + ' min)' });
      clic(b, function () { faiCompito(c, b); });
      ul.appendChild(h('li', null, [b]));
    });
    box.appendChild(ul);
    box.appendChild(h('div', { id: 'azione' }));
    box.appendChild(h('p', { id: 'rip-msg', 'aria-live': 'polite' }));
    box.appendChild(btn('Chiudi il turno', 'btn-giallo', chiudi));
  }
  function faiCompito(c, b) {
    if (S.ripr[c.id]) { return; }
    function fatto(v, fb) {
      S.ripr[c.id] = true;
      S.clock += c.min;
      b.className = 'passo fatto';
      b.setAttribute('data-n', '✓');
      var asse = c.c ? 'c' : 's';
      punto(asse, v, fb, c.t);
      aggHud();
      annuncia('Fatto: ' + c.t);
    }
    if (c.id === 'foglio') {
      chiedi({
        testo: 'Hai compilato il foglio di servizio: contiene dati delle persone trasportate. Dove lo metti?',
        opz: [
          { t: 'Lo riponi nell\'apposito raccoglitore in sede.', c: 100, fb: 'I fogli con dati personali restano in sede, al sicuro.' },
          { t: 'Lo lasci sul sedile: lo vedrà il turno dopo.', c: 10, fb: 'Un foglio con dati personali sul sedile può finire in mani sbagliate.' },
          { t: 'Lo fotografi e lo mandi nella chat dei volontari, così lo hanno tutti.', c: 0, fb: 'I dati delle persone non si condividono in chat: sono riservati.' }
        ]
      }, 'Fine turno', function () { fatto(100, 'Foglio compilato.'); });
    } else {
      fatto(100, 'Compito svolto.');
    }
  }
  function chiudi() {
    var mancano = S.compiti.filter(function (c) { return !S.ripr[c.id]; });
    var msg = $('rip-msg');
    if (mancano.length && !S.chiusuraAvvisata) {
      S.chiusuraAvvisata = true;
      msg.textContent = 'Mancano ancora dei compiti (' + mancano.length + '). Se chiudi adesso li lasci a chi viene dopo di te. Tocca di nuovo «Chiudi il turno» per chiudere comunque.';
      annuncia(msg.textContent);
      return;
    }
    mancano.forEach(function (c) {
      punto(c.c ? 'c' : 's', 20, 'Compito lasciato indietro: «' + c.t + '».', c.t);
    });
    fine();
  }

  /* ---------- fine ---------- */
  function senzaPunto(x) { return x.replace(/[.\s]+$/, ''); }
  function maiusc(x) { return x.charAt(0).toUpperCase() + x.slice(1); }
  function momento(t, dove, azione) {
    return 'Alle ' + fmt(t) + ', ' + dove + '. ' + maiusc(azione) + '.';
  }
  function plurale(n, uno, molti) { return n === 1 ? uno : n + ' ' + molti; }

  /* esito del turno e testi del blocco principale della schermata di fine */
  function bloccoFine() {
    var es = S.esito, C, info, x;
    if (es && es.tipo === 'interrotto') {
      C = D.CONSEGUENZE[es.id];
      info = es.info;
      return {
        tipo: 'interrotto', id: es.id, t: info.t, esito: C.esito,
        momento: momento(info.t, info.dove, info.o ? 'è stata scelta «' + senzaPunto(info.o.t) + '»' : info.azione),
        diverso: C.diverso, perche: (info.o && info.o.pq) || C.perche, f: C.f, ricorda: C.ricorda
      };
    }
    /* «da rivedere» (non è una sconfitta): pochi servizi e richieste lasciate senza risposta, oppure nessun servizio */
    if (S.servizi < D.SERVIZI_MINIMI && (S.servizi === 0 || S.scadute > 0)) {
      x = D.DA_RIVEDERE.pochi;
      return {
        tipo: 'rivedere', t: S.clock,
        esito: 'Turno chiuso senza interruzioni, ma con ' + (S.servizi ? 'un solo servizio fatto' : 'nessun servizio fatto') + '.',
        momento: 'Alle ' + fmt(S.clock) + ' il turno è stato chiuso: servizi fatti ' + S.servizi + ' su ' + S.req.length + ' richieste.',
        diverso: x.diverso, perche: x.perche, f: x.f, ricorda: x.ricorda
      };
    }
    var esito = 'Turno chiuso senza interruzioni: ' + S.servizi + ' servizi fatti su ' + S.req.length + ' richieste.';
    var errori = S.reg.filter(function (r) { return r.o && !r.giusta; }).sort(function (a, b) { return a.v - b.v; });
    if (errori.length) {
      x = errori[0];
      C = x.o.rischio ? D.CONSEGUENZE[x.o.rischio] : null;
      return {
        tipo: 'chiuso', t: x.t, esito: esito, reg: x,
        momento: momento(x.t, x.dove, 'è stata scelta «' + senzaPunto(x.o.t) + '»'),
        diverso: C ? C.diverso : (x.migliore.d || 'Scegliere: «' + senzaPunto(x.migliore.t) + '».'),
        perche: senzaPunto(x.o.pq || (C ? C.perche : x.o.fb)) + '.', f: C ? C.f : 'buona pratica',
        ricorda: C ? C.ricorda : (x.migliore.r || x.migliore.fb)
      };
    }
    if (S.scadute > 0) {
      x = D.DA_RIVEDERE.scadute;
      return {
        tipo: 'chiuso', t: S.primaScaduta.t, esito: esito,
        momento: 'Alle ' + fmt(S.primaScaduta.t) + ' la richiesta «' + titoloReq(S.primaScaduta.q) + '» è scaduta senza risposta.',
        diverso: x.diverso, perche: x.perche, f: x.f, ricorda: x.ricorda
      };
    }
    /* nessun errore: si mostra un momento fatto bene, con una risposta abbastanza breve da stare in una frase */
    var buone = S.reg.filter(function (r) { return r.o && r.v === 100 && r.o.t.split(/\s+/).length <= 14; });
    var critiche = buone.filter(function (r) { return r.sc.opz.some(function (o) { return o.rischio; }); });
    x = critiche[0] || buone[0];
    if (x) {
      var ris = x.sc.opz.filter(function (o) { return o.rischio; })[0];
      return {
        tipo: 'chiuso', t: x.t, esito: esito, reg: x,
        momento: momento(x.t, x.dove, 'è stata scelta «' + senzaPunto(x.o.t) + '»'),
        diverso: 'Niente: lo stesso metodo vale per il prossimo turno.',
        perche: senzaPunto(x.o.fb) + '.', f: 'buona pratica',
        ricorda: ris ? D.CONSEGUENZE[ris.rischio].ricorda : 'Controllo, prudenza e rispetto per la persona: dall\'inizio alla fine del turno.'
      };
    }
    return {
      tipo: 'chiuso', t: S.clock, esito: esito,
      momento: 'Alle ' + fmt(S.clock) + ' il turno si è chiuso in sede con ' + S.servizi + ' servizi fatti.',
      diverso: 'Niente: lo stesso metodo vale per il prossimo turno.',
      perche: 'Il controllo del mezzo e la cura della persona tengono insieme tutto il turno.', f: 'buona pratica',
      ricorda: 'Controllo, prudenza e rispetto per la persona: dall\'inizio alla fine del turno.'
    };
  }

  function sezione(titoloSez, kids) {
    return h('details', { cl: 'apri' }, [h('summary', { tx: titoloSez })].concat(kids));
  }

  /* linea del tempo: al massimo 6 marcatori, sempre con l'elenco testuale accanto */
  function lineaTempo(bf) {
    var fineT = S.esito ? S.esito.ora : S.clock;
    var m = [{ t: D.TURNO.inizio, l: 'Inizio turno, in sede' }];
    S.req.filter(function (q) { return q.stato === 'fatta'; }).slice(0, 3).forEach(function (q) {
      m.push({ t: q.fattaAlle, l: 'Servizio concluso: ' + titoloReq(q) });
    });
    m.push({ t: bf.t, l: 'Il momento decisivo', dec: true });
    m.push({ t: fineT, l: bf.tipo === 'interrotto' ? 'Turno interrotto' : 'Turno chiuso' });
    m.sort(function (a, b) { return a.t - b.t; });
    var t0 = D.TURNO.inizio, t1 = Math.max(D.TURNO.fine, fineT);
    var svg = document.createElementNS(SVGNS, 'svg');
    svg.setAttribute('viewBox', '0 0 600 64');
    svg.setAttribute('class', 'tempo-svg');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    svg.appendChild(sv('line', { x1: 20, y1: 40, x2: 580, y2: 40, 'class': 'tempo-asse' }));
    [t0, D.TURNO.fine].forEach(function (tt) {
      var xx = 20 + 560 * (tt - t0) / (t1 - t0);
      var et = sv('text', { x: xx, y: 60, 'text-anchor': 'middle', 'class': 'tempo-ora' });
      et.textContent = fmt(tt);
      svg.appendChild(et);
    });
    var ol = h('ol', { cl: 'tempo-elenco' });
    m.forEach(function (k, i) {
      var xx = 20 + 560 * (k.t - t0) / (t1 - t0);
      svg.appendChild(sv('circle', { cx: xx, cy: 40, r: k.dec ? 9 : 7, 'class': k.dec ? 'tempo-dec' : 'tempo-pt' }));
      var n = sv('text', { x: xx, y: 24 - (i % 2) * 10, 'text-anchor': 'middle', 'class': 'tempo-n' });
      n.textContent = String(i + 1);
      svg.appendChild(n);
      ol.appendChild(h('li', { tx: fmt(k.t) + ': ' + k.l }));
    });
    return h('div', { cl: 'tempo' }, [svg, ol]);
  }

  function attestato() {
    var oggi = new Date();
    var data = (oggi.getDate() < 10 ? '0' : '') + oggi.getDate() + '/' + (oggi.getMonth() < 9 ? '0' : '') + (oggi.getMonth() + 1) + '/' + oggi.getFullYear();
    var nomeEl = h('strong', { tx: 'Chi ha giocato questo turno' });
    var inp = h('input', { type: 'text', id: 'att-nome', maxlength: '60', autocomplete: 'off' });
    inp.addEventListener('input', function () { nomeEl.textContent = inp.value.trim() || 'Chi ha giocato questo turno'; });
    return h('section', { cl: 'attestato-box', 'aria-labelledby': 'att-t' }, [
      h('h3', { id: 'att-t', tx: 'Attestato di partecipazione' }),
      h('p', { tx: 'L\'attestato non dipende dall\'esito: vale per aver giocato un turno simulato.' }),
      h('p', { cl: 'campo' }, [h('label', { 'for': 'att-nome', tx: 'Nome sull\'attestato (facoltativo: non viene salvato né inviato)' }), inp]),
      h('div', { id: 'attestato', cl: 'attestato' }, [
        h('p', { cl: 'att-tit', tx: 'Attestato di partecipazione' }),
        h('p', null, [nomeEl, ' ha partecipato a «In ambulanza», un turno simulato da volontario della Misericordia di Ariccia.']),
        h('p', { tx: 'Data: ' + data }),
        h('p', { cl: 'att-nota', tx: 'Gioco educativo: non sostituisce la formazione dei volontari.' })
      ]),
      btn('Stampa l\'attestato', '', function () {
        document.body.classList.add('stampa-att');
        window.print();
        window.setTimeout(function () { document.body.classList.remove('stampa-att'); }, 500);
      })
    ]);
  }

  function riprova(conAiuto) {
    if (conAiuto) { MODO = 'aiuto'; }
    nuovoTurno({ seme: S.t.seme, n: S.n, tentativo: S.tentativo + 1, errorePrima: S.esito ? S.esito.id : null });
  }

  function fine() {
    $('game').classList.remove('fermo');
    var bf = bloccoFine();
    var s = media(S.punti.s), p = media(S.punti.p), c = media(S.punti.c);
    var vs = s === null ? 0 : s, vp = p === null ? 0 : p, vc = c === null ? 0 : c;
    mostra('end');
    $('end').setAttribute('data-esito', bf.tipo);
    var C = bf.id ? D.CONSEGUENZE[bf.id] : null;
    $('t-fine').textContent = bf.tipo === 'interrotto' ? (C.sanitario ? 'Fine della simulazione' : 'Turno interrotto') : 'Turno chiuso';
    var e = $('fine-contenuto');
    svuota(e);
    e.appendChild(h('p', { cl: 'verdetto' + (bf.tipo === 'chiuso' ? '' : ' neutro'), tx: bf.esito }));
    var sostegno = bf.tipo !== 'chiuso';
    if (sostegno) { e.appendChild(h('p', { cl: 'sostegno', tx: SOSTEGNO })); }

    var box = h('div', { cl: 'decisivo' });
    [['Il momento decisivo', bf.momento], ['Che cosa fare di diverso', bf.diverso],
     ['Perché', senzaPunto(bf.perche) + ' (' + bf.f + ').'], ['Da ricordare', bf.ricorda]].forEach(function (x, i) {
      box.appendChild(h('h3', { tx: x[0] }));
      box.appendChild(h('p', { cl: i === 3 ? 'ricorda' : null, tx: x[1] }));
    });
    e.appendChild(box);

    var ripetuto = bf.tipo === 'interrotto' && S.errorePrima === bf.id;
    if (ripetuto) { e.appendChild(h('p', { cl: 'nota-aiuto', tx: 'Lo stesso momento si è ripetuto. Con aiuto il perché arriva subito, a ogni passo.' })); }
    var az = h('div', { cl: 'riga-btn' });
    az.appendChild(btn('Riprova lo stesso caso', ripetuto ? '' : 'btn-primario', function () { riprova(false); }));
    if (bf.tipo !== 'chiuso' && MODO === 'libera') {
      az.appendChild(btn('Riprova con aiuto', ripetuto ? 'btn-primario' : '', function () { riprova(true); }));
    }
    az.appendChild(btn('Nuovo caso', '', function () { nuovoTurno(); }));
    e.appendChild(az);

    /* con il sostegno già sotto il verdetto non si ripetono le stesse idee (meglio possibile, adulto di fiducia) */
    e.appendChild(h('p', { cl: 'chiusura', tx: sostegno ? 'Non sempre basta: l\'esito dipende da molti fattori, non solo da chi aiuta.' : 'Nella realtà i soccorritori fanno tutto il possibile. Non sempre basta. Non è mai colpa di chi ha aiutato. L\'esito dipende da molti fattori, non solo da chi aiuta.' }));
    e.appendChild(h('p', { cl: 'piccolo' }, [
      (sostegno ? '' : 'Se questo ti ha fatto pensare a qualcosa che ti è successo, parlane con un adulto di cui ti fidi. ') + 'Per imparare davvero: ',
      h('a', { href: '/servizi/formazione/', tx: 'i corsi di primo soccorso e BLSD della Misericordia di Ariccia' }), '.'
    ]));

    /* sezioni da aprire */
    var tutti = S.punti.s.concat(S.punti.p, S.punti.c);
    var altri = [];
    var visti = {};
    if (bf.reg) { visti[bf.reg.o.fb] = 1; }
    S.reg.filter(function (r) { return r.o && !r.giusta && r !== bf.reg; }).sort(function (a, b) { return a.v - b.v; }).forEach(function (r) {
      if (altri.length < 3 && !visti[r.o.fb] && !(bf.tipo === 'interrotto' && r.o.rischio === bf.id)) {
        visti[r.o.fb] = 1;
        altri.push(fmt(r.t) + ', ' + r.dove + ': «' + senzaPunto(r.o.t) + '». ' + r.o.fb);
      }
    });
    tutti.filter(function (x) { return x.v <= 40 && x.fb; }).sort(function (a, b) { return a.v - b.v; }).forEach(function (x) {
      if (altri.length < 3 && !visti[x.fb]) { visti[x.fb] = 1; altri.push((x.testo ? x.testo + ': ' : '') + x.fb); }
    });
    if (altri.length) {
      var ul = h('ul', { cl: 'elenco' });
      altri.forEach(function (x) { ul.appendChild(h('li', { tx: x })); });
      e.appendChild(sezione('Altri momenti da rivedere (' + altri.length + ')', [ul]));
    }
    var bene = mescola(S.ro, tutti.filter(function (x) { return x.v === 100 && x.testo && x.fb; }));
    var visti2 = {}, elencoBene = [];
    bene.forEach(function (x) { if (elencoBene.length < 3 && !visti2[x.fb]) { visti2[x.fb] = 1; elencoBene.push(x); } });
    if (elencoBene.length) {
      var ul2 = h('ul', { cl: 'elenco' });
      elencoBene.forEach(function (x) { ul2.appendChild(h('li', { tx: x.testo + ': ' + x.fb })); });
      e.appendChild(sezione('Cose fatte bene (' + elencoBene.length + ')', [ul2]));
    }
    e.appendChild(sezione('Linea del tempo', [lineaTempo(bf)]));
    var ul3 = h('ul', { cl: 'diario diario-tutto' });
    S.log.forEach(function (x) { ul3.appendChild(h('li', { tx: x })); });
    e.appendChild(sezione('Diario completo del turno', [ul3]));
    var gr = h('div', { cl: 'fine-griglia' });
    [['Sicurezza', vs], ['Puntualità', vp], ['Cura della persona', vc]].forEach(function (x) {
      var b = h('div', { cl: 'b' }, [h('div')]);
      b.firstChild.style.width = x[1] + '%';
      gr.appendChild(h('div', { cl: 'pagella' }, [h('span', { cl: 'hud-et', tx: x[0] }), h('span', { cl: 'n', tx: String(x[1]) + ' / 100' }), b]));
    });
    e.appendChild(sezione(MODO === 'aiuto' ? 'Il turno in numeri' : 'Pagella del turno', [gr, h('p', { tx: 'Servizi completati: ' + S.servizi + ' su ' + S.req.length + ' richieste. Rifiutate avvisando: ' + S.rifiutate + '. Scadute senza risposta: ' + S.scadute + '. Turno chiuso alle ' + fmt(S.esito ? S.esito.ora : S.clock) + '.' })]));

    e.appendChild(attestato());
    e.appendChild(h('div', { cl: 'invito' }, [
      h('h3', { tx: 'Vuoi farlo davvero?' }),
      h('p', { tx: 'Nella vita vera i volontari della Misericordia sono persone comuni: non serve nessuna competenza particolare, la formazione la facciamo insieme.' }),
      h('p', null, [h('a', { href: '/diventa-volontario/', tx: 'Scopri come diventare volontario' })])
    ]));
    e.appendChild(h('p', null, [h('a', { cl: 'btn', href: '/', tx: 'Torna al sito' })]));
    var t = $('t-fine');
    fuoco(t);
    annuncia($('t-fine').textContent + '. ' + bf.esito);
  }

  /* ---------- avvio ---------- */
  function init() {
    var qs = window.location.search.match(/[?&]seme=(\d+)/);
    if (qs) { seedProve = parseInt(qs[1], 10) >>> 0; }
    var n = leggiN();
    $('turni-giocati').textContent = n ? 'Turni giocati finora su questo dispositivo: ' + n + '.' : '';
    clic($('b-inizia'), function () {
      var r = document.querySelector('input[name="modo"]:checked');
      MODO = r && r.value === 'libera' ? 'libera' : 'aiuto';
      nuovoTurno();
    });
    /* pausa e aiuto: sempre disponibili durante il turno; Esc apre la pausa */
    var dp = $('d-pausa'), da = $('d-aiuto');
    var ul = $('regole');
    D.REGOLE.forEach(function (x) { ul.appendChild(h('li', { tx: x })); });
    clic($('b-pausa'), function () { applicaModo(); apriFinestra(dp); });
    clic($('b-aiuto'), function () { apriFinestra(da); });
    clic($('b-riprendi'), function () { chiudiFinestra(dp); });
    clic($('b-chiudi-aiuto'), function () { chiudiFinestra(da); });
    var rr = document.querySelectorAll('input[name="modo-p"]');
    for (var i = 0; i < rr.length; i++) {
      rr[i].addEventListener('change', function (ev) {
        MODO = ev.target.value === 'aiuto' ? 'aiuto' : 'libera';
        applicaModo();
        annuncia(MODO === 'aiuto' ? 'Modalità con aiuto.' : 'Modalità libera.');
      });
    }
    document.addEventListener('keydown', function (ev) {
      if ((ev.key === 'Escape' || ev.key === 'Esc') && !$('game').hidden && !dp.open && !da.open) {
        ev.preventDefault();
        applicaModo();
        apriFinestra(dp);
      }
    });
  }
  init();
}());
