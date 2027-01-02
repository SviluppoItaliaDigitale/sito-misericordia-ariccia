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
        desc: 'Allarme generale dall\'aula al cortile. La via diretta è bloccata da fuoco e ostacoli: trova il piano con le scale e attraversa con calma. Tanti vicoli ciechi: leggi prima di muoverti.',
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
        desc: 'L\'allarme suona e c\'è un piccolo incendio. Da ora in avanti il fumo si sposta da solo dopo qualche tua mossa: muoviti deciso, evita ascensore e ostacoli, e usa le scale.',
        fumo: true,
        passiFumo: 4,
        righe: [
          '##########',
          '#S.B...A.#',
          '#.######.#',
          '#...F.B..#',
          '###.######',
          '#X......##',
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
        desc: 'Allarme generale: dall\'aula al primo piano fino al cortile. Due incendi propagano fumo lentamente, l\'ascensore è una trappola: usa le scale e segui la freccia verde. Pensa prima di muoverti.',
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
          '#.#.B......#',
          '#.####F#####',
          '#..........#',
          '#.########.#',
          '#.#......#.#',
          '#.#.#####F.#',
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
        desc: 'Al piano terra ci sono due incendi e tanti corridoi. Scegli la strada più breve che resta libera e segui le frecce verdi.',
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
          '#...#BF.....#',
          '#.#.#.#.###.#',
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
        desc: 'Il fuoco è al piano di sopra e il fumo si allarga mentre ti muovi. Raggiungi le scale senza fermarti e scendi al punto di raccolta.',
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
        desc: 'La prova finale: due piani, due incendi, fumo che avanza e tante strade. Niente ascensore, usa le scale e segui le frecce verdi fino al cortile.',
        fumo: true,
        passiFumo: 7,
        righe: [
          '#############',
          '#S..........#',
          '#.#.#####F#.#',
          '#...#...#...#',
          '#####.#.###.#',
          '#.....F.#...#',
          '#.###.#.#.#.#',
          '#.....#.....#',
          '#X#X#######A#',
          '#...#..R....#',
          '###.###.###.#',
          '#.....#.#.B.#',
          '#.###.#.#.#.#',
          '#...#B#...#.#',
          '#B#.#.#.###.#',
          '#.......#..E#',
          '#############'
        ],
        max: 68
      }
    ];

    // Stato corrente
    var scenarioIdx = 0;
    var mappa = null;       // array 2d di caratteri
    var playerR = 0, playerC = 0;
    var mosse = 0;
    var erroriScenario = 0;
    var erroriTotali = 0;
    var overTotali = 0;     // mosse oltre il budget cumulate (penalità leggera)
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
    // Doppio tocco: arrivati al punto di raccolta i comandi restano fermi
    // (`bloccato`) e «Ricomincia scenario» non può far saltare lo scenario
    // successivo: il passaggio è affidato a un solo timer, annullabile.
    var timerPassaggio = null;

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
    var sceltaEl = document.getElementById('scelta-scenari');
    SCENARI.forEach(function(s, i){
      var b = document.createElement('button'), pianta = document.createElement('canvas'), nome = document.createElement('span');
      b.type = 'button'; b.className = 'scelta-btn';
      pianta.width = s.righe[0].length * 6; pianta.height = s.righe.length * 6; pianta.setAttribute('aria-hidden', 'true');
      var g = pianta.getContext('2d'), colori = { '#': '#3a86a1', S: '#003F85', E: '#0a8f4f', A: '#6b7780', F: '#d3202a', B: '#c8683f', X: '#f6c90e' };
      s.righe.forEach(function(riga, r){ riga.split('').forEach(function(ch, c){ g.fillStyle = colori[ch] || '#f4efe4'; g.fillRect(c * 6, r * 6, 6, 6); }); });
      nome.textContent = s.titolo.replace('Scenario ', '').replace(' — ', '. ');
      b.appendChild(pianta); b.appendChild(nome);
      b.addEventListener('click', function(){ inizia(i); });
      sceltaEl.appendChild(b);
    });
    document.getElementById('btn-start').addEventListener('click', function(){ inizia(0); });

    function inizia(da){
      if (window.AudioSintetico) window.AudioSintetico.init();
      scenarioIdx = da; erroriTotali = 0; overTotali = 0; scenariOk = 0;
      intro.classList.add('hide'); game.classList.remove('hide');
      caricaScenario();
      inCima(); setTimeout(inCima, 60); // di nuovo quando l'intestazione della pagina si è chiusa
    }
    function inCima(){
      if (!in3d) return;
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
      if (timerPassaggio) { clearTimeout(timerPassaggio); timerPassaggio = null; }
      end.classList.add('hide'); intro.classList.remove('hide');
      scenarioIdx = 0; erroriTotali = 0; overTotali = 0; scenariOk = 0;
    });

    function caricaScenario(){
      if (timerPassaggio) { clearTimeout(timerPassaggio); timerPassaggio = null; }
      var s = SCENARI[scenarioIdx];
      titoloEl.textContent = s.titolo;
      descEl.textContent = s.desc;
      numEl.textContent = (scenarioIdx + 1);
      mosse = 0; erroriScenario = 0; traccia = []; bloccato = false;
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
      disegna();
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
    function manda3d(){ if (in3d && mappa) lab3d.sync({ id: partita, mappa: mappa, r: playerR, c: playerC, traccia: traccia }); }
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
      mappaEl.innerHTML = '';
      var playerCell = null;
      for (var r = 0; r < mappa.length; r++){
        for (var c = 0; c < mappa[r].length; c++){
          var ch = mappa[r][c];
          var cell = document.createElement('div');
          cell.className = 'cell ' + classeDa(ch);
          cell.setAttribute('role', 'gridcell');
          cell.innerHTML = simboloDa(ch);
          if (NOMI[ch]) cell.setAttribute('aria-label', NOMI[ch]);
          if (r === playerR && c === playerC){
            cell.classList.add('player');
            cell.setAttribute('aria-label', 'Posizione attuale dell\'alunno');
            playerCell = cell;
          }
          if (traccia.some(function(t){ return t[0] === r && t[1] === c; }) && !(r === playerR && c === playerC)){
            cell.classList.add('traccia');
          }
          mappaEl.appendChild(cell);
        }
      }
      // Mantieni il giocatore visibile: su mobile la mappa lunga (S6: 17 righe)
      // puo uscire dal viewport e la barra comandi sticky copre il fondo, quindi
      // su schermi <=768px scorriamo per centrare il giocatore. Su desktop
      // 'nearest' evita scroll inutili quando tutto e gia visibile.
      if (!in3d && playerCell && playerCell.scrollIntoView){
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
                 U: 'freccia verso l\'alto', D: 'freccia verso il basso', L: 'freccia a sinistra', R: 'freccia a destra' };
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
        case 'U': return ico('arrow-up');
        case 'D': return ico('arrow-down');
        case 'L': return ico('arrow-left');
        case 'R': return ico('arrow-right');
        default: return '';
      }
    }

    // BFS dal giocatore a E rispettando muri, trappole (A/F/B/M) e direzione
    // delle frecce U/D/L/R in uscita. Usata come safeguard: prima di posare
    // fumo verifichiamo che il giocatore possa ancora raggiungere l'uscita.
    function esistePercorso(){
      var righe = mappa.length;
      var cols = mappa[0].length;
      var visited = new Array(righe);
      for (var i = 0; i < righe; i++) visited[i] = new Array(cols).fill(false);
      var arrows = {U:'up', D:'down', L:'left', R:'right'};
      var ddir = [['up',-1,0], ['down',1,0], ['left',0,-1], ['right',0,1]];
      var queue = [[playerR, playerC]];
      visited[playerR][playerC] = true;
      while (queue.length){
        var head = queue.shift();
        var r = head[0], c = head[1];
        if (mappa[r][c] === 'E') return true;
        var here = mappa[r][c];
        for (var k = 0; k < 4; k++){
          var dname = ddir[k][0];
          if (arrows[here] && arrows[here] !== dname) continue;
          var nr = r + ddir[k][1], nc = c + ddir[k][2];
          if (nr < 0 || nr >= righe || nc < 0 || nc >= cols) continue;
          if (visited[nr][nc]) continue;
          var ch = mappa[nr][nc];
          if (ch === '#' || ch === 'A' || ch === 'F' || ch === 'B' || ch === 'M') continue;
          visited[nr][nc] = true;
          queue.push([nr, nc]);
        }
      }
      return false;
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
      if (bloccato) return;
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

      // arrivo a destinazione
      if (target === 'E') {
        disegna();
        if (in3d) lab3d.arrivo();
        bloccato = true;
        scenariOk++;
        var budgetEff = sc.max + budgetBonus;
        var over = Math.max(0, mosse - budgetEff);
        if (over > 0) overTotali += over;
        var msg = 'Punto di raccolta raggiunto! Mosse: ' + mosse + ' · Errori: ' + erroriScenario;
        if (over > 0) msg += ' · Oltre il budget: +' + over + ' mosse';
        msg += '.';
        mostraMessaggio(msg, 'ok');
        if (window.AudioSintetico) window.AudioSintetico.dingPositivo();
        timerPassaggio = setTimeout(function(){
          timerPassaggio = null;
          scenarioIdx++;
          if (scenarioIdx < SCENARI.length) {
            caricaScenario();
          } else {
            fineGioco();
          }
        }, 2400);
        return;
      }

      disegna();
    }

    function fineGioco(){
      game.classList.add('hide');
      end.classList.remove('hide');
      // Schermata finale in vista: sulla LIM restava sopra lo schermo (si vedeva il piè di pagina).
      if (end.scrollIntoView) end.scrollIntoView({ block: 'start' });
      endScen.textContent = scenariOk;
      endErr.textContent = erroriTotali;
      // punteggio: max 10 per scenario, -1 per errore, -0.5 per ogni mossa oltre
      // budget (arrotondata per difetto). Min 0.
      var max = SCENARI.length * 10;
      // chi parte da uno scenario più avanti prende i punti dei soli scenari giocati
      var punti = scenariOk * 10 - erroriTotali - Math.floor(overTotali / 2);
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
        if (!davanti || bloccato) { ferma(); return; }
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
  
