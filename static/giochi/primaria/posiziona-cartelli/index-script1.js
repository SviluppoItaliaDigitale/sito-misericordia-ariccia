  (function () {
    'use strict';

    // Catalogo cartelli — pittogrammi ISO 7010 ufficiali della libreria del sito
    // (static/pittogrammi/iso7010/, sotto licenza PD-shape/CC0 da Wikimedia).
    // Convenzioni colore ISO 7010:
    //  - W (giallo, triangolo) = avvertimento/pericolo
    //  - P (rosso, cerchio barrato) = divieto
    //  - M (blu, cerchio) = obbligo
    //  - E (verde, quadrato) = condizioni di sicurezza / vie di fuga / primo soccorso
    //  - F (rosso, quadrato) = attrezzature antincendio
    // Le classi CSS .danger/.ban/.oblig/.safe/.exit/.vdf sono ora un sottile
    // bordo categoriale: lo sfondo principale è quello del pittogramma ISO ufficiale.
    var ISO_BASE = '/giochi/comune/pittogrammi/iso7010/';
    var CART = {
      fuoco:      { id: 'fuoco',      kind: 'danger', iso: ISO_BASE + 'materiale-infiammabile.svg', label: 'Pericolo incendio' },
      elettrico:  { id: 'elettrico',  kind: 'danger', iso: ISO_BASE + 'pericolo-elettrico.svg',     label: 'Alta tensione' },
      caduta:     { id: 'caduta',     kind: 'danger', iso: ISO_BASE + 'pericolo-caduta.svg',        label: 'Rischio di caduta' },
      chimico:    { id: 'chimico',    kind: 'danger', iso: ISO_BASE + 'pericolo-tossico.svg',       label: 'Sostanze pericolose' },
      vietatofumare:    { id: 'vietatofumare',    kind: 'ban', iso: ISO_BASE + 'vietato-fumare.svg',    label: 'Vietato fumare' },
      vietatoingresso:  { id: 'vietatoingresso',  kind: 'ban', iso: ISO_BASE + 'vietato-pedoni.svg',    label: 'Vietato entrare' },
      vietatoascensore: { id: 'vietatoascensore', kind: 'ban', iso: ISO_BASE + 'divieto-generico.svg',  label: 'Vietato ascensore' },
      casco:      { id: 'casco',      kind: 'oblig', iso: ISO_BASE + 'casco-protettivo.svg',    label: 'Obbligo casco' },
      guanti:     { id: 'guanti',     kind: 'oblig', iso: ISO_BASE + 'guanti-protettivi.svg',   label: 'Obbligo guanti' },
      giubbino:   { id: 'giubbino',   kind: 'oblig', iso: ISO_BASE + 'alta-visibilita.svg',     label: 'Alta visibilità' },
      primosoccorso:  { id: 'primosoccorso',  kind: 'safe', iso: ISO_BASE + 'cassetta-primo-soccorso.svg', label: 'Primo soccorso' },
      defibrillatore: { id: 'defibrillatore', kind: 'safe', iso: ISO_BASE + 'defibrillatore-dae.svg',     label: 'Defibrillatore' },
      raccolta:       { id: 'raccolta',       kind: 'safe', iso: ISO_BASE + 'punto-raccolta.svg',        label: 'Punto di raccolta' },
      uscita:     { id: 'uscita',     kind: 'exit', iso: ISO_BASE + 'uscita-emergenza-destra.svg', label: 'Uscita emergenza' },
      estintore:  { id: 'estintore',  kind: 'vdf', iso: ISO_BASE + 'estintore.svg',     label: 'Estintore' },
      idrante:    { id: 'idrante',    kind: 'vdf', iso: ISO_BASE + 'idrante-muro.svg', label: 'Idrante' }
    };

    var SCENE = [
      {
        id: 'scuola',
        titolo: 'A scuola',
        desc: 'Colloca ogni cartello nel posto giusto: leggi la scritta del posto vuoto e abbinala all\'etichetta sotto al cartello.',
        slots: [
          { id: 'a', x: 5,  y: 8,   hint: 'Uscita emergenza', accepts: 'uscita' },
          { id: 'b', x: 32, y: 8,   hint: 'Primo soccorso', accepts: 'primosoccorso' },
          { id: 'c', x: 59, y: 8,   hint: 'Estintore', accepts: 'estintore' },
          { id: 'd', x: 5,  y: 55,  hint: 'Sostanze pericolose', accepts: 'chimico' },
          { id: 'e', x: 32, y: 55,  hint: 'Vietato ascensore', accepts: 'vietatoascensore' },
          { id: 'f', x: 59, y: 55,  hint: 'Punto di raccolta', accepts: 'raccolta' }
        ],
        cartelli: ['uscita', 'primosoccorso', 'estintore', 'chimico', 'vietatoascensore', 'raccolta']
      },
      {
        id: 'cantiere',
        titolo: 'In cantiere',
        desc: 'Un cantiere edile con molti pericoli. Abbina ogni cartello alla scritta uguale del posto vuoto.',
        slots: [
          { id: 'a', x: 5,  y: 8,   hint: 'Obbligo casco', accepts: 'casco' },
          { id: 'b', x: 32, y: 8,   hint: 'Rischio di caduta', accepts: 'caduta' },
          { id: 'c', x: 59, y: 8,   hint: 'Alta tensione', accepts: 'elettrico' },
          { id: 'd', x: 5,  y: 55,  hint: 'Vietato fumare', accepts: 'vietatofumare' },
          { id: 'e', x: 32, y: 55,  hint: 'Obbligo guanti', accepts: 'guanti' },
          { id: 'f', x: 59, y: 55,  hint: 'Alta visibilità', accepts: 'giubbino' }
        ],
        cartelli: ['casco', 'caduta', 'elettrico', 'vietatofumare', 'guanti', 'giubbino']
      },
      {
        id: 'bosco',
        titolo: 'Nel bosco',
        desc: 'Un parco pubblico durante la stagione degli incendi. Leggi le scritte dei posti e abbina i cartelli.',
        slots: [
          { id: 'a', x: 5,  y: 8,   hint: 'Pericolo incendio', accepts: 'fuoco' },
          { id: 'b', x: 32, y: 8,   hint: 'Vietato fumare', accepts: 'vietatofumare' },
          { id: 'c', x: 59, y: 8,   hint: 'Alta tensione', accepts: 'elettrico' },
          { id: 'd', x: 5,  y: 55,  hint: 'Primo soccorso', accepts: 'primosoccorso' },
          { id: 'e', x: 32, y: 55,  hint: 'Punto di raccolta', accepts: 'raccolta' },
          { id: 'f', x: 59, y: 55,  hint: 'Idrante', accepts: 'idrante' }
        ],
        cartelli: ['fuoco', 'vietatofumare', 'elettrico', 'primosoccorso', 'raccolta', 'idrante']
      },
      {
        id: 'palestra',
        titolo: 'In palestra',
        desc: 'Una palestra pubblica con zona attrezzi. Abbina ogni cartello al posto con la stessa scritta.',
        slots: [
          { id: 'a', x: 5,  y: 8,   hint: 'Uscita emergenza', accepts: 'uscita' },
          { id: 'b', x: 32, y: 8,   hint: 'Defibrillatore', accepts: 'defibrillatore' },
          { id: 'c', x: 59, y: 8,   hint: 'Vietato fumare', accepts: 'vietatofumare' },
          { id: 'd', x: 5,  y: 55,  hint: 'Rischio di caduta', accepts: 'caduta' },
          { id: 'e', x: 32, y: 55,  hint: 'Primo soccorso', accepts: 'primosoccorso' },
          { id: 'f', x: 59, y: 55,  hint: 'Estintore', accepts: 'estintore' }
        ],
        cartelli: ['uscita', 'defibrillatore', 'vietatofumare', 'caduta', 'primosoccorso', 'estintore']
      },
      {
        id: 'centro-genzano',
        titolo: 'Centro storico del paese',
        desc: 'Le vie strette del centro storico durante una processione. Cartelli per la gestione del flusso pedonale e per le emergenze.',
        slots: [
          { id: 'a', x: 5,  y: 8,   hint: 'Uscita emergenza', accepts: 'uscita' },
          { id: 'b', x: 32, y: 8,   hint: 'Vietato entrare', accepts: 'vietatoingresso' },
          { id: 'c', x: 59, y: 8,   hint: 'Punto di raccolta', accepts: 'raccolta' },
          { id: 'd', x: 5,  y: 55,  hint: 'Primo soccorso', accepts: 'primosoccorso' },
          { id: 'e', x: 32, y: 55,  hint: 'Defibrillatore', accepts: 'defibrillatore' },
          { id: 'f', x: 59, y: 55,  hint: 'Idrante', accepts: 'idrante' }
        ],
        cartelli: ['uscita', 'vietatoingresso', 'raccolta', 'primosoccorso', 'defibrillatore', 'idrante']
      },
      {
        id: 'palasport',
        titolo: 'Al palasport (evento affollato)',
        desc: 'Un palasport durante una partita o un concerto. Folla numerosa: la cartellonistica deve essere subito leggibile.',
        slots: [
          { id: 'a', x: 5,  y: 8,   hint: 'Uscita emergenza', accepts: 'uscita' },
          { id: 'b', x: 32, y: 8,   hint: 'Defibrillatore', accepts: 'defibrillatore' },
          { id: 'c', x: 59, y: 8,   hint: 'Estintore', accepts: 'estintore' },
          { id: 'd', x: 5,  y: 55,  hint: 'Vietato fumare', accepts: 'vietatofumare' },
          { id: 'e', x: 32, y: 55,  hint: 'Punto di raccolta', accepts: 'raccolta' },
          { id: 'f', x: 59, y: 55,  hint: 'Primo soccorso', accepts: 'primosoccorso' }
        ],
        cartelli: ['uscita', 'defibrillatore', 'estintore', 'vietatofumare', 'raccolta', 'primosoccorso']
      }
    ];

    var selectScreen = document.getElementById('select-screen');
    var gameScreen = document.getElementById('game-screen');
    var endScreen = document.getElementById('end-screen');
    var levelList = document.getElementById('level-list');
    var sceneEl = document.getElementById('scene');
    var trayEl = document.getElementById('tray');
    var sceneTitle = document.getElementById('scene-title');
    var sceneDesc = document.getElementById('scene-desc');
    var hudScene = document.getElementById('hud-scene');
    var hudOk = document.getElementById('hud-ok');
    var hudKo = document.getElementById('hud-ko');
    var checkBtn = document.getElementById('check-btn');
    var resetBtn = document.getElementById('reset-btn');
    var backBtn = document.getElementById('back-btn');
    var feedbackMsg = document.getElementById('feedback-msg');
    var endMsg = document.getElementById('end-msg');
    var endScore = document.getElementById('end-score');
    var endMax = document.getElementById('end-max');
    var anotherBtn = document.getElementById('another-btn');

    var current = null;   // scena corrente
    var placement = {};   // { segnoId: slotId | null }
    var selected = null;  // sign selezionato con tastiera o col tocco
    // Doppio tocco: dopo la verifica riuscita i cartelli e «Verifica» restano
    // fermi fino alla schermata finale, che parte (e salva) una volta sola.
    var inPassaggio = false;
    function suono(giusta) {
      if (!window.AudioSintetico) return;
      if (giusta) window.AudioSintetico.dingPositivo(); else window.AudioSintetico.tonoNeutro();
    }
    // toccando il vassoio con un cartello scelto, il cartello torna lì
    trayEl.addEventListener('click', function () {
      if (!selected) return;
      var cid = selected.dataset.signId;
      selected.classList.remove('selected'); selected = null;
      placeSign(cid, null);
    });
    // Modalita' di gioco: 'normale' (le scritte del posto guidano) oppure
    // 'esperto' (le scritte sono nascoste, deduzione dal contesto). Letta dai
    // radio button al click su una scena.
    function getModalita(){
      var sel = document.querySelector('input[name="modalita"]:checked');
      return sel ? sel.value : 'normale';
    }

    function renderLevelList() {
      levelList.innerHTML = '';
      SCENE.forEach(function (s) {
        var card = document.createElement('div');
        card.className = 'level-card';
        card.setAttribute('role', 'button');
        card.setAttribute('tabindex', '0');
        card.innerHTML =
          '<div style="font-size:2rem" aria-hidden="true"><i class="bi bi-geo-alt-fill"></i></div>' +
          '<h3>' + s.titolo + '</h3><p>' + s.cartelli.length + ' cartelli</p>';
        card.addEventListener('click', function () { startScene(s); });
        card.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); startScene(s); }
        });
        levelList.appendChild(card);
      });
    }

    function startScene(s) {
      current = s;
      inPassaggio = false;
      checkBtn.disabled = false;
      placement = {};
      selected = null;
      selectScreen.classList.add('hide');
      endScreen.classList.add('hide');
      gameScreen.classList.remove('hide');
      sceneTitle.textContent = s.titolo;
      sceneDesc.textContent = s.desc;
      hudScene.textContent = s.titolo;
      feedbackMsg.classList.add('hide');
      // Applica modalita' selezionata: in 'esperto' i .slot-hint vengono
      // nascosti via CSS (.scene.esperto) e appare un '?' al posto della
      // scritta. Il giocatore deve dedurre il cartello dal contesto.
      sceneEl.classList.toggle('esperto', getModalita() === 'esperto');
      buildScene();
      buildTray();
      updateHud();
    }

    function buildScene() {
      sceneEl.innerHTML = '';
      current.slots.forEach(function (slot) {
        var d = document.createElement('div');
        d.className = 'slot';
        d.dataset.slot = slot.id;
        d.style.left = slot.x + '%';
        d.style.top = slot.y + '%';
        d.setAttribute('role', 'region');
        d.setAttribute('aria-label', 'Posto: ' + slot.hint);
        var label = document.createElement('span');
        label.className = 'slot-hint';
        label.textContent = slot.hint;
        d.appendChild(label);
        d.addEventListener('dragover', function (e) { e.preventDefault(); d.classList.add('drop-highlight'); });
        d.addEventListener('dragleave', function () { d.classList.remove('drop-highlight'); });
        d.addEventListener('drop', function (e) {
          e.preventDefault();
          d.classList.remove('drop-highlight');
          var cid = e.dataTransfer.getData('text/plain');
          placeSign(cid, slot.id);
        });
        // Tocco e posa (LIM, tablet, cellulare; alternativa-al-trascinamento): cartello scelto, poi il posto
        d.addEventListener('click', function () {
          if (!selected) return;
          var cid = selected.dataset.signId;
          selected.classList.remove('selected'); selected = null;
          placeSign(cid, slot.id);
        });
        sceneEl.appendChild(d);
      });
    }

    function buildTray() {
      trayEl.innerHTML = '';
      // mescola
      var ids = current.cartelli.slice().sort(function () { return Math.random() - 0.5; });
      ids.forEach(function (cid) {
        var c = CART[cid];
        var wrap = document.createElement('div');
        wrap.className = 'sign-wrap';
        var s = document.createElement('div');
        s.className = 'sign ' + c.kind;
        s.innerHTML = '<img src="' + c.iso + '" alt="' + c.label + '" class="sign-iso" draggable="false">';
        s.setAttribute('tabindex', '0');
        s.setAttribute('role', 'button');
        s.setAttribute('aria-label', c.label + ' (premi Invio per prendere, poi sposta con le frecce)');
        s.setAttribute('draggable', 'true');
        s.dataset.signId = cid;
        var lbl = document.createElement('span');
        lbl.className = 'sign-label';
        lbl.textContent = c.label;
        lbl.setAttribute('aria-hidden', 'true');
        wrap.appendChild(s);
        wrap.appendChild(lbl);
        trayEl.appendChild(wrap);

        s.addEventListener('dragstart', function (e) {
          s.classList.add('dragging');
          e.dataTransfer.setData('text/plain', cid);
          e.dataTransfer.effectAllowed = 'move';
        });
        s.addEventListener('dragend', function () { s.classList.remove('dragging'); });
        s.addEventListener('keydown', onSignKeyDown);
        s.addEventListener('click', function (e) {
        e.stopPropagation();
        if (dopoTrascinamento) { dopoTrascinamento = false; return; }
        // con un altro cartello già scelto, toccare un cartello collocato vuol dire
        // «metti qui quello scelto» (quello che c'era torna nel vassoio)
        var posto = s.closest('.slot');
        if (selected && selected !== s && posto) {
          var cid = selected.dataset.signId;
          selected.classList.remove('selected'); selected = null;
          placeSign(cid, posto.dataset.slot);
          return;
        }
        selectSign(s);
      });

        // touch: tieni premuto e muovi sopra uno slot
        s.addEventListener('pointerdown', onPointerDown);
      });
    }

    function selectSign(el) {
      if (selected) selected.classList.remove('selected');
      if (selected === el) { selected = null; return; }
      selected = el;
      el.classList.add('selected');
    }

    function onSignKeyDown(e) {
      var el = e.currentTarget;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault(); selectSign(el);
        return;
      }
      if (!selected || selected !== el) return;
      var cid = el.dataset.signId;
      var idx = current.slots.findIndex(function (s) { return placement[cid] === s.id; });
      var slots = current.slots;
      var target;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        target = idx > 0 ? slots[idx - 1] : slots[slots.length - 1];
        placeSign(cid, target.id);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        target = (idx >= 0 && idx < slots.length - 1) ? slots[idx + 1] : slots[0];
        placeSign(cid, target.id);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        // salta al prossimo slot libero
        for (var i = 0; i < slots.length; i++) {
          var si = (idx + 1 + i) % slots.length;
          if (!slotOccupiedBy(slots[si].id) || slots[si].id === placement[cid]) {
            placeSign(cid, slots[si].id); break;
          }
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        for (var j = 0; j < slots.length; j++) {
          var sj = (idx - 1 - j + slots.length) % slots.length;
          if (!slotOccupiedBy(slots[sj].id) || slots[sj].id === placement[cid]) {
            placeSign(cid, slots[sj].id); break;
          }
        }
      } else if (e.key === 'Backspace' || e.key === 'Delete') {
        e.preventDefault();
        placeSign(cid, null);
      }
    }

    function slotOccupiedBy(slotId) {
      return Object.keys(placement).find(function (k) { return placement[k] === slotId; }) || null;
    }

    function placeSign(cid, slotId) {
      if (inPassaggio) return;
      // se lo slot è occupato, scambia o rimuovi l'altro
      if (slotId) {
        var other = slotOccupiedBy(slotId);
        if (other && other !== cid) placement[other] = null;
      }
      placement[cid] = slotId;
      renderPlacement();
    }

    function renderPlacement() {
      // ripulisci slot
      sceneEl.querySelectorAll('.slot').forEach(function (s) {
        s.classList.remove('filled', 'correct', 'wrong');
        var hint = s.querySelector('.slot-hint');
        if (hint) hint.style.display = '';
        // rimuovi eventuali sign dentro lo slot (ricreiamo)
        var existing = s.querySelector('.sign');
        if (existing) existing.remove();
      });
      // riporta tutti gli eventuali sign nel tray
      trayEl.innerHTML = '';
      current.cartelli.forEach(function (cid) {
        var slotId = placement[cid];
        if (slotId) {
          var slotEl = sceneEl.querySelector('[data-slot="' + slotId + '"]');
          var hint = slotEl.querySelector('.slot-hint');
          if (hint) hint.style.display = 'none';
          slotEl.classList.add('filled');
          var signEl = buildSignEl(cid);
          slotEl.appendChild(signEl);
        } else {
          var wrap = document.createElement('div');
          wrap.className = 'sign-wrap';
          wrap.appendChild(buildSignEl(cid));
          var c = CART[cid];
          var lbl = document.createElement('span');
          lbl.className = 'sign-label';
          lbl.textContent = c.label;
          lbl.setAttribute('aria-hidden', 'true');
          wrap.appendChild(lbl);
          trayEl.appendChild(wrap);
        }
      });
      // reset selected reference (l'elemento è stato ricreato)
      if (selected) {
        var still = document.querySelector('[data-sign-id="' + selected.dataset.signId + '"]');
        selected = still || null;
        if (selected) selected.classList.add('selected');
      }
    }

    function buildSignEl(cid) {
      var c = CART[cid];
      var s = document.createElement('div');
      s.className = 'sign ' + c.kind;
      s.innerHTML = '<img src="' + c.iso + '" alt="' + c.label + '" class="sign-iso" draggable="false">';
      s.setAttribute('tabindex', '0');
      s.setAttribute('role', 'button');
      s.setAttribute('aria-label', c.label);
      s.setAttribute('draggable', 'true');
      s.dataset.signId = cid;
      s.addEventListener('dragstart', function (e) {
        s.classList.add('dragging');
        e.dataTransfer.setData('text/plain', cid);
        e.dataTransfer.effectAllowed = 'move';
      });
      s.addEventListener('dragend', function () { s.classList.remove('dragging'); });
      s.addEventListener('keydown', onSignKeyDown);
      s.addEventListener('click', function (e) {
        e.stopPropagation();
        if (dopoTrascinamento) { dopoTrascinamento = false; return; }
        // con un altro cartello già scelto, toccare un cartello collocato vuol dire
        // «metti qui quello scelto» (quello che c'era torna nel vassoio)
        var posto = s.closest('.slot');
        if (selected && selected !== s && posto) {
          var cid = selected.dataset.signId;
          selected.classList.remove('selected'); selected = null;
          placeSign(cid, posto.dataset.slot);
          return;
        }
        selectSign(s);
      });
      s.addEventListener('pointerdown', onPointerDown);
      return s;
    }

    // Pointer drag (touch friendly)
    var dragState = null;
    var dopoTrascinamento = false;
    function onPointerDown(e) {
      // non avviamo il drag custom se è già un click breve: lasciamo tastiera
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      var el = e.currentTarget;
      var rect = el.getBoundingClientRect();
      dragState = {
        el: el, cid: el.dataset.signId,
        ox: e.clientX - rect.left, oy: e.clientY - rect.top,
        clone: null
      };
      el.setPointerCapture(e.pointerId);
      el.addEventListener('pointermove', onPointerMove);
      el.addEventListener('pointerup', onPointerUp);
      el.addEventListener('pointercancel', onPointerUp);
    }
    function onPointerMove(e) {
      if (!dragState) return;
      if (!dragState.clone) {
        // creiamo un ghost fluttuante
        var c = dragState.el.cloneNode(true);
        c.style.position = 'fixed';
        c.style.zIndex = '9999';
        c.style.pointerEvents = 'none';
        c.style.opacity = '.85';
        c.style.width = dragState.el.offsetWidth + 'px';
        c.style.height = dragState.el.offsetHeight + 'px';
        document.body.appendChild(c);
        dragState.clone = c;
        dragState.el.classList.add('dragging');
      }
      dragState.clone.style.left = (e.clientX - dragState.ox) + 'px';
      dragState.clone.style.top  = (e.clientY - dragState.oy) + 'px';
      // evidenzia slot sotto al puntatore
      sceneEl.querySelectorAll('.slot').forEach(function (s) { s.classList.remove('drop-highlight'); });
      var target = document.elementFromPoint(e.clientX, e.clientY);
      while (target && !target.classList.contains('slot')) target = target.parentElement;
      if (target) target.classList.add('drop-highlight');
    }
    function onPointerUp(e) {
      if (!dragState) return;
      var el = dragState.el;
      el.removeEventListener('pointermove', onPointerMove);
      el.removeEventListener('pointerup', onPointerUp);
      el.removeEventListener('pointercancel', onPointerUp);
      el.classList.remove('dragging');
      var moved = false;
      if (dragState.clone) {
        var target = document.elementFromPoint(e.clientX, e.clientY);
        while (target && !target.classList.contains('slot')) target = target.parentElement;
        if (target) {
          placeSign(dragState.cid, target.dataset.slot);
          moved = true;
        }
        dragState.clone.remove();
      }
      sceneEl.querySelectorAll('.slot').forEach(function (s) { s.classList.remove('drop-highlight'); });
      dragState = null;
      // un tocco breve lo gestisce l'evento click (selezione); dopo un
      // trascinamento il click che segue non deve selezionare il cartello
      dopoTrascinamento = moved;
    }

    function verify() {
      if (inPassaggio || !current) return;
      var ok = 0, ko = 0, unplaced = 0;
      current.cartelli.forEach(function (cid) {
        var slotId = placement[cid];
        if (!slotId) { unplaced++; return; }
        var slot = current.slots.find(function (s) { return s.id === slotId; });
        var slotEl = sceneEl.querySelector('[data-slot="' + slotId + '"]');
        var signEl = slotEl.querySelector('.sign');
        if (slot.accepts === cid) {
          ok++;
          slotEl.classList.remove('wrong'); slotEl.classList.add('correct');
          if (signEl) { signEl.classList.add('placed', 'correct'); signEl.classList.remove('wrong'); }
        } else {
          ko++;
          slotEl.classList.remove('correct'); slotEl.classList.add('wrong');
          if (signEl) { signEl.classList.add('placed', 'wrong'); signEl.classList.remove('correct'); }
        }
      });
      hudOk.textContent = 'Giusti: ' + ok;
      hudKo.textContent = 'Sbagliati: ' + ko;
      if (unplaced > 0) {
        feedbackMsg.className = 'alert alert-warning mt-3';
        feedbackMsg.textContent = 'Hai lasciato ' + unplaced + ' cartell' + (unplaced === 1 ? 'o' : 'i') + ' sul ripiano. Prova a posizionarl' + (unplaced === 1 ? 'o' : 'i') + ' prima di verificare.';
        feedbackMsg.classList.remove('hide');
        return;
      }
      if (ok === current.cartelli.length) {
        inPassaggio = true;
        checkBtn.disabled = true;
        suono(true);
        var scena = current;
        setTimeout(function () { if (current === scena && inPassaggio) finish(); }, 700);
        if (window.GameCoach && window.GameCoach.clearHint) { window.GameCoach.clearHint(); }
      } else {
        feedbackMsg.className = 'alert alert-warning mt-3';
        suono(false);
        feedbackMsg.textContent = 'Hai ' + ko + ' cartell' + (ko === 1 ? 'o' : 'i') + ' da spostare. Sposta quelli sbagliati e riprova.';
        feedbackMsg.classList.remove('hide');
        if (window.GameCoach && window.GameCoach.hint) {
          window.GameCoach.hint('Forme e colori aiutano: triangolo giallo = pericolo, cerchio rosso = divieto, cerchio blu = obbligo, quadrato verde = sicurezza, quadrato rosso = antincendio.', 'https://www.protezionecivilegenzano.it/pittogrammi/');
        }
      }
    }

    function finish() {
      gameScreen.classList.add('hide');
      endScreen.classList.remove('hide');
      // Schermata finale in vista: sulla LIM restava sopra lo schermo.
      if (endScreen.scrollIntoView) endScreen.scrollIntoView({ block: 'start' });
      endScore.textContent = current.cartelli.length;
      endMax.textContent = current.cartelli.length;
      endMsg.textContent = 'Tutti i cartelli sono al posto giusto!';
      // Form attestato gestito da /giochi/assets/js/attestato-inclusivo.js
      // (box verde "Hai partecipato!" senza soglia di punteggio).
      if (window.GiochiPC) window.GiochiPC.salvaRisultato('posiziona-cartelli', current.cartelli.length, current.cartelli.length);
    }

    function updateHud() {
      hudOk.textContent = 'Giusti: 0';
      hudKo.textContent = 'Sbagliati: 0';
    }

    checkBtn.addEventListener('click', verify);
    resetBtn.addEventListener('click', function () {
      if (inPassaggio) return;
      placement = {};
      feedbackMsg.classList.add('hide');
      buildScene(); buildTray(); updateHud();
    });
    backBtn.addEventListener('click', function () {
      inPassaggio = false;
      gameScreen.classList.add('hide');
      selectScreen.classList.remove('hide');
    });
    anotherBtn.addEventListener('click', function () {
      endScreen.classList.add('hide');
      selectScreen.classList.remove('hide');
    });

    renderLevelList();
  })();
  
