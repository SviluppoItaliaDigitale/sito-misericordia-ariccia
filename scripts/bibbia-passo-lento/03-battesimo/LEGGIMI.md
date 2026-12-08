# La Bibbia a passo lento — episodio 3: «Perché si fa battezzare?»

Video verticale sul Battesimo di Gesù (Mt 3,13-17), per la news di sabato 9 gennaio 2027, vigilia della festa del
Battesimo del Signore. Stesso generatore dell'episodio 2, con titolo, crediti delle opere e movimenti in `dati.py`.

- `testo.txt` (sottotitoli) e `testo-voce.txt` (voce, senza virgolette); pronuncia controllata sul DiPI con
  `controlla_pronuncia.py`, forme sdrucciole e «battézza» aggiunte a `pronuncia.tsv` l'8/12/2026.
- `voce/N.wav`: voce gratuita Damien, scelta e allineata da `allinea.py` (tempi in `tempi.json`).
- `img/`: tagli 9:16 di opere di pubblico dominio da Wikimedia Commons (8/12/2026, licenza «Public domain»):
  Pieter Bruegel il Vecchio, *La predica di san Giovanni Battista*, 1566 (File:Pieter Bruegel the Elder - The Sermon
  of Saint John the Baptist - Google Art Project.jpg); Piero della Francesca, *Battesimo di Cristo*, National Gallery
  (File:Piero della Francesca - Battesimo di Cristo (National Gallery, London).jpg), intero e particolare; Andrea del
  Verrocchio e Leonardo da Vinci, *Battesimo di Cristo*, Uffizi (File:Baptism of Christ by Andrea del Verrocchio.jpg);
  Pietro Longhi, *Il battesimo*, 1755 circa (File:Pietro Longhi 033.jpg).
- Musica: «Jul» di Scott Buckley, CC BY 4.0 (`../jul-scott-buckley.mp3`).
- Fonti: Bibbia CEI 2008, Mt 3; Papa Francesco, Angelus del 12/1/2020 e udienza generale dell'8/1/2014 (vatican.va).
- Ordine: `voce_riserva.py testo-voce.txt CARTELLA`, `allinea.py CARTELLA`, `rendi.py --parte=N --parti=3`,
  `audio.py`, ffmpeg (riga in testa a `rendi.py`).
