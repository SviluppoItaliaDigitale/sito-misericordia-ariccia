# Motore comune dei simulatori di guida 3D (Castelli Romani)

Motore per i simulatori della Misericordia di Ariccia e della Protezione Civile di Genzano. Il motore non contiene testi definitivi né numeri
veri dei mezzi: tutto sta nei file di dati (`dati/`), con valori segnaposto marcati PROVA o `stima: true`. Pagina di collaudo: `prova.html`
(non collegata al sito, `noindex`).

## Come si avvia
`<div id="gioco" class="mc-radice" data-base="./" data-missione="dati/missione-prova.json"></div>` e `js/prova.js` (modulo). Per un simulatore vero
si cambia `data-missione` e si aggiungono mezzi e missioni nei file di dati. Nessuno script o stile inline (CSP del sito), moduli ES con
percorsi relativi, Three.js r160 locale in `vendor/` (MIT, `vendor/README.md`). `?senzawebgl` forza la versione 2D (prova).

## File
- `js/util.js` generatore casuale con seme, memoria sul dispositivo, emettitore di eventi. `js/grafo.js` grafo stradale e A*.
- `js/mondo.js` costruisce il mondo da `mondo.json` (quote, strade, laghi, case e alberi, semafori, strisce, dossi, fermate).
- `js/fisica.js` fisica arcade (massa, potenza, frenata, sterzo, aderenza per superficie, ribaltamento, guado, comfort).
- `js/traffico.js` auto sulle corsie, semafori, pedoni alle strisce, autobus alla fermata, doppia fila, cantieri a senso alternato, soccorso in sirena, strade chiuse a seme.
- `js/scenario.js` meteo e ora (solo combinazioni valide di `meteo.json`), firma del caso e memoria degli ultimi 5 giochi. `js/punteggio.js` barra neutra, medaglie, record locale.
- `js/sim.js` simulazione completa senza disegno (missione, navigatore, collisioni, regole, fine). `js/main.js` ciclo di gioco.
- `js/render3d.js`, `js/veicolo3d.js` disegno 3D; `js/render2d.js` vista 2D, minimappa e mappa grande. `js/qualita.js` WebGL e qualità automatica.
- `js/guida.js` calcoli dell'aiuto alla guida (percorso dal punto attuale, svolte, semaforo davanti, incrocio libero, «che cosa fare adesso»): si usa solo con la sezione `guida`.
- `js/comandi.js` tastiera rimappabile, mouse, gamepad, touch. `js/audio.js` suoni sintetizzati e catena radio. `js/ui.js` interfaccia in DOM.
- `strumenti/genera-mondo.py` genera `dati/mondo.json` da `dati/sorgente/*` (dati OpenStreetMap, licenza ODbL, verificati il 17/12/2026).

## File di dati
- `mondo.json` comuni (quota, raggio, semaforo, grande), strade (polilinee reali ritagliate, `tipo` asfalto/bianca/vicolo, `stretta`), laghi, boschi,
  `punti` (sedi: Misericordia in Piazzale Aldo Moro ad Ariccia, Gruppo PC in Via Sicilia a Genzano; ospedali come «pronto soccorso» senza livelli),
  `scala_distanze` (distanze in scala ridotta, dichiarata), `attribuzione` ODbL, `palette`. `provvisorio: true` finché non lo conferma il geografo.
- `superfici.json` aderenza, resistenza, rugosità e tetto di velocità per superficie (stime di gioco), larghezze e limiti.
- `mezzi.json` `predefiniti` (stime) e `mezzi[]`: sagoma, misure, massa, potenza, trazione, baricentro, ribaltamento, `accesso` (asfalto/bianca/stretta/vicolo), `guado_max_m`, `luci_blu`, `livrea` (base, fasce, diagonali, scritte); `traffico`, `soccorso_traffico`.
- `regole.json` qualità (bassa, media, alta, regolazione automatica), comfort, punteggio e medaglie, tempo, modalità (`con-aiuto` senza sconfitta né cronometro, `libera`), fallimenti, guida assistita, traffico, camera, navigatore, `emergenza`.
- `meteo.json` meteo, ore, combinazioni valide con peso, superficie effettiva. `audio.json` volumi, sirena (indicativa, spenta di default), catena radio. `comandi.json` tasti, gamepad, touch (pulsanti da almeno 48 px).
- `testi.json` tutti i testi dell'interfaccia, della radio, dei finali (esito, momento, che cosa fare di diverso, perché con fonte, da ricordare), medaglie.
- `missione-prova.json` una missione: `mezzo`, `partenza.punto`, `meteo`, `carico_a_bordo`, `tempo`, `obiettivi[]` (sosta con `azione` carico/scarico), `messaggi{}` (chiamato, chiamante, corpo, attesa, chiusura), `eventi[]` (quando: inizio, obiettivo_completato; azioni: radio, testo, `abilita_urgente`), `zone[]` (fumo, acqua), `strade_chiuse`, `cantieri`, `doppia_fila`, `urgenteConsentito`, `azioni_punteggio`, `esito`.

## Codice della strada nel motore (parere dell'avvocato, 17/12/2026)
1. Sirena e lampeggiante sono due interruttori (`H`, `L`); la modalità emergenza (`sim.emergenza()`) vale solo con entrambi accesi e con `urgenteConsentito`; anche in deroga, il rosso o l'incrocio sopra `regole.emergenza.vel_incrocio_ms` è un errore.
2. `urgenteConsentito` per missione; se false, accendere sirena o lampeggiante registra l'errore A4. Si abilita con l'azione `abilita_urgente` (per la PC dopo l'evento della sala radio).
3. Traffico: con l'emergenza attiva le auto davanti accostano, il 10% sbaglia (`traffico.soccorso.probabilita_errore`); chi sta dietro non segue da presso.
4. Limiti ordinari, nessun bonus per superarli. 5. Controllo cinture prima della partenza (il mezzo resta fermo finché non è confermato); nessun importo di sanzioni. 6. Nessuna meccanica di regolazione del traffico.

## Aiuto alla guida (dal 02/01/2027): sezione `guida` in `regole.json`
Si accende solo se la modalità mette la sezione `guida` nel proprio `regole.json`; nel `regole.json` comune non c'è e senza di essa il motore si comporta come prima. La usa «Emergenza simulata» della Misericordia.
- **Visuali:** `viste` e `camere` (da dietro vicina e lontana, dal cofano, dall'alto), passaggio graduale o immediato con il movimento ridotto; in 2D direzione di marcia o nord in alto e `zoom2d`. Le scelte si ricordano sul dispositivo (chiave `guida`).
- **Dispositivi:** sirena (suono) e lampeggianti (luce) separati e sempre visibili; senza `urgenteConsentito` non si accendono (`dispositivo_negato`, nessun errore); `sim.spegniDispositivi()` li spegne e avvisa (`dispositivi_spenti`).
- **Semaforo rosso:** evento `rosso` con l'esito `rosso_consentito`, `rosso_veloce`, `rosso_occupato`, `rosso_senza_dispositivi`, `rosso_senza_urgenza`, `rosso_cantiere`; tutti tranne il primo sono errori con lo stesso nome (penalità in `punteggio.pulizia`, testo in `errori`). Vale a qualunque velocità e solo per il semaforo del braccio da cui si arriva. Chi arriva di traverso lascia libero l'incrocio al mezzo in emergenza, tranne i distratti.
- **Navigatore:** distanza lungo il percorso, prossima svolta, nastro blu sulla strada, destinazione gialla, mappa grande che inquadra il percorso (`zoom_mappa`, gioco fermo), ricalcolo (`ricalcolo`).
- **Testi:** sezione `guida` di `testi.json`; la frase di «Adesso» ha una chiave per ogni stato restituito da `adesso()`.
- **Agganci della modalità** in `avvia(radice, cfg)`: `tappa(sim)` dà titolo e luogo, `perche_spenti(sim)` il motivo del rifiuto. Azioni in più da dichiarare in `comandi.json`: `zoom_piu`, `zoom_meno`, `suggerimenti`, e nel gamepad `lampeggiante`, `camera`, `zoom_piu`, `zoom_meno`.

## Cruscotto facoltativo (dal 02/01/2027): sezione `cruscotto` in `regole.json`
Si accende solo se la modalità mette la sezione nel proprio `regole.json` (non dipende da `guida`): oggi «Emergenza simulata» e «Pronto intervento». `js/cruscotto.js`, prova `prova-cruscotto.mjs` nelle due modalità.
- **Tre stati** scelti dal pulsante «Cruscotto», dal tasto T o dal gamepad: spento, compatto, completo. `iniziale` dice da quale partire su telefono e computer; poi vale la scelta ricordata sul dispositivo (chiave `cruscotto`).
- **Dati veri della simulazione:** volante da `v.sterzo` per `volante_gradi` (destra = senso orario, anche in retromarcia), tachimetro da `|v.vel|`, spie freno e retromarcia, svolta e distanze dal navigatore, ultimo messaggio della radio. Le marce non sono simulate, quindi non compaiono.
- **Nessun comando doppio:** la fila dei pulsanti si sposta nella plancia e torna al suo posto da spento; la scena finisce dove comincia la plancia, che non copre la strada.
- **Per mezzo:** `predefinito` e `famiglie` (campo `famiglia` di `mezzi.json`): `plancia` (`auto`, `furgone`, `fuoristrada`, `camion`), `razze` (2, 3, 4), `volante_gradi`. Il disegno è stilizzato e senza marchi.
- La modalità dichiara l'azione `cruscotto` (tasti e gamepad) nel proprio `comandi.json`. I testi stanno in `testi.json`, sezione `cruscotto`.

## Da fare
Contenuti veri (mappe e missioni dei due siti, mezzi reali, testi, fonti dei finali), voci registrate al posto della voce a sillabe, taratura all'ascolto dei suoni, revisione del mondo da parte del geografo-cartografo, prova su telefoni veri.
