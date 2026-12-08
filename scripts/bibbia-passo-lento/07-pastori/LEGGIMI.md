# La Bibbia a passo lento: «Come ci arrivano i pastori?»

Video verticale di circa un minuto sui pastori nel Vangelo di Luca (Lc 2,8-20), per il sito (news del 24 dicembre
2026, vigilia di Natale) e per i social della Misericordia. Non ha numero di episodio: esce prima dei Magi, che nel
video portano già il numero 2.

- `testo.txt`: le frasi dei sottotitoli; `testo-voce.txt`: le stesse frasi per la voce (senza virgolette).
  Controllate sul DiPI con `controlla_pronuncia.py` di `assistente-personale` (righe nuove in `pronuncia.tsv`
  l'8/12/2026). Testo rivisto l'8/12/2026 dal teologo e dal verificatore delle fonti.
- `voce/N.wav`: voce gratuita **Damien** (`voce_riserva.py`, 3 riprese per frase), scelta e rifilata da `allinea.py`.
  Ordine: `voce_riserva.py testo-voce.txt CARTELLA --riprese 3`, `allinea.py CARTELLA`, `rendi.py --parte=N --parti=3`,
  `audio.py`, ffmpeg (riga in testa a `rendi.py`).
- `img/`: immagini illustrative generate con Canva l'8/12/2026 (gratuite, nella quota del piano), scaricate a piena
  risoluzione dalla tela di lavoro e risalvate senza metadati. Controllate ingrandite: mani, volti, tetti piatti,
  nessuna aureola. L'angelo è stato rifatto senza aureola; in `corsa.jpg` è stata tolta dal cielo una stella
  luminosa (la stella è dei Magi, non dei pastori), coprendola con un pezzo di cielo vicino.
- Musica: «Jul» di Scott Buckley, CC BY 4.0 (`../jul-scott-buckley.mp3`).
- Fonti: Bibbia CEI 2008, Lc 2,8-20 (bibbiaedu.it); Papa Francesco, omelia della notte di Natale, 24 dicembre 2016
  (vatican.va).

## Pronuncia (8/12/2026)
Correzioni dopo l'ascolto di Alessandro: «Rallègrati» con l'accento sulla e, «pastori» con la o chiusa, «questo/quello/queste» con la u che si sente. La voce Damien chiude la o solo con il circonflesso (pastôri, nel dizionario pronuncia.tsv) e tende a perdere la u di «qu»: in testo-voce.txt si scrive «cuésto» o «qüello» e si sceglie la ripresa in cui la u c'è (salita della seconda formante all'attacco della vocale). «Questa ragazza» non usciva mai bene: la frase dice «il sì di Maria». I video si chiamano ora -2.mp4.
