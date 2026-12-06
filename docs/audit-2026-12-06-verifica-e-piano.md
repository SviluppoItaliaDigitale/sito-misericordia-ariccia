# Verifica dell'audit del 6/12/2026 e piano operativo

**Sito:** https://www.misericordia-ariccia.it/ · **Repository:** `sito-misericordia-ariccia` (Hugo 0.154.5, hosting Aruba via FTPS)
**Verifica del:** 6 dicembre 2026 · **Documento verificato:** `AUDIT_MISERICORDIA_ARICCIA_2026-12-06.md` (audit di un altro assistente, convertito in specifiche)
**Fase:** analisi; il 6/12/2026 sono stati poi fatti gli interventi che non dipendono da decisioni (§ 8).

---

## 1. Metodo e misure fatte in questa verifica

Ogni voce è stata confrontata con il codice (`layouts/`, `assets/`, `content/`, `static/`, `data/`, `hugo.toml`, `.htaccess`, workflow), con la documentazione interna (`CLAUDE.md`, `docs/`) e con il sito pubblicato. Prove eseguite oggi:

| Prova | Strumento | Esito |
|---|---|---|
| Lighthouse 12, telefono, 7 pagine | Chromium headless | Velocità 72–99, Accessibilità 96–100, Buone pratiche 100, SEO 100 |
| axe-core 4, WCAG 2.0/2.1/2.2 A-AA, 12 pagine, telefono | Playwright | 8 pagine senza violazioni; 4 con difetti di contrasto (dettaglio in §4) |
| Pagina senza JavaScript | Playwright | 17/17 elementi animati visibili: contenuto integro |
| Affidabilità del server | 120 richieste a file statici | 6 fallite (5%) dal nostro ambiente; un 502 su un carattere durante il caricamento della home |
| Intestazioni HTTP | curl | HSTS 180 giorni, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy; **CSP solo in osservazione** |
| Vecchio dominio `misericordiadiariccia.it` | curl | 301 **verso la home** per ogni pagina, e verso `http://` (due salti) |
| DNS posta | DNS-over-HTTPS | SPF `include:_spf.aruba.it ~all`; **DMARC `p=none` senza indirizzo di rapporto**; nessun record CAA |
| Dati strutturati | lettura JSON-LD delle pagine pubblicate | Organization, WebSite, NGO, Service, FAQPage, NewsArticle, VideoObject, BreadcrumbList presenti; **nessun Event, Course, PodcastSeries; dossier primo soccorso senza Article/VideoObject** |

Limiti: non verificabili da qui Search Console, dati reali degli utenti (CrUX), test con lettori di schermo (NVDA, VoiceOver, TalkBack), log del server, piano Aruba (PHP, banda), contabilità dell'associazione. I punteggi automatici non equivalgono a conformità legale né clinica.

### Valori Lighthouse (telefono)

| Pagina | Velocità | Accessib. | LCP | Peso |
|---|---:|---:|---:|---:|
| `/` | 95 | 100 | 2,9 s | 487 KB |
| `/richiedi-trasporto/` | 99 | 97 | 1,8 s | 464 KB |
| `/diventa-volontario/` | 99 | 100 | 1,8 s | 959 KB |
| `/news/` | 91 | 100 | 3,3 s | 451 KB |
| `/dossier/primo-soccorso/` | **72** | 96 | **9,1 s** | **2,3 MB** |
| `/sostienici/` | 93 | 100 | 3,1 s | 405 KB |
| `/contatti/` | 99 | 100 | 1,3 s | 253 KB |

CLS 0 ovunque; TBT 10–90 ms.

---

## 2. Correzioni al documento verificato

- **«Lighthouse non eseguito»:** ora è eseguito (tabella sopra).
- **«Dichiarazione WCAG 2.1 AA» (C05):** corretto. La pagina dice «ispirandoci alle linee guida WCAG 2.1, livello AA», è volontaria e **non riporta esiti misurati né criteri non soddisfatti**.
- **«Conteggi 23/33 non uniformi» (C08):** non è un errore. In italiano tutte le pagine dicono 33. La pagina inglese dice 23 **per scelta** (`CLAUDE.md`: «la pagina inglese ne ha 23, senza la serie 3»). Resta da allinearla quando si tradurrà la serie 3.
- **«Vecchio dominio nei risultati» (C10):** il vecchio dominio risponde già con 301, ma tutto verso la home e in `http`. La mappa pagina per pagina è pronta in `docs/migrazione-vecchio-dominio.md` §1 e non è stata applicata sull'hosting del vecchio dominio.
- **«Corsi su contatto e numero minimo» (C03):** confermato. `/servizi/formazione/` non ha date: per iscriversi si chiama il 328 8105399 o lo 06 933 3717.
- **«Adesione volontari tramite contatti/modulistica» (C04):** superato in parte. Esiste già un **percorso guidato** a domande (`static/js/assistente-volontari.js` e `-dati.js`) che prepara il messaggio per WhatsApp o email senza inviare dati al sito.
- **«Funzioni di accessibilità dichiarate» (§12):** sono tutte presenti nel codice. Pannello ♿ (`assets/js/accessibilita.js`), lettura ad alta voce e Braille (`assets/js/lettura.js`, `partials/lettura-accessibile.html`), italiano semplice su ogni pagina, carattere ad alta leggibilità, contrasto, riduzione delle animazioni.
- **«Validazione clinica» (C12):** la revisione c'è ed è tracciata (registro `data/dati_da_verificare.yaml`, campo `verifica_sanitaria`, controllo automatico «Revisione sanitaria in attesa»). Però **dal 1/11/2026 la fa l'assistente sulle fonti ufficiali, non un istruttore o medico in carne e ossa** (vedi §4, punto N1).

---

## 3. Verifica punto per punto

Legenda stato: **P** presente · **PP** presente in parte · **M** mancante · **NV** non verificabile da qui · **NA** non applicabile.
Priorità: **P0** rischio grave o servizio essenziale non funzionante · **P1** importante · **P2** utile · **P3** innovazione non urgente.
Costo: **0** = nessun costo esterno (solo lavoro) · **€** = costo ricorrente o una tantum da approvare.

### 3.1 Patrimonio esistente (§2 del documento)

| Voce | Stato | Evidenza |
|---|---|---|
| Presentazione, storia, confratelli | P | `content/chi-siamo.md`, `storia-e-tradizione.md`, `i-confratelli.md` |
| Richiesta trasporto | P | `/richiedi-trasporto/`, `assets/js/prenota.js` (email o WhatsApp precompilati) |
| Servizi sanitari e sociali, Centro di Ascolto, Banco Alimentare | P | `content/servizi/*`, `trasporto-*.md`, `dimissioni-ospedaliere.md` |
| Servizio Civile | P | `content/servizio-civile.md` con i bandi |
| Dossier storici e spirituali | P | 29 dossier in `content/dossier/`, sezione Spiritualità, Liturgia del giorno automatica |
| Guida ai diritti | P | `content/dossier/guida-ai-diritti.md` |
| Bambini e scuole, quiz | P | `/bambini-e-scuole/` (quiz nel front matter), `/scuole/` in 4 fasce (infanzia, primaria, medie, superiori), 56 file (44 PDF, 12 PPTX), `/lim/`, modalità aula |
| Kit per le emergenze | P | 13 kit, 142 schede A4 in `static/kit/`, con prova di stampa automatica |
| Video | P | 55 MP4 con 55 sottotitoli `.vtt`; `/video-corsi/` (5 video 3D) |
| Primo soccorso | P | 33 schede in `content/dossier/primo-soccorso.md` |
| Podcast | P | 10 puntate con trascrizione completa (`layouts/podcast/single.html`), feed `/podcast/index.xml` |
| Multilingua | PP | inglese su 33 pagine; spagnolo e rumeno su una pagina ciascuno; news e Liturgia solo in italiano |
| Glossario, Trasparenza, Impatto, mappa del sito, RSS | P | pagine omonime |

### 3.2 Criticità C01–C12 (§3)

| ID | Stato | Evidenza | Criticità | Intervento proposto | P | Fattibilità / costo | Dipendenze | Criterio di verifica |
|---|---|---|---|---|---|---|---|---|
| C01 Impatto | PP | `/impatto/`: solo 2025 Banco Alimentare e SCU; la pagina stessa dice «stiamo raccogliendo trasporti, ore donate, volontari» | Mancano i numeri del servizio principale (trasporti, eventi, ore) | File `data/impatto.yaml` per anno, con definizione e fonte di ogni numero; pagina e home leggono da lì; CSV scaricabile | P1 | Alta / 0 | **Numeri dall'associazione** | Ogni numero ha anno, definizione e fonte; home e `/impatto/` coincidono (controllo automatico) |
| C02 Richiesta trasporto | PP | `prenota.js` apre email o WhatsApp della persona | Nessuna ricevuta per chi invia; l'invio dipende dall'app di posta o da WhatsApp di chi scrive | Fase 1 **già presente** in `prenota.js`: pulsante «📋 Copia il testo», riquadro con il testo da copiare a mano se gli appunti non funzionano, riga di stato letta dagli screen reader, invio anche via WhatsApp. Fase 2 (facoltativa): invio dal server con PHP su Aruba, minimizzando i dati sanitari | P1 | Fase 1 alta / 0. Fase 2 media / 0 se il piano Aruba ha PHP | Fase 2: decisione privacy (art. 9 GDPR), informativa, verifica del piano Aruba | Prova da browser senza posta configurata: la richiesta si può inviare o copiare; nessun dato sanitario in log |
| C03 Corsi | M | `/servizi/formazione/` senza date | Chi cerca un corso non sa quando ci sarà | `data/corsi.yaml` (data, sede amministrativa, posti, costo), elenco in pagina, dati Event/Course, file .ics, preiscrizione con messaggio precompilato al 328 | P1 | Alta / 0 | Date dei corsi dall'associazione | Un corso in calendario compare in pagina, nel test di Google per i risultati avanzati e nel calendario del telefono |
| C04 Volontari | PP | assistente guidato già presente | Nessuna conferma di ricezione; nessuna data di incontro | Aggiungere al percorso le date degli incontri informativi (da `data/corsi.yaml`) e le schede «che cosa si fa» per ogni attività | P2 | Alta / 0 | Date degli incontri | Il percorso finisce con un appuntamento concreto |
| C05 WCAG | PP | dichiarazione 2.1 «ispirata»; axe: 4 pagine con contrasti insufficienti | Dichiarazione senza esiti e senza data | Correggere i contrasti (§4 N3), test con lettori di schermo, dichiarazione su WCAG 2.2 AA con data, metodo ed elenco dei criteri non soddisfatti | P1 | Alta / 0 | Test manuali (in parte possibili con NVDA in macchina virtuale) | axe 0 violazioni su tutte le pagine-tipo; Lighthouse accessibilità 100; dichiarazione datata |
| C06 Rendicontazione | PP | `/trasparenza/`: contributi pubblici solo 2018 e 2022; 5×1000 fino al contributo incassato nel 2024, etichette incoerenti («2022-2021»); rendiconti annuali non pubblicati | Possibile obbligo non rispettato (L. 124/2017 art. 1 c. 125: entro il 30 giugno, se ≥ 10.000 €, sanzione 1% con minimo 2.000 €) | Archivio per anno: contributi pubblici (anche «nessun contributo sopra soglia»), 5×1000 con etichette uniformi, rendiconto annuale; se entrate > 100.000 € anche compensi (art. 14 c. 2 CTS, anche in forma anonima) | **P0/P1** | Alta / 0 | **Documenti dall'associazione**; verifica del commercialista | Una riga per ogni anno dal 2018; nessuna etichetta incoerente; voce nel registro dati con scadenza 30 giugno |
| C07 Organizzazione | PP | ricerca interna su `/index.json` (`assets/js/ricerca.js`), canali news, mappa del sito, «Da dove comincio?» in home | Molti contenuti (115 news, 29 dossier, 142 schede, 55 video) poco collegati fra loro per argomento | Pagine-argomento (es. «Anziani», «Bambini», «Disabilità», «Emergenze») che raccolgono dossier, schede, video, kit, podcast; ricerca estesa alle schede dei kit | P2 | Alta / 0 | — | Da ogni argomento si raggiungono tutti i materiali in ≤ 2 clic |
| C08 Conteggi 23/33 | NA | scelta documentata | — | Quando si traduce la serie 3, portare l'inglese a 33 | P3 | Alta / 0 | Traduzione | Numero uguale nelle due lingue |
| C09 Menu e recapiti | P | dati da `site.Params`; controlli bloccanti su telefoni e sedi (`prova_forme.py`, `prova_sede_legale.py`) | — | Aggiungere al controllo il confronto menu italiano/inglese (voci senza traduzione) | P3 | Alta / 0 | — | Il controllo elenca le voci senza controparte |
| C10 Vecchio dominio | PP | 301 tutto verso la home, in `http` | Si perde il valore delle vecchie pagine; due salti | Applicare la mappa di `docs/migrazione-vecchio-dominio.md` sull'hosting del vecchio dominio, direttamente verso `https://www.` | P1 | Media / 0 | **Accesso al pannello del vecchio dominio** | Ogni URL della mappa → 301 diretto alla pagina giusta in https |
| C11 Donazioni | PP | IBAN con QR e 5×1000 (`layouts/_default/sostienici.html`); nessuna donazione online; nessuna parola su detrazioni, lasciti, donazioni in memoria, aziende | Chi vuole donare dal telefono non può; non sa del beneficio fiscale | Fase 1 (0 €): detrazioni spiegate (art. 83 CTS, da confermare col commercialista), ricevuta su richiesta, lasciti, in memoria, bomboniere, aziende, lista dei materiali che servono. Fase 2: un canale online (Satispay, PayPal o Stripe) | P1 | Alta / Fase 1: 0; Fase 2: € commissioni | Scelta del canale e conto; testo fiscale validato | Donazione di prova completata; ricevuta generata; pagina con detrazioni rivista dal commercialista |
| C12 Corpus sanitario | PP | registro con 168 voci (41 sanitarie), **9 scadute**; revisione fatta dall'assistente | Manca una firma umana qualificata; voci scadute | Ricontrollare le 9 voci; nominare un revisore umano (istruttore IRC o medico della Confraternita) che firma ogni scheda; mostrare «rivisto da … il …» | **P0** | Alta / 0 | **Nome del revisore** | 0 voci scadute; ogni scheda sanitaria con revisore e data visibili |

### 3.3 Grandi progetti (§4)

| Progetto | Stato | Che cosa c'è già | Intervento | P | Fattibilità / costo | Dipendenze | Verifica |
|---|---|---|---|---|---|---|---|
| 4A Academy | PP | dossier, 55 video, slide, LIM, kit, quiz bambini, scuole in 4 fasce | **Non rifare i contenuti:** catalogo unico (`data/catalogo.yaml`) che collega ciò che esiste in percorsi per pubblico (genitori, nonni, insegnanti, allenatori…), quiz di ripasso, progressi salvati nel browser, attestato di completamento con la scritta «non è un'abilitazione» | P2 | Alta / 0 | Revisore sanitario per i quiz | Ogni percorso usa solo materiali già revisionati; nessun dato inviato al server |
| 4B Simulatore primo soccorso | M | — | Partire da 10 scenari (non 50), costruiti sulle schede esistenti, con scelte e spiegazioni; scritta fissa «esercitazione, in emergenza chiama il 112» | P2 | Media / 0 | Revisione umana di ogni scenario (C12) | Ogni scenario ha scheda di verità con fonte e revisione |
| 4C Museo 3D del soccorso | M | video 3D (`/video-corsi/`) | Prima 3–5 oggetti (DAE, barella, zaino), modelli GLB leggeri caricati su richiesta, alternativa testuale | P3 | Media / 0 se i modelli sono fatti in casa (Blender) o con licenza libera | Foto e misure dei mezzi veri | Pagina leggera sotto 500 KB prima del clic; descrizione testuale per ogni oggetto |
| 4D PWA «in tasca» | M | nessun manifest né service worker | Manifest + service worker che salva in locale numeri utili, schede di primo soccorso e kit, con data dell'ultimo aggiornamento visibile | P2 | Alta / 0 | Aggiornare la CSP (`worker-src`) | Installabile da Chrome e Safari; offline mostra le schede con la data |
| 4E Atlante della solidarietà | PP | `/numeri-utili/` (emergenze, Misericordia, salute sul territorio) | Elenco accessibile per comune con fonte e data; mappa solo come aggiunta. Mai posizioni DAE senza una fonte ufficiale | P2 | Media / 0 (OpenStreetMap con le sue regole d'uso; la CSP va adattata) | Fonti ufficiali (ASL Roma 6, Comuni, eventuale registro DAE regionale) | Ogni scheda con fonte, data e «segnala un errore» |
| 4F Museo delle Misericordie | PP | dossier storia, papi, cimiteri, divise, francobolli, tesori, nei libri e nell'arte, cugine nel mondo | Linea del tempo che collega i dossier esistenti; archivio fotografico con licenze | P3 | Alta / 0 | Foto d'archivio con diritti | Ogni immagine con fonte e licenza |

### 3.4 Strumenti interattivi T01–T25 (§5)

| ID | Strumento | Stato | Evidenza / nota | P |
|---|---|---|---|---|
| T01 | Simulatore chiamata 112 | PP | testi su 112 in `/bambini-e-scuole/`, dossier `chiamare-il-112`, podcast | P2 |
| T02 | Metronomo RCP | M | — (100–120 compressioni/min, fonte IRC 2025) | P2 |
| T03 | Simulatore DAE | M | video DAE nel dossier | P3 |
| T04 | Checklist kit primo soccorso | PP | schede nei kit | P3 |
| T05 | Preparazione familiare | PP | 13 kit per le emergenze | P3 |
| T06 | Orientamento servizi sociosanitari | PP | guida ai diritti, numeri utili | P2 |
| T07 | Diritti disabilità | PP | guida ai diritti, kit disabilità adulti | P2 |
| T08 | Generatore schede stampabili | PP | 142 schede pronte da stampare | NA (non serve un generatore) |
| T09–T10 | Sicurezza in casa anziani/bambini | PP | kit anziani, kit bambini, «se un anziano cade» (news 15/12) | P3 |
| T11 | Assistente caregiver | PP | kit caregiver familiari | P3 |
| T12 | Preparazione al trasporto | PP | `/richiedi-trasporto/` § «Cosa ci serve sapere» | P2 (checklist stampabile) |
| T13 | Documenti per visite e ricoveri | PP | dimissioni ospedaliere | P3 |
| T14 | Calendario giornate della salute | PP | `.github/social/giornate/` per i social, non sul sito | P3 |
| T15 | Quiz fake news sanitarie | M | — | P3 |
| T16 | Cartellonistica | NA | i modelli nazionali sono per uso interno | — |
| T17 | Promemoria cassetta | M | — | P3 |
| T18 | Checklist organizzatori eventi | PP | `/assistenza-eventi/` | P2 |
| T19 | Tessera contatti emergenza | M | — (solo sul dispositivo, nessun invio) | P3 |
| T20 | Orientamento volontariato | **P** | assistente volontari | — |
| T21 | Catena della sopravvivenza | PP | dossier rianimazione | P3 |
| T22 | Barriere linguistiche | PP | kit italiano L2, pagine spagnola e rumena, ARASAAC in 7 schede | P2 |
| T23 | Viaggi e vacanze | PP | dossier prevenzione stagionale | P3 |
| T24 | Ripassi personali | M | rientra in 4A | P3 |
| T25 | Prevenzione cadute | PP | kit anziani, news del 15/12 | P3 |

Regola comune: niente diagnosi, dosaggi, triage. Calcoli solo nel browser. Ogni strumento sanitario passa dalla revisione umana. Costo 0 per tutti (JavaScript statico). Verifica: funziona senza rete esterna, da tastiera, con il lettore di schermo, e la prova automatica lo carica senza errori JS.

### 3.5 Bambini e scuole (§6)

**Stato:** P. Le quattro fasce proposte esistono già (`/scuole/infanzia|primaria|medie|superiori/`), con guida per il docente, riferimenti curricolari e materiali. In più ci sono `/bambini-e-scuole/` con il quiz, `/lim/`, la modalità aula e 142 schede di kit.
**Critica alle cifre proposte (150 schede, 100 disegni…):** sono obiettivi di quantità, non di qualità. Prima si fa il catalogo per fascia, poi si colmano solo i vuoti veri. **P3**, costo 0.
**Verifica:** catalogo con conteggio per fascia e tipo, generato dai file e non scritto a mano. Ogni materiale nuovo passa da `mis-didattica-reviewer` e `controlla_fogli_kit.py`.

### 3.6 Videoteca e podcast (§7)

**Stato:** P per la qualità di base: sottotitoli su tutti i 55 video, trascrizioni del podcast, crediti della musica (`data/musica_video.json`), schede di verità e revisione video (regole 10 e 11 di `qualita.md`).
**Manca (PP):** una **videoteca unica** filtrabile per argomento (oggi i video sono sparsi fra dossier, `/video-corsi/`, news e servizi) e i dati `VideoObject` sulle 33 schede del dossier. P2, costo 0.
**Verifica:** ogni video compare una sola volta nell'elenco, con sottotitoli, data di revisione e pagina d'origine.

### 3.7 Reclutamento (§8)

**Stato:** PP. Ci sono il percorso guidato, la campagna «Esci dal post. Entra nella squadra» con i video, l'invito WhatsApp e la pagina Servizio Civile. Mancano le **testimonianze vere** (zero sul sito), l'**open day** (nessuna occorrenza) e le date degli incontri.
**Intervento:** 4–6 testimonianze con consenso scritto (modello nazionale «testimonianza»), un open day in calendario (C03). P1, costo 0.
**Dipendenze:** persone disponibili e liberatorie.
**Verifica:** consensi archiviati; testimonianze con nome, ruolo e foto autorizzata.

### 3.8 Portale confratelli (§9)

**Stato:** M, e **non va fatto sul sito statico**: turni, disponibilità e scadenze sono dati personali e operativi. Prima si verifica se la Confederazione o l'associazione hanno già un gestionale. Se serve qualcosa di nuovo: piattaforma separata, con accesso forte e copie di sicurezza.
P3, fattibilità bassa con l'infrastruttura attuale, costo € probabile.
**Dipendenze:** decisione del Magistrato, referente privacy.

### 3.9 Open Data e trasparenza (§10)

**Stato:** PP. I quattro valori del 2025 citati nel documento **coincidono** con `/impatto/` e `/trasparenza/` (96 persone, 2,61 t, 239 pacchi, 3 giovani SCU).
**Intervento:** stesso file di C01, esportato in CSV/JSON con una pagina di metodo. Solo numeri aggregati; sotto 5 casi si scrive «meno di 5».
P2, costo 0. Dipende dai numeri dell'associazione.

### 3.10 Accessibilità (§12)

**Stato:** PP. Tutto il pannello dichiarato esiste.
**Difetti misurati oggi (axe):**
- `/richiedi-trasporto/`: pulsante `.btn-outline-secondary`.
- `/dossier/primo-soccorso/`: 25 numeri `.ps-num`, decorativi ma sotto contrasto.
- `/kit/`: link «caregiver familiari».
- `/liturgia-del-giorno/`: riga dei crediti `.lit-credit` (3 elementi).

**Manca:** test con lettori di schermo, PDF verificati come accessibili (44 PDF delle scuole + documenti), contenuti in LIS (costo €, richiede interpreti).
P1 per contrasti e dichiarazione (costo 0); P3 per LIS (€).

### 3.11 Audit tecnico (§13)

| Voce | Stato | Evidenza | Intervento | P |
|---|---|---|---|---|
| LCP ≤ 2,5 s | PP | 1,3–3,3 s; **dossier primo soccorso 9,1 s** perché il sottotitolo in cima ha l'animazione con sfocatura | Niente animazione sul primo blocco visibile; copertine `/img/video/*.jpg` in WebP (circa −770 KB); immagine della news in evidenza con `srcset` | **P1** |
| INP / CLS | P | CLS 0; TBT ≤ 90 ms | — | — |
| CSS/JS | PP | circa 43 KB di CSS e 45 KB di JS inutilizzati per pagina | Separare `animazioni.js` dove non serve | P3 |
| Cache | PP | immagini con cache di un mese | Accettabile; un anno solo per i file con impronta | P3 |
| Disponibilità ≥ 99,9% | PP | controllo orario `sito-raggiungibile.yml`; **5% di richieste fallite** nel test | Misurare per un mese con il workflow orario (registro dei tempi di risposta); se gli errori restano, chiedere ad Aruba o valutare una CDN gratuita davanti al sito | P1 |
| 404 utile | P | `layouts/404.html` | — | — |
| HTTPS, HSTS | P | certificato fino al 28/01/2027, HSTS 180 giorni | Alla prossima occasione `includeSubDomains` | P3 |
| CSP | PP | solo `Report-Only` | Dopo due settimane senza violazioni, passarla in modalità bloccante | P2 |
| SPF/DKIM/DMARC | PP | SPF ok; DMARC `p=none` senza `rua`; DKIM non verificabile da qui | Aggiungere `rua`, poi `p=quarantine` dopo un mese di rapporti puliti | P2 |
| CAA | M | nessun record | Record CAA per l'autorità del certificato | P3 |
| Dipendenze | P | nessun CMS; librerie vendorizzate (Bootstrap) | Controllo annuale delle versioni | P3 |
| 2FA, privilegi GitHub, backup | NV | non leggibili da qui | Verifica dell'account; il repository stesso è la copia di sicurezza del sito | P2 |
| Privacy | P | nessun cookie, nessun tracciamento, caratteri locali | — | — |
| Schema.org | PP | mancano Event, Course, PodcastSeries/Episode, Article e VideoObject nel dossier primo soccorso | Aggiungerli dove pertinenti | P2 |
| Sitemap, robots, hreflang, canonical | P | sitemap con `xhtml`, robots corretto, `partials/controparte.html` | — | — |
| Search Console / Bing | NV | da fare fuori dal repository (`CLAUDE.md` § SEO) | Verificare l'invio della sitemap | P1 (Alessandro) |
| SEO locale | PP | pagine per servizio (ambulanza privata Castelli Romani, trasporto disabili) | Scheda Google Business con orari; pagine per comune solo con contenuto vero | P2 |
| Orari di apertura | **M** | nessuna occorrenza in Contatti né in `openingHours` | Orari della sede, del Centro di Ascolto e del Banco in pagina e nei dati strutturati | **P1** |

### 3.12 Assistente «Chiedi alla Misericordia» (§14)

**Stato:** PP. Esistono la ricerca interna e l'assistente a regole per i volontari.
**Intervento:** estendere l'assistente a regole (trasporti, corsi, 5×1000, Centro di Ascolto) con risposte fisse e link. **Nessuna AI esterna:** costi, privacy e rischio di risposte sanitarie improvvisate.
P3, costo 0.

### 3.13 Comunicazione e social (§15)

**Stato:** P, molto oltre il documento. La pipeline automatica esiste già:
- news → Facebook e Instagram (`pubblica_social.py`);
- Parola della domenica;
- giornate e ricorrenze;
- podcast;
- «Lo sapevi che»;
- rubrica di primo soccorso;
- controllo editoriale nei 3 giorni prima dell'uscita.

**Manca:** **newsletter** (o canale WhatsApp) e il riassunto mensile «Il nostro impatto».
P2. Costo: 0 con un canale WhatsApp; € o limiti gratuiti con un servizio di newsletter. Dipende dalla scelta del canale e dalla base giuridica per gli indirizzi.

### 3.14 Raccolta fondi (§16)

Vedi C11. Si aggiungono:
- progetti finanziabili con un obiettivo vero (es. ambulanza);
- un contatore **solo con dati reali**;
- la rendicontazione di ogni campagna.

P1/P2.

### 3.15 Benchmark (§17)

**Stato:** PP. `docs/benchmark-misericordie.md` (giugno 2026) copre solo le Misericordie italiane.
**Intervento:** ripeterlo con CRI, British Red Cross, St John Ambulance e IFRC su criteri omogenei: utilità, accuratezza, accessibilità, prestazioni, servizio, manutenzione.
P3, costo 0.

---

## 4. Problemi che l'altro audit non ha visto

| N | Problema | Evidenza | P |
|---|---|---|---|
| N1 | **Revisione sanitaria senza firma umana.** `CLAUDE.md` chiede contenuti «rivisti da un istruttore», ma dal 1/11/2026 la revisione la fa l'assistente | `content/dossier/primo-soccorso.md` riga 10; `CLAUDE.md` § Rubrica | **P0** |
| N2 | **9 voci del registro dati scadute**, quasi tutte sanitarie (RCP pediatrica, ustioni, convulsioni, laccio, infarto e aspirina, adrenalina nasale…) | issue «Stato del sito» #154 | **P0** |
| N3 | Contrasti insufficienti su 4 pagine | axe, §3.10 | P1 |
| N4 | LCP di 9,1 s nel dossier più importante, causato da un'animazione | Lighthouse | P1 |
| N5 | Errori intermittenti del server Aruba (5% nel test, 502 su un carattere) | 120 richieste | P1 |
| N6 | Orari di apertura assenti ovunque | ricerca nei sorgenti | P1 |
| N7 | Vecchio dominio: 301 tutto verso la home e in `http` | curl | P1 |
| N8 | Trasparenza: anni mancanti ed etichette 5×1000 incoerenti | `content/trasparenza.md` righe 38–47 | P0/P1 |
| N9 | DMARC senza rapporti; CSP non bloccante; nessun CAA | DNS e intestazioni | P2 |
| N10 | Due news in uscita ancora «da controllare» (asma 8/12, Papi 9/12) | issue #154 | P1 (scadenza a giorni) |
| N11 | Dossier primo soccorso senza dati strutturati Article e VideoObject; podcast senza PodcastSeries | JSON-LD pubblicato | P2 |
| N12 | Nessuna testimonianza sul sito | ricerca nei sorgenti | P1 |

---

## 5. Piano operativo per fasi

Ogni fase si chiude con build, controlli del repository, axe e Lighthouse prima/dopo, prova sul sito pubblicato, una PR per argomento e squash merge (regole del repository). Nessun contenuto, immagine, video o allegato viene tolto.

### Fase 0 — Subito (entro una settimana) · P0

1. Ricontrollare sulle fonti le **9 voci scadute** del registro e aggiornare le schede (N2).
2. Controllo editoriale delle due news del 8/12 e 9/12 (N10).
3. **Decisione:** nome del revisore sanitario umano; da lì «rivisto da … il …» su ogni scheda sanitaria (N1, C12).
4. **Trasparenza:** raccogliere i documenti mancanti e sistemare le etichette 5×1000 (C06, N8).

### Fase 1 — Consolidamento (dicembre–gennaio) · P1, costo 0

1. Correggere i contrasti sulle 4 pagine (N3).
2. Dossier primo soccorso: togliere l'animazione dal primo blocco, copertine in WebP, `srcset` sulle news (N4). **Obiettivo: LCP ≤ 2,5 s su tutte le pagine-tipo.**
3. Orari di apertura in Contatti, nei dati strutturati e nella scheda Google (N6).
4. Dichiarazione di accessibilità WCAG 2.2 AA con data, metodo ed esiti (C05).
5. ~~Richiesta trasporto: «copia il testo» e messaggio d'aiuto quando l'email non si apre (C02 fase 1).~~ Già presente nel sito (vedi C02).
6. Calendario dei corsi e degli open day con Event/Course e `.ics` (C03).
7. Pagina Sostienici: detrazioni, ricevute, lasciti, in memoria, aziende, materiali che servono (C11 fase 1).
8. Vecchio dominio: mappa 301 pagina per pagina (C10).
9. Testimonianze con consenso (N12).
10. Misura per un mese degli errori del server e decisione su Aruba o CDN (N5).

### Fase 2 — Servizi e organizzazione (febbraio–aprile) · P2

1. Dati di impatto per anno con CSV e metodo (C01, §10).
2. Pagine-argomento e videoteca unica (C07, §7).
3. Dati strutturati mancanti (N11).
4. PWA con le schede offline (4D).
5. Strumenti T02, T06, T12, T18, T22.
6. DMARC con rapporti, poi CSP bloccante (N9).
7. Donazione online, se approvata (C11 fase 2, €).
8. Newsletter o canale WhatsApp (§15).

### Fase 3 — Academy e simulazioni (maggio–settembre) · P2/P3

Catalogo unico e percorsi per pubblico (4A), 10 scenari del simulatore (4B), Atlante dei servizi con fonti (4E). Tutto con revisione sanitaria umana.

### Fase 4 — Innovazione e cultura (dall'autunno 2027) · P3

Museo 3D (4C), Museo delle Misericordie (4F), assistente a regole (§14), benchmark internazionale (§17), serie 3 in inglese (C08), LIS per i contenuti essenziali (€), portale confratelli solo dopo la decisione del Magistrato (§9).

---

## 6. Che cosa vuol dire «10/10» per ogni area

| Area | Oggi (stima motivata) | 10/10 quando… |
|---|---:|---|
| Identità e contenuti istituzionali | 9,5 | orari, testimonianze, organi sociali aggiornati con data |
| Formazione e divulgazione | 9,5 | calendario corsi + percorsi + revisore umano su ogni scheda |
| Storia e spiritualità | 9,5 | linea del tempo che collega i dossier |
| Servizi al cittadino | 8,5 | orari, trasporto con invio sicuro o «copia», corsi con date |
| Reclutamento | 8,5 | testimonianze, open day, percorso che finisce con un appuntamento |
| Organizzazione dei contenuti | 8,5 | pagine-argomento, videoteca, ricerca estesa ai kit |
| SEO | 9 | dati strutturati completi, vecchio dominio mappato, Search Console senza errori |
| Multilinguismo | 8,5 | serie 3 in inglese; pagine-chiave (trasporto, contatti) anche in spagnolo e rumeno |
| Trasparenza | 7,5 | ogni anno dal 2018 documentato; rendiconti; impatto con metodo |
| Innovazione | 8,5 | PWA, simulatore, strumenti T con revisione |
| Raccolta fondi | 6,5 | detrazioni spiegate, canale online, progetti con rendiconto |
| Accessibilità effettiva | 9 | axe 0 su tutte le pagine-tipo, test con lettori di schermo, dichiarazione 2.2 datata |
| Sicurezza | 8 | CSP bloccante, DMARC applicato, CAA, 2FA verificata |
| Prestazioni | 8,5 | LCP ≤ 2,5 s ovunque; errori del server < 0,1% su un mese |
| Affidabilità sanitaria | 7 | 0 voci scadute, revisore umano nominato e visibile |

Le stime sono qualitative; i criteri a destra sono misurabili e diventano le prove di accettazione di ogni PR.

---

## 7. Decisioni che spettano ad Alessandro o all'associazione

1. **Revisore sanitario umano** (nome, qualifica). Blocca P0.
2. **Documenti di trasparenza** mancanti (contributi pubblici per anno, 5×1000 incassato nel 2025, rendiconti) e conferma del commercialista sugli obblighi. Blocca P0/P1.
3. **Orari** di sede, Centro di Ascolto e Banco Alimentare. Blocca P1.
4. **Date** dei corsi e degli open day.
5. **Accesso al pannello** del vecchio dominio `misericordiadiariccia.it`.
6. **Canale di donazione online** (e conto collegato): comporta commissioni.
7. **Invio della richiesta di trasporto dal server**: decisione privacy sui dati sanitari.
8. **Newsletter:** canale e consenso.
9. **Portale confratelli:** se esiste già un gestionale.

10. **PDF del rendiconto 5×1000 del 2024** (`rendicontazione-5x1000-2024.pdf`): contiene il codice fiscale personale della rappresentante legale e l'indirizzo della sede legale (che la regola delle sedi tiene fuori dal sito). Il file non è stato toccato: decidere se sostituirlo con una copia oscurata.
11. **Lasciti, donazioni in memoria, ricevute per chi dona:** servono le scelte dell'associazione (chi rilascia la ricevuta, come si accettano i lasciti) prima di scriverne.

Tutto il resto della Fase 1 non dipendeva da decisioni: è stato fatto il 6/12/2026 (§ 8).

### Fonti normative consultate
- L. 124/2017, art. 1 c. 125 (come modificato dal DL 34/2019): soglia di 10.000 €, scadenza 30 giugno, sanzione 1% con minimo 2.000 €. [ecnews](https://www.ecnews.it/fiscale/in-pratica/guida-agli-adempimenti/aiuti-e-contributi-pubblici-obbligo-di-pubblicazione-entro-il-30-giugno/), [fiscoetasse](https://www.fiscoetasse.com/rassegna-stampa/30792-contributi-pubblici-enti-del-terzo-settore-e-obblighi-informativi-entro-il-30-giugno.html)
- D.Lgs. 117/2017, art. 14 c. 2: compensi da pubblicare se le entrate superano 100.000 €, anche in forma anonima. [Brocardi](https://www.brocardi.it/codice-terzo-settore/titolo-ii/art14.html), [ecnews](https://www.ecnews.it/fiscale/fisco-e-patrimonio/enti-non-commerciali/ets-obbligo-di-pubblicazione-dei-compensi-sul-sito-internet-anche-in-forma-anonima/)
- D.Lgs. 117/2017, art. 83 (detrazioni per le erogazioni alle ODV): testo da confermare su Normattiva e con il commercialista prima di pubblicarlo.

---

## 8. Stato degli interventi (aggiornato al 6/12/2026)

Fatti, con una PR per argomento, controlli verdi, squash merge e verifica sul sito pubblicato:

| PR | Che cosa | Esito misurato sul sito pubblicato |
|---|---|---|
| #416 | Registro: 9 voci sanitarie scadute ricontrollate sulle fonti (nessuna cambiata); controllo editoriale delle news dell'8 e del 9/12; due citazioni dei Papi corrette («premurosa concretezza» è di Giovanni Paolo II; «celebri “Misericordie”» di Paolo VI), bloccate da `FORME_SBAGLIATE` | Voci scadute: 0 |
| #417 | Contrasti AA (numeri delle schede, crediti della liturgia, pulsanti secondari), link del piè di pagina con area di 24 px, sottotitolo del dossier senza animazione, copertine dei video in WebP caricate solo vicino allo schermo | Dossier primo soccorso: Lighthouse prestazioni da 72 a 95, LCP da 9,1 s a 2,7 s, peso da 2,3 MB a 408 KB; accessibilità 100 |
| #418 | Focus da tastiera mai sotto la barra fissa (WCAG 2.4.11); dichiarazione di accessibilità IT/EN a WCAG 2.2 AA con data, metodo, correzioni e limiti («parzialmente conforme») | Prova Shift+Tab: elementi nascosti da 7 su 60 a 0 su 60 |
| #419 | Dati strutturati: Article con 18 VideoObject nel dossier; PodcastSeries e PodcastEpisode | Validatore Schema.org: 0 errori, 0 avvisi |
| #420 | Sostienici: detrazione 35% / deduzione 10% per le donazioni a un'ODV (art. 83 D.Lgs. 117/2017, Normattiva) | Online in IT ed EN; voce nel registro dei dati |
| #421 | Trasparenza: importo percepito accanto a ogni rendiconto del 5×1000 (anni lasciati come nei documenti) | Online |
| #422 | /news/: copie WebP a 480 e 680 px per l'immagine in evidenza | 60 KB sul telefono, 105 KB sul computer invece di 189 KB |

Restano in attesa delle decisioni del § 7: revisore sanitario umano, documenti di trasparenza, orari, date dei corsi, vecchio dominio, donazione online, invio della richiesta di trasporto dal server, newsletter, portale confratelli, PDF del 5×1000 2024, lasciti e ricevute.

Visti durante i lavori:
- 55 PDF su 104 non hanno testo leggibile (slide per la proiezione, locandina, statuto e fondi regionali 2022 scansionati): lo dice la dichiarazione di accessibilità; versioni con testo da valutare quando si rifanno le slide.
- Il 6/12/2026 un deploy è fallito per un errore FTP di Aruba («425 Rejected data connection»); rieseguito, è passato. Rientra nella misura degli errori del server (N5).

