# Pubblicazione automatica delle news sui social

Ogni **nuova news** pubblicata sul sito viene condivisa in automatico su:

- **Facebook** — pagina [MiseAriccia](https://www.facebook.com/MiseAriccia): post con testo e link all'articolo (l'anteprima usa titolo e immagine della news);
- **Instagram** — [@confraternitamisericordia](https://www.instagram.com/confraternitamisericordia): foto della news con didascalia e hashtag.

## Come funziona

1. Si aggiunge una news in `content/news/` e la si carica su `main`.
2. Il workflow *Pubblica su Aruba* compila e pubblica il sito.
3. Subito dopo, `scripts/pubblica_social.py` legge l'elenco delle news
   (`/news/index.json`, generato da Hugo) e pubblica quelle che non risultano
   nel registro `.github/social/pubblicati.json`.
4. Il registro viene aggiornato e salvato nel repository dal bot (commit
   "Social: registro post pubblicati").

Anche il rebuild notturno controlla le news: una news con **data futura**
esce sul sito e sui social il giorno della sua data.

### Regole di sicurezza

- Si pubblicano solo news con data **negli ultimi 10 giorni**: le vecchie non
  vengono mai ripescate.
- Al massimo **3 news per esecuzione** (le altre alla successiva).
- Una news non viene mai pubblicata due volte sulla stessa rete.
- Se i social danno errore, **il sito viene pubblicato comunque**; il post si
  ritenta al deploy successivo (o la notte seguente).

## Podcast (dal 21/11/2026)

Oltre alle news, lo script pubblica le puntate del podcast (`content/podcast/`) il giorno scritto in
`social_data:` (ora italiana), solo se la pagina è già online: post con link su Facebook, grafica
`immagine:` su Instagram con testo alternativo. Registro: chiave `podcast/<file>`. `social: false`
esclude una puntata. Procedura in `scripts/podcast-auto/README.md`.

## Opzioni nella singola news (front matter)

```yaml
---
title: "Titolo della news"
date: 2026-10-01
slug: "titolo-della-news"
social: false                    # NON condividere sui social
immagine: "/img/news/foto.jpg"   # immagine per social/anteprima (altrimenti la prima del testo)
social_testo: "Testo personalizzato per il post, al posto del riassunto automatico."
social_alt: "Testo alternativo dell'immagine su Instagram, al posto dell'alt dell'immagine nell'articolo."
data_evento: "2026-09-26"        # giorno dell'evento, se diverso dalla data della news
social_video: "/video/nome.mp4"  # pubblica il VIDEO: Reel su Instagram, video su Facebook
social_video_file: "/video/social-2027/nome.mp4"  # copia dello stesso video da caricare sui social (facoltativo, vedi sotto)
social_video_copertina: 16       # secondo del video da usare come copertina del Reel (facoltativo)
---
```

- **Video**: con `social_video:` (MP4 H.264 verticale 9:16, max 90 s per i Reel,
  in `static/video/`) Instagram e Facebook pubblicano un **Reel**, col testo della
  news e il link all'articolo; su Facebook, dal 18/11/2026, **senza** il post con
  link accanto (con lo stesso testo sembrava un doppione). L'immagine della news resta
  l'anteprima per Google e per chi condivide il link.
- **Video oltre i 90 secondi**: il Reel di Facebook con la Reels API dura da 3 a 90 s.
  Per un video più lungo si aggiunge `social_reel_facebook: false`: su Facebook esce
  solo il post con il link all'articolo (dove c'è il video intero), su Instagram il Reel.
- **Copia del video per i social** (`social_video_file:`, dal 30/12/2026): serve quando il video è già online sul
  sito e la news esce l'anno dopo. Il sito continua a mostrare l'originale (`social_video:`); il Reel usa la copia in
  `static/video/social-AAAA/`, con lo stesso nome, lo stesso audio e l'anno di uscita nella cornice di microtesto. La
  copia non va citata da nessuna pagina: la controlla `scripts/controlli/prova_video_social.py`. Si fa con
  `scripts/video-rubrica/pipeline.py <chiave> --audio-da …` (README, § «Copia per i social con l'anno nuovo»).

- **Post in ritardo**: se il post esce *dopo* la data della news, il testo
  si apre con la data dell'evento (es. «📅 Sabato 26 settembre 2026»), così
  «stamattina», «sabato» o «ieri sera» non sembrano riferiti al giorno del
  post. La data è `data_evento:` se c'è, altrimenti la data della news.

- **Instagram richiede un'immagine JPEG** (`.jpg`): se la news non ha immagini,
  esce solo su Facebook.
- Formato consigliato per Instagram: quadrato (1080×1080) o verticale 4:5 (1080×1350).

## Testo alternativo delle immagini (dal 21/10/2026)

Il testo alternativo descrive l'immagine a chi non la vede: i lettori di
schermo lo leggono al posto della foto. I post automatici lo mandano dove Meta
lo accetta:

| Post | Testo alternativo |
|---|---|
| Instagram, news con immagine | sì (`alt_text` sul contenitore dell'immagine) |
| Instagram, carosello della Parola della domenica | sì, su ogni pagina (`alt_text`) |
| Facebook, album della Parola della domenica | sì, su ogni foto (`alt_text_custom`) |
| Facebook, news (post con link) | no: l'anteprima del link la crea Facebook dalla pagina del sito |
| Reel di Instagram, video di Facebook | no: Meta non lo accetta per i video |

- **News**: si usa `social_alt:` del front matter, se c'è; altrimenti l'alt
  dell'immagine dell'articolo che diventa l'immagine del post (di solito la
  grafica brand, prima immagine della news). Un buon alt scritto nell'articolo
  serve quindi sia al sito sia a Instagram. Se l'immagine pubblicata non ha un
  alt nel testo, il post esce lo stesso, senza testo alternativo, e il log lo
  dice.
- **Parola della domenica**: i testi si ricavano dalla scheda
  (`.github/social/parola/AAAA-MM-GG.json`), senza scrivere nulla a mano.
  Copertina: «La Parola della domenica», giorno liturgico e data, poi titolo,
  autore e anno dell'opera, la lettura che illustra e che cosa raffigura.
  Pagine dei versetti: nome della lettura e riferimento, poi il versetto intero
  tra virgolette; l'ultima rimanda alle letture su
  misericordia-ariccia.it/liturgia-del-giorno.
- **Limite**: 1000 caratteri, il massimo di Instagram; un testo più lungo si
  accorcia a frasi intere. Dal 22/10/2026 si contano in unità UTF-16, come nel
  generatore delle grafiche della Protezione Civile e in `social-pc-genzano`:
  un'emoji o un altro carattere fuori dal piano di base vale 2.
- **Se Meta rifiuta il parametro** del testo alternativo, il post si rifà
  subito una volta senza, e se così esce, per il resto dell'esecuzione il
  parametro non si manda più: un post non salta mai per il testo alternativo.
  Il log lo scrive. Si riprova senza quando il rifiuto nomina il testo
  alternativo, oppure quando è un «(#100) Invalid parameter» che non nomina né
  un altro parametro della stessa richiesta né un'altra causa (immagine,
  indirizzo, luogo, didascalia, programmazione, carosello, tag). Un «(#100)»
  che nomina l'immagine, l'indirizzo o il luogo non riguarda il testo
  alternativo e non si riprova senza (il luogo rifiutato lo gestisce la ripresa
  senza luogo). È una regola prudente nostra, non un comportamento descritto da
  Meta: il [riferimento dei codici di errore della Graph API di Instagram](https://developers.facebook.com/documentation/instagram-platform/instagram-graph-api/reference/error-codes)
  usa il codice 100 per problemi diversi (tipo di contenuto, carosello con meno
  di 2 o più di 10 elementi, tag), ciascuno con un messaggio che lo nomina, e
  nessuno riguarda il testo alternativo. Le prove usano risposte simulate, non
  risposte vere di Meta. Il controllo legge anche titolo e messaggio per
  l'utente, che Meta scrive nella lingua della richiesta
  ([guida «Handling Errors»](https://developers.facebook.com/docs/graph-api/guides/error-handling)),
  e riconosce le parole in inglese e in italiano.
- **In prova** (`DRY_RUN=1` o "Social: solo prova") il log mostra il testo
  alternativo di ogni immagine e da dove viene.

### Come scrivere `social_alt:`

Serve quando l'alt dell'immagine nell'articolo non va bene per il post, per
esempio perché è troppo breve o descrive un'altra cosa.

- Dire che cosa si vede, come a chi ascolta al telefono: chi, che cosa, dove.
  Una o due frasi di solito bastano.
- Riportare le **scritte importanti della grafica** (titolo, data, luogo,
  numeri utili): dentro un'immagine il lettore di schermo non le legge.
- Non cominciare con «Immagine di», «Foto di», «Grafica che mostra»: il lettore
  di schermo dice già che è un'immagine.
- Niente hashtag, emoji, link o inviti a cliccare; frasi intere in italiano
  corretto, al massimo 1000 caratteri.

## Provare senza pubblicare

GitHub → *Actions* → *Pubblica su Aruba (LIVE)* → *Run workflow* → spuntare
**"Social: solo prova"**. Il log dello step *Pubblica le nuove news sui social*
mostra i testi che verrebbero pubblicati.

In locale:

```bash
hugo && python3 scripts/pubblica_social.py   # senza credenziali è sempre una prova
```

## Configurazione iniziale (una volta sola)

Serve un amministratore della pagina Facebook.

1. **Collegare Instagram alla pagina Facebook**: l'account Instagram deve essere
   *professionale* (Business o Creator) e collegato alla pagina MiseAriccia
   (Meta Business Suite → Impostazioni → Account collegati).
2. **Creare un'app Meta** su <https://developers.facebook.com/apps> (tipo
   *Business*), aggiungendo i prodotti *Facebook Login for Business* e
   *Instagram*.
3. **Ottenere un token della pagina senza scadenza** — il modo più semplice è un
   *utente di sistema* in Meta Business Suite:
   Impostazioni business → Utenti → Utenti di sistema → Aggiungi (ruolo Admin) →
   Assegna risorse: la pagina MiseAriccia e l'account Instagram (controllo
   completo) → *Genera token* per l'app creata, con i permessi:
   `pages_show_list`, `pages_read_engagement`, `pages_manage_posts`,
   `instagram_basic`, `instagram_content_publish`, `business_management`.
   Scegliere scadenza **"Mai"**.
4. **Ricavare gli ID** (sostituire `TOKEN`):
   ```bash
   curl "https://graph.facebook.com/v23.0/me/accounts?fields=id,name,access_token,instagram_business_account&access_token=TOKEN"
   ```
   - `id` della pagina MiseAriccia → **META_PAGE_ID**
   - `access_token` della pagina → **META_PAGE_TOKEN**
   - `instagram_business_account.id` → **META_IG_USER_ID**
5. **Inserire i secrets su GitHub**: repository → *Settings* → *Secrets and
   variables* → *Actions* → *New repository secret*: `META_PAGE_ID`,
   `META_PAGE_TOKEN`, `META_IG_USER_ID`.
6. Fare una prova con *"Social: solo prova"* (vedi sopra).

Finché i secrets non ci sono, lo script gira sempre in prova e non pubblica nulla.
Con solo `META_PAGE_ID` + `META_PAGE_TOKEN` pubblica solo su Facebook.

**Il token non va mai scritto nei file del repository**: solo nei secrets GitHub.

## Stato della configurazione (30/09/2026)

- Attiva dal 30/09/2026. Portfolio Meta «Misericordia di Ariccia ODV»
  (ID 1419956906942849), pagina MiseAriccia (ID 623665131108377) collegata a
  Instagram @confraternitamisericordia (ID 17841471518130375).
- App Meta «Sito Misericordia Ariccia» (ID 2286230255250372), ancora «Non
  pubblicata»: i post risultano comunque visibili al pubblico (verificato).
- Utente di sistema **sito-web**, con accesso completo alla pagina
  (Instagram incluso) e all'app. Ruolo nel portfolio: **Amministratore**
  (scelta di Alessandro). Regola: tramite il token **non** si aggiungono né
  si tolgono amministratori, persone o account del portfolio: quella
  gestione resta solo ad Alessandro.
- Token rigenerato il **03/10/2026** con permessi di gestione completa dei
  contenuti, uguali a quelli della PC Genzano (il token della pagina **non
  scade**):
  `pages_show_list`, `pages_read_engagement`, `pages_read_user_content`,
  `pages_manage_posts`, `pages_manage_engagement`, `pages_manage_metadata`,
  `pages_messaging` (Messenger), `read_insights`, `instagram_basic`, `instagram_content_publish`,
  `instagram_manage_contents`, `instagram_manage_comments`,
  `instagram_manage_insights`, `instagram_manage_messages`,
  `business_management` (imposto da Meta, non si può togliere).
  Nell'app è stato aggiunto il caso d'uso «Interagisci con i clienti su
  Messenger from Meta» (serve a `pages_messaging`); sito-web ha sull'app il
  ruolo «Sviluppa l'app», non «Gestisci l'app».
  Esclusi di proposito i permessi pubblicitari (`ads_*`, `pages_manage_ads`)
  e quelli di negozio e contenuti sponsorizzati.
- Per rigenerare il token: Impostazioni business → Utenti di sistema →
  sito-web → *Genera token* (stessa app, scadenza «Mai», stessi permessi),
  poi ricavare il token della pagina (punto 4 sopra) e aggiornare il secret
  `META_PAGE_TOKEN`. Il token non va mai incollato in chat né nei file.
- Il 30/09/2026 il registro è stato allineato ai post reali: le news 2026
  mancanti sono state pubblicate (in ordine, senza doppioni). Le news dal
  2019 al 2024 restano segnate «preesistente» e non vanno ripubblicate.
- Instagram **non permette di modificare la didascalia via API**: per
  correggere un post già uscito bisogna farlo a mano dall'app
  (… → Modifica). Facebook invece sì.

## Gestione da qualsiasi dispositivo («🛠️ Gestione social»)

Il workflow `.github/workflows/gestione-social.yml` (script
`scripts/gestione_social.py`) gestisce pagina Facebook e Instagram anche col PC
spento: elenco dei post, statistiche, pubblicare, modificare il testo (solo
Facebook), eliminare, commenti (leggere, rispondere, nascondere, eliminare),
messaggi Messenger/Direct (leggere, rispondere), prova invisibile.

- **Dal telefono**: app GitHub → repository → *Actions* → *🛠️ Gestione social*
  → *Run workflow*, scegliere azione e rete e compilare i campi. Per eliminare
  scrivere `ELIMINA` nel campo conferma. Il risultato compare nel riepilogo del run.
- **Tramite Claude, anche da sessione cloud**: su un ramo diverso da `main` si
  scrive `.github/social/comando.json`, ad esempio
  `{"azione": "commenti", "rete": "ig", "id": "https://www.instagram.com/p/…"}`,
  e si fa push: il workflow parte da solo e scrive il risultato in
  `.github/social/esito.md` sullo stesso ramo (poi il ramo si cancella).
  Campi: `azione`, `rete` (`fb`/`ig`), `id`, `testo`, `immagine_url`, `conferma`.

## Parametri avanzati (variabili d'ambiente dello script)

| Variabile | Default | Significato |
|---|---|---|
| `SOCIAL_MAX_GIORNI` | 10 | età massima di una news per essere condivisa |
| `SOCIAL_MAX_PER_ESECUZIONE` | 3 | news massime per esecuzione |
| `META_GRAPH_VERSION` | v23.0 | versione della Graph API di Meta |
| `DRY_RUN` | — | `1` = solo prova |
| `SOCIAL_LUOGO_ID` | — | id della pagina-luogo «Ariccia» da usare come luogo dei post |

**Luogo «Ariccia» nei post** (dal 9/10/2026): ogni post Facebook (`place`) e
Instagram (`location_id`) viene geolocalizzato ad Ariccia. Lo script cerca da
solo la pagina-luogo «Ariccia» con la Graph API; se la ricerca non è permessa
usa la nostra pagina, se il suo indirizzo è ad Ariccia. Il risultato è scritto
nel log («Luogo dei post: …»): copiarlo in `SOCIAL_LUOGO_ID` per non cercarlo
ogni volta. Se Meta rifiuta il luogo il post esce comunque, senza luogo.
I post già pubblicati non si possono geolocalizzare dopo (Instagram non lo
permette via API).

**Cancellare e rifare un post Instagram** (es. didascalia sbagliata):
correggere il testo nella news (`social_testo:`), mandarla live, poi
GitHub → *Actions* → *Pubblica su Aruba (LIVE)* → *Run workflow* e scrivere
nel campo **"Instagram: cancella e ripubblica"** gli id delle news (nome del
file senza `.md`, separati da virgola). Conviene prima un giro con
"Social: solo prova". Serve il permesso `instagram_manage_contents` nel token.
Like e commenti del vecchio post si perdono.

**Controllare o correggere i post Facebook**: nello stesso *Run workflow*,
campo **"Facebook"**: `elenco` mostra nel log gli ultimi 40 post della pagina
(sola lettura); gli id di news separati da virgola riscrivono il testo di
quei post col testo attuale della news (Facebook, a differenza di Instagram,
permette di modificare i post; like e commenti restano).

Per ripubblicare una news già condivisa: togliere la sua voce da
`.github/social/pubblicati.json` (se è più vecchia di 10 giorni, lanciare lo
script con `SOCIAL_MAX_GIORNI` più alto).

## Se i post li vede solo l'amministratore

Controllare che l'app Meta sia in modalità **Live** (developers.facebook.com →
«Sito Misericordia Ariccia» → Pubblicazione, oppure l'elenco app che mostra
«Modalità: Attiva»). In modalità Sviluppo i contenuti pubblicati dall'API
risultano `published` con privacy «Tutti», ma Facebook li mostra solo alle
persone con un ruolo nell'app. È successo dal 30 settembre al 4 ottobre 2026;
per pubblicare servono l'URL dell'informativa privacy e una categoria nelle
impostazioni di base dell'app. Su Facebook i video escono come Reel (Reels API),
senza post con link accanto dal 18/11/2026; i Reel caricati con `/videos` non venivano distribuiti.


## Comunicare un evento: la scaletta (dal 7/12/2026)

Dal webinar della Confederazione «Misericordie online: comunicare, coinvolgere, raccontare» (canale YouTube nazionale, min. 27:26-29:04 e 37:24-37:56). Vale per un evento nostro (festa, raccolta, giornata di prevenzione, inaugurazione di un mezzo), con i modelli nazionali e le regole di `.claude/rules/comunicazione-social.md`.

- **Prima di tutto l'obiettivo, con un numero da misurare** (iscritti, donazioni, persone presenti), da confrontare a evento finito.
- **Un mese prima:** Save the date (modello nazionale) ed evento su Facebook.
- **Tre settimane prima:** carosello con il programma.
- **Due settimane prima:** chi partecipa (enti, autorità che hanno confermato).
- **Una settimana prima:** dietro le quinte e conto alla rovescia nelle storie.
- **Il giorno prima:** promemoria con luogo e orario.
- **Durante:** una storia ogni 60-90 minuti. Cartello all'ingresso che avvisa che ci sono fotografi e videomaker, e liberatorie preparate prima. Volti come in «Persone nelle foto».
- **Dopo:** il grazie, un reel e un carosello con i momenti dell'evento. Per una raccolta di fondi, «chiudere il cerchio»: una news che racconta che cosa si è fatto con i soldi raccolti, appena il risultato c'è.
- **Misurare:** confrontare il risultato con l'obiettivo (condivisioni e salvataggi, non solo i «mi piace»).

## Storie a rotazione (dal 24/12/2026)

Una storia al giorno su Facebook e Instagram, solo storie (mai un secondo post nel feed), con `scripts/pubblica_storie.py` e il workflow `storie.yml` (dalle 11 alle 21 italiane).

- Coda: `.github/social/storie/coda.json`. Per ogni proposta: immagine 1080×1920 in `static/img/storie/` (modello `storia-con-fascia`); nessuna scritta «scena illustrativa» (Alessandro, 24/12/2026: «Si intende che è così»), news già pubblicata, giorno della prima uscita, primo e ultimo giorno validi (`dal`, `fino_al`).
- Entra in rotazione solo dopo che la news è uscita come post su quella rete; il giorno della prima uscita non esce (salvo avvio a mano con «anche_oggi»).
- Registro: `.github/social/storie/pubblicate.json`. Per fermare tutto: `"attiva": false` nella coda.
- Le storie non hanno didascalia né testo alternativo: ciò che conta è scritto nell'immagine.
