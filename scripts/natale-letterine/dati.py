# Le letterine di Natale: frasi del video e immagine di ogni frase. I tempi parola per parola li scrive allinea.py in tempi.json.
# «~» in fondo a una parola: spazio indivisibile con la parola dopo nei sottotitoli (niente parola sola a capo)
TITOLO = 'Caro Babbo Natale'
SOTTO = 'LE LETTERINE DI NATALE'
F = [
 ('«Caro Babbo Natale, quest’anno ti scrivo~ dall’ospedale.', 'lettera', None),
 ('Di notte la mamma crede che io dorma. Ma io la sento piangere, piano~ piano.', 'mani', None),
 ('Io non voglio tanti regali. Voglio solo guarire, e tornare a~ casa.', 'mani', None),
 ('Fai guarire anche Matteo, il mio amico del letto accanto. Lui ha paura del~ buio.', 'lettera', None),
 ('Se ti avanza un posto nella slitta, anche un trenino piccolo piccolo. Ma solo se~ avanza.', 'lettera', None),
 ('Ti lascio la finestra aperta, così mi~ trovi.»', 'lettera', None),
 ('«Caro Babbo Natale, a me non portare~ niente.', 'sogno', None),
 ('Porta un lavoro al mio papà, così la mamma torna a~ sorridere.', 'sogno', None),
 ('E se puoi, una bambola. Anche usata va~ bene.»', 'sogno-vicino', None),
 ('I bambini chiedono prima per gli altri. E~ solo alla fine, sottovoce, qualcosa per~ sé.', 'albero', None),
 ('In questi giorni di festa, non dimentichiamo~ nessuno.', 'albero', None),
 ('Chi ha di più può donare a chi ha di meno: un dono, una visita, una~ telefonata.', 'regalo', None),
 ('Con il Centro di Ascolto e il Banco Alimentare siamo accanto alle famiglie in~ difficoltà.', 'regalo', None),
 ('E tu, sei pronto a fare la tua~ parte?', 'abbraccio', None),
 ('Buon Natale dalla Misericordia di~ Ariccia.', 'abbraccio', None),
]
# Etichette delle letterine: testo, prima e ultima frase (indici di F)
LETTERE = [('Lettera n. 1', 0, 5), ('Lettera n. 2', 6, 8)]
# Immagini illustrative: non ritraggono persone o situazioni reali della Misericordia (elenco e licenze in LEGGIMI.md)
CREDITI = {k: 'Immagine illustrativa' for k in ['lettera', 'mani', 'sogno', 'sogno-vicino', 'albero', 'regalo', 'abbraccio']}
MOTO = {'lettera': ('40% 30%', 0, 10), 'mani': ('50% 40%', 0, 8), 'sogno-vicino': ('50% 50%', -8, 0),
        'sogno': ('45% 40%', 10, 0), 'albero': ('50% 30%', 0, 15), 'regalo': ('50% 30%', 0, 10), 'abbraccio': ('50% 20%', 0, 10)}
