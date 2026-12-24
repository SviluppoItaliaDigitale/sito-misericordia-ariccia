  (function(){
    var FUNZIONI = [
      { n: 1, nome: 'Tecnica e pianificazione', icona: 'bi-graph-up' },
      { n: 2, nome: 'Sanità e assistenza sociale', icona: 'bi-heart-pulse-fill' },
      { n: 3, nome: 'Volontariato', icona: 'bi-people-fill' },
      { n: 4, nome: 'Materiali e mezzi', icona: 'bi-box-seam-fill' },
      { n: 5, nome: 'Servizi essenziali', icona: 'bi-lightning-charge-fill' },
      { n: 6, nome: 'Censimento danni', icona: 'bi-clipboard-data-fill' },
      { n: 7, nome: 'Strutture operative e viabilità', icona: 'bi-shield-check' },
      { n: 8, nome: 'Telecomunicazioni', icona: 'bi-broadcast' },
      { n: 9, nome: 'Assistenza alla popolazione', icona: 'bi-house-heart-fill' }
    ];

    var EVENTI = [
      { ora: '07:45', testo: 'Il Centro Funzionale Regionale conferma temporali forti per le prossime 12 ore sui Castelli. Aggiornare la cartografia delle zone critiche.', corretta: 1, spiega: 'F1 gestisce monitoraggio, scenari e cartografia.' },
      { ora: '08:10', testo: 'Chiama il responsabile dei volontari: 12 volontari disponibili per presidi territoriali.', corretta: 3, spiega: 'F3 coordina il volontariato.' },
      { ora: '08:40', testo: 'Serve posizionare sacchi di sabbia al sottopasso di via Appia Nuova. Chi organizza approvvigionamento e trasporto?', corretta: 4, spiega: 'F4 si occupa di materiali e mezzi.' },
      { ora: '09:15', testo: 'I Carabinieri segnalano un albero caduto su strada provinciale con blocco del traffico.', corretta: 7, spiega: 'F7 coordina strutture operative e viabilità.' },
      { ora: '09:40', testo: 'Una signora anziana in via dei Platani chiede aiuto per raggiungere il parente: serve supporto socio-sanitario.', corretta: 2, spiega: 'F2 gestisce sanità e assistenza sociale.' },
      { ora: '10:20', testo: 'Il gestore della rete elettrica comunica sospensione dell\'energia in zona Cynthianum. Come coordinare il ripristino?', corretta: 5, spiega: 'F5 coordina i servizi essenziali (acqua, luce, gas, telefono).' },
      { ora: '11:00', testo: 'La radio del volontario in ricognizione si scollega per un guasto. Bisogna ripristinare le comunicazioni.', corretta: 8, spiega: 'F8 gestisce le telecomunicazioni.' },
      { ora: '11:30', testo: 'Smottamento in via delle Sorgenti: possibili danni a due abitazioni. Serve rilievo tecnico.', corretta: 6, spiega: 'F6 gestisce il censimento danni e schede AeDES.' },
      { ora: '12:00', testo: 'Quattro famiglie chiedono accoglienza: palazzetto comunale attivato, servono pasti e brande.', corretta: 9, spiega: 'F9 gestisce assistenza alla popolazione e aree accoglienza.' },
      { ora: '13:15', testo: 'Il Sindaco chiede l\'aggiornamento ufficiale con mappa dei presidi attivi per il briefing in Regione.', corretta: 1, spiega: 'F1 produce la cartografia e i quadri di sintesi.' },
      { ora: '08:25', testo: 'Arrivano 40 brandine e coperte dal magazzino regionale: vanno scaricate e stoccate in attesa dell\'allestimento.', corretta: 4, spiega: 'F4 gestisce materiali e mezzi: ricezione, stoccaggio e distribuzione delle risorse.' },
      { ora: '09:05', testo: 'La Polizia Locale chiede supporto per la chiusura di un tratto di strada allagato vicino al mercato.', corretta: 7, spiega: 'F7 coordina strutture operative e viabilità con Forze dell\'Ordine e Polizia Locale.' },
      { ora: '10:05', testo: 'Una residente segnala che il padre, in ossigenoterapia domiciliare, è rimasto senza corrente: serve una soluzione sanitaria urgente.', corretta: 2, spiega: 'F2 gestisce sanità e assistenza sociale: i pazienti fragili hanno priorità.' },
      { ora: '12:30', testo: 'Il gestore idrico comunica un guasto all\'acquedotto in zona alta: serve coordinare il servizio sostitutivo con autobotte.', corretta: 5, spiega: 'F5 coordina i servizi essenziali (acqua, luce, gas, telefono).' },
      { ora: '13:40', testo: 'Le famiglie evacuate chiedono quando potranno rientrare nelle case: servono le verifiche di agibilità.', corretta: 6, spiega: 'F6 gestisce il censimento danni e le verifiche di agibilità (schede AeDES).' },
      { ora: '14:00', testo: 'Altri 8 volontari di un\'associazione convenzionata si presentano al COC: vanno registrati e assegnati ai presidi.', corretta: 3, spiega: 'F3 coordina il volontariato: registrazione, turni e assegnazione dei compiti.' }
    ];

    var intro = document.getElementById('intro'),
        game = document.getElementById('game'),
        end = document.getElementById('end'),
        funzioniList = document.getElementById('funzioni-list'),
        eventoBox = document.getElementById('evento'),
        timeline = document.getElementById('timeline'),
        corretteEl = document.getElementById('corrette'),
        errateEl = document.getElementById('errate'),
        evNEl = document.getElementById('ev-n'),
        evTotEl = document.getElementById('ev-tot'),
        oreEl = document.getElementById('ore'),
        kpiFill = document.getElementById('kpi-fill'),
        feedback = document.getElementById('feedback'),
        assegnaBtn = document.getElementById('assegna'),
        finalScore = document.getElementById('final-score'),
        finalMax = document.getElementById('final-max'),
        finalMsg = document.getElementById('final-msg');

    var selezione = null, idx = 0, ok = 0, ko = 0;
    // Dopo un cambio di schermata, per 400 ms nessun tocco arriva a pulsanti o
    // link: il secondo tocco di un doppio tocco cadrebbe su cio' che e' comparso
    // sotto il dito (la scena nuova, la schermata finale, i link a fondo pagina).
    var bloccoTocchi = 0;
    document.addEventListener('click', function (e) {
      if (Date.now() < bloccoTocchi) { e.preventDefault(); e.stopPropagation(); }
    }, true);
    function bloccaTocchi() { bloccoTocchi = Date.now() + 400; }
    // Doppio tocco (LIM): dopo «Assegna» funzioni e pulsante restano fermi
    // finche' non arriva l'evento successivo.
    var inPassaggio = false, finito = false;
    var EVENTI_PARTITA = []; // popolato a inizio partita: 8 random dal pool di 16

    function shuffle(a){ for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i];a[i]=a[j];a[j]=t;} return a; }

    function render(){
      funzioniList.innerHTML = '';
      FUNZIONI.forEach(function(f){
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'funzione w-100 text-start';
        b.innerHTML = '<span class="n">' + f.n + '</span> <i class="bi ' + f.icona + '"></i> ' + f.nome;
        b.dataset.n = f.n;
        b.addEventListener('click', function(){
          if (inPassaggio) return;
          funzioniList.querySelectorAll('.funzione').forEach(function(x){ x.classList.remove('selected'); });
          b.classList.add('selected');
          selezione = f.n;
          assegnaBtn.disabled = false;
        });
        funzioniList.appendChild(b);
      });
    }

    function start(){
      intro.classList.add('hide');
      end.classList.add('hide');
      game.classList.remove('hide');
      // Estrae 8 eventi random dal pool di 16. Mantiene l'ordine
      // cronologico originale ma cambia quali eventi appaiono in ogni
      // partita: il giocatore non puo' memorizzare la sequenza.
      EVENTI_PARTITA = shuffle(EVENTI.slice()).slice(0, 8);
      EVENTI_PARTITA.sort(function(a, b){ return a.ora.localeCompare(b.ora); });
      idx = 0; ok = 0; ko = 0; inPassaggio = false; finito = false;
      corretteEl.textContent = '0'; errateEl.textContent = '0';
      timeline.innerHTML = '';
      evTotEl.textContent = EVENTI_PARTITA.length;
      render();
      mostraEvento();
    }

    function mostraEvento(){
      selezione = null;
      inPassaggio = false;
      bloccaTocchi();
      assegnaBtn.disabled = true;
      feedback.innerHTML = '';
      funzioniList.querySelectorAll('.funzione').forEach(function(x){ x.classList.remove('selected'); x.disabled = false; });
      var ev = EVENTI_PARTITA[idx];
      evNEl.textContent = idx+1;
      oreEl.textContent = ev.ora;
      eventoBox.innerHTML = '<div class="small text-muted mb-1"><i class="bi bi-clock me-1"></i>' + ev.ora + '</div><p class="mb-0">' + ev.testo + '</p>';
    }

    assegnaBtn.addEventListener('click', function(){
      if (selezione == null || inPassaggio) return;
      inPassaggio = true;
      assegnaBtn.disabled = true;
      funzioniList.querySelectorAll('.funzione').forEach(function(x){ x.disabled = true; });
      var ev = EVENTI_PARTITA[idx];
      var corretto = (selezione === ev.corretta);
      var tl = document.createElement('div');
      tl.className = 'tl-item ' + (corretto ? 'ok' : 'ko');
      tl.innerHTML = '<strong>' + ev.ora + '</strong> &middot; F' + selezione + (corretto
        ? ' <i class="bi bi-check-lg text-success" aria-hidden="true"></i><span class="visually-hidden">giusta</span>'
        : ' <i class="bi bi-x-lg text-danger" aria-hidden="true"></i> (giusta: F' + ev.corretta + ')');
      if (window.AudioSintetico) { if (corretto) window.AudioSintetico.dingPositivo(); else window.AudioSintetico.tonoNeutro(); }
      timeline.appendChild(tl);
      if (corretto){
        ok++; corretteEl.textContent = ok;
        feedback.innerHTML = '<div class="alert alert-success mb-0 small">Corretto! ' + ev.spiega + '</div>';
        if (window.GameCoach && window.GameCoach.clearHint) { window.GameCoach.clearHint(); }
      } else {
        ko++; errateEl.textContent = ko;
        feedback.innerHTML = '<div class="alert alert-warning mb-0 small">Era <strong>F' + ev.corretta + '</strong>. ' + ev.spiega + '</div>';
        if (window.GameCoach && window.GameCoach.hint) {
          window.GameCoach.hint('Le 9 funzioni del gioco (schema semplificato): F1=tecnica/cartografia, F2=sanità, F3=volontariato, F4=materiali/mezzi, F5=servizi essenziali, F6=danni, F7=strutture/viabilità, F8=telecomunicazioni, F9=accoglienza popolazione.', 'https://www.protezionecivilegenzano.it/normativa/');
        }
      }
      kpiFill.style.width = Math.round(((idx+1) / EVENTI_PARTITA.length) * 100) + '%';
      assegnaBtn.disabled = true;
      setTimeout(function(){
        idx++;
        if (idx >= EVENTI_PARTITA.length) finish();
        else mostraEvento();
      }, 2200);
    });

    function finish(){
      if (finito) return;
      finito = true;
      bloccaTocchi();
      game.classList.add('hide');
      end.classList.remove('hide');
      finalScore.textContent = ok;
      finalMax.textContent = EVENTI_PARTITA.length;
      var perc = (ok / EVENTI_PARTITA.length) * 100;
      if (perc >= 90) finalMsg.textContent = 'Eccellente! Hai coordinato il COC con grande padronanza delle funzioni di supporto.';
      else if (perc >= 70) finalMsg.textContent = 'Buon lavoro! Hai gestito bene l\'allerta: ripassa le funzioni meno chiare.';
      else if (perc >= 50) finalMsg.textContent = 'Discreto. Ripassa le 9 funzioni: ogni decisione in sala è rapida.';
      else finalMsg.textContent = 'Ripassa le 9 funzioni di supporto del gioco, poi riprova.';
      if (window.GiochiUtil) window.GiochiUtil.salvaEMostraAttestato('simulatore-coc', ok, EVENTI_PARTITA.length, '#end');
    }

    document.getElementById('start').addEventListener('click', start);
    document.getElementById('restart').addEventListener('click', start);
  })();
  
