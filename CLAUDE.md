# Misericordia di Ariccia — Sito web

## Stato attuale del deploy (aggiornato 2026-07-07)

Il sito è **LIVE** su `https://www.misericordia-ariccia.it/` (radice del dominio).
La fase anteprima è terminata il **6 luglio 2026**.

## Controllo automatico — Liturgia del giorno

Il controllo lo fa il workflow `.github/workflows/guardiano-liturgia.yml`,
senza intelligenza artificiale, quindi anche quando Claude è ferma. Ogni
mezz'ora, di notte (00:20-07:50 italiane con l'ora legale, 23:20-06:50 con
l'ora solare), verifica che la pagina
`https://www.misericordia-ariccia.it/liturgia-del-giorno/` sia di oggi e
completa: data di oggi, celebrazione del giorno (LitCal) e letture nel testo
CEI 2008. Se qualcosa manca rilancia il deploy («Pubblica su Aruba (LIVE)»,
`deploy.yml`) e riprova al giro dopo. Dalle 6 italiane, se la pagina non è
ancora completa, apre o aggiorna la issue «Liturgia del giorno: pagina
incompleta o non aggiornata» (label `automazione` + `fonte-rotta`), che si
chiude da sola quando la pagina torna completa.

La routine cloud «Monitoraggio Liturgia del giorno», che faceva gli stessi
controlli una volta al giorno con valori della fase di anteprima, è spenta
dal 21/10/2026.

## Verifica quotidiana dei dati (dal 9/10/2026)

Una routine cloud («Verifica dati sito Misericordia Ariccia», ogni mattina)
controlla sulle fonti ufficiali tutti i dati che possono cambiare (112 e
116117 nel Lazio, ASL Roma 6, leggi, importi, vaccini, statistiche, contatti),
elencati con file e fonte in `data/dati_da_verificare.yaml`. Corregge e
pubblica da sola i dati certi; quelli delicati o dubbi li mette nella issue
«Verifica dati: da controllare». Procedura: `docs/verifica-dati.md`.
**Quando aggiungi un dato aggiornabile al sito, aggiungilo anche al registro.**

## Controlli automatici del sito (dal 9/10/2026)

Dopo ogni deploy il workflow «Controlli del sito» (`.github/workflows/controlli.yml`,
script `scripts/controlli/controlla_sito.py`) ricompila il sito e aggiorna la issue
**«Stato del sito»**: link/immagini/video mancanti, CSP, registro dei dati, revisione
sanitaria, news in uscita (controllo editoriale `controllo_editoriale:` nel front matter
nei 3 giorni prima), pagine online e certificato FTPS. Gira anche su ogni PR.
Dal 21/10/2026 controlla anche la firma «Misericordia di Ariccia» e la cornice di
microtesto delle grafiche in uscita e dei modelli (§ «2. Grafica brand»; prova in
`scripts/controlli/prova_cornice.py`).
Dal 1/11/2026 controlla anche che immagini e video citati dalle **news programmate** esistano già in `static/` (Hugo non costruisce le news future, e prima un file mancante si scopriva il giorno dell'uscita) e la **revisione sanitaria in attesa**: news con `revisione_sanitaria: "da fare"` (in `draft: true`) e schede del dossier primo soccorso con `revisione: "da fare"`, che il layout nasconde; diventa rosso se una esce entro 30 giorni senza revisione.
Blocca anche le **forme già corrette che non devono tornare** (`FORME_SBAGLIATE` nello
script, cercate nei sorgenti del sito e nei generatori di video, grafiche e post, cioè
`scripts/`, i sottotitoli in `static/` e le schede social, news programmate comprese): per esempio il motto si scrive
con «Iddio» («Che Iddio te ne renda merito»), come nello statuto tipo e nel glossario del
sito, mai «Che Dio…»; le schede della Parola della domenica hanno `preparata_da`
esattamente «Alessandro Cuollo, AAAA-MM-GG», mai il nome di uno strumento (21/10/2026). Quando si corregge un errore che potrebbe ripresentarsi, si
aggiunge la sua forma all'elenco, con i suoi esempi in `scripts/controlli/prova_forme.py`
(la prova del controllo, che gira con lui). Nello stesso workflow `scripts/controlli/prova_letture.py`
prova con un server locale i tentativi sulle fonti delle letture (`scarica()` in
`scripts/liturgia_cei.py`: 403, connessione chiusa, 404), usati da Liturgia del giorno e
Parola della domenica.
Dal 19/11/2026 le **schede dei kit per le emergenze** (`static/kit/`) hanno la loro prova di stampa: `scripts/controlli/controlla_fogli_kit.py` le stampa con Chromium in A4 e blocca fogli bianchi o quasi vuoti, cornice di microtesto assente o toccata (in fondo a `static/kit/comune/print.css`, dal 19/11/2026), struttura, residui dell'importazione dalla Protezione Civile, sede legale, risorse e Montserrat (job `fogli-kit` sulle PR che toccano il kit). La usano gli agenti `mis-print-card-qa`, `mis-didattica-reviewer`, `mis-verifica-visiva` e `mis-integrita-tecnica` (`.claude/agents/`), da invocare su ogni scheda o materiale per le scuole nuovo o cambiato; guida del kit in `scripts/kit/LEGGIMI.md`.
`.htaccess` ha una **CSP effettiva** (dal 6/12/2026; niente `onclick=` né link `javascript:`, li ferma «Controlli del sito») con gli hash degli script inline: se si
cambia uno script inline, ricalcolarli (`hugo --minify` poi `controlla_sito.py public --csp`).

## Guasti mai ignorati (dal 17/10/2026)

Istruzione di Alessandro: «gli errori 404 e simili non devono mai essere ignorati e devono
essere risolti». Due controlli aprono issue in-place con label `automazione` + `fonte-rotta`,
che si chiudono da sole al rientro: **«Link rotti sul sito»** (`controllo-link.yml`, ogni
mercoledì, lychee su tutti i link; run rosso per ogni 404/410 o file mancante; nello stesso
workflow, dal 30/10/2026, la issue «Parole dei Papi: fonte Vatican News non leggibile» per la
sezione usata dalla Parola della domenica e, dal 31/10/2026, dalla Liturgia del giorno) e **«Salute del
sito: automazioni in errore»** (`salute-sito.yml`, ogni giorno, workflow con l'ultimo run su
main fallito). Chi trova una di queste issue ripara la causa: URL nuovo solo se verificato con
una richiesta reale sulla fonte, altrimenti domanda ad Alessandro.

## Sito raggiungibile (dal 4/11/2026)

Il workflow `sito-raggiungibile.yml` controlla **ogni ora** che il sito risponda in HTTPS
(home e `robots.txt` con 200). Se non risponde apre la issue «Sito irraggiungibile»
(`automazione` + `fonte-rotta`), che si chiude da sola al rientro. Il 4/11/2026 il server
web di Aruba accettava la connessione HTTPS e poi non rispondeva (anche per i file
statici), mentre il proxy HTTP e l'FTPS funzionavano: un guasto così non si ripara dal
repository, serve una richiesta di assistenza dall'area clienti Aruba.

## Bacheca Claude ⇄ ChatGPT (dal 9/10/2026)

La bacheca è `COORDINAMENTO.md` nella cartella principale (protocollo comune,
uguale in tutti i repository; eccezioni e controlli di questo sito nella parte
«Questo repository»); istruzioni per Codex in `AGENTS.md`. Dall'11/10/2026
ChatGPT e Codex lavorano anche sui file del sito e uniscono da sé le PR a
controlli verdi, salvo le eccezioni scritte lì (contenuti sanitari, privacy,
costi, bandi). I push che toccano solo la bacheca (`bacheca/`, `AGENTS.md`,
`COORDINAMENTO.md`) non ripubblicano il sito.

- **Passaggi a ChatGPT: li prepara e li chiude Claude (dal 13/10/2026).**
  Niente più «guarda la bacheca» da aspettare: quando un lavoro va a ChatGPT,
  Claude lo prepara con `python3 scripts/passa-a.py nuovo` (ramo
  `chatgpt/<argomento>-AAAAMMGG`, voce in `COORDINAMENTO.md` § «Richieste» con
  la nota «preparata da Claude, da avviare a mano in Codex Cloud», PR in bozza
  con la richiesta nella descrizione) e riporta ad Alessandro il testo di
  avvio, con la richiesta intera. Ad Alessandro restano due gesti, perché il
  canale automatico `@codex` sulle PR per il suo account è muto e le vie a
  pagamento sono escluse: l'avvio in Codex Cloud (incolla il testo) e, a
  lavoro finito, «Create PR» nel task. La richiesta è sempre completa, nelle
  sette parti di `passa-a.py modello` (obiettivo, file, che cosa fare, vincoli,
  controlli, consegna, che cosa non fare): in Codex Cloud ChatGPT non può fare
  domande. Codex non unisce e non tocca la bacheca; Claude controlla il
  risultato (`passa-a.py stato`, immagini rese e guardate, controlli del
  repository) e chiude a nome di Alessandro con `passa-a.py chiudi --pr N
  --consegna M` (consegna portata nel ramo, commit riscritti se hanno un altro
  autore, voce di bacheca archiviata, PR pronta, controlli verdi, squash merge,
  commenti dello strumento tolti, deploy verificato). Criteri, costi e casi in
  cui non si passa nulla: `COORDINAMENTO.md` § «Passaggio a ChatGPT».
- **Immagini: le fa Claude.** Le grafiche raster (grafiche brand, locandine,
  immagini generate, JPEG per articoli e social) non passano più dalla chat di
  ChatGPT né da Alessandro: le fa Claude con i propri strumenti — la ricetta
  della grafica brand in questo file (§ «2. Grafica brand»), i blocchi di
  `scripts/grafica-brand/`, i connettori grafici della sessione quando ci sono,
  le opere e le foto con licenza libera — e le controlla aprendo davvero il
  render prima di pubblicarle. Alessandro non deve fare nulla a mano (sua
  istruzione del 13/10/2026: «io non devo fare nulla, devi fare tutto te in
  piena autonomia»). La cartella `bacheca/compiti/` (protocollo in
  `bacheca/LEGGIMI.md`, modello in `bacheca/MODELLO.md`) resta per i compiti
  già aperti; i nuovi passano da `passa-a.py`.
- **Regole comuni a tutti i repository**: `.claude/rules/autonomia.md` (piena
  autonomia, lavoro diviso fra agenti, domande ad Alessandro nei dubbi) e
  `.claude/rules/firma-dei-lavori.md` (ogni lavoro a firma di Alessandro Cuollo
  o del suo nominativo IU0QVW, mai di uno strumento: identità git impostata da
  `scripts/imposta-identita-git.sh`, hook `SessionStart` in
  `.claude/settings.json`, che attiva anche `.githooks/commit-msg`; nessun nome
  di strumenti in commit, PR, commenti e file pubblicati; squash merge con
  messaggio scritto).

## Parola della domenica e delle feste sui social (dal 9/10/2026; feste dal 31/10/2026)

Ogni domenica e nelle feste principali (feste di precetto, Ceneri, Giovedì e Venerdì santo, Defunti,
Santo Stefano e solennità in settimana: `scripts/parola-domenica/calendario.json`, da LitCal, scelta di
Alessandro del 31/10/2026) alle 4:47 il workflow `parola-domenica.yml` pubblica su Facebook e
Instagram (solo social, nessuna pagina) un carosello (**alle 4:47-4:52**, prima delle Messe; se salta, riprova da solo **fino alle 23:00**: regola del 18/10/2026, aggiornata il 22/11/2026, «anche dopo le 7 ma entro le 23»): copertina con una sola opera
d'arte di pubblico dominio **intera** (Wikimedia Commons) e una pagina per ognuno dei
versetti più significativi delle letture, con il nome della lettura ben visibile. Dal 30/10/2026 il testo del post riporta anche un brano
breve delle «Parole dei Papi» di Vatican News (campo `parole_papi` della scheda, copiato identico e
controllato con `letture.py --controlla`), senza pagine in più: **sempre**, in ogni scheda (Alessandro,
31/10/2026: «ricordati sempre la parola dei Papi»); senza brano solo se Vatican News è guasto, con
`parole_papi_motivo`, e la prova del calendario lo verifica. Dal 25/10/2026
il carosello è nello stile nazionale, come tutte le grafiche
(`scripts/parola-domenica/grafica-nazionale.html`). Lo prepara la routine cloud «Parola della domenica e delle feste», ogni giorno alle 8:55 per
i giorni della Parola dei prossimi 7 giorni (`calendario.py prossimi 7`), con il «recupero notturno»
ogni notte all'1:55 se la scheda di oggi manca: scheda in
`.github/social/parola/AAAA-MM-GG.json`, pagine in `static/img/parola/AAAA-MM-GG-N.jpg`, strumenti in
`scripts/parola-domenica/`. Dal 22/11/2026, dopo due domeniche saltate perché GitHub non aveva avviato nessun giro fra le 4:47 e le 7, il workflow parte anche da fuori alle 4:52 (`esterno=true`: operazione pianificata «Parola: avvio delle 4:52» e sessione cloud dedicata, dettagli in `docs/parola-della-domenica.md`) e alle 7 `controllo-parola.yml` apre la issue «Parola della domenica: non pubblicata entro le 7» se il post manca.
Procedura: `docs/parola-della-domenica.md`.

## La Bibbia a passo lento (dall'8/12/2026)

Rubrica settimanale: ogni **sabato** una news con un video verticale di un minuto su un brano della Bibbia (Bibbia CEI 2008, una parola di un Papa, voce gratuita Damien, immagini illustrative o opere di pubblico dominio); da lì escono da soli i social della Misericordia e i canali personali di Alessandro. Istruzione di Alessandro dell'8/12/2026: «pubblichi periodicamente brani della bibbia con i video [...] cercando di non fare mai lo stesso argomento. Segnala quando hai finito gli argomenti». Argomenti in `scripts/bibbia-passo-lento/catalogo.yaml` (circa 190, mai ripetuti: un argomento è fatto quando una news ha `bibbia_argomento:`), scelta e cartella del nuovo episodio con `scripts/bibbia-passo-lento/episodio.py`, procedura in `docs/bibbia-passo-lento.md`. Li prepara ogni lunedì la routine «La Bibbia a passo lento: nuovo episodio» (`docs/routine/bibbia-passo-lento.md`); il workflow `bibbia-passo-lento.yml` apre la issue «… episodi da preparare» se un sabato delle prossime tre settimane è scoperto e «… argomenti in esaurimento» con meno di 10 argomenti liberi, e sulle PR ferma gli argomenti ripetuti.

## Giornate e ricorrenze sui social (dal 2/11/2026)

Per ogni ricorrenza o giornata importante esce un post su Facebook e Instagram, come fa la Confederazione:
scheda in `.github/social/giornate/AAAA-MM-GG.json`, grafica con il modello nazionale `post-giornata`,
workflow `giornate.yml`. Dal 25/11/2026 il giro pubblica al primo avvio utile fra le 8:00 e le 21:59 (un giro
ogni ora, uno dopo le pubblicazioni del sito partite da un'unione o avviate a mano e, dallo stesso giorno, tre avviati da fuori alle 8:35, 12:35 e 17:35, `esterno=true`: dettagli in `docs/giornate.md`) e `controllo-giornate.yml` apre la issue «Giornate e
ricorrenze: post non pubblicato» se a mezzogiorno il post di oggi manca. I post del 15/11 e del 20/11/2026
non erano mai usciti: GitHub avviava il giro nel pomeriggio, fuori dalla finestra 8-12, e il giro chiudeva
in verde. Se per la giornata Alessandro chiede anche un articolo (25/11/2026: violenza contro le donne), la
grafica è una sola, con una foto se la chiede, e l'articolo ha `social: false`, così il post è uno solo; un secondo post nello stesso giorno esce solo se
lo chiede lui (25/11/2026, grafica «Perché?»).
🔴 **Un post programmato deve uscire** (Alessandro, 25/11/2026: «Non deve mai più accadere! Se hai programmato
deve uscire! Riprova finché non lo vedi online»): un post delle giornate conta come uscito solo quando Meta
conferma che è online (voci `facebook_online` e `instagram_online` del registro); lo script riprova nello stesso
giro fino a 6 volte e i giri dopo continuano, senza mai pubblicare due volte. Chi programma un post, in sessione,
controlla il giorno dell'uscita che sia online e, se manca, lo fa partire. I post del 15/11 e del 20/11/2026 non
si pubblicano in ritardo: restano come base per l'anno prossimo e per ricorrenze simili.
Procedura: `docs/giornate.md`.

## Sedi: quale indirizzo usare (dal 18/11/2026, regola definitiva del 21/11/2026)

Istruzione di Alessandro del 21/11/2026, «una volta per tutte»: tre sedi, ognuna con il suo uso.
- **Sede legale, via Beata Rosa Venerini 6** (`site.Params.sedeLegale`): **mai sul sito né sui social** (nemmeno in contatti, privacy, trasparenza o dati strutturati: lì va la sede amministrativa). Solo nella **modulistica** (carta intestata `carta-intestata.html` e moduli), sempre insieme alla sede amministrativa e alla sede operativa.
- **Sede amministrativa, Viale Antonietta Chigi, 46** (`site.Params.indirizzo` e `sedeAmministrativa`): iscrizioni, corsi, Servizio Civile, Banco alimentare, Centro di Ascolto; quindi anche schede, kit, materiali per le scuole e slide dei corsi.
- **Sede operativa, Piazzale Aldo Moro, 6** (`site.Params.sedeOperativa`): dove stanno i mezzi, per i trasporti sanitari e i servizi. Non negli inviti a iscriversi o a venire ai corsi.
- Lo controlla `scripts/controlli/prova_sede_legale.py` su ogni PR (sede legale fuori posto; sede operativa in un invito a iscriversi).
- Il nome del paese si scrive sempre **«Ariccia»**, in ogni lingua, senza traslitterazioni.

## Telefoni: quale numero usare (dal 19/11/2026)

Istruzione di Alessandro: il **328 8105399** è il numero dell'amministrazione e si affianca al fisso **06 933 3717**.
- **Corsi, formazione, amministrazione e ogni attività che non riguarda ambulanze e auto speciali** (iscrizioni, Servizio Civile, eventi formativi, locandine dei corsi): **328 8105399**, con accanto il fisso 06 933 3717 (`site.Params.telefonoInfo` e `telefonoFisso`).
- **Ambulanze, auto speciali, trasporti, assistenza agli eventi e richieste di aiuto**: **348 4068657** (anche WhatsApp, `site.Params.telefono`).
- I 33 video della rubrica già montati restano con il 348 nella scheda finale (scelta di Alessandro, 19/11/2026: «Lasciali così»); i video nuovi hanno il 328.
- Un invito ai corsi con il 348 lo blocca `FORME_SBAGLIATE` in `controlla_sito.py` (prova in `prova_forme.py`).
- Resta com'è l'invito della campagna volontari («Scrivi VOLONTARIO su WhatsApp al 348 4068657»). Registro: `tel-amministrazione`, `tel-fisso`, `tel-servizi` in `data/dati_da_verificare.yaml`.

## Podcast automatico (dal 18/11/2026)

Due puntate a settimana (mercoledì e sabato) a due voci, come il podcast della Protezione Civile
di Genzano: le fa sul PC il giro di `scripts/podcast-auto/giro-automatico.sh` (crontab, Chrome e
NotebookLM, blocco comune con la PC), sulle sole pagine del sito già pubblicate, e le mette in
calendario solo dopo trascrizione e controllo dei fatti. Dal 21/11/2026 una puntata verificata esce **subito sul sito** e **sui social alla data del calendario** (`social_data:`, mercoledì o sabato), con la grafica di `scripts/grafica-brand/podcast/rendi-post.py`, pubblicata da `pubblica_social.py`. Pagina `/podcast/` (voce «Podcast» nel
menu), feed `/podcast/index.xml`, issue automatica se il magazzino si svuota
(`controllo-podcast.yml`). Dal 12/12/2026 il nome del sito e di Ariccia nell'audio li controllano `controlla-trascrizione.py` e, su ogni PR con un audio nuovo o cambiato, il workflow «Podcast: nomi nell'audio» (`podcast-nomi-audio.yml`, `scripts/podcast-auto/nomi_nell_audio.py`): nelle puntate 6 e 8 la voce diceva l'indirizzo come quello di un'altra Misericordia; da allora le istruzioni di NotebookLM (`prepara-fonte.py`) fanno chiudere con «il sito della Misericordia di Ariccia», senza l'indirizzo internet. Procedura completa, coda e regole: `scripts/podcast-auto/README.md`.

## Giochi in parallelo con la Protezione Civile (dal 24/12/2026)

I giochi in `/giochi/infanzia/`, `/primaria/` e `/ragazzi/` si modificano solo in `sito-pc-genzano`: `gemello-pc.yml` li importa ogni due ore con gli adattamenti di `scripts/gemello-pc/` (`personalizzazioni.json`, testata, piede), li prova e li pubblica; se si ferma apre una issue. Mai a mano nei file elencati in `ELENCO.txt`. Dal 25/12/2026 arrivano così anche `/abili-a-proteggere/` (32 attività semplici) e le tabelle con i simboli di `/strumenti/tabelle-comunicazione/`. Dal 28/12/2026 anche «La città dell'emergenza» (`/giochi/citta-dell-emergenza/`), con colori, carattere e collegamenti della Misericordia. Dal 01/01/2027 il «Puzzle delle emergenze» prende dall'originale solo il motore: scene, testi, fonti e copertina sono nostri (`proprie/primaria/puzzle-emergenze/`, disegni in `scripts/puzzle-emergenze/`). Guida: `scripts/gemello-pc/LEGGIMI.md`.

**Ricerca dei giochi (dal 01/01/2027, Alessandro: «Verifica che tutti i giochi siano sotto una stessa area di ricerca», «Deve essere molto intuitiva»).** In `/giochi/`, subito sotto l'apertura, «Che gioco cerchi?» trova tutti i giochi e le attività di Abili a Proteggere per parola, età, tipo e argomento (`?cerca=…&eta=…&tipo=…&tema=…`). L'elenco nasce dalle pagine in `static/` (`layouts/partials/giochi-elenco.html`, usato anche dalla ricerca del sito); età, tipo, argomenti e sinonimi stanno solo in `data/giochi_ricerca.yaml`. Un gioco **nostro** nuovo vuole lì la sua riga, altrimenti il build si ferma; uno arrivato dal gemello (è in `ELENCO.txt`) esce subito con i dati della sua pagina, e «Stato del sito» ricorda di completarlo. Script `static/giochi/ricerca-giochi.js`, stile in `static/giochi/vetrina.css`, prova `scripts/controlli/prova_giochi.cjs` (job `ricerca`). «Giochi» è una voce della barra del menu (al suo posto sotto «Chi siamo» c'è «Progetti», perché una voce in più a 1200 px non ci sta) e la home ha un riquadro che porta alla ricerca.

## Kit in parallelo con la Protezione Civile (dal 25/12/2026)

Anche i kit (`static/kit/`, `content/kit/`) seguono `sito-pc-genzano`: `gemello-kit.yml` porta ogni due ore le novità con una fusione a tre vie che conserva le correzioni di Ariccia, prova la stampa e pubblica; se una riga è cambiata in tutti e due i siti apre una issue. Un errore di contenuto si corregge prima là. Le schede didattiche della Protezione Civile qui sono solo collegate, quindi sempre aggiornate. Guida: `scripts/kit/LEGGIMI.md`.

## Infrastruttura

- **Generatore**: Hugo 0.154.5 (extended)
- **Hosting**: Aruba (FTPS)
- **Deploy**: GitHub Actions — `.github/workflows/deploy.yml`
  - Trigger: push su `main`, schedule giornaliero (22:05 e 23:05 UTC: una delle due cade alle 00:05 italiane in ogni stagione), workflow_dispatch
  - **Ripubblicazione di riserva** (dal 13/12/2026, `ripubblica-se-manca.yml`): la notte fra il 12 e il 13/12/2026 GitHub non ha fatto partire nessun cron e l'articolo del giorno è uscito solo alle 9:20. Dopo l'avvio esterno della Parola delle 4:52, dopo i giri delle giornate e alle 4:35-8:35 italiane (d'estate 5:35-9:35) il workflow controlla se oggi c'è già una pubblicazione riuscita o in corso e, se manca, avvia «Pubblica su Aruba (LIVE)» (al massimo 3 avvii al giorno, poi run rosso). A mano: Run workflow, con «Solo prova» per vedere cosa farebbe.
- **Server-dir FTP**: `www.misericordia-ariccia.it/` (radice)

## Fonti dati Liturgia del giorno

- **Letture (testo principale, CEI 2008 letto a Messa)**: `https://www.chiesacattolica.it/liturgia-del-giorno/?data-liturgia=AAAAMMGG`,
  scaricate al deploy da `scripts/liturgia_cei.py` in `data/liturgia_cei.json` (non versionato).
  Uso consentito dalle note legali CEI (scopo formativo, non commerciale, testo integrale, fonte citata).
- **Letture (ripiego, CEI 1974)** (Evangelizo): `https://feed.evangelizo.org/v2/reader.php?date=AAAAMMGG&type=all&lang=IT`
  — usate solo se la CEI non risponde.
- **Le parole dei Papi** (Vatican News, dal 31/10/2026): sezione «Le Parole dei Papi» di
  `https://www.vaticannews.va/it/vangelo-del-giorno-e-parola-del-giorno/AAAA/MM/GG.html`, scaricata al
  deploy da `scripts/liturgia_cei.py --papi` in `data/parole_papi.json` (non versionato) e mostrata per
  intero sotto le letture, con autore, occasione, data e link alla fonte; se non si legge la sezione
  non compare. Le note legali di Vatican News chiedono un'autorizzazione scritta del Dicastero per la
  Comunicazione per riprodurre i testi: Alessandro ha scelto il 31/10/2026 di pubblicare subito il
  testo intero e di chiedere l'autorizzazione (bozza in Gmail). Se il Dicastero chiede di toglierlo,
  basta togliere il passo «Le parole dei Papi del giorno» da `deploy.yml`.
- **Calendario liturgico** (LitCal): `https://litcal.johnromanodorazio.com/api/dev/calendar/nation/IT/AAAA?year_type=CIVIL`

> Nota: questi feed sono bloccati dal proxy dell'ambiente di monitoraggio cloud.
> Il check dei feed va fatto con `curl` senza proxy oppure verificando i log del workflow GitHub Actions.

## Struttura contenuti Hugo

- `content/liturgia-del-giorno.md` — pagina della Liturgia del giorno
- `content/news/` — notizie
- `content/servizi/` — servizi offerti
- `content/video-corsi.md` — i video 3D per i corsi (`/video-corsi/`, voce «Video 3D per i corsi» nel menu Servizi, dal 21/11/2026): gli shortcode `video` stanno solo qui; la pagina delle slide (`content/slide-corsi.md`, `/servizi/formazione/slide/`) e le news li collegano con le ancore `#rianimazione`, `#infarto`, `#ictus`, `#soffocamento`, `#lattante`
- **Ricerca del sito** (`assets/js/ricerca.js`): dal 1/1/2027 cerca nel **testo intero** di tutte le pagine, giochi, kit e dossier compresi: `ricerca.json` lo scrive `scripts/indice_ricerca.py` dopo Hugo, leggendo le pagine costruite (in `deploy.yml` e `controlli.yml`; in locale va lanciato a mano). L'indice si controlla sul sito a ogni ricerca (`no-cache` in pagina, in `sw.js` e in `.htaccess`): prima si poteva tenere un giorno e il telefono di Alessandro non trovava i giochi nuovi. Senza rete vale l'ultima copia, e la pagina lo dice. Si apre dal pulsante giallo «Cerca nel sito» in testata (sotto i 1200 px, chiesto da Alessandro: «Mettilo in evidenza»); aprendosi chiude il menu mobile e dà subito il fuoco al campo (altrimenti sul telefono la tastiera non si apre). Prove a ogni PR: `scripts/controlli/prova_ricerca.cjs` e `prova_indice.cjs` (lo stesso telefono con la copia vecchia, senza rete, server guasto, frasi prese dal testo).
- `content/argomenti/` — pagine per argomento (`/argomenti/`, voce «Argomenti» nel menu, dal 6/12/2026): ogni pagina elenca nel front matter `gruppi` di percorsi esistenti (un percorso sbagliato ferma il build), `video` (espressione sul nome del file) e `news` (espressione sul titolo); layout in `layouts/argomenti/`
- **Sito senza rete (dal 6/12/2026)**: `assets/js/sw.js` è un modello che Hugo pubblica come `/sw.js` (nomi di CSS e JS da `layouts/partials/bundle.html`, usato anche da `baseof.html`); salva le pagine essenziali (elenco in testa al file: una pagina che non esiste ferma il build) e le ultime visitate; senza rete mostra `/offline/` (`content/offline.md`, layout leggera). Registrazione in `assets/js/offline.js`, manifest in `static/manifest.webmanifest`, `sw.js` senza cache in `.htaccess`
- `content/strumenti/` — strumenti pratici (`/strumenti/`, dal 6/12/2026): metronomo per allenarsi alla RCP, «A chi rivolgersi», frasario in sei lingue (letto dal Frasario statico, un conteggio sbagliato ferma il build), checklist del trasporto e degli eventi; il front matter `strumento:` sceglie il partial in `layouts/partials/strumenti/`, JS in `assets/js/strumenti.js` (caricato solo nella sezione), niente dati salvati fuori dal telefono
- `data/impatto.yaml` — i numeri dell'impatto anno per anno, con definizione e fonte (dal 6/12/2026): li leggono lo shortcode `impatto` (`/impatto/` IT ed EN, `/trasparenza/`), la fascia dei numeri della home e il CSV `/impatto/impatto.csv`; un anno nuovo si aggiunge in testa
- `content/academy/` — Misericordia Academy (`/academy/`, menu Servizi, dal 6/12/2026; ampliata il 7/12/2026): sei percorsi (basi per tutti, genitori, nonni e caregiver, insegnanti, sport e tempo libero, aspiranti volontari); nel front matter `passi` (`scheda:` id del dossier primo soccorso, `pagina:` percorso o `documento:` PDF in `static/`, come le slide dei corsi: un id, percorso o file sbagliato ferma il build) e `quiz` (ogni domanda con la sua `scheda:` o `documento:`, scritta con le loro parole; niente domande al negativo, le ferma il build); soglia, linee guida di riferimento e fonti in `data/academy.yaml`; JS in `assets/js/academy.js` (risposte mescolate a ogni tentativo), progressi solo nel browser. L'attestato di completamento **non è ufficiale** (Alessandro, 6/12/2026: l'attestato vero si rilascia solo al corso in presenza) e porta firma, cornice di microtesto e il riferimento alle linee guida. **Quiz sempre aggiornati** (Alessandro, 7/12/2026: «che si aggiorni con le nuove normative e tecniche sanitarie»): `data/academy_revisione.yaml` tiene data e impronte di domande, schede e slide citate; se una cambia, «Controlli del sito» diventa rosso finché le domande non sono ricontrollate (anche dal revisore sanitario) e registrate con `python3 scripts/academy/revisione.py --registra`. Con un'edizione nuova delle linee guida si aggiornano schede e slide, poi `linee_guida` in `data/academy.yaml`, poi i quiz. Il «Manuale del soccorritore» in `/servizi/formazione/` è l'edizione 2015: la pagina lo dice, e per le manovre rimanda alle slide 2025
- `content/videoteca.md` — tutti i video del sito (`/videoteca/`), raccolti da soli da `layouts/partials/videoteca-dati.html` (`social_video` delle news e shortcode `video` delle pagine): un video nuovo compare senza toccare nulla
- `assets/` — CSS, JS e librerie (Hugo Pipes: bundle unico minificato con
  impronta nel nome; vedi `assets/README.md` e `layouts/_default/baseof.html`)
- `static/img/` — loghi e foto (con copia `.webp` accanto a ogni jpg/png)
- `static/fonts/` — font auto-ospitati (woff2)
- `scripts/ottimizza-immagini.py` — ricompressione JPEG + creazione `.webp`
- `docs/` — documentazione di progetto
- `docs/corso-primo-soccorso-2026.md` — gli argomenti del corso base dei volontari (dieci lezioni, 21/11–22/12/2026): sono la traccia dei contenuti da trattare su sito e social (Alessandro, 21/11/2026), con ciò che c'è già e ciò che manca

## SEO e performance (audit settembre 2026)

- **Titoli**: `titoloSeo` nel front matter = titolo per Google/social (con
  luogo e servizio), l'H1 in pagina resta `title`. `description` sempre
  presente e specifica. `immagine` nel front matter = anteprima social
  (default: `static/img/og-default.jpg` 1200×630).
- **Schema.org**: NGO+LocalBusiness e WebSite in home; BreadcrumbList
  ovunque; NewsArticle nelle news; Service nella sezione servizi e nelle
  pagine con `servizio: "Nome del servizio"` nel front matter; FAQPage.
- **Immagini**: le immagini Markdown passano dal render hook
  `layouts/_default/_markup/render-image.html` (WebP se esiste, width/height,
  lazy tranne la prima). Dopo aver aggiunto foto o grafiche nuove lanciare
  `python3 scripts/ottimizza-immagini.py static/img/news` (crea i `.webp`;
  lavora solo sulle immagini senza `.webp`, non ricomprime le `*-grafica.jpg`
  e non cancella nulla; `--prova` mostra cosa farebbe).
- **Cache**: `.htaccess` mette in cache un anno i font e i soli CSS/JS con
  l'impronta nel nome; quelli a nome fisso (giochi, kit, `static/js`) si
  ricontrollano a ogni visita (dal 24/12/2026); immagini un mese, HTML mai.
- **Da fare fuori dal repo** (l'utente): Google Search Console e Bing
  Webmaster (inviare `https://www.misericordia-ariccia.it/sitemap.xml`),
  scheda Google Business Profile aggiornata con il sito, richiedere link
  dai siti di Comune di Ariccia, Confederazione Misericordie, ASL Roma 6.

## Versione inglese (`/en/`)

- Ogni pagina in `content/en/` dichiara la sua pagina italiana nel front matter
  con `traduzione: "/percorso"` (es. `en/formazione.md` → `"/servizi/formazione"`):
  da lì hreflang e selettore 🌐 collegano le due versioni (`partials/controparte.html`).
- Nelle pagine `/en/` menu (`[[menus.en]]` in `hugo.toml`), annunci (solo voci
  con `testo_en` in `data/annunci.yaml`), footer, briciole e strumenti JS
  (accessibilità, ricerca, lettura vocale, modulo trasporti) sono in inglese.
  La lingua si legge da `partials/lingua.html` (template) e da `<html lang>` (JS).
- Quando si cambia un testo importante in italiano (costi, privacy, bandi),
  aggiornare anche la pagina inglese corrispondente.
- Tradotte tutte le pagine tranne news, Liturgia del giorno e le pagine
  spagnola/rumena. I dossier inglesi stanno in `content/en/dossier/` con
  `type: "dossier"`; i servizi in `content/en/servizi-*.md` con `type: "servizi"`.
  I video restano in italiano (didascalie con «video in Italian»).

## Riferimenti della Confederazione

- **Giallo Ciano** (rivista nazionale): pagina `/giallo-ciano/`, dati in
  `data/giallo_ciano.json`. Solo link al sito nazionale, niente copie dei
  PDF. **Controllo automatico ogni sera** (`.github/workflows/controlla-giallo-ciano.yml`
  + `scripts/controlla_giallo_ciano.py`): i numeri nuovi vengono aggiunti da
  soli (online col rebuild notturno) e segnalati con una issue GitHub; i link
  rotti aprono la issue «Giallo Ciano: link da controllare».
- **Modelli grafici nazionali** (webinar sulla comunicazione del 2026): rifatti
  identici in `scripts/grafica-brand/modelli-nazionali/`; quando si usano lo dice
  § «2. Grafica brand».
- **8xmille alla Chiesa cattolica**: riquadro in `/sostienici/` e nel footer,
  logo ufficiale in `static/img/loghi/8xmille-chiesa-cattolica*.svg`, link a
  https://5xmille.8xmille.it/ («Due firme che fanno bene»).

## Rubrica «Primo soccorso passo passo» e contenuti a orario

- **Video**: generatore in `scripts/video-rubrica/` (guida nel suo `README.md`):
  testi in `contenuti*.py`, disegni in `ill*.js`, `./anteprima.sh`, `./render.sh`,
  `./copia.sh`. Serie 1 (10 video, 6/10–6/11), serie 2 (13 video, 10/11–22/12),
  speciale Giornata del volontariato (5/12), serie 3 (10 video il martedì e il venerdì dal 5/1 al 5/2/2027, calendario compattato da Alessandro il 7/12/2026; `contenuti5.py`, `ill5-7.js`). Contenuti sanitari sempre su linee guida
  ERC/IRC correnti e rivisti da un istruttore. **Dal 1/11/2026 la revisione sanitaria la fa Claude** (istruzione di
  Alessandro: «provvedi tu con la documentazione ufficiale più aggiornata di un ente accreditato ufficiale statale
  possibilmente»): prima le fonti statali italiane più recenti (Ministero della Salute, ISS, AIFA, Gazzetta Ufficiale,
  Ministero dell'Interno e Vigili del Fuoco, Regione Lazio, ARES 118, Centri Antiveleni di ospedali pubblici), poi
  ERC/IRC 2025 e IFRC 2025 dove lo Stato non tratta il tema; ogni decisione con fonte, data e pagina nella news
  e nel registro dei dati. Tutte le serie e la guida rapida verificate così il 1/11/2026. Dal 21/12/2026 (Alessandro: «Metti sempre le ultime raccomandazioni aggiornate») si usa la raccomandazione ufficiale più recente, verificata sul documento con data e pagina (prima applicazione: colpo di calore, voce `colpo-calore` del registro). Dal 21/10/2026 i video in uscita (dal 23/10)
  sono nello stile nazionale (fascia blu con filo giallo e stemma, Montserrat, colori del
  kit), con la firma «Misericordia di Ariccia» e la cornice di microtesto in ogni
  fotogramma: `prova_impaginazione.py` le controlla, `copia.sh` mette nella copertina il
  segno (`rendi.py --segno`) che «Controlli del sito» cerca nelle copertine dei video in
  uscita; per rifare solo le immagini di un video già montato, `pipeline.py <chiave>
  --audio-da <video.mp4>`. Restano come sono i video già pubblicati, quelli dei servizi e
  il video del 5×1000 (la sua copertina ha firma e cornice, come la grafica delle sue news).
- **Dossier** `content/dossier/primo-soccorso.md` (33 schede; la pagina inglese ne ha 23, senza la serie 3): ogni scheda può avere
  `dal: "AAAA-MM-GG"`, la data della sua news: il video (`static/video/primo-soccorso-<id>.mp4`, oppure il nome scritto in `file:` per un video rifatto, es. `primo-soccorso-freddo-3`, dal 23/12/2026) è
  online appena il file c'è, il link all'articolo compare da quella data (Alessandro, 7/12/2026: «I video sul
  sito devono andare tutti immediatamente online, sui social come da calendario»; anche la videoteca li mostra subito).
  `riconosci_tit` cambia il titolo «Come riconoscerlo».
- **Shortcode `video`**: il parametro `dal` non nasconde più il video (dal 7/12/2026 i video escono subito sul sito; le date valgono per news e social).
- **News in evidenza**: `in_evidenza_fino: "AAAA-MM-GG"` nel front matter → riquadro
  grande in cima a `/news/` dal giorno di uscita fino a quella data compresa (intanto
  esce dalla griglia). Calendario attuale: soffocamento lattante 20–23/11,
  rianimazione bambino 24/11–4/12, speciale volontariato 5–31/12.
- **Home**: dal 5 al 31/12/2026 il callout volontari diventa lo speciale con il video
  (date in `layouts/home.html`, blocco «Callout: diventa volontario»).
  Fino al 6/1/2027 in cima alla home ci sono gli auguri della Governatrice (biglietto di `/news/buone-feste-2026/` e testo): spariscono da soli il 7/1/2027, l'articolo resta (Alessandro, 23/12/2026).
- Tutte le date contano dalla **mezzanotte italiana** (`time.AsTime … "Europe/Rome"`):
  il cambio avviene col rebuild notturno, senza toccare nulla.
- **5x1000 ricorrente**: video `static/video/5x1000.mp4` (anche in `/sostienici/`) e
  news già programmate ogni anno l'11 maggio (inizio dichiarazioni) e il 15 settembre
  (ultimi giorni del 730), dal 2027 al **2030**, ognuna in evidenza fino a fine mese e
  pubblicata da sola sui social. Prima del 2031 crearne altre sullo stesso modello.
- **Musica dei video**: brani di Kevin MacLeod (CC BY 4.0) scelti da Alessandro, in `scripts/video-rubrica/musica/`; crediti in `data/musica_video.json` (mostrati sotto il video e nei post social). Solo i video della rianimazione a tempo usano la musica generata. Voce: Kokoro «Nicola» (maschile) nei video fino a ottobre 2026; la femminile «Sara» è scartata (legge male, senza intonazione). Dal 1/11/2026 i video nuovi (campagna volontari, 3ª serie) hanno la voce **«Luca – Warm Italian Narrator» di ElevenLabs** e **effetti sonori** leggeri (scelta di Alessandro): frasi in `scripts/video-rubrica/voci-luca/`, generate e salvate con `voce_luca.py`, controllate con un riconoscitore vocale prima del montaggio. **Dall'8/12/2026 solo voci gratuite** (Alessandro: «Sempre tutto gratuito senza voce di Luca»): i video nuovi hanno la voce Damien (`assistente-personale/strumenti/voce-riserva/voce_riserva.py`), poi Serena e Paola; Luca resta solo nei video già fatti.
- **Video dei servizi**: accompagnamento sociale (`/servizi/servizi-sociali/`) e
  «L'ultimo viaggio» (`/trasporto-infermi/`), testi in `contenuti3.py`.
- **Campagna volontari «Esci dal post. Entra nella squadra»**: prima uscita il 18/10/2026, poi
  una news con grafica nazionale e video da un minuto ogni giovedì: 12/11 Centro di Ascolto e
  Banco Alimentare (con la Colletta Alimentare del 14/11), 19/11 tutti i modi di esserci («Non
  serve guidare l'ambulanza»), 26/11 trasporti, 3/12 formazione ed eventi, poi la Giornata del
  volontariato del 5/12. Testi dei video in `contenuti4.py`, disegni in `ill4.js`. Invito sempre
  uguale: «Scrivi VOLONTARIO su WhatsApp al 348 4068657» (`https://wa.me/393484068657?text=VOLONTARIO`).
- Social: `social_video` + `social_video_copertina` nel front matter → Reel su
  Instagram e video su Facebook; `social_testo` per il testo su misura.
  `social_video_file` (dal 30/12/2026): copia dello stesso video per i soli social, con l'anno di uscita nella cornice, in
  `static/video/social-AAAA/`; il sito mostra sempre `social_video`. Usata dalle dieci news della 3ª serie del 2027.

## FLUSSO EDITORIALE — foto + testi → articolo, grafica e social

Quando l'utente invia **una foto** (e/o un link di stampa, una locandina,
una descrizione di evento), il lavoro atteso è SEMPRE questo, senza che
debba rispiegarlo:

### 1. Articolo sul sito (`content/news/AAAA-MM-GG-slug.md`)

- **Canale (dal 20/11/2026)**: ogni news ha `canale:` nel front matter, scelto leggendo l'articolo, come nel sito della Protezione Civile di Genzano: `misericordia` («Dalla Misericordia»: servizi, eventi, volontari, campagne, corsi), `informazioni` («Informazioni utili»: notizie di servizio, salute pubblica, guide, notizie da altri enti), `approfondimenti` (rubrica di primo soccorso, video 3D, «Lo sapevi che…», dossier, fede). Lo usano la home (una colonna per canale), l'archivio `/news/` (una sezione per canale, `#canale-…`) e la pagina della news (`partials/canale-articolo.html`); lo blocca sulle PR `scripts/controlli/prova_canali.py`.
- Front matter: `title`, `date`, `slug`, `description` **unica e specifica**
  (mai quella di default del sito), `italianoSemplice` (frasi brevi, parole
  facili — c'è in ogni contenuto del sito).
- Se c'è un articolo di stampa: leggerlo (WebFetch), usare solo fatti
  verificati, **citare la fonte** con link in corsivo in fondo.
- Prima immagine dell'articolo = **la grafica brand** (mai la foto grezza:
  le foto WhatsApp hanno bande bianche): diventa automaticamente l'og:image.
- **Segni della scrittura da AI (dal 12/12/2026)**: prima di pubblicare, `python3 scripts/segni-scrittura-ai.py content/news/<file>.md` (26 schemi in `istruzioni/segni-scrittura-ai.md`); sulle PR li riporta anche il workflow `segni-scrittura.yml` in un commento che non blocca. Si correggono i segni veri; i «deboli» contano solo insieme ad altri e le regole del sito prevalgono.
- Alt text descrittivo su ogni immagine; link interni alle pagine correlate
  (`/assistenza-eventi/`, `/diventa-volontario/`, `/servizi/formazione/`…);
  CTA finale; quando si ringrazia qualcuno chiudere con il motto
  **«Che Iddio ve ne renda merito»**.
- Attenzione: Hugo **non pubblica** contenuti con data futura (escono col
  rebuild notturno, pochi minuti dopo la mezzanotte italiana).

### 2. Grafica brand (1080×1350, per articolo e social)

**Un solo stile, quello nazionale (dal 21/10/2026).** Istruzioni di Alessandro:
«facciamole identiche», «le grafiche in automatico devono essere utilizzate sia
da te che da altre AI», «deve essere tutto coerente». Lo stile della casa era
nato quando mancava un riferimento nazionale; ora c'è, con i webinar sulla
comunicazione della Confederazione pubblicati su YouTube.

- **Modelli**: i modelli grafici della Confederazione, rifatti identici per
  Ariccia in `scripts/grafica-brand/modelli-nazionali/` (catalogo in
  `LEGGIMI.md`): post con foto e fascia, anche come grafica delle news; storia;
  testimonianza; carosello; Save the date; assemblea dei soci; biglietto da
  visita; carta intestata. Si riempiono e si salvano con la skill
  `grafiche-modelli-nazionali` (`python3 .claude/skills/grafiche-modelli-nazionali/rendi.py`),
  che controlla testi, loghi, caratteri, segnaposti e foto di prova. Si usano
  identici: colori e caratteri del modello, niente cornici decorative, filigrane
  o altri loghi. L'unica aggiunta è la firma con la cornice di microtesto (punto
  qui sotto).
- **Come i post nazionali di oggi (dal 2/11/2026).** Alessandro: «tutte le grafiche devono uniformarsi da
  oggi in poi a quelle del nazionale! Di ogni post che pubblichi». I modelli con foto (`post-con-fascia`,
  `post-con-fascia-due-righe`, `storia-con-fascia` e il nuovo `post-giornata` per ricorrenze e giornate) hanno
  caratteri e misure dei post nazionali del 2026: Mulish, tema in giallo nella fascia, titolo su due righe con la
  prima evidenziata e chiusa dai due punti, frase sotto. Per le giornate: prima foto nostre, poi le Sette opere di
  misericordia del Maestro di Alkmaar (`scripts/grafica-brand/opere-misericordia/`), solo in mancanza le immagini
  dei post nazionali. I post nazionali si leggono con «Gestione social» → `osserva-ig` (ID `misericordieitalia`).
- **Firma «Misericordia di Ariccia» e cornice di microtesto in ogni grafica (dal
  21/10/2026).** Alessandro: «metti in ogni slide, documento grafico eccetera
  sempre Misericordia di Ariccia! Altrimenti ci rubano la grafica!! e se riesci
  anche un microtesto come filigrana ai bordi a mo' di cornice». Ogni modello ha
  la firma fissa (elemento `data-firma`): `rendi.py` si ferma se manca, se è
  troppo piccola (5 punti in stampa, 24 px nei formati social larghi 1080 px,
  16 px negli altri), se è trasparente o se una scritta la tocca. Ogni grafica
  esce con la cornice di microtesto lungo i bordi (nome, sito, «grafica della
  Confraternita di Misericordia di Ariccia ODV», anno): nei JPEG e PNG la incide
  il motore
  `scripts/grafica-brand/firma-e-cornice.js`, con il tono adattato al fondo,
  invisibile da lontano e leggibile ingrandendo; nei PDF da stampa è testo
  vettoriale dentro il margine (`<meta name="microtesto">` del modello). Il
  motore scrive nel file anche un segno che i controlli del sito cercano: lo
  devono avere le grafiche delle news, le copertine dei loro video e le pagine
  della Parola che escono dal 22/10/2026. Per le grafiche fatte in altro modo
  (copertine di altri video, Canva, altre AI) c'è `rendi.py --cornice FILE` (JPEG,
  PNG e PDF), che aggiunge la cornice e, con `--firma basso-sinistra`, la firma su
  un fondo libero (si ferma se sotto c'è un disegno o una scritta); le copertine
  dei video della rubrica, che hanno già firma e cornice nei pixel, prendono solo il
  segno con `rendi.py --segno FILE`. Le grafiche già pubblicate restano come sono.
- **Anno della cornice (dal 30/12/2026).** Alessandro: «Accertati che l'anno 2026 cambi in 2027», «Fai uno script
  automatico che cambia». L'anno è quello della **data di pubblicazione** a Roma, anche se la grafica si fa l'anno
  prima; senza data, quello corrente (`scripts/anno_grafica.py`, identico in tutti i repository). `rendi.py` lo prende da
  `--data-uscita`, da `"data"` nei dati o dal nome del file; Parola, podcast, Bibbia a passo lento e video dalla loro
  data (`DATA_USCITA=` per i video senza news). Il motore lo scrive anche nel segno del file e sulle PR
  `prova_cornice.py` ferma le grafiche in uscita con l'anno sbagliato (`controlla_anno_grafiche.py`, eccezioni storiche
  con il motivo). Le pagine vive (giochi, kit) le aggiorna a ogni pubblicazione `scripts/aggiorna_anno_microtesto.py`
  sul sito costruito: una pagina nuova con l'anno scritto a mano va nel suo elenco. Mai una sostituzione globale.
- **Se nessun modello va bene**: si parte dal modello più vicino e si usano
  solo gli elementi del kit nazionale, cioè i colori (blu `#003F85`, giallo
  `#FCEB0C`, azzurro `#009FE3`, evidenziatore `#013C7C`), il carattere
  Montserrat, la fascia blu con il filo giallo e lo stemma, il triangolo nei
  caroselli e sulla carta, con i loghi ufficiali della cartella dei modelli.
- **Foto in bianco e nero solo per un lutto** (Alessandro, 21/10/2026: «quelle in
  bianco e nero sui social vengono utilizzate per commemorare la morte di
  qualcuno»). Le foto a colori restano a colori. In bianco e nero vanno solo
  nelle grafiche in ricordo di una persona morta: confratelli e consorelle,
  volontari, benefattori, chi ha fatto parte della vita della Misericordia e i
  personaggi pubblici che le sono stati vicini, dal Papa in giù; anche
  anniversari della morte, vittime di una tragedia, commemorazione dei defunti
  del 2 novembre. Si chiede con `"lutto": true` nei dati: diventa grigia solo
  la foto, mentre fascia, colori, stemma e testi restano istituzionali.
  `rendi.py` si ferma se il testo ricorda una persona morta e il dato manca.
  Le foto nate in bianco e nero, come quelle d'archivio, restano come sono.
- **5×1000**: le grafiche ufficiali della campagna nazionale, già compilate per
  Ariccia, così come sono. Quelle della campagna 2026 («Non servono superpoteri.
  Servi Tu.») sono `static/img/news/5x1000-ambulanza.jpg`, `-compagnia.jpg`,
  `-emporio.jpg` e `-spesa.jpg`. Per un anno nuovo si controlla prima se la
  Confederazione ha pubblicato la campagna di quell'anno e si usa quella,
  cambiando solo il codice fiscale. Non sono modelli ufficiali `5x1000-grafica.jpg`
  (una scena del video del 5×1000) e `5x1000-quadrato.jpg` (grafica fatta qui, con
  il vecchio dominio), entrambe nello stile precedente: restano nelle news che le
  usano già, ma non si prendono a modello.
- **Grafica di una news**: `static/img/news/AAAA-MM-GG-<slug>-grafica.jpg`, JPEG
  qualità 88 (deve essere JPEG: va anche su Instagram), poi
  `python3 scripts/ottimizza-immagini.py static/img/news`. È la prima immagine
  dell'articolo e l'anteprima sui social.
- **Render** solo con Playwright, dopo `document.fonts.ready` (lo fa `rendi.py`);
  mai lo screenshot da riga di comando di Chromium, che scatta prima che
  caratteri e immagini siano caricati.
- **Controllare sempre il render** aprendolo prima di pubblicare: testi
  tagliati, ritaglio della foto, contrasti.
- **Stile precedente**, fino al 20/10/2026: navy `#1b223f`, Playfair Display e
  Jost, cornice dorata e filigrane (blocchi in `scripts/grafica-brand/cornice.html`
  e `filigrane.html`). Resta nelle grafiche già pubblicate, comprese la «Parola
  della domenica» fino al 18/10/2026 (dal 25/10/2026 è nello stile nazionale) e i
  video della rubrica «Primo soccorso passo passo» usciti fino al 20/10/2026 (dal
  23/10/2026 sono nello stile nazionale). Non si usa per grafiche nuove.

### 3. Social: pubblicazione AUTOMATICA (dal 30/09/2026)

- Dopo il deploy, `scripts/pubblica_social.py` pubblica da solo ogni news
  nuova sulla pagina Facebook MiseAriccia e su Instagram
  @confraternitamisericordia (registro `.github/social/pubblicati.json`,
  guida `docs/pubblicazione-social.md`). Non serve più preparare testi
  social né la vecchia pagina `/grafiche-social/` (eliminata).
- **L'app Meta «Sito Misericordia Ariccia» deve restare in modalità Live**
  (developers.facebook.com → app → Pubblicazione). In modalità Sviluppo tutto
  ciò che pubblica l'API risulta pubblicato ma lo vedono solo gli amministratori
  dell'app: è successo dal 30/9 al 4/10/2026 (post e Reel invisibili agli altri).
  Se «solo io lo vedo», controllare prima questo.
- **Facebook, news con video**: **solo il Reel** (dal 18/11/2026), caricato con
  la **Reels API** ufficiale (`/video_reels`, tre fasi; registro `facebook_reel`),
  con il link all'articolo nel testo. Il post con link accanto al Reel, con lo
  stesso testo, sembrava un doppione a chi segue la pagina: non esce più e i 20
  già pubblicati sono stati tolti (azione `elimina-doppioni-reel` di «Gestione
  social»). Il post con link resta per le news senza video e per i video oltre i
  90 s (`reel_facebook: false`). Mai `/videos`: quei video diventavano Reel non
  distribuiti, visibili solo agli amministratori (4/10/2026).
- Tutti i post escono con il luogo **Ariccia** (Facebook `place`, Instagram
  `location_id`; vedi `docs/pubblicazione-social.md`).
- Il testo del post è `description`/sommario della news; per un testo
  su misura usare `social_testo:` nel front matter; `social: false` per
  non condividere. 5x1000 quando pertinente: **C.F. 90031910582**.
- **Testo alternativo delle immagini (dal 21/10/2026)**: i post automatici lo
  mandano dove Meta lo accetta, cioè su Instagram (grafica delle news, ogni
  pagina del carosello della Parola) e su Facebook (ogni foto dell'album della
  Parola); il post con link delle news e i Reel non lo prevedono. Per le news
  vale `social_alt:` del front matter, altrimenti l'alt dell'immagine
  pubblicata nell'articolo. Se Meta rifiuta il testo alternativo, o dà un
  errore di parametro (#100) che non nomina nient'altro, si riprova una volta
  senza e il post esce lo stesso. Un rifiuto che nomina un altro parametro non
  fa togliere il testo alternativo: il luogo ha già la sua riprova senza luogo,
  immagine, indirizzo e gli altri restano errori (PR #221). Guida in
  `docs/pubblicazione-social.md`, § «Testo alternativo delle immagini».

### 4. Pubblicazione

- Build di verifica con Hugo 0.154.5 (se manca: `CGO_ENABLED=0 go install
  github.com/gohugoio/hugo@v0.154.5` — le release GitHub sono bloccate dal
  proxy, il Go module proxy no).
- Commit sulla branch designata → push → **PR** → l'utente storicamente
  approva con "mergia / vai live"; per correzioni di problemi da lui
  segnalati si può mergiare direttamente.
- Dopo il deploy (workflow "Pubblica su Aruba (LIVE)", ~1 minuto):
  verificare la pagina live con `curl` (i 503 intermittenti sono
  l'anti-bot di Aruba: riprovare). **HTTPS è attivo dal 15/07/2026**
  (certificato dedicato, redirect http→https gestito dal proxy Aruba):
  usare `curl -L` o direttamente `https://`.
- **SEMPRE, nel messaggio finale all'utente**, indicare in modo ben
  visibile i link cliccabili:
  l'**URL dell'articolo live** appena pubblicato
  (`https://www.misericordia-ariccia.it/news/<slug>/`) e, se il deploy
  ha già girato, i post usciti su Facebook e Instagram.
