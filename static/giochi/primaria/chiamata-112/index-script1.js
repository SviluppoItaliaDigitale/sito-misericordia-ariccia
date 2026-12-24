  (function () {
    'use strict';

    var SCENARI = [
      {
        id: 'incendio-cucina',
        icon: 'bi-fire',
        titolo: 'Fumo dalla cucina',
        intro: 'Sei a casa con la nonna. Dalla cucina esce fumo nero e si sente un odore forte di bruciato. La nonna ti chiede di chiamare aiuto. Componi il 112.',
        steps: [
          {
            op: 'Numero Unico Emergenze, buongiorno. Cosa sta succedendo?',
            opCtx: 'Apertura della chiamata',
            options: [
              { text: 'C\'è del fumo nero che esce dalla cucina di casa mia.', kind: 'ok', fb: 'Perfetto: in una frase hai detto che cosa succede e dove. L\'operatore capisce subito che serve intervenire sul fuoco.' },
              { text: 'Non lo so, forse qualcosa.', kind: 'meh', fb: 'Troppo vago. L\'operatore non ha informazioni sufficienti per aiutarti. Spiega in modo semplice che cosa vedi: fumo, fiamme, odore.' },
              { text: 'Niente, volevo solo parlare con qualcuno.', kind: 'ko', fb: 'Il 112 si chiama solo per vere emergenze. Le chiamate scherzose sono un reato e tolgono tempo a chi ha davvero bisogno di aiuto.' }
            ]
          },
          {
            op: 'Mi dica dove si trova. Via, numero, città.',
            opCtx: 'Localizzazione',
            options: [
              { text: 'Via Roma 12, terzo piano, ad Ariccia.', kind: 'ok', fb: 'Perfetto. L\'indirizzo completo (via, numero, piano e comune) permette ai soccorsi di arrivare subito.' },
              { text: 'A casa mia, vicino alla scuola.', kind: 'meh', fb: 'L\'operatore non può sapere qual è la tua scuola. Servono indirizzo e comune precisi.' },
              { text: 'Non lo dico, mi hanno detto di non dare il mio indirizzo.', kind: 'ko', fb: 'Al 112 puoi e devi dire dove sei: è l\'unico modo per aiutarti. Il 112 non è una persona sconosciuta: è un servizio pubblico di emergenza.' }
            ]
          },
          {
            op: 'Ci sono altre persone in casa con lei?',
            opCtx: 'Persone presenti',
            options: [
              { text: 'Sì, c\'è mia nonna. È spaventata ma sta bene.', kind: 'ok', fb: 'Ottimo: sai dire chi c\'è e come sta. Questa informazione aiuta le squadre a sapere quante persone aiutare.' },
              { text: 'Non saprei.', kind: 'meh', fb: 'Prova a guardarti intorno e a contare chi c\'è con te: anche solo "io e la nonna" aiuta molto.' },
              { text: 'Non è una sua domanda, non le rispondo.', kind: 'ko', fb: 'L\'operatore chiede queste cose per mandarti i soccorsi giusti. È una domanda normale delle emergenze.' }
            ]
          },
          {
            op: 'Mi dica il suo nome e quanti anni ha.',
            opCtx: 'Identità di chi chiama',
            options: [
              { text: 'Mi chiamo Flavio Rossi, ho 9 anni.', kind: 'ok', fb: 'Perfetto. Nome, cognome ed età: l\'operatore sa con chi sta parlando e capisce se sei un bambino.' },
              { text: 'Chiamami Superman.', kind: 'meh', fb: 'Al 112 si dice il nome vero. Non è un gioco: stanno mandando persone ad aiutarti.' },
              { text: 'Non posso dirlo, non conosco questa persona.', kind: 'ko', fb: 'Il 112 è sempre un numero affidabile. Nome ed età servono per mandare gli aiuti giusti.' }
            ]
          },
          {
            op: 'Restate fuori dalla stanza del fumo. Non torni in cucina per niente. Ha capito?',
            opCtx: 'Istruzioni di autoprotezione',
            options: [
              { text: 'Sì, siamo usciti dalla cucina. Aspettiamo con la nonna vicino alla porta di casa.', kind: 'ok', fb: 'Bravissimo. Allontanarsi dal fumo e restare insieme è la cosa più importante da fare.' },
              { text: 'Rientro in cucina a prendere il telefono e le mie cose.', kind: 'ko', fb: 'Mai tornare verso il fumo o il fuoco per prendere oggetti. La vita vale più di qualsiasi cosa.' },
              { text: 'Apro tutte le finestre così se ne va il fumo.', kind: 'meh', fb: 'Aprire le finestre può alimentare il fuoco. Meglio chiudere le porte, uscire e aspettare i pompieri.' }
            ]
          },
          {
            op: 'Rimanga in linea. I Vigili del Fuoco stanno arrivando. Non chiuda la chiamata.',
            opCtx: 'Chiusura della chiamata',
            options: [
              { text: 'Va bene, resto al telefono con lei fino a quando arrivano.', kind: 'ok', fb: 'Esatto. L\'operatore chiude per primo la chiamata solo quando è sicuro che la situazione sia sotto controllo.' },
              { text: 'Ok, chiudo subito così non consumo la batteria.', kind: 'ko', fb: 'Non chiudere mai prima: l\'operatore potrebbe dover aggiornare i soccorsi o darti istruzioni importanti.' },
              { text: 'Chiamo anche i pompieri così arrivano prima.', kind: 'meh', fb: 'Non serve. Il 112 è già in contatto con i Vigili del Fuoco: altre chiamate rallentano solo l\'intervento.' }
            ]
          }
        ]
      },
      {
        id: 'bimbo-caduto',
        icon: 'bi-bicycle',
        titolo: 'Caduta al parco',
        intro: 'Sei al parco con il tuo amico Elio. Cadendo dalla bicicletta si fa male a una gamba e non riesce a rialzarsi. Non ci sono adulti vicino. Componi il 112.',
        steps: [
          {
            op: 'Numero Unico Emergenze, buongiorno. Mi dica cosa è successo.',
            opCtx: 'Apertura della chiamata',
            options: [
              { text: 'Un bambino è caduto dalla bicicletta e non riesce a muovere la gamba.', kind: 'ok', fb: 'Chiaro e preciso. L\'operatore capisce subito che serve un\'ambulanza per un possibile infortunio.' },
              { text: 'Un mio amico è stanco.', kind: 'meh', fb: 'Così non sembra un\'emergenza. Descrivi l\'incidente: è caduto, si è fatto male, non si muove.' },
              { text: 'Venite subito, siamo in pericolo di morte!', kind: 'meh', fb: 'Evita frasi esagerate. Dire con calma "è caduto dalla bici e si è fatto male" è più utile per capire che cosa serve.' }
            ]
          },
          {
            op: 'Mi dica dove siete esattamente.',
            opCtx: 'Localizzazione',
            options: [
              { text: 'Al parco giochi di Ariccia, vicino al campo da calcio.', kind: 'ok', fb: 'Bene: nome del parco, città e punto di riferimento. I soccorritori trovano il posto subito.' },
              { text: 'Siamo al parco.', kind: 'meh', fb: 'I parchi sono tanti. Di’ il nome del parco e la città. Se puoi, aggiungi un punto di riferimento.' },
              { text: 'Boh, siamo in giro in bici.', kind: 'ko', fb: 'Senza un indirizzo i soccorsi non possono arrivare. Guarda intorno: nome del parco, via, negozi vicini.' }
            ]
          },
          {
            op: 'Il bambino è cosciente? Riesce a parlare?',
            opCtx: 'Condizioni del ferito',
            options: [
              { text: 'Sì, parla e piange, ma non riesce a muovere la gamba destra.', kind: 'ok', fb: 'Perfetto: sai dire che è cosciente (parla) e qual è il problema (gamba). L\'operatore prepara il tipo di ambulanza giusto.' },
              { text: 'Non lo so, non gli ho chiesto.', kind: 'meh', fb: 'Chiediglielo a voce mentre parli al telefono: "Elio, mi senti? Ti fa male qui?". Anche una risposta a metà è un\'informazione.' },
              { text: 'Lo sto scuotendo per svegliarlo.', kind: 'ko', fb: 'Non muovere e non scuotere mai una persona caduta: potresti peggiorare un infortunio alla schiena. Chiamalo a voce e aspetta i soccorsi.' }
            ]
          },
          {
            op: 'Qual è il suo nome? Quanti anni ha lei?',
            opCtx: 'Identità di chi chiama',
            options: [
              { text: 'Sono Silvia Rossi, ho 10 anni.', kind: 'ok', fb: 'Perfetto. Nome ed età danno all\'operatore un\'idea di chi è al telefono e come dialogare con te.' },
              { text: 'Non posso dare i miei dati a un numero sconosciuto.', kind: 'ko', fb: 'Il 112 non è un numero sconosciuto: è un servizio pubblico di emergenza. Al 112 si può sempre dire il proprio nome.' },
              { text: 'Gigi la trottola.', kind: 'meh', fb: 'Al 112 si dice il nome vero. Non è il momento di scherzare.' }
            ]
          },
          {
            op: 'Resti vicino al bambino senza spostarlo. Copra la sua gamba ma non la tocchi.',
            opCtx: 'Istruzioni di primo soccorso',
            options: [
              { text: 'Va bene, resto accanto a lui e non lo sposto. Gli dico che l\'ambulanza sta arrivando.', kind: 'ok', fb: 'Bravissima. Stare vicino, parlare con voce calma e non muovere il ferito è il comportamento giusto.' },
              { text: 'Lo prendo in braccio e lo porto a casa sua.', kind: 'ko', fb: 'Mai spostare una persona caduta: potresti peggiorare le ferite. Aspetta sempre i soccorsi.' },
              { text: 'Lo tiro su per il braccio così vede se riesce a camminare.', kind: 'ko', fb: 'Mai sollevare qualcuno che si è fatto male. Un osso rotto o una ferita alla schiena possono peggiorare tanto.' }
            ]
          },
          {
            op: 'Resti in linea. L\'ambulanza è già in viaggio. Mi avvisa se cambia qualcosa.',
            opCtx: 'Chiusura della chiamata',
            options: [
              { text: 'Va bene, resto al telefono e la avviso se Elio si sente peggio.', kind: 'ok', fb: 'Esatto. Restare in linea permette di aggiornare i soccorsi fino al loro arrivo.' },
              { text: 'Chiudo, così non consumo la batteria del telefono.', kind: 'ko', fb: 'Non chiudere mai prima dell\'operatore: se Elio peggiora, chi avvisa l\'ambulanza?' },
              { text: 'Vado a cercare aiuto altrove, tanto l\'ambulanza arriverà.', kind: 'meh', fb: 'Meglio restare dove sei: i soccorsi cercano te all\'indirizzo che hai dato. Allontanandoti rischi che non ti trovino.' }
            ]
          }
        ]
      },
      {
        id: 'nonno-male',
        icon: 'bi-heart-pulse-fill',
        titolo: 'Il nonno sta male',
        intro: 'Sei a casa con il nonno. All\'improvviso si lamenta di un forte dolore al petto e fatica a respirare. Non riesci a chiamare i tuoi genitori. Componi il 112.',
        steps: [
          {
            op: 'Numero Unico Emergenze, buongiorno. Cosa succede?',
            opCtx: 'Apertura della chiamata',
            options: [
              { text: 'Mio nonno ha un forte dolore al petto e fatica a respirare.', kind: 'ok', fb: 'Ottimo: sintomo principale (dolore al petto) e difficoltà di respiro. L\'operatore capisce che è una cosa seria e fa partire i soccorsi sanitari.' },
              { text: 'Il nonno è stanco e si è seduto.', kind: 'meh', fb: 'Così sembra una stanchezza normale. Descrivi i sintomi veri: dolore, fiato corto, pallore, sudore freddo.' },
              { text: 'Ha solo un po\' di tosse.', kind: 'ko', fb: 'Non sottovalutare. Se il nonno ha dolore al petto e non riesce a respirare, dillo subito all\'operatore. Ogni minuto conta.' }
            ]
          },
          {
            op: 'Mi dica l\'indirizzo completo.',
            opCtx: 'Localizzazione',
            options: [
              { text: 'Via Garibaldi 5, interno 3, ad Ariccia. Il citofono è "Verdi".', kind: 'ok', fb: 'Ottimo: via, numero, interno, città e citofono. Gli addetti del 112 non devono cercare niente, arrivano dritti da te.' },
              { text: 'Abitiamo ad Ariccia.', kind: 'meh', fb: 'Serve l\'indirizzo preciso: via, numero e città. Se hai il campanello o l\'interno, dillo per aiutare l\'ambulanza.' },
              { text: 'A casa del nonno, lo sapete voi dov\'è.', kind: 'ko', fb: 'L\'operatore non sa dove abita il nonno: devi dirglielo tu. Cerca l\'indirizzo sulla posta o sul contatore se non lo ricordi.' }
            ]
          },
          {
            op: 'Quanti anni ha il nonno? Prende delle medicine abituali?',
            opCtx: 'Stato di salute',
            options: [
              { text: 'Ha 78 anni. Prende medicine per la pressione e per il cuore.', kind: 'ok', fb: 'Molto utile. Età e medicine aiutano il medico a capire subito cosa potrebbe essere successo.' },
              { text: 'Non lo so proprio.', kind: 'meh', fb: 'Se non ricordi, guarda sul tavolo o sul comodino se ci sono medicine: le scatole parlano più di noi. Almeno di’ un\'età approssimativa.' },
              { text: 'Ha 30 anni.', kind: 'ko', fb: 'Un\'età sbagliata dà all\'operatore un\'idea sbagliata di chi sta male. Se non la sai di preciso, dillo: "Non so, ma ha più di 70 anni".' }
            ]
          },
          {
            op: 'È cosciente? Riesce a parlare?',
            opCtx: 'Stato di coscienza',
            options: [
              { text: 'Sì, parla ma è pallido e suda molto.', kind: 'ok', fb: 'Informazione importantissima: pallore e sudore freddo con dolore al petto fanno pensare a un problema cardiaco. Il medico arriverà pronto.' },
              { text: 'Si è addormentato, lo sto tirando per il braccio.', kind: 'ko', fb: 'Non scuotere il nonno. Se sembra addormentato e non risponde, chiamalo a voce e avvisa subito l\'operatore.' },
              { text: 'Lo sto facendo sdraiare a testa in giù.', kind: 'ko', fb: 'Mai far mettere qualcuno a testa in giù. Con problemi al cuore o al respiro, è pericoloso. Segui le istruzioni dell\'operatore.' }
            ]
          },
          {
            op: 'Apra la porta di casa così i soccorritori possono entrare subito. Non sposti il nonno.',
            opCtx: 'Preparazione all\'arrivo',
            options: [
              { text: 'Apro la porta di casa e resto vicino al nonno.', kind: 'ok', fb: 'Perfetto. Aprire la porta fa risparmiare minuti preziosi: i soccorritori entrano subito senza dover suonare e aspettare.' },
              { text: 'Lo carico in macchina per portarlo in ospedale.', kind: 'ko', fb: 'Mai spostare una persona con dolore al petto. L\'ambulanza ha i medici e le medicine giuste: è più veloce e più sicuro.' },
              { text: 'Gli do un bicchiere d\'acqua e delle caramelle.', kind: 'ko', fb: 'Non dare acqua, cibo o medicine a una persona che sta male al petto, se non te lo dice l\'operatore. Aspetta il medico.' }
            ]
          },
          {
            op: 'Rimanga al telefono con me. L\'ambulanza sta arrivando.',
            opCtx: 'Attesa dei soccorsi',
            options: [
              { text: 'Va bene, resto in linea. Se il nonno peggiora, le dico subito.', kind: 'ok', fb: 'Esatto. Parlare con l\'operatore fino all\'arrivo dei soccorsi è la cosa più utile che puoi fare.' },
              { text: 'Chiudo la chiamata per non bloccare la linea.', kind: 'ko', fb: 'Il 112 non si "blocca" come il telefono di casa. Non chiudere mai prima dell\'operatore.' },
              { text: 'Chiamo anche il 118 così arriva un\'altra ambulanza.', kind: 'meh', fb: 'Nel Lazio il numero unico è il 112: chiamate sullo stesso caso moltiplicano la confusione e non accelerano i soccorsi.' }
            ]
          }
        ]
      },
      {
        id: 'terremoto-scuola',
        icon: 'bi-house-exclamation-fill',
        titolo: 'Dopo un terremoto',
        intro: 'Hai appena sentito una forte scossa di terremoto. Sei rimasto a casa con il fratellino. Un mobile è caduto sul suo piede. I tuoi genitori sono fuori. Componi il 112.',
        steps: [
          {
            op: 'Numero Unico Emergenze, buongiorno. Mi dica cosa è successo.',
            opCtx: 'Apertura della chiamata',
            options: [
              { text: 'C\'è stato un terremoto. A mio fratello è caduto un mobile sul piede e non riesce a muoverlo.', kind: 'ok', fb: 'Ottimo. Evento (terremoto), conseguenza (mobile caduto) e persona coinvolta (fratello, piede bloccato): l\'operatore capisce subito.' },
              { text: 'C\'è stato un botto grande.', kind: 'meh', fb: 'Spiega meglio: era un terremoto? Una scossa? Un rumore da dentro casa? Aggiungi se ci sono persone ferite.' },
              { text: 'Niente di grave, sto bene io.', kind: 'ko', fb: 'Se c\'è un ferito (tuo fratello), va detto subito. L\'operatore può aiutarti solo se conosce il problema.' }
            ]
          },
          {
            op: 'Dove si trova esattamente?',
            opCtx: 'Localizzazione',
            options: [
              { text: 'Via dei Pini 8, primo piano, Ariccia. Citofono "Marini".', kind: 'ok', fb: 'Perfetto. Indirizzo completo e citofono: i soccorsi risparmiano minuti importanti.' },
              { text: 'In un palazzo di Ariccia.', kind: 'meh', fb: 'I palazzi sono tanti. Indirizzo, numero civico e piano sono essenziali.' },
              { text: 'Non so bene, siamo appena arrivati.', kind: 'ko', fb: 'Chiedi ai vicini o guarda una bolletta: il 112 ha bisogno di un indirizzo preciso per mandare aiuto.' }
            ]
          },
          {
            op: 'Quanti anni hanno lei e suo fratello?',
            opCtx: 'Identità e soggetti coinvolti',
            options: [
              { text: 'Io ho 11 anni. Mio fratello 4.', kind: 'ok', fb: 'Informazione importantissima: sapere che il ferito è un bambino piccolo aiuta l\'operatore a mandare l\'aiuto giusto e a darti le istruzioni adatte.' },
              { text: 'Non mi va di dirlo.', kind: 'ko', fb: 'Al 112 si risponde sempre: età e dati aiutano a mandare i soccorsi giusti.' },
              { text: 'Abbiamo quella solita età dei bambini.', kind: 'meh', fb: 'Anche un\'età approssimativa aiuta. "Ho più o meno 10 anni, mio fratello è piccolo": meglio di niente.' }
            ]
          },
          {
            op: 'È in un luogo sicuro della casa? Ci sono crepe nei muri o vetri rotti?',
            opCtx: 'Sicurezza del luogo',
            options: [
              { text: 'Sì, siamo sotto il tavolo in cucina. Non vedo crepe. Ci sono solo alcuni vasi rotti.', kind: 'ok', fb: 'Ottimo. Sotto un tavolo robusto è una delle zone più sicure dopo un terremoto. Non muoverti se non serve.' },
              { text: 'Siamo in mezzo alla stanza, sto cercando di aprire la porta.', kind: 'meh', fb: 'Aprire una porta interna va bene, ma prima cerca un riparo sicuro (sotto un tavolo, vicino a un muro portante) in caso di nuove scosse.' },
              { text: 'Sto uscendo di corsa dalle scale.', kind: 'ko', fb: 'Subito dopo una scossa, le scale possono essere pericolose e l\'ascensore è vietato. Meglio aspettare dentro un punto sicuro e uscire con calma quando tutto si ferma.' }
            ]
          },
          {
            op: 'Non muova suo fratello. Resti con lui e mi tenga aggiornato. Ha il numero dei suoi genitori?',
            opCtx: 'Istruzioni e contatti',
            options: [
              { text: 'Sì, ho il numero di mamma e di papà. Sono salvati sul telefono.', kind: 'ok', fb: 'Molto bene. L\'operatore può consigliarti quando e come chiamarli senza bloccare la linea.' },
              { text: 'Non serve, tanto arrivano.', kind: 'meh', fb: 'Avvisare i genitori è importante. L\'operatore può aiutarti a dire le cose giuste senza spaventarli troppo.' },
              { text: 'Li chiamo subito e chiudo con voi.', kind: 'ko', fb: 'Non chiudere con il 112. L\'operatore è il tuo primo aiuto: i genitori vanno avvisati dopo o quando ti dice lui.' }
            ]
          },
          {
            op: 'Resti al telefono. L\'ambulanza e i Vigili del Fuoco stanno arrivando.',
            opCtx: 'Chiusura della chiamata',
            options: [
              { text: 'Va bene. Resto con mio fratello e parlo con lei fino al loro arrivo.', kind: 'ok', fb: 'Perfetto. Dopo un terremoto i soccorsi possono metterci più tempo, perché le strade possono essere danneggiate: resta in linea e segui le istruzioni dell\'operatore.' },
              { text: 'Esco di casa a cercare aiuto da solo.', kind: 'ko', fb: 'Dopo un terremoto non uscire se non devi: potresti trovare macerie, vetri o cornicioni pericolosi. Meglio restare al sicuro.' },
              { text: 'Accendo il gas così mi scaldo mentre aspetto.', kind: 'ko', fb: 'Mai toccare gas, interruttori o fiamme dopo un terremoto. Potrebbero esserci perdite di gas.' }
            ]
          }
        ]
      }
    ];

    var selectScreen = document.getElementById('select-screen');
    var callScreen = document.getElementById('call-screen');
    var endScreen = document.getElementById('end-screen');
    var scenarioList = document.getElementById('scenario-list');
    var dialogFlow = document.getElementById('dialog-flow');
    var optionsEl = document.getElementById('options');
    var feedbackEl = document.getElementById('feedback');
    var nextBtn = document.getElementById('next-btn');
    var hudScenario = document.getElementById('hud-scenario');
    var hudStep = document.getElementById('hud-step');
    var hudScore = document.getElementById('hud-score');
    var callDuration = document.getElementById('call-duration');
    var endMsg = document.getElementById('end-msg');
    var endScore = document.getElementById('end-score');
    var endMax = document.getElementById('end-max');
    var anotherBtn = document.getElementById('another-btn');

    var scenario = null;
    var stepIdx = 0;
    var score = 0;
    var maxScore = 0;
    var timerId = null;
    var seconds = 0;

    function renderScenarioList() {
      scenarioList.innerHTML = '';
      SCENARI.forEach(function (s) {
        var col = document.createElement('div');
        col.className = 'col-md-6';
        var card = document.createElement('div');
        card.className = 'scenario-card';
        card.setAttribute('role', 'button');
        card.setAttribute('tabindex', '0');
        card.innerHTML =
          '<span class="sc-icon" aria-hidden="true"><i class="bi ' + s.icon + '"></i></span>' +
          '<h3>' + s.titolo + '</h3>' +
          '<p>' + s.intro + '</p>';
        card.addEventListener('click', function () { startScenario(s); });
        card.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); startScenario(s); }
        });
        col.appendChild(card);
        scenarioList.appendChild(col);
      });
    }

    function startScenario(s) {
      scenario = s;
      stepIdx = 0;
      score = 0;
      maxScore = s.steps.length * 3;
      seconds = 0;
      selectScreen.classList.add('hide');
      endScreen.classList.add('hide');
      callScreen.classList.remove('hide');
      hudScenario.textContent = s.titolo;
      hudScore.textContent = 'Punti: 0 / ' + maxScore;
      dialogFlow.innerHTML = '';
      addBubble('system', 'Chiamata al 112. L\'operatore risponde dopo due squilli.');
      addBubble('system', s.intro);
      startTimer();
      showStep();
    }

    function startTimer() {
      stopTimer();
      updateDuration();
      timerId = setInterval(function () { seconds++; updateDuration(); }, 1000);
    }
    function stopTimer() {
      if (timerId) { clearInterval(timerId); timerId = null; }
    }
    function updateDuration() {
      var m = Math.floor(seconds / 60);
      var s = seconds % 60;
      callDuration.textContent = (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
    }

    function addBubble(kind, text, label) {
      var div = document.createElement('div');
      div.className = 'bubble bubble-' + kind;
      if (label) {
        var small = document.createElement('small');
        small.textContent = label;
        div.appendChild(small);
      }
      var p = document.createElement('span');
      p.textContent = text;
      div.appendChild(p);
      dialogFlow.appendChild(div);
      dialogFlow.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }

    function showStep() {
      rispostaData = false;
      feedbackEl.classList.add('hide');
      nextBtn.classList.add('hide');
      hudStep.textContent = 'Passo ' + (stepIdx + 1) + ' di ' + scenario.steps.length;
      var step = scenario.steps[stepIdx];
      addBubble('op', step.op, 'Operatore 112' + (step.opCtx ? ' — ' + step.opCtx : ''));
      optionsEl.innerHTML = '';
      var shuffled = step.options.slice().sort(function () { return Math.random() - 0.5; });
      shuffled.forEach(function (opt) {
        var btn = document.createElement('button');
        btn.className = 'opt-btn';
        btn.type = 'button';
        btn.textContent = opt.text;
        btn.addEventListener('click', function () { chooseOption(btn, opt, step, shuffled); });
        optionsEl.appendChild(btn);
      });
    }

    // Doppio tocco: una sola risposta per passo e un solo «Avanti» per volta.
    var rispostaData = false;
    function suono(giusta) {
      if (!window.AudioSintetico) return;
      if (giusta) window.AudioSintetico.dingPositivo(); else window.AudioSintetico.tonoNeutro();
    }

    function chooseOption(btn, opt, step, shuffled) {
      if (rispostaData) return;
      rispostaData = true;
      optionsEl.querySelectorAll('button').forEach(function (b) { b.disabled = true; });
      btn.classList.add(opt.kind);
      addBubble('me', opt.text, 'La tua risposta');
      score += (opt.kind === 'ok' ? 3 : (opt.kind === 'meh' ? 1 : 0));
      hudScore.textContent = 'Punti: ' + score + ' / ' + maxScore;
      feedbackEl.className = 'feedback-box ' + opt.kind;
      var label = opt.kind === 'ok' ? 'Risposta giusta' : (opt.kind === 'ko' ? 'Risposta sbagliata' : 'Risposta poco utile');
      feedbackEl.innerHTML = '<strong>' + label + '.</strong>' + opt.fb;
      feedbackEl.classList.remove('hide');
      suono(opt.kind === 'ok');
      if (opt.kind === 'ok') {
        if (window.GameCoach && window.GameCoach.clearHint) { window.GameCoach.clearHint(); }
      } else if (window.GameCoach && window.GameCoach.hint) {
        window.GameCoach.hint('Al 112 dici sempre tre cose: COSA succede, DOVE sei, QUANTI siete. Resta calmo, non riagganciare per primo.', '/numeri-utili/');
      }
      nextBtn.classList.remove('hide');
      nextBtn.disabled = false;
      nextBtn.onclick = function () {
        if (nextBtn.disabled || !rispostaData) return;
        nextBtn.disabled = true;
        nextBtn.onclick = null;
        stepIdx++;
        if (stepIdx >= scenario.steps.length) finish();
        else showStep();
      };
    }

    function finish() {
      stopTimer();
      callScreen.classList.add('hide');
      endScreen.classList.remove('hide');
      endScore.textContent = score;
      endMax.textContent = maxScore;
      var msg;
      if (score === maxScore) msg = 'Perfetto! Hai gestito la chiamata al 112 in modo impeccabile.';
      else if (score >= maxScore - 3) msg = 'Ottimo! Quasi tutto giusto: ricordati come rispondere la prossima volta.';
      else if (score >= Math.ceil(maxScore / 2)) msg = 'Bravo. Qualche risposta si può migliorare: rigioca e prova un altro scenario.';
      else msg = 'Hai fatto pratica: non scoraggiarti. Rileggi i consigli e prova di nuovo.';
      endMsg.textContent = msg;
      // Form attestato gestito da /giochi/assets/js/attestato-inclusivo.js
      // (box verde "Hai partecipato!" senza soglia di punteggio).
      if (window.GiochiPC) window.GiochiPC.salvaRisultato('chiamata-112', score, maxScore);
    }

    anotherBtn.addEventListener('click', function () {
      endScreen.classList.add('hide');
      selectScreen.classList.remove('hide');
    });

    renderScenarioList();
  })();
  
