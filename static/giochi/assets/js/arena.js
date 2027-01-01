/* arena.js — Launcher "Arena PC Genzano" e ricerca dei giochi (/giochi/).
 *
 *  - griglia di TUTTI i giochi e delle attività semplici, dall'elenco unico /giochi/arena/giochi.js
 *  - ricerca per parole (arena/ricerca.js) con filtri per età, tipo e argomento, che restano nell'indirizzo:
 *    /giochi/?cerca=terremoto&eta=primaria&tipo=parole&tema=fuoco apre la pagina già filtrata
 *  - badge di progresso su ogni card (progressione.js), "continua dove avevi lasciato"
 *  - skin "Arena" (gaming) / "Classica" (sobria AGID), persistita; tutorial al primo accesso
 *
 * localStorage minimal: skin, ultimo gioco aperto, flag "intro vista". Le parole cercate non si salvano.
 *
 * Accessibilita': la skin "Arena" NON e' il default se prefers-reduced-motion. Il numero dei giochi trovati
 * sta in un role=status, aggiornato quando si smette di scrivere; filtri = <button aria-pressed> e <select>.
 */
(function () {
  "use strict";

  if (!window.GiochiPC) return;
  var GP = window.GiochiPC;

  var K_SKIN = "misariccia.giochi.skin";
  var K_ULTIMO = "misariccia.giochi.ultimo";
  var K_INTRO = "misariccia.giochi.intro-vista";

  var ELENCO = window.GIOCHI_ELENCO, RICERCA = window.GiochiRicerca && ELENCO && window.GiochiRicerca.crea(ELENCO);
  if (!RICERCA) return;

  function ls(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  // ── Skin Arena / Classica ────────────────────────────────────────────────
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var skin = ls(K_SKIN);
  if (skin !== "arena" && skin !== "classica") {
    skin = reduce ? "classica" : "arena"; // default rispettoso di reduced-motion
  }
  function applicaSkin() {
    document.body.classList.toggle("arena-skin-on", skin === "arena");
    document.querySelectorAll(".arena-skin-btn").forEach(function (b) {
      var on = b.getAttribute("data-skin") === skin;
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.classList.toggle("is-attivo", on);
    });
  }
  document.querySelectorAll(".arena-skin-btn").forEach(function (b) {
    b.addEventListener("click", function () {
      skin = b.getAttribute("data-skin");
      lsSet(K_SKIN, skin);
      applicaSkin();
    });
  });
  applicaSkin();

  // ── Card di un gioco ─────────────────────────────────────────────────────
  function cardGioco(g, continua) {
    var col = document.createElement(continua ? "div" : "li"), r, pc, stato;
    col.className = continua ? "arena-continua-col" : "col-12 col-sm-6 col-md-4 col-lg-3 arena-card-col";

    if (g.badge) {
      r = GP.leggiRisultato(g.badge);
      pc = r.percentuale;
      stato = pc >= GP.SOGLIA_BADGE ? ["stato-badge", "Badge · " + pc + "%", "bi-award-fill"]
        : r.completato ? ["stato-corso", "Giocato · " + pc + "%", "bi-hourglass-split"] : ["stato-nuovo", "Da giocare", "bi-play-fill"];
    } else {
      stato = ["stato-nuovo", "Apri", "bi-play-fill"];
    }

    col.innerHTML =
      '<a class="arena-card arena-card-' + esc(g.fascia) + (continua ? " arena-card-continua" : "") + '" href="' + esc(g.url) + '" data-gid="' + esc(g.id) + '">' +
        (g.img
          ? '<span class="arena-card-img" aria-hidden="true"><img src="' + esc(g.img) + '" alt="" width="640" height="360" loading="lazy"></span>'
          : '<span class="arena-card-img arena-card-segno" aria-hidden="true"><i class="bi ' + esc(g.icona) + '"></i></span>') +
        '<span class="arena-card-nome">' + esc(g.nome) + '</span>' +
        '<span class="arena-card-fascia">' + esc(g.eta) + '</span>' +
        '<span class="arena-card-testo">' + esc(g.testo) + '</span>' +
        '<span class="arena-card-stato ' + stato[0] + '"><i class="bi ' + stato[2] + '" aria-hidden="true"></i> ' + stato[1] + '</span>' +
        (continua ? '<span class="arena-card-cta">Riprendi <i class="bi bi-arrow-right" aria-hidden="true"></i></span>' : '') +
      '</a>';

    // Traccia l'ultimo gioco aperto dal launcher
    col.querySelector("a").addEventListener("click", function () { lsSet(K_ULTIMO, g.id); });
    return col;
  }
  function $(id) { return document.getElementById(id); }
  function riempi(dove, giochi) {
    var pezzo = document.createDocumentFragment();
    giochi.forEach(function (g) { pezzo.appendChild(cardGioco(g, false)); });
    dove.textContent = "";
    dove.appendChild(pezzo);
  }

  // ── Griglia completa + continua + riepilogo ──────────────────────────────
  function render() {
    var ultimo = ls(K_ULTIMO), ripresa = null, ottenuti = 0, giocati = 0, conBadge = 0;
    ELENCO.giochi.forEach(function (g) {
      if (g.id === ultimo) ripresa = g;
      if (!g.badge) return;
      var r = GP.leggiRisultato(g.badge);
      conBadge++;
      if (r.completato) giocati++;
      if (r.percentuale >= GP.SOGLIA_BADGE) ottenuti++;
    });
    $("arena-riepilogo").textContent = "Hai " + ottenuti + " badge su " + conBadge + " · " + giocati + " giochi provati";
    $("arena-continua-card").textContent = "";
    if (ripresa) $("arena-continua-card").appendChild(cardGioco(ripresa, true));
    $("arena-continua").hidden = !ripresa;
    riempi($("arena-griglia"), ELENCO.giochi);
  }

  // ── Ricerca e filtri ─────────────────────────────────────────────────────
  var campo = $("arena-campo"), stato = { eta: "", tipo: "", tema: "" }, attesa = null;
  var GRUPPI = { eta: ELENCO.eta, tipo: ELENCO.tipi, tema: ELENCO.temi };
  var principale = $("main-content");

  function esiste(gruppo, id) { return GRUPPI[gruppo].some(function (v) { return v[0] === id; }); }
  function nomeDi(gruppo, id) { return GRUPPI[gruppo].filter(function (v) { return v[0] === id; })[0][1]; }
  function conFiltro(nome, valore) {
    var f = { eta: stato.eta, tipo: stato.tipo, tema: stato.tema };
    f[nome] = valore;
    return f;
  }
  function quanti(giochi, filtri) { return giochi.filter(function (g) { return RICERCA.passa(g, filtri); }).length; }
  function giochiScritti(n) { return n === 1 ? "1 gioco" : n + " giochi"; }

  function leggiIndirizzo() {
    var q = {};
    location.search.replace(/^\?/, "").split("&").forEach(function (c) {
      var p = c.split("=");
      try { q[p[0]] = decodeURIComponent((p[1] || "").replace(/\+/g, " ")); } catch (e) { /* indirizzo scritto male: si ignora */ }
    });
    campo.value = (q.cerca || "").slice(0, 60);
    ["eta", "tipo", "tema"].forEach(function (k) { stato[k] = esiste(k, q[k]) ? q[k] : ""; });
  }
  function scriviIndirizzo() {
    var p = [], testo = campo.value.trim();
    if (testo) p.push("cerca=" + encodeURIComponent(testo));
    ["eta", "tipo", "tema"].forEach(function (k) { if (stato[k]) p.push(k + "=" + stato[k]); });
    try { history.replaceState(null, "", location.pathname + (p.length ? "?" + p.join("&") : "") + location.hash); } catch (e) { /* pagina aperta da file */ }
  }

  ELENCO.eta.concat([["", "Tutte"]]).forEach(function (v, i, tutte) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "arena-filtro"; b.textContent = v[1]; b.setAttribute("data-eta", v[0]);
    b.addEventListener("click", function () { stato.eta = v[0]; aggiorna(); });
    if (i === tutte.length - 1) $("arena-eta").insertBefore(b, $("arena-eta").firstChild); else $("arena-eta").appendChild(b);
  });
  ["tipo", "tema"].forEach(function (k) {
    var s = $("arena-" + k);
    [["", "Tutti"]].concat(GRUPPI[k]).forEach(function (v) { var o = document.createElement("option"); o.value = v[0]; o.textContent = v[1]; s.appendChild(o); });
    s.addEventListener("change", function () { stato[k] = s.value; aggiorna(); });
  });

  function pulsante(testo, fai) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "arena-proposta"; b.textContent = testo;
    b.addEventListener("click", fai);
    return b;
  }
  function togliFiltri() { stato.eta = stato.tipo = stato.tema = ""; }

  function avvisa(esito, trovati) {
    var box = $("arena-avviso"), testo = campo.value.trim(), filtri = stato.eta || stato.tipo || stato.tema, p = document.createElement("p"), altri, semplici;
    box.textContent = "";
    function scrivi(frase) { p.textContent = frase; box.appendChild(p); }
    if (!trovati.length) {
      altri = filtri ? esito.giochi.length : 0;
      if (altri) {
        scrivi((testo ? "Con questi filtri non c'è niente per «" + testo + "»." : "Nessun gioco ha tutti questi filtri insieme.") + " Prova a toglierli.");
        box.appendChild(pulsante("Togli i filtri: " + giochiScritti(altri), function () { togliFiltri(); aggiorna(); $("arena-risultati-h").focus(); }));
      } else {
        scrivi("Non abbiamo un gioco per «" + testo + "». Prova con una parola più semplice, oppure tocca una di queste:");
        ["terremoto", "112", "zaino", "fuoco", "puzzle"].forEach(function (w) {
          box.appendChild(pulsante(w, function () { campo.value = w; togliFiltri(); aggiorna(); $("arena-risultati-h").focus(); }));
        });
      }
    } else if (esito.corretta) {
      scrivi("Non c'è niente per «" + testo + "»: questi sono i giochi per «" + esito.corretta + "».");
    }
    // Le attività semplici vanno bene a ogni età: con un filtro per età si ricordano, non si mescolano
    semplici = stato.eta && stato.eta !== "abili" ? quanti(esito.giochi, conFiltro("eta", "abili")) : 0;
    if (semplici) {
      box.appendChild(pulsante(semplici === 1 ? "C'è anche un'attività semplice, per ogni età" : "Ci sono anche " + semplici + " attività semplici, per ogni età",
        function () { stato.eta = "abili"; aggiorna(); $("arena-risultati-h").focus(); }));
    }
    box.hidden = !box.firstChild;
  }

  function aggiorna() {
    var testo = campo.value.trim(), filtri = (stato.eta ? 1 : 0) + (stato.tipo ? 1 : 0) + (stato.tema ? 1 : 0), attiva = !!(testo || filtri);
    var esito = RICERCA.cerca(testo), trovati = esito.giochi.filter(function (g) { return RICERCA.passa(g, stato); });

    document.querySelectorAll(".arena-filtro").forEach(function (b) {
      var on = b.getAttribute("data-eta") === stato.eta;
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.classList.toggle("is-attivo", on);
    });
    // Accanto a ogni scelta il numero dei giochi che darebbe: nessun vicolo cieco. Senza ricerca niente numeri: il sito non pubblica conteggi dell'inventario
    ["tipo", "tema"].forEach(function (k) {
      [].forEach.call($("arena-" + k).options, function (o) {
        var n = quanti(esito.giochi, conFiltro(k, o.value));
        o.textContent = (o.value ? nomeDi(k, o.value) : "Tutti") + (attiva ? " (" + n + ")" : "");
        o.disabled = !n && !!o.value && o.value !== stato[k];
      });
      $("arena-" + k).value = stato[k];
    });
    $("arena-cancella").hidden = !campo.value;
    $("arena-azzera").hidden = !filtri;
    $("arena-apri-filtri").querySelector("span").textContent = filtri ? "Filtri (" + filtri + ")" : "Filtri";

    principale.classList.toggle("arena-in-ricerca", attiva);
    document.querySelectorAll("[data-senza-ricerca]").forEach(function (e) { e.hidden = attiva; });
    $("arena-risultati").hidden = !attiva;
    if (attiva) { avvisa(esito, trovati); riempi($("arena-trovati"), trovati); } else $("arena-trovati").textContent = "";
    $("arena-conta").textContent = !attiva ? "Giochi e attività per tutte le età"
      : trovati.length ? giochiScritti(trovati.length) + (trovati.length === 1 ? " trovato" : " trovati") : "Nessun gioco trovato";
    scriviIndirizzo();
  }

  campo.addEventListener("input", function () {
    clearTimeout(attesa);
    attesa = setTimeout(function () {
      var su;
      aggiorna();
      // Sul telefono la tastiera copre metà schermo: il campo sale in alto e i risultati restano visibili
      if (campo.value && window.innerWidth < 768) {
        su = $("arena-cerca").getBoundingClientRect().top;
        if (su > 90) window.scrollBy(0, su - 70);
      }
    }, 180);
  });
  $("arena-cerca").addEventListener("submit", function (e) {
    e.preventDefault();
    clearTimeout(attesa);
    aggiorna();
    if ($("arena-risultati").hidden) return;
    $("arena-risultati-h").focus(); // chiude la tastiera del telefono e porta ai risultati
  });
  $("arena-cancella").addEventListener("click", function () { campo.value = ""; aggiorna(); campo.focus(); });
  $("arena-azzera").addEventListener("click", function () { togliFiltri(); aggiorna(); document.querySelector(".arena-filtro").focus(); });
  $("arena-apri-filtri").addEventListener("click", function () { mostraFiltri(this.getAttribute("aria-expanded") !== "true"); });
  function mostraFiltri(si) {
    $("arena-apri-filtri").setAttribute("aria-expanded", si ? "true" : "false");
    $("arena-filtri").classList.toggle("is-aperto", si);
  }

  // reset progressi
  var btnReset = document.getElementById("btn-reset-badge");
  if (btnReset) {
    btnReset.addEventListener("click", function () {
      if (!confirm("Sei sicuro di voler azzerare tutti i progressi e i badge ottenuti?")) return;
      GP.reset();
      render();
      aggiorna(); // anche le schede trovate con la ricerca mostrano i badge
    });
  }

  // tutorial primo accesso
  var intro = document.getElementById("arena-intro");
  if (intro && !ls(K_INTRO)) {
    intro.hidden = false;
    var chiudi = document.getElementById("arena-intro-chiudi");
    if (chiudi) chiudi.addEventListener("click", function () {
      intro.hidden = true;
      lsSet(K_INTRO, "1");
    });
  }

  render();
  leggiIndirizzo();
  if (stato.eta || stato.tipo || stato.tema) mostraFiltri(true);
  aggiorna();
  // Tornando indietro da un gioco il browser può rimettere la pagina com'era: badge e risultati si rileggono
  window.addEventListener("pageshow", function (e) { if (e.persisted) { render(); aggiorna(); } });
})();
