  (function(){
    'use strict';

    // Tipi cella: . corridoio  # muro  S partenza  E uscita (punto raccolta)
    //             A ascensore  F fuoco  X scala  M fumo (generato)
    //             U/D/L/R frecce direzionali (uscita vincolata)
    // Mappe verificate via BFS in scripts/verifica-labirinti.py.
    // Negli scenari con `fumo:true`, ogni `passiFumo` mosse il fuoco propaga fumo
    // su una cella corridoio adiacente.
    var SCENARI = [
      {
        titolo: 'Scenario 1 — Aula al primo piano',
        desc: 'Suona la campanella di evacuazione. Esci dall\'aula evitando l\'ascensore e gli ostacoli. Cerca le scale e scendi fino al punto di raccolta in cortile.',
        righe: [
          '#########',
          '#S......#',
          '#.#####.#',
          '#.#...#.#',
          '#.###.#X#',
          '#A#...#.#',
          '###.#.#.#',
          '#.#.B.#.#',
          '#.....#E#',
          '#########'
        ],
        max: 16
      },
      {
        titolo: 'Scenario 2 — Fuoco e ostacoli nel corridoio',
        desc: 'Sei al piano terra. Nei corridoi ci sono zaini caduti, fuoco e l\'ascensore è bloccato. Cerca le scale e raggiungi l\'uscita più in basso.',
        righe: [
          '##########',
          '#S.B.....#',
          '#.######.#',
          '#.#......#',
          '#.#.####.#',
          '#...AF.#.#',
          '#.#.####.#',
          '#........#',
          '#.######X#',
          '#......BE#',
          '##########'
        ],
        max: 18
      },
      {
        titolo: 'Scenario 3 — Evacuazione completa',
        desc: 'Allarme generale dall\'aula al cortile. La via diretta è bloccata da fuoco e ostacoli: trova una via libera e cammina con calma. Leggi la mappa prima di muoverti.',
        righe: [
          '###########',
          '#S.B......#',
          '#.#######.#',
          '#........A#',
          '#.#######.#',
          '#....X....#',
          '#.#######.#',
          '#...B.....#',
          '#.#######.#',
          '#...B.....#',
          '#.###F###.#',
          '#.#######.#',
          '#........E#',
          '###########'
        ],
        max: 22
      },
      {
        titolo: 'Scenario 4 — Fumo che si propaga',
        desc: 'L\'allarme suona e c\'è un piccolo incendio. Da ora in avanti il fumo si sposta da solo dopo qualche tua mossa: cammina senza correre, evita ascensore e ostacoli, e usa le scale.',
        fumo: true,
        passiFumo: 4,
        righe: [
          '##########',
          '#S.B...A.#',
          '#.######.#',
          '#.....B..#',
          '###.######',
          '#X....F.##',
          '#.######.#',
          '#..B.....#',
          '#.......E#',
          '##########'
        ],
        max: 22
      },
      {
        titolo: 'Scenario 5 — Doppio incendio e fumo che avanza',
        desc: 'Due incendi in due punti diversi: il fumo cresce in fretta. Trova la strada alternativa, evita gli ostacoli e segui la freccia verde fino al punto di raccolta.',
        fumo: true,
        passiFumo: 4,
        righe: [
          '##########',
          '#S.B.....#',
          '#.######.#',
          '#.....F#.#',
          '#.####.#.#',
          '#.#X.#.#.#',
          '#.#.######',
          '#.#.B.F..#',
          '#.######.#',
          '#......RE#',
          '##########'
        ],
        max: 18
      },
      {
        titolo: 'Scenario 6 — Evacuazione completa con fumo',
        desc: 'Allarme generale: dall\'aula fino al cortile. Due incendi fanno avanzare il fumo. L\'ascensore non si usa: segui una via libera e le frecce verdi.',
        fumo: true,
        passiFumo: 7,
        righe: [
          '############',
          '#S.B.......#',
          '#.##########',
          '#.#....A...#',
          '#.#.######.#',
          '#.#.#X..B#.#',
          '#.#.######D#',
          '#.#.B...F..#',
          '#.####.#####',
          '#..........#',
          '#.########.#',
          '#.#...F..#.#',
          '#.#.######.#',
          '#...#......#',
          '#####.######',
          '#.........E#',
          '############'
        ],
        max: 42
      },
      {
        titolo: 'Scenario 7 — Dalla palestra al cortile',
        desc: 'Sei in palestra, al piano terra, quando suona l\'allarme. Molte strade si incrociano: alcune finiscono contro un ostacolo o contro il fuoco. Guarda la mappa piccola prima di partire.',
        righe: [
          '###########',
          '#S..#.....#',
          '###.#.#.#.#',
          '#...#.#...#',
          '#.#B#.###.#',
          '#...#.B...#',
          '#A#.#.###.#',
          '#.#....F#.#',
          '#.#####.#.#',
          '#E........#',
          '###########'
        ],
        max: 44
      },
      {
        titolo: 'Scenario 8 — Dalla biblioteca alle scale',
        desc: 'La biblioteca è al primo piano. L\'ascensore è vicino, ma non si usa: cerca le scale, scendi e segui la freccia verde.',
        righe: [
          '###########',
          '#S..#...#.#',
          '###.#.#.#.#',
          '#...#.#.#.#',
          '#.###.#.#.#',
          '#.....#...#',
          '#####A###X#',
          '#........L#',
          '#.###.###B#',
          '#...#.B...#',
          '#.#.###.#.#',
          '#.......#E#',
          '###########'
        ],
        max: 54
      },
      {
        titolo: 'Scenario 9 — La mensa affollata',
        desc: 'Al piano terra ci sono due incendi e tanti corridoi. Scegli una strada libera e segui le frecce verdi.',
        righe: [
          '#############',
          '#S.....F....#',
          '#.#.#.###.#.#',
          '#...#.....#.#',
          '#######A###.#',
          '#.......#...#',
          '#.###.###.###',
          '#R..#...#...#',
          '#.#.###.#B#.#',
          '#F#...#.#.#.#',
          '#.#B#.#.#.#.#',
          '#E....#.....#',
          '#############'
        ],
        max: 62
      },
      {
        titolo: 'Scenario 10 — Due scale, una scelta',
        desc: 'Dal primo piano scendono due scale. In fondo a una c\'è un ostacolo: guarda bene la mappa prima di scegliere.',
        righe: [
          '#############',
          '#S....#.....#',
          '#####.#.#B#.#',
          '#...#...#...#',
          '#.#.#######.#',
          '#D..........#',
          '#X###X###A###',
          '#...#B#.....#',
          '#.#F#.#.###.#',
          '#...#...#...#',
          '#.###.###.###',
          '#...#.#...#.#',
          '###.#.#.###.#',
          '#.....#....E#',
          '#############'
        ],
        max: 70
      },
      {
        titolo: 'Scenario 11 — Fumo al primo piano',
        desc: 'Il fuoco è al piano di sopra e il fumo si allarga mentre ti muovi. Raggiungi le scale senza correre e scendi al punto di raccolta.',
        fumo: true,
        passiFumo: 6,
        righe: [
          '#############',
          '#S..........#',
          '#.#.#######.#',
          '#...#.....#.#',
          '#####.#.#.#.#',
          '#.....#.#.B.#',
          '#.###.#.#.#.#',
          '#......F....#',
          '#X#########A#',
          '#.....B....D#',
          '#.###.###.#.#',
          '#...#...#.#.#',
          '#.#####.#.#.#',
          '#.........#E#',
          '#############'
        ],
        max: 62
      },
      {
        titolo: 'Scenario 12 — Tutta la scuola',
        desc: 'Due piani, due incendi, fumo che avanza e tante strade. Niente ascensore, usa le scale e segui le frecce verdi fino al cortile.',
        fumo: true,
        passiFumo: 7,
        righe: [
          '#############',
          '#S..........#',
          '#.#.#######.#',
          '#...#...#...#',
          '#####.#.###.#',
          '#.F...#.#...#',
          '#.###.#.#.#.#',
          '#.....#.....#',
          '#X#X#######A#',
          '#...#..R....#',
          '###.###.###.#',
          '#.....#.#.B.#',
          '#.###.#.#F#.#',
          '#...#B#...#.#',
          '#B#.#.#.###.#',
          '#.......#..E#',
          '#############'
        ],
        max: 68
      },
      {
        titolo: 'Scenario 13 — Ala nuova e due scale',
        desc: 'Piano superiore e piano terra: individua le scale libere, indica la via ai compagni in zona sicura e raggiungi il cortile.',
        fumo: true,
        passiFumo: 7,
        piani: [10],
        righe: [
          '###############',
          '#S#.....#...#.#',
          '#N#N###.#.#.#.#',
          '#.#...#...#...#',
          '#.###.#######.#',
          '#.....#.....#.#',
          '#######B#.#F#.#',
          '#.#...#.#.....#',
          '#.#.#.#.###.#H#',
          '#..B#.........#',
          '#####X##X######',
          '#.............#',
          '#.###########.#',
          '#.........#A#.#',
          '#.###.#.#.#.#.#',
          '#...#...#...#F#',
          '###.###.##.##.#',
          '#.#N..#....B..#',
          '#.###.#########',
          '#.A..........E#',
          '###############'
        ],
        max: 93
      },
      {
        titolo: 'Scenario 14 — Laboratori e corridoi alternativi',
        desc: 'Dai laboratori al piano terra: scegli tra i percorsi liberi, evita gli ostacoli e avvisa il personale per chi ha bisogno di assistenza.',
        fumo: true,
        passiFumo: 6,
        piani: [10],
        righe: [
          '#################',
          '#S#N....#.......#',
          '#N#.###.##.##.#.#',
          '#.#...#.#.....#.#',
          '#.###.#.#.#####.#',
          '#.....#...#...#.#',
          '###########.#.#.#',
          '#.B...F.....#.#H#',
          '#.#.###.###.#.#.#',
          '#.#.........#...#',
          '#####X###X#######',
          '#.F...........#.#',
          '###...###.###.#.#',
          '#.#.#.#...#A#.#.#',
          '#...###.###.#.#.#',
          '#.#...#.#.#..N#.#',
          '#.###.#A#.#.###.#',
          '#...#...#.#.#...#',
          '#.#.#####.#.#.#.#',
          '#B#...B.......#E#',
          '#################'
        ],
        max: 106
      },
      {
        titolo: 'Scenario 15 — Il corridoio interrotto',
        desc: 'Due piani con fumo in evoluzione e vie alternative. Segui le indicazioni, rassicura chi è accanto a te soltanto se la via è sicura.',
        fumo: true,
        passiFumo: 6,
        piani: [12],
        righe: [
          '#################',
          '#S#..........N..#',
          '#N#######.#.###.#',
          '#...........#B..#',
          '#########.#.#.#.#',
          '#...#..H#.....#.#',
          '#.###.#.#######.#',
          '#.....#.....#...#',
          '#.#######.###.###',
          '#.......#...#...#',
          '#######.###.###.#',
          '#.........#.....#',
          '#X#######X#######',
          '#.#..B....#...#.#',
          '#.###.###.#.#.#.#',
          '#.....#...#.#...#',
          '####.##.###.###.#',
          '#....N....#...#.#',
          '#.#.#.###.#.#.###',
          '#.#A#.....#F#...#',
          '#.###.#######.#.#',
          '#A..#.......#.#.#',
          '#.#F#######.###.#',
          '#.#..B.........E#',
          '#################'
        ],
        max: 122
      },
      {
        titolo: 'Scenario 16 — Tre piani, più vie di fuga',
        desc: 'Tre piani schematizzati e due collegamenti per passaggio. Scegli le scale libere, evita l’ascensore e mantieni il gruppo sulla via percorribile.',
        fumo: true,
        passiFumo: 6,
        piani: [12, 24],
        righe: [
          '#################',
          '#S#.....#.N.....#',
          '#N#.###.#.#####.#',
          '#...#.#...#.....#',
          '#####.#.#.#.#####',
          '#.....#.#.#.....#',
          '#.#.###.#######.#',
          '#.......#.......#',
          '#B#######.#.###.#',
          '#...#.....#...#.#',
          '###.#.#####.###.#',
          '#.B...#.........#',
          '#######X#####X###',
          '#F...B..........#',
          '###########.###.#',
          '#...#......H#.#.#',
          '#.###.#.###.#.#.#',
          '#B...A#...#...#.#',
          '#########.#####.#',
          '#...........B.#.#',
          '#.####.####.#.#.#',
          '#.......F...#...#',
          '#.###############',
          '#.............A.#',
          '#######X###X#####',
          '#.#...#.N.......#',
          '#.###.#.#####.###',
          '#...#.......#...#',
          '###.###########.#',
          '#.#.F.....#...#.#',
          '#.#.##.##.#.#.#.#',
          '#...#...#...#...#',
          '#.###.#.###.###.#',
          '#.#...#.......#.#',
          '#.#.#########.#.#',
          '#...........#..E#',
          '#################'
        ],
        max: 128
      },
      {
        titolo: 'Scenario 17 — Evacuazione con squadra e assistenza',
        desc: 'Tre piani e più incendi: individua le vie alternative. Chi necessita di assistenza resta con il personale incaricato: avvisa, non improvvisare manovre.',
        fumo: true,
        passiFumo: 5,
        piani: [14, 28],
        righe: [
          '#################',
          '#S#.....#.....#.#',
          '#N#.#.#.###.#.#.#',
          '#.#.#.#..N..#.#.#',
          '#.#.#.#######.A.#',
          '#...#.#.....#.#.#',
          '#.###.###.#.#.#.#',
          '#..F..#..F#.#.#.#',
          '#######.###.#.#B#',
          '#.......#...#.#.#',
          '#.#####.##.##.#.#',
          '#...#...#...#.#.#',
          '###.#.###.#.#.#.#',
          '#...#.....#.....#',
          '#X#############X#',
          '#.#B..H.....#...#',
          '#.###.###.#.###.#',
          '#...#.#.#B#.....#',
          '###.#.#.#.#####.#',
          '#.#.#.#.#.F.#...#',
          '#.#...#.###.###.#',
          '#.#.......#...#.#',
          '#B#.#########.#.#',
          '#.#.........#.#.#',
          '#.###.#.###.#.###',
          '#.....#.#...#...#',
          '#.#####.#.#####.#',
          '#.......#.......#',
          '#X###########X###',
          '#...#B..........#',
          '#.#.###########.#',
          '#.#.............#',
          '#.#############.#',
          '#.#.............#',
          '#.#.#############',
          '#...#...#.......#',
          '#.#.#.#.#.#.###.#',
          '#..N#.#...#.#.#.#',
          '###.###.###.#.#.#',
          '#.#...#..A#.#...#',
          '#.###.#####...###',
          '#...........#..E#',
          '#################'
        ],
        max: 138
      },
      {
        titolo: 'Scenario 18 — Grande scuola, percorso esperto',
        desc: 'Tre piani con corridoi lunghi, ostacoli e fumo dinamico: mantieni la calma, scegli solo vie percorribili e raggiungi il punto di raccolta con il gruppo.',
        fumo: true,
        passiFumo: 4,
        piani: [14, 28],
        righe: [
          '#################',
          '#S..#.....#...#.#',
          '#N#.#.###.#.#.#.#',
          '#..A#.#.#.#.#...#',
          '#.###.#.#.#.###.#',
          '#.....#.#N..#.#.#',
          '#######.#####.#.#',
          '#.....#.......#.#',
          '#.#A###.#####.#.#',
          '#.#.#.....B.#...#',
          '#.#.#.#####.#####',
          '#.#.#..H..#.....#',
          '#.#.#####.###.#.#',
          '#.#.............#',
          '#####X#####X#####',
          '#.............#.#',
          '##.##.#####.#.#.#',
          '#.B.#.......#.#.#',
          '#.###########.#.#',
          '#.#........B..#.#',
          '#.#.#######.#.#.#',
          '#..B..#...#.#...#',
          '#######.#.#.###.#',
          '#B......#...#...#',
          '#.#####.#####.###',
          '#.....#.#.....#.#',
          '#.###.###.#####.#',
          '#...#.F.........#',
          '#######X###X#####',
          '#.#..F........#.#',
          '#.##.##.#####.#.#',
          '#.....#.#...#...#',
          '#####.#.#.#.###.#',
          '#...#.#.N.#.#...#',
          '#.#.#.#.###.#.###',
          '#.#.#.....#.#...#',
          '#.#.#.###.#.#####',
          '#...#.#...#.....#',
          '#.###F#########.#',
          '#...#...#.....#.#',
          '#.#.###.#.###.#.#',
          '#.#.......#....E#',
          '#################'
        ],
        max: 152
      }
    ];

    var RUOLI = {
      maestro: { nome: 'Maestro', adulto: true, guida: 'Prendi il registro, segui il piano scolastico e guida il gruppo con calma. Al punto di raccolta fai l’appello e segnala subito chi manca. Non rientrare.' },
      maestra: { nome: 'Maestra', adulto: true, guida: 'Prendi il registro, segui il piano scolastico e guida il gruppo con calma. Al punto di raccolta fai l’appello e segnala subito chi manca. Non rientrare.' },
      alunno: { nome: 'Alunno', adulto: false, guida: 'Segui l’insegnante e rassicura chi è vicino sulla via libera. Se qualcuno ha bisogno di assistenza, avvisa un adulto; non esporti. Al punto di raccolta rispondi all’appello e di’ se manca un compagno.' },
      alunna: { nome: 'Alunna', adulto: false, guida: 'Segui l’insegnante e rassicura chi è vicino sulla via libera. Se qualcuno ha bisogno di assistenza, avvisa un adulto; non esporti. Al punto di raccolta rispondi all’appello e di’ se manca un compagno.' }
    };
    var PALETTE_RUOLI = {
      maestro:['#0b6380','#b97b52','#302824',true,1], maestra:['#7047a1','#e2b48a','#4a3326',true,2],
      alunno:['#f2b61f','#e8b48c','#4a2c1a',false,0], alunna:['#14775d','#bd855a','#302824',false,3]
    };
    function iconaRuolo(ruolo) {
      var p=PALETTE_RUOLI[ruolo]||PALETTE_RUOLI.alunno, adulto=p[3], testa=adulto?8.2:9.6, y=adulto?13:15;
      return '<svg class="avatar-ruolo" viewBox="0 0 42 48" aria-hidden="true" focusable="false">'
        +'<path d="M7 43V32Q7 24 21 24T35 32V43Z" fill="'+p[0]+'" stroke="#203142" stroke-width="1.8"/>'
        +(p[4]>=2?'<path d="M13 8Q6 10 8 25H34Q36 10 29 8Z" fill="'+p[2]+'"/>':'')
        +'<circle cx="21" cy="'+y+'" r="'+testa+'" fill="'+p[1]+'" stroke="#70482d" stroke-width="1"/>'
        +'<path d="M11 '+(y-2)+' Q10 2 21 3Q33 4 31 '+(y+1)+'L25 '+(y-5)+'L15 '+(y-4)+'Z" fill="'+p[2]+'"/>'
        +'<circle cx="17.5" cy="'+y+'" r="1.05" fill="#26313d"/><circle cx="24.5" cy="'+y+'" r="1.05" fill="#26313d"/>'
        +'<path d="M18 '+(y+4)+'Q21 '+(y+6)+' 24 '+(y+4)+'" fill="none" stroke="#674338" stroke-width="1.1"/>'
        +(adulto?'<path d="M16 26L21 33 26 26" stroke="#fff" stroke-width="1.4" fill="none"/><rect x="18" y="33" width="6" height="7" rx="1" fill="#fff" stroke="#203142"/>':'')
        +'</svg>';
    }
    document.querySelectorAll('[data-ruolo-icona]').forEach(function(e){e.innerHTML=iconaRuolo(e.getAttribute('data-ruolo-icona'));});
    var personaggio = 'alunno', aiutati = {}, aiuti = 0, scorta = 0, attesaProtetta = false;
    var preferenzaRuolo = 'labirinto-personaggio-v1';
    try { var salvato = localStorage.getItem(preferenzaRuolo); if (Object.prototype.hasOwnProperty.call(RUOLI,salvato)) personaggio = salvato; } catch (e) {}
    function scegliRuolo(ruolo) {
      if (!Object.prototype.hasOwnProperty.call(RUOLI,ruolo)) return;
      personaggio = ruolo;
      document.querySelectorAll('input[name="personaggio"]').forEach(function(e){e.checked=e.value===ruolo;});
      document.getElementById('ruolo-guida').textContent=RUOLI[ruolo].guida;
      try { localStorage.setItem(preferenzaRuolo,ruolo); } catch (e) {}
    }
    document.querySelectorAll('input[name="personaggio"]').forEach(function(e){e.addEventListener('change',function(){scegliRuolo(e.value);});});
    scegliRuolo(personaggio);

    // Stato corrente
    var scenarioIdx = 0;
    var mappa = null;       // array 2d di caratteri
    var playerR = 0, playerC = 0;
    var mosse = 0;
    var erroriScenario = 0;
    var erroriTotali = 0;
    var scenariOk = 0;
    var traccia = [];       // celle visitate (per non tornare indietro visivamente)
    var bloccato = false;
    var passiDaFumo = 0;    // contatore mosse per propagazione fumo
    var spreadFuoco = null; // map "r,c" -> volte che il fuoco ha propagato (cap)
    var MAX_SPREAD_PER_F = 2;
    var budgetBonus = 0;    // mosse extra concesse per ogni cella di fumo
                            // apparsa: il fumo costringe a deviazioni e non
                            // sarebbe giusto far perdere il budget per un
                            // evento casuale fuori dal controllo del giocatore.
    var BONUS_PER_FUMO = 3;
    // Arrivati al punto di raccolta i comandi restano fermi (`bloccato`): allo scenario
    // dopo si passa solo con «Continua», quando chi gioca ha finito di leggere.
    var arrivoAlle = 0;

    var intro = document.getElementById('intro');
    var game = document.getElementById('game');
    var end = document.getElementById('end');
    var titoloEl = document.getElementById('scenario-titolo');
    var descEl = document.getElementById('scenario-desc');
    var mappaEl = document.getElementById('mappa');
    var numEl = document.getElementById('scenario-num');
    var mosseEl = document.getElementById('mosse');
    var erroriEl = document.getElementById('errori');
    var budgetEl = document.getElementById('budget-rest');
    var budgetPill = document.getElementById('budget-pill');
    var fbEl = document.getElementById('feedback');
    var endScen = document.getElementById('end-scenari');
    var endErr = document.getElementById('end-errori');

    // Scelta dello scenario: un pulsante per ciascuno, con la sua piccola pianta.
    var sceltaEl = document.getElementById('scelta-scenari'), filtriEl = document.getElementById('difficolta-scenari');
    var gruppi = [
      { nome: 'Base', da: 0, a: 2 }, { nome: 'Intermedio', da: 3, a: 7 },
      { nome: 'Avanzato', da: 8, a: 14 }, { nome: 'Esperto', da: 15, a: 17 }
    ];
    function filtraDifficolta(i) {
      gruppi.forEach(function(g,k){g.contenitore.hidden=i!==-1&&i!==k;});
      Array.prototype.forEach.call(filtriEl.children,function(b,k){b.setAttribute('aria-pressed',String(k===i+1));});
    }
    function creaFiltro(nome,i){
      var b=document.createElement('button');b.type='button';b.textContent=nome;b.addEventListener('click',function(){filtraDifficolta(i);});filtriEl.appendChild(b);
    }
    creaFiltro('Tutti',-1);
    gruppi.forEach(function(g,i){
      var sezione=document.createElement('section'),tit=document.createElement('h3'),griglia=document.createElement('div');
      sezione.className='scelta-gruppo';tit.textContent=g.nome;griglia.className='scelta-griglia';
      sezione.appendChild(tit);sezione.appendChild(griglia);sceltaEl.appendChild(sezione);g.contenitore=sezione;g.griglia=griglia;
      creaFiltro(g.nome,i);
    });
    filtraDifficolta(-1);
    SCENARI.forEach(function(s, i){
      var b = document.createElement('button'), pianta = document.createElement('canvas'), nome = document.createElement('span');
      b.type = 'button'; b.className = 'scelta-btn';
      pianta.width = s.righe[0].length * 6; pianta.height = s.righe.length * 6; pianta.setAttribute('aria-hidden', 'true');
      var g = pianta.getContext('2d'), colori = { '#': '#3a86a1', S: '#003F85', E: '#0a8f4f', A: '#6b7780', F: '#d3202a', B: '#c8683f', X: '#f6c90e', N: '#e8a84c', H: '#7047a1' };
      s.righe.forEach(function(riga, r){ riga.split('').forEach(function(ch, c){ g.fillStyle = colori[ch] || '#f4efe4'; g.fillRect(c * 6, r * 6, 6, 6); }); });
      nome.textContent = s.titolo.replace('Scenario ', '').replace(' — ', '. ');
      b.appendChild(pianta); b.appendChild(nome);
      b.addEventListener('click', function(){ inizia(i); });
      gruppi.find(function(g){return i>=g.da&&i<=g.a;}).griglia.appendChild(b);
    });
    document.getElementById('btn-start').addEventListener('click', function(){ inizia(0); });

    function inizia(da){
      if (window.AudioSintetico) window.AudioSintetico.init();
      game.setAttribute('data-personaggio',personaggio);
      document.getElementById('ruolo-nome').textContent=RUOLI[personaggio].nome;
      scenarioIdx = da; erroriTotali = 0; scenariOk = 0;
      intro.classList.add('hide'); game.classList.remove('hide');
      caricaScenario();
      inCima(); setTimeout(inCima, 60); if (!in3d) setTimeout(inCima, 450); // di nuovo quando l'intestazione della pagina si è chiusa
    }
    function inCima(){
      if (!in3d) { if (!bloccato && misuraFinestra()) segui(mappaEl.querySelector('.cell.player')); return; }
      var barra = document.getElementById('gioco-barra'), margine = (barra ? barra.offsetHeight : 0) + 8;
      var y = Math.max(0, game.getBoundingClientRect().top + (window.pageYOffset || 0) - margine);
      try { window.scrollTo({ top: y, behavior: 'instant' }); } catch (e) { window.scrollTo(0, y); }
    }

    document.getElementById('btn-reset').addEventListener('click', function(){
      if (bloccato) return;
      caricaScenario();
      if (in3d) inCima();
    });
    document.getElementById('btn-rigioca').addEventListener('click', function(){
      end.classList.add('hide'); intro.classList.remove('hide');
      scenarioIdx = 0; erroriTotali = 0; scenariOk = 0;
    });

    var btnContinua = document.createElement('button');
    btnContinua.type = 'button'; btnContinua.id = 'btn-continua'; btnContinua.className = 'btn btn-primary btn-continua';
    btnContinua.textContent = 'Continua';
    // Chi tiene premuto Invio sulla freccia, o tocca due volte, non salta il messaggio.
    btnContinua.addEventListener('keydown', function(e){ if (e.repeat) e.preventDefault(); });
    btnContinua.addEventListener('click', function(){
      if (!bloccato || Date.now() - arrivoAlle < 400) return;
      scenarioIdx++;
      if (scenarioIdx >= SCENARI.length) { fineGioco(); return; }
      caricaScenario();
      if (in3d) inCima();
      fuoco(titoloEl);
    });
    function mostraContinua(){
      if (bloccato && btnContinua.scrollIntoView) btnContinua.scrollIntoView({ block: in3d ? 'nearest' : 'center' });
    }
    function fuoco(el){ try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); } }
    function fermaComandi(si){
      document.querySelectorAll('.comandi button').forEach(function(b){ b.disabled = si; });
    }

    function caricaScenario(){
      var s = SCENARI[scenarioIdx];
      titoloEl.textContent = s.titolo;
      descEl.textContent = s.desc;
      numEl.textContent = (scenarioIdx + 1);
      mosse = 0; erroriScenario = 0; traccia = []; bloccato = false; attesaProtetta = false; document.body.classList.remove('lab-senza-via');
      aiutati = {}; aiuti = 0; scorta = 0;
      document.getElementById('aiuti-num').textContent='0';
      document.getElementById('aiuti-pill').hidden=!s.righe.some(function(r){return /[NH]/.test(r);});
      document.getElementById('piano-pill').hidden=!s.piani;
      fermaComandi(false); document.getElementById('btn-reset').disabled = false;
      passiDaFumo = 0; spreadFuoco = {}; budgetBonus = 0;
      mosseEl.textContent = '0'; erroriEl.textContent = '0';
      fbEl.className = 'alert-msg hide'; fbEl.textContent = '';
      // converte righe in matrice mutabile
      mappa = s.righe.map(function(r){ return r.split(''); });
      // trova start
      for (var r = 0; r < mappa.length; r++){
        for (var c = 0; c < mappa[r].length; c++){
          if (mappa[r][c] === 'S') { playerR = r; playerC = c; }
        }
      }
      aggiornaBudget();
      partita++;
      game.classList.remove('lab-partito');
      disegna(); annunciaPasso(); verificaUscitaProtetta();
    }

    function aggiornaBudget(){
      var max = SCENARI[scenarioIdx].max + budgetBonus;
      var rest = max - mosse;
      budgetEl.textContent = rest;
      if (rest < 0) {
        budgetPill.classList.add('over');
      } else {
        budgetPill.classList.remove('over');
      }
    }

    // Vista 3D (vista3d.js): parte solo dove WebGL e i moduli ES ci sono; altrimenti,
    // o su un computer lento, resta la mappa semplice. La griglia è sempre nella pagina,
    // anche sotto il 3D, per i lettori di schermo.
    var partita = 0, lab3d = null, in3d = false;
    var telaEl = document.getElementById('tela-lab'), scenaEl = document.getElementById('scena-lab'), btnVista = document.getElementById('btn-vista');
    function manda3d(){ if (in3d && mappa) lab3d.sync({ id: partita, mappa: mappa, r: playerR, c: playerC, traccia: traccia, personaggio: personaggio, aiutati: aiutati, scorta: scorta }); }
    function usa3d(si){
      in3d = !!(si && lab3d);
      telaEl.hidden = !in3d; scenaEl.hidden = !in3d;
      game.classList.toggle('lab-in-3d', in3d);
      if (game.parentNode.classList) game.parentNode.classList.toggle('lab-largo', in3d);
      btnVista.hidden = !lab3d;
      btnVista.textContent = in3d ? 'Mappa semplice' : 'Vista 3D';
      if (mappa && !game.classList.contains('hide')) disegna();
    }
    function avvia3d(){
      if (lab3d) return;
      telaEl.hidden = false; scenaEl.hidden = false; game.classList.add('lab-in-3d');
      try { lab3d = window.Lab3DCrea(telaEl); } catch (e) { lab3d = null; }
      if (lab3d) lab3d.troppoLento = function(){ usa3d(false); btnVista.hidden = true; lab3d = null; };
      usa3d(true);
    }
    document.addEventListener('lab3d-pronto', function(){ if (!game.classList.contains('hide') || !mappa) avvia3d(); });
    btnVista.addEventListener('click', function(){ usa3d(!in3d); if (in3d) inCima(); });

    function disegna(){
      manda3d();
      var cols = mappa[0].length;
      mappaEl.style.setProperty('--mappa-cols', cols);
      mappaEl.style.setProperty('--mappa-rows', mappa.length);
      mappaEl.innerHTML = '';
      var playerCell = null;
      for (var r = 0; r < mappa.length; r++){
        for (var c = 0; c < mappa[r].length; c++){
          var ch = mappa[r][c], segnalata = aiutati[r+','+c] && (ch==='N'||ch==='H');
          var nome = segnalata ? 'persona già segnalata' : NOMI[ch];
          var cell = document.createElement('div');
          cell.className = 'cell ' + classeDa(ch);
          cell.innerHTML = simboloDa(ch);
          if (segnalata) { cell.classList.add('npc-aiutato'); cell.innerHTML=ico('check-circle-fill'); }
          if (r === playerR && c === playerC){
            cell.classList.add('player');
            cell.innerHTML=iconaRuolo(personaggio);
            nome = 'posizione attuale: '+RUOLI[personaggio].nome;
            playerCell = cell;
          }
          // Muri e corridoi non si leggono uno per uno: la posizione e le vie libere le dice l'annuncio a ogni passo.
          if (nome) { cell.setAttribute('role', 'img'); cell.setAttribute('aria-label', 'Riga '+r+', colonna '+c+': '+nome); }
          else cell.setAttribute('aria-hidden', 'true');
          if (traccia.some(function(t){ return t[0] === r && t[1] === c; }) && !(r === playerR && c === playerC)){
            cell.classList.add('traccia');
          }
          mappaEl.appendChild(cell);
        }
      }
      aggiornaPiano(); aggiornaAiuto();
      // Mantieni il giocatore visibile: su mobile la mappa lunga (S6: 17 righe)
      // puo uscire dal viewport e la barra comandi sticky copre il fondo, quindi
      // su schermi <=768px scorriamo per centrare il giocatore. Su desktop
      // 'nearest' evita scroll inutili quando tutto e gia visibile.
      if (misuraFinestra()) segui(playerCell);
      else if (!in3d && mappa[playerR][playerC] !== 'E' && playerCell && playerCell.scrollIntoView){
        var mobile = window.innerWidth <= 768;
        try {
          playerCell.scrollIntoView({
            block: mobile ? 'center' : 'nearest',
            inline: 'nearest',
            behavior: 'smooth'
          });
        } catch (e) {
          playerCell.scrollIntoView(false);
        }
      }
    }

    // Mappa in piano più alta dello schermo: scorre dentro la sua finestra e la pagina resta ferma.
    var wrapMappa = document.getElementById('mappa-lab-wrap'), comandiEl = game.querySelector('.comandi'), btnMappa = document.getElementById('btn-mappa'), tuttaMappa = false, ancora = null;
    function spazi(){
      var barra = document.querySelector('.bottom-nav'), testa = document.getElementById('gioco-barra'), sotto = 0, sopra = 0, q;
      if (barra && getComputedStyle(barra).display !== 'none') { q = barra.querySelector('ul') || barra; sotto = Math.max(0, window.innerHeight - q.getBoundingClientRect().top); if (sotto > 120) sotto = 64; }
      if (testa) sopra = testa.getBoundingClientRect().height;
      return { sopra: sopra + 8, sotto: sotto + 8 };
    }
    function misuraFinestra(){
      var s = spazi(), alta = mappaEl.offsetHeight, corta = window.innerHeight < 521 && window.innerWidth > window.innerHeight;
      var posto = Math.max(150, window.innerHeight - s.sopra - s.sotto - (corta ? 64 : (comandiEl.offsetHeight || 130) + 16) - 12), intero = posto;
      // Se c'è posto restano in vista anche consegna e contatori; altrimenti la pagina si ferma sulla mappa.
      posto -= Math.max(0, wrapMappa.getBoundingClientRect().top - game.getBoundingClientRect().top); ancora = game;
      if (posto < 240) { posto = intero; ancora = wrapMappa; }
      var serve = !in3d && alta > posto, attiva = serve && !tuttaMappa;
      btnMappa.hidden = !serve;
      btnMappa.setAttribute('aria-pressed', tuttaMappa ? 'true' : 'false');
      game.classList.toggle('lab-finestra', attiva);
      if (attiva) { game.style.setProperty('--finestra', Math.floor(posto) + 'px'); wrapMappa.setAttribute('tabindex', '0'); }
      else { wrapMappa.removeAttribute('tabindex'); wrapMappa.scrollTop = 0; }
      return attiva;
    }
    function segui(cella){
      if (!cella) return;
      var fermo = (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || /a11y-pause-anim/.test(document.documentElement.className);
      var w = wrapMappa.getBoundingClientRect(), c = cella.getBoundingClientRect(), s = spazi(), k = comandiEl.getBoundingClientRect();
      var su = wrapMappa.scrollTop + c.top - w.top - (w.height - c.height) / 2, pagina = 0;
      try { wrapMappa.scrollTo({ top: su, behavior: fermo ? 'auto' : 'smooth' }); } catch (e) { wrapMappa.scrollTop = su; }
      if (w.top < s.sopra - 1 || Math.max(w.bottom + k.height, k.bottom) > window.innerHeight - s.sotto + 2) pagina = ancora.getBoundingClientRect().top - s.sopra;
      // All'arrivo la pagina va sul messaggio con «Continua»: qui non si sposta.
      if (Math.abs(pagina) > 1 && !bloccato && mappa[playerR][playerC] !== 'E') window.scrollBy(0, pagina);
    }
    btnMappa.addEventListener('click', function(){ tuttaMappa = !tuttaMappa; disegna(); setTimeout(inCima, 450); });
    var misuraPoi = 0;
    window.addEventListener('resize', function(){ clearTimeout(misuraPoi); misuraPoi = setTimeout(function(){ if (mappa && !in3d && !game.classList.contains('hide')) disegna(); }, 150); });

    var DIREZIONI = [['up','su'],['down','giù'],['left','sinistra'],['right','destra']];
    function annunciaPasso(){
      var qui = mappa[playerR][playerC], libere = DIREZIONI.filter(function(d){ return passoLibero(d[0]); }).map(function(d){ return d[1]; });
      var testo = 'Riga '+playerR+', colonna '+playerC+(NOMI[qui] ? ', '+NOMI[qui] : '')+'.';
      if (qui !== 'E') testo += libere.length ? ' Libero: '+libere.join(', ')+'.' : ' Nessuna via libera.';
      document.getElementById('annuncio-passo').textContent = testo;
    }

    function classeDa(ch){
      switch(ch){
        case '#': return 'wall';
        case 'S': return 'start';
        case 'E': return 'exit';
        case 'A': return 'elevator';
        case 'F': return 'fire';
        case 'M': return 'smoke';
        case 'B': return 'obstacle';
        case 'X': return 'stair';
        case 'N': return 'compagno';
        case 'H': return 'assistenza';
        case 'U': return 'arrow-up';
        case 'D': return 'arrow-down';
        case 'L': return 'arrow-left';
        case 'R': return 'arrow-right';
        case '.': return 'corridor';
        default: return 'empty';
      }
    }

    function ico(nome){ return '<i class="bi bi-' + nome + '" aria-hidden="true"></i>'; }
    // Punto di raccolta: cartello ISO 7010 E007, quello vero dei cortili.
    // Ascensore e scale: pittogrammi ARASAAC (la scala a pioli e le frecce
    // di prima non dicevano «ascensore» né «scale»). Il nome resta
    // nell'aria-label della casella, l'immagine ha alt vuoto.
    function picto(src){ return '<img class="lab-picto" src="' + src + '" alt="" draggable="false">'; }
    // Nome leggibile della casella per i lettori di schermo.
    var NOMI = { S: 'partenza', E: 'punto di raccolta', A: 'ascensore', F: 'fuoco', M: 'fumo', B: 'ostacolo', X: 'scale',
                 U: 'freccia verso l\'alto', D: 'freccia verso il basso', L: 'freccia a sinistra', R: 'freccia a destra', N: 'compagno da rassicurare', H: 'compagno con necessità di assistenza e adulto incaricato' };
    function suonoTono(freq, durata, gain){
      if (window.AudioSintetico) window.AudioSintetico.tono({ freq: freq, durata: durata, gain: gain });
    }
    function suonoErrore(){ if (window.AudioSintetico) window.AudioSintetico.tonoNeutro(); }

    function simboloDa(ch){
      switch(ch){
        case 'S': return ico('door-open-fill');
        case 'E': return picto('/giochi/comune/pittogrammi/iso7010/punto-raccolta.svg');
        case 'A': return picto('/giochi/comune/pittogrammi/arasaac/ascensore.png');
        case 'F': return ico('fire');
        case 'M': return ico('cloud-haze2-fill');
        case 'B': return ico('box-seam-fill');
        case 'X': return picto('/giochi/comune/pittogrammi/arasaac/scendere-scale.png');
        case 'N': return ico('people-fill');
        case 'H': return ico('person-badge-fill');
        case 'U': return ico('arrow-up');
        case 'D': return ico('arrow-down');
        case 'L': return ico('arrow-left');
        case 'R': return ico('arrow-right');
        default: return '';
      }
    }

    function aggiornaPiano(){
      var sc=SCENARI[scenarioIdx], el=document.getElementById('piano-nome');
      if(!sc.piani)return;
      if(sc.piani.indexOf(playerR)>=0){el.textContent='Scale';return;}
      var sopra=sc.piani.filter(function(r){return r>playerR;}).length;
      el.textContent=sopra===0?'Terra':String(sopra);
    }
    function zonaSicura(r,c){
      if(!mappa[r]||!mappa[r][c]||'#AFMB'.indexOf(mappa[r][c])>=0)return false;
      return [[-1,0],[1,0],[0,-1],[0,1]].every(function(d){
        var a=mappa[r+d[0]],v=a&&a[c+d[1]];return v!=='F'&&v!=='M';
      });
    }
    function personaVicino(){
      if(bloccato||attesaProtetta||!zonaSicura(playerR,playerC))return null;
      var d=[[0,0],[-1,0],[1,0],[0,-1],[0,1]];
      for(var i=0;i<d.length;i++){
        var r=playerR+d[i][0],c=playerC+d[i][1],ch=mappa[r]&&mappa[r][c],k=r+','+c;
        if((ch==='N'||ch==='H')&&!aiutati[k])return {r:r,c:c,k:k,ch:ch,accompagna:ch==='N'&&zonaSicura(r,c)};
      }
      return null;
    }
    function aggiornaAiuto(){
      var p=personaVicino(),wrap=document.getElementById('aiuto-wrap'),btn=document.getElementById('btn-aiuta'),desc=document.getElementById('aiuto-desc');
      wrap.hidden=!p;if(!p)return;
      var adulto=RUOLI[personaggio].adulto,azione=adulto?'Avvisa il personale incaricato':'Avvisa l’insegnante',testo;
      if(p.accompagna){
        azione=adulto?'Rassicura e guida il gruppo':'Rassicura il compagno';
        testo='Un compagno è accanto a te, su una via libera. Aiutalo a seguire le indicazioni, senza fermarti in un punto pericoloso.';
      }else if(p.ch==='N'){
        testo=adulto?'Un alunno è vicino al fumo: non entrare nel fumo. Avvisa il personale incaricato.':'Un compagno è vicino al fumo: non andare da lui. Avvisa un adulto.';
      }else{
        testo='C’è una persona che ha bisogno di assistenza: non avvicinarti al pericolo e non trasportarla. Avvisa il personale incaricato secondo il piano.';
      }
      // Si riscrive solo se cambia, altrimenti la regione verrebbe riletta a ogni passo.
      if(btn.textContent!==azione)btn.textContent=azione;
      if(desc.textContent!==testo)desc.textContent=testo;
    }
    document.getElementById('btn-aiuta').addEventListener('click',function(){
      var p=personaVicino();if(!p)return;
      var daTastiera=document.activeElement===document.getElementById('btn-aiuta');
      aiutati[p.k]=p.accompagna?'accompagna':'segnala';
      aiuti++;document.getElementById('aiuti-num').textContent=aiuti;
      if(p.accompagna){scorta++;mappa[p.r][p.c]='.';}
      disegna();
      if(daTastiera){var b=document.querySelector('.comandi .b-up');try{b.focus({preventScroll:true});}catch(e){b.focus();}}
      mostraMessaggio(p.accompagna?'Hai rassicurato il compagno: proseguite insieme sulla via libera, seguendo il piano.'
        :p.ch==='N'?(RUOLI[personaggio].adulto?'Hai avvisato il personale incaricato.':'Hai avvisato l’insegnante.')+' Resta lontano dal fumo e continua sulla via libera.'
        :'Hai avvisato il personale incaricato. Non improvvisare manovre; continua a seguire le indicazioni.','ok');
    });

    // BFS dal giocatore a E rispettando muri, trappole (A/F/B/M) e direzione
    // delle frecce U/D/L/R in uscita. Usata come safeguard: prima di posare
    // fumo verifichiamo che il giocatore possa ancora raggiungere l'uscita.
    function analizzaPercorsi(){
      var righe=mappa.length,cols=mappa[0].length,freccia={U:'up',D:'down',L:'left',R:'right'};
      var ddir=[['up',-1,0],['down',1,0],['left',0,-1],['right',0,1]],uscita=null;
      function libera(r,c){return r>=0&&r<righe&&c>=0&&c<cols&&'#AFBM'.indexOf(mappa[r][c])<0;}
      function matrice(){return Array.from({length:righe},function(){return new Array(cols).fill(false);});}
      for(var r=0;r<righe;r++)for(var c=0;c<cols;c++)if(mappa[r][c]==='E')uscita=[r,c];
      if(!uscita||!libera(playerR,playerC))return {uscita:false,tutte:false};
      var raggiunte=matrice(),coda=[[playerR,playerC]];raggiunte[playerR][playerC]=true;
      for(var i=0;i<coda.length;i++){
        var p=coda[i],qui=mappa[p[0]][p[1]];
        ddir.forEach(function(d){
          if(freccia[qui]&&freccia[qui]!==d[0])return;
          var r=p[0]+d[1],c=p[1]+d[2];
          if(libera(r,c)&&!raggiunte[r][c]){raggiunte[r][c]=true;coda.push([r,c]);}
        });
      }
      var ritorno=matrice(),indietro=[uscita];ritorno[uscita[0]][uscita[1]]=true;
      for(var j=0;j<indietro.length;j++){
        var p=indietro[j];
        ddir.forEach(function(d){
          var r=p[0]-d[1],c=p[1]-d[2];
          if(!libera(r,c)||ritorno[r][c]||(freccia[mappa[r][c]]&&freccia[mappa[r][c]]!==d[0]))return;
          ritorno[r][c]=true;indietro.push([r,c]);
        });
      }
      return {uscita:ritorno[playerR][playerC],tutte:coda.every(function(p){return ritorno[p[0]][p[1]];})};
    }
    function esistePercorso(){var a=analizzaPercorsi();return a.uscita&&a.tutte;}
    // Via che non passa mai accanto a una fiamma. Chi ci è già accanto può allontanarsi, ma non tornarci.
    function viaLontanaDalFuoco(){
      var freccia={U:0,D:1,L:2,R:3},ddir=[[-1,0],[1,0],[0,-1],[0,1]];
      function cella(r,c){return mappa[r]&&mappa[r][c]||'#';}
      function accanto(r,c){return ddir.some(function(d){return cella(r+d[0],c+d[1])==='F';});}
      var coda=[[playerR,playerC,accanto(playerR,playerC)]],viste={};viste[coda[0].join()]=true;
      for(var i=0;i<coda.length;i++){
        var p=coda[i],qui=cella(p[0],p[1]);if(qui==='E')return true;
        for(var n=0;n<4;n++){
          if(freccia[qui]!==undefined&&freccia[qui]!==n)continue;
          var r=p[0]+ddir[n][0],c=p[1]+ddir[n][1],v=accanto(r,c);
          if('#AFBM'.indexOf(cella(r,c))>=0||(v&&!p[2]))continue;
          var q=[r,c,v],k=q.join();if(!viste[k]){viste[k]=true;coda.push(q);}
        }
      }
      return false;
    }
    function verificaUscitaProtetta(){
      if(viaLontanaDalFuoco())return true;
      attesaProtetta=true;fermaComandi(true);document.body.classList.add('lab-senza-via');
      setTimeout(function(){if(attesaProtetta&&fbEl.scrollIntoView)fbEl.scrollIntoView({block:'center'});},80);
      mostraMessaggio('Non c’è una via sicura: non attraversare il fumo e non passare accanto alle fiamme. '
        +(RUOLI[personaggio].adulto?'Se siete in aula restateci e chiudete la porta; se siete già fuori, porta il gruppo in un locale sicuro che si raggiunge senza fumo.'
          :'Se sei in aula restaci e chiudete la porta; se sei già fuori, segui l’adulto in un locale sicuro che si raggiunge senza fumo.')
        +' Chiamate il 112 e fatevi vedere dalla finestra senza sporgervi.','danger');
      aggiornaAiuto();return false;
    }

    // Propaga fumo dalle celle F: ogni fuoco prova a riempire una cella corridoio
    // adiacente con M. Limite di MAX_SPREAD_PER_F per fuoco per scenario.
    // Safeguard: se la cella scelta blocca completamente la strada per E, ne
    // prova un'altra; se nessuna candidata e' sicura, salta la propagazione di
    // quel fuoco questa volta. Garantisce che il labirinto resti sempre
    // risolvibile (motivo del fix: scenario 6 era diventato ingiocabile per
    // sfortuna nella propagazione).
    function propagaFumo(){
      var righe = mappa.length;
      var cols = mappa[0].length;
      var nuove = [];
      for (var r = 0; r < righe; r++){
        for (var c = 0; c < cols; c++){
          if (mappa[r][c] !== 'F') continue;
          var key = r + ',' + c;
          var n = spreadFuoco[key] || 0;
          if (n >= MAX_SPREAD_PER_F) continue;
          var cand = [];
          var ddir = [[-1,0],[1,0],[0,-1],[0,1]];
          for (var i = 0; i < ddir.length; i++){
            var nr = r + ddir[i][0], nc = c + ddir[i][1];
            if (nr <= 0 || nr >= righe - 1 || nc <= 0 || nc >= cols - 1) continue;
            if (mappa[nr][nc] !== '.') continue;
            if (nr === playerR && nc === playerC) continue;
            cand.push([nr, nc]);
          }
          // Mescola le candidate per evitare bias direzionale, poi prova una
          // alla volta finche' una non rompe la giocabilita.
          for (var s = cand.length - 1; s > 0; s--){
            var j = Math.floor(Math.random() * (s + 1));
            var tmp = cand[s]; cand[s] = cand[j]; cand[j] = tmp;
          }
          var posato = false;
          for (var p = 0; p < cand.length; p++){
            var pick = cand[p];
            mappa[pick[0]][pick[1]] = 'M';
            if (esistePercorso()){
              spreadFuoco[key] = n + 1;
              nuove.push(pick);
              posato = true;
              break;
            } else {
              // rollback: rimetti corridoio, prova prossimo
              mappa[pick[0]][pick[1]] = '.';
            }
          }
          // se nessuna candidata era sicura, il fuoco non propaga questo turno
          // (provera al prossimo ciclo, eventualmente con candidate diverse)
        }
      }
      return nuove.length;
    }

    function muovi(dir){
      if (bloccato || attesaProtetta) return;
      var dr = 0, dc = 0;
      if (dir === 'up') dr = -1;
      else if (dir === 'down') dr = 1;
      else if (dir === 'left') dc = -1;
      else if (dir === 'right') dc = 1;

      var nr = playerR + dr, nc = playerC + dc;
      if (nr < 0 || nr >= mappa.length || nc < 0 || nc >= mappa[nr].length) {
        return;
      }
      var target = mappa[nr][nc];

      if (in3d && '#AFMB'.indexOf(target) >= 0) lab3d.errore(dir);

      // muro
      if (target === '#') {
        mostraMessaggio('Lì c\'è un muro, non puoi passare.', 'warning');
        suonoTono(220, 0.08, 0.08);
        return;
      }
      // ascensore
      if (target === 'A') {
        erroriScenario++; erroriTotali++; erroriEl.textContent = erroriScenario;
        mostraMessaggio('Non si usa mai l\'ascensore durante un\'evacuazione! Cerca le scale.', 'danger');
        suonoErrore();
        return;
      }
      // fuoco
      if (target === 'F') {
        erroriScenario++; erroriTotali++; erroriEl.textContent = erroriScenario;
        mostraMessaggio('Attenzione: fuoco! Non attraversare fiamme e fumo. Cerca una strada alternativa.', 'danger');
        suonoErrore();
        return;
      }
      // fumo (propagato dal fuoco)
      if (target === 'M') {
        erroriScenario++; erroriTotali++; erroriEl.textContent = erroriScenario;
        mostraMessaggio('Il fumo è arrivato qui: non lo attraversare. Cerca subito un\'altra strada.', 'danger');
        suonoErrore();
        return;
      }
      // ostacolo (zaino, banco rovesciato)
      if (target === 'B') {
        erroriScenario++; erroriTotali++; erroriEl.textContent = erroriScenario;
        mostraMessaggio('C\'è un ostacolo (zaino o banco rovesciato). Non saltarlo: rallenta. Trova un\'altra strada per non cadere.', 'warning');
        suonoErrore();
        return;
      }
      // frecce: verificare direzione congruente
      if ('UDLR'.indexOf(target) >= 0) {
        var dirOk = (target === 'U' && dir !== 'down') ||
                    (target === 'D' && dir !== 'up') ||
                    (target === 'L' && dir !== 'right') ||
                    (target === 'R' && dir !== 'left');
        // consenti l'ingresso sulla freccia; l'USCITA dalla freccia deve seguire la direzione
      }

      // Se stiamo LASCIANDO una cella freccia, l'uscita deve rispettarla
      var qui = mappa[playerR][playerC];
      if ('UDLR'.indexOf(qui) >= 0) {
        var rotta = (qui === 'U' && dir === 'up') ||
                    (qui === 'D' && dir === 'down') ||
                    (qui === 'L' && dir === 'left') ||
                    (qui === 'R' && dir === 'right');
        if (!rotta) {
          if (in3d) lab3d.errore(dir);
          erroriScenario++; erroriTotali++; erroriEl.textContent = erroriScenario;
          mostraMessaggio('Le frecce verdi di emergenza indicano la via di fuga: seguile nella direzione giusta!', 'warning');
          suonoErrore();
          return;
        }
      }

      // movimento valido
      game.classList.add('lab-partito');
      traccia.push([playerR, playerC]);
      playerR = nr; playerC = nc;
      mosse++; mosseEl.textContent = mosse;
      aggiornaBudget();
      nascondiMessaggio();
      suonoTono(520, 0.05, 0.05);

      // propagazione fumo (solo scenari con fumo:true): ogni cella di fumo
      // costringe il giocatore a deviazioni che mangerebbero il budget
      // calcolato sulla mappa pulita. Compensiamo con +BONUS_PER_FUMO mosse
      // extra per ogni cella M apparsa, cosi' la randomicita' della
      // propagazione non penalizza ingiustamente.
      var sc = SCENARI[scenarioIdx];
      if (sc.fumo && target !== 'E') {
        passiDaFumo++;
        if (passiDaFumo >= (sc.passiFumo || 4)) {
          passiDaFumo = 0;
          var spread = propagaFumo();
          if (spread > 0) {
            var bonus = spread * BONUS_PER_FUMO;
            budgetBonus += bonus;
            aggiornaBudget();
            mostraMessaggio('Il fumo si sta diffondendo: hai +' + bonus + ' mosse extra per deviare.', 'warning');
            suonoTono(300, 0.15, 0.1);
          }
        }
      }

      if(target!=='E'&&!verificaUscitaProtetta()){disegna();return;}
      // arrivo a destinazione
      if (target === 'E') {
        disegna();
        if (in3d) lab3d.arrivo();
        bloccato = true; aggiornaAiuto();
        scenariOk++;
        var msg = 'Punto di raccolta raggiunto! Mosse: ' + mosse + ' · Errori: ' + erroriScenario;
        msg += RUOLI[personaggio].adulto ? '. Verifica le presenze e avvisa i responsabili se manca qualcuno.' : '. Resta con l’insegnante e rispondi all’appello.';
        mostraMessaggio(msg, 'ok');
        if (window.AudioSintetico) window.AudioSintetico.dingPositivo();
        annunciaPasso();
        fermaComandi(true); document.getElementById('btn-reset').disabled = true;
        arrivoAlle = Date.now();
        fbEl.appendChild(btnContinua);
        fuoco(btnContinua);
        // Nella mappa semplice il telefono può stare ancora scorrendo verso il personaggio: si porta il
        // pulsante al centro adesso e a scorrimento finito, altrimenti resta sotto i comandi fissi.
        mostraContinua(); setTimeout(mostraContinua, 350);
        return;
      }

      disegna(); annunciaPasso();
    }

    function fineGioco(){
      game.classList.add('hide');
      end.classList.remove('hide');
      // Schermata finale in vista: sulla LIM restava sopra lo schermo (si vedeva il piè di pagina).
      if (end.scrollIntoView) end.scrollIntoView({ block: 'start' });
      fuoco(document.getElementById('end-titolo'));
      endScen.textContent = scenariOk;
      endErr.textContent = erroriTotali;
      // punteggio: 10 per scenario, -1 per errore, minimo 0. Le mosse in più non tolgono punti:
      // la strada lunga e sicura vale quanto quella corta.
      var max = SCENARI.length * 10;
      // chi parte da uno scenario più avanti prende i punti dei soli scenari giocati
      var punti = scenariOk * 10 - erroriTotali;
      punti = Math.max(0, punti);
      // Form attestato gestito da /giochi/assets/js/attestato-inclusivo.js
      // (box verde "Hai partecipato!" senza soglia di punteggio).
      if (window.GiochiPC) window.GiochiPC.salvaRisultato('labirinto-evacuazione', punti, max);
    }

    function mostraMessaggio(testo, tipo){
      fbEl.className = 'alert-msg ' + tipo;
      fbEl.textContent = testo;
    }
    function nascondiMessaggio(){
      fbEl.className = 'alert-msg hide';
      fbEl.textContent = '';
    }

    // La casella davanti si può percorrere? (muri, pericoli e frecce)
    function passoLibero(dir){
      var qui = { U: 'up', D: 'down', L: 'left', R: 'right' }[mappa[playerR][playerC]];
      if (qui && qui !== dir) return false;
      var r = playerR + (dir === 'up' ? -1 : dir === 'down' ? 1 : 0), c = playerC + (dir === 'left' ? -1 : dir === 'right' ? 1 : 0);
      return '#AFMB'.indexOf(mappa[r][c]) < 0;
    }

    // Controlli
    document.querySelectorAll('.comandi button').forEach(function(b){
      // Un tocco = un passo. Tenendo premuto si continua a camminare, fino a un muro o a un pericolo:
      // lì ci si ferma da soli, così non si sommano errori.
      var attesa = null, ripete = false;
      function ferma(){ clearTimeout(attesa); clearInterval(attesa); attesa = null; }
      function ancora(){
        var r = playerR, c = playerC, davanti = passoLibero(b.dataset.dir);
        if (!davanti || bloccato || attesaProtetta) { ferma(); return; }
        ripete = true; muovi(b.dataset.dir);
        if (r === playerR && c === playerC) ferma();
      }
      b.addEventListener('pointerdown', function(e){ try { b.setPointerCapture(e.pointerId); } catch (x) { /* la pagina può scorrere sotto il dito: senza cattura ci si ferma */ } ferma(); ripete = false; attesa = setTimeout(function(){ ancora(); if (ripete) attesa = setInterval(ancora, 270); }, 380); });
      ['pointerup', 'pointercancel', 'pointerleave', 'blur'].forEach(function(n){ b.addEventListener(n, ferma); });
      b.addEventListener('contextmenu', function(e){ e.preventDefault(); });
      b.addEventListener('click', function(e){ if (ripete && e.detail !== 0) { ripete = false; return; } muovi(b.dataset.dir); });
    });
    document.addEventListener('keydown', function(e){
      if (game.classList.contains('hide')) return;
      var map = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' };
      if (map[e.key]) { e.preventDefault(); muovi(map[e.key]); }
    });
  })();
  
