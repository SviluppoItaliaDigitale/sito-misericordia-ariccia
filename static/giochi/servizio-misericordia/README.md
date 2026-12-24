# Servizio con i nostri mezzi: simulatore di guida

Modalità «Servizio» del motore comune dei simulatori (`../motore-castelli/`). Pagina di prova non collegata al sito: noindex, nessuno script o stile inline, nessuna dipendenza esterna.

## Che cosa contiene
- `index.html`, `servizio.css`, `js/servizio.js`: pagina, stili e logica della modalità (scheda della sala radio, controlli prima della partenza, attrezzatura, passi sul posto).
- `js/generatore.js`: genera un servizio dal seme (sempre nuovo, sempre risolvibile). Non usa il DOM: si prova da Node.
- `dati/mezzi.json`, `dati/regole.json`, `dati/testi.json`: dati propri della modalità, fusi sopra quelli comuni.
- `prove/prova-semi.mjs`: prova da Node. `node prove/prova-semi.mjs [semi=1000] [partite=12]` genera i servizi, controlla risolvibilità e varietà, poi gioca alcune partite complete con un pilota automatico.
- `prove/prova-accessibilita.cjs`: prova con Playwright (serve `static/` in locale). Controlla Spazio sui pulsanti, Esc e Tab nei dialoghi, focus che torna al suo posto, tasti di gioco fermi con un pannello aperto e una sola regione di annuncio; esce con errore se qualcosa non va.
- `js/partenza.js`: il pulsante «Parti» della scheda iniziale, usato anche da Emergenza simulata; resta in vista, dice quanti controlli mancano e porta al primo.
- `prove/prova-telefono.cjs`: prova da telefono di Servizio ed Emergenza simulata (partenza col tocco, comandi di guida mai coperti), anche nella CI.

## Che cosa è provvisorio
- Misure, masse e prestazioni dei mezzi sono stime di gioco.
- Le livree sono ricopiate dalle foto pubblicate dalla Misericordia (inaugurazione del 13/06/2026 e altre), senza i marchi degli sponsor. Nessuna targa, nessun marchio di aziende; il logo della Misericordia è solo il file originale del sito.
- Soglie di comfort e pesi del punteggio sono regole di gioco dichiarate.
- Indirizzi privati, strutture non ospedaliere e persone sono di fantasia; gli ospedali sono quelli veri del mondo di gioco.
- Procedure di servizio (aggancio della carrozzina, consegna al reparto, ricevuta): da confermare con la Misericordia.

## Scelte di gioco dichiarate
- Le due ambulanze hanno accesso `vicolo: true`: la sede della Misericordia sta su un arco di tipo «vicolo» del grafo OSM e con accesso solo asfalto non potrebbero uscire. È una scelta di gioco: gli indirizzi di ritiro possono quindi trovarsi su strade strette.
- Tutti i mezzi hanno lampeggianti e sirena (`luci_blu: true`); in Servizio, essendo servizi programmati, usarli è l'errore A4 (art. 177 CdS) e il finale lo spiega.
- Il logo è il file originale `static/img/loghi/mise-triangolo.png`, usato senza modifiche (percorso relativo a `motore-castelli/js/veicolo3d.js`); le prove locali vanno servite dalla cartella `static`.

## Come si prova in locale
`python3 -m http.server 8881 --bind 127.0.0.1` dalla cartella `static`, poi `http://127.0.0.1:8881/giochi/servizio-misericordia/index.html` (aggiungere `?senzawebgl` per la vista 2D).
