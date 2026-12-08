# Episodio 3: frasi del video e opera di ogni frase. I tempi parola per parola li scrive allinea.py in tempi.json.
TITOLO = "Perché si fa battezzare?"
SOTTO = "LA BIBBIA A PASSO LENTO · EPISODIO 3"
F = [
 ("Gesù arriva al fiume Giordano, dove Giovanni battezza.", "bruegel", None),
 ("Ma Gesù non aveva peccati. Perché si mette in fila? Andiamo a vedere, con calma.", "piero", None),
 ("Da Giovanni venivano in tanti: si facevano battezzare «confessando i loro peccati».", "bruegel", None),
 ("Quando arriva Gesù, Giovanni vuole impedirglielo: «Sono io che ho bisogno di essere battezzato da te».", "verrocchio", None),
 ("Gesù gli risponde: «Lascia fare per ora, perché conviene che adempiamo ogni giustizia».", "verrocchio", None),
 ("Papa Francesco lo spiegava così: il Messia «non ha bisogno di essere purificato; è Lui invece che purifica».", "piero2", None),
 ("Se scende nell'acqua, è per stare accanto all'uomo «fragile e peccatore».", "piero2", None),
 ("Appena uscito dall'acqua, si aprono i cieli. E una voce dice: «Questi è il Figlio mio, l'amato».", "piero", None),
 ("Anche noi siamo stati battezzati. Ma sappiamo in che giorno?", "longhi", None),
 ("Papa Francesco dava un compito: «cercate, domandate la data del Battesimo».", "longhi", None),
 ("Perché conoscerla «è conoscere una data felice».", "longhi", None),
]
# Opere di pubblico dominio da Wikimedia Commons (scaricate l'8/12/2026; file e licenza in LEGGIMI.md)
CREDITI = {
 "bruegel": "Pieter Bruegel il Vecchio, La predica di san Giovanni Battista, 1566",
 "piero": "Piero della Francesca, Battesimo di Cristo, metà del XV secolo",
 "piero2": "Piero della Francesca, Battesimo di Cristo (particolare)",
 "verrocchio": "Andrea del Verrocchio e Leonardo da Vinci, Battesimo di Cristo, 1475 circa",
 "longhi": "Pietro Longhi, Il battesimo, 1755 circa",
}
# movimento lento di ogni immagine: origine dello zoom, spostamento x e y in px
MOTO = {"bruegel":("50% 40%",-20,0), "piero":("50% 35%",0,10), "verrocchio":("50% 30%",0,-15),
        "piero2":("50% 30%",0,15), "longhi":("55% 45%",10,0)}
