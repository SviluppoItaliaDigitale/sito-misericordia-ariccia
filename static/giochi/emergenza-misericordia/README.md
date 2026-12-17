# Emergenza simulata (simulatore della Misericordia di Ariccia)

Modalità «Emergenza» del simulatore di guida, sopra il motore comune `../motore-castelli/` (identico a quello del sito della Protezione Civile di Genzano, controllato da `scripts/controlla-motore-castelli.py`).

- **Che cosa è:** tre missioni in fila assegnate dalla «Centrale operativa (simulata)», con il codice di invio (bianco, verde, giallo, rosso: DM 15/05/1992, all. A, p. 2.1; criticità dell'evento, mai diagnosi), consegna al pronto soccorso, ripristino del mezzo e, in circa quattro turni su dieci, un cambio di priorità via radio.
- **Dichiarazione obbligatoria** (decisione di Alessandro del 17/12/2026): la Misericordia di Ariccia non fa soccorso di emergenza; le missioni sono inventate e il gioco lo dice nella pagina, nella scheda e nei testi. Mai «ARES 118».
- **Regola di gioco dichiarata:** sirena e lampeggiante solo con giallo e rosso; con bianco, verde e al rientro restano spenti (art. 177 del Codice della strada per l'uso; il legame con i colori non è nel decreto).
- **Ospedali:** solo quelli con pronto soccorso confermato dalla Regione Lazio (Ospedale dei Castelli, Frascati, Velletri). Marino è escluso: il pronto soccorso H24 non risulta.
- **File:** `js/generatore.js` (turni dal seme, senza DOM), `js/emergenza.js` (scheda, controlli, urgenza, cambio di priorità, passi sul posto), `dati/` (testi, regole; `mezzi.json` identico a quello del Servizio, la prova lo controlla), `emergenza.css` (il resto dello stile viene da `../servizio-misericordia/servizio.css`).
- **Prova:** `node prove/prova-semi.mjs [semi=1000] [partite=10]` (gira anche nella CI con 300 e 2).
