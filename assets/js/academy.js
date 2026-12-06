/* Misericordia Academy (6/12/2026): passi spuntati, quiz con punteggio e attestato di completamento.
   Tutto resta nel browser (localStorage «academy-<percorso>»): nessun dato va al server, nemmeno il nome.
   Caricato solo nella sezione /academy/ (baseof.html). Nessuno script inline: la CSP è effettiva. */
(function () {
  "use strict";
  function leggi(k) { try { return JSON.parse(localStorage.getItem("academy-" + k)) || {}; } catch (e) { return {}; } }
  function scrivi(k, v) { try { localStorage.setItem("academy-" + k, JSON.stringify(v)); } catch (e) { /* senza localStorage non si ricorda */ } }

  /* Indice: stato di ogni percorso */
  document.querySelectorAll("[data-academy-percorso]").forEach(function (c) {
    var s = leggi(c.getAttribute("data-academy-percorso"));
    var el = c.querySelector("[data-academy-stato]");
    if (s.superato) { el.textContent = "✅ Completato il " + s.superato; el.hidden = false; }
    else if (s.passi && s.passi.length) { el.textContent = "Iniziato: " + s.passi.length + (s.passi.length === 1 ? " lettura fatta" : " letture fatte"); el.hidden = false; }
  });

  var box = document.querySelector("[data-academy]");
  if (!box) return;
  var k = box.getAttribute("data-academy");
  var stato = leggi(k);
  stato.passi = stato.passi || [];

  /* 1. Passi */
  var passi = box.querySelectorAll("[data-passo]");
  var av = box.querySelector("[data-avanzamento]");
  function aggiorna() {
    av.hidden = false;
    av.textContent = "Letture fatte: " + stato.passi.length + " su " + passi.length + ".";
  }
  passi.forEach(function (li) {
    var id = li.getAttribute("data-passo");
    var lab = li.querySelector(".academy-fatto");
    var cb = lab.querySelector("input");
    lab.hidden = false;
    cb.checked = stato.passi.indexOf(id) >= 0;
    cb.addEventListener("change", function () {
      stato.passi = stato.passi.filter(function (x) { return x !== id; });
      if (cb.checked) stato.passi.push(id);
      scrivi(k, stato); aggiorna();
    });
  });
  aggiorna();

  /* 2. Quiz */
  var domande = box.querySelectorAll(".bb-domanda");
  var tot = domande.length, fatte = 0, giuste = 0;
  var soglia = parseInt(box.getAttribute("data-soglia"), 10) || 80;
  var minimo = Math.ceil(tot * soglia / 100);
  var punteggio = box.querySelector("[data-punteggio]");
  var riprova = box.querySelector("[data-riprova]");
  var sblocco = box.querySelector("[data-sblocco]");
  var blocco = box.querySelector("[data-blocco]");

  /* Le risposte si mescolano a ogni tentativo (7/12/2026): il quiz non si supera ricordando la posizione.
     La risposta giusta resta riconosciuta dal suo value, che non cambia. */
  function mescola() {
    domande.forEach(function (d) {
      var r = Array.prototype.slice.call(d.querySelectorAll(".bb-risposta"));
      var prima = d.querySelector(".bb-esito");
      for (var i = r.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = r[i]; r[i] = r[j]; r[j] = x; }
      r.forEach(function (l) { prima.parentNode.insertBefore(l, prima); });
    });
  }
  mescola();
  function oggi() { return new Date().toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" }); }
  function mostraSblocco() {
    if (!stato.superato) return;
    sblocco.hidden = false;
    blocco.textContent = "Hai superato il quiz il " + stato.superato + " con " + stato.punti + ". Puoi stampare l'attestato quando vuoi.";
  }
  domande.forEach(function (d) {
    var giusta = d.getAttribute("data-giusta");
    var esito = d.querySelector(".bb-esito");
    var spiega = d.querySelector(".bb-spiega");
    d.addEventListener("change", function (e) {
      if (d.classList.contains("fatta")) return;
      d.classList.add("fatta");
      var ok = e.target.value === giusta;
      fatte++; if (ok) giuste++;
      d.querySelectorAll("input").forEach(function (inp) {
        inp.disabled = true;
        if (inp.value === giusta) inp.closest("label").classList.add("bb-giusta");
        else if (inp === e.target) inp.closest("label").classList.add("bb-sbagliata");
      });
      esito.textContent = ok ? "Risposta giusta!" : "Non è questa. Qui sotto trovi la risposta giusta.";
      esito.className = "bb-esito " + (ok ? "ok" : "no");
      spiega.open = true;
      if (fatte === tot) {
        punteggio.hidden = false;
        riprova.hidden = false;
        if (giuste >= minimo) {
          stato.superato = oggi();
          stato.punti = giuste + " su " + tot;
          scrivi(k, stato);
          punteggio.textContent = "Hai risposto giusto a " + giuste + " domande su " + tot + ": quiz superato! Qui sotto puoi stampare l'attestato di completamento.";
          mostraSblocco();
        } else {
          punteggio.textContent = "Hai risposto giusto a " + giuste + " domande su " + tot + ". Ne servono almeno " + minimo + ": rileggi le schede delle risposte sbagliate e rifai il quiz.";
        }
      }
    });
  });
  riprova.addEventListener("click", function () {
    fatte = 0; giuste = 0;
    domande.forEach(function (d) {
      d.classList.remove("fatta");
      d.querySelectorAll("input").forEach(function (inp) { inp.disabled = false; inp.checked = false; inp.closest("label").classList.remove("bb-giusta", "bb-sbagliata"); });
      var es = d.querySelector(".bb-esito"); es.textContent = ""; es.className = "bb-esito";
      d.querySelector(".bb-spiega").open = false;
    });
    punteggio.hidden = true; riprova.hidden = true;
    mescola();
    domande[0].scrollIntoView({ behavior: "smooth", block: "center" });
  });
  mostraSblocco();

  /* 3. Attestato */
  var att = box.querySelector("[data-attestato]");
  box.querySelector("[data-stampa-attestato]").addEventListener("click", function () {
    var nome = box.querySelector("[data-nome]").value.trim();
    if (!nome) { box.querySelector("[data-nome]").focus(); return; }
    att.querySelector("[data-att-nome]").textContent = nome;
    att.querySelector("[data-att-punti]").textContent = stato.punti;
    att.querySelector("[data-att-data]").textContent = stato.superato;
    if (att.parentNode !== document.body) document.body.appendChild(att);
    document.body.classList.add("stampa-attestato");
    window.print();
  });
  window.addEventListener("afterprint", function () { document.body.classList.remove("stampa-attestato"); });
})();
