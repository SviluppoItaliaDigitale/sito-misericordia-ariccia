/* «Chiamata al 112» · Misericordia di Ariccia
   Contenuti del gioco, separati dal codice per la revisione del medico.
   Ogni affermazione sanitaria ha una sigla di fonte (campo f) spiegata in FONTI.md.
   Sigle: ARES = pagina «Quando chiamare il 118 e cosa dire» di ARES 118 (letta il 16/12/2026);
   DTO = Disciplinare tecnico operativo NUE 112, Ministero dell'Interno (2018);
   PS = pagina «Primo soccorso» di questo sito (ricontrollata il 1/11/2026, cita ERC/IRC);
   IRC = Linee guida IRC 2025, cap. 12 Primo soccorso; ERC = Linee guida ERC/IRC 2021, cap. 8.
   Indirizzi e luoghi sono di esempio: non indicano persone reali. */
(function () {
  'use strict';

  /* ---------- Luoghi ----------
     tipo «indirizzo»: strada + civico (valori scelti a caso dal gioco)
     tipo «punto»: luogo pubblico con riferimenti */
  var VIE = ['via Garibaldi', 'via Roma', 'via dei Pini', 'via Verdi', 'via Mazzini', 'via delle Rose'];
  var PIANI = ['primo piano', 'secondo piano', 'terzo piano', 'piano terra'];

  var LUOGHI = {
    casa: {
      sfondo: 'casa', glifo: 'casa', tipo: 'indirizzo', esterno: false,
      scena: 'Sei in un appartamento ad Ariccia: {via}, numero {civ}, scala {scala}, {piano}.',
      giusta: 'Ad Ariccia, {via}, numero {civ}, scala {scala}, {piano}.',
      breve: 'Ariccia, {via} {civ}, scala {scala}, {piano}',
      sbagliate: [
        'Sono a casa. È la casa di mia zia, la conoscete.',
        'Sono ad Ariccia, in {via}, ma non ricordo il numero.',
        'Ad Ariccia, {via}, numero {civ2}, scala {scala}, {piano}.'
      ]
    },
    ristorante: {
      sfondo: 'ristorante', glifo: 'casa', tipo: 'indirizzo', esterno: false,
      scena: 'Sei in un ristorante ad Ariccia, in {via}, numero {civ}. L\'ingresso è sotto un\'insegna verde.',
      giusta: 'Ad Ariccia, in un ristorante, {via}, numero {civ}. L\'ingresso ha un\'insegna verde.',
      breve: 'Ariccia, ristorante in {via} {civ}',
      sbagliate: [
        'Sono al ristorante, quello con le sedie all\'aperto.',
        'In un ristorante di {via}, non so il numero.',
        'Ad Ariccia, ristorante in {via}, numero {civ2}.'
      ]
    },
    festa: {
      sfondo: 'giardino', glifo: 'casa', tipo: 'indirizzo', esterno: false,
      scena: 'Sei a una festa nel giardino di una casa ad Ariccia: {via}, numero {civ}. Il cancello è verde.',
      giusta: 'Ad Ariccia, {via}, numero {civ}, in un giardino con il cancello verde.',
      breve: 'Ariccia, giardino in {via} {civ}',
      sbagliate: [
        'Siamo a una festa, in un giardino. Ci sono molte auto fuori.',
        'Sono in {via}, ma non vedo il numero.',
        'Ad Ariccia, {via}, numero {civ2}, cancello verde.'
      ]
    },
    piazza: {
      sfondo: 'piazza', glifo: 'edificio', tipo: 'punto', esterno: true,
      scena: 'Sei ad Ariccia, in piazza di Corte, davanti al Palazzo Chigi e di fronte alla chiesa.',
      giusta: 'Ad Ariccia, in piazza di Corte, davanti al Palazzo Chigi, di fronte alla chiesa.',
      breve: 'Ariccia, piazza di Corte, davanti al Palazzo Chigi',
      rif: ['il Palazzo Chigi', 'una chiesa con la cupola', 'una fila di panchine'],
      sbagliate: ['Sono in piazza, in centro.', 'Sono nella piazza grande, quella con la chiesa.', 'In piazza di Corte, a Genzano.'],
      pericolo: null
    },
    parco: {
      sfondo: 'parco', glifo: 'albero', tipo: 'punto', esterno: true,
      scena: 'Sei ad Ariccia, al Parco Chigi, vicino all\'ingresso.',
      giusta: 'Ad Ariccia, al Parco Chigi, vicino all\'ingresso.',
      breve: 'Ariccia, Parco Chigi, vicino all\'ingresso',
      rif: ['un grande cancello', 'un viale alberato', 'un chiosco chiuso'],
      sbagliate: ['Sono al parco, in mezzo agli alberi.', 'Sono nel parco grande, quello con i viali.', 'Al Parco Chigi, a Roma.'],
      pericolo: null
    },
    santuario: {
      sfondo: 'parrocchia', glifo: 'edificio', tipo: 'punto', esterno: true,
      scena: 'Sei ad Ariccia, nel piazzale del Santuario di Galloro.',
      giusta: 'Ad Ariccia, nel piazzale del Santuario di Galloro.',
      breve: 'Ariccia, piazzale del Santuario di Galloro',
      rif: ['una chiesa con il campanile', 'un piazzale con le auto parcheggiate', 'una strada che scende'],
      sbagliate: ['Sono vicino a una chiesa.', 'Sono al santuario, in cima alla salita.', 'Nel piazzale del santuario, ad Albano.'],
      pericolo: null
    },
    strada: {
      sfondo: 'fermata', glifo: 'strada', tipo: 'punto', esterno: true,
      scena: 'Sei ad Ariccia, sulla via Appia Nuova, vicino a una fermata dell\'autobus. Passano auto.',
      giusta: 'Ad Ariccia, sulla via Appia Nuova, vicino a una fermata dell\'autobus.',
      breve: 'Ariccia, via Appia Nuova, vicino a una fermata dell\'autobus',
      rif: ['una fermata dell\'autobus', 'un distributore di carburante', 'un cartello con il nome «Ariccia»'],
      sbagliate: ['Sono sulla strada principale.', 'Sono sull\'Appia, vicino alla fermata.', 'Sulla via Appia Nuova, ad Ariccia, non so il punto.'],
      pericolo: 'Siamo vicini alla strada e passano auto.'
    },
    laghi: {
      sfondo: 'distributore', glifo: 'strada', tipo: 'punto', esterno: true,
      scena: 'Sei ad Ariccia, sulla via dei Laghi, vicino a un distributore di carburante. Passano auto.',
      giusta: 'Ad Ariccia, sulla via dei Laghi, vicino a un distributore di carburante.',
      breve: 'Ariccia, via dei Laghi, vicino a un distributore di carburante',
      rif: ['un distributore di carburante', 'una curva con il guard rail', 'una stradina laterale'],
      sbagliate: ['Sono su una strada fuori paese.', 'Sono sulla via dei Laghi, verso i laghi.', 'Sulla via dei Laghi, a Nemi.'],
      pericolo: 'Siamo vicini alla strada e passano auto.'
    },
    parcheggio: {
      sfondo: 'parcheggio', glifo: 'negozio', tipo: 'punto', esterno: true,
      scena: 'Sei ad Ariccia, nel parcheggio di un supermercato, vicino all\'ingresso e ai carrelli.',
      giusta: 'Ad Ariccia, nel parcheggio del supermercato, vicino all\'ingresso e ai carrelli.',
      breve: 'Ariccia, parcheggio del supermercato, vicino all\'ingresso',
      rif: ['l\'ingresso del supermercato', 'i carrelli in fila', 'un cartello con il nome del negozio'],
      sbagliate: ['Sono al supermercato.', 'Sono nel parcheggio, quello grande.', 'Nel parcheggio del supermercato, a Marino.'],
      pericolo: 'Nel parcheggio passano auto che manovrano.'
    },
    campo: {
      sfondo: 'campo', glifo: 'campo', tipo: 'punto', esterno: true,
      scena: 'Sei ad Ariccia, al campo sportivo comunale, vicino all\'ingresso lato parcheggio.',
      giusta: 'Ad Ariccia, al campo sportivo comunale, vicino all\'ingresso lato parcheggio.',
      breve: 'Ariccia, campo sportivo comunale, ingresso lato parcheggio',
      rif: ['una rete di recinzione', 'le porte da calcio', 'un cancello aperto'],
      sbagliate: ['Sono al campo, in mezzo al prato.', 'Sono allo stadio.', 'Al campo sportivo comunale, a Lanuvio.'],
      pericolo: null
    }
  };

  /* ---------- Insiemi di istruzioni prima dell'arrivo ----------
     passi: ordine giusto. sbagliati: azioni da evitare. eff: conseguenza di ogni azione sbagliata
     (parere del medico del 17/12/2026: solo «tempo perso», «non migliora» o l'effetto con la sua fonte). */
  var ISTRUZIONI = {
    arresto: {
      titolo: 'Persona che non risponde e non respira normalmente',
      passi: [
        'Metto il telefono in vivavoce accanto a me.',
        'Inizio le compressioni al centro del petto, forti e veloci.',
        'Quando arriva il defibrillatore (DAE) lo accendo e seguo le istruzioni vocali.'
      ],
      sbagliati: [
        'Gli do da bere per farlo riprendere.',
        'Lo metto seduto contro un muro.',
        'Aspetto i soccorsi senza fare nulla: ci pensano loro.'
      ],
      eff: [
        'Nessuna compressione sul torace: tempo perso.',
        'Nessuna compressione efficace: tempo perso.',
        'Il ritardo della rianimazione pesa.'
      ],
      perche: 'Vivavoce, compressioni al centro del petto e DAE con le sue istruzioni vocali. È la sequenza delle linee guida per chi non è addestrato.',
      f: 'BLS'
    },
    plsicurezza: {
      titolo: 'Persona che non risponde ma respira normalmente',
      passi: [
        'Controllo che respiri normalmente.',
        'La metto su un fianco, nella posizione laterale di sicurezza.',
        'Resto con lei e controllo ancora il respiro finché arrivano i soccorsi.'
      ],
      sbagliati: [
        'La faccio sedere e le do un bicchiere d\'acqua.',
        'La scuoto con forza per farla svegliare.',
        'La lascio sola e mi allontano a fare altro.'
      ],
      eff: [
        'Il respiro non è controllato: la persona peggiora.',
        'Non si sveglia: tempo perso.',
        'Nessuno ricontrolla il respiro: la persona peggiora senza che si noti.'
      ],
      perche: 'Se non risponde ma respira normalmente, senza trauma, si mette su un fianco e si ricontrolla il respiro. È la posizione laterale di sicurezza. In caso di trauma o di respiro anomalo non si usa.',
      f: 'IRC'
    },
    soffocamento: {
      titolo: 'Persona che non riesce a respirare, parlare o tossire',
      passi: [
        'Do fino a 5 colpi tra le scapole con il palmo della mano.',
        'Se non basta, faccio fino a 5 compressioni sulla pancia (manovra di Heimlich).',
        'Alterno 5 colpi e 5 compressioni finché il boccone non esce. Se perde conoscenza e non respira normalmente, inizio le compressioni sul torace.'
      ],
      sbagliati: [
        'Le do da bere per mandare giù il cibo.',
        'Le infilo le dita in gola per tirare fuori il boccone.',
        'Le faccio sdraiare e aspetto che passi.'
      ],
      eff: [
        'L\'ostruzione non si risolve.',
        'L\'ostruzione può peggiorare: mai le dita in bocca alla cieca.',
        'La persona perde conoscenza: ora serve la rianimazione.'
      ],
      perche: 'Si alternano colpi tra le scapole e compressioni sulla pancia; mai le dita in bocca alla cieca. Nei bambini sotto un anno è diverso: colpi sulla schiena e compressioni sul torace. Chi ha ricevuto compressioni sulla pancia va poi visto da un medico.',
      f: 'IRC'
    },
    ustione: {
      titolo: 'Ustione',
      passi: [
        'Metto subito la parte sotto acqua corrente fresca o fredda, non ghiacciata.',
        'Continuo per almeno 20 minuti, senza fermarmi prima.',
        'Poi copro senza stringere con pellicola trasparente per alimenti o una medicazione pulita.'
      ],
      sbagliati: [
        'Metto del ghiaccio sulla parte ustionata.',
        'Spalmo olio o burro per calmare il dolore.',
        'Rompo le bolle per far uscire il liquido.'
      ],
      eff: [
        'Il raffreddamento è troppo intenso e la lesione non migliora: serve acqua fresca o fredda, non ghiacciata.',
        'Il raffreddamento è ritardato.',
        'La ferita resta esposta e peggiora.'
      ],
      perche: 'Si mette la parte sotto acqua fresca o fredda, non ghiacciata, per almeno 20 minuti. Poi la si copre con pellicola trasparente o una medicazione pulita. Con ustioni estese, neonati e bambini piccoli si raffredda la parte ustionata con attenzione, perché non si raffreddino troppo, e si segue l\'operatore. Il ghiaccio non si usa.',
      f: 'ERC'
    },
    emorragia: {
      titolo: 'Ferita che sanguina molto',
      passi: [
        'Premo con forza direttamente sulla ferita con un panno pulito e non mollo.',
        'Continuo a premere senza mollare e senza togliere il panno, finché arrivano i soccorsi.',
        'Se è su un braccio o una gamba, la pressione non basta e ho un laccio emostatico (una fascia che stringe forte per fermare il sangue): lo metto 5-7 cm sopra la ferita, non su un\'articolazione, stringo fino a fermare il sangue, segno l\'ora e non lo tolgo.'
      ],
      sbagliati: [
        'Tolgo il panno ogni minuto per guardare la ferita.',
        'Lascio la ferita scoperta, così respira.',
        'Premo solo ogni tanto, per non fare male.'
      ],
      eff: [
        'Il sangue riprende a uscire e la perdita aumenta.',
        'La perdita di sangue continua.',
        'La perdita di sangue continua.'
      ],
      perche: 'Pressione diretta sulla ferita, senza mollare e senza togliere il panno. Il laccio solo su un braccio o una gamba, se la pressione non basta.',
      f: 'IRC'
    },
    ferita_testa: {
      titolo: 'Ferita alla testa che sanguina',
      passi: [
        'Premo con forza sulla ferita con un panno pulito.',
        'Non tolgo il panno e continuo a premere.',
        'Resto con lui, gli parlo e controllo che resti sveglio finché arrivano i soccorsi.'
      ],
      sbagliati: [
        'Tolgo il panno ogni minuto per guardare la ferita.',
        'Lo faccio alzare e camminare per vedere come sta.',
        'Lascio la ferita scoperta, così respira.'
      ],
      eff: [
        'Il sangue riprende a uscire e la perdita aumenta.',
        'La persona si sente peggio e rischia di cadere di nuovo.',
        'La perdita di sangue continua.'
      ],
      perche: 'Pressione diretta sulla ferita senza togliere il panno. Dopo una caduta non si fa alzare la persona e si resta con lei.',
      f: 'IRC'
    },
    calore: {
      titolo: 'Colpo di calore',
      passi: [
        'La porto all\'ombra o in un posto fresco e le tolgo i vestiti in eccesso.',
        'La raffreddo subito: la bagno tutta con acqua fresca (teli o spugne bagnati, rinfrescati di continuo) e le faccio aria finché arrivano i soccorsi o me lo dice l\'operatore.',
        'Solo se è ben sveglia, non ha nausea e riesce a deglutire, le do un po\' d\'acqua.'
      ],
      sbagliati: [
        'La lascio al sole ad aspettare i soccorsi.',
        'La copro con una coperta perché non prenda freddo.',
        'La faccio camminare per farla riprendere.'
      ],
      eff: [
        'La situazione peggiora: la persona è confusa.',
        'Con la coperta il corpo non si raffredda e il calore non si disperde: la persona è più confusa.',
        'Lo sforzo di camminare produce altro calore: la persona peggiora ed è più confusa.'
      ],
      perche: 'Si raffredda subito con acqua fresca e aria e si continua finché arrivano i soccorsi o lo dice l\'operatore. Il raffreddamento rapido è la cosa più importante.',
      f: 'IRC'
    },
    convulsioni: {
      titolo: 'Convulsioni',
      passi: [
        'La proteggo dagli urti: allontano gli oggetti e metto qualcosa di morbido sotto la testa.',
        'Non la tengo ferma e non le metto nulla in bocca.',
        'Quando le scosse finiscono controllo il respiro e, se respira normalmente, la metto su un fianco.'
      ],
      sbagliati: [
        'Le metto un cucchiaio in bocca perché non si morda la lingua.',
        'La tengo ferma con forza finché smette.',
        'Le do da bere per calmarla.'
      ],
      eff: [
        'Un oggetto in bocca può ferire denti o mascella.',
        'Tenerla ferma con forza potrebbe ferire lei o chi la tiene.',
        'Bere prima di essere del tutto sveglia può farla soffocare.'
      ],
      perche: 'Si protegge la persona dagli urti, senza immobilizzarla e senza mettere nulla in bocca. Alla fine si controlla il respiro e, se respira normalmente, si mette su un fianco.',
      f: 'CDC'
    },
    anafilassi: {
      titolo: 'Sospetta reazione allergica grave',
      passi: [
        'La faccio restare seduta o sdraiata.',
        'Se la persona ha un suo autoiniettore di adrenalina (la penna con la medicina per le allergie gravi), lo uso subito sulla parte esterna della coscia, seguendo le istruzioni del dispositivo e dell\'operatore.',
        'Se i sintomi non passano dopo 5 minuti dalla prima iniezione e c\'è un secondo autoiniettore, faccio la seconda come mi dice l\'operatore.'
      ],
      sbagliati: [
        'La faccio alzare e camminare per prendere aria.',
        'Aspetto qualche minuto per vedere se passa da sola.',
        'Le do da mangiare qualcosa per farla stare meglio.'
      ],
      eff: [
        'Alzarsi e camminare può aggravare il quadro.',
        'Il ritardo dell\'adrenalina pesa.',
        'Non migliora: tempo perso.'
      ],
      perche: 'Adrenalina intramuscolare il prima possibile, con l\'autoiniettore della persona, nella parte esterna della coscia. Persona seduta o sdraiata; seconda dose se i sintomi restano dopo 5 minuti dalla prima. Si usa quando la persona ha l\'autoiniettore, da lei stessa o da chi è addestrato, e si segue l\'operatore.',
      f: 'IRC'
    },
    trauma: {
      titolo: 'Caduta o trauma',
      passi: [
        'Non la sposto, a meno che sia in pericolo immediato.',
        'Resto con lei e continuo a parlarle.',
        'Controllo che respiri normalmente finché arrivano i soccorsi.'
      ],
      sbagliati: [
        'La rimetto subito in piedi.',
        'La sposto sul letto da sola.',
        'Le faccio provare a camminare per vedere se riesce.'
      ],
      eff: [
        'La persona si sente peggio: tempo perso.',
        'La persona si sente peggio: tempo perso.',
        'La persona si sente peggio: tempo perso.'
      ],
      perche: 'Dopo un trauma non si sposta la persona, se non è in pericolo immediato. Si resta con lei e si controlla il respiro.',
      f: 'IRC'
    },
    svenimento: {
      titolo: 'Svenimento',
      passi: [
        'La faccio stare sdraiata, oppure seduta se sta meglio così, e resto con lei.',
        'Se è pallida e non ha dolore al petto né fatica a respirare, le sollevo le gambe.',
        'Non la faccio rialzare: controllo che respiri normalmente e aspetto i soccorsi, come mi dice l\'operatore.'
      ],
      sbagliati: [
        'La faccio camminare per vedere se è passato.',
        'Le faccio bere subito molta acqua.',
        'La faccio rialzare di scatto per vedere come sta.'
      ],
      eff: [
        'La persona rischia di svenire di nuovo e si sente peggio.',
        'La persona rischia di svenire di nuovo e si sente peggio.',
        'La persona rischia di svenire di nuovo e si sente peggio.'
      ],
      perche: 'Si sdraia la persona e, se è pallida, si possono sollevare le gambe. Con dolore al petto o fatica a respirare si lascia nella posizione in cui sta meglio, senza sollevare le gambe. Non la si fa rialzare finché non arrivano i soccorsi e si controlla il respiro. Se perde conoscenza e non respira normalmente, si iniziano le compressioni.',
      f: 'IRC'
    }
  };

  /* ---------- Casi sanitari ----------
     varianti: persona e dettagli diversi. clin: [domanda, risposta giusta, risposta contraria] */
  var CASI = [
    {
      id: 'terra', titolo: 'Persona a terra che non risponde',
      luoghi: ['piazza', 'parco', 'santuario', 'parcheggio', 'strada', 'campo'],
      varianti: [
        { chi: 'un uomo di circa 60 anni', ruolo: 'Sei un passante.',
          apertura: 'Un uomo è crollato a terra e non risponde.',
          cosa: 'Un uomo di circa 60 anni è caduto all\'improvviso mentre camminava. Lo chiamo e lo scuoto piano per le spalle, ma non risponde.',
          n: 'Una sola persona.', istr: 'arresto',
          clin: [
            ['Risponde se lo chiama? Apre gli occhi?', 'Non risponde e non apre gli occhi.', 'Sì, risponde e parla con me.'],
            ['Respira? Come?', 'Non respira normalmente: fa ogni tanto un respiro rumoroso, molto raro.', 'Respira regolarmente, forse è solo svenuto.'],
            ['Ha malattie note o prende farmaci?', 'Non lo conosco, non so se ha malattie.', 'Sì, ha il diabete e ha preso l\'insulina.']
          ] },
        { chi: 'una donna di circa 70 anni', ruolo: 'Sei un passante.',
          apertura: 'Una donna anziana è a terra e non risponde.',
          cosa: 'Una signora di circa 70 anni era seduta su una panchina ed è scivolata di lato. Non ha battuto la testa. La chiamo e non risponde.',
          n: 'Una sola persona.', istr: 'plsicurezza',
          clin: [
            ['Risponde se la chiama?', 'No, non risponde.', 'Sì, risponde e si lamenta.'],
            ['Respira? Come?', 'Sì, respira normalmente: il petto si muove con regolarità.', 'No, non respira.'],
            ['Ha malattie note o prende farmaci?', 'Ha una borsa con dei farmaci, ma non so che malattie abbia.', 'Sì, so che ha il cuore malato e un pacemaker.']
          ] },
        { chi: 'un ragazzo di circa 25 anni', ruolo: 'Sei un amico che era con lui.',
          apertura: 'Un ragazzo è crollato a terra e non risponde.',
          cosa: 'Un ragazzo di circa 25 anni stava correndo ed è crollato. Non si muove e non risponde quando lo chiamo.',
          n: 'Una sola persona.', istr: 'arresto',
          clin: [
            ['Risponde se lo chiama?', 'No, non risponde.', 'Sì, ha aperto gli occhi e parla.'],
            ['Respira? Come?', 'Non respira normalmente: solo qualche respiro lento e rumoroso.', 'Sì, respira bene, adesso si sveglia.'],
            ['Ha malattie note o prende farmaci?', 'È sano, per quello che so. Non prende farmaci.', 'Sì, ha una malattia del cuore e prende molte pastiglie.']
          ] }
      ]
    },
    {
      id: 'malore', titolo: 'Malore vicino all\'auto',
      luoghi: ['strada', 'laghi', 'parcheggio'],
      varianti: [
        { chi: 'un uomo di circa 50 anni', ruolo: 'Sei un automobilista fermo dietro di lui.',
          apertura: 'Un automobilista si è sentito male ed è crollato a terra accanto alla sua auto.',
          cosa: 'Un uomo di circa 50 anni ha fermato l\'auto, è sceso e si è accasciato accanto alla portiera. Non risponde.',
          n: 'Una sola persona.', istr: 'arresto', pericolo: 'L\'auto è ferma vicino al traffico: passano altre auto.',
          clin: [
            ['Risponde se lo chiama?', 'No, non risponde.', 'Sì, mi risponde con calma.'],
            ['Respira? Come?', 'Non respira normalmente: respiri molto rari e rumorosi.', 'Sì, respira bene e ha gli occhi aperti.'],
            ['Ha malattie note o prende farmaci?', 'Non lo conosco. Non so nulla delle sue malattie.', 'Sì, ha già avuto un infarto e prende farmaci.']
          ] },
        { chi: 'una donna di circa 45 anni', ruolo: 'Sei una passante.',
          apertura: 'Una donna si è sentita male ed è a terra accanto alla sua auto, non risponde.',
          cosa: 'Una donna di circa 45 anni è scesa dall\'auto, ha detto di sentirsi male e si è accasciata a terra piano, senza battere la testa. Non risponde e non ci sono segni di trauma.',
          n: 'Una sola persona.', istr: 'plsicurezza', pericolo: 'L\'auto è ferma vicino al traffico: passano altre auto.',
          clin: [
            ['Risponde se la chiama?', 'No, non risponde.', 'Sì, parla e dice che sta meglio.'],
            ['Respira? Come?', 'Sì, respira normalmente.', 'No, non respira.'],
            ['Ha malattie note o prende farmaci?', 'Non la conosco, non so se ha malattie.', 'Sì, ha il diabete e fa l\'insulina.']
          ] },
        { chi: 'un uomo di circa 65 anni', ruolo: 'Sei un passante.',
          apertura: 'Un uomo si è sentito male ed è svenuto vicino alla sua auto.',
          cosa: 'Un uomo di circa 65 anni si è appoggiato all\'auto, è diventato pallido e sudato ed è svenuto. Ha dolore al petto e adesso comincia a riprendersi: apre gli occhi.',
          n: 'Una sola persona.', istr: 'svenimento', pericolo: 'L\'auto è ferma vicino al traffico: passano altre auto.',
          clin: [
            ['Risponde se lo chiama?', 'Sì, apre gli occhi e risponde piano.', 'No, non risponde affatto.'],
            ['Ha dolore? Dove?', 'Sì, dice di avere dolore al petto.', 'No, dice di non avere nessun dolore.'],
            ['Ha malattie note o prende farmaci?', 'Dice di avere la pressione alta e di prendere una pastiglia.', 'Dice di non avere mai avuto nessun problema.']
          ] }
      ]
    },
    {
      id: 'caduta', titolo: 'Caduta di una persona anziana in casa',
      luoghi: ['casa'],
      varianti: [
        { chi: 'una signora di 82 anni', ruolo: 'Sei il vicino di casa: hai trovato la porta aperta.',
          apertura: 'Una signora anziana è caduta in casa e non riesce ad alzarsi.',
          cosa: 'Una signora di 82 anni è caduta in bagno. È sveglia e parla, ma dice di avere molto male all\'anca e non riesce a muovere la gamba.',
          n: 'Una sola persona.', istr: 'trauma',
          clin: [
            ['Risponde? È sveglia?', 'Sì, è sveglia e parla con me.', 'No, ha gli occhi chiusi e non risponde.'],
            ['Ha dolore? Dove? Sanguina?', 'Ha molto dolore all\'anca destra. Non sanguina.', 'Non ha dolore e vuole solo alzarsi.'],
            ['Ha malattie note o prende farmaci?', 'Sul tavolo c\'è un elenco di farmaci, ma non so leggerlo bene.', 'No, non prende nessun farmaco e non ha malattie.']
          ] },
        { chi: 'un signore di 79 anni', ruolo: 'Sei la figlia: l\'hai trovato a terra.',
          apertura: 'Mio padre è scivolato in cucina, ha una ferita alla testa e sanguina.',
          cosa: 'Mio padre, 79 anni, è scivolato in cucina. È sveglio ma ha una ferita sulla fronte che sanguina molto.',
          n: 'Una sola persona.', istr: 'ferita_testa',
          clin: [
            ['Risponde? È sveglio?', 'Sì, è sveglio e mi risponde.', 'No, non risponde da quando è caduto.'],
            ['Sanguina? Quanto?', 'Sì, sanguina molto dalla ferita alla fronte.', 'No, è solo un graffio piccolo.'],
            ['Ha malattie note o prende farmaci?', 'Prende farmaci per il cuore, ma non so il nome.', 'Non prende nessun farmaco.']
          ] },
        { chi: 'una signora di 88 anni', ruolo: 'Sei la badante: l\'hai trovata a terra in camera.',
          apertura: 'Una signora anziana è caduta in camera e non riesce ad alzarsi.',
          cosa: 'Una signora di 88 anni è caduta accanto al letto. È sveglia, ha battuto il fianco e dice che le fa molto male.',
          n: 'Una sola persona.', istr: 'trauma',
          clin: [
            ['Risponde? È sveglia?', 'Sì, è sveglia e parla.', 'No, non risponde.'],
            ['Ha dolore? Dove? Sanguina?', 'Ha molto dolore al fianco sinistro. Non sanguina.', 'Non ha nessun dolore.'],
            ['Ha malattie note o prende farmaci?', 'Prende farmaci per la pressione, la lista è sul frigorifero.', 'Non so niente di lei, la conosco da pochi minuti.']
          ] }
      ]
    },
    {
      id: 'allergia', titolo: 'Reazione allergica a una festa',
      luoghi: ['festa', 'ristorante', 'parco'],
      varianti: [
        { chi: 'un bambino di 8 anni', ruolo: 'Sei uno dei genitori presenti.',
          apertura: 'Un bambino ha mangiato un dolce con arachidi e sta male: ha la pelle piena di macchie e fatica a respirare.',
          cosa: 'Un bambino di 8 anni ha mangiato un dolce con arachidi. Ha la pelle arrossata con macchie, le labbra gonfie e respira con un fischio.',
          n: 'Una sola persona.', istr: 'anafilassi',
          clin: [
            ['Respira bene? Come?', 'Fa fatica a respirare e sento un fischio.', 'Respira benissimo, ha solo un po\' di prurito.'],
            ['È allergico? Ha un autoiniettore di adrenalina?', 'La mamma dice che è allergico alle arachidi e ha un autoiniettore nella borsa.', 'No, non è mai stato allergico a niente.'],
            ['Quanti anni ha? Ha altre malattie?', 'Ha 8 anni. Non ha altre malattie, che io sappia.', 'Ha 3 anni ed è molto malato.']
          ] },
        { chi: 'una donna di 40 anni', ruolo: 'Sei un\'amica che è con lei.',
          apertura: 'Una donna è stata punta da una vespa e sta male: ha la pelle piena di macchie e le gira la testa.',
          cosa: 'Una donna di 40 anni è stata punta da una vespa sul braccio. Ha la pelle arrossata con macchie e dice di avere le vertigini.',
          n: 'Una sola persona.', istr: 'anafilassi',
          clin: [
            ['Respira bene? Come?', 'Ha un po\' di fiato corto e dice che le si stringe la gola.', 'Respira benissimo, è solo spaventata.'],
            ['È allergica? Ha un autoiniettore di adrenalina?', 'Dice di essere allergica alle punture di vespa e di avere un autoiniettore in macchina.', 'No, non ha nessuna allergia.'],
            ['Quanti anni ha? Ha altre malattie?', 'Ha 40 anni, non ha altre malattie.', 'Ha 90 anni e molte malattie.']
          ] },
        { chi: 'un uomo di 55 anni', ruolo: 'Sei un commensale allo stesso tavolo.',
          apertura: 'Un uomo ha mangiato dei gamberi e sta male: ha la pelle rossa e fatica a respirare.',
          cosa: 'Un uomo di 55 anni ha mangiato dei gamberi. Ha la pelle rossa e gonfia, ha vomitato e fa fatica a respirare.',
          n: 'Una sola persona.', istr: 'anafilassi',
          clin: [
            ['Respira bene? Come?', 'No, respira con fatica e con un fischio.', 'Sì, respira bene.'],
            ['È allergico? Ha un autoiniettore di adrenalina?', 'Non so di allergie e non vedo nessun autoiniettore.', 'Sì, è allergico, ma ha già preso una pastiglia e sta meglio.'],
            ['Quanti anni ha? Ha altre malattie?', 'Ha circa 55 anni. Dice di non avere altre malattie.', 'Ha 20 anni ed è sano come un pesce.']
          ] }
      ]
    },
    {
      id: 'soffoca', titolo: 'Persona che si è soffocata con il cibo',
      luoghi: ['casa', 'ristorante', 'festa'],
      varianti: [
        { chi: 'un bambino di 5 anni', ruolo: 'Sei il padre.',
          apertura: 'Mio figlio si è soffocato con un boccone e non riesce a respirare.',
          cosa: 'Mio figlio di 5 anni stava mangiando e si è portato le mani al collo. Non riesce a respirare, a parlare né a tossire.',
          n: 'Una sola persona.', istr: 'soffocamento',
          clin: [
            ['Riesce a tossire, a parlare, a respirare?', 'No, non riesce né a parlare né a tossire.', 'Sì, tossisce forte e parla.'],
            ['Risponde? È sveglio?', 'È sveglio, ma è spaventato e non emette suoni.', 'No, è svenuto da cinque minuti.'],
            ['Quanti anni ha? Ha altre malattie?', 'Ha 5 anni e non ha altre malattie.', 'Ha 11 mesi ed è nato prematuro.']
          ] },
        { chi: 'un uomo di 78 anni', ruolo: 'Sei un cameriere.',
          apertura: 'Un cliente si è soffocato con un boccone e non riesce a respirare.',
          cosa: 'Un cliente di circa 78 anni stava mangiando e si è portato le mani alla gola. Non riesce a parlare né a tossire.',
          n: 'Una sola persona.', istr: 'soffocamento',
          clin: [
            ['Riesce a tossire, a parlare, a respirare?', 'No, non riesce né a parlare né a tossire.', 'Sì, tossisce forte e mi parla.'],
            ['Risponde? È sveglio?', 'È sveglio e mi guarda, ma non emette suoni.', 'No, è svenuto da cinque minuti.'],
            ['Ha malattie note o prende farmaci?', 'Non lo so: è un cliente che non conosco.', 'Sì, ha una grave malattia del cuore e prende molti farmaci.']
          ] },
        { chi: 'una bambina di 3 anni', ruolo: 'Sei la nonna.',
          apertura: 'Mia nipote si è soffocata con una caramella dura e non riesce a respirare.',
          cosa: 'Mia nipote di 3 anni stava mangiando una caramella dura e ha cominciato a diventare rossa. Non riesce a tossire né a parlare.',
          n: 'Una sola persona.', istr: 'soffocamento',
          clin: [
            ['Riesce a tossire, a parlare, a respirare?', 'No, non riesce né a parlare né a tossire.', 'Sì, tossisce e piange forte.'],
            ['Risponde? È sveglia?', 'È sveglia, ma è molto spaventata.', 'No, non risponde da cinque minuti.'],
            ['Quanti anni ha? Ha altre malattie?', 'Ha 3 anni e non ha altre malattie.', 'Ha 12 anni ed è allergica a tutto.']
          ] }
      ]
    },
    {
      id: 'ustione', titolo: 'Ustione in cucina',
      luoghi: ['casa', 'ristorante'],
      varianti: [
        { chi: 'una bambina di 6 anni', ruolo: 'Sei la madre.',
          apertura: 'Mia figlia si è ustionata con dell\'acqua bollente.',
          cosa: 'Mia figlia di 6 anni ha rovesciato una pentola di acqua bollente sul braccio. La pelle è rossa e ci sono delle bolle.',
          n: 'Una sola persona.', istr: 'ustione',
          clin: [
            ['Dov\'è l\'ustione? È grande?', 'È sul braccio sinistro, dalla mano al gomito.', 'È sulla schiena ed è piccolissima.'],
            ['Respira bene? È sveglia?', 'Sì, è sveglia, piange e respira bene.', 'No, non risponde.'],
            ['Quanti anni ha? Ha altre malattie?', 'Ha 6 anni e non ha altre malattie.', 'Ha 40 anni e soffre di cuore.']
          ] },
        { chi: 'una donna di 35 anni', ruolo: 'Sei il suo collega di cucina.',
          apertura: 'Una collega si è ustionata con l\'olio bollente.',
          cosa: 'Una collega di 35 anni ha rovesciato dell\'olio bollente sulla mano e sul polso. La pelle è rossa e ci sono delle bolle.',
          n: 'Una sola persona.', istr: 'ustione',
          clin: [
            ['Dov\'è l\'ustione? È grande?', 'È sulla mano destra e sul polso.', 'È sulle gambe ed è enorme.'],
            ['Respira bene? È sveglia?', 'Sì, è sveglia e respira bene.', 'No, non risponde.'],
            ['Quanti anni ha? Ha altre malattie?', 'Ha 35 anni e non ha altre malattie.', 'Ha 80 anni ed è allettata.']
          ] },
        { chi: 'un uomo di 50 anni', ruolo: 'Sei sua moglie.',
          apertura: 'Mio marito si è ustionato con una pentola bollente.',
          cosa: 'Mio marito di 50 anni ha preso una pentola bollente senza presine. Ha le dita e il palmo rossi, con delle bolle.',
          n: 'Una sola persona.', istr: 'ustione',
          clin: [
            ['Dov\'è l\'ustione? È grande?', 'È sul palmo e sulle dita della mano sinistra.', 'È sul viso ed è molto grande.'],
            ['Respira bene? È sveglio?', 'Sì, è sveglio e respira bene.', 'No, non risponde.'],
            ['Quanti anni ha? Ha altre malattie?', 'Ha 50 anni e prende farmaci per la pressione.', 'Ha 2 anni ed è molto malato.']
          ] }
      ]
    },
    {
      id: 'bici', titolo: 'Incidente in bicicletta',
      luoghi: ['strada', 'laghi', 'parco', 'santuario'],
      varianti: [
        { chi: 'un ciclista di 45 anni', ruolo: 'Sei un altro ciclista che passava.',
          apertura: 'Un ciclista è caduto dalla bici e non riesce ad alzarsi.',
          cosa: 'Un ciclista di circa 45 anni è caduto in curva. È sveglio e parla, ma ha molto dolore alla spalla e al polso.',
          n: 'Una sola persona.', istr: 'trauma',
          clin: [
            ['Risponde? È sveglio?', 'Sì, è sveglio e mi parla.', 'No, non risponde.'],
            ['Ha dolore? Dove? Sanguina?', 'Ha molto dolore alla spalla e al polso. Non sanguina molto.', 'Dice di non avere nessun dolore.'],
            ['Ha malattie note o prende farmaci?', 'Dice di non avere malattie e di non prendere farmaci.', 'Dice di avere una grave malattia del cuore.']
          ] },
        { chi: 'un ragazzo di 16 anni', ruolo: 'Sei un amico che era con lui.',
          apertura: 'Un ragazzo è caduto in bici e ha una ferita alla gamba che sanguina molto.',
          cosa: 'Un ragazzo di 16 anni è caduto dalla bici. Ha una ferita profonda sulla gamba che sanguina molto.',
          n: 'Una sola persona.', istr: 'emorragia',
          clin: [
            ['Risponde? È sveglio?', 'Sì, è sveglio e parla.', 'No, non risponde.'],
            ['Sanguina? Quanto?', 'Sì, sanguina molto dalla gamba.', 'No, è solo un graffietto.'],
            ['Ha malattie note o prende farmaci?', 'Non ha malattie e non prende farmaci.', 'Ha un\'emofilia e prende molte medicine.']
          ] },
        { chi: 'una ragazza di 30 anni', ruolo: 'Sei un passante.',
          apertura: 'Una ciclista è caduta e ha battuto la testa.',
          cosa: 'Una ragazza di circa 30 anni è caduta dalla bici e ha battuto la testa. Il casco si è rotto. È sveglia ma confusa e non ricorda cosa è successo.',
          n: 'Una sola persona.', istr: 'trauma',
          clin: [
            ['Risponde? È sveglia?', 'Sì, è sveglia ma confusa.', 'No, non risponde.'],
            ['Ha dolore? Dove? Sanguina?', 'Ha mal di testa e un po\' di dolore al collo. Non vedo sangue.', 'Dice di stare benissimo e vuole ripartire.'],
            ['Ha malattie note o prende farmaci?', 'Non so nulla di lei, non la conosco.', 'Sì, so che soffre di epilessia e prende farmaci.']
          ] }
      ]
    },
    {
      id: 'calore', titolo: 'Colpo di calore',
      luoghi: ['piazza', 'parco', 'parcheggio', 'campo', 'santuario'],
      varianti: [
        { chi: 'un uomo di 70 anni', ruolo: 'Sei un passante.',
          apertura: 'Un uomo ha preso troppo caldo, è confuso e ha la pelle molto calda.',
          cosa: 'Un uomo di circa 70 anni stava in piedi sotto il sole. Ora è confuso, ha la pelle molto calda e fatica a rispondere.',
          n: 'Una sola persona.', istr: 'calore',
          clin: [
            ['Risponde? È confuso?', 'Risponde a fatica ed è molto confuso.', 'Risponde benissimo ed è lucido.'],
            ['Com\'è la pelle? Sudata?', 'È molto calda.', 'È fredda e pallida.'],
            ['Ha malattie note o prende farmaci?', 'Non lo conosco, non so se ha malattie.', 'Sì, ha una malattia del cuore e prende molte medicine.']
          ] },
        { chi: 'un ragazzo di 20 anni', ruolo: 'Sei un compagno di squadra.',
          apertura: 'Un ragazzo ha giocato con un caldo forte e ora è confuso e agitato.',
          cosa: 'Un ragazzo di 20 anni ha giocato una partita con un caldo forte. Adesso è confuso e agitato, e ha la pelle molto calda.',
          n: 'Una sola persona.', istr: 'calore',
          clin: [
            ['Risponde? È confuso?', 'Risponde a fatica ed è agitato.', 'Risponde benissimo ed è calmo.'],
            ['Com\'è la pelle? Sudata?', 'È molto calda.', 'È fredda e pallida.'],
            ['Ha malattie note o prende farmaci?', 'Non ha malattie e non prende farmaci.', 'Sì, ha una grave malattia respiratoria.']
          ] },
        { chi: 'una donna di 65 anni', ruolo: 'Sei sua sorella.',
          apertura: 'Mia sorella ha preso troppo caldo, è confusa e non sta in piedi.',
          cosa: 'Mia sorella di 65 anni è stata ore sotto il sole. Adesso è confusa, ha la pelle molto calda e non riesce a stare in piedi.',
          n: 'Una sola persona.', istr: 'calore',
          clin: [
            ['Risponde? È confusa?', 'Risponde a fatica ed è confusa.', 'Risponde benissimo ed è lucida.'],
            ['Com\'è la pelle? Sudata?', 'È molto calda.', 'È fredda e pallida.'],
            ['Ha malattie note o prende farmaci?', 'Prende farmaci per la pressione.', 'Non ha mai preso farmaci e non ha mai avuto problemi.']
          ] }
      ]
    },
    {
      id: 'convulsioni', titolo: 'Convulsioni',
      luoghi: ['casa', 'piazza', 'parcheggio', 'ristorante'],
      varianti: [
        { chi: 'un uomo di 30 anni', ruolo: 'Sei un amico che è con lui.',
          apertura: 'Un uomo è caduto a terra e ha le convulsioni.',
          cosa: 'Un uomo di 30 anni è caduto a terra e ha scosse a tutto il corpo. Non risponde.',
          n: 'Una sola persona.', istr: 'convulsioni',
          clin: [
            ['Da quanto tempo dura? Succede per la prima volta?', 'Sono circa due minuti. Non so se è la prima volta.', 'Dura da un\'ora e mi ha detto che è la decima volta oggi.'],
            ['Risponde? Respira?', 'Non risponde. Respira, ma in modo irregolare.', 'Sì, risponde e respira benissimo.'],
            ['Ha malattie note o prende farmaci?', 'Non so di malattie.', 'Sì, ha una malattia del cuore e prende molte medicine.']
          ] },
        { chi: 'una donna di 50 anni', ruolo: 'Sei il marito.',
          apertura: 'Mia moglie è caduta a terra e ha le convulsioni.',
          cosa: 'Mia moglie di 50 anni è caduta a terra e ha scosse a tutto il corpo. Non risponde.',
          n: 'Una sola persona.', istr: 'convulsioni',
          clin: [
            ['Da quanto tempo dura? Succede per la prima volta?', 'Sono circa due minuti. Non è mai successo prima.', 'Dura da due ore e succede ogni giorno.'],
            ['Risponde? Respira?', 'Non risponde. Respira, ma in modo irregolare.', 'Sì, risponde e respira benissimo.'],
            ['Ha malattie note o prende farmaci?', 'Non ha malattie. Prende solo vitamine.', 'Sì, ha già avuto un infarto.']
          ] },
        { chi: 'un bambino di 7 anni', ruolo: 'Sei la zia.',
          apertura: 'Un bambino è caduto a terra e ha le convulsioni.',
          cosa: 'Mio nipote di 7 anni è caduto a terra e ha scosse a tutto il corpo. Non risponde.',
          n: 'Una sola persona.', istr: 'convulsioni',
          clin: [
            ['Da quanto tempo dura? Succede per la prima volta?', 'Sono circa due minuti. Non so se è la prima volta.', 'Dura da tre ore.'],
            ['Risponde? Respira?', 'Non risponde. Respira, ma in modo irregolare.', 'Sì, risponde e respira benissimo.'],
            ['Quanti anni ha? Ha malattie note?', 'Ha 7 anni. Non so di malattie.', 'Ha 20 anni e una malattia grave.']
          ] }
      ]
    },
    {
      id: 'svenimento', titolo: 'Svenimento',
      luoghi: ['santuario', 'piazza', 'parcheggio', 'ristorante'],
      varianti: [
        { chi: 'una donna di 60 anni', ruolo: 'Sei seduto accanto a lei.',
          apertura: 'Una signora è svenuta e adesso comincia a riprendersi.',
          cosa: 'Una signora di 60 anni è svenuta per pochi secondi, in un posto affollato e caldo. Adesso apre gli occhi ma è pallida. Prima di svenire ha detto di avere un dolore al petto.',
          n: 'Una sola persona.', istr: 'svenimento',
          clin: [
            ['Risponde? Respira normalmente?', 'Sì, risponde piano e respira normalmente.', 'No, non risponde e non respira normalmente.'],
            ['Ha dolore? Dove?', 'Sì, aveva un dolore al petto.', 'No, non ha mai avuto nessun dolore.'],
            ['Ha malattie note o prende farmaci?', 'Dice di prendere una pastiglia per la pressione.', 'Dice di non avere mai preso farmaci in vita sua.']
          ] },
        { chi: 'un uomo di 75 anni', ruolo: 'Sei una persona in fila dietro di lui.',
          apertura: 'Un signore è svenuto e poi si è ripreso, ma è molto pallido.',
          cosa: 'Un signore di circa 75 anni è svenuto mentre aspettava in fila. Non ha battuto la testa. Adesso è sveglio ma molto pallido e debole.',
          n: 'Una sola persona.', istr: 'svenimento',
          clin: [
            ['Risponde? Respira normalmente?', 'Sì, risponde piano e respira normalmente.', 'No, non risponde.'],
            ['Ha dolore? Dove? Palpitazioni?', 'Dice di sentire il cuore battere molto forte.', 'Dice di non sentire nulla di strano.'],
            ['Ha malattie note o prende farmaci?', 'Non lo conosco, non so se ha malattie.', 'Sì, ha diabete e cuore malato e prende molti farmaci.']
          ] },
        { chi: 'una ragazza di 17 anni', ruolo: 'Sei una compagna di scuola.',
          apertura: 'Una ragazza è svenuta e adesso si sta riprendendo.',
          cosa: 'Una ragazza di 17 anni è svenuta mentre era in piedi da molto tempo, con un caldo forte. Adesso è sveglia ma pallida. Cadendo ha battuto il ginocchio.',
          n: 'Una sola persona.', istr: 'svenimento',
          clin: [
            ['Risponde? Respira normalmente?', 'Sì, risponde e respira normalmente.', 'No, non risponde.'],
            ['Ha dolore? Dove?', 'Dice di avere male al ginocchio.', 'Dice di non avere male da nessuna parte e vuole correre.'],
            ['Ha malattie note o prende farmaci?', 'Dice di non avere malattie e di non prendere farmaci.', 'Dice di avere una grave malattia del cuore.']
          ] }
      ]
    },
    {
      id: 'taglio', titolo: 'Ferita profonda che sanguina',
      luoghi: ['casa', 'festa', 'parco'],
      varianti: [
        { chi: 'un uomo di 55 anni', ruolo: 'Sei sua figlia.',
          apertura: 'Mio padre si è ferito alla mano con delle cesoie e sanguina molto.',
          cosa: 'Mio padre di 55 anni stava potando e si è tagliato la mano con le cesoie. La ferita è profonda e sanguina molto.',
          n: 'Una sola persona.', istr: 'emorragia',
          clin: [
            ['Sanguina? Quanto?', 'Sì, sanguina molto dalla mano.', 'No, il sangue si è già fermato da solo.'],
            ['Risponde? È sveglio?', 'Sì, è sveglio ma molto pallido.', 'No, è svenuto e non risponde.'],
            ['Ha malattie note o prende farmaci?', 'Prende un farmaco per far scorrere meglio il sangue.', 'Non prende nessun farmaco e non ha malattie.']
          ] },
        { chi: 'una donna di 42 anni', ruolo: 'Sei un\'amica che è con lei.',
          apertura: 'Una donna si è tagliata la gamba con un vetro e sanguina molto.',
          cosa: 'Una donna di 42 anni è caduta su un vetro rotto e si è tagliata la gamba. La ferita è profonda e sanguina molto.',
          n: 'Una sola persona.', istr: 'emorragia',
          clin: [
            ['Sanguina? Quanto?', 'Sì, sanguina molto dalla gamba.', 'No, è un graffio piccolo.'],
            ['Risponde? È sveglia?', 'Sì, è sveglia ma spaventata e pallida.', 'No, non risponde.'],
            ['Ha malattie note o prende farmaci?', 'Dice di non avere malattie.', 'Dice di avere una grave malattia del sangue.']
          ] },
        { chi: 'un ragazzo di 19 anni', ruolo: 'Sei un amico che è con lui.',
          apertura: 'Un ragazzo si è tagliato il braccio con una lamiera e sanguina molto.',
          cosa: 'Un ragazzo di 19 anni si è tagliato l\'avambraccio con una lamiera. La ferita è profonda e sanguina molto.',
          n: 'Una sola persona.', istr: 'emorragia',
          clin: [
            ['Sanguina? Quanto?', 'Sì, sanguina molto dall\'avambraccio.', 'No, non sanguina quasi più.'],
            ['Risponde? È sveglio?', 'Sì, è sveglio ma molto pallido.', 'No, non risponde.'],
            ['Ha malattie note o prende farmaci?', 'Non ha malattie e non prende farmaci.', 'Sì, prende molti farmaci per una grave malattia.']
          ] }
      ]
    }
  ];

  /* ---------- Frasi dell'operatore e risposte per tipo di domanda ---------- */
  var OPERATORE = {
    saluto: ['112, numero unico di emergenza. Mi dica.', '112, numero unico di emergenza. Qual è l\'emergenza?'],
    domande: {
      luogo: [
        'Mi dica dove si trova: Comune, via e numero civico. Se non li sa, mi dica i punti di riferimento.',
        'Dove si trova esattamente? Mi dia Comune, via, civico o un punto di riferimento.'
      ],
      cosa: ['Mi racconti con precisione che cosa è successo.', 'Che cosa è successo, nel dettaglio?'],
      persone: ['Quante persone hanno bisogno di aiuto?', 'Quante persone sono coinvolte?'],
      pericoli: [
        'Ci sono pericoli intorno a lei o alla persona? Per esempio traffico, fumo, corrente elettrica, gas.',
        'C\'è qualche pericolo nel posto dove siete?'
      ],
      numero: [
        'Mi dà un numero di telefono per richiamarla, se cade la linea?',
        'Su quale numero può essere richiamato?'
      ]
    },
    ripeti: [
      'Non ho capito bene. Riproviamo con calma.',
      'Mi serve una risposta più precisa. Riproviamo insieme.',
      'Ho bisogno di una risposta precisa. Riproviamo.'
    ],
    trasferimento: 'Ho le informazioni che mi servono. Le passo subito l\'emergenza sanitaria. Resti in linea, non riattacchi.',
    nota_trasferimento: 'La chiamata passa alla centrale dell\'emergenza sanitaria (ARES 118), insieme alla scheda con i dati.',
    san_apertura: 'Sono l\'operatore dell\'emergenza sanitaria. Ho davanti i dati che ha dato al 112. Mi conferma dove si trova?',
    san_confermo: 'Perfetto. Ora le faccio alcune domande sulle condizioni della persona.',
    prima_mossa: 'Mando i soccorsi. Intanto resti con la persona. Mi dica che cosa sta per fare per aiutarla.',
    ordine: 'Bene. Ora la guido io. Tocchi i passi nell\'ordine in cui li fa, uno dopo l\'altro.',
    chiusura: 'I soccorsi sono in arrivo. Ora che cosa fa con il telefono?',
    fine: 'L\'ambulanza sta arrivando. Resti con la persona e mi dica se cambia qualcosa. Può chiudere quando glielo dico io. Tenga libero il telefono.'
  };

  var PERSONE_SBAGLIATE = ['Sono almeno tre persone.', 'Non lo so, non ho guardato.', 'Siamo in tanti, ma non so chi sta male.'];
  var PERICOLI_SBAGLIATE_SI = ['Nessun pericolo.', 'Non ci ho fatto caso.', 'Non lo so, decidete voi.'];
  var PERICOLI_SBAGLIATE_NO = ['Non ci ho fatto caso.', 'Non lo so, non ho guardato.', 'Prima mandate l\'ambulanza, poi guardo.'];
  var NUMERO_SBAGLIATE = ['Non ricordo il mio numero.', 'Chiamatemi più tardi, ora non posso dirlo.', 'Meglio che richiami io il 112 tra un po\'.'];
  var CLIN_GENERICHE = ['Non ho guardato, non saprei dire.', 'Ora non posso, devo andare a prendere altro.', 'Mi pare tutto a posto, non è grave.', 'Venite subito, poi lo vedrete voi.'];
  var APERTURE_SBAGLIATE = [
    'Aiuto! Presto, venite subito, vi prego!',
    'È una storia lunga: stavamo passeggiando, poi abbiamo incontrato dei conoscenti e…',
    'Mi può passare i carabinieri?',
    'Salve, avrei bisogno di un\'informazione.',
    'Pronto? Mi sente? Pronto? Pronto?'
  ];

  /* ---------- Eventi di circostanza ---------- */
  var EVENTI = {
    rete: {
      op: 'La sento male, la voce si interrompe. Ripeta con calma.',
      giusta: 'Ripeto con calma e a voce chiara, restando in linea.',
      sbagliate: ['Riattacco e richiamo, così si sente meglio.', 'Parlo più in fretta, così finisco prima.', 'Aspetto un po\' in silenzio, poi vedo.'],
      perche: 'Non riattaccare: resta in linea e parla con voce chiara. Se la linea cade prima del passaggio alla centrale sanitaria, l\'operatore del 112 ti richiama; anche la centrale sanitaria può richiamare, quindi tieni il telefono libero e acceso.',
      f: 'DTO_ARES'
    },
    rumore: {
      op: 'C\'è molto rumore e faccio fatica a sentirla. Mi risponda una domanda alla volta.',
      giusta: 'Parlo con voce chiara, vicino al telefono, e rispondo a una domanda alla volta.',
      sbagliate: ['Urlo più forte che posso, senza ascoltare.', 'Aspetto che il rumore finisca.', 'Riattacco e richiamo quando c\'è più silenzio.'],
      perche: 'Voce chiara e risposte a ogni domanda: le domande servono a valutare la situazione.',
      f: 'ARES'
    },
    agitato: {
      op: 'Capisco che è agitato. Respiri e mi risponda a una domanda alla volta.',
      giusta: 'Respiro e rispondo con calma, a una domanda alla volta, senza interrompere.',
      sbagliate: ['Non c\'è tempo, venite e basta!', 'Non riesco a rispondere, mandate qualcuno e basta.', 'Aspetto che risponda un altro al posto mio.'],
      perche: 'Rispondere con calma a tutte le domande non fa perdere tempo: servono a capire la situazione.',
      f: 'ARES'
    }
  };

  /* ---------- Spiegazioni (perché la risposta giusta è giusta) ---------- */
  var PERCHE = {
    apertura: ['In poche parole: serve un\'ambulanza, che cosa è successo, dove (il Comune). L\'operatore individua il tipo di emergenza durante la conversazione.', 'DTO'],
    luogo_punto: ['Indica il Comune, la via o il luogo e i punti di riferimento, il più preciso possibile.', 'ARES'],
    luogo_indirizzo: ['Comune, via e numero civico, più i punti di riferimento che aiutano a trovarti.', 'ARES'],
    luogo_ignoto: ['Se non conosci il posto, non inventare un indirizzo: di\' il Comune e i punti di riferimento che vedi.', 'ARES'],
    cosa: ['Spiega l\'accaduto nel dettaglio: l\'operatore capisce quanto è grave e chi mandare.', 'ARES'],
    persone: ['Dire quante persone sono coinvolte è una delle informazioni richieste.', 'ARES'],
    pericoli: ['Dire se ci sono pericoli protegge te e i soccorritori; ci si avvicina solo se è sicuro. La regola d\'oro: prima metti in sicurezza te e la persona.', 'BLS'],
    numero: ['Il recapito telefonico serve per richiamarti. Lascia libero il telefono: la centrale potrebbe richiamare in qualsiasi momento.', 'ARES'],
    trasferimento: ['Resta in linea: la chiamata e la scheda con i tuoi dati passano insieme all\'operatore sanitario. Non devi chiamare di nuovo.', 'DTO'],
    san_luogo: ['L\'operatore sanitario chiede solo di confermare dove sei. Rispondi in breve e con calma.', 'DTO'],
    clin: ['Servono le condizioni della persona: se risponde, se respira, se sanguina, se ha dolore. Contano anche le situazioni particolari.', 'ARES'],
    chiusura: ['Resta in linea e chiudi solo quando te lo dice l\'operatore. Poi tieni libero il telefono: la centrale potrebbe richiamare.', 'NUE_ARES']
  };

  /* ---------- Gioco libero (17/12/2026): conseguenze, esiti e frasi di chiusura ----------
     I minuti e i punti sono regole di gioco, dichiarate in FONTI.md («Conseguenze e sconfitte»).
     Testi da far rivedere al medico e al correttore di bozze. Il soggetto è l'azione, mai «tu». */
  var LIBERO = {
    /* conseguenza mostrata nella scena dopo una risposta che non aiuta */
    conseguenze: {
      apertura: 'L\'operatore deve fare altre domande per capire: tempo perso.',
      luogo: 'Il luogo non è preciso: i soccorsi dovranno cercare il posto e arriveranno più tardi.',
      cosa: 'L\'operatore non sa ancora che cosa è successo: i soccorsi partono più tardi.',
      persone: 'L\'operatore deve chiedere di nuovo: tempo perso.',
      pericoli_si: 'Il pericolo non è stato detto: i soccorritori dovranno mettere in sicurezza il posto prima di avvicinarsi.',
      pericoli_no: 'L\'operatore deve chiedere di nuovo: tempo perso.',
      numero: 'Senza un numero sicuro, se la linea cade richiamare è più difficile.',
      numero_rete: 'La linea cade e, senza un numero sicuro, la richiamata arriva più tardi: tempo perso.',
      evento_riattacco: 'La linea è stata chiusa: la chiamata riparte da capo, tempo perso.',
      evento: 'L\'operatore fatica a capire: tempo perso.',
      trasferimento_riattacco: 'La chiamata è stata chiusa prima del passaggio: le istruzioni arrivano più tardi.',
      trasferimento_tasca: 'L\'operatore sanitario non riesce a parlare con chi chiama: tempo perso.',
      san_luogo: 'L\'operatore sanitario deve chiedere di nuovo: tempo perso.',
      clin: 'L\'operatore sanitario non ha l\'informazione che serve: tempo perso.',
      clin_contraria: 'L\'operatore sanitario ha un\'informazione sbagliata sulle condizioni della persona.',
      respira_contraria: 'L\'operatore sanitario crede che la persona respiri normalmente: le istruzioni saranno per un altro quadro.',
      ordine: 'I passi non sono nell\'ordine giusto: si perde tempo.',
      chiusura: 'La linea è stata chiusa prima del tempo: l\'operatore non può più guidare fino all\'arrivo dei soccorsi.'
    },
    /* il caso diventa arresto (regola di gioco, solo per posizione laterale e svenimento) */
    peggiora_arresto: 'Nella scena: la persona non risponde più e non respira normalmente.',
    op_arresto: 'La persona non risponde e non respira normalmente. Che cosa fa adesso?',
    peggiora: 'Nella scena: la persona sta peggio.',
    soccorsi_partiti: 'I soccorsi sono partiti.',
    soccorsi_arrivati: 'I soccorsi sono arrivati.',
    aiuto_titolo: 'Con aiuto:',
    /* esiti */
    sconfitta: 'Questa simulazione finisce male: le possibilità di farcela sono finite prima dell\'arrivo dei soccorsi. Nella realtà il risultato non dipende solo da chi aiuta.',
    vita_ok: 'I soccorsi sono arrivati al minuto {t} e hanno preso in carico la persona.',
    altro_ok: 'I soccorsi sono arrivati al minuto {t}: la persona è stata aiutata nel modo giusto fino al loro arrivo.',
    altro_errori: 'I soccorsi sono arrivati al minuto {t}: la persona non è peggiorata.',
    altro_peggio: 'I soccorsi sono arrivati al minuto {t}. La persona sta peggio di prima.',
    vita_errori: 'All\'arrivo dei soccorsi, al minuto {t}, le possibilità di farcela erano {l}.',
    vita_perfetta: 'La persona è stata aiutata nel modo giusto fino all\'arrivo dei soccorsi.',
    /* nella sconfitta: che cosa avrebbe aiutato di più (mai come colpa al passato; psicologo, 17/12/2026) */
    causa: {
      arresto: 'iniziare prima la rianimazione',
      soffocamento: 'iniziare prima i colpi tra le scapole e le compressioni sulla pancia',
      emorragia: 'tenere una pressione continua sulla ferita',
      anafilassi: 'iniziare prima i gesti giusti: tenerla seduta o sdraiata e, se c\'è l\'autoiniettore, usarlo subito',
      respira: 'dire che la persona non respirava normalmente: così sarebbe iniziata la rianimazione',
      luogo: 'dare subito ai soccorsi il posto giusto',
      linea: 'restare in linea fino alle istruzioni dell\'operatore',
      tempo: 'perdere meno tempo durante la chiamata'
    },
    causa_pre: 'Che cosa avrebbe aiutato di più: ',
    /* regole di gioco dichiarate a chi gioca (medico, 17/12/2026) */
    regole_gioco: 'Sono regole del gioco: i minuti e le «possibilità di farcela» non sono dati clinici.',
    /* sotto l'esito, sempre, in corpo normale (psicologo, 17/12/2026) */
    sostegno: 'Non è colpa di nessuno: è una simulazione, serve a imparare. Se ti ha colpito, fai una pausa o parlane con un adulto di cui ti fidi.',
    /* effetto in breve, nel momento decisivo */
    effetto_breve: {
      tempo: 'Servivano più risposte: i soccorsi sono partiti più tardi.',
      luogo: 'Il luogo era meno preciso: i soccorsi hanno impiegato più tempo a trovarlo.',
      linea: 'Così la guida dell\'operatore si è interrotta.',
      respira: 'Così le istruzioni erano per un altro quadro.',
      aiuto: 'Così l\'aiuto giusto è iniziato più tardi.'
    },
    nessun_errore: 'Le risposte sono state chiare e i soccorsi non hanno perso tempo.',
    /* cose fatte bene */
    bene: {
      prima_mossa: 'La prima mossa era quella giusta.',
      luogo: 'Il luogo è stato detto con precisione.',
      trasferimento: 'La linea è rimasta aperta nel passaggio alla centrale sanitaria.',
      ordine: 'I passi sono stati fatti nell\'ordine giusto.',
      cosa: 'L\'accaduto è stato raccontato nel dettaglio.',
      chiusura: 'Il telefono è rimasto libero fino alla fine.',
      pericoli: 'I pericoli intorno sono stati detti.',
      numero: 'Il numero per richiamare è stato dato.'
    },
    /* una sola regola da ricordare, per tipo di passo */
    ricorda: {
      luogo: 'Di\' dove sei: Comune, via, numero civico e punti di riferimento.',
      luogo_ignoto: 'Non inventare un indirizzo.',
      domande: 'Rispondi con calma a ogni domanda: serve a valutare la situazione.',
      pericoli: 'Prima metti in sicurezza te e la persona; ci si avvicina solo se è sicuro.',
      cosa: 'Racconta i fatti nel dettaglio.',
      persone: 'Di\' quante persone sono coinvolte, anche se è una sola, e rispondi con calma alle altre domande.',
      riattacco: 'Non riattaccare prima che te lo dica l\'operatore.',
      linea: 'Chiudi solo quando te lo dice l\'operatore, poi tieni libero il telefono.'
    },
    /* frasi di chiusura (corrette dal medico il 17/12/2026) */
    chiusura_arresto: [
      'Iniziare subito la rianimazione è meglio che non fare nulla. L\'esito dipende da molti fattori, non solo da chi aiuta.',
      'Anche quando si fa tutto bene, nella realtà il risultato non è garantito: la rianimazione e il defibrillatore aumentano le probabilità di sopravvivenza, non le assicurano.'
    ],
    chiusura_altri: ['Nella realtà i soccorritori fanno tutto il possibile. Non sempre basta. L\'esito dipende da molti fattori, non solo da chi aiuta.'],
    livelli_vita: ['buone', 'in calo', 'molto basse'],
    livelli_altri: ['stabile', 'sta peggio', 'sta peggio ancora']
  };

  window.DATI112 = {
    VIE: VIE, PIANI: PIANI, LUOGHI: LUOGHI, ISTRUZIONI: ISTRUZIONI, CASI: CASI,
    OPERATORE: OPERATORE, EVENTI: EVENTI, PERCHE: PERCHE, LIBERO: LIBERO,
    PERSONE_SBAGLIATE: PERSONE_SBAGLIATE, PERICOLI_SBAGLIATE_SI: PERICOLI_SBAGLIATE_SI,
    PERICOLI_SBAGLIATE_NO: PERICOLI_SBAGLIATE_NO, NUMERO_SBAGLIATE: NUMERO_SBAGLIATE,
    CLIN_GENERICHE: CLIN_GENERICHE, APERTURE_SBAGLIATE: APERTURE_SBAGLIATE,
    FONTI_BREVI: { ARES: 'ARES 118', DTO: 'Disciplinare NUE 112', DTO_ARES: 'Disciplinare NUE 112 e ARES 118', NUE_ARES: 'prassi NUE 112 e ARES 118', PS: 'pagina Primo soccorso del sito', IRC: 'linee guida IRC 2025', BLS: 'linee guida IRC 2025, BLS adulto', ERC: 'linee guida ERC/IRC 2021', CDC: 'CDC, primo soccorso nelle crisi convulsive' },
    FONTI: {
      ARES: 'ARES 118, «Quando chiamare il 118 e cosa dire»',
      DTO: 'Ministero dell\'Interno, Disciplinare tecnico NUE 112',
      PS: 'Pagina Primo soccorso di questo sito (linee guida ERC/IRC 2025)',
      IRC: 'Linee guida IRC 2025, cap. 12 Primo soccorso',
      ERC: 'Linee guida ERC/IRC 2021, cap. 8 Primo soccorso',
      BLS: 'Linee guida IRC 2025, cap. 4 BLS adulto',
      CDC: 'CDC, «First Aid for Seizures» (15/05/2024)',
      DTO_ARES: 'Disciplinare tecnico NUE 112 e ARES 118',
      NUE_ARES: 'Prassi dei servizi NUE 112; ARES 118 per il telefono libero'
    }
  };
})();
