---
name: grafiche-modelli-nazionali
description: Fa le grafiche della Misericordia di Ariccia con i modelli della Confederazione nazionale, identici agli originali (post 4:5 con foto e fascia, storie, testimonianze, caroselli, Save the date, assemblea dei soci, biglietto da visita, carta intestata). Riempie i campi, salva JPEG, PNG o PDF con la firma «Misericordia di Ariccia» e la cornice di microtesto, e controlla testi, loghi, caratteri e segnaposti. Usala per ogni grafica, post, storia, carosello, invito, ricordo di un defunto, biglietto o lettera della Misericordia di Ariccia, anche quando la richiesta non nomina i modelli nazionali, e per mettere firma e cornice a una grafica o a un documento PDF fatti in altro modo.
---

# Grafiche della Misericordia con i modelli nazionali

Cosa fa: compila i modelli grafici nazionali di `scripts/grafica-brand/modelli-nazionali/` e li salva alle misure giuste, fermandosi quando qualcosa non va.
Origine: skill scritta per Alessandro Cuollo il 21/10/2026 insieme ai modelli (sue istruzioni: «facciamole identiche», «le grafiche in automatico devono essere utilizzate sia da te che da altre AI»). Vale per Claude, ChatGPT e Gemini: Codex la trova in `.agents/skills/`.

## Prima di cominciare

1. **Un solo stile.** Dal 21/10/2026 tutte le grafiche della Misericordia seguono il marchio nazionale (`CLAUDE.md`, § «2. Grafica brand»). Se nessun modello va bene, parti dal più vicino e usa solo gli elementi del kit nazionale: colori, Montserrat, fascia, stemma e triangolo ufficiali. Mai la cornice dorata o le filigrane dello stile precedente.
2. **Scegli il modello** nel catalogo di `scripts/grafica-brand/modelli-nazionali/LEGGIMI.md`; i campi di ciascuno con `python3 .claude/skills/grafiche-modelli-nazionali/rendi.py --elenco`.
3. **Testi.** Brevi e nel tono della Misericordia: caldo, concreto, mai retorico. Il testo lungo va nell'articolo o nella didascalia, non nella grafica. Ogni dato ha una fonte: numeri, email e indirizzi da `hugo.toml` (`[params]`), date e luoghi dal documento o dalla persona che li ha dati. Niente frasi attribuite a qualcuno che non le ha dette.
4. **Foto.** Foto vere della Misericordia, con i permessi. Mai pazienti o persone assistite riconoscibili, mai dati sanitari, targhe, indirizzi o dettagli dei servizi; volontarie e volontari in primo piano solo con il loro consenso; minori mai riconoscibili senza il consenso dei genitori. Le foto di repertorio non devono sembrare attività della Misericordia.
5. **Firma e cornice, sempre.** Ogni grafica dice «Misericordia di Ariccia» e ha lungo i bordi una cornice di microtesto (Alessandro, 21/10/2026: «metti in ogni slide, documento grafico eccetera sempre Misericordia di Ariccia! Altrimenti ci rubano la grafica!!»). Con i modelli le mette `rendi.py`; per una grafica fatta in altro modo vedi «Grafiche fatte in altro modo» qui sotto.
6. **Lutto.** Le foto a colori restano a colori; quelle nate in bianco e nero, come quelle d'archivio, restano come sono. Solo quando la grafica ricorda una persona morta (consorelle e confratelli, volontari, benefattori, personaggi pubblici vicini alla Misericordia dal Papa in giù, anniversari della morte, vittime di una tragedia, 2 novembre) la foto va in bianco e nero: sui social il bianco e nero è il segno del lutto. La grafica resta istituzionale e a colori. Per un personaggio pubblico, foto con licenza libera e autore citato nel testo del post.

## Stile dei post nazionali (dal 2/11/2026)

Alessandro, 2/11/2026: «tutte le grafiche devono uniformarsi da oggi in poi a quelle del nazionale». I post con foto (`post-con-fascia`, `post-con-fascia-due-righe`, `storia-con-fascia`, `post-giornata`) hanno caratteri e misure dei post nazionali del 2026: carattere Mulish, fascia con il tema in giallo (su due righe: prima riga gialla, seconda bianca), titolo su due righe con la prima evidenziata e chiusa dai due punti (`"evidenziato": "Il bene compiuto:"`, `"titolo": "continua a vivere"`), frase sotto. Per ricorrenze e giornate si usa `post-giornata`; come immagine, prima una foto nostra, poi le opere di misericordia di `scripts/grafica-brand/opere-misericordia/`, e solo se manca tutto un'immagine dei post nazionali.

## Fare la grafica

1. Copia un esempio di `scripts/grafica-brand/modelli-nazionali/esempi/` nella cartella di lavoro e riempi i campi:

   ```json
   {
     "modello": "post-con-fascia",
     "campi": {
       "fascia": "Volontariato",
       "evidenziato": "C'è un posto:",
       "titolo": "anche per te",
       "sottotitolo": "Scegli tu come esserci: chiamaci o scrivici su WhatsApp al 348 4068657.",
       "foto": "foto-evento.jpg",
       "foto-posizione": "70% 50%",
       "foto-alt": "Volontari della Misericordia di Ariccia accanto all'ambulanza durante la festa"
     }
   }
   ```

   - Campi di testo: `\n` va a capo.
   - Campi HTML (`testo`, `frase`, `titolo-2`): solo `<p>`, `<br>`, `<strong>`, `<em>`, `<u>`, `<span class="evidenzia">` (fondo giallo), `<span class="finale">` (parola gialla sottolineata), `<p class="sottolinea">`. Lo script rifiuta il resto.
   - Elenchi (`voci`): una voce per riga.
   - Foto: percorso del file, relativo al file dei dati; `foto-posizione` sposta il ritaglio (due percentuali), `foto-zoom` da 1 a 2 taglia le bande bianche delle foto di WhatsApp, `foto-alt` descrive la foto.
   - Lutto: `"lutto": true` accanto a `"modello"` mette la foto in bianco e nero (esempio in `esempi/post-in-ricordo.json`); `"lutto": false` conferma che non è un ricordo. Se il testo sembra ricordare una persona morta e il dato manca, lo script si ferma.
2. Salva:

   ```
   python3 .claude/skills/grafiche-modelli-nazionali/rendi.py dati.json --uscita USCITA.jpg
   ```

   `.jpg` (qualità 88) per il sito e i social, `.pdf` per carta intestata e biglietto da visita, `.png` solo se richiesto. Serve Playwright per Python con Chromium: nell'ambiente di Claude c'è già; altrove `pip install playwright` e `python -m playwright install chromium` (lo fa anche `scripts/ambiente-codex.sh`).
3. Se lo script esce con PROBLEMI, correggi e rifai: accorcia i testi (il corpo dei caratteri resta quello del modello), sposta il ritaglio della foto, riempi i segnaposti. `--bozza` serve solo a vedere una versione incompleta: una bozza non si pubblica mai.
4. **Guarda l'immagine** prima di usarla: equilibrio, volti tagliati dal ritaglio, testo leggibile sulla foto, parole giuste, firma leggibile. Ingrandisci un bordo per vedere la cornice: da lontano non si nota, da vicino si legge «MISERICORDIA DI ARICCIA · www.misericordia-ariccia.it…». Il controllo automatico non giudica la foto.
5. **La data di uscita dà l'anno della cornice.** Se il nome del file non comincia con AAAA-MM-GG, aggiungi `--data-uscita AAAA-MM-GG` o `"data"` nei dati: una grafica di gennaio fatta a dicembre deve portare l'anno nuovo.
6. **Non risalvare il file con un altro programma.** Il JPEG o il PNG porta in testa il segno della cornice, che i controlli del sito cercano nelle grafiche delle news e della Parola della domenica: un altro programma lo toglie. Se serve un ritaglio o un'altra misura, si rifà la grafica con `rendi.py`. `scripts/ottimizza-immagini.py` non ricomprime i file `-grafica.jpg` né quelli con il segno, e crea solo il `.webp` accanto.

## Grafiche fatte in altro modo

Per una grafica che non nasce dai modelli (copertina tratta da un video, design di Canva, grafica fatta da un'altra AI) o per un documento PDF della Misericordia:

```
python3 .claude/skills/grafiche-modelli-nazionali/rendi.py --cornice GRAFICA.jpg [ALTRE.jpg …] [--uscita NUOVA.jpg]
python3 .claude/skills/grafiche-modelli-nazionali/rendi.py --cornice GRAFICA.jpg --firma basso-sinistra
python3 .claude/skills/grafiche-modelli-nazionali/rendi.py --cornice DOCUMENTO.pdf [--uscita NUOVO.pdf]
```

- JPEG e PNG: senza `--uscita` si aggiornano al loro posto; i file che hanno già il segno si saltano.
- Se la grafica non dice già «Misericordia di Ariccia» in modo leggibile, aggiungi `--firma basso-sinistra` (oppure `basso-centro`, `basso-destra`): la firma va su un fondo uniforme e lo script si ferma se sotto c'è un disegno o una scritta. Si sposta con `--firma-basso` e `--firma-margine` (px), si cambia con `--firma-corpo`, `--firma-carattere` (Montserrat o Jost) e `--firma-colore`; `--forza` solo dopo aver guardato che il fondo va bene così.
- PDF: il file di partenza non cambia, esce `DOCUMENTO-cornice.pdf` (o `--uscita`) con la cornice dei modelli da stampa in ogni pagina, in testo vettoriale dentro il margine (6 mm dal bordo; sotto i 100 mm di lato 3 mm, come nel biglietto da visita), e con il segno nel dizionario Info del file. Le pagine non si riscrivono: la cornice si aggiunge sopra, come decorazione che i lettori di schermo saltano. Le pagine che hanno già la cornice restano come sono, anche in un PDF unito ad altri; se ce l'hanno tutte, il PDF si salta.
  - «Misericordia di Ariccia» deve esserci nel testo del PDF o nei campi del modulo compilati, altrimenti lo script si ferma: si aggiunge il nome al documento, oppure `--firma basso-sinistra` lo scrive in basso nelle pagine che non l'hanno, solo su un fondo libero (qui `--firma-basso`, `--firma-margine` e `--firma-corpo` sono in punti, il corpo almeno 5). Un PDF scansionato non ha testo da leggere: senza `--firma` si ferma.
  - La cornice corre solo dove il margine è libero. Un fondo al vivo o un ornamento che arriva al bordo della pagina la accorciano, come nei modelli; una scritta, un numero di pagina o la coda di una firma entrati nel margine fermano il lavoro, perché la cornice ci starebbe accanto come se ne facesse parte. Si libera il margine e si rifà il PDF, oppure, dopo aver guardato la pagina, `--forza` mette la cornice solo sugli altri lati. Per una grafica con una foto o una sfumatura a tutta pagina si esporta un PNG o un JPEG.
  - La cornice dice «grafica della Confraternita di Misericordia di Ariccia ODV»: va sui documenti fatti dalla Misericordia, non sui moduli ministeriali, sugli avvisi o sugli atti di altri enti.
  - Servono pypdf, pypdfium2 e numpy (`pip install pypdf pypdfium2 numpy`). Prova: `python3 scripts/controlli/prova_cornice_pdf.py`.
- Un design di Canva o di un altro programma si esporta in JPEG, PNG o PDF e poi passa da qui. Per lettere e biglietti nuovi si usano i modelli da stampa, che la cornice ce l'hanno già.
- Se firma e cornice ci sono già nei pixel (per esempio il fotogramma di un video della rubrica, che le ha in ogni immagine) manca solo il segno: `rendi.py --segno FILE…` lo scrive senza toccare i pixel, solo dopo aver trovato la cornice su tutti e quattro i lati; se non la trova si ferma, e allora serve `--cornice`. Lo usa `scripts/video-rubrica/copia.sh` per le copertine dei video.

## Dove va il risultato

- **Grafica di una news**: `static/img/news/AAAA-MM-GG-<slug>-grafica.jpg`, con la data e lo slug della news (il nome in `-grafica.jpg` la protegge dalla ricompressione), poi `python3 scripts/ottimizza-immagini.py static/img/news`; nel front matter `immagine:` e come prima immagine dell'articolo (`CLAUDE.md`, § «1. Articolo sul sito»). Esce da sola sui social insieme alla news.
- **Caroselli e storie**: la pubblicazione automatica manda una sola immagine per news (il carosello automatico esiste solo per la Parola della domenica). I file si consegnano ad Alessandro, nella chat o nella cartella del lavoro.
- **Biglietti e lettere**: PDF consegnato ad Alessandro; non vanno sul sito.
- **PDF passati da `--cornice`**: il file nuovo si consegna ad Alessandro insieme a quello di partenza; sul sito prende il posto del vecchio solo se lo decide lui.

## Controllo prima di consegnare

- [ ] Modello giusto e identico: niente cornici decorative, filigrane, altri loghi, colori o caratteri cambiati.
- [ ] «Misericordia di Ariccia» si legge e la cornice di microtesto c'è sui bordi (ingrandendo); il file non è stato risalvato con un altro programma.
- [ ] Ogni dato ha una fonte, i recapiti sono quelli di `hugo.toml`, niente inventato.
- [ ] Foto vera e con i permessi; nessuna persona assistita riconoscibile.
- [ ] Nessuna foto a colori portata in bianco e nero, salvo una grafica che ricorda una persona morta (`"lutto": true`).
- [ ] `rendi.py` ha scritto «ok» senza «BOZZA».
- [ ] L'immagine è stata aperta e guardata.
- [ ] C'è la descrizione della foto per l'articolo o la didascalia.

## Modificare i modelli

Come sono fatti, e che cosa rifare dopo una modifica (prova automatica e anteprima), lo spiega `LEGGIMI.md`, § «Come sono fatti». `python3 .claude/skills/grafiche-modelli-nazionali/rendi.py --autotest` prova lo script e i controlli.
