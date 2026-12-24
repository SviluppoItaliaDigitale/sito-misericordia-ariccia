  (function(){
    // 25 scene divise in 5 round da 5 — difficolta' crescente. Round 4
    // tema "Tina aiuta gli altri" introduce solidarieta' e empatia.
    // Round 5 tema "Come aiuto a casa" introduce gesti di prevenzione domestici.
    var ROUND_1 = [
      { emoji: '🔥', q: 'Vedi il fuoco. Tocchi con le mani?', si: false, tip: 'Giusto! Il fuoco scotta, non si tocca.' },
      { emoji: '📞', q: 'Se c\'è pericolo, chiami il 112?', si: true, tip: 'Bravissimo! Il 112 è il numero per chiedere aiuto.' },
      { emoji: '⛑️', q: 'Metti il casco quando vai in bici?', si: true, tip: 'Esatto! Il casco protegge la testa.' },
      { emoji: '🚒', q: 'Arrivano i pompieri. Corri in mezzo alla strada?', si: false, tip: 'No! Lascia passare i soccorritori.' },
      { emoji: '🐕', q: 'Un cane che non conosci si avvicina. Lo accarezzi senza chiedere?', si: false, tip: 'No! Chiedi sempre prima al padrone.' }
    ];
    var ROUND_2 = [
      { emoji: '🌧️', q: 'Piove tanto. Vai a giocare vicino al fiume?', si: false, tip: 'No! Quando piove tanto, stai lontano dai fiumi.' },
      { emoji: '🧯', q: 'Un adulto spegne un piccolo fuoco con l\'estintore. Lo guardi da lontano?', si: true, tip: 'Sì! Restare lontano è la scelta giusta.' },
      { emoji: '🏠', q: 'C\'è un terremoto. Ti metti sotto il tavolo resistente?', si: true, tip: 'Sì! Sotto un tavolo robusto sei più al sicuro.' },
      { emoji: '🚨', q: 'Senti un allarme: devi nasconderti senza dirlo a nessuno?', si: false, tip: 'No! Chiama sempre un grande vicino a te.' },
      { emoji: '🚪', q: 'C\'è fumo in casa. Esci con un grande usando le scale?', si: true, tip: 'Sì! Si esce dalle scale, mai con l\'ascensore.' }
    ];
    var ROUND_3 = [
      { emoji: '⛈️', q: 'C\'è un temporale forte. Stai sotto un albero alto?', si: false, tip: 'No! L\'albero attira i fulmini. Vai dentro casa.' },
      { emoji: '💨', q: 'Tira tantissimo vento. Resti vicino alle finestre aperte?', si: false, tip: 'No! Chiudi le finestre e stai lontano dai vetri.' },
      { emoji: '🦴', q: 'La nonna è caduta. Provi ad alzarla da solo?', si: false, tip: 'No! Chiama un grande e poi chiamate il 112.' },
      { emoji: '📱', q: 'Il telefonino fa un suono speciale: è IT-alert. Chiami subito un grande?', si: true, tip: 'Sì! Il grande legge il messaggio e ti dice cosa fare.' },
      { emoji: '🎒', q: 'A scuola facciamo l\'esercitazione. Tu prendi tutto il tuo zaino?', si: false, tip: 'No! Vai subito al punto di raccolta senza fermarti.' }
    ];
    // Round 4: tema "Tina aiuta gli altri" — solidarieta' e cura dei piu'
    // fragili (anziani, bambini piccoli, animali). Presenta scelte di
    // empatia coerenti con il volontariato di Protezione Civile.
    var ROUND_4 = [
      { emoji: '👵', q: 'La nonna del piano sopra non scende le scale per la spesa. Le porti su tu il pacco?', si: true, tip: 'Sì! Aiutare gli anziani è una cosa bellissima dei volontari.' },
      { emoji: '👶', q: 'In autobus c\'è una mamma con il bebè e nessun posto. Le offri il tuo posto?', si: true, tip: 'Sì! Cedere il posto a chi ne ha più bisogno è gentilezza.' },
      { emoji: '🐱', q: 'Un gatto è bloccato sull\'albero più alto. Sali tu a prenderlo?', si: false, tip: 'No! Chiama un grande, poi i pompieri (112). Tu non sali sull\'albero.' },
      { emoji: '🩹', q: 'Un compagno è caduto e si è fatto male a un ginocchio. Vai subito a chiamare la maestra?', si: true, tip: 'Sì! Avvisare un adulto è la prima cosa da fare quando uno si fa male.' },
      { emoji: '💧', q: 'Un anziano del paese sta male per il caldo. Gli porti un bicchiere d\'acqua e chiami un grande?', si: true, tip: 'Sì! Gli anziani con il caldo possono stare male: acqua e adulto subito.' }
    ];
    // Round 5: tema "Come aiuto a casa" — gesti quotidiani di prevenzione
    // dentro casa che un bambino può fare insieme a un adulto.
    var ROUND_5 = [
      { emoji: '🔌', q: 'Vedi un filo elettrico rotto a terra. Lo tocchi per provare ad aggiustarlo?', si: false, tip: 'No! Mai toccare i fili rotti: chiama subito un grande.' },
      { emoji: '💡', q: 'Esci da una stanza. Spegni la luce per non sprecare energia?', si: true, tip: 'Sì! Spegnere la luce aiuta tutti e protegge il pianeta.' },
      { emoji: '🧴', q: 'Trovi una bottiglia con il teschio disegnato sopra. La bevi se hai sete?', si: false, tip: 'No! Il teschio vuol dire VELENO. Mai bere bottiglie sconosciute.' },
      { emoji: '🚿', q: 'Mentre ti lavi i denti, lasci l\'acqua aperta tutto il tempo?', si: false, tip: 'No! Chiudi l\'acqua: si risparmia tanta acqua preziosa.' },
      { emoji: '🚨', q: 'Senti il suono dell\'allarme antincendio a casa. Chiami subito un grande?', si: true, tip: 'Sì! Avvisi un adulto e seguite insieme il piano di fuga.' }
    ];
    var ROUNDS = [ROUND_1, ROUND_2, ROUND_3, ROUND_4, ROUND_5];

    var intro = document.getElementById('intro'),
        game = document.getElementById('game'),
        end = document.getElementById('end'),
        emoji = document.getElementById('emoji'),
        question = document.getElementById('question'),
        feedback = document.getElementById('feedback'),
        starsEl = document.getElementById('stars'),
        starsFinal = document.getElementById('stars-final'),
        endMsg = document.getElementById('end-msg');
    var btnSi = document.getElementById('btn-si'),
        btnNo = document.getElementById('btn-no');
    var levelBadge = document.getElementById('level-badge');
    var roundUp = document.getElementById('round-up');
    var roundUpTitolo = document.getElementById('round-up-titolo');
    var roundUpMsg = document.getElementById('round-up-msg');
    var idx = 0, stars = 0, queue = [], roundIdx = 0;
    // Doppio tocco sul pulsante che avvia una partita, un livello o un round: il secondo tocco
    // non deve finire sulla risposta che compare sotto il dito. Per mezzo secondo si ignora.
    var sbloccoAl = 0;

    function shuffle(a){ for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i];a[i]=a[j];a[j]=t;} return a; }

    function avviaRound(){
      intro.classList.add('hide');
      end.classList.add('hide');
      roundUp.classList.add('hide');
      game.classList.remove('hide');
      queue = shuffle(ROUNDS[roundIdx].slice());
      idx = 0;
      sbloccoAl = Date.now() + 500;
      levelBadge.textContent = 'Round ' + (roundIdx + 1) + ' di ' + ROUNDS.length;
      show();
      if (window.AudioSintetico) window.AudioSintetico.init();
    }

    function start(){
      // Doppio tocco su «Iniziamo» o «Ancora»: la partita parte una volta sola.
      if (!game.classList.contains('hide')) return;
      roundIdx = 0; stars = 0;
      starsEl.textContent = '0';
      avviaRound();
    }

    function show(){
      var s = queue[idx];
      emoji.textContent = s.emoji;
      question.textContent = s.q;
      feedback.textContent = '';
      btnSi.disabled = false; btnNo.disabled = false;
      btnSi.classList.remove('correct','wrong');
      btnNo.classList.remove('correct','wrong');
      if (window.GameCoach && window.GameCoach.clearHint) { window.GameCoach.clearHint(); }
    }

    var inPassaggio = false;
    function answer(val){
      if (inPassaggio || Date.now() < sbloccoAl) return;
      inPassaggio = true;
      var s = queue[idx];
      var correct = (val === s.si);
      btnSi.disabled = true; btnNo.disabled = true;
      var btn = val ? btnSi : btnNo;
      if (correct){
        btn.classList.add('correct');
        stars++;
        starsEl.textContent = stars;
        feedback.style.color = '#0f5132';
        feedback.innerHTML = '✅ ' + s.tip;
        if (window.InfInVista) window.InfInVista(feedback);
        if (window.AudioSintetico) window.AudioSintetico.dingPositivo();
      } else {
        btn.classList.add('wrong');
        feedback.style.color = '#8B1F2E';
        // Risposta sbagliata: il consiglio comincia con «Sì!», «No!», «Giusto!»...
        // scritti per chi ha risposto bene. Qui si dice prima la risposta giusta
        // e si toglie quella prima parola, che altrimenti sembrerebbe una conferma.
        feedback.innerHTML = '🐢 La risposta giusta è <strong>' + (s.si ? 'SÌ' : 'NO') + '</strong>. ' +
          s.tip.replace(/^(Sì|No|Giusto|Esatto|Bravissimo)! */, '');
        if (window.InfInVista) window.InfInVista(feedback);
        if (window.AudioSintetico) window.AudioSintetico.tonoNeutro();
        if (window.GameCoach && window.GameCoach.hint) {
          window.GameCoach.hint('In emergenza: stai calmo, scegli il posto più sicuro, chiedi aiuto a un adulto. Se serve, chiama il 1-1-2.', 'https://www.protezionecivilegenzano.it/cosa-fare-adesso/');
        }
      }
      setTimeout(function(){
        inPassaggio = false;
        idx++;
        if (idx >= queue.length) fineRound();
        else show();
      }, 2200);
    }

    function fineRound(){
      if (roundIdx < ROUNDS.length - 1) {
        game.classList.add('hide');
        roundUp.classList.remove('hide');
        roundUpTitolo.textContent = 'Round ' + (roundIdx + 1) + ' superato!';
        roundUpMsg.textContent = 'Tina è contenta. Pronto per il round ' + (roundIdx + 2) + '?';
        if (window.AudioSintetico){
          window.AudioSintetico.tono({freq:523,durata:.15});
          setTimeout(function(){ window.AudioSintetico.tono({freq:659,durata:.15}); },180);
        }
      } else {
        finish();
      }
    }

    function finish(){
      game.classList.add('hide');
      roundUp.classList.add('hide');
      end.classList.remove('hide');
      var totale = ROUNDS.reduce(function(s, r){ return s + r.length; }, 0);
      var out = '';
      for (var i=0;i<totale;i++) out += (i < stars ? '<span class="on">★</span>' : '<span>★</span>');
      starsFinal.innerHTML = out;
      endMsg.textContent = stars >= totale - 2 ? 'Tina è fierissima di te!' : 'Bravo, continua così!';
      if (window.GiochiUtil) window.GiochiUtil.salvaEMostraAttestato('tartaruga-saggia', stars, totale, '#end');
    }

    document.getElementById('start-btn').addEventListener('click', start);
    document.getElementById('restart').addEventListener('click', start);
    document.getElementById('next-round').addEventListener('click', function(){
      // Doppio tocco: il secondo tocco non deve saltare un round né cercarne uno che non esiste.
      if (roundUp.classList.contains('hide') || roundIdx >= ROUNDS.length - 1) return;
      roundIdx++;
      avviaRound();
    });
    btnSi.addEventListener('click', function(){ answer(true); });
    btnNo.addEventListener('click', function(){ answer(false); });
  })();
  
