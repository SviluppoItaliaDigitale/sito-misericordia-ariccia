  (function(){
    var ICONE_TOTALI = [
      { img: '/giochi/comune/pittogrammi/arasaac/ambulanza.png', alt: 'Ambulanza bianca con la croce rossa e la luce sul tetto', lbl: 'ambulanza',  perche: "L'ambulanza porta in ospedale chi sta male." },
      { img: '/giochi/comune/pittogrammi/arasaac/camion-pompieri.png', alt: 'Camion rosso dei pompieri con la scala e la manichetta arrotolata', lbl: 'pompieri',   perche: 'I pompieri spengono il fuoco e salvano le persone.' },
      { img: '/giochi/comune/pittogrammi/arasaac/casco.png', alt: 'Casco giallo di protezione', lbl: 'casco',     perche: 'Il casco protegge la testa dei volontari.' },
      { img: '/giochi/comune/pittogrammi/arasaac/torcia.png', alt: 'Torcia grigia con la lampadina accesa', lbl: 'torcia',     perche: 'La torcia fa luce quando manca la corrente.' },
      { img: '/giochi/comune/pittogrammi/iso7010/estintore.svg', alt: 'Cartello rosso con l\'estintore e la fiamma', lbl: 'estintore',  perche: "L'estintore spegne le piccole fiamme. Solo i grandi lo usano." },
      { img: '/giochi/comune/pittogrammi/arasaac/auto-polizia.png', alt: 'Auto della polizia bianca e azzurra con la luce sul tetto', lbl: 'polizia',    perche: 'La polizia aiuta a tenere tutti al sicuro.' },
      { img: '/giochi/comune/pittogrammi/iso7010/pericolo-generico.svg', alt: 'Triangolo giallo con il punto esclamativo', lbl: 'attenzione', perche: 'Il triangolo giallo dice: stai attento, c\'è un pericolo!' },
      { img: '/giochi/comune/pittogrammi/iso7010/uscita-emergenza-destra.svg', alt: 'Cartello verde dell\'uscita di emergenza: una persona corre verso la porta', lbl: 'uscita',     perche: "L'uscita di emergenza è la strada per uscire in sicurezza." },
      { img: '/giochi/comune/pittogrammi/arasaac/telefono.png', alt: 'Telefono con la cornetta e i tasti', lbl: 'telefono',   perche: 'Per chiamare aiuto in Italia si fa il 1-1-2.' },
      { img: '/giochi/comune/pittogrammi/arasaac/zaino.png', alt: 'Zaino verde con la tasca arancione', lbl: 'zaino',      perche: 'Nello zaino di emergenza ci sono acqua, torcia e le cose importanti.' },
      { img: '/giochi/comune/pittogrammi/iso7010/acqua-potabile.svg', alt: 'Cartello verde dell\'acqua da bere: un rubinetto e un bicchiere', lbl: 'acqua',      perche: "L'acqua da bere è la prima cosa da mettere nello zaino di emergenza." },
      { img: '/giochi/comune/pittogrammi/arasaac/radio.png', alt: 'Radio grigia con l\'antenna', lbl: 'radio',      perche: 'La radio a pile fa sentire le notizie anche quando manca la corrente.' }
    ];
    var LIVELLI = [
      { coppie: 3, cols: 3 },
      { coppie: 4, cols: 4 },
      { coppie: 6, cols: 4 }
    ];

    var grid = document.getElementById('grid');
    var gameCard = document.getElementById('game-card');
    var levelUpCard = document.getElementById('level-up');
    var levelUpTitolo = document.getElementById('level-up-titolo');
    var levelUpMsg = document.getElementById('level-up-msg');
    var endScreen = document.getElementById('end');
    var countEl = document.getElementById('count');
    var totalEl = document.getElementById('total');
    var levelBadge = document.getElementById('level-badge');
    var btnNext = document.getElementById('next-level');

    // Doppio tocco sul pulsante che avvia una partita, un livello o un round: il secondo tocco
    // non deve finire sulla risposta che compare sotto il dito. Per mezzo secondo si ignora.
    var sbloccoAl = 0;
    var first = null, lock = false, matched = 0;
    var livello = 0;
    var iconeLivello = [];
    var totaleCoppie = 0;

    function shuffle(a){ for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i];a[i]=a[j];a[j]=t;} return a; }

    function avviaLivello(){
      var cfg = LIVELLI[livello];
      iconeLivello = shuffle(ICONE_TOTALI.slice()).slice(0, cfg.coppie);
      grid.className = 'mem-grid cols-' + cfg.cols;
      grid.innerHTML = '';
      matched = 0; first = null; lock = false;
      sbloccoAl = Date.now() + 500;
      countEl.textContent = '0';
      totalEl.textContent = cfg.coppie;
      levelBadge.textContent = 'Livello ' + (livello + 1) + ' di ' + LIVELLI.length;
      gameCard.classList.remove('hide');
      levelUpCard.classList.add('hide');
      endScreen.classList.add('hide');
      var cards = shuffle(iconeLivello.concat(iconeLivello));
      cards.forEach(function(c){
        var btn = document.createElement('button');
        btn.className = 'mem-card';
        btn.setAttribute('type','button');
        btn.setAttribute('aria-label','Carta coperta');
        btn.dataset.lbl = c.lbl;
        btn.innerHTML = '<div class="mem-inner"><div class="mem-face mem-front"><i class="bi bi-question-lg"></i></div><div class="mem-face mem-back"><img class="mem-img" src="' + c.img + '" alt="' + c.alt + '" width="96" height="96"></div></div>';
        btn.addEventListener('click', function(){ flip(btn, c); });
        grid.appendChild(btn);
      });
    }

    function flip(btn, c){
      if (lock || Date.now() < sbloccoAl) return;
      if (btn.classList.contains('flipped') || btn.classList.contains('matched')) return;
      btn.classList.add('flipped');
      btn.setAttribute('aria-label', c.lbl);
      if (window.AudioSintetico) { window.AudioSintetico.init(); window.AudioSintetico.tono({freq: 440, durata: 0.1, gain: 0.15}); }
      if (!first){ first = {btn: btn, lbl: c.lbl}; return; }
      // Nasconde "perche" precedente quando si gira la seconda carta del turno
      var perBox = document.getElementById('perche');
      if (perBox) { perBox.classList.add('hide'); perBox.textContent = ''; }
      if (first.lbl === c.lbl){
        first.btn.classList.add('matched');
        btn.classList.add('matched');
        matched++;
        totaleCoppie++;
        countEl.textContent = matched;
        if (window.AudioSintetico) window.AudioSintetico.dingPositivo();
        // Mostra spiegazione didattica della coppia trovata (1 frase per
        // bambini 3-6 anni). Resta visibile fino alla prossima carta girata.
        var perEl = document.getElementById('perche');
        if (perEl && c.perche) {
          perEl.textContent = '💡 ' + c.perche;
          perEl.classList.remove('hide');
          // Sul telefono la spiegazione cade sotto le scelte: la si porta in vista.
          if (window.InfInVista) window.InfInVista(perEl);
        }
        first = null;
        if (matched === iconeLivello.length) { lock = true; setTimeout(fineLivello, 1800); }
      } else {
        lock = true;
        if (window.AudioSintetico) window.AudioSintetico.tonoNeutro();
        var f = first;
        setTimeout(function(){
          f.btn.classList.remove('flipped');
          btn.classList.remove('flipped');
          f.btn.setAttribute('aria-label','Carta coperta');
          btn.setAttribute('aria-label','Carta coperta');
          first = null; lock = false;
        }, 1200);
      }
    }

    function fineLivello(){
      if (livello < LIVELLI.length - 1) {
        gameCard.classList.add('hide');
        levelUpCard.classList.remove('hide');
        levelUpTitolo.textContent = 'Livello ' + (livello + 1) + ' superato!';
        var prossime = LIVELLI[livello + 1].coppie;
        levelUpMsg.textContent = 'Ora ti aspettano ' + prossime + ' coppie. Pronto per il livello ' + (livello + 2) + '?';
        if (window.AudioSintetico){
          window.AudioSintetico.tono({freq:523,durata:.15});
          setTimeout(function(){ window.AudioSintetico.tono({freq:659,durata:.15}); },180);
          setTimeout(function(){ window.AudioSintetico.tono({freq:784,durata:.25}); },360);
        }
      } else {
        finish();
      }
    }

    function finish(){
      gameCard.classList.add('hide');
      levelUpCard.classList.add('hide');
      endScreen.classList.remove('hide');
      if (window.AudioSintetico){
        window.AudioSintetico.tono({freq:523,durata:.2});
        setTimeout(function(){ window.AudioSintetico.tono({freq:659,durata:.2}); },200);
        setTimeout(function(){ window.AudioSintetico.tono({freq:784,durata:.3}); },400);
      }
      if (window.GiochiUtil) window.GiochiUtil.salvaEMostraAttestato('memory-facile', totaleCoppie, 13, '#end');
    }

    btnNext.addEventListener('click', function(){
      // Doppio tocco: il secondo tocco non deve saltare un livello né cercarne uno che non esiste.
      if (levelUpCard.classList.contains('hide') || livello >= LIVELLI.length - 1) return;
      livello++;
      avviaLivello();
    });

    document.getElementById('restart').addEventListener('click', function(){
      livello = 0;
      totaleCoppie = 0;
      avviaLivello();
    });

    avviaLivello();
  })();
  
