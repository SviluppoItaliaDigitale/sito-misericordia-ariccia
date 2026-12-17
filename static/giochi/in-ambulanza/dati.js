/* In ambulanza: dati del gioco, separati dal codice per la revisione.
   Tutto ciò che è "fatto" (luoghi, regole, servizi) è nel file FONTI.md con fonte e data di verifica.
   Tempi, distanze, guasti e situazioni sono INVENTATI per il gioco: sono semplificati e non
   sostituiscono la formazione dei volontari. JavaScript entro ECMAScript 2018. */
(function (g) {
  'use strict';

  var DATI = {};

  /* Turno di gioco: dalle 07:00 alle 13:00 (minuti dalla mezzanotte). */
  DATI.TURNO = { inizio: 7 * 60, fine: 13 * 60 };

  /* Mappa stilizzata (non in scala). x e y vanno da 0 a 100.
     Gli ospedali sono quelli della ASL Roma 6 verificati (vedi FONTI.md). */
  DATI.LUOGHI = {
    sede:    { nome: 'Sede della Misericordia', breve: 'Sede', comune: 'Ariccia', x: 40, y: 40, tipo: 'sede' },
    ariccia: { nome: 'Ariccia', breve: 'Ariccia', comune: 'Ariccia', x: 54, y: 60, tipo: 'comune' },
    albano:  { nome: 'Albano Laziale', breve: 'Albano', comune: 'Albano Laziale', x: 22, y: 54, tipo: 'comune' },
    gandolfo:{ nome: 'Castel Gandolfo', breve: 'C. Gandolfo', comune: 'Castel Gandolfo', x: 30, y: 24, tipo: 'comune' },
    genzano: { nome: 'Genzano di Roma', breve: 'Genzano', comune: 'Genzano di Roma', x: 70, y: 68, tipo: 'comune' },
    nemi:    { nome: 'Nemi', breve: 'Nemi', comune: 'Nemi', x: 88, y: 46, tipo: 'comune' },
    rocca:   { nome: 'Rocca di Papa', breve: 'Rocca di Papa', comune: 'Rocca di Papa', x: 60, y: 22, tipo: 'comune' },
    marino:  { nome: 'Marino', breve: 'Marino', comune: 'Marino', x: 9, y: 32, tipo: 'comune' },
    ocastelli: { nome: 'Ospedale dei Castelli', breve: 'Osp. Castelli', comune: 'Ariccia', x: 36, y: 78, tipo: 'ospedale' },
    frascati:  { nome: 'Ospedale San Sebastiano (Frascati)', breve: 'Osp. Frascati', comune: 'Frascati', x: 46, y: 6, tipo: 'ospedale' },
    velletri:  { nome: 'Ospedale Colombo (Velletri)', breve: 'Osp. Velletri', comune: 'Velletri', x: 88, y: 90, tipo: 'ospedale' }
  };

  /* Strade della mappa stilizzata. */
  DATI.STRADE = [
    ['sede', 'ariccia'], ['sede', 'albano'], ['ariccia', 'albano'], ['ariccia', 'genzano'],
    ['ariccia', 'ocastelli'], ['albano', 'ocastelli'], ['albano', 'gandolfo'], ['gandolfo', 'marino'],
    ['gandolfo', 'rocca'], ['marino', 'frascati'], ['rocca', 'frascati'], ['rocca', 'nemi'],
    ['rocca', 'sede'], ['genzano', 'nemi'], ['genzano', 'velletri'], ['ocastelli', 'genzano'],
    ['nemi', 'velletri'], ['marino', 'albano']
  ];

  /* Comuni dove possono stare le abitazioni e le strutture sanitarie generiche. */
  DATI.COMUNI = ['ariccia', 'albano', 'gandolfo', 'genzano', 'nemi', 'rocca', 'marino'];
  DATI.OSPEDALI = ['ocastelli', 'frascati', 'velletri'];

  DATI.METEO = [
    { id: 'sereno',  nome: 'Sereno',  molt: 1.0, peso: 5, nota: 'Strade asciutte, buona visibilità.' },
    { id: 'pioggia', nome: 'Pioggia', molt: 1.2, peso: 3, nota: 'Strade bagnate: si va più piano.' },
    { id: 'nebbia',  nome: 'Nebbia',  molt: 1.3, peso: 2, nota: 'Visibilità ridotta: servono prudenza e distanza.' }
  ];

  /* Traffico: ogni turno ne ha da 1 a 3 su comuni diversi (rallenta tutte le strade di quel comune). */
  DATI.TRAFFICO = [
    { id: 'mercato', testo: 'Mercato in centro a {L}', molt: 1.6 },
    { id: 'lavori',  testo: 'Lavori con senso unico alternato a {L}', molt: 1.5 },
    { id: 'evento',  testo: 'Evento in piazza a {L}: strade chiuse in centro', molt: 1.7 },
    { id: 'scuola',  testo: 'Uscita da scuola a {L}', molt: 1.35 }
  ];

  /* Controllo dell'ambulanza. Elenco generico e prudente: nessun numero di normativa.
     Ogni voce ha uno stato "ok" e uno o più possibili problemi.
     blocca: servizio che non si può fare finché il problema c'è (tag dei requisiti dei servizi).
     grave: se non lo risolvi o non lo segnali, pesa sulla sicurezza. */
  DATI.DOTAZIONI = [
    { id: 'ossigeno', nome: 'Bombola dell\'ossigeno', ok: 'Il manometro indica la bombola piena.',
      problemi: [{ t: 'Il manometro è quasi a fondo scala: la bombola è quasi vuota.', blocca: 'ossigeno', grave: true, fix: 'Sostituisci la bombola con una piena', min: 8 }] },
    { id: 'dae', nome: 'Defibrillatore (DAE)', ok: 'Indicatore verde, elettrodi con data valida.',
      problemi: [
        { t: 'Gli elettrodi riportano una data di scadenza già passata.', blocca: 'dae', grave: true, fix: 'Sostituisci gli elettrodi con quelli di scorta', min: 4 },
        { t: 'L\'indicatore del DAE segnala che la batteria va controllata.', blocca: 'dae', grave: true, fix: 'Sostituisci la batteria con quella di scorta', min: 6 }
      ] },
    { id: 'guanti', nome: 'Guanti monouso', ok: 'Scatole piene, tutte le taglie.',
      problemi: [
        { t: 'La scatola è vuota.', blocca: '', grave: true, fix: 'Rifornisci dal magazzino', min: 3 },
        { t: 'Mancano le taglie più piccole.', blocca: '', grave: false, fix: 'Rifornisci dal magazzino', min: 3 }
      ] },
    { id: 'barella', nome: 'Barella e aggancio al vano', ok: 'La barella scatta e resta bloccata.',
      problemi: [{ t: 'La barella non scatta nel sistema di bloccaggio: non è fissata al vano.', blocca: 'barella', grave: true, fix: 'Riposiziona la barella e verifica lo scatto', min: 3 }] },
    { id: 'cinture', nome: 'Cinture della barella e dei sedili', ok: 'Cinture integre e complete.',
      problemi: [{ t: 'Una cintura della barella è consumata e non chiude bene.', blocca: 'barella', grave: true, fix: 'Sostituisci la cintura con quella di scorta', min: 4 }] },
    { id: 'sedia', nome: 'Sedia portantina', ok: 'Ruote e freni funzionano.',
      problemi: [{ t: 'Il freno di una ruota non tiene.', blocca: 'sedia', grave: true, fix: 'Cambia con la sedia di scorta', min: 5 }] },
    { id: 'medicazione', nome: 'Kit di medicazione', ok: 'Materiale completo e con date valide.',
      problemi: [{ t: 'Garze e cerotti hanno la data di scadenza passata.', blocca: '', grave: false, fix: 'Sostituisci con materiale in corso di validità', min: 5 }] },
    { id: 'disinfettante', nome: 'Disinfettante e salviette', ok: 'Prodotti presenti.',
      problemi: [{ t: 'Il disinfettante è finito.', blocca: '', grave: true, fix: 'Rifornisci dal magazzino', min: 3 }] },
    { id: 'lenzuolini', nome: 'Lenzuolini e coperte monouso', ok: 'Scorte presenti.',
      problemi: [{ t: 'I lenzuolini monouso sono finiti.', blocca: '', grave: false, fix: 'Rifornisci dal magazzino', min: 3 }] },
    { id: 'rifiuti', nome: 'Contenitore dei rifiuti sanitari', ok: 'Contenitore vuoto e sacchetti di scorta.',
      problemi: [{ t: 'Il contenitore è pieno.', blocca: '', grave: false, fix: 'Svuota e sostituisci come da procedura', min: 4 }] },
    { id: 'vano', nome: 'Pulizia del vano sanitario', ok: 'Vano pulito e in ordine.',
      problemi: [{ t: 'Il vano è sporco dal turno precedente.', blocca: '', grave: false, fix: 'Lo sistemerai con l\'igienizzazione', min: 0 }] },
    { id: 'luci', nome: 'Luci e frecce', ok: 'Tutte le luci funzionano.',
      problemi: [{ t: 'Una freccia posteriore non si accende.', blocca: 'guida', grave: true, fix: 'Sostituisci la lampadina', min: 6 }] },
    { id: 'gomme', nome: 'Pneumatici', ok: 'Pneumatici in ordine.',
      problemi: [{ t: 'Uno pneumatico sembra sgonfio.', blocca: 'guida', grave: true, fix: 'Gonfia e controlla di nuovo', min: 7 }] },
    { id: 'carburante', nome: 'Carburante', ok: 'Serbatoio a un buon livello.',
      problemi: [{ t: 'La spia della riserva è accesa.', blocca: '', grave: false, fix: 'Fai rifornimento ora', min: 10, carburante: true }] },
    { id: 'radio', nome: 'Telefono e radio di servizio', ok: 'Carichi e funzionanti.',
      problemi: [{ t: 'Il telefono di servizio è scarico.', blocca: '', grave: true, fix: 'Metti in carica e prendi il caricatore da auto', min: 3 }] },
    { id: 'documenti', nome: 'Fogli di servizio e documenti', ok: 'Tutto a bordo.',
      problemi: [{ t: 'Mancano i fogli di servizio.', blocca: '', grave: false, fix: 'Prendi una copia dalla sede', min: 2 }] }
  ];

  /* Passaggi dell'igienizzazione in un ordine generale di buona pratica (non da una fonte letta: vedi FONTI.md). Il gioco non toglie punti per l'ordine. */
  DATI.IGIENE = [
    'Indossa i guanti monouso',
    'Togli rifiuti e materiali monouso usati',
    'Pulisci le superfici dallo sporco visibile',
    'Disinfetta con il prodotto adatto, rispettando il tempo di posa',
    'Lascia asciugare e rimetti materiale pulito',
    'Togli i guanti e lavati le mani'
  ];

  DATI.SPORCO = [
    'Sul pavimento del vano c\'è del fango portato dalle scarpe.',
    'Sul ripiano ci sono carta e un guanto lasciati dal turno prima.',
    'Il piano della barella ha segni di polvere.',
    'Le maniglie del vano sono appannate di impronte.'
  ];

  /* Tipi di servizio (voci dei servizi reali della Misericordia: vedi FONTI.md). */
  DATI.TIPI = {
    dimissione:    { nome: 'Dimissione ospedaliera', corto: 'Dimissione', carico: [14, 22], scarico: 8 },
    trasferimento: { nome: 'Trasferimento tra strutture', corto: 'Trasferimento', carico: [14, 20], scarico: 8 },
    dialisi:       { nome: 'Trasporto per terapia ricorrente (dialisi)', corto: 'Dialisi', carico: [8, 14], scarico: 6 },
    visita:        { nome: 'Visita o esame programmato', corto: 'Visita', carico: [8, 14], scarico: 6 },
    evento:        { nome: 'Assistenza sanitaria a un evento', corto: 'Evento', carico: [0, 0], scarico: 0 },
    attivazione:   { nome: 'Attivazione della centrale', corto: 'Attivazione', carico: [0, 0], scarico: 0 }
  };

  DATI.EVENTI = [
    'Gara podistica', 'Sagra di paese', 'Concerto in piazza', 'Saggio di danza', 'Processione',
    'Partita di calcio giovanile', 'Manifestazione sportiva'
  ];

  DATI.INIZIALI = ['A.B.', 'C.D.', 'E.F.', 'G.L.', 'M.R.', 'P.S.', 'T.V.', 'N.O.', 'B.Z.', 'F.G.', 'L.M.', 'S.T.'];

  /* Situazioni con scelta. quando: dove compaiono. per: a quali servizi.
     s = valore per la sicurezza, c = per la cura della persona (0-100).
     Le opzioni vengono mescolate a ogni partita. */
  var T = ['dimissione', 'trasferimento', 'dialisi', 'visita'];
  DATI.SCENARI = [
    { id: 'presentazione', quando: 'ritiro', per: T,
      testo: 'Arrivi dalla persona che devi accompagnare. Come ti presenti?',
      opz: [
        { t: 'Ti presenti con il nome e dici che sei della Misericordia, spieghi cosa farete e chiedi come preferisce essere aiutata o aiutato.', c: 100, d: 'Presentarsi, spiegare che cosa si farà e chiedere come preferisce essere aiutata o aiutato.', fb: 'Spiegare e chiedere mette la persona a suo agio: è il primo passo della cura.' },
        { t: 'Prendi subito la barella o la carrozzina e cominci, per fare presto.', c: 20, min: -2, fb: 'Spiegare e chiedere mette la persona al centro: risparmiare due minuti qui costa in fiducia.' },
        { t: 'Parli solo con il familiare, come se la persona non ci fosse.', c: 0, fb: 'La persona trasportata è lei: si parla con lei, prima di tutto.' }
      ] },
    { id: 'identita', quando: 'ritiro', per: T,
      testo: 'Prima di caricare vuoi essere sicuro di accompagnare la persona giusta nel posto giusto.',
      opz: [
        { t: 'Controlli nome e destinazione sul foglio di servizio e chiedi alla persona di confermarli.', s: 100, c: 80, min: 1, fb: 'Un controllo di un minuto evita errori di persona e di destinazione.' },
        { t: 'Dai per scontato: c\'è una sola persona che aspetta.', s: 30, fb: 'Un controllo di un minuto aiuta a non confondere persona o destinazione.' },
        { t: 'Chiedi al familiare cosa ha la persona, "per capire meglio".', c: 15, fb: 'Per il trasporto servono i dati del foglio di servizio, non la storia clinica.' }
      ] },
    { id: 'ascensore', quando: 'ritiro', per: ['dimissione', 'dialisi', 'visita', 'trasferimento'], serve: ['barella', 'sedia'],
      testo: 'L\'ascensore è fuori servizio e la persona è al secondo piano.',
      opz: [
        { t: 'Chiami la sede per avere un altro volontario e usi la sedia portantina o gli ausili adatti per le scale.', s: 100, c: 80, min: 10, d: 'Chiedere alla sede un altro volontario e usare la sedia portantina o gli ausili adatti.', fb: 'Con più persone e gli ausili giusti si evitano cadute e dolori. Costa tempo, ma è la scelta corretta.' },
        { t: 'Scendete in due con la barella per le scale senza ausili, per non perdere tempo.', s: 0, c: 20, min: 2, rischio: 'A2', fb: 'Senza ausili adatti si rischia di far cadere la persona e di farvi male.' },
        { t: 'Dici alla persona di scendere a piedi appoggiandosi al corrimano.', s: 10, c: 0, rischio: 'A2', fb: 'Chi viene accompagnato con un mezzo sanitario non va fatto camminare per recuperare tempo.' }
      ] },
    { id: 'nonpronto', quando: 'ritiro', per: ['dimissione', 'trasferimento'],
      testo: 'Sei in reparto: la dimissione non è ancora pronta, mancano ancora dei documenti.',
      opz: [
        { t: 'Chiedi al personale quanto servirà, avvisi la sede e aspetti senza intralciare.', s: 80, c: 100, min: 15, fb: 'Aspettare e avvisare è giusto: la persona non si porta via senza i documenti.' },
        { t: 'Porti via la persona senza i documenti, per non perdere tempo.', s: 0, c: 20, fb: 'Senza documenti la destinazione non può accoglierla in modo corretto.' },
        { t: 'Vai a fare un altro servizio e torni più tardi, senza dire niente.', s: 40, c: 10, min: 25, fb: 'Avvisare lascia la persona e il reparto con una risposta.' }
      ] },
    { id: 'familiare', quando: 'ritiro', per: T,
      testo: 'Un familiare chiede di venire con voi sull\'ambulanza.',
      opz: [
        { t: 'Se è previsto e c\'è un posto con cintura, sì; altrimenti spieghi con gentilezza dove ritrovarvi.', s: 100, c: 100, fb: 'Chiaro, gentile e sicuro: nessuno viaggia senza un posto con cintura.' },
        { t: 'Lo fai salire in piedi vicino alla barella: lo vuole tanto.', s: 0, c: 40, fb: 'Chi sta in piedi su un mezzo in movimento si può fare male.' },
        { t: 'Dici di no in modo brusco, senza spiegare.', c: 20, fb: 'Il rifiuto può essere giusto, ma va spiegato con rispetto.' }
      ] },
    { id: 'conoscente', quando: 'ritiro', per: T,
      testo: 'Una persona che dice di essere un conoscente ti chiede in quale ospedale va e perché.',
      opz: [
        { t: 'Spieghi con gentilezza che non puoi dare informazioni: può chiedere alla persona o ai suoi familiari.', c: 100, fb: 'Dove si va e perché riguarda la salute della persona: non spetta a te dirlo.' },
        { t: 'Gli dici ospedale e motivo: tanto è un conoscente.', c: 0, fb: 'Non si può sapere chi è davvero. La riservatezza vale con tutti.' },
        { t: 'Fingi di non aver sentito e vai avanti.', c: 45, fb: 'Meglio rispondere con gentilezza che ignorare.' }
      ] },
    { id: 'aggancio', quando: 'ritiro', per: T, serve: ['barella'],
      testo: 'Carichi la barella: non senti lo scatto dell\'aggancio.',
      opz: [
        { t: 'Ti fermi, riapri, riagganci e verifichi lo scatto prima di partire.', s: 100, min: 3, fb: 'Prima di partire la barella deve essere ben fissata: ogni volta.' },
        { t: 'Parti piano: dovrebbe tenere.', s: 0, rischio: 'A1', fb: 'Una barella non bloccata in frenata diventa un pericolo per tutti.' },
        { t: 'Chiedi alla persona se sente movimenti strani.', s: 20, rischio: 'A1', fb: 'Non è la persona a dover controllare la sicurezza.' }
      ] },
    { id: 'partenza', quando: 'ritiro', per: T,
      testo: 'La persona è sistemata. Cosa controlli prima di muovere il mezzo?',
      opz: [
        { t: 'Controlli cinture, ancoraggi e porte chiuse, e dici alla persona che state partendo.', s: 100, c: 70, min: 1, fb: 'Il giro di controllo prima di partire dura un minuto e previene molti guai.' },
        { t: 'Solo che le porte siano chiuse.', s: 40, fb: 'Le porte non bastano: anche cinture e ancoraggi contano.' },
        { t: 'Niente: se c\'è qualcosa lo si vede alla prima curva.', s: 0, fb: 'Il controllo si fa prima, non dopo la prima curva.' }
      ] },
    { id: 'guanti', quando: 'ritiro', per: T,
      testo: 'Hai appena aiutato la persona a sistemarsi. Ora tocchi volante e radio.',
      opz: [
        { t: 'Cambi i guanti e igienizzi le mani prima di toccare altre superfici.', s: 100, fb: 'Le superfici del posto di guida devono restare pulite.' },
        { t: 'Continui con gli stessi guanti: li hai appena messi.', s: 20, fb: 'I guanti usati sulla persona non vanno su volante e radio.' }
      ] },
    { id: 'ansia', quando: 'viaggio', per: T,
      testo: 'Durante il viaggio la persona è agitata e preoccupata.',
      opz: [
        { t: 'Con voce calma le dici dove siete e quanto manca, le chiedi se ha bisogno di qualcosa; se sei alla guida, fai restare vicino a lei il collega nel vano.', c: 100, d: 'Dirle con calma dove siete e quanto manca, e chiederle se ha bisogno di qualcosa.', r: 'Informare con calma dove si è e quanto manca toglie molta paura a chi viaggia.', fb: 'Informare con calma toglie molta paura.' },
        { t: 'Le chiedi come sta e continui a guidare.', c: 35, fb: 'Una frase non basta: serve ascoltare e spiegare.' },
        { t: 'Alzi la radio per coprire il silenzio.', c: 0, fb: 'Il silenzio può pesare: meglio ascoltare e rispondere con calma.' }
      ] },
    { id: 'peggiora', quando: 'viaggio', per: T,
      testo: 'Durante il viaggio la persona trasportata dice di sentirsi molto male e diventa pallida.',
      opz: [
        { t: 'Accosti in un posto sicuro, chiami subito il 112, avvisi la sede e resti con lei seguendo le indicazioni dell\'operatore.', s: 100, c: 100, d: 'Accostare in sicurezza, chiamare subito il 112, avvisare la sede e restare con la persona.', r: 'Se la persona peggiora, ci si ferma in sicurezza e si chiama il 112.', fb: 'Se la persona peggiora ci si ferma in sicurezza e si chiama il 112: i gesti sanitari li decide chi è formato per farli.' },
        { t: 'Le dai una medicina che hai con te.', s: 0, c: 10, rischio: 'A3', pq: 'Si usano solo i medicinali per cui si è ricevuta una formazione specifica.', fb: 'Si usano solo l\'attrezzatura e i medicinali per i quali si è ricevuta una formazione specifica; se la persona peggiora ci si ferma in sicurezza e si chiama il 112.' },
        { t: 'Acceleri per arrivare prima a destinazione.', s: 10, c: 20, rischio: 'A3', pq: 'Correre aumenta il pericolo per tutti e non sostituisce la chiamata al 112.', fb: 'Correre è pericoloso e non aiuta la persona: ci si ferma in sicurezza e si chiama il 112.' }
      ] },
    { id: 'telefono', quando: 'viaggio', per: T.concat(['evento']),
      testo: 'Il telefono di servizio squilla mentre guidi: è la sede.',
      opz: [
        { t: 'Accosti in modo sicuro e rispondi, oppure risponde chi è a bordo.', s: 100, fb: 'Alla guida si guida: rispondi da fermo o fa rispondere un collega.' },
        { t: 'Rispondi guidando con una mano.', s: 0, fb: 'Con una mano sola e la testa al telefono si causano incidenti.' },
        { t: 'Lasci squillare e non richiami.', s: 40, c: 40, fb: 'Se la sede chiama, serve richiamare appena si può.' }
      ] },
    { id: 'ricordo', quando: 'viaggio', per: T,
      testo: 'Durante il viaggio la persona ti racconta una cosa molto personale.',
      opz: [
        { t: 'La ascolti con rispetto e non ne parli con nessuno.', c: 100, r: 'Quello che si sente a bordo resta a bordo, anche fra volontari e anche dopo il turno.', fb: 'Quello che senti a bordo resta a bordo.' },
        { t: 'La racconti dopo agli altri volontari: è divertente.', c: 0, fb: 'Sono confidenze: non si raccontano, nemmeno fra volontari.' },
        { t: 'La interrompi: stai guidando.', c: 40, fb: 'Guidare è giusto, ma si può ascoltare in modo gentile senza distrarsi.' }
      ] },
    { id: 'coda', quando: 'viaggio', per: T.concat(['evento', 'attivazione']),
      testo: 'Una coda improvvisa blocca la strada: lavori non segnalati.',
      opz: [
        { t: 'Avvisi la sede o la destinazione del ritardo e aspetti con prudenza.', s: 100, c: 80, min: 7, fb: 'Avvisare del ritardo è un servizio alla persona che aspetta.' },
        { t: 'Esci dalla coda passando sulla corsia opposta.', s: 0, min: 2, fb: 'Il mezzo non in emergenza deve rispettare il codice della strada.' },
        { t: 'Imbocchi una stradina secondaria che non conosci.', s: 55, min: 11, fb: 'Una strada sconosciuta può costare più tempo e creare rischi.' }
      ] },
    { id: 'doppiafila', quando: 'viaggio', per: T.concat(['evento']),
      testo: 'Un\'auto in doppia fila ti blocca il passaggio e tu hai un servizio programmato.',
      opz: [
        { t: 'Aspetti un momento, chiedi con calma di spostarsi e se serve cerchi un\'altra via.', s: 100, c: 60, min: 3, fb: 'Pazienza e prudenza: il servizio è programmato, non urgente.' },
        { t: 'Accendi sirena e lampeggianti per farti dare strada.', s: 0, rischio: 'A4', fb: 'Sirena e lampeggianti si usano solo per servizi urgenti di istituto (art. 177 del Codice della strada), non per un servizio programmato.' },
        { t: 'Spingi l\'auto con il paraurti dell\'ambulanza.', s: 0, fb: 'Si danneggia il mezzo e si rischia di non poterlo più usare.' }
      ] },
    { id: 'meteo', quando: 'viaggio', per: T.concat(['evento', 'attivazione']), solo: ['pioggia', 'nebbia'],
      testo: 'Con questo tempo la strada è difficile.',
      opz: [
        { t: 'Riduci la velocità, aumenti la distanza di sicurezza e accendi i fari adatti.', s: 100, min: 3, fb: 'Con pioggia e nebbia la distanza di sicurezza va aumentata.' },
        { t: 'Guidi come sempre: il tempo non cambia le cose.', s: 5, fb: 'Con asfalto bagnato o nebbia fermarsi richiede più spazio.' },
        { t: 'Rallenti tantissimo e ti fermi in mezzo alla strada.', s: 25, min: 4, fb: 'Fermarsi in mezzo alla strada è un pericolo per chi segue.' }
      ] },
    { id: 'ritardo', quando: 'viaggio', per: T, solo: ['ritardo'],
      testo: 'Sei in ritardo per un trasporto programmato e la strada è lenta.',
      opz: [
        { t: 'Avvisi la destinazione del ritardo e guidi con prudenza, rispettando il codice e senza sirena.', s: 100, c: 80, fb: 'Il ritardo si comunica. Il trasporto programmato non è un servizio urgente.' },
        { t: 'Accendi sirena e lampeggianti per recuperare tempo.', s: 0, c: 10, rischio: 'A4', fb: 'Sirena e lampeggianti solo per servizi urgenti di istituto (art. 177 del Codice della strada): un trasporto programmato in ritardo non lo è.' },
        { t: 'Superi i limiti di velocità per recuperare.', s: 0, c: 20, fb: 'Il codice della strada vale anche per le ambulanze quando non sono in servizio urgente.' }
      ] },
    { id: 'foto', quando: 'arrivo', per: T,
      testo: 'Davanti all\'ospedale un passante filma con il telefono la persona sulla barella.',
      opz: [
        { t: 'Ti metti in modo da proteggerla e chiedi con gentilezza di non riprendere. Non pubblichi nulla.', c: 100, fb: 'La persona va protetta: non ha scelto di essere ripresa.' },
        { t: 'Sorridi: è pubblicità per la Misericordia!', c: 0, fb: 'La riservatezza e la dignità della persona vengono prima di ogni immagine.' },
        { t: 'Strappi il telefono dalle mani del passante.', s: 0, c: 15, fb: 'La gentilezza e la fermezza bastano. Mai con la forza.' }
      ] },
    { id: 'consegna', quando: 'arrivo', per: T,
      testo: 'Sei arrivato e il personale ti chiede notizie sul viaggio.',
      opz: [
        { t: 'Dai le informazioni essenziali alla persona incaricata, a voce bassa e lontano dagli altri.', c: 100, fb: 'La consegna riguarda chi deve curare la persona, non chi passa.' },
        { t: 'Racconti tutto ad alta voce in corridoio.', c: 10, fb: 'In corridoio ascoltano tutti: la riservatezza vale anche a voce.' },
        { t: 'Lasci la persona in corridoio e vai via: il turno è lungo.', s: 20, c: 0, rischio: 'A7', fb: 'La persona non si lascia sola finché non è presa in carico.' }
      ] },
    { id: 'rifiutiamb', quando: 'arrivo', per: T,
      testo: 'Mentre scarichi noti sul sedile un guanto usato e una garza.',
      opz: [
        { t: 'Li raccogli con guanti puliti, li metti nel contenitore dei rifiuti sanitari, togli i guanti e igienizzi le mani.', s: 100, fb: 'I rifiuti sanitari hanno un contenitore apposta.' },
        { t: 'Li butti nel cestino del bar vicino.', s: 0, fb: 'Il cestino del bar non è per i rifiuti sanitari.' },
        { t: 'Li lasci lì: ci pensa il turno dopo.', s: 10, fb: 'Il vano va lasciato pulito per chi viene dopo.' }
      ] },
    { id: 'eventocheck', quando: 'evento', per: ['evento'],
      testo: 'Sei arrivato all\'evento. Cosa fai prima che cominci?',
      opz: [
        { t: 'Controlli attrezzatura, DAE e via di accesso e fai il punto con l\'organizzatore.', s: 100, fb: 'Prima dell\'inizio si controlla tutto e ci si accorda con l\'organizzatore.' },
        { t: 'Ti metti in attesa in cabina e controlli il telefono.', s: 40, fb: 'In cabina non si vede nulla: meglio girare e controllare.' },
        { t: 'Vai a vedere lo spettacolo.', s: 5, c: 10, fb: 'L\'equipaggio è lì per essere pronto, non per lo spettacolo.' }
      ] },
    { id: 'eventoposto', quando: 'evento', per: ['evento'],
      testo: 'L\'organizzatore vuole parcheggiare l\'ambulanza dietro il palco, in un vicolo stretto.',
      opz: [
        { t: 'Spieghi che serve un accesso libero verso la strada e concordi un\'altra posizione.', s: 100, fb: 'Il mezzo deve poter uscire subito: si concorda un posto con via libera.' },
        { t: 'Accetti: l\'organizzatore sa meglio di te.', s: 20, fb: 'La sicurezza dell\'uscita spetta all\'equipaggio, non all\'organizzatore.' },
        { t: 'Ti metti davanti all\'ingresso principale, bloccandolo.', s: 30, c: 20, fb: 'Gli accessi non vanno bloccati a nessuno.' }
      ] },
    { id: 'eventobimbo', quando: 'evento', per: ['evento'],
      testo: 'Un bambino si avvicina all\'ambulanza e vuole salire a vedere.',
      opz: [
        { t: 'Lo riaccompagni con gentilezza dal genitore e gli fai vedere il mezzo da fuori.', s: 100, c: 100, fb: 'Il bambino resta contento e al sicuro, e il mezzo resta pulito.' },
        { t: 'Lo lasci salire da solo: tanto fa piacere.', s: 0, fb: 'Il vano non è un posto per i bambini da soli.' },
        { t: 'Lo mandi via bruscamente.', c: 20, fb: 'Si poteva dire di no con un sorriso.' }
      ] },
    { id: 'eventocurioso', quando: 'evento', per: ['evento'],
      testo: 'Hai dato un breve aiuto a una persona. Un curioso ti chiede cos\'aveva.',
      opz: [
        { t: 'Rispondi gentilmente che non puoi parlarne.', c: 100, r: 'Nessun dettaglio sulla persona soccorsa, con nessuno: né il nome né il motivo dell\'aiuto.', fb: 'Nessun dettaglio sulla persona soccorsa: né nome né motivo.' },
        { t: 'Gli racconti cos\'è successo: tanto lo sanno tutti.', c: 0, fb: 'Chi soccorre non diffonde dettagli: la riservatezza protegge la persona.' },
        { t: 'Gli dici di chiedere agli organizzatori.', c: 55, pq: 'Rimandare agli organizzatori lascia aperta la domanda: meglio dire chiaro che non si può parlarne.', fb: 'Meglio dire chiaro che non è informazione da condividere.' }
      ] },
    { id: 'attivazione', quando: 'attivazione', per: ['attivazione'],
      testo: 'Sei in marcia per un servizio urgente. La centrale operativa del 118 ti ha attivato con l\'ambulanza per un intervento urgente: puoi usare sirena e lampeggianti. Arrivi a un incrocio con il semaforo rosso.',
      opz: [
        { t: 'Rallenti, ti assicuri che gli altri ti abbiano visto e ti lascino passare, poi passi con prudenza.', s: 100, fb: 'Anche in servizio urgente valgono prudenza e diligenza (art. 177, comma 2).' },
        { t: 'Passi a tutta velocità: hai la sirena accesa.', s: 0, fb: 'La sirena non ti dà il diritto di non guardare: prudenza e diligenza sempre.' },
        { t: 'Aspetti il verde: la sirena è solo scena.', s: 35, min: 2, fb: 'Se usi insieme sirena e lampeggiante, la legge non ti obbliga a fermarti al rosso (art. 177, comma 2), ma devi rallentare, vedere che gli altri si fermino e passare con prudenza.' }
      ] },
    { id: 'attivaavvisi', quando: 'attivazione', per: ['attivazione'],
      testo: 'Con questo servizio urgente arriverai in ritardo da altre persone che ti aspettano. Cosa fai?',
      opz: [
        { t: 'Avvisi subito la sede, che avvisa chi aspetta e propone un nuovo orario.', c: 100, fb: 'Chi aspetta va avvisato: la sede sa come gestirlo.' },
        { t: 'Non dici niente: se la sbrigheranno.', c: 0, fb: 'Chi aspetta va informato, soprattutto se è una persona con fragilità o è preoccupata.' },
        { t: 'Aspetti di aver finito e poi chiami.', c: 40, fb: 'Meglio avvisare subito, appena possibile.' }
      ] }
  ];

  /* Compiti del ripristino finale. Gli ultimi tre compaiono solo se servono. */
  DATI.RIPRISTINO = [
    { id: 'sanifica', t: 'Igienizza di nuovo il vano sanitario', min: 12, sempre: true, s: true },
    { id: 'materiali', t: 'Rimetti guanti, lenzuolini e materiali monouso usati', min: 6, sempre: true, s: true },
    { id: 'foglio', t: 'Compila il foglio di servizio con i soli dati necessari', min: 5, sempre: true, c: true },
    { id: 'carburante', t: 'Fai rifornimento', min: 10, quando: 'carburante', s: true },
    { id: 'ossigeno', t: 'Segnala la bombola da ricaricare o sostituire', min: 2, quando: 'ossigeno', s: true },
    { id: 'segnala', t: 'Segnala in sede i problemi non risolti', min: 3, quando: 'segnala', s: true }
  ];

  /* Modalità «Libera»: conseguenze delle scelte rischiose (A1-A7). Sono REGOLE DI GIOCO, approvate dal medico
     il 17/12/2026 con queste formulazioni (vedi FONTI.md, «Conseguenze e sconfitte: regole di gioco»).
     La persona non si vede mai farsi male: il servizio si ferma o viene sospeso.
     sanitario: true = esito sulla salute della persona (formula «Non è andata bene. In questa simulazione…»).
     diverso, perche, ricorda: testi della schermata di fine; f: fonte breve. */
  var BP = 'buona pratica';
  DATI.CONSEGUENZE = {
    A1: { esito: 'Servizio interrotto: in frenata la barella si è spostata. Il servizio si ferma per un controllo.',
          diverso: 'Prima di partire, verificare lo scatto della barella e le cinture. Se qualcosa non tiene, si sistema.',
          perche: 'In frenata una barella non bloccata è un pericolo per chi è a bordo.', f: BP,
          ricorda: 'Si parte solo con la barella agganciata e le cinture chiuse.' },
    A2: { esito: 'Servizio interrotto: sulle scale, senza ausili, la persona ha perso l\'equilibrio. Il servizio si ferma.',
          diverso: 'Chiedere alla sede un altro volontario e usare la sedia portantina o gli ausili adatti.',
          perche: 'Più persone e ausili adatti evitano scivolamenti e squilibri.', f: BP,
          ricorda: 'Sulle scale servono ausili adatti e abbastanza persone, mai la fretta.' },
    A3: { sanitario: true,
          esito: 'Non è andata bene: in questa simulazione la persona peggiora e il servizio si ferma.',
          diverso: 'Accostare in sicurezza, chiamare subito il 112 e restare con la persona.',
          perche: 'Si usano solo i medicinali per cui si è ricevuta una formazione specifica.', f: 'IRC 2025, cap. 12, p. 6',
          ricorda: 'Se la persona peggiora: fermarsi in sicurezza e chiamare il 112.' },
    A4: { esito: 'Servizio interrotto: sirena e lampeggianti in un servizio programmato. La sede richiama il mezzo.',
          diverso: 'Avvisare del ritardo e aspettare con calma o cercare un\'altra via, senza sirena.',
          perche: 'Sirena e lampeggianti servono solo per i servizi urgenti di istituto.', f: 'Codice della strada, art. 177',
          ricorda: 'Nei servizi programmati si guida senza sirena, nel rispetto del codice.' },
    A5: { esito: 'Servizio interrotto: al controllo prima dell\'evento il DAE non era pronto. Servizio sospeso finché non si sostituisce.',
          diverso: 'Sostituire subito elettrodi scaduti o batteria con quelli di scorta, prima di partire.',
          perche: 'Il DAE deve essere pronto prima che serva.', f: BP,
          ricorda: 'Il DAE si controlla secondo la procedura dell\'associazione: stato dell\'apparecchio, elettrodi in corso di validità, batteria.' },
    A6: { esito: 'Servizio interrotto: il carburante è finito con la persona a bordo e il ritardo è diventato troppo lungo.',
          diverso: 'Guardare il livello prima di partire e fare rifornimento quando la stima lo dà insufficiente.',
          perche: 'Il carburante si controlla prima di accettare un servizio, non a metà strada.', f: 'regola di gioco',
          ricorda: 'Prima di partire: carburante sufficiente per tutto il servizio.' },
    A7: { esito: 'Servizio interrotto per mancata presa in carico.',
          diverso: 'Restare con la persona e dare le informazioni essenziali a chi la prende in carico.',
          perche: 'La persona non si lascia sola finché non è presa in carico.', f: BP,
          ricorda: 'Il servizio finisce quando la persona è presa in carico, non prima.' }
  };
  /* Soglie di gioco (inventate, dichiarate in FONTI.md). */
  DATI.SOGLIA_A6 = 20;      /* minuti di ritardo all'arrivo oltre i quali il carburante finito interrompe il servizio */
  DATI.SERVIZI_MINIMI = 2;  /* sotto questo numero, con richieste senza risposta (o con zero servizi), il turno si chiude «da rivedere» (non è una sconfitta) */

  /* Testi della schermata di fine per le richieste rimaste senza risposta (momento decisivo se non ci sono altri errori)
     e per il turno chiuso con troppo pochi servizi («da rivedere», non è una sconfitta). */
  DATI.DA_RIVEDERE = {
    scadute: { diverso: 'Se una richiesta non si può fare, si rifiuta subito avvisando la centrale.',
               perche: 'Chi aspetta un trasporto deve sapere presto se arriva qualcuno, per organizzarsi in altro modo.', f: 'buona pratica',
               ricorda: 'Ogni richiesta ha una risposta: sì, oppure no avvisando subito.' },
    pochi:   { diverso: 'Accettare i servizi che si riescono a fare in orario, pianificando strade e carburante.',
               perche: 'Il turno serve alle persone che aspettano un trasporto: ogni richiesta rifiutata passa a un altro mezzo.', f: 'buona pratica',
               ricorda: 'Ogni servizio fatto bene è una persona accompagnata.' }
  };

  /* Regole sempre consultabili con il pulsante «Aiuto»: sono regole, non correzioni. */
  DATI.REGOLE = [
    'Prima di partire: barella agganciata con lo scatto, cinture integre, porte chiuse.',
    'Il DAE si controlla secondo la procedura dell\'associazione: stato dell\'apparecchio, elettrodi in corso di validità, batteria.',
    'Il carburante si controlla prima di accettare un servizio.',
    'Scale senza ascensore: si chiama la sede per un altro volontario e si usano gli ausili adatti.',
    'Nei servizi programmati niente sirena e lampeggianti: si rispetta il codice della strada (art. 177).',
    'Si usano solo l\'attrezzatura e i medicinali per i quali si è ricevuta una formazione specifica; se la persona peggiora ci si ferma in sicurezza e si chiama il 112.',
    'All\'arrivo la persona resta con l\'equipaggio finché non è presa in carico.',
    'Dati e confidenze della persona restano riservati.',
    'Una richiesta che non si può fare si rifiuta subito, avvisando la centrale.'
  ];

  g.DATI = DATI;
}(window));
