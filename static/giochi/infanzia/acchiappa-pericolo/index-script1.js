  (function () {
    'use strict';

    // Pool di 14 scene: ogni scena ha 4 oggetti, uno solo è "pericoloso".
    // Ad ogni partita ne pesca 6 random per rigiocabilita'. I temi coprono
    // sicurezza domestica + rischi PC (terremoto, alluvione, vento, fuoco).
    const POOL = [
      {
        domanda: 'Cosa NON puoi toccare in cucina?',
        perche: 'La fiamma del fornello scotta tantissimo. Chiama sempre un adulto.',
        items: [
          { emo: '🍎', nome: 'Mela', danger: false },
          { emo: '🍞', nome: 'Pane', danger: false },
          { emo: '🔥', nome: 'Fiamma', danger: true },
          { emo: '🥛', nome: 'Latte', danger: false }
        ]
      },
      {
        domanda: 'Cosa è pericoloso a casa?',
        perche: "La presa elettrica ha la corrente: non infilarci le dita o oggetti.",
        items: [
          { emo: '🧸', nome: 'Orsetto', danger: false },
          { emo: '⚡', nome: 'Presa elettrica', danger: true },
          { emo: '📚', nome: 'Libro', danger: false },
          { emo: '🪀', nome: 'Yo-yo', danger: false }
        ]
      },
      {
        domanda: 'Cosa NON puoi prendere?',
        perche: 'I petardi possono far male alle mani e agli occhi. Solo i grandi li usano.',
        items: [
          { emo: '✏️', nome: 'Matita', danger: false },
          { emo: '🪪', nome: 'Tessera', danger: false },
          { emo: '🧨', nome: 'Petardo', danger: true },
          { emo: '🎨', nome: 'Pennello', danger: false }
        ]
      },
      {
        domanda: 'Cosa fa pericolo se cammini in montagna?',
        perche: 'Sui sentieri di montagna possono cadere sassi: guarda sempre in alto e cammina lontano dalle pareti.',
        items: [
          { emo: '🌳', nome: 'Albero', danger: false },
          { emo: '🪨', nome: 'Sasso che cade', danger: true },
          { emo: '🏠', nome: 'Casa', danger: false },
          { emo: '🌷', nome: 'Fiore', danger: false }
        ]
      },
      {
        domanda: 'Cosa è pericoloso se piove fortissimo?',
        perche: "L'acqua in strada può nascondere buche profonde o portarti via. Stai lontano e aspetta che smetta.",
        items: [
          { emo: '☔', nome: 'Ombrello', danger: false },
          { emo: '🌊', nome: 'Acqua per strada', danger: true },
          { emo: '🧥', nome: 'Giacca', danger: false },
          { emo: '👢', nome: 'Stivali', danger: false }
        ]
      },
      {
        domanda: 'Cosa NON tocco MAI?',
        perche: 'Le medicine sembrano caramelle ma fanno male. Solo mamma o papà te le danno quando servono.',
        items: [
          { emo: '🎈', nome: 'Palloncino', danger: false },
          { emo: '💊', nome: 'Medicine', danger: true },
          { emo: '🍓', nome: 'Fragola', danger: false },
          { emo: '📱', nome: 'Telefono', danger: false }
        ]
      },
      {
        domanda: 'Durante un terremoto cosa NON è sicuro?',
        perche: 'Vicino alla finestra i vetri possono rompersi. Mettiti SOTTO il tavolo finché non finisce la scossa.',
        items: [
          { emo: '🪟', nome: 'Vicino alla finestra', danger: true },
          { emo: '🪑', img: 'nascondersi-tavolo', nome: 'Sotto il tavolo', danger: false },
          { emo: '🚪', nome: 'Vano della porta nel muro spesso', danger: false },
          { emo: '🛏️', nome: 'Sotto un letto robusto', danger: false }
        ]
      },
      {
        domanda: 'Se piove tantissimo cosa NON faccio?',
        perche: "I sottopassi allagati nascondono l'acqua: anche le auto galleggiano via. Mai entrarci, neanche a piedi.",
        items: [
          { emo: '🚗', nome: 'Sottopasso allagato', danger: true },
          { emo: '🏠', nome: 'Stare in casa', danger: false },
          { emo: '👢', nome: 'Stivali di gomma', danger: false },
          { emo: '☂️', nome: 'Aprire l\'ombrello', danger: false }
        ]
      },
      {
        domanda: 'Se sento odore di gas in casa, NON devo:',
        perche: "Non accendere o spegnere luci e non usare il telefono dentro casa. Avvisa a voce un adulto ed esci subito con lui. Il 112 si chiama da fuori.",
        items: [
          { emo: '👩', nome: 'Avvisare un adulto', danger: false },
          { emo: '💡', nome: 'Accendere la luce', danger: true },
          { emo: '📞', nome: 'Chiamare il 112 da fuori', danger: false },
          { emo: '🚶', nome: 'Uscire da casa', danger: false }
        ]
      },
      {
        domanda: 'Durante un temporale cosa NON tocco?',
        perche: 'Durante un temporale non toccare cavi, spine o apparecchi collegati alla corrente. Solo un adulto può staccare le spine prima che inizi il temporale, se è sicuro farlo.',
        items: [
          { emo: '📺', nome: 'Cavi della TV', danger: true },
          { emo: '🛋️', nome: 'Divano', danger: false },
          { emo: '📚', nome: 'Libro', danger: false },
          { emo: '🍪', nome: 'Biscotto', danger: false }
        ]
      },
      {
        domanda: 'In bosco con vento forte cosa fa pericolo?',
        perche: 'Gli alberi alti con vento forte possono cadere. Allontanati dai boschi e cerca un edificio robusto.',
        items: [
          { emo: '🌲', nome: 'Albero alto che dondola', danger: true },
          { emo: '🍄', nome: 'Funghi sul terreno', danger: false },
          { emo: '🌿', nome: 'Erba bassa', danger: false },
          { emo: '🐌', nome: 'Lumaca', danger: false }
        ]
      },
      {
        domanda: 'Quando fa caldissimo, cosa NON faccio?',
        perche: "Correre al sole nelle ore più calde può farti svenire. Stai all'ombra dalle 11 alle 18 e bevi tanta acqua.",
        items: [
          { emo: '🥤', nome: 'Bere acqua', danger: false },
          { emo: '🧴', nome: 'Crema solare', danger: false },
          { emo: '⛱️', nome: 'Stare all\'ombra', danger: false },
          { emo: '☀️', nome: 'Correre al sole nelle ore calde', danger: true }
        ]
      },
      {
        domanda: 'Se vedo fuoco nel bosco cosa NON faccio?',
        perche: 'Davanti al fuoco non si fanno selfie: il vento può cambiare in un attimo. Allontanati e chiama il 112 con un adulto.',
        items: [
          { emo: '📞', nome: 'Chiamo il 112 con un adulto', danger: false },
          { emo: '🤳', nome: 'Faccio un selfie col fuoco dietro', danger: true },
          { emo: '🏃', img: 'scappare', nome: 'Mi allontano dal fumo', danger: false },
          { emo: '👀', nome: 'Guardo da dove arriva il vento', danger: false }
        ]
      },
      {
        domanda: 'Quale di questi NON va nel kit di emergenza?',
        perche: 'Il gelato si scioglie subito. Lo zaino di emergenza vuole cose che durano: torcia, acqua, biscotti.',
        items: [
          { emo: '🔦', nome: 'Torcia a pile', danger: false },
          { emo: '💧', nome: 'Bottiglia d\'acqua', danger: false },
          { emo: '🍦', nome: 'Gelato', danger: true },
          { emo: '🩹', nome: 'Cerotti', danger: false }
        ]
      },
      {
        domanda: 'Sono solo a casa e suona la porta. Cosa NON faccio?',
        perche: 'Mai aprire a sconosciuti quando sei solo. Chiama un grande al telefono prima.',
        items: [
          { emo: '📞', nome: 'Chiamo mamma o papà al telefono', danger: false },
          { emo: '🚪', nome: 'Apro subito la porta', danger: true },
          { emo: '👀', nome: 'Guardo dallo spioncino', danger: false },
          { emo: '🤫', nome: 'Sto in silenzio se non riconosco la voce', danger: false }
        ]
      },
      {
        domanda: 'In strada con la mamma vedo un cane senza padrone che ringhia. Cosa NON faccio?',
        perche: 'Mai correre o tendere la mano a un cane sconosciuto: si spaventa e può mordere.',
        items: [
          { emo: '🚶', nome: 'Cammino lontano e tranquillo con la mamma', danger: false },
          { emo: '🏃', nome: 'Corro velocissimo', danger: true },
          { emo: '🤚', nome: 'Tengo le mani lungo il corpo', danger: false },
          { emo: '👁️', nome: 'Non lo guardo negli occhi', danger: false }
        ]
      },
      {
        domanda: 'A scuola suona l\'allarme: cosa NON devo fare?',
        perche: 'In evacuazione non si torna mai indietro a prendere lo zaino: ti perdi e blocchi gli altri.',
        items: [
          { emo: '🚶', nome: 'Mi metto in fila col capofila', danger: false },
          { emo: '🎒', nome: 'Torno in classe a prendere lo zaino', danger: true },
          { emo: '🪜', img: 'scendere-scale', nome: 'Uso le scale, non l\'ascensore', danger: false },
          { emo: '✋', nome: 'Cammino veloce ma senza correre', danger: false }
        ]
      },
      {
        domanda: 'Allerta meteo arancione. Cosa NON faccio?',
        perche: 'Con allerta meteo evita i parchi: alberi, fulmini e oggetti volanti diventano pericolosi.',
        items: [
          { emo: '🏠', nome: 'Resto in casa con la famiglia', danger: false },
          { emo: '⛹️', nome: 'Vado a giocare al parco', danger: true },
          { emo: '📻', nome: 'Ascolto le notizie alla radio', danger: false },
          { emo: '🪟', nome: 'Chiudo bene le finestre', danger: false }
        ]
      },
      {
        domanda: 'C’è un incendio nel palazzo, ma le scale sono libere dal fumo. Cosa NON faccio?',
        perche: 'Mai usare l’ascensore quando c’è un incendio. Esci solo se le scale sono libere. Se non puoi uscire per il fumo, non entrarci: chiudi la porta, chiama subito il 112 e dì dove sei.',
        items: [
          { emo: '🚪', nome: 'Esco di casa con calma', danger: false },
          { emo: '🛗', img: 'ascensore', nome: 'Prendo l\'ascensore', danger: true },
          { emo: '🪜', img: 'scendere-scale', nome: 'Uso le scale libere dal fumo', danger: false },
          { emo: '📞', nome: 'Chiamo il 112 da un posto sicuro', danger: false }
        ]
      }
    ];

    // Fonti sicurezza, verificate il 02/01/2027:
    // https://www.vigilfuoco.it/sites/default/files/2024-07/ita_vademecum.pdf#page=18
    // https://www.vigilfuoco.it/sites/default/files/2024-07/ita_vademecum.pdf#page=13
    // https://www.protezionecivile.gov.it/it/approfondimento/in-caso-di-temporali-e-fulmini/
    // Fisher-Yates: ogni ordine ha la stessa probabilità, anche per gli oggetti.
    function shuffle(arr){
      for (let i = arr.length - 1; i > 0; i--){
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    }
    function pescaScene(){
      return shuffle(POOL.slice()).slice(0, 6);
    }
    let SCENE = pescaScene();

    let cur = 0, score = 0, locked = false;
    // Doppio tocco sul pulsante che avvia una partita, un livello o un round: il secondo tocco
    // non deve finire sulla risposta che compare sotto il dito. Per mezzo secondo si ignora.
    var sbloccoAl = 0;
    const startScr = document.getElementById('start-screen');
    const gameScr = document.getElementById('game-screen');
    const endScr = document.getElementById('end-screen');
    const promptEl = document.getElementById('prompt');
    const scenaEl = document.getElementById('scena');
    const progEl = document.getElementById('progress');

    document.getElementById('start-btn').addEventListener('click', start);
    document.getElementById('restart-btn').addEventListener('click', start);

    function start() {
      // Estrae 6 scene random a ogni partita dal pool di 14
      SCENE = pescaScene();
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
      for (let i = 0; i < SCENE.length; i++) {
        const d = document.createElement('span');
        d.className = 'dot' + (i < cur ? ' done' : i === cur ? ' now' : '');
        progEl.appendChild(d);
      }
    }

    function render() {
      const scena = SCENE[cur];
      promptEl.textContent = scena.domanda;
      scenaEl.innerHTML = '';
      const items = shuffle([...scena.items]);
      items.forEach(it => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'item-btn';
        b.dataset.danger = it.danger ? '1' : '0';
        // Dove c'e' un pittogramma ARASAAC adatto si usa quello: le emoji piu' recenti
        // (scale, ascensore, sedia) non compaiono sui browser delle LIM meno recenti.
        var figura = it.img
          ? '<img class="item-pitto" src="/giochi/comune/pittogrammi/arasaac/' + it.img + '.png" alt="" width="72" height="72">'
          : '<span aria-hidden="true">' + it.emo + '</span>';
        b.innerHTML = figura + '<span class="nome">' + it.nome + '</span>';
        b.addEventListener('click', () => onPick(b, it));
        scenaEl.appendChild(b);
      });
      // Nascondi spiegazione precedente al cambio scena
      const perEl = document.getElementById('perche');
      if (perEl) { perEl.classList.add('hide'); perEl.textContent = ''; }
      locked = false;
      drawProgress();
    }

    function onPick(btn, it) {
      if (locked || Date.now() < sbloccoAl) return;
      // Doppio tocco: fino alla scena successiva i pulsanti restano bloccati.
      locked = true;
      scenaEl.querySelectorAll('.item-btn').forEach(b => { b.disabled = true; });
      if (window.AudioSintetico) window.AudioSintetico.init();
      // Mostra spiegazione didattica del PERCHE' della risposta giusta
      // (sia che il bambino abbia scelto bene sia che abbia sbagliato).
      const perEl = document.getElementById('perche');
      if (perEl && SCENE[cur].perche) {
        perEl.textContent = '💡 ' + SCENE[cur].perche;
        perEl.classList.remove('hide');
        // Sul telefono la spiegazione cade sotto le scelte: la si porta in vista.
        if (window.InfInVista) window.InfInVista(perEl);
      }
      if (it.danger) {
        btn.classList.add('correct');
        score++;
        if (window.AudioSintetico) window.AudioSintetico.dingPositivo();
        if (window.GameCoach && window.GameCoach.clearHint) { window.GameCoach.clearHint(); }
      } else {
        btn.classList.add('wrong');
        if (window.AudioSintetico) window.AudioSintetico.tonoNeutro();
        // mostra anche quello giusto
        scenaEl.querySelectorAll('.item-btn').forEach(b => {
          if (b.dataset.danger === '1') b.classList.add('correct');
          else if (b !== btn) b.classList.add('dim');
        });
        if (window.GameCoach && window.GameCoach.hint) {
          window.GameCoach.hint('Pericolosi: fuoco, prese elettriche, petardi, medicine. Sicuri: peluche, libri, frutta.', 'https://www.protezionecivilegenzano.it/cosa-fare-adesso/');
        }
      }
      setTimeout(() => {
        cur++;
        if (cur >= SCENE.length) {
          finish();
        } else {
          render();
        }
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
  
