  (function(){
    var NATO = [
      ['A','Alfa'],['B','Bravo'],['C','Charlie'],['D','Delta'],['E','Echo'],['F','Foxtrot'],
      ['G','Golf'],['H','Hotel'],['I','India'],['J','Juliett'],['K','Kilo'],['L','Lima'],
      ['M','Mike'],['N','November'],['O','Oscar'],['P','Papa'],['Q','Quebec'],['R','Romeo'],
      ['S','Sierra'],['T','Tango'],['U','Uniform'],['V','Victor'],['W','Whiskey'],['X','X-ray'],
      ['Y','Yankee'],['Z','Zulu']
    ];

    var MESSAGGI = [
      {
        domanda: 'Sequenza corretta del formato messaggio radio:',
        opzioni: [
          'Nominativo chiamato → Nominativo chiamante → Messaggio → Passo',
          'Messaggio → Nominativo chiamato → Nominativo chiamante → Chiudo',
          'Nominativo chiamante → Nominativo chiamato → Messaggio → Chiudo',
          'Messaggio → Passo → Chiudo'
        ],
        corretta: 0,
        spiega: 'Si chiama prima il destinatario, ci si identifica, si trasmette il messaggio e si chiude con "passo" per attendere la risposta.'
      },
      {
        domanda: 'La parola "PASSO" in radio significa:',
        opzioni: [
          'Chiudo la comunicazione definitivamente',
          'Ho finito, aspetto risposta',
          'Ripeti l\'ultimo messaggio',
          'Richiesta soccorso immediato'
        ],
        corretta: 1,
        spiega: '"Passo" significa: ho finito, a te la parola, aspetto risposta.'
      },
      {
        domanda: '"Ricevuto" in radio significa:',
        opzioni: [
          'Ho capito ma non sono d\'accordo',
          'Ho ricevuto e compreso il messaggio',
          'Sto ricevendo il messaggio adesso',
          'Segnale troppo debole'
        ],
        corretta: 1,
        spiega: '"Ricevuto" (o "Roger") significa: messaggio ricevuto e compreso.'
      },
      {
        domanda: 'Il messaggio va strutturato in:',
        opzioni: [
          'Forma libera per essere più veloci',
          'Frasi brevi, chiare, un\'informazione per volta',
          'Linguaggio tecnico complesso',
          'Dialetto locale per riconoscibilità'
        ],
        corretta: 1,
        spiega: 'Frasi brevi e chiare: la radio ha tempo limitato e va capita subito.'
      },
      {
        domanda: 'Fra i radioamatori, "CQ" significa:',
        opzioni: [
          'Chiudo la frequenza',
          'Chiamata generale a tutte le stazioni',
          'Codice di emergenza',
          'Cambio canale'
        ],
        corretta: 1,
        spiega: '"CQ" (si pronuncia come l\'inglese "seek you", «ti cerco») è la chiamata generale: il radioamatore lancia "CQ CQ CQ" per cercare un contatto.'
      },
      {
        domanda: '"QRZ?" in radio significa:',
        opzioni: [
          'Hai un\'emergenza?',
          'Chi mi sta chiamando?',
          'Ripeti il messaggio',
          'Cambio frequenza'
        ],
        corretta: 1,
        spiega: '"QRZ?" è il codice Q internazionale per "Chi mi sta chiamando?". Lo si usa quando si è ricevuta una chiamata ma non si è capito il nominativo.'
      },
      {
        domanda: '"Mayday Mayday Mayday" si dice solo per:',
        opzioni: [
          'Festeggiare il primo maggio',
          'Pericolo di vita imminente (massima priorità)',
          'Test di trasmissione',
          'Cambio antenna'
        ],
        corretta: 1,
        spiega: '"Mayday" (dal francese m\'aidez) è il segnale di pericolo internazionale di massima priorità. Lo si ripete 3 volte. Solo per pericolo di vita imminente.'
      },
      {
        domanda: '"Pan-Pan" in radio significa:',
        opzioni: [
          'Pericolo di vita imminente',
          'Urgenza ma non pericolo immediato di vita',
          'Test di linea',
          'Cambio operatore'
        ],
        corretta: 1,
        spiega: '"Pan-Pan" (dal francese "panne") segnala un\'urgenza grave ma non immediato pericolo di vita. Es: motore in avaria, persona ferita non grave. Sotto Mayday.'
      }
    ];

    var DETTATO = [
      { frase: 'ARICCIA', spell: 'Alfa - Romeo - India - Charlie - Charlie - India - Alfa' },
      { frase: 'COC', spell: 'Charlie - Oscar - Charlie' },
      { frase: 'BRAVO 3', spell: 'Bravo - Romeo - Alfa - Victor - Oscar - tre' },
      { frase: 'APPIA', spell: 'Alfa - Papa - Papa - India - Alfa' },
      { frase: 'NEMI', spell: 'November - Echo - Mike - India' },
      { frase: 'AIB 7', spell: 'Alfa - India - Bravo - sette' },
      { frase: 'COM', spell: 'Charlie - Oscar - Mike' },
      { frase: 'DPC', spell: 'Delta - Papa - Charlie' }
    ];

    // Render ripasso
    var ripasso = document.getElementById('alfabeto-ripasso');
    if (ripasso){
      ripasso.innerHTML = NATO.map(function(p){ return '<span><b>' + p[0] + '</b> = ' + p[1] + '</span>'; }).join('');
    }

    var intro = document.getElementById('intro'),
        game = document.getElementById('game'),
        end = document.getElementById('end'),
        prompt = document.getElementById('prompt'),
        opzioni = document.getElementById('opzioni'),
        rispostaLibera = document.getElementById('risposta-libera'),
        inputLibero = document.getElementById('input-libero'),
        invia = document.getElementById('invia'),
        feedback = document.getElementById('feedback'),
        puntiEl = document.getElementById('punti'),
        provaN = document.getElementById('prova-n'),
        provaTot = document.getElementById('prova-tot'),
        tabs = document.querySelectorAll('.mode-tabs button');

    var mode = 'alfabeto';
    // Dopo un cambio di schermata, per 400 ms nessun tocco arriva a pulsanti o
    // link: il secondo tocco di un doppio tocco cadrebbe su cio' che e' comparso
    // sotto il dito (la scena nuova, la schermata finale, i link a fondo pagina).
    var bloccoTocchi = 0;
    document.addEventListener('click', function (e) {
      if (Date.now() < bloccoTocchi) { e.preventDefault(); e.stopPropagation(); }
    }, true);
    function bloccaTocchi() { bloccoTocchi = Date.now() + 400; }
    var queue = [], idx = 0, punti = 0, punteggioMax = 0;
    var modeQueues = { alfabeto: [], formato: [], dettato: [] };
    // Ogni prova ricorda a che punto e' arrivata: cambiando scheda non si
    // ricomincia e non si possono rifare (e ricontare) le domande gia' date.
    var modeIdx = { alfabeto: 0, formato: 0, dettato: 0 };
    // Doppio tocco (LIM): una risposta per domanda; il passaggio alla domanda
    // successiva e' legato al turno (giro) in cui e' nato, cosi' un cambio di
    // scheda nel frattempo non fa avanzare la prova sbagliata.
    var risposto = false, giro = 0, prontoDa = 0, finito = false;

    function suona(giusta){
      var A = window.AudioSintetico;
      if (A) { if (giusta) A.dingPositivo(); else A.tonoNeutro(); }
    }
    function dopoRisposta(ms){
      var mio = ++giro, m = mode;
      setTimeout(function(){
        if (mio !== giro || m !== mode) return;
        modeIdx[m]++; idx = modeIdx[m];
        show();
      }, ms);
    }
    function normalizza(s){
      return String(s).toUpperCase().replace(/\bTRE\b/g, '3').replace(/\bSETTE\b/g, '7').replace(/[^A-Z0-9]/g, '');
    }

    function shuffle(a){ for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i];a[i]=a[j];a[j]=t;} return a; }

    function start(){
      intro.classList.add('hide'); end.classList.add('hide'); game.classList.remove('hide');
      punti = 0; punteggioMax = 0; finito = false;
      modeIdx = { alfabeto: 0, formato: 0, dettato: 0 };
      puntiEl.textContent = 0;
      // Prepara domande alfabeto, 3 formato, 3 dettato
      modeQueues.alfabeto = shuffle(NATO.slice()).slice(0, 5).map(function(p){
        var opts = shuffle([p[1]].concat(shuffle(NATO.filter(function(q){ return q[0] !== p[0]; })).slice(0, 3).map(function(q){ return q[1]; })));
        return { tipo:'mc', testo: 'Come si dice in NATO la lettera <strong>' + p[0] + '</strong>?', opzioni: opts, corretta: opts.indexOf(p[1]), spiega: p[0] + ' = ' + p[1] };
      });
      // Opzioni mescolate: la risposta giusta non sta sempre nello stesso posto.
      modeQueues.formato = MESSAGGI.slice().map(function(m){
        var giusta = m.opzioni[m.corretta];
        var opts = shuffle(m.opzioni.slice());
        return { tipo:'mc', testo: m.domanda, opzioni: opts, corretta: opts.indexOf(giusta), spiega: m.spiega };
      });
      modeQueues.dettato = shuffle(DETTATO.slice()).slice(0, 3).map(function(d){
        return { tipo:'free', testo: 'Scrivi cosa significa: <strong>' + d.spell + '</strong>', risposta: d.frase, spiega: 'La decodifica corretta è <strong>' + d.frase + '</strong>.' };
      });
      switchMode('alfabeto');
    }

    function switchMode(m){
      mode = m;
      giro++;
      tabs.forEach(function(t){
        t.classList.toggle('active', t.dataset.mode === m);
        t.setAttribute('aria-pressed', t.dataset.mode === m ? 'true' : 'false');
      });
      queue = modeQueues[m];
      idx = modeIdx[m];
      provaTot.textContent = queue.length;
      feedback.innerHTML = '';
      show();
    }

    tabs.forEach(function(t){
      t.addEventListener('click', function(){ switchMode(t.dataset.mode); });
    });

    function prossimaDaFare(){
      var ordine = ['alfabeto', 'formato', 'dettato'];
      for (var i = 0; i < ordine.length; i++) {
        if (modeIdx[ordine[i]] < modeQueues[ordine[i]].length) return ordine[i];
      }
      return null;
    }
    var NOMI_PROVA = { alfabeto: 'Alfabeto NATO', formato: 'Formato messaggio', dettato: 'Dettato radio' };

    function show(){
      feedback.innerHTML = '';
      rispostaLibera.classList.add('hide');
      opzioni.innerHTML = '';
      risposto = false;
      prontoDa = Date.now() + 400;
      bloccaTocchi();
      tabs.forEach(function(t){
        var m = t.dataset.mode, fatta = modeIdx[m] >= modeQueues[m].length;
        var segno = t.querySelector('.fatto');
        if (fatta && !segno) t.insertAdjacentHTML('beforeend', ' <i class="bi bi-check-circle-fill fatto" aria-label="completata"></i>');
      });
      if (idx >= queue.length){
        var poi = prossimaDaFare();
        provaN.textContent = queue.length;
        prompt.innerHTML = '<strong>Prova completata.</strong> ' + (poi
          ? 'Passa alla prova <em>' + NOMI_PROVA[poi] + '</em>, oppure concludi il turno.'
          : 'Hai fatto tutte e tre le prove: concludi il turno.');
        if (poi) {
          var vai = document.createElement('button');
          vai.type = 'button';
          vai.className = 'btn btn-primary mt-2';
          vai.innerHTML = 'Vai a: ' + NOMI_PROVA[poi] + ' <i class="bi bi-arrow-right ms-1" aria-hidden="true"></i>';
          vai.addEventListener('click', function(){ if (Date.now() >= prontoDa) switchMode(poi); });
          opzioni.appendChild(vai);
        }
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn ' + (poi ? 'btn-outline-success' : 'btn-success') + ' mt-2';
        btn.innerHTML = '<i class="bi bi-flag-fill me-1"></i> Concludi turno';
        btn.addEventListener('click', function(){ if (Date.now() >= prontoDa) finish(); });
        opzioni.appendChild(btn);
        return;
      }
      provaN.textContent = idx+1;
      var q = queue[idx];
      prompt.innerHTML = '<i class="bi bi-broadcast me-1"></i> ' + q.testo;
      if (q.tipo === 'mc'){
        q.opzioni.forEach(function(opt, i){
          var b = document.createElement('button');
          b.type = 'button';
          b.className = 'opt-btn';
          b.innerHTML = opt;
          b.addEventListener('click', function(){
            if (risposto || Date.now() < prontoDa) return;
            risposto = true;
            opzioni.querySelectorAll('.opt-btn').forEach(function(x){ x.disabled = true; });
            punteggioMax++;
            suona(i === q.corretta);
            if (i === q.corretta){
              b.classList.add('correct');
              punti++; puntiEl.textContent = punti;
              feedback.innerHTML = '<div class="alert alert-success mb-0"><strong>Giusto.</strong> ' + q.spiega + '</div>';
              if (window.GameCoach && window.GameCoach.clearHint) { window.GameCoach.clearHint(); }
            } else {
              b.classList.add('wrong');
              opzioni.querySelectorAll('.opt-btn')[q.corretta].classList.add('correct');
              feedback.innerHTML = '<div class="alert alert-warning mb-0"><strong>Sbagliato.</strong> ' + q.spiega + '</div>';
              if (window.GameCoach && window.GameCoach.hint) {
                window.GameCoach.hint('Alfabeto NATO: A=Alfa, B=Bravo, C=Charlie, D=Delta, E=Echo… Numeri cifra-per-cifra: 112 = "uno-uno-due". Termini: "passo"=aspetto risposta, "chiudo"=fine comunicazione.', 'https://www.protezionecivilegenzano.it/comunicazioni/?categoria=Radiocomunicazioni');
              }
            }
            dopoRisposta(1700);
          });
          opzioni.appendChild(b);
        });
      } else {
        rispostaLibera.classList.remove('hide');
        inputLibero.value = '';
        inputLibero.disabled = false;
        invia.disabled = false;
        inputLibero.focus();
      }
    }

    inputLibero.addEventListener('keydown', function(e){
      if (e.key === 'Enter') { e.preventDefault(); invia.click(); }
    });
    invia.addEventListener('click', function(){
      if (idx >= queue.length || risposto) return;
      var q = queue[idx];
      if (q.tipo !== 'free') return;
      if (!inputLibero.value.trim()) { inputLibero.focus(); return; }
      risposto = true;
      invia.disabled = true;
      inputLibero.disabled = true;
      punteggioMax++;
      // Si accettano spazi, trattini e numeri scritti in lettere («BRAVO TRE»).
      var giusta = normalizza(inputLibero.value) === normalizza(q.risposta);
      suona(giusta);
      if (giusta){
        punti++; puntiEl.textContent = punti;
        feedback.innerHTML = '<div class="alert alert-success mb-0">Perfetto! ' + q.spiega + '</div>';
        if (window.GameCoach && window.GameCoach.clearHint) { window.GameCoach.clearHint(); }
      } else {
        feedback.innerHTML = '<div class="alert alert-warning mb-0">Hai scritto «' + inputLibero.value.replace(/[&<>"']/g, function(c){ return '&#' + c.charCodeAt(0) + ';'; }) + '». ' + q.spiega + '</div>';
        if (window.GameCoach && window.GameCoach.hint) {
          window.GameCoach.hint('Decodifica NATO: ogni parola corrisponde a una lettera. Esempio: Alfa=A, Bravo=B, Charlie=C. La parola finale è la sequenza delle lettere iniziali.', 'https://www.protezionecivilegenzano.it/comunicazioni/?categoria=Radiocomunicazioni');
        }
      }
      dopoRisposta(1800);
    });

    function finish(){
      if (finito) return;
      finito = true;
      bloccaTocchi();
      giro++;
      game.classList.add('hide');
      end.classList.remove('hide');
      document.getElementById('final-punti').textContent = punti;
      document.getElementById('final-max').textContent = punteggioMax;
      var perc = punteggioMax > 0 ? (punti / punteggioMax) * 100 : 0;
      var msg;
      if (perc >= 90) msg = 'Ottima padronanza della comunicazione radio!';
      else if (perc >= 70) msg = 'Buon livello. Ripassa alfabeto NATO e procedure.';
      else msg = 'Ripassa la tabella NATO e le procedure base, poi riprova.';
      document.getElementById('final-msg').textContent = msg;
      if (window.GiochiUtil) window.GiochiUtil.salvaEMostraAttestato('radio-emergency', punti, punteggioMax || 1, '#end');
    }

    document.getElementById('start').addEventListener('click', start);
    document.getElementById('restart').addEventListener('click', start);
  })();
  
