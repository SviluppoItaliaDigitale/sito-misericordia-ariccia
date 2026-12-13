# Le letterine di Natale

Video verticale di circa un minuto e 24 secondi per il Natale 2026 (news del 17/12/2026, sito e social della
Misericordia). Due letterine numerate («Lettera n. 1», «Lettera n. 2», fascetta gialla sopra i sottotitoli, da
`LETTERE` in `dati.py`): quella di un bambino in ospedale e quella di una bambina di una famiglia in difficoltà (Alessandro,
13/12/2026: «Letterine numerate»), lette da due voci adulte; chiude il narratore: non tutti chiedono beni materiali, in questi giorni di
festa non dimentichiamo nessuno, chi ha di più può donare a chi ha di meno. Richieste di Alessandro del 13/12/2026
(la seconda: «fai iniziare il video con la lettura della letterina [...] Vedi se c'è una voce da bambino»), sullo
schema degli episodi della «Bibbia a passo lento» (`docs/bibbia-passo-lento.md`).

- `testo.txt`: frasi dei sottotitoli; `testo-voce.txt`: le stesse per la voce, senza virgolette, con gli accenti
  per Damien (o chiusa scritta ô, «qu» scritto «cu»). Pronuncia controllata il 13/12/2026 con
  `controlla_pronuncia.py` (DiPI): 20 righe nuove in `pronuncia.tsv` di `assistente-personale`.
- Voci, tutte gratuite e solo per usi non commerciali (il video non chiede soldi), 3 riprese per frase:
  - Lettera n. 1 (frasi 1-6) e Lettera n. 2 (frasi 7-9): voci di bambino e di bambina di OmniVoice (k2-fsa, licenza
    CC-BY-NC, il modello di VoiceStudio, `assistente-personale/strumenti/voce-riserva/voce_voicestudio.py`), scelte da
    Alessandro il 13/12/2026 fra sei prove fatte con la descrizione della voce («male, child», «female, child»): bimbo-1
    e bimba-1. Ogni frase è clonata da quella prova (`create_voice_clone_prompt`), così la voce resta la stessa, con
    velocità 0,88. Prima erano state scartate le voci adulte trasformate con Praat («Change gender»: metalliche).
  - Frasi 10-15: Damien, dallo stesso modello XTTS-v2 di `voce_riserva.py` (licenza Coqui).
  - `bambino.py` mette tutte le riprese in `tutte/` con la numerazione unica; `allinea.py tutte` sceglie la più fedele.
- Musica: «Jul» di Scott Buckley, CC BY 4.0 (`../bibbia-passo-lento/jul-scott-buckley.mp3`), volume 0,035.
- `img/`: immagini illustrative, nessuna ritrae persone o situazioni reali della Misericordia:
  - `lettera.jpg`: immagine illustrativa generata il 13/12/2026, controllata ingrandita (mani, dita, scritte);
  - da Adobe Stock, licenza gratuita (campo `pricing` = free), ritagliate in verticale 1152×2048:
    `mani.jpg` n. 164519039 «Mother hand holding child hand who have IV solution in the hospital with love and care»
    (nessun volto: il revisore aveva segnalato che un bambino diverso in un'altra foto spezzava la Lettera n. 1);
    `sogno.jpg` n. 306002613 «Happy little child girl in santa hat writing wish list or letter to Santa Claus»
    (`sogno-vicino.jpg` è la stessa foto più stretta, così la Lettera n. 2 resta sempre sulla stessa bambina);
    `albero.jpg` n. 679043708 «Christmas magic tree with little kid»;
    `regalo.jpg` n. 202579156 «Little girl opening a magical christmas gift against snow»;
    `abbraccio.jpg` n. 553458230 «Mother and son opening Christmas present at home».
- Ordine: OmniVoice per le due voci dei bambini, `voce_riserva.py` per Damien, `bambino.py`, `allinea.py tutte`, `rendi.py --parte=N --parti=3` (N = 0, 1, 2),
  `audio.py`, ffmpeg (riga in testa a `rendi.py`).
