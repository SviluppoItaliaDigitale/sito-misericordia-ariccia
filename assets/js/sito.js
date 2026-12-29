/* Misericordia di Ariccia — interazioni del sito (vanilla + Bootstrap) */
(function () {
  "use strict";
  var riduciMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Ombra alla barra di navigazione quando si scorre */
  var nav = document.querySelector(".navbar-mise");
  if (nav) {
    window.addEventListener("scroll", function () {
      nav.classList.toggle("scrolled", window.scrollY > 10);
    }, { passive: true });
  }

  /* Le apparizioni allo scroll e i contatori sono gestiti da animazioni.js (GSAP). */

  /* Pulsante torna-su */
  var tornaSu = document.getElementById("torna-su");
  if (tornaSu) {
    window.addEventListener("scroll", function () {
      tornaSu.classList.toggle("mostra", window.scrollY > 600);
    }, { passive: true });
    tornaSu.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: riduciMotion ? "auto" : "smooth" });
    });
  }

  /* Caroselli (annunci in cima, galleria in home): niente scorrimento automatico
     con moto ridotto o con «Ferma animazioni» attivo; frecce e pallini restano.
     Si ricreano da zero perché Bootstrap riavvia il giro al mouseleave. */
  function fermo() {
    return riduciMotion || document.documentElement.classList.contains("a11y-no-anim");
  }
  function impostaCaroselli() {
    if (!window.bootstrap || !bootstrap.Carousel) return;
    var stop = fermo();
    document.querySelectorAll(".carousel[data-bs-interval]").forEach(function (c) {
      var vecchio = bootstrap.Carousel.getInstance(c);
      if (vecchio) vecchio.dispose();
      if (stop) c.removeAttribute("data-bs-ride"); else c.setAttribute("data-bs-ride", "carousel");
      new bootstrap.Carousel(c, {
        ride: stop ? false : "carousel",
        interval: stop ? false : (parseInt(c.getAttribute("data-bs-interval"), 10) || 5000),
        pause: "hover"
      });
    });
  }
  impostaCaroselli();
  document.addEventListener("mise:movimento", impostaCaroselli);

  /* Tooltip Bootstrap (dove richiesti) */
  if (window.bootstrap) {
    document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(function (el) {
      new bootstrap.Tooltip(el);
    });
  }

  /* Video: i link con data-video-salta="secondi" portano il video della pagina
     a quel punto e lo avviano (es. "vai alla parte della Misericordia"). */
  document.querySelectorAll("[data-video-salta]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      var v = document.querySelector(a.getAttribute("data-video-target") || ".video-riq video");
      if (!v) return;
      e.preventDefault();
      var t = parseFloat(a.getAttribute("data-video-salta")) || 0;
      var salta = function () { try { v.currentTime = t; } catch (err) {} };
      /* play() va chiamato dentro il gesto dell'utente (iOS Safari lo rifiuta se
         rimandato): parte subito e, se i metadati non sono ancora arrivati
         (preload=none), il salto al minuto giusto avviene appena disponibili. */
      if (v.readyState >= 1) salta(); else v.addEventListener("loadedmetadata", salta, { once: true });
      var p = v.play();
      if (p && typeof p.catch === "function") p.catch(function () {});
      v.scrollIntoView({ behavior: riduciMotion ? "auto" : "smooth", block: "center" });
    });
  });

  /* Lightbox: le immagini dei contenuti si aprono ingrandite in un modale */
  var modaleEl = document.getElementById("lightbox");
  if (modaleEl && window.bootstrap) {
    var modale = new bootstrap.Modal(modaleEl);
    var origine;
    var img = document.createElement("img");
    img.className = "img-fluid rounded";
    modaleEl.addEventListener("hidden.bs.modal", function () {
      img.remove();
      if (origine && origine.isConnected) origine.focus({ preventScroll: true });
      origine = null;
    });
    var didascalia = modaleEl.querySelector(".modal-didascalia");
    var EN_LB = document.documentElement.lang === "en";
    document.querySelectorAll(".contenuto img, .galleria-griglia img").forEach(function (mini) {
      /* Le immagini decorative (alt vuoto) restano decorative: un pulsante senza nome non si legge. */
      if (!mini.alt) return;
      mini.style.cursor = "zoom-in";
      mini.setAttribute("role", "button");
      mini.setAttribute("tabindex", "0");
      /* Il lettore di schermo dice che cosa fa il pulsante, poi la descrizione della foto (6/12/2026). */
      mini.setAttribute("aria-label", (EN_LB ? "Enlarge the photo: " : "Ingrandisci la foto: ") + mini.alt);
      function apri() {
        if (!mini.src) return;
        origine = mini;
        img.alt = mini.alt;
        img.src = mini.src;
        didascalia.textContent = mini.alt;
        didascalia.before(img);
        modale.show();
      }
      mini.addEventListener("click", apri);
      mini.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); apri(); } });
    });
  }
})();
