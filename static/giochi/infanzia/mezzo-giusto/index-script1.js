  (function () {
    'use strict';

    // Pool ampliato (14 scene) per rigiocabilita': ad ogni partita ne pesca
    // 6 random. Le risposte sono 3: pompieri (fuoco/gas/blocchi), ambulanza
    // (chi sta male), volontari PC (aiuto post-evento). Coerente con NUE 112.
    const POOL = [
      { emo: '🔥', testo: 'Una casa va a fuoco!', giusto: 'pompiere',
        perche: 'I pompieri spengono il fuoco e portano fuori le persone.' },
      { emo: '🤕', testo: 'Una persona si è fatta male!', giusto: 'ambulanza',
        perche: "Sull'ambulanza ci sono soccorritori preparati: aiutano chi sta male." },
      { emo: '🌊', testo: "C'è stata un'alluvione: serve acqua e cibo!", giusto: 'volontari',
        perche: 'I volontari portano acqua e cibo a chi non ha più la casa.' },
      { emo: '🚗💥', testo: 'Un incidente in strada con feriti!', giusto: 'ambulanza',
        perche: "Per i feriti chiama subito il 112: arriva l'ambulanza." },
      { emo: '🌳', testo: 'Un albero è caduto sulla strada e blocca tutto!', giusto: 'pompiere',
        perche: 'I pompieri tagliano l\'albero e rendono sicura la strada.' },
      { emo: '😵', testo: "Un signore anziano si è sentito male per il caldo!", giusto: 'ambulanza',
        perche: 'Quando una persona si sente male, chiama il 112: la centrale manda l\'ambulanza.' },
      { emo: '💨', testo: "C'è fumo dalla cucina dei vicini!", giusto: 'pompiere',
        perche: 'Il fumo significa fuoco. Avvisa subito un adulto e chiama i pompieri.' },
      { emo: '🐱', testo: "Un gatto è bloccato sull'albero più alto!", giusto: 'pompiere',
        perche: 'I pompieri hanno la scala alta per salvare anche gli animali.' },
      { emo: '🚧', testo: "Una frana ha bloccato la strada del paese!", giusto: 'pompiere',
        perche: 'I pompieri controllano che la zona sia sicura e aiutano chi è rimasto bloccato.' },
      { emo: '🩹', testo: "La nonna è caduta e non riesce ad alzarsi!", giusto: 'ambulanza',
        perche: 'Per chi non riesce a camminare arriva l\'ambulanza con la barella.' },
      { emo: '⛑️', testo: "Dopo il terremoto serve allestire le tende!", giusto: 'volontari',
        perche: 'I volontari montano le tende per chi non può tornare a casa.' },
      { emo: '🚒', testo: "Un piccolo incendio nel bosco vicino casa!", giusto: 'pompiere',
        perche: 'I pompieri hanno i mezzi giusti per spegnere il fuoco nei boschi.' },
      { emo: '💧', testo: "Una grossa perdita d'acqua allaga la cantina!", giusto: 'pompiere',
        perche: 'I pompieri arrivano con le pompe per togliere l\'acqua.' },
      { emo: '😷', testo: "Un bambino non riesce a respirare bene!", giusto: 'ambulanza',
        perche: 'Quando manca il respiro è un\'emergenza: ambulanza subito col 112.' },
      { emo: '⚡', testo: "Tanta gente senza luce dopo il temporale!", giusto: 'volontari',
        perche: 'I volontari aiutano gli anziani rimasti a casa senza luce.' },
      { emo: '🐶', testo: "Un cane è chiuso in macchina al sole d\'estate!", giusto: 'pompiere',
        perche: 'I pompieri possono aprire la macchina senza fare male al cagnolino.' },
      { emo: '🩸', testo: "Una persona si è tagliata e perde sangue!", giusto: 'ambulanza',
        perche: 'Chiama il 112: arriva l\'ambulanza e i soccorritori si occupano della ferita.' },
      { emo: '🏚️', testo: "Una casa è stata danneggiata dal terremoto!", giusto: 'volontari',
        perche: 'I volontari aiutano la famiglia a trovare un posto sicuro dove stare.' },
      { emo: '🚨', testo: "Sento un fortissimo allarme antincendio a scuola!", giusto: 'pompiere',
        perche: 'Se c\'è un incendio arrivano i pompieri. Tu segui la maestra al punto di raccolta.' }
    ];
    function pescaScene(){
      const arr = POOL.slice();
      for (let i = arr.length - 1; i > 0; i--){
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr.slice(0, 6);
    }
    let ROUNDS = pescaScene();

    let cur = 0, score = 0, locked = false;
    // Doppio tocco sul pulsante che avvia una partita, un livello o un round: il secondo tocco
    // non deve finire sulla risposta che compare sotto il dito. Per mezzo secondo si ignora.
    var sbloccoAl = 0;
    const startScr = document.getElementById('start-screen');
    const gameScr = document.getElementById('game-screen');
    const endScr = document.getElementById('end-screen');
    const progEl = document.getElementById('progress');
    const emoEl = document.getElementById('scena-emo');
    const testoEl = document.getElementById('scena-testo');
    const buttons = document.querySelectorAll('.mezzo-btn');

    document.getElementById('start-btn').addEventListener('click', start);
    document.getElementById('restart-btn').addEventListener('click', start);
    buttons.forEach(b => b.addEventListener('click', () => onPick(b)));

    function start() {
      // Estrae nuove 6 scene a ogni partita: pool di 14 random
      ROUNDS = pescaScene();
      cur = 0; score = 0; locked = false;
      sbloccoAl = Date.now() + 500;
      startScr.classList.add('hide');
      endScr.classList.add('hide');
      gameScr.classList.remove('hide');
      drawProgress();
      render();
    }

    function drawProgress() {
      progEl.innerHTML = '';
      for (let i = 0; i < ROUNDS.length; i++) {
        const d = document.createElement('span');
        d.className = 'dot' + (i < cur ? ' done' : i === cur ? ' now' : '');
        progEl.appendChild(d);
      }
    }

    function render() {
      const r = ROUNDS[cur];
      emoEl.textContent = r.emo;
      testoEl.textContent = r.testo;
      buttons.forEach(b => { b.classList.remove('correct', 'wrong', 'dim'); b.disabled = false; });
      const perEl = document.getElementById('perche');
      if (perEl) { perEl.classList.add('hide'); perEl.textContent = ''; }
      locked = false;
      drawProgress();
      if (window.GameCoach && window.GameCoach.clearHint) { window.GameCoach.clearHint(); }
    }

    function onPick(btn) {
      if (locked || Date.now() < sbloccoAl) return;
      // Doppio tocco: fino all'emergenza successiva i pulsanti restano bloccati.
      locked = true;
      buttons.forEach(b => { b.disabled = true; });
      if (window.AudioSintetico) window.AudioSintetico.init();
      const tipo = btn.getAttribute('data-tipo');
      const giusto = ROUNDS[cur].giusto;
      const perche = ROUNDS[cur].perche;
      const perEl = document.getElementById('perche');
      if (perEl && perche) {
        perEl.textContent = '💡 ' + perche;
        perEl.classList.remove('hide');
        // Sul telefono la spiegazione cade sotto le scelte: la si porta in vista.
        if (window.InfInVista) window.InfInVista(perEl);
      }
      if (tipo === giusto) {
        btn.classList.add('correct');
        score++;
        if (window.AudioSintetico) window.AudioSintetico.dingPositivo();
      } else {
        btn.classList.add('wrong');
        if (window.AudioSintetico) window.AudioSintetico.tonoNeutro();
        buttons.forEach(b => {
          if (b.getAttribute('data-tipo') === giusto) b.classList.add('correct');
          else if (b !== btn) b.classList.add('dim');
        });
        if (window.GameCoach && window.GameCoach.hint) {
          var TIPS = {
            pompiere: 'Pompieri = fuoco, gas, persone bloccate.',
            ambulanza: 'Ambulanza = qualcuno è ferito o sta male.',
            volontari: 'Volontari = aiuti dopo l\'emergenza (acqua, cibo, tende).'
          };
          window.GameCoach.hint(TIPS[giusto] || 'In Italia chiami sempre il 1-1-2.', '/numeri-utili/');
        }
      }
      setTimeout(() => {
        cur++;
        if (cur >= ROUNDS.length) finish();
        else render();
      }, 2600); // tempo per leggere o ascoltare il perché
    }

    function finish() {
      gameScr.classList.add('hide');
      endScr.classList.remove('hide');
      document.getElementById('punti').textContent = score;
      const stars = score >= 6 ? '⭐⭐⭐' : score >= 4 ? '⭐⭐' : score >= 2 ? '⭐' : '👍';
      document.getElementById('stelle').textContent = stars;
    }
  })();
  
