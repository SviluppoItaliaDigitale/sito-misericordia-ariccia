# Le letterine di Natale: frasi del video e immagine di ogni frase. I tempi parola per parola li scrive allinea.py in tempi.json.
# «~» in fondo a una parola: spazio indivisibile con la parola dopo nei sottotitoli (niente parola sola a capo)
TITOLO = 'Caro Babbo Natale'
SOTTO = 'LE LETTERINE DI NATALE'
F = [
 ('«Caro Babbo Natale, quest’anno ti scrivo~ dall’ospedale.', 'lettera', None),
 ('Di notte la mamma crede che io dorma. Ma io la sento piangere, piano~ piano.', 'dorme', None),
 ('Io non voglio tanti regali. Voglio solo guarire, e tornare a~ casa.', 'dorme', None),
 ('Fai guarire anche Matteo, il mio amico del letto accanto. Lui ha paura del~ buio.', 'lettera', None),
 ('Se ti avanza un posto nella slitta, anche un trenino piccolo piccolo. Ma solo se~ avanza.', 'lettera', None),
 ('Ti lascio la finestra aperta, così mi~ trovi.»', 'lettera', None),
 ('C’è chi questo Natale lo passerà in ospedale. E chi in una casa dove i soldi non~ bastano.', 'ospedale', None),
 ('Lì una bambina scrive: «A me non portare niente. Porta un lavoro al mio~ papà.»', 'sogno', None),
 ('I bambini chiedono prima per gli altri. E~ solo alla fine, sottovoce, qualcosa per~ sé.', 'sola', None),
 ('In questi giorni di festa, non dimentichiamo~ nessuno.', 'albero', None),
 ('Chi ha di più può donare a chi ha di meno: un dono, una visita, una~ telefonata.', 'regalo', None),
 ('Con il Centro di Ascolto e il Banco Alimentare siamo accanto alle famiglie in~ difficoltà.', 'regalo', None),
 ('E tu, sei pronto a fare la tua~ parte?', 'abbraccio', None),
 ('Buon Natale dalla Misericordia di~ Ariccia.', 'abbraccio', None),
]
# Immagini illustrative: non ritraggono persone o situazioni reali della Misericordia (elenco e licenze in LEGGIMI.md)
CREDITI = {k: 'Immagine illustrativa' for k in ['lettera', 'dorme', 'ospedale', 'finestra', 'sola', 'sogno', 'albero', 'regalo', 'abbraccio']}
MOTO = {'lettera': ('40% 30%', 0, 10), 'dorme': ('35% 70%', 0, -8), 'ospedale': ('50% 25%', -10, 0), 'finestra': ('50% 15%', 0, 10), 'sola': ('55% 40%', 0, 0),
        'sogno': ('45% 40%', 10, 0), 'albero': ('50% 30%', 0, 15), 'regalo': ('50% 30%', 0, 10), 'abbraccio': ('50% 20%', 0, 10)}
