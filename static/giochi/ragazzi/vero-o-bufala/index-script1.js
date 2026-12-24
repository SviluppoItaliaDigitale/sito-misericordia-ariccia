  (function(){
    var NOTIZIE = [
      { canale: 'Dipartimento della Protezione Civile', data: 'comunicato stampa — 12 marzo 2026',
        testo: 'Avviso di condizioni meteorologiche avverse emesso dal DPC: previste precipitazioni intense su Lazio, Abruzzo e Molise nelle prossime 24-36 ore. Il bollettino completo è disponibile su protezionecivile.gov.it.',
        ufficiale: true,
        spiega: 'Messaggio di esempio, scritto per il gioco: non è un comunicato reale. Mostra una fonte verificabile: il DPC pubblica avvisi di avverse condizioni meteo firmati e datati. Il testo rimanda al sito istituzionale ed è privo di toni allarmistici.' },
      { canale: 'Catena WhatsApp da un cugino',
        data: 'messaggio inoltrato 100+ volte',
        testo: '🚨🚨 URGENTE! Un mio amico geologo dice che DOMANI ALLE 22 ci sarà una forte scossa di terremoto nel Lazio. ATTENZIONE!! CONDIVIDETE SUBITO PER AVVISARE TUTTI!!! 🙏',
        ufficiale: false,
        spiega: 'Bufala classica. I terremoti non sono prevedibili con data e ora: nessuno scienziato serio lo afferma.',
        segnali: [
          'Urgenza emotiva (URGENTE!! 🚨🚨, maiuscolo, esclamativi multipli)',
          'Fonte anonima e non verificabile ("un mio amico geologo")',
          'Predizione impossibile (data e ora di un terremoto)',
          'Invito a condividere per "salvare" qualcuno',
          'Inoltrato 100+ volte (catena tipica WhatsApp)'
        ] },
      { canale: 'Regione Lazio — Centro Funzionale Regionale',
        data: 'Bollettino di criticità — 15 aprile 2026',
        testo: 'Per la giornata di domani 16 aprile è prevista allerta GIALLA per rischio idrogeologico sulla zona di allerta F (Bacini Costieri Sud). Consultare il bollettino su regione.lazio.it.',
        ufficiale: true,
        spiega: 'Messaggio di esempio, scritto per il gioco: non è un comunicato reale. Bollettino conforme al protocollo regionale: zona di allerta identificata con codice, livello colore, rimando al sito ufficiale.' },
      { canale: 'Pagina Facebook "Meteo Lazio estremo"',
        data: 'post di 2 ore fa',
        testo: 'ATTENZIONE! Super tempesta solare distruggerà le linee elettriche del Lazio tra 48 ore. Il governo sta nascondendo la notizia. Staccate tutti gli elettrodomestici ORA!',
        ufficiale: false,
        spiega: 'Bufala. I fenomeni solari di impatto tecnologico sono seguiti da INAF e ESA con comunicati pubblici: nessun "complotto" dello Stato.',
        segnali: [
          'Tono cospirativo ("il governo sta nascondendo")',
          'Urgenza ("ORA!", "tra 48 ore")',
          'Pagina con nome sensazionalista ("estremo")',
          'Invita ad azione drastica senza dati tecnici (classe NOAA, intensita)',
          'Nessuna fonte ufficiale citata (manca INAF, ESA, NOAA)'
        ] },
      { canale: 'INGV — Istituto Nazionale di Geofisica e Vulcanologia',
        data: 'comunicato tecnico — 3 giugno 2026',
        testo: 'Registrata alle 04:12 locali scossa di magnitudo ML 3.2 con epicentro nei Castelli Romani, profondità 8 km. Nessun danno segnalato. Dati su terremoti.ingv.it.',
        ufficiale: true,
        spiega: 'Messaggio di esempio, scritto per il gioco: non è un comunicato reale. Mostra come si presenta un comunicato tecnico INGV standard.',
        segnali: [
          'Mittente identificabile (INGV, ente pubblico)',
          'Parametri tecnici precisi (magnitudo ML 3.2, profondità 8 km, orario 04:12)',
          'Tono neutro, nessuna emozione',
          'Rimando al sito ufficiale per i dati (terremoti.ingv.it)',
          'Posteriore al fatto: i terremoti si comunicano dopo, non prima'
        ] },
      { canale: 'Tweet di un account non verificato',
        data: '@veritaNascoste — 1.400 retweet',
        testo: 'Gli animali dei Castelli stanno scappando dalle case: è il segnale che un GROSSO TERREMOTO è imminente. Le autorità tacciono. #SvegliatiItalia',
        ufficiale: false,
        spiega: 'Bufala ricorrente. Il "comportamento strano degli animali" non ha valore predittivo scientifico dei terremoti. Segnali di falso: hashtag complottisti, nessuna fonte, appello emotivo.' },
      { canale: 'Comune — sito istituzionale',
        data: 'ordinanza sindacale n. 42 — 18 maggio 2026',
        testo: 'Con ordinanza del Sindaco è sospesa la circolazione in via Roma dalle 06:00 del 25 maggio per consentire l\'allestimento della festa del paese. Il testo integrale è disponibile all\'albo pretorio online.',
        ufficiale: true,
        spiega: 'Messaggio di esempio, scritto per il gioco: non è un comunicato reale. Atto amministrativo formale: numero di ordinanza, riferimento all\'albo pretorio (la sezione legale del sito comunale), nessun proclama.' },
      { canale: 'Messaggio vocale condiviso',
        data: 'audio di 48 secondi inoltrato',
        testo: '"Raga, mia zia che lavora in ospedale dice che i reparti a Roma sono al collasso per una malattia sconosciuta, ma lo stanno nascondendo. Fate scorta di medicine e uscite il meno possibile."',
        ufficiale: false,
        spiega: 'Bufala tipica. Le autorità sanitarie (ASL, Ministero della Salute, ISS) pubblicano bollettini pubblici; nessuna emergenza sanitaria reale viene "nascosta" da parenti di operatori.' },
      { canale: 'Comunicato stampa Vigili del Fuoco',
        data: 'sala stampa regionale — 20 luglio 2026',
        testo: 'Incendio boschivo nelle campagne di Ariccia spento in 4 ore con il supporto di due Canadair. Nessun ferito, richiesta al personale AIB di restare in allerta per rischio innesco secondario.',
        ufficiale: true,
        spiega: 'Messaggio di esempio, scritto per il gioco: non è un comunicato reale. Comunicazione VVF standard: fatto, tempistica, risorse impiegate, raccomandazione operativa. Nessuna retorica.' },
      { canale: 'Storia Instagram con foto drammatica',
        data: 'reshare anonimo',
        testo: '💥 ADESSO IN PAESE!!! Palazzo crollato in centro, decine di feriti. Evacuate la zona! (la foto mostra un palazzo in rovina con colonne di fumo)',
        ufficiale: false,
        spiega: 'Bufala con foto decontestualizzata. Un controllo inverso della foto con Google Images rivela che ritrae un crollo avvenuto in un\'altra città anni fa.',
        segnali: [
          'Reshare anonimo (nessuna fonte autoriale)',
          'ADESSO + maiuscole + emoji di urgenza (💥)',
          'Foto drammatica e generica (cerca la foto online: è di un altro evento)',
          'Numeri vaghi ("decine di feriti")',
          'Niente conferma da TG locali, sito Comune, Sindaco'
        ] },
      { canale: 'ARPA Lazio — Agenzia regionale ambiente',
        data: 'bollettino qualità dell\'aria — 7 agosto 2026',
        testo: 'Superati oggi nei comuni della fascia costiera i valori soglia di ozono troposferico. Si raccomanda alle categorie fragili di limitare l\'attività fisica all\'aperto nelle ore più calde.',
        ufficiale: true,
        spiega: 'Messaggio di esempio, scritto per il gioco: non è un comunicato reale. ARPA pubblica quotidianamente bollettini ambientali: dato tecnico, raccomandazione proporzionata, nessun allarmismo.' },
      { canale: 'Email con mittente sospetto',
        data: 'protezione.civile.italia@gmail.com',
        testo: 'Gentile cittadino, compili il modulo allegato per ricevere il contributo di 600 € per le emergenze meteo. Il DPC ha stanziato fondi straordinari. Clicchi qui per scaricare.',
        ufficiale: false,
        spiega: 'Messaggio di esempio, scritto per il gioco: non è un comunicato reale. Phishing. Il DPC non eroga contributi diretti ai cittadini via email e non usa @gmail.com.',
        segnali: [
          'Mittente non istituzionale: un indirizzo @gmail.com, non quello di un ente (il Dipartimento scrive da @protezionecivile.it)',
          'Promessa di denaro per attirare il click',
          'Richiede di cliccare un link o scaricare un allegato',
          'Linguaggio formale ma generico ("Gentile cittadino")',
          'I contributi pubblici si chiedono con bandi pubblicati sui siti degli enti, non con un allegato via email'
        ] },
      { canale: 'Misericordia di Ariccia — sito ufficiale',
        data: 'comunicazione del 14 aprile 2026',
        testo: 'Domenica 19 aprile i volontari della Misericordia saranno alla festa del paese per l\'assistenza sanitaria. Il punto di assistenza è in piazza, dalle 16:00 alle 20:00. Info su misericordia-ariccia.it.',
        ufficiale: true,
        spiega: 'Messaggio di esempio, scritto per il gioco: non è un comunicato reale. Comunicazione ufficiale di un\'associazione: data precisa, luogo preciso, rimando al sito ufficiale, nessun appello emotivo.' },
      { canale: 'Gruppo Telegram anonimo "Allerta Lazio 24h"',
        data: 'messaggio di pochi minuti fa',
        testo: 'CONFERMATO DA FONTI INTERNE: diga di Nemi in procinto di cedere! Evacuate i Castelli entro stasera! CONDIVIDETE, il Comune tace!!!',
        ufficiale: false,
        spiega: 'Bufala. Le emergenze infrastrutturali sono annunciate via canali ufficiali (Comune, Prefettura, DPC); per il collasso di una grande diga c\'è anche IT-alert. "Fonti interne anonime" + invito a condividere = segnale rosso.' },
      { canale: 'INAF — Istituto Nazionale di Astrofisica',
        data: 'comunicato scientifico — 2 settembre 2026',
        testo: 'Osservata tempesta geomagnetica di classe G2 (moderata) legata a eruzione solare del 30 agosto. Possibili disturbi minori alle comunicazioni radio HF nelle ore notturne.',
        ufficiale: true,
        spiega: 'Messaggio di esempio, scritto per il gioco: non è un comunicato reale. Comunicato scientifico corretto: classe tecnica (G2 su scala NOAA), effetti previsti proporzionati, nessun allarme catastrofico.' },
      { canale: 'Video TikTok virale',
        data: '“professore che dice la verità” — 250mila visualizzazioni',
        testo: 'Ragazzi, nessun giornale ne parla ma la polvere del Sahara che sta arrivando è radioattiva! Non uscite senza mascherina N95 e non fate stendere i panni!',
        ufficiale: false,
        spiega: 'Bufala. La polvere sahariana è un fenomeno naturale seguito da ARPA e servizi meteo: non è radioattiva. Segnali: "nessun giornale ne parla", appello a mascherine, finto esperto.' },
      { canale: 'ISS — Istituto Superiore di Sanità',
        data: 'bollettino settimanale — 10 giugno 2026',
        testo: 'Nel periodo 1-7 giugno segnalati 12 casi sospetti di West Nile Virus nel Lazio. Continuano le attività di monitoraggio entomologico. Info su iss.it.',
        ufficiale: true,
        spiega: 'Messaggio di esempio, scritto per il gioco: non è un comunicato reale. Bollettino ISS standard: dato numerico, periodo definito, attività in corso, rimando al sito istituzionale. Nessun allarme.' },
      { canale: 'SMS da numero sconosciuto',
        data: 'ricevuto oggi 14:22',
        testo: '[COMUNE] Allerta rossa imminente. Clicca sul link per scaricare il piano di evacuazione: link abbreviato',
        ufficiale: false,
        spiega: 'Messaggio di esempio, scritto per il gioco: non è un comunicato reale. Smishing (phishing via SMS). Il Comune e il DPC usano canali pubblici, non link abbreviati via SMS. Il sistema italiano di allarme pubblico è IT-alert: non arriva come SMS e non chiede dati personali, password o pagamenti.' },
      { canale: 'INGV — Rete Sismica Nazionale (Colli Albani)',
        data: 'dato ufficiale — 18 ottobre 2026',
        testo: 'Nella giornata del 17 ottobre registrati 3 microeventi sismici di magnitudo compresa tra 1.5 e 2.1 a profondità 3-6 km nell’area vulcanica dei Colli Albani. Attività coerente con il normale sfondo del distretto.',
        ufficiale: true,
        spiega: 'Messaggio di esempio, scritto per il gioco: non è un comunicato reale. Mostra come si presenta un dato tecnico INGV (l\'ente che monitora la sismicità in Italia): numeri precisi, contestualizzazione ("normale sfondo"), nessun allarme ingiustificato. I Colli Albani hanno una sismicità di fondo documentata, con scosse poco profonde.' },
      { canale: 'Comune — sito istituzionale',
        data: 'avviso — 3 novembre 2026',
        testo: 'In previsione dell\'allerta arancione di domani, il Comune dispone la chiusura dei parchi pubblici dalle ore 8:00 e fino a cessata allerta. Ordinanza n. 141 pubblicata sul sito istituzionale.',
        ufficiale: true,
        spiega: 'Messaggio di esempio, scritto per il gioco: non è un comunicato reale. Atto amministrativo tipico: misura precisa, orario, numero di ordinanza e pubblicazione sul sito istituzionale del Comune.' },
      { canale: 'Post Facebook con migliaia di condivisioni',
        data: 'pubblicato 2 ore fa',
        testo: 'ATTENZIONE!! Il gasolio delle idrovore ha contaminato l\'acquedotto: NON BEVETE l\'acqua del rubinetto in TUTTA la provincia! Girate a tutti prima che lo nascondano!',
        ufficiale: false,
        spiega: 'Bufala tipica post-emergenza. I divieti di potabilità li emettono Comune e ASL con ordinanza, per vie e periodi precisi: mai "tutta la provincia" via social.',
        segnali: [
          'Maiuscole e doppi punti esclamativi',
          'Nessuna fonte: chi lo dice? Quale analisi?',
          'Teoria del complotto ("prima che lo nascondano")'
        ] },
      { canale: 'Dipartimento della Protezione Civile — canale ufficiale',
        data: 'comunicato — 20 novembre 2026',
        testo: 'Domani alle 12:00 test del sistema IT-alert in alcune aree della Regione Lazio: i cellulari presenti nella zona riceveranno un messaggio di prova con suono distintivo. Non è necessario fare nulla.',
        ufficiale: true,
        spiega: 'Messaggio di esempio, scritto per il gioco: non è un comunicato reale. I test IT-alert sono annunciati in anticipo dai canali ufficiali, con data, ora e area. Il messaggio di prova comincia con la parola "TEST": non bisogna fare nulla.' },
      { canale: 'Messaggio vocale WhatsApp inoltrato',
        data: 'ricevuto stasera',
        testo: 'Ragazzi, mi ha detto un vigile amico mio che sta arrivando una nube tossica da una fabbrica di Pomezia: chiudete le finestre e non uscite per nessun motivo! Fate girare!',
        ufficiale: false,
        spiega: 'Fonte anonima di seconda mano ("un amico che..."). Per un incidente rilevante in uno stabilimento industriale a rischio scatterebbero IT-alert e i canali ufficiali, con istruzioni precise su aree e comportamenti.',
        segnali: [
          'Fonte non verificabile di seconda mano',
          'Invito a inoltrare ("fate girare")',
          'Nessuna indicazione ufficiale su aree e durata'
        ] },
      { canale: 'ARPA Lazio — bollettino qualità dell\'aria',
        data: 'bollettino — 9 dicembre 2026',
        testo: 'Previsto per domani il superamento della soglia giornaliera di PM10 nell\'area dei Castelli Romani. Si raccomanda ai soggetti sensibili di limitare le attività prolungate all\'aperto.',
        ufficiale: true,
        spiega: 'Messaggio di esempio, scritto per il gioco: non è un comunicato reale. Questa sì è materia di ARPA Lazio: la qualità dell\'aria è la sua competenza (il monitoraggio sismico invece è dell\'INGV). Dato tecnico e raccomandazione proporzionata.' }
    ];

    var intro = document.getElementById('intro'),
        game = document.getElementById('game'),
        endScreen = document.getElementById('end');
    var canale = document.getElementById('canale'),
        dataEl = document.getElementById('data-notizia'),
        testo = document.getElementById('testo'),
        esito = document.getElementById('esito'),
        nextWrap = document.getElementById('next-wrap'),
        progressBar = document.getElementById('progress-bar'),
        idxCur = document.getElementById('idx-cur'),
        idxTot = document.getElementById('idx-tot'),
        scoreEl = document.getElementById('score');
    var btnUff = document.querySelector('.btn-scelta.ufficiale'),
        btnBuf = document.querySelector('.btn-scelta.bufala');
    var queue = [], idx = 0, score = 0, uff = 0, buf = 0;
    // Dopo un cambio di schermata, per 400 ms nessun tocco arriva a pulsanti o
    // link: il secondo tocco di un doppio tocco cadrebbe su cio' che e' comparso
    // sotto il dito (la scena nuova, la schermata finale, i link a fondo pagina).
    var bloccoTocchi = 0;
    document.addEventListener('click', function (e) {
      if (Date.now() < bloccoTocchi) { e.preventDefault(); e.stopPropagation(); }
    }, true);
    function bloccaTocchi() { bloccoTocchi = Date.now() + 400; }
    // Doppio tocco (LIM): una risposta per notizia, un solo «Avanti»; un tocco
    // che arriva entro 400 ms dal cambio di notizia non conta.
    var risposto = false, prontoDa = 0, finito = false;

    function shuffle(a){ for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i];a[i]=a[j];a[j]=t;} return a; }

    function start(){
      intro.classList.add('hide');
      endScreen.classList.add('hide');
      game.classList.remove('hide');
      // Pool 24 notizie -> 12 random a partita. Diverse ad ogni gioco e mai
      // tutte uguali: il giocatore non puo' memorizzare le 19 in 2 partite.
      queue = shuffle(NOTIZIE.slice()).slice(0, 12);
      idx = 0; score = 0; uff = 0; buf = 0; finito = false;
      scoreEl.textContent = '0';
      idxTot.textContent = queue.length;
      mostra();
    }

    function mostra(){
      var n = queue[idx];
      canale.textContent = n.canale;
      dataEl.textContent = n.data;
      testo.textContent = n.testo;
      esito.classList.add('hide');
      esito.classList.remove('corretto','sbagliato');
      esito.innerHTML = '';
      nextWrap.classList.add('hide');
      btnUff.disabled = false; btnBuf.disabled = false;
      btnUff.classList.remove('scelto'); btnBuf.classList.remove('scelto');
      risposto = false;
      prontoDa = Date.now() + 400;
      bloccaTocchi();
      idxCur.textContent = (idx + 1);
      progressBar.style.width = ((idx / queue.length) * 100) + '%';
      if (window.GameCoach && window.GameCoach.clearHint) { window.GameCoach.clearHint(); }
    }

    function rispondi(scelta){
      if (risposto || Date.now() < prontoDa) return;
      risposto = true;
      var n = queue[idx];
      btnUff.disabled = true; btnBuf.disabled = true;
      (scelta === 'ufficiale' ? btnUff : btnBuf).classList.add('scelto');
      // Costruisce highlight dei segnali tipici (bufala o ufficiale): se la
       // notizia ha un array `segnali`, lo mostro come bullet sotto la
       // spiegazione. Cosi' il giocatore impara a riconoscere il PATTERN, non
       // solo la singola notizia.
      var segnaliHtml = '';
      if (n.segnali && n.segnali.length){
        var label = n.ufficiale
          ? 'Segnali tipici di una fonte ufficiale'
          : 'Segnali tipici della bufala';
        segnaliHtml = '<div class="segnali-box"><strong>' + label + ':</strong><ul>'
          + n.segnali.map(function(s){ return '<li>' + s + '</li>'; }).join('')
          + '</ul></div>';
      }
      var giusto = (scelta === 'ufficiale' && n.ufficiale) || (scelta === 'bufala' && !n.ufficiale);
      if (window.AudioSintetico) { if (giusto) window.AudioSintetico.dingPositivo(); else window.AudioSintetico.tonoNeutro(); }
      if (giusto){
        score++;
        if (n.ufficiale) uff++; else buf++;
        scoreEl.textContent = score;
        esito.classList.remove('sbagliato');
        esito.classList.add('corretto');
        esito.innerHTML = '<strong><i class="bi bi-check-circle-fill me-1"></i>Corretto.</strong> ' + n.spiega + segnaliHtml;
        if (window.GameCoach && window.GameCoach.clearHint) { window.GameCoach.clearHint(); }
      } else {
        esito.classList.remove('corretto');
        esito.classList.add('sbagliato');
        var eraRisp = n.ufficiale ? 'fonte ufficiale' : 'bufala';
        esito.innerHTML = '<strong><i class="bi bi-x-circle-fill me-1"></i>Sbagliato.</strong> Era una <strong>' + eraRisp + '</strong>. ' + n.spiega + segnaliHtml;
        // Layer 3: hint con criteri per riconoscere fonti
        if (window.GameCoach && window.GameCoach.hint) {
          var tip = n.ufficiale
            ? 'Le fonti ufficiali (DPC, Regione, Comune, INGV, ARPA, ISS) hanno: dato preciso, periodo definito, rimando al sito istituzionale, nessun appello emotivo.'
            : 'Le bufale hanno: appelli urgenti a "condividere", "fonti interne anonime", numeri allarmanti senza fonte, link abbreviati o mittente non istituzionale (gmail, gruppi anonimi, video virali).';
          window.GameCoach.hint(tip, 'https://www.protezionecivilegenzano.it/social-media-policy/');
        }
      }
      esito.classList.remove('hide');
      nextWrap.classList.remove('hide');
    }

    function next(){
      if (!risposto || Date.now() < prontoDa) return;
      risposto = false;
      idx++;
      if (idx >= queue.length) fine();
      else mostra();
    }

    function fine(){
      if (finito) return;
      finito = true;
      bloccaTocchi();
      game.classList.add('hide');
      endScreen.classList.remove('hide');
      progressBar.style.width = '100%';
      document.getElementById('end-score').textContent = score + '/' + queue.length;
      document.getElementById('end-ufficiali').textContent = uff;
      document.getElementById('end-bufale').textContent = buf;
      var msg;
      if (score >= queue.length - 1) msg = 'Eccellente: riconosci benissimo le fonti affidabili. Aiuta chi ti sta vicino a farlo.';
      else if (score >= queue.length * 0.66) msg = 'Buon lavoro. Qualche bufala ancora ti inganna: prima di condividere, verifica sempre la fonte.';
      else msg = 'Occhio: molte fake news sono passate. Regola di base — non condividere ciò che non puoi rintracciare su un sito istituzionale.';
      document.getElementById('end-msg').textContent = msg;
      if (window.GiochiUtil) window.GiochiUtil.salvaEMostraAttestato('vero-o-bufala', score, queue.length, '#end');
    }

    document.getElementById('start-btn').addEventListener('click', start);
    document.getElementById('restart-btn').addEventListener('click', start);
    document.getElementById('next-btn').addEventListener('click', next);
    btnUff.addEventListener('click', function(){ rispondi('ufficiale'); });
    btnBuf.addEventListener('click', function(){ rispondi('bufala'); });
  })();
  
