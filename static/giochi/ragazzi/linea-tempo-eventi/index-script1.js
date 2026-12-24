  (function(){
    /* Pool ampliato (16 eventi) per rigiocabilita': la linea del tempo del
       Servizio Nazionale di Protezione Civile italiano va dal Vajont 1963 al
       sistema IT-alert 2024. Include disastri-evento E norme che ne sono
       conseguenza: il giocatore vede il legame causa-effetto tra eventi e
       legislazione (spinta del Vajont -> riforme dighe; Sarno -> PAI; L'Aquila
       -> riforma comunicazione del rischio; Centro Italia -> consolidamento COC). */
    var POOL_EVENTI = [
      { id:'vajont', anno:1963, titolo:'Disastro del Vajont', dett:'Frana nel bacino: 1.917 vittime. Spinge la legislazione su sicurezza dighe e bacini.' },
      { id:'friuli', anno:1976, titolo:'Terremoto del Friuli', dett:'Magnitudo 6.5, 965 vittime. Nasce il "modello Friuli" di ricostruzione affidata ai Comuni.' },
      { id:'irpinia', anno:1980, titolo:'Terremoto Irpinia', dett:'Magnitudo 6.9, 2734 vittime. Spinta decisiva alla creazione del Dipartimento PC.' },
      { id:'dpc', anno:1982, titolo:'Nasce il DPC', dett:'Zamberletti diventa Ministro per il coordinamento della protezione civile: nasce il Dipartimento presso la Presidenza del Consiglio.' },
      { id:'seveso', anno:1982, titolo:'Direttiva Seveso CEE', dett:'Quadro europeo per il rischio industriale dopo l\'incidente di Seveso (1976).' },
      { id:'legge225', anno:1992, titolo:'Legge 225/1992', dett:'Istituisce il Servizio Nazionale della Protezione Civile (poi sostituita dal Codice PC del 2018).' },
      { id:'sarno', anno:1998, titolo:'Frana di Sarno', dett:'159 vittime. Conduce alla Legge 267/1998 e ai Piani di Assetto Idrogeologico (PAI).' },
      { id:'direttiva2008', anno:2008, titolo:'Direttiva PCM 3/12/2008', dett:'Indirizzi operativi per la gestione delle emergenze: definisce il modello di coordinamento nazionale.' },
      { id:'laquila', anno:2009, titolo:'Terremoto de L\'Aquila', dett:'Magnitudo 6.3, 309 vittime. Il processo alla Commissione Grandi Rischi apre il dibattito sulla comunicazione del rischio.' },
      { id:'centroitalia', anno:2016, titolo:'Sisma Centro Italia', dett:'Amatrice, Accumoli, Arquata del Tronto: la scossa del 24 agosto causa 299 vittime. La sequenza prosegue fino al 2017.' },
      { id:'codice', anno:2018, titolo:'Codice PC (D.Lgs 1/2018)', dett:'Riforma organica del Servizio Nazionale: razionalizza componenti e strutture operative.' },
      { id:'morandi', anno:2018, titolo:'Crollo Ponte Morandi', dett:'Genova, 43 vittime. Spinta a riforma manutenzione infrastrutture e norme di vigilanza.' },
      { id:'vaia', anno:2018, titolo:'Tempesta Vaia', dett:'Vento oltre i 200 km/h sulle Alpi orientali: circa 8 milioni di metri cubi di alberi abbattuti. Caso simbolo degli eventi meteo estremi.' },
      { id:'direttiva-pcm', anno:2021, titolo:'Direttiva PCM 30/4/2021', dett:'Indirizzi per la predisposizione dei piani di protezione civile ai diversi livelli territoriali.' },
      { id:'emilia', anno:2023, titolo:'Alluvione Emilia-Romagna', dett:'Maggio 2023: 17 vittime e 23 fiumi esondati in pochi giorni.' },
      { id:'italert', anno:2024, titolo:'IT-alert operativo', dett:'Avvio del sistema nazionale di allarme pubblico via cell broadcast (provato dal 2022).' }
    ];

    /* Per partita: 8 eventi estratti random dal pool di 16 */
    var EVENTI;
    function estraiEventi(){
      var arr = POOL_EVENTI.slice();
      for (var i = arr.length - 1; i > 0; i--){
        var j = Math.floor(Math.random() * (i + 1));
        var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
      }
      return arr.slice(0, 8);
    }
    EVENTI = estraiEventi();

    var intro = document.getElementById('intro'),
        game = document.getElementById('game'),
        endScreen = document.getElementById('end'),
        pool = document.getElementById('pool'),
        timeline = document.getElementById('timeline'),
        verificaBtn = document.getElementById('verifica-btn'),
        resetBtn = document.getElementById('reset-btn'),
        esito = document.getElementById('esito');

    var draggedEl = null;
    // Dopo un cambio di schermata, per 400 ms nessun tocco arriva a pulsanti o
    // link: il secondo tocco di un doppio tocco cadrebbe su cio' che e' comparso
    // sotto il dito (la scena nuova, la schermata finale, i link a fondo pagina).
    var bloccoTocchi = 0;
    document.addEventListener('click', function (e) {
      if (Date.now() < bloccoTocchi) { e.preventDefault(); e.stopPropagation(); }
    }, true);
    function bloccaTocchi() { bloccoTocchi = Date.now() + 400; }
    var scelta = null; // tessera scelta col tocco, in attesa della posizione
    // Doppio tocco (LIM): una tessera appena posata non torna nel pool per un
    // secondo tocco arrivato entro 400 ms; «Verifica» vale una volta sola.
    var ultimaPosa = 0, verificato = false, ultimaTessera = { el: null, t: 0 };

    function scegli(c){
      if (scelta) scelta.classList.remove('scelta');
      if (scelta === c || !c) { scelta = null; timeline.classList.remove('attesa'); return; }
      scelta = c; c.classList.add('scelta'); timeline.classList.add('attesa');
    }

    function shuffle(a){ for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i];a[i]=a[j];a[j]=t;} return a; }

    function creaCarta(ev){
      var c = document.createElement('div');
      c.className = 'evento-card';
      c.setAttribute('draggable', 'true');
      c.setAttribute('tabindex', '0');
      c.setAttribute('data-id', ev.id);
      c.innerHTML = '<strong>' + ev.titolo + '</strong><small>' + ev.dett + '</small>';
      c.addEventListener('dragstart', function(e){
        draggedEl = c;
        c.classList.add('dragging');
        try { e.dataTransfer.setData('text/plain', ev.id); } catch(err){}
        e.dataTransfer.effectAllowed = 'move';
      });
      c.addEventListener('dragend', function(){
        if (draggedEl) draggedEl.classList.remove('dragging');
        draggedEl = null;
        document.querySelectorAll('.dropzone-over').forEach(function(z){ z.classList.remove('dropzone-over'); });
      });
      // Tocco e posa (alternativa-al-trascinamento): tocca la tessera, poi la posizione
      c.setAttribute('role', 'button');
      c.addEventListener('click', function(e){
        e.stopPropagation();
        if (verificato) return;
        // secondo tocco rapido sulla stessa tessera: non la deseleziona
        var ora = Date.now();
        if (c === ultimaTessera.el && ora - ultimaTessera.t < 350) return;
        ultimaTessera = { el: c, t: ora };
        // con un'altra tessera già scelta, toccare una tessera collocata vuol dire
        // «metti qui quella scelta»: le due si scambiano
        if (scelta && scelta !== c && c.classList.contains('in-slot')) {
          var daMettere = scelta; scegli(null); collocaInSlot(daMettere, c.parentElement); return;
        }
        scegli(c);
      });
      // Fallback con tastiera
      c.addEventListener('keydown', function(e){
        if (e.key !== 'Enter' && e.key !== ' ') return;
        e.preventDefault();
        // Se la tessera e' gia' in uno slot, Enter/Spazio la riporta al pool
        if (c.classList.contains('in-slot')) { riportaAlPool(c); c.focus(); return; }
        var slots = timeline.querySelectorAll('.timeline-slot:not(.filled)');
        if (slots.length === 0) return;
        collocaInSlot(c, slots[0]);
      });
      return c;
    }

    function creaSlot(n){
      var s = document.createElement('div');
      s.className = 'timeline-slot';
      s.setAttribute('data-n', n);
      s.setAttribute('role', 'group');
      s.setAttribute('aria-label', 'Posizione ' + n);
      s.addEventListener('dragover', function(e){ e.preventDefault(); s.classList.add('dropzone-over'); });
      s.addEventListener('dragleave', function(){ s.classList.remove('dropzone-over'); });
      s.addEventListener('drop', function(e){
        e.preventDefault();
        s.classList.remove('dropzone-over');
        if (!draggedEl) return;
        collocaInSlot(draggedEl, s);
      });
      s.addEventListener('click', function(){
        if (verificato) return;
        // con una tessera scelta: la colloca qui (scambiando l'eventuale inquilino)
        if (scelta) { var c = scelta; scegli(null); collocaInSlot(c, s); return; }
        // altrimenti, se lo slot è occupato, riporta la tessera al pool
        if (verificato || Date.now() - ultimaPosa < 400) return;
        var card = s.querySelector('.evento-card');
        if (card) riportaAlPool(card);
      });
      return s;
    }

    function collocaInSlot(card, slot){
      // se lo slot è già occupato, scambia le due tessere
      var inquilino = slot.querySelector('.evento-card');
      if (inquilino === card) return;
      var vecchio = card.parentElement;
      var daSlot = vecchio && vecchio.classList.contains('timeline-slot');
      if (daSlot) vecchio.classList.remove('filled');
      // scambio: se la tessera arriva da un'altra posizione, l'inquilino va lì;
      // se arriva dal pool, l'inquilino torna al pool
      if (inquilino && daSlot) { vecchio.appendChild(inquilino); vecchio.classList.add('filled'); }
      else if (inquilino) riportaAlPool(inquilino);
      slot.appendChild(card);
      slot.classList.add('filled');
      ultimaPosa = Date.now();
      card.classList.add('in-slot');
      card.removeAttribute('draggable');
      card.setAttribute('draggable', 'true'); // resta drag per riscambio
      aggiornaVerifica();
    }

    function riportaAlPool(card){
      pool.appendChild(card);
      card.classList.remove('in-slot');
      var slot = card.parentElement;
      if (slot && slot.classList.contains('timeline-slot')) slot.classList.remove('filled');
      // cleanup possibly residual classes
      document.querySelectorAll('.timeline-slot').forEach(function(s){
        if (!s.querySelector('.evento-card')) s.classList.remove('filled','correct','wrong');
      });
      aggiornaVerifica();
    }

    // pool drop e tocco sul pool (per riportare indietro): registrati una volta sola
    pool.addEventListener('dragover', function(e){ e.preventDefault(); });
    pool.addEventListener('drop', function(e){
      e.preventDefault();
      if (draggedEl) riportaAlPool(draggedEl);
    });
    pool.addEventListener('click', function(){
      if (verificato) return;
      if (scelta && scelta.classList.contains('in-slot')) { var c = scelta; scegli(null); riportaAlPool(c); }
    });

    function aggiornaVerifica(){
      if (verificato) { verificaBtn.disabled = true; return; }
      var tutti = timeline.querySelectorAll('.timeline-slot.filled').length === EVENTI.length;
      verificaBtn.disabled = !tutti;
    }

    function setup(){
      // Estrae nuovi 8 eventi a ogni partita: pool di 16 totali per rigiocabilita'
      EVENTI = estraiEventi();
      verificato = false;
      bloccaTocchi();
      resetBtn.disabled = false;
      scegli(null);
      pool.innerHTML = '';
      timeline.innerHTML = '';
      esito.classList.add('hide');
      esito.innerHTML = '';
      var mescolati = shuffle(EVENTI.slice());
      mescolati.forEach(function(ev){ pool.appendChild(creaCarta(ev)); });
      for (var i = 1; i <= EVENTI.length; i++) timeline.appendChild(creaSlot(i));
      verificaBtn.disabled = true;
    }

    function verifica(){
      if (verificato) return;
      verificato = true;
      verificaBtn.disabled = true;
      resetBtn.disabled = true;
      scegli(null);
      var slots = timeline.querySelectorAll('.timeline-slot');
      var ordinati = EVENTI.slice().sort(function(a,b){ return a.anno - b.anno; });
      var score = 0;
      slots.forEach(function(s, i){
        var card = s.querySelector('.evento-card');
        if (!card) return;
        var id = card.getAttribute('data-id');
        var corretto = ordinati[i];
        s.classList.remove('correct','wrong');
        var oldReveal = card.querySelector('.evento-anno-reveal');
        if (oldReveal) oldReveal.remove();
        var rev = document.createElement('div');
        rev.className = 'evento-anno-reveal mt-1';
        var tuo = EVENTI.filter(function(e){return e.id === id;})[0];
        if (id === corretto.id || (tuo && tuo.anno === corretto.anno)){ score++; s.classList.add('correct'); rev.textContent = 'Anno: ' + tuo.anno + ' — Giusto!'; }
        else { s.classList.add('wrong'); rev.textContent = 'Era: ' + tuo.anno + ' — Qui andava: ' + corretto.titolo + ' (' + corretto.anno + ')'; }
        card.appendChild(rev);
      });
      // Un solo suono per tutta la linea: giusto se almeno metà delle tessere è al suo posto.
      if (window.AudioSintetico) { if (score * 2 >= EVENTI.length) window.AudioSintetico.dingPositivo(); else window.AudioSintetico.tonoNeutro(); }
      if (window.GameCoach) {
        if (score === EVENTI.length && window.GameCoach.clearHint) {
          window.GameCoach.clearHint();
        } else if (score < EVENTI.length && window.GameCoach.hint) {
          window.GameCoach.hint('Cronologia chiave: Vajont 1963, Friuli 1976, Irpinia 1980, nascita del Dipartimento 1982, legge 225 del 1992, Sarno 1998, L\'Aquila 2009, Codice della protezione civile 2018.', 'https://www.protezionecivilegenzano.it/normativa/');
        }
      }
      setTimeout(fine.bind(null, score), 1600);
    }

    function fine(score){
      bloccaTocchi();
      game.classList.add('hide');
      endScreen.classList.remove('hide');
      document.getElementById('end-score').textContent = score + '/' + EVENTI.length;
      document.getElementById('end-err').textContent = EVENTI.length - score;
      var ordinati = EVENTI.slice().sort(function(a,b){ return a.anno - b.anno; });
      var html = '<p><strong>La linea del tempo corretta:</strong></p><ol class="mb-0 small">';
      ordinati.forEach(function(e){ html += '<li><strong>' + e.anno + '</strong> — ' + e.titolo + '</li>'; });
      html += '</ol>';
      document.getElementById('soluzione').innerHTML = html;
      if (window.GiochiUtil) window.GiochiUtil.salvaEMostraAttestato('linea-tempo-eventi', score, EVENTI.length, '#end');
    }

    document.getElementById('start-btn').addEventListener('click', function(){
      intro.classList.add('hide'); endScreen.classList.add('hide'); game.classList.remove('hide');
      setup();
    });
    document.getElementById('restart-btn').addEventListener('click', function(){
      endScreen.classList.add('hide'); game.classList.remove('hide');
      setup();
    });
    resetBtn.addEventListener('click', setup);
    verificaBtn.addEventListener('click', verifica);
  })();
  
