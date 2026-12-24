/* Veste della Misericordia per i giochi importati (scritta da scripts/gemello-pc/importa.py: si cambia lì).
   Porta «Consigli per giocare» nella barra del gioco, perché l'intestazione della pagina qui non si vede. */
(function () {
  'use strict';
  function sposta() {
    var b = document.querySelector('.coach-trigger'), c = document.getElementById('gioco-comandi');
    if (!b || !c) return false;
    b.className = 'coach-trigger mis-consigli';
    b.innerHTML = '<i class="bi bi-lightbulb" aria-hidden="true"></i><span class="gioco-esci-label">Consigli</span>';
    b.setAttribute('aria-label', 'Consigli per giocare');
    c.insertBefore(b, c.firstChild);
    return true;
  }
  // La copertina parte subito sotto la barra, qualunque margine abbia il gioco sopra di lei.
  function accosta() {
    var cop = document.querySelector('.vg-copertina'), barra = document.getElementById('gioco-barra'), lim = document.querySelector('.lim-pronto');
    if (lim && lim.parentNode && lim.parentNode.className === 'container mt-3') lim.parentNode.style.display = 'none';
    if (!cop || !barra || !cop.offsetWidth) return;
    cop.style.marginTop = '0px';
    var sopra = cop.getBoundingClientRect().top - (barra.offsetTop + barra.offsetHeight) - barra.offsetParent.getBoundingClientRect().top;
    cop.style.marginTop = -Math.max(0, Math.round(sopra)) + 'px';
  }
  // Copertina senza «Inizia»: le scelte del gioco stanno sotto, un pulsante ci porta.
  function invito() {
    var cop = document.querySelector('.vg-copertina:not(.vg-bassa)'), f = cop && cop.querySelector('.vg-cop-fascia');
    if (!f || f.querySelector('.vg-cop-btn')) return;
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'btn vg-cop-btn'; b.innerHTML = 'Scegli e gioca <i class="bi bi-arrow-down" aria-hidden="true"></i>';
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      var y = cop.getBoundingClientRect().bottom + (window.pageYOffset || 0) - document.getElementById('gioco-barra').offsetHeight - 8, primo;
      window.scrollTo(0, y);
      primo = cop.parentNode.querySelectorAll('button:not(.vg-cop-btn), input, a[href]')[0];
      if (primo && primo.focus) { try { primo.focus({ preventScroll: true }); } catch (x) { primo.focus(); } }
    });
    f.appendChild(b);
  }
  invito();
  var n = 0, fatto = false, t = setInterval(function () { fatto = fatto || sposta(); accosta(); if (++n > 60) clearInterval(t); }, 200);
  window.addEventListener('resize', accosta);
  window.addEventListener('load', accosta);
  document.addEventListener('click', function () { setTimeout(accosta, 60); });
})();
