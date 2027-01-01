/* Ricerca dei giochi in /giochi/ («Che gioco cerchi?», 1/1/2027). Le schede sono già nella pagina (layouts/partials/giochi-voce.html);
   qui si filtrano per parola, età, tipo e argomento. Parole e sinonimi: data/giochi_ricerca.yaml. Nessun dato esce dal browser. */
(function () {
  'use strict';
  var sez = document.getElementById('cerca-gioco');
  if (!sez) return;
  var $ = function (s) { return sez.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(sez.querySelectorAll(s)); };
  var modulo = $('form'), campo = $('#cg-campo'), svuota = $('.cg-svuota'), tipo = $('#cg-tipo'), tema = $('#cg-tema');
  var eta = $$('.cg-chi button'), stato = $('.cg-stato'), niente = $('.cg-niente'), tuttiBtn = $('.cg-tutti'), vedi = $('.cg-vedi'), liste = $$('.cg-lista');
  var tutti = false; // «Mostra tutti» premuto

  function norma(s) { return (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim(); }
  function parole(s) { s = norma(s); return s ? s.split(' ') : []; }
  /* «incendio» e «incendi», «scossa» e «scosse»: si tolgono le vocali finali, se resta almeno una radice di tre lettere */
  function radice(p) { var r = p.replace(/h?[aeiou]+$/, ''); return r.length > 2 ? r : p; }
  /* parole che non aiutano a scegliere un gioco */
  var VUOTE = ' a ad ai al alla alle allo anche che chi ci come con cosa cose cerco da dai dal dei del della delle di e ed fare fa gli i il in io la le lo l ma mi mio nel nella o per piu quando se si sono su sul sulla un una uno voglio giochi gioco giocare giocattolo attivita anno anni misericordia '
    + 'educativo educativa educativi educative didattico didattica didattici didattiche imparare impara online gratis gratuito gratuiti bello belli divertente divertenti ';
  /* con l’età scritta («bambini di 12 anni») queste parole toglierebbero i giochi giusti */
  var PERSONE = ' bambino bambina bambini bambine bimbo bimba bimbi bimbe ragazzo ragazza ragazzi ragazze figlio figlia figli alunno alunni studenti piccoli ';

  /* parole di età, tipi e argomenti, scritte nei pulsanti e nei menu */
  var extra = {};
  function raccogli(chiave, el, id) { extra[chiave + id] = parole(el.textContent + ' ' + (el.dataset.parole || '')); }
  eta.forEach(function (b) { raccogli('e', b, b.dataset.eta); });
  [['t', tipo], ['a', tema]].forEach(function (x) { Array.prototype.forEach.call(x[1].options, function (o) { if (o.value) { raccogli(x[0], o, o.value); o.dataset.nome = o.textContent; } }); });

  var voci = $$('.cg-voce').map(function (li, i) {
    var d = li.dataset, lista = function (s) { return s ? s.split(' ') : []; };
    var v = { li: li, i: i, anni: (d.anni || '').split('-'), semplice: li.parentNode === liste[1], eta: lista(d.eta), tipo: lista(d.tipo), tema: lista(d.tema) };
    var unisci = function (k, ids) { return ids.reduce(function (a, id) { return a.concat(extra[k + id] || []); }, []); };
    /* campi in ordine d'importanza, con il loro peso */
    v.campi = [[12, parole(li.querySelector('.cg-nome').textContent)], [6, parole(d.parole)], [5, unisci('a', v.tema)], [4, unisci('t', v.tipo)],
      [3, parole(li.querySelector('.cg-riga').textContent)], [2, parole(d.testo)], [1, unisci('e', v.eta)]];
    return v;
  });

  /* una sola lettera sbagliata, in più, in meno o scambiata */
  function quasi(a, b) {
    if (Math.abs(a.length - b.length) > 1 || a === b) return a === b;
    var i = 0, j = 0;
    while (i < a.length && a[i] === b[i]) i++;
    while (j < a.length - i && j < b.length - i && a[a.length - 1 - j] === b[b.length - 1 - j]) j++;
    var ra = a.length - i - j, rb = b.length - i - j;
    return (ra <= 1 && rb <= 1) || (ra === 2 && rb === 2 && a[i] === b[i + 1] && a[i + 1] === b[i]);
  }
  function punti(v, p, largo) {
    var r = radice(p), m = 0;
    v.campi.forEach(function (c) {
      c[1].forEach(function (w) {
        var ok = w === p || radice(w) === r ? 1 : w.indexOf(p) === 0 ? .7 : largo && p.length > 4 && quasi(radice(w), r) ? .5 : 0;
        if (ok * c[0] > m) m = ok * c[0];
      });
    });
    return m;
  }
  /* «8 anni», «5 anni»: diventa l'età */
  function anni(s) { var m = norma(s).match(/\b(\d{1,2}) ann[io]\b/); return m ? +m[1] : 0; }
  function perAnni(v, n) { return v.anni.length === 2 && n >= +v.anni[0] && n <= +v.anni[1]; }

  function trova(testo) {
    /* «scuola media» e «scuola primaria» dicono l’età, non un argomento */
    var n = anni(testo), base = norma(testo).replace(/\bscuol[ae] (?=(?:medi|superior|elementar|matern|primari|secondari|dell infanzia))/g, '');
    if (n) base = base.replace(/\b\d{1,2} ann[io]\b/, ' ');
    var chieste = base.split(' ').filter(function (p) { return p && VUOTE.indexOf(' ' + p + ' ') < 0 && (!n || PERSONE.indexOf(' ' + p + ' ') < 0); });
    /* ogni parola si cerca in tutti i giochi; se non c'è da nessuna parte si accetta un errore di battitura */
    var tab = chieste.map(function (p) {
      var x = voci.map(function (v) { return punti(v, p); });
      return x.some(Boolean) ? x : voci.map(function (v) { return punti(v, p, true); });
    });
    var ris = voci.map(function (v, i) {
      var somma = 0, prese = 0;
      tab.forEach(function (x) { if (x[i]) { somma += x[i]; prese++; } });
      return { v: v, somma: somma, prese: prese, ok: !n || perAnni(v, n) };
    }).filter(function (x) { return x.ok; });
    var piene = ris.filter(function (x) { return x.prese === chieste.length; });
    var vicini = !piene.length && chieste.length > 1;
    if (vicini) { var max = Math.max.apply(0, ris.map(function (x) { return x.prese; }).concat(0)); piene = max ? ris.filter(function (x) { return x.prese === max; }) : []; }
    return { lista: piene, vicini: vicini };
  }

  function scelta() { var b = eta.filter(function (x) { return x.getAttribute('aria-pressed') === 'true'; })[0]; return { e: b ? b.dataset.eta : '', t: tipo.value, a: tema.value }; }
  function passa(v, f, salta) {
    return (salta === 'e' || !f.e || v.eta.indexOf(f.e) > -1) && (salta === 't' || !f.t || v.tipo.indexOf(f.t) > -1) && (salta === 'a' || !f.a || v.tema.indexOf(f.a) > -1);
  }
  function quanti(n, uno, molti) { return n + ' ' + (n === 1 ? uno : molti); }

  function aggiorna(iniziale) {
    var testo = campo.value.trim(), f = scelta(), filtri = !!(f.e || f.t || f.a), attiva = !!testo || filtri || tutti;
    var t = trova(testo), ok = t.lista.filter(function (x) { return passa(x.v, f); });
    /* quanti giochi darebbe ogni scelta, con la parola e gli altri filtri di adesso */
    [['t', tipo, 'tipo'], ['a', tema, 'tema']].forEach(function (x) {
      Array.prototype.forEach.call(x[1].options, function (o) {
        if (!o.value) return;
        var n = t.lista.filter(function (y) { return passa(y.v, f, x[0]) && y.v[x[2]].indexOf(o.value) > -1; }).length;
        o.textContent = o.dataset.nome + ' (' + n + ')';
        o.disabled = !n && !o.selected;
      });
    });
    sez.classList.toggle('cg-attiva', attiva);
    svuota.hidden = !campo.value;
    tuttiBtn.hidden = attiva;
    $('.cg-azioni .cg-azzera').hidden = !attiva;
    ok.sort(function (a, b) { return b.somma - a.somma || a.v.i - b.v.i; });
    voci.forEach(function (v) { v.li.hidden = true; });
    var conti = [0, 0];
    ok.forEach(function (x) { var k = x.v.semplice ? 1 : 0; x.v.li.hidden = false; liste[k].appendChild(x.v.li); conti[k]++; });
    $$('.cg-elenchi h3').forEach(function (h, k) { h.hidden = liste[k].hidden = !conti[k]; h.querySelector('.cg-conto').textContent = conti[k]; });
    $('.cg-nota').hidden = !conti[1];
    vedi.hidden = !attiva || !ok.length;
    vedi.textContent = 'Vedi i risultati (' + ok.length + ')';
    niente.hidden = !attiva || ok.length > 0;
    var frase = '';
    if (attiva && ok.length) {
      var pezzi = []; if (conti[0]) pezzi.push(quanti(conti[0], 'gioco', 'giochi')); if (conti[1]) pezzi.push(quanti(conti[1], 'attività semplice', 'attività semplici'));
      frase = (t.vicini ? 'Nessun gioco con tutte queste parole. I più vicini: ' : ok.length === 1 ? 'Trovato ' : 'Trovati ') + pezzi.join(' e ') + (testo && !t.vicini ? ' per «' + testo + '»' : '') + '.';
    } else if (attiva) frase = 'Nessun gioco trovato' + (testo ? ' per «' + testo + '»' : ' con questi filtri') + '.';
    stato.textContent = frase;
    if (!iniziale) scrivi(testo, f);
  }

  function scrivi(testo, f) {
    var q = new URLSearchParams();
    if (testo) q.set('cerca', testo); if (f.e) q.set('eta', f.e); if (f.t) q.set('tipo', f.t); if (f.a) q.set('tema', f.a);
    if (tutti && !q.toString()) q.set('tutti', '1');
    try { history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : '') + location.hash); } catch (e) { /* indirizzo non modificabile: la ricerca funziona lo stesso */ }
  }
  function leggi() {
    var q = new URLSearchParams(location.search), metti = function (s, v) { s.value = v || ''; if (s.selectedIndex < 0) s.value = ''; };
    campo.value = (q.get('cerca') || '').slice(0, 80);
    eta.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.eta === q.get('eta'))); });
    metti(tipo, q.get('tipo')); metti(tema, q.get('tema')); tutti = q.get('tutti') === '1';
    aggiorna(true);
  }
  function azzera() {
    campo.value = ''; tipo.value = tema.value = ''; tutti = false; eta.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
    aggiorna(); campo.focus();
  }
  /* porta ai risultati chi ha finito di scrivere: sul telefono chiude anche la tastiera */
  function vaiAiRisultati() { stato.focus({ preventScroll: true }); stato.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); }

  var attesa;
  campo.addEventListener('input', function () { clearTimeout(attesa); svuota.hidden = !campo.value; attesa = setTimeout(aggiorna, 140); });
  modulo.addEventListener('submit', function (e) { e.preventDefault(); clearTimeout(attesa); aggiorna(); if (campo.value.trim()) vaiAiRisultati(); });
  svuota.addEventListener('click', function () { campo.value = ''; aggiorna(); campo.focus(); });
  eta.forEach(function (b) { b.addEventListener('click', function () { var era = b.getAttribute('aria-pressed') === 'true'; eta.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b && !era)); }); aggiorna(); }); });
  [tipo, tema].forEach(function (s) { s.addEventListener('change', function () { aggiorna(); }); });
  $$('[data-prova]').forEach(function (b) { b.addEventListener('click', function () { campo.value = b.dataset.prova; aggiorna(); vaiAiRisultati(); }); });
  tuttiBtn.addEventListener('click', function () { tutti = true; aggiorna(); vaiAiRisultati(); });
  vedi.addEventListener('click', vaiAiRisultati);
  $$('.cg-azzera').forEach(function (b) { b.addEventListener('click', azzera); });
  addEventListener('popstate', leggi);
  sez.classList.add('cg-pronta');
  leggi();
})();
