/* Squadra antincendio — motore del gioco (nessun accesso alla pagina).
 * Genera la mappa e la stagione in modo procedurale, applica le azioni del
 * giocatore e fa avanzare il fuoco giorno per giorno. Tutti i numeri di gioco
 * sono semplificazioni inventate; i fatti stanno in dati.js e FONTI.md.
 * JavaScript entro ECMAScript 2018.
 */
(function (root) {
  'use strict';

  var D = root.BAI_DATI;
  var W = D.LARGHEZZA, H = D.ALTEZZA, GIORNI = D.GIORNI;
  /* Vettori di direzione (da N in senso orario); x verso destra, y verso il basso */
  var VET = [[0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1]];
  var VIC8 = VET;

  /* ---------- numeri casuali con seme ---------- */
  function creaRng(seme) {
    var a = seme >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* Generatore di una giornata: dipende solo dal seme e dal giorno, così nel «Riprova»
     una scelta diversa non cambia il meteo né gli imprevisti dei giorni seguenti. */
  function mescolaSeme(seme, n) {
    var h = (seme ^ Math.imul((n + 1) >>> 0, 0x9E3779B1)) >>> 0;
    h = Math.imul(h ^ (h >>> 16), 0x85EBCA6B) >>> 0;
    h = Math.imul(h ^ (h >>> 13), 0xC2B2AE35) >>> 0;
    return (h ^ (h >>> 16)) >>> 0;
  }
  function rngGiorno(S, n) { return creaRng(mescolaSeme(S.seme, n)); }

  function ix(x, y) { return y * W + x; }
  function dentro(x, y) { return x >= 0 && y >= 0 && x < W && y < H; }
  function cheb(a, b) { return Math.max(Math.abs((a % W) - (b % W)), Math.abs(Math.floor(a / W) - Math.floor(b / W))); }
  function manh(a, b) { return Math.abs((a % W) - (b % W)) + Math.abs(Math.floor(a / W) - Math.floor(b / W)); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function nomeCasella(i) { return String.fromCharCode(65 + (i % W)) + (Math.floor(i / W) + 1); }

  function pericoloVal(m) {
    return m.v + (m.cond === 'caldo' ? 2 : m.cond === 'secco' ? 1 : m.cond === 'pioggia' ? -3 : 0);
  }
  /* 0 bassa, 1 media, 2 alta */
  function pericolo(m) {
    var p = pericoloVal(m);
    return p <= 1 ? 0 : (p <= 3 ? 1 : 2);
  }

  /* ---------- meteo della stagione ---------- */
  function generaMeteo(r) {
    function ri(a, b) { return a + Math.floor(r() * (b - a + 1)); }
    function pick(a) { return a[Math.floor(r() * a.length)]; }
    var tipo = pick(['normale', 'calda', 'variabile']);
    var pCaldo = tipo === 'calda' ? 0.24 : (tipo === 'variabile' ? 0.15 : 0.09);
    var dir = ri(0, 7), v = ri(0, 2), caldo = 0;
    var giorni = [], d;
    for (d = 1; d <= GIORNI; d++) {
      if (r() < 0.35) dir = (dir + pick([-1, 1, 2, -2]) + 8) % 8;
      v = clamp(v + pick([-1, 0, 0, 1]), 0, 3);
      var cond = 'sereno';
      if (caldo > 0) { cond = 'caldo'; caldo--; }
      else if (r() < pCaldo) { cond = 'caldo'; caldo = ri(0, 2); }
      giorni[d] = { dir: dir, v: v, cond: cond };
    }
    /* temporali secchi (0-2) e al più un giorno di pioggia */
    var nSecchi = ri(0, 2), k, g;
    for (k = 0; k < nSecchi; k++) {
      g = ri(2, GIORNI);
      giorni[g].cond = 'secco';
      giorni[g].v = Math.min(3, giorni[g].v + 1);
    }
    if (r() < 0.6) {
      g = ri(3, GIORNI);
      if (giorni[g].cond !== 'secco') { giorni[g].cond = 'pioggia'; giorni[g].v = Math.min(giorni[g].v, 1); }
    }
    /* almeno due giornate con pericolosità alta, altrimenti la stagione non insegna nulla */
    var alte = 0;
    for (d = 1; d <= GIORNI; d++) if (pericolo(giorni[d]) === 2) alte++;
    var tent = 0;
    while (alte < 2 && tent++ < 30) {
      g = ri(2, GIORNI);
      if (giorni[g].cond === 'pioggia' || pericolo(giorni[g]) === 2) continue;
      giorni[g].cond = 'caldo';
      giorni[g].v = Math.max(giorni[g].v, 2);
      alte++;
    }
    return { tipo: tipo, giorni: giorni };
  }

  /* ---------- mappa ---------- */
  function generaMappa(r) {
    function ri(a, b) { return a + Math.floor(r() * (b - a + 1)); }
    function pick(a) { return a[Math.floor(r() * a.length)]; }
    var n = W * H, i, x, y;
    /* rumore a reticolo grossolano per le quote */
    var gw = 5, gh = 4, lat = [];
    for (i = 0; i < gw * gh; i++) lat.push(r() * 1.5);
    function rumore(px, py) {
      var fx = px / (W - 1) * (gw - 1), fy = py / (H - 1) * (gh - 1);
      var x0 = Math.floor(fx), y0 = Math.floor(fy);
      var x1 = Math.min(gw - 1, x0 + 1), y1 = Math.min(gh - 1, y0 + 1);
      var tx = fx - x0, ty = fy - y0;
      tx = tx * tx * (3 - 2 * tx); ty = ty * ty * (3 - 2 * ty);
      var a = lat[y0 * gw + x0], b = lat[y0 * gw + x1], c = lat[y1 * gw + x0], dd = lat[y1 * gw + x1];
      return (a * (1 - tx) + b * tx) * (1 - ty) + (c * (1 - tx) + dd * tx) * ty;
    }
    /* lago nel cratere: lontano dai bordi; cima lontana dal lago */
    var lx = ri(3, W - 4), ly = ri(2, H - 3);
    var rx = 1.4 + r() * 0.7, ry = 1.2 + r() * 0.6;
    var px = 0, py = 0, tent = 0;
    do { px = ri(0, W - 1); py = ri(0, H - 1); tent++; }
    while (tent < 60 && Math.abs(px - lx) + Math.abs(py - ly) < 6);
    var cella = [];
    for (i = 0; i < n; i++) {
      x = i % W; y = Math.floor(i / W);
      var dl = Math.sqrt(Math.pow((x - lx) / rx, 2) + Math.pow((y - ly) / ry, 2));
      var dp = Math.sqrt(Math.pow(x - px, 2) + Math.pow(y - py, 2));
      var q = rumore(x, y) + 3.3 * Math.exp(-dp * dp / (2 * 2.1 * 2.1));
      if (dl > 1 && dl < 1.9) q += 1.1;      /* bordo del cratere */
      var lago = dl <= 1;
      if (lago) q = 0;
      cella.push({
        x: x, y: y, t: lago ? 'lago' : 'prato', h: clamp(Math.round(q), 0, 4),
        fuel: 0, stato: 'ok', int: 0, eta: 0, braci: 0, vis: false, det: null, segn: null,
        taglio: false, vasca: false, vedetta: false, staz: false,
        blocco: 0, pers: 0, necessita: false, pstato: 'ignara', evacFine: 0, coinvolta: false,
        tur: null, pattuglia: -1, rifornita: -1, rif: null, fascia: false, fasciaConta: false, causa: null
      });
    }
    /* vegetazione in base alla quota */
    for (i = 0; i < n; i++) {
      var c = cella[i];
      if (c.t === 'lago') continue;
      var rr = r();
      if (c.h >= 3) c.t = rr < 0.80 ? 'bosco' : (rr < 0.95 ? 'prato' : 'roccia');
      else if (c.h === 2) c.t = rr < 0.55 ? 'bosco' : (rr < 0.80 ? 'prato' : (rr < 0.97 ? 'coltivo' : 'roccia'));
      else c.t = rr < 0.38 ? 'coltivo' : (rr < 0.70 ? 'prato' : (rr < 0.97 ? 'bosco' : 'roccia'));
    }
    /* due passate di «macchie»: ogni casella può prendere il terreno più comune accanto */
    var pass, k;
    for (pass = 0; pass < 2; pass++) {
      var copia = cella.map(function (c) { return c.t; });
      for (i = 0; i < n; i++) {
        if (cella[i].t === 'lago' || r() < 0.45) continue;
        var cont = {}, best = null, bestN = 0;
        for (k = 0; k < 4; k++) {
          var nx = cella[i].x + VET[k * 2][0], ny = cella[i].y + VET[k * 2][1];
          if (!dentro(nx, ny)) continue;
          var tt = copia[ix(nx, ny)];
          if (tt === 'lago' || tt === 'roccia') continue;
          cont[tt] = (cont[tt] || 0) + 1;
          if (cont[tt] > bestN) { bestN = cont[tt]; best = tt; }
        }
        if (best && bestN >= 2) cella[i].t = best;
      }
    }
    /* strada principale da un lato all'altro, aggirando il lago */
    var ys = ri(1, H - 2), cx = 0, cy = ys, strade = [];
    function metti(xx, yy) {
      var c2 = cella[ix(xx, yy)];
      if (c2.t !== 'lago') { c2.t = 'strada'; strade.push(ix(xx, yy)); }
    }
    metti(0, cy);
    while (cx < W - 1) {
      var opz = [0, 0, -1, 1];
      var scelto = 0, tentativi = 0;
      while (tentativi++ < 12) {
        var dy = opz[Math.floor(r() * opz.length)];
        var ny2 = cy + dy;
        if (ny2 < 0 || ny2 >= H) continue;
        if (cella[ix(cx + 1, ny2)].t === 'lago' || cella[ix(cx, ny2)].t === 'lago') continue;
        scelto = dy; break;
      }
      if (scelto !== 0) { cy += scelto; metti(cx, cy); }
      cx++;
      if (cella[ix(cx, cy)].t === 'lago') { cy = clamp(cy + (cy > H / 2 ? -1 : 1), 0, H - 1); }
      metti(cx, cy);
    }
    /* diramazione verso un bordo */
    var base = cella[strade[ri(2, strade.length - 3)]];
    var su = base.y > H / 2 ? -1 : 1, by = base.y, bx = base.x;
    var lung = ri(3, 5), j;
    for (j = 0; j < lung; j++) {
      by += su; if (by < 0 || by >= H || cella[ix(bx, by)].t === 'lago') break;
      metti(bx, by);
      if (j === 1 && r() < 0.5) { bx = clamp(bx + (r() < 0.5 ? -1 : 1), 0, W - 1); if (cella[ix(bx, by)].t !== 'lago') metti(bx, by); }
    }
    /* distaccamento: all'estremità sinistra o destra della strada principale */
    var stazIdx = r() < 0.5 ? strade[0] : strade[strade.length - 1];
    /* il primo e l'ultimo elemento sono comunque estremità della strada */
    var estr = [ix(0, ys), strade.filter(function (s) { return s % W === W - 1; })[0]];
    stazIdx = estr[r() < 0.5 ? 0 : 1] || strade[0];
    cella[stazIdx].staz = true;

    /* borghi (2) e case isolate (5-7) */
    function vicini4(a) {
      var out = [], q2;
      for (q2 = 0; q2 < 8; q2 += 2) {
        var nx2 = cella[a].x + VET[q2][0], ny3 = cella[a].y + VET[q2][1];
        if (dentro(nx2, ny3)) out.push(ix(nx2, ny3));
      }
      return out;
    }
    var abitati = [];
    var cand = [];
    for (i = 0; i < n; i++) {
      var cc = cella[i];
      if (cc.t === 'lago' || cc.t === 'strada' || cc.h >= 4) continue;
      var vicino = vicini4(i).some(function (a) { return cella[a].t === 'strada'; });
      if (vicino) cand.push(i);
    }
    function mescola(a) {
      var b = a.slice(), jj;
      for (jj = b.length - 1; jj > 0; jj--) { var k2 = Math.floor(r() * (jj + 1)); var t = b[jj]; b[jj] = b[k2]; b[k2] = t; }
      return b;
    }
    cand = mescola(cand);
    var borghi = [];
    for (j = 0; j < cand.length && borghi.length < 2; j++) {
      var okb = borghi.every(function (b2) { return manh(b2, cand[j]) >= 5; });
      if (!okb) continue;
      borghi.push(cand[j]);
      cella[cand[j]].t = 'borgo';
      cella[cand[j]].pers = ri(10, 22);
      abitati.push(cand[j]);
      var altri = vicini4(cand[j]).filter(function (a) { var t2 = cella[a].t; return t2 !== 'lago' && t2 !== 'strada' && t2 !== 'borgo'; });
      if (altri.length && r() < 0.8) {
        var a2 = altri[Math.floor(r() * altri.length)];
        cella[a2].t = 'borgo'; cella[a2].pers = ri(8, 16); abitati.push(a2);
      }
    }
    var nCase = ri(5, 7);
    var tutti = mescola(cella.map(function (c3, idx) { return idx; }));
    for (j = 0; j < tutti.length && nCase > 0; j++) {
      var q3 = tutti[j], c4 = cella[q3];
      if (c4.t === 'lago' || c4.t === 'strada' || c4.t === 'borgo' || c4.t === 'roccia' || c4.h >= 4) continue;
      var vicino2 = abitati.some(function (a3) { return cheb(a3, q3) < 2; });
      if (vicino2) continue;
      var daStrada = strade.some(function (s2) { return cheb(s2, q3) <= 2; });
      var daBorgo = borghi.some(function (b3) { return cheb(b3, q3) <= 3; });
      if (!daStrada && !daBorgo) continue;
      /* le case isolate stanno a margine di bosco o incolto: è il punto debole dell'interfaccia */
      var bordo = VIC8.some(function (v2) {
        var nx3 = c4.x + v2[0], ny4 = c4.y + v2[1];
        return dentro(nx3, ny4) && (cella[ix(nx3, ny4)].t === 'bosco' || cella[ix(nx3, ny4)].t === 'prato');
      });
      if (!bordo) continue;
      c4.t = 'casa'; c4.pers = ri(2, 5); abitati.push(q3); nCase--;
    }
    /* completa i dati dinamici */
    for (i = 0; i < n; i++) {
      var c5 = cella[i];
      c5.fuel = D.TERRENI[c5.t].fuel;
      if (c5.t === 'casa' || c5.t === 'borgo') c5.necessita = r() < 0.3;
    }
    /* riferimenti per le segnalazioni (punti che si possono nominare al telefono) */
    for (i = 0; i < n; i++) {
      var rif = null, dmin = 99;
      for (j = 0; j < n; j++) {
        var cj = cella[j], etichetta = null;
        if (cj.t === 'lago') etichetta = 'il lago';
        else if (cj.t === 'borgo') etichetta = 'il borgo';
        else if (cj.t === 'casa') etichetta = 'una casa isolata';
        else if (cj.staz) etichetta = 'il distaccamento';
        else if (cj.t === 'strada') etichetta = 'la strada provinciale';
        else if (cj.h === 4) etichetta = 'la cima';
        if (!etichetta) continue;
        var dd2 = cheb(i, j);
        if (dd2 <= 2 && dd2 < dmin) { dmin = dd2; rif = etichetta; }
      }
      cella[i].rif = rif;
    }
    return { celle: cella, staz: stazIdx, lago: [lx, ly], cima: [px, py], strade: strade };
  }

  /* ---------- innesco: calendario della stagione ---------- */
  function trovaCellaInnesco(S, causa, r) {
    var C = S.celle, tent, i;
    for (tent = 0; tent < 80; tent++) {
      i = Math.floor(r() * C.length);
      var c = C[i];
      if (!D.TERRENI[c.t].brucia || c.t === 'casa' || c.t === 'borgo') continue;
      if (causa === 'fulmine') { if (c.h >= 2 && (c.t === 'bosco' || c.t === 'prato')) return i; continue; }
      if (causa === 'abbruciamento') {
        /* regola di gioco: almeno 2 caselle da ogni abitato, al più 4 dal più vicino */
        var dMin = 99;
        S.celle.forEach(function (z, k) { if (z.t === 'casa' || z.t === 'borgo') dMin = Math.min(dMin, cheb(k, i)); });
        if ((c.t === 'prato' || c.t === 'coltivo') && dMin >= 2 && dMin <= 4) return i;
        continue;
      }
      if (causa === 'mozzicone' || causa === 'marmitta') {
        if ((c.t === 'prato' || c.t === 'bosco') && S.celle.some(function (z, k) { return z.t === 'strada' && cheb(k, i) <= 1; })) return i;
        continue;
      }
      if (causa === 'macchinario') { if (c.t === 'coltivo' || c.t === 'prato') return i; continue; }
      if (c.t === 'bosco' || c.t === 'prato') { if (c.h <= 3) return i; }
    }
    for (i = 0; i < C.length; i++) if (D.TERRENI[C[i].t].brucia && C[i].t !== 'casa' && C[i].t !== 'borgo') return i;
    return 0;
  }

  function calendarioInneschi(S, r) {
    var cal = [], g, k;
    var pesi = [];
    for (g = 1; g <= GIORNI; g++) pesi[g] = Math.max(0.1, 1 + pericoloVal(S.meteo.giorni[g]));
    function scegliGiorno() {
      var tot = 0, acc = 0;
      for (var d = 1; d <= GIORNI; d++) tot += pesi[d];
      var x = r() * tot;
      for (var d2 = 1; d2 <= GIORNI; d2++) { acc += pesi[d2]; if (x <= acc) return d2; }
      return GIORNI;
    }
    var umane = ['abbruciamento', 'mozzicone', 'marmitta', 'macchinario', 'barbecue'];
    var nUm = 4 + (S.meteo.tipo === 'calda' ? 1 : 0) + Math.floor(r() * 3);
    for (k = 0; k < nUm; k++) {
      var causa = umane[Math.floor(r() * umane.length)];
      cal.push({ g: scegliGiorno(), causa: causa, i: trovaCellaInnesco(S, causa, r), umana: true });
    }
    var fulmineFatto = false;
    for (g = 1; g <= GIORNI; g++) {
      if (S.meteo.giorni[g].cond === 'secco' && !fulmineFatto) { fulmineFatto = true; cal.push({ g: g, causa: 'fulmine', i: trovaCellaInnesco(S, 'fulmine', r), umana: false }); }
    }
    return cal;
  }

  /* ---------- nuova partita ---------- */
  /* opz: { modo: 'libera' | 'aiuto', tentativo: n } (il tentativo rimescola solo l'ordine delle risposte) */
  function nuovaPartita(seme, opz) {
    opz = opz || {};
    var r = creaRng(seme);
    var S = { seme: seme, modo: opz.modo === 'aiuto' ? 'aiuto' : 'libera', tentativo: opz.tentativo || 0 };
    S.rng = creaRng((seme ^ 0x9E3779B9) >>> 0);
    var m = generaMappa(r);
    S.celle = m.celle; S.staz = m.staz; S.lagoPos = m.lago; S.cimaPos = m.cima;
    S.meteo = generaMeteo(r);
    S.calendario = calendarioInneschi(S, r);
    S.giorno = 0;
    S.paMax = D.PA_PREP_MIN + Math.floor(r() * (D.PA_PREP_MAX - D.PA_PREP_MIN + 1));
    S.pa = S.paMax;
    S.campagne = 0;
    S.sq = 2 + Math.floor(r() * 2);
    S.sqImp = -1;
    S.aerei = 1 + Math.floor(r() * 2);
    S.aereoFino = -1;
    S.prio = -1;
    S.undo = [];
    S.carta = null;
    S.cartePassate = [];
    S.risposteCarte = [];
    S.paProssimo = 0;
    S.fine = false;
    S.log = [];
    S.cont = {
      coinvolte: 0, caseperse: 0, ritardi: [], evitati: 0, bonusAcqua: 0, bonusTaglio: 0, fasciaSalva: 0, vedetta: 0,
      segnalazioni: 0, evacuazioni: 0, avvisi: 0, visTot: 0, nonSegn: 0
    };
    S.totali = { pers: 0, case: 0, veg: 0 };
    S.celle.forEach(function (c) {
      if (c.pers) S.totali.pers += c.pers;
      if (c.t === 'casa' || c.t === 'borgo') S.totali.case++;
      if (c.t === 'bosco' || c.t === 'prato' || c.t === 'coltivo') S.totali.veg++;
    });
    S.turistiTot = 0;
    S.prioStorico = [];
    S.sconfitta = null;
    S.esito = null;
    S.paPrepAvanzo = 0;
    S.socialFino = -1;
    S.tardive = [];
    S.nonSegnalati = [];
    S.turCoinvolti = [];
    return S;
  }

  function registra(S, testo, importante) {
    S.log.push({ g: S.giorno, t: testo, imp: !!importante });
  }

  /* ---------- azioni: elenco disponibile per una casella ---------- */
  function vicinati(S, i, raggio) {
    var out = [], k;
    for (k = 0; k < S.celle.length; k++) if (cheb(i, k) <= raggio) out.push(k);
    return out;
  }

  function contaFuoco(S) {
    var n = 0;
    S.celle.forEach(function (c) { if (c.stato === 'fuoco') n++; });
    return n;
  }

  /* azioni(S, i): elenco di {id, etichetta, costo, ok, motivo} per la casella i */
  function azioni(S, i) {
    var c = S.celle[i], out = [];
    function add(id, etichetta, costo, ok, motivo) { out.push({ id: id, etichetta: etichetta, costo: costo, ok: ok && S.pa >= costo, motivo: ok ? (S.pa >= costo ? '' : 'Non hai abbastanza azioni.') : motivo }); }
    if (S.fine) return out;
    var libera = c.t !== 'lago' && c.t !== 'strada' && c.t !== 'casa' && c.t !== 'borgo';
    if (S.giorno === 0) {
      var brucia = D.TERRENI[c.t].brucia && c.t !== 'casa' && c.t !== 'borgo';
      add('pulizia', 'Pulisci sottobosco e sfalcia', D.COSTI.pulizia,
        brucia && !c.taglio && c.fuel > 1, brucia ? (c.taglio ? 'C\'è già un viale tagliafuoco.' : 'Qui la vegetazione è già poca.') : 'Si pulisce solo bosco, prato o coltivo.');
      add('taglio', 'Apri un viale tagliafuoco', D.COSTI.taglio,
        brucia && !c.taglio && !c.vasca, brucia ? 'C\'è già un\'opera qui.' : 'Il viale si apre su bosco, prato o coltivo.');
      add('vasca', 'Allestisci un punto d\'acqua', D.COSTI.vasca,
        libera && c.t !== 'roccia' && !c.vasca && !c.taglio && !c.vedetta, 'Qui non si può: scegli una casella libera di bosco, prato o coltivo.');
      add('vedetta', 'Monta un posto di avvistamento', D.COSTI.vedetta,
        c.t !== 'lago' && !c.vedetta && !c.vasca, c.vedetta ? 'C\'è già un posto di avvistamento.' : 'Non si può montare sul lago o su un punto d\'acqua.');
      add('fascia', 'Crea la fascia di sicurezza attorno alla casa', D.COSTI.fascia,
        (c.t === 'casa' || c.t === 'borgo') && vicinati(S, i, 1).some(function (k) { var z = S.celle[k]; return k !== i && D.TERRENI[z.t].brucia && z.t !== 'casa' && z.t !== 'borgo' && z.fuel > 1; }),
        (c.t === 'casa' || c.t === 'borgo') ? 'Attorno a questo abitato la vegetazione è già poca.' : 'Si fa attorno a una casa o a un borgo: scegli una casa.');
      return out;
    }
    /* stagione */
    var fuocoVis = c.stato === 'fuoco' && c.vis;
    add('segnala', 'Segnala al 112', 1, fuocoVis && c.segn === null,
      fuocoVis ? 'Questo incendio è già stato segnalato.' : 'Qui non c\'è nessun incendio avvistato.');
    var abit = vicinati(S, i, 2).filter(function (k) { var z = S.celle[k]; return (z.pers > 0 && z.pstato === 'ignara') || (z.tur && z.tur.stato === 'ignara'); });
    add('allerta', 'Informa i cittadini (allarme del Comune) entro 2 caselle', 1, abit.length > 0, 'Nel raggio di 2 caselle non ci sono persone da avvisare.');
    var evac = (c.t === 'casa' || c.t === 'borgo');
    add('evacua', 'Supporta l\'evacuazione (su disposizione del sindaco)', 1, evac && c.pstato === 'allertata',
      evac ? (c.pstato === 'ignara' ? 'Prima informa i cittadini.' : (c.pstato === 'evacuata' ? 'Già evacuata.' : 'Evacuazione già in corso.')) : 'Si supporta l\'evacuazione di una casa o di un borgo.');
    add('pattuglia', 'Manda una pattuglia di avvistamento', 1, c.t !== 'lago' && c.pattuglia !== S.giorno, c.t === 'lago' ? 'Sul lago non si pattuglia.' : 'Pattuglia già qui oggi.');
    add('rifornisci', 'Rifornisci la vasca mobile', 1, c.vasca && c.rifornita !== S.giorno, c.vasca ? 'Già rifornita oggi.' : 'Serve un punto d\'acqua.');
    var spenti = vicinati(S, i, 1).filter(function (k) { return S.celle[k].stato === 'spento'; });
    add('bonifica', 'Presidia e bonifica attorno (su indicazione del DOS, con i DPI e solo se formati AIB)', 1, spenti.length > 0, 'Qui attorno non ci sono zone spente da bonificare.');
    add('priorita', 'Segnala alla sala operativa dove ci sono case e persone', 1, c.stato === 'fuoco' && S.prio !== i && c.vis, 'Serve un incendio avvistato.');
    return out;
  }

  /* ---------- esecuzione azioni ---------- */
  function salvaUndo(S, indici, costo, extra) {
    var snap = { celle: {}, costo: costo, camp: 0 };
    indici.forEach(function (k) { snap.celle[k] = JSON.parse(JSON.stringify(S.celle[k])); });
    if (extra) for (var p in extra) if (extra.hasOwnProperty(p)) snap[p] = extra[p];
    S.undo.push(snap);
  }

  function campagna(S) {
    if (S.giorno !== 0 || S.pa < D.COSTI.campagna || S.campagne >= D.CAMPAGNE_MAX) return false;
    S.pa -= D.COSTI.campagna; S.campagne++;
    S.undo.push({ celle: {}, costo: D.COSTI.campagna, camp: 1 });
    registra(S, 'Campagna informativa fatta: cartelli, volantini e incontri con la popolazione (legge 353/2000, art. 1: informazione ed educazione ambientale).');
    return true;
  }

  function annulla(S) {
    if (S.giorno !== 0 || !S.undo.length) return false;
    var u = S.undo.pop();
    Object.keys(u.celle).forEach(function (k) { S.celle[k] = u.celle[k]; });
    S.pa += u.costo; if (u.camp) S.campagne--;
    registra(S, 'Ultima azione annullata.');
    return true;
  }

  function nomeRif(c) { return c.rif ? 'vicino a ' + c.rif : 'senza riferimenti vicini'; }

  function esegui(S, id, i) {
    var lista = azioni(S, i), voce = null;
    lista.forEach(function (a) { if (a.id === id) voce = a; });
    if (!voce || !voce.ok) return { ok: false, msg: voce ? voce.motivo : 'Azione non valida.' };
    var c = S.celle[i], msg = '';
    S.pa -= voce.costo;
    var nome = nomeCasella(i);
    if (S.giorno === 0) {
      if (id === 'pulizia') {
        salvaUndo(S, [i], voce.costo); c.fuel = Math.max(1, c.fuel - 1);
        msg = 'Pulizia in ' + nome + ': vegetazione secca ridotta.';
      } else if (id === 'taglio') {
        salvaUndo(S, [i], voce.costo); c.taglio = true; c.fuel = 0;
        msg = 'Viale tagliafuoco aperto in ' + nome + '.';
      } else if (id === 'vasca') {
        salvaUndo(S, [i], voce.costo); c.vasca = true; c.fuel = 0;
        msg = 'Punto d\'acqua pronto in ' + nome + ' (fonte di approvvigionamento idrico prevista dai piani antincendio).';
      } else if (id === 'vedetta') {
        salvaUndo(S, [i], voce.costo); c.vedetta = true;
        msg = 'Posto di avvistamento montato in ' + nome + '.';
      } else if (id === 'fascia') {
        var tocc = [i];
        vicinati(S, i, 1).forEach(function (k) { if (k !== i) tocc.push(k); });
        salvaUndo(S, tocc, voce.costo);
        tocc.forEach(function (k) {
          var z = S.celle[k];
          if (k !== i && D.TERRENI[z.t].brucia && z.t !== 'casa' && z.t !== 'borgo' && !z.taglio && !z.vasca) z.fuel = Math.min(z.fuel, 1);
        });
        c.fascia = true;
        msg = 'Fascia di sicurezza attorno a ' + nome + ': erba secca e sterpaglie tolte nelle caselle vicine.';
      }
      registra(S, msg);
      return { ok: true, msg: msg };
    }
    if (id === 'segnala') {
      var dist = manh(S.staz, i);
      var d = 1 + Math.floor(dist / 9) + (c.rif ? 0 : 1) + (bloccate(S) > 0 ? 1 : 0);
      d = Math.min(4, d);
      var seg = S.giorno + d - 1;
      var coda = [i], visti = {}; visti[i] = true; var cellule = [];
      while (coda.length) {
        var q = coda.shift(); cellule.push(q);
        vicinati(S, q, 1).forEach(function (k) {
          var z = S.celle[k];
          if (!visti[k] && z.stato === 'fuoco' && z.vis) { visti[k] = true; coda.push(k); }
        });
      }
      var det = 99;
      cellule.forEach(function (k) { if (S.celle[k].segn === null && S.celle[k].det !== null) det = Math.min(det, S.celle[k].det); });
      if (S.giorno <= S.socialFino) { d = Math.min(4, d + 1); seg = S.giorno + d - 1; }
      cellule.forEach(function (k) {
        if (S.celle[k].segn === null) S.celle[k].segn = seg;
        if (S.celle[k].gSegn === undefined || S.celle[k].gSegn === null) S.celle[k].gSegn = S.giorno;
      });
      if (det !== 99) {
        S.cont.ritardi.push(S.giorno - det);
        if (S.giorno - det >= 1) S.tardive.push({ i: i, det: det, g: S.giorno });
      }
      S.cont.segnalazioni++;
      msg = 'Chiamata al 112: incendio in ' + nome + ' (' + nomeRif(c) + '). ' +
        (c.rif ? 'Segnalazione precisa. ' : 'Nessun riferimento vicino: la localizzazione richiede più tempo. ') +
        (seg <= S.giorno ? 'Le squadre arrivano in giornata.' : 'Le squadre arrivano il giorno ' + seg + '.');
    } else if (id === 'allerta') {
      var n = 0;
      vicinati(S, i, 2).forEach(function (k) {
        var z = S.celle[k];
        if (z.pers > 0 && z.pstato === 'ignara') { z.pstato = 'allertata'; z.gAllerta = S.giorno; n += z.pers; }
        if (z.tur && z.tur.stato === 'ignara') { z.tur.stato = 'avvisato'; z.tur.gAvviso = S.giorno; n += z.tur.n; }
      });
      S.cont.avvisi++;
      msg = n ? 'Avviso alla popolazione intorno a ' + nome + ': le persone sono state informate.' : 'Avviso alla popolazione intorno a ' + nome + '.';
    } else if (id === 'evacua') {
      var d2 = 1 + (c.necessita ? 1 : 0) + (bloccate(S) > 0 ? 1 : 0);
      c.pstato = 'evacuando'; c.evacFine = S.giorno + d2 - 1; c.gEvac = S.giorno;
      S.cont.evacuazioni++;
      msg = 'Evacuazione di ' + nome + ' avviata' + (c.necessita ? ' (c\'è chi ha specifiche necessità: servono più tempo e aiuto)' : '') + ': ' +
        (c.evacFine <= S.giorno ? 'completata in giornata.' : 'completata il giorno ' + c.evacFine + '.');
    } else if (id === 'pattuglia') {
      c.pattuglia = S.giorno;
      msg = 'Pattuglia di avvistamento in ' + nome + ' per oggi.';
    } else if (id === 'rifornisci') {
      c.rifornita = S.giorno;
      msg = 'Vasca mobile in ' + nome + ' rifornita: le squadre vicine lavorano meglio.';
    } else if (id === 'bonifica') {
      var nn = 0;
      vicinati(S, i, 1).forEach(function (k) { var z = S.celle[k]; if (z.stato === 'spento') { z.stato = 'bruciato'; z.braci = 0; z.fuel = 0; nn++; } });
      msg = 'Bonifica attorno a ' + nome + ': ' + nn + ' zone spente ora senza braci.';
    } else if (id === 'priorita') {
      S.prio = i;
      S.prioStorico.push({ g: S.giorno, i: i });
      msg = 'Segnali alla sala operativa che vicino a ' + nome + ' ci sono case e persone: l\'informazione arriva a chi dirige lo spegnimento, il DOS, che decide dove mandare le squadre.';
    }
    registra(S, msg, true);
    aggiornaVisibilita(S);
    return { ok: true, msg: msg };
  }

  function bloccate(S) {
    var n = 0;
    S.celle.forEach(function (c) { if (c.blocco > 0) n++; });
    return n;
  }

  /* ---------- visibilità degli incendi ---------- */
  function aggiornaVisibilita(S) {
    var nuovi = [];
    var C = S.celle, i, k;
    var fuochi = [];
    for (i = 0; i < C.length; i++) if (C[i].stato === 'fuoco') fuochi.push(i);
    /* gruppi collegati */
    var gruppo = {}, gid = 0, dim = {};
    fuochi.forEach(function (f) {
      if (gruppo[f] !== undefined) return;
      var coda = [f]; gruppo[f] = gid; dim[gid] = 0;
      while (coda.length) {
        var q = coda.pop(); dim[gid]++;
        vicinati(S, q, 1).forEach(function (a) { if (C[a].stato === 'fuoco' && gruppo[a] === undefined) { gruppo[a] = gid; coda.push(a); } });
      }
      gid++;
    });
    fuochi.forEach(function (f) {
      var c = C[f];
      if (c.vis) return;
      var visto = false, perVedetta = false;
      for (k = 0; k < C.length && !visto; k++) {
        var z = C[k];
        if (z.vedetta && cheb(k, f) <= (z.h >= 3 ? 4 : 3)) { visto = true; perVedetta = true; }
        else if (z.pattuglia === S.giorno && cheb(k, f) <= 2) visto = true;
      }
      if (!visto && c.eta >= 1 && vicinati(S, f, 1).some(function (a) { var t = C[a].t; return t === 'strada' || t === 'casa' || t === 'borgo'; })) visto = true;
      if (!visto && c.eta >= 3) visto = true;
      if (!visto && dim[gruppo[f]] >= 4) visto = true;
      if (visto) {
        c.vis = true; c.det = S.giorno; S.cont.visTot++;
        if (perVedetta && c.eta === 0) S.cont.vedetta++;
        nuovi.push(f);
      }
    });
    if (nuovi.length) {
      var nomi = nuovi.slice(0, 4).map(nomeCasella).join(', ');
      registra(S, 'Avvistato fumo o fiamme in ' + nomi + (nuovi.length > 4 ? ' e altre' : '') + '. Se non l\'hai già fatto, segnala al 112.', true);
    }
    return nuovi;
  }

  /* Abitati con persone non al sicuro e un fuoco visibile entro 3 caselle: da quale giorno
     si poteva agire (regola di equità della sconfitta). */
  /* Giorno da cui si poteva agire: il primo in cui un fuoco visibile era a 3 caselle o meno.
     Vale per case e borghi (c.gMinaccia) e per escursionisti e abitanti all'aperto (c.tur.gMinaccia). */
  function segnaMinacce(S, gAgire) {
    var C = S.celle;
    function vicino(k) {
      var a;
      for (a = 0; a < C.length; a++) if (C[a].stato === 'fuoco' && C[a].vis && cheb(a, k) <= 3) return true;
      return false;
    }
    C.forEach(function (c, k) {
      if (c.tur && c.tur.stato === 'ignara' && (c.tur.gMinaccia === undefined || c.tur.gMinaccia === null) && vicino(k)) c.tur.gMinaccia = gAgire;
      if (!(c.pers > 0) || c.stato !== 'ok' || c.pstato === 'evacuata' || (c.gMinaccia !== undefined && c.gMinaccia !== null)) return;
      if (vicino(k)) c.gMinaccia = gAgire;
    });
  }
  /* Regola di equità: c'è stato almeno un giorno intero di gioco per agire.
     Nei giorni dopo la stagione (epilogo) non si gioca più: conta solo il tempo avuto entro l'ultimo giorno. */
  function cEraTempo(S, g) {
    if (g === undefined || g === null) return false;
    return g <= (S.epilogo ? GIORNI : S.giorno);
  }

  /* ---------- inizio giornata ---------- */
  /* da: casella da cui arriva il fuoco (-1 se nasce lì) */
  function innesca(S, i, segn, da, spot) {
    var c = S.celle[i];
    if (!D.TERRENI[c.t].brucia || c.taglio || c.vasca || c.stato !== 'ok') return false;
    c.stato = 'fuoco'; c.int = 1; c.eta = 0; c.segn = segn === undefined ? null : segn; c.vis = false; c.det = null;
    c.da = (da === undefined || da === null) ? -1 : da; c.gNato = S.giorno; c.spot = !!spot; c.gSegn = null;
    if (c.t === 'casa' || c.t === 'borgo') brucioCasa(S, c, i);
    if (c.tur) {
      if (c.tur.stato !== 'avvisato') {
        S.cont.coinvolte += c.tur.n;
        var tc = { i: i, g: S.giorno, n: c.tur.n, arrivo: c.tur.arrivo, agire: c.tur.agire, gMinaccia: c.tur.gMinaccia, cittadino: !!c.tur.cittadino };
        S.turCoinvolti.push(tc);
        registra(S, c.tur.cittadino ? 'Il fuoco arriva nella zona di un abitante in ' + nomeCasella(i) + ': non era stato avvisato.' : 'Il fuoco arriva nella zona di un gruppo di escursionisti in ' + nomeCasella(i) + ': non erano stati avvisati.', true);
        /* regola di equità: almeno un giorno intero da quando si poteva avvisarli
           e da quando il fuoco era visibile a 3 caselle o meno */
        if (cEraTempo(S, c.tur.agire) && cEraTempo(S, c.tur.gMinaccia)) segnaSconfitta(S, { tipo: 'B2', i: i, g: S.giorno, tur: tc });
      }
      c.tur = null;
    }
    return true;
  }
  function segnaSconfitta(S, info) {
    if (S.sconfitta) return;
    S.sconfitta = info;
  }
  function brucioCasa(S, c, i) {
    S.cont.caseperse++;
    if (c.pers > 0 && c.pstato === 'evacuando' && !c.coinvolta) {
      c.pstato = 'evacuata';
      registra(S, 'Il fuoco arriva ' + (c.t === 'borgo' ? 'al borgo' : 'alla casa') + ' in ' + nomeCasella(i) + ': le persone hanno lasciato le case appena in tempo.', true);
    } else if (c.pers > 0 && c.pstato !== 'evacuata' && !c.coinvolta) {
      c.coinvolta = true; c.gCoinvolta = S.giorno; c.pstatoFinale = c.pstato; S.cont.coinvolte += c.pers;
      registra(S, 'Il fuoco arriva ' + (c.t === 'borgo' ? 'al borgo' : 'a una casa') + ' in ' + nomeCasella(i) + ': serviva più tempo per mettersi al sicuro.', true);
      /* regola di equità: fuoco visibile entro 3 caselle dall'inizio di una giornata intera */
      if (cEraTempo(S, c.gMinaccia)) segnaSconfitta(S, { tipo: 'B1', i: i, g: S.giorno, pstato: c.pstato });
    } else {
      registra(S, (c.t === 'borgo' ? 'Il borgo' : 'La casa') + ' in ' + nomeCasella(c.y * W + c.x) + ' brucia, ma le persone erano già al sicuro.', true);
    }
  }

  function iniziaGiorno(S, g) {
    S.rng = rngGiorno(S, g);
    var r = S.rng;
    function pick(a) { return a[Math.floor(r() * a.length)]; }
    if (g === 1) S.paPrepAvanzo = S.pa;
    S.giorno = g;
    S.pa = D.PA_GIORNO + S.paProssimo; S.paProssimo = 0; S.paMax = S.pa;
    var m = S.meteo.giorni[g];
    registra(S, 'Giorno ' + g + ': vento da ' + D.DIR_NOMI[m.dir] + ' ' + D.VENTO_NOMI[m.v] + ', ' + D.CONDIZIONI[m.cond].toLowerCase() + '. Pericolosità ' + D.PERICOLO[pericolo(m)] + '.', true);
    /* il vento può girare rispetto alla previsione */
    if (g >= 2 && r() < 0.18 && m.v > 0) {
      var vecchio = m.dir;
      m.dir = (m.dir + pick([2, -2, 3, -3, 1, -1]) + 8) % 8;
      registra(S, 'Cambio del vento: era previsto da ' + D.DIR_NOMI[vecchio] + ', ora soffia da ' + D.DIR_NOMI[m.dir] + '.', true);
      /* le giornate successive seguono la nuova direzione con probabilità alta */
      if (S.meteo.giorni[g + 1] && r() < 0.6) S.meteo.giorni[g + 1].dir = m.dir;
    }
    /* inneschi del calendario */
    S.calendario.forEach(function (e) {
      if (e.g !== g || e.fatto) return;
      e.fatto = true;
      if (e.umana && S.campagne > 0 && r() < 0.17 * S.campagne) {
        S.cont.evitati++; e.esito = 'evitato';
        registra(S, 'Un comportamento a rischio (' + D.CAUSE[e.causa] + ') è stato evitato grazie alla campagna informativa.');
        return;
      }
      if (innesca(S, e.i, null, -1)) { S.celle[e.i].causa = e.causa; e.esito = 'acceso'; } else e.esito = 'nullo';
    });
    /* imprevisti */
    if (r() < 0.18) {
      var strade = [];
      S.celle.forEach(function (c, k) { if (c.t === 'strada' && c.blocco === 0 && !c.staz) strade.push(k); });
      if (strade.length) {
        var sb = pick(strade); S.celle[sb].blocco = 2;
        registra(S, 'Strada interrotta in ' + nomeCasella(sb) + ' (albero caduto): per due giorni arrivi ed evacuazioni richiedono più tempo.', true);
      }
    }
    if (r() < 0.30) {
      var liberi = [];
      S.celle.forEach(function (c, k) { if ((c.t === 'bosco' || c.t === 'prato') && !c.tur && c.stato === 'ok' && c.h <= 3) liberi.push(k); });
      if (liberi.length) {
        var tk = pick(liberi), nT = 3 + Math.floor(r() * 6);
        S.celle[tk].tur = { n: nT, stato: 'ignara', arrivo: g, agire: g };
        S.turistiTot += nT;
        registra(S, 'Un gruppo di escursionisti è in cammino in ' + nomeCasella(tk) + ': non sanno nulla del rischio. Puoi avvisarli.', true);
      }
    }
    if (g >= 3 && r() < 0.15 && S.sq > 1) {
      S.sqImp = g + 1;
      registra(S, 'Una squadra è impegnata su un altro incendio in regione: per due giorni ce n\'è una in meno.', true);
    }
    /* decisione */
    S.carta = null;
    var restanti = D.CARTE.filter(function (cr) { return S.cartePassate.indexOf(cr.id) < 0; });
    var servono = 3 - S.cartePassate.length;
    var vuole = restanti.length && S.cartePassate.length < 5 && (r() < 0.42 || (servono > 0 && GIORNI - g <= servono + 1));
    if (vuole) {
      var cr2 = pick(restanti);
      S.cartePassate.push(cr2.id);
      var ordine = cr2.opzioni.map(function (o, k) { return k; });
      /* l'ordine delle risposte cambia a ogni tentativo, senza toccare il resto della giornata */
      var ro = rngGiorno(S, 3000 + g + 131 * S.tentativo);
      for (var a = ordine.length - 1; a > 0; a--) { var b = Math.floor(ro() * (a + 1)); var tmp = ordine[a]; ordine[a] = ordine[b]; ordine[b] = tmp; }
      S.carta = { id: cr2.id, ordine: ordine };
    }
    /* decrementi di durata sono applicati a fine giornata */
    aggiornaVisibilita(S);
    segnaMinacce(S, g);
  }

  /* Risposta a una decisione. passiva = true quando la giornata si chiude senza risposta.
     Nessun verdetto nella cronaca: si descrive che cosa succede. */
  function rispondiCarta(S, k, passiva) {
    if (!S.carta) return null;
    var cr = null;
    D.CARTE.forEach(function (x) { if (x.id === S.carta.id) cr = x; });
    var idx = S.carta.ordine[k];
    var op = cr.opzioni[idx];
    var esito = { ok: op.ok, perche: cr.perche, fonte: cr.fonte, titolo: cr.titolo, scelta: op.t, passiva: !!passiva };
    S.risposteCarte.push({ id: cr.id, ok: op.ok, k: idx, passiva: !!passiva, g: S.giorno });
    registra(S, passiva ? 'Decisione «' + cr.titolo + '»: nessuna risposta. ' + cr.passivaTesto : 'Decisione «' + cr.titolo + '»: è stata scelta la risposta «' + op.t + '»', true);
    if (!op.ok) {
      S.paProssimo -= D.PENALITA_PA;
      conseguenza(S, cr, !!passiva);
    }
    S.carta = null;
    return esito;
  }

  /* Conseguenze delle risposte sbagliate o mancate: solo meccaniche che il gioco ha già */
  function conseguenza(S, cr, passiva) {
    var C = S.celle, g = S.giorno, r = rngGiorno(S, 2000 + g);
    function vicinoFuoco(filtro) {
      var best = -1, bd = 99;
      C.forEach(function (c, k) {
        if (!filtro(c, k)) return;
        C.forEach(function (f, a) {
          if (f.stato !== 'fuoco') return;
          var d = cheb(a, k) + (f.vis ? 0 : 2);
          if (d < bd || (d === bd && r() < 0.5)) { bd = d; best = k; }
        });
      });
      return best;
    }
    if (cr.conseguenza === 'innesco' && cr.innesco) {
      var cella = trovaCellaInnesco(S, cr.innesco, r);
      S.calendario.push({ g: Math.min(GIORNI, g + 1), causa: cr.innesco, i: cella, umana: false, fatto: false, extra: true });
    } else if (cr.conseguenza === 'blocco') {
      var sb = vicinoFuoco(function (c) { return c.t === 'strada' && !c.staz; });
      if (sb < 0) { var st = []; C.forEach(function (c, k) { if (c.t === 'strada' && !c.staz) st.push(k); }); sb = st.length ? st[Math.floor(r() * st.length)] : -1; }
      if (sb >= 0) {
        C[sb].blocco = Math.max(C[sb].blocco, 2);
        registra(S, 'Le auto dei curiosi restano ferme sul ciglio in ' + nomeCasella(sb) + ': per due giorni arrivi ed evacuazioni richiedono più tempo.', true);
      }
    } else if (cr.conseguenza === 'ritardo') {
      S.socialFino = g + 1;
      registra(S, 'Nessuno ha chiamato subito: per oggi e domani le segnalazioni al 112 partono in ritardo e le squadre arrivano un giorno dopo.', true);
    } else if (cr.conseguenza === 'persona') {
      var pk = vicinoFuoco(function (c) { return (c.t === 'bosco' || c.t === 'prato' || c.t === 'coltivo') && c.stato === 'ok' && !c.tur && !c.taglio && !c.vasca; });
      if (pk >= 0) {
        C[pk].tur = { n: 1, stato: 'ignara', arrivo: g, agire: g + 1, cittadino: true };
        registra(S, 'Un abitante si è avvicinato al fuoco in ' + nomeCasella(pk) + ' con il tubo da giardino: va avvisato e invitato ad allontanarsi.', true);
      }
    }
  }

  /* ---------- fine giornata: lotta e propagazione ---------- */
  function acqua(S, i) {
    var b = 0, rif = false;
    S.celle.forEach(function (z, k) {
      if (z.vasca && cheb(i, k) <= 3) { b = Math.max(b, 1); if (z.rifornita === S.giorno) rif = true; }
    });
    return b + (b && rif ? 1 : 0);
  }
  function taglioVicino(S, i) {
    return vicinati(S, i, 1).some(function (k) { return S.celle[k].taglio; });
  }

  function lottaAttiva(S) {
    var C = S.celle, g = S.giorno;
    var attivi = C.map(function (c, k) { return k; }).filter(function (k) { var c = C[k]; return c.stato === 'fuoco' && c.segn !== null && g >= c.segn; });
    if (!attivi.length) return;
    var squadre = S.sq - (g <= S.sqImp ? 1 : 0);
    function punteggioBersaglio(k) {
      var c = C[k], p = c.int * 2;
      vicinati(S, k, 2).forEach(function (a) {
        var z = C[a], d = cheb(k, a);
        if ((z.t === 'casa' || z.t === 'borgo') && z.stato === 'ok') {
          if (z.pstato === 'evacuata') p += (d <= 1 ? 8 : 3);
          else p += (d <= 1 ? 30 : 10);
        }
        if (z.tur && z.tur.stato !== 'avvisato') p += 12;
      });
      if (S.prio >= 0 && cheb(k, S.prio) <= 1) p += 60;
      return p;
    }
    var scelti = [], rimasti = attivi.slice();
    var s;
    for (s = 0; s < squadre && rimasti.length; s++) {
      var migliore = -1, mp = -1e9;
      rimasti.forEach(function (k) {
        var p = punteggioBersaglio(k);
        if (scelti.some(function (t0) { return cheb(k, t0) <= 1; })) p -= 8;
        if (p > mp) { mp = p; migliore = k; }
      });
      scelti.push(migliore);
      rimasti = rimasti.filter(function (k) { return k !== migliore; });
    }
    scelti.forEach(function (t) {
      var c = C[t];
      var ac = acqua(S, t), tg = taglioVicino(S, t) ? 1 : 0;
      var rid = 1 + ac + tg;
      if (ac) S.cont.bonusAcqua++;
      if (tg) S.cont.bonusTaglio++;
      c.int = Math.max(0, c.int - rid);
      vicinati(S, t, 1).forEach(function (k) { if (k !== t && C[k].stato === 'fuoco') C[k].int = Math.max(0, C[k].int - 1); });
    });
    /* concorso aereo, chiesto dalla SOUP regionale al COAU per incendi estesi */
    var estesi = attivi.length;
    if (g > S.aereoFino && S.aerei > 0 && estesi >= 5) {
      S.aerei--; S.aereoFino = g + 1;
      registra(S, 'La sala operativa regionale (SOUP) chiede il concorso aereo: un elicottero lavora sull\'incendio per due giornate.', true);
    }
    if (g <= S.aereoFino) {
      var alti = attivi.filter(function (k) { return C[k].stato === 'fuoco'; }).sort(function (a, b) { return C[b].int - C[a].int; }).slice(0, 3);
      alti.forEach(function (k) {
        var bonus = 0;
        C.forEach(function (z, a) { if ((z.t === 'lago' && cheb(a, k) <= 4) || (z.vasca && z.rifornita === g && cheb(a, k) <= 4)) bonus = 1; });
        C[k].int = Math.max(0, C[k].int - 1 - bonus);
      });
    }
    C.forEach(function (c) {
      if (c.stato === 'fuoco' && c.int <= 0) { c.stato = 'spento'; c.braci = 2; c.vis = false; }
    });
  }

  function probPropaga(S, a, b, m, dxy) {
    var cs = S.celle[a], ct = S.celle[b];
    var base = 0.30;
    var srcF = [0, 0.6, 1.0, 1.4][cs.int];
    var fuelF = [0, 0.55, 1.0, 1.45][clamp(ct.fuel, 0, 3)];
    if (ct.t === 'casa' || ct.t === 'borgo') fuelF *= 1.4;
    var wv = VET[(m.dir + 4) % 8];
    var len = Math.sqrt(dxy[0] * dxy[0] + dxy[1] * dxy[1]);
    var cosT = (dxy[0] * wv[0] + dxy[1] * wv[1]) / (len * Math.sqrt(wv[0] * wv[0] + wv[1] * wv[1]));
    var wf = m.v === 0 ? 1 : Math.max(0.15, 1 + 0.35 * m.v * cosT);
    var dh = ct.h - cs.h;
    var sf = dh > 0 ? 1 + 0.35 * dh : (dh < 0 ? 1 / (1 + 0.25 * -dh) : 1);
    var cf = m.cond === 'caldo' ? 1.3 : (m.cond === 'secco' ? 1.2 : (m.cond === 'pioggia' ? 0.15 : 1));
    var diag = (dxy[0] !== 0 && dxy[1] !== 0) ? 0.7 : 1;
    return Math.min(0.95, base * srcF * fuelF * wf * sf * cf * diag);
  }

  function propaga(S) {
    var C = S.celle, r = S.rng, g = S.giorno, m = S.meteo.giorni[g];
    var fuochi = [];
    C.forEach(function (c, k) { if (c.stato === 'fuoco') fuochi.push(k); });
    var nuovi = [];
    fuochi.forEach(function (a) {
      var ca = C[a];
      VIC8.forEach(function (v) {
        var nx = ca.x + v[0], ny = ca.y + v[1];
        if (!dentro(nx, ny)) return;
        var b = ix(nx, ny), cb = C[b];
        if (cb.stato !== 'ok' || !D.TERRENI[cb.t].brucia || cb.taglio || cb.vasca) return;
        if (r() < probPropaga(S, a, b, m, v)) nuovi.push({ b: b, da: a, spot: false });
      });
      /* faville: con vento almeno moderato il fuoco salta una strada o un viale */
      if (m.v >= 2 && ca.int >= 2) {
        var wv = VET[(m.dir + 4) % 8], dist;
        for (dist = 2; dist <= 3; dist++) {
          var sx = ca.x + wv[0] * dist, sy = ca.y + wv[1] * dist;
          if (!dentro(sx, sy)) continue;
          var sb = ix(sx, sy), cs2 = C[sb];
          if (cs2.stato !== 'ok' || !D.TERRENI[cs2.t].brucia || cs2.taglio || cs2.vasca) continue;
          var ps = 0.05 * (m.v - 1) * (ca.int - 1) * [0, 0.55, 1, 1.45][clamp(cs2.fuel, 0, 3)] * (m.cond === 'pioggia' ? 0.15 : 1);
          if (r() < ps) nuovi.push({ b: sb, da: a, spot: true });
        }
      }
    });
    nuovi.forEach(function (n) {
      var cb = C[n.b], ca = C[n.da];
      if (cb.stato !== 'ok') return;
      var segn = null;
      if (!n.spot && ca.segn !== null) segn = Math.max(ca.segn, g + 1);
      if (innesca(S, n.b, segn, n.da, n.spot)) {
        if (!n.spot) { C[n.b].vis = ca.vis; C[n.b].det = ca.vis ? g : null; if (ca.vis) S.cont.visTot++; }
        if (n.spot) registra(S, 'Una favilla portata dal vento accende un nuovo focolaio lontano dal fronte.', true);
      }
    });
  }

  function evoluzione(S) {
    var C = S.celle, g = S.giorno, m = S.meteo.giorni[g], r = S.rng;
    C.forEach(function (c, k) {
      if (c.stato === 'fuoco') {
        if (m.cond === 'pioggia') c.int = Math.max(0, c.int - 1);
        if (c.int <= 0) { if (c.vis && c.segn === null) { S.cont.nonSegn++; S.nonSegnalati.push({ i: k, det: c.det }); } c.stato = 'spento'; c.braci = 2; c.vis = false; return; }
        c.eta++;
        var cap = Math.min(3, Math.max(1, c.fuel) + (m.v >= 3 ? 1 : 0));
        c.int = Math.min(cap, c.int + 1);
        var dur = Math.max(1, c.fuel) + ((c.t === 'casa' || c.t === 'borgo') ? 1 : 0);
        if (c.eta >= dur) { if (c.vis && c.segn === null) { S.cont.nonSegn++; S.nonSegnalati.push({ i: k, det: c.det }); } c.stato = 'bruciato'; c.fuel = 0; c.int = 0; c.vis = false; c.braci = 0; }
      } else if (c.stato === 'spento') {
        var pr = 0.2 + 0.1 * m.v + (m.cond === 'caldo' ? 0.1 : 0) - (m.cond === 'pioggia' ? 0.3 : 0);
        if (r() < pr) {
          c.stato = 'fuoco'; c.int = 1; c.eta = 0; c.segn = null; c.vis = false; c.det = null;
          c.da = -1; c.gNato = g; c.spot = false; c.gSegn = null; c.causa = 'ripresa';
          registra(S, 'Ripresa di fuoco in ' + nomeCasella(k) + ': la zona non era stata bonificata. Va segnalata di nuovo al 112.', true);
        } else {
          c.braci--;
          if (c.braci <= 0) { c.stato = 'bruciato'; c.fuel = 0; }
        }
      }
    });
  }

  function fineGiorno(S) {
    var C = S.celle, g = S.giorno;
    /* decisione senza risposta: vale la risposta passiva */
    if (S.carta) {
      var crp = null;
      D.CARTE.forEach(function (x) { if (x.id === S.carta.id) crp = x; });
      rispondiCarta(S, S.carta.ordine.indexOf(crp.passiva), true);
    }
    S.rng = rngGiorno(S, 1000 + g);
    /* evacuazioni e turisti */
    C.forEach(function (c) {
      if (c.pstato === 'evacuando' && c.evacFine <= g) { c.pstato = 'evacuata'; }
      if (c.tur && c.tur.stato === 'avvisato') { c.tur = null; }
      else if (c.tur && g - c.tur.arrivo >= 3) { c.tur = null; }
    });
    var prima = S.cont.coinvolte;
    lottaAttiva(S);
    propaga(S);
    evoluzione(S);
    /* case salvate dalla fascia: la casa con fascia che ha un incendio accanto e resta in piedi */
    C.forEach(function (c, k) {
      if (c.fascia && c.stato === 'ok' && vicinati(S, k, 1).some(function (a) { return C[a].stato === 'fuoco' || C[a].stato === 'bruciato'; })) {
        if (!c.fasciaConta) { c.fasciaConta = true; S.cont.fasciaSalva++; }
      }
    });
    /* durata dei blocchi stradali */
    C.forEach(function (c) { if (c.blocco > 0) c.blocco--; });
    if (S.prio >= 0 && C[S.prio].stato !== 'fuoco') S.prio = -1;
    aggiornaVisibilita(S);
    segnaMinacce(S, g + 1);
    var burn = 0;
    C.forEach(function (c) { if (c.stato === 'fuoco') burn++; });
    registra(S, 'Fine giornata ' + g + ': ' + (burn ? burn + ' caselle ancora in fiamme.' : 'nessun incendio attivo.'));
    if (S.cont.coinvolte > prima) registra(S, 'Attenzione: ci sono ancora persone da avvisare o far allontanare.', true);
    if (S.sconfitta && S.modo !== 'aiuto' && !S.sconfittaVista) {
      S.fine = true; S.esito = 'sconfitta';
      S.punteggio = punteggio(S);
      return 'sconfitta';
    }
    var aiutoStop = !!(S.sconfitta && S.modo === 'aiuto' && !S.sconfittaVista);
    if (g >= GIORNI) { concludi(S); return aiutoStop ? 'aiuto' : true; }
    iniziaGiorno(S, g + 1);
    return aiutoStop ? 'aiuto' : false;
  }

  function concludi(S) {
    /* epilogo: gli incendi rimasti si esauriscono con le squadre sul posto */
    var e = 0;
    S.epilogo = true;
    while (e++ < 4 && contaFuoco(S) > 0) {
      S.giorno++;
      S.celle.forEach(function (c) { if (c.stato === 'fuoco' && c.segn === null) { c.segn = S.giorno; if (c.vis && c.det !== null) S.cont.ritardi.push(S.giorno - c.det); else S.cont.ritardi.push(2); } });
      S.meteo.giorni[S.giorno] = { dir: 0, v: 0, cond: 'sereno' };
      lottaAttiva(S); propaga(S); evoluzione(S);
    }
    S.celle.forEach(function (c) { if (c.stato === 'spento') { c.stato = 'bruciato'; } });
    S.fine = true;
    S.esito = (S.sconfitta && S.modo !== 'aiuto' && !S.sconfittaVista) ? 'sconfitta' : 'vittoria';
    S.punteggio = punteggio(S);
    return true;
  }

  /* ---------- punteggio ---------- */
  function punteggio(S) {
    var cont = S.cont, tot = S.totali;
    var persTot = tot.pers + S.turistiTot;
    var pP = 35 * (1 - Math.min(1, 2.5 * cont.coinvolte / Math.max(1, persTot)));
    var pC = 15 * (1 - Math.min(1, 2 * cont.caseperse / Math.max(1, tot.case)));
    var bruc = 0;
    S.celle.forEach(function (c) { if ((c.stato === 'bruciato' || c.stato === 'spento' || c.stato === 'fuoco') && D.TERRENI[c.t].brucia && c.t !== 'casa' && c.t !== 'borgo') bruc++; });
    S.bruciato = bruc;
    var pB = 15 * (1 - Math.min(1, 2.5 * bruc / Math.max(1, tot.veg)));
    var media = cont.ritardi.length ? cont.ritardi.reduce(function (a, b) { return a + b; }, 0) / cont.ritardi.length : 0;
    var pT = cont.visTot > 0 ? 15 * (1 - Math.min(1, media / 2)) * (1 - Math.min(1, cont.nonSegn / cont.visTot)) : 15;
    var util = cont.evitati + cont.bonusAcqua + cont.bonusTaglio + cont.fasciaSalva + cont.vedetta;
    var pV = 10 * Math.min(1, util / 5);
    var ok = S.risposteCarte.filter(function (x) { return x.ok; }).length;
    var pD = S.risposteCarte.length ? 10 * ok / S.risposteCarte.length : 10;
    var parti = [
      { id: 'persone', nome: 'Persone al sicuro', val: Math.round(pP), max: 35 },
      { id: 'case', nome: 'Case e borghi in piedi', val: Math.round(pC), max: 15 },
      { id: 'bosco', nome: 'Bosco e campagna risparmiati', val: Math.round(pB), max: 15 },
      { id: 'tempo', nome: 'Rapidità delle segnalazioni', val: Math.round(pT), max: 15 },
      { id: 'prev', nome: 'Prevenzione che ha funzionato', val: Math.round(pV), max: 10 },
      { id: 'scelte', nome: 'Scelte giuste con i cittadini', val: Math.round(pD), max: 10 }
    ];
    var somma = parti.reduce(function (a, p) { return a + p.val; }, 0);
    return { totale: Math.min(100, somma), max: 100, parti: parti, ritardoMedio: media, bruciato: bruc, util: util };
  }

  /* ---------- analisi della stagione: che cosa è successo e perché ----------
     Restituisce un oggetto pronto per la schermata di fine (esito-partita.js).
     I testi hanno per soggetto l'azione, mai «tu». */
  function analisiErrore(S) {
    var C = S.celle, E = D.ESITI;
    function nome(i) { return nomeCasella(i); }
    function quando(g) { return g <= 0 ? 'Preparazione' : 'Giorno ' + g; }
    function luogo(c) { return c.t === 'borgo' ? 'il borgo' : (c.t === 'casa' ? 'la casa' : 'la casella'); }
    function cartaDi(id) { var cr = null; D.CARTE.forEach(function (x) { if (x.id === id) cr = x; }); return cr; }
    function giusta(cr) { var t = ''; cr.opzioni.forEach(function (o) { if (o.ok) t = o.t; }); return t; }

    /* percorso del fuoco, all'indietro con c.da */
    function percorso(i) {
      var out = [i], k = i, guard = 0;
      while (C[k] && C[k].da !== undefined && C[k].da >= 0 && guard++ < 200) {
        k = C[k].da;
        if (out.indexOf(k) >= 0) break;
        out.push(k);
      }
      return out.reverse();
    }
    function vento(da, a) {
      var cont = {}, best = -1, bn = 0, g;
      for (g = Math.max(1, da); g <= Math.min(GIORNI, a); g++) {
        var m = S.meteo.giorni[g];
        if (!m || m.v === 0) continue;
        cont[m.dir] = (cont[m.dir] || 0) + 1;
        if (cont[m.dir] > bn) { bn = cont[m.dir]; best = m.dir; }
      }
      return best;
    }

    var errori = [], bene = [], linea = [], perc = [], titolo, dettaglio = '', esito = S.esito || 'vittoria';
    var sc = esito === 'sconfitta' ? S.sconfitta : null;

    function errCarte() {
      S.risposteCarte.forEach(function (rc) {
        if (rc.ok) return;
        var cr = cartaDi(rc.id);
        errori.push({
          peso: 20, g: rc.g, dove: '',
          azione: rc.passiva ? 'alla decisione «' + cr.titolo + '» non è arrivata nessuna risposta' : 'alla decisione «' + cr.titolo + '» è stata scelta la risposta «' + cr.opzioni[rc.k].t + '»',
          fare: 'Rispondere: «' + giusta(cr) + '»',
          perche: cr.perche, fonte: cr.fonte, ricordare: cr.ricordare || E.ricordaPersone, carta: cr.id
        });
      });
    }

    if (sc) {
      var c = C[sc.i];
      perc = percorso(sc.i);
      var o = C[perc[0]];
      /* primo giorno in cui il fuoco di questo percorso era visibile e primo giorno della segnalazione */
      var dSeen = 99, cSeen = -1, dSegn = 99;
      perc.forEach(function (k) {
        var z = C[k];
        if (z.det !== null && z.det !== undefined && z.det < dSeen) { dSeen = z.det; cSeen = k; }
        if (z.gSegn !== null && z.gSegn !== undefined && z.gSegn < dSegn) dSegn = z.gSegn;
      });
      var causa = o.causa === 'ripresa' ? 'ripresa di fuoco in una zona non bonificata' : (D.CAUSE[o.causa] || (o.spot ? 'favilla portata dal vento' : 'causa non nota'));
      linea.push({ g: o.gNato, t: 'Il fuoco nasce in ' + nome(perc[0]) + ' (' + causa + ').' });
      if (cSeen >= 0) linea.push({ g: dSeen, t: 'Il fuoco si vede in ' + nome(cSeen) + '.' });
      if (dSegn !== 99) linea.push({ g: dSegn, t: 'Parte la segnalazione al 112.' });
      var vd = vento(o.gNato, sc.g);
      var frase = 'È nato il giorno ' + Math.max(1, o.gNato) + ' in ' + nome(perc[0]) + ' (' + causa + ').';
      if (cSeen >= 0) frase += ' Si vedeva dal giorno ' + dSeen + (dSegn !== 99 ? ' ed è stato segnalato al 112 il giorno ' + dSegn + '.' : ' e non è stato segnalato al 112.');
      if (vd >= 0) frase += ' Il vento da ' + D.DIR_NOMI[vd] + ' lo ha spinto verso ' + D.DIR_VERSO[vd].toLowerCase() + '.';
      dettaglio = frase;

      if (sc.tipo === 'B1') {
        titolo = 'Stagione interrotta: a ' + nome(sc.i) + ' il fuoco è arrivato prima che le persone fossero al sicuro.';
        var sotto = sc.pstato === 'allertata' ? 'L\'avviso è partito, ma l\'evacuazione non è stata avviata in tempo.' : 'L\'avviso alla popolazione non è partito in tempo.';
        dettaglio = sotto + ' ' + dettaglio;
        if (c.gMinaccia) linea.push({ g: c.gMinaccia, t: 'Il fuoco è visibile a meno di 3 caselle da ' + nome(sc.i) + '.' });
        if (c.gAllerta !== undefined) linea.push({ g: c.gAllerta, t: 'Avviso ai cittadini di ' + nome(sc.i) + '.' });
        if (sc.pstato === 'allertata') {
          errori.push({ peso: 95, g: c.gAllerta !== undefined ? c.gAllerta : c.gMinaccia, dove: nome(sc.i),
            azione: 'le persone di ' + nome(sc.i) + ' erano state informate, ma l\'evacuazione non è stata avviata',
            fare: 'Dopo l\'avviso, supportare subito l\'evacuazione disposta dal sindaco, lo stesso giorno.',
            perche: E.percheEvac, fonte: 'F8', ricordare: E.ricordaPersone });
        } else {
          errori.push({ peso: 100, g: c.gMinaccia, dove: nome(sc.i),
            azione: 'le persone di ' + nome(sc.i) + ' non sono state informate, con il fuoco visibile a meno di 3 caselle',
            fare: 'Informare i cittadini di ' + nome(sc.i) + ' il giorno ' + c.gMinaccia + ' e poi supportare l\'evacuazione.',
            perche: E.perchePersone, fonte: 'F8', ricordare: E.ricordaPersone });
        }
        var prioVicina = S.prioStorico.some(function (p) { return cheb(p.i, sc.i) <= 3 && p.g >= (c.gMinaccia || 1); });
        if (!prioVicina) errori.push({ peso: 30, g: c.gMinaccia, dove: nome(sc.i),
          azione: 'alla sala operativa non è stato segnalato che vicino a ' + nome(sc.i) + ' c\'erano case e persone',
          fare: 'Segnalare alla sala operativa le case di ' + nome(sc.i) + ', toccando il fuoco più vicino.',
          perche: E.percheDos, fonte: 'F7', ricordare: E.ricordaPersone });
        if (!c.fascia && S.paPrepAvanzo >= D.COSTI.fascia) errori.push({ peso: 10, g: 0, dove: nome(sc.i),
          azione: 'attorno a ' + nome(sc.i) + ' non c\'era una fascia di sicurezza, e in preparazione erano rimaste ' + S.paPrepAvanzo + ' azioni',
          fare: 'In preparazione, creare la fascia di sicurezza attorno a ' + nome(sc.i) + '.',
          perche: E.percheFascia, fonte: 'F1', ricordare: E.ricordaPrevenzione });
      } else {
        var tc = sc.tur;
        titolo = 'Stagione interrotta: a ' + nome(sc.i) + (tc.cittadino ? ' un abitante' : ' un gruppo di escursionisti') + ' non è stato avvisato prima dell\'arrivo del fuoco.';
        linea.push({ g: tc.arrivo, t: tc.cittadino ? 'Un abitante si avvicina al fuoco in ' + nome(sc.i) + '.' : 'Gli escursionisti sono in cammino in ' + nome(sc.i) + ' (annunciati nella cronaca).' });
        var gAvv = Math.max(tc.agire, tc.gMinaccia || 0);
        if (tc.gMinaccia) linea.push({ g: tc.gMinaccia, t: 'Il fuoco è visibile a meno di 3 caselle da ' + nome(sc.i) + '.' });
        errori.push({ peso: 100, g: gAvv, dove: nome(sc.i),
          azione: tc.cittadino ? 'l\'abitante che si era avvicinato al fuoco in ' + nome(sc.i) + ' non è stato avvisato né invitato ad allontanarsi' : 'gli escursionisti annunciati in ' + nome(sc.i) + ' non sono stati avvisati',
          fare: 'Usare «Informa i cittadini» vicino a ' + nome(sc.i) + ' entro il giorno ' + gAvv + '.',
          perche: E.percheAvviso, fonte: 'F1,F8', ricordare: E.ricordaPersone });
      }
      linea.push({ g: sc.g, t: 'Il fuoco arriva a ' + nome(sc.i) + '. La stagione si ferma.' });
      if (cSeen >= 0 && (dSegn === 99 || dSegn > dSeen)) errori.push({ peso: dSegn === 99 ? 70 : 60, g: dSeen, dove: nome(cSeen),
        azione: dSegn === 99 ? 'il fuoco visibile in ' + nome(cSeen) + ' non è stato segnalato al 112' : 'il fuoco visibile in ' + nome(cSeen) + ' dal giorno ' + dSeen + ' è stato segnalato al 112 il giorno ' + dSegn,
        fare: 'Segnalare al 112 il giorno ' + dSeen + ', appena visibile, dando un riferimento.',
        perche: E.percheSegnala, fonte: 'F3,F4', ricordare: E.ricordaSegnala });
      errCarte();
    } else {
      /* stagione arrivata alla fine */
      var coinvolte = [];
      C.forEach(function (z, k) { if (z.coinvolta) coinvolte.push(k); });
      titolo = (coinvolte.length || S.turCoinvolti.length || (S.sconfitta && S.modo === 'aiuto')) ? 'Stagione conclusa: non tutte le persone sono state avvisate o messe al sicuro in tempo.' : 'Stagione conclusa: tutte le persone sono state messe al sicuro.';
      coinvolte.forEach(function (k) {
        var z = C[k];
        errori.push({ peso: 80, g: z.gMinaccia || z.gCoinvolta, dove: nome(k),
          azione: 'il fuoco è arrivato a ' + nome(k) + ' mentre c\'erano ancora persone' + (z.gMinaccia ? '' : ' (era nascosto: nessun giorno intero per avvisarle)'),
          fare: z.gMinaccia ? 'Informare i cittadini di ' + nome(k) + ' il giorno ' + z.gMinaccia + ' e supportare l\'evacuazione.' : 'Tenere d\'occhio le case vicine ai boschi con pattuglie e posti di avvistamento, così il fuoco si vede prima.',
          perche: E.perchePersone, fonte: 'F8', ricordare: E.ricordaPersone });
      });
      S.turCoinvolti.forEach(function (t) {
        errori.push({ peso: 75, g: Math.max(t.agire, t.gMinaccia || 0), dove: nome(t.i),
          azione: (t.cittadino ? 'l\'abitante in ' : 'gli escursionisti in ') + nome(t.i) + ' non sono stati avvisati prima dell\'arrivo del fuoco',
          fare: 'Usare «Informa i cittadini» vicino a ' + nome(t.i) + '.', perche: E.percheAvviso, fonte: 'F1,F8', ricordare: E.ricordaPersone });
      });
      S.nonSegnalati.slice(0, 2).forEach(function (n) {
        errori.push({ peso: 50, g: n.det, dove: nome(n.i), azione: 'il fuoco visibile in ' + nome(n.i) + ' non è stato segnalato al 112',
          fare: 'Segnalare al 112 il giorno ' + n.det + ', appena visibile.', perche: E.percheSegnala, fonte: 'F3,F4', ricordare: E.ricordaSegnala });
      });
      S.tardive.slice(0, 2).forEach(function (t) {
        errori.push({ peso: 40, g: t.det, dove: nome(t.i), azione: 'il fuoco in ' + nome(t.i) + ', visibile dal giorno ' + t.det + ', è stato segnalato al 112 il giorno ' + t.g,
          fare: 'Segnalare al 112 il giorno ' + t.det + ', appena visibile.', perche: E.percheSegnala, fonte: 'F3,F4', ricordare: E.ricordaSegnala });
      });
      errCarte();
    }

    /* cose fatte bene (al massimo 3) */
    var subito = S.cont.ritardi.filter(function (x) { return x === 0; }).length;
    if (subito) bene.push(subito === 1 ? 'Un incendio è stato segnalato al 112 il giorno stesso in cui si è visto.' : subito + ' incendi sono stati segnalati al 112 il giorno stesso in cui si sono visti.');
    if (S.cont.evacuazioni) bene.push('Evacuazioni supportate: ' + S.cont.evacuazioni + '.');
    else if (S.cont.avvisi) bene.push('Avvisi alla popolazione: ' + S.cont.avvisi + '.');
    if (S.cont.fasciaSalva) bene.push('Le fasce di sicurezza hanno protetto ' + S.cont.fasciaSalva + (S.cont.fasciaSalva === 1 ? ' abitato.' : ' abitati.'));
    if (S.cont.evitati && bene.length < 3) bene.push('La campagna informativa ha evitato ' + S.cont.evitati + (S.cont.evitati === 1 ? ' comportamento a rischio.' : ' comportamenti a rischio.'));
    var okc = S.risposteCarte.filter(function (x) { return x.ok; }).length;
    if (okc && bene.length < 3) bene.push('Decisioni con i cittadini risolte nel modo indicato dalle fonti: ' + okc + '.');

    errori.sort(function (a, b) { return b.peso - a.peso; });
    var top = errori[0];
    var momento, fare, perche, fonte, ricordare;
    if (top) {
      momento = { quando: quando(top.g), dove: top.dove, azione: top.azione.charAt(0).toUpperCase() + top.azione.slice(1) + '.' };
      fare = top.fare; perche = top.perche; fonte = top.fonte; ricordare = top.ricordare;
    } else {
      momento = { quando: 'Tutta la stagione', dove: '', azione: 'Ogni fuoco visibile è stato segnalato e le persone vicine sono state informate.' };
      fare = 'Niente di diverso: si può provare una stagione nuova, con un altro meteo.';
      perche = E.percheSegnala; fonte = 'F3,F4'; ricordare = E.ricordaSegnala;
    }
    linea.sort(function (a, b) { return a.g - b.g; });
    return {
      esito: esito, titolo: titolo, dettaglio: dettaglio, momento: momento, fare: fare, perche: perche, fonte: fonte, ricordare: ricordare,
      altri: errori.slice(1, 4).map(function (e) { return (e.g > 0 ? 'Giorno ' + e.g + ': ' : 'Preparazione: ') + e.azione + '. ' + e.fare; }),
      bene: bene.slice(0, 3), percorso: perc, linea: linea.slice(0, 6), sconfitta: sc
    };
  }

  root.BAI_MOTORE = {
    nuovaPartita: nuovaPartita, azioni: azioni, esegui: esegui, campagna: campagna, annulla: annulla,
    iniziaGiorno: iniziaGiorno, fineGiorno: fineGiorno, rispondiCarta: rispondiCarta, aggiornaVisibilita: aggiornaVisibilita,
    analisiErrore: analisiErrore,
    pericolo: pericolo, nomeCasella: nomeCasella, creaRng: creaRng, punteggio: punteggio,
    cheb: cheb, W: W, H: H, GIORNI: GIORNI, VET: VET
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.BAI_MOTORE;
})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
