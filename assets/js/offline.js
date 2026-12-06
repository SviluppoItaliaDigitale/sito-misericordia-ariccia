/* Sito usabile senza rete (6/12/2026): registra sw.js, che salva sul telefono le pagine essenziali
   (numeri utili, primo soccorso, contatti) e quelle già visitate. L'indirizzo arriva da data-sw dello script
   del sito, così funziona anche con gli URL relativi. Se il browser non lo prevede, non succede nulla. */
(function () {
  var s = document.currentScript;
  var sw = s && s.dataset.sw;
  if (!sw || !("serviceWorker" in navigator) || (location.protocol !== "https:" && location.hostname !== "localhost")) return;
  window.addEventListener("load", function () {
    navigator.serviceWorker.register(new URL(sw, location.href).href, { scope: new URL(".", new URL(sw, location.href)).pathname })
      .catch(function () { /* senza service worker il sito funziona come prima */ });
  });
})();
