  (function(){
    // Scena 1: Cucina — tavolo robusto (giusto), finestra grande (sbagliato), pensile alto (sbagliato)
    var SCENA_CUCINA = '\
      <svg viewBox="0 0 500 340" role="group" aria-label="Scena cucina con tavolo, finestra e pensile">\
        <rect x="0" y="0" width="500" height="260" fill="#fef6e4"/>\
        <rect x="0" y="260" width="500" height="80" fill="#d9b382"/>\
        <!-- Pensile alto -->\
        <g class="spot" data-pos="pensile" tabindex="0" role="button" aria-label="Sotto il pensile alto">\
          <rect x="30" y="20" width="110" height="70" fill="#8b5a2b" stroke="#5a3a1c" stroke-width="3"/>\
          <rect x="40" y="30" width="90" height="50" fill="#a0713a"/>\
          <line x1="85" y1="30" x2="85" y2="80" stroke="#5a3a1c" stroke-width="2"/>\
          <circle cx="78" cy="55" r="3" fill="#333"/>\
          <circle cx="92" cy="55" r="3" fill="#333"/>\
          <!-- Tazze che tremano -->\
          <rect x="55" y="10" width="16" height="14" fill="#D9364F" stroke="#8B1F2E"/>\
          <rect x="90" y="6" width="14" height="16" fill="#3E7BC8" stroke="#17324D"/>\
          <text x="85" y="110" font-size="20" font-weight="800" fill="#17324D" stroke="#fff" stroke-width="5" stroke-linejoin="round" paint-order="stroke" text-anchor="middle">pensile</text>\
        </g>\
        <!-- Finestra -->\
        <g class="spot" data-pos="finestra" tabindex="0" role="button" aria-label="Davanti alla finestra">\
          <rect x="350" y="30" width="120" height="140" fill="#9ED8FF" stroke="#17324D" stroke-width="4"/>\
          <line x1="410" y1="30" x2="410" y2="170" stroke="#17324D" stroke-width="3"/>\
          <line x1="350" y1="100" x2="470" y2="100" stroke="#17324D" stroke-width="3"/>\
          <circle cx="380" cy="60" r="16" fill="#F4B700"/>\
          <text x="410" y="195" font-size="20" font-weight="800" fill="#17324D" stroke="#fff" stroke-width="5" stroke-linejoin="round" paint-order="stroke" text-anchor="middle">finestra</text>\
        </g>\
        <!-- Tavolo robusto (GIUSTO) -->\
        <g class="spot" data-pos="tavolo" tabindex="0" role="button" aria-label="Sotto il tavolo robusto">\
          <rect x="180" y="180" width="160" height="14" fill="#a0713a" stroke="#5a3a1c" stroke-width="3"/>\
          <rect x="190" y="194" width="16" height="70" fill="#8b5a2b" stroke="#5a3a1c" stroke-width="3"/>\
          <rect x="314" y="194" width="16" height="70" fill="#8b5a2b" stroke="#5a3a1c" stroke-width="3"/>\
          <text x="260" y="250" font-size="20" font-weight="800" fill="#17324D" stroke="#fff" stroke-width="5" stroke-linejoin="round" paint-order="stroke" text-anchor="middle">tavolo</text>\
        </g>\
      </svg>';

    // Scena 2: Aula scuola — banco (giusto), vicino lampadario (sbagliato), vicino vetrata (sbagliato)
    var SCENA_SCUOLA = '\
      <svg viewBox="0 0 500 340" role="group" aria-label="Scena aula con banco, lampadario e vetrata">\
        <rect x="0" y="0" width="500" height="260" fill="#e8f4ff"/>\
        <rect x="0" y="260" width="500" height="80" fill="#c7a885"/>\
        <!-- Lampadario -->\
        <g class="spot" data-pos="lampadario" tabindex="0" role="button" aria-label="Sotto il lampadario">\
          <line x1="250" y1="0" x2="250" y2="40" stroke="#555" stroke-width="3"/>\
          <ellipse cx="250" cy="55" rx="36" ry="16" fill="#F4B700" stroke="#a67a00" stroke-width="3"/>\
          <circle cx="250" cy="55" r="10" fill="#fff"/>\
          <text x="250" y="90" font-size="20" font-weight="800" fill="#17324D" stroke="#fff" stroke-width="5" stroke-linejoin="round" paint-order="stroke" text-anchor="middle">lampadario</text>\
        </g>\
        <!-- Vetrata -->\
        <g class="spot" data-pos="vetrata" tabindex="0" role="button" aria-label="Davanti alla vetrata">\
          <rect x="380" y="30" width="100" height="180" fill="#b0e0ff" stroke="#17324D" stroke-width="4"/>\
          <line x1="430" y1="30" x2="430" y2="210" stroke="#17324D" stroke-width="2"/>\
          <line x1="380" y1="120" x2="480" y2="120" stroke="#17324D" stroke-width="2"/>\
          <text x="430" y="235" font-size="20" font-weight="800" fill="#17324D" stroke="#fff" stroke-width="5" stroke-linejoin="round" paint-order="stroke" text-anchor="middle">vetrata</text>\
        </g>\
        <!-- Banco (GIUSTO) -->\
        <g class="spot" data-pos="banco" tabindex="0" role="button" aria-label="Sotto il banco">\
          <rect x="40" y="170" width="140" height="12" fill="#a0713a" stroke="#5a3a1c" stroke-width="3"/>\
          <rect x="44" y="182" width="10" height="80" fill="#8b5a2b" stroke="#5a3a1c" stroke-width="2"/>\
          <rect x="166" y="182" width="10" height="80" fill="#8b5a2b" stroke="#5a3a1c" stroke-width="2"/>\
          <!-- Libro sopra -->\
          <rect x="80" y="156" width="50" height="14" fill="#D9364F" stroke="#8B1F2E" stroke-width="2"/>\
          <text x="110" y="250" font-size="20" font-weight="800" fill="#17324D" stroke="#fff" stroke-width="5" stroke-linejoin="round" paint-order="stroke" text-anchor="middle">banco</text>\
        </g>\
      </svg>';

    // Scena 3: Giardino — spazio aperto (giusto), sotto albero (sbagliato), vicino muro (sbagliato)
    var SCENA_GIARDINO = '\
      <svg viewBox="0 0 500 340" role="group" aria-label="Scena giardino con spazio aperto, albero e muro">\
        <rect x="0" y="0" width="500" height="200" fill="#cfe9ff"/>\
        <rect x="0" y="200" width="500" height="140" fill="#8ABF78"/>\
        <circle cx="80" cy="60" r="24" fill="#F4B700"/>\
        <!-- Albero (sbagliato) -->\
        <g class="spot" data-pos="albero" tabindex="0" role="button" aria-label="Sotto l albero">\
          <rect x="55" y="160" width="20" height="80" fill="#6b4a35" stroke="#3a2815" stroke-width="3"/>\
          <circle cx="65" cy="150" r="44" fill="#4E8B3E" stroke="#2F5A25" stroke-width="3"/>\
          <text x="65" y="270" font-size="20" font-weight="800" fill="#17324D" stroke="#fff" stroke-width="5" stroke-linejoin="round" paint-order="stroke" text-anchor="middle">albero</text>\
        </g>\
        <!-- Muro alto (sbagliato) -->\
        <g class="spot" data-pos="muro" tabindex="0" role="button" aria-label="Vicino al muro alto">\
          <rect x="380" y="80" width="110" height="180" fill="#d9b382" stroke="#8b5a2b" stroke-width="3"/>\
          <rect x="386" y="86" width="30" height="18" fill="#8b5a2b"/>\
          <rect x="420" y="86" width="30" height="18" fill="#8b5a2b"/>\
          <rect x="454" y="86" width="30" height="18" fill="#8b5a2b"/>\
          <rect x="386" y="108" width="30" height="18" fill="#8b5a2b"/>\
          <rect x="420" y="108" width="30" height="18" fill="#8b5a2b"/>\
          <text x="435" y="285" font-size="20" font-weight="800" fill="#17324D" stroke="#fff" stroke-width="5" stroke-linejoin="round" paint-order="stroke" text-anchor="middle">muro</text>\
        </g>\
        <!-- Prato aperto (GIUSTO) -->\
        <g class="spot" data-pos="prato" tabindex="0" role="button" aria-label="Nel prato aperto lontano da tutto">\
          <ellipse cx="250" cy="260" rx="90" ry="26" fill="#a8d890" stroke="#4E8B3E" stroke-width="3" stroke-dasharray="6,4"/>\
          <circle cx="230" cy="260" r="4" fill="#F4B700"/>\
          <circle cx="270" cy="256" r="4" fill="#D9364F"/>\
          <circle cx="250" cy="268" r="4" fill="#fff"/>\
          <text x="250" y="305" font-size="20" font-weight="800" fill="#17324D" stroke="#fff" stroke-width="5" stroke-linejoin="round" paint-order="stroke" text-anchor="middle">prato aperto</text>\
        </g>\
      </svg>';

    // Scena 4: Cameretta — sotto la scrivania (giusto), sotto la libreria alta (sbagliato), sotto la finestra (sbagliato)
    var SCENA_CAMERETTA = '\
      <svg viewBox="0 0 500 340" role="group" aria-label="Scena cameretta con scrivania, libreria e finestra">\
        <rect x="0" y="0" width="500" height="260" fill="#ffe4e1"/>\
        <rect x="0" y="260" width="500" height="80" fill="#c7a885"/>\
        <!-- Libreria alta (sbagliato) -->\
        <g class="spot" data-pos="libreria" tabindex="0" role="button" aria-label="Sotto la libreria alta">\
          <rect x="30" y="20" width="80" height="240" fill="#8b5a2b" stroke="#5a3a1c" stroke-width="3"/>\
          <line x1="30" y1="80" x2="110" y2="80" stroke="#5a3a1c" stroke-width="2"/>\
          <line x1="30" y1="140" x2="110" y2="140" stroke="#5a3a1c" stroke-width="2"/>\
          <line x1="30" y1="200" x2="110" y2="200" stroke="#5a3a1c" stroke-width="2"/>\
          <rect x="40" y="30" width="14" height="44" fill="#D9364F"/>\
          <rect x="58" y="34" width="12" height="40" fill="#3E7BC8"/>\
          <rect x="74" y="32" width="14" height="42" fill="#F4B700"/>\
          <text x="70" y="280" font-size="20" font-weight="800" fill="#17324D" stroke="#fff" stroke-width="5" stroke-linejoin="round" paint-order="stroke" text-anchor="middle">libreria alta</text>\
        </g>\
        <!-- Finestra (sbagliato) -->\
        <g class="spot" data-pos="finestra" tabindex="0" role="button" aria-label="Davanti alla finestra">\
          <rect x="380" y="40" width="100" height="120" fill="#9ED8FF" stroke="#17324D" stroke-width="4"/>\
          <line x1="430" y1="40" x2="430" y2="160" stroke="#17324D" stroke-width="3"/>\
          <text x="430" y="185" font-size="20" font-weight="800" fill="#17324D" stroke="#fff" stroke-width="5" stroke-linejoin="round" paint-order="stroke" text-anchor="middle">finestra</text>\
        </g>\
        <!-- Scrivania (GIUSTO) -->\
        <g class="spot" data-pos="scrivania" tabindex="0" role="button" aria-label="Sotto la scrivania">\
          <rect x="170" y="180" width="170" height="14" fill="#a0713a" stroke="#5a3a1c" stroke-width="3"/>\
          <rect x="180" y="194" width="14" height="70" fill="#8b5a2b" stroke="#5a3a1c" stroke-width="3"/>\
          <rect x="316" y="194" width="14" height="70" fill="#8b5a2b" stroke="#5a3a1c" stroke-width="3"/>\
          <!-- libro sopra -->\
          <rect x="220" y="166" width="40" height="14" fill="#D9364F" stroke="#8B1F2E"/>\
          <text x="255" y="252" font-size="20" font-weight="800" fill="#17324D" stroke="#fff" stroke-width="5" stroke-linejoin="round" paint-order="stroke" text-anchor="middle">scrivania</text>\
        </g>\
      </svg>';

    // Scena 5: Supermercato — fra le scaffalature basse (giusto), sotto scaffale alto (sbagliato), vicino vetrina frigo (sbagliato)
    var SCENA_SUPERMERCATO = '\
      <svg viewBox="0 0 500 340" role="group" aria-label="Scena supermercato">\
        <rect x="0" y="0" width="500" height="260" fill="#fff7e6"/>\
        <rect x="0" y="260" width="500" height="80" fill="#c7c7c7"/>\
        <!-- Scaffale alto con scatole (sbagliato) -->\
        <g class="spot" data-pos="scaffale" tabindex="0" role="button" aria-label="Sotto lo scaffale alto">\
          <rect x="30" y="20" width="100" height="220" fill="#a0a0a0" stroke="#555" stroke-width="3"/>\
          <line x1="30" y1="70" x2="130" y2="70" stroke="#555" stroke-width="2"/>\
          <line x1="30" y1="120" x2="130" y2="120" stroke="#555" stroke-width="2"/>\
          <line x1="30" y1="170" x2="130" y2="170" stroke="#555" stroke-width="2"/>\
          <rect x="40" y="30" width="20" height="38" fill="#F4B700"/>\
          <rect x="65" y="32" width="18" height="36" fill="#D9364F"/>\
          <rect x="88" y="30" width="22" height="38" fill="#3E7BC8"/>\
          <rect x="40" y="80" width="80" height="38" fill="#fff" stroke="#555"/>\
          <rect x="40" y="130" width="40" height="38" fill="#198754"/>\
          <text x="80" y="260" font-size="20" font-weight="800" fill="#17324D" stroke="#fff" stroke-width="5" stroke-linejoin="round" paint-order="stroke" text-anchor="middle">scaffale alto</text>\
        </g>\
        <!-- Vetrina frigo (sbagliato) -->\
        <g class="spot" data-pos="frigo" tabindex="0" role="button" aria-label="Davanti alla vetrina frigo">\
          <rect x="370" y="40" width="110" height="180" fill="#cfe9ff" stroke="#17324D" stroke-width="4"/>\
          <line x1="370" y1="100" x2="480" y2="100" stroke="#17324D" stroke-width="2"/>\
          <line x1="370" y1="160" x2="480" y2="160" stroke="#17324D" stroke-width="2"/>\
          <text x="425" y="240" font-size="20" font-weight="800" fill="#17324D" stroke="#fff" stroke-width="5" stroke-linejoin="round" paint-order="stroke" text-anchor="middle">frigo vetrato</text>\
        </g>\
        <!-- Scaffalature basse (GIUSTO) -->\
        <g class="spot" data-pos="basso" tabindex="0" role="button" aria-label="Fra gli scaffali bassi al centro">\
          <rect x="170" y="200" width="170" height="40" fill="#b48a6e" stroke="#5a3a1c" stroke-width="3"/>\
          <rect x="180" y="170" width="20" height="30" fill="#198754"/>\
          <rect x="210" y="172" width="18" height="28" fill="#D9364F"/>\
          <rect x="240" y="170" width="20" height="30" fill="#F4B700"/>\
          <rect x="270" y="172" width="18" height="28" fill="#3E7BC8"/>\
          <text x="255" y="260" font-size="20" font-weight="800" fill="#17324D" stroke="#fff" stroke-width="5" stroke-linejoin="round" paint-order="stroke" text-anchor="middle">scaffali bassi</text>\
        </g>\
      </svg>';

    var SCENE = [
      {
        label: '🏠 In cucina',
        nome: 'cucina',
        html: SCENA_CUCINA,
        giusto: 'tavolo',
        tipGiusto: 'Bravissimo! Sotto il tavolo robusto sei più protetto.',
        tipSbagliato: {
          pensile: 'Attento! Dal pensile possono cadere le tazze.',
          finestra: 'Attento! I vetri della finestra possono rompersi.'
        }
      },
      {
        label: '🏫 A scuola',
        nome: 'scuola',
        html: SCENA_SCUOLA,
        giusto: 'banco',
        tipGiusto: 'Perfetto! Sotto il banco sei protetto.',
        tipSbagliato: {
          lampadario: 'Attento! Il lampadario può cadere.',
          vetrata: 'Attento! Le vetrate possono rompersi.'
        }
      },
      {
        label: '🌳 In giardino',
        nome: 'giardino',
        html: SCENA_GIARDINO,
        giusto: 'prato',
        tipGiusto: 'Sì! Nel prato aperto, lontano da muri e alberi, sei più protetto.',
        tipSbagliato: {
          albero: 'Attento! Un ramo dell\'albero può cadere.',
          muro: 'Attento! Il muro può sgretolarsi.'
        }
      },
      {
        label: '🛏️ In cameretta',
        nome: 'cameretta',
        html: SCENA_CAMERETTA,
        giusto: 'scrivania',
        tipGiusto: 'Sì! Sotto la scrivania sei protetto da quello che cade dall\'alto.',
        tipSbagliato: {
          libreria: 'Attento! La libreria alta può cadere.',
          finestra: 'Attento! Lontano dai vetri.'
        }
      },
      {
        label: '🛒 Al supermercato',
        nome: 'supermercato',
        html: SCENA_SUPERMERCATO,
        giusto: 'basso',
        tipGiusto: 'Bravo! Vicino agli scaffali bassi, lontano da quelli alti, sei più protetto.',
        tipSbagliato: {
          scaffale: 'Attento! Le scatole dallo scaffale alto possono cadere.',
          frigo: 'Attento! Il vetro del frigo può rompersi.'
        }
      }
    ];

    function shuffle(a){ for (var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
    // Mescola le scene a inizio partita per rigiocabilita' (prima erano sempre
    // nello stesso ordine: cucina, scuola, giardino, cameretta, supermercato).
    SCENE = shuffle(SCENE);

    var idx = 0, errori = 0, locked = false;
    // Doppio tocco sul pulsante che avvia una partita, un livello o un round: il secondo tocco
    // non deve finire sulla risposta che compare sotto il dito. Per mezzo secondo si ignora.
    var sbloccoAl = 0;
    var container = document.getElementById('scena-container');
    var labelEl = document.getElementById('scena-label');
    var feedback = document.getElementById('feedback');
    var endScreen = document.getElementById('end');
    var progressBolli = document.querySelectorAll('#progress .bollino');

    function aree(){
      container.querySelectorAll('.spot').forEach(function(spot){
        if (spot.querySelector('.area') || !container.offsetWidth) return;
        try {
          var bb = spot.getBBox();
          var area = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
          area.setAttribute('x', bb.x - 6); area.setAttribute('y', bb.y - 6);
          area.setAttribute('width', bb.width + 12); area.setAttribute('height', bb.height + 12);
          area.setAttribute('fill', 'transparent'); area.setAttribute('class', 'area');
          spot.insertBefore(area, spot.firstChild);
        } catch (err) { /* getBBox non disponibile: resta l'area del disegno */ }
      });
    }

    // Dialogo con la scena in 3D (rifugio3d.js), se il browser la regge.
    window.RifugioTina = { attuale: null, aree: aree };
    function avvisa(nome, dati){ try { document.dispatchEvent(new CustomEvent('tina:' + nome, { detail: dati })); } catch (err) { /* resta il disegno */ } return dati; }

    function mostraScena(){
      locked = false;
      var s = SCENE[idx];
      labelEl.textContent = s.label;
      container.innerHTML = s.html;
      feedback.textContent = 'Trema la terra! Trova il posto sicuro.';
      feedback.style.color = 'var(--inf-testo)';

      // Shake scene
      setTimeout(function(){
        var svg = container.querySelector('svg');
        if (svg) svg.classList.add('shake');
        if (window.AudioSintetico){
          window.AudioSintetico.init();
          window.AudioSintetico.tono({freq: 80, durata: 0.4, gain: 0.25});
          setTimeout(function(){ window.AudioSintetico.tono({freq: 60, durata: 0.4, gain: 0.25}); }, 300);
        }
      }, 200);

      // Area di tocco piena: senza questo rettangolo trasparente si poteva toccare solo il disegno
      // (le gambe del tavolo), non lo spazio sotto, che è proprio dove il bambino tocca.
      aree();
      window.RifugioTina.attuale = avvisaScena(s);
      container.querySelectorAll('.spot').forEach(function(spot){
        spot.addEventListener('click', function(){ scegli(spot, s); });
        spot.addEventListener('keydown', function(e){
          if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); scegli(spot, s); }
        });
      });
    }

    function avvisaScena(s){
      var posti = [];
      container.querySelectorAll('.spot').forEach(function(spot){
        posti.push({ pos: spot.getAttribute('data-pos'), nome: spot.querySelector('text').textContent, dove: spot.getAttribute('aria-label'), el: spot });
      });
      window.RifugioTina.attuale = { nome: s.nome, posti: posti };
      return avvisa('scena', window.RifugioTina.attuale);
    }

    function scegli(spot, s){
      if (locked || Date.now() < sbloccoAl) return;
      var pos = spot.getAttribute('data-pos');
      var esito = avvisa('scelta', { pos: pos, giusto: pos === s.giusto, attesa: 2200 });
      if (pos === s.giusto){
        locked = true;
        spot.classList.add('right-flash');
        feedback.style.color = '#0f5132';
        feedback.textContent = '✅ ' + s.tipGiusto;
        if (window.InfInVista) window.InfInVista(feedback);
        if (window.AudioSintetico) window.AudioSintetico.dingPositivo();
        progressBolli[idx].classList.add('on');
        progressBolli[idx].innerHTML = '<i class="bi bi-check-lg"></i>';
        if (window.GameCoach && window.GameCoach.clearHint) { window.GameCoach.clearHint(); }
        setTimeout(function(){
          idx++;
          if (idx >= SCENE.length) fine();
          else mostraScena();
        }, esito.attesa);
      } else {
        spot.classList.add('wrong-flash');
        feedback.style.color = '#8B1F2E';
        feedback.textContent = '🐢 ' + (s.tipSbagliato[pos] || 'Riprova!');
        if (window.InfInVista) window.InfInVista(feedback);
        errori++;
        if (window.AudioSintetico) window.AudioSintetico.tonoNeutro();
        setTimeout(function(){ spot.classList.remove('wrong-flash'); }, 900);
        if (window.GameCoach && window.GameCoach.hint) {
          window.GameCoach.hint('Cerca un riparo robusto: muri spessi, sotto al tavolo, in una stanza interna. Lontano da finestre e oggetti che cadono.', 'https://www.protezionecivilegenzano.it/rischi-prevenzione/');
        }
      }
    }

    function fine(){
      endScreen.classList.remove('hide');
      document.querySelector('.inf-card:not(.inf-end)').classList.add('hide');
      if (window.AudioSintetico){
        window.AudioSintetico.tono({freq:523,durata:.2});
        setTimeout(function(){ window.AudioSintetico.tono({freq:659,durata:.2}); },200);
        setTimeout(function(){ window.AudioSintetico.tono({freq:784,durata:.3}); },400);
      }
      var punti = Math.max(1, SCENE.length - Math.floor(errori/2));
      if (window.GiochiUtil) window.GiochiUtil.salvaEMostraAttestato('rifugio-tina', punti, SCENE.length, '#end');
    }

    document.getElementById('restart').addEventListener('click', function(){
      if (endScreen.classList.contains('hide')) return;
      // Rimescola le scene anche al restart per non ripetere stessa sequenza
      SCENE = shuffle(SCENE);
      idx = 0; errori = 0;
      sbloccoAl = Date.now() + 500;
      endScreen.classList.add('hide');
      var cartaNascosta = document.querySelector('.inf-card.hide');
      if (cartaNascosta) cartaNascosta.classList.remove('hide');
      progressBolli.forEach(function(b,i){ b.classList.remove('on'); b.textContent = (i+1); });
      mostraScena();
    });

    mostraScena();
  })();
  
