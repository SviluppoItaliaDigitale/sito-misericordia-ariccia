  (function () {
    'use strict';

    // Catalogo cartelli: 16 opzioni con pittogrammi ISO 7010 ufficiali
    // (static/pittogrammi/iso7010/, PD-shape/CC0 da Wikimedia) e ARASAAC
    // (CC BY-NC-SA 4.0) per i concetti che ISO non copre direttamente.
    var ISO  = '/giochi/comune/pittogrammi/iso7010/';
    var ARAS = '/giochi/comune/pittogrammi/arasaac/';
    var CATALOGO = {
      fuoco:     { img: ISO  + 'materiale-infiammabile.svg',  sfondo: 'sfondo-giallo', nome: 'il fuoco',
                   perche: 'I cartelli gialli con il triangolo avvisano di un pericolo: qui il fuoco.' },
      alta:      { img: ISO  + 'pericolo-elettrico.svg',      sfondo: 'sfondo-giallo', nome: 'l\'alta tensione (la corrente elettrica)',
                   perche: 'Il fulmine giallo avvisa che lì c\'è la corrente elettrica: non toccare i cavi.' },
      scivolo:   { img: ISO  + 'pavimento-scivoloso.svg',     sfondo: 'sfondo-giallo', nome: 'attenzione: pavimento scivoloso',
                   perche: 'Il pavimento bagnato fa scivolare: cammina piano e con scarpe asciutte.' },
      caduta:    { img: ISO  + 'pericolo-caduta.svg',       sfondo: 'sfondo-giallo', nome: 'attenzione al rischio di caduta',
                   perche: 'Il triangolo giallo con la persona che cade dice "stai attento": qui si può cadere.' },
      fumo:      { img: ISO  + 'vietato-fumare.svg',          sfondo: 'sfondo-rosso',  nome: 'vietato fumare',
                   perche: 'I cartelli rotondi rossi sono divieti: qui non si può fumare perché può prendere fuoco.' },
      entrare:   { img: ISO  + 'vietato-pedoni.svg',          sfondo: 'sfondo-rosso',  nome: 'vietato entrare',
                   perche: 'Il rosso col taglio significa "non fare": qui non puoi entrare perché è pericoloso.' },
      // Le icone ARASAAC mostrano l'oggetto SENZA il simbolo di divieto.
      // Per i cartelli "vietato X" che usano queste icone serve l'overlay
      // CSS (cerchio rosso barrato) altrimenti il bambino vede solo "ascensore"
      // o "cibo" e non capisce che e' un divieto. overlay: 'divieto' attiva
      // .divieto-overlay che disegna il cerchio + sbarra via ::before/::after.
      ascensore: { img: ARAS + 'ascensore.png',               sfondo: 'sfondo-rosso',  nome: 'vietato usare l\'ascensore', overlay: 'divieto',
                   perche: 'Durante un\'emergenza l\'ascensore può bloccarsi: usa sempre le scale.' },
      mangiare:  { img: ARAS + 'cibo.png',                    sfondo: 'sfondo-rosso',  nome: 'vietato mangiare e bere', overlay: 'divieto',
                   perche: 'In alcuni posti (laboratori, sale operative) non si mangia e non si beve per sicurezza.' },
      casco:     { img: ISO  + 'casco-protettivo.svg',        sfondo: 'sfondo-blu',    nome: 'mettere il casco',
                   perche: 'I cartelli blu rotondi sono obblighi: qui devi mettere il casco per proteggere la testa.' },
      guanti:    { img: ISO  + 'guanti-protettivi.svg',       sfondo: 'sfondo-blu',    nome: 'mettere i guanti',
                   perche: 'I guanti proteggono le mani da tagli, scottature e materiali sporchi.' },
      mascherina:{ img: ISO  + 'maschera-protettiva.svg',     sfondo: 'sfondo-blu',    nome: 'mettere la mascherina',
                   perche: 'La mascherina protegge naso e bocca da fumo, polvere o malattie.' },
      croce:     { img: ISO  + 'cassetta-primo-soccorso.svg', sfondo: 'sfondo-verde',  nome: 'il primo soccorso',
                   perche: 'I cartelli verdi indicano un posto di sicurezza: qui ci sono cerotti, bende e medicazioni.' },
      raccolta:  { img: ISO  + 'punto-raccolta.svg',          sfondo: 'sfondo-verde',  nome: 'il punto di raccolta',
                   perche: 'Dopo l\'evacuazione tutti vanno qui in fila: serve a contare chi è uscito.' },
      uscita:    { img: ISO  + 'uscita-emergenza-destra.svg', sfondo: 'sfondo-uscita', nome: 'l\'uscita di emergenza',
                   perche: 'I cartelli verdi con la freccia indicano la strada più sicura per uscire.' },
      estintore: { img: ISO  + 'estintore.svg',               sfondo: 'sfondo-vvf',    nome: 'l\'estintore per spegnere il fuoco',
                   perche: 'I cartelli rossi indicano gli strumenti antincendio: qui c\'è l\'estintore. Solo gli adulti lo usano.' },
      vvf:       { img: ISO  + 'telefono-antincendio.svg',    sfondo: 'sfondo-vvf',    nome: 'i vigili del fuoco',
                   perche: 'Il telefono rosso ricorda di chiamare i pompieri: in Italia il numero è 1-1-2.' },
      allarme:   { img: ISO  + 'pulsante-allarme-antincendio.svg', sfondo: 'sfondo-vvf', nome: 'il pulsante dell\'allarme antincendio',
                   perche: 'Il quadrato rosso indica il pulsante che fa suonare l\'allarme: si preme solo se c\'è un vero pericolo.' },
      scala:     { img: ISO  + 'scala-antincendio.svg',       sfondo: 'sfondo-vvf',    nome: 'la scala antincendio',
                   perche: 'Il cartello rosso indica la scala che si usa per l\'emergenza quando c\'è un incendio.' },
      dae:       { img: ISO  + 'defibrillatore-dae.svg',      sfondo: 'sfondo-verde',  nome: 'il defibrillatore (DAE)',
                   perche: 'Il cartello verde col cuore indica il defibrillatore: serve agli adulti per aiutare un cuore che si ferma.' },
      barella:   { img: ISO  + 'barella.svg',                 sfondo: 'sfondo-verde',  nome: 'la barella per il soccorso',
                   perche: 'Il cartello verde con la barella indica dove si trova la barella per trasportare chi si è fatto male.' },
      telefono:  { img: ISO  + 'telefono-emergenza.svg',      sfondo: 'sfondo-verde',  nome: 'il telefono di emergenza',
                   perche: 'I cartelli verdi indicano le cose che aiutano: da questo telefono si chiama aiuto.' },
      caldo:     { img: ISO  + 'superficie-calda.svg',        sfondo: 'sfondo-giallo', nome: 'attenzione: superficie calda',
                   perche: 'Il triangolo giallo avvisa che quella superficie scotta: non toccarla.' },
      toccare:   { img: ISO  + 'vietato-toccare.svg',         sfondo: 'sfondo-rosso',  nome: 'vietato toccare',
                   perche: 'Il cerchio rosso barrato dice di non toccare: può essere pericoloso.' },
      giubbetto: { img: ISO  + 'alta-visibilita.svg',         sfondo: 'sfondo-blu',    nome: 'mettere il giubbetto ad alta visibilità',
                   perche: 'Il cartello blu dice di mettere il giubbetto che si vede da lontano, come quello dei volontari.' }
    };

    // Pool di domande: ogni partita ne pesca 12 random, divise in 2 round
    // da 6 (no overlap fra round). I round sono comunque in ordine random
    // per non essere prevedibili dopo la prima partita. Copre tutti e 24 i
    // cartelli del CATALOGO (pool 2x rispetto alle 12 domande giocate).
    var POOL_DOMANDE = [
      { target: 'uscita',    testo: 'Tocca il cartello che indica dove si esce in emergenza.' },
      { target: 'fuoco',     testo: 'Tocca il cartello che avvisa del pericolo di incendio.' },
      { target: 'casco',     testo: 'Tocca il cartello che dice di mettere il casco.' },
      { target: 'fumo',      testo: 'Tocca il cartello dove è vietato fumare.' },
      { target: 'croce',     testo: 'Tocca il cartello che indica il primo soccorso.' },
      { target: 'estintore', testo: 'Tocca il cartello dell\'estintore per spegnere il fuoco.' },
      { target: 'ascensore', testo: 'Tocca il cartello che dice di non prendere l\'ascensore.' },
      { target: 'raccolta',  testo: 'Tocca il cartello del punto dove ci si raduna tutti insieme.' },
      { target: 'alta',      testo: 'Tocca il cartello che avvisa della corrente elettrica.' },
      { target: 'scivolo',   testo: 'Tocca il cartello che avvisa di stare attenti perché il pavimento è scivoloso.' },
      { target: 'mascherina',testo: 'Tocca il cartello che dice di mettere la mascherina.' },
      { target: 'vvf',       testo: 'Tocca il cartello dei vigili del fuoco.' },
      { target: 'guanti',    testo: 'Tocca il cartello che dice di mettere i guanti per le mani.' },
      { target: 'caduta',    testo: 'Tocca il cartello che avvisa che potresti cadere.' },
      { target: 'entrare',   testo: 'Tocca il cartello che dice di non entrare.' },
      { target: 'mangiare',  testo: 'Tocca il cartello che dice di non mangiare e di non bere.' },
      { target: 'allarme',   testo: 'Tocca il cartello del pulsante che fa suonare l\'allarme.' },
      { target: 'scala',     testo: 'Tocca il cartello della scala che si usa se c\'è un incendio.' },
      { target: 'dae',       testo: 'Tocca il cartello verde con il cuore del defibrillatore.' },
      { target: 'barella',   testo: 'Tocca il cartello della barella per chi si è fatto male.' },
      { target: 'telefono',  testo: 'Tocca il cartello del telefono per chiamare aiuto.' },
      { target: 'caldo',     testo: 'Tocca il cartello che avvisa che una cosa scotta.' },
      { target: 'toccare',   testo: 'Tocca il cartello che dice di non toccare.' },
      { target: 'giubbetto', testo: 'Tocca il cartello che dice di mettere il giubbetto che si vede da lontano.' }
    ];
    var ROUNDS = []; // popolato a inizio partita

    var cartelliEl = document.getElementById('cartelli');
    var domandaEl = document.getElementById('domanda');
    var feedbackEl = document.getElementById('feedback');
    var progressEl = document.getElementById('progress');
    var endEl = document.getElementById('end');
    var roundUpEl = document.getElementById('round-up');
    var roundUpTitolo = document.getElementById('round-up-titolo');
    var levelBadge = document.getElementById('level-badge');
    var gameCard = document.getElementById('game-card');
    var restartBtn = document.getElementById('restart');
    var nextRoundBtn = document.getElementById('next-round');

    var round = 0;
    var errors = 0;
    var domande = [];
    var roundIdx = 0;
    // Doppio tocco sul pulsante che avvia una partita, un livello o un round: il secondo tocco
    // non deve finire sulla risposta che compare sotto il dito. Per mezzo secondo si ignora.
    var sbloccoAl = 0;

    function shuffle(arr) {
      var a = arr.slice();
      for (var i = a.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var t = a[i]; a[i] = a[j]; a[j] = t;
      }
      return a;
    }

    function avviaRound() {
      domande = shuffle(ROUNDS[roundIdx]);
      round = 0;
      sbloccoAl = Date.now() + 500;
      endEl.classList.add('hide');
      roundUpEl.classList.add('hide');
      gameCard.classList.remove('hide');
      levelBadge.textContent = 'Round ' + (roundIdx + 1) + ' di ' + ROUNDS.length;
      renderProgress();
      showRound();
    }

    function start() {
      // Ricostruisce ROUNDS pescando domande random dal POOL di 16,
      // divise in 2 round da 6 senza overlap.
      var pool = shuffle(POOL_DOMANDE);
      ROUNDS = [pool.slice(0, 6), pool.slice(6, 12)];
      roundIdx = 0;
      errors = 0;
      avviaRound();
    }

    function renderProgress() {
      progressEl.innerHTML = '';
      for (var i = 0; i < domande.length; i++) {
        var d = document.createElement('span');
        d.className = 'dot' + (i < round ? ' done' : (i === round ? ' now' : ''));
        progressEl.appendChild(d);
      }
    }

    function showRound() {
      if (round >= domande.length) { fineRound(); return; }
      renderProgress();
      var q = domande[round];
      domandaEl.textContent = q.testo;
      feedbackEl.textContent = '';
      cartelliEl.innerHTML = '';
      // 1 giusto + 3 distrattori
      var ids = Object.keys(CATALOGO).filter(function (k) { return k !== q.target; });
      var distrattori = shuffle(ids).slice(0, 3);
      var opzioni = shuffle([q.target].concat(distrattori));
      opzioni.forEach(function (id) {
        var c = CATALOGO[id];
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cartello-btn ' + c.sfondo;
        // Se il cartello e' "vietato X" e l'icona non ha gia' il simbolo
        // di divieto (es. ARASAAC ascensore/cibo), aggiungo classe overlay
        // che disegna cerchio rosso barrato via CSS sopra l'icona.
        if (c.overlay === 'divieto') btn.classList.add('divieto-overlay');
        btn.setAttribute('aria-label', 'Cartello ' + c.nome);
        var img = document.createElement('img');
        img.src = c.img;
        img.alt = '';
        img.setAttribute('aria-hidden', 'true');
        img.className = 'cartello-img';
        img.loading = 'lazy';
        btn.appendChild(img);
        btn.addEventListener('click', function () { scegli(id, btn); });
        cartelliEl.appendChild(btn);
      });
      if (window.AudioSintetico) window.AudioSintetico.init();
    }

    var inPassaggio = false;
    // Esito visibile anche senza colori: bollino con spunta o croce (infanzia.css).
    function segnaEsito(btn, ok) {
      togliEsito(btn);
      var s = document.createElement('span');
      s.className = 'inf-esito' + (ok ? '' : ' no');
      s.setAttribute('aria-hidden', 'true');
      btn.appendChild(s);
    }
    function togliEsito(btn) {
      var v = btn.querySelector('.inf-esito');
      if (v) btn.removeChild(v);
    }

    function scegli(id, btn) {
      if (inPassaggio || Date.now() < sbloccoAl) return;
      var q = domande[round];
      if (id === q.target) {
        inPassaggio = true;
        btn.classList.add('correct');
        segnaEsito(btn, true);
        // Spiegazione didattica del cartello: 1 frase semplice (3-6 anni)
        // sul significato del simbolo, non solo la conferma.
        var perche = CATALOGO[id].perche || '';
        feedbackEl.innerHTML = 'Giusto! Hai trovato ' + CATALOGO[id].nome + '.' +
          (perche ? ' <small style="display:block;margin-top:.3rem;font-weight:400;color:#0f5132;">💡 ' + perche + '</small>' : '');
        if (window.InfInVista) window.InfInVista(feedbackEl);
        feedbackEl.style.color = '#1E6B34';
        cartelliEl.querySelectorAll('button').forEach(function (b) { b.disabled = true; if (b !== btn) b.classList.add('dim'); });
        if (window.AudioSintetico) window.AudioSintetico.dingPositivo();
        if (window.GameCoach && window.GameCoach.clearHint) { window.GameCoach.clearHint(); }
        setTimeout(function () {
          inPassaggio = false;
          round++;
          showRound();
        }, 2400);
      } else {
        errors++;
        btn.classList.add('wrong');
        segnaEsito(btn, false);
        feedbackEl.textContent = 'Quasi! Riprova: cerca ' + CATALOGO[q.target].nome + '.';
        if (window.InfInVista) window.InfInVista(feedbackEl);
        feedbackEl.style.color = '#B3261E';
        if (window.AudioSintetico) window.AudioSintetico.tonoNeutro();
        setTimeout(function () { btn.classList.remove('wrong'); togliEsito(btn); }, 900);
        if (window.GameCoach && window.GameCoach.hint) {
          window.GameCoach.hint('Verde = sicurezza (uscita, primo soccorso). Rosso = divieto. Giallo = attenzione. Blu = obbligo (casco, guanti).', 'https://www.protezionecivilegenzano.it/pittogrammi/');
        }
      }
    }

    function fineRound() {
      if (roundIdx < ROUNDS.length - 1) {
        gameCard.classList.add('hide');
        roundUpEl.classList.remove('hide');
        roundUpTitolo.textContent = 'Round ' + (roundIdx + 1) + ' superato!';
        if (window.AudioSintetico){
          window.AudioSintetico.tono({freq:523,durata:.15});
          setTimeout(function(){ window.AudioSintetico.tono({freq:659,durata:.15}); },180);
        }
      } else {
        finish();
      }
    }

    function finish() {
      gameCard.classList.add('hide');
      roundUpEl.classList.add('hide');
      endEl.classList.remove('hide');
      if (window.AudioSintetico) {
        window.AudioSintetico.tono({ freq: 523, durata: 0.2 });
        setTimeout(function () { window.AudioSintetico.tono({ freq: 659, durata: 0.2 }); }, 200);
        setTimeout(function () { window.AudioSintetico.tono({ freq: 784, durata: 0.3 }); }, 400);
      }
      var totale = ROUNDS.reduce(function(s,r){ return s + r.length; }, 0);
      var punti = Math.max(1, totale - errors);
      if (window.GiochiUtil) window.GiochiUtil.salvaEMostraAttestato('trova-cartello', punti, totale, '#end');
    }

    nextRoundBtn.addEventListener('click', function(){
      // Doppio tocco: il secondo tocco non deve saltare un round né cercarne uno che non esiste.
      if (roundUpEl.classList.contains('hide') || roundIdx >= ROUNDS.length - 1) return;
      roundIdx++;
      avviaRound();
    });
    restartBtn.addEventListener('click', function(){
      if (endEl.classList.contains('hide')) return;
      start();
    });
    start();
  })();
  
