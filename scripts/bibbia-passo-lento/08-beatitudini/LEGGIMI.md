# La Bibbia a passo lento: «Beati i poveri: davvero?»

Video verticale di circa un minuto e un quarto sulle Beatitudini (Mt 5,1-12), per il sito (news del 16/1/2027) e per
i social della Misericordia.

- `testo.txt`: le frasi dei sottotitoli; `testo-voce.txt`: le stesse frasi per la voce (senza virgolette). Testo
  rivisto l'8/12/2026 dal teologo (frasi 1, 5, 6, 10 e 11 corrette: «poveri in spirito» è di Matteo, la povertà in
  spirito è mettere la sicurezza in Dio, la consolazione viene da Dio) e dal verificatore delle fonti.
- Pronuncia controllata sul DiPI con `controlla_pronuncia.py` e l'agente `controllo-pronuncia` l'8/12/2026: 33 righe
  nuove in `pronuncia.tsv` di `assistente-personale`. «discepoli» si scrive per la voce «disciépoli»: con «discépoli»
  Damien diceva «dissépoli» in tutte e tre le riprese. Le o chiuse (côme, mônte, bisôgno, dôve, allôra, operatôri,
  misericordiôsi) misurate con `misura_vocali.py`: F1 fra 336 e 458 Hz, tutte chiuse.
- `voce/N.wav`: voce gratuita **Damien** (`voce_riserva.py`, 3 riprese per frase), scelta e rifilata da `allinea.py`.
  Il venv della voce vuole `transformers<5` (con la 5 XTTS si ferma con «get_seq_length»).
- `img/`: cinque immagini illustrative generate con Canva l'8/12/2026 (gratuite, nella quota del piano), scaricate a
  piena risoluzione dalla tela di lavoro e risalvate senza metadati: monte, ascolto, pianto, misericordia, pace.
  Controllate ingrandite (mani, volti, tetti piatti, nessuna aureola né scritta). La prima `pace.jpg` (abbraccio) è
  stata rifatta perché aveva una mano in più; quella nuova è una stretta di mano.
- Musica: «Jul» di Scott Buckley, CC BY 4.0 (`../jul-scott-buckley.mp3`), qui a volume 0,035 invece di 0,07: con 0,07
  nel 5% dei momenti la voce stava solo 10,7 dB sopra la musica (ora 16,8 dB; a metà dei momenti 31,7 dB).
- Fonti: Bibbia CEI 2008, Mt 5 con le note (bibbiaedu.it); Papa Francesco, udienze generali del 29/1/2020 e del
  5/2/2020 (vatican.va), letti l'8/12/2026.
- Ordine: `voce_riserva.py testo-voce.txt CARTELLA --riprese 3`, `allinea.py CARTELLA`, `rendi.py --parte=N --parti=3` (N = 0, 1, 2),
  `audio.py`, ffmpeg (riga in testa a `rendi.py`).
