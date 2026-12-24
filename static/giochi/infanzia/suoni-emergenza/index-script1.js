  (function(){
    // Per ogni suono, il campo `azione` dice CHE FARE quando lo si sente:
    // crea il legame "suono -> reazione corretta", non solo riconoscimento.
    // Il campo `era` è la frase del riscontro, con l'articolo giusto per ogni suono.
    // `consiglio` e `link` (facoltativi) sostituiscono il suggerimento generico.
    var SUONI = [
      // Ambulanze e vigili del fuoco usano la stessa sirena a due note
      // (DM 17/10/1980): per questo sono una voce sola.
      { id: 'soccorso', emo: '🚑🚒', lbl: 'Ambulanza o pompieri', era: 'Era la sirena dell\'ambulanza o dei pompieri: suonano uguale', play: function(){ window.AudioSintetico.sirenaSoccorso(2); },
        azione: 'Quando la senti: stai lontano dalla strada e lascia passare. Non correre.' },
      { id: 'tuono', emo: '⛈️', lbl: 'Tuono', era: 'Era il tuono', play: function(){
          window.AudioSintetico.registrazione('tuono', function(){ window.AudioSintetico.tuono(); });
        },
        azione: 'Quando lo senti: torna in casa, stai lontano da finestre e oggetti elettrici.' },
      { id: 'allarme', emo: '🔔', lbl: 'Allarme', era: 'Era l\'allarme della scuola', play: function(){
          window.AudioSintetico.registrazione('campanella-scuola', function(){ window.AudioSintetico.allarmeIncendio(); });
        },
        azione: 'Quando suona l\'allarme della scuola (la maestra ti dice quale è): ti metti in fila col capofila e segui la maestra al punto di raccolta.' },
      { id: 'campanello', emo: '🛎️', lbl: 'Campanello', era: 'Era il campanello', play: function(){
          window.AudioSintetico.registrazione('campanello', function(){ window.AudioSintetico.campanello(); });
        },
        azione: 'Quando suona alla porta: chiama un grande prima di aprire. Mai aprire da solo a sconosciuti.' },
      { id: 'italert', emo: '📱', lbl: 'IT-alert', era: 'Era il suono di IT-alert. Nel gioco è un esempio: quello vero è diverso', play: function(){ window.AudioSintetico.itAlert(); },
        azione: 'Quando il telefono fa un suono speciale, diverso dal solito: chiama subito un grande, che legge il messaggio.',
        consiglio: 'IT-alert = il telefono fa un suono speciale: chiama un grande.',
        link: 'https://www.protezionecivilegenzano.it/comunicazioni/2026-07-10-app-it-alert-test-nazionale/' },
      { id: 'pioggia', emo: '🌧️', lbl: 'Pioggia', era: 'Era la pioggia', play: function(){
          window.AudioSintetico.registrazione('pioggia', function(){ window.AudioSintetico.rumoreBianco({durata: 1.6, gain: 0.18}); });
        },
        azione: 'Quando piove tantissimo: stai in casa, niente parchi, mai vicino a fiumi o sottopassi.' },
      { id: 'vento', emo: '💨', lbl: 'Vento', era: 'Era il vento', play: function(){
          window.AudioSintetico.registrazione('vento', function(){ window.AudioSintetico.rumoreBianco({durata: 1.8, gain: 0.22, filtroLowpass: 500}); });
        },
        azione: 'Quando soffia forte: chiudi le finestre, stai lontano da alberi, cartelloni, balconi.' },
      { id: 'radio', emo: '📻', lbl: 'Radio PC', era: 'Era la radio della Protezione Civile', play: function(){
          window.AudioSintetico.pipRadio();
          setTimeout(function(){ window.AudioSintetico.pipRadio(); }, 350);
        },
        azione: 'Quando senti la radio della PC: ascolta bene, sta comunicando informazioni utili agli adulti.' },
      { id: 'polizia', emo: '🚓', lbl: 'Polizia', era: 'Era la polizia', play: function(){
          var t = window.AudioSintetico.tono;
          var d = 0.08;
          for (var i = 0; i < 10; i++){
            t({ freq: 700, durata: d, tipo: 'square', gain: 0.16, delay: i*d*2, attack: 0.01, release: 0.02 });
            t({ freq: 1100, durata: d, tipo: 'square', gain: 0.16, delay: i*d*2+d, attack: 0.01, release: 0.02 });
          }
        },
        azione: 'Quando senti questa sirena veloce: la polizia sta lavorando, lascia spazio e segui un grande.' },
      { id: 'antifurto', emo: '🚨', lbl: 'Allarme casa', era: 'Era l\'allarme di casa', play: function(){
          var t = window.AudioSintetico.tono;
          var on = 0.18, off = 0.06;
          for (var i = 0; i < 7; i++){
            t({ freq: 2400, durata: on, tipo: 'square', gain: 0.14, delay: i*(on+off), attack: 0.005, release: 0.02 });
          }
        },
        azione: 'Quando suona a casa: avvisa subito un adulto, esci con calma, non aprire a nessuno.',
        simili: ['fumo'] },
      { id: 'fumo', emo: '🔥', lbl: 'Rilevatore di fumo', era: 'Era il rilevatore di fumo', play: function(){
          window.AudioSintetico.registrazione('rilevatore-fumo', function(){
            var t = window.AudioSintetico.tono;
            for (var i = 0; i < 3; i++){ t({ freq: 3100, durata: 0.5, tipo: 'square', gain: 0.12, delay: i, attack: 0.01, release: 0.03 }); }
          });
        },
        azione: 'Quando lo senti: chiama subito un grande ed esci di casa con lui. Non nasconderti.',
        consiglio: 'Il rilevatore di fumo fa bip molto forti: chiama un grande ed esci con lui.',
        link: 'https://www.protezionecivilegenzano.it/rischi-prevenzione/rischio-incendio/',
        simili: ['antifurto'] },
      { id: 'cane', emo: '🐕', lbl: 'Cane abbaia', era: 'Era il cane che abbaia', play: function(){
          window.AudioSintetico.registrazione('cane', function(){
            var t = window.AudioSintetico.tono;
            var d = 0.13;
            t({ freq: 300, durata: d, tipo: 'square', gain: 0.22, delay: 0, attack: 0.005, release: 0.05 });
            t({ freq: 280, durata: d, tipo: 'square', gain: 0.22, delay: 0.28, attack: 0.005, release: 0.05 });
            t({ freq: 320, durata: d, tipo: 'square', gain: 0.22, delay: 0.56, attack: 0.005, release: 0.05 });
          });
        },
        azione: 'Quando un cane abbaia forte: stai fermo, non correre, chiama un grande.' }
    ];

    var intro = document.getElementById('intro'),
        game = document.getElementById('game'),
        end = document.getElementById('end'),
        scelta = document.getElementById('scelta'),
        feedback = document.getElementById('feedback'),
        starsEl = document.getElementById('stars'),
        totalEl = document.getElementById('total'),
        starsFinal = document.getElementById('stars-final'),
        levelBadge = document.getElementById('level-badge');
    var queue = [], idx = 0, stars = 0;
    var SCELTE_PER_ROUND = 4; // 4 opzioni per ogni domanda

    function shuffle(a){ for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i];a[i]=a[j];a[j]=t;} return a; }

    var inPassaggio = false;
    // Doppio tocco sul pulsante che avvia una partita, un livello o un round: il secondo tocco
    // non deve finire sulla risposta che compare sotto il dito. Per mezzo secondo si ignora.
    var sbloccoAl = 0;
    function start(){
      // Doppio tocco su «Iniziamo» o «Ancora»: la partita parte una volta sola.
      if (!game.classList.contains('hide')) return;
      inPassaggio = false;
      sbloccoAl = Date.now() + 500;
      if (window.AudioSintetico) window.AudioSintetico.init();
      queue = shuffle(SUONI.slice());
      idx = 0; stars = 0;
      intro.classList.add('hide'); end.classList.add('hide');
      game.classList.remove('hide');
      totalEl.textContent = queue.length;
      starsEl.textContent = '0';
      show();
    }

    function show(){
      if (window.AudioSintetico && window.AudioSintetico.ferma) window.AudioSintetico.ferma();
      var target = queue[idx];
      // Due round della stessa lunghezza (prima: 4 suoni nel primo e 8 nel secondo).
      var roundN = idx < Math.ceil(queue.length / 2) ? 1 : 2;
      levelBadge.textContent = 'Round ' + roundN + ' di 2';
      scelta.innerHTML = '';
      feedback.textContent = '';
      // 4 opzioni: il target + 3 distrattori casuali
      // Niente suoni facili da confondere nella stessa domanda (campo `simili`).
      var distrattori = SUONI.filter(function(s){
        return s.id !== target.id && (target.simili || []).indexOf(s.id) === -1;
      });
      var opts = shuffle([target].concat(shuffle(distrattori).slice(0, SCELTE_PER_ROUND - 1)));
      opts.forEach(function(s){
        var b = document.createElement('button');
        b.className = 'inf-big-btn';
        b.innerHTML = '<span class="emo">' + s.emo + '</span><span class="lbl">' + s.lbl + '</span>';
        b.setAttribute('aria-label', s.lbl);
        b.addEventListener('click', function(){ scegli(s, target, b); });
        scelta.appendChild(b);
      });
      setTimeout(function(){ target.play(); }, 300);
    }

    function scegli(scelto, target, btn){
      if (inPassaggio || Date.now() < sbloccoAl) return;
      inPassaggio = true;
      var btns = scelta.querySelectorAll('.inf-big-btn');
      btns.forEach(function(b){ b.disabled = true; });
      if (window.AudioSintetico && window.AudioSintetico.ferma) window.AudioSintetico.ferma();
      if (scelto.id === target.id){
        btn.classList.add('correct');
        stars++;
        starsEl.textContent = stars;
        feedback.style.color = '#0f5132';
        // Feedback con riconoscimento + azione corretta da fare quando si
        // sente quel suono. Crea il legame "suono -> reazione" (livello 2
        // implicito: non solo identifica, ma sai cosa fare).
        feedback.innerHTML = '✅ Bravo! ' + target.era + '.<br><span class="azione-tip">💡 ' + target.azione + '</span>';
        if (window.InfInVista) window.InfInVista(feedback);
        if (window.AudioSintetico) window.AudioSintetico.dingPositivo();
        if (window.GameCoach && window.GameCoach.clearHint) { window.GameCoach.clearHint(); }
      } else {
        btn.classList.add('wrong');
        feedback.style.color = '#8B1F2E';
        feedback.innerHTML = '🐢 ' + target.era + '.<br><span class="azione-tip">💡 ' + target.azione + '</span>';
        if (window.InfInVista) window.InfInVista(feedback);
        if (window.AudioSintetico) window.AudioSintetico.tonoNeutro();
        if (window.GameCoach && window.GameCoach.hint) {
          if (target.consiglio) {
            window.GameCoach.hint(target.consiglio, target.link);
          } else {
            window.GameCoach.hint('La sirena di ambulanza e pompieri ha due note, una bassa e l\'altra alta. Il tuono fa boom dopo il fulmine. L\'allarme della scuola suona a lungo.', 'https://www.protezionecivilegenzano.it/allerte-meteo/');
          }
        }
      }
      setTimeout(function(){
        inPassaggio = false;
        idx++;
        if (idx >= queue.length) finish();
        else show();
      }, 2200);
    }

    function finish(){
      game.classList.add('hide');
      end.classList.remove('hide');
      var out = '';
      for (var i=0;i<queue.length;i++) out += (i < stars ? '<span class="on">★</span>' : '<span>★</span>');
      starsFinal.innerHTML = out;
      if (window.GiochiUtil) window.GiochiUtil.salvaEMostraAttestato('suoni-emergenza', stars, queue.length, '#end');
    }

    document.getElementById('start').addEventListener('click', start);
    document.getElementById('restart').addEventListener('click', start);
    document.getElementById('ascolta').addEventListener('click', function(){
      if (!queue[idx]) return;
      if (window.AudioSintetico && window.AudioSintetico.ferma) window.AudioSintetico.ferma();
      queue[idx].play();
    });
  })();
  
