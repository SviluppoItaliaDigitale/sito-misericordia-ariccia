  (function(){
    // Ogni paziente: metadati + parametri visibili + codice corretto + spiegazione
    var PAZIENTI = [
      { eta: 34, sesso: 'M', scenario: 'Crollo parziale edificio',
        descr: 'Estratto da pochi minuti, lamenta dolore a un braccio ma cammina autonomamente verso i soccorritori.',
        sintomi: [
          ['person-walking', 'Cammina da solo: SÌ']
        ],
        cod: 'verde',
        spiega: 'Regola 1 S.T.A.R.T.: chi cammina da solo è codice VERDE (lieve). Può attendere, non ha lesioni che compromettono la vita.' },

      { eta: 58, sesso: 'F', scenario: 'Incidente autobus',
        descr: 'A terra, immobile, con evidente trauma cranico. Dopo apertura manuale delle vie aeree non riprende a respirare.',
        sintomi: [
          ['x-lg', 'Non cammina'],
          ['lungs', 'Respiro: assente anche dopo apertura vie aeree']
        ],
        cod: 'nero',
        spiega: 'Regola 2: se non respira dopo apertura delle vie aeree, codice NERO. Doloroso, ma il metodo destina le risorse ai recuperabili.' },

      { eta: 22, sesso: 'M', scenario: 'Esplosione fuga di gas',
        descr: 'A terra, non cammina, respira con difficoltà. Contato respiro a 36/min. Polso radiale presente.',
        sintomi: [
          ['x-lg', 'Non cammina'],
          ['lungs-fill', 'Frequenza respiratoria: 36/min (alta)'],
          ['heart-pulse', 'Polso radiale presente']
        ],
        cod: 'rosso',
        spiega: 'Regola 3: frequenza respiratoria > 30/min indica distress respiratorio: codice ROSSO, priorità massima.' },

      { eta: 71, sesso: 'F', scenario: 'Alluvione abitazione',
        descr: 'Soccorsa dall\'acqua, non cammina per frattura evidente al femore. Respiro 18/min, polso radiale presente, risponde lucidamente alle domande.',
        sintomi: [
          ['x-lg', 'Non cammina (frattura femore)'],
          ['lungs', 'Respiro: 18/min (normale)'],
          ['heart-pulse', 'Polso radiale: presente'],
          ['chat-text', 'Risponde lucidamente']
        ],
        cod: 'giallo',
        spiega: 'Regola 5: respira normalmente, perfonde, risponde. La frattura è grave ma il quadro è stabile: codice GIALLO (differibile).' },

      { eta: 8, sesso: 'F', scenario: 'Incidente parco giochi',
        descr: 'Piange e chiama la mamma. Escoriazione al ginocchio. Cammina.',
        sintomi: [
          ['person-walking', 'Cammina'],
          ['bandaid', 'Escoriazione minore'],
          ['chat-text', 'Cosciente, piange']
        ],
        cod: 'verde',
        spiega: 'Cammina da sola: codice VERDE. Sta benissimo per i parametri START, la situazione richiede conforto e medicazione non urgente.' },

      { eta: 45, sesso: 'M', scenario: 'Incidente ferroviario',
        descr: 'A terra, non cammina. Respira 14/min. Polso radiale assente. Non risponde agli ordini.',
        sintomi: [
          ['x-lg', 'Non cammina'],
          ['lungs', 'Respiro: 14/min'],
          ['heart', 'Polso radiale: assente'],
          ['x-circle', 'Non risponde ad ordini']
        ],
        cod: 'rosso',
        spiega: 'Regola 4: polso radiale assente (pressione bassa) = ROSSO. La vittima è in shock, necessita intervento immediato.' },

      { eta: 28, sesso: 'F', scenario: 'Terremoto',
        descr: 'Estratta dalle macerie, non cammina per schiacciamento bacino. Respira 22/min, polso presente, risponde correttamente quando le si chiede come si chiama.',
        sintomi: [
          ['x-lg', 'Non cammina'],
          ['lungs', 'Respiro: 22/min (normale)'],
          ['heart-pulse', 'Polso radiale: presente'],
          ['chat-text', 'Risponde ad ordini: SÌ']
        ],
        cod: 'giallo',
        spiega: 'Parametri tutti compensati: la lesione è grave ma il paziente regge. Codice GIALLO, da rivalutare spesso.' },

      { eta: 63, sesso: 'M', scenario: 'Incendio condominio',
        descr: 'Soccorso da balcone, non cammina, respira 34/min con tosse catarrale, ustione al 15% sup. corporea. Polso presente.',
        sintomi: [
          ['x-lg', 'Non cammina'],
          ['lungs-fill', 'Respiro: 34/min (alto, con tosse)'],
          ['fire', 'Ustioni ~15%'],
          ['heart-pulse', 'Polso radiale: presente']
        ],
        cod: 'rosso',
        spiega: 'Respiro > 30/min: ROSSO. L\'ustione e la probabile inalazione fumo aggravano, ma la decisione START si ferma al primo criterio positivo.' },

      { eta: 17, sesso: 'M', scenario: 'Incidente stradale scooter',
        descr: 'Seduto a bordo strada, si tiene un braccio. Ha ancora il casco. Quando gli chiedi di spostarsi, si alza e cammina da solo, senza aiuto. Lucido e collaborante.',
        sintomi: [
          ['person-walking', 'Cammina autonomamente'],
          ['chat-text', 'Cosciente e collaborante']
        ],
        cod: 'verde',
        spiega: 'Cammina da sé: codice VERDE. Anche con probabile frattura del braccio, i parametri vitali non sono compromessi: può attendere.' },

      { eta: 80, sesso: 'F', scenario: 'Crollo tetto chiesa',
        descr: 'A terra, non cammina. Vie aeree ostruite da polvere e sangue. Dopo apertura manuale riprende a respirare, 8/min.',
        sintomi: [
          ['x-lg', 'Non cammina'],
          ['lungs-fill', 'Respiro dopo manovra: 8/min (molto lento)']
        ],
        cod: 'rosso',
        spiega: 'Regola 2: chi riprende a respirare solo dopo l\'apertura delle vie aeree è codice ROSSO. Un respiro così lento (8 al minuto) conferma che la situazione è grave: priorità massima.' },

      { eta: 12, sesso: 'M', scenario: 'Esercitazione antincendio scuola',
        descr: 'Evacuazione regolare, nessun sintomo. Chiede solo un sorso d’acqua. Cammina in fila.',
        sintomi: [
          ['person-walking', 'Cammina'],
          ['chat-text', 'Cosciente, nessun sintomo']
        ],
        cod: 'verde',
        spiega: 'Evacuato sano: codice VERDE. Nelle esercitazioni lo scopo del triage è verificare il metodo, non inventare pazienti critici.' },

      { eta: 52, sesso: 'M', scenario: 'Alluvione sottopasso',
        descr: 'Estratto dall’acqua, non cammina. Dopo tre manovre di apertura vie aeree non c’è respiro spontaneo.',
        sintomi: [
          ['x-lg', 'Non cammina'],
          ['lungs', 'Respiro: assente anche dopo apertura vie aeree']
        ],
        cod: 'nero',
        spiega: 'Regola 2: respiro assente dopo apertura manuale delle vie aeree = codice NERO. Nel triage di massa si passa oltre: la rianimazione singola bloccherebbe altri soccorsi.' },

      { eta: 26, sesso: 'F', scenario: 'Manifestazione, calca',
        descr: 'Trasportata fuori dalla folla, non cammina per vertigini. Respiro 22/min, polso presente, risponde a chi le parla.',
        sintomi: [
          ['x-lg', 'Non cammina (vertigini)'],
          ['lungs', 'Respiro: 22/min (normale)'],
          ['heart-pulse', 'Polso radiale: presente'],
          ['chat-text', 'Risponde lucidamente']
        ],
        cod: 'giallo',
        spiega: 'Non cammina ma tutti i parametri vitali sono nella norma: codice GIALLO (differibile). Da rivalutare finché stabile.' },

      { eta: 40, sesso: 'M', scenario: 'Terremoto, casa lesionata',
        descr: 'Non cammina per trauma arto inferiore. Respiro 12/min, polso radiale assente.',
        sintomi: [
          ['x-lg', 'Non cammina'],
          ['lungs', 'Respiro: 12/min'],
          ['heart', 'Polso radiale: assente']
        ],
        cod: 'rosso',
        spiega: 'Polso radiale assente (pressione sistolica bassa) = ROSSO. Shock circolatorio: priorità massima.' },

      { eta: 5, sesso: 'F', scenario: 'Esplosione bombola GPL',
        descr: 'Estratta dalle macerie, non cammina. Respira regolare 24/min, polso presente, risponde al nome ma ha occhi chiusi.',
        sintomi: [
          ['x-lg', 'Non cammina'],
          ['lungs', 'Respiro: 24/min'],
          ['heart-pulse', 'Polso radiale: presente'],
          ['chat-text', 'Risponde al nome']
        ],
        cod: 'giallo',
        spiega: 'Per i bambini piccoli esiste una variante del metodo, JumpSTART, con soglie del respiro diverse da quelle degli adulti (normale fra 15 e 45 atti al minuto). Qui respiro, polso e risposta sono nella norma: codice GIALLO, da rivalutare spesso.' }
    ];

    var intro = document.getElementById('intro'),
        game = document.getElementById('game'),
        endScreen = document.getElementById('end');
    var pazTitolo = document.getElementById('titolo-paz'),
        etaEl = document.getElementById('eta'),
        sessoEl = document.getElementById('sesso'),
        scenarioEl = document.getElementById('scenario'),
        descrEl = document.getElementById('descr'),
        sintomiWrap = document.getElementById('sintomi'),
        esito = document.getElementById('esito'),
        nextWrap = document.getElementById('next-wrap'),
        progressBar = document.getElementById('progress-bar'),
        idxCur = document.getElementById('idx-cur'),
        idxTot = document.getElementById('idx-tot'),
        scoreEl = document.getElementById('score');
    var btnCods = document.querySelectorAll('.btn-cod');
    // Dopo un cambio di schermata, per 400 ms nessun tocco arriva a pulsanti o
    // link: il secondo tocco di un doppio tocco cadrebbe su cio' che e' comparso
    // sotto il dito (la scena nuova, la schermata finale, i link a fondo pagina).
    var bloccoTocchi = 0;
    document.addEventListener('click', function (e) {
      if (Date.now() < bloccoTocchi) { e.preventDefault(); e.stopPropagation(); }
    }, true);
    function bloccaTocchi() { bloccoTocchi = Date.now() + 400; }
    var queue = [], idx = 0, score = 0, rossiOk = 0, erroriCritici = 0;
    // Doppio tocco (LIM): una risposta per paziente, un solo «Prossimo paziente»;
    // un tocco che arriva entro 400 ms dal cambio di schermata non conta.
    var risposto = false, prontoDa = 0, finito = false;

    function shuffle(a){ for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i];a[i]=a[j];a[j]=t;} return a; }

    function start(){
      intro.classList.add('hide'); endScreen.classList.add('hide'); game.classList.remove('hide');
      // Estrae 8 pazienti random dal pool ampio (era: tutti i 12 sempre nello
      // stesso ordine). Cosi' ogni partita e' un caso clinico diverso e
      // l'allenamento al metodo S.T.A.R.T. non diventa memorizzazione
      // sequenziale.
      queue = shuffle(PAZIENTI.slice()).slice(0, 8);
      idx = 0; score = 0; rossiOk = 0; erroriCritici = 0; finito = false;
      scoreEl.textContent = '0'; idxTot.textContent = queue.length;
      mostra();
    }

    function mostra(){
      var p = queue[idx];
      pazTitolo.textContent = 'Paziente n. ' + (idx + 1);
      etaEl.textContent = p.eta + ' anni';
      sessoEl.textContent = p.sesso === 'M' ? 'maschile' : 'femminile';
      scenarioEl.textContent = p.scenario;
      descrEl.textContent = p.descr;
      sintomiWrap.innerHTML = '';
      p.sintomi.forEach(function(s){
        var div = document.createElement('div');
        div.className = 'sintomo';
        div.innerHTML = '<i class="bi bi-' + s[0] + '"></i> ' + s[1];
        sintomiWrap.appendChild(div);
      });
      esito.classList.add('hide'); esito.classList.remove('ok','ko'); esito.innerHTML = '';
      nextWrap.classList.add('hide');
      btnCods.forEach(function(b){ b.disabled = false; b.classList.remove('scelto', 'giusto'); });
      risposto = false;
      prontoDa = Date.now() + 400;
      bloccaTocchi();
      if (window.GameCoach && window.GameCoach.clearHint) { window.GameCoach.clearHint(); }
      idxCur.textContent = idx + 1;
      progressBar.style.width = ((idx / queue.length) * 100) + '%';
    }

    function rispondi(cod, btn){
      if (risposto || Date.now() < prontoDa) return;
      risposto = true;
      var p = queue[idx];
      btnCods.forEach(function(b){ b.disabled = true; });
      if (btn) btn.classList.add('scelto');
      // il codice giusto resta riconoscibile sul pulsante (spunta), anche se hai sbagliato
      btnCods.forEach(function(b){ if (b.getAttribute('data-cod') === p.cod) b.classList.add('giusto'); });
      if (window.AudioSintetico) { if (cod === p.cod) window.AudioSintetico.dingPositivo(); else window.AudioSintetico.tonoNeutro(); }
      var CODNAMES = { rosso:'ROSSO', giallo:'GIALLO', verde:'VERDE', nero:'NERO' };
      if (cod === p.cod){
        score++; scoreEl.textContent = score;
        if (p.cod === 'rosso') rossiOk++;
        esito.classList.remove('ko'); esito.classList.add('ok');
        esito.innerHTML = '<strong><i class="bi bi-check-circle-fill me-1"></i>Corretto: ' + CODNAMES[p.cod] + '.</strong> ' + p.spiega;
        if (window.GameCoach && window.GameCoach.clearHint) { window.GameCoach.clearHint(); }
      } else {
        if (p.cod === 'rosso' && (cod === 'verde' || cod === 'giallo')) erroriCritici++;
        esito.classList.remove('ok'); esito.classList.add('ko');
        esito.innerHTML = '<strong><i class="bi bi-x-circle-fill me-1"></i>Sbagliato.</strong> Tu hai scelto <strong>' + CODNAMES[cod] + '</strong>, il codice corretto era <strong>' + CODNAMES[p.cod] + '</strong>. ' + p.spiega;
        // Layer 3: hint contestuale con criterio START
        if (window.GameCoach && window.GameCoach.hint) {
          var TIPS = {
            'rosso':  'ROSSO = pericolo di vita immediato (respira male, polso radiale assente, non risponde). Sul campo si tratta per primo.',
            'giallo': 'GIALLO = grave ma stabile: viene trattato dopo i rossi. Parametri compensati ma lesione importante.',
            'verde':  'VERDE = lieve, cammina e parla: viene trattato dopo rossi e gialli, ma va comunque registrato.',
            'nero':   'NERO = deceduto o non recuperabile sul campo. Si annota e si passa al prossimo paziente.'
          };
          window.GameCoach.hint(TIPS[p.cod] || 'Rivedi il metodo START sui Consigli (bottone sopra).', 'https://www.protezionecivilegenzano.it/cosa-fare-adesso/');
        }
      }
      esito.classList.remove('hide');
      nextWrap.classList.remove('hide');
    }

    function next(){
      if (!risposto || Date.now() < prontoDa) return;
      risposto = false;
      idx++;
      if (idx >= queue.length) fine();
      else mostra();
    }

    function fine(){
      if (finito) return;
      finito = true;
      bloccaTocchi();
      game.classList.add('hide'); endScreen.classList.remove('hide');
      progressBar.style.width = '100%';
      document.getElementById('end-score').textContent = score + '/' + queue.length;
      document.getElementById('end-rossi').textContent = rossiOk;
      document.getElementById('end-err').textContent = erroriCritici;
      var msg;
      if (erroriCritici === 0 && score >= queue.length - 1) msg = 'Eccellente. Hai riconosciuto tutti i rossi senza sottovalutazioni: su un campo reale avresti dato la priorità giusta.';
      else if (erroriCritici === 0) msg = 'Bene: nessun errore critico. Qualche classificazione fra giallo e verde può ancora essere affinata.';
      else if (erroriCritici <= 1) msg = 'Attenzione: un paziente critico è stato sottovalutato. Il metodo START previene proprio questo — ripassa i criteri.';
      else msg = 'Diversi errori critici. Il triage protegge la vita di chi è più grave: riprova concentrandoti sul respiro (>30/min) e sul polso radiale.';
      document.getElementById('end-msg').textContent = msg;
      if (window.GiochiUtil) window.GiochiUtil.salvaEMostraAttestato('triage-start', score, queue.length, '#end');
    }

    document.getElementById('start-btn').addEventListener('click', start);
    document.getElementById('restart-btn').addEventListener('click', start);
    document.getElementById('next-btn').addEventListener('click', next);
    btnCods.forEach(function(b){ b.addEventListener('click', function(){ rispondi(b.getAttribute('data-cod'), b); }); });
  })();
  
