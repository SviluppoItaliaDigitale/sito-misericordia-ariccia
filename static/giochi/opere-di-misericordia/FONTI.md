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

Episodi «Una coda al caldo» e «Al traguardo della corsa» corretti (IRC 2025 cap. 12 pp. 19-20, la p. 40 è sul colpo di calore da sforzo; ERC/IRC 2021 cap. 8 p. 11; Regione Lazio, Piano operativo ondate di calore 2020, p. 24, non riletto): chi lascia sola o fa ripartire una persona con segni di calore o pallida e barcollante ha ora la risposta «da rivedere»; tolto «a piccoli sorsi» nel primo episodio (nessuna fonte); aggiunti «o sdraiare, se sta per svenire» e il 112 se il presidio non c'è o la persona peggiora. Il primo episodio vale solo d'estate.

Seconda lettura del medico (16/12/2026): in «Una coda al caldo» prima si guarda come sta la persona e l'acqua si dà solo se è lucida; in «Al traguardo della corsa» tolto «a piccoli sorsi». Applicato lo stesso giorno.

## Immagini

Sfondi: illustrazioni generate, luoghi immaginari, 17/12/2026.
