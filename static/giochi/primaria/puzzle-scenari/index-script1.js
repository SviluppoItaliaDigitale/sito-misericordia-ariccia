  (function(){
    var SCENARI = [
      {
        id: 'terremoto',
        titolo: 'Terremoto a scuola',
        desc: 'La terra trema durante la lezione: qual è la sequenza corretta delle azioni?',
        passi: [
          'Appena senti la scossa, riparati sotto il banco e copri testa e collo con le braccia.',
          'Resta sotto il banco finché la scossa non è finita: non uscire di corsa.',
          'Quando la maestra lo dice, mettiti in fila senza prendere lo zaino.',
          'Segui la maestra verso il punto di raccolta all\'aperto, usando le scale e mai l\'ascensore.',
          'Al punto di raccolta rispondi all\'appello così sanno che stai bene.'
        ]
      },
      {
        id: 'alluvione',
        titolo: 'Alluvione in casa',
        desc: 'L’acqua comincia a entrare. Gas e corrente li chiude solo un adulto, se può farlo senza rischi: tu non toccare impianti e apparecchi. Che cosa fai?',
        passi: [
          'Avvisa subito un adulto che è con te; non scendere per cercarlo.',
          'Raggiungi subito i piani alti, senza usare l’ascensore.',
          'Una volta al sicuro, se siete in pericolo o bloccati, chiama o fai chiamare il 112.',
          'Poi resta in alto: non scendere in cantina o in garage, nemmeno per prendere qualcosa.',
          'Infine segui le indicazioni dei soccorritori e non tornare nelle zone allagate.'
        ]
      },
      {
        id: 'incendio',
        titolo: 'Incendio in casa: uscita libera',
        desc: 'Vedi del fumo in una stanza, ma hai una via di uscita libera e sicura. Qual è la sequenza?',
        passi: [
          'Avvisa subito un adulto gridando "Fuoco!".',
          'Prima di muoverti, guarda quale percorso è libero: non attraversare fumo o fiamme.',
          'Poi esci senza fermarti a prendere nulla e non usare l’ascensore.',
          'Da un luogo sicuro chiama o fai chiamare il 112.',
          'Aspetta i soccorsi lontano dall’edificio e non rientrare.'
        ]
      },
      {
        id: 'incendio-uscita-bloccata',
        titolo: 'Incendio in casa: uscita bloccata',
        desc: 'Il fumo invade scale e corridoi: non puoi uscire senza attraversarlo. Qual è la sequenza?',
        passi: [
          'Avvisa subito un adulto che è con te: non entrare nel fumo.',
          'Vai in una stanza senza fumo, solo se ci arrivi senza attraversarlo, e chiudi la porta.',
          'Chiama o fai chiamare subito il 112 e spiega dove siete; non aspettare.',
          'Dopo la telefonata, se puoi farlo in sicurezza, fatti vedere dalla finestra senza sporgerti.',
          'Infine resta al riparo fino all’arrivo dei soccorritori e segui le loro istruzioni.'
        ]
      },
      {
        id: 'vento-forte',
        titolo: 'Vento forte sul Lazio',
        desc: 'Allerta arancione vento: qual è la sequenza corretta?',
        passi: [
          'Controlla il bollettino sul sito del Comune o del Centro Funzionale Regionale.',
          'Chiudi tutte le finestre, anche quelle dietro le persiane.',
          'Prima che il vento diventi forte, un adulto mette al riparo gli oggetti solo se può farlo senza rischi.',
          'Resta in casa e stai lontano da finestre, vetrate e cartelloni esterni.',
          'Se devi uscire, evita parchi alberati e zone con cantieri o gru.'
        ]
      },
      {
        id: 'ondata-calore',
        titolo: 'Ondata di calore (38 gradi)',
        desc: 'Il bollettino sulle ondate di calore segna il livello più alto: qual è la sequenza corretta per stare al sicuro?',
        passi: [
          'Controlla il bollettino del Ministero della Salute o del Comune.',
          'Bevi acqua spesso, anche se non hai sete.',
          'Non uscire tra le 11 e le 18: il sole picchia di più.',
          'Chiudi tapparelle e tende sul lato esposto al sole nelle ore calde.',
          'Chiedi a un adulto di controllare le persone fragili senza esporsi al caldo.'
        ]
      },
      {
        id: 'blackout',
        titolo: 'Blackout esteso',
        desc: 'È andata via la luce e non torna: qual è la sequenza giusta?',
        passi: [
          'Un adulto, se può farlo in sicurezza, stacca i grandi elettrodomestici per evitare picchi al ritorno.',
          'Usa la torcia a pile: niente candele in giro per casa (rischio incendio).',
          'Apri il frigo solo quando serve: se resta chiuso, il cibo si conserva per molte ore.',
          'Se hai una radio a pile, ascolta gli aggiornamenti del Comune.',
          'Se il blackout dura tante ore, segui le indicazioni del Comune: se serve, dice dove trovare assistenza.'
        ]
      }
    ];

    var selectScreen = document.getElementById('select-screen'),
        gameScreen = document.getElementById('game-screen'),
        endScreen = document.getElementById('end-screen'),
        scenarioList = document.getElementById('scenario-list'),
        stepList = document.getElementById('step-list'),
        gameTitle = document.getElementById('game-title'),
        gameDesc = document.getElementById('game-desc'),
        feedback = document.getElementById('feedback'),
        doneCount = document.getElementById('done-count'),
        doneTotal = document.getElementById('done-total'),
        endMsg = document.getElementById('end-msg');

    var current = null, completed = 0, totalScore = 0, totalMax = 0;
    var completedIds = {};

    function shuffle(a){ for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i];a[i]=a[j];a[j]=t;} return a; }

    function renderList(){
      inPassaggio = false;
      selectScreen.classList.remove('hide');
      gameScreen.classList.add('hide');
      endScreen.classList.add('hide');
      scenarioList.innerHTML = '';
      SCENARI.forEach(function(s){
        var card = document.createElement('div');
        card.className = 'scenario-card';
        var doneMark = completedIds[s.id] ? ' <span class="badge bg-success">fatto</span>' : '';
        card.innerHTML = '<h3>' + s.titolo + doneMark + '</h3><p>' + s.desc + '</p>';
        card.style.cursor = 'pointer';
        card.tabIndex = 0;
        card.setAttribute('role','button');
        card.addEventListener('click', function(){ start(s); });
        card.addEventListener('keydown', function(e){ if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); start(s); } });
        scenarioList.appendChild(card);
      });
      doneTotal.textContent = SCENARI.length;
    }

    function start(s){
      current = s;
      inPassaggio = false;
      selectScreen.classList.add('hide');
      gameScreen.classList.remove('hide');
      endScreen.classList.add('hide');
      gameTitle.textContent = s.titolo;
      gameDesc.textContent = s.desc;
      feedback.classList.add('hide');
      var ordine = s.passi.map(function(p, i){ return { text: p, correctIndex: i }; });
      // Mix finché non è diverso dall'originale
      var tries = 0;
      do { ordine = shuffle(ordine); tries++; } while (tries < 5 && ordine.every(function(o, i){ return o.correctIndex === i; }));
      stepList.innerHTML = '';
      ordine.forEach(function(p, i){
        var li = document.createElement('li');
        li.className = 'step-item';
        li.draggable = true;
        li.dataset.correct = p.correctIndex;
        li.innerHTML = ''
          + '<span class="num-pos" aria-hidden="true">' + (i+1) + '</span>'
          + '<span class="step-text">' + p.text + '</span>'
          + '<span class="move-btns">'
          + '<button type="button" class="up" aria-label="Sposta su"><i class="bi bi-chevron-up"></i></button>'
          + '<button type="button" class="down" aria-label="Sposta giù"><i class="bi bi-chevron-down"></i></button>'
          + '</span>';
        li.querySelector('.up').addEventListener('click', function(){ moveUp(li); });
        li.querySelector('.down').addEventListener('click', function(){ moveDown(li); });
        attachDrag(li);
        stepList.appendChild(li);
      });
      renumber();
    }

    function renumber(){
      var items = stepList.querySelectorAll('.step-item');
      items.forEach(function(it, i){ it.querySelector('.num-pos').textContent = i+1; });
    }

    function moveUp(li){
      if (inPassaggio) return;
      var prev = li.previousElementSibling;
      if (prev) { stepList.insertBefore(li, prev); renumber(); }
    }
    function moveDown(li){
      if (inPassaggio) return;
      var next = li.nextElementSibling;
      if (next) { stepList.insertBefore(next, li); renumber(); }
    }

    var dragEl = null;
    function attachDrag(li){
      li.addEventListener('dragstart', function(e){
        dragEl = li; li.classList.add('dragging');
        e.dataTransfer.effectAllowed = 'move';
      });
      li.addEventListener('dragend', function(){ li.classList.remove('dragging'); dragEl = null; renumber(); });
      li.addEventListener('dragover', function(e){
        e.preventDefault();
        if (!dragEl || dragEl === li) return;
        var rect = li.getBoundingClientRect();
        var after = (e.clientY - rect.top) / rect.height > 0.5;
        if (after) stepList.insertBefore(dragEl, li.nextElementSibling);
        else stepList.insertBefore(dragEl, li);
      });
    }

    // Doppio tocco: dopo una sequenza giusta «Controlla» non conta due volte
    // lo stesso scenario e la schermata successiva parte una volta sola.
    var inPassaggio = false;
    function suono(giusta){
      if (!window.AudioSintetico) return;
      if (giusta) window.AudioSintetico.dingPositivo(); else window.AudioSintetico.tonoNeutro();
    }

    document.getElementById('check-btn').addEventListener('click', function(){
      if (inPassaggio || !current) return;
      var items = stepList.querySelectorAll('.step-item');
      var right = 0;
      items.forEach(function(it, i){
        it.classList.remove('correct','wrong');
        if (+it.dataset.correct === i) { it.classList.add('correct'); right++; }
        else it.classList.add('wrong');
      });
      if (right === items.length){
        feedback.className = 'feedback-msg ok';
        feedback.innerHTML = '<i class="bi bi-check-circle-fill me-1"></i> Perfetto! Sequenza corretta!';
        feedback.classList.remove('hide');
        inPassaggio = true;
        suono(true);
        totalScore += items.length;
        totalMax += items.length;
        if (!completedIds[current.id]) { completed++; completedIds[current.id] = true; }
        var scena = current;
        setTimeout(function(){ if (inPassaggio && current === scena) finish(); }, 1600);
      } else {
        suono(false);
        feedback.className = 'feedback-msg ko';
        feedback.innerHTML = '<i class="bi bi-exclamation-triangle-fill me-1"></i> ' + right + (right === 1 ? ' passo giusto' : ' passi giusti') + ' su ' + items.length + '. Riprova a sistemare quelli in rosso!';
        feedback.classList.remove('hide');
      }
    });

    document.getElementById('back-btn').addEventListener('click', renderList);

    function finish(){
      inPassaggio = false;
      if (completed >= SCENARI.length){
        gameScreen.classList.add('hide');
        endScreen.classList.remove('hide');
        // Schermata finale in vista: sulla LIM restava sopra lo schermo.
        if (endScreen.scrollIntoView) endScreen.scrollIntoView({ block: 'start' });
        doneCount.textContent = completed;
        endMsg.textContent = 'Hai completato tutti gli scenari! Sei un vero volontario in erba.';
        if (window.GiochiUtil) window.GiochiUtil.salvaEMostraAttestato('puzzle-scenari', totalScore, totalMax, '#end-screen');
      } else {
        renderList();
      }
    }

    document.getElementById('another').addEventListener('click', renderList);

    renderList();
  })();
  
