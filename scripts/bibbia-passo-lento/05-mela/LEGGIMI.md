# La Bibbia a passo lento — episodio 5: «Era davvero una mela?»

Video verticale su Gn 2-3 (il frutto, il fico, «Dove sei?», Gn 3,19), per la news di sabato 13 febbraio 2027, dopo
il Mercoledì delle Ceneri del 10 febbraio. Stesso generatore degli episodi 2-4, con titolo, crediti delle opere e
movimenti in `dati.py`.

- `testo.txt` (sottotitoli) e `testo-voce.txt` (voce, senza virgolette); pronuncia controllata sul DiPI e su Treccani,
  forme aggiunte a `pronuncia.tsv` l'8/12/2026 («méla», «màlum», «còprono», «nascóndono»).
- Revisione dell'8/12/2026 (teologo e verifica delle fonti): la frase sul gioco di parole latino *malum* è stata
  tolta, perché la fonte (Rutgers, Azzan Yadin-Israel) lo smentisce; ora il video dice che la mela arriva nei dipinti
  del Medioevo, forse per il latino *pomum* («frutto») diventato «mela» in francese antico. Le formule delle Ceneri sono
  dette come «un'eco» di Gn 3,19 (due formule possibili nel rito).
- `voce/N.wav`: voce gratuita Damien, scelta e allineata da `allinea.py` (tempi in `tempi.json`).
- `img/`: tagli 9:16 di opere di pubblico dominio da Wikimedia Commons (8/12/2026), scelti senza nudità esplicite:
  Lucas Cranach il Vecchio, *Adamo ed Eva*, 1526, Courtauld (File:Adam and Eve (UK CIA P-1947-LF-77).jpg: `cranach`,
  `albero`, `eva`); Albrecht Dürer, *Adamo ed Eva*, 1507, Prado (File:Albrecht Dürer - Adam and Eve (Prado).jpg:
  `adamo`); Domenichino, *Il rimprovero di Adamo ed Eva*, 1626, NGA, CC0 (File:Domenichino, The Rebuke of Adam and
  Eve, 1626, NGA 111718.jpg: `domenichino`, `dio`); Masaccio, *Cacciata dal Paradiso terrestre*, Cappella Brancacci
  (File:Expulsion from the Garden of Eden Masaccio Cappella Brancacci.jpg). Il «Peccato originale» di Michelangelo è
  stato scartato: su Commons c'è solo in bassa risoluzione.
- Musica: «Jul» di Scott Buckley, CC BY 4.0 (`../jul-scott-buckley.mp3`).
- Fonti: Bibbia CEI 2008, Gn 2-3; Papa Francesco, omelia a Lampedusa (8/7/2013) e omelia delle Ceneri (26/2/2020);
  libretto delle Ceneri 2024 (vatican.va); Rutgers University, «How the Forbidden Fruit Became an Apple».
- Ordine: `voce_riserva.py testo-voce.txt CARTELLA`, `allinea.py CARTELLA`, `rendi.py --parte=N --parti=3`,
  `audio.py`, ffmpeg (riga in testa a `rendi.py`).
