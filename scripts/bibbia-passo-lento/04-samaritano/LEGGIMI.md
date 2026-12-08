# La Bibbia a passo lento — episodio 4: «Chi è il mio prossimo?»

Video verticale sulla parabola del Samaritano (Lc 10,25-37), per la news di sabato 30 gennaio 2027. Stesso
generatore degli episodi 2 e 3, con titolo, crediti delle opere e movimenti in `dati.py`.

- `testo.txt` (sottotitoli) e `testo-voce.txt` (voce, senza virgolette); pronuncia controllata sul DiPI con
  `controlla_pronuncia.py`, forme mancanti («Gèrico», «spregévole», «védono») aggiunte a `pronuncia.tsv` l'8/12/2026.
- `voce/N.wav`: voce gratuita Damien, scelta e allineata da `allinea.py` (tempi in `tempi.json`).
- `img/`: tagli 9:16 di opere di pubblico dominio da Wikimedia Commons (8/12/2026, licenza «Public domain»):
  Vincent van Gogh, *Il buon Samaritano (da Delacroix)*, 1890 (File:The good samaritan (after Delacroix).jpg);
  Rembrandt, *Paesaggio con il buon Samaritano*, 1638 (File:Landscape with the Good Samaritan - Rembrandt.jpg);
  Domenico Fetti, *Parabola del buon Samaritano*, Gallerie dell'Accademia (File:(Venice) The parable of the Good
  Samaritan by Domenico Fetti - Gallerie Accademia.jpg); Jacopo Bassano, *Il buon Samaritano*, 1562-1563 circa
  (File:Jacopo Bassano - The Good Samaritan - Google Art Project.jpg); Rembrandt, *Il buon Samaritano*
  (File:Rembrandt Harmensz. van Rijn 033.jpg).
- Musica: «Jul» di Scott Buckley, CC BY 4.0 (`../jul-scott-buckley.mp3`).
- Fonti: Bibbia CEI 2008, Lc 10 e Gv 4,9; Papa Francesco, *Fratelli tutti*, n. 80 (vatican.va).
- Ordine: `voce_riserva.py testo-voce.txt CARTELLA`, `allinea.py CARTELLA`, `rendi.py --parte=N --parti=3`,
  `audio.py`, ffmpeg (riga in testa a `rendi.py`).
