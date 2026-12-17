/* Le opere di misericordia: testi e storie.
   Qui stanno TUTTI i contenuti, separati dal codice (gioco.js), per la revisione
   della guida spirituale e del medico dell'emergenza.
   Segnaposto nei testi: {A} {B} nome dei personaggi; {A:lui} lui/lei; {A:lo} lo/la;
   {A:gli} gli/le; {A:o} o/a; {A:suo} suo/sua; {A:eta} età; {R} una persona aiutata
   in precedenza; {luogo} "in piazza", "al mercato"...; {Luogo} con la maiuscola;
   {quando} "Una mattina d'autunno". Persone e luoghi sono immaginari. */
(function () {
  'use strict';

  /* Le 14 opere. Fonte: Compendio del Catechismo della Chiesa Cattolica, Appendice
     «Formule di dottrina cattolica»; Catechismo della Chiesa Cattolica n. 2447.
     «legame» collega l'opera a ciò che la Misericordia di Ariccia fa davvero
     (dati dal sito: chi-siamo, servizi, diventa-volontario, storia-e-tradizione). */
  var OPERE = [
    { nome: 'Dar da mangiare agli affamati', tipo: 'corporale',
      frase: 'Dare da mangiare a chi ha fame, con rispetto e senza far sentire in debito.',
      legame: 'Alla Misericordia di Ariccia c’è il Banco Alimentare, e ogni anno si partecipa alla Colletta Alimentare nei supermercati del territorio.' },
    { nome: 'Dar da bere agli assetati', tipo: 'corporale',
      frase: 'Un bicchiere d’acqua, un posto all’ombra e un po’ di attenzione: a volte è già un aiuto vero.',
      legame: 'La Misericordia di Ariccia offre assistenza a eventi e manifestazioni, con presidio sanitario a gare, feste e sagre del territorio.' },
    { nome: 'Vestire gli ignudi', tipo: 'corporale',
      frase: 'Dare ciò che serve per ripararsi dal freddo, senza mettere nessuno in imbarazzo.',
      legame: 'Il Centro di Ascolto della Misericordia di Ariccia offre aiuto alimentare e ascolto a chi si rivolge alla sede.' },
    { nome: 'Alloggiare i pellegrini', tipo: 'corporale',
      frase: 'Accogliere chi è di passaggio e non conosce il posto: una porta aperta, un’indicazione, un ascolto.',
      legame: 'Nella storia delle Misericordie c’è sempre stato l’accogliere i forestieri; oggi, ad Ariccia, si comincia da una sede aperta e da un ascolto.' },
    { nome: 'Visitare gli infermi', tipo: 'corporale',
      frase: 'Andare a trovare chi è malato o solo: la presenza conta quanto le cure.',
      legame: 'La Misericordia di Ariccia fa trasporto infermi con due ambulanze; fino al 2020 aveva anche i volontari ospedalieri all’ospedale di Velletri.' },
    { nome: 'Visitare i carcerati', tipo: 'corporale',
      frase: 'Non lasciare nessuno fuori dalla comunità: vale per chi è in carcere, per le loro famiglie e per chi esce.',
      legame: 'Nella lunga storia delle Misericordie c’è anche l’assistenza ai carcerati.' },
    { nome: 'Seppellire i morti', tipo: 'corporale',
      frase: 'Rispettare chi non c’è più e stare vicino a chi resta.',
      legame: 'La Misericordia di Ariccia ha gestito il Cimitero di Ariccia dal 2000 al 2013, per essere vicina alle persone nei momenti del dolore.' },
    { nome: 'Consigliare i dubbiosi', tipo: 'spirituale',
      frase: 'Aiutare chi è incerto a vedere chiaro, senza decidere al suo posto.',
      legame: 'Il Centro di Ascolto aiuta le persone a districarsi tra problemi di varia natura: questioni legali, bollette, accesso agli aiuti.' },
    { nome: 'Insegnare agli ignoranti', tipo: 'spirituale',
      frase: 'Condividere ciò che sai, con pazienza, senza far pesare a nessuno ciò che non sa.',
      legame: 'La Misericordia di Ariccia organizza corsi di formazione, come il primo soccorso, e i nuovi volontari imparano tutto insieme, passo dopo passo.' },
    { nome: 'Ammonire i peccatori', tipo: 'spirituale',
      frase: 'Dire con rispetto, in privato e senza giudicare, una cosa vera che l’altro non vorrebbe sentire.',
      legame: 'In squadra capita di dover dire cose scomode: si dicono con garbo e a voce bassa, per il bene del servizio.' },
    { nome: 'Consolare gli afflitti', tipo: 'spirituale',
      frase: 'Stare accanto a chi è triste, prima di dare consigli.',
      legame: 'Il Centro di Ascolto è un luogo dove le persone vengono ascoltate; nelle sue giornate in sede c’è anche il supporto di uno psicologo.' },
    { nome: 'Perdonare le offese', tipo: 'spirituale',
      frase: 'Lasciar andare il rancore e ricominciare, senza far finta che nulla sia successo.',
      legame: 'Chi lavora in squadra sa che il servizio va avanti solo se ci si perdona e ci si parla.' },
    { nome: 'Sopportare pazientemente le persone moleste', tipo: 'spirituale',
      frase: 'Avere pazienza con chi ci stanca, ricordando che è una persona con la sua storia. La pazienza non obbliga a subire prepotenze.',
      legame: 'Nell’accompagnamento nella vita di ogni giorno (la spesa, la posta, il medico) i volontari prendono a casa la persona, la aspettano e la riportano indietro, con calma.' },
    { nome: 'Pregare Dio per i vivi e per i morti', tipo: 'spirituale',
      frase: 'Ricordare gli altri davanti a Dio, accanto all’aiuto concreto e mai al suo posto.',
      legame: 'La Misericordia di Ariccia ha un Correttore Spirituale; sul sito ci sono la liturgia del giorno e dei libretti per pregare. Il motto delle Misericordie è «Che Iddio te ne renda merito».' }
  ];

  /* Personaggi: nomi comuni inventati, nessuna persona reale. g = m/f, e = età, k = tipo di disegno. */
  function P(k, lista) {
    var out = [], i, p;
    for (i = 0; i < lista.length; i++) {
      p = lista[i].split(':');
      out.push({ n: p[0], g: p[1], e: +p[2], k: k });
    }
    return out;
  }
  var PERSONE = {
    anziano: P('anziano', ['Giuseppe:m:81', 'Maria:f:78', 'Franco:m:76', 'Lina:f:84', 'Luciano:m:79', 'Rosa:f:73', 'Enzo:m:86', 'Teresa:f:80', 'Elda:f:77', 'Mario:m:74']),
    adulto: P('adulto', ['Paolo:m:42', 'Elena:f:38', 'Roberto:m:51', 'Daniela:f:46', 'Stefano:m:35', 'Monica:f:49', 'Claudio:m:55', 'Sara:f:33', 'Ahmed:m:40', 'Ioana:f:37']),
    ragazzo: P('ragazzo', ['Matteo:m:13', 'Chiara:f:12', 'Davide:m:14', 'Sofia:f:13', 'Simone:m:12', 'Giorgia:f:14', 'Tommaso:m:11', 'Alice:f:12', 'Karim:m:13', 'Anita:f:11']),
    bimbo: P('bimbo', ['Leo:m:6', 'Emma:f:7', 'Pietro:m:5', 'Giada:f:6', 'Nora:f:8', 'Andrea:m:7']),
    viaggiatore: P('adulto', ['Hana:f:29', 'Tomas:m:34', 'Samir:m:31', 'Nadia:f:27', 'Piotr:m:45', 'Lucia:f:52']),
    volontario: P('ragazzo', ['Federica:f:19', 'Giorgio:m:21', 'Marta:f:18', 'Daniele:m:20', 'Beatrice:f:22', 'Luca:m:17'])
  };

  var LUOGHI = {
    piazza:     { in: 'in piazza',                    nome: 'La piazza',
                  riga: ['La fontana mormora.', 'Qualcuno siede sulle panchine a guardare passare il paese.'] },
    portici:    { in: 'sotto i portici',              nome: 'I portici',
                  riga: ['Sotto i portici i passi fanno eco.', 'Le vetrine dei negozi si specchiano sul selciato.'] },
    mercato:    { in: 'al mercato',                   nome: 'Il mercato',
                  riga: ['Le voci dei banchi si mescolano.', 'Tra i banchi c’è un gran viavai di borse e carrelli.'] },
    scuola:     { in: 'a scuola',                     nome: 'La scuola',
                  riga: ['In corridoio si sentono porte che sbattono e voci.', 'Lo zaino di qualcuno è rimasto aperto sul pavimento.'] },
    parrocchia: { in: 'in parrocchia',                nome: 'La parrocchia',
                  riga: ['Le campane del paese segnano l’ora.', 'Dalla porta della chiesa arriva un po’ di fresco e di silenzio.'] },
    sede:       { in: 'alla sede della Misericordia', nome: 'La sede della Misericordia',
                  riga: ['In sede c’è odore di caffè e di fogli stampati.', 'Qualcuno sistema le sedie per la riunione.'] },
    casariposo: { in: 'alla casa di riposo',          nome: 'La casa di riposo',
                  riga: ['Nel corridoio c’è profumo di minestra.', 'Una radio suona piano da una stanza vicina.'] },
    stazione:   { in: 'alla stazione',                nome: 'La stazione',
                  riga: ['Un altoparlante annuncia un treno.', 'Sul binario un orologio segna i minuti con uno scatto.'] }
  };

  var STAGIONI = {
    primavera: { di: 'di primavera', riga: ['L’aria è mite.', 'Sui rami spuntano le prime foglie.'] },
    estate:    { di: 'd’estate',    riga: ['Fa caldo.', 'Il sole picchia sul selciato.'] },
    autunno:   { di: 'd’autunno',   riga: ['Nell’aria c’è odore di legna e foglie.', 'Le foglie si raccolgono negli angoli.'] },
    inverno:   { di: 'd’inverno',   riga: ['Fa freddo e il fiato si vede.', 'Tutti camminano un po’ curvi, con le mani in tasca.'] }
  };
  var MOMENTI = { mattina: 'Una mattina', pomeriggio: 'Un pomeriggio', sera: 'Una sera' };

  /* Una scelta: [testo, valore, spiegazione]. Valore 2 = il gesto giusto, 1 = va bene ma si può fare meglio, 0 = da rivedere.
     Le scelte non umiliano mai: spiegano. */
  var E = [];
  function ep(id, opera, o) { o.id = id; o.opera = opera; E.push(o); }

  /* ---- 1. Dar da mangiare agli affamati ---- */
  ep('mangiare-1', 0, {
    luoghi: ['piazza', 'mercato', 'portici', 'sede'], chi: { A: 'adulto' },
    titolo: 'Il banchetto della colletta',
    intro: 'Dai una mano al banchetto della raccolta di cibo. {A} si ferma a qualche passo, guarda le scatole di pasta e di pelati e non si avvicina. Sembra in imbarazzo.',
    scelte: [
      ['{A:Gli} sorridi, {A:lo} saluti e {A:gli} dici, a voce bassa, che in sede c’è chi ascolta e spiega come funziona il Banco Alimentare.', 2, 'Hai tolto l’imbarazzo. Chi chiede aiuto spesso lo fa dopo molta fatica: accoglierlo con semplicità rispetta la sua dignità.'],
      ['Chiami ad alta voce il responsabile: «C’è qui una persona che ha bisogno!»', 1, 'L’intenzione è buona, ma così tutti si sono girati. L’aiuto va dato con discrezione: prima la persona, poi il pacco.'],
      ['{A:Gli} chiedi se ne ha davvero bisogno.', 0, 'Chiedere conto a chi è in difficoltà, davanti a tutti, mette a disagio. Si ascolta con rispetto, a voce bassa e senza fare l’esame a nessuno.']
    ],
    ritorno: '{A} ti saluta con un cenno: ha capito di poter tornare senza vergogna.'
  });
  ep('mangiare-2', 0, {
    luoghi: ['scuola', 'piazza', 'parrocchia'], chi: { A: 'ragazzo' }, momenti: ['mattina', 'pomeriggio'],
    titolo: 'La merenda che manca',
    intro: 'All’intervallo {A} non tira fuori nulla dallo zaino. Dice di non avere fame, ma lo stomaco borbotta forte.',
    scelte: [
      ['Apri la tua merenda e dici: «È buona, la dividiamo?»', 2, 'Hai dato senza far sentire {A} in debito. Il bello dell’aiuto è quando sembra una cosa tra amici.'],
      ['Dici agli altri: «{A} non ha la merenda, portate qualcosa!»', 1, 'Tutti hanno qualcosa da dare, ma così {A} è diventat{A:o} il centro dell’attenzione. Meglio un gesto semplice, a voce bassa.'],
      ['Fai finta di niente e mangi la tua merenda.', 0, 'Capita di non sapere cosa fare. La prossima volta ricorda che bastano un sorriso e un «vuoi un po’ della mia?».']
    ],
    ritorno: '{A} oggi ti ha tenuto un posto vicino a sé, e ti ha offerto una caramella.'
  });

  /* ---- 2. Dar da bere agli assetati ---- */
  ep('bere-1', 1, {
    luoghi: ['mercato', 'piazza', 'stazione', 'portici'], chi: { A: 'anziano' }, stagioni: ['estate'],
    titolo: 'Una coda al caldo',
    intro: 'Fa caldo e c’è un po’ di coda. {A} si asciuga la fronte, ha la borsa piena e niente da bere. Ti accorgi che ha il viso rosso e il passo incerto.',
    scelte: [
      ['{A:Gli} chiedi come sta e {A:lo} fai sedere all’ombra: se è lucid{A:o} {A:gli} porti dell’acqua fresca e resti con {A:lui}. Se è confus{A:o}, molto pallid{A:o} o non risponde bene, chiami subito il 112, non {A:gli} dai da bere e resti con {A:lui}.', 2, 'Perfetto: prima guardi come sta, poi ombra, acqua fresca da bere se è lucida e qualcuno che resta accanto. Se la persona sta male davvero, il numero da chiamare è il 112, senza aspettare, e non si dà da bere.'],
      ['{A:Gli} dici che c’è una fontana poco più in là e prosegui per la tua strada.', 0, 'Non basta: con il viso rosso e il passo incerto, al caldo, la persona non va lasciata sola né mandata a camminare. Va accompagnata all’ombra e controllata; se è lucida si fa bere, se è confusa o molto pallida si chiama il 112.'],
      ['{A:Gli} dici di sbrigarsi a fare la spesa, così torna prima a casa.', 0, 'Con il caldo la fretta non aiuta. Prima ci si ferma e si beve, poi si pensa al resto.']
    ],
    ritorno: '{A} ti ha portato un sacchetto di albicocche, per ringraziarti dell’acqua.'
  });
  ep('bere-2', 1, {
    luoghi: ['piazza', 'portici', 'stazione'], chi: { A: 'adulto' }, stagioni: ['primavera', 'estate', 'autunno'],
    titolo: 'Al traguardo della corsa',
    intro: 'Una corsa non competitiva attraversa il paese e tu sei con i volontari al punto di ristoro. {A} arriva al traguardo di corsa, ma si ferma di colpo, pallid{A:o} e un po’ barcollante.',
    scelte: [
      ['{A:Lo} fai sedere (o sdraiare, se sta per svenire) e avvisi subito i soccorritori del presidio sanitario; {A:gli} dai un po’ d’acqua solo se è lucid{A:o} e i soccorritori non dicono diversamente.', 2, 'Hai fatto bene: fermarsi, sedersi e far vedere la persona a chi è formato, dando da bere solo a chi è lucido. Nei presidi dei grandi eventi i soccorritori ci sono per questo. Se il presidio non c’è o la persona peggiora o è confusa, si chiama il 112.'],
      ['{A:Gli} passi una bottiglia e {A:lo} lasci ripartire per tornare a casa.', 0, 'Una persona pallida e barcollante dopo lo sforzo non va lasciata ripartire da sola: va fatta fermare e controllata da chi è formato. L’acqua si dà solo se è lucida.'],
      ['{A:Gli} dici di continuare a muoversi, che è meglio per riprendersi.', 0, 'Una persona pallida e barcollante deve fermarsi e farsi controllare, non continuare a muoversi.']
    ],
    ritorno: '{A} l’anno dopo si è iscritt{A:o} alla corsa e ti ha cercato per salutarti.'
  });

  /* ---- 3. Vestire gli ignudi ---- */
  ep('vestire-1', 2, {
    luoghi: ['stazione', 'portici', 'piazza'], chi: { A: 'adulto' }, stagioni: ['autunno', 'inverno'], momenti: ['mattina', 'sera'],
    titolo: 'Una giacca troppo leggera',
    intro: 'Fa freddo. {A} aspetta con una giacca sottile e le mani rosse, e si stringe nelle spalle. Non chiede niente a nessuno.',
    scelte: [
      ['{A:Gli} offri la tua sciarpa e {A:lo} inviti alla sede, dove il Centro di Ascolto può ascoltar{A:lo} e indicar{A:gli} a chi rivolgersi.', 2, 'Hai fatto due cose: un gesto subito e un aiuto che dura. Il Centro di Ascolto è fatto per questo.'],
      ['{A:Gli} dai la sciarpa, {A:lo} saluti e vai via.', 1, 'La sciarpa scalda, ma se {A} ha bisogno di più non sa a chi chiedere. Accompagnare l’aiuto con un indirizzo lo rende più solido.'],
      ['Pensi che ognuno debba pensare a sé e prosegui.', 0, 'Non tutti sanno chiedere. Accorgersi di chi ha freddo è già metà del lavoro.']
    ],
    ritorno: '{A} ti ha scritto un biglietto per dirti che adesso ha un cappotto, e ti ringrazia.'
  });
  ep('vestire-2', 2, {
    luoghi: ['scuola', 'parrocchia', 'sede'], chi: { A: 'ragazzo', B: 'adulto' }, stagioni: ['autunno', 'inverno'],
    titolo: 'Il giubbotto corto',
    intro: '{A} è cresciut{A:o} in fretta: il giubbotto ora è troppo corto e lascia scoperti i polsi. {B}, che {A:lo} accompagna, non sa come dirlo senza far sentire a disagio {A}.',
    scelte: [
      ['Proponi al gruppo uno scambio di giubbotti per tutti: ognuno porta quello che non usa e ognuno può prenderne uno.', 2, 'Così nessuno è «quello che riceve»: lo scambio vale per tutti e rispetta la dignità di ognuno. È vestire gli ignudi con buon senso.'],
      ['Porti un giubbotto a {A} davanti a tutti: «Questo è per te!»', 1, 'Il giubbotto serve, ma {A} si è sentit{A:o} osservat{A:o}. Si può dare senza mettere in vetrina.'],
      ['Fai notare agli altri, per scherzo, che il giubbotto è troppo corto.', 0, 'Gli scherzi sul vestito possono fare male a chi non può cambiarlo. Una battuta in meno, un aiuto in più.']
    ],
    ritorno: '{A} ti ha mostrato con orgoglio il giubbotto nuovo, senza nessun imbarazzo.'
  });

  /* ---- 4. Alloggiare i pellegrini ---- */
  ep('pellegrini-1', 3, {
    luoghi: ['stazione', 'piazza', 'portici'], chi: { A: 'viaggiatore' }, momenti: ['pomeriggio', 'sera'],
    titolo: 'Senza un posto dove andare',
    intro: '{A} è appena arrivat{A:o}: ha una valigia, il telefono scarico e non sa dove andare per la notte. Non conosce nessuno e lo dice con un italiano un po’ incerto.',
    scelte: [
      ['{A:Lo} ascolti, {A:gli} offri di caricare il telefono e {A:lo} accompagni da un adulto della sede o della parrocchia che sa come orientarlo.', 2, 'Accogliere un viaggiatore oggi vuol dire ascoltare e accompagnare verso chi può aiutare davvero. Mai portare a casa persone che non conosci: serve un adulto di fiducia.'],
      ['{A:Gli} indichi la strada e prosegui.', 1, 'L’indicazione serve, ma {A} è sol{A:o} in un posto nuovo. Qualche minuto in più fa la differenza.'],
      ['Fai finta di non veder{A:lo}: sei di fretta.', 0, 'A volte ci si ferma troppo poco. L’accoglienza non è difficile: un saluto, due parole, un indirizzo.']
    ],
    ritorno: '{A} ti ha mandato una cartolina: ora è arrivat{A:o} dove doveva.'
  });
  ep('pellegrini-2', 3, {
    luoghi: ['parrocchia', 'piazza', 'portici'], chi: { A: 'viaggiatore' }, stagioni: ['primavera', 'estate', 'autunno'], momenti: ['mattina', 'pomeriggio'],
    titolo: 'Il cammino a piedi',
    intro: '{A} cammina da giorni con lo zaino in spalla e la borraccia vuota. Si ferma e ti chiede dove può riposare un attimo e riempirla.',
    scelte: [
      ['{A:Gli} riempi la borraccia, {A:gli} indichi una panchina all’ombra e restate a chiacchierare due minuti.', 2, 'Hai dato acqua, riposo e attenzione. Per chi è in cammino, sentirsi accolto vale quanto il bicchiere.'],
      ['{A:Gli} dai l’indirizzo di una fontana e {A:lo} saluti.', 1, 'Utile, ma freddo. A volte basta fermarsi un po’ per fare la differenza.'],
      ['{A:Gli} dici che qui non c’è niente da vedere e di andare avanti.', 0, 'Chi viaggia ha bisogno anche di fermarsi e di sentirsi benvenuto. Accogliere è far sentire il paese ospitale.']
    ],
    ritorno: '{A} ha scritto sul suo diario del cammino che ad Ariccia ha trovato qualcuno che si è fermato.'
  });

  /* ---- 5. Visitare gli infermi ---- */
  ep('infermi-1', 4, {
    luoghi: ['casariposo'], chi: { A: 'anziano' }, momenti: ['mattina', 'pomeriggio'],
    titolo: 'La visita in casa di riposo',
    intro: 'Con il gruppo giovani passi a salutare gli ospiti. {A} guarda la televisione spenta e non dice niente. Gli altri hanno già trovato qualcuno con cui chiacchierare.',
    scelte: [
      ['Ti siedi alla sua altezza, ti presenti e chiedi di raccontarti una storia di quando era giovane, lasciando{A:gli} il tempo.', 2, 'Hai dato il regalo più prezioso: tempo e ascolto. Visitare un malato o una persona sola vuol dire esserci, senza fretta.'],
      ['Lasci un biglietto con un saluto sul comodino e passi alla stanza dopo.', 1, 'Il biglietto è un bel pensiero, ma la persona aspettava una voce. Se puoi, fermati qualche minuto.'],
      ['Parli solo con i tuoi amici, nella stessa stanza.', 0, 'Capita quando si è in gruppo. Una visita è per l’altra persona, non per noi: la prossima volta rivolgi a {A} la prima parola.']
    ],
    ritorno: '{A} ti ha tenuto da parte una foto di quando era giovane, per farti vedere com’era il paese.'
  });
  ep('infermi-2', 4, {
    luoghi: ['scuola', 'parrocchia', 'piazza'], chi: { A: 'ragazzo' }, momenti: ['mattina', 'pomeriggio'],
    titolo: 'Il banco vuoto',
    intro: '{A} manca da due settimane: ha avuto una lunga influenza ed è ancora a casa a riposo. Il suo banco vuoto si nota e a nessuno viene in mente di scriver{A:gli}.',
    scelte: [
      ['{A:Gli} scrivi un messaggio con i compiti e un disegno del gruppo, e chiedi ai genitori quando va bene passare a trovar{A:lo}.', 2, 'Hai fatto sentire {A} parte del gruppo e hai rispettato il suo riposo. Si va a trovare chi è malato quando chi lo cura dice che si può.'],
      ['{A:Gli} mandi un solo messaggio: «Guarisci presto!»', 1, 'Un messaggio fa piacere, ma è il minimo. Qualche riga in più vale molto per chi è a casa da giorni.'],
      ['Aspetti che torni a scuola e poi {A:gli} chiedi com’è andata.', 0, 'Si può fare molto prima: un pensiero mentre è a casa {A:gli} fa capire che qualcuno {A:lo} aspetta.']
    ],
    ritorno: '{A} è tornat{A:o} a scuola e ha portato a tutti i biscotti fatti dalla nonna.'
  });

  /* ---- 6. Visitare i carcerati ---- */
  ep('carcerati-1', 5, {
    luoghi: ['mercato', 'portici', 'parrocchia', 'piazza'], chi: { A: 'anziano' }, nosp: false,
    titolo: 'Chi ha un figlio lontano',
    intro: 'In paese si sa che il figlio di {A} è in carcere. Mentre {A} passa, qualcuno abbassa la voce e si volta dall’altra parte. {A} cammina a testa bassa.',
    scelte: [
      ['{A:Lo} saluti con naturalezza, {A:gli} chiedi come sta e {A:gli} offri di aiutar{A:lo} a scrivere una lettera per il figlio.', 2, 'Visitare i carcerati significa anche non lasciar soli i loro familiari. Un saluto normale, davanti agli altri, dice che {A} fa ancora parte della comunità.'],
      ['Ti siedi vicino a {A} in silenzio, senza dire nulla.', 1, 'La presenza vale molto. Un saluto e una domanda gentile avrebbero detto di più.'],
      ['Ti unisci ai bisbigli: «Chissà cosa avrà fatto».', 0, 'I pettegolezzi fanno male a chi ha già un dolore. Chi sconta una pena e la sua famiglia non vanno condannati due volte.']
    ],
    ritorno: '{A} ti ha detto che la lettera è arrivata e che il figlio ha risposto.'
  });
  ep('carcerati-2', 5, {
    luoghi: ['sede', 'mercato', 'parrocchia'], chi: { A: 'adulto' },
    titolo: 'Ricominciare da capo',
    intro: '{A} ha finito di scontare una pena e cerca lavoro. Entra e dice a bassa voce che teme che nessuno {A:lo} prenda quando saprà da dove viene.',
    scelte: [
      ['{A:Lo} ascolti senza giudicare e {A:gli} presenti il responsabile del Centro di Ascolto, che può ascoltare e orientare.', 2, 'Chi esce dal carcere ha bisogno di una porta aperta. Ascoltare e indicare chi può aiutare è un modo concreto di esser{A:gli} vicini.'],
      ['{A:Gli} dai una pacca e {A:gli} dici «in bocca al lupo».', 1, 'Le parole d’incoraggiamento fanno bene, ma {A} chiedeva un aiuto per trovare la strada.'],
      ['Ti allontani e avverti gli altri di stare attenti.', 0, 'La diffidenza chiude la porta a chi cerca di ricominciare. Giudicare in anticipo non aiuta nessuno, nemmeno la sicurezza di tutti.']
    ],
    ritorno: '{A} ha trovato un lavoro e ti ha raccontato il primo giorno.'
  });

  /* ---- 7. Seppellire i morti ---- */
  ep('morti-1', 6, {
    luoghi: ['parrocchia', 'piazza', 'portici'], chi: { A: 'adulto' }, nosp: true,
    titolo: 'Un funerale in paese',
    intro: 'Davanti alla chiesa si sta svolgendo un funerale. Parenti e amici si stringono. {A} sta un po’ in disparte e non conosce nessuno.',
    scelte: [
      ['Ti fermi, abbassi la voce, e alla fine, a distanza giusta, dici a {A} due parole di vicinanza.', 2, 'La Chiesa chiede di trattare i defunti con rispetto e carità (Catechismo, n. 2300): il rispetto passa anche da chi li piange. Poche parole, sobrie, bastano.'],
      ['Ti fermi in silenzio senza avvicinarti a nessuno.', 1, 'Il rispetto c’è, ma una parola di vicinanza a chi è solo avrebbe aggiunto qualcosa.'],
      ['Fai una foto per ricordare il momento e la mandi agli amici.', 0, 'Di solito un funerale non si fotografa: è un momento intimo e delicato. Il rispetto per il lutto viene prima di tutto.']
    ],
    ritorno: '{A} ti ha ringraziato per la vicinanza di quel giorno: «Mi ha fatto sentire meno sol{A:o}».'
  });
  ep('morti-2', 6, {
    luoghi: ['parrocchia', 'sede', 'casariposo', 'portici'], chi: { A: 'anziano' }, stagioni: ['autunno', 'inverno', 'primavera'],
    titolo: 'Il ricordo di chi non c’è più',
    intro: '{A} ti confida che non c’è più nessuno che ricordi la persona con cui ha condiviso la vita, scomparsa da qualche anno, e che non riesce più ad andare al cimitero da sé.',
    scelte: [
      ['{A:Gli} proponi di accompagnar{A:lo} a portare un fiore e, se {A:gli} fa piacere, a una messa in ricordo, e {A:gli} fai compagnia.', 2, 'La sepoltura dei morti è un’opera di misericordia corporale e i defunti vanno trattati con rispetto e carità (Catechismo, n. 2300). Accompagnare chi non può andare da solo è un servizio concreto.'],
      ['{A:Gli} dici: «Il tempo guarisce tutto».', 1, 'Le frasi fatte consolano poco. Una proposta concreta, come accompagnar{A:lo}, vale molto di più.'],
      ['Cambi discorso: l’argomento è triste.', 0, 'Cambiare discorso lascia {A} sol{A:o} con il suo ricordo. Ascoltare un lutto è parte del servizio.']
    ],
    ritorno: '{A} ha portato un fiore sulla tomba con te: ti ha stretto il braccio senza dire nulla.'
  });

  /* ---- 8. Consigliare i dubbiosi ---- */
  ep('dubbi-1', 7, {
    luoghi: ['scuola', 'parrocchia', 'piazza', 'portici'], chi: { A: 'ragazzo' },
    titolo: 'Quale strada scegliere',
    intro: '{A} deve scegliere la scuola superiore e ha paura di sbagliare. Ti dice che i suoi amici vanno tutti in un posto, ma a {A:lui} piace un’altra cosa.',
    scelte: [
      ['Ascolti, fai qualche domanda e {A:gli} dici che la scelta è sua; {A:lo} inviti a parlarne con i genitori e con un insegnante.', 2, 'Consigliare vuol dire aiutare a vedere chiaro, non decidere al posto dell’altro. Le buone domande valgono più delle risposte.'],
      ['{A:Gli} dici subito che cosa faresti tu al suo posto.', 1, 'Il tuo parere può servire, ma la scelta è sua. È meglio prima ascoltare e poi, se serve, dire la tua.'],
      ['{A:Gli} dici: «Scegli a caso, tanto non è importante».', 0, 'Per {A} è una scelta importante, e dir{A:gli} che non lo è {A:lo} lascia sol{A:o}. Prendere sul serio il dubbio degli altri è già aiutarli.']
    ],
    ritorno: '{A} ha scelto la sua strada e ti ha detto che le tue domande l’hanno aiutat{A:o}.'
  });
  ep('dubbi-2', 7, {
    luoghi: ['sede', 'portici', 'mercato', 'piazza'], chi: { A: 'adulto' },
    titolo: 'La lettera incomprensibile',
    intro: '{A} ha ricevuto una lettera con una cifra da pagare e non capisce di che cosa si tratti. Ha paura di sbagliare e non sa a chi chiedere.',
    scelte: [
      ['Leggi con calma insieme a {A:lui} e, siccome non è la tua materia, {A:lo} accompagni al Centro di Ascolto, che aiuta a orientarsi tra bollette e questioni legali.', 2, 'Hai ammesso di non sapere e hai indicato chi sa. Consigliare bene vuol dire anche non fingere di sapere tutto.'],
      ['{A:Gli} dici di fare come ha fatto il vicino, che ha avuto una lettera simile.', 1, 'Il vicino può aver avuto una situazione diversa. Per le cose importanti serve chi conosce davvero la materia.'],
      ['{A:Gli} dici di firmare e pagare: «Per sicurezza».', 0, 'Pagare o firmare senza capire può portare a errori. Meglio fermarsi e farsi aiutare.']
    ],
    ritorno: '{A} ha risolto la pratica grazie a chi l’ha aiutat{A:o} in sede, e ti ha portato un pensiero.'
  });

  /* ---- 9. Insegnare agli ignoranti ---- */
  ep('insegnare-1', 8, {
    luoghi: ['portici', 'piazza', 'casariposo', 'parrocchia', 'sede'], chi: { A: 'anziano' },
    titolo: 'Il telefono nuovo',
    intro: '{A} ha un telefono nuovo che {A:gli} hanno regalato i figli. Vorrebbe mandare una foto al nipote lontano ma non sa come fare e si scusa di continuo.',
    scelte: [
      ['Ti siedi accanto a {A:lui}, {A:gli} spieghi un passo alla volta e lasci che sia {A:lui} a toccare lo schermo.', 2, 'Insegnare agli ignoranti vuol dire dare tempo e rispetto. Imparare facendo da sé fa ricordare meglio.'],
      ['Prendi il telefono e fai tu in due secondi.', 1, 'Il risultato c’è, ma {A} non ha imparato. La volta dopo avrà di nuovo bisogno di te.'],
      ['Dici: «È facilissimo!» e glielo mostri di fretta.', 0, 'Dire che è facile fa sentire inadeguato chi non ci riesce. Quello che per te è ovvio, per un altro è nuovo.']
    ],
    ritorno: '{A} ti ha inviato la prima foto fatta da sé: un gatto sul davanzale.'
  });
  ep('insegnare-2', 8, {
    luoghi: ['scuola', 'parrocchia', 'sede'], chi: { A: 'ragazzo' },
    titolo: 'Le parole nuove',
    intro: '{A} è arrivat{A:o} da poco dall’estero e a scuola fatica con l’italiano. Capisce molto più di quanto riesca a dire, e per questo resta zitt{A:o}.',
    scelte: [
      ['{A:Gli} insegni qualche parola ogni giorno, usando gesti e disegni, e {A:lo} fai ripetere insieme a te senza correggere ogni errore.', 2, 'Un po’ ogni giorno, con pazienza e allegria: così si insegna una lingua. E si impara anche un po’ della sua.'],
      ['Traduci tutto col telefono e {A:gli} passi lo schermo.', 1, 'Aiuta nell’immediato, ma non fa imparare a parlare. Le parole nascono anche dallo stare insieme.'],
      ['{A:Gli} dici di imparare per conto {A:suo}: «Prima o poi ci riuscirai».', 0, 'Imparare da soli è molto più lento e faticoso. Un compagno che aiuta cambia tutto.']
    ],
    ritorno: '{A} oggi ha detto la sua prima frase lunga in italiano, e ti ha cercato per mostrartelo.'
  });

  /* ---- 10. Ammonire i peccatori ---- */
  ep('ammonire-1', 9, {
    luoghi: ['piazza', 'stazione', 'portici'], chi: { A: 'adulto' },
    titolo: 'Il posto riservato',
    intro: '{A} ha lasciato l’auto sul posto riservato alle persone con disabilità, convint{A:o} di fermarsi «un attimo». Poco dopo arriva una persona che usa la carrozzina e non trova dove fermarsi.',
    scelte: [
      ['Aspetti che {A} torni e, con calma e a voce bassa, {A:gli} dici: «Questo posto serve a chi ha difficoltà a muoversi».', 2, 'Ammonire significa dire una cosa vera con garbo e senza accusare. Così c’è più possibilità che {A} capisca e cambi. Se non te la senti, chiedi a un responsabile di dirlo con te: correggere con garbo non vuol dire farlo da soli.'],
      ['Ne parli dopo con gli altri, senza dirlo a {A:lui}.', 1, 'Se lo dici solo agli altri, chi sbaglia non lo sa e non può cambiare. La correzione va detta a {A:lui}, non su di {A:lui}.'],
      ['Alzi la voce e {A:lo} rimproveri davanti a tutti.', 0, 'Rimproverare in pubblico umilia e fa irrigidire. Si corregge in privato e con rispetto.']
    ],
    ritorno: '{A} ti ha ringraziato: non ci aveva pensato, e adesso lascia sempre libero quel posto.'
  });
  ep('ammonire-2', 9, {
    luoghi: ['scuola', 'piazza', 'parrocchia'], chi: { A: 'ragazzo', B: 'ragazzo' },
    titolo: 'La battuta cattiva',
    intro: '{A} prende in giro {B} per come parla. Qualcuno ride, {B} abbassa lo sguardo e non risponde.',
    scelte: [
      ['Dici subito, con calma, che la battuta non fa ridere. Poi raggiungi {B} e {B:gli} chiedi come sta.', 2, 'Fermare subito una battuta che ferisce protegge chi è preso in giro; il resto si dice poi a quattr’occhi. Se succede ancora, parlane con un adulto di fiducia, per esempio un insegnante o un educatore. Correggere con rispetto è coraggio, non cattiveria.'],
      ['Non ridi, ma non dici niente.', 1, 'Non ridere è già qualcosa, ma chi è preso in giro ha bisogno che qualcuno dica basta.'],
      ['Ridi anche tu per non sentirti fuori dal gruppo.', 0, 'Succede, e fa male a chi è preso di mira. La prossima volta provaci: spesso gli altri aspettano solo che qualcuno parli.']
    ],
    amico: 'B', ritorno: '{B} ti ha scritto: «Grazie per quello che hai detto l’altro giorno. Non lo scorderò».'
  });

  /* ---- 11. Consolare gli afflitti ---- */
  ep('consolare-1', 10, {
    luoghi: ['piazza', 'scuola', 'parrocchia', 'portici'], chi: { A: 'bimbo' },
    titolo: 'Il gatto che non torna',
    intro: '{A} siede in disparte e piange piano. Il suo gatto non torna a casa da due giorni e non vuole che nessuno {A:lo} veda.',
    scelte: [
      ['Ti siedi vicino senza fretta, {A:lo} ascolti e {A:gli} dici che è normale essere tristi quando manca qualcuno a cui vogliamo bene.', 2, 'Consolare significa stare accanto. Prima ci si siede, poi, se serve, si cerca insieme una soluzione.'],
      ['{A:Gli} dici: «Ne prenderai un altro!»', 1, 'Vuoi tirar{A:lo} su, ma {A} sta soffrendo per il suo gatto. Le soluzioni arrivano dopo, prima si ascolta.'],
      ['{A:Gli} dici: «Non piangere, è solo un animale».', 0, 'Per {A} non è «solo» un animale. Dire a qualcuno di non piangere lo fa sentire sbagliato.']
    ],
    ritorno: '{A} ti ha detto che il gatto è tornato, e ti ha invitato a conoscerlo.'
  });
  ep('consolare-2', 10, {
    luoghi: ['scuola', 'parrocchia', 'piazza'], chi: { A: 'ragazzo' },
    titolo: 'Fuori dalla squadra',
    intro: '{A} non è stat{A:o} scelt{A:o} per la squadra, ci teneva tanto. Resta in disparte con le braccia incrociate, gli occhi lucidi, e dice che non {A:gli} importa.',
    scelte: [
      ['Ti siedi vicino, aspetti, e quando è pront{A:o} {A:lo} ascolti senza dar{A:gli} subito consigli.', 2, 'La delusione ha bisogno di tempo e di orecchie. I consigli vanno bene dopo, quando {A} sarà pront{A:o} ad ascoltarli.'],
      ['{A:Lo} distrai subito con battute e giochi.', 1, 'Ridere aiuta, ma {A} aveva prima bisogno di dire come stava. Una distrazione ora rischia di sembrare che non conti.'],
      ['{A:Gli} dici: «Non è importante, ci sono cose più gravi».', 0, 'Dire che non è importante fa sentire piccoli. Quello che pesa a {A:lui}, pesa davvero.']
    ],
    ritorno: '{A} ti ha proposto un’amichevole: «Anche solo per giocare».'
  });

  /* ---- 12. Perdonare le offese ---- */
  ep('perdonare-1', 11, {
    luoghi: ['scuola', 'piazza', 'parrocchia'], chi: { A: 'ragazzo' },
    titolo: 'Lo zaino rovinato',
    intro: '{A} ha rovinato il tuo zaino nuovo giocando. Ti dice a bassa voce: «Scusa, non volevo», e aspetta con gli occhi bassi.',
    scelte: [
      ['Accetti le scuse e proponi di sistemare lo zaino insieme.', 2, 'Perdonare non significa far finta che non sia successo nulla: significa lasciar andare il rancore e riparare insieme.'],
      ['Dici «va bene» ma poi non {A:gli} parli più.', 1, 'Un perdono a metà resta un peso per tutti e due. Se hai accettato le scuse, lascia che sia un nuovo inizio.'],
      ['Pretendi che paghi lo zaino davanti a tutti.', 0, 'La rabbia è comprensibile, ma l’umiliazione pubblica non ripara lo zaino e fa male a una persona che ha chiesto scusa.']
    ],
    ritorno: '{A} oggi ti ha tenuto un posto vicino a sé e ti ha prestato la sua matita preferita.'
  });
  ep('perdonare-2', 11, {
    luoghi: ['sede', 'parrocchia', 'piazza'], chi: { A: 'volontario' },
    titolo: 'Una frase di troppo',
    intro: 'Durante una riunione {A} ti ha detto davanti a tutti che hai sbagliato turno. Ti è dispiaciuto. Adesso {A} è lì, in imbarazzo, e non sa come riavvicinarsi.',
    scelte: [
      ['{A:Gli} parli in privato, con calma, e dici come ti ha fatto stare; poi {A:lo} ascolti.', 2, 'Perdonare comincia dal parlarsi. Dirlo con calma e ascoltare apre la strada a ricominciare.'],
      ['Fai finta di niente, ma ti tieni il rancore.', 1, 'Il rancore taciuto non scompare, cresce. Un chiarimento sincero è più leggero.'],
      ['Racconti agli altri volontari cosa è successo.', 0, 'Parlarne alle spalle allarga il problema. Si comincia con l’interessato, a quattr’occhi; se è una cosa seria, si parla con un responsabile.']
    ],
    ritorno: '{A} ti ha cercato per ringraziarti e ora lavorate di nuovo volentieri insieme.'
  });

  /* ---- 13. Sopportare pazientemente le persone moleste ---- */
  ep('pazienza-1', 12, {
    luoghi: ['portici', 'piazza', 'mercato', 'casariposo'], chi: { A: 'anziano' },
    titolo: 'La stessa storia, ancora',
    intro: '{A} ti ferma e ti racconta, per l’ennesima volta, la stessa storia di quando era giovane. Hai fretta e hai sentito quel racconto già più volte.',
    scelte: [
      ['{A:Lo} ascolti con attenzione per qualche minuto e poi dici con gentilezza che devi andare, ma che sarai felice di risentirla un’altra volta.', 2, 'Hai dato attenzione senza perdere il tuo impegno. La pazienza non è subire: è dare tempo, con garbo.'],
      ['Fai finta di ascoltare guardando il telefono.', 1, 'Non hai offeso apertamente {A}, ma {A:lui} ha capito che non l’ascolti. L’attenzione a metà si nota.'],
      ['{A:Lo} interrompi: «L’ho già sentita!»', 0, 'La stessa storia, per {A}, è un modo di sentirsi vivi. Interrompere fa male e non serve.']
    ],
    ritorno: '{A} ti ha raccontato una storia nuova, questa volta: quella del giorno in cui ti ha conosciuto.'
  });
  ep('pazienza-2', 12, {
    luoghi: ['mercato', 'piazza', 'scuola', 'parrocchia'], chi: { A: 'bimbo' },
    titolo: 'Mille perché',
    intro: '{A} ti segue, con la mamma o il papà poco distanti, e fa mille domande una dietro l’altra: perché il cielo è azzurro, perché le campane suonano, perché c’è la fila. Sei a corto di forze e hai ancora molto da fare.',
    scelte: [
      ['Rispondi a quelle che sai e per le altre dici: «Non lo so, ma cerchiamo insieme!»', 2, 'La curiosità dei piccoli è un dono. Fermarsi e cercare insieme è pazienza che insegna.'],
      ['Rispondi solo a due o tre domande e poi dici che devi lavorare.', 1, 'Va bene mettere un limite, se dato con gentilezza. L’importante è non far sentire {A} un peso.'],
      ['{A:Gli} dici di stare zitt{A:o}.', 0, 'Capita quando si è stanchi. Per {A} però una curiosità spenta è un vero dispiacere; prova a dir{A:gli} che ora sei a corto di forze e ne parlerete dopo.']
    ],
    ritorno: '{A} ti ha portato un disegno del cielo azzurro, «perché lo hai spiegato bene».'
  });

  /* ---- 14. Pregare Dio per i vivi e per i morti ---- */
  ep('preghiera-1', 13, {
    luoghi: ['parrocchia', 'portici', 'piazza', 'sede'], chi: { A: 'anziano' },
    titolo: 'Ricordami nella preghiera',
    intro: '{A} ti dice, con voce tremante, che una persona cara è in ospedale e ti chiede di ricordarla nella preghiera.',
    scelte: [
      ['Prometti di ricordare la persona cara nella preghiera, se preghi, oppure di avere per lei un pensiero buono: dici solo ciò che farai davvero. Poi {A:gli} offri anche un aiuto concreto, come fare la spesa o accompagnar{A:lo} a una visita.', 2, 'La preghiera va insieme all’aiuto concreto, mai al suo posto. Chi non prega può offrire comunque un pensiero sincero e la propria presenza: l’importante è essere onesti.'],
      ['Rispondi «sì sì, certo» e vai via di corsa.', 1, 'Una promessa detta in fretta può restare vuota. Se prometti, ricordati di mantenere.'],
      ['Dici «mi dispiace» e cambi discorso, perché non sai cosa dire.', 0, 'Capita. Basta anche poco: dire che {A:gli} sei accanto, ricordare la persona cara con una preghiera semplice, se preghi, o con un pensiero buono. Chiedere di essere ricordati è un gesto di fiducia.']
    ],
    ritorno: '{A} ti ha detto che sapere di non essere sol{A:o} in quei giorni {A:gli} ha dato un po’ di forza.'
  });
  ep('preghiera-2', 13, {
    luoghi: ['parrocchia', 'piazza', 'portici'], chi: { A: 'anziano' }, stagioni: ['autunno'], momenti: ['pomeriggio', 'sera'],
    titolo: 'Una candela per tutti',
    intro: 'Nei giorni in cui si ricordano i defunti, la comunità si raduna. {A} accende una candela per ogni nome che ricorda, e poi un’ultima «per quelli che nessuno ricorda più».',
    scelte: [
      ['Ti fermi un minuto con {A} e metti anche tu un nome, o un pensiero, per qualcuno che hai perso o che vuoi ricordare.', 2, 'La Chiesa prega per i defunti e offre per loro suffragi (Catechismo, n. 1032); ricordare anche chi è stato dimenticato è un gesto di carità. Farlo insieme fa sentire parte di una comunità.'],
      ['Guardi da lontano, con rispetto, senza avvicinarti.', 1, 'Il rispetto c’è. Un minuto con {A} però avrebbe reso il gesto più pieno.'],
      ['Controlli il telefono mentre gli altri sono raccolti.', 0, 'In momenti così ci si ferma tutti insieme. Mettere via il telefono è anche un gesto di rispetto.']
    ],
    ritorno: '{A} ti ha fatto accendere con {A:lui} una candela per un nome che non avevi mai detto ad alta voce.'
  });

  /* ---- Gioco libero (17/12/2026): testi nuovi, da rivedere con la guida spirituale e il Correttore;
     quelli del caldo anche con il medico dell'emergenza. Il soggetto delle frasi è il gesto, mai «tu».
     {X} è la persona dell'episodio. ---- */

  /* «Che cosa fare di diverso»: il gesto più utile in breve, per la schermata di fine. */
  var MEGLIO = {
    'mangiare-1': 'Sorridere, salutare e dire a voce bassa che in sede c’è chi ascolta e spiega il Banco Alimentare.',
    'mangiare-2': 'Dividere la propria merenda, come una cosa tra amici, senza farlo notare agli altri.',
    'bere-1': 'Far sedere {A} all’ombra, togliere ciò che è di troppo e restare accanto: acqua solo se è lucid{A:o}; se è confus{A:o}, non risponde bene o peggiora, il 112.',
    'bere-2': 'Far sedere {A} all’ombra e avvisare subito il presidio sanitario (o il 112 se non c’è o se peggiora); acqua solo se è lucid{A:o}.',
    'vestire-1': 'Offrire la sciarpa e invitare {A} in sede, dove il Centro di Ascolto può ascoltar{A:lo}.',
    'vestire-2': 'Proporre al gruppo uno scambio di giubbotti per tutti, così nessuno resta al centro dell’attenzione.',
    'pellegrini-1': 'Ascoltare {A}, offrire di caricare il telefono e accompagnar{A:lo} da un adulto della sede o della parrocchia.',
    'pellegrini-2': 'Riempire la borraccia, indicare una panchina all’ombra e fermarsi due minuti a chiacchierare.',
    'infermi-1': 'Sedersi alla sua altezza, presentarsi e chiedere a {A} una storia di quando era giovane.',
    'infermi-2': 'Mandare a {A} i compiti e un disegno del gruppo, e chiedere ai genitori quando passare a trovar{A:lo}.',
    'carcerati-1': 'Salutare {A} con naturalezza, chiedere come sta e offrire aiuto per scrivere una lettera al figlio.',
    'carcerati-2': 'Ascoltare {A} senza giudicare e presentar{A:gli} il responsabile del Centro di Ascolto.',
    'morti-1': 'Fermarsi, abbassare la voce e alla fine dire a {A}, a distanza giusta, due parole di vicinanza.',
    'morti-2': 'Accompagnare {A} a portare un fiore e fare compagnia, senza frasi fatte sul dolore.',
    'dubbi-1': 'Ascoltare, fare qualche domanda e lasciare a {A} la scelta, invitando{A:lo} a parlarne con genitori e insegnanti.',
    'dubbi-2': 'Leggere la lettera insieme a {A} e accompagnar{A:lo} al Centro di Ascolto, che aiuta a orientarsi tra bollette e questioni legali.',
    'insegnare-1': 'Sedersi accanto a {A}, spiegare un passo alla volta e lasciare che sia {A:lui} a toccare lo schermo.',
    'insegnare-2': 'Insegnare a {A} qualche parola ogni giorno, con gesti e disegni, senza correggere ogni errore.',
    'ammonire-1': 'Dire a {A} con calma, a voce bassa, che quel posto serve a chi fatica a muoversi.',
    'ammonire-2': 'Dire subito, con calma, che la battuta non fa ridere; poi chiedere a {B} come sta.',
    'consolare-1': 'Sedersi vicino a {A} senza fretta, ascoltare e dire che è normale essere tristi quando manca qualcuno.',
    'consolare-2': 'Sedersi vicino a {A}, aspettare e ascoltare, senza dare subito consigli.',
    'perdonare-1': 'Accettare le scuse di {A} e proporre di sistemare lo zaino insieme.',
    'perdonare-2': 'Parlare con {A} in privato, con calma, dire come ci si è sentiti e poi ascoltare.',
    'pazienza-1': 'Ascoltare {A} per qualche minuto, poi salutare con gentilezza promettendo di risentire la storia un’altra volta.',
    'pazienza-2': 'Rispondere alle domande che si sanno e per le altre dire: «Non lo so, ma cerchiamo insieme!»',
    'preghiera-1': 'Promettere solo ciò che si farà davvero: pregare per la persona cara, se si prega, oppure starle vicino con un pensiero sincero; e offrire a {A} un aiuto concreto.',
    'preghiera-2': 'Fermarsi un minuto con {A} e ricordare anche un nome, nella preghiera o nel silenzio, per qualcuno da ricordare.'
  };

  /* «Perché» propri di alcuni episodi: caldo (testi del medico, 17/12/2026, IRC 2025 cap. 12 pp. 19 e 40); morti-2 e preghiera-2 (testi della guida spirituale, 17/12/2026). */
  var PERCHE = {
    'bere-1': 'Al caldo, confusione o difficoltà a rispondere possono essere un colpo di calore, che è un’emergenza: ombra, 112 e qualcuno accanto (IRC 2025, cap. 12, pp. 19 e 40).',
    'bere-2': 'Dopo uno sforzo al caldo, chi barcolla o è confuso va fermato e fatto vedere subito da chi è formato: l’ipertermia da sforzo è un’emergenza (IRC 2025, cap. 12, pp. 19 e 40).',
    'morti-2': 'La sepoltura dei morti è un’opera di misericordia corporale e i defunti vanno trattati con rispetto e carità (Catechismo, n. 2300). Stare vicino a chi li ricorda ne è un modo concreto.',
    'preghiera-2': 'La Chiesa prega per i defunti e offre per loro suffragi (Catechismo, n. 1032): ricordare anche chi è stato dimenticato è un gesto di carità. Farlo insieme fa sentire parte di una comunità.'
  };
  /* Frase in più dopo quella dell'opera, nel «Perché» di fine giornata (parere della guida spirituale, 17/12/2026). */
  var PERCHE_AGGIUNTA = {
    'perdonare-1': 'Anche quando nessuno chiede scusa, si può scegliere di non serbare rancore.'
  };

  var LIBERO = {
    /* Conseguenza che si vede subito, senza verdetto: una frase per valore, scelta a semi. */
    reazioni: {
      2: ['{X} si rilassa e risponde con un sorriso.', '{X} alza lo sguardo: la tensione si scioglie.', '{X} ringrazia a voce bassa e resta volentieri a parlare.'],
      1: ['{X} ringrazia, ma resta un po’ a disagio.', '{X} accetta l’aiuto, con lo sguardo un po’ basso.'],
      0: ['{X} abbassa lo sguardo e si allontana da sol{X:o}.', '{X} resta da sol{X:o}, in silenzio.']
    },
    reazioneSpeciale: '{X} accetta l’aiuto di {R} e di chi si è fermato: insieme è più facile.',
    /* Il caldo è un evento, non una sconfitta: la giornata continua. */
    caldo: {
      'bere-1': 'Più tardi {X} si è sentit{X:o} male: qualcuno ha chiamato il 112.',
      'bere-2': 'Poco dopo {X} si è sentit{X:o} male: qualcuno ha chiamato il 112.'
    },
    esitoBene: 'È stata una buona giornata in paese.',
    esitoNo: 'Per {X} la giornata è finita senza nessuno accanto.',
    riprova: 'Ci riprovi con un altro gesto?',
    peso: 'Nessuno può aiutare tutti da solo: ci si aiuta insieme, in comunità.',
    momento: '{Quando}, {luogo}, con {X}: «{gesto}».',
    momentoNo: '{Quando}, {luogo}: «{gesto}».',
    momentoRiuscito: '{Quando}, {luogo}, con {X}.',
    nienteDaCambiare: 'Niente da cambiare: un’altra giornata porterà storie nuove.',
    percheOpera: 'È una delle opere di misericordia elencate nel Compendio del Catechismo: «{nome}».',
    ricorda: 'Prima la persona: guardarla, ascoltarla, restarle accanto.',
    ricordaCaldo: 'Se è confus{A:o}, non risponde bene o sviene: 112, ombra, abiti in meno, restare accanto.',
    adulto: 'Se questo ti ha fatto pensare a qualcosa che ti è successo, parlane con un adulto di cui ti fidi.'
  };

  E.forEach(function (e) { e.meglio = MEGLIO[e.id]; if (PERCHE[e.id]) { e.perche = PERCHE[e.id]; } if (PERCHE_AGGIUNTA[e.id]) { e.percheAggiunta = PERCHE_AGGIUNTA[e.id]; } });

  window.DATI = {
    libero: LIBERO, opere: OPERE, persone: PERSONE, luoghi: LUOGHI, stagioni: STAGIONI, momenti: MOMENTI, episodi: E,
    speciale: {
      t: 'Coinvolgi {R}, che hai aiutato nei giorni scorsi: ti dà volentieri una mano.',
      x: 'Il bene fatto una volta torna e si moltiplica: con {R} accanto la cosa riesce meglio e con meno fatica per tutti. Nelle Misericordie si lavora sempre in squadra.'
    },
    ref: {
      cat: 'Catechismo della Chiesa Cattolica, n. 2447',
      cat_testo: 'Le opere di misericordia sono azioni caritatevoli con le quali soccorriamo il nostro prossimo nelle sue necessità corporali e spirituali.',
      lista: 'Compendio del Catechismo della Chiesa Cattolica, Appendice «Formule di dottrina cattolica»'
    }
  };
})();
