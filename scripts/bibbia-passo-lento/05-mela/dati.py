# Episodio 5: frasi del video e opera di ogni frase. I tempi parola per parola li scrive allinea.py in tempi.json.
TITOLO = "Era davvero una mela?"
SOTTO = "LA BIBBIA A PASSO LENTO · EPISODIO 5"
F = [
 ("Adamo, Eva e la mela: un'immagine che conosciamo tutti.", "cranach", None),
 ('Ma la Genesi parla davvero di una mela? Andiamo a vedere, con calma.', "cranach", None),
 ("Il testo parla soltanto dell'«albero della conoscenza del bene e del male».", "albero", None),
 ('E poi dice che la donna «prese del suo frutto e ne mangiò». Un frutto, non una mela.', "eva", None),
 ('La mela arriva molto dopo, nei dipinti del Medioevo: forse perché «pomum», in latino frutto, in francese antico divenne «mela».', "adamo", None),
 ("L'unica pianta chiamata per nome nel racconto è il fico: con le sue foglie Adamo ed Eva si fanno delle cinture.", "domenichino", None),
 ("Poi si nascondono. E Dio chiama l'uomo: «Dove sei?».", "domenichino", None),
 ("Papa Francesco disse che «Adamo, dove sei?» è «la prima domanda che Dio rivolge all'uomo dopo il peccato».", "dio", None),
 ('E che Dio la rivolge «anche a noi».', "dio", None),
 ("Poco dopo Dio dice all'uomo: «polvere tu sei e in polvere ritornerai». Un'eco di queste parole la sentiamo il Mercoledì delle Ceneri.", "masaccio", None),
 ('La Quaresima comincia così: Dio che ci cerca, anche quando ci nascondiamo.', "masaccio", None),
]
# Opere di pubblico dominio da Wikimedia Commons (scaricate l'8/12/2026; file e licenza in LEGGIMI.md)
CREDITI = {
 "cranach": "Lucas Cranach il Vecchio, Adamo ed Eva, 1526",
 "albero": "Lucas Cranach il Vecchio, Adamo ed Eva, 1526",
 "eva": "Lucas Cranach il Vecchio, Adamo ed Eva, 1526",
 "adamo": "Albrecht Dürer, Adamo, 1507",
 "domenichino": "Domenichino, Il rimprovero di Adamo ed Eva, 1626",
 "dio": "Domenichino, Il rimprovero di Adamo ed Eva, 1626",
 "masaccio": "Masaccio, Cacciata dal Paradiso terrestre, 1424-1428",
}
MOTO = {"cranach":("40% 35%",0,10), "albero":("50% 40%",0,-10), "eva":("50% 60%",0,10),
        "adamo":("60% 30%",-10,0), "domenichino":("45% 50%",10,0), "dio":("55% 35%",0,10), "masaccio":("50% 40%",0,10)}
