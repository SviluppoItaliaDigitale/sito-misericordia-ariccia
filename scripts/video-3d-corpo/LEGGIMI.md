# Collana «Il corpo umano in 3D»

Quaranta video nuovi di anatomia e fisiologia per il 2027, con lo stesso impianto dei video 3D per i corsi
(`scripts/video-3d-rcp`, `-infarto`, `-ictus`, `-disostruzione`, `-lattante`, `-dae`): fondo blu, corpo semitrasparente,
grafica nazionale, nota «SCHEMA · NON IN SCALA» dall'inizio, firma e cornice di microtesto con l'anno di uscita.
Mandato di Alessandro del 1° gennaio 2027. Due formati dalla stessa pagina: 16:9 (aula e sito) e 9:16
(`?formato=verticale`, social); `?pulito=1` toglie le scritte.

## File
- `pagina.src.html`, `comune.js`: impianto comune (tempi legati alle frasi, anatomia, telecamera, testata, schede, cartello finale).
- `NN-nome/scena.js`, `puntata.json`, `voce/frasi.txt`, `scheda-verita.md`: una cartella per puntata.
- `anatomia_corpo.py`: gruppi anatomici della puntata (parte dall'anatomia della rianimazione); `polmoni.py`: i cinque lobi.
  La 21 usa anche digiuno, ileo e crasso (gli stessi gruppi della 14).
- `flussi.js`, `bronco.js`, `pelle.js`, `villi.js`, `torace.js`, `figure.js`: pezzi riusati da più puntate (vasi e globuli, bronco in
  sezione, pelle a strati, villi, respiro del torace, elenchi e piccole figure).
- `cellula.js`, `ferita.js`, `difese.js`, `lastra.js`: cellula aperta a metà con DNA e RNA (23-26), ferita che si ripara (25), cellule
  delle difese (27, 28), figure piane in sezione con due contorni da sfumare l'uno nell'altro (34 e seguenti).
- `vasi.py`: percorsi del sangue dentro i vasi dell'atlante, arteria del braccio e vene degli arti disegnate; `vasi.py --controlla` misura
  lo scarto fra ogni percorso e la parete.
- `fitto.py p.html --passo 0.0667`: tutti i controlli della pagina ogni 1/15 di secondo nei due formati, senza disegnare il 3D (10-30 secondi).
- `anteprima.py p.html 3 fogli/05 [--verticale]`: fogli di tutta la puntata prima del render (mezzo minuto); si guardano sempre.
- `ordine.py`: prova, prima di ogni render, che un fotogramma non dipenda da quello da cui si parte.
- `tempi.py`: sottotitoli, VTT e trascrizione; `audio.py`: musica ed effetti originali, composti in codice.
- `pronuncia-aggiunte.tsv`: righe da portare in `strumenti/voce-riserva/pronuncia.tsv` di `assistente-personale`.

## Come si rifà una puntata
```bash
W=/tmp/corpo-01; C=scripts/video-3d-corpo; mkdir -p $W/bp3d     # pip: numpy scipy scikit-image fast-simplification
python3 scripts/video-3d-rcp/anatomia.py --cartella $W/bp3d --uscita $W/base.json
# archivio IS-A dell'atlante (isa_BP3D_4.0_obj_99.zip) in $W/bp3d/isa.zip: serve per la laringe
python3 $C/anatomia_corpo.py --cartella $W/bp3d --base $W/base.json --puntata 01 --uscita $W/anatomia.json
# voce Damien con voce_riserva.py, scelta delle riprese con voce.py scegli, tempi esatti delle parole con allinea.py voce (il riconoscitore sbaglia intorno alle pause); poi, dalla cartella $W:
python3 $C/tempi.py $C/01-respirare
DATA_USCITA=2027-02-09 bash $C/costruisci.sh 01-respirare anatomia.json sottotitoli.json pagina.html
python3 $C/audio.py $C/01-respirare pagina.html                 # musica.wav, sfx/, colonna.json
# fotogrammi.py (skill motion-pc-genzano) per i due formati, mixa.py (skill colonna-sonora) per l'audio
```

## Crediti e licenze
- Anatomia: BodyParts3D, © The Database Center for Life Science, CC BY 4.0. Voce: modello con licenza Coqui Public
  Model License, solo uso istituzionale non commerciale. Le due righe vanno nella pagina e nella descrizione, **mai
  dentro il video** (per questa collana non c'è la riga in basso che avevano i primi video 3D).
- Musica ed effetti sono composti in codice per la collana: nessun brano o campione di altri, nessun credito dovuto.

## Errori da non ripetere
- L'atlante ha bronchi e vasi dei polmoni ma **non la loro superficie**: senza `polmoni.py` nel torace si vede solo l'albero.
- Con «toràce» Damien legge «torasce»; la grafia giusta per lui è «torace» (1/1/2027).
- Nei tuffi verso il piccolo le parti compaiono e spariscono in base alla **distanza** della telecamera, non al tempo:
  altrimenti restano fotogrammi vuoti.
- **Scatti di colore ai confini fra i blocchi** (1/1/2027, puntate 1 e 3): three.js ordina gli oggetti trasparenti usando il centro
  calcolato al primo fotogramma che li disegna, e ogni blocco di render parte da un fotogramma diverso. `fissaOrdine()` in `comune.js`
  lo fissa all'inizio; `ordine.py p.html` deve dire «stabile» prima del render.
- **Dissolvenze**: mai `alphaHash` (lascia una grana a puntini). Un gruppo intero che compare o sparisce va in `K.miscele`.
- Un richiamo su una particella si sceglie guardando tutta la durata della scheda, non il solo istante in cui compare.
- **Due schede accese una sull'altra** (puntata 13): inserendo una frase, la scheda precedente restava aperta. Ora `__controlli` lo segnala.
- **Molecole contro una parete o dentro un globulo** (puntata 1): ogni molecola ha il suo posto fisso sulla faccia visibile del globulo e
  il percorso nel condotto è controllato a ogni fotogramma.
- **Parola sola a capo** nei sottotitoli del verticale: `text-wrap: balance` in `pagina.src.html`.
- Prima di mettere una puntata in coda: controlli su un fotogramma al secondo nei **due** formati, non solo sui provini.
- La figura «su un fianco» è quella della linea guida (IRC 2025, cap. 12, fig. 3), vista dall'alto: di profilo sembra una persona supina.
- **Molecole una sopra l'altra** (puntata 1): `__controlli` confronta tutte le coppie a ogni fotogramma; l'anidride carbonica viaggia fra un
  globulo e l'altro, l'ossigeno sui sei posti di ogni globulo. Il globulo è rosso solo quando ha ricevuto tutte le **sue** molecole:
  contarle su un numero fisso lasciava viola quelli che ne hanno poche.
- **Mai arancione**, nemmeno per trasparenza: il rosa sotto un vetro giallo diventa arancione (gene della 24, ora vetro azzurro chiaro);
  il diaframma acceso va verso il rosso (`torace.js`). Dopo un cambio di colore si misura la tinta sul fotogramma (sotto i 12 gradi).
- **Richiami nel verticale**: se `versoV` finisce sulla cosa indicata si usa `fissaV: [x, y]`; la scena va da y 300 a y 1290.
- **Richiamo che parte mentre la telecamera si muove**: il punto è fuori quadro. Si aspetta la fine dello spostamento.
- `TP(riga, parola)` prende la **prima** volta che la parola compare nella frase («Quasi tutte… quasi due metri», puntata 24).
- Frase capita male dal riconoscitore anche dopo più riprese: si cambia il testo, non si alza il numero di riprese (27, «microbo ai»).
- **Ritocchi di pochi secondi** (puntata 2): valgono solo se dopo il render intero non è cambiato un modulo comune (`comune.js`,
  `torace.js`, `bronco.js`…). Altrimenti i secondi non rifatti restano con l'aspetto vecchio e alla giunta il colore salta: si rifà tutto.
- **Dissolvenze dei pezzi comuni**: `K.intero(g)`. Non si sfuma l'opacità dei singoli materiali: mentre un pezzo compare se ne vedono gli
  strati interni e, con due pezzi vicini, l'ordine di profondità si inverte di scatto.
- **Testi diversi fra orizzontale e verticale** (`VERT ? '…' : '…'`): si accorcia la forma, mai il senso («Muscoli e diaframma», puntata 1).
- **Globuli rossi sempre rossi** (`K.SANGUE.vivo` con l'ossigeno, `K.SANGUE.cupo` senza), mai blu: il blu resta ai vasi, per convenzione. Il controllo
  `globuli` ferma il render; ogni geometria di globulo ha `userData.globulo = true`.
- **Le cellule non si attraversano**: posti staccati con `FLUSSI.impacca`, una sola velocità per tutte; controllo `urti`.
- **Il corpo sfuma insieme al resto** quando si entra in un vaso: `T.aspetto({ …, pelle: lon })`. Sul video finito, `scatti.py` cerca gli oggetti che
  compaiono o spariscono in un fotogramma.
- **Ogni scritta resta il tempo di leggerla**: `lettura.py p.html` prima del render (1 s più 0,035 s a carattere).
- **Sangue fuori dai vasi** (1/1/2027, tutte le puntate a corpo intero): i percorsi a mano tagliavano bacino e cosce. Ora li calcola `vasi.py`.
- **Controlli radi** (puntata 3): un fotogramma al secondo non vede un difetto di tre fotogrammi. Prima della coda si usa `fitto.py`.
- **Il sangue si ferma solo a tappo chiuso** (puntata 3): un globulo parte se il varco è aperto e finisce la corsa; controllo `perdita`.
- **Organi che mostrano l'interno appena sfumano** (puntata 4, e nelle 1 e 2 già consegnate): sotto lo 0,97 di opacità smettevano di scrivere la
  profondità. Ora `pieni()` in `comune.js` li fonde come immagine intera; il cervello è sempre pieno. `fitto.py` segnala da solo ogni pezzo
  che cambia aspetto o compare di colpo (voce «salto»): resta da guardare a occhio chi parte piccolo e cresce.
- **Un percorso da seguire dura almeno due secondi** (puntata 9): il coagulo andava dal ginocchio al cuore in uno.

## Superfici chiuse (2/1/2027)
Nell'atlante i vertici lungo le cuciture sono doppi: semplificando senza saldarli si aprivano migliaia di fessure (vertebre bucate nei primi
piani della puntata 1). `semplifica()` in `scripts/video-3d-rcp/anatomia.py` ora salda prima e si ferma se la superficie si apre. La colonna in
trasparenza, come la trachea, si disegna con `velo()` di `comune.js`: una sola faccia, quella davanti, misurata a parte. Mai azzerare la profondità
della scena: gli organi pieni disegnati prima (diaframma, capillari, vasi) finivano in disordine (secondo giro della puntata 1). Dopo un cambio dei tempi di una scena si rifà sempre
`audio.py`: gli effetti seguono le schede. `centroZona: true` (puntate 1 e 2) tiene il bersaglio al centro della zona delle animazioni.
I bronchi che nell'atlante scendono sotto la cupola del diaframma si accorciano nel modello con `taglia_bronchi.py IN OUT` (obbligatorio dalla puntata 2: `torace.js`
si ferma se manca): ramo chiuso da un tappo, niente pezzi staccati, aria che finisce dove finisce il ramo.
Lo stesso script unisce i segmenti dei bronchi in una sola superficie (`--intero` per la puntata 1, che non li accorcia). Poi `riempi_cervello.py IN ATLANTE OUT` chiude la
cavità sotto i lobi frontali, dove l'atlante non ha le circonvoluzioni orbitarie: è un riempimento liscio dello schema.
Arterie e vene condividono la stessa misura, così davanti si vede il vaso più vicino; le costole si attenuano dove passano dietro un vaso (`dietro()`).
Il riempimento parte dalla profondità vista da davanti, quindi non può lasciare conche. Il cervello ha una luce propria e si vede solo dove la puntata ne parla: nelle altre
`senzaCervello: true` nella configurazione di `CORPO`. Mentre il corpo torna dopo un primo piano, organi velati compresi, tutto compare come una sola immagine.

## Omografi (2/1/2027)
La voce prende la prima pronuncia del DiPI, che per le parole con due letture può essere quella sbagliata (lèggere/leggère, vénti/vènti). `python3 omografi.py`
elenca le parole da decidere: si scrive l'accento in `frasi.txt` («testo per la voce|| testo a schermo») oppure si aggiunge la parola a `omografi-visti.txt`.
