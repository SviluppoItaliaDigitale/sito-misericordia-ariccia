/* Esito della partita: schermata di fine comune ai giochi per ragazzi
 * (Squadra antincendio, Sala operativa, Fuga dal terremoto).
 * JavaScript entro ECMAScript 2018 (regola LIM del sito). Nessun dato esce dal browser.
 * Stile in esito-partita.css (stessa cartella).
 *
 * Uso:
 *   EsitoPartita.mostra(contenitore, opzioni)  -> disegna la fine dentro «contenitore»
 *                                                (elemento o selettore), sposta il fuoco sul
 *                                                titolo e restituisce il contenitore.
 *   EsitoPartita.svuota(contenitore)           -> toglie quanto disegnato.
 *
 * opzioni (tutte facoltative tranne esito e titolo; i testi sono testo semplice, vengono
 * sempre convertiti in modo sicuro):
 *   esito:      'vittoria' | 'sconfitta' | 'conclusa'
 *   titolo:     riga dell'esito (una frase)
 *   dettaglio:  una o due frasi sotto l'esito
 *   momento:    { quando, dove, azione }       «Il momento decisivo»
 *   fare:       «Che cosa fare di diverso»
 *   perche:     una frase; fonte: fonte breve (testo)
 *   ricordare:  una sola regola                 «Da ricordare»
 *   altri:      [testo] errori in più (massimo 3, sezione da aprire)
 *   bene:       [testo] cose fatte bene (massimo 3, sezione da aprire)
 *   diario:     [testo] diario completo (sezione da aprire)
 *   linea:      [{ quando, testo }] linea del tempo (massimo 6, con elenco testuale)
 *   lineaSvg:   stringa SVG già sicura (generata dal gioco) mostrata accanto all'elenco,
 *               per esempio la mappa con il percorso; viene marcata aria-hidden
 *   sezioni:    [{ titolo, html }] sezioni da aprire in più; html già sicuro, generato dal gioco
 *   protezioneCivile: true -> aggiunge le frasi della Protezione Civile e il 112
 *   corsi:      { testo, href } rimando ai corsi, in piccolo
 *   codice:     testo del codice della partita (in piccolo, in fondo)
 *   riprova:    funzione  -> pulsante «Riprova lo stesso caso» (etichette.riprova per cambiarlo)
 *   nuovo:      funzione  -> pulsante «Nuovo caso»
 *   conAiuto:   funzione  -> pulsante «Riprova con aiuto» (mostrato solo se esito = 'sconfitta')
 *   etichette:  { riprova, nuovo, conAiuto }
 *   attestato:  { idGioco } -> attestato di partecipazione, uguale per ogni esito
 *               (usa AttestatoPC di /giochi/assets/js/attestato.js, tipo «incluso»)
 *   esci:       { testo, href } collegamento in fondo (per esempio «Torna ai giochi»)
 */
(function (root) {
  'use strict';

  var CHIUSURA = 'Nella realtà l\'esito dipende da molte cose, non solo da chi aiuta.';
  var CHIUSURA_PC = 'Nel gioco puoi riprovare tutte le volte che vuoi. Nella realtà ci si prepara prima, insieme: famiglia, scuola e Protezione Civile.';
  var NUMERO = 'In un\'emergenza vera chiama il 112.';
  var PICCOLO = 'Se questo ti ha fatto pensare a qualcosa che ti è successo, parlane con un adulto di cui ti fidi.';

  function esc(t) {
    return String(t === undefined || t === null ? '' : t)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function el(c) { return typeof c === 'string' ? document.querySelector(c) : c; }
  function lista(arr, max) {
    return '<ul>' + arr.slice(0, max || arr.length).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>';
  }
  function apribile(titolo, corpo, cls) {
    return '<details class="ep-apri' + (cls ? ' ' + cls : '') + '"><summary>' + esc(titolo) + '</summary><div class="ep-apri-corpo">' + corpo + '</div></details>';
  }

  var contatore = 0;

  function mostra(contenitore, o) {
    var box = el(contenitore);
    if (!box || !o) return null;
    contatore++;
    var id = 'ep-' + contatore;
    var esito = o.esito || 'conclusa';
    var h = '';
    h += '<div class="ep ep-' + esc(esito) + '">';
    h += '<h2 class="ep-titolo" id="' + id + '-t" tabindex="-1">' + (esito === 'sconfitta' ? 'Simulazione interrotta' : 'Fine della simulazione') + '</h2>';
    h += '<p class="ep-esito" role="status">' + esc(o.titolo) + '</p>';
    if (o.dettaglio) h += '<p class="ep-dettaglio">' + esc(o.dettaglio) + '</p>';

    h += '<div class="ep-blocco">';
    if (o.momento) {
      var m = o.momento;
      var testa = [m.quando, m.dove].filter(function (x) { return x; }).join(', ');
      h += '<section class="ep-voce"><h3>Il momento decisivo</h3><p>' + (testa ? '<strong>' + esc(testa) + '.</strong> ' : '') + esc(m.azione) + '</p></section>';
    }
    if (o.fare) h += '<section class="ep-voce"><h3>Che cosa fare di diverso</h3><p>' + esc(o.fare) + '</p></section>';
    if (o.perche) h += '<section class="ep-voce"><h3>Perché</h3><p>' + esc(o.perche) + (o.fonte ? ' <span class="ep-fonte">Fonte: ' + esc(o.fonte) + '.</span>' : '') + '</p></section>';
    if (o.ricordare) h += '<section class="ep-voce ep-ricorda"><h3>Da ricordare</h3><p>' + esc(o.ricordare) + '</p></section>';
    h += '</div>';

    var pul = '';
    if (typeof o.riprova === 'function') pul += '<button type="button" class="btn btn-primary ep-bt" data-ep="riprova">' + esc((o.etichette && o.etichette.riprova) || 'Riprova lo stesso caso') + '</button>';
    if (typeof o.conAiuto === 'function' && esito === 'sconfitta') pul += '<button type="button" class="btn btn-outline-primary ep-bt" data-ep="aiuto">' + esc((o.etichette && o.etichette.conAiuto) || 'Riprova con aiuto') + '</button>';
    if (typeof o.nuovo === 'function') pul += '<button type="button" class="btn btn-outline-primary ep-bt" data-ep="nuovo">' + esc((o.etichette && o.etichette.nuovo) || 'Nuovo caso') + '</button>';
    if (pul) h += '<div class="ep-pulsanti">' + pul + '</div>';

    if (o.linea && o.linea.length) {
      var testo = '<ol class="ep-linea">' + o.linea.slice(0, 6).map(function (x) {
        return '<li><span class="ep-quando">' + esc(x.quando) + '</span> ' + esc(x.testo) + '</li>';
      }).join('') + '</ol>';
      var corpo = o.lineaSvg ? '<div class="ep-linea-box"><div class="ep-linea-svg" aria-hidden="true">' + o.lineaSvg + '</div>' + testo + '</div>' : testo;
      h += apribile('Linea del tempo', corpo, 'ep-aperta-linea');
    }
    if (o.altri && o.altri.length) h += apribile('Altri punti da migliorare', lista(o.altri, 3));
    if (o.bene && o.bene.length) h += apribile('Cose fatte bene', lista(o.bene, 3));
    (o.sezioni || []).forEach(function (s) { h += apribile(s.titolo, s.html); });
    if (o.diario && o.diario.length) h += apribile('Diario completo', '<ol class="ep-diario" tabindex="0" aria-label="Diario completo">' + o.diario.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ol>');

    h += '<div class="ep-chiusura"><p>' + esc(CHIUSURA) + '</p>';
    if (o.protezioneCivile) h += '<p>' + esc(CHIUSURA_PC) + '</p><p><strong>' + esc(NUMERO) + '</strong></p>';
    h += '<p class="ep-piccolo">' + esc(PICCOLO) + '</p>';
    if (o.corsi && o.corsi.href) h += '<p class="ep-piccolo"><a href="' + esc(o.corsi.href) + '">' + esc(o.corsi.testo || 'I corsi') + '</a></p>';
    h += '</div>';

    if (o.attestato && o.attestato.idGioco) {
      h += '<div class="ep-attestato"><p class="ep-att-tit">Attestato di partecipazione</p>' +
        '<p class="ep-piccolo">È uguale per ogni esito: conta avere giocato e imparato.</p>' +
        '<label for="' + id + '-nome">Il tuo nome</label>' +
        '<input id="' + id + '-nome" type="text" maxlength="40" autocomplete="name">' +
        '<div class="ep-pulsanti"><button type="button" class="btn btn-outline-primary ep-bt" data-ep="scarica">Scarica</button>' +
        '<button type="button" class="btn btn-outline-primary ep-bt" data-ep="stampa">Stampa</button></div>' +
        '<p class="ep-piccolo" data-ep-msg role="status" aria-live="polite"></p></div>';
    }
    if (o.codice) h += '<p class="ep-codice">' + esc(o.codice) + '</p>';
    if (o.esci && o.esci.href) h += '<p class="ep-esci"><a class="btn btn-outline-secondary ep-bt" href="' + esc(o.esci.href) + '">' + esc(o.esci.testo || 'Esci') + '</a></p>';
    h += '</div>';

    box.innerHTML = h;

    function su(azione, fn) {
      var b = box.querySelector('[data-ep="' + azione + '"]');
      if (b && typeof fn === 'function') b.addEventListener('click', fn);
    }
    su('riprova', o.riprova);
    su('aiuto', o.conAiuto);
    su('nuovo', o.nuovo);
    if (o.attestato && o.attestato.idGioco) {
      var msg = box.querySelector('[data-ep-msg]');
      var campo = document.getElementById(id + '-nome');
      var fa = function (modo) {
        return function () {
          var nome = (campo.value || '').trim();
          if (!nome) { msg.textContent = 'Scrivi prima il tuo nome.'; campo.focus(); return; }
          if (!root.AttestatoPC) { msg.textContent = 'L\'attestato non è disponibile in questa pagina.'; return; }
          if (modo === 'stampa') { root.AttestatoPC.stampa(nome, o.attestato.idGioco, 100, 'incluso'); msg.textContent = 'Si apre la finestra di stampa.'; }
          else { root.AttestatoPC.genera(nome, o.attestato.idGioco, 100, 'incluso'); msg.textContent = 'Attestato scaricato: lo trovi nella cartella dei download.'; }
        };
      };
      su('scarica', fa('scarica'));
      su('stampa', fa('stampa'));
    }
    var t = document.getElementById(id + '-t');
    if (t) {
      t.focus();
      if (t.scrollIntoView) t.scrollIntoView({ block: 'start' });
    }
    return box;
  }

  function svuota(contenitore) {
    var box = el(contenitore);
    if (box) box.innerHTML = '';
  }

  root.EsitoPartita = { mostra: mostra, svuota: svuota };
})(typeof window !== 'undefined' ? window : this);
