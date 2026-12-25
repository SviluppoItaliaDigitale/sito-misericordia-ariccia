/* Strumenti (6/12/2026): parti interattive della sezione /strumenti/. Tutto resta nel browser: niente invii,
   niente salvataggi fuori dal telefono (solo la lingua scelta del frasario, in localStorage). */
(function () {
  "use strict";

  /* T22 Frasario: scelta della lingua e frase a tutto schermo. */
  var fr = document.querySelector("[data-frasario]");
  if (fr) {
    var barra = fr.querySelector(".frasario-lingue");
    var grande = fr.querySelector("[data-grande]");
    var gTr = fr.querySelector("[data-grande-tr]");
    var gIt = fr.querySelector("[data-grande-it]");
    var ultimo = null;
    var scegli = function (l) {
      fr.setAttribute("data-lingua", l);
      fr.querySelectorAll(".frasario-lingua").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.lingua === l ? "true" : "false"); });
      try { localStorage.setItem("frasario-lingua", l); } catch (e) { /* senza localStorage si sceglie ogni volta */ }
    };
    barra.hidden = false;
    fr.classList.add("frasario-attivo");
    barra.addEventListener("click", function (e) { var b = e.target.closest(".frasario-lingua"); if (b) scegli(b.dataset.lingua); });
    var salvata = null;
    try { salvata = localStorage.getItem("frasario-lingua"); } catch (e) { /* niente */ }
    scegli(salvata && fr.querySelector('[data-lingua="' + salvata + '"]') ? salvata : "en");
    fr.querySelectorAll(".frasario-frase").forEach(function (li) {
      li.setAttribute("tabindex", "0");
      li.setAttribute("role", "button");
      var apri = function () {
        var l = fr.getAttribute("data-lingua");
        var t = li.querySelector('[data-l="' + l + '"]');
        gTr.textContent = t.textContent;
        gTr.setAttribute("lang", l);
        gTr.setAttribute("dir", l === "ar" ? "rtl" : "ltr");
        gIt.textContent = li.querySelector(".frasario-it").textContent;
        ultimo = li;
        grande.hidden = false;
        document.body.classList.add("frasario-aperto");
        grande.querySelector("[data-chiudi]").focus();
      };
      li.addEventListener("click", apri);
      li.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); apri(); } });
    });
    var chiudi = function () {
      grande.hidden = true;
      document.body.classList.remove("frasario-aperto");
      if (ultimo) ultimo.focus();
    };
    grande.querySelector("[data-chiudi]").addEventListener("click", chiudi);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !grande.hidden) chiudi(); });
  }
  /* Tabelle di comunicazione: il simbolo toccato a tutto schermo. */
  var caa = document.querySelector("[data-caa]");
  if (caa) {
    var cg = caa.querySelector("[data-caa-grande]"), cc = cg.querySelector("[data-caa-chiudi]"), da = null;
    caa.querySelectorAll(".caa-voce").forEach(function (v) {
      var b = document.createElement("button");
      b.type = "button";
      while (v.firstChild) b.appendChild(v.firstChild);
      v.appendChild(b);
      b.addEventListener("click", function () {
        da = b;
        cg.querySelector("[data-caa-img]").src = b.querySelector("img").src;
        cg.querySelector("[data-caa-parola]").textContent = b.querySelector("span").textContent;
        cg.hidden = false;
        document.body.classList.add("frasario-aperto");
        cc.focus();
      });
    });
    var via = function () {
      cg.hidden = true;
      document.body.classList.remove("frasario-aperto");
      if (da) da.focus();
    };
    cc.addEventListener("click", via);
    cg.addEventListener("keydown", function (e) { if (e.key === "Escape") via(); else if (e.key === "Tab") { e.preventDefault(); cc.focus(); } });
  }
  /* T02 Metronomo RCP: battito con Web Audio (oscillatore breve), lampeggio e conteggio da 1 a 30. */
  var me = document.querySelector("[data-metronomo]");
  if (me) {
    me.hidden = false;
    var btn = me.querySelector("[data-avvia]");
    var cerchio = me.querySelector("[data-battito]");
    var conta = me.querySelector("[data-conta]");
    var stato = me.querySelector("[data-stato]");
    var suono = me.querySelector("[data-suono]");
    var ridotto = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var ctx = null, timer = null, n = 0;
    var ritmo = function () { var r = me.querySelector('input[name="ritmo"]:checked'); return r ? +r.value : 110; };
    var bip = function () {
      if (!suono.checked || !ctx) return;
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.value = n % 30 === 0 ? 1320 : 880;
      g.gain.setValueAtTime(0.4, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
      o.connect(g); g.connect(ctx.destination);
      o.start(); o.stop(ctx.currentTime + 0.09);
    };
    var battito = function () {
      n = n % 30 + 1;
      conta.textContent = n;
      bip();
      if (!ridotto) { cerchio.classList.remove("acceso"); void cerchio.offsetWidth; cerchio.classList.add("acceso"); }
    };
    var avvia = function () {
      if (!ctx && (window.AudioContext || window.webkitAudioContext)) ctx = new (window.AudioContext || window.webkitAudioContext)();
      if (ctx && ctx.state === "suspended") ctx.resume();
      n = 0; battito();
      timer = setInterval(battito, 60000 / ritmo());
      btn.textContent = "■ Ferma"; btn.setAttribute("aria-pressed", "true");
      stato.textContent = "In corso: " + ritmo() + " al minuto";
    };
    var ferma = function () {
      clearInterval(timer); timer = null;
      btn.textContent = "▶ Avvia"; btn.setAttribute("aria-pressed", "false");
      stato.textContent = "Fermo"; conta.textContent = "0";
    };
    btn.addEventListener("click", function () { if (timer) ferma(); else avvia(); });
    me.querySelectorAll('input[name="ritmo"]').forEach(function (r) { r.addEventListener("change", function () { if (timer) { ferma(); avvia(); } }); });
    document.addEventListener("visibilitychange", function () { if (document.hidden && timer) ferma(); });
  }
  /* Checklist: pulsante di stampa (visibile solo con JavaScript). */
  document.querySelectorAll("[data-stampa]").forEach(function (b) {
    b.hidden = false;
    b.addEventListener("click", function () { window.print(); });
  });
})();
