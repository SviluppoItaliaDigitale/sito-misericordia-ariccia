document.addEventListener('DOMContentLoaded', () => {
    const selectScreen = document.getElementById('select-screen');
    const gameScreen = document.getElementById('game-screen');
    const endScreen = document.getElementById('end-screen');
    const categoryList = document.getElementById('category-list');
    const catTitle = document.getElementById('cat-title');
    const leftCol = document.getElementById('left-col');
    const rightCol = document.getElementById('right-col');
    const matchedCount = document.getElementById('matched-count');
    const matchedTotal = document.getElementById('matched-total');
    const gameFeedback = document.getElementById('game-feedback');
    const endMsg = document.getElementById('end-msg');
    const anotherBtn = document.getElementById('another-btn');

    const categories = [
        {
            title: 'Numeri di emergenza', icon: 'bi-telephone-fill',
            pairs: [
                { left: '112', right: 'Il numero da chiamare per ogni emergenza' },
                { left: '803 555', right: 'Sala Operativa regionale del Lazio, per segnalazioni non urgenti' },
                { left: 'Telefono senza credito', right: 'Puoi chiamare lo stesso i soccorsi: è gratis' },
                { left: '112 in Europa', right: 'Stesso numero in tutti i Paesi europei' },
                { left: 'Cosa dire al 112', right: 'Cosa succede, dove sei, chi ha bisogno di aiuto' },
                { left: 'Chiamata per scherzo', right: 'È un reato e toglie aiuto a chi ne ha davvero bisogno' }
            ]
        },
        {
            title: 'Codici colore allerta', icon: 'bi-stoplights-fill',
            pairs: [
                { left: 'Verde', colore: '#198754', right: 'Nessuna allerta prevista, resta prudente' },
                { left: 'Giallo', colore: '#ffcc00', right: 'Criticità ordinaria, presta attenzione' },
                { left: 'Arancione', colore: '#f07c00', right: 'Criticità moderata, fenomeni intensi' },
                { left: 'Rosso', colore: '#d32f2f', right: 'Criticità elevata, rischio alto' }
            ]
        },
        {
            title: 'Rischi e comportamenti', icon: 'bi-exclamation-triangle-fill',
            pairs: [
                { left: 'Terremoto', right: 'Riparati sotto un tavolo, proteggiti la testa' },
                { left: 'Alluvione', right: 'Sali ai piani alti, non scendere in cantina' },
                { left: 'Incendio boschivo', right: 'Chiama il 112 e allontanati dal fuoco' },
                { left: 'Temporale con fulmini', right: 'Entra in un edificio, stai lontano dagli alberi' },
                { left: 'Ondata di calore', right: 'Bevi molto, resta all\'ombra dalle 11 alle 18' },
                { left: 'Fuga di gas', right: 'Avvisa un adulto, esci, non toccare interruttori' }
            ]
        },
        {
            title: 'Oggetti dello zaino', icon: 'bi-backpack2-fill',
            pairs: [
                { left: 'Torcia a pile', right: 'Per vedere al buio senza fiamme' },
                { left: 'Fischietto', right: 'Per farsi trovare dai soccorritori' },
                { left: 'Radio a pile', right: 'Per ascoltare le notizie senza corrente' },
                { left: 'Coperta termica', right: 'Per scaldarsi in caso di freddo' },
                { left: 'Documenti (copie)', right: 'Per farsi identificare in emergenza' },
                { left: 'Acqua (circa 4 litri a persona al giorno)', right: 'Per bere e lavarsi se manca l\'acqua potabile' }
            ]
        },
        {
            title: 'Cartelli di sicurezza', icon: 'bi-signpost-2-fill',
            pairs: [
                { left: 'Verde', iso: 'uscita-emergenza-destra', right: 'Uscita di emergenza e vie di fuga' },
                { left: 'Rosso', iso: 'estintore', right: 'Dispositivi antincendio (estintore, idrante)' },
                { left: 'Giallo triangolo', iso: 'pericolo-generico', right: 'Avvertimento: pericolo generico' },
                { left: 'Rosso con sbarra', iso: 'divieto-generico', right: 'Divieto: vietato fumare, vietato entrare' },
                { left: 'Blu rotondo', iso: 'obbligo-generico', right: 'Prescrizione: obbligo di DPI (casco, guanti)' },
                { left: 'Verde con croce bianca', iso: 'cassetta-primo-soccorso', right: 'Punto di primo soccorso' }
            ]
        },
        {
            title: 'Classi di fuoco', icon: 'bi-fire',
            pairs: [
                { left: 'Classe A', right: 'Materiali solidi: legno, carta, tessuti' },
                { left: 'Classe B', right: 'Liquidi infiammabili: benzina, solventi' },
                { left: 'Classe C', right: 'Gas infiammabili: metano, GPL' },
                { left: 'Classe D', right: 'Metalli combustibili: magnesio, sodio' },
                { left: 'Classe F', right: 'Oli e grassi da cucina' },
                { left: 'Estintore', right: 'Lo usa solo un adulto formato, sulle fiamme appena nate' }
            ]
        },
        {
            title: 'Ruoli in emergenza', icon: 'bi-people-fill',
            pairs: [
                { left: 'Vigili del Fuoco', right: 'Incendi, soccorso tecnico, sostanze pericolose' },
                { left: 'Protezione Civile', right: 'Coordina aiuti e volontari in emergenza' },
                { left: 'Carabinieri / Polizia', right: 'Ordine pubblico e sicurezza' },
                { left: 'Ambulanza (ARES 118)', right: 'Emergenza sanitaria' },
                { left: 'Sindaco', right: 'Autorità di PC nel Comune' },
                { left: 'Volontario', right: 'Cittadino che aiuta gratuitamente' }
            ]
        },
        {
            title: 'Meteo e allerte', icon: 'bi-cloud-lightning-rain-fill',
            pairs: [
                { left: 'Temporale', right: 'Pioggia + fulmini + vento forte' },
                { left: 'Nebbia', right: 'Visibilità ridotta, soprattutto in auto' },
                { left: 'Grandine', right: 'Ghiaccio in chicchi che cade dal cielo' },
                { left: 'Ondata di calore', right: 'Temperature molto alte per giorni' },
                { left: 'Gelo', right: 'Strade scivolose, attenzione al ghiaccio' },
                { left: 'Vento forte', right: 'Attenzione ad alberi e cartelloni' }
            ]
        },
        {
            title: 'Comunicazione di crisi', icon: 'bi-megaphone-fill',
            pairs: [
                { left: 'IT-alert', right: 'Messaggio d\'allarme ai cellulari nella zona di pericolo' },
                { left: 'Fonti ufficiali', right: 'Comune, DPC, Centro Funzionale Regionale' },
                { left: 'Fake news', right: 'Notizia falsa: verifica prima di credere e di inoltrare' },
                { left: 'Centro Funzionale Regionale', right: 'Emette i bollettini di allerta con i codici colore' },
                { left: 'Bollettino di criticità', right: 'Documento ufficiale con il codice colore di allerta' },
                { left: 'Non amplificare', right: 'Non condividere il post falso, neanche per smentirlo' }
            ]
        }
    ];

    let selectedLeft = null, matched = 0, total = 0, errors = 0, currentCat = null;
    // Doppio tocco: dopo un abbinamento sbagliato i tasti restano fermi finché le
    // due caselle non tornano normali; `partita` cambia a ogni nuova partita, così
    // un timer della partita precedente non tocca quella nuova.
    let inPassaggio = false, partita = 0;

    function suono(giusta) {
        if (!window.AudioSintetico) return;
        if (giusta) window.AudioSintetico.dingPositivo(); else window.AudioSintetico.tonoNeutro();
    }

    // Casella con figura: pittogramma ISO 7010 del cartello o campione del colore
    // dell'allerta, sempre accanto alla parola (la figura non sostituisce il testo).
    function riempiCasella(el, testo, pair) {
        el.textContent = '';
        if (pair && pair.iso) {
            const img = document.createElement('img');
            img.src = '/giochi/comune/pittogrammi/iso7010/' + pair.iso + '.svg';
            img.alt = '';
            img.className = 'match-iso';
            el.appendChild(img);
        } else if (pair && pair.colore) {
            const c = document.createElement('span');
            c.className = 'match-colore';
            c.style.backgroundColor = pair.colore;
            c.setAttribute('aria-hidden', 'true');
            el.appendChild(c);
        }
        const t = document.createElement('span');
        t.textContent = testo;
        el.appendChild(t);
    }

    // Mappa titolo categoria → pagina teoria del sito
    const TEORIA_CAT = {
        'Numeri di emergenza':    { url: '/numeri-utili/',                       titolo: 'numeri utili' },
        'Codici colore allerta':  { url: 'https://www.protezionecivilegenzano.it/allerte-meteo/',                      titolo: 'allerte meteo' },
        'Rischi e comportamenti': { url: 'https://www.protezionecivilegenzano.it/rischi-prevenzione/',                 titolo: 'rischi e prevenzione' },
        'Oggetti dello zaino':    { url: 'https://www.protezionecivilegenzano.it/rischi-prevenzione/kit-emergenza/',   titolo: 'kit di emergenza' },
        'Cartelli di sicurezza':  { url: 'https://www.protezionecivilegenzano.it/pittogrammi/',                        titolo: 'pittogrammi' },
        'Classi di fuoco':        { url: 'https://www.protezionecivilegenzano.it/rischi-prevenzione/rischio-incendio/',titolo: 'rischio incendio' },
        'Ruoli in emergenza':     { url: 'https://www.protezionecivilegenzano.it/chi-siamo/',                          titolo: 'chi siamo' },
        'Meteo e allerte':        { url: 'https://www.protezionecivilegenzano.it/allerte-meteo/',                      titolo: 'allerte meteo' },
        'Comunicazione di crisi': { url: 'https://www.protezionecivilegenzano.it/social-media-policy/',                titolo: 'social media policy' }
    };

    function shuffle(arr) {
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }

    function renderCategories() {
        selectScreen.classList.remove('hide');
        gameScreen.classList.add('hide');
        endScreen.classList.add('hide');
        categoryList.innerHTML = '';
        categories.forEach(cat => {
            const col = document.createElement('div');
            col.className = 'col-6 col-md-3';
            col.innerHTML = '<div class="cat-card" role="button" tabindex="0"><span class="cat-icon" aria-hidden="true"><i class="bi ' + cat.icon + '"></i></span><span class="cat-title">' + cat.title + '</span></div>';
            const catCard = col.querySelector('.cat-card');
            catCard.addEventListener('click', () => startCategory(cat));
            catCard.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); startCategory(cat); } });
            categoryList.appendChild(col);
        });
    }

    function startCategory(cat) {
        selectScreen.classList.add('hide');
        gameScreen.classList.remove('hide');
        catTitle.textContent = cat.title;
        currentCat = cat;
        matched = 0; errors = 0; selectedLeft = null; inPassaggio = false; partita++;
        total = cat.pairs.length;
        matchedCount.textContent = 0;
        matchedTotal.textContent = total;
        gameFeedback.classList.add('hide');

        const leftItems = shuffle(cat.pairs.map((p, i) => ({ id: i, text: p.left, pair: p })));
        const rightItems = shuffle(cat.pairs.map((p, i) => ({ id: i, text: p.right })));

        leftCol.innerHTML = '';
        rightCol.innerHTML = '';

        leftItems.forEach(item => {
            const el = document.createElement('div');
            el.className = 'match-item';
            riempiCasella(el, item.text, item.pair);
            el.dataset.id = item.id;
            el.dataset.side = 'left';
            el.setAttribute('role', 'button');
            el.setAttribute('tabindex', '0');
            el.addEventListener('click', () => selectItem(el, 'left'));
            el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectItem(el, 'left'); } });
            leftCol.appendChild(el);
        });

        rightItems.forEach(item => {
            const el = document.createElement('div');
            el.className = 'match-item';
            el.textContent = item.text;
            el.dataset.id = item.id;
            el.dataset.side = 'right';
            el.setAttribute('role', 'button');
            el.setAttribute('tabindex', '0');
            el.addEventListener('click', () => selectItem(el, 'right'));
            el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectItem(el, 'right'); } });
            rightCol.appendChild(el);
        });
    }

    function selectItem(el, side) {
        if (inPassaggio || el.classList.contains('matched')) return;

        if (side === 'left') {
            leftCol.querySelectorAll('.match-item').forEach(e => e.classList.remove('selected'));
            el.classList.add('selected');
            selectedLeft = el;
            gameFeedback.classList.add('hide');
        } else if (side === 'right' && selectedLeft) {
            if (selectedLeft.dataset.id === el.dataset.id) {
                selectedLeft.classList.remove('selected');
                selectedLeft.classList.add('matched');
                el.classList.add('matched');
                matched++;
                matchedCount.textContent = matched;
                suono(true);
                gameFeedback.className = 'game-feedback correct';
                gameFeedback.textContent = 'Giusto!';
                gameFeedback.classList.remove('hide');
                if (window.GameCoach && window.GameCoach.clearHint) { window.GameCoach.clearHint(); }
                selectedLeft = null;
                if (matched === total) {
                    inPassaggio = true;
                    const questa = partita;
                    setTimeout(() => { if (questa === partita) showEnd(); }, 800);
                }
            } else {
                errors++;
                inPassaggio = true;
                suono(false);
                el.classList.add('wrong-flash');
                selectedLeft.classList.add('wrong-flash');
                gameFeedback.className = 'game-feedback wrong';
                gameFeedback.textContent = 'Non corrispondono, riprova!';
                gameFeedback.classList.remove('hide');
                if (window.GameCoach && window.GameCoach.hint && currentCat) {
                    const t = TEORIA_CAT[currentCat.title] || { url: 'https://www.protezionecivilegenzano.it/rischi-prevenzione/', titolo: 'rischi e prevenzione' };
                    window.GameCoach.hint('Pensa al collegamento più diretto. La pagina ' + t.titolo + ' del sito ti dà gli abbinamenti giusti.', t.url);
                }
                const questa = partita;
                setTimeout(() => {
                    if (questa !== partita) return;
                    el.classList.remove('wrong-flash');
                    if (selectedLeft) selectedLeft.classList.remove('wrong-flash', 'selected');
                    selectedLeft = null;
                    inPassaggio = false;
                }, 600);
            }
        }
    }

    function showEnd() {
        if (!endScreen.classList.contains('hide')) return;
        gameScreen.classList.add('hide');
        endScreen.classList.remove('hide');
        if (errors === 0) { endMsg.textContent = 'Perfetto! Tutti abbinati senza errori!'; }
        else if (errors <= 3) { endMsg.textContent = 'Bravo! Solo ' + errors + ' error' + (errors > 1 ? 'i' : 'e') + '.'; }
        else { endMsg.textContent = 'Fatto! Hai commesso ' + errors + ' errori. Riprova per migliorare!'; }
        var punti = Math.max(0, total - errors);
        if (window.GiochiUtil) window.GiochiUtil.salvaEMostraAttestato('abbina-impara', punti, total, '#end-screen');
    }

    anotherBtn.addEventListener('click', () => { partita++; inPassaggio = false; renderCategories(); });
    renderCategories();
});
