# La Bibbia a passo lento: come si fa un episodio

Rubrica settimanale del sito e dei social della Misericordia di Ariccia, dal 7/12/2026. Ogni episodio è un video
verticale di circa un minuto su un brano della Bibbia, letto con calma: una domanda curiosa, il testo della Bibbia
CEI 2008, una parola di un Papa, un invito. Esce come news del sito; dalla news partono da soli i social della
Misericordia (`scripts/pubblica_social.py`) e i canali personali di Alessandro (routine «Video dei siti sui canali
personali» di `assistente-personale`, che prende ogni video uscito sul sito).

Istruzione di Alessandro dell'8/12/2026: *«pubblichi periodicamente brani della bibbia con i video. Proprio con la
stessa metodologia che stai facendo fino ad ora. Scegli tu la periodicità, cercando di non fare mai lo stesso
argomento. Segnala quando hai finito gli argomenti»*.

- **Quando:** un episodio a settimana, **il sabato**, vigilia della domenica. Una settimana con già un episodio (per
  esempio la vigilia di Natale) non ne ha un secondo.
- **Chi lo prepara:** la routine «La Bibbia a passo lento: nuovo episodio» (`docs/routine/bibbia-passo-lento.md`), ogni
  lunedì, per i sabati scoperti delle settimane dopo. Il controllo `bibbia-passo-lento.yml` (GitHub, ogni lunedì
  pomeriggio, anche a routine ferma) apre la issue «La Bibbia a passo lento: episodi da preparare» se un sabato delle
  prossime tre settimane non ha l'episodio, e «La Bibbia a passo lento: argomenti in esaurimento» se nel catalogo ne
  restano meno di 10. Le issue si chiudono da sole.
- **Argomenti:** `scripts/bibbia-passo-lento/catalogo.yaml`, mai ripetuti (circa 190 argomenti: tre anni e mezzo).
  Un argomento è fatto quando una news ha `bibbia_argomento: <id>`. `episodio.py prossimo` sceglie, per ogni sabato
  scoperto, il primo argomento libero adatto al tempo liturgico della domenica dopo (Avvento, Natale, Quaresima,
  Pasqua; quelli di Palme, Pasqua, Ascensione e Pentecoste aspettano la loro domenica), alternando Antico e Nuovo
  Testamento. Si può scegliere un altro argomento libero se c'è un motivo (una festa, un fatto del giorno); mai uno già
  fatto (`episodio.py controlla` lo ferma, anche nei controlli delle PR).

## Strumenti

Repository `sito-misericordia-ariccia` e `assistente-personale` (voce e pronuncia, `strumenti/voce-riserva/`).

```bash
# ambiente della voce, una volta per sessione, fuori dai repository (circa 2 GB al primo uso)
python3 -m venv ~/.cache/voce-venv
~/.cache/voce-venv/bin/pip install --extra-index-url https://download.pytorch.org/whl/cpu torch torchaudio
~/.cache/voce-venv/bin/pip install "coqui-tts[codec]" "transformers<5" six faster-whisper praat-parselmouth pyyaml
# transformers 5 rompe la voce (XTTS: «NoneType has no attribute get_seq_length», 8/12/2026): resta sotto la 5
# Hugo 0.154.5 per la prova del sito (le release di GitHub sono bloccate, il proxy dei moduli Go no)
CGO_ENABLED=0 go install -tags extended github.com/gohugoio/hugo@v0.154.5
```

## Passi

1. **Data e argomento.** `python3 scripts/bibbia-passo-lento/episodio.py prossimo` → sabato e argomento.
   `episodio.py nuovo ID AAAA-MM-GG` crea `scripts/bibbia-passo-lento/NN-ID/` con gli script dell'ultimo episodio
   (`rendi.py`, `audio.py`, `allinea.py`, `pagina.html`) e i file da riempire.

2. **Fonti, verificate in sessione.** Il brano sul testo CEI 2008 (`https://www.bibbiaedu.it/CEI2008/<at|nt>/<Libro>/<capitolo>/`),
   con le note della Bibbia quando servono. Una sola parola di un Papa sul brano, da `vatican.va` (omelia, Angelus,
   udienza, catechesi), copiata identica, con occasione e data. Se il brano ha un dossier sul sito (per esempio «Il
   senso del presepe»), lo si collega. Niente citazioni a memoria, niente fonti di seconda mano.

3. **Testo del video**, 9-12 frasi, circa un minuto, una idea per frase:
   la domanda che aggancia («Era davvero una mela?»), «Andiamo a vedere, con calma», il racconto con le parole della
   Bibbia fra «», la parola del Papa, una chiusa che porta il brano nella vita di oggi (per la Misericordia: il
   prossimo, il servizio, chi è solo). Frasi in `dati.py` (lista `F`, con l'immagine di ogni frase), uguali in
   `testo.txt`; in `testo-voce.txt` le stesse frasi per la voce, senza virgolette, numeri romani e sigle in lettere
   («Benedetto sedicesimo»). Il testo lo rivede l'agente `teologo` (o `guida-spirituale`) e ogni citazione
   `verificatore-fonti`; ciò che segnalano si corregge prima della voce.

4. **Pronuncia, prima della voce.** `python3 ~/…/assistente-personale/strumenti/voce-riserva/controlla_pronuncia.py testo-voce.txt`
   e l'agente `controllo-pronuncia`: ogni parola a rischio sul DiPI, accento scritto per la voce (è/ò aperte, é/ó
   chiuse, sdrucciole: «Nàzaret», «dìcono»), righe nuove in `pronuncia.tsv` con fonte e data. Difetti noti della voce
   Damien (misurati l'8/12/2026): la **o chiusa** esce solo con il circonflesso («pastôri»; con «ó» resta aperta) e nei
   **«qu»** spesso cade la u («chesto»): si scrive «cuésto», «qüello» e si sceglie la ripresa in cui la u si sente; se
   una parola non esce mai giusta, si cambia la frase.

5. **Immagini, 4-6 per episodio**, verticali 9:16 (1152×2048):
   - prima scelta, quando la sessione ha il connettore Canva (la routine ce l'ha solo se Alessandro lo aggiunge dalla sua pagina in claude.ai): immagini illustrative generate con **Canva** (`generate-image`, `aspectRatio` `PORTRAIT_9_16`,
     gratuite nella quota del piano), stile realistico e caldo come negli episodi 06 e 07, scene del brano con
     abiti, case (tetti piatti) e paesaggi della Palestina del I secolo o dell'epoca del racconto, nessuna scritta;
     senza aureole se non sono in un'opera antica. Per scaricarle a piena risoluzione: tela di lavoro «Tela di lavoro
     bianca» (design `DAHb50yqkHk`): `read-design` con `open_transaction`, `edit-design` con `add_page` e
     `insert_fill` dell'immagine, `commit`, `export-design` in PNG con `width` 1152 (Alessandro autorizza le
     modifiche alla tela senza chiedere ogni volta, 8/12/2026; `memoria/immagini-illustrative-canva.md` di
     `assistente-personale`);
   - in alternativa: opere d'arte di pubblico dominio da Wikimedia Commons (autore, titolo, anno, collocazione nei
     `CREDITI`), come negli episodi 02-05;
   - pixel risalvati con PIL (niente metadati di strumenti) in `img/NOME.jpg`; ogni immagine si guarda ingrandita
     prima di usarla: **cinque dita per mano**, volti, piedi, oggetti, scritte, anacronismi, coerenza con il testo
     (`qualita.md`, punto 10). Un difetto si corregge (nuova generazione o ritaglio), non si tiene.
   - `MOTO` in `dati.py`: zoom lento attorno a un punto (`'50% 0%'` se una testa è in alto, così non si taglia).

6. **Voce.** `COQUI_TOS_AGREED=1 ~/.cache/voce-venv/bin/python …/voce_riserva.py testo-voce.txt CARTELLA --riprese 3`
   (fuori dal repository), poi dalla cartella dell'episodio `~/.cache/voce-venv/bin/python allinea.py CARTELLA`
   (sceglie la ripresa più fedele e scrive `voce/N.wav` e `tempi.json`). Si controllano le parole segnate al passo 4
   (`misura_vocali.py WAV PAROLA --sillaba N` per la o: chiusa se F1 sotto 470 Hz); una ripresa sbagliata si toglie
   dalla cartella e si rilancia `allinea.py`.

7. **Video.** Dalla cartella dell'episodio:
   `for p in 0 1 2; do python3 rendi.py --parte=$p --parti=3 & done; wait`, poi `python3 audio.py`, poi la riga di
   ffmpeg in testa a `rendi.py`. Revisione: un fotogramma ogni 0,5 secondi (`ffmpeg -vf "fps=2,scale=216:384,tile=10x4"`),
   guardati tutti: sottotitoli interi e al tempo giusto, nessuna testa tagliata dallo zoom, firma, cornice e cartello
   finale; poi la skill `revisore-video` deve dare APPROVATO. Zona sicura dei sottotitoli (revisore, 8/12/2026): blocco
   largo 760 px fra x 160 e 920, corpo 35 px, al massimo 3 righe, parole dette e da dire con lo stesso peso (cambia solo
   il colore, così le righe non saltano); `pagina.html` dall'episodio 08 in poi è già così: si misura ogni frase prima
   del render e, se una va su 4 righe, si accorcia la frase. Anteprima dell'audio: `ffmpeg -i audio.wav -b:a 128k anteprima.mp3`.

8. **File del sito.**
   - `static/video/bibbia-passo-lento-ID.mp4` (un video rifatto prende un nome nuovo, `-2`, `-3`: lo esige
     `prova_media_sostituiti.py`);
   - copertina: il fotogramma `fotogrammi/00060.jpg` salvato in `static/img/video/bibbia-passo-lento-ID.jpg`
     (qualità 88), poi `python3 .claude/skills/grafiche-modelli-nazionali/rendi.py --segno FILE`;
   - grafica 4:5 della news con la skill `grafiche-modelli-nazionali`, modello `post-con-fascia`: fascia «La Bibbia
     a passo lento», evidenziato + titolo = la domanda divisa in due, sottotitolo «<il brano>, letto con calma.»,
     foto = l'immagine più forte del video, `foto-alt` descrittivo; uscita
     `static/img/news/AAAA-MM-GG-bibbia-passo-lento-ID-grafica.jpg`; poi
     `python3 scripts/ottimizza-immagini.py static/img/news static/img/video`. Grafica e copertina si guardano aperte.

9. **News** `content/news/AAAA-MM-GG-bibbia-passo-lento-ID.md`, sul modello di
   `2026-12-24-bibbia-passo-lento-pastori.md`: `title` «La Bibbia a passo lento: <domanda>», `titoloSeo`, `date`,
   `bibbia_argomento: "ID"`, `canale: "approfondimenti"`, `slug: "bibbia-passo-lento-ID"`, `description` specifica,
   `immagine` (la grafica), `social_alt`, `social_video`, `social_video_copertina: 2`, `social_testo` (con le righe dei
   crediti di musica e voce copiate dagli episodi precedenti e «Video di Alessandro Cuollo, con immagini
   illustrative.» o «con opere d'arte di pubblico dominio.»), `italianoSemplice`. Corpo: grafica, due righe di
   apertura, shortcode `video` (`verticale="si"`, durata nella didascalia), due o tre paragrafi con il brano citato
   e i riferimenti, la parola del Papa con il link, «Per continuare» (Liturgia del giorno, dossier collegati,
   l'episodio precedente), crediti e fonti con la data della verifica. Se l'episodio prima ha «l'episodio
   precedente», non serve toccarlo; se esce un episodio prima di uno già in calendario, si aggiorna il link di quello.

10. **Controlli e pubblicazione.** `python3 scripts/bibbia-passo-lento/episodio.py controlla`,
    `hugo --minify -d DIR`, `python3 scripts/controlli/controlla_sito.py DIR`,
    `python3 scripts/controlli/prova_media_sostituiti.py --da-git origin/main`; commit a firma di Alessandro, PR,
    controlli verdi, squash merge. Dopo il deploy il video risponde 200 su
    `https://www.misericordia-ariccia.it/video/bibbia-passo-lento-ID.mp4` (il video è online subito; la news e i social
    alla data).

11. **Ascolto di Alessandro.** La voce si fa ascoltare ad Alessandro prima che esca: la routine gli manda una
    notifica con il link del video (online da subito, la news esce settimane dopo). Se segnala una parola, si
    corregge (passi 4, 6, 7, video con nome nuovo) prima della data; la parola sbagliata diventa una riga di
    `pronuncia.tsv` e, se serve, una nota al passo 4.

## Quando gli argomenti finiscono

La issue «La Bibbia a passo lento: argomenti in esaurimento» si apre con meno di 10 argomenti liberi. Gli argomenti
nuovi li sceglie Alessandro (altri brani, una seconda lettura di un libro, una serie su un tema); si aggiungono a
`catalogo.yaml` con un id mai usato.
