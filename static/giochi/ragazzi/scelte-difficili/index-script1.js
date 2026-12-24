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

    // 3 scenari, ognuno 3 decisioni con punti per scelta
    const SCENARI = [
      {
        titolo: 'Terremoto a scuola', icona: 'bi-building',
        decisioni: [
          {
            testo: 'Sei in classe in seconda media. La scossa inizia: dura circa 8 secondi. Cosa fai per primo?',
            scelte: [
              { txt: 'Mi metto subito sotto il banco e proteggo la testa con le mani', pt: 3, esito: 'ottimo', fb: 'PERFETTO. <strong>Abbassati, riparati, tieniti</strong>: sotto il banco, tenendoti alla gamba, sei al riparo da ciò che cade.' },
              { txt: 'Corro fuori dall\'aula verso le scale', pt: 0, esito: 'sbagliato', fb: 'SBAGLIATO. <strong>Mai correre durante la scossa.</strong> Le scale sono fra le parti più fragili dell\'edificio e nei corridoi possono cadere vetri, lampade e calcinacci. Si esce solo quando la scossa è finita, seguendo il piano di evacuazione.' },
              { txt: 'Resto in piedi in mezzo all\'aula a guardare cosa succede', pt: 1, esito: 'medio', fb: 'INSUFFICIENTE. Sei esposto a oggetti in caduta. Sotto un banco saresti più protetto.' }
            ]
          },
          {
            testo: 'La scossa è finita. La docente apre la porta e dice di evacuare. Cosa porti con te?',
            scelte: [
              { txt: 'Niente, esco subito in fila come ho imparato', pt: 3, esito: 'ottimo', fb: 'PERFETTO. La priorità è uscire. Lo zaino lo recupererai dopo, se possibile.' },
              { txt: 'Solo il mio zaino', pt: 1, esito: 'medio', fb: 'NON IDEALE. Lo zaino può rallentarti e ostacolare i compagni. Si esce a mani libere.' },
              { txt: 'Vado al mio armadietto a prendere il telefono', pt: 0, esito: 'sbagliato', fb: 'SBAGLIATO. <strong>Mai tornare indietro</strong> per oggetti durante un\'evacuazione. Si perde tempo cruciale e si crea confusione.' }
            ]
          },
          {
            testo: 'Al punto di raccolta, un compagno è scomparso. Cosa fai?',
            scelte: [
              { txt: 'Lo cerco da solo nell\'edificio', pt: 0, esito: 'sbagliato', fb: 'PERICOLOSO. Mai rientrare nell\'edificio. Aggiungeresti una persona dispersa al problema.' },
              { txt: 'Avviso subito la docente o il responsabile dell\'evacuazione', pt: 3, esito: 'ottimo', fb: 'PERFETTO. Una persona che manca all\'appello la cercano i soccorritori: il coordinatore dell\'emergenza della scuola lo comunica ai Vigili del Fuoco. Tu hai segnalato e questo basta.' },
              { txt: 'Lo cerco con altri compagni', pt: 0, esito: 'sbagliato', fb: 'SBAGLIATO. Si moltiplicano le persone disperse. La ricerca la fanno gli operatori formati.' }
            ]
          }
        ]
      },
      {
        titolo: 'Alluvione di notte', icona: 'bi-water',
        decisioni: [
          {
            testo: 'È mezzanotte. Tua madre ti sveglia: sta entrando acqua dalla porta del piano terra. La pioggia è violenta, c\'è allerta arancione. Cosa fate per prima cosa?',
            scelte: [
              { txt: 'Chiudo la porta e cerco di tappare con asciugamani', pt: 1, esito: 'medio', fb: 'BUONA INTENZIONE. Può aiutare a rallentare, ma se l\'acqua sta già entrando, la priorità è salire. Non perdere tempo.' },
              { txt: 'Saliamo subito al piano alto con telefoni, documenti, medicine', pt: 3, esito: 'ottimo', fb: 'PERFETTO. <strong>L\'acqua sale rapidamente.</strong> Salire subito è prioritario; portare telefoni (per chiamare aiuto) e documenti è la scelta giusta.' },
              { txt: 'Apriamo la porta principale per far defluire l\'acqua fuori', pt: 0, esito: 'sbagliato', fb: 'SBAGLIATO. Non sai cosa c\'è fuori. Aprendo la porta entra <strong>più</strong> acqua, e potresti uscire in una corrente forte. Mai aprire.' }
            ]
          },
          {
            testo: 'Sei al primo piano. Senti delle persone chiedere aiuto fuori. La strada è allagata. Cosa fai?',
            scelte: [
              { txt: 'Esco a fare il volontario, so nuotare bene', pt: 0, esito: 'sbagliato', fb: 'PERICOLOSISSIMO. <strong>15 cm di acqua in movimento fanno cadere una persona.</strong> Ci sono rischi nascosti: tombini aperti, fili elettrici, detriti. Mai improvvisare il soccorso in acqua.' },
              { txt: 'Chiamo il 112 e segnalo la posizione delle persone', pt: 3, esito: 'ottimo', fb: 'PERFETTO. Sei più utile <strong>al telefono</strong> che in acqua. Fornisci coordinate precise: indirizzo, piano, numero di persone, condizioni.' },
              { txt: 'Lancio una corda o una boa dalla finestra', pt: 1, esito: 'medio', fb: 'PUÒ AIUTARE solo se le persone sono <strong>vicinissime</strong> e tu sei al sicuro. Prima però chiama il 112: i soccorritori organizzati arrivano e fanno il lavoro.' }
            ]
          },
          {
            testo: 'L\'avviso ufficiale del Comune dice di salire ai piani alti e attendere. Stai aspettando, ma su WhatsApp un compagno scrive che "i Vigili del Fuoco hanno detto di evacuare a piedi verso il municipio". Cosa fai?',
            scelte: [
              { txt: 'Esco subito, va seguito il consiglio dei Vigili', pt: 0, esito: 'sbagliato', fb: 'SBAGLIATO. Sui social girano <strong>fake news</strong>, soprattutto in emergenza. Le indicazioni ufficiali arrivano da Comune, Sindaco e Protezione Civile. Mai uscire in alluvione senza conferma.' },
              { txt: 'Resto al piano alto come dice l\'avviso del Comune e cerco conferma sui canali ufficiali', pt: 3, esito: 'ottimo', fb: 'PERFETTO. <strong>Le fonti ufficiali</strong> (Comune, Protezione Civile, Prefettura) prevalgono. WhatsApp non è una fonte autorizzata. Verifica prima di agire.' },
              { txt: 'Inoltro il messaggio anche a tutti i miei contatti', pt: 0, esito: 'sbagliato', fb: 'CATASTROFICO. Hai amplificato una possibile fake news. <strong>Non condividere informazioni non verificate</strong> in emergenza: rischi di mandare persone in pericolo.' }
            ]
          }
        ]
      },
      {
        titolo: 'Sciame sismico ai Castelli', icona: 'bi-activity',
        decisioni: [
          {
            testo: 'Una scossa M 4.8 ha colpito i Castelli Romani. Casa tua è agibile a vista. INGV annuncia probabili repliche fino a M 4.0 nelle prossime 48h. Cosa fai stanotte?',
            scelte: [
              { txt: 'Dormo a casa: M 4 non fa danni gravi a edifici recenti', pt: 1, esito: 'medio', fb: 'POTENZIALMENTE OK ma rischioso. La struttura va prima verificata da un tecnico. Dormi vestito, con scarpe e zaino pronti vicino al letto.' },
              { txt: 'Vado dalla nonna in campagna in una casetta di tufo del 1920', pt: 0, esito: 'sbagliato', fb: 'PESSIMA SCELTA. Le case vecchie in muratura, costruite senza criteri antisismici, sono <strong>più</strong> a rischio nelle repliche. Gli edifici progettati con le norme antisismiche sono in genere più sicuri.' },
              { txt: 'Vado al palazzetto comunale dove il Comune ha aperto una struttura di accoglienza, anche solo per la notte', pt: 3, esito: 'ottimo', fb: 'PERFETTO. Le <strong>strutture di accoglienza</strong> del piano comunale servono proprio a questo: edificio verificato, assistenza, informazioni aggiornate. Le aree di attesa, invece, sono gli spazi all\'aperto dove ritrovarsi subito dopo la scossa.' }
            ]
          },
          {
            testo: 'Al mattino INGV ha registrato 3 repliche minori. Tu sei al COC. Una vicina anziana torna a casa "perché è tutto a posto" prendendo cibo dalla sua casa storica. Cosa fai?',
            scelte: [
              { txt: 'La accompagno per aiutarla a fare in fretta', pt: 0, esito: 'sbagliato', fb: 'SBAGLIATO. <strong>Aggiungeresti una persona al rischio.</strong> Solo i tecnici autorizzati entrano in edifici non verificati durante una sequenza sismica.' },
              { txt: 'Lascio fare e torno al COC: ognuno è responsabile di sé', pt: 0, esito: 'sbagliato', fb: 'INSUFFICIENTE. Una vicina anziana che entra in casa storica durante uno sciame è a rischio reale. Devi almeno avvisare.' },
              { txt: 'Avviso il responsabile COC e i Vigili del Fuoco: sono loro che possono mediare e accompagnarla al sicuro', pt: 3, esito: 'ottimo', fb: 'PERFETTO. La situazione richiede operatori formati. <strong>Tu segnali</strong>, loro intervengono. Questo è il volontariato consapevole.' }
            ]
          },
          {
            testo: 'Dopo 48h le repliche si sono ridotte. Sui social girano video di "tecnici amatoriali" che dicono "sta arrivando il Big One a Roma!". Tu sei al COC come supporto. Cosa fai?',
            scelte: [
              { txt: 'Rilancio i video con un commento "verifichiamo" per correttezza', pt: 0, esito: 'sbagliato', fb: 'GRAVE. Hai amplificato la fake news: anche con un commento critico, rilanciarla la fa arrivare a più persone. <strong>Non si rilancia il contenuto falso</strong>: si diffonde l\'informazione ufficiale.' },
              { txt: 'Mi limito a indicare le fonti ufficiali (INGV, DPC) sui canali del Comune e ignoro i video', pt: 3, esito: 'ottimo', fb: 'PERFETTO. La PC <strong>contrasta le fake news producendo informazione verificata</strong>, non rispondendo direttamente alle bufale.' },
              { txt: 'Contesto i video commentando uno per uno', pt: 0, esito: 'sbagliato', fb: 'CONTROPRODUCENTE. Discutere amplifica. Ogni commento moltiplica la visibilità del post falso. Mai entrare nella conversazione.' }
            ]
          }
        ]
      },
      {
        titolo: 'Blackout esteso 24 ore', icona: 'bi-lightning-charge-fill',
        decisioni: [
          {
            testo: 'Una tempesta ha causato un blackout su tutto il Comune. Sono passate già 6 ore, fa freddo. La cucina è elettrica. Hai 14 anni, sei a casa con tuo fratello di 6 anni. I genitori sono al lavoro fuori città. Come ti scaldi?',
            scelte: [
              { txt: 'Accendo qualche candela e il caminetto a legna che abbiamo in salotto', pt: 1, esito: 'medio', fb: 'CON CAUTELA. Il caminetto va bene <strong>solo</strong> se spazzato di recente e con qualcuno che lo sorveglia sempre. Le candele = rischio incendio: meglio torce a pile.' },
              { txt: 'Mi metto piumino + coperta termica e do indicazioni a mio fratello, niente fiamme', pt: 3, esito: 'ottimo', fb: 'PERFETTO. <strong>Niente fiamme libere senza un adulto.</strong> Il piumino + coperta termica scaldano. Brevi pause attive (saltare, ballare) aiutano.' },
              { txt: 'Accendo il fornello a gas dell\'amica al piano sopra per scaldare la casa', pt: 0, esito: 'sbagliato', fb: 'PERICOLOSO. <strong>I fornelli a gas non si usano per riscaldare ambienti</strong>: producono CO. È una causa frequente di incidenti gravi.' }
            ]
          },
          {
            testo: 'Sono passate 12 ore. Il telefono è scarico, manca ancora la corrente. Tuo fratello chiede da mangiare. Nel frigo c\'è cibo che si sta scongelando. Cosa fate?',
            scelte: [
              { txt: 'Mangiamo subito le cose dal frigo prima che si rovinino', pt: 3, esito: 'ottimo', fb: 'PERFETTO. <strong>Apri il frigo il meno possibile</strong>: quello che apri lo finisci. Mangiate il cibo che si scongela (yogurt, formaggi, verdure). Niente carne cruda.' },
              { txt: 'Rimaniamo a digiuno per non aprire il frigo', pt: 1, esito: 'medio', fb: 'NON NECESSARIO. Un bambino ha bisogno di mangiare. Se hai dispense (crackers, biscotti, frutta) usali; se no, attingi al frigo razionalmente.' },
              { txt: 'Andiamo in giro a cercare un bar aperto', pt: 0, esito: 'sbagliato', fb: 'RISCHIOSO. Lasciare un fratello di 6 anni o portarlo in giro al freddo nel buio espone a rischi. <strong>Resta in casa</strong>, comunica con i vicini se serve.' }
            ]
          },
          {
            testo: 'Sono passate 18 ore. Una vicina che ha la radio a pile dice che il Comune ha aperto un punto di accoglienza al palazzetto con riscaldamento e telefoni per chiamare. Cosa fai?',
            scelte: [
              { txt: 'Resto a casa: i miei genitori non sanno dove sono', pt: 0, esito: 'sbagliato', fb: 'INSUFFICIENTE. Non hai modo di comunicare e fa freddo. <strong>Vai al palazzetto</strong> con tuo fratello: là chiamerai i genitori e starai al caldo.' },
              { txt: 'Andiamo al palazzetto, lasciando un biglietto e con la coperta termica', pt: 3, esito: 'ottimo', fb: 'PERFETTO. <strong>Comunicare al Comune</strong> dov\'è la famiglia è esattamente perché esistono le aree di accoglienza. Il biglietto a casa permette ai genitori di trovarti.' },
              { txt: 'Provo da solo a riavviare il quadro elettrico in cantina', pt: 0, esito: 'sbagliato', fb: 'INUTILE E RISCHIOSO. Il guasto è sulla rete di tutto il Comune: dal quadro di casa non si ripristina. Scendere da solo in cantina al buio espone a cadute. <strong>Solo i tecnici del gestore elettrico</strong> ripristinano la rete.' }
            ]
          }
        ]
      },
      {
        titolo: 'Incendio nel bosco', icona: 'bi-fire',
        decisioni: [
          {
            testo: 'Sei in escursione con la classe sui Castelli Romani. Vedi una colonna di fumo nero a circa 200 metri sul versante. Cosa fai?',
            scelte: [
              { txt: 'Avviso subito i docenti e chiamo il 112 con la posizione precisa', pt: 3, esito: 'ottimo', fb: 'PERFETTO. <strong>Il 112 si chiama subito.</strong> La posizione precisa (coordinate GPS dal telefono, o luogo + sentiero) salva minuti preziosi.' },
              { txt: 'Vado a vedere quanto è grande prima di chiamare', pt: 0, esito: 'sbagliato', fb: 'PERICOLOSISSIMO. Un incendio boschivo si propaga in pochi minuti, soprattutto con vento. <strong>Non avvicinarti mai.</strong>' },
              { txt: 'Cerco di soffocarlo con la giacca prima che si allarghi', pt: 0, esito: 'sbagliato', fb: 'SBAGLIATISSIMO. Per un incendio boschivo gli interventi sono dei vigili del fuoco e dell\'AIB. <strong>Mai improvvisare.</strong>' }
            ]
          },
          {
            testo: 'Il fumo si avvicina. Il vento spinge le fiamme verso la zona dove siete. Cosa fa la classe?',
            scelte: [
              { txt: 'Ci allontaniamo in modo ordinato verso una strada o una zona senza vegetazione, lontano dalla direzione verso cui soffia il vento', pt: 3, esito: 'ottimo', fb: 'PERFETTO. Si cerca una <strong>via di fuga sicura</strong> (una strada, una zona senza vegetazione) e non ci si ferma dove soffia il vento: lì arrivano fiamme e fumo. In ordine, perché correre disperde la classe.' },
              { txt: 'Saliamo più in alto sul versante per vedere meglio', pt: 0, esito: 'sbagliato', fb: 'SBAGLIATO. Il fuoco <strong>sale di pendio velocemente</strong>: l\'aria calda risale, e il fronte si propaga in salita. Non si fugge mai verso l\'alto.' },
              { txt: 'Ci stendiamo a terra per evitare il fumo', pt: 1, esito: 'medio', fb: 'PARZIALMENTE GIUSTO. Stare in basso aiuta a evitare il fumo se non si può uscire, ma <strong>se si può fuggire, si fugge</strong> in direzione sicura. Stendersi serve solo se intrappolati.' }
            ]
          },
          {
            testo: 'Siete in salvo, lontani dal fuoco. Le sirene si avvicinano. Vedi che un compagno usa il telefono per fare un video da pubblicare su Instagram. Cosa pensi/dici?',
            scelte: [
              { txt: 'Va bene, è importante documentare', pt: 0, esito: 'sbagliato', fb: 'NON IDEALE. Filmare un\'emergenza per i social spesso espone chi è in difficoltà, alimenta speculazioni, e <strong>distoglie dall\'aiuto reale</strong>. La cronaca è dei giornalisti.' },
              { txt: 'Gli dico di smettere e di mettere via il telefono finché non sono arrivati i soccorsi', pt: 3, esito: 'ottimo', fb: 'PERFETTO. La <strong>priorità</strong> è la sicurezza, non i social. Il telefono serve per il 112 o per essere reperibili dai soccorsi. Le foto si fanno dopo, se proprio.' },
              { txt: 'Chiedo di poter comparire nel video per la mia popolarità', pt: 0, esito: 'sbagliato', fb: 'GRAVE. Hai banalizzato un\'emergenza per cercare visibilità. In emergenza <strong>non si cerca visibilità</strong>: si lascia spazio ai soccorsi.' }
            ]
          }
        ]
      }
    ];

    // Shuffle helper
    function shuffleArr(a){ for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
    // Pool di 5 scenari (3 originali + sciame sismico + blackout). A inizio
    // partita l'ordine viene mescolato: il giocatore non puo' memorizzare
    // la sequenza dopo 1 partita.
    let SCENARI_PARTITA = SCENARI.slice();

    let scenarioIdx = 0, decisioneIdx = 0, totale = 0, sceltaCorrente = null;
    let storia = []; // {scenario, decisione, esito, pt}
    // Doppio tocco (LIM): una scelta per decisione e un solo «Continua»; un tocco
    // che arriva entro 400 ms dal cambio di decisione non conta.
    let risposto = false, prontoDa = 0;

    const intro = document.getElementById('intro');
    const game = document.getElementById('game');
    const results = document.getElementById('results-screen');

    document.getElementById('start-btn').addEventListener('click', start);
    document.getElementById('restart-btn').addEventListener('click', start);
    document.getElementById('next-btn').addEventListener('click', avanti);

    function start() {
      // Gioca tutti e 5 gli scenari del pool in ordine mescolato.
      // Le decisioni interne ad ogni scenario restano nell'ordine narrativo
      // perche' la loro sequenza ha senso (decisione 1 prepara decisione 2).
      SCENARI_PARTITA = shuffleArr(SCENARI.slice()).slice(0, 5);
      scenarioIdx = 0; decisioneIdx = 0; totale = 0; sceltaCorrente = null;
      storia = [];
      intro.classList.add('hide');
      results.classList.add('hide');
      game.classList.remove('hide');
      document.getElementById('scena-tot').textContent = SCENARI_PARTITA.length;
      render();
    }

    function render() {
      const sc = SCENARI_PARTITA[scenarioIdx];
      const dec = sc.decisioni[decisioneIdx];
      document.getElementById('scena-cur').textContent = scenarioIdx + 1;
      document.getElementById('dec-cur').textContent = decisioneIdx + 1;
      var tit = document.getElementById('scena-titolo');
      tit.innerHTML = '<i class="bi ' + (sc.icona || 'bi-exclamation-triangle') + ' me-2" aria-hidden="true"></i>';
      tit.appendChild(document.createTextNode(sc.titolo));
      document.getElementById('scena-testo').textContent = dec.testo;
      document.getElementById('punti-tot').textContent = totale;
      // progress
      const totDec = SCENARI_PARTITA.reduce((a, s) => a + s.decisioni.length, 0);
      let done = 0;
      for (let i = 0; i < scenarioIdx; i++) done += SCENARI_PARTITA[i].decisioni.length;
      done += decisioneIdx;
      document.getElementById('progress-bar').style.width = (100 * done / totDec) + '%';
      // azioni
      const az = document.getElementById('azioni');
      az.innerHTML = '';
      dec.scelte.forEach((sc2, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'btn-azione';
        b.textContent = sc2.txt;
        b.addEventListener('click', () => onScelta(b, sc2));
        az.appendChild(b);
      });
      document.getElementById('esito-scelta').classList.add('hide');
      document.getElementById('next-row').classList.add('hide');
      risposto = false;
      prontoDa = Date.now() + 400;
      bloccaTocchi();
    }

    function onScelta(btn, scelta) {
      if (risposto || Date.now() < prontoDa) return;
      risposto = true;
      if (window.AudioSintetico) { if (scelta.esito === 'ottimo') window.AudioSintetico.dingPositivo(); else window.AudioSintetico.tonoNeutro(); }
      // Disable all buttons
      document.querySelectorAll('.btn-azione').forEach(b => b.disabled = true);
      btn.classList.add('scelta-tua');
      btn.style.background = scelta.esito === 'ottimo' ? '#15803d' : scelta.esito === 'medio' ? '#b45309' : '#c92a2a';
      btn.style.color = '#fff';
      btn.style.borderColor = btn.style.background;
      totale += scelta.pt;
      storia.push({ scenario: SCENARI_PARTITA[scenarioIdx].titolo, esito: scelta.esito, pt: scelta.pt });
      const e = document.getElementById('esito-scelta');
      e.className = 'esito-box ' + scelta.esito;
      e.innerHTML = '<span class="badge-pt">+' + scelta.pt + ' pt</span>' + scelta.fb;
      e.classList.remove('hide');
      document.getElementById('punti-tot').textContent = totale;
      if (window.GameCoach) {
        if (scelta.esito === 'ottimo' && window.GameCoach.clearHint) {
          window.GameCoach.clearHint();
        } else if (scelta.esito !== 'ottimo' && window.GameCoach.hint) {
          window.GameCoach.hint('Priorità in emergenza: 1) sicurezza personale, 2) salvare vite, 3) comunicare alla Sala Operativa, 4) coordinarsi (mai eroi solitari). Le scelte sotto stress vanno in questa scala.', 'https://www.protezionecivilegenzano.it/cosa-fare-adesso/');
        }
      }
      // Last decision of last scenario? Otherwise show next btn
      const isLastDec = (scenarioIdx === SCENARI_PARTITA.length - 1) &&
                       (decisioneIdx === SCENARI_PARTITA[scenarioIdx].decisioni.length - 1);
      document.getElementById('next-label').textContent = isLastDec ? 'Vedi risultati' : 'Continua';
      document.getElementById('next-row').classList.remove('hide');
    }

    function avanti() {
      if (!risposto || Date.now() < prontoDa) return;
      risposto = false;
      // Avanza alla prossima decisione/scenario
      if (decisioneIdx + 1 < SCENARI_PARTITA[scenarioIdx].decisioni.length) {
        decisioneIdx++;
      } else if (scenarioIdx + 1 < SCENARI_PARTITA.length) {
        scenarioIdx++;
        decisioneIdx = 0;
      } else {
        // fine
        showResults();
        return;
      }
      render();
    }

    function showResults() {
      bloccaTocchi();
      game.classList.add('hide');
      results.classList.remove('hide');
      const totDec = SCENARI_PARTITA.reduce((a, s) => a + s.decisioni.length, 0);
      const max = totDec * 3;
      document.getElementById('punti-fin').textContent = totale;
      document.getElementById('punti-max').textContent = max;
      if (window.GiochiPC) window.GiochiPC.salvaRisultato('scelte-difficili', totale, max);
      let liv;
      if (totale >= max * 0.85) liv = 'Eccellente';
      else if (totale >= max * 0.65) liv = 'Buono';
      else if (totale >= max * 0.4) liv = 'Migliorabile';
      else liv = 'Da rivedere';
      document.getElementById('livello').textContent = liv;
      // debrief
      const ottimi = storia.filter(s => s.esito === 'ottimo').length;
      const sbagli = storia.filter(s => s.esito === 'sbagliato').length;
      const debrief = document.getElementById('debrief');
      debrief.innerHTML =
        '<p><strong>Decisioni ottime</strong>: ' + ottimi + ' su ' + storia.length + '. <strong>Errori gravi</strong>: ' + sbagli + '.</p>' +
        '<p>Le scelte migliori erano quelle che (1) <strong>privilegiano la sicurezza</strong> rispetto alla curiosità, (2) <strong>chiamano il 112</strong> con dati precisi anziché improvvisare, (3) <strong>seguono le fonti ufficiali</strong> (Comune, Protezione Civile) anziché WhatsApp, (4) <strong>aiutano comunicando</strong> ai professionisti anziché fare azioni rischiose in autonomia.</p>';
    }
  })();
  
