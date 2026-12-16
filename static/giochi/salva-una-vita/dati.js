/*
 * Salva una vita - contenuti del gioco (testi, scenari, regole sanitarie).
 * Tutti i contenuti sanitari stanno SOLO in questo file, separati dal codice,
 * per la revisione del medico dell'emergenza. Ogni voce rimanda a una fonte
 * (campo "f") elencata in FONTI.md. Verifica delle fonti: 16/12/2026.
 *
 * Segnaposto nei testi: {luogo} {aiuto} {dist} {dove}
 * Codici fonte:
 *  RIC  riconoscere, sicurezza, respiro anomalo (IRC cap. 4, p. 5-6)
 *  CHI  chiamare subito il 112 con vivavoce, non ritardare la chiamata (p. 7, 15)
 *  DIS  ruolo dell'operatore di centrale (p. 7-8)
 *  POS  posizione delle mani e delle braccia (p. 8)
 *  PRO  profondita, ritmo, ritorno elastico, poche interruzioni (p. 8)
 *  VES  vestiti sul torace (p. 8)
 *  LET  superficie morbida, letto (p. 8)
 *  VEN  non addestrati: solo compressioni continue (p. 9)
 *  DAE  uso del DAE (p. 9-10)
 *  ELE  elettrodi su cute nuda, reggiseno (p. 31)
 *  NUE  numero unico 112 nel Lazio (Regione Lazio)
 */
window.SALVA_DATI = {
  versione: "1.0",
  verificato: "2026-12-16",

  /* Ritmo delle compressioni (fonte PRO): 100-120 al minuto. */
  ritmo: { min: 100, max: 120, guida: 110, compressioniUno: 30, compressioniDue: 20 },

  /* ----------------------------- Scenari ----------------------------- */
  luoghi: [
    { id: "piazza", scena: "piazza", esterno: true, frase: "Sei in una piazza di paese, il sabato mattina. Intorno c'è gente che passeggia." },
    { id: "palestra", scena: "palestra", esterno: false, frase: "Sei in una palestra comunale. Le attività sono appena finite." },
    { id: "ufficio", scena: "ufficio", esterno: false, frase: "Sei in un ufficio, all'ora della pausa caffè." },
    { id: "mercato", scena: "mercato", esterno: true, frase: "Sei al mercato rionale, tra le bancarelle." },
    { id: "casa", scena: "casa", esterno: false, frase: "Sei in un soggiorno, a casa di amici." },
    { id: "camera", scena: "camera", esterno: false, camera: true, frase: "Sei a casa di un parente. La persona è sul letto, in camera." },
    { id: "campo", scena: "campo", esterno: true, frase: "Sei a bordo campo, durante una partita di allenamento." },
    { id: "bar", scena: "bar", esterno: false, frase: "Sei in un bar affollato, vicino al bancone." },
    { id: "fermata", scena: "fermata", esterno: true, frase: "Sei a una fermata dell'autobus, sotto la pensilina." },
    { id: "supermercato", scena: "supermercato", esterno: false, frase: "Sei in un supermercato, tra gli scaffali." },
    { id: "parco", scena: "parco", esterno: true, frase: "Sei in un parco pubblico, vicino a una panchina." }
  ],

  /* Nessuna diagnosi: si descrive solo che la persona e a terra e non reagisce. */
  persone: [
    { id: "p1", desc: "un uomo anziano" },
    { id: "p2", desc: "una donna anziana" },
    { id: "p3", desc: "un uomo sui quarant'anni" },
    { id: "p4", desc: "una donna sui cinquant'anni" },
    { id: "p5", desc: "un giovane in tuta" },
    { id: "p6", desc: "una signora con la borsa della spesa" },
    { id: "p7", desc: "un uomo con la giacca" },
    { id: "p8", desc: "una ragazza con lo zaino" }
  ],

  aiuti: [
    { id: "a1", desc: "un ragazzo con lo zaino" },
    { id: "a2", desc: "una signora gentile" },
    { id: "a3", desc: "un collega" },
    { id: "a4", desc: "un uomo in bicicletta" },
    { id: "a5", desc: "un signore che porta a spasso il cane" },
    { id: "a6", desc: "una ragazza delle superiori" },
    { id: "a7", desc: "un commerciante del posto" },
    { id: "a8", desc: "una persona che passava di corsa", soloPrima: true }
  ],

  dae: {
    dove: ["in un negozio vicino", "all'ingresso dell'edificio accanto", "nella farmacia più vicina", "in un locale dall'altra parte della strada", "nell'atrio di un edificio pubblico", "in un impianto sportivo vicino"],
    distanze: [40, 60, 80, 120, 150, 200, 250, 300, 400]
  },

  /* Cosa dice il DAE (comandi vocali in forma generica, non di un modello). */
  voceDae: {
    accendi: "«Il dispositivo è acceso. Segui le istruzioni.»",
    elettrodi: "«Applica gli elettrodi sul torace nudo, come indicato sugli elettrodi.»",
    analisi: "«Analisi in corso. Non toccare la persona.»",
    scarica: "«Scarica consigliata. Nessuno tocchi la persona.»",
    nessuna: "«Nessuna scarica consigliata. Riprendi la rianimazione.»",
    riprendi: "«Riprendi subito le compressioni.»"
  },

  /* ----------------------- Passi fissi della catena ----------------------- */
  /* Ogni passo: ok = risposte giuste (ne usa una), no = sbagliate (ne usa nNo). */
  passi: {
    riconosci: {
      titolo: "Prima di tutto",
      testo: "{persona} è a terra e non si muove. Cosa fai per prima cosa?",
      f: "RIC",
      ok: [
        { t: "Ti accerti che sia sicuro avvicinarti, poi chiami la persona e le scuoti piano le spalle.", w: "Prima la sicurezza tua e di chi è intorno. Se la persona non risponde, sospetta un arresto cardiaco." }
      ],
      no: [
        { t: "Corri a cercare un medico nei dintorni.", w: "Perdi tempo: serve subito chiamare il 112, che manda i soccorsi." },
        { t: "La metti seduta e aspetti che si riprenda.", w: "Una persona che non risponde non va messa seduta e non si aspetta: si controlla e si chiama il 112." },
        { t: "Scatti una foto per mostrarla ai soccorritori.", w: "Non serve e fa perdere tempo prezioso." },
        { t: "Le dai da bere.", w: "Una persona che non risponde non deve ricevere cibo né bevande." },
        { t: "Aspetti: forse si sveglia da sola.", w: "Se non risponde, non si aspetta: si chiama il 112." }
      ],
      nNo: 2
    },
    chiama: {
      titolo: "Chiama il 112",
      testo: "La persona non risponde. Hai il telefono in mano. Come chiami?",
      f: "CHI",
      ok: [
        { t: "Chiami subito il 112, attivi il vivavoce e intanto guardi come respira.", w: "Si chiama per prima cosa, in vivavoce: le mani restano libere e l'operatore ti guida. Il respiro si guarda mentre aspetti la risposta." }
      ],
      no: [
        { t: "Prima aspetti di essere sicuro che non respiri, poi chiami.", w: "Dal 2025 si chiama subito per ogni persona che non risponde, senza aspettare di essere certi." },
        { t: "Chiami un amico medico e speri che risponda.", w: "Il numero giusto è il 112: manda i soccorsi e ti guida al telefono." },
        { t: "Scrivi un messaggio con la posizione e continui a guardare.", w: "Si telefona: l'operatore ti fa domande e ti guida." },
        { t: "Chiami il 112, dici l'indirizzo e riattacchi.", w: "Resta in linea: l'operatore ti guida passo dopo passo." }
      ],
      nNo: 2
    },
    respiro: {
      titolo: "Respira normalmente?",
      f: "RIC",
      ok: [
        { t: "Sospetti un arresto cardiaco e inizi le compressioni.", w: "Se non risponde e il respiro non è normale (assente, lento, affannoso, come rantoli o sbuffi), si presume un arresto cardiaco. Nel dubbio, si inizia." }
      ],
      no: [
        { t: "Concludi che respira e aspetti i soccorsi senza fare altro.", w: "Un respiro lento, rumoroso o a scatti non è un respiro normale: va trattato come arresto." },
        { t: "Aspetti di essere sicuro al cento per cento prima di agire.", w: "Nel dubbio si presume un arresto cardiaco e si inizia: il rischio di ritardare è maggiore di quello di comprimere chi non ne ha bisogno." },
        { t: "Provi a capire la causa prima di toccarla.", w: "Non devi trovare la causa: devi riconoscere i segni e agire." }
      ],
      nNo: 2,
      /* Cosa osservi: una variante a caso. Tutte portano alla stessa decisione. */
      osservazioni: [
        "Non risponde. Il petto non si muove.",
        "Non risponde. Ogni tanto fa un respiro lento e rumoroso, come un rantolo.",
        "Non risponde. Respira a fatica, a scatti, con lunghe pause.",
        "Non risponde. Senti solo qualche sbuffo isolato."
      ]
    },
    zona: {
      titolo: "Dove metti le mani?",
      testo: "Tocca il punto giusto del torace.",
      f: "POS",
      ok: { t: "Al centro del torace (metà inferiore dello sterno)", w: "Il palmo di una mano va sulla metà inferiore dello sterno, al centro del torace; l'altra mano sopra, con le dita intrecciate." },
      no: [
        { id: "pancia", t: "Sulla pancia", w: "La pancia non è il punto giusto: si preme il centro del torace." },
        { id: "lato", t: "Sul lato del torace, sulle costole", w: "Il lato non va bene: si preme al centro del torace." },
        { id: "gola", t: "In alto, vicino alla gola", w: "Troppo in alto: serve la metà inferiore dello sterno." }
      ]
    },
    tecnica: [
      {
        id: "profondita", f: "PRO",
        testo: "Quanto in profondità premi il torace di un adulto?",
        ok: [{ t: "Da 5 a 6 centimetri", w: "Almeno 5 cm, ma non oltre 6 cm." }],
        no: [
          { t: "Circa 2 o 3 centimetri, per non fare male", w: "Troppo poco: non sposta abbastanza sangue. Servono 5-6 cm." },
          { t: "Circa 8 o 9 centimetri, più forte che puoi", w: "Troppo: non si deve superare 6 cm." },
          { t: "Non importa: basta andare veloci", w: "Importano sia la profondità (5-6 cm) sia il ritmo." }
        ], nNo: 2
      },
      {
        id: "rilascio", f: "PRO",
        testo: "Dopo ogni compressione, cosa fai?",
        ok: [{ t: "Lasci tornare su il torace del tutto, senza appoggiarti, tenendo le mani sul punto", w: "Il torace deve tornare completamente in posizione: non appoggiarti, ma tieni le mani sul punto giusto." }],
        no: [
          { t: "Ti appoggi con tutto il peso sul torace anche tra una compressione e l'altra", w: "Il torace deve risalire del tutto: non appoggiarti, ma tieni le mani sul punto giusto." },
          { t: "Premi di nuovo prima che il torace risalga", w: "Così il torace non si rilascia: serve il ritorno completo." },
          { t: "Smetti per qualche secondo ogni compressione", w: "Le interruzioni vanno ridotte al minimo." }
        ], nNo: 2
      },
      {
        id: "braccia", f: "POS",
        testo: "Come tieni le braccia mentre comprimi?",
        ok: [{ t: "Dritte, con le spalle sopra il torace della persona", w: "Braccia dritte e spalle in verticale sopra il torace: il peso del corpo fa il lavoro." }],
        no: [
          { t: "Piegate, con i gomiti larghi", w: "Le braccia vanno tenute dritte." },
          { t: "Con le mani appoggiate in basso, sul fianco", w: "Le mani vanno sul centro del torace." },
          { t: "Con una mano sola, per stancarti meno", w: "Si usano due mani, una sopra l'altra." }
        ], nNo: 2
      },
      {
        id: "ritmo", f: "PRO",
        testo: "A che ritmo comprimi?",
        ok: [{ t: "Da 100 a 120 compressioni al minuto", w: "Frequenza di 100-120 al minuto, con meno interruzioni possibile." }],
        no: [
          { t: "Circa 60 al minuto, piano e con calma", w: "Troppo lento: serve 100-120 al minuto." },
          { t: "Circa 150 al minuto, il più veloce possibile", w: "Troppo veloce: serve 100-120 al minuto." },
          { t: "A ritmo libero: non conta", w: "Conta: il ritmo giusto è 100-120 al minuto." }
        ], nNo: 2
      }
    ],
    dae: {
      titolo: "Il DAE",
      f: "DIS",
      testo: "L'operatore del 112 ti chiede: «C'è un defibrillatore, un DAE?». Qualcuno sa che c'è {dove}, a circa {dist} metri. Con te c'è {aiuto}. Cosa fai?",
      testoPoi: "L'operatore del 112 ti chiede: «C'è un defibrillatore, un DAE?». Qualcuno sa che c'è {dove}, a circa {dist} metri. È arrivato {aiuto}. Cosa fai?",
      ok: [
        { t: "Chiedi a {aiuto} di andare a prendere il DAE e di portarlo qui, mentre tu continui a comprimere.", w: "Chi è con te può portare il DAE più vicino; tu non smetti di comprimere. L'operatore del 112 guida il soccorritore verso il DAE." }
      ],
      no: [
        { t: "Decidi di non usarlo, perché è troppo lontano.", w: "Se c'è un DAE più vicino, si manda qualcuno a prenderlo: l'importante è non smettere le compressioni." },
        { t: "Smetti di comprimere per andare a prenderlo tu stesso.", w: "Le compressioni non devono fermarsi: manda una persona." },
        { t: "Aspetti l'ambulanza e basta, tanto arriva.", w: "Il DAE è uno strumento che salva vite: si usa il prima possibile." }
      ],
      nNo: 2
    },
    ordineDae: {
      titolo: "Usi il DAE",
      testo: "Il DAE è arrivato. Tocca i passi nell'ordine giusto: il primo è quello da fare per prima cosa.",
      f: "DAE",
      passi: [
        { id: "accendi", t: "Apri la custodia, accendi il DAE e segui le istruzioni vocali", w: "Puoi usarlo anche tu, se non c'è personale formato (legge 116/2021): lo si accende e si seguono le istruzioni audio e visive." },
        { id: "elettrodi", t: "Applica gli elettrodi adesivi sul torace nudo, nei punti mostrati sugli elettrodi o sul DAE", w: "Gli elettrodi vanno sulla pelle nuda, come indicato sul DAE e sugli elettrodi." },
        { id: "analisi", t: "Fai staccare tutti dalla persona mentre il DAE analizza il ritmo", w: "Nessuno deve toccare la persona durante l'analisi." }
      ],
      finali: {
        scarica: [
          { id: "scarica", t: "Se consiglia la scarica: nessuno tocca la persona, poi premi il pulsante se richiesto", w: "Prima di dare la scarica ci si assicura che nessuno tocchi la persona. Alcuni DAE la erogano da soli." },
          { id: "riprendi", t: "Subito dopo la scarica riprendi le compressioni", w: "Dopo la scarica si riprendono subito le compressioni." }
        ],
        nessuna: [
          { id: "nessuna", t: "Se non consiglia la scarica: riprendi subito le compressioni", w: "Se non è indicata una scarica, si riprende subito la rianimazione." }
        ]
      },
      trappole: [
        { t: "Aspetti l'arrivo dei soccorsi prima di accenderlo", w: "Il DAE si usa appena è disponibile." },
        { t: "Chiedi a una persona di tenere ferma la persona mentre analizza", w: "Durante l'analisi nessuno deve toccare la persona." },
        { t: "Controlli il polso per un minuto prima di collegarlo", w: "Non si ritarda il DAE per controllare il polso." },
        { t: "Togli le mani dal torace per sempre dopo la scarica", w: "Dopo la scarica si riprendono subito le compressioni." }
      ]
    },
    finale: {
      titolo: "Fino all'arrivo dei soccorsi",
      f: "DAE",
      testo: "Continua a comprimere. Il DAE ti guida: dopo circa 2 minuti chiederà di fermarti un attimo per una nuova analisi. Segui le sue istruzioni, senza smettere finché non arrivano i soccorsi.",
      testoSenzaDae: "Continua a comprimere seguendo le indicazioni dell'operatore del 112, senza smettere finché non arrivano i soccorsi."
    }
  },

  /* ----------------------------- Imprevisti ----------------------------- */
  /* slot: quando puo capitare (s1 dopo la chiamata, s2 prima di comprimere,
     s3 durante le compressioni, s4 durante l'uso del DAE). */
  imprevisti: [
    {
      id: "i-vivavoce", slot: ["s1"], f: "CHI",
      titolo: "Imprevisto: le mani occupate",
      testo: "Il 112 risponde, ma stai tenendo il telefono con una mano. Ti servono le mani per comprimere.",
      ok: [{ t: "Attivi il vivavoce e appoggi il telefono vicino a te.", w: "Con il vivavoce le mani restano libere e l'operatore continua a guidarti." }],
      no: [
        { t: "Riattacchi e inizi a comprimere.", w: "Resta in linea: l'operatore ti guida e raccoglie le informazioni." },
        { t: "Tieni il telefono con la spalla mentre comprimi.", w: "Scomodo e instabile: usa il vivavoce." },
        { t: "Dai il telefono a un curioso e non senti più l'operatore.", w: "Tu devi poter sentire le istruzioni: usa il vivavoce." }
      ], nNo: 2
    },
    {
      id: "i-passante", slot: ["s1", "s2"], f: "RIC",
      titolo: "Imprevisto: «Respira, lascia stare!»",
      testo: "Un passante insiste: «Si muove ogni tanto, respira, lascialo stare. Aspettiamo l'ambulanza!»",
      ok: [{ t: "Spieghi che non risponde e il respiro non è normale, e inizi le compressioni.", w: "Un respiro lento o a scatti non è un respiro normale. Nel dubbio si inizia." }],
      no: [
        { t: "Gli credi e ti fermi in attesa dell'ambulanza.", w: "Non va bene: un respiro anomalo è un segno di arresto." },
        { t: "Gli chiedi di controllare il polso per un minuto.", w: "Il polso non serve e fa perdere tempo." },
        { t: "Ti metti a discutere con lui prima di fare qualsiasi cosa.", w: "Non c'è tempo da perdere: si agisce." }
      ], nNo: 2
    },
    {
      id: "i-folla", slot: ["s2", "s3"], f: "DIS", min: 1,
      titolo: "Imprevisto: tanti curiosi",
      testo: "Si è radunata un po' di gente. Qualcuno chiede: «Posso fare qualcosa?»",
      ok: [{ t: "Chiedi a una persona di cercare il DAE più vicino e di portarlo qui.", w: "È un compito utile: il DAE serve il prima possibile." }],
      no: [
        { t: "Chiedi a tutti di riprendere la scena con il telefono.", w: "Non aiuta la persona e occupa chi potrebbe fare qualcosa di utile." },
        { t: "Chiedi a due persone di sollevarla per darle aria.", w: "Non va mossa: serve comprimere il torace al centro." },
        { t: "Dici a tutti di aspettare in silenzio senza fare niente.", w: "Una persona può già andare a prendere il DAE." }
      ], nNo: 2
    },
    {
      id: "i-pioggia", slot: ["s2", "s3"], f: "PRO", esterno: true,
      titolo: "Imprevisto: comincia a piovere",
      testo: "Comincia a piovigginare. Intorno non c'è modo di ripararsi.",
      ok: [{ t: "Continui le compressioni senza fermarti.", w: "Le interruzioni vanno ridotte al minimo: non è un buon motivo per smettere." }],
      no: [
        { t: "Ti fermi un momento a cercare un riparo.", w: "Ogni pausa toglie efficacia: si continua." },
        { t: "Rimandi tutto finché non smette di piovere.", w: "Non si aspetta: si agisce subito." },
        { t: "Chiedi a qualcuno di spostare la persona sotto un balcone.", w: "Non c'è motivo di muoverla: si continua dove si trova." }
      ], nNo: 2
    },
    {
      id: "i-letto", slot: ["s2"], f: "LET", camera: true, forzato: true,
      titolo: "Imprevisto: il letto",
      testo: "La persona è sul letto e il materasso è morbido.",
      ok: [{ t: "Non la sposti: inizi sul letto e premi un po' più a fondo, se serve.", w: "Non si sposta la persona da una superficie morbida a terra; se serve si comprime un po' più a fondo per compensare." }],
      no: [
        { t: "La trascini a terra da solo, di corsa.", w: "Non va spostata: si inizia dove si trova." },
        { t: "Aspetti di trovare una superficie rigida.", w: "Non si aspetta: si inizia subito." },
        { t: "Comprimi piano, per non sprofondare nel materasso.", w: "Il materasso assorbe parte della spinta: se serve si preme un po' più a fondo." }
      ], nNo: 2
    },
    {
      id: "i-vestiti", slot: ["s2"], f: "VES",
      titolo: "Imprevisto: il maglione",
      testo: "La persona indossa un maglione pesante e una giacca. Non riesci a capire dove sia il centro del torace.",
      ok: [{ t: "Sposti o apri i vestiti per trovare il punto giusto.", w: "Se i vestiti non permettono di individuare lo sterno, è consigliato spostarli o rimuoverli." }],
      no: [
        { t: "Premi a caso sopra i vestiti, senza guardare.", w: "Serve il punto giusto: sposta o rimuovi i vestiti." },
        { t: "Aspetti che arrivino i soccorsi con le forbici.", w: "Non si aspetta: si scopre il torace e si inizia." }
      ], nNo: 2
    },
    {
      id: "i-gasping", slot: ["s3"], f: "RIC",
      titolo: "Imprevisto: un respiro rumoroso",
      testo: "Mentre comprimi, la persona fa un respiro rumoroso, isolato. Poi più niente.",
      ok: [{ t: "Continui a comprimere.", w: "Respiri isolati e rumorosi (gasping) possono comparire nell'arresto cardiaco: non sono un respiro normale." }],
      no: [
        { t: "Ti fermi: ha ripreso a respirare.", w: "Un respiro isolato non basta: continua." },
        { t: "Ti fermi a controllare il polso.", w: "Il controllo del polso interrompe le compressioni." },
        { t: "Chiami di nuovo il 112 e smetti di comprimere.", w: "Il 112 è già in linea: continua a comprimere." }
      ], nNo: 2
    },
    {
      id: "i-convulsione", slot: ["s1"], f: "RIC",
      titolo: "Imprevisto: brevi scosse",
      testo: "Mentre ti avvicini, la persona ha qualche breve scossa, come una crisi convulsiva. Poi si ferma e non risponde.",
      ok: [{ t: "Quando si ferma controlli il respiro: se non è normale, inizi le compressioni.", w: "All'inizio di un arresto cardiaco può comparire un'attività simile a una crisi convulsiva breve. Quando si ferma, si valuta il respiro." }],
      no: [
        { t: "Pensi che fosse solo una crisi e aspetti che si svegli.", w: "Se non risponde e il respiro non è normale, va trattato come arresto." },
        { t: "Aspetti che passi del tempo prima di controllare il respiro.", w: "Subito dopo la crisi si valuta il respiro." }
      ], nNo: 2
    },
    {
      id: "i-bocca", slot: ["s3"], f: "VEN",
      titolo: "Imprevisto: «Devo fare il bocca a bocca?»",
      testo: "{aiuto} ti chiede: «Faccio anche il bocca a bocca?». Nessuno di voi ha fatto un corso di rianimazione.",
      ok: [{ t: "Compressioni continue, senza interromperle per le ventilazioni.", w: "Chi non è addestrato alle ventilazioni esegue compressioni toraciche continue, senza interruzioni." }],
      no: [
        { t: "Ogni 5 compressioni vi fermate a soffiare in bocca.", w: "Non è il ritmo giusto, e interrompe le compressioni." },
        { t: "Smettete di comprimere finché non avete letto un tutorial.", w: "Le compressioni non si fermano." },
        { t: "Fate tre soffi lunghi ogni minuto.", w: "Senza addestramento: solo compressioni, senza interruzioni." }
      ], nNo: 2
    },
    {
      id: "i-tocco", slot: ["s4"], f: "DAE", dae: true,
      titolo: "Imprevisto: qualcuno si china",
      testo: "Ripensa all'analisi del DAE: mentre analizzava, un curioso si è chinato e stava per toccare la persona per «aiutare». Che cosa andava fatto?",
      ok: [{ t: "Dire forte di non toccare la persona e di stare indietro.", w: "Durante l'analisi nessuno deve toccare la persona." }],
      no: [
        { t: "Lasciarlo fare: dopotutto voleva aiutare.", w: "Durante l'analisi nessuno deve toccare la persona." },
        { t: "Chiedergli di tenere ferma la persona.", w: "Nessun contatto durante l'analisi." }
      ], nNo: 2
    },
    {
      id: "i-elettrodi-rcp", slot: ["s4"], f: "DAE", dae: true, min: 1,
      titolo: "Imprevisto: due soccorritori",
      testo: "{aiuto} sta applicando gli elettrodi, mentre tu stai ancora comprimendo.",
      ok: [{ t: "Continui a comprimere mentre vengono applicati gli elettrodi.", w: "Se ci sono più soccorritori, la RCP continua mentre si applicano gli elettrodi." }],
      no: [
        { t: "Ti fermi finché gli elettrodi non sono a posto.", w: "Le compressioni continuano mentre si applicano gli elettrodi." },
        { t: "Ti alzi e controlli la persona con le mani.", w: "Non c'è motivo di fermarsi: continua." }
      ], nNo: 2
    },
    {
      id: "i-capace", slot: ["s4"], f: "DAE", dae: true,
      titolo: "Imprevisto: «Non so usarlo»",
      testo: "{aiuto} guarda il DAE e dice: «Non sono capace, non l'ho mai usato».",
      ok: [{ t: "Gli dici che il DAE guida con la voce e che può usarlo anche lui.", w: "Puoi usarlo anche tu: se non c'è personale formato, la legge 116/2021 permette a chiunque di usare il DAE in caso di sospetto arresto cardiaco. Si accende e si seguono le istruzioni." }],
      no: [
        { t: "Gli dici di lasciarlo stare: è roba da esperti.", w: "Non è roba da esperti: se non c'è personale formato, puoi usarlo anche tu (legge 116/2021)." },
        { t: "Aspettate l'arrivo dei soccorsi per usarlo.", w: "Il DAE si usa appena è disponibile." }
      ], nNo: 2
    },
    {
      id: "i-pelle", slot: ["s4"], f: "ELE", dae: true,
      titolo: "Imprevisto: gli indumenti",
      testo: "Ripensa a prima di applicare gli elettrodi: la persona aveva una maglietta e un reggiseno sportivo che ostacolava il punto giusto. Che cosa andava fatto?",
      ok: [{ t: "Spostare o scoprire gli indumenti, senza imbarazzo: conta salvare la vita.", w: "Gli elettrodi vanno a contatto con la pelle nuda; il reggiseno si sposta se interferisce, e il pudore non ha la priorità." }],
      no: [
        { t: "Applicare gli elettrodi sopra la maglietta.", w: "Gli elettrodi devono toccare la pelle nuda." },
        { t: "Rinunciare al DAE per non scoprire la persona.", w: "Si danno priorità agli interventi che salvano la vita." }
      ], nNo: 2
    }
  ],

  /* ------------------------------ Interfaccia ------------------------------ */
  testi: {
    titolo: "Salva una vita",
    sottotitolo: "Arresto cardiaco: la catena che salva, passo dopo passo.",
    avviso: "Gioco educativo. Non sostituisce un corso di rianimazione e uso del DAE (BLSD): per imparare davvero, fai un corso con i soccorritori.",
    comeSiGioca: [
      "Ogni partita è un caso nuovo: luogo, persone e imprevisti cambiano sempre.",
      "Scegli cosa fare. Hai pochi secondi per ogni scelta (puoi togliere il limite di tempo).",
      "Le compressioni si giocano toccando a tempo: segui il ritmo, tra 100 e 120 al minuto.",
      "Alla fine vedi cosa è andato bene e cosa ripassare."
    ],
    tempoScelta: 20,
    tempoOrdine: 45,
    tempoZona: 15,
    corso: { url: "/servizi/formazione/", testo: "Corsi di primo soccorso e BLSD della Misericordia di Ariccia" },
    numeroEmergenza: "112"
  }
};
