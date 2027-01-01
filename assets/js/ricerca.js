/* Misericordia di Ariccia — Ricerca nel sito (client-side).
   Cerca nel testo intero di tutte le pagine: /ricerca.json lo scrive scripts/indice_ricerca.py
   leggendo il sito già costruito, giochi, kit e dossier compresi. Nessuna dipendenza esterna.
   A ogni apertura e a ogni nuova ricerca si controlla sul sito se l'indice è cambiato, anche nella stessa scheda
   (1/1/2027: un telefono cercava nella copia del giorno prima); se il controllo non riesce lo si dice, niente risultati vecchi.
   Senza rete vale l'ultima copia salvata da sw.js, e la pagina lo dice. Le parole cercate non si salvano. */
(function () {
  "use strict";

  var indice = null;      // array di pagine, pronte per la ricerca
  var impronta = "";      // data e peso dell'indice letto: se il sito risponde con gli stessi, non si rilegge
  var inCorso = false, ancora = false; // un controllo alla volta; se intanto si scrive, se ne fa un altro alla fine
  var senzaRete = false;  // l'indice viene dalla copia salvata
  var quanti = 0;         // risultati mostrati
  var URL_INDICE = document.currentScript && document.currentScript.dataset.indice
    ? document.currentScript.dataset.indice : "ricerca.json";
  var PASSO = 15;

  /* Testi: inglese nelle pagine /en/ (<html lang="en">). L'indice resta unico:
     nelle pagine inglesi le pagine /en/ vengono prima. */
  var EN = document.documentElement.lang === "en";
  var T = EN ? {
    titolo: "Search the site", segnaposto: "Search the site…", chiudi: "Close search",
    suggerimento: "Tip: try “transport”, “volunteer”, “5x1000”, “civil service”.",
    vuoto: "Type a word to search the site’s pages.", caricamento: "Searching…",
    nessuno: function (q) { return "No results for “" + q + "”. Try another word."; },
    trovati: function (n) { return n === 1 ? "1 page found" : n + " pages found"; },
    vicini: "No page has all these words. These have some of them:", altri: "Show more results",
    offline: "You are offline: searching the last saved copy of the site.",
    guasto: "The search is not responding. Check your connection.", riprova: "Try again"
  } : {
    titolo: "Cerca nel sito", segnaposto: "Cerca nel sito…", chiudi: "Chiudi la ricerca",
    suggerimento: "Suggerimento: prova con “trasporto”, “volontario”, “5x1000”, “servizio civile”.",
    vuoto: "Scrivi una parola per cercare tra le pagine del sito.", caricamento: "Cerco nel sito…",
    nessuno: function (q) { return "Nessun risultato per «" + q + "». Prova con un'altra parola."; },
    trovati: function (n) { return n === 1 ? "1 pagina trovata" : n + " pagine trovate"; },
    vicini: "Nessuna pagina ha tutte queste parole. Queste ne hanno alcune:", altri: "Mostra altri risultati",
    offline: "Sei senza rete: cerco nell'ultima copia salvata del sito.",
    guasto: "La ricerca non risponde. Controlla la connessione.", riprova: "Riprova"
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
      '<p class="cerca-stato" id="cerca-stato" role="status"></p>' +
      '<div class="cerca-risultati" id="cerca-risultati"></div>' +
      '<p class="cerca-suggerimento">' + T.suggerimento + '</p>' +
    '</div>';

  var input, risultati, statoEl, chiudiBtn, tornaA;

  function normalizza(s) {
    return (s == null ? "" : String(s)).toLowerCase()
      .normalize("NFD").replace(/[̀-ͯ]/g, ""); // rimuove gli accenti
  }

  /* testo cercabile: minuscolo, senza accenti, solo lettere e cifre, con uno spazio prima di ogni parola */
  function piano(s) { return " " + normalizza(s).replace(/[^a-z0-9]+/g, " ").trim() + " "; }
  /* «volontario», «volontari», «volontaria» hanno la stessa radice; «h» per «pratica» e «pratiche» */
  function radice(p) { var r = p.replace(/h?[aeiou]{1,2}$/, ""); return p.length > 3 && !/\d/.test(p) && r.length > 2 ? r : p; }
  /* parole che da sole non aiutano: contano solo se non c'è altro */
  var VUOTE = " a ad ai al alla alle allo agli anche c che chi ci come con cosa d da dai dal dalla dei del della delle dello di dove e ed gli i il in io l la le lo ma mi nel nella nelle o per piu quando si sono su sul sulla un una uno the of and to for in on at is how what where ";

  /* Ogni parola chiesta: la parola com'è, le sue altre forme (stessa radice), le parole che cominciano così */
  function leggi(q) {
    var tutte = piano(q).trim().split(" ").filter(Boolean), utili = tutte.filter(function (p) { return VUOTE.indexOf(" " + p + " ") < 0; });
    return (utili.length ? utili : tutte).map(function (p) {
      var r = radice(p);
      return { p: p, re: new RegExp(" (?:" + p + "[a-z0-9]*|" + r + "h?[aeiou]{0,2})(?= )", "g"), esatta: " " + p + " ", forma: new RegExp("^ " + r + "h?[aeiou]{0,2}$") };
    });
  }

  /* Evidenzia le parole trovate, anche con gli accenti. Il testo passa sempre da textContent: niente HTML dall'indice */
  function evidenzia(dove, testo, termini) {
    var base = "", posto = [], i, c, m, tagli = [], ultimo = 0;
    for (i = 0; i < testo.length; i++) {
      c = normalizza(testo[i]);
      c = /^[a-z0-9]+$/.test(c) ? c : c === "" ? "" : " ";
      for (var k = 0; k < c.length; k++) { base += c[k]; posto.push(i); }
    }
    base = " " + base + " ";
    termini.forEach(function (t) {
      t.re.lastIndex = 0;
      while ((m = t.re.exec(base))) tagli.push([posto[m.index], posto[m.index + m[0].length - 2] + 1]);
    });
    tagli.sort(function (x, y) { return x[0] - y[0]; }).forEach(function (x) {
      if (x[0] < ultimo) return;
      dove.appendChild(document.createTextNode(testo.slice(ultimo, x[0])));
      var seg = document.createElement("mark"); seg.textContent = testo.slice(x[0], x[1]); dove.appendChild(seg);
      ultimo = x[1];
    });
    dove.appendChild(document.createTextNode(testo.slice(ultimo)));
  }

  /* Pezzo di testo con più parole cercate, tagliato fra una parola e l'altra */
  function estratto(voce, termini) {
    var parole = voce.x.split(" "), segni = parole.map(function (w) {
      var n = piano(w), x = 0;
      termini.forEach(function (t, i) { t.re.lastIndex = 0; if (t.re.test(n)) x |= 1 << (i % 30); });
      return x;
    });
    var meglio = 0, punti = -1, i, j, visti, n, LUNGO = 26;
    for (i = 0; i < parole.length; i++) {
      if (!segni[i]) continue;
      for (visti = 0, n = 0, j = i; j < Math.min(parole.length, i + LUNGO); j++) if (segni[j]) { if ((visti | segni[j]) !== visti) n += 10; visti |= segni[j]; n++; }
      if (n > punti) { punti = n; meglio = i; }
      if (n >= termini.length * 10 + 3) break;
    }
    var da = Math.max(0, meglio - 6);
    return (da ? "… " : "") + parole.slice(da, da + LUNGO + 4).join(" ") + (da + LUNGO + 4 < parole.length ? " …" : "");
  }

  /* Chiede l'indice al sito: «no-cache» vuol dire «controlla sempre se è cambiato», così una copia vecchia
     non si usa mai se la rete c'è, e se non è cambiato non si riscarica. */
  function chiedi(tentativo) {
    return fetch(URL_INDICE, { credentials: "same-origin", cache: "no-cache" }).then(function (r) {
      if (!r.ok) throw new Error("indice " + r.status);
      var copia = r.headers.get("X-Senza-Rete") === "1", h = r.headers.get("ETag") || r.headers.get("Last-Modified") || "";
      if (indice && h && h === impronta) { senzaRete = copia; return; } // non è cambiato
      return r.json().then(function (dati) {
        if (!Array.isArray(dati) || !dati.length) throw new Error("indice vuoto");
        indice = dati.map(function (v) { return { t: v.t || v.u, u: v.u, s: v.s, d: v.d || "", e: v.e, x: v.x, tn: piano(v.t), xn: piano(v.x) }; });
        impronta = h; senzaRete = copia;
      });
    }).catch(function (e) {
      /* il server a volte rifiuta una richiesta: si riprova due volte prima di dire che non va */
      if (tentativo >= 2) throw e;
      return new Promise(function (ok) { setTimeout(ok, 700 * (tentativo + 1)); }).then(function () { return chiedi(tentativo + 1); });
    });
  }
  function punti(v, t) {
    var n = 0, piene = 0, forme = 0, m;
    if (v.tn.indexOf(t.esatta) > -1) n += 30;
    else { t.re.lastIndex = 0; if ((m = t.re.exec(v.tn))) n += t.forma.test(m[0]) ? 24 : 10; }
    t.re.lastIndex = 0;
    while ((m = t.re.exec(v.xn)) && piene + forme < 12) { if (m[0] === " " + t.p || t.forma.test(m[0])) piene++; else forme++; }
    if (!n && !piene && !forme) return 0;
    return n + Math.min(8, piene * 1.5) + Math.min(3, forme * 0.5);
  }

  function trova(q) {
    var termini = leggi(q), frase = piano(q), oggi = Date.now();
    var tutti = indice.map(function (v) {
      var somma = 0, prese = 0;
      termini.forEach(function (t) { var n = punti(v, t); if (n) { somma += n; prese++; } });
      if (!prese) return null;
      if (termini.length > 1) { if (v.tn.indexOf(frase) > -1) somma += 25; else if (v.xn.indexOf(frase) > -1) somma += 10; }
      /* Prima le pagine operative (servizi, richieste, contatti), poi le notizie, le recenti prima delle vecchie:
         cercando «trasporto» deve uscire «Richiedi un trasporto», non una news. Gli elenchi ripetono i titoli di altre pagine. */
      if (v.s === "kit") somma -= 6; else if (v.s !== "news") somma += 6;
      if (v.d) somma += Math.max(0, 3 - (oggi - Date.parse(v.d)) / 2.6e9);
      if (v.e) somma -= 8;
      /* Pagine nella lingua di chi cerca prima delle altre */
      somma += (v.s === "en" || v.u === "/en/") === EN ? 12 : 0;
      return { v: v, n: somma, prese: prese };
    }).filter(Boolean), pieni = tutti.filter(function (x) { return x.prese === termini.length; }), vicini = !pieni.length && tutti.length > 0;
    if (vicini) { var max = Math.max.apply(0, tutti.map(function (x) { return x.prese; })); pieni = tutti.filter(function (x) { return x.prese === max; }); }
    pieni.sort(function (a, b) { return b.n - a.n; });
    return { termini: termini, lista: pieni, vicini: vicini };
  }

  function cerca(q, fino) {
    if (!piano(q).trim()) { mostraVuoto(T.vuoto); return; }
    if (!indice) { mostraVuoto(T.caricamento); return; }
    var esito = trova(q);
    if (!esito.lista.length) { mostraVuoto(T.nessuno(q)); return; }
    quanti = fino || PASSO;
    risultati.textContent = "";
    stato((esito.vicini ? T.vicini : T.trovati(esito.lista.length)));
    esito.lista.slice(0, quanti).forEach(function (x) {
      var v = x.v, a = document.createElement("a"), tit = document.createElement("span"), est = document.createElement("p");
      a.className = "cerca-ris"; a.href = new URL(v.u.slice(1), BASE).href;
      if (v.s) { var sez = document.createElement("span"); sez.className = "sez"; sez.textContent = v.s.replace(/-/g, " ") + (v.d ? " · " + v.d.split("-").reverse().join("/") : ""); a.appendChild(sez); }
      tit.className = "tit"; evidenzia(tit, v.t, esito.termini); a.appendChild(tit);
      est.className = "estratto"; evidenzia(est, estratto(v, esito.termini), esito.termini); a.appendChild(est);
      risultati.appendChild(a);
    });
    if (esito.lista.length > quanti) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "cerca-altri"; b.textContent = T.altri;
      b.addEventListener("click", function () { var prima = quanti; cerca(input.value, quanti + PASSO); var voci = risultati.querySelectorAll(".cerca-ris"); if (voci[prima]) voci[prima].focus(); });
      risultati.appendChild(b);
    }
  }

  /* L'indirizzo del sito, anche se non sta alla radice del dominio */
  var BASE = new URL(".", new URL(URL_INDICE, location.href)).href;
  function stato(frase) { statoEl.textContent = (senzaRete ? T.offline + (frase ? " " : "") : "") + (frase || ""); }

  function mostraVuoto(msg) {
    var p = document.createElement("p");
    p.className = "cerca-vuoto";
    p.textContent = msg; // il messaggio può contenere ciò che si è scritto: niente HTML
    risultati.textContent = "";
    risultati.appendChild(p);
    stato("");
  }
  function guasto() {
    mostraVuoto(T.guasto);
    var b = document.createElement("button");
    b.type = "button"; b.className = "cerca-altri"; b.textContent = T.riprova;
    b.addEventListener("click", function () { input.focus(); aggiorna(); });
    risultati.appendChild(b);
  }
  /* Controlla l'indice sul sito e poi mostra i risultati di ciò che è scritto in quel momento */
  function aggiorna(zitto) {
    if (zitto === true) { /* riprova da sola: la scritta non cambia */ } else if (!input.value.trim()) mostraVuoto(T.vuoto); else if (!indice) mostraVuoto(T.caricamento); else stato(T.caricamento);
    if (inCorso) { ancora = true; return; }
    inCorso = true; clearTimeout(attesa);
    chiedi(0).then(mostra, guasto).then(function () {
      inCorso = false;
      if (ancora) { ancora = false; aggiorna(); return; }
      /* Con la copia salvata si riprova ogni tre secondi finché la finestra è aperta: appena torna la rete
         i risultati diventano quelli del sito, senza toccare nulla. */
      if (senzaRete && overlay.classList.contains("aperto")) attesa = setTimeout(function () { aggiorna(true); }, 3000);
    });
  }
  function mostra() { if (input.value.trim()) cerca(input.value, risultati.dataset.q === input.value ? quanti : 0); else mostraVuoto(T.vuoto); risultati.dataset.q = input.value; }
  var attesa;

  function apri() {
    if (overlay.classList.contains("aperto")) { input.focus(); return; }
    tornaA = document.activeElement;
    chiudiMenu();
    overlay.classList.add("aperto");
    document.documentElement.classList.add("cerca-aperta");
    /* Il fuoco va dato subito, dentro il tocco: dopo un'attesa i telefoni
       non aprono la tastiera. */
    input.focus();
    aggiorna();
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
    statoEl = overlay.querySelector("#cerca-stato");
    chiudiBtn = overlay.querySelector(".cerca-chiudi");

    var timer;
    input.addEventListener("input", function () {
      clearTimeout(timer);
      timer = setTimeout(aggiorna, 200);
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

    /* torna la rete con la ricerca aperta sulla copia salvata: si passa a quella vera */
window.addEventListener("online", function () { if (senzaRete && overlay.classList.contains("aperto")) aggiorna(); });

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
