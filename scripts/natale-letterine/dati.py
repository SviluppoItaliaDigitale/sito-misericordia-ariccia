# Le letterine di Natale: frasi del video e immagine di ogni frase. I tempi parola per parola li scrive allinea.py in tempi.json.
# «~» in fondo a una parola: spazio indivisibile con la parola dopo nei sottotitoli (niente parola sola a capo)
TITOLO = 'Caro Babbo Natale'
SOTTO = 'LE LETTERINE DI NATALE'
F = [
 ('«Caro Babbo Natale, quest’anno ti chiedo una cosa sola: voglio~ guarire.»', 'lettera', None),
 ('Poi, in fondo al foglio, scritto piccolo~ piccolo:', 'lettera', None),
 ('«E se ti avanza un posto nella slitta, anche un~ trenino.»', 'lettera', None),
 ('C’è chi questo Natale lo passerà in ospedale, stretto al suo~ orsacchiotto.', 'ospedale', None),
 ('E c’è chi lo passerà in una casa dove i soldi non bastano per i~ regali.', 'finestra', None),
 ('«Caro Babbo Natale, porta un lavoro al mio papà, così la mamma torna a~ sorridere.»', 'sola', None),
 ('«E, se puoi, una bambola anche per~ me.»', 'sola', None),
 ('I bambini chiedono prima per gli altri. E~ solo alla fine, quasi sottovoce, qualcosa per~ sé.', 'sogno', None),
 ('Noi non siamo Babbo Natale. Ma quelle letterine le conosciamo~ bene.', 'albero', None),
 ('Con il Centro di Ascolto e il Banco Alimentare siamo accanto alle famiglie in~ difficoltà.', 'albero', None),
 ('Questo Natale, guardati~ intorno.', 'regalo', None),
 ('Un bambino che aspetta un sorriso, una visita, un piccolo dono, forse abita vicino a~ te.', 'regalo', None),
 ('Puoi essere tu la risposta alla sua~ letterina.', 'regalo', None),
 ('Buon Natale dalla Misericordia di~ Ariccia.', 'abbraccio', None),
]
# Immagini illustrative: non ritraggono persone o situazioni reali della Misericordia (elenco e licenze in LEGGIMI.md)
CREDITI = {k: 'Immagine illustrativa' for k in ['lettera', 'ospedale', 'finestra', 'sola', 'sogno', 'albero', 'regalo', 'abbraccio']}
MOTO = {'lettera': ('40% 30%', 0, 10), 'ospedale': ('50% 25%', -10, 0), 'finestra': ('50% 15%', 0, 10), 'sola': ('55% 40%', 0, 0),
        'sogno': ('45% 40%', 10, 0), 'albero': ('50% 30%', 0, 15), 'regalo': ('50% 30%', 0, 10), 'abbraccio': ('50% 20%', 0, 10)}
