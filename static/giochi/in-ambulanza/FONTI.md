# In ambulanza: fonti e limiti

Data di verifica: 16/12/2026. Ciò che non è in questa tabella è invenzione di gioco dichiarata (vedi in fondo).

## Fatti verificati

| Fatto usato nel gioco | Fonte | Pagina / punto |
|---|---|---|
| Sirena e lampeggianti blu solo per servizi urgenti di istituto (autoambulanze) | Codice della strada, D.Lgs. 30/04/1992 n. 285, art. 177, comma 1 | Normattiva, urn:nir:stato:decreto.legislativo:1992-04-30;285~art177 (testo aggiornato all'atto del 24/04/2026) |
| Con sirena e lampeggiante in uso insieme il conducente non è tenuto a osservare divieti e segnaletica, ma resta tenuto alle segnalazioni degli agenti e alle regole di comune prudenza e diligenza | art. 177, comma 2 | stessa pagina |
| Gli altri utenti devono dare strada all'udire la sirena | art. 177, comma 3 | stessa pagina |
| Ospedale dei Castelli, via Nettunense km 11,5, Ariccia (ASL Roma 6) | aslroma6.it, pagine CUP del presidio; sito della Misericordia | `content/numeri-utili.md` del repository |
| Presidio Ospedaliero «San Sebastiano», via Tuscolana 2, Frascati | aslroma6.it, pagine CUP | scheda del presidio |
| Presidio Ospedaliero «Paolo Colombo», via Orti Ginnetti 2, Velletri | aslroma6.it, pagine CUP | scheda del presidio |
| Tipi di servizio: trasporti sanitari e sociali, visite ed esami, dimissioni, dialisi, assistenza a eventi | Sito della Misericordia | `content/richiedi-trasporto.md`, `dimissioni-ospedaliere.md`, `trasporto-dializzati.md`, `assistenza-eventi.md`, `servizi/servizi-sanitari.md` |
| Eventi assistiti: gare, sagre, concerti, saggi di danza, processioni (con DAE) | Sito della Misericordia | `content/assistenza-eventi.md` |
| Nessuna competenza richiesta per diventare volontari, formazione insieme | Sito della Misericordia | `content/diventa-volontario.md` |
| Colori del mezzo (bianco e giallo fluo, strisce azzurre, fascia arancione, lampeggianti blu, divise gialle e azzurre) | Foto del mezzo della Misericordia | `static/img/attivita/attivita-04.jpg` |
| Livrea disegnata dell'ambulanza, ricopiata dal mezzo vero (Fiat Ducato a tetto alto): bianco, fascia arancione all'altezza delle maniglie, pannelli gialli con diagonali azzurre, finestrature scure con la stella della vita, scritte blu «UNITA' MOBILE DI SOCCORSO» e «MISERICORDIA ARICCIA», chevron rosso-gialli ai passaruota, scacchi blu e bianchi sul montante posteriore, lampeggiante blu davanti e spoiler dietro. Non riprodotti: numeri di telefono, indirizzo web, dedica, «con il contributo di», loghi, targa. Divise: giacca gialla e azzurra, pantaloni azzurri | Foto del mezzo e dei volontari, 17/12/2026 | `static/img/news/camminata-2026-ambulanza.jpg` |
| Colori e caratteri del marchio | Regole interne del repository (blu #003F85, giallo #FCEB0C, azzurro #009FE3) | `comunicazione-social.md` |
| Caratteri | Montserrat, carattere del brand, dai file locali del kit (`/kit/comune/montserrat-latin*.woff2`, licenza OFL) | `static/kit/comune/` |

## Non verificato: dichiarato generico o inventato

- Lista di controllo del mezzo: voci generiche (ossigeno, DAE, guanti, barella...), nessun numero né requisito normativo. Gli elenchi di dotazioni minime dell'accreditamento regionale non sono stati letti (il decreto DCA U00416/2018 della Regione Lazio è un PDF scansionato non letto).
- Distanze, tempi di viaggio, traffico, meteo, mercati, lavori e imprevisti: invenzioni di gioco. La mappa è stilizzata, non in scala.
- Centri dialisi: indicati come «struttura sanitaria (comune)», senza nomi; la dialisi è modellata come viaggio di sola andata.
- Nomi degli eventi, iniziali delle persone, situazioni e dialoghi: inventati; nessun dato sanitario reale.
- Consumo di carburante, punteggi e soglie: regole di gioco (le conseguenze della modalità «Libera» sono nella sezione «Conseguenze e sconfitte: regole di gioco»).
- Gioco educativo semplificato: non sostituisce la formazione; in emergenza reale si chiama il 112.

## Revisione del medico (16/12/2026)

Prima lettura: DA CORREGGERE. Applicato lo stesso giorno:
- **Attivazione urgente tolta dal gioco.** Il sito non dice che la Misericordia di Ariccia faccia servizi di emergenza su attivazione del 118 (le pagine parlano di trasporti, dimissioni, dialisi ed eventi), quindi non è dimostrato che questi volontari usino sirena e lampeggianti. Il codice resta spento (`ATTIVAZIONE_URGENTE = false` in `gioco.js`): si riaccende solo con la conferma della convenzione con ARES 118. Restano le scelte che vietano la sirena nei servizi programmati (art. 177, comma 1).
- Rifiuti sul sedile: si raccolgono con guanti puliti, poi via i guanti e mani igienizzate. Il DPR 15/07/2003 n. 254 sui rifiuti sanitari non è stato letto in questa sessione.
- Persona agitata: se chi risponde sta guidando, resta vicino a lei il collega nel vano.
- Parole: «persona con fragilità», «la dignità di una persona».

**Non verificato:** l'ordine dell'igienizzazione del mezzo (guanti, rifiuti, sporco visibile, disinfezione con tempo di posa, asciugatura, via i guanti e mani) è un ordine generale di buona pratica, non preso da una fonte letta in sessione. Per questo il gioco lo presenta come «ordine di buona pratica», rimanda alla procedura scritta dell'associazione e non toglie punti per l'ordine (correzione del 16/12/2026, dopo la revisione automatica della PR #477).

## Conseguenze e sconfitte: regole di gioco (17/12/2026)

Nella modalità «Libera» alcune scelte rischiose portano a una conseguenza che interrompe il turno (o lo ritarda). Sono **regole di gioco**, approvate dal medico il 17/12/2026 con le formulazioni qui sotto; la persona non si vede mai farsi male: il servizio si ferma o viene sospeso. Le conseguenze sono deterministiche: con lo stesso caso e le stesse scelte l'esito è sempre lo stesso. Nella modalità «Con aiuto» non c'è sconfitta: l'errore viene spiegato subito e il passo si ripropone.

| # | Scelta rischiosa | Conseguenza nel gioco | Fonte e stato |
|---|---|---|---|
| A1 | Partire senza lo scatto della barella («Parti piano», «Chiedi alla persona se sente movimenti strani») o con barella o cintura guaste («Parti lo stesso») | Al primo tratto con la persona a bordo: «in frenata la barella si è spostata. Il servizio si ferma per un controllo.» | Buona pratica; nessuna fonte letta sul fissaggio della barella. **Da confermare con la procedura dell'associazione.** |
| A2 | Scale senza ausili o persona fatta scendere a piedi per recuperare tempo (scenario dell'ascensore guasto) | «Sulle scale, senza ausili, la persona ha perso l'equilibrio. Il servizio si ferma.» L'errore è la fretta senza valutazione, non il camminare in sé | Buona pratica, nessuna fonte letta. **Da confermare con la procedura dell'associazione.** |
| A3 | La persona peggiora durante il viaggio e si dà una medicina o si accelera | «Non è andata bene: in questa simulazione la persona peggiora e il servizio si ferma.» (uguale per ogni scelta sbagliata) Non si descrive l'effetto del farmaco | IRC/ERC 2025, cap. 12 Primo soccorso, p. 6, principio 3: «Utilizzare solo l'attrezzatura o i medicinali per i quali si è ricevuta una formazione specifica»; principio 2: chiamare il sistema di emergenza il prima possibile. https://www.ircouncil.it/wp-content/uploads/2026/04/CAPITOLO_12-PRIMO-SOCCORSO_15.04.2026.pdf |
| A4 | Sirena e lampeggianti in un servizio programmato (auto in doppia fila, ritardo) | «Sirena e lampeggianti in un servizio programmato. La sede richiama il mezzo.» Nessuna sanzione indicata | Codice della strada, art. 177, comma 1 (vedi sopra) |
| A5 | Evento con il DAE non pronto (elettrodi scaduti o batteria) e «Parti lo stesso» | «Al controllo prima dell'evento il DAE non era pronto. Servizio sospeso finché non si sostituisce.» Non si mostra nessuno che aspetta un altro DAE | Regola di gioco; nessuna fonte letta sulla scadenza degli elettrodi. **Da confermare con la procedura dell'associazione.** |
| A6 | Carburante finito con la persona a bordo | Fermo di 25 minuti; se il ritardo all'arrivo supera i 20 minuti il servizio si interrompe | Regola di gioco (25 minuti e 20 minuti sono numeri inventati) |
| A7 | Persona lasciata in corridoio prima della presa in carico | «Servizio interrotto per mancata presa in carico.» | Buona pratica, nessuna fonte clinica. **Da confermare con la procedura dell'associazione.** |

Altre regole di gioco, tutte inventate:
- Solo i guasti di barella, cinture e DAE offrono «Parti lo stesso», perché solo per loro c'è una conseguenza approvata; gli altri guasti bloccanti (ossigeno, sedia portantina, luci, pneumatici) vanno sistemati prima di partire.
- Il turno si chiude «da rivedere» (non è una sconfitta) se non è stato fatto nessun servizio, oppure se i servizi fatti sono meno di 2 e almeno una richiesta è rimasta senza risposta. Una richiesta rimasta senza risposta non interrompe il turno: se non ci sono altri errori diventa il momento decisivo della schermata di fine.
- «Riprova lo stesso caso» rifà lo stesso turno con lo stesso seme, rimescola l'ordine delle risposte e non scrive nulla nell'elenco dei turni recenti.
- Prova di equità (17/12/2026), con giocatori automatici: su 30 casi un giocatore che sceglie sempre la risposta migliore, controlla e sistema il mezzo e fa rifornimento quando serve non ha mai il turno interrotto: 0 casi su 30. Su altri 60 casi un giocatore che sceglie a caso ha il turno interrotto 58 volte; uno che non accetta nessun servizio chiude sempre «da rivedere» (30 su 30). In «Con aiuto» nessun turno si interrompe (30 su 30).

Regola da far confermare all'associazione (proposta del medico, nessuna fonte regionale trovata): «Durante il trasporto non si dà nessun medicinale di propria iniziativa».

Il testo «i volontari non danno farmaci» è stato tolto: è troppo assoluto (le linee guida 2025 prevedono, per esempio, l'autoiniettore di adrenalina usato da persone addestrate, IRC-12 p. 27). Al suo posto la formula di IRC-12 p. 6.

Fonti del parere del medico (lette il 17/12/2026):
- IRC-12, Primo soccorso: https://www.ircouncil.it/wp-content/uploads/2026/04/CAPITOLO_12-PRIMO-SOCCORSO_15.04.2026.pdf
- IRC-3, Sistemi che salvano vite: https://www.ircouncil.it/wp-content/uploads/2026/03/CAPITOLO_3-SISTEMI-CHE-SALVANO-VITE.pdf
- IRC-4, BLS adulto: https://www.ircouncil.it/wp-content/uploads/2026/02/CAPITOLO_4-BLS-ADULTO.pdf

Frase di chiusura di ogni schermata di fine (casi della Misericordia che non sono arresto cardiaco, parere del medico e dello psicologo, 17/12/2026): «Nella realtà i soccorritori fanno tutto il possibile. Non sempre basta. L'esito dipende da molti fattori, non solo da chi aiuta.»

## Immagini

- Sfondi: illustrazioni generate, luoghi immaginari, 17/12/2026 (`/giochi/sfondi/lago.jpg`, `sede.jpg`, `parcheggio.jpg`, `strada.jpg`). Nel gioco sono indicate come «Immagini illustrative, luoghi immaginari».
- Ambulanza, volontari, mappa e icone: disegni vettoriali del gioco, con luce da sinistra in alto e ombre a terra. Nelle scene le figure sono messe nella prospettiva dello sfondo (orizzonte e altezza dell'occhio misurati sul dipinto, tabella `VISTE` in `gioco.js`): nel parcheggio, con l'occhio sotto il tetto, il furgone si vede di fianco. Le pose (foglio di servizio, borsa, portellone) e chi le fa cambiano con il turno senza toccare la casualità del gioco.

- Soglia d'età (17/12/2026): «Sotto i 14 anni gioca con un adulto vicino e scegli «Con aiuto».», uguale in tutti i giochi della Misericordia; è una scelta del sito su parere dello psicologo dell'emergenza, non una regola di legge.
