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

  /* ---------- Pittogrammi (linee semplici, senza persone) ---------- */
  var GLIFI = {
    casa: '<path d="M10 40 L40 14 L70 40 M18 36 V58 H62 V36 M34 58 V44 H46 V58"/>',
    edificio: '<path d="M12 58 H68 M18 58 V28 H62 V58 M14 28 L40 12 L66 28 M30 58 V44 H38 V58 M44 38 H52 M44 46 H52"/>',
    albero: '<path d="M8 58 H72 M40 58 V38 M40 38 C24 38 22 18 40 12 C58 18 56 38 40 38"/>',
    strada: '<path d="M26 12 L14 58 M54 12 L66 58 M40 14 V22 M40 30 V38 M40 46 V54"/>',
    negozio: '<path d="M10 58 H70 M14 58 V30 H66 V58 M10 30 L16 16 H64 L70 30 M32 58 V42 H48 V58"/>',
    campo: '<path d="M8 20 H72 V56 H8 Z M40 20 V56 M40 38 m-8 0 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0"/>'
  };
  function svgGlifo(nome) {
    return '<svg class="glifo" viewBox="0 0 80 70" width="80" height="70" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' + (GLIFI[nome] || GLIFI.edificio) + '</svg>';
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
        opz('Riattacco e chiamo io il 118.', false),
        opz('Riattacco: mi richiamate voi quando avete l\'ambulanza.', false),
        opz('Resto in linea ma metto il telefono in tasca e mi allontano.', false)
      ]),
      perche: D.PERCHE.trasferimento[0], f: D.PERCHE.trasferimento[1]
    });

    var san1 = sceltaPasso('san_luogo', 'comp', OP.san_apertura, luogoBreve(s),
      ['Ve l\'ho già detto, perché lo chiedete di nuovo?', 'Non ricordo più dove sono.', 'Guardate la posizione del mio telefono e basta.'],
      D.PERCHE.san_luogo);
    san1.sanitario = true;
    passi.push(san1);

    mischia(v.clin).forEach(function (c) {
      var generiche = campiona(D.CLIN_GENERICHE, 2);
      var st = sceltaPasso('clin', 'comp', c[0], c[1], [c[2]].concat(generiche), D.PERCHE.clin);
      st.sanitario = true;
      passi.push(st);
    });

    var istr = D.ISTRUZIONI[v.istr];
    var pm = sceltaPasso('prima_mossa', 'comp', OP.prima_mossa, istr.passi[0], istr.sbagliati, [istr.perche, istr.f]);
    pm.sanitario = true;
    passi.push(pm);

    passi.push({ tipo: 'ordine', chiave: 'ordine', cat: 'ord', op: OP.ordine, passi: istr.passi, perche: istr.perche, f: istr.f, sanitario: true });

    var ch = sceltaPasso('chiusura', 'comp', OP.chiusura,
      'Resto in linea con il telefono libero e riaggancio solo quando me lo dice l\'operatore.',
      ['Riattacco appena sento la sirena dell\'ambulanza.', 'Riattacco e uso il telefono per avvisare i parenti.', 'Riattacco per lasciare libera la linea ai soccorsi.'],
      D.PERCHE.chiusura);
    ch.sanitario = true;
    passi.push(ch);
    return passi;
  }

  /* ---------- Stato e interfaccia ---------- */
  var st = null;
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
    return d;
  }
  function nomeOp(passo) { return passo.sanitario ? 'Operatore sanitario' : 'Operatore 112'; }
  function scorri(nodo) {
    try { nodo.scrollIntoView({ block: 'nearest', behavior: riduci ? 'auto' : 'smooth' }); } catch (e) { nodo.scrollIntoView(); }
  }
  function fonteBreve(sigla) {
    return D.FONTI_BREVI[sigla] ? ' (Fonte: ' + D.FONTI_BREVI[sigla] + '.)' : '';
  }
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
    var dl = document.createElement('dl');
    righe.forEach(function (r) {
      var dt = document.createElement('dt'); dt.textContent = r[0];
      var dd = document.createElement('dd'); dd.textContent = r[1];
      dl.appendChild(dt); dl.appendChild(dd);
    });
    el.scena.appendChild(dl);
  }

  function pulisciScelte() { el.scelte.innerHTML = ''; }

  /* ---------- Cronometro e contatori (solo presentazione, non entrano nel punteggio) ---------- */
  var cronoTimer = null;
  function due(n) { return (n < 10 ? '0' : '') + n; }
  function scriviCrono() {
    if (!st) { return; }
    var sec = Math.floor((Date.now() - st.inizio) / 1000);
    $('crono').textContent = due(Math.floor(sec / 60)) + ':' + due(sec % 60);
  }
  function avviaCrono() { fermaCrono(); scriviCrono(); cronoTimer = setInterval(scriviCrono, 1000); }
  function fermaCrono() { if (cronoTimer) { clearInterval(cronoTimer); cronoTimer = null; } }
  function aggiornaGiuste(conPiu) {
    var n = st.primoTentativo.filter(function (x) { return x.ok; }).length;
    $('giuste').textContent = String(n);
    if (conPiu && !riduci) {
      var piu = document.createElement('span');
      piu.className = 'piu';
      piu.setAttribute('aria-hidden', 'true');
      piu.textContent = '+1';
      $('pill-giuste').appendChild(piu);
      setTimeout(function () { if (piu.parentNode) { piu.parentNode.removeChild(piu); } }, 950);
    }
  }
  function intestazioneTelefono(sanitario) {
    /* il numero chiamato resta sempre il 112: il passaggio alla centrale sanitaria lo fa
       l'operatore, il cittadino non chiama un altro numero */
    $('tel-numero').textContent = '112';
    $('tel-sotto').textContent = sanitario ? 'Passata alla centrale sanitaria (ARES 118)' : 'Numero Unico di Emergenza';
    el.game.classList.toggle('sanitaria', !!sanitario);
  }

  function inizia() {
    var scen = nuovoScenario();
    st = {
      s: scen, passi: costruisciPassi(scen), i: 0, t0: 0, inizio: Date.now(),
      primoTentativo: [], tempi: [], ordinePunti: 0, errori: [], recap: []
    };
    el.log.innerHTML = '';
    pulisciScelte();
    mostraScheda(scen);
    intestazioneTelefono(false);
    aggiornaGiuste(false);
    avviaCrono();
    mostra('game');
    squillo();
    riga('op', 'Linea', 'Chiamata in corso al 112…').classList.add('sistema');
    vaiPasso();
  }

  function aggiornaAvanzamento() {
    var tot = st.passi.length;
    el.avanza.textContent = 'Domanda ' + Math.min(st.i + 1, tot) + ' di ' + tot;
    $('barra-riemp').style.width = Math.round(st.i / tot * 100) + '%';
  }

  function vaiPasso() {
    if (st.i >= st.passi.length) { return fineChiamata(); }
    var p = st.passi[st.i];
    aggiornaAvanzamento();
    intestazioneTelefono(p.sanitario);
    var r = riga('op', nomeOp(p), p.op);
    p.riga = r;
    p.sbagliate = 0;
    st.t0 = Date.now();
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

  function scegli(p, o, b) {
    if (b.disabled) { return; }
    var dt = Date.now() - st.t0;
    riga('tu', 'Tu', o.t);
    if (o.ok) {
      beep(880, 0.15);
      if (p.sbagliate === 0) { st.primoTentativo.push({ chiave: p.chiave, cat: p.cat, ok: true }); aggiornaGiuste(true); }
      st.tempi.push(dt);
      pulisciScelte();
      var n = nota('ok', 'Giusto.', p.perche + fonteBreve(p.f));
      if (p.nota) { var nn = document.createElement('div'); nn.className = 'sep'; nn.textContent = p.nota; el.log.appendChild(nn); }
      st.i++;
      scorri(n);
      vaiPasso();
    } else {
      beep(220, 0.25, 'square');
      p.sbagliate++;
      if (p.sbagliate === 1) {
        st.primoTentativo.push({ chiave: p.chiave, cat: p.cat, ok: false });
        var giusta = p.opzioni.filter(function (x) { return x.ok; })[0];
        st.errori.push({ domanda: p.op, scelta: o.t, giusta: giusta ? giusta.t : '', perche: p.perche, f: p.f });
      }
      b.disabled = true;
      b.classList.add('sbagliata');
      var spieg = (p.chiave === 'apertura') ? 'Non basta.' : 'Così non aiuta.';
      nota('no', spieg, 'L\'operatore lo nota. Riprova.');
      riga('op', nomeOp(p), pick(D.OPERATORE.ripeti));
      var prox = el.scelte.querySelector('button:not([disabled])');
      if (prox) { prox.focus({ preventScroll: true }); }
      scorri(el.scelte);
    }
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
        var prossimo = disp.querySelector('button:not([disabled])');
        (prossimo || ok).focus({ preventScroll: true });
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
      var giuste = 0;
      scelti.forEach(function (x, j) { if (x.k === j) { giuste++; } });
      var frazione = giuste / p.passi.length;
      st.ordinePunti = frazione;
      st.tempi.push(Date.now() - st.t0);
      st.primoTentativo.push({ chiave: 'ordine', cat: 'ord', ok: giuste === p.passi.length });
      aggiornaGiuste(giuste === p.passi.length);
      riga('tu', 'Tu', scelti.map(function (x, j) { return (j + 1) + '. ' + x.t; }).join(' '));
      if (giuste === p.passi.length) { beep(880, 0.15); } else { beep(220, 0.25, 'square'); }
      var testo = (giuste === p.passi.length ? 'Ordine giusto. ' : 'Hai messo in ordine giusto ' + giuste + ' passi su ' + p.passi.length + '. L\'ordine corretto: ' +
        p.passi.map(function (t, j) { return (j + 1) + '. ' + t; }).join(' ') + ' ');
      var n = nota(giuste === p.passi.length ? 'ok' : 'no', giuste === p.passi.length ? 'Giusto.' : 'Da rivedere.', testo + p.perche + fonteBreve(p.f));
      if (giuste !== p.passi.length) {
        st.errori.push({ domanda: 'Metti in ordine i passi (' + D.ISTRUZIONI[st.s.variante.istr].titolo + ')', scelta: scelti.map(function (x) { return x.t; }).join(' → '), giusta: p.passi.join(' → '), perche: p.perche, f: p.f });
      }
      pulisciScelte();
      st.i++;
      scorri(n);
      vaiPasso();
    });
    az.appendChild(undo); az.appendChild(ok);
    wrap.appendChild(h1); wrap.appendChild(disp); wrap.appendChild(h2); wrap.appendChild(seq); wrap.appendChild(az);
    el.scelte.appendChild(wrap);
    var primo = disp.querySelector('button');
    if (primo) { primo.focus({ preventScroll: true }); }
  }

  /* ---------- Fine della chiamata e punteggio ---------- */
  function fineChiamata() {
    riga('op', 'Operatore sanitario', D.OPERATORE.fine);
    pulisciScelte();
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'btn primario'; b.textContent = 'Vedi il risultato';
    b.addEventListener('click', mostraRisultato);
    el.scelte.setAttribute('aria-label', 'Fine della chiamata');
    el.scelte.appendChild(b);
    el.avanza.textContent = 'Chiamata conclusa';
    $('barra-riemp').style.width = '100%';
    fermaCrono(); scriviCrono();
    b.focus({ preventScroll: true });
    scorri(b);
  }

  function calcola() {
    var comp = st.primoTentativo.filter(function (x) { return x.cat === 'comp'; });
    var compOk = comp.filter(function (x) { return x.ok; }).length;
    var apertura = st.primoTentativo.filter(function (x) { return x.chiave === 'apertura'; })[0];
    var puntiCompl = comp.length ? (compOk / comp.length) * 50 : 0;
    var puntiOrd = (apertura && apertura.ok ? 10 : 0) + st.ordinePunti * 15;
    var scelte = st.tempi;
    var media = scelte.length ? scelte.reduce(function (a, c) { return a + c; }, 0) / scelte.length / 1000 : 30;
    var base = media <= 10 ? 1 : (media >= 30 ? 0 : 1 - (media - 10) / 20);
    var frCompl = comp.length ? compOk / comp.length : 0;
    var puntiTempo = 25 * base * frCompl;
    var tot = Math.round(puntiCompl + puntiOrd + puntiTempo);
    return {
      totale: tot, compl: Math.round(puntiCompl), ord: Math.round(puntiOrd), tempo: Math.round(puntiTempo),
      compOk: compOk, compTot: comp.length, media: Math.round(media * 10) / 10,
      durata: Math.round((Date.now() - st.inizio) / 1000)
    };
  }

  /* Il numero grande sale da 0 al punteggio (spento con «riduci movimento») */
  function contaSu(r) {
    if (riduci) { return; }
    var t0 = null, durata = 700;
    var num = $('punteggio');
    num.textContent = '0';
    function passo(ts) {
      if (t0 === null) { t0 = ts; }
      var f = Math.min(1, (ts - t0) / durata);
      var e = 1 - Math.pow(1 - f, 3);
      num.textContent = String(Math.round(r.totale * e));
      $('b-compl').value = r.compl * e; $('b-ord').value = r.ord * e; $('b-tempo').value = r.tempo * e;
      if (f < 1) { window.requestAnimationFrame(passo); }
    }
    window.requestAnimationFrame(passo);
  }

  function giudizio(t) {
    if (t >= 85) { return 'Chiamata ottima'; }
    if (t >= 65) { return 'Buona chiamata'; }
    if (t >= 40) { return 'Si può migliorare'; }
    return 'Da rifare con calma';
  }

  function mostraRisultato() {
    var r = calcola();
    $('punteggio').textContent = String(r.totale);
    contaSu(r);
    $('giudizio').textContent = giudizio(r.totale);
    $('m-compl').textContent = r.compl + ' su 50 (' + r.compOk + ' risposte giuste al primo colpo su ' + r.compTot + ')';
    $('m-ord').textContent = r.ord + ' su 25';
    $('m-tempo').textContent = r.tempo + ' su 25 (circa ' + String(r.media).replace('.', ',') + ' secondi a risposta)';
    $('b-compl').value = r.compl; $('b-ord').value = r.ord; $('b-tempo').value = r.tempo;
    var s = st.s;
    $('scenario-fatto').textContent = s.caso.titolo + ' · ' + (s.ignoto ? 'zona che non conoscevi' : riempi(s.luogo.breve, s.vars));

    var ul = $('da-ripassare');
    ul.innerHTML = '';
    if (!st.errori.length) {
      var li0 = document.createElement('li'); li0.className = 'nessuno'; li0.textContent = 'Nessun errore: hai risposto bene a tutto al primo colpo.'; ul.appendChild(li0);
    } else {
      st.errori.forEach(function (e) {
        var li = document.createElement('li');
        var q = document.createElement('strong'); q.textContent = e.domanda;
        var a = document.createElement('span'); a.className = 'ripasso-sbagliata'; a.textContent = 'Hai scelto: ' + e.scelta;
        var b = document.createElement('span'); b.className = 'ripasso-giusta'; b.textContent = 'Meglio: ' + e.giusta;
        var c = document.createElement('span'); c.className = 'ripasso-perche'; c.textContent = e.perche + fonteBreve(e.f);
        li.appendChild(q); li.appendChild(a); li.appendChild(b); li.appendChild(c);
        ul.appendChild(li);
      });
    }
    mostra('end');
  }

  /* ---------- Tastiera: 1-4 scelgono la risposta ---------- */
  document.addEventListener('keydown', function (e) {
    if (el.game.hidden || e.ctrlKey || e.metaKey || e.altKey) { return; }
    var n = parseInt(e.key, 10);
    if (isNaN(n) || n < 1 || n > 4) { return; }
    var bottoni = el.scelte.querySelectorAll('.opz');
    var b = bottoni[n - 1];
    if (b && !b.disabled) { e.preventDefault(); b.click(); }
  });

  /* ---------- Collegamenti ---------- */
  $('btn-inizia').addEventListener('click', inizia);
  $('btn-ancora').addEventListener('click', inizia);
  $('btn-esci').addEventListener('click', function () { fermaCrono(); mostra('intro'); });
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
      nuoviScenari: function (n) {
        var out = [];
        for (var i = 0; i < n; i++) { out.push(costruisci().firma); }
        return out;
      }
    };
  }
})();
