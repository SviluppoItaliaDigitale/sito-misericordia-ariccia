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
| Colori e caratteri del marchio | Regole interne del repository (blu #003F85, giallo #FCEB0C, azzurro #009FE3) | `comunicazione-social.md` |
| Caratteri | Montserrat, carattere del brand, dai file locali del kit (`/kit/comune/montserrat-latin*.woff2`, licenza OFL) | `static/kit/comune/` |

## Non verificato: dichiarato generico o inventato

- Lista di controllo del mezzo: voci generiche (ossigeno, DAE, guanti, barella...), nessun numero né requisito normativo. Gli elenchi di dotazioni minime dell'accreditamento regionale non sono stati letti (il decreto DCA U00416/2018 della Regione Lazio è un PDF scansionato non letto).
- Distanze, tempi di viaggio, traffico, meteo, mercati, lavori e imprevisti: invenzioni di gioco. La mappa è stilizzata, non in scala.
- Centri dialisi: indicati come «struttura sanitaria (comune)», senza nomi; la dialisi è modellata come viaggio di sola andata.
- Nomi degli eventi, iniziali delle persone, situazioni e dialoghi: inventati; nessun dato sanitario reale.
- Consumo di carburante, punteggi e soglie: regole di gioco.
- Gioco educativo semplificato: non sostituisce la formazione; in emergenza reale si chiama il 112.

## Revisione del medico (16/12/2026)

Prima lettura: DA CORREGGERE. Applicato lo stesso giorno:
- **Attivazione urgente tolta dal gioco.** Il sito non dice che la Misericordia di Ariccia faccia servizi di emergenza su attivazione del 118 (le pagine parlano di trasporti, dimissioni, dialisi ed eventi), quindi non è dimostrato che questi volontari usino sirena e lampeggianti. Il codice resta spento (`ATTIVAZIONE_URGENTE = false` in `gioco.js`): si riaccende solo con la conferma della convenzione con ARES 118. Restano le scelte che vietano la sirena nei servizi programmati (art. 177, comma 1).
- Rifiuti sul sedile: si raccolgono con guanti puliti, poi via i guanti e mani igienizzate. Il DPR 15/07/2003 n. 254 sui rifiuti sanitari non è stato letto in questa sessione.
- Persona agitata: se chi risponde sta guidando, resta vicino a lei il collega nel vano.
- Parole: «persona con fragilità», «la dignità di una persona».

**Non verificato:** l'ordine dell'igienizzazione del mezzo (guanti, rifiuti, sporco visibile, disinfezione con tempo di posa, asciugatura, via i guanti e mani) è un ordine generale di buona pratica, non preso da una fonte letta in sessione. Per questo il gioco lo presenta come «ordine di buona pratica», rimanda alla procedura scritta dell'associazione e non toglie punti per l'ordine (correzione del 16/12/2026, dopo la revisione automatica della PR #477).

## Immagini

- Sfondi: illustrazioni generate, luoghi immaginari, 17/12/2026 (`/giochi/sfondi/lago.jpg`, `sede.jpg`, `parcheggio.jpg`, `strada.jpg`). Nel gioco sono indicate come «Immagini illustrative, luoghi immaginari».
- Ambulanza, volontari e icone: disegni vettoriali del gioco.
