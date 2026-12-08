# La Bibbia a passo lento — episodio 2: «Erano tre? Erano re?»

Video verticale di circa 75 secondi sui Magi nel Vangelo di Matteo (Mt 2,1-12), per il sito (news del 2 gennaio
2027) e per i social della Misericordia; dai canali del sito lo riprende la routine dei canali personali.

- `testo.txt`: le frasi della voce, controllate sul DiPI con `controlla_pronuncia.py` di `assistente-personale`
  (sdrucciole aggiunte a `pronuncia.tsv` l'8/12/2026). «Gaspare» non è nel DiPI: va ascoltato.
- `testo-voce.txt`: le stesse frasi scritte per la voce (numeri in lettere, senza virgolette).
- `voce/N.wav`: voce gratuita **Damien** (XTTS-v2, `assistente-personale/strumenti/voce-riserva/voce_riserva.py`,
  2 riprese per frase), scelta e rifilata da `allinea.py`, che scrive in `tempi.json` l'inizio di ogni parola per i
  sottotitoli (faster-whisper). Il primo montaggio con Luca (ElevenLabs) è stato scartato l'8/12/2026: Alessandro
  vuole solo voci gratuite. Ordine: `voce_riserva.py testo-voce.txt CARTELLA`, `allinea.py CARTELLA`,
  `rendi.py --parte=N --parti=3`, `audio.py`, ffmpeg (riga in testa a `rendi.py`).
- `img/`: immagini illustrative generate (vidIQ, 08/12/2026), controllate ingrandite (mani, piedi, zampe).
- Musica: «Jul» di Scott Buckley, CC BY 4.0 (`../jul-scott-buckley.mp3`), come nell'episodio 1.
- Fonti dei contenuti: Bibbia CEI 2008 (Mt 2; Sal 72,10-11; Is 60,3.6 e nota CEI a Mt 2,1 e 2,11); Benedetto XVI,
  omelia dell'Epifania, 6 gennaio 2013 (vatican.va).
