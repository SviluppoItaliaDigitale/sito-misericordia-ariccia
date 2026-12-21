# Quarta serie «Primo soccorso passo passo» (giugno-ottobre 2027): dieci video, il martedì, due al mese.
# SOLO TESTI (21/12/2026): voce, render, news e schede del dossier non sono ancora fatti. La voce gratuita (Damien,
# poi Serena e Paola: comunicazione-social.md) si fa ascoltare ad Alessandro prima del render; finché non è approvata
# questo file NON si importa in fondo a contenuti.py, così pipeline, articoli e controlli non vedono le chiavi nuove.
# Documento leggibile per Alessandro, con calendario, scheda di verità di ogni video, fonti e revisione sanitaria:
# docs/serie-4-primo-soccorso-2027.md (generato da questo file: le frasi della voce sono le stesse).
# Fonti, prima le statali italiane: ISSalute dell'Istituto Superiore di Sanità (punture di vespe, api e calabroni;
# contatto con medusa; puntura di tracina; scottature solari; morsi di animali; rabbia; intossicazione da funghi),
# Dipartimento della Protezione Civile («In caso di temporali e fulmini»), circolare antitetanica del Ministero della
# Salute del 3/7/2018 (già nel registro dei dati); poi linee guida IRC 2025 (cap. 12 Primo soccorso, cap. 4 BLS),
# ERC/IRC 2021 cap. 8 (disidratazione da sforzo, tema tolto da ERC 2025), IFRC 2020 (la versione 2025 non si legge
# in automatico: il sito ifrc.org risponde 403 ai programmi), NHS «Eye injuries» (12/03/2026), Ospedale Pediatrico
# Bambino Gesù (scottature, abrasioni corneali).
# Voce: numeri e sigle come si dicono («uno, uno, due»); sub: il testo a schermo con le cifre («112»).
# voce='luca': modalità «frasi già registrate» di pipeline.py (cartella voci-luca/<chiave>/), la stessa usata per
# la 3ª serie e per «avvelenamento» rifatto con Damien; le frasi si registrano con la voce gratuita, non con Luca.
from contenuti import S, FINE
SER = 'Primo soccorso passo passo · 4ª serie'
FONTE = "Fonti nell'articolo su misericordia-ariccia.it · informazioni generali, non sostituiscono un corso"
U12 = 'il uno, uno, due'     # come si dice (comunicazione-social.md, «Come si legge»)
D112 = 'del uno, uno, due'   # «l'operatore del 112»
def E(nome, num, scene=None, **kw):
    return dict(nome=nome, num=num, tot=10, serie=SER, scene=scene, fonte=FONTE, voce='luca', effetti=True, **kw)

# Data di uscita proposta (martedì, mezzanotte italiana): nessuna news già programmata in quei giorni.
CALENDARIO6 = {
    'api-vespe': '2027-06-08', 'scottature-sole': '2027-06-22', 'meduse-tracine': '2027-07-06',
    'tuffi': '2027-07-20', 'fulmini': '2027-08-03', 'morsi-animali': '2027-08-17',
    'disidratazione-sport': '2027-09-07', 'occhio-corpo-estraneo': '2027-09-21', 'funghi': '2027-10-05',
    'ascolto-suicidio': '2027-10-12',
}
# Disegni che non esistono ancora in ill*.js (da fare in un ill8.js prima della prova di impaginazione).
NUOVI_DISEGNI6 = ['ape', 'pungiglione', 'pelle-scottata', 'impacco-freddo', 'medusa', 'medusa-tessera', 'tracina', 'tracina-acqua', 'tuffo',
                  'tuffo-piedi', 'testa-ferma', 'fulmine', 'fulmine-riparo', 'fulmine-gruppo', 'morso-cane',
                  'bimbo-cane', 'borraccia', 'sport-ombra', 'occhio-granello', 'occhio-sciacqua', 'fungo',
                  'fungo-cesto', 'fungo-avanzi', 'ascolto-panchina', 'ascolto-tavolo', 'mano-spalla', 'telefono-amico']

V6 = {
'api-vespe': E('Punture di api e vespe', 1, [
  S('Api e vespe', ['Punto da','un\'*ape*?'], 'Puntura di ape, vespa o calabrone: di solito passa da sola. Ma devi sapere quando è un\'emergenza.', 'ape'),
  S('Allergia?', ['Prima guarda','il *respiro*.'], 'Se dopo la puntura compaiono fatica a respirare, gonfiore di labbra, lingua o viso, orticaria diffusa, vomito o la sensazione di svenire, chiama subito '+U12+': può essere una reazione allergica grave.', 'corpo-segni', [['Fatica a respirare', .2], ['Viso gonfio', .45], ['Chiama il 112', .85, 1]],
    sub='Se dopo la puntura compaiono fatica a respirare, gonfiore di labbra, lingua o viso, orticaria diffusa, vomito o la sensazione di svenire, chiama subito il 112: può essere una reazione allergica grave.'),
  S('Adrenalina', ['Ha l\'autoiniettore?','*Usalo* subito.'], 'Se la persona ha l\'autoiniettore di adrenalina, aiutala a usarlo subito, nella parte esterna della coscia. Se dopo cinque minuti ha ancora i sintomi e c\'è una seconda dose, usala.', 'adrenalina', [['Esterno della coscia', .35], ['Dopo 5 minuti: seconda dose', .85]],
    sub='Se la persona ha l\'autoiniettore di adrenalina, aiutala a usarlo subito, nella parte esterna della coscia. Se dopo 5 minuti ha ancora i sintomi e c\'è una seconda dose, usala.'),
  S('Seduta o sdraiata', ['Non farla','*alzare*.'], 'Falla stare seduta se respira male, sdraiata se si sente svenire. Non farla alzare in piedi di colpo.', 'gambe-su', [['Respira male: seduta', .3], ['Sta per svenire: sdraiata', .75]]),
  S('In bocca o in gola', ['Punto in','*bocca*?'], 'Se la puntura è in bocca o in gola, chiama '+U12+' anche se respira bene: il gonfiore può chiudere il passaggio dell\'aria.', 'gola', [['Bocca o gola', .3], ['Chiama il 112', .75, 1]],
    sub='Se la puntura è in bocca o in gola, chiama il 112 anche se respira bene: il gonfiore può chiudere il passaggio dell\'aria.'),
  S('Il pungiglione', ['Toglilo','*raschiando*.'], 'Se è rimasto il pungiglione, toglilo subito raschiando la pelle con un oggetto dal bordo sottile, come una tessera di plastica. Non usare pinzette né le dita: schiacceresti la sacca del veleno.', 'pungiglione', [['Bordo di una tessera', .3], ['Niente pinzette', .75]]),
  S('Lava e raffredda', ['Acqua, sapone','e *freddo*.'], 'Lava con acqua e sapone. Poi metti del ghiaccio avvolto in un panno per almeno dieci minuti e, se puoi, tieni sollevata la parte punta. Se è sulla mano, togli subito gli anelli.', 'impacco-freddo', [['Acqua e sapone', .2], ['Ghiaccio nel panno', .5], ['Via gli anelli', .85]],
    sub='Lava con acqua e sapone. Poi metti del ghiaccio avvolto in un panno per almeno 10 minuti e, se puoi, tieni sollevata la parte punta. Se è sulla mano, togli subito gli anelli.'),
  S('Niente rimedi', ['Non','*grattare*.'], 'Non grattare e non usare aceto, bicarbonato o altri rimedi fai da te. Per dolore e prurito chiedi consiglio al farmacista.', 'no-rimedi', [['Non grattare', .3], ['Chiedi al farmacista', .8]]),
  S('Dal medico', ['Quando','andare dal *medico*.'], 'Vai dal medico se rossore e gonfiore si allargano molto, se peggiora nei giorni dopo, se compaiono pus o febbre, se le punture sono tante o se è vicino agli occhi.', 'medico', [['Gonfiore che si allarga', .2], ['Pus o febbre', .5], ['Tante punture', .7], ['Vicino agli occhi', .9]]),
  S('Previeni', ['Calma,','*niente* gesti bruschi.'], 'Vicino a un insetto resta calmo e non agitare le braccia. All\'aperto non camminare scalzi, copri cibo e bevande e guarda nel bicchiere prima di bere.', 'ape', [['Non agitare le braccia', .25], ['Niente piedi scalzi', .5], ['Guarda nel bicchiere', .85]]),
  FINE]),
'scottature-sole': E('Scottature da sole', 2, [
  S('Scottatura', ['Rossa','e *bollente*?'], 'Scottatura da sole: la pelle diventa rossa, calda e fa male. A volte te ne accorgi solo ore dopo.', 'pelle-scottata'),
  S('All\'ombra', ['Subito','all\'*ombra*.'], 'Prima di tutto, basta sole: all\'ombra o, meglio ancora, al chiuso.', 'ombra', [['Ombra', .3], ['Meglio al chiuso', .75]]),
  S('Rinfresca', ['Acqua','*fresca*.'], 'Rinfresca la pelle con spugnature di acqua fresca o tiepida, mai troppo fredda.', 'rubinetto', [['Spugnature', .3], ['Mai troppo fredda', .75]]),
  S('Bevi', ['Bevi','tanta *acqua*.'], 'Bevi molta acqua, anche nei giorni dopo: la scottatura fa perdere liquidi.', 'tazza', [['Tanta acqua', .3], ['Anche nei giorni dopo', .75]]),
  S('Crema', ['Una crema','*doposole*.'], 'Poi una crema idratante o un doposole. Per dolore e bruciore chiedi consiglio al farmacista. Non usare creme con antistaminici: con il sole possono dare reazioni sulla pelle.', 'farmacia', [['Idratante o doposole', .25], ['Chiedi al farmacista', .5], ['Niente antistaminici', .85]]),
  S('Le bolle', ['Le bolle','non si *bucano*.'], 'Se si formano bolle, non bucarle e non coprirle con bende: falle vedere al medico.', 'ustione', [['Non bucarle', .3], ['Niente bende', .55], ['Dal medico', .85]]),
  S('Quando preoccuparsi', ['Febbre,','*brividi*?'], 'Vai dal medico se la scottatura è molto estesa, se compaiono febbre, brividi, mal di testa, nausea o vomito, e sempre se a scottarsi è un bambino piccolo o una persona fragile.', 'medico', [['Molto estesa', .2], ['Febbre o vomito', .5], ['Bambino o persona fragile', .85]]),
  S('Previeni', ['Il sole','si prende *piano*.'], 'Esponiti poco alla volta, meglio al mattino presto o nel tardo pomeriggio. Cappello, maglietta, occhiali da sole e crema ad alta protezione, da rimettere dopo il bagno o se sudi. Anche con le nuvole: i raggi passano lo stesso.', 'caldo-previeni', [['Poco alla volta', .15], ['Cappello e occhiali', .4], ['Crema dopo il bagno', .65], ['Anche se è nuvoloso', .9]]),
  S('Bambini piccoli', ['Sotto i 6 mesi,','*mai* al sole.'], 'I bambini sotto i sei mesi non vanno mai al sole diretto, e per loro niente creme solari: tienili sempre all\'ombra.', 'ombra', [['Mai al sole diretto', .35], ['Niente crema solare', .75]],
    sub='I bambini sotto i 6 mesi non vanno mai al sole diretto, e per loro niente creme solari: tienili sempre all\'ombra.'),
  FINE]),
'meduse-tracine': E('Meduse e tracine', 3, [
  S('Al mare', ['Al mare,','*brucia*!'], 'Medusa o tracina: al mare una puntura fa male, ma sai già cosa fare.', 'medusa'),
  S('Esci dall\'acqua', ['Calma, esci','dall\'*acqua*.'], 'Se ti tocca una medusa, resta calmo ed esci dall\'acqua. Se sei lontano dalla riva, chiedi aiuto.', 'riva', [['Calma', .3], ['Lontano? Chiedi aiuto', .75]]),
  S('I tentacoli', ['Via i resti,','*senza* toccarli.'], 'Togli i resti dei tentacoli senza toccarli con le mani, per esempio con una tessera rigida.', 'medusa-tessera', [['Mai a mani nude', .3], ['Tessera rigida', .75]]),
  S('Acqua di mare', ['Acqua di mare,','*non* dolce.'], 'Sciacqua con acqua di mare, non con acqua dolce: potrebbe far uscire altro liquido urticante.', 'mare', [['Acqua di mare', .3], ['Niente acqua dolce', .75]]),
  S('Il freddo', ['Impacco','*freddo*.'], 'Poi metti un impacco freddo, senza ghiaccio a contatto con la pelle. In farmacia c\'è un gel al cloruro di alluminio che dà sollievo. E per qualche giorno, niente sole su quella pelle.', 'impacco-freddo', [['Impacco freddo', .25], ['Gel dalla farmacia', .55], ['Niente sole', .85]]),
  S('Niente rimedi', ['Niente','*rimedi* strani.'], 'Non grattare e non strofinare con sabbia o sassi. Niente ammoniaca, urina o alcol.', 'no-rimedi', [['Non strofinare', .3], ['Niente ammoniaca', .7]]),
  S('Quando chiamare', ['Sta male?','*112*.'], 'Chiama '+U12+' se compaiono fatica a respirare, rossore o gonfiore che si allargano, pallore, sudore, vomito, vertigini o confusione.', 'telefono', [['Fatica a respirare', .2], ['Gonfiore che si allarga', .45], ['Confusione', .75], ['Chiama il 112', .9, 1]],
    sub='Chiama il 112 se compaiono fatica a respirare, rossore o gonfiore che si allargano, pallore, sudore, vomito, vertigini o confusione.'),
  S('La tracina', ['Tracina:','*caldo*, subito.'], 'La tracina è un pesce che si nasconde nella sabbia, dove l\'acqua è bassa. Se la pesti, il piede fa malissimo. Il suo veleno si rovina con il calore.', 'tracina', [['Nascosta nella sabbia', .3], ['Il calore la ferma', .8]]),
  S('Acqua calda', ['Acqua *calda*,','non bollente.'], 'Immergi subito il piede in acqua molto calda, fino a quaranta gradi: provala prima, per non scottarti. In spiaggia, intanto, appoggia il piede sulla sabbia calda. Niente ghiaccio e niente acqua fredda: peggiorano il dolore.', 'tracina-acqua', [['Fino a 40 gradi', .25], ['Sabbia calda', .55], ['Niente ghiaccio', .85]],
    sub='Immergi subito il piede in acqua molto calda, fino a 40 gradi: provala prima, per non scottarti. In spiaggia, intanto, appoggia il piede sulla sabbia calda. Niente ghiaccio e niente acqua fredda: peggiorano il dolore.'),
  S('Dal medico', ['Poi','dal *medico*.'], 'Poi fatti vedere da un medico, che valuta anche l\'antitetanica.', 'antitetanica', [['Dal medico', .3], ['Antitetanica', .75]]),
  FINE]),
'tuffi': E('Tuffi e lesioni del collo', 4, [
  S('Un tuffo', ['Un tuffo','*sbagliato*.'], 'Un tuffo di testa dove l\'acqua è bassa può causare una lesione del collo, anche gravissima, che può lasciare per sempre senza l\'uso di braccia e gambe.', 'tuffo'),
  S('Previeni', ['Prima,','di *piedi*.'], 'Non tuffarti mai dove l\'acqua è bassa, dove non vedi il fondo o dove la corrente è forte. Se non conosci il fondale, entra camminando o con un salto di piedi.', 'tuffo-piedi', [['Acqua bassa: mai', .25], ['Fondo che non vedi', .5], ['Prima di piedi', .85]]),
  S('Sospettalo', ['Dopo un tuffo,','*attenzione*.'], 'Sospetta una lesione del collo se dopo un tuffo, o una caduta dall\'alto, la persona ha dolore al collo o alla schiena, formicolii, non muove bene braccia o gambe, o non risponde.', 'non-muovere', [['Dolore al collo', .2], ['Formicolii', .45], ['Braccia o gambe deboli', .7], ['Non risponde', .9]]),
  S('Chiama', ['Bagnino','e *112*.'], 'Avverti subito il bagnino e chiama '+U12+' con il vivavoce.', 'telefono', [['Bagnino', .3], ['Chiama il 112', .75, 1]],
    sub='Avverti subito il bagnino e chiama il 112 con il vivavoce.'),
  S('Se è sveglio', ['Stai','*fermo*.'], 'Se è sveglio, digli di stare il più fermo possibile, nella posizione in cui si sente meglio. Non forzarlo mai a muoversi o a sedersi.', 'non-muovere', [['Il più fermo possibile', .35], ['Non forzarlo', .8]]),
  S('Se non risponde', ['Testa','e collo *fermi*.'], 'Se non risponde ed è a pancia in su, inginocchiati dietro la sua testa e tienila ferma con le mani, ai lati, finché arrivano i soccorsi.', 'testa-ferma', [['Dietro la testa', .3], ['Mani ai lati', .75]]),
  S('A faccia in giù', ['Il respiro','*prima* di tutto.'], 'Se è a faccia in giù e non respira, il respiro viene prima: giratelo in più persone, con delicatezza, tenendo testa, collo e corpo in linea. In acqua profonda non entrare se non sei addestrato.', 'testa-ferma', [['Girarlo in più persone', .3], ['Testa, collo e corpo in linea', .65], ['Acqua profonda: non entrare', .9]]),
  S('Non respira?', ['Non respira?','*Rianimazione*.'], 'Se non risponde e non respira normalmente, inizia subito la rianimazione: salvare la vita viene prima di tutto. Se è stato in acqua e sei formato, prima cinque soffi.', 'rcp-mini', [['Rianimazione', .35], ['Dall\'acqua: 5 soffi se sei formato', .85]],
    sub='Se non risponde e non respira normalmente, inizia subito la rianimazione: salvare la vita viene prima di tutto. Se è stato in acqua e sei formato, prima 5 soffi.'),
  S('Non spostarlo', ['Non spostarlo','*da solo*.'], 'Non sollevarlo, non mettergli cuscini o asciugamani sotto la testa e non farlo sedere: se non c\'è un pericolo, aspettate i soccorsi.', 'non-muovere', [['Non sollevarlo', .25], ['Non farlo sedere', .55], ['Aspetta i soccorsi', .85]]),
  FINE]),
'fulmini': E('Temporali e fulmini', 5, [
  S('Tuoni', ['Senti tuonare?','*Al riparo*.'], 'Se senti i tuoni, anche lontani, il temporale è a pochi chilometri o più vicino: sei già in pericolo. Mettiti subito al riparo.', 'fulmine'),
  S('Il riparo', ['Un edificio','o l\'*auto*.'], 'Il posto più sicuro è un edificio. Se non c\'è, l\'automobile, con portiere e finestrini chiusi. Prima di uscire, aspetta almeno trenta minuti dall\'ultimo tuono.', 'fulmine-riparo', [['Edificio', .2], ['Auto chiusa', .5], ['30 minuti dall\'ultimo tuono', .85]],
    sub='Il posto più sicuro è un edificio. Se non c\'è, l\'automobile, con portiere e finestrini chiusi. Prima di uscire, aspetta almeno 30 minuti dall\'ultimo tuono.'),
  S('All\'aperto', ['Lontano da','*alberi* e pali.'], 'Se non puoi ripararti, stai lontano da alberi isolati, pali e tralicci, e non essere tu il punto più alto. Allontanati dall\'acqua e da reti e ringhiere di metallo.', 'fulmine', [['Niente alberi isolati', .25], ['Non il punto più alto', .5], ['Via dall\'acqua', .8]]),
  S('Oggetti a punta', ['Giù ombrelli','e *canne*.'], 'Liberati di ombrelli, ombrelloni e canne da pesca. Orologio e chiavi, invece, non attirano i fulmini.', 'fulmine', [['Ombrelli e canne', .35], ['Chiavi: nessun problema', .8]]),
  S('Piedi uniti', ['Piedi','*uniti*.'], 'Se resti all\'aperto, tieni i piedi uniti e non sederti né sdraiarti per terra. In gruppo non tenetevi per mano e state ad almeno dieci metri l\'uno dall\'altro.', 'fulmine-gruppo', [['Piedi uniti', .25], ['Non sdraiarti', .5], ['In gruppo: 10 metri', .85]],
    sub='Se resti all\'aperto, tieni i piedi uniti e non sederti né sdraiarti per terra. In gruppo non tenetevi per mano e state ad almeno 10 metri l\'uno dall\'altro.'),
  S('Si può toccare', ['Soccorrilo','*subito*.'], 'Se una persona è colpita da un fulmine, il suo corpo non resta carico di elettricità: puoi toccarla e aiutarla subito, se lì sei al sicuro.', 'sicurezza', [['Non resta carico', .35], ['Aiutala subito', .8]]),
  S('Chiama', ['Chiama','il *112*.'], 'Chiama subito '+U12+' con il vivavoce e guarda se respira normalmente.', 'telefono', [['Chiama il 112', .35, 1], ['Respira normalmente?', .8]],
    sub='Chiama subito il 112 con il vivavoce e guarda se respira normalmente.'),
  S('Non respira?', ['Non respira?','*Rianimazione*.'], 'Se non risponde e non respira normalmente, inizia subito le compressioni e fatti portare un defibrillatore.', 'rcp-mini', [['Compressioni', .35], ['Defibrillatore', .8]]),
  S('Anche se si riprende', ['Va visto','in *ospedale*.'], 'Anche se si riprende, il fulmine è una scarica elettrica: le ustioni da elettricità vanno sempre fatte vedere ai sanitari.', 'ustione', [['Scarica elettrica', .3], ['Sempre dai sanitari', .8]]),
  FINE]),
'morsi-animali': E('Morsi di cane e gatto', 6, [
  S('Un morso', ['Un morso','va *lavato*.'], 'Un morso di cane o di gatto, anche piccolo, si infetta facilmente. La prima cosa è lavarlo bene.', 'morso-cane'),
  S('Sicurezza', ['Prima,','*allontanati*.'], 'Prima di tutto, allontana te e la persona morsa dall\'animale, senza metterti in pericolo.', 'sicurezza', [['Lontano dall\'animale', .35], ['Senza rischi per te', .8]]),
  S('Se sanguina', ['Se sanguina,','*premi*.'], 'Se sanguina, premi con una garza o un panno pulito. Se esce tanto sangue, chiama '+U12+'.', 'premi', [['Garza e pressione', .3], ['Tanto sangue: 112', .8, 1]],
    sub='Se sanguina, premi con una garza o un panno pulito. Se esce tanto sangue, chiama il 112.'),
  S('Lava', ['Acqua corrente','e *sapone*.'], 'Lava subito la ferita sotto l\'acqua corrente, con acqua e sapone, per almeno quindici minuti. Poi disinfetta e copri con una garza pulita.', 'rubinetto', [['Acqua e sapone', .25], ['Almeno 15 minuti', .55], ['Disinfetta e copri', .85]],
    sub='Lava subito la ferita sotto l\'acqua corrente, con acqua e sapone, per almeno 15 minuti. Poi disinfetta e copri con una garza pulita.'),
  S('Dal medico', ['Il morso','va *visto*.'], 'Fallo vedere al medico e racconta che animale era. Vai al pronto soccorso se il morso è profondo, se sanguina tanto o se è sul viso o sulla testa.', 'medico', [['Racconta cosa è successo', .25], ['Profondo o sul viso', .7]]),
  S('Antitetanica', ['L\'antitetanica','è *in regola*?'], 'Se l\'ultimo richiamo dell\'antitetanica è di più di cinque anni fa, o non lo ricordi, dillo al medico il prima possibile.', 'antitetanica', [['Richiamo oltre 5 anni', .4], ['Dillo al medico', .8]],
    sub='Se l\'ultimo richiamo dell\'antitetanica è di più di 5 anni fa, o non lo ricordi, dillo al medico il prima possibile.'),
  S('Selvatici', ['Animale *selvatico*?','Subito dal medico.'], 'Se a mordere o graffiare è un animale selvatico, come una volpe o un pipistrello, o se succede all\'estero, vai subito dal medico, anche se la ferita è piccola.', 'medico', [['Volpe o pipistrello', .3], ['All\'estero', .55], ['Subito dal medico', .85]]),
  S('I giorni dopo', ['Rossa','e *calda*?'], 'Nei giorni dopo, se la ferita diventa rossa, calda, gonfia, fa sempre più male, c\'è pus o febbre, torna subito dal medico.', 'ferita-infetta', [['Rossa e gonfia', .25], ['Pus o febbre', .6], ['Torna dal medico', .85]]),
  S('Previeni', ['Bambini e animali,','*sempre* vicino.'], 'Non lasciare mai un bambino da solo con un animale, anche se è quello di casa. Non avvicinarti ad animali randagi o selvatici.', 'bimbo-cane', [['Mai bambini da soli', .35], ['Niente randagi', .8]]),
  FINE]),
'disidratazione-sport': E('Sport, caldo e disidratazione', 7, [
  S('Disidratazione', ['Sete','e *capogiri*?'], 'Si suda tanto e si beve poco: con lo sport e il caldo la disidratazione arriva prima di quanto pensi.', 'borraccia'),
  S('I segni', ['Riconosci','i *segni*.'], 'Sete, bocca secca, capogiri, mal di testa, stanchezza, poca pipì e scura: sono segni di disidratazione.', 'sudore', [['Sete e bocca secca', .2], ['Capogiri', .45], ['Pipì poca e scura', .8]]),
  S('Fermati', ['Fermati','all\'*ombra*.'], 'Fallo fermare all\'ombra o al fresco, a riposo.', 'sport-ombra', [['Stop allo sport', .3], ['Ombra e riposo', .75]]),
  S('Da bere', ['Da bere,','*niente* alcol.'], 'Dagli da bere una bevanda per sportivi, latte scremato o, se non c\'è altro, acqua. Niente alcol.', 'borraccia', [['Bevanda per sportivi', .2], ['Latte scremato', .45], ['Oppure acqua', .65], ['Niente alcol', .9]]),
  S('Solo se è sveglio', ['Solo se','è *sveglio*.'], 'Da bere solo se è ben sveglio, non ha nausea e riesce a deglutire.', 'tazza', [['Ben sveglio', .3], ['Riesce a deglutire', .75]]),
  S('Confuso?', ['Confuso?','Chiama il *112*.'], 'Chiama subito '+U12+' se è confuso, si comporta in modo strano, non risponde o perde conoscenza: può essere un colpo di calore. Intanto raffreddalo, come spiega il nostro video sul colpo di calore.', 'telefono', [['Confuso o strano', .25], ['Chiama il 112', .55, 1], ['Colpo di calore', .85]],
    sub='Chiama subito il 112 se è confuso, si comporta in modo strano, non risponde o perde conoscenza: può essere un colpo di calore. Intanto raffreddalo, come spiega il nostro video sul colpo di calore.'),
  S('Dal medico', ['Non migliora?','Dal *medico*.'], 'Chiedi un parere al medico se non migliora presto, se vomita o fa pochissima pipì, o se si tratta di un bambino o di un anziano.', 'medico', [['Non migliora', .2], ['Vomita', .45], ['Bambino o anziano', .8]]),
  S('Previeni', ['Bevi','*spesso*.'], 'Previeni: allenati con gradualità, evita lo sforzo nelle ore più calde, fai pause all\'ombra e bevi spesso.', 'caldo-previeni', [['Con gradualità', .2], ['Niente ore calde', .45], ['Pause all\'ombra', .65], ['Bevi spesso', .9]]),
  S('Bambini e anziani', ['Bambini','e *nonni*.'], 'Con il caldo controlla spesso i bambini piccoli e gli anziani e falli bere: per loro la disidratazione è più pericolosa.', 'casa-caldo', [['Controllali spesso', .35], ['Falli bere', .8]]),
  FINE]),
'occhio-corpo-estraneo': E('Qualcosa nell\'occhio', 8, [
  S('Nell\'occhio', ['Sabbia','nell\'*occhio*?'], 'Un granello di sabbia, un moscerino, la polvere: qualcosa nell\'occhio dà fastidio, ma di solito basta un po\' d\'acqua.', 'occhio-granello'),
  S('Non strofinare', ['Mai','*strofinare*.'], 'Prima regola: non strofinare l\'occhio e non toccarlo, né con le dita né con altri oggetti. Potresti graffiarlo.', 'occhio-granello', [['Non strofinare', .35], ['Niente dita', .75]]),
  S('Mani e lenti', ['Mani pulite,','via le *lenti*.'], 'Lavati le mani. Se porti le lenti a contatto, toglile.', 'lenti', [['Mani pulite', .3], ['Via le lenti', .75]]),
  S('Sciacqua', ['Acqua','*pulita*.'], 'Sciacqua l\'occhio con acqua pulita e tiepida, tenendo aperte le palpebre, con un getto delicato, finché il granello esce.', 'occhio-sciacqua', [['Acqua pulita e tiepida', .25], ['Palpebre aperte', .55], ['Getto delicato', .85]]),
  S('Conficcato', ['Conficcato?','*Non* toglierlo.'], 'Se un oggetto è conficcato nell\'occhio, non toglierlo e non toccarlo: chiama '+U12+'.', 'occhio-ferito', [['Non toglierlo', .3], ['Chiama il 112', .75, 1]],
    sub='Se un oggetto è conficcato nell\'occhio, non toglierlo e non toccarlo: chiama il 112.'),
  S('Pronto soccorso', ['Quando','al *pronto soccorso*.'], 'Vai al pronto soccorso se vede male, se il dolore è forte, se l\'occhio non si apre o sanguina, o se è stato colpito da qualcosa che arrivava veloce, come una scheggia di metallo. Non guidare: fatti accompagnare.', 'occhio-ferito', [['Vede male', .15], ['Dolore forte', .35], ['Scheggia veloce', .65], ['Non guidare', .9]]),
  S('Non passa?', ['Non passa?','*Dal medico*.'], 'Se il fastidio non passa entro un giorno, o se si tratta di un bambino, fallo vedere dal medico o dall\'oculista: anche un piccolo graffio sull\'occhio va curato.', 'medico', [['Dopo un giorno', .3], ['Bambini: sempre', .55], ['Medico o oculista', .85]]),
  S('Prodotti chimici', ['Un detersivo?','*Altra* emergenza.'], 'Se negli occhi è finito un prodotto chimico, è un\'altra emergenza: sciacqua subito, per almeno quindici minuti, come spiega il nostro video sulle sostanze chimiche negli occhi.', 'occhio-chimico', [['Sciacqua subito', .3], ['Almeno 15 minuti', .7]],
    sub='Se negli occhi è finito un prodotto chimico, è un\'altra emergenza: sciacqua subito, per almeno 15 minuti, come spiega il nostro video sulle sostanze chimiche negli occhi.'),
  FINE]),
'funghi': E('Funghi: niente rischi', 9, [
  S('Funghi', ['Funghi','*sicuri*?'], 'Raccogliere funghi è una passione d\'autunno. Ma alcuni funghi velenosi sono molto pericolosi.', 'fungo'),
  S('Il controllo', ['Prima,','il *micologo*.'], 'Prima di mangiarli, falli controllare dall\'ispettorato micologico della tua ASL. Mangia solo funghi controllati: nel dubbio, non mangiarli.', 'fungo-cesto', [['Ispettorato micologico ASL', .35], ['Nel dubbio, non mangiarli', .85]]),
  S('Niente credenze', ['Aglio e monete','*non* servono.'], 'Non fidarti delle credenze: l\'aglio o la moneta d\'argento che anneriscono non dicono se un fungo è velenoso.', 'no-rimedi', [['Niente aglio', .3], ['Niente moneta', .75]]),
  S('Raccolta e cottura', ['Cesto,','*non* plastica.'], 'Raccoglili in un cesto, non in un sacchetto di plastica. Cuocili bene e mangiane con moderazione. In gravidanza, meglio di no.', 'fungo-cesto', [['Cesto di vimini', .2], ['Cottura completa', .5], ['Niente in gravidanza', .85]]),
  S('I disturbi', ['Disturbi','*dopo* il pasto?'], 'Se dopo aver mangiato funghi compaiono disturbi, anche lievi, non aspettare che passino.', 'dolore', [['Anche se lievi', .4], ['Non aspettare', .8]]),
  S('Anche dopo ore', ['Anche dopo','*molte ore*.'], 'Attenzione: i funghi più pericolosi danno i primi disturbi anche da sei a ventiquattro ore dopo, quando il veleno è già in parte entrato in circolo.', 'telefono-ora', [['Da 6 a 24 ore', .4], ['Veleno già in circolo', .85]],
    sub='Attenzione: i funghi più pericolosi danno i primi disturbi anche da 6 a 24 ore dopo, quando il veleno è già in parte entrato in circolo.'),
  S('Chiama', ['Centro Antiveleni','o *112*.'], 'Chiama subito un Centro Antiveleni o vai al pronto soccorso. Se sta molto male, è confuso o non risponde, chiama '+U12+'.', 'cav', [['Centro Antiveleni', .25], ['Pronto soccorso', .5], ['Sta molto male: 112', .85, 1]],
    sub='Chiama subito un Centro Antiveleni o vai al pronto soccorso. Se sta molto male, è confuso o non risponde, chiama il 112.'),
  S('Gli avanzi', ['Porta','gli *avanzi*.'], 'Porta con te quello che resta dei funghi, crudi o cotti, e anche gli scarti della pulizia: servono a capire di che fungo si tratta.', 'fungo-avanzi', [['Crudi o cotti', .3], ['Anche gli scarti', .75]]),
  S('Niente latte', ['Il latte','*non* è un antidoto.'], 'Non curarti da solo: il latte non è un antidoto, e non provocare il vomito.', 'no-latte', [['Il latte non serve', .35], ['Non provocare il vomito', .8]]),
  FINE]),
'ascolto-suicidio': E('Se qualcuno pensa di farsi del male', 10, [
  S('Parlarne aiuta', ['Chiedere','*aiuta*.'], 'Se temi che qualcuno pensi di farsi del male, parlarne con lui non aumenta il rischio. Può aiutarlo.', 'ascolto-panchina'),
  S('I segnali', ['Ascolta','i *segnali*.'], 'Fai attenzione se una persona parla o scrive della morte o di farla finita, minaccia di farsi del male o sembra prepararsi a farlo.', 'ascolto', [['Parla della morte', .25], ['Minaccia di farsi del male', .55], ['Sembra prepararsi', .85]]),
  S('Chiedi', ['Come','*stai*?'], 'Avvicinati con calma, in un posto tranquillo, e chiedi: come stai? Come ti senti, e perché?', 'ascolto-tavolo', [['Con calma', .3], ['Come ti senti?', .75]]),
  S('Chiedilo', ['Chiedilo','*apertamente*.'], 'Se il dubbio resta, chiedi in modo diretto se sta pensando di togliersi la vita, e se ha già pensato a come.', 'domande', [['Domanda diretta', .4], ['Ha un piano?', .8]]),
  S('Ascolta', ['Ascolta','*senza giudicare*.'], 'Ascolta senza giudicare e senza minimizzare. Ripeti con parole tue quello che hai capito: così sente che lo hai compreso.', 'ascolto', [['Senza giudicare', .3], ['Ripeti con parole tue', .75]]),
  S('Non è solo', ['Non sei','*solo*.'], 'Ricordagli che non è solo, che si può stare meglio e che chiedere aiuto è la cosa giusta.', 'mano-spalla', [['Non sei solo', .3], ['Si può stare meglio', .75]]),
  S('Pericolo subito', ['Pericolo?','Chiama il *112*.'], 'Se ha un piano preciso o minaccia di farlo adesso, digli che chiamerai aiuto e chiama subito '+U12+'. Non lasciarlo solo finché l\'aiuto arriva, se puoi farlo senza correre rischi. Chiama '+U12+' anche se si è già fatto del male.', 'telefono', [['Piano preciso', .25], ['Chiama il 112', .55, 1], ['Non lasciarlo solo', .85]],
    sub='Se ha un piano preciso o minaccia di farlo adesso, digli che chiamerai aiuto e chiama subito il 112. Non lasciarlo solo finché l\'aiuto arriva, se puoi farlo senza correre rischi. Chiama il 112 anche se si è già fatto del male.'),
  S('Un professionista', ['Un aiuto','*professionale*.'], 'Se non c\'è un pericolo immediato, aiutalo a parlare con il suo medico, con uno specialista o con un servizio di ascolto, e offriti di accompagnarlo.', 'medico', [['Medico, specialista, ascolto', .4], ['Offriti di accompagnarlo', .85]]),
  S('Anche tu', ['E poi,','*parlane* anche tu.'], 'Stare vicino a chi soffre pesa. Dopo, parlane anche tu con qualcuno di cui ti fidi.', 'mani-strette', [['Pesa anche a te', .35], ['Parlane con qualcuno', .8]]),
  # Al posto della scheda dei corsi (parere psicologo-emergenza, 21/12/2026): un messaggio per chi guarda e sta male;
  # l'invito ai corsi va solo nel testo del post. Il numero si legge a schermo, la voce non lo detta.
  S('Stai male tu?', ['Stai male *tu*?','Parlane.'], 'Se i pensieri sono i tuoi, non restare da solo: parlane con qualcuno di cui ti fidi o chiama il Telefono Amico, ogni giorno, a ogni ora. Il numero è sullo schermo. Se sei in pericolo adesso, chiama '+U12+'.', 'telefono-amico', [['Telefono Amico 02 2327 2327 (24 ore su 24)', .45], ['Pericolo adesso: 112', .85, 1]],
    sub='Se i pensieri sono i tuoi, non restare da solo: parlane con qualcuno di cui ti fidi o chiama il Telefono Amico, ogni giorno, a ogni ora. Il numero è sullo schermo. Se sei in pericolo adesso, chiama il 112.'),
  ]),
}
