# La Bibbia a passo lento: «Che cosa vuol dire essere sale?»

Video verticale di circa un minuto su Mt 5,13-16 (il sale della terra e la luce del mondo), per il sito (news del
23/1/2027) e per i social della Misericordia. Procedura: `docs/bibbia-passo-lento.md`.

- `testo.txt`: le frasi dei sottotitoli; `testo-voce.txt`: le stesse frasi per la voce (senza virgolette, accenti per
  la voce). Testo rivisto il 21/12/2026 dal teologo (approvato; frase del Papa introdotta con «commentando questo
  brano») e dal verificatore delle fonti (tutte le citazioni esatte parola per parola). La citazione di Mt 5,16 è
  divisa in due frasi (7 e 8) per stare in tre righe di sottotitoli.
- Pronuncia controllata sul DiPI con `controlla_pronuncia.py` e l'agente `controllo-pronuncia` il 21/12/2026: 38 righe
  nuove in `pronuncia.tsv` di `assistente-personale`. Per la voce: «diciéva» (con «dicéva» Damien diceva «di Seva» in
  tutte e tre le riprese), «sale, e luce» (senza virgola il riconoscitore sentiva «sale il luce»), «cuésto», «cuàndo».
  O chiuse misurate con `misura_vocali.py` (chiusa se F1 sotto 470 Hz): sapôre 396-419 Hz, mônte 228 e 173 Hz,
  allôra 469 Hz, ancôra 405 Hz, nascôsta 354 Hz; restano di poco sopra soglia in tutte le riprese provate «môndo»
  (524 Hz) e «sôtto» (574 Hz), da far ascoltare ad Alessandro.
- `voce/N.wav`: voce gratuita **Damien** (`voce_riserva.py`; 3 riprese per frase, 4-5 per le frasi 6, 7, 10 e 11
  rifatte), scelta e rifilata da `allinea.py` (fedeltà fra 0,98 e 1,00).
- `img/`: quattro immagini illustrative generate con Canva il 21/12/2026 (gratuite, nella quota del piano), scaricate
  a piena risoluzione dalla tela di lavoro e risalvate senza metadati: monte, sale, luce, accoglienza. Controllate
  ingrandite (mani, piedi, volti, tetti, nessuna aureola né scritta). `monte.jpg` è ritagliata di 62×110 px in basso a
  destra e riportata a 1152×2048 per togliere il segno a stella che Canva aveva lasciato nell'angolo.
- Musica: «Jul» di Scott Buckley, CC BY 4.0 (`../jul-scott-buckley.mp3`).
- Fonti: Bibbia CEI 2008, Mt 5 con le note (bibbiaedu.it); Papa Francesco, Angelus del 9/2/2020 (vatican.va), letti il
  21/12/2026.
- Ordine: `voce_riserva.py testo-voce.txt CARTELLA --riprese 3`, `allinea.py CARTELLA`, `rendi.py --parte=N --parti=3`
  (N = 0, 1, 2), `audio.py`, ffmpeg (riga in testa a `rendi.py`).
