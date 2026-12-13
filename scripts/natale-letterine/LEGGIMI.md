# Le letterine di Natale

Video verticale di circa un minuto e un quarto per il Natale 2026 (news del 13/12/2026, sito e social della
Misericordia): le letterine a Babbo Natale dei bambini che passano le feste in ospedale o in una famiglia in
difficoltà, che chiedono prima per gli altri e solo alla fine un piccolo giocattolo per sé. Richiesta di Alessandro
del 13/12/2026, sullo schema degli episodi della «Bibbia a passo lento» (`docs/bibbia-passo-lento.md`).

- `testo.txt`: frasi dei sottotitoli; `testo-voce.txt`: le stesse per la voce, senza virgolette, con gli accenti
  per Damien (o chiusa scritta ô, «qu» scritto «cu»). Pronuncia controllata il 13/12/2026 con
  `controlla_pronuncia.py` (DiPI): 14 righe nuove in `pronuncia.tsv` di `assistente-personale`.
- `voce/N.wav`: voce gratuita **Damien** (`voce_riserva.py`, 3 riprese per frase), scelta da `allinea.py`.
- Musica: «Jul» di Scott Buckley, CC BY 4.0 (`../bibbia-passo-lento/jul-scott-buckley.mp3`), volume 0,05.
- `img/`: immagini illustrative, nessuna ritrae persone o situazioni reali della Misericordia:
  - `lettera.jpg`: immagine illustrativa generata il 13/12/2026, controllata ingrandita (mani, dita, scritte);
  - da Adobe Stock, licenza gratuita (campo `pricing` = free), ritagliate in verticale 1152×2048:
    `ospedale.jpg` n. 291536552 «Patient girl feeling sad, illness. She hug her bear & sitting on Hospital's Sofa near window»;
    `finestra.jpg` n. 276661520 «Homeless little boy near window indoors»;
    `sola.jpg` n. 231634609 «sad and tearful girl sitting with a teddy bear»;
    `sogno.jpg` n. 306002613 «Happy little child girl in santa hat writing wish list or letter to Santa Claus»;
    `albero.jpg` n. 679043708 «Christmas magic tree with little kid»;
    `regalo.jpg` n. 202579156 «Little girl opening a magical christmas gift against snow»;
    `abbraccio.jpg` n. 553458230 «Mother and son opening Christmas present at home».
- Ordine: `voce_riserva.py testo-voce.txt CARTELLA --riprese 3`, `allinea.py CARTELLA`, `rendi.py --parte=N --parti=3` (N = 0, 1, 2),
  `audio.py`, ffmpeg (riga in testa a `rendi.py`).
