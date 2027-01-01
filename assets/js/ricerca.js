/* Misericordia di Ariccia — Ricerca nel sito (client-side).
   Legge un indice JSON generato da Hugo (/index.json) e filtra
   titoli, sezioni e contenuti. Nessuna dipendenza esterna. */
(function () {
  "use strict";

  var indice = null;      // array di pagine
  var caricamento = null; // promise di fetch
  var URL_INDICE = document.currentScript && document.currentScript.dataset.indice
    ? document.currentScript.dataset.indice : "index.json";

  /* Testi: inglese nelle pagine /en/ (<html lang="en">). L'indice resta unico:
     nelle pagine inglesi le pagine /en/ vengono prima. */
  var EN = document.documentElement.lang === "en";
  var T = EN ? {
    titolo: "Search the site", segnaposto: "Search the site…", chiudi: "Close search",
    suggerimento: "Tip: try “transport”, “volunteer”, “5x1000”, “civil service”.",
    vuoto: "Type a word to search the site’s pages.", caricamento: "Loading…",
    nessuno: function (q) { return "No results for “" + q + "”. Try another word."; }
  } : {
    titolo: "Cerca nel sito", segnaposto: "Cerca nel sito…", chiudi: "Chiudi la ricerca",
    suggerimento: "Suggerimento: prova con “trasporto”, “volontario”, “5x1000”, “servizio civile”.",
    vuoto: "Scrivi una parola per cercare tra le pagine del sito.", caricamento: "Caricamento…",
    nessuno: function (q) { return "Nessun risultato per «" + q + "». Prova con un'altra parola."; }
  };

  /* Overlay */
  var overlay = document.createElement("div");
  overlay.className = "cerca-overlay";
  overlay.id = "cerca-overlay";
  overlay.innerHTML =
    '<div class="cerca-box" role="dialog" aria-label="' + T.titolo + '" aria-modal="true">' +
      '<div class="cerca-testata">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2">' +
          '<circle cx="11" cy="11" r="7"/><line x1="16.5" y1="16.5" x2="21" y2="21"/></svg>' +
        '<input id="cerca-input" type="search" inputmode="search" enterkeyhint="search" autocomplete="off" placeholder="' + T.segnaposto + '" ' +
          'aria-label="' + T.titolo + '" aria-controls="cerca-risultati">' +
        '<button type="button" class="cerca-chiudi" aria-label="' + T.chiudi + '">×</button>' +
      '</div>' +
      '<div class="cerca-risultati" id="cerca-risultati" role="listbox"></div>' +
      '<p class="cerca-suggerimento">' + T.suggerimento + '</p>' +
    '</div>';

  var input, risultati, chiudiBtn, tornaA;

  function normalizza(s) {
    return (s == null ? "" : String(s)).toLowerCase()
      .normalize("NFD").replace(/[̀-ͯ]/g, ""); // rimuove gli accenti
  }

  function evidenzia(testo, termini) {
    /* HTML-escape del testo, poi avvolge le corrispondenze in <mark> */
    var div = document.createElement("div");
    div.textContent = testo == null ? "" : String(testo);
    var safe = div.innerHTML;
    termini.forEach(function (t) {
      if (!t) return;
      var re = new RegExp("(" + t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig");
      safe = safe.replace(re, "<mark>$1</mark>");
    });
    return safe;
  }

  /* Rete di sicurezza: entità HTML rimaste nell'indice (&ldquo; &rsquo; …) */
  var decoder = document.createElement("textarea");
  function decodifica(s) {
    s = s == null ? "" : String(s);
    if (s.indexOf("&") < 0) return s;
    decoder.innerHTML = s;
    return decoder.value;
  }

  function estratto(contenuto, termini) {
    contenuto = decodifica(contenuto);
    var norm = normalizza(contenuto);
    var pos = -1;
    for (var i = 0; i < termini.length; i++) {
      pos = norm.indexOf(termini[i]);
      if (pos > -1) break;
    }
    if (pos < 0) pos = 0;
    var inizio = Math.max(0, pos - 45);
    var frammento = contenuto.substr(inizio, 160).trim();
    return (inizio > 0 ? "…" : "") + frammento + "…";
  }

  function caricaIndice() {
    if (caricamento) return caricamento;
    caricamento = fetch(URL_INDICE, { credentials: "same-origin" })
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(function (dati) { indice = Array.isArray(dati) ? dati : []; return indice; })
      .catch(function () { indice = []; return indice; });
    return caricamento;
  }

  function cerca(q) {
    var termini = normalizza(q).split(/\s+/).filter(Boolean);
    if (!termini.length) { mostraVuoto(T.vuoto); return; }
    if (!indice) { mostraVuoto(T.caricamento); return; }

    var trovati = indice.map(function (p) {
      var fascio = normalizza((p.title || "") + " " + (p.section || "") + " " + (p.content || ""));
      var titoloN = normalizza(p.title || "");
      var punteggio = 0;
      for (var i = 0; i < termini.length; i++) {
        var t = termini[i];
        if (fascio.indexOf(t) === -1) { punteggio = -1; break; }
        if (titoloN.indexOf(t) > -1) punteggio += 5;
        punteggio += 1;
      }
      /* Prima le pagine operative (servizi, richieste, contatti), poi le notizie:
         cercando «trasporto» deve uscire «Richiedi un trasporto», non una news. */
      if (punteggio > 0 && p.section !== "news") punteggio += 4;
      /* Pagine nella lingua di chi cerca prima delle altre */
      if (punteggio > 0 && (p.section === "en") === EN) punteggio += 3;
      return { p: p, punteggio: punteggio };
    }).filter(function (x) { return x.punteggio > 0; })
      .sort(function (a, b) { return b.punteggio - a.punteggio; })
      .slice(0, 12);

    if (!trovati.length) { mostraVuoto(T.nessuno(q)); return; }

    risultati.innerHTML = trovati.map(function (x) {
      var p = x.p;
      return '<a class="cerca-ris" role="option" href="' + p.url + '">' +
        (p.section ? '<span class="sez">' + evidenzia(p.section, termini) + '</span>' : '') +
        '<span class="tit">' + evidenzia(decodifica(p.title) || p.url, termini) + '</span>' +
        '<p class="estratto">' + evidenzia(estratto(p.content || "", termini), termini) + '</p>' +
        '</a>';
    }).join("");
  }

  function mostraVuoto(msg) {
    var p = document.createElement("p");
    p.className = "cerca-vuoto";
    p.textContent = msg; // il messaggio può contenere ciò che si è scritto: niente HTML
    risultati.innerHTML = "";
    risultati.appendChild(p);
  }

  function apri() {
    if (overlay.classList.contains("aperto")) { input.focus(); return; }
    tornaA = document.activeElement;
    chiudiMenu();
    overlay.classList.add("aperto");
    document.documentElement.classList.add("cerca-aperta");
    /* Il fuoco va dato subito, dentro il tocco: dopo un'attesa i telefoni
       non aprono la tastiera. */
    input.focus();
    caricaIndice().then(function () { if (input.value.trim()) cerca(input.value); });
    if (!input.value.trim()) mostraVuoto(T.vuoto);
  }
  function chiudi() {
    if (!overlay.classList.contains("aperto")) return;
    overlay.classList.remove("aperto");
    document.documentElement.classList.remove("cerca-aperta");
    /* Il fuoco torna al pulsante di partenza, o a quello del menu se il menu si è chiuso. */
    var meta = tornaA && tornaA.isConnected && tornaA.getClientRects().length && !tornaA.closest(".offcanvas")
      ? tornaA : document.querySelector(".navbar-toggler");
    if (meta && meta.getClientRects().length) meta.focus({ preventScroll: true });
    else input.blur();
  }

  /* Il menu mobile di Bootstrap trattiene il fuoco finché è aperto: il campo di
     ricerca lo perdeva e sul telefono la tastiera non si apriva (1/1/2027).
     hide() libera subito il fuoco; a menu chiuso Bootstrap lo riporterebbe sul
     pulsante del menu, quindi quell'evento si ferma se la ricerca è aperta. */
  function chiudiMenu() {
    document.querySelectorAll(".offcanvas.show, .offcanvas.showing").forEach(function (m) {
      var menu = window.bootstrap && window.bootstrap.Offcanvas.getInstance(m);
      if (menu) menu.hide();
    });
  }
  document.addEventListener("hidden.bs.offcanvas", function (e) {
    if (overlay.classList.contains("aperto")) e.stopImmediatePropagation();
  }, true);

  function inizializza() {
    document.body.appendChild(overlay);
    input = overlay.querySelector("#cerca-input");
    risultati = overlay.querySelector("#cerca-risultati");
    chiudiBtn = overlay.querySelector(".cerca-chiudi");

    var timer;
    input.addEventListener("input", function () {
      clearTimeout(timer);
      timer = setTimeout(function () { cerca(input.value); }, 120);
    });

    /* frecce su/giù + invio per navigare i risultati */
    input.addEventListener("keydown", function (e) {
      var voci = Array.prototype.slice.call(risultati.querySelectorAll(".cerca-ris"));
      if (!voci.length) return;
      var idx = voci.indexOf(risultati.querySelector(".cerca-ris.attivo"));
      if (e.key === "ArrowDown") { e.preventDefault(); idx = Math.min(voci.length - 1, idx + 1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); idx = Math.max(0, idx - 1); }
      else if (e.key === "Enter" && idx > -1) { e.preventDefault(); voci[idx].click(); return; }
      else return;
      voci.forEach(function (v) { v.classList.remove("attivo"); });
      if (voci[idx]) { voci[idx].classList.add("attivo"); voci[idx].scrollIntoView({ block: "nearest" }); }
    });

    chiudiBtn.addEventListener("click", chiudi);
    overlay.addEventListener("click", function (e) { if (e.target === overlay) chiudi(); });
    document.addEventListener("keydown", function (e) {
      var aperta = overlay.classList.contains("aperto");
      if (e.key === "Escape" && aperta) { chiudi(); return; }
      /* con la ricerca aperta Tab gira solo dentro la finestra */
      if (e.key === "Tab" && aperta) {
        var tappe = overlay.querySelectorAll("input, button, a[href]"), ultima = tappe[tappe.length - 1];
        if (!overlay.contains(document.activeElement)) { e.preventDefault(); input.focus(); }
        else if (e.shiftKey && document.activeElement === tappe[0]) { e.preventDefault(); ultima.focus(); }
        else if (!e.shiftKey && document.activeElement === ultima) { e.preventDefault(); tappe[0].focus(); }
      }
      /* scorciatoia: "/" apre la ricerca */
      if (e.key === "/" && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) {
        e.preventDefault(); apri();
      }
    });

    /* collega tutti i pulsanti "Cerca" della pagina */
    document.querySelectorAll("[data-cerca-apri]").forEach(function (b) {
      b.addEventListener("click", function (e) { e.preventDefault(); apri(); });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", inizializza);
  } else {
    inizializza();
  }
})();
