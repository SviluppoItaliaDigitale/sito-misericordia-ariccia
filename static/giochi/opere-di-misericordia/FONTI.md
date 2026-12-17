# Le opere di misericordia: fonti e verifiche

Gioco a scelte per ragazzi e famiglie. Personaggi e luoghi sono inventati. Tutti i testi stanno in `dati.js`, separati dal codice, per la revisione della guida spirituale e del medico dell'emergenza.

## Le 14 opere

Elenco: Compendio del Catechismo della Chiesa Cattolica, Appendice «Formule di dottrina cattolica» (https://www.vatican.va/archive/compendium_ccc/documents/archive_2005_compendium-ccc_it.html), letto il 16/12/2026. Definizione generale: Catechismo della Chiesa Cattolica n. 2447 (https://www.vatican.va/archive/catechism_it/p3s2c2a7_it.htm), letto il 16/12/2026: «Le opere di misericordia sono azioni caritatevoli con le quali soccorriamo il nostro prossimo nelle sue necessità corporali e spirituali.»

Corporali: 1 dar da mangiare agli affamati; 2 dar da bere agli assetati; 3 vestire gli ignudi; 4 alloggiare i pellegrini; 5 visitare gli infermi; 6 visitare i carcerati; 7 seppellire i morti.
Spirituali: 8 consigliare i dubbiosi; 9 insegnare agli ignoranti; 10 ammonire i peccatori; 11 consolare gli afflitti; 12 perdonare le offese; 13 sopportare pazientemente le persone moleste; 14 pregare Dio per i vivi e per i morti.

Nota: il n. 2447 del Catechismo nomina le opere in forma discorsiva (istruire, consigliare, consolare, confortare, perdonare, sopportare con pazienza; dare da mangiare, ospitare, vestire, visitare ammalati e prigionieri, seppellire); l'elenco in sette più sette è quello del Compendio.

## Legami con la Misericordia di Ariccia (dal sito, verificati sui file del repository il 16/12/2026)

- `content/chi-siamo.md`: Banco Alimentare, Centro di Ascolto, trasporto infermi con due ambulanze, volontari ospedalieri a Velletri fino al 2020, Cimitero di Ariccia 2000-2013.
- `content/servizi/servizi-sociali.md`: Banco Alimentare e Colletta Alimentare, Centro d'ascolto (questioni legali, bollette), supporto psicologico, accompagnamento nella vita di ogni giorno.
- `content/diventa-volontario.md`: assistenza a eventi e manifestazioni con presidio sanitario, formazione e corsi, motto «Che Iddio te ne renda merito».
- `content/storia-e-tradizione.md`: tradizione delle Misericordie (accogliere i forestieri, assistenza ai carcerati).
- `content/spiritualita.md`: liturgia del giorno e libretti per pregare.

Non è stata usata la data di fondazione né il motto «Dal 1244 al fianco del prossimo».

## Come varia ogni partita

- 28 episodi (2 per ognuna delle 14 opere); ogni partita ne pesca 8 su 8 opere diverse, in ordine casuale.
- Gli episodi già visti (solo i loro identificativi) restano in `localStorage` e non si ripropongono finché ce ne sono di nuovi; poi si ricomincia.
- Ogni episodio varia per personaggi (nome, genere, età: 10 persone anziane, 10 adulte, 10 ragazzi, 6 bambini, 6 viaggiatori, 6 giovani volontari), luogo (da 1 a 4 fra piazza, portici, mercato, scuola, parrocchia, sede, casa di riposo, stazione), momento della giornata, stagione, ordine delle risposte.
- Conseguenze: un gesto riuscito torna in un episodio successivo («Qualche giorno dopo»), aumenta la «fiducia nel paese» e può far comparire una quarta risposta, l'aiuto di una persona già incontrata.
- Test: `?seme=N` rende la partita ripetibile.

## Prove (16/12/2026)

Server locale sulla cartella `static`, Chrome con Playwright (touch, tap): 3 partite intere a 1366×768 e 3 a 360×640, zero errori in console (a parte `favicon.ico`, che il server di prova non ha), nessun overflow orizzontale, bersagli almeno 44×44 px; partite consecutive con episodi diversi; partita solo da tastiera a 1024×768; JavaScript verificato con acorn (ecmaVersion 2018).

## Da far rivedere

- Guida spirituale: formulazioni sulla preghiera (episodi «Ricordami nella preghiera», «Una candela per tutti»), sul perdono e sull'«ammonire» (letto come correzione fraterna: dire con rispetto, in privato, una cosa vera).
- Medico dell'emergenza: episodi «Una coda al caldo» e «Al traguardo della corsa» (acqua solo a chi è lucido, 112 se la persona è confusa, molto pallida o non risponde bene).

## Revisione della guida spirituale (16/12/2026)

Testi corretti dopo la revisione dottrinale e pastorale: episodi sulla preghiera, sulla cura dei defunti, sull'ammonire, sul perdono e sulla pazienza; quattro pronomi scritti a mano sostituiti con i segnaposto di genere. Fonti aggiunte, lette su vatican.va il 16/12/2026:

- Catechismo della Chiesa Cattolica, n. 2300 (rispetto dei defunti; la sepoltura è opera di misericordia corporale): https://www.vatican.va/archive/catechism_it/p3s2c2a5_it.htm
- Catechismo della Chiesa Cattolica, n. 1032 (preghiera di suffragio per i defunti): https://www.vatican.va/archive/catechism_it/p123a12_it.htm

Servizi della Confraternita citati negli episodi: solo ciò che il sito dice (`content/chi-siamo.md`, `content/dossier/il-senso-del-presepe/`): Banco Alimentare; Centro di Ascolto per bollette, questioni legali, aiuti alimentari e orientamento. Niente vestiario né pratiche per documenti, non confermati.

Da sottoporre al Correttore della Confraternita: i testi finali degli episodi sulla preghiera, sull'ammonire e sul perdono.

## Revisione del medico dell'emergenza (16/12/2026)

Episodi «Una coda al caldo» e «Al traguardo della corsa» corretti (IRC 2025 cap. 12, pp. 19-20 e 40, la p. 40 è sul colpo di calore da sforzo; ERC/IRC 2021 cap. 8 p. 11; Regione Lazio, Piano operativo ondate di calore 2020, p. 24, non riletto): chi lascia sola o fa ripartire una persona con segni di calore o pallida e barcollante ha ora la risposta «da rivedere»; tolto «a piccoli sorsi» nel primo episodio (nessuna fonte); aggiunti «o sdraiare, se sta per svenire» e il 112 se il presidio non c'è o la persona peggiora. Il primo episodio vale solo d'estate.

Seconda lettura del medico (16/12/2026): in «Una coda al caldo» prima si guarda come sta la persona e l'acqua si dà solo se è lucida; in «Al traguardo della corsa» tolto «a piccoli sorsi». Applicato lo stesso giorno.

Terza lettura del medico (17/12/2026), sui testi di fine giornata. Fonte: IRC/ERC 2025, cap. 12 «Primo soccorso», traduzione IRC del 15/04/2026 (https://www.ircouncil.it/wp-content/uploads/2026/04/CAPITOLO_12-PRIMO-SOCCORSO_15.04.2026.pdf), pp. 19-20 (malori da calore) e p. 40 (colpo di calore e ipertermia da sforzo). Testi di «Che cosa fare di diverso», «Perché» e «Da ricordare» dei due episodi riscritti dal medico e applicati parola per parola.
- «Acqua solo se è lucido» è una prudenza del gioco, non un'indicazione del cap. 12.
- «O sdraiare, se sta per svenire» non ha fonte nel cap. 12 del 2025: resta sulla fonte ERC/IRC 2021, cap. 8, p. 11.

## Immagini

Sfondi: illustrazioni generate, luoghi immaginari, 17/12/2026.

## Conseguenze e sconfitte: regole di gioco (17/12/2026)

Le regole di questa sezione sono regole di gioco, inventate per il gioco: non vengono da una fonte. Decisione del 17/12/2026, con il parere dello psicologo dell'emergenza e del pedagogista: in questo gioco **non c'è una sconfitta** e non c'è una fine anticipata.

- **Due modalità**, scelte in copertina e cambiabili dalla Pausa senza perdere la giornata.
  - «Libera»: niente verdetto dopo un gesto. Si vedono la conseguenza nella scena (chi è stato aiutato alza la testa e si rivolge al volontario, oppure si gira e abbassa lo sguardo) e una frase nel diario della giornata. Il perché arriva alla fine.
  - «Con aiuto», la modalità di partenza dal 17/12/2026 (parere dello psicologo dell'emergenza): il perché arriva subito. Un gesto «da rivedere» ferma il momento, spiega e ripropone lo stesso momento, con la scelta già provata barrata.
- **Fiducia nel paese**, numeri inventati: +1 per un gesto riuscito, 0 per un gesto a metà, −1 per un gesto che lascia la persona da sola, +1 per ogni «Qualche giorno dopo». Non scende mai sotto zero e, a zero, la giornata continua.
- **Caldo**: negli episodi «Una coda al caldo» e «Al traguardo della corsa», se la persona viene lasciata sola, poco dopo «si è sentita male e qualcuno ha chiamato il 112». È un evento della giornata, non una sconfitta: nessuna scena forte, la giornata continua. Testo rivisto dal medico dell'emergenza il 17/12/2026.
- **Fine della giornata non andata bene**, regola inventata: succede se una persona con un bisogno grave è rimasta senza nessuno accanto, oppure se i gesti che lasciano la persona da sola sono almeno due. Sono bisogni gravi quelli delle opere «Dar da bere agli assetati» (il caldo), «Visitare gli infermi», «Seppellire i morti» e «Consolare gli afflitti». In questo caso il gioco scrive «Per X la giornata è finita senza nessuno accanto», «Ci riprovi con un altro gesto?» e «Nessuno può aiutare tutti da solo: per questo esiste una comunità.».
- **Il momento decisivo**: è il primo gesto che ha lasciato sola una persona con un bisogno grave; altrimenti il primo gesto che ha lasciato sola una persona; altrimenti il primo gesto a metà; altrimenti l'ultimo gesto riuscito. Nella scena ferma di fine giornata, se la giornata non è andata bene, i colori dell'immagine si attenuano (mai bianco e nero, riservato al lutto) e la persona si vede di spalle.
- **Schermata di fine**, in quest'ordine: esito, il momento decisivo, che cosa fare di diverso, perché (con la fonte breve), da ricordare. Il blocco principale resta entro 80 parole, titoli esclusi: se il gesto citato è lungo, la reazione resta nel diario e, se non basta, il momento si racconta senza citare il gesto. Fanno eccezione le giornate finite con il caldo: i testi di sicurezza del medico non si accorciano e il blocco arriva a 100-101 parole. Misurato su 80 partite con `?seme=` da 1 a 40, giocate tutte con i gesti riusciti e tutte con quelli che lasciano soli: da 62 a 80 parole, 100-101 nelle giornate finite con il caldo. Il resto è in sezioni da aprire: altri gesti da riprovare (al massimo 3), gesti riusciti (al massimo 3), diario, opere incontrate.
- **Perché**: per gli episodi del caldo è il testo del medico (IRC 2025, cap. 12, pp. 19 e 40). Per «Il ricordo di chi non c’è più» (Seppellire i morti, Catechismo n. 2300) e «Una candela per tutti» (Pregare Dio per i vivi e per i morti, Catechismo n. 1032) è il testo della guida spirituale, con il numero del Catechismo. Per gli altri episodi è la prima frase dell'opera, seguita da «È una delle opere di misericordia elencate nel Compendio del Catechismo: «nome».»: al Compendio si attribuisce solo il nome dell'opera, non la frase, che è del gioco. In «Lo zaino rovinato» (Perdonare le offese) c'è in più «Anche quando nessuno chiede scusa, si può scegliere di non serbare rancore.».
- **Riprova lo stesso caso**: stesso seme, stessi episodi, stesse persone, luoghi, stagioni e momenti. Cambia solo l'ordine delle risposte. Non scrive nulla nell'elenco delle storie già viste. La quarta risposta, l'aiuto di una persona incontrata prima, dipende dai gesti riusciti in quella giornata. «Riprova con aiuto» rifà lo stesso caso nella modalità «Con aiuto».
- **Attestato di partecipazione**: lo stesso qualunque sia l'esito, con la data e il numero degli incontri. Si stampa dal browser e non contiene dati personali.
- **Tempo e accessibilità**: nessun tempo da rispettare. La pausa è sempre disponibile, anche con il tasto Esc, e ferma anche il respiro delle figure. Niente lampeggi. Con `prefers-reduced-motion` non c'è nessuna animazione.
- **Parole**: mai «morto», «hai fallito», «game over». Nei testi nuovi il soggetto è il gesto, non chi gioca.
- **Da far rivedere** alla guida spirituale e al Correttore: tutti i testi nuovi di `dati.js` (oggetti `MEGLIO`, `PERCHE` e `LIBERO`). I testi del caldo sono stati scritti dal medico dell'emergenza il 17/12/2026; quelli spirituali sono stati rivisti dalla guida spirituale lo stesso giorno.

- Soglia d'età (17/12/2026): «Sotto i 14 anni gioca con un adulto vicino e scegli «Con aiuto».», uguale in tutti i giochi della Misericordia; è una scelta del sito su parere dello psicologo dell'emergenza, non una regola di legge.
