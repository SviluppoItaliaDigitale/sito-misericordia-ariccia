// Caccia al Rischio — versione 2 (maggio 2026).
// Prima i "rischi" erano sicurezza domestica generica (spigoli, tappeti, lampadine):
// fuori dal mandato Protezione Civile. Audit ha indicato necessita' di angolo PC.
//
// Strategia: stessi scenari illustrati (le SVG di casa, cucina, bagno, classe, parco,
// scuolabus) ma ogni rischio e' rifrasato con il suo significato per la PC e
// accompagnato da una spiegazione didattica ("cosa fare in caso di terremoto/
// alluvione/blackout/evacuazione") quando il bambino lo trova.
// Scenari e variazioni mescolati a ogni partita (rigiocabilita').
document.addEventListener('DOMContentLoaded', () => {
  const selectionScreen = document.getElementById('selection-screen');
  const gameScreen = document.getElementById('game-screen');
  const winScreen = document.getElementById('win-screen');
  const scenarioButtonsContainer = document.getElementById('scenario-buttons');
  const sceneContainer = document.getElementById('scene-container');
  const sceneImage = document.getElementById('scene-image');
  const risksList = document.getElementById('risks-list');
  const totalRisksSpan = document.getElementById('total-risks');
  const scenarioTitle = document.getElementById('scenario-title');
  const scenarioIntro = document.getElementById('scenario-intro');
  const restartButton = document.getElementById('restart-button');
  const backToSelectionButton = document.getElementById('back-to-selection');
  const explainBox = document.getElementById('explain-box');
  const explainTitle = document.getElementById('explain-title');
  const explainBody = document.getElementById('explain-body');

  let foundCount = 0;
  let currentVariation = null;
  let currentScenario = null;

  // Posizioni dei punti riallineate il 23/11/2026 sui disegni SVG (800x500):
  // top/left = angolo in alto a sinistra in %, size = % di larghezza e di
  // altezza; prima molti cerchi cadevano sul pavimento vuoto o accanto al
  // pericolo. I commenti «posizione ~x,y» dentro gli SVG sono quelli vecchi.
  // Ogni rischio: id, name, top/left/size (posizione hotspot %), explain (cosa
  // fare in caso di emergenza PC associata). Le explain pescano da:
  // /rischi-prevenzione/sismico, .../incendio, .../idrogeologico, .../temporali,
  // .../blackout, .../ondate-calore, .../vento (rules 06-pc-scientifica).
  const scenarios = [
    {
      id: 'casa', name: 'In Casa',
      intro: 'Ogni casa ha pericoli quotidiani che durante un\'emergenza diventano più grossi. Trovali tutti.',
      variations: [
        { image: 'img/scena-casa.svg', risks: [
          { id: 'presa_elettrica', name: 'Presa elettrica scoperta',
            explain: 'Mai infilare dita o oggetti nelle prese. Se in casa entra acqua o va via la corrente, è un adulto a staccare l\'interruttore generale, solo se è all\'asciutto.',
            top: 65.0, left: 16.88, size: 10 },
          { id: 'cassetti_aperti', name: 'Cassetti aperti',
            explain: 'Durante un terremoto i cassetti aperti possono cadere. Tienili sempre chiusi: meno cose volano in giro durante una scossa.',
            top: 56.0, left: 83.0, size: 14 },
          { id: 'lampada', name: 'Lampada accesa che scotta',
            explain: 'Se va via la luce, niente candele: usano fiamme libere e con tappeti o tende possono provocare incendi. Meglio una torcia a pile.',
            top: 24.0, left: 9.38, size: 12 }
        ]},
        { image: 'img/scenariocasa1.svg', risks: [
          { id: 'finestre_aperte', name: 'Finestre aperte',
            explain: 'Con vento forte (allerta gialla o arancione) chiudere le finestre: rami e oggetti possono entrare. In caso di temporale stare lontani da finestre per i fulmini.',
            top: 19.0, left: 35.75, size: 26 },
          { id: 'gradini', name: 'Inciampo sui gradini',
            explain: 'In evacuazione si scende dalle scale (mai ascensore!). Tieni sempre il corrimano e cammina, non correre: gli scalini sono il primo punto di caduta.',
            top: 57.0, left: 65.38, size: 18 },
          { id: 'tappeto', name: 'Tappeto stropicciato',
            explain: 'Allarme di evacuazione: bisogna uscire in fila in pochi secondi. Tappeti arricciati e oggetti per terra fanno cadere chi corre.',
            top: 76.0, left: 32.88, size: 18 },
          { id: 'spigolo_tavolo', name: 'Spigolo del tavolo',
            explain: 'Durante una scossa di terremoto si sta SOTTO il tavolo, non vicino allo spigolo. Sotto il tavolo proteggi testa e spalle se cade qualcosa dall\'alto.',
            top: 73.4, left: 75.0, size: 10 }
        ]},
        { image: 'img/scenariocasa2.svg', risks: [
          { id: 'lampadina', name: 'Lampadina che scotta',
            explain: 'Una lampadina accesa scalda: non coprirla con stoffe o carta e tienila lontano dalle tende. Se manca la luce, usa una torcia a pile, non le candele.',
            top: 44.6, left: 73.62, size: 10 },
          { id: 'tavolo', name: 'Spigoli del tavolo',
            explain: 'Durante una scossa puoi ripararti sotto un tavolo robusto, attento agli spigoli. Resta lì finché la scossa non finisce.',
            top: 72.6, left: 53.0, size: 14 },
          { id: 'testata_letto', name: 'Testata del letto',
            explain: 'Durante un terremoto, se sei a letto, resta a letto e proteggi la testa con il cuscino: alzarsi al buio tra oggetti caduti è più pericoloso.',
            top: 46.6, left: 21.75, size: 14 },
          { id: 'piedi_letto', name: 'Piedi del letto',
            explain: 'Tieni scarpe robuste e una torcia vicino al letto: dopo la scossa per terra possono esserci vetri e calcinacci.',
            top: 72.0, left: 41.88, size: 10 },
          { id: 'cassetti', name: 'Cassetti senza fermo',
            explain: 'In zone sismiche fissare i mobili al muro. Cassetti che si aprono di colpo durante la scossa possono colpire le gambe.',
            top: 60.0, left: 74.62, size: 12 }
        ]}
      ]
    },
    {
      id: 'cucina', name: 'In Cucina',
      intro: 'La cucina ha gas e fuoco: è uno dei posti dove un piccolo incidente può diventare un\'emergenza vera.',
      variations: [
        { image: 'img/scenariocucina1.svg', risks: [
          { id: 'forno_acceso', name: 'Fornelli e forno accesi',
            explain: 'Gas e forno li spegne un adulto, prima di uscire e solo se è sicuro. Se senti odore di gas non toccare niente: esci con un adulto e chiamate il 112 da fuori.',
            top: 37.0, left: 36.5, size: 22 },
          { id: 'spigoli', name: 'Spigoli sporgenti',
            explain: 'Durante una scossa stai lontano da angoli appuntiti. Riparati sotto un tavolo robusto o nel vano di una porta inserita in un muro portante.',
            top: 14.0, left: 41.5, size: 10 },
          { id: 'apertura_ante', name: 'Ante aperte',
            explain: 'Bicchieri e piatti negli scaffali con la scossa cadono e si rompono. Tieni le ante chiuse, e in zone sismiche metti delle chiusure di sicurezza.',
            top: 53.0, left: 79.0, size: 12 },
          { id: 'tappeto', name: 'Tappeto arricciato',
            explain: 'In una fuga d\'emergenza un tappeto è un primo motivo di caduta. Toglilo prima dell\'allerta o bloccalo con strisce antiscivolo.',
            top: 75.4, left: 53.5, size: 18 }
        ]},
        { image: 'img/scenariocucina2.svg', risks: [
          { id: 'spigoli', name: 'Spigoli dei mobili',
            explain: 'Durante una scossa sotto al tavolo: mai vicino agli angoli sporgenti dei mobili che possono colpirti.',
            top: 14.0, left: 49.38, size: 10 },
          { id: 'fornello_acceso', name: 'Fornello e forno accesi',
            explain: 'Allerta o no, mai lasciare i fornelli accesi senza un adulto. Dopo una scossa il rubinetto del gas lo chiude un adulto, se può farlo senza rischi.',
            top: 38.0, left: 33.75, size: 20 },
          { id: 'tappeto', name: 'Tappeto arricciato',
            explain: 'In emergenza si esce di corsa: un tappeto arricciato fa cadere. Soprattutto a chi porta lo zaino di emergenza.',
            top: 75.4, left: 69.75, size: 18 },
          { id: 'cassettiere', name: 'Cassetti aperti',
            explain: 'Quando trema, i cassetti aperti diventano proiettili. Il primo passo della prevenzione è tenere le cose chiuse e fissate.',
            top: 41.5, left: 22.62, size: 11 },
          { id: 'barattoli', name: 'Barattoli sporgenti',
            explain: 'Vetri sugli scaffali alti = pericolo di taglio durante una scossa. In zona sismica: mensole basse, oggetti pesanti in basso.',
            top: 27.6, left: 6.5, size: 12 },
          { id: 'attrezzi', name: 'Coltelli a portata di mano',
            explain: 'In una scossa improvvisa, coltelli sul piano possono cadere. Vanno chiusi in cassetto, lontano dall\'altezza testa.',
            top: 29.6, left: 62.75, size: 12 }
        ]}
      ]
    },
    {
      id: 'bagno', name: 'In Bagno',
      intro: 'Il bagno ha acqua, elettricità e superfici scivolose: durante un\'emergenza serve ancora più attenzione.',
      variations: [{ image: 'img/scenariobagno.svg', risks: [
        { id: 'tappeto_scivoloso', name: 'Tappetino scivoloso',
          explain: 'In una fuga d\'emergenza dalla doccia, un tappetino bagnato fa cadere. Antiscivolo sotto il tappeto o niente tappeto.',
          top: 73.0, left: 49.75, size: 18 },
        { id: 'spigoli', name: 'Spigoli sporgenti',
          explain: 'Durante un terremoto non restare in piedi vicino agli spigoli del lavandino o della vasca. Abbassati, proteggi testa e collo con le braccia e stai lontano da specchi e vetri.',
          top: 50.0, left: 36.38, size: 16 },
        { id: 'oblo', name: 'Oblò della lavatrice',
          explain: 'Durante un blackout la lavatrice si ferma: non aprire l\'oblò se dentro c\'è ancora acqua, finisce sul pavimento e diventa scivoloso.',
          top: 58.5, left: 10.75, size: 11 },
        { id: 'sgabello', name: 'Sgabello instabile',
          explain: 'Non lasciare sgabelli o altri oggetti instabili in giro: cadrebbero alla prima scossa. Mensole alte e oggetti pesanti vanno fissati al muro.',
          top: 68.0, left: 70.88, size: 10 }
      ]}]
    },
    {
      id: 'cameretta', name: 'In Cameretta',
      intro: 'In cameretta passi tante ore: anche di notte. Conoscere i rischi qui significa sapere cosa fare se trema mentre dormi.',
      variations: [
        { image: 'img/scenariogiochi1.svg', risks: [
          { id: 'tappeto', name: 'Tappeto arricciato',
            explain: 'Se di notte bisogna uscire al buio, un tappeto arricciato fa inciampare. Tienilo piatto o usa un antiscivolo.',
            top: 75.0, left: 54.5, size: 16 },
          { id: 'giochi', name: 'Giochi sparsi a terra',
            explain: 'Dopo una scossa di notte potresti dover uscire al buio: giochi e mattoncini a terra fanno inciampare. Riponili prima di dormire.',
            top: 75.0, left: 30.5, size: 14 },
          { id: 'lampadina', name: 'Lampada vicina al letto',
            explain: 'Durante una scossa la lampada cade: se è sopra al letto puoi farti male. Spostala a terra o fissala.',
            top: 28.0, left: 1.5, size: 10 },
          { id: 'monitor', name: 'Monitor sul bordo',
            explain: 'Schermi e mensole alte cadono per primi. Un adulto può fissarli al muro o al mobile con apposite cinghie.',
            top: 27.6, left: 82.75, size: 12 },
          { id: 'spigoli', name: 'Spigoli del letto',
            explain: 'Alzandoti al buio puoi sbattere contro gli spigoli del letto. Tieni una torcia a portata di mano e il passaggio libero.',
            top: 43.0, left: 55.0, size: 10 }
        ]},
        { image: 'img/scenariogiochi2.svg', risks: [
          { id: 'scivolo', name: 'Scivolo da gioco instabile',
            explain: 'Strutture da gioco grandi vanno fissate al muro. In una scossa cadono di lato e bloccano la via di fuga.',
            top: 50.0, left: 75.75, size: 16 },
          { id: 'giochi', name: 'Giochi sparsi',
            explain: 'In un\'evacuazione di notte la via dal letto alla porta deve essere libera. Riordinare prima di dormire è la prima regola.',
            top: 77.0, left: 15.25, size: 14 },
          { id: 'spigoli', name: 'Spigoli appuntiti',
            explain: 'Mobili con spigoli vicino al letto possono farti male se cadi o inciampi. Durante una scossa cerca riparo sotto un tavolo robusto.',
            top: 65.0, left: 34.75, size: 10 },
          { id: 'lampadina', name: 'Lampada appesa',
            explain: 'Lampade appese sopra al letto, in caso di scossa, possono staccarsi e cadere. Meglio non tenerle proprio sopra il cuscino.',
            top: 24.0, left: 22.5, size: 10 },
          { id: 'finestra', name: 'Finestra aperta',
            explain: 'In allerta vento (codice giallo o arancione) chiudere le finestre: vetri rotti = ferite gravi. In allerta temporale: lontano dai vetri.',
            top: 43.0, left: 27.25, size: 18 }
        ]}
      ]
    },
    {
      id: 'classe', name: 'In Classe',
      intro: 'A scuola ci sono prove di evacuazione due volte all\'anno. Conoscere i rischi della classe ti rende più veloce nella vera emergenza.',
      variations: [{ image: 'img/scenarioclasse.svg', risks: [
        { id: 'spigoli', name: 'Banchi con spigoli',
          explain: 'Durante una scossa sotto al banco coprendo la testa: il banco assorbe il colpo se cade qualcosa dall\'alto. Resta lì finché la maestra dice di uscire.',
          top: 55.0, left: 5.62, size: 10 },
        { id: 'finestra', name: 'Finestra apribile',
          explain: 'Mai uscire dalla finestra: si esce dalla porta con la fila. La finestra è un punto pericoloso durante un terremoto (vetri rotti) e va chiusa.',
          top: 24.5, left: 85.0, size: 15 },
        { id: 'spigolo', name: 'Spigolo del ripiano',
          explain: 'Mensole con libri sopra al banco = libri che cadono durante una scossa. Per questo a scuola gli scaffali alti si fissano al muro.',
          top: 39.4, left: 12.5, size: 10 }
      ]}]
    },
    {
      id: 'parco', name: 'Al Parco',
      intro: 'Anche all\'aperto ci sono rischi: e durante un\'allerta meteo o un terremoto, sapere cosa fare cambia tutto.',
      variations: [{ image: 'img/scenarioparco1.svg', risks: [
        { id: 'inciampo', name: 'Ponte sospeso',
          explain: 'In una scossa di terremoto, scendere subito da strutture sospese e sederti a terra in spazio aperto, lontano da alberi e pali.',
          top: 48.4, left: 10.25, size: 12 },
        { id: 'cadere', name: 'Struttura alta del gioco',
          explain: 'Durante un temporale scendi subito dalle strutture alte e stai lontano da pali e strutture metalliche. Vai verso un edificio solido.',
          top: 68.0, left: 8.75, size: 12 },
        { id: 'scivolo', name: 'Scivolo metallico',
          explain: 'Nelle giornate di caldo forte il metallo al sole scotta: evita i giochi nelle ore più calde, dalle 11 alle 18. Durante un temporale stai lontano dalle strutture metalliche.',
          top: 51.0, left: 48.0, size: 14 },
        { id: 'caduta', name: 'Cavallo a molla',
          explain: 'Durante una scossa sismica all\'aperto: scendi e siediti in spazio libero, lontano da alberi che possono cadere e da fili elettrici.',
          top: 60.0, left: 34.0, size: 12 },
        { id: 'mani', name: 'Sbarre alte',
          explain: 'Con vento forte (allerta gialla per vento) lascia subito le sbarre: rami e oggetti possono volare. Cerca un edificio robusto.',
          top: 45.0, left: 83.62, size: 14 }
      ]}]
    },
    {
      id: 'scuolabus', name: 'Sullo Scuolabus',
      intro: 'In viaggio si applicano regole di sicurezza più strette: l\'autista non può fermarsi ovunque.',
      variations: [{ image: 'img/scenarioscuolabus.svg', risks: [
        { id: 'autista', name: 'Disturbare l\'autista',
          explain: 'Se c\'è un terremoto, l\'autista deve fermarsi in un posto sicuro, lontano da ponti, sottopassi e alberi alti. Non distrarlo mai mentre guida.',
          top: 35.0, left: 59.0, size: 12 },
        { id: 'inciampo', name: 'Scalini',
          explain: 'In evacuazione del bus si scende uno alla volta, mai correndo: lo scalino è alto e si cade facile. Le maestre in fondo controllano.',
          top: 62.0, left: 42.5, size: 10 },
        { id: 'attraversamento', name: 'Attraversare la strada',
          explain: 'Dopo essere sceso dal bus, aspetta che riparta prima di attraversare: così vedi bene la strada e chi guida vede te.',
          top: 72.0, left: 70.75, size: 16 }
      ]}]
    }
  ];

  function shuffle(arr){
    for (let i = arr.length - 1; i > 0; i--){
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function showSelectionScreen(){
    if (!selectionScreen) return;
    partita++;
    gameScreen.classList.add('hide');
    winScreen.classList.add('hide');
    selectionScreen.classList.remove('hide');
    scenarioButtonsContainer.innerHTML = '';
    // Mostra gli scenari in ordine random a ogni ritorno
    const sorted = shuffle([...scenarios]);
    sorted.forEach(scenario => {
      const button = document.createElement('button');
      button.classList.add('scenario-btn');
      button.innerText = scenario.name;
      button.dataset.id = scenario.id;
      button.addEventListener('click', () => startGame(scenario.id));
      scenarioButtonsContainer.appendChild(button);
    });
  }

  function startGame(scenarioId){
    currentScenario = scenarios.find(s => s.id === scenarioId);
    if (!currentScenario) return;
    const variations = currentScenario.variations;
    currentVariation = variations[Math.floor(Math.random() * variations.length)];
    selectionScreen.classList.add('hide');
    gameScreen.classList.remove('hide');
    winScreen.classList.add('hide');
    initializeGame();
  }

  function initializeGame(){
    foundCount = 0;
    finito = false;
    partita++;
    sceneImage.src = currentVariation.image;
    scenarioTitle.innerText = `Caccia al Rischio: ${currentScenario.name}`;
    if (scenarioIntro) scenarioIntro.textContent = currentScenario.intro || '';
    risksList.innerHTML = '';
    if (explainBox) explainBox.classList.add('hide');
    sceneContainer.querySelectorAll('.hotspot').forEach(el => el.remove());
    totalRisksSpan.textContent = currentVariation.risks.length;
    currentVariation.risks.forEach(risk => {
      const listItem = document.createElement('li');
      listItem.id = `li-${risk.id}`;
      listItem.textContent = risk.name;
      risksList.appendChild(listItem);
      const hotspot = document.createElement('button');
      hotspot.type = 'button';
      hotspot.classList.add('hotspot');
      hotspot.id = `hotspot-${risk.id}`;
      hotspot.setAttribute('aria-label', `Pericolo: ${risk.name}`);
      hotspot.style.top = `${risk.top}%`;
      hotspot.style.left = `${risk.left}%`;
      hotspot.style.width = `${risk.size}%`;
      hotspot.style.height = `${risk.size}%`;
      hotspot.addEventListener('click', () => foundRisk(risk));
      sceneContainer.appendChild(hotspot);
    });
  }

  // Doppio tocco: un pericolo già trovato non conta di nuovo e, trovato
  // l'ultimo, la vittoria (e il salvataggio del risultato) parte una volta sola.
  let finito = false;
  let partita = 0;

  function foundRisk(risk){
    const listItem = document.getElementById(`li-${risk.id}`);
    const hotspot = document.getElementById(`hotspot-${risk.id}`);
    if (finito || !listItem || listItem.classList.contains('found')) return;
    {
      listItem.classList.add('found');
      hotspot.classList.add('found');
      foundCount++;
      if (window.AudioSintetico) window.AudioSintetico.dingPositivo();

      // Mostra spiegazione PC del rischio
      if (explainBox && risk.explain) {
        explainTitle.textContent = `${risk.name} — perché conta per la PC`;
        explainBody.textContent = risk.explain;
        explainBox.classList.remove('hide');
      }
    }
    if (foundCount === currentVariation.risks.length) {
      finito = true;
      const questa = partita;
      setTimeout(() => {
        if (questa !== partita) return;
        winScreen.classList.remove('hide');
        if (window.GiochiUtil) {
          window.GiochiUtil.salvaEMostraAttestato(
            'caccia-al-rischio',
            currentVariation.risks.length,
            currentVariation.risks.length,
            '#win-screen .win-box'
          );
        }
      }, 1500);
    }
  }

  if (restartButton) {
    restartButton.addEventListener('click', () => {
      winScreen.classList.add('hide');
      // estrai una variation diversa (se ce ne sono >1)
      const variations = currentScenario.variations;
      if (variations.length > 1) {
        let newVar;
        do { newVar = variations[Math.floor(Math.random() * variations.length)]; }
        while (newVar === currentVariation && variations.length > 1);
        currentVariation = newVar;
      }
      initializeGame();
    });
  }

  if (backToSelectionButton) {
    backToSelectionButton.addEventListener('click', (e) => {
      e.preventDefault();
      showSelectionScreen();
    });
  }

  if (selectionScreen) showSelectionScreen();
});
