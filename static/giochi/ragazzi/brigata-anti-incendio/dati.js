/* Squadra antincendio — regole, testi e dati (separati dal codice del gioco).
 *
 * Il gioco è una semplificazione didattica: i numeri di gioco (probabilità,
 * velocità del fuoco, punti azione) sono inventati per rendere giocabile la
 * partita. I FATTI mostrati al giocatore (chi spegne, chi si chiama, divieti,
 * vincoli dopo l'incendio) vengono solo da fonti primarie, elencate in FONTI.md
 * con pagina e data di lettura. Lo scenario è inventato, ispirato ai Castelli Romani.
 * JavaScript entro ECMAScript 2018 (regola LIM del sito).
 */
(function (root) {
  'use strict';

  var D = {};

  D.TITOLO = 'Squadra antincendio';

  /* ---- Dimensioni e durata (valori di gioco) ---- */
  D.LARGHEZZA = 13;
  D.ALTEZZA = 9;
  D.GIORNI = 12;
  D.PA_GIORNO = 4;          // punti azione per giornata di stagione
  D.PA_PREP_MIN = 9;        // punti azione prima della stagione (9-12)
  D.PA_PREP_MAX = 12;

  /* Costi delle azioni di preparazione */
  D.COSTI = {
    pulizia: 1, fascia: 2, taglio: 1, vasca: 3, vedetta: 2, campagna: 2
  };
  D.CAMPAGNE_MAX = 2;

  /* ---- Terreni ---- */
  D.TERRENI = {
    bosco:   { nome: 'Bosco', fuel: 2, brucia: true },
    prato:   { nome: 'Prato e incolto secco', fuel: 3, brucia: true },
    coltivo: { nome: 'Oliveto o vigneto', fuel: 1, brucia: true },
    casa:    { nome: 'Casa isolata', fuel: 1, brucia: true },
    borgo:   { nome: 'Borgo', fuel: 1, brucia: true },
    lago:    { nome: 'Lago', fuel: 0, brucia: false },
    strada:  { nome: 'Strada', fuel: 0, brucia: false },
    roccia:  { nome: 'Terreno roccioso', fuel: 0, brucia: false }
  };
  D.COMBUSTIBILE = ['nessuno', 'poco', 'medio', 'molto'];
  D.QUOTA = ['pianura', 'bassa collina', 'collina', 'alta collina', 'cima'];

  /* ---- Direzioni (provenienza del vento): N, NE, E, SE, S, SO, O, NO ---- */
  D.DIR_NOMI = ['Nord', 'Nord-Est', 'Est', 'Sud-Est', 'Sud', 'Sud-Ovest', 'Ovest', 'Nord-Ovest'];
  D.DIR_SIGLA = ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'];
  D.DIR_VERSO = ['Sud', 'Sud-Ovest', 'Ovest', 'Nord-Ovest', 'Nord', 'Nord-Est', 'Est', 'Sud-Est'];
  D.VENTO_NOMI = ['calmo', 'debole', 'moderato', 'forte'];
  D.CONDIZIONI = {
    sereno: 'Sereno',
    caldo: 'Ondata di calore',
    secco: 'Temporale secco (fulmini senza pioggia)',
    pioggia: 'Pioggia'
  };
  D.PERICOLO = ['bassa', 'media', 'alta'];

  /* ---- Cause di innesco ---- */
  D.CAUSE = {
    abbruciamento: 'abbruciamento di sterpaglie o stoppie fuori controllo',
    mozzicone: 'mozzicone di sigaretta gettato',
    marmitta: 'auto parcheggiata su erba secca',
    macchinario: 'scintilla da un attrezzo agricolo',
    barbecue: 'fuoco acceso e lasciato incustodito',
    fulmine: 'fulmine (causa naturale, rara)'
  };

  /* ---- Decisioni (carte): una risposta giusta per carta ---- */
  D.CARTE = [
    {
      id: 'spegnere',
      titolo: 'Un abitante vuole spegnere da solo',
      testo: 'Un abitante, con il tubo da giardino in mano, vuole correre nel bosco a spegnere le prime fiamme: «Faccio presto, conosco il posto».',
      opzioni: [
        { t: 'Lo lasci provare: conosce bene il posto.', ok: false },
        { t: 'Gli chiedi di fermarsi: chiami il 112 e vi allontanate dalla zona.', ok: true },
        { t: 'Lo aiuti con secchi e vicini di casa.', ok: false }
      ],
      perche: 'Non è compito dei cittadini: lo spegnimento spetta a squadre formate e coordinate. Si chiama il 112 e ci si allontana dalla zona, scegliendo una via di fuga dove non soffia il vento.',
      fonte: 'F1,F3,F5',
      passiva: 0,
      passivaTesto: 'L\'abitante parte da solo verso il bosco.',
      conseguenza: 'persona',
      ricordare: 'Meglio avvisare e allontanarsi: i mezzi e le persone formate arrivano.'
    },
    {
      id: 'stoppie',
      titolo: 'Fuoco per le stoppie, con questo vento',
      testo: 'Un agricoltore vuole bruciare stoppie e potature: «Un falò piccolo, due ore e ho finito».',
      opzioni: [
        { t: 'Lo lasci fare, purché tenga un secchio d\'acqua accanto.', ok: false },
        { t: 'Gli dici di farlo la sera, quando c\'è meno vento.', ok: false },
        { t: 'Gli ricordi che nei periodi a rischio bruciare stoppie e potature è vietato (lo stabiliscono Regione e Comune) e che, con il vento, il fuoco non si accende mai.', ok: true }
      ],
      perche: 'Nei periodi a rischio sono vietate le azioni che possono far partire un incendio, e quali sono lo decidono Regione e Comune (legge 353/2000, art. 10). La sanzione va da 5.000 a 50.000 euro. Prima di bruciare residui agricoli si chiede al Comune. Con il vento, mai.',
      fonte: 'F2,F6',
      innesco: 'abbruciamento',
      passiva: 0,
      passivaTesto: 'L\'agricoltore accende il falò.',
      conseguenza: 'innesco',
      ricordare: 'Nei periodi a rischio niente fuochi per stoppie e potature: Regione e Comune dicono quando e dove.'
    },
    {
      id: 'barbecue',
      titolo: 'Grigliata nella radura',
      testo: 'Un gruppo di amici ha trovato una radura nel bosco: «Qui si sta bene, accendiamo il barbecue».',
      opzioni: [
        { t: 'Li indirizzi a un\'area attrezzata e ricordi di non lasciare mai il fuoco incustodito.', ok: true },
        { t: 'Va bene se poi spengono con un po\' di terra.', ok: false },
        { t: 'Va bene se oggi c\'è poco vento.', ok: false }
      ],
      perche: 'Nel bosco non si accendono fuochi fuori dalle aree attrezzate, e solo dove il Comune li consente. Anche lì il fuoco non si lascia mai incustodito e, prima di andare via, si controlla che sia spento.',
      fonte: 'F3,F6',
      innesco: 'barbecue',
      passiva: 2,
      passivaTesto: 'Il gruppo accende il barbecue nella radura.',
      conseguenza: 'innesco',
      ricordare: 'Nel bosco fuochi solo nelle aree attrezzate, e mai lasciati incustoditi.'
    },
    {
      id: 'social',
      titolo: 'Il video del fumo sul gruppo del paese',
      testo: 'Sul gruppo del paese qualcuno ha pubblicato il video di una colonna di fumo oltre la collina. Sotto i commenti: «Sarà già arrivata una segnalazione».',
      opzioni: [
        { t: 'Aspetti: sicuramente ha già chiamato qualcun altro.', ok: false },
        { t: 'Chiami subito il 112 e dai il Comune, la località e un riferimento visibile.', ok: true },
        { t: 'Scrivi un commento e ricontrolli fra un\'ora.', ok: false }
      ],
      perche: 'Se vedi fiamme, o anche solo fumo, chiami subito: non devi pensare che l\'abbia già fatto qualcun altro. Dai le indicazioni necessarie per localizzare l\'incendio.',
      fonte: 'F3,F4',
      passiva: 0,
      passivaTesto: 'Nessuno chiama: tutti pensano che l\'abbia già fatto qualcun altro.',
      conseguenza: 'ritardo',
      ricordare: 'Chi vede fumo chiama subito il 112.'
    },
    {
      id: 'marmitta',
      titolo: 'Un\'auto parcheggiata sull\'erba secca',
      testo: 'Due persone in gita fuori porta hanno lasciato l\'auto sull\'erba alta ai bordi del sentiero: «Una sosta di dieci minuti».',
      opzioni: [
        { t: 'Va bene se l\'auto è all\'ombra.', ok: false },
        { t: 'Chiedi di spostarla dove la marmitta non tocca l\'erba secca.', ok: true },
        { t: 'Non è compito tuo: meglio non intervenire.', ok: false }
      ],
      perche: 'Parcheggiando, bisogna assicurarsi che la marmitta non sia a contatto con l\'erba secca: se è calda, può incendiarla.',
      fonte: 'F3',
      innesco: 'marmitta',
      passiva: 2,
      passivaTesto: 'L\'auto resta sull\'erba secca.',
      conseguenza: 'innesco',
      ricordare: 'La marmitta calda non deve toccare l\'erba secca.'
    },
    {
      id: 'spettatori',
      titolo: 'Curiosi lungo la strada',
      testo: 'Alcune persone si sono fermate in auto sul ciglio della strada per fotografare l\'incendio.',
      opzioni: [
        { t: 'Lasci stare: stanno solo guardando.', ok: false },
        { t: 'Li inviti con gentilezza ad allontanarsi e, se non lo fanno, avvisi le forze dell\'ordine.', ok: true },
        { t: 'Chiedi loro di aiutare a controllare il fuoco.', ok: false }
      ],
      perche: 'L\'incendio non è uno spettacolo: non si sosta lungo le strade, perché si intralciano i soccorsi e le comunicazioni necessarie a gestire l\'emergenza.',
      fonte: 'F3',
      passiva: 0,
      passivaTesto: 'I curiosi restano fermi sul ciglio della strada.',
      conseguenza: 'blocco',
      ricordare: 'L\'incendio non è uno spettacolo: non si sosta lungo le strade.'
    }
  ];

  /* ---- Schermata di fine: perché e regole da ricordare (fonti in FONTI.md) ----
     «Il vento decide quali case sono più esposte» è una regola di gioco: non viene da F3 o F6. */
  D.ESITI = {
    perchePersone: 'Il sindaco informa la popolazione e, se serve, può ordinare l\'evacuazione con un provvedimento urgente (D.Lgs. 1/2018, art. 12); i volontari informano, accompagnano e aiutano.',
    percheEvac: 'Dopo l\'avviso serve tempo per lasciare le case, di più se c\'è chi ha specifiche necessità: l\'evacuazione la può ordinare il sindaco con un provvedimento urgente (D.Lgs. 1/2018, art. 12).',
    percheDos: 'La sala operativa passa l\'informazione al DOS, che coordina squadre e mezzi aerei: sapere dove sono le case lo aiuta a decidere (Regione Lazio, campagna AIB 2026).',
    percheFascia: 'Ridurre la vegetazione secca attorno alle case fa parte della prevenzione nelle zone di interfaccia, dove case e bosco si toccano (piano antincendio regionale, legge 353/2000).',
    percheSegnala: 'Chi vede fiamme o fumo chiama subito, senza pensare che l\'abbia già fatto qualcun altro, e dà un riferimento (Protezione Civile).',
    percheAvviso: 'Informare le persone fa parte della prevenzione e della protezione civile (legge 353/2000; D.Lgs. 1/2018).',
    ricordaPersone: 'Prima le persone: chi è vicino al fuoco va avvisato appena il fuoco si vede.',
    ricordaSegnala: 'Fumo o fiamme: si chiama subito il 112.',
    ricordaPrevenzione: 'La prevenzione si fa prima della stagione, insieme.'
  };

  /* Esiti delle risposte sbagliate */
  D.PENALITA_PA = 1;        // un'azione in meno il giorno dopo

  /* ---- Messaggi ---- */
  D.TESTI = {
    ruoloSpegnimento: 'Lo spegnimento è dei Vigili del Fuoco e delle squadre antincendio boschivo formate, coordinate dalla sala operativa regionale. Tu non spegni: avvisti, segnali, informi i cittadini, aiuti chi deve allontanarsi e prepari il territorio.',
    numero: 'Nel Lazio le emergenze si chiamano al 112 (numero unico di emergenza): la centrale gira la richiesta a chi è competente.',
    campagna: 'La campagna antincendio boschivo 2026 della Regione Lazio va dal 15 giugno al 15 ottobre (Regione Lazio, 28/07/2026). Periodi di rischio e divieti li fissano Regione e Comune: controlla le ordinanze in vigore.',
    evacuazione: 'L\'evacuazione la può ordinare il sindaco, autorità locale di protezione civile, con un provvedimento urgente e sulla base del piano comunale; i volontari informano, accompagnano e aiutano.',
    semplificato: 'Gioco semplificato: non sostituisce la formazione dei volontari né le indicazioni delle autorità. Se vedi fumo o fiamme nella realtà, chiama subito il 112 e allontanati.'
  };

  /* ---- Lezioni finali: una per ogni punto della legge e dei comportamenti ---- */
  D.LEZIONI = [
    { id: 'segnalare', t: 'Chi vede fiamme o anche solo fumo chiama subito, senza pensare che l\'abbia già fatto qualcun altro, e dice Comune, località e un riferimento visibile.', f: 'F3,F4' },
    { id: 'ruoli', t: 'Spengono i Vigili del Fuoco e le squadre antincendio boschivo formate; la Regione le coordina con la sala operativa unificata permanente (SOUP) e, se serve, chiede i mezzi aerei dello Stato.', f: 'F1,F5' },
    { id: 'prevenzione', t: 'La prevenzione riduce cause e possibilità di innesco: pulizia, vie d\'accesso, tracciati spartifuoco e fonti d\'acqua fanno parte del piano regionale; informare la popolazione è parte della legge.', f: 'F1' },
    { id: 'vincoli', t: 'In breve: chi accende fuochi nei periodi a rischio rischia una sanzione molto alta, da 5.000 a 50.000 euro, e il bosco bruciato si ripara in molti anni. Le zone boscate e i pascoli percorsi dal fuoco non possono cambiare destinazione per almeno quindici anni. Per dieci anni sul bosco bruciato non si può costruire (con poche eccezioni), né pascolare né cacciare.', f: 'F2' },
    { id: 'divieti', t: 'Nelle aree e nei periodi a rischio sono vietate le azioni che possono innescare un incendio; la sanzione amministrativa va da 5.000 a 50.000 euro.', f: 'F2' },
    { id: 'origine', t: 'La maggior parte degli incendi boschivi nasce da comportamenti umani: imprudenti e inconsapevoli, ma anche criminali. I fulmini sono rari.', f: 'F6' },
    { id: 'fuga', t: 'Se sei coinvolto: cerca una via di fuga sicura (una strada o un corso d\'acqua), evita le zone sottovento, non fermarti lungo la strada, se serve sdraiati dove non c\'è vegetazione infiammabile.', f: 'F3,F6' },
    { id: 'autorita', t: 'I Carabinieri forestali fanno prevenzione e controlli sul territorio; il sindaco è l\'autorità locale di protezione civile.', f: 'F7,F8' },
    { id: 'bollettino', t: 'Il bollettino di pericolosità ha tre livelli (bassa, media, alta): quando è alta serve più sorveglianza.', f: 'F6' }
  ];

  root.BAI_DATI = D;
  if (typeof module !== 'undefined' && module.exports) module.exports = D;
})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
