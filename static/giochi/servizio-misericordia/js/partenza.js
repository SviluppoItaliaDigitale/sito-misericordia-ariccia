// partenza.js: il pulsante «Parti» della scheda iniziale, comune a Servizio ed Emergenza simulata.
// Il 24/12/2026 dal telefono il gioco sembrava bloccato: «Parti» era in fondo a una scheda lunga tre schermate, spento e senza spiegazioni.
// Ora resta sempre in vista e si può sempre toccare: se manca un controllo dice quanti ne mancano e porta al primo.

/** voci: elenco di { nodo, fatto() }. Restituisce gli elementi per la barra delle azioni e aggiorna(), da chiamare a ogni scelta. */
export function creaPartenza(ui, voci, parti) {
  const nota = ui.el('p', { classe: 'sv-partenza', id: 'sv-partenza' });
  const mancanti = () => voci.filter((v) => !v.fatto());
  const go = ui.bottone('Parti', () => {
    const m = mancanti();
    if (!m.length) { parti(); return; }
    for (const v of voci) v.nodo.classList.toggle('sv-manca', m.indexOf(v) >= 0);
    m[0].nodo.scrollIntoView({ block: 'center' });
    const c = m[0].nodo.querySelector('input'); if (c) c.focus({ preventScroll: true });
  }, 'btn mc-btn-primario');
  go.setAttribute('aria-describedby', 'sv-partenza');
  const aggiorna = () => {
    const n = mancanti().length;
    for (const v of voci) if (v.fatto()) v.nodo.classList.remove('sv-manca');
    go.classList.toggle('sv-attesa', n > 0);
    nota.textContent = n === 0 ? 'Tutto pronto: tocca «Parti».'
      : (n === 1 ? 'Manca 1 controllo' : 'Mancano ' + n + ' controlli') + ' prima di partire: tocca «Parti» e ti ci porto.';
  };
  return { nota, go, aggiorna };
}
