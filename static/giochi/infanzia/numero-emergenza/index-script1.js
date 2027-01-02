  (function(){
    var TARGET = ['1','1','2'];
    var STORIE = [
      { emo: '🔥', titolo: 'Vedi del fuoco!', desc: 'In cucina la pentola sta facendo fumo. Nessun grande può aiutarti. Chi chiami?', completato: 'Bravissimo! Hai chiamato i pompieri per il fuoco.' },
      { emo: '🤕', titolo: 'La nonna è caduta', desc: 'La nonna è scivolata e si è fatta male alla gamba. Non riesce ad alzarsi. Chi chiami?', completato: 'Perfetto! Hai chiamato il 112: la centrale manda l\'aiuto giusto per la nonna.' },
      { emo: '🌊', titolo: 'Tanta acqua per strada!', desc: 'Sta piovendo fortissimo. Per strada c\'è tanta acqua e una macchina è in difficoltà. Chi chiami?', completato: 'Bravissimo! Hai chiamato i soccorsi per la pioggia forte.' },
      { emo: '🏠', titolo: 'Fumo dalla casa vicina', desc: 'Vedi tanto fumo uscire dalla finestra della casa vicina. Nessun grande può aiutarti. Chi chiami?', completato: 'Perfetto! Hai chiamato il 112: arrivano i pompieri.' },
      { emo: '💨', titolo: 'Odore di gas in cucina', desc: 'Senti un forte odore di gas in cucina. Mamma e papà non ci sono. Non toccare niente, esci di casa e cerca un adulto. Chi si chiama?', completato: 'Bravissimo! Non tocchi niente, esci e chiami il 112 da fuori: i pompieri sanno cosa fare con il gas.' },
      { emo: '🌳', titolo: 'Albero caduto in strada', desc: 'C\'è stato vento fortissimo e un albero è caduto sulla strada davanti a casa. Nessuno può passare. Chi chiami?', completato: 'Perfetto! Hai chiamato il 112: mandano l\'aiuto giusto per liberare la strada.' },
      { emo: '😵', titolo: 'Il nonno si sente male', desc: 'Il nonno è seduto sul divano, fa molto caldo. Diventa pallido e dice che gli gira la testa. Chi chiami?', completato: 'Bravissimo! Hai chiamato il 112: con il caldo gli anziani possono stare male e la centrale manda l\'aiuto giusto.' },
    ];

    var scenario = document.getElementById('scenario');
    var phoneWrap = document.getElementById('phone-wrap');
    var nextStory = document.getElementById('next-story');
    var endScreen = document.getElementById('end');
    var levelBadge = document.getElementById('level-badge');
    var levelBadge2 = document.getElementById('level-badge-2');
    var scenEmo = document.getElementById('scen-emo');
    var scenTitolo = document.getElementById('scen-titolo');
    var scenDesc = document.getElementById('scen-desc');
    var nextMsg = document.getElementById('next-msg');
    var screen = document.getElementById('screen');
    var message = document.getElementById('message');
    var keys = document.querySelectorAll('.key');
    var digits = [];
    var step = 0;
    var errors = 0;
    var storiaIdx = 0;
    // Doppio tocco: dopo ogni cambio di schermata i tocchi si ignorano per un attimo,
    // così il secondo tocco non preme il pulsante che compare sotto il dito.
    var sbloccoAl = 0;
    function pausa(ms){ sbloccoAl = Date.now() + ms; }
    function inPausa(){ return Date.now() < sbloccoAl; }
    var chiamataFatta = false;

    function highlightNext() {
      keys.forEach(function(k){ k.classList.remove('active-hint'); });
      if (step < TARGET.length) {
        var next = TARGET[step];
        document.querySelector('.key[data-n="'+next+'"]').classList.add('active-hint');
      } else {
        document.querySelector('.key[data-n="call"]').classList.add('active-hint');
      }
    }

    function refresh() {
      screen.textContent = digits.length ? digits.join(' ') : '---';
    }

    function mostraScenario(){
      var s = STORIE[storiaIdx];
      scenEmo.textContent = s.emo;
      scenTitolo.textContent = s.titolo;
      scenDesc.textContent = s.desc;
      var label = 'Storia ' + (storiaIdx + 1) + ' di ' + STORIE.length;
      levelBadge.textContent = label;
      levelBadge2.textContent = label;
      scenario.classList.remove('hide');
      phoneWrap.classList.add('hide');
      nextStory.classList.add('hide');
      endScreen.classList.add('hide');
      pausa(600);
    }

    function avviaTelefono(){
      if (inPausa() || scenario.classList.contains('hide')) return;
      pausa(600);
      chiamataFatta = false;
      digits = []; step = 0;
      refresh();
      message.textContent = 'Tocca il tasto che lampeggia!';
      scenario.classList.add('hide');
      phoneWrap.classList.remove('hide');
      highlightNext();
      if (window.AudioSintetico) window.AudioSintetico.init();
    }

    keys.forEach(function(k){
      k.addEventListener('click', function(){
        if (inPausa() || chiamataFatta) return;
        var n = k.dataset.n;
        if (window.AudioSintetico) window.AudioSintetico.init();
        if (n === 'clear') {
          digits = []; step = 0; refresh(); highlightNext();
          message.textContent = 'Ricomincia: tocca il tasto che lampeggia.';
          return;
        }
        if (n === 'call') {
          if (digits.join('') === '112') { chiamataFatta = true; chiamataRiuscita(); }
          else {
            message.textContent = 'Ops! Premi prima 1, 1, 2 e poi Chiama.';
            if (window.AudioSintetico) window.AudioSintetico.tonoNeutro();
          }
          return;
        }
        if (step >= TARGET.length) return;
        if (n === TARGET[step]) {
          digits.push(n); step++; refresh();
          if (window.AudioSintetico) window.AudioSintetico.tono({freq: 440 + step*100, durata: 0.15, gain: 0.18});
          message.textContent = step === TARGET.length ? 'Perfetto! Ora tocca il pulsante verde Chiama.' : 'Giusto! Continua.';
          highlightNext();
        } else {
          errors++;
          message.textContent = 'Quasi! Tocca il tasto che lampeggia.';
          if (window.AudioSintetico) window.AudioSintetico.tonoNeutro();
        }
      });
    });

    function chiamataRiuscita(){
      if (window.AudioSintetico) window.AudioSintetico.dingPositivo();
      pausa(600);
      var s = STORIE[storiaIdx];
      if (storiaIdx < STORIE.length - 1) {
        nextMsg.textContent = s.completato;
        phoneWrap.classList.add('hide');
        nextStory.classList.remove('hide');
      } else {
        finish();
      }
    }

    function finish() {
      phoneWrap.classList.add('hide');
      nextStory.classList.add('hide');
      endScreen.classList.remove('hide');
      var punti = Math.max(1, STORIE.length * 3 - errors);
      if (window.GiochiUtil) window.GiochiUtil.salvaEMostraAttestato('numero-emergenza', punti, STORIE.length * 3, '#end');
    }

    document.getElementById('scen-go').addEventListener('click', avviaTelefono);
    document.getElementById('btn-next-story').addEventListener('click', function(){
      if (inPausa() || nextStory.classList.contains('hide') || storiaIdx >= STORIE.length - 1) return;
      storiaIdx++;
      mostraScenario();
    });

    document.getElementById('restart').addEventListener('click', function(){
      if (inPausa() || endScreen.classList.contains('hide')) return;
      storiaIdx = 0; errors = 0;
      mostraScenario();
    });

    mostraScenario();
  })();
  
