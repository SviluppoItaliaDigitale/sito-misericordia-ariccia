# Giochi in parallelo con la Protezione Civile di Genzano

I giochi di `/giochi/infanzia/`, `/giochi/primaria/` e `/giochi/ragazzi/` nascono nel repository `sito-pc-genzano` (stesso autore, CC BY-NC-SA 4.0) e arrivano qui con gli adattamenti della Misericordia (Alessandro, 24/12/2026: «Ah anche gli aggiornamenti, devono andare in parallelo!!»).

- **Dal 25/12/2026 arrivano anche** le attività di [Abili a Proteggere](https://www.misericordia-ariccia.it/abili-a-proteggere/) (`static/abili-a-proteggere/`) e le tabelle di comunicazione con i simboli (`data/tabelle_caa.json`, mostrate da `/strumenti/tabelle-comunicazione/`). Scena e simbolo di ogni attività arrivano dall'originale; la veste è in `misericordia.css`.
- **La città dell'emergenza** (`/giochi/citta-dell-emergenza/`, dal 28/12/2026) è un gioco a tutto schermo con la sua impaginazione (`AUTONOMI` in `importa.py`): non prende testata, copertina e veste comuni. Colori, Montserrat, testi e collegamenti della Misericordia stanno in `personalizzazioni.json`.
- **Si modificano solo nell'originale.** Entro circa due ore `.github/workflows/gemello-pc.yml` li importa, li prova e li pubblica. A mano: Actions → «Giochi: aggiornamenti dalla Protezione Civile» → Run workflow.
- **Mai a mano nei file importati** (elencati con l'impronta in `ELENCO.txt`): lo ferma `importa.py --integri` su ogni PR.
- **Gli adattamenti** stanno in `personalizzazioni.json` (testi e giochi esclusi, con il motivo), `testata.html`, `piede.html`, `barra-basso.html` e `misericordia.css`. Se nell'originale cambia un testo personalizzato, l'importazione si ferma e apre una issue: si rilegge e si aggiorna la coppia.
- **La veste è della Misericordia** (Alessandro, 24/12/2026: «Visto che il sito della misericordia non deve essere conforme Agid, puoi fare le grafiche ultra professionali»): copertina a tutto schermo, pannello di gioco sopra l'ambiente, vetrine con le copertine, in `misericordia.css` e `veste.js`. La pagina `/giochi/` si compila con `data/giochi.yaml` e `static/giochi/vetrina.css`. Restano dovuti contrasto leggibile, tastiera e movimento ridotto.
- **Voci registrate di nuovo**: quando cambia un testo letto ad alta voce, il file nostro sta in `proprie/` con lo stesso percorso e prende il posto di quello originale (oggi il luogo 24 di «La città dell'emergenza», «Volontari della Misericordia»).
- **PDF da stampare con il nostro stemma**: anche questi stanno in `proprie/` con lo stesso percorso (oggi il kit A4 e il tabellone A3 di «Il giro dell'emergenza»). Se nell'originale cambiano carte, regole o anno, si rigenerano con `scripts/giro-emergenza/genera.py` di `sito-pc-genzano` e il nostro file ente.
- **Il puzzle** («Puzzle delle emergenze», `/giochi/primaria/puzzle-emergenze/`, dal 01/01/2027) è diviso in due: pagina, stile, motore e prove arrivano dall'originale; `ente/` (otto scene, testi, fonti, colori, cornice) e `img/copertina.jpg` sono solo nostri e stanno in `proprie/`. Lo dice la chiave `pacchetti` di `personalizzazioni.json`. `importa.py` non legge mai quei percorsi dall'originale, si ferma se il nostro pacchetto è incompleto o non porta `id: 'misericordia-ariccia'`, e se l'originale non ha ancora il gioco lascia com'è quello già pubblicato. Le scene si cambiano in `scripts/puzzle-emergenze/scene_misericordia.py` e si rigenerano con il comando scritto in testa a quel file.
- **I fatti su Genzano restano di Genzano** (zona sismica, lago, date del grave pericolo di incendio): non si trasformano in fatti su Ariccia senza una fonte.
- **La Protezione Civile ha il suo ambiente dei giochi** (dal 25/12/2026: `ambiente.css`, `ambiente.js`, `scheda.jpg`), ispirato a questa veste: lo script non lo importa e toglie i richiami dalle pagine.
- Lo script toglie anche le statistiche di visita, le diciture sull'origine delle immagini e gli script dentro le pagine, che la CSP non ammette.

```bash
python3 scripts/gemello-pc/importa.py ../sito-pc-genzano              # importa
python3 scripts/gemello-pc/importa.py ../sito-pc-genzano --controlla  # dice solo che cosa cambierebbe
node scripts/gemello-pc/prova.cjs CARTELLA_DEL_SITO_COSTRUITO         # prova con la CSP vera, PC e telefono
```
