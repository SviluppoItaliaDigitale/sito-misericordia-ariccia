/* Pulsante «Avanti» delle attività di Abili a Proteggere (25/12/2026).
   Dopo la risposta la spiegazione resta sullo schermo finché la persona non preme il pulsante:
   prima spariva da sola dopo pochi secondi, mentre la pagina promette «nessun limite di tempo» (WCAG 2.2.1). */
(function () {
  'use strict';
  window.avanti = function (prosegui) {
    var spiegazione = document.getElementById('feedback-box');
    var riga = document.createElement('div');
    riga.className = 'text-center mt-3';
    riga.innerHTML = '<button type="button" class="btn btn-primary btn-lg px-5 py-3" style="font-size: 1.3rem;">Avanti <i class="bi bi-arrow-right ms-1" aria-hidden="true"></i></button>';
    spiegazione.parentNode.insertBefore(riga, spiegazione.nextSibling);
    var pulsante = riga.querySelector('button');
    pulsante.addEventListener('click', function () { 
      riga.parentNode.removeChild(riga);
      prosegui();
      // chi usa la tastiera o un lettore di schermo riparte dal titolo della nuova domanda, o da quello finale
      var titoli = document.querySelectorAll('#game-screen h2, #end-screen h2');
      for (var i = 0; i < titoli.length; i++) {
        if (titoli[i].offsetParent !== null) { titoli[i].setAttribute('tabindex', '-1'); titoli[i].style.outline = 'none'; titoli[i].focus(); break; }
      }
    });
    pulsante.focus();
  };
})();
