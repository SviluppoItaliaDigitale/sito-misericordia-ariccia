  (function(){
    /* Risorse condivise tra i 4 scenari. I costi sono fissi: cio' che cambia
       e' il fabbisogno (popolazione, vincoli specifici) e il budget disponibile. */
    var RISORSE = [
      { id: 'brande-50', label: '50 brande base', costo: 30, posti: 50, icon: 'bi-layers-fill' },
      { id: 'brande-100', label: '100 brande base', costo: 55, posti: 100, icon: 'bi-layers-half' },
      { id: 'brande-disabili', label: '15 brande accessibili', costo: 25, posti: 15, access: true, icon: 'bi-person-wheelchair' },
      { id: 'bagni-6', label: '6 bagni chimici', costo: 20, igienici: 6, icon: 'bi-droplet' },
      { id: 'bagni-12', label: '12 bagni chimici + lavabi', costo: 35, igienici: 12, icon: 'bi-droplet-fill' },
      { id: 'cucina', label: 'Cucina da campo (300 pasti/g)', costo: 35, pasti: 300, icon: 'bi-egg-fried' },
      { id: 'ristorazione-pac', label: 'Pasti pronti (200/g)', costo: 20, pasti: 200, icon: 'bi-cup-straw' },
      { id: 'ambulatorio', label: 'Presidio sanitario (ASL + CRI)', costo: 25, sanita: true, icon: 'bi-hospital' },
      { id: 'ludoteca', label: 'Area bambini protetta', costo: 15, bambini: true, icon: 'bi-balloon-heart-fill' },
      { id: 'generatore', label: 'Generatore elettrico + illuminazione', costo: 20, essenziale: 'elettricita', icon: 'bi-lightning-charge' },
      { id: 'telecom', label: 'Ponte radio + wifi emergenza', costo: 15, essenziale: 'telecom', icon: 'bi-broadcast' },
      { id: 'sicurezza', label: 'Vigilanza dell\'area (Polizia locale)', costo: 15, essenziale: 'sicurezza', icon: 'bi-shield-fill' },
      { id: 'acqua', label: 'Cisterna acqua potabile (1500 L)', costo: 15, essenziale: 'acqua', icon: 'bi-droplet-half' },
      { id: 'riscaldamento', label: 'Riscaldatori d\'aria + coperte', costo: 20, essenziale: 'caldo', icon: 'bi-thermometer-sun' },
      { id: 'climatizzazione', label: 'Ventilatori + gazebo ombreggianti', costo: 18, essenziale: 'fresco', icon: 'bi-wind' }
    ];

    /* 4 scenari con popolazione, vincoli e priorita' diverse. Random a inizio
       partita. Le priorita' specifiche (es. "fresco" in incendio AIB estivo)
       diventano essenziali nella checklist finale. */
    var SCENARI = [
      {
        id: 'frana',
        titolo: 'Codice Arancione — Frana Cynthianum',
        icon: 'bi-arrow-down-circle-fill',
        coloreScenario: '#b45309',
        briefing: 'A seguito di una frana precauzionale in zona <em>Cynthianum</em>, la Prefettura ha disposto l\'evacuazione di <strong>200 persone</strong> (40 anziani, 15 con disabilità motoria, 60 bambini). Hai <strong>200 unità di budget</strong>.',
        popolazione: 200, anziani: 40, disabili: 15, bambini: 60,
        budget: 200,
        priorita: ['elettricita', 'telecom', 'sicurezza'],
        sopravvenuto: {
          dopoSelezioni: 4,
          titolo: 'Aggiornamento dalla SOI',
          testo: 'La frana si è estesa: arrivano <strong>30 sfollati in più</strong>, fra cui 5 con disabilità. Il bisogno di posti letto sale a 230, l\'accessibilità diventa critica.',
          delta: { popolazione: 30, disabili: 5, bonusBudget: 25 }
        }
      },
      {
        id: 'alluvione',
        titolo: 'Codice Arancione — Alluvione zona Lago',
        icon: 'bi-water',
        coloreScenario: '#0369a1',
        briefing: 'Frane e allagamenti sui versanti del lago di Nemi dopo 48 ore di pioggia: <strong>150 persone</strong> evacuate (25 anziani, 10 con disabilità, 35 bambini). Strade principali interrotte. Budget <strong>180 unità</strong>.',
        popolazione: 150, anziani: 25, disabili: 10, bambini: 35,
        budget: 180,
        priorita: ['elettricita', 'acqua', 'telecom'],
        sopravvenuto: {
          dopoSelezioni: 3,
          titolo: 'Allerta meteo prolungata',
          testo: 'La pioggia non si ferma. Il sindaco vieta uso di candele e fiamme libere: <strong>il generatore elettrico diventa obbligatorio</strong> (penalità raddoppiata se mancante).',
          delta: { priorita: ['elettricita'], bonusBudget: 15, candele: false }
        }
      },
      {
        id: 'sisma',
        titolo: 'Codice Arancione — Sisma Castelli Romani',
        icon: 'bi-house-exclamation-fill',
        coloreScenario: '#7f1d1d',
        briefing: 'Magnitudo 5.4 epicentrale a sud dei Castelli Romani: <strong>250 persone</strong> evacuate (50 anziani, 20 con disabilità, 80 bambini). Edifici ancora da verificare. Budget <strong>220 unità</strong>.',
        popolazione: 250, anziani: 50, disabili: 20, bambini: 80,
        budget: 220,
        priorita: ['elettricita', 'telecom', 'sicurezza', 'sanita'],
        sopravvenuto: {
          dopoSelezioni: 4,
          titolo: 'Replica sismica M 4.2',
          testo: 'Una scossa di assestamento ha richiesto evacuazione del palazzetto. <strong>Tutti all\'aperto</strong>: tendopoli + presidio sanitario diventano critici.',
          delta: { priorita: ['sanita'], bonusBudget: 30 }
        }
      },
      {
        id: 'aib',
        titolo: 'Codice Arancione — Incendio boschivo Lazio',
        icon: 'bi-fire',
        coloreScenario: '#dc2626',
        briefing: 'Fronte di fuoco in avvicinamento: <strong>100 persone</strong> evacuate (30 anziani, 5 con disabilità, 25 bambini). Estate, calore estremo. Budget <strong>160 unità</strong>.',
        popolazione: 100, anziani: 30, disabili: 5, bambini: 25,
        budget: 160,
        priorita: ['acqua', 'fresco', 'sanita'],
        sopravvenuto: {
          dopoSelezioni: 3,
          titolo: 'Ondata di calore',
          testo: 'Temperatura salita a 38°C. <strong>Acqua potabile e ombra diventano critici</strong> (bagni sotto stress, anziani a rischio).',
          delta: { priorita: ['acqua', 'fresco'], bonusBudget: 20 }
        }
      }
    ];

    /* Stato di partita */
    var scenario = null;
    // Dopo un cambio di schermata, per 400 ms nessun tocco arriva a pulsanti o
    // link: il secondo tocco di un doppio tocco cadrebbe su cio' che e' comparso
    // sotto il dito (la scena nuova, la schermata finale, i link a fondo pagina).
    var bloccoTocchi = 0;
    document.addEventListener('click', function (e) {
      if (Date.now() < bloccoTocchi) { e.preventDefault(); e.stopPropagation(); }
    }, true);
    function bloccaTocchi() { bloccoTocchi = Date.now() + 400; }
    var selezione = {};
    var sopravvenutoFatto = false;
    // Doppio tocco (LIM): un secondo tocco entro 350 ms e' la coda del primo e non
    // cambia le risorse; «Allestimento pronto» vale una volta.
    var ultimoTocco = { id: null, t: 0 }, finito = false;

    var intro = document.getElementById('intro'),
        game = document.getElementById('game'),
        end = document.getElementById('end'),
        risorseEl = document.getElementById('risorse'),
        budgetEl = document.getElementById('budget'),
        postiEl = document.getElementById('posti'),
        igEl = document.getElementById('igienici'),
        pastiEl = document.getElementById('pasti'),
        sanEl = document.getElementById('sanita'),
        accEl = document.getElementById('access'),
        bamEl = document.getElementById('bambini'),
        sopravBox = document.getElementById('sopravvenuto'),
        sopravTit = document.getElementById('sopravv-titolo'),
        sopravTxt = document.getElementById('sopravv-testo'),
        scenarioTit = document.getElementById('scenario-titolo'),
        scenarioBriefing = document.getElementById('scenario-briefing'),
        targetPosti = document.getElementById('target-posti');

    function start(){
      // Estrazione scenario random a ogni nuova partita (deep clone per non
      // mutare il pool quando il sopravvenuto modifica popolazione/budget).
      scenario = JSON.parse(JSON.stringify(SCENARI[Math.floor(Math.random() * SCENARI.length)]));
      selezione = {};
      sopravvenutoFatto = false;
      finito = false;
      bloccaTocchi();
      intro.classList.add('hide'); end.classList.add('hide'); game.classList.remove('hide');
      sopravBox.classList.add('hide');
      // Aggiorna intestazione e briefing
      scenarioTit.textContent = scenario.titolo;
      scenarioBriefing.innerHTML = scenario.briefing;
      targetPosti.textContent = scenario.popolazione;
      // Aggiorna icona scenario + colore coerente
      var iconEl = document.querySelector('.scenario-icon i');
      if (iconEl) iconEl.className = 'bi ' + scenario.icon;
      var iconBox = document.querySelector('.scenario-icon');
      if (iconBox) iconBox.style.background = scenario.coloreScenario;
      render();
    }

    function render(){
      risorseEl.innerHTML = '';
      RISORSE.forEach(function(r){
        var attiva = !!selezione[r.id];
        var b = document.createElement('button');
        b.className = 'risorsa' + (attiva ? ' attiva' : '');
        b.type = 'button';
        b.innerHTML = '<i class="bi ' + r.icon + '"></i> <span>' + r.label + '</span><small class="ms-auto">' + r.costo + '<span class="visually-hidden"> unità di budget</span></small>' + (attiva ? '<span class="q" aria-hidden="true"><i class="bi bi-check-lg"></i></span>' : '');
        b.setAttribute('aria-pressed', attiva ? 'true' : 'false');
        b.addEventListener('click', function(){
          var ora = Date.now();
          // vale per qualsiasi risorsa: quando compare l'evento sopravvenuto la
          // griglia scende e il secondo tocco cadrebbe su un'altra risorsa
          if (ora - ultimoTocco.t < 350) return;
          ultimoTocco = { id: r.id, t: ora };
          if (attiva) delete selezione[r.id];
          else selezione[r.id] = r;
          render();
          checkSopravvenuto();
        });
        risorseEl.appendChild(b);
      });
      aggiornaDashboard();
    }

    function aggiornaDashboard(){
      var tot = 0, posti = 0, ig = 0, pasti = 0, san = false, access = false, bambini = false;
      Object.keys(selezione).forEach(function(k){
        var r = selezione[k];
        tot += r.costo;
        posti += r.posti || 0;
        ig += r.igienici || 0;
        pasti += r.pasti || 0;
        if (r.sanita) san = true;
        if (r.access) access = true;
        if (r.bambini) bambini = true;
      });
      var residuo = scenario.budget - tot;
      budgetEl.textContent = residuo;
      budgetEl.style.color = residuo < 0 ? '#DC3545' : '#003F85';
      postiEl.textContent = posti;
      igEl.textContent = ig;
      pastiEl.textContent = pasti;
      sanEl.textContent = san ? 'Sì' : 'No';
      accEl.textContent = access ? 'Sì' : 'No';
      bamEl.textContent = bambini ? 'Sì' : 'No';
    }

    /* Quando il giocatore ha selezionato N risorse, scatta l'evento sopravvenuto:
       cambia popolazione e/o priorita', accredita un piccolo bonus al budget per
       compensare. Si attiva una sola volta per partita. */
    function checkSopravvenuto(){
      if (sopravvenutoFatto) return;
      var nSel = Object.keys(selezione).length;
      if (nSel < scenario.sopravvenuto.dopoSelezioni) return;
      sopravvenutoFatto = true;
      var d = scenario.sopravvenuto.delta || {};
      if (d.popolazione) scenario.popolazione += d.popolazione;
      if (d.disabili) scenario.disabili += d.disabili;
      if (d.bonusBudget) scenario.budget += d.bonusBudget;
      if (d.priorita) {
        d.priorita.forEach(function(p){
          if (scenario.priorita.indexOf(p) < 0) scenario.priorita.push(p);
        });
      }
      // Mostra il box sopravvenuto
      sopravTit.innerHTML = '<i class="bi bi-bell-fill me-1" aria-hidden="true"></i>';
      sopravTit.appendChild(document.createTextNode(scenario.sopravvenuto.titolo));
      if (window.AudioSintetico && window.AudioSintetico.campanello) window.AudioSintetico.campanello();
      sopravTxt.innerHTML = scenario.sopravvenuto.testo + '<br><small class="text-muted">Budget aggiornato: ' + scenario.budget + ' unità · Posti letto target: ' + scenario.popolazione + '</small>';
      sopravBox.classList.remove('hide');
      targetPosti.textContent = scenario.popolazione;
      aggiornaDashboard();
      // Il riquadro resta visibile fino alla fine dell'allestimento: sparire
      // dopo pochi secondi toglieva l'informazione a chi legge piu' lentamente
      // (WCAG 2.2.1, tempi regolabili).
    }

    document.getElementById('verifica').addEventListener('click', function(){
      if (finito) return;
      finito = true;
      var tot = 0, posti = 0, ig = 0, pasti = 0;
      var san = false, access = false, bambini = false;
      var prioCoperte = {};
      Object.keys(selezione).forEach(function(k){
        var r = selezione[k];
        tot += r.costo;
        posti += r.posti || 0;
        ig += r.igienici || 0;
        pasti += r.pasti || 0;
        if (r.sanita) { san = true; prioCoperte['sanita'] = true; }
        if (r.access) access = true;
        if (r.bambini) bambini = true;
        if (r.essenziale) prioCoperte[r.essenziale] = true;
      });

      var pop = scenario.popolazione;
      var bagniMin = Math.ceil(pop / 20); // standard Sphere 2018: almeno 1 bagno condiviso ogni 20 persone
      var pastiMin = pop;

      var check = [];
      check.push({ ok: posti >= pop, msg: 'Posti letto ≥ ' + pop + ' (hai ' + posti + ')', punti: 20 });
      check.push({ ok: ig >= bagniMin, msg: 'Bagni ≥ ' + bagniMin + ' (hai ' + ig + ') — almeno 1 ogni 20 persone (standard Sphere)', punti: 15 });
      check.push({ ok: pasti >= pastiMin, msg: 'Pasti ≥ ' + pastiMin + '/giorno (hai ' + pasti + ')', punti: 15 });
      check.push({ ok: san, msg: 'Copertura sanitaria presente', punti: 10 });
      check.push({ ok: access, msg: 'Soluzioni accessibili alle persone con disabilità', punti: 10 });
      check.push({ ok: bambini, msg: 'Area bambini protetta', punti: 5 });
      // Priorita' dello scenario specifico (peso maggiore)
      scenario.priorita.forEach(function(p){
        var label = ({
          elettricita: 'Alimentazione elettrica e illuminazione',
          telecom: 'Telecomunicazioni di emergenza',
          sicurezza: 'Vigilanza dell\'area (Polizia locale)',
          acqua: 'Cisterna acqua potabile',
          fresco: 'Climatizzazione (ondata calore)',
          caldo: 'Riscaldamento (freddo)',
          sanita: 'Presidio sanitario rinforzato'
        })[p] || p;
        check.push({ ok: !!prioCoperte[p], msg: label + ' — priorità di scenario', punti: 7 });
      });
      check.push({ ok: tot <= scenario.budget, msg: 'Budget rispettato (speso ' + tot + '/' + scenario.budget + ')', punti: 5 });

      var maxPunti = check.reduce(function(s, c){ return s + c.punti; }, 0);
      var score = check.reduce(function(s, c){ return s + (c.ok ? c.punti : 0); }, 0);
      finish(score, maxPunti, check);
    });

    function finish(score, maxPunti, check){
      bloccaTocchi();
      game.classList.add('hide');
      end.classList.remove('hide');
      document.getElementById('final-punti').textContent = score;
      document.getElementById('final-max').textContent = maxPunti;
      var checklist = document.getElementById('checklist');
      checklist.innerHTML = check.map(function(c){
        return '<div class="check-item ' + (c.ok ? 'ok' : 'ko') + '"><span class="icon"><i class="bi ' + (c.ok ? 'bi-check-circle-fill' : 'bi-x-circle-fill') + '"></i></span><span>' + c.msg + ' <small class="text-muted">(' + (c.ok ? '+' : '+0/') + c.punti + ')</small></span></div>';
      }).join('');

      var perc = (score / maxPunti) * 100;
      var msg;
      if (perc >= 90) msg = 'Allestimento eccellente per lo scenario «' + scenario.titolo + '»: tutti i requisiti coperti.';
      else if (perc >= 70) msg = 'Buon allestimento. Qualche servizio specifico dello scenario da rinforzare.';
      else if (perc >= 50) msg = 'Allestimento sufficiente ma con carenze importanti per uno scenario di tipo «' + scenario.id + '».';
      else msg = 'Allestimento insufficiente: rivedi i requisiti base + le priorità specifiche dello scenario.';
      document.getElementById('final-msg').textContent = msg;

      if (window.GameCoach && window.GameCoach.hint && perc < 70) {
        window.GameCoach.hint('Le priorità in un\'area di accoglienza variano per scenario: alluvione → elettricità + acqua, sisma → sanità + sicurezza, AIB → acqua + fresco. Sempre obbligatori: posti letto, bagni, pasti, sanità, accessibilità.', 'https://www.protezionecivilegenzano.it/rischi-prevenzione/persone-necessita-specifiche/');
      }

      if (window.GiochiUtil) window.GiochiUtil.salvaEMostraAttestato('codice-arancione-' + scenario.id, score, maxPunti, '#end');
    }

    document.getElementById('start').addEventListener('click', start);
    document.getElementById('restart').addEventListener('click', start);
  })();
  
