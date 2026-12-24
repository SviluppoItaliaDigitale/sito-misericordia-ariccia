/**
 * Site Chrome — Layout condiviso per le app standalone
 * Inietta header e footer del sito principale nelle app
 * (quizpc, giochi, formazionepc)
 */
(function () {
  'use strict';

  var SITE_URL = '';

  var HEADER_HTML = "<a class=\"skip-to-content\" href=\"#main-content\">Vai al contenuto principale</a><div class=\"mis-testata\"><div class=\"container mis-testata-riga\"><a class=\"mis-marchio\" href=\"/\"><img src=\"/img/loghi/mise-triangolo-128.png\" alt=\"\" width=\"58\" height=\"48\"><span><strong>Misericordia di Ariccia</strong><small>Confraternita di Misericordia di Ariccia ODV</small></span></a><nav aria-label=\"Menu principale\"><ul><li><a href=\"/giochi/\">Giochi</a></li><li><a href=\"/bambini-e-scuole/\">Bambini e scuole</a></li><li><a href=\"/primo-soccorso/\">Primo soccorso</a></li><li><a href=\"/kit/\">Kit per le emergenze</a></li><li><a href=\"/contatti/\">Contatti</a></li></ul></nav></div></div>";

  var FOOTER_HTML = "<footer class=\"mis-piede\"><div class=\"container\"><div class=\"mis-piede-griglia\"><div><h2>Misericordia di Ariccia</h2><p>Confraternita di Misericordia di Ariccia ODV<br>Viale Antonietta Chigi, 46 — 00072 Ariccia (RM)</p><p>Corsi, scuole e informazioni: <a href=\"tel:+390693333717\">06 933 3717</a> e <a href=\"tel:+393288105399\">328 8105399</a><br><a href=\"mailto:sede@misericordia-ariccia.it\">sede@misericordia-ariccia.it</a></p></div><div><h2>Per le scuole e le famiglie</h2><ul><li><a href=\"/giochi/\">Tutti i giochi</a></li><li><a href=\"/bambini-e-scuole/\">Bambini e scuole</a></li><li><a href=\"/lim/\">Usare i giochi sulla LIM</a></li><li><a href=\"/diventa-volontario/\">Diventa volontario</a></li><li><a href=\"/numeri-utili/\">Numeri utili</a></li></ul></div><div><h2>Il sito</h2><ul><li><a href=\"/privacy/\">Privacy e cookie</a></li><li><a href=\"/accessibilita/\">Accessibilità</a></li><li><a href=\"/mappa-del-sito/\">Mappa del sito</a></li><li><a href=\"/crediti-fotografici/\">Crediti fotografici</a></li></ul></div></div><p class=\"mis-piede-note\">C.F. 90031910582. Gioco adattato dai materiali della <a href=\"https://www.protezionecivilegenzano.it/giochi/\">Protezione Civile di Genzano di Roma</a>, distribuiti con licenza <a href=\"https://creativecommons.org/licenses/by-nc-sa/4.0/deed.it\" rel=\"license noopener\">CC BY-NC-SA 4.0</a>. <a href=\"https://www.protezionecivilegenzano.it/attribuzioni-pittogrammi/\">Attribuzioni dei pittogrammi</a>.</p></div></footer><button class=\"back-to-top\" id=\"backToTop\" aria-label=\"Torna in cima alla pagina\" title=\"Torna su\"><i class=\"bi bi-arrow-up\" aria-hidden=\"true\"></i></button>";

  /* ----------------------------------------------------------------
     SOS 112 + Strumenti di accessibilità per le pagine statiche.
     Sulle pagine Hugo questi componenti arrivano da baseof.html
     (partial sos-112.html + accessibility-toolbar.html + a11y-toolbar.js).
     Le pagine statiche (giochi, quizpc, formazionepc, schede stampabili,
     abili-a-proteggere, ...) non passano da Hugo: senza questo blocco
     restavano prive del pulsante SOS 112 e della toolbar a11y, a differenza
     del resto del sito. Aggiunto dopo l'audit del 2026-05-22.
     MARKUP DA TENERE ALLINEATO con i partial Hugo citati sopra.
     ---------------------------------------------------------------- */
  var SOS_HTML =
    '<button type="button" id="sos-button" class="sos-button" aria-haspopup="dialog">' +
      '<span class="sos-icon">SOS</span>' +
      '<span class="sos-label">112</span><span class="visually-hidden"> — chiama il numero unico di emergenza (con conferma)</span>' +
    '</button>' +
    '<div id="sos-modal" class="sos-modal" role="dialog" aria-modal="true" aria-labelledby="sos-modal-title" aria-describedby="sos-modal-desc" hidden>' +
      '<div class="sos-modal-backdrop" data-sos-close="true" aria-hidden="true"></div>' +
      '<div class="sos-modal-dialog" role="document">' +
        '<div class="sos-modal-header">' +
          '<h2 id="sos-modal-title" class="sos-modal-title"><i class="bi bi-telephone-fill" aria-hidden="true"></i> Stai per chiamare il <strong>112</strong></h2>' +
        '</div>' +
        '<div class="sos-modal-body">' +
          '<p id="sos-modal-desc" class="sos-modal-desc">Il <strong>112</strong> è il <strong>Numero Unico di Emergenza</strong>: chiamalo <strong>solo se c\'è una vera emergenza</strong> (incidente, incendio, ferito grave, evento naturale in corso).</p>' +
          '<p class="sos-modal-info">Se confermi, parte la chiamata. Una volta connesso, parla con calma: di\' <strong>cosa è successo</strong> e <strong>dove sei</strong>. Non riagganciare prima dell\'operatore.</p>' +
          '<div class="sos-modal-warning"><i class="bi bi-exclamation-triangle-fill" aria-hidden="true"></i> Le chiamate al 112 per scherzo o per motivi non urgenti sono <strong>punite per legge</strong> (art. 658 Codice penale).</div>' +
          '<p class="sos-modal-alt"><i class="bi bi-question-circle-fill" aria-hidden="true"></i> <strong>Non sei sicuro che sia un\'emergenza?</strong> Apri «<strong>A chi rivolgersi</strong>»: ti dice quale numero chiamare.</p>' +
        '</div>' +
        '<div class="sos-modal-footer">' +
          '<button type="button" id="sos-modal-cancel" class="btn btn-outline-secondary btn-lg sos-modal-btn-cancel" data-sos-close="true"><i class="bi bi-x-lg me-1" aria-hidden="true"></i> Annulla</button>' +
          '<a href="' + SITE_URL + '/strumenti/a-chi-rivolgersi/" id="sos-modal-guide" class="btn btn-outline-primary btn-lg sos-modal-btn-guide"><i class="bi bi-question-circle-fill me-1" aria-hidden="true"></i> Cosa devo fare?</a>' +
          '<a href="tel:112" id="sos-modal-call" class="btn btn-danger btn-lg sos-modal-btn-call"><i class="bi bi-telephone-fill me-1" aria-hidden="true"></i> Sì, chiama il 112</a>' +
        '</div>' +
      '</div>' +
    '</div>';

  var A11Y_HTML =
    '<button type="button" id="a11yToolbarOpen" class="a11y-fab" aria-label="Apri strumenti di accessibilità" aria-haspopup="dialog" title="Strumenti di accessibilità">' +
      '<i class="bi bi-universal-access" aria-hidden="true"></i><span class="visually-hidden">Strumenti di accessibilità</span>' +
    '</button>' +
    '<div class="a11y-backdrop" id="a11yBackdrop" hidden></div>' +
    '<div class="a11y-dialog" id="a11yDialog" role="dialog" aria-modal="true" aria-labelledby="a11yDialogTitle" hidden>' +
      '<header class="a11y-dialog-header">' +
        '<h2 id="a11yDialogTitle" class="a11y-dialog-title"><i class="bi bi-universal-access me-2" aria-hidden="true"></i> Strumenti di accessibilità</h2>' +
        '<button type="button" id="a11yDialogClose" class="a11y-close" aria-label="Chiudi strumenti di accessibilità"><i class="bi bi-x-lg" aria-hidden="true"></i></button>' +
      '</header>' +
      '<div class="a11y-dialog-body">' +
        '<p class="a11y-intro">Personalizza la lettura del sito. Le tue scelte vengono ricordate sul tuo dispositivo.</p>' +
        '<p class="a11y-aiuto"><i class="bi bi-chat-dots-fill me-2" aria-hidden="true"></i>Non sai che cosa fare? Apri «<a href="' + SITE_URL + '/strumenti/a-chi-rivolgersi/">A chi rivolgersi</a>»: ti dice quale numero chiamare.</p>' +
        '<fieldset class="a11y-section">' +
          '<legend class="a11y-section-title"><i class="bi bi-fonts me-2" aria-hidden="true"></i>Testo</legend>' +
          '<div class="a11y-control"><span class="a11y-control-label" id="a11yLblTextSize">Dimensione del testo</span>' +
            '<div class="a11y-segments" role="radiogroup" aria-labelledby="a11yLblTextSize">' +
              '<button type="button" class="a11y-seg" data-pref="textSize" data-value="0" aria-pressed="true">100%</button>' +
              '<button type="button" class="a11y-seg" data-pref="textSize" data-value="1" aria-pressed="false">110%</button>' +
              '<button type="button" class="a11y-seg" data-pref="textSize" data-value="2" aria-pressed="false">125%</button>' +
              '<button type="button" class="a11y-seg" data-pref="textSize" data-value="3" aria-pressed="false">150%</button>' +
            '</div></div>' +
          '<div class="a11y-control"><span class="a11y-control-label" id="a11yLblTextAlign">Allineamento del testo</span>' +
            '<div class="a11y-segments" role="radiogroup" aria-labelledby="a11yLblTextAlign">' +
              '<button type="button" class="a11y-seg" data-pref="textAlign" data-value="default" aria-pressed="true">Predefinito</button>' +
              '<button type="button" class="a11y-seg" data-pref="textAlign" data-value="left" aria-pressed="false">A sinistra</button>' +
              '<button type="button" class="a11y-seg" data-pref="textAlign" data-value="justify" aria-pressed="false">Giustificato</button>' +
            '</div></div>' +
          '<div class="a11y-control"><span class="a11y-control-label" id="a11yLblFontFamily">Tipo carattere</span>' +
            '<div class="a11y-segments a11y-segments-stack" role="radiogroup" aria-labelledby="a11yLblFontFamily">' +
              '<button type="button" class="a11y-seg" data-pref="fontFamily" data-value="default" aria-pressed="true">Predefinito</button>' +
              '<button type="button" class="a11y-seg" data-pref="fontFamily" data-value="readable" aria-pressed="false">Alta leggibilità</button>' +
              '<button type="button" class="a11y-seg" data-pref="fontFamily" data-value="dyslexic" aria-pressed="false">Per dislessia (OpenDyslexic)</button>' +
            '</div></div>' +
          '<button type="button" class="a11y-toggle" data-pref="spacing" aria-pressed="false"><i class="bi bi-distribute-vertical me-2" aria-hidden="true"></i><span class="a11y-toggle-text">Spaziatura ampia (righe e lettere)</span><span class="a11y-toggle-state" aria-hidden="true">Off</span></button>' +
          '<button type="button" class="a11y-toggle" data-pref="readingMode" aria-pressed="false"><i class="bi bi-book me-2" aria-hidden="true"></i><span class="a11y-toggle-text">Modalità lettura (sfondo crema + spaziatura)</span><span class="a11y-toggle-state" aria-hidden="true">Off</span></button>' +
        '</fieldset>' +
        '<fieldset class="a11y-section">' +
          '<legend class="a11y-section-title"><i class="bi bi-volume-up-fill me-2" aria-hidden="true"></i>Lettura ad alta voce</legend>' +
          '<div class="a11y-control"><span class="a11y-control-label" id="a11yLblTtsRate">Velocità di lettura</span>' +
            '<div class="a11y-segments" role="radiogroup" aria-labelledby="a11yLblTtsRate">' +
              '<button type="button" class="a11y-seg" data-pref="ttsRate" data-value="0.75" aria-pressed="false">Lenta</button>' +
              '<button type="button" class="a11y-seg" data-pref="ttsRate" data-value="0.95" aria-pressed="true">Normale</button>' +
              '<button type="button" class="a11y-seg" data-pref="ttsRate" data-value="1.15" aria-pressed="false">Veloce</button>' +
            '</div></div>' +
        '</fieldset>' +
        '<fieldset class="a11y-section">' +
          '<legend class="a11y-section-title"><i class="bi bi-eye-fill me-2" aria-hidden="true"></i>Visivo</legend>' +
          '<div class="a11y-control"><span class="a11y-control-label" id="a11yLblContrast">Contrasto</span>' +
            '<div class="a11y-segments a11y-segments-stack" role="radiogroup" aria-labelledby="a11yLblContrast">' +
              '<button type="button" class="a11y-seg" data-pref="contrast" data-value="default" aria-pressed="true">Predefinito</button>' +
              '<button type="button" class="a11y-seg" data-pref="contrast" data-value="high" aria-pressed="false">Alto (nero su bianco)</button>' +
              '<button type="button" class="a11y-seg" data-pref="contrast" data-value="invert" aria-pressed="false">Invertito (bianco su nero)</button>' +
              '<button type="button" class="a11y-seg" data-pref="contrast" data-value="yellow-black" aria-pressed="false">Giallo su nero</button>' +
              '<button type="button" class="a11y-seg" data-pref="contrast" data-value="blue-cream" aria-pressed="false">Blu su crema</button>' +
            '</div></div>' +
          '<button type="button" class="a11y-toggle" data-pref="grayscale" aria-pressed="false"><i class="bi bi-circle-half me-2" aria-hidden="true"></i><span class="a11y-toggle-text">Scala di grigi</span><span class="a11y-toggle-state" aria-hidden="true">Off</span></button>' +
          '<button type="button" class="a11y-toggle" data-pref="hideImages" aria-pressed="false"><i class="bi bi-image me-2" aria-hidden="true"></i><span class="a11y-toggle-text">Nascondi immagini decorative</span><span class="a11y-toggle-state" aria-hidden="true">Off</span></button>' +
          '<button type="button" class="a11y-toggle" data-pref="pauseAnimations" aria-pressed="false"><i class="bi bi-pause-circle me-2" aria-hidden="true"></i><span class="a11y-toggle-text">Pausa animazioni</span><span class="a11y-toggle-state" aria-hidden="true">Off</span></button>' +
        '</fieldset>' +
        '<fieldset class="a11y-section">' +
          '<legend class="a11y-section-title"><i class="bi bi-compass me-2" aria-hidden="true"></i>Orientamento</legend>' +
          '<button type="button" class="a11y-toggle" data-pref="highlightLinks" aria-pressed="false"><i class="bi bi-link-45deg me-2" aria-hidden="true"></i><span class="a11y-toggle-text">Evidenzia tutti i link</span><span class="a11y-toggle-state" aria-hidden="true">Off</span></button>' +
          '<button type="button" class="a11y-toggle" data-pref="bigCursor" aria-pressed="false"><i class="bi bi-cursor-fill me-2" aria-hidden="true"></i><span class="a11y-toggle-text">Cursore grande</span><span class="a11y-toggle-state" aria-hidden="true">Off</span></button>' +
          '<a class="a11y-link-page" href="' + SITE_URL + '/accessibilita/"><i class="bi bi-info-circle me-2" aria-hidden="true"></i> Vai alla pagina Accessibilità del sito <i class="bi bi-arrow-right ms-auto" aria-hidden="true"></i></a>' +
        '</fieldset>' +
        '<fieldset class="a11y-section">' +
          '<legend class="a11y-section-title"><i class="bi bi-square me-2" aria-hidden="true"></i>Pulsanti flottanti</legend>' +
          '<button type="button" class="a11y-toggle" data-pref="hideSosFab" aria-pressed="false"><i class="bi bi-telephone me-2" aria-hidden="true"></i><span class="a11y-toggle-text">Nascondi pulsante SOS 112</span><span class="a11y-toggle-state" aria-hidden="true">Off</span></button>' +
        '</fieldset>' +
        '<div class="a11y-status" role="status" aria-live="polite" id="a11yStatus"></div>' +
      '</div>' +
      '<footer class="a11y-dialog-footer">' +
        '<button type="button" id="a11yReset" class="a11y-btn a11y-btn-secondary"><i class="bi bi-arrow-counterclockwise me-1" aria-hidden="true"></i> Reimposta tutto</button>' +
        '<button type="button" id="a11yDialogCloseFooter" class="a11y-btn a11y-btn-primary"><i class="bi bi-check-lg me-1" aria-hidden="true"></i> Chiudi</button>' +
      '</footer>' +
    '</div>';

  function wireSos() {
    var btn = document.getElementById('sos-button');
    var modal = document.getElementById('sos-modal');
    var cancelBtn = document.getElementById('sos-modal-cancel');
    var callBtn = document.getElementById('sos-modal-call');
    if (!btn || !modal) return;
    var lastFocused = null;
    var focusableSel = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
    function openModal() {
      lastFocused = document.activeElement;
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      setTimeout(function () { if (cancelBtn) cancelBtn.focus(); }, 30);
      document.addEventListener('keydown', onKeyDown);
    }
    function closeModal() {
      modal.hidden = true;
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
      if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
    }
    function onKeyDown(e) {
      if (e.key === 'Escape') { e.preventDefault(); closeModal(); return; }
      if (e.key === 'Tab') {
        var focusables = modal.querySelectorAll(focusableSel);
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    }
    btn.addEventListener('click', openModal);
    modal.querySelectorAll('[data-sos-close="true"]').forEach(function (el) {
      el.addEventListener('click', function (e) {
        if (el.classList.contains('sos-modal-backdrop') && e.target !== el) return;
        closeModal();
      });
    });
    if (callBtn) callBtn.addEventListener('click', function () { setTimeout(closeModal, 800); });
  }

  // BottomNav (Bootstrap Italia) — speculare a partials/bottom-nav.html
  // (vincolo di coerenza chrome Hugo <-> statico, rule 04b). Barra azioni
  // rapide fissa in basso, visibile solo <992px via CSS (custom.css
  // sezione BOTTOM NAV v1.0). body.has-bottomnav rialza i FAB sopra la barra.
  var BOTTOMNAV_HTML = "<nav class=\"bottom-nav d-print-none\" aria-label=\"Navigazione rapida\"><ul><li><a href=\"/primo-soccorso/\"><i class=\"it-ico bi bi-heart-pulse\" aria-hidden=\"true\"></i><span class=\"bottom-nav-label\">Soccorso</span></a></li><li><a href=\"/giochi/\"><i class=\"it-ico bi bi-controller\" aria-hidden=\"true\"></i><span class=\"bottom-nav-label\">Giochi</span></a></li><li><a href=\"/numeri-utili/\"><i class=\"it-ico bi bi-telephone\" aria-hidden=\"true\"></i><span class=\"bottom-nav-label\">Numeri</span></a></li><li><a href=\"/contatti/\"><i class=\"it-ico bi bi-geo-alt\" aria-hidden=\"true\"></i><span class=\"bottom-nav-label\">Contatti</span></a></li></ul></nav>";

  function injectBottomNav() {
    // Idempotente: se la pagina ha gia' la barra, non duplico.
    if (document.querySelector('.bottom-nav')) return;
    var wrap = document.createElement('div');
    wrap.innerHTML = BOTTOMNAV_HTML;
    while (wrap.firstChild) document.body.appendChild(wrap.firstChild);
    document.body.classList.add('has-bottomnav');
  }

  function injectA11yAndSos() {
    // Idempotente: se la pagina ha già SOS o toolbar (es. include propri), non duplico.
    if (document.getElementById('sos-button') || document.getElementById('a11yToolbarOpen')) return;

    var sosWrap = document.createElement('div');
    sosWrap.innerHTML = SOS_HTML;
    while (sosWrap.firstChild) document.body.appendChild(sosWrap.firstChild);
    wireSos();

    var a11yWrap = document.createElement('div');
    a11yWrap.innerHTML = A11Y_HTML;
    while (a11yWrap.firstChild) document.body.appendChild(a11yWrap.firstChild);

    // CSS della toolbar (file dedicato, non in custom.css).
    if (!document.querySelector('link[data-a11y-toolbar]')) {
      var link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = SITE_URL + '/giochi/comune/css/a11y-toolbar.css';
      link.setAttribute('data-a11y-toolbar', '1');
      document.head.appendChild(link);
    }
    // JS della toolbar: applica le preferenze salvate su <html> e fa il
    // wireup del dialog appena iniettato. Gestisce da sé il caso DOM già
    // pronto (else { onReady() }), quindi va bene caricarlo dopo il markup.
    if (!document.querySelector('script[data-a11y-toolbar]')) {
      var sc = document.createElement('script');
      sc.src = SITE_URL + '/giochi/comune/js/a11y-toolbar.js';
      sc.setAttribute('data-a11y-toolbar', '1');
      document.body.appendChild(sc);
    }
  }

  function injectCopyAttribution() {
    // Attribuzione automatica al copia (tutela proprietà intellettuale,
    // agosto 2026): stesso script delle pagine Hugo (copy-attribution.js,
    // caricato da baseof.html). Su copia >120 caratteri appende la fonte
    // con URL e licenza CC BY-NC-SA 4.0; non tocca input/textarea/pre/code né
    // i pulsanti "Copia link" (Clipboard API). Idempotente.
    if (document.querySelector('script[data-copy-attribution]')) return;
    var sc = document.createElement('script');
    sc.src = SITE_URL + '/giochi/comune/js/copy-attribution.js';
    sc.setAttribute('data-copy-attribution', '1');
    document.body.appendChild(sc);
  }

  function injectChrome() {
    var main = document.querySelector('main') || document.getElementById('main-content');
    if (!main) return;

    // Header
    // <header> = landmark banner unico (speculare a baseof.html)
    var headerDiv = document.createElement('header');
    headerDiv.id = 'site-header';
    headerDiv.className = 'site-header';
    headerDiv.innerHTML = HEADER_HTML;
    main.parentNode.insertBefore(headerDiv, main);

    // Footer
    var footerDiv = document.createElement('div');
    footerDiv.id = 'site-footer';
    footerDiv.innerHTML = FOOTER_HTML;
    main.parentNode.insertBefore(footerDiv, main.nextSibling);

    // Data/ora live
    var giorni = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
    var mesi = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
    var el = document.getElementById('live-datetime');
    if (el) {
      function aggiorna() {
        var now = new Date();
        el.textContent = giorni[now.getDay()] + ' ' + now.getDate() + ' ' + mesi[now.getMonth()] + ' ' + now.getFullYear() + ' — ' + String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
      }
      aggiorna();
      setInterval(aggiorna, 30000);
    }

    // Ultimo aggiornamento sito (timestamp build Hugo) — caricato da /build-info.js
    var buildEl = document.getElementById('site-build-time');
    if (buildEl) {
      function renderBuild() {
        var raw = window.SITE_BUILD_TIME;
        if (!raw) return;
        var d = new Date(raw);
        if (isNaN(d.getTime())) return;
        // Fuso Europe/Rome esplicito, come nella utility-bar delle pagine Hugo
        // (01/10/2026): l'ora è quella italiana anche per chi legge da fuori.
        var testo = '';
        try {
          var parti = {};
          new Intl.DateTimeFormat('it-IT', { timeZone: 'Europe/Rome', day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false })
            .formatToParts(d).forEach(function (x) { parti[x.type] = x.value; });
          if (parti.day && parti.month && parti.year && parti.hour && parti.minute) {
            testo = parti.day + ' ' + parti.month + ' ' + parti.year + ' alle ' + parti.hour + ':' + parti.minute;
          }
        } catch (e) { testo = ''; }
        if (!testo) {
          testo = d.getDate() + ' ' + mesi[d.getMonth()] + ' ' + d.getFullYear() +
                  ' alle ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
        }
        var label = 'Sito aggiornato il ' + testo + ' (ora italiana)';
        buildEl.innerHTML = '<time datetime="' + raw + '">' + label + '</time>';
      }
      if (window.SITE_BUILD_TIME) {
        renderBuild();
      } else {
        var bi = document.createElement('script');
        bi.src = SITE_URL + '/build-info.js';
        bi.onload = renderBuild;
        bi.onerror = function () { buildEl.textContent = ''; };
        document.head.appendChild(bi);
      }
    }

    // Back to top
    var btn = document.getElementById('backToTop');
    if (btn) {
      window.addEventListener('scroll', function () {
        btn.classList.toggle('visible', window.scrollY > 300);
      });
      btn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // Bottone "Torna al menu" — abbandono rapido nei giochi/quiz/app interattive.
    // Si attiva SOLO se la pagina ha marker tipici di un'app interattiva
    // (schermate intro/game/end). Esclude pagine hub e statiche.
    aggiungiPulsanteEsciGioco();
    caricaSuoniGioco();

    // Riquadro «Pronto per la LIM» nei giochi, nei quiz e in Abili a proteggere (01/11/2026).
    aggiungiProntoLim();

    // SOS 112 + toolbar accessibilità anche sulle pagine statiche (audit 2026-05-22).
    injectA11yAndSos();
    // BottomNav mobile anche sulle pagine statiche (adozione catalogo BI, luglio 2026).
    injectBottomNav();
    // Attribuzione automatica al copia anche sulle pagine statiche (agosto 2026).
    injectCopyAttribution();
  }

  function aggiungiPulsanteEsciGioco() {
    if (document.getElementById('gioco-esci-btn')) return;

    var marker = document.querySelector(
      '#intro, #intro-screen, #game, #game-screen, #end, #end-screen, ' +
      '#select-screen, #game-card, #scenario-box, .gioco-fine, ' +
      '#start-screen, #quiz-screen, #results-screen, .gsp, ' +
      '.scena-corrente, [data-gioco], .game-container'
    );
    if (!marker) return;

    var crumbLinks = document.querySelectorAll(
      '.breadcrumb a, nav[aria-label="Percorso"] a'
    );
    var menuHref = '../index.html';
    if (crumbLinks.length > 0) {
      menuHref = crumbLinks[crumbLinks.length - 1].getAttribute('href') || menuHref;
    }

    var esci = document.createElement('a');
    esci.id = 'gioco-esci-btn';
    esci.href = menuHref;
    esci.setAttribute('aria-label', 'Esci dal gioco e torna al menu');
    esci.innerHTML = '<i class="bi bi-x-lg" aria-hidden="true"></i> <span class="gioco-esci-label">Torna al menu</span>';
    if (!document.getElementById('gioco-esci-btn-styles')) {
      var stile = document.createElement('style');
      stile.id = 'gioco-esci-btn-styles';
      // Barra del gioco (23/11/2026): striscia blu del Gruppo che resta in cima allo
      // schermo mentre si gioca, con il nome del gioco e i comandi. Occupa uno spazio
      // suo: prima i comandi galleggiavano in alto a destra e coprivano parti del gioco
      // (pulsanti del Cruciverba, contatore del Labirinto, «ricomincia» del Memory).
      stile.textContent = ''
        + '#gioco-barra { position: -webkit-sticky; position: sticky; top: 0; z-index: 1020; background: #003F85;'
        + '  color: #ffffff; box-shadow: 0 3px 10px rgba(0,0,0,0.25); border-bottom: 3px solid #FCEB0C; }'
        + '#gioco-barra .gioco-barra-interno { max-width: 1320px; margin: 0 auto; padding: 0.45rem 1rem; display: flex;'
        + '  align-items: center; justify-content: space-between; }'
        + '#gioco-barra .gioco-barra-titolo { font-weight: 700; font-size: 1.05rem; margin: 0 0.75rem 0 0; min-width: 0;'
        + '  overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: #ffffff; }'
        + '#gioco-barra .gioco-barra-titolo i { color: #FCEB0C; margin-right: 0.5rem; }'
        + '#gioco-barra .gioco-barra-sinistra { display: flex; align-items: center; min-width: 0; }'
        + '#gioco-barra .gioco-barra-lim { display: inline-flex; align-items: center; flex-shrink: 0; min-height: 44px;'
        + '  padding: 0 0.8rem; margin-right: 0.5rem; border-radius: 24px; background: #15803d; color: #ffffff;'
        + '  font-size: 0.85rem; font-weight: 700; text-decoration: none; white-space: nowrap; }'
        + '#gioco-barra .gioco-barra-lim i { margin-right: 0.4rem; }'
        + '#gioco-barra .gioco-barra-lim:hover, #gioco-barra .gioco-barra-lim:focus { background: #116b32; color: #ffffff;'
        + '  outline: 3px solid #FCEB0C; outline-offset: 2px; }'
        + '@media (max-width: 767.98px) { #gioco-barra .gioco-barra-lim { display: none; } }'
        + '#gioco-comandi { display: flex; flex-wrap: nowrap; justify-content: flex-end; flex-shrink: 0; }'
        + '#gioco-comandi > * { margin-left: 0.5rem; min-height: 44px; }'
        + '#gioco-comandi > a, #gioco-comandi > button { display: inline-flex; align-items: center; padding: 0.45rem 0.95rem;'
        + '  border-radius: 24px; font-weight: 600; font-size: 0.95rem; font-family: inherit; cursor: pointer; line-height: 1.2;'
        + '  text-decoration: none; border: 2px solid #ffffff; background: transparent; color: #ffffff; box-shadow: none; }'
        + '#gioco-comandi > a { background: #ffffff; color: #003F85; }'
        + '#gioco-comandi i { margin-right: 0.45rem; }'
        + '#gioco-comandi > a:hover, #gioco-comandi > a:focus { background: #e7f0fa; color: #003F85; }'
        + '#gioco-comandi > button:hover, #gioco-comandi > button:focus { background: rgba(255,255,255,0.15); }'
        + '#gioco-comandi > *:focus { outline: 3px solid #FCEB0C; outline-offset: 2px; }'
        + '#gioco-comandi .gioco-esci-label { white-space: nowrap; }'
        + '@media (max-width: 767.98px) {'
        + '  #gioco-comandi .gioco-esci-label { display: none; }'
        + '  #gioco-comandi > a, #gioco-comandi > button { padding: 0.45rem 0.7rem; min-width: 44px; justify-content: center; }'
        + '  #gioco-comandi i { margin-right: 0; }'
        + '}'
        + '@media print { #gioco-barra { display: none !important; } }';
      document.head.appendChild(stile);
    }
    var comandi = document.createElement('div');
    comandi.id = 'gioco-comandi';
    // Un gioco con il suo «Schermo intero» (Genzano si prepara: porta a tutto schermo
    // solo la mappa) non ne riceve un secondo nella barra.
    var schermo = document.querySelector('#gsp-schermo, [data-schermo-intero-proprio]') ? null : pulsanteSchermoIntero();
    if (schermo) comandi.appendChild(schermo);
    comandi.appendChild(esci);

    var titoloGioco = '';
    var h1 = document.querySelector('main h1') || document.querySelector('h1');
    if (h1) titoloGioco = (h1.textContent || '').replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '');
    if (!titoloGioco) titoloGioco = (document.title || '').split(/\s[—|-]\s/)[0];
    var barra = document.createElement('div');
    barra.id = 'gioco-barra';
    barra.setAttribute('role', 'region');
    barra.setAttribute('aria-label', 'Comandi del gioco');
    var interno = document.createElement('div');
    interno.className = 'gioco-barra-interno';
    var titolo = document.createElement('p');
    titolo.className = 'gioco-barra-titolo';
    var icona = document.createElement('i');
    icona.className = 'bi bi-controller';
    icona.setAttribute('aria-hidden', 'true');
    titolo.appendChild(icona);
    titolo.appendChild(document.createTextNode(titoloGioco));
    // Etichetta «Pronto per la LIM» sempre in vista durante la partita (23/11/2026):
    // stessa promessa del riquadro nella pagina, verificata da scripts/check-lim.py.
    var sinistra = document.createElement('div');
    sinistra.className = 'gioco-barra-sinistra';
    sinistra.appendChild(titolo);
    var lim = document.createElement('a');
    lim.className = 'gioco-barra-lim';
    lim.href = SITE_URL + '/lim/';
    lim.innerHTML = '<i class="bi bi-easel" aria-hidden="true"></i>Pronto per la LIM';
    lim.title = 'Come usare i giochi sulla lavagna interattiva';
    sinistra.appendChild(lim);
    interno.appendChild(sinistra);
    interno.appendChild(comandi);
    barra.appendChild(interno);
    var main = document.querySelector('main') || document.getElementById('main-content');
    if (main && main.parentNode) main.parentNode.insertBefore(barra, main);
    else document.body.insertBefore(barra, document.body.firstChild);
    if (document.body.classList) document.body.classList.add('con-barra-gioco');
    // Ciò che il gioco porta in vista (scrollIntoView, ancore) non finisce sotto la barra.
    var spazioBarra = function () { document.documentElement.style.scrollPaddingTop = (barra.offsetHeight + 12) + 'px'; };
    spazioBarra();
    window.addEventListener('resize', spazioBarra);
    avviaScorrimentoAlGioco(barra);
  }

  // Allo «Inizia» il gioco scorre fin sotto la barra (23/11/2026): sulla LIM a 1366x768
  // intestazione, titolo e riquadri occupavano mezza altezza e la domanda restava in basso
  // o fuori schermo. Scatta quando un tocco dentro la schermata iniziale la fa sparire.
  // Scorrimento istantaneo: nessuna animazione (movimento ridotto e «Pausa animazioni»).
  function avviaScorrimentoAlGioco(barra) {
    // Schermate da cui si parte (intro, scelta, avvio) e schermate a passi (.screen):
    // quando una sparisce dopo un tocco, si porta in vista quella che compare.
    var INIZIALI = '#intro, #intro-screen, #start-screen, #select-screen, .screen, .gioco-intro, .schermata-iniziale';
    var GIOCO = '#game, #game-screen, #quiz-screen, #story-screen, #game-card, #scenario-box, .game-container, .scena-corrente, [data-gioco]';
    var visibile = function (el) { return !!(el && (el.offsetWidth || el.offsetHeight || el.getClientRects().length)); };
    document.addEventListener('click', function (ev) {
      var t = ev.target;
      var iniziale = t && t.closest ? t.closest(INIZIALI) : null;
      if (!iniziale) return;
      setTimeout(function () {
        if (visibile(iniziale)) return;
        // Prima la schermata che ha preso il posto di quella iniziale (fratello visibile),
        // poi i contenitori di gioco noti.
        var fratelli = iniziale.parentNode ? iniziale.parentNode.children : [];
        var candidati = [];
        for (var f = 0; f < fratelli.length; f++) {
          if (fratelli[f] !== iniziale && visibile(fratelli[f]) && !/^(SCRIPT|STYLE|NAV|H1)$/.test(fratelli[f].tagName)
            && !(fratelli[f].className && /lim-pronto|inf-home|coach/.test(String(fratelli[f].className)))) {
            candidati.push(fratelli[f]);
            break;
          }
        }
        var noti = document.querySelectorAll(GIOCO);
        for (var n = 0; n < noti.length; n++) candidati.push(noti[n]);
        for (var i = 0; i < candidati.length; i++) {
          if (!visibile(candidati[i])) continue;
          var y = candidati[i].getBoundingClientRect().top + (window.pageYOffset || 0) - barra.offsetHeight - 12;
          window.scrollTo(0, Math.max(0, y));
          return;
        }
      }, 120);
    });
  }

  // Suoni dei giochi (23/11/2026): nei giochi di /giochi/ carica
  // /giochi/assets/js/suoni-gioco.js, che aggiunge il pulsante «Suoni» ai comandi del
  // gioco, la musica di fine partita e, nei giochi muti, un suono per la risposta giusta
  // e per quella sbagliata. Il motore audio (audio-sintetico.js) si carica solo se il
  // gioco non lo ha già: in quel caso il gioco ha suoni propri e non si raddoppiano.
  function caricaSuoniGioco() {
    if (!document.getElementById('gioco-comandi')) return;
    var percorso = window.location.pathname;
    var base = percorso.indexOf('/sito-pc-genzano/') === 0 ? '/sito-pc-genzano' : '';
    if (percorso.replace(/^\/sito-pc-genzano/, '').indexOf('/giochi/') !== 0) return;
    var suoniPropri = !!window.AudioSintetico;
    var carica = function (src, poi) {
      var sc = document.createElement('script');
      sc.src = base + src;
      sc.onload = poi;
      document.body.appendChild(sc);
    };
    var avvia = function () { if (window.SuoniGioco) window.SuoniGioco.avvia(suoniPropri); };
    var conSuoni = function () { carica('/giochi/assets/js/suoni-gioco.js', avvia); };
    if (suoniPropri) conSuoni(); else carica('/giochi/assets/js/audio-sintetico.js', conSuoni);
  }

  // Riquadro «Pronto per la LIM» (regola lim-scuole.md delle regole del progetto, 01/11/2026): stesse
  // famiglie di data/lim.yaml (voce «statiche») con site-chrome.js, tutte controllate ogni
  // settimana da scripts/check-lim.py. Testo identico al partial lim-pronto.html e a
  // scripts/segno-lim-statiche.py: si cambiano insieme. Stile in custom.css. Sintassi ES5.
  function aggiungiProntoLim() {
    var famiglie = ['/giochi/', 'https://www.protezionecivilegenzano.it/quizpc/', 'https://www.protezionecivilegenzano.it/formazionepc/', 'https://www.protezionecivilegenzano.it/abili-a-proteggere/',
      'https://www.protezionecivilegenzano.it/formazione/schede-stampabili/', 'https://www.protezionecivilegenzano.it/formazione/storie-e-racconti/'];
    var percorso = window.location.pathname.replace(/^\/sito-pc-genzano/, '');
    var dentro = false;
    for (var i = 0; i < famiglie.length; i++) { if (percorso.indexOf(famiglie[i]) === 0) dentro = true; }
    if (!dentro || percorso.indexOf('/giochi/assets/') === 0 || document.querySelector('.lim-pronto, .scheda-lim')) return;
    var main = document.querySelector('main') || document.body;
    var box = document.createElement('aside');
    box.className = 'lim-pronto d-print-none';
    box.setAttribute('aria-label', 'Uso sulla lavagna interattiva');
    box.innerHTML = '<i class="bi bi-easel lim-pronto-icona" aria-hidden="true"></i>'
      + '<p class="mb-0"><strong>Pronto per la LIM.</strong> Si usa col dito sulla lavagna interattiva della classe, '
      + 'anche a schermo intero, e funziona sui browser delle lavagne meno recenti. '
      + '<a href="' + SITE_URL + '/lim/">Come usarlo in classe</a></p>';
    var hero = main.querySelector('.app-page-hero, .page-hero');
    if (hero) {
      var contenitore = document.createElement('div');
      contenitore.className = 'container mt-3';
      contenitore.appendChild(box);
      hero.parentNode.insertBefore(contenitore, hero.nextSibling);
      return;
    }
    var h1 = main.querySelector('h1');
    // Se il titolo sta nella fascia blu della copertina dei giochi (veste.css), il riquadro va dopo
    // la copertina, non dentro la fascia (contrasto e ordine di lettura).
    var copertina = h1 && h1.closest ? h1.closest('.vg-copertina') : null;
    if (copertina) { copertina.parentNode.insertBefore(box, copertina.nextSibling); box.style.marginTop = '0.75rem'; return; }
    if (h1) { h1.parentNode.insertBefore(box, h1.nextSibling); box.style.marginTop = '0.75rem'; return; }
    main.insertBefore(box, main.firstChild);
  }

  // Pulsante «Schermo intero» per i giochi (01/11/2026): sulla lavagna interattiva (LIM)
  // nasconde le barre del browser e lascia tutto lo spazio al gioco. Compare solo dove il
  // browser lo permette (non su iPhone); Esc o lo stesso pulsante per uscire. Sintassi ES5.
  function pulsanteSchermoIntero() {
    var doc = document.documentElement;
    var entra = doc.requestFullscreen || doc.webkitRequestFullscreen || doc.msRequestFullscreen;
    var esciFs = document.exitFullscreen || document.webkitExitFullscreen || document.msExitFullscreen;
    var abilitato = document.fullscreenEnabled || document.webkitFullscreenEnabled || document.msFullscreenEnabled;
    if (!entra || !esciFs || !abilitato) return null;
    var attivo = function () {
      return !!(document.fullscreenElement || document.webkitFullscreenElement || document.msFullscreenElement);
    };
    var b = document.createElement('button');
    b.type = 'button';
    b.id = 'gioco-schermo-btn';
    var aggiorna = function () {
      var on = attivo();
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.innerHTML = on
        ? '<i class="bi bi-fullscreen-exit" aria-hidden="true"></i><span class="gioco-esci-label">Esci da schermo intero</span>'
        : '<i class="bi bi-arrows-fullscreen" aria-hidden="true"></i><span class="gioco-esci-label">Schermo intero</span>';
      b.setAttribute('aria-label', on ? 'Esci da schermo intero' : 'Schermo intero');
    };
    b.addEventListener('click', function () {
      try {
        var r = attivo() ? esciFs.call(document) : entra.call(doc);
        if (r && r.catch) r.catch(function () {});
      } catch (e) {}
    });
    document.addEventListener('fullscreenchange', aggiorna);
    document.addEventListener('webkitfullscreenchange', aggiorna);
    aggiorna();
    return b;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectChrome);
  } else {
    injectChrome();
  }

})();
