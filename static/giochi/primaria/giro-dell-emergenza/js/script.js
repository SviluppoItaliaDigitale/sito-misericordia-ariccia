/* Il giro dell'emergenza: gioco di percorso da 1 a 4 giocatori.
   Carte, regole, caselle e disegni arrivano da dati.js (generato da scripts/giro-emergenza/genera.py).
   Solo sintassi che le lavagne con Chrome 64 leggono. */
(function () {
  'use strict';
  var G = window.GIRO;
  function $(id) { return document.getElementById(id); }
  function crea(tag, classe, testo) {
    var x = document.createElement(tag);
    if (classe) x.className = classe;
    if (testo !== undefined) x.textContent = testo;
    return x;
  }
  function svgPedina(i) { return '<svg role="presentation" viewBox="0 0 96 60" focusable="false">' + G.pedine[i] + '</svg>'; }

  /* ---- Caso: un numero intero fra 0 e n-1, tutti con la stessa probabilità ---- */
  function caso(n) {
    var c = window.crypto || window.msCrypto, u = new Uint32Array(1), limite = Math.floor(4294967296 / n) * n;
    do { c.getRandomValues(u); } while (u[0] >= limite);
    return u[0] % n;
  }
  function mescola(quante, ultima) {
    var a = [], i, j, t;
    for (i = 0; i < quante; i++) a.push(i);
    for (i = quante - 1; i > 0; i--) { j = caso(i + 1); t = a[i]; a[i] = a[j]; a[j] = t; }
    // Il mazzo rimescolato non riparte dalla carta appena letta.
    if (a[a.length - 1] === ultima) { t = a[0]; a[0] = a[a.length - 1]; a[a.length - 1] = t; }
    return a;
  }

  /* ---- Tempi: si azzerano con il movimento ridotto e quando la scheda è nascosta ---- */
  var mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null, sospesi = [];
  function fermo() {
    var c = document.documentElement.classList;
    return !!(mq && mq.matches) || c.contains('a11y-pause-anim') || c.contains('a11y-pause-animations');
  }
  function attesa(ms) {
    return new Promise(function (fatto) {
      if (document.hidden) { fatto(); return; }
      var v = { fatto: fatto, t: 0 };
      v.t = setTimeout(function () { sospesi.splice(sospesi.indexOf(v), 1); fatto(); }, ms);
      sospesi.push(v);
    });
  }
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) return;
    sospesi.splice(0).forEach(function (v) { clearTimeout(v.t); v.fatto(); });
  });

  /* ---- Stato ---- */
  var p = null, numero = 0, zoom = 100, ingrandite = 1;
  /* fase: tiro, moto (tutto fermo finché il mezzo arriva), pesca, carta (si sceglie la risposta), esito (che cosa succede),
     passa (casella senza carta), arrivo (casella 36), fine. In ognuna c'è una sola cosa da fare: la dice la guida. */
  function tipo(n) {
    if (n === 1) return 'partenza';
    if (n === 36) return 'arrivo';
    if (G.caselle.imprevisti.indexOf(n) >= 0) return 'imprevisti';
    if (G.caselle.probabilita.indexOf(n) >= 0) return 'probabilita';
    return 'normale';
  }
  function nome(i) { return p.g.length > 1 ? 'Giocatore ' + (i + 1) : 'Tu'; }
  function annuncia(t) {
    var a = $('annuncio');
    a.textContent = '';
    setTimeout(function () { a.textContent = t; }, 60);
  }

  /* ---- Dado ---- */
  var PUNTI = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
  function faccia(n) {
    var s = '<rect x="6" y="9" width="88" height="88" rx="18" fill="#9fb0bf"/><rect x="6" y="4" width="88" height="88" rx="18" fill="#fff" stroke="#183951" stroke-width="4"/>';
    PUNTI[n].forEach(function (k) { s += '<circle cx="' + (26 + 24 * (k % 3)) + '" cy="' + (24 + 24 * Math.floor(k / 3)) + '" r="8.5" fill="#183951"/>'; });
    $('dado').innerHTML = s;
    $('dado').setAttribute('data-valore', n);
  }

  /* ---- Tabellone e pedine ---- */
  function disegna() {
    $('vista').innerHTML = '<svg id="tabellone" class="gr-tabellone" role="img" aria-label="Tabellone a spirale con 36 caselle" viewBox="0 0 ' + G.larghezza + ' ' + G.altezza + '">' +
      G.tabellone + '<g id="pedine"></g></svg>';
  }
  function creaPedine() {
    var s = '';
    p.g.forEach(function (x, i) {
      s += '<g class="gr-pedina" data-pedina="' + i + '"><ellipse class="gr-alone" cx="48" cy="34" rx="58" ry="42"/>' + G.pedine[i] + '</g>';
    });
    $('pedine').innerHTML = s;
  }
  function posa() {
    // Più mezzi sulla stessa casella si dividono lo spazio: due affiancati, tre o quattro in griglia.
    var g = $('pedine').children, perCasella = {}, i;
    p.g.forEach(function (x, k) { (perCasella[x.pos] = perCasella[x.pos] || []).push(k); });
    for (i = 0; i < g.length; i++) {
      var x = p.g[i], soci = perCasella[x.pos], k = soci.indexOf(i), n = soci.length, c = G.centri[x.pos - 1];
      var scala = (n === 1 ? 0.8 : n === 2 ? 0.62 : 0.56) * ingrandite, dx = 0, dy = 12 * ingrandite;
      if (n === 2) { dx = k ? 6 : -6; dy = k ? 24 * ingrandite : -8; }
      if (n > 2) { dx = (k % 2 ? 28 : -28) * ingrandite; dy = k < 2 ? -6 : -6 + 31 * ingrandite; }
      g[i].style.transform = 'translate(' + (c[0] + dx - 48 * scala) + 'px,' + (c[1] + dy - 30 * scala) + 'px) scale(' + scala + ')';
      g[i].classList.toggle('di-turno', i === p.t && p.fase !== 'fine');
    }
    var celle = document.querySelectorAll('#tabellone .casella');
    for (i = 0; i < celle.length; i++) celle[i].classList.toggle('attiva', i + 1 === p.g[p.t].pos);
  }
  function giocatori() {
    var ul = $('giocatori');
    ul.innerHTML = '';
    p.g.forEach(function (x, i) {
      var li = crea('li', i === p.t && p.fase !== 'fine' ? 'di-turno' : ''), m = crea('span', 'gr-mezzo'), t = crea('span', 'gr-dati');
      m.innerHTML = svgPedina(i);
      m.setAttribute('aria-hidden', 'true');
      t.appendChild(crea('strong', '', nome(i) + ' · ' + G.mezzi[i]));
      t.appendChild(crea('span', '', 'Casella ' + x.pos + ' · giuste: ' + x.giuste + '\u00a0su\u00a0' + x.risposte));
      li.appendChild(m); li.appendChild(t);
      if (i === p.t) li.setAttribute('aria-current', 'true');
      ul.appendChild(li);
    });
  }
  /* ---- La guida: chi gioca, che cosa fare adesso e un solo pulsante ---- */
  function guida(cosa, perche, pulsante, poi) {
    var x = p.g[p.t], b = $('azione'), a = $('adesso'), c = $('carta');
    $('turno').textContent = nome(p.t);
    $('dove').textContent = G.mezzi[p.t] + ', casella\u00a0' + x.pos + ', turno\u00a0' + x.turni;
    $('mezzo').innerHTML = svgPedina(p.t);
    $('cosa').textContent = cosa;
    $('perche').textContent = perche;
    $('poi').textContent = poi || '';
    $('poi').hidden = !poi;
    b.textContent = pulsante || 'Attendi…';
    b.hidden = p.fase === 'carta';
    b.setAttribute('aria-disabled', p.fase === 'moto' ? 'true' : 'false');
    if (p.fase === 'esito') b.setAttribute('aria-describedby', 'cosa perche poi'); else b.removeAttribute('aria-describedby');
    c.hidden = p.fase !== 'carta' && p.fase !== 'esito';
    // Prima di rispondere l'istruzione sta sopra la carta; dopo, l'esito sta sotto, accanto al pulsante.
    if (p.fase === 'carta') $('guida').insertBefore(a, c); else $('guida').insertBefore(a, b);
    $('guida').className = 'gr-guida ' + p.fase + (p.carta ? ' ' + p.carta.m : '') + (p.fase === 'esito' ? (p.bene ? ' bene' : ' male') : '');
    $('game').setAttribute('data-fase', p.fase);
    $('game').setAttribute('data-turno', p.t);
    attenua();
    posa();
    giocatori();
  }
  /* Doppio clic, doppio tocco e tasto tenuto premuto non fanno partire anche l'azione dopo: per 600 ms dal cambio di fase
     il pulsante è attenuato e non risponde; il browser poi segna con detail > 1 il secondo clic di un doppio clic più lento. */
  var ATTESA = 600, sveglia = 0, spazio = null;
  function attenua() {
    p.da = Date.now();
    document.body.classList.add('giro-attesa');
    clearTimeout(sveglia);
    sveglia = setTimeout(function () { document.body.classList.remove('giro-attesa'); }, ATTESA);
  }
  function voluto(e) { return !!p && Date.now() - p.da >= ATTESA && !(e && e.detail > 1); }
  function tasti(e) {
    if (e.key !== 'Enter' && e.key !== ' ' && e.key !== 'Spacebar') return;
    if (e.type === 'keydown') {
      if (e.repeat) e.preventDefault(); else if (e.key !== 'Enter') spazio = p && p.da;
    } else if (e.key !== 'Enter' && spazio !== (p && p.da)) e.preventDefault(); // Spazio premuto in una fase e lasciato in un'altra
  }

  /* ---- Zoom e spostamento ---- */
  function misura() {
    var v = $('vista'), b = $('gioco-barra'), st = $('game').style, w;
    // Sul telefono in orizzontale lo stile ricava da qui l'altezza di tabellone e guida (100vh conta anche la barra del browser).
    st.setProperty('--giro-alto', window.innerHeight + 'px');
    st.setProperty('--giro-barra', (b ? b.offsetHeight : 58) + 'px');
    w = v.clientWidth;
    if (!w) return;
    v.style.height = Math.round(w * G.altezza / G.larghezza) + 'px';
    var scala = w * zoom / 100 / G.larghezza, t = $('tabellone').classList;
    t.toggle('piccolo', scala < 0.62);
    t.toggle('minimo', scala < 0.42);
    // Sul telefono anche i mezzi crescono un poco, se no non si riconoscono.
    ingrandite = scala < 0.42 ? 1.3 : 1;
    if (p) posa();
  }
  function impostaZoom(z, suPedina) {
    var v = $('vista'), prima = zoom, cx = (v.scrollLeft + v.clientWidth / 2) / prima, cy = (v.scrollTop + v.clientHeight / 2) / prima;
    zoom = Math.max(100, Math.min(350, Math.round(z / 25) * 25));
    $('tabellone').style.width = zoom + '%';
    v.classList.toggle('ingrandito', zoom > 100);
    if (zoom !== prima) annuncia('Zoom ' + zoom + ' per cento.');
    $('livello').textContent = zoom + '%';
    $('meno').setAttribute('aria-disabled', zoom === 100 ? 'true' : 'false');
    $('piu').setAttribute('aria-disabled', zoom === 350 ? 'true' : 'false');
    misura();
    if (suPedina) centra();
    else { v.scrollLeft = cx * zoom - v.clientWidth / 2; v.scrollTop = cy * zoom - v.clientHeight / 2; }
  }
  function centra() {
    if (!p) return;
    var v = $('vista'), c = G.centri[p.g[p.t].pos - 1], k = v.clientWidth * zoom / 100 / G.larghezza;
    v.scrollLeft = c[0] * k - v.clientWidth / 2;
    v.scrollTop = c[1] * k - v.clientHeight / 2;
  }
  function trascina() {
    // Con il dito scorre il browser; con il mouse si afferra il tabellone. Pulsanti e frecce fanno lo stesso.
    var v = $('vista'), presa = null;
    v.addEventListener('pointerdown', function (e) {
      if (zoom === 100 || e.pointerType !== 'mouse' || e.button !== 0) return;
      presa = { x: e.clientX, y: e.clientY, l: v.scrollLeft, t: v.scrollTop };
      v.setPointerCapture(e.pointerId);
      v.classList.add('afferrato');
    });
    v.addEventListener('pointermove', function (e) {
      if (!presa) return;
      v.scrollLeft = presa.l - (e.clientX - presa.x);
      v.scrollTop = presa.t - (e.clientY - presa.y);
    });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (n) {
      v.addEventListener(n, function () { presa = null; v.classList.remove('afferrato'); });
    });
    v.addEventListener('keydown', function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === '+' || e.key === '=') impostaZoom(zoom + 25);
      else if (e.key === '-') impostaZoom(zoom - 25);
      else if (e.key === '0') impostaZoom(100);
      else return;
      e.preventDefault();
    });
  }

  /* ---- Partita ---- */
  function mostra(quale) {
    ['intro', 'game', 'end'].forEach(function (id) { $(id).hidden = id !== quale; });
    document.body.classList.toggle('giro-in-corso', quale === 'game');
  }
  var ultimaVista = null, larghezza = window.innerWidth;
  function inVista(el, ultimo) {
    ultimaVista = [el, ultimo];
    // Telefono in orizzontale: la guida ha il suo scorrimento, la pagina resta ferma sul tabellone.
    var dentro = $('guida').contains(el) && window.getComputedStyle($('guida')).overflowY === 'auto';
    if (dentro) {
      $('guida').scrollTop = el === $('guida') ? 0 : $('guida').scrollTop + el.getBoundingClientRect().top - $('guida').getBoundingClientRect().top - 8;
      el = $('guida');
      ultimo = null;
    }
    // Lo spostamento più piccolo che basta: in alto c'è la barra del gioco, in basso quella del telefono.
    var r = el.getBoundingClientRect(), fine = Math.max(r.bottom, ultimo ? ultimo.getBoundingClientRect().bottom : 0), b = $('gioco-barra'), n = document.querySelector('.bottom-nav'), fissi = document.querySelectorAll('.sos-button, .a11y-fab'), i, f;
    var alto = (b ? b.offsetHeight : 0) + 10, basso = window.innerHeight - (n ? n.offsetHeight : 0) - 10, di = 0;
    // Sul telefono il 112 e il pulsante dell'accessibilità non devono coprire quelli del gioco.
    for (i = 0; i < fissi.length; i++) {
      f = fissi[i].getBoundingClientRect();
      if (f.width && r.right > f.left && r.left < f.right) basso = Math.min(basso, f.top - 10);
    }
    if (fine > basso) di = fine - basso;
    if (r.top - di < alto) di = r.top - alto;
    if (di) window.scrollTo(0, Math.max(0, (window.pageYOffset || 0) + di));
  }
  function fuoco(el) { try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); } }

  function inizia(quanti) {
    var i;
    numero++;
    p = { id: numero, g: [], t: 0, fase: 'tiro', mazzi: {}, ultime: {} };
    for (i = 0; i < quanti; i++) p.g.push({ pos: 1, turni: 0, risposte: 0, giuste: 0 });
    p.mazzi.imprevisti = mescola(G.imprevisti.length);
    p.mazzi.probabilita = mescola(G.probabilita.length);
    confermaNuova(false);
    faccia(6);
    $('dado').classList.remove('rotola');
    $('attestato').innerHTML = '';
    mostra('game');
    creaPedine();
    zoom = 100;
    impostaZoom(100);
    turno('Si parte dalla casella 1. ');
    inVista($('guida'), $('vista'));
    fuoco($('azione'));
  }
  function turno(prima) {
    p.fase = 'tiro';
    p.carta = null;
    p.g[p.t].turni++;
    guida(p.g.length > 1 ? 'Giocatore ' + (p.t + 1) + ', tira il dado!' : 'Tocca a te: tira il dado!', prima + 'Il mezzo avanza da solo.', 'Tira il dado');
  }
  function pesca(m) {
    if (!p.mazzi[m].length) p.mazzi[m] = mescola(G[m].length, p.ultime[m]);
    p.ultime[m] = p.mazzi[m].pop();
    return p.ultime[m];
  }
  /* La strada di ogni mossa, dado o carta: le caselle toccate, in ordine. Si vince solo con il numero esatto: dalla 36 i passi
     in più si fanno tornando indietro. Sotto la casella 1 non si va. */
  function percorso(da, passi) {
    var strada = [], n = da, verso = passi < 0 ? -1 : 1, k;
    for (k = Math.abs(passi); k > 0; k--) {
      if (n === 36) verso = -1;
      if (n === 1 && verso < 0) break;
      n += verso;
      strada.push(n);
    }
    return strada;
  }
  function destinazione(da, passi) { return percorso(da, passi).pop() || da; }
  function rimbalza(da, passi) { return da + passi > 36; }
  /* Una casella per volta. Chi ha vinto si guarda solo alla fine: passare dalla 36 non basta.
     Restituisce false se nel frattempo è cominciata un'altra partita. */
  async function muovi(passi, id) {
    var x = p.g[p.t], strada = percorso(x.pos, passi);
    while (strada.length) {
      if (fermo()) strada = strada.slice(-1);
      x.pos = strada.shift();
      posa();
      if (zoom > 100) centra();
      if (!fermo()) await attesa(280);
      if (p.id !== id) return false;
    }
    return true;
  }
  function azione(e) {
    if (!voluto(e)) return;
    if (p.fase === 'tiro') tira();
    else if (p.fase === 'pesca') mostraCarta();
    else if (p.fase === 'esito') dopoCarta();
    else if (p.fase === 'passa') passa('');
    else if (p.fase === 'arrivo') finisci();
  }
  async function tira() {
    var id = p.id, n = caso(6) + 1, k, giro = [2, 5, 1, 6, 3, 4, 2, 6, 1], x = p.g[p.t], t, arrivo = destinazione(x.pos, n), indietro = rimbalza(x.pos, n);
    p.fase = 'moto';
    guida('Il dado rotola…', 'Aspetta il numero: non devi fare niente.');
    inVista($('guida'), $('vista'));
    if (!fermo()) {
      $('dado').classList.add('rotola');
      for (k = 0; k < giro.length; k++) {
        faccia(giro[(k + x.turni) % giro.length]);
        await attesa(85);
        if (p.id !== id) return;
      }
      $('dado').classList.remove('rotola');
    }
    faccia(n);
    guida('È uscito ' + n + ': il mezzo si muove', dove(arrivo, indietro));
    if (!fermo()) await attesa(600);
    if (p.id !== id || !await muovi(n, id)) return;
    t = tipo(x.pos);
    indietro = indietro ? 'È uscito ' + n + ': superi la 36 e torni indietro alla casella ' + x.pos : '';
    if (t === 'arrivo') {
      p.fase = 'arrivo';
      guida(p.g.length > 1 ? 'Giocatore ' + (p.t + 1) + ', sei al punto sicuro!' : 'Sei al punto sicuro!', 'È uscito ' + n + ' e la casella 36 è raggiunta.', 'Concludi la partita');
    } else if (t === 'normale') {
      p.fase = 'passa';
      guida('Casella ' + x.pos + ': nessuna carta', (indietro || 'È uscito ' + n) + '. Con il simbolo ● non si pesca. ' + dopo(), p.g.length > 1 ? 'Passa il turno' : 'Continua');
    } else {
      p.fase = 'pesca';
      p.carta = { m: t };
      guida('Pesca una carta ' + G.simboli[t][1], (indietro || 'È uscito ' + n + ': sei alla casella ' + x.pos) + ', con il simbolo ' + G.simboli[t][0] + '.', 'Pesca ' + G.simboli[t][1]);
    }
    annuncia($('perche').textContent + ' ' + $('cosa').textContent + '.');
  }
  function dove(arrivo, indietro) {
    return indietro ? 'Guardalo sul tabellone: tocca la 36 e torna indietro alla casella ' + arrivo + '.' : 'Guardalo sul tabellone: va alla casella ' + arrivo + '.';
  }
  function dopo() {
    return p.g.length > 1 ? 'Adesso tocca al giocatore ' + ((p.t + 1) % p.g.length + 1) + '.' : 'Continua: tocca ancora a te.';
  }
  function mostraCarta() {
    var m = p.carta.m, i = pesca(m), c = G[m][i], box = $('risposte');
    p.fase = 'carta';
    p.carta.c = c;
    // A ogni pescata le risposte cambiano posto: ordine[0] è la risposta scritta accanto ad A, e così via.
    p.carta.ordine = mescola(c.risposte.length);
    $('carta').className = 'gr-carta ' + m;
    $('carta').setAttribute('data-carta', m.charAt(0).toUpperCase() + (i + 1));
    $('carta-tipo').textContent = G.simboli[m][0] + ' ' + G.simboli[m][1];
    $('carta-titolo').textContent = c.titolo;
    $('carta-domanda').textContent = c.domanda;
    box.innerHTML = '';
    p.carta.ordine.forEach(function (quale, k) {
      var b = crea('button', 'gr-risposta');
      b.type = 'button';
      b.appendChild(crea('b', '', 'ABC'.charAt(k)));
      b.appendChild(crea('span', '', c.risposte[quale]));
      b.addEventListener('click', function (e) { if (voluto(e)) rispondi(k); });
      box.appendChild(b);
    });
    guida('Scegli una risposta', 'Leggi la carta e tocca A, B o C.');
    fuoco($('carta'));
    inVista($('adesso'), $('carta'));
  }
  function rispondi(k) {
    if (p.fase !== 'carta') return;
    var c = p.carta.c, m = G.mosse[p.carta.m], giusta = p.carta.ordine.indexOf(c.giusta), ok = k === giusta, x = p.g[p.t], b = $('risposte').children, i, arrivo, mossa, poi;
    p.fase = 'esito';
    p.bene = ok;
    p.passi = ok ? m.giusta : m.sbagliata;
    x.risposte++;
    if (ok) x.giuste++;
    for (i = 0; i < b.length; i++) {
      b[i].setAttribute('aria-disabled', 'true');
      if (i === giusta) { b[i].classList.add('correct'); b[i].firstChild.textContent = '✓'; }
      else if (i === k) { b[i].classList.add('wrong'); b[i].firstChild.textContent = '✗'; }
      else b[i].classList.add('spenta');
    }
    arrivo = destinazione(x.pos, p.passi);
    mossa = p.passi > 0 ? 'avanzi di\u00a0' + p.passi : p.passi < 0 ? 'arretri di\u00a0' + (-p.passi) : 'resti su questa casella';
    if (arrivo === 36) poi = 'Raggiungi il punto sicuro, alla casella 36!';
    else poi = (rimbalza(x.pos, p.passi) ? 'Il mezzo supera la 36 e torna indietro alla casella ' + arrivo + '. ' : p.passi ? 'Il mezzo va alla casella ' + arrivo + '. ' : 'Non perdi il prossimo turno. ') + dopo();
    if (window.AudioSintetico) { if (ok) window.AudioSintetico.dingPositivo(); else window.AudioSintetico.tonoNeutro(); }
    guida(ok ? 'Giusto: ' + mossa + '!' : 'Non proprio: ' + mossa, (ok ? '' : 'La risposta giusta è ' + 'ABC'.charAt(giusta) + '. ') + c.spiegazione,
      arrivo === 36 ? 'Concludi la partita' : p.g.length > 1 ? 'Passa il turno' : 'Continua', poi);
    fuoco($('azione'));
    inVista($('adesso'), $('azione'));
  }
  async function dopoCarta() {
    var id = p.id, x = p.g[p.t], da = x.pos, indietro = rimbalza(da, p.passi);
    if (percorso(da, p.passi).length) {
      p.fase = 'moto';
      guida('Il mezzo si muove', dove(destinazione(da, p.passi), indietro));
      inVista($('guida'), $('vista'));
      if (!await muovi(p.passi, id)) return;
    }
    if (x.pos === 36) finisci();
    else if (indietro) passa((p.g.length > 1 ? 'Giocatore ' + (p.t + 1) + ' torna' : 'Torni') + ' indietro dalla 36 alla casella ' + x.pos + '. ');
    else passa((p.g.length > 1 ? 'Giocatore ' + (p.t + 1) + ' alla' : x.pos === da ? 'Resti alla' : 'Ora sei alla') + ' casella ' + x.pos + '. ');
  }
  function passa(prima) {
    p.t = (p.t + 1) % p.g.length;
    turno(prima);
    inVista($('guida'), $('vista'));
    if (zoom > 100) centra();
    annuncia(prima + $('cosa').textContent + ' ' + $('dove').textContent + '.');
  }
  function finisci() {
    var x = p.g[p.t], tot = 0, giuste = 0, ol = $('classifica'), ordine;
    p.fase = 'fine';
    $('game').setAttribute('data-fase', 'fine');
    attenua();
    posa();
    giocatori();
    $('fine-mezzo').innerHTML = svgPedina(p.t);
    $('fine-titolo').textContent = p.g.length > 1 ? 'Il giocatore ' + (p.t + 1) + ' è al punto sicuro!' : 'Missione compiuta! Sei al punto sicuro.';
    $('fine-testo').textContent = (p.g.length > 1 ? 'Ha vinto in ' : 'Hai finito il giro in ') + x.turni + ' turni. Risposte giuste: ' + x.giuste + ' su ' + x.risposte + '.';
    ol.innerHTML = '';
    ordine = p.g.map(function (g, i) { return i; }).sort(function (a, b) { return p.g[b].pos - p.g[a].pos || a - b; });
    ordine.forEach(function (i) {
      var g = p.g[i], li = crea('li'), m = crea('span', 'gr-mezzo');
      tot += g.risposte; giuste += g.giuste;
      m.innerHTML = svgPedina(i); m.setAttribute('aria-hidden', 'true');
      li.appendChild(m);
      li.appendChild(crea('span', '', 'Giocatore ' + (i + 1) + ': casella ' + g.pos + ', risposte giuste ' + g.giuste + '\u00a0su\u00a0' + g.risposte));
      ol.appendChild(li);
    });
    ol.hidden = p.g.length === 1;
    mostra('end');
    if (tot && window.GiochiUtil && window.GiochiUtil.salvaEMostraAttestato) window.GiochiUtil.salvaEMostraAttestato('giro-dell-emergenza', giuste, tot, $('attestato'));
    fuoco($('fine-titolo'));
    inVista($('fine-titolo'), $('ancora'));
  }
  function confermaNuova(apri) {
    $('conferma').hidden = !apri;
    $('nuova').setAttribute('aria-expanded', apri ? 'true' : 'false');
  }

  /* ---- Avvio ---- */
  function testi() {
    G.regole_schermo.forEach(function (r) { $('regole').appendChild(crea('li', '', r)); });
    $('solitario').textContent = G.solitario;
    G.sicurezza.forEach(function (s) { $('sicurezza').appendChild(crea('p', '', s)); });
    Object.keys(G.fonti).forEach(function (k) {
      var f = G.fonti[k], li = crea('li'), a = crea('a', '', f.nome + (f.pagina ? ', pagina ' + f.pagina : ''));
      a.href = f.url;
      li.appendChild(a);
      $('fonti').appendChild(li);
    });
    ['imprevisti', 'probabilita', 'normale'].forEach(function (t) {
      var li = crea('li', t), s = crea('span', 'gr-simbolo', G.simboli[t][0]);
      s.setAttribute('aria-hidden', 'true');
      li.appendChild(s); li.appendChild(document.createTextNode(' ' + G.simboli[t][1]));
      $('legenda').appendChild(li);
    });
  }
  function avvia() {
    testi();
    disegna();
    faccia(6);
    var s = document.querySelectorAll('.gr-scelta'), i;
    function collega(b) {
      var q = Number(b.getAttribute('data-giocatori')), h = '', k;
      for (k = 0; k < q; k++) h += svgPedina(k);
      b.querySelector('.gr-mezzi').innerHTML = h;
      b.addEventListener('click', function () { inizia(q); });
    }
    for (i = 0; i < s.length; i++) collega(s[i]);
    $('azione').addEventListener('click', azione);
    ['keydown', 'keyup'].forEach(function (n) { $('guida').addEventListener(n, tasti); $('end').addEventListener(n, tasti); });
    $('piu').addEventListener('click', function () { impostaZoom(zoom + 25); });
    $('meno').addEventListener('click', function () { impostaZoom(zoom - 25); });
    $('intera').addEventListener('click', function () { impostaZoom(100); });
    $('centra').addEventListener('click', function () { if (zoom === 100) impostaZoom(200, true); else centra(); });
    $('nuova').addEventListener('click', function () { confermaNuova($('conferma').hidden); });
    $('nuova-si').addEventListener('click', function () { inizia(p.g.length); });
    $('nuova-no').addEventListener('click', function () { confermaNuova(false); fuoco($('nuova')); });
    $('ancora').addEventListener('click', function (e) { if (voluto(e)) inizia(p.g.length); });
    $('cambia').addEventListener('click', function (e) { if (!voluto(e)) return; numero++; p.id = -1; mostra('intro'); inVista($('quanti')); fuoco(document.querySelector('.gr-scelta')); });
    trascina();
    window.addEventListener('resize', function () {
      if (!$('game').hidden) misura();
      // Girato il telefono, guida e pulsante tornano liberi. Se cambia solo l'altezza (barra del browser, tastiera) la pagina resta dov'è.
      if (window.innerWidth === larghezza) return;
      larghezza = window.innerWidth;
      if (ultimaVista && ultimaVista[0].offsetWidth) inVista(ultimaVista[0], ultimaVista[1]);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', avvia); else avvia();
})();
