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

## Da fare
Contenuti veri (mappe e missioni dei due siti, mezzi reali, testi, fonti dei finali), voci registrate al posto della voce a sillabe, taratura all'ascolto dei suoni, revisione del mondo da parte del geografo-cartografo, prova su telefoni veri.
