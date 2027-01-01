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
- `tempi.py`: sottotitoli, VTT e trascrizione; `audio.py`: musica ed effetti originali, composti in codice.
- `pronuncia-aggiunte.tsv`: righe da portare in `strumenti/voce-riserva/pronuncia.tsv` di `assistente-personale`.

## Come si rifà una puntata
```bash
W=/tmp/corpo-01; C=scripts/video-3d-corpo; mkdir -p $W/bp3d     # pip: numpy scipy scikit-image fast-simplification
python3 scripts/video-3d-rcp/anatomia.py --cartella $W/bp3d --uscita $W/base.json
# archivio IS-A dell'atlante (isa_BP3D_4.0_obj_99.zip) in $W/bp3d/isa.zip: serve per la laringe
python3 $C/anatomia_corpo.py --cartella $W/bp3d --base $W/base.json --puntata 01 --uscita $W/anatomia.json
# voce Damien con voce_riserva.py, scelta delle riprese con voce.py scegli; poi, dalla cartella $W:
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
