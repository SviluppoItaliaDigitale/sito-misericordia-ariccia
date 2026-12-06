/* Pulsante «Stampa A4» delle schede dei kit (6/12/2026): prima era onclick="window.print()", che la
   Content-Security-Policy effettiva blocca. Ogni scheda lo carica con <script src="../comune/stampa.js" defer>. */
document.querySelectorAll(".btn-stampa").forEach(function (b) {
  b.addEventListener("click", function () { window.print(); });
});
