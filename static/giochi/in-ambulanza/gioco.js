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
  }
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
  function mappaVisibile(on) {
    $('blocco-mappa').hidden = !on;
    $('layout').className = 'layout' + (on ? ' con-mappa' : '');
  }
  function costruisciMappa() {
    var m = $('mappa');
    svuota(m);
    var NS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'strade');
    svg.setAttribute('viewBox', '0 0 100 100');
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.setAttribute('aria-hidden', 'true');
    D.STRADE.forEach(function (e) {
      var l = document.createElementNS(NS, 'line');
      l.setAttribute('x1', D.LUOGHI[e[0]].x); l.setAttribute('y1', D.LUOGHI[e[0]].y);
      l.setAttribute('x2', D.LUOGHI[e[1]].x); l.setAttribute('y2', D.LUOGHI[e[1]].y);
      svg.appendChild(l);
    });
    var pl = document.createElementNS(NS, 'polyline');
    pl.setAttribute('id', 'rotta');
    svg.appendChild(pl);
    m.appendChild(svg);
    Object.keys(D.LUOGHI).forEach(function (k) {
      var L = D.LUOGHI[k];
      var b = h('button', { type: 'button', cl: 'luogo ' + (L.tipo === 'ospedale' ? 'osp' : L.tipo === 'sede' ? 'sede' : ''),
        'data-id': k, 'aria-label': L.nome }, [h('span', { cl: 'pt' }), h('span', { cl: 'et', tx: L.breve })]);
      b.style.left = L.x + '%';
      b.style.top = L.y + '%';
      clic(b, function () { infoLuogo(k); });
      m.appendChild(b);
    });
    var mz = h('div', { cl: 'mezzo', id: 'mezzo', 'aria-hidden': 'true' });
    var svg2 = document.createElementNS(NS, 'svg');
    svg2.setAttribute('viewBox', '0 0 160 84');
    svg2.setAttribute('focusable', 'false');
    var us = document.createElementNS(NS, 'use');
    us.setAttribute('href', '#ambulanza');
    svg2.appendChild(us);
    mz.appendChild(svg2);
    m.appendChild(mz);
    aggMappa(null, null, null);
  }
  function aggMappa(ritiro, arrivo, rotta) {
    var mz = $('mezzo');
    if (mz && S) {
      mz.style.left = D.LUOGHI[S.pos].x + '%';
      mz.style.top = D.LUOGHI[S.pos].y + '%';
    }
    var bs = $('mappa').querySelectorAll('.luogo');
    for (var i = 0; i < bs.length; i++) {
      var id = bs[i].getAttribute('data-id');
      var c = 'luogo ' + (D.LUOGHI[id].tipo === 'ospedale' ? 'osp ' : D.LUOGHI[id].tipo === 'sede' ? 'sede ' : '');
      if (S && moltNodo(id) > 1 && D.LUOGHI[id].tipo === 'comune') { c += 'traffico '; }
      if (id === ritiro) { c += 'ritiro '; }
      if (id === arrivo) { c += 'arrivo '; }
      bs[i].className = c;
    }
    var pl = $('rotta');
    if (pl) {
      pl.setAttribute('points', (rotta || []).map(function (n) { return D.LUOGHI[n].x + ',' + D.LUOGHI[n].y; }).join(' '));
    }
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
  function nuovoTurno() {
    var base;
    if (seedProve !== null) { base = seedProve; seedProve = seedProve + 1; }
    else {
      var a = new Uint32Array(1);
      if (window.crypto && window.crypto.getRandomValues) { window.crypto.getRandomValues(a); base = a[0]; }
      else { base = Math.floor(Math.random() * 4294967296); }
    }
    var t = sceltaTurno(base >>> 0);
    var st = leggiStorico();
    st.push(t.firma);
    salvaStorico(st);
    var n = leggiN() + 1;
    salvaN(n);
    S = {
      t: t, n: n, clock: D.TURNO.inizio, pos: 'sede', fuel: t.carb, r: creaRng(t.seme ^ 0x5bd1e995),
      punti: { s: [], p: [], c: [] }, usati: {}, stG: {}, req: t.richieste, att: t.att,
      guasti: t.guasti, servizi: 0, rifiutate: 0, scadute: 0, ossigeno: false, strat: 'rapido',
      modo: 'check', ripr: {}, chiusuraAvvisata: false
    };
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
      else { punto('s', g.grave ? 0 : 50, 'Non l\'hai controllato: «' + d.nome + '». ' + g.t, testo); }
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
    mescola(S.r, D.IGIENE.map(function (t, i) { return i; })).forEach(function (i) {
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
        punto('p', 45, 'La richiesta «' + titoloReq(q) + '» è scaduta senza una risposta: se non puoi farla, rifiutala subito avvisando la centrale.', 'Richiesta senza risposta');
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
    punto('c', 85, 'Hai avvisato la centrale, così la persona può essere aiutata da un altro mezzo.', 'Richiesta rifiutata');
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
      return g && g.blocca && contiene(tag, g.blocca) && S.stG[d.id].stato !== 'risolto';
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
    box.appendChild(h('p', { tx: 'Questo servizio non si può fare così. Devi sistemarlo.' }));
    var az = h('div', { cl: 'riga-btn' });
    az.appendChild(btn(g.fix + ' (' + g.min + ' min)', 'btn-primario', function () {
      S.clock += g.min;
      if (g.carburante) { S.fuel = 100; }
      S.stG[d.id].stato = 'risolto';
      aggHud();
      accetta(q, urgente);
    }));
    if (!urgente) { az.appendChild(btn('Torna alle richieste', '', function () { listaServizi(); })); }
    box.appendChild(az);
  }

  /* ---------- viaggio ---------- */
  function diario(t) {
    var d = $('diario');
    if (!d) { return; }
    d.appendChild(h('li', { tx: fmt(S.clock) + '  ' + t }));
    d.scrollTop = d.scrollHeight;
    aggHud();
  }
  function avviaViaggio(q) {
    S.modo = 'viaggio';
    var box = $('fase');
    svuota(box);
    titolo('In servizio: ' + (q.tipo === 'attivazione' ? 'attivazione della centrale' : titoloReq(q)));
    box.appendChild(h('ul', { cl: 'diario', id: 'diario', 'aria-label': 'Diario del servizio' }));
    box.appendChild(h('div', { id: 'azione' }));
    var v = { q: q, strat: S.strat, i: 0, meteoFatto: false, ritFatto: false, legs: [] };
    if (q.tipo === 'evento' || q.tipo === 'attivazione') { v.legs = [{ da: S.pos, a: q.a, fase: 'andata' }]; }
    else { v.legs = [{ da: S.pos, a: q.da, fase: 'ritiro' }, { da: q.da, a: q.a, fase: 'consegna' }]; }
    if (contiene(q.needs, 'ossigeno')) { S.ossigeno = true; }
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
    var p = percorso(leg.da, leg.a, v.strat);
    aggMappa(leg.da, leg.a, p.nodi);
    diario('Parti ' + prep(leg.da, 'da') + ' verso ' + nome(leg.a) + ', ' + viaTesto(p) + '. Tempo previsto: ' + p.min + ' minuti.');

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
    if (leg.fase === 'consegna' && S.r() < 0.55) { lista = lista.concat(prendi(idonei('viaggio', q).filter(function (s) { return s.id === 'ansia' || s.id === 'ricordo'; }), 1)); }
    var pb = (v.strat === 'rapido' ? 0.3 : 0.12) + (p.traff ? 0.12 : 0);
    if (S.r() < pb) {
      lista = lista.concat(prendi(idonei('viaggio', q).filter(function (s) { return s.id === 'coda' || s.id === 'doppiafila' || s.id === 'telefono'; }), 1));
    }
    lista = lista.slice(0, 3);
    var ctx = titoloCtx(q, leg);
    catena(lista, ctx, function (extra) {
      var tempo = Math.max(1, p.min + extra);
      var consumo = tempo * CONSUMO;
      S.fuel -= consumo;
      if (S.fuel <= 0) {
        S.fuel = 12;
        tempo += 25;
        diario('Il serbatoio si svuota: resti fermo e aspetti il soccorso stradale (25 minuti).');
        punto('s', 0, 'Sei rimasto senza carburante: il livello va controllato prima di partire.', 'Carburante esaurito');
        punto('p', 40, 'Il carburante finito ti ha fatto perdere tempo.', 'Carburante esaurito');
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
      var sc2 = prendi(idonei('arrivo', q), S.r() < 0.5 ? 2 : 1);
      catena(sc2, etichettaTipo(q) + ' · arrivo', function (extra) {
        S.clock += D.TIPI[q.tipo].scarico + extra;
        valutaPuntualita(q, arrDest);
        concludi(v);
      });
    } else if (q.tipo === 'evento') {
      var arrEv = S.clock;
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
    punto('p', val, late <= 0 ? 'In orario.' : 'Ritardo di ' + late + ' minuti: più avanti pianifica meglio o avvisa prima.', testo);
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

  /* situazione con scelta */
  function chiedi(sc, ctxTesto, cb) {
    var az = $('azione');
    if (!az) { az = h('div', { id: 'azione' }); $('fase').appendChild(az); }
    svuota(az);
    var opz = mescola(S.r, sc.opz);
    var migliore = sc.opz.slice().sort(function (a, b) { return valore(b) - valore(a); })[0];
    var wrap = h('div', { cl: 'scelta', role: 'group', 'aria-labelledby': 'sc-t' });
    wrap.appendChild(h('p', { cl: 'ctx', tx: ctxTesto }));
    var tit = h('h3', { id: 'sc-t', tabindex: '-1', tx: sc.testo });
    wrap.appendChild(tit);
    var ul = h('ul', { cl: 'opzioni' });
    var bottoni = [];
    opz.forEach(function (o) {
      var b = h('button', { type: 'button', cl: 'opz', tx: o.t });
      bottoni.push(b);
      clic(b, function () {
        bottoni.forEach(function (x) { x.setAttribute('disabled', ''); });
        var v = valore(o);
        b.className = 'opz ' + (v >= 80 ? 'scelta-ok' : v >= 45 ? 'scelta-md' : 'scelta-ko');
        if (o.s !== undefined) { punto('s', o.s, o.fb, sc.testo); }
        if (o.c !== undefined) { punto('c', o.c, o.fb, sc.testo); }
        var min = o.min || 0;
        var tt = v >= 80 ? 'Ottima scelta' : v >= 45 ? 'Si poteva fare meglio' : 'Scelta rischiosa';
        var es = h('div', { cl: 'esito ' + (v >= 80 ? 'bene' : v >= 45 ? 'medio' : 'male'), role: 'status' }, [
          h('span', { cl: 'tit', tx: tt }), o.fb
        ]);
        if (min) { es.appendChild(h('p', { tx: (min > 0 ? 'Costa ' : 'Risparmi ') + Math.abs(min) + ' minuti.' })); }
        if (valore(migliore) > v + 10) {
          es.appendChild(h('p', { tx: 'La scelta migliore era: «' + migliore.t + '»' }));
        }
        var cont = btn('Continua', 'btn-primario', function () { svuota(az); cb(min); });
        es.appendChild(cont);
        wrap.appendChild(es);
        annuncia(tt + '. ' + o.fb);
        fuoco(cont);
      });
      ul.appendChild(h('li', null, [b]));
    });
    wrap.appendChild(ul);
    az.appendChild(wrap);
    fuoco(tit);
    annuncia(sc.testo);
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
      box.appendChild(h('ul', { cl: 'diario', id: 'diario' }));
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
      msg.textContent = 'Mancano ancora dei compiti (' + mancano.length + '). Se chiudi adesso li lasci a chi viene dopo di te. Tocca di nuovo "Chiudi il turno" per chiudere comunque.';
      annuncia(msg.textContent);
      return;
    }
    mancano.forEach(function (c) {
      punto(c.c ? 'c' : 's', 20, 'Compito lasciato indietro: «' + c.t + '».', c.t);
    });
    fine();
  }

  /* ---------- fine ---------- */
  function fine() {
    var s = media(S.punti.s), p = media(S.punti.p), c = media(S.punti.c);
    var vs = s === null ? 0 : s, vp = p === null ? 0 : p, vc = c === null ? 0 : c;
    var m = Math.round((vs + vp + vc) / 3);
    var verdetto = m >= 85 ? 'Equipaggio affidabile' : m >= 70 ? 'Buon turno' : m >= 50 ? 'Turno da rivedere' : 'Serve più esercizio';
    if (S.servizi < 2 && m >= 50) { verdetto = 'Turno da rivedere: hai fatto pochi servizi'; }
    mostra('end');
    var e = $('fine-contenuto');
    svuota(e);
    e.appendChild(h('p', { cl: 'verdetto', tx: verdetto }));
    var gr = h('div', { cl: 'fine-griglia' });
    [['Sicurezza', vs], ['Puntualità', vp], ['Cura della persona', vc]].forEach(function (x) {
      var b = h('div', { cl: 'b' }, [h('div')]);
      b.firstChild.style.width = x[1] + '%';
      gr.appendChild(h('div', { cl: 'pagella' }, [h('span', { cl: 'hud-et', tx: x[0] }), h('span', { cl: 'n', tx: String(x[1]) + ' / 100' }), b]));
    });
    e.appendChild(gr);
    e.appendChild(h('p', { tx: 'Servizi completati: ' + S.servizi + ' su ' + S.req.length + ' richieste' + (S.att && S.att.stato === 'accettata' ? ', più l\'attivazione della centrale' : '') + '. Rifiutate avvisando: ' + S.rifiutate + '. Scadute senza risposta: ' + S.scadute + '. Turno chiuso alle ' + fmt(S.clock) + '.' }));

    var tutti = S.punti.s.concat(S.punti.p, S.punti.c);
    var male = tutti.filter(function (x) { return x.v <= 40 && x.fb; }).sort(function (a, b) { return a.v - b.v; });
    var visti = {};
    var elencoMale = [];
    male.forEach(function (x) { if (!visti[x.fb] && elencoMale.length < 5) { visti[x.fb] = 1; elencoMale.push(x); } });
    var bene = tutti.filter(function (x) { return x.v === 100 && x.testo && x.fb; });
    var elencoBene = mescola(S.r, bene).slice(0, 3);
    e.appendChild(h('h3', { tx: 'Da migliorare' }));
    if (elencoMale.length) {
      var ul = h('ul', { cl: 'elenco' });
      elencoMale.forEach(function (x) { ul.appendChild(h('li', { tx: (x.testo ? x.testo + ' — ' : '') + x.fb })); });
      e.appendChild(ul);
    } else { e.appendChild(h('p', { tx: 'Niente di grave: ottimo lavoro.' })); }
    if (elencoBene.length) {
      e.appendChild(h('h3', { tx: 'Ben fatto' }));
      var ul2 = h('ul', { cl: 'elenco' });
      elencoBene.forEach(function (x) { ul2.appendChild(h('li', { tx: x.testo + ' — ' + x.fb })); });
      e.appendChild(ul2);
    }
    e.appendChild(h('p', { tx: 'Il prossimo turno sarà diverso: guasti, richieste, traffico e meteo cambiano a ogni partita.' }));
    var inv = h('div', { cl: 'invito' }, [
      h('h3', { tx: 'Vuoi farlo davvero?' }),
      h('p', { tx: 'Nella vita vera i volontari della Misericordia sono persone comuni: non serve nessuna competenza particolare, la formazione la facciamo insieme.' }),
      h('p', null, [h('a', { href: '/diventa-volontario/', tx: 'Scopri come diventare volontario' })])
    ]);
    e.appendChild(inv);
    var az = h('div', { cl: 'riga-btn' });
    az.appendChild(btn('Gioca di nuovo', 'btn-primario', nuovoTurno));
    az.appendChild(h('a', { cl: 'btn', href: '/', tx: 'Torna al sito' }));
    e.appendChild(az);
    var t = $('t-fine');
    fuoco(t);
    annuncia('Turno chiuso. ' + verdetto);
  }

  /* ---------- avvio ---------- */
  function init() {
    var qs = window.location.search.match(/[?&]seme=(\d+)/);
    if (qs) { seedProve = parseInt(qs[1], 10) >>> 0; }
    var n = leggiN();
    $('turni-giocati').textContent = n ? 'Turni giocati finora su questo dispositivo: ' + n + '.' : '';
    clic($('b-inizia'), nuovoTurno);
  }
  init();
}());
