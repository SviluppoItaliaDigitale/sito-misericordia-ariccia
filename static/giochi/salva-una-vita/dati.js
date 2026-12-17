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
    { id: "piazza", dove: "in piazza", scena: "piazza", esterno: true, frase: "Sei in una piazza di paese, il sabato mattina. Intorno c'è gente che passeggia." },
    { id: "palestra", dove: "in palestra", scena: "palestra", esterno: false, frase: "Sei in una palestra comunale. Le attività sono appena finite." },
    { id: "ufficio", dove: "in ufficio", scena: "ufficio", esterno: false, frase: "Sei in un ufficio, all'ora della pausa caffè." },
    { id: "mercato", dove: "al mercato", scena: "mercato", esterno: true, frase: "Sei al mercato rionale, tra le bancarelle." },
    { id: "casa", dove: "in soggiorno", scena: "casa", esterno: false, frase: "Sei in un soggiorno, a casa di amici." },
    { id: "camera", dove: "in camera", scena: "camera", esterno: false, camera: true, frase: "Sei a casa di un parente. La persona è sul letto, in camera." },
    { id: "campo", dove: "a bordo campo", scena: "campo", esterno: true, frase: "Sei a bordo campo, durante una partita di allenamento." },
    { id: "bar", dove: "al bar", scena: "bar", esterno: false, frase: "Sei in un bar affollato, vicino al bancone." },
    { id: "fermata", dove: "alla fermata dell'autobus", scena: "fermata", esterno: true, frase: "Sei a una fermata dell'autobus, sotto la pensilina." },
    { id: "supermercato", dove: "al supermercato", scena: "supermercato", esterno: false, frase: "Sei in un supermercato, tra gli scaffali." },
    { id: "parco", dove: "al parco", scena: "parco", esterno: true, frase: "Sei in un parco pubblico, vicino a una panchina." }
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
    distanze: [10, 40, 60, 80, 120, 150, 200, 250, 300, 400]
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
        { t: "Ti accerti che sia sicuro avvicinarti, poi chiami la persona e le scuoti delicatamente le spalle.", w: "Prima la sicurezza tua e di chi è intorno. Se la persona non risponde, sospetta un arresto cardiaco." }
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
      ok: [{ t: "Non la sposti: inizi sul letto e premi un po' più a fondo, se serve.", w: "Non si sposta la persona da una superficie morbida a terra; se serve si comprime un po' più a fondo per compensare, sempre entro 6 cm." }],
      no: [
        { t: "La trascini a terra da solo, di corsa.", w: "Non va spostata: si inizia dove si trova." },
        { t: "Aspetti di trovare una superficie rigida.", w: "Non si aspetta: si inizia subito." },
        { t: "Comprimi piano, per non sprofondare nel materasso.", w: "Il materasso assorbe parte della spinta: se serve si preme un po' più a fondo, sempre entro 6 cm." }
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
      ok: [{ t: "Spostare o scoprire gli indumenti, senza imbarazzo: conta salvare la vita.", w: "Gli elettrodi vanno sulla pelle nuda: il reggiseno si sposta se interferisce, non serve slacciarlo o tagliarlo." }],
      no: [
        { t: "Applicare gli elettrodi sopra la maglietta.", w: "Gli elettrodi devono toccare la pelle nuda." },
        { t: "Rinunciare al DAE per non scoprire la persona.", w: "Si danno priorità agli interventi che salvano la vita." }
      ], nNo: 2
    }
  ],

  /* --------------------------- Gioco libero (17/12/2026) --------------------------- */
  /* Tutti i numeri di questo blocco sono REGOLE DI GIOCO, non dati clinici: le linee guida danno solo
     la direzione (più ritardo, meno possibilità; la RCP rallenta il calo; la scarica precoce conta).
     Valori dal parere del medico dell'emergenza del 17/12/2026; elenco completo in FONTI.md,
     sezione «Conseguenze e sconfitte: regole di gioco». */
  libero: {
    regole: {
      inizio: 100,                       // indicatore al collasso: «massima possibilità», mai mostrato come numero
      calo: { V0: 12, P: 8, V1: 4 },     // punti persi per minuto di scena: senza compressioni efficaci, qualità parziale, RCP di qualità
      livelli: { buone: 60, calo: 30 },  // sopra 60 «buone», da 30 a 60 «in calo», sotto 30 «molto basse»
      scarica: { base: 30, perMinuto: 3 }, // solo con esito «scarica»: una volta, 30 - 3 x minuto della scarica, minimo 0, tetto 100
      arrivo: { min: 9, max: 14 },       // minuti dalla chiamata al 112 all'arrivo dei soccorsi, scelti dal caso (inventati)
      tempoMax: 15,                      // minuti di scena al massimo (IRC cap. 3, p. 24)
      giro: 120,                         // secondi di scena di un giro di compressioni
      analisi: 10,                       // secondi senza compressioni per ogni analisi del DAE
      analisiRipetuta: 20,               // secondi persi quando qualcuno tocca durante analisi o scarica
      passo: 2.5,                        // metri al secondo, andata e ritorno, per portare il DAE
      prendiDae: 20,                     // secondi per prendere il DAE dalla sua teca
      cercaDae: 60,                      // secondi in più se qualcuno deve cercarlo
      vista: 10,                         // entro questa distanza (metri) il DAE è «a vista»: andarci di persona va bene
      cambioMani: 3,                     // secondi per spostare le mani
      ritmoBuono: 0.6,                   // quota di compressioni tra 100 e 120 al minuto per un giro di qualità
      pauseGiro: 1,                      // pause lunghe (oltre 1,5 secondi) tollerate in un giro
      tocchiGiro: 20,                    // tocchi a tempo che rappresentano un giro
      chiamataPresto: 40,                // secondi entro i quali la chiamata conta fra le cose fatte bene
      compPresto: 90,                    // secondi entro i quali l'inizio delle compressioni conta fra le cose fatte bene
      tolleranzaAiuto: { min: 90, max: 130 }, // in «Con aiuto» il ritmo ha una tolleranza più larga
      minimoAiuto: 10                    // in «Con aiuto» l'indicatore non scende sotto questo valore: nessuna sconfitta
    },

    /* Azioni sempre disponibili. g: gruppo; sec: durata in secondi di scena; ok: gesto giusto;
       S: regola di sconfitta che pesa (vedi «cause»); parla: si fa mentre le compressioni continuano. */
    gruppi: { persona: "La persona", telefono: "Il telefono", mani: "Le mani", vicino: "Chi è vicino", dae: "Il DAE" },
    azioni: {
      sicuro: { g: "persona", t: "Guarda intorno: è sicuro avvicinarsi?", sec: 5, ok: true, f: "RIC", nota: "Intorno non ci sono pericoli: ci si può avvicinare." },
      chiamaPersona: { g: "persona", t: "Chiama la persona ad alta voce e scuotile delicatamente le spalle", sec: 5, ok: true, f: "RIC", nota: "La persona non risponde." },
      respiro: { g: "persona", t: "Guarda come respira, mentre aspetti la risposta del 112", sec: 10, ok: true, f: "RIC" },
      medico: { g: "persona", t: "Corri a cercare un medico nei dintorni", sec: 90, S: "S1", f: "CHI", w: "Cercare un medico fa perdere tempo: si chiama subito il 112, che manda i soccorsi." },
      seduta: { g: "persona", t: "Mettila seduta e aspetta che si riprenda", sec: 60, S: "S2", f: "RIC", w: "Una persona che non risponde non va messa seduta e non si aspetta: si chiama il 112 e si comprime il torace." },
      foto: { g: "persona", t: "Scatta una foto da mostrare ai soccorritori", sec: 15, S: "S2", f: "RIC", w: "La foto non serve e toglie tempo alle compressioni." },
      bere: { g: "persona", t: "Dalle da bere", sec: 20, S: "S2", f: "RIC", w: "Una persona che non risponde non deve ricevere cibo né bevande." },
      aspetta: { g: "persona", t: "Aspetta: forse si sveglia da sola", sec: 60, S: "S2", f: "RIC", w: "Se non risponde e non respira normalmente, non si aspetta: si chiama il 112 e si comprime." },
      chiama: { g: "telefono", t: "Chiama il 112 e metti il vivavoce", sec: 20, ok: true, f: "CHI" },
      chiamaDopo: { g: "telefono", t: "Prima aspetta di essere sicuro che non respiri, poi chiama", sec: 60, S: "S1", f: "CHI", w: "Dal 2025 si chiama subito per ogni persona che non risponde, senza aspettare di essere certi del respiro." },
      chiamaRiattacca: { g: "telefono", t: "Chiama il 112, di' l'indirizzo e riattacca", sec: 15, S: "S10", f: "DIS", w: "Si resta in linea: l'operatore guida le compressioni e indica il DAE più vicino." },
      amico: { g: "telefono", t: "Chiama un amico medico e spera che risponda", sec: 45, S: "S1", f: "CHI", w: "Il numero giusto è il 112: manda i soccorsi e guida al telefono." },
      messaggio: { g: "telefono", t: "Scrivi un messaggio con la posizione", sec: 40, S: "S1", f: "CHI", w: "Si telefona al 112: l'operatore fa le domande e guida passo dopo passo." },
      riattacca: { g: "telefono", t: "Riattacca per avere le mani libere", sec: 3, S: "S10", f: "DIS", w: "Con il vivavoce le mani restano libere: si resta in linea, perché l'operatore guida." },
      attesa: { g: "telefono", t: "Aspetta i soccorsi senza fare altro", sec: 60, S: "S2", f: "PRO", w: "In attesa dei soccorsi si comprime il torace senza fermarsi, fino al loro arrivo." },
      comprimi: { g: "mani", t: "Inizia le compressioni", tDopo: "Continua a comprimere (2 minuti)", ok: true, f: "PRO" },
      punto: { g: "mani", t: "Cambia il punto delle mani", ok: true, f: "POS" },
      modo: { g: "mani", t: "Cambia il modo di premere", ok: true, f: "PRO" },
      scopri: { g: "mani", t: "Sposta o apri i vestiti sul torace", sec: 10, ok: true, f: "VES", nota: "Il torace è scoperto: il centro si vede bene." },
      sposta: { g: "mani", t: "Sposta la persona in un posto più comodo", sec: 40, S: "S9", f: "LET", w: "Non si sposta la persona: si comprime dove si trova, con meno pause possibile." },
      smetti: { g: "mani", t: "Smetti di comprimere: i soccorsi stanno arrivando", sec: 60, S: "S11", f: "DAE", w: "Si continua a comprimere finché arrivano i soccorsi e prendono il posto." },
      ventila: { g: "mani", t: "Fermati a fare il bocca a bocca", sec: 30, S: "S9", f: "VEN", w: "Chi non è addestrato alle ventilazioni fa solo compressioni continue, senza interruzioni." },
      mandaDae: { g: "vicino", t: "Chiedi a {aiuto} di portare qui il DAE", sec: 5, ok: true, parla: true, f: "DIS" },
      vaiDae: { g: "vicino", t: "Vai tu a prendere il DAE", ok: true, f: "DAE", wLontano: "Il DAE è lontano: lo porta un'altra persona, mentre le compressioni continuano. Andarci di persona va bene solo se è a pochi passi." },
      spazio: { g: "vicino", t: "Chiedi alle persone intorno di fare spazio", sec: 5, ok: true, parla: true, f: "DIS", nota: "Le persone si allontanano di qualche passo." },
      filma: { g: "vicino", t: "Chiedi a qualcuno di riprendere la scena con il telefono", sec: 10, S: "tempo", parla: true, f: "DIS", w: "Riprendere la scena non aiuta la persona e occupa chi potrebbe andare a prendere il DAE." },
      solleva: { g: "vicino", t: "Chiedi a due persone di sollevarla per darle aria", sec: 30, S: "S9", f: "POS", w: "La persona non va mossa: si comprime il torace al centro, dove si trova." },
      accendi: { g: "dae", t: "Accendi il DAE e segui la sua voce", sec: 10, ok: true, parla: true, f: "DAE" },
      daeChiuso: { g: "dae", t: "Lascia il DAE chiuso finché arrivano i soccorsi", sec: 0, S: "S5R", f: "DAE", w: "Il DAE si usa appena arriva: si accende e si seguono le istruzioni della voce." },
      elettrodi: { g: "dae", t: "Attacca gli elettrodi sul torace nudo, nei punti disegnati sugli elettrodi", sec: 20, ok: true, parla: true, f: "ELE" },
      elettrodiMaglia: { g: "dae", t: "Attacca gli elettrodi sopra la maglietta", sec: 20, S: "S8", f: "ELE", w: "Gli elettrodi vanno sulla pelle nuda: gli indumenti si spostano o si tolgono." }
    },

    /* Come si preme: si sceglie al primo giro e si può cambiare. */
    modi: [
      { id: "giusto", t: "Spingi 5-6 cm e lascia tornare su il torace del tutto, con le mani sempre sul punto", ok: true, w: "Almeno 5 cm, non oltre 6 cm, e ritorno completo del torace dopo ogni spinta, senza appoggiarsi." },
      { id: "piano", t: "Spingi piano, 2-3 cm, per non fare male", ok: false, w: "Troppo poco: servono almeno 5 cm, non oltre 6 cm." },
      { id: "appoggio", t: "Resta appoggiato con tutto il peso anche fra una spinta e l'altra", ok: false, w: "Il torace deve tornare su del tutto: non ci si appoggia, ma le mani restano sul punto." }
    ],

    /* Il DAE: analisi, scarica, ripresa delle compressioni (voce generica, non di un modello). */
    dae: {
      analisi: {
        titolo: "Analisi del DAE",
        testo: "Il DAE dice: «Analisi in corso. Non toccare la persona.»",
        ok: { t: "Tutti indietro: nessuno tocca la persona, nemmeno chi comprimeva", w: "Durante l'analisi e la scarica nessuno tocca la persona; il DAE dà istruzioni diverse da modello a modello: si seguono sempre." },
        no: [
          { t: "Continua a comprimere durante l'analisi", S: "S6", sec: 20, eff: "ripeti" },
          { t: "Tieni una mano sulla persona per sentire se si muove", S: "S6", sec: 20, eff: "ripeti" }
        ]
      },
      scarica: {
        titolo: "Scarica consigliata",
        testo: "Il DAE dice: «Scarica consigliata. Nessuno tocchi la persona.»",
        ok: { t: "Controlla che nessuno tocchi la persona, poi premi il pulsante se il DAE lo chiede", w: "Prima della scarica ci si assicura che nessuno tocchi la persona; alcuni DAE la erogano da soli.", eff: "scaricaOk" },
        no: [
          { t: "Premi subito il pulsante, anche se qualcuno ha ancora la mano sulla persona", S: "S6", sec: 20, eff: "scaricaTocco" },
          { t: "Non premere: meglio aspettare i soccorsi", S: "S5R", sec: 0, eff: "noScarica" }
        ]
      },
      riprendi: {
        titolo: "Dopo la scarica",
        testo: "La scarica è stata erogata. Il DAE dice: «Riprendi subito le compressioni.»",
        ok: { t: "Riprendi subito le compressioni", w: "Dopo la scarica si riprendono subito le compressioni, fino all'arrivo dei soccorsi.", eff: "riprendi" },
        no: [
          { t: "Aspetta qualche secondo per vedere se si riprende", S: "S7", sec: 30, eff: "fermi" },
          { t: "Togli le mani dal torace e aspetta i soccorsi", S: "S7", sec: 60, eff: "fermi" }
        ]
      },
      nessuna: {
        titolo: "Nessuna scarica",
        testo: "Il DAE dice: «Nessuna scarica consigliata. Riprendi la rianimazione.»",
        ok: { t: "Riprendi subito le compressioni", w: "Se il DAE non consiglia la scarica, si riprende subito la rianimazione e si continua fino all'arrivo dei soccorsi.", eff: "riprendi" },
        no: [
          { t: "Aspetta i soccorsi senza comprimere", S: "S7", sec: 60, eff: "fermi" },
          { t: "Stacca gli elettrodi e rimetti il DAE nella custodia", S: "S7", sec: 30, eff: "fermi" }
        ]
      }
    },

    /* Imprevisti del DAE nel gioco libero: capitano dal vivo, nel momento in cui servono. */
    eventiDae: {
      "i-tocco": {
        titolo: "Qualcuno si china", f: "DAE",
        testo: "Il DAE dice: «Analisi in corso. Non toccare la persona.» Un curioso si china e sta per toccare la persona, per «aiutare».",
        ok: [{ t: "Di' forte a tutti di non toccare la persona e di stare indietro", w: "Durante l'analisi nessuno deve toccare la persona; il DAE dà istruzioni diverse da modello a modello: si seguono sempre." }],
        no: [{ t: "Lascialo fare: vuole aiutare" }, { t: "Chiedigli di tenere ferma la persona" }]
      },
      "i-capace": {
        titolo: "«Non so usarlo»", f: "DAE",
        testo: "{aiuto} guarda il DAE e dice: «Non sono capace, non l'ho mai usato».",
        ok: [{ t: "Spiega che il DAE guida con la voce e che può usarlo anche chi non è formato", w: "Se non c'è personale formato, la legge 116/2021 permette a chiunque di usare il DAE in caso di sospetto arresto cardiaco: si accende e si seguono le istruzioni." }],
        no: [{ t: "Digli di lasciarlo stare: è roba da esperti" }, { t: "Aspettate i soccorsi per usarlo" }]
      },
      "i-elettrodi-rcp": {
        titolo: "Due soccorritori", f: "DAE",
        testo: "{aiuto} sta per attaccare gli elettrodi. Le compressioni sono ancora in corso.",
        ok: [{ t: "Continua a comprimere mentre vengono attaccati gli elettrodi", w: "Se ci sono più soccorritori, la rianimazione continua mentre si attaccano gli elettrodi." }],
        no: [{ t: "Fermati finché gli elettrodi non sono a posto" }, { t: "Alzati e tocca la persona per controllarla" }]
      },
      "i-pelle": {
        titolo: "Gli indumenti", f: "ELE",
        testo: "La persona ha una maglietta e un reggiseno sportivo proprio dove vanno gli elettrodi.",
        ok: [{ t: "Sposta o scopri gli indumenti, senza imbarazzo: conta salvare la vita", w: "Gli elettrodi vanno sulla pelle nuda: il reggiseno si sposta se interferisce, non serve slacciarlo o tagliarlo." }],
        no: [{ t: "Attacca gli elettrodi sopra la maglietta" }, { t: "Rinuncia al DAE per non scoprire la persona" }]
      }
    },

    /* Che cosa succede dopo la scelta sbagliata in un imprevisto (l'indice segue l'elenco «no»).
       sec: secondi di scena senza compressioni; eff: conseguenza visibile nel gioco. */
    esitiEventi: {
      "i-vivavoce": { S: "S10", no: [{ sec: 5, eff: "riattacca" }, { S: "tempo", sec: 10, eff: "spalla" }, { sec: 5, eff: "riattacca" }] },
      "i-passante": { S: "S2", no: [{ sec: 90 }, { sec: 40 }] },
      "i-folla": { ok: "mandaDae", S: "S9", no: [{ S: "tempo", sec: 10 }, { sec: 30 }, { S: "S5R", sec: 0 }] },
      "i-pioggia": { S: "S9", no: [{ sec: 40 }, { sec: 90 }, { sec: 40 }] },
      "i-letto": { S: "S9", no: [{ sec: 60 }, { sec: 60 }, { S: "S12", sec: 0, eff: "piano" }] },
      "i-vestiti": { ok: "scopri", S: "S13", no: [{ sec: 0, eff: "vestiti" }, { sec: 90 }] },
      "i-gasping": { S: "S2", no: [{ sec: 60 }, { S: "S9", sec: 30 }] },
      "i-convulsione": { S: "S2", no: [{ sec: 90 }, { sec: 60 }] },
      "i-bocca": { S: "S9", no: [{ sec: 0, eff: "ventila" }, { sec: 90 }, { sec: 30 }] },
      "i-tocco": { S: "S6", no: [{ sec: 20 }, { sec: 20 }] },
      "i-capace": { S: "S5R", no: [{ sec: 30 }, { sec: 60 }] },
      "i-elettrodi-rcp": { S: "S9", no: [{ sec: 20 }, { sec: 20 }] },
      "i-pelle": { S: "S8", no: [{ sec: 20 }, { S: "S5R", sec: 0, eff: "rinuncia" }] }
    },

    /* Regole che possono far finire male la simulazione (parere del medico, 17/12/2026).
       causa: elenchi e momento decisivo; diverso (anche in «Che cosa avrebbe aiutato di più»), perche, fonte, ricorda: schermata di fine. */
    cause: {
      S1: { causa: "la chiamata al 112 non è partita in tempo", diverso: "Chiamare subito il 112 appena la persona non risponde, senza aspettare di essere certi del respiro.", perche: "I soccorsi partono solo dopo la chiamata, e l'operatore guida le compressioni.", fonte: "IRC 2025, cap. 4, p. 6, 7 e 15", ricorda: "Persona che non risponde: subito il 112, in vivavoce." },
      S2: { causa: "le compressioni non sono iniziate in tempo", diverso: "Iniziare le compressioni appena la persona non risponde e non respira normalmente, anche nel dubbio.", perche: "Un respiro lento, a scatti o rumoroso non è normale. Ritardare la rianimazione è il rischio più grande.", fonte: "IRC 2025, cap. 4, p. 5, 14 e 15", ricorda: "Nel dubbio si comprime." },
      S3: { causa: "le mani non erano al centro del torace", diverso: "Mettere il palmo al centro del torace, sulla metà inferiore dello sterno, con l'altra mano sopra.", perche: "Le compressioni servono solo nel punto giusto del torace.", fonte: "IRC 2025, cap. 4, p. 8", ricorda: "Mani al centro del torace." },
      S4: { causa: "il ritmo delle compressioni era fuori da 100-120 al minuto", diverso: "Comprimere tra 100 e 120 volte al minuto, con meno pause possibile.", perche: "Le linee guida chiedono 100-120 compressioni al minuto, per almeno il 60% del tempo.", fonte: "IRC 2025, cap. 4, p. 8 e 21", ricorda: "Forte e veloce: 100-120 al minuto." },
      S5: { causa: "le compressioni si sono fermate a lungo per andare a prendere il DAE", diverso: "Se il DAE è lontano, lo porta un'altra persona e le compressioni non si fermano.", perche: "Andarci di persona va bene solo se il DAE è a pochi passi. Altrimenti uno comprime e un altro lo porta.", fonte: "IRC 2025, cap. 4, p. 8 e 27", ricorda: "DAE lontano: lo porta un altro, le compressioni continuano." },
      S5R: { causa: "il DAE non è stato usato", diverso: "Usare il DAE appena arriva: si accende e si seguono le istruzioni della voce.", perche: "Lo può usare anche chi non è formato. Rianimazione subito e DAE aumentano le probabilità di sopravvivenza.", fonte: "IRC 2025, cap. 4, p. 9 e 26; legge 116/2021", ricorda: "Il DAE si usa appena arriva." },
      S6: { causa: "qualcuno ha toccato la persona durante l'analisi o la scarica", diverso: "Durante l'analisi e la scarica, tutti indietro: nessuno tocca la persona.", perche: "Il DAE chiede di non toccare la persona. Le sue istruzioni cambiano da modello a modello: si seguono sempre.", fonte: "IRC 2025, cap. 4, p. 9 e 29", ricorda: "Analisi e scarica: nessuno tocca la persona." },
      S7: { causa: "le compressioni non sono riprese subito dopo il DAE", diverso: "Dopo la scarica, o se il DAE non la consiglia, riprendere subito le compressioni.", perche: "Il DAE chiede di riprendere subito la rianimazione, fino all'arrivo dei soccorsi.", fonte: "IRC 2025, cap. 4, p. 7 e 10", ricorda: "Dopo il DAE si riprende subito a comprimere." },
      S8: { causa: "gli elettrodi sono stati messi sopra i vestiti", diverso: "Attaccare gli elettrodi sul torace nudo, nei punti disegnati sugli elettrodi o sul DAE.", perche: "Gli elettrodi vanno sulla pelle nuda: gli indumenti si spostano o si tolgono, il reggiseno si sposta se interferisce, senza bisogno di slacciarlo o tagliarlo.", fonte: "IRC 2025, cap. 4, p. 9 e 30", ricorda: "Elettrodi sul torace nudo." },
      S9: { causa: "le compressioni si sono fermate per gesti che si potevano evitare", diverso: "Non spostare la persona e non fermarsi per la pioggia o per le ventilazioni.", perche: "Chi non è addestrato fa solo compressioni continue. Sul letto si comprime lì, più a fondo se serve, sempre entro 6 cm.", fonte: "IRC 2025, cap. 4, p. 8 e 9", ricorda: "Meno pause possibile." },
      S10: { causa: "la telefonata con il 112 si è chiusa troppo presto", diverso: "Restare in linea con il 112, in vivavoce, finché l'operatore lo dice.", perche: "L'operatore guida le compressioni e indica il DAE più vicino.", fonte: "IRC 2025, cap. 4, p. 7-8", ricorda: "Con il 112 si resta in linea." },
      S11: { causa: "le compressioni si sono fermate prima dell'arrivo dei soccorsi", diverso: "Continuare a comprimere finché arrivano i soccorsi e prendono il posto.", perche: "La rianimazione continua fino all'arrivo del team, seguendo le istruzioni del DAE.", fonte: "IRC 2025, cap. 4, p. 7 e 10", ricorda: "Non si smette finché arrivano i soccorsi." },
      S12: { causa: "le compressioni erano troppo leggere o senza rilascio del torace", diverso: "Spingere 5-6 cm e lasciar tornare su il torace del tutto, senza appoggiarsi.", perche: "Servono almeno 5 cm, non oltre 6 cm, e il ritorno completo del torace dopo ogni spinta.", fonte: "IRC 2025, cap. 4, p. 8", ricorda: "Giù 5-6 cm, poi su del tutto." },
      S13: { causa: "il torace non è stato scoperto", diverso: "Spostare o aprire i vestiti per trovare il centro del torace.", perche: "Se i vestiti impediscono di trovare lo sterno, si spostano o si tolgono.", fonte: "IRC 2025, cap. 4, p. 8", ricorda: "Torace scoperto, mani al centro." },
      tempo: { causa: "si è perso tempo in gesti che non aiutano", diverso: "Usare ogni momento per chiamare il 112, comprimere e far arrivare il DAE.", perche: "Le possibilità diminuiscono con il passare del tempo, anche quando qualcuno fa la rianimazione.", fonte: "IRC 2025, cap. 3, p. 24", ricorda: "Prima i gesti che contano: 112, compressioni, DAE." }
    },

    /* Testi della scena e del diario: descrivono, non giudicano. */
    testi: {
      inizio: "Una persona si accascia {luogo} e resta a terra, immobile.",
      scelta: "Scelta: «{t}».",
      secondiPersi: "{n} secondi senza compressioni.",
      chiamata: "Il 112 risponde. La chiamata è partita e i soccorsi sono in viaggio.",
      arrivaAiuto: "Arriva {aiuto} e si ferma ad aiutare.",
      op1: "Operatore del 112: «Dove vi trovate? La persona risponde? Respira normalmente?»",
      opDae: "Operatore del 112: «Metta le mani al centro del torace e spinga forte e veloce. C'è un defibrillatore {dove}, a circa {dist} metri: lo faccia portare qui da qualcuno.»",
      opDaeVista: "Operatore del 112: «Metta le mani al centro del torace e spinga forte e veloce. C'è un defibrillatore {dove}, a pochi passi: si può prendere subito.»",
      riattaccato: "La telefonata con il 112 si è chiusa: l'operatore non può più guidare.",
      daeChiesto: "{Aiuto} va a prendere il DAE.",
      vaiDae: "Le compressioni si fermano: il DAE viene preso di persona.",
      daeQui: "Il DAE è arrivato, accanto alla persona.",
      daeRinuncia: "Il DAE resta chiuso nella sua custodia.",
      elettrodiFatti: "Gli elettrodi sono attaccati sul torace nudo.",
      elettrodiRipeti: "Sopra la maglietta il DAE non va avanti: secondi persi.",
      ripeti: "Il DAE ha chiesto di non toccare la persona e ha ripetuto l'analisi: secondi persi.",
      ripetiNota: "Il DAE dà istruzioni diverse da modello a modello: si seguono sempre.",
      scaricaData: "Nessuno tocca la persona. La scarica è stata erogata.",
      nessunaPremuta: "La scarica non è stata erogata.",
      nuovaAnalisi: "Il DAE ha ripetuto l'analisi, come fa circa ogni 2 minuti: nessuno ha toccato la persona e poi le compressioni sono riprese.",
      ritmoGiro: "Giro di compressioni: ritmo medio {n} al minuto.",
      giroAuto: "Giro di compressioni automatiche.",
      toraceFermo: "Il torace non si abbassa sotto le mani.",
      toracePoco: "Il torace si abbassa poco.",
      toraceAppoggio: "Il torace non torna su del tutto fra una spinta e l'altra.",
      toraceVestiti: "Sopra i vestiti pesanti il punto giusto non si trova bene.",
      pauseVentila: "Le compressioni si fermano ogni poco per i soffi.",
      azioneGiro: "Un giro di compressioni",
      azioneRitmo: "Un giro di compressioni a {n} al minuto",
      soccorsiQui: "I soccorsi sono arrivati e prendono il posto.",
      sconfitta: "Le possibilità di farcela sono finite prima dell'arrivo dei soccorsi.",
      tempoFinito: "Sono passati i 15 minuti della simulazione.",
      maiChiamato: "la chiamata al 112 non è mai partita",
      chiamataTardi: "la chiamata al 112 è partita solo al minuto {t}",
      chiamataOltre: "la chiamata al 112 è partita al minuto {t}: i soccorsi non potevano arrivare entro i 15 minuti della simulazione",
      maiCompresso: "le compressioni non sono mai iniziate",
      compTardi: "le compressioni sono iniziate solo al minuto {t}",
      bene112: "Chiamata al 112 partita al minuto {t}.",
      beneComp: "Compressioni iniziate al minuto {t}.",
      beneScarica: "Scarica erogata al minuto {t}, senza nessuno che toccasse la persona.",
      beneSicuro: "Prima di avvicinarsi è stata controllata la sicurezza.",
      beneManda: "Il DAE è stato chiesto a chi era vicino, senza fermare le compressioni.",
      beneVista: "Il DAE era a pochi passi ed è stato preso subito.",
      beneElettrodi: "Elettrodi attaccati sul torace nudo.",
      beneEvento: "Imprevisto «{titolo}» gestito nel modo giusto."
    },

    /* Solo in «Con aiuto»: che cosa conviene fare adesso. */
    suggerimenti: {
      chiama: "Aiuto: la persona non risponde. Il primo gesto è chiamare il 112, in vivavoce.",
      comprimi: "Aiuto: ora servono le compressioni al centro del torace, anche nel dubbio.",
      daeVista: "Aiuto: il DAE è a pochi passi, si può prendere subito.",
      daeLontano: "Aiuto: il DAE è lontano. Chi è vicino lo può portare, mentre le compressioni continuano.",
      accendi: "Aiuto: il DAE è qui. Si accende e si segue la sua voce.",
      elettrodi: "Aiuto: gli elettrodi vanno sul torace nudo.",
      riprendi: "Aiuto: le compressioni si sono fermate. Vanno riprese subito.",
      continua: "Aiuto: si continua a comprimere fino all'arrivo dei soccorsi."
    },

    /* Schermata di fine e testi fissi. */
    fine: {
      perso: "Questa simulazione finisce male: le possibilità di farcela sono finite prima dell'arrivo dei soccorsi. Nella realtà il risultato non dipende solo da chi aiuta.",
      aiutato: "Che cosa avrebbe aiutato di più: {diverso}.",
      salvo: "È andata bene: in questa simulazione i soccorsi sono arrivati mentre le possibilità di farcela erano ancora {livello}.",
      tempo: "La simulazione è finita: i 15 minuti sono passati prima dell'arrivo dei soccorsi.",
      momento: "Minuto {t}, {luogo}: {azione}.",
      momentoMai: "Durante tutta la simulazione, {luogo}: {azione}.",
      azioneScelta: "è stato scelto «{a}»",
      momentoBuono: "Minuto {t}, {luogo}: sono iniziate le compressioni al centro del torace.",
      momentoNessuno: "Nessun momento in particolare: la scena è finita presto.",
      diversoNiente: "Nulla di importante: le scelte principali sono state quelle giuste.",
      percheBuono: "Chiamare subito, comprimere senza pause e usare il DAE aumentano le probabilità di sopravvivenza.",
      fonteBuono: "IRC 2025, cap. 4, p. 26",
      ricordaBuono: "112, compressioni e DAE, senza fermarsi fino all'arrivo dei soccorsi.",
      chiusura1: "Iniziare subito la rianimazione è meglio che non fare nulla. L'esito dipende da molti fattori, non solo da chi aiuta.",
      chiusura2: "Anche quando si fa tutto bene, nella realtà il risultato non è garantito: la rianimazione e il defibrillatore aumentano le probabilità di sopravvivenza, non le assicurano.",
      sostegno: "Se aiutare ti ha lasciato emozioni forti, è normale: parlane con un adulto di cui ti fidi.",
      attestato: "Si attesta la partecipazione alla simulazione «Salva una vita» della Misericordia di Ariccia, il {data}. È una simulazione educativa: non sostituisce un corso di rianimazione e uso del DAE (BLSD). È uguale per ogni esito: conta avere partecipato e imparato.",
      diarioNota: "È il racconto della scena, non un giudizio.",
      secondiTotali: "In tutto, {n} secondi senza compressioni, in {k} momenti diversi.",
      ritmo: "Ritmo medio delle compressioni: {n} al minuto (giusto: 100-120). Tempo con compressioni: circa {q} su 10."
    },

    /* Interfaccia del gioco libero. */
    interfaccia: {
      modi: "Libera: puoi sbagliare e scopri alla fine che cosa è successo. Con aiuto: nessuna sconfitta, ti spiego subito il perché.",
      modiNota: "Sotto i 14 anni gioca con un adulto vicino e scegli «Con aiuto».",
      avviso: "Il gioco parla di un arresto cardiaco, in cui una persona può non salvarsi. Se hai perso una persona cara o ti pesa, puoi non giocare, giocare con un adulto o smettere in ogni momento. Non devi giocare.",
      docenti: "In classe usa «Con aiuto» con i più piccoli. Nessuno è obbligato a giocare e ognuno può smettere. Non confrontare gli esiti e non usarli come voto. Dopo il gioco lascia qualche minuto per parlarne; se qualcuno è turbato, parlane con lui da solo e avvisa la famiglia.",
      domanda: "Che cosa fare adesso?",
      aiutoTitolo: "Prima di proseguire, un aiuto",
      riprova: "Riprova questo passo"
    }
  },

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
