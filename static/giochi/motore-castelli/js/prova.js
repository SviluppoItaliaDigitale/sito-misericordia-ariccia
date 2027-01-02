// prova.js: avvia il motore sulla pagina di prova.
import { avvia } from './main.js?v=20270102e';

avvia(document.getElementById('gioco')).catch(function (e) {
  const p = document.createElement('p');
  p.textContent = 'Errore di avvio: ' + (e && e.message ? e.message : e);
  document.getElementById('gioco').appendChild(p);
  if (window.console) console.error(e);
});
