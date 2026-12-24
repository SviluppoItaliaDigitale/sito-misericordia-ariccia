  (function(){
    // SVG inline per ogni oggetto (right e wrong)
    var SVG = {
      casco: '<svg viewBox="0 0 80 80"><path d="M 10 50 Q 40 15 70 50 L 70 58 L 10 58 Z" fill="#D9364F" stroke="#8B1F2E" stroke-width="3"/><rect x="36" y="28" width="8" height="26" fill="#fff" stroke="#8B1F2E" stroke-width="2"/><rect x="28" y="36" width="24" height="8" fill="#fff" stroke="#8B1F2E" stroke-width="2"/></svg>',
      torcia: '<svg viewBox="0 0 80 80"><rect x="30" y="30" width="20" height="42" rx="4" fill="#3E7BC8" stroke="#17324D" stroke-width="3"/><path d="M 28 30 L 52 30 L 58 12 L 22 12 Z" fill="#F4B700" stroke="#17324D" stroke-width="3"/><circle cx="40" cy="50" r="4" fill="#F4B700"/></svg>',
      giacchetto: '<svg viewBox="0 0 80 80"><path d="M 18 22 L 40 12 L 62 22 L 62 70 L 18 70 Z" fill="#F4B700" stroke="#a67a00" stroke-width="3"/><path d="M 40 12 L 40 70" stroke="#a67a00" stroke-width="3"/><rect x="26" y="40" width="10" height="4" fill="#fff" stroke="#a67a00"/><rect x="44" y="40" width="10" height="4" fill="#fff" stroke="#a67a00"/></svg>',
      acqua: '<svg viewBox="0 0 80 80"><rect x="26" y="18" width="28" height="54" rx="6" fill="#9ED8FF" stroke="#17324D" stroke-width="3"/><rect x="30" y="8" width="20" height="12" rx="3" fill="#3E7BC8" stroke="#17324D" stroke-width="2"/><rect x="30" y="32" width="20" height="16" fill="#fff" stroke="#17324D" stroke-width="1.5"/><text x="40" y="44" font-size="10" font-weight="800" fill="#17324D" text-anchor="middle">H₂O</text></svg>',
      coperta: '<svg viewBox="0 0 80 80"><rect x="12" y="20" width="56" height="42" rx="4" fill="#D9364F" stroke="#8B1F2E" stroke-width="3"/><path d="M 12 28 L 68 28 M 12 40 L 68 40 M 12 52 L 68 52" stroke="#fff" stroke-width="2"/><path d="M 68 20 L 68 62 L 58 58 L 58 16 Z" fill="#8B1F2E"/></svg>',
      // sbagliati
      caramelle: '<svg viewBox="0 0 80 80"><ellipse cx="40" cy="40" rx="18" ry="10" fill="#F4B700" stroke="#a67a00" stroke-width="3"/><path d="M 22 40 L 6 32 L 6 48 Z" fill="#D9364F" stroke="#8B1F2E" stroke-width="2"/><path d="M 58 40 L 74 32 L 74 48 Z" fill="#D9364F" stroke="#8B1F2E" stroke-width="2"/></svg>',
      videogioco: '<svg viewBox="0 0 80 80"><rect x="12" y="24" width="56" height="32" rx="6" fill="#333" stroke="#000" stroke-width="3"/><rect x="22" y="32" width="20" height="16" fill="#9ED8FF" stroke="#000"/><circle cx="52" cy="36" r="3" fill="#D9364F"/><circle cx="58" cy="42" r="3" fill="#4E8B3E"/><circle cx="52" cy="48" r="3" fill="#F4B700"/></svg>',
      tv: '<svg viewBox="0 0 80 80"><rect x="10" y="18" width="60" height="40" rx="4" fill="#333" stroke="#000" stroke-width="3"/><rect x="16" y="24" width="48" height="28" fill="#9ED8FF"/><rect x="30" y="58" width="20" height="4" fill="#555"/><rect x="22" y="62" width="36" height="4" rx="2" fill="#333"/></svg>',
      peluche: '<svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="22" fill="#b48a6e" stroke="#6b4a35" stroke-width="3"/><circle cx="24" cy="24" r="8" fill="#b48a6e" stroke="#6b4a35" stroke-width="2.5"/><circle cx="56" cy="24" r="8" fill="#b48a6e" stroke="#6b4a35" stroke-width="2.5"/><circle cx="33" cy="36" r="3" fill="#17324D"/><circle cx="47" cy="36" r="3" fill="#17324D"/><circle cx="40" cy="44" r="3" fill="#17324D"/><path d="M 34 50 Q 40 56 46 50" stroke="#17324D" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
      cuscino: '<svg viewBox="0 0 80 80"><rect x="10" y="22" width="60" height="40" rx="10" fill="#c7d9ff" stroke="#17324D" stroke-width="3"/><path d="M 18 30 Q 24 34 30 30 M 40 30 Q 46 34 52 30" stroke="#17324D" stroke-width="1.5" fill="none"/></svg>',
      pallone: '<svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="24" fill="#fff" stroke="#17324D" stroke-width="3"/><path d="M 40 16 L 48 32 L 40 40 L 32 32 Z M 40 40 L 56 44 L 52 60 L 40 56 Z M 40 40 L 24 44 L 28 60 L 40 56 Z" fill="#17324D"/></svg>',
      // ── nuovi oggetti livello 2 ──
      fischietto: '<svg viewBox="0 0 80 80"><ellipse cx="38" cy="42" rx="20" ry="14" fill="#F4B700" stroke="#a67a00" stroke-width="3"/><rect x="56" y="38" width="18" height="10" rx="2" fill="#F4B700" stroke="#a67a00" stroke-width="3"/><circle cx="34" cy="42" r="3" fill="#a67a00"/><path d="M 18 42 L 6 38 L 6 46 Z" fill="#D9364F" stroke="#8B1F2E" stroke-width="2"/></svg>',
      mascherina: '<svg viewBox="0 0 80 80"><path d="M 14 28 Q 40 22 66 28 L 66 56 Q 40 64 14 56 Z" fill="#9ED8FF" stroke="#17324D" stroke-width="3"/><path d="M 14 28 L 4 26 L 4 32 M 66 28 L 76 26 L 76 32 M 14 56 L 4 56 L 4 50 M 66 56 L 76 56 L 76 50" stroke="#17324D" stroke-width="2" fill="none"/><path d="M 22 36 Q 40 32 58 36 M 22 44 Q 40 40 58 44 M 22 52 Q 40 48 58 52" stroke="#17324D" stroke-width="1.5" fill="none"/></svg>',
      caricatore: '<svg viewBox="0 0 80 80"><rect x="20" y="20" width="36" height="50" rx="6" fill="#333" stroke="#000" stroke-width="3"/><rect x="26" y="26" width="24" height="32" fill="#9ED8FF"/><circle cx="38" cy="64" r="4" fill="#fff" stroke="#000" stroke-width="2"/><path d="M 56 30 L 70 30 L 70 26 L 76 26 L 76 38 L 70 38 L 70 34 L 56 34 Z" fill="#3E7BC8" stroke="#17324D" stroke-width="2"/></svg>',
      documenti: '<svg viewBox="0 0 80 80"><rect x="22" y="14" width="40" height="54" rx="3" fill="#fff" stroke="#17324D" stroke-width="3"/><line x1="28" y1="24" x2="56" y2="24" stroke="#17324D" stroke-width="2"/><line x1="28" y1="32" x2="56" y2="32" stroke="#17324D" stroke-width="2"/><line x1="28" y1="40" x2="48" y2="40" stroke="#17324D" stroke-width="2"/><circle cx="48" cy="56" r="6" fill="#D9364F"/></svg>',
      biscotti: '<svg viewBox="0 0 80 80"><rect x="14" y="20" width="52" height="42" rx="6" fill="#F4B700" stroke="#a67a00" stroke-width="3"/><circle cx="26" cy="32" r="3" fill="#5a3a1c"/><circle cx="38" cy="38" r="3" fill="#5a3a1c"/><circle cx="50" cy="32" r="3" fill="#5a3a1c"/><circle cx="32" cy="48" r="3" fill="#5a3a1c"/><circle cx="48" cy="50" r="3" fill="#5a3a1c"/><text x="40" y="74" font-size="9" font-weight="800" fill="#5a3a1c" text-anchor="middle">CIBO</text></svg>',
      // ── distrattori extra livello 2 ──
      pattini: '<svg viewBox="0 0 80 80"><rect x="18" y="32" width="44" height="14" rx="4" fill="#3E7BC8" stroke="#17324D" stroke-width="3"/><circle cx="26" cy="58" r="6" fill="#333" stroke="#000" stroke-width="2"/><circle cx="40" cy="58" r="6" fill="#333" stroke="#000" stroke-width="2"/><circle cx="54" cy="58" r="6" fill="#333" stroke="#000" stroke-width="2"/></svg>',
      gelato: '<svg viewBox="0 0 80 80"><path d="M 40 14 Q 28 14 24 30 L 56 30 Q 52 14 40 14 Z" fill="#fff" stroke="#a67a00" stroke-width="3"/><path d="M 24 30 L 40 70 L 56 30" fill="#F4B700" stroke="#a67a00" stroke-width="3"/><circle cx="36" cy="22" r="4" fill="#D9364F"/></svg>',
      console: '<svg viewBox="0 0 80 80"><rect x="10" y="22" width="60" height="36" rx="6" fill="#198754" stroke="#0f5132" stroke-width="3"/><rect x="22" y="30" width="36" height="20" fill="#cfe9ff"/><circle cx="14" cy="40" r="3" fill="#fff"/><circle cx="66" cy="40" r="3" fill="#fff"/></svg>'
    };
    var ROUNDS_LIVELLO_1 = [
      { giusto: {id:'casco', nome:'casco'}, sbagliati: [{id:'caramelle',nome:'caramelle'},{id:'tv',nome:'televisore'}], tip: 'Il casco protegge la testa!' },
      { giusto: {id:'torcia', nome:'torcia'}, sbagliati: [{id:'videogioco',nome:'videogioco'},{id:'pallone',nome:'pallone'}], tip: 'La torcia fa luce se va via la corrente!' },
      { giusto: {id:'acqua', nome:"bottiglia d'acqua"}, sbagliati: [{id:'tv',nome:'televisore'},{id:'caramelle',nome:'caramelle'}], tip: "L'acqua è sempre importante!" },
      { giusto: {id:'giacchetto', nome:'giacchetto giallo'}, sbagliati: [{id:'cuscino',nome:'cuscino'},{id:'tv',nome:'televisore'}], tip: 'Il giacchetto giallo ti rende ben visibile!' },
      { giusto: {id:'coperta', nome:'coperta'}, sbagliati: [{id:'pallone',nome:'pallone'},{id:'videogioco',nome:'videogioco'}], tip: 'La coperta scalda se fa freddo!' }
    ];
    var ROUNDS_LIVELLO_2 = [
      { giusto: {id:'fischietto', nome:'fischietto'}, sbagliati: [{id:'pattini',nome:'pattini'},{id:'console',nome:'console'}], tip: 'Il fischietto si sente da lontano se hai bisogno di aiuto!' },
      { giusto: {id:'mascherina', nome:'mascherina'}, sbagliati: [{id:'gelato',nome:'gelato'},{id:'pattini',nome:'pattini'}], tip: 'La mascherina ti protegge dal fumo e dalla polvere!' },
      { giusto: {id:'caricatore', nome:'caricatore del telefono'}, sbagliati: [{id:'console',nome:'console'},{id:'pattini',nome:'pattini'}], tip: 'Il caricatore serve per chiamare aiuto col telefono!' },
      { giusto: {id:'documenti', nome:'documenti'}, sbagliati: [{id:'gelato',nome:'gelato'},{id:'pallone',nome:'pallone'}], tip: 'I documenti dicono chi sei: i grandi devono averli sempre!' },
      { giusto: {id:'biscotti', nome:'biscotti che durano tanto'}, sbagliati: [{id:'gelato',nome:'gelato'},{id:'caramelle',nome:'caramelle'}], tip: 'I biscotti che durano sono cibo che resta buono a lungo!' }
    ];
    var ROUNDS = ROUNDS_LIVELLO_1; // verra' sovrascritto da avviaLivello()

    var grid = document.getElementById('grid');
    var roundLabel = document.getElementById('round-label');
    var feedback = document.getElementById('feedback');
    var endScreen = document.getElementById('end');
    var levelUp = document.getElementById('level-up');
    var levelBadge = document.getElementById('level-badge');
    var progressBolli = document.querySelectorAll('#progress .bollino');
    var LIVELLI = [ROUNDS_LIVELLO_1, ROUNDS_LIVELLO_2];
    var livello = 0;
    var idx = 0;
    var errori = 0;
    // Doppio tocco sul pulsante che avvia una partita, un livello o un round: il secondo tocco
    // non deve finire sulla risposta che compare sotto il dito. Per mezzo secondo si ignora.
    var sbloccoAl = 0;

    function shuffle(a){ for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i];a[i]=a[j];a[j]=t;} return a; }

    function avviaLivello(){
      // Mescola i 5 round del livello: ordine diverso ad ogni partita
      // (prima erano sempre nella stessa sequenza prevedibile).
      ROUNDS = shuffle(LIVELLI[livello].slice());
      idx = 0;
      sbloccoAl = Date.now() + 500;
      levelBadge.textContent = 'Livello ' + (livello + 1) + ' di ' + LIVELLI.length;
      progressBolli.forEach(function(b,i){
        b.classList.remove('on');
        b.textContent = (i+1);
      });
      levelUp.classList.add('hide');
      endScreen.classList.add('hide');
      // (prima qui si mostrava la prima scheda nascosta, cioè «Livello superato»,
      // che restava visibile sotto il gioco: il secondo tocco saltava un livello)
      var card = document.querySelector('.inf-card:not(#level-up):not(#end)');
      if (card) card.classList.remove('hide');
      mostraRound();
    }

    function mostraRound(){
      grid.innerHTML = '';
      feedback.textContent = '';
      if (window.GameCoach && window.GameCoach.clearHint) { window.GameCoach.clearHint(); }
      var r = ROUNDS[idx];
      var items = [{id:r.giusto.id,nome:r.giusto.nome,ok:true}]
        .concat(r.sbagliati.map(function(s){return {id:s.id,nome:s.nome,ok:false};}));
      shuffle(items);
      roundLabel.textContent = 'Quale serve in emergenza?';
      items.forEach(function(it){
        var btn = document.createElement('button');
        btn.className = 'oggetto-btn';
        btn.setAttribute('type','button');
        btn.setAttribute('aria-label', it.nome);
        btn.innerHTML = (SVG[it.id] || '') + '<span class="oggetto-nome">' + it.nome + '</span>';
        btn.addEventListener('click', function(){ scegli(btn, it, r); });
        grid.appendChild(btn);
      });
    }

    var inPassaggio = false; // dopo la risposta giusta: un secondo tocco non salta il turno
    function scegli(btn, it, r){
      if (inPassaggio || Date.now() < sbloccoAl) return;
      if (window.AudioSintetico) window.AudioSintetico.init();
      if (it.ok){
        inPassaggio = true;
        grid.querySelectorAll('.oggetto-btn').forEach(function(b){ b.disabled = true; });
        btn.classList.add('giusto');
        feedback.style.color = '#0f5132';
        feedback.textContent = '✅ ' + r.tip;
        if (window.InfInVista) window.InfInVista(feedback);
        if (window.AudioSintetico) window.AudioSintetico.dingPositivo();
        progressBolli[idx].classList.add('on');
        progressBolli[idx].innerHTML = '<i class="bi bi-check-lg"></i>';
        setTimeout(function(){
          inPassaggio = false;
          idx++;
          if (idx >= ROUNDS.length) fineLivello();
          else mostraRound();
        }, 1800);
      } else {
        btn.classList.add('sbagliato');
        feedback.style.color = '#8B1F2E';
        feedback.textContent = '🐢 Questo non serve in emergenza. Riprova!';
        if (window.InfInVista) window.InfInVista(feedback);
        errori++;
        if (window.AudioSintetico) window.AudioSintetico.tonoNeutro();
        setTimeout(function(){ btn.classList.remove('sbagliato'); }, 500);
        if (window.GameCoach && window.GameCoach.hint) {
          window.GameCoach.hint('In emergenza servono: acqua, cibo, torcia, casco, giacchetto, coperta. NON servono: caramelle, videogiochi, TV. Un peluche piccolo aiuta a stare calmi.', 'https://www.protezionecivilegenzano.it/rischi-prevenzione/kit-emergenza/');
        }
      }
    }

    function fineLivello(){
      if (livello < LIVELLI.length - 1) {
        document.querySelectorAll('.inf-card').forEach(function(c){ c.classList.add('hide'); });
        levelUp.classList.remove('hide');
        if (window.AudioSintetico){
          window.AudioSintetico.tono({freq:523,durata:.15});
          setTimeout(function(){ window.AudioSintetico.tono({freq:659,durata:.15}); },180);
        }
      } else {
        fine();
      }
    }

    function fine(){
      document.querySelectorAll('.inf-card').forEach(function(c){ c.classList.add('hide'); });
      endScreen.classList.remove('hide');
      if (window.AudioSintetico){
        window.AudioSintetico.tono({freq:523,durata:.2});
        setTimeout(function(){ window.AudioSintetico.tono({freq:659,durata:.2}); },200);
        setTimeout(function(){ window.AudioSintetico.tono({freq:784,durata:.3}); },400);
      }
      var totale = LIVELLI.reduce(function(s,r){ return s + r.length; }, 0);
      var punti = Math.max(1, totale - Math.floor(errori/2));
      if (window.GiochiUtil) window.GiochiUtil.salvaEMostraAttestato('vesti-tina', punti, totale, '#end');
    }

    document.getElementById('next-level').addEventListener('click', function(){
      // Doppio tocco: senza questo controllo il gioco cercava un livello inesistente.
      if (levelUp.classList.contains('hide') || livello >= LIVELLI.length - 1) return;
      livello++;
      avviaLivello();
    });

    document.getElementById('restart').addEventListener('click', function(){
      livello = 0; errori = 0; inPassaggio = false;
      avviaLivello();
    });

    avviaLivello();
  })();
  
