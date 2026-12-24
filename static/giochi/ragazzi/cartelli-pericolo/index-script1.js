  (function () {
    'use strict';
    // Dopo un cambio di schermata, per 400 ms nessun tocco arriva a pulsanti o
    // link: il secondo tocco di un doppio tocco cadrebbe su cio' che e' comparso
    // sotto il dito (la scena nuova, la schermata finale, i link a fondo pagina).
    var bloccoTocchi = 0;
    document.addEventListener('click', function (e) {
      if (Date.now() < bloccoTocchi) { e.preventDefault(); e.stopPropagation(); }
    }, true);
    function bloccaTocchi() { bloccoTocchi = Date.now() + 400; }

    // Ogni domanda definisce: pittogramma, risposte e spiegazione.
    // CLP: i pittogrammi ufficiali GHS01-GHS09 (cartella ghs/, pubblico dominio).
    // ADR: rombo disegnato qui (colori e numero della classe) con il simbolo nero
    // ripreso dai pittogrammi GHS; classe 7 e 9 hanno trifoglio e strisce in SVG.
    // UNI EN ISO 7010: i segnali della libreria del sito (/giochi/comune/pittogrammi/iso7010/).

    var CAPITOLI = {
      clp: {
        titolo: 'Etichette CLP',
        descrizione: 'Prodotti chimici',
        campione: { img: 'ghs/ghs02-infiammabile.svg' },
        questions: [
          { ghs: 'ghs02-infiammabile', correct: 'Infiammabile', opts: ['Esplosivo', 'Infiammabile', 'Corrosivo', 'Tossico'], why: 'Fiamma su diamante CLP = GHS02. Si trova su benzina, alcool, solventi, bombolette spray, vernici a base solvente.' },
          { ghs: 'ghs01-esplosivo', correct: 'Esplosivo', opts: ['Comburente (ossidante)', 'Gas sotto pressione', 'Esplosivo', 'Tossico acuto'], why: 'Bomba che esplode = GHS01. Usato su esplosivi, munizioni, fuochi d\'artificio professionali.' },
          { ghs: 'ghs06-tossicita-acuta', correct: 'Tossico acuto', opts: ['Irritante', 'Tossico acuto', 'Corrosivo', 'Nocivo per l\'ambiente'], why: 'Teschio e tibie incrociate = GHS06. Prodotto molto pericoloso per ingestione, contatto, inalazione anche in piccole dosi.' },
          { ghs: 'ghs07-irritante-nocivo', correct: 'Irritante o nocivo', opts: ['Esplosivo', 'Tossico mortale', 'Irritante o nocivo', 'Radioattivo'], why: 'Punto esclamativo = GHS07. Prodotto che può irritare pelle e occhi, o essere nocivo a dosi elevate. Spesso su detergenti domestici.' },
          { ghs: 'ghs05-corrosivo', correct: 'Corrosivo', opts: ['Infiammabile', 'Corrosivo', 'Comburente (ossidante)', 'Gas sotto pressione'], why: 'Due provette che corrodono mano e metallo = GHS05. Acidi forti, candeggina concentrata, disgorganti: distruggono tessuti e materiali.' },
          { ghs: 'ghs04-gas-sotto-pressione', correct: 'Gas sotto pressione', opts: ['Comburente (ossidante)', 'Gas sotto pressione', 'Esplosivo', 'Infiammabile'], why: 'Bombola cilindrica = GHS04. Bombole di GPL, ossigeno, azoto: possono esplodere se riscaldate.' },
          { ghs: 'ghs03-comburente', correct: 'Comburente (ossidante)', opts: ['Infiammabile', 'Comburente (ossidante)', 'Radioattivo', 'Corrosivo'], why: 'Fiamma sopra un cerchio = GHS03, comburente. Il prodotto alimenta la combustione e rende più violento un incendio: perossido di idrogeno concentrato, clorato di potassio.' },
          { ghs: 'ghs08-pericolo-salute', correct: 'Pericolo per la salute', opts: ['Tossico acuto', 'Pericolo per la salute', 'Corrosivo', 'Irritante'], why: 'Sagoma di una persona con una stella sul petto = GHS08. Prodotti cancerogeni, mutageni, tossici per la riproduzione o che danneggiano organi con esposizione prolungata.' },
          { ghs: 'ghs09-ambiente', correct: 'Pericoloso per l\'ambiente', opts: ['Infiammabile', 'Tossico acuto', 'Pericoloso per l\'ambiente', 'Radioattivo'], why: 'Pesce e albero morti = GHS09. Sostanza tossica per la vita acquatica o per l\'ecosistema: pesticidi, solventi, metalli pesanti.' }
        ]
      },
      adr: {
        titolo: 'Diamanti ADR',
        descrizione: 'Trasporto merci pericolose',
        campione: { adr: '3' },
        questions: [
          { adr: '1', correct: 'Classe 1 — Materiali esplosivi', opts: ['Classe 1 — Materiali esplosivi', 'Classe 3 — Liquidi infiammabili', 'Classe 7 — Radioattivi', 'Classe 5.1 — Materie comburenti'], why: 'ADR Classe 1, rombo arancione con la bomba che esplode: esplosivi, munizioni, fuochi d\'artificio.' },
          { adr: '2.1', correct: 'Classe 2 — Gas infiammabili', opts: ['Classe 3 — Liquidi infiammabili', 'Classe 4 — Solidi infiammabili', 'Classe 2 — Gas infiammabili', 'Classe 8 — Corrosivi'], why: 'ADR Classe 2, etichetta 2.1: fiamma su fondo rosso e numero 2 in basso. Gas infiammabili come GPL, metano, propano.' },
          { adr: '3', correct: 'Classe 3 — Liquidi infiammabili', opts: ['Classe 3 — Liquidi infiammabili', 'Classe 5.1 — Materie comburenti', 'Classe 9 — Merci diverse', 'Classe 6 — Tossici'], why: 'ADR Classe 3: fiamma su fondo rosso e numero 3 in basso. Benzina, gasolio, alcol etilico, solventi.' },
          { adr: '5.1', correct: 'Classe 5.1 — Materie comburenti', opts: ['Classe 2 — Gas', 'Classe 5.1 — Materie comburenti', 'Classe 7 — Radioattivi', 'Classe 8 — Corrosivi'], why: 'ADR Classe 5.1: fiamma sopra un cerchio su fondo giallo. Materie comburenti (ossidanti) come il perossido di idrogeno o il nitrato d\'ammonio.' },
          { adr: '6.1', correct: 'Classe 6.1 — Sostanze tossiche', opts: ['Classe 6.1 — Sostanze tossiche', 'Classe 8 — Corrosivi', 'Classe 9 — Materiali diversi', 'Classe 2 — Gas tossico'], why: 'ADR Classe 6.1: teschio su fondo bianco e numero 6 in basso. Materie tossiche per ingestione, inalazione o contatto (arsenico, cianuri).' },
          { adr: '7', correct: 'Classe 7 — Radioattivi', opts: ['Classe 1 — Esplosivi', 'Classe 5.1 — Materie comburenti', 'Classe 7 — Radioattivi', 'Classe 9 — Merci diverse'], why: 'ADR Classe 7: trifoglio della radioattività, metà superiore gialla e inferiore bianca. Radioisotopi per uso medico e industriale.' },
          { adr: '8', correct: 'Classe 8 — Corrosivi', opts: ['Classe 3 — Liquidi infiammabili', 'Classe 8 — Corrosivi', 'Classe 6.1 — Tossici', 'Classe 5.1 — Materie comburenti'], why: 'ADR Classe 8: metà superiore bianca con le provette che corrodono, metà inferiore nera. Acido solforico, soda caustica.' },
          { adr: '9', correct: 'Classe 9 — Materiali vari pericolosi', opts: ['Classe 2 — Gas', 'Classe 7 — Radioattivi', 'Classe 9 — Materiali vari pericolosi', 'Classe 5.1 — Materie comburenti'], why: 'ADR Classe 9: sette strisce verticali nere nella metà superiore. Materie e oggetti pericolosi diversi: batterie al litio, materiali magnetizzati, amianto.' }
        ]
      },
      uni: {
        titolo: 'Cartelli UNI 7010',
        descrizione: 'Luoghi di lavoro',
        campione: { img: '/giochi/comune/pittogrammi/iso7010/pericolo-generico.svg' },
        // Le UNI 7010 italiane corrispondono allo standard internazionale ISO
        // 7010. Quando possibile uso il pittogramma SVG ufficiale dalla
        // libreria del sito (rules 04a \u2014 shortcode pittogramma): coerenza
        // estetica e didattica, riconoscimento dei segnali REALI che il
        // ragazzo vedra' a scuola, in cantiere, al lavoro.
        questions: [
          { iso: 'pericolo-elettrico', tipo: 'pericolo', correct: 'Pericolo: tensione elettrica', opts: ['Pericolo: tensione elettrica', 'Obbligo: usare guanti isolanti', 'Divieto: non toccare', 'Estintore'], why: 'Triangolo giallo con bordo nero = pericolo. Il simbolo della saetta indica alta tensione.' },
          { iso: 'materiale-infiammabile', tipo: 'pericolo', correct: 'Pericolo: materiale infiammabile', opts: ['Pericolo: materiale infiammabile', 'Divieto di fumare', 'Estintore', 'Obbligo di usare la mascherina'], why: 'Triangolo giallo con fiamma: zona con materiali infiammabili. Evita fiamme libere e scintille.' },
          { iso: 'pericolo-tossico', tipo: 'pericolo', correct: 'Pericolo: sostanze tossiche', opts: ['Pericolo: sostanze tossiche', 'Divieto di fumare', 'Soccorso', 'Obbligo di mascherina'], why: 'Triangolo giallo con teschio: presenza di sostanze tossiche. Usa i DPI e rispetta le procedure.' },
          { iso: 'vietato-fumare', tipo: 'divieto', correct: 'Vietato fumare', opts: ['Vietato fumare', 'Vietato entrare', 'Divieto di bere', 'Divieto di usare fiamme libere'], why: 'Cerchio rosso con sbarra e sigaretta barrata: divieto di fumo. Obbligatorio per legge in luoghi pubblici e di lavoro.' },
          { iso: 'vietato-pedoni', tipo: 'divieto', correct: 'Vietato ai pedoni', opts: ['Vietato fumare', 'Vietato usare l\'ascensore', 'Vietato ai pedoni', 'Vietato lavorare'], why: 'Cerchio rosso con sbarra sopra una persona che cammina: qui i pedoni non possono passare, per esempio dove circolano carrelli o mezzi.' },
          { iso: 'casco-protettivo', tipo: 'obbligo', correct: 'Obbligo di casco', opts: ['Obbligo di casco', 'Obbligo di occhiali', 'Obbligo di calzature di sicurezza', 'Obbligo di guanti'], why: 'Cerchio blu con casco: obbligatorio indossare il casco di protezione. Tipico nei cantieri.' },
          { iso: 'guanti-protettivi', tipo: 'obbligo', correct: 'Obbligo di guanti di protezione', opts: ['Obbligo di guanti di protezione', 'Obbligo di mascherina', 'Obbligo di occhiali', 'Obbligo di grembiule'], why: 'Cerchio blu con guanto: usa guanti quando maneggi materiali o sostanze che possono ferirti o contaminarti.' },
          { iso: 'protezione-occhi', tipo: 'obbligo', correct: 'Obbligo di occhiali di sicurezza', opts: ['Obbligo di casco', 'Obbligo di occhiali di sicurezza', 'Obbligo di mascherina', 'Obbligo di tappi per orecchie'], why: 'Cerchio blu con occhiali: usa occhiali di sicurezza per proteggere gli occhi da polveri, schegge o schizzi.' },
          { iso: 'cassetta-primo-soccorso', tipo: 'soccorso', correct: 'Punto di primo soccorso', opts: ['Uscita di emergenza', 'Punto di primo soccorso', 'Idrante', 'Punto di raccolta'], why: 'Quadrato verde con croce bianca: qui trovi kit di medicazione o personale di primo soccorso.' },
          { iso: 'uscita-emergenza-destra', tipo: 'soccorso', correct: 'Uscita di emergenza', opts: ['Uscita di emergenza', 'Ingresso', 'Scala antincendio', 'Vietato entrare'], why: 'Quadrato verde con porta e freccia: la via di fuga in caso di emergenza. Tienila sempre libera.' },
          { iso: 'defibrillatore-dae', tipo: 'soccorso', correct: 'Defibrillatore (DAE)', opts: ['Primo soccorso', 'Defibrillatore (DAE)', 'Antincendio', 'Idrante'], why: 'Quadrato verde con cuore e saetta: posizione del defibrillatore. Va usato subito in caso di arresto cardiaco.' },
          { iso: 'punto-raccolta', tipo: 'soccorso', correct: 'Punto di raccolta', opts: ['Sala riunioni', 'Punto di raccolta', 'Ufficio informazioni', 'Uscita di emergenza'], why: 'Quadrato verde con frecce verso le persone: luogo dove riunirsi dopo un\'evacuazione per contarsi.' },
          { iso: 'estintore', tipo: 'antincendio', correct: 'Estintore', opts: ['Estintore', 'Idrante', 'Rilevatore di fumo', 'Pulsante di allarme'], why: 'Quadrato rosso con estintore: localizzazione di un estintore. Per usarlo: togli la sicura, punta il getto alla base delle fiamme, premi la leva.' },
          { iso: 'idrante-muro', tipo: 'antincendio', correct: 'Idrante antincendio', opts: ['Lavandino', 'Idrante antincendio', 'Prese acqua potabile', 'Estintore'], why: 'Quadrato rosso con manichetta: idrante o naspo. Va usato dai Vigili del Fuoco o da personale formato.' }
        ]
      }
    };

    // Aggiungo un capitolo "Mix completo"
    CAPITOLI.mix = {
      titolo: 'Mix completo',
      descrizione: 'Tutti i sistemi',
      campione: { icona: 'bi-shuffle' },
      questions: null // generato a runtime
    };

    var selectScreen = document.getElementById('select-screen');
    var quizScreen = document.getElementById('quiz-screen');
    var endScreen = document.getElementById('end-screen');
    var chapterList = document.getElementById('chapter-list');
    var hudChapter = document.getElementById('hud-chapter');
    var hudProgress = document.getElementById('hud-progress');
    var hudScore = document.getElementById('hud-score');
    var pittogrammaWrap = document.getElementById('pittogramma-wrap');
    var domandaEl = document.getElementById('domanda');
    var answersEl = document.getElementById('answers');
    var feedbackEl = document.getElementById('feedback');
    var nextBtn = document.getElementById('next-btn');
    var endMsg = document.getElementById('end-msg');
    var endScoreEl = document.getElementById('end-score');
    var endMaxEl = document.getElementById('end-max');
    var anotherBtn = document.getElementById('another-btn');

    var currentChapter = null;
    var currentCap = null;
    var questions = [];
    var idx = 0;
    var score = 0;
    // Doppio tocco (LIM): una risposta per domanda e un solo «Avanti»; un tocco
    // che arriva entro 400 ms dal cambio di schermata non conta.
    var risposto = false, prontoDa = 0, finito = false;

    function shuffle(a) {
      a = a.slice();
      for (var i = a.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var t = a[i]; a[i] = a[j]; a[j] = t;
      }
      return a;
    }

    function renderChapters() {
      chapterList.innerHTML = '';
      Object.keys(CAPITOLI).forEach(function (key) {
        var c = CAPITOLI[key];
        var card = document.createElement('div');
        card.className = 'chapter-card';
        card.setAttribute('role', 'button');
        card.setAttribute('tabindex', '0');
        var count = c.questions ? c.questions.length : 15; // il mix ne pesca 15
        card.innerHTML = '<div class="sample" aria-hidden="true">' + campioneHtml(c.campione) + '</div>' +
                        '<h3>' + c.titolo + '</h3>' +
                        '<div class="count">' + c.descrizione + ' · ' + count + ' domande</div>';
        card.addEventListener('click', function () { startChapter(key); });
        card.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); startChapter(key); }
        });
        chapterList.appendChild(card);
      });
    }

    function startChapter(key) {
      currentChapter = key;
      currentCap = CAPITOLI[key];
      if (key === 'mix') {
        questions = shuffle(
          CAPITOLI.clp.questions.map(function (q) { return { type: 'clp', q: q }; })
          .concat(CAPITOLI.adr.questions.map(function (q) { return { type: 'adr', q: q }; }))
          .concat(CAPITOLI.uni.questions.map(function (q) { return { type: 'uni', q: q }; }))
        ).slice(0, 15);
      } else {
        questions = shuffle(currentCap.questions).map(function (q) { return { type: key, q: q }; });
      }
      idx = 0;
      score = 0;
      finito = false;
      selectScreen.classList.add('hide');
      endScreen.classList.add('hide');
      quizScreen.classList.remove('hide');
      hudChapter.textContent = currentCap.titolo;
      showQuestion();
    }

    // Etichetta ADR (rombo 100x100): fondo, simbolo, numero della classe.
    var ADR = {
      '1':   { fondo: '#f39200', simbolo: 'ghs01-esplosivo', numero: '1' },
      '2.1': { fondo: '#e30613', simbolo: 'ghs02-infiammabile', numero: '2' },
      '3':   { fondo: '#e30613', simbolo: 'ghs02-infiammabile', numero: '3' },
      '5.1': { fondo: '#ffd500', simbolo: 'ghs03-comburente', numero: '5.1' },
      '6.1': { fondo: '#ffffff', simbolo: 'ghs06-tossicita-acuta', numero: '6' },
      '7':   { fondo: '#ffd500', fondoBasso: '#ffffff', speciale: 'trifoglio', numero: '7' },
      '8':   { fondo: '#ffffff', fondoBasso: '#000000', simbolo: 'ghs05-corrosivo', numero: '8', numeroChiaro: true },
      '9':   { fondo: '#ffffff', speciale: 'strisce', numero: '9' }
    };
    var adrN = 0;
    function svgAdr(cls) {
      var d = ADR[cls], id = 'adr' + (++adrN);
      var rombo = '50,1.5 98.5,50 50,98.5 1.5,50';
      var s = '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 100 100" class="adr-svg" aria-hidden="true" focusable="false">' +
        '<defs><clipPath id="' + id + 'r"><polygon points="' + rombo + '"/></clipPath>' +
        '<clipPath id="' + id + 's"><polygon points="50,20 75,45 50,70 25,45"/></clipPath>' +
        '<filter id="' + id + 'f"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -0.33 -0.33 -0.33 0 1"/></filter></defs>' +
        '<g clip-path="url(#' + id + 'r)"><rect width="100" height="100" fill="' + d.fondo + '"/>';
      if (d.fondoBasso) s += '<rect y="50" width="100" height="50" fill="' + d.fondoBasso + '"/>';
      if (d.speciale === 'strisce') {
        for (var i = 0; i < 7; i++) s += '<rect x="' + (22 + i * 8.6) + '" y="0" width="4.3" height="50" fill="#000"/>';
      }
      s += '</g>';
      if (d.simbolo) {
        // il pittogramma GHS e' un rombo bianco: il filtro rende trasparente il
        // bianco e lascia solo il simbolo nero; il bordo rosso resta fuori dal ritaglio
        s += '<g clip-path="url(#' + id + 's)"><image href="ghs/' + d.simbolo + '.svg" xlink:href="ghs/' + d.simbolo + '.svg" x="17.5" y="12.5" width="65" height="65" filter="url(#' + id + 'f)"/></g>';
      }
      if (d.speciale === 'trifoglio') {
        s += '<circle cx="50" cy="33" r="3.2" fill="#000"/>';
        [[-30], [-150], [90]].forEach(function (a) {
          var c = a[0] * Math.PI / 180, a1 = c - Math.PI / 6, a2 = c + Math.PI / 6, r1 = 5.5, r2 = 17;
          function pt(r, ang) { return (50 + r * Math.cos(ang)).toFixed(2) + ' ' + (33 + r * Math.sin(ang)).toFixed(2); }
          s += '<path fill="#000" d="M' + pt(r1, a1) + ' L' + pt(r2, a1) + ' A' + r2 + ' ' + r2 + ' 0 0 1 ' + pt(r2, a2) +
            ' L' + pt(r1, a2) + ' A' + r1 + ' ' + r1 + ' 0 0 0 ' + pt(r1, a1) + 'Z"/>';
        });
      }
      s += '<polygon points="50,6 94,50 50,94 6,50" fill="none" stroke="' + (d.numeroChiaro ? '#fff' : '#000') + '" stroke-width="1.2"/>' +
        '<polygon points="' + rombo + '" fill="none" stroke="#000" stroke-width="1"/>' +
        '<text x="50" y="86" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="' + (d.numero.length > 1 ? 11 : 14) + '" fill="' + (d.numeroChiaro ? '#fff' : '#000') + '">' + d.numero + '</text>' +
        '</svg>';
      return s;
    }

    function renderPittogramma(type, q) {
      pittogrammaWrap.innerHTML = '';
      var d = document.createElement('div');
      d.className = 'pittogramma-box';
      d.setAttribute('role', 'img');
      if (type === 'clp') {
        d.setAttribute('aria-label', 'Pittogramma di pericolo CLP');
        d.innerHTML = '<img src="ghs/' + q.ghs + '.svg" alt="" class="pitto-img">';
      } else if (type === 'adr') {
        d.setAttribute('aria-label', 'Etichetta ADR di una merce pericolosa');
        d.innerHTML = svgAdr(q.adr);
      } else {
        d.setAttribute('aria-label', 'Segnale di sicurezza UNI EN ISO 7010');
        d.innerHTML = '<img src="/giochi/comune/pittogrammi/iso7010/' + q.iso + '.svg" alt="" class="pitto-img">';
      }
      pittogrammaWrap.appendChild(d);
    }

    function campioneHtml(c) {
      if (c.img) return '<img src="' + c.img + '" alt="">';
      if (c.adr) return svgAdr(c.adr);
      return '<i class="bi ' + c.icona + '"></i>';
    }

    function showQuestion() {
      feedbackEl.classList.add('hide');
      nextBtn.classList.add('hide');
      if (idx >= questions.length) return finish();
      hudProgress.textContent = 'Domanda ' + (idx + 1) + ' di ' + questions.length;
      hudScore.textContent = 'Punti: ' + score + ' / ' + questions.length;
      var entry = questions[idx];
      renderPittogramma(entry.type, entry.q);
      domandaEl.textContent = 'Cosa rappresenta questo pittogramma?';
      risposto = false;
      prontoDa = Date.now() + 400;
      bloccaTocchi();
      answersEl.innerHTML = '';
      shuffle(entry.q.opts).forEach(function (txt) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'answer-btn';
        btn.textContent = txt;
        btn.addEventListener('click', function () { chooseAnswer(btn, txt, entry.q); });
        answersEl.appendChild(btn);
      });
    }

    function chooseAnswer(btn, txt, q) {
      if (risposto || Date.now() < prontoDa) return;
      risposto = true;
      answersEl.querySelectorAll('button').forEach(function (b) {
        b.disabled = true;
        if (b.textContent === q.correct) b.classList.add('correct');
      });
      var isOk = txt === q.correct;
      if (window.AudioSintetico) { if (isOk) window.AudioSintetico.dingPositivo(); else window.AudioSintetico.tonoNeutro(); }
      if (!isOk) btn.classList.add('wrong');
      else score++;
      hudScore.textContent = 'Punti: ' + score + ' / ' + questions.length;
      feedbackEl.className = 'feedback-box ' + (isOk ? 'ok' : 'ko');
      feedbackEl.innerHTML = '<strong>' + (isOk ? 'Giusto' : 'Sbagliato') + '.</strong>' + q.why;
      feedbackEl.classList.remove('hide');
      if (window.GameCoach) {
        if (isOk && window.GameCoach.clearHint) {
          window.GameCoach.clearHint();
        } else if (!isOk && window.GameCoach.hint) {
          var TIPS_CHAPTER = {
            CLP: 'CLP: diamante bianco con bordo rosso. Pittogramma centrale identifica il pericolo (fiamma, teschio, punto esclamativo, ecc.).',
            ADR: 'ADR: diamante colorato con numero in basso (1=esplosivo, 2=gas, 3=liquido infiammabile, 6=tossico, 7=radioattivo, 8=corrosivo).',
            UNI: 'UNI EN ISO 7010: triangolo giallo=pericolo, cerchio rosso=divieto, cerchio blu=obbligo, quadrato verde=salvataggio, quadrato rosso=antincendio.'
          };
          window.GameCoach.hint(TIPS_CHAPTER[(currentChapter || '').toUpperCase()] || 'Guarda forma e colore prima del simbolo: ti danno la categoria.', 'https://www.protezionecivilegenzano.it/pittogrammi/');
        }
      }
      nextBtn.classList.remove('hide');
      nextBtn.onclick = function () {
        if (!risposto) return;
        nextBtn.onclick = null;
        idx++;
        showQuestion();
      };
    }

    function finish() {
      if (finito) return;
      finito = true;
      bloccaTocchi();
      quizScreen.classList.add('hide');
      endScreen.classList.remove('hide');
      endScoreEl.textContent = score;
      endMaxEl.textContent = questions.length;
      var pct = score / questions.length;
      var msg;
      if (pct === 1) msg = 'Perfetto! Riconosci tutti i pittogrammi.';
      else if (pct >= 0.8) msg = 'Ottimo lavoro! Hai una buona conoscenza della segnaletica.';
      else if (pct >= 0.5) msg = 'Bene. Rigioca per memorizzare i simboli più difficili.';
      else msg = 'Occhio: questi simboli salvano vite. Riprova per fissarli.';
      endMsg.textContent = msg;
      // Form attestato gestito da /giochi/assets/js/attestato-inclusivo.js
      // (box verde "Hai partecipato!" senza soglia di punteggio).
      if (window.GiochiPC) window.GiochiPC.salvaRisultato('cartelli-pericolo', score, questions.length);
    }

    anotherBtn.addEventListener('click', function () {
      bloccaTocchi();
      endScreen.classList.add('hide');
      selectScreen.classList.remove('hide');
    });

    renderChapters();
  })();
  
