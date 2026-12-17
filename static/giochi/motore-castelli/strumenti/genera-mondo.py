#!/usr/bin/env python3
"""Genera dati/mondo.json dai dati del cartografo (dati/sorgente/mondo_castelli.json, OSM ODbL, verificati il 17/12/2026).
Ciò che il file del cartografo non ha (boschi, strade bianche, punto di prelievo di prova, zone di prova, raggio dei paesi)
resta PROVVISORIO e marcato come tale nel risultato. Uso: python3 strumenti/genera-mondo.py"""
import json, os
qui = os.path.dirname(os.path.abspath(__file__))
S = json.load(open(os.path.join(qui, '..', 'dati', 'sorgente', 'mondo_castelli.json')))
L = json.load(open(os.path.join(qui, '..', 'dati', 'sorgente', 'laghi_calc.json')))
P = S['punti']

# parametri del motore per paese (raggio in metri di gioco, semaforo, grande): scelte di gioco, non dati cartografici
PAESI = [('ariccia', 'Ariccia', 'Ariccia', 85, True, True), ('albano', 'Albano Laziale', 'Albano Laziale', 90, True, True),
         ('castel-gandolfo', 'Castel Gandolfo', 'Castel Gandolfo', 60, False, False), ('genzano', 'Genzano di Roma', 'Genzano di Roma', 85, True, True),
         ('nemi', 'Nemi', 'Nemi', 50, False, False), ('lanuvio', 'Lanuvio', 'Lanuvio', 60, False, False), ('marino', 'Marino', 'Marino', 80, True, True),
         ('rocca-di-papa', 'Rocca di Papa', 'Rocca di Papa', 60, False, False), ('frascati', 'Frascati', 'Frascati', 80, True, True),
         ('velletri', 'Velletri', 'Velletri', 85, True, True)]
comuni = []
for id_, nome, chiave, r, sem, gr in PAESI:
    p = P[chiave]
    comuni.append({'id': id_, 'nome': nome, 'lat': p['lat'], 'lon': p['lon'], 'quota': p['quota_eudem25m'], 'raggio': r, 'semaforo': sem, 'grande': gr})

LIM = {'lat_min': 41.655, 'lat_max': 41.830, 'lon_min': 12.625, 'lon_max': 12.800}
def dentro(q): return LIM['lat_min'] <= q[0] <= LIM['lat_max'] and LIM['lon_min'] <= q[1] <= LIM['lon_max']

NOMI = {  # nomi neutri: nessuna sigla (indicazione del cartografo: «Via dei Laghi» senza sigla)
 'SS7 Appia Nuova (Albano-Ariccia-Genzano-Velletri)': ('appia-nuova', 'Via Appia Nuova'),
 'SS216 (Marino-Castel Gandolfo-Albano)': ('marino-albano', 'Strada Marino-Castel Gandolfo-Albano'),
 'Marino-Rocca di Papa (Via dei Laghi / SR218)': ('marino-rocca', 'Collegamento Marino-Rocca di Papa'),
 'Rocca di Papa-Nemi (SR218 / Via dei Laghi)': ('rocca-nemi', 'Via dei Laghi'),
 'Nemi-Genzano (SP76d Via Nemorense)': ('nemi-genzano', 'Via Nemorense'),
 'Marino-Frascati (SR218/SS216)': ('marino-frascati', 'Collegamento Marino-Frascati'),
 'Frascati-Rocca di Papa (SR218)': ('frascati-rocca', 'Collegamento Frascati-Rocca di Papa'),
 'Genzano-Lanuvio (SP95a Via Appia Vecchia)': ('genzano-lanuvio', 'Via Appia Vecchia'),
 'Lanuvio-Velletri (SP95a/SP85a Via Appia Vecchia)': ('lanuvio-velletri', 'Via Appia Vecchia'),
 'Ariccia-Ospedale dei Castelli (verso Via Nettunense SR207)': ('ariccia-ospedale', 'Strada Ariccia-Ospedale dei Castelli'),
 'Via Nettunense SR207 (da Cecchina a sud oltre l\'Ospedale dei Castelli)': ('nettunense', 'Via Nettunense'),
}
strade = []
for k, v in S['strade'].items():
    id_, nome = NOMI[k]
    pts = []
    for q in v['punti_latlon']:
        if not dentro(q): break      # il gioco finisce al bordo della mappa
        pts.append(q)
    if len(pts) >= 2:
        strade.append({'id': id_, 'nome': nome, 'tipo': 'asfalto', 'curve': False, 'punti': pts})

# strade bianche: PROVVISORIE (nel file del cartografo ci sono solo indicazioni di densita), fra Genzano, Lanuvio e Nemi
g = P['Genzano di Roma']; a = P['Ariccia']; l = P['Lanuvio']; n = P['Nemi']
strade += [
 {'id': 'bianca-a', 'nome': 'Strada bianca A (PROVVISORIA)', 'tipo': 'bianca', 'punti': [[a['lat'], a['lon']], [41.7130, 12.6830], [41.7100, 12.6880], [g['lat'], g['lon']]]},
 {'id': 'bianca-b', 'nome': 'Strada bianca B (PROVVISORIA)', 'tipo': 'bianca', 'punti': [[l['lat'], l['lon']], [41.6850, 12.7080], [41.6990, 12.7040], [g['lat'], g['lon']]]},
 {'id': 'bianca-c', 'nome': 'Sentiero C (PROVVISORIO)', 'tipo': 'bianca', 'stretta': True, 'punti': [[g['lat'], g['lon']], [41.7110, 12.7010], [41.7160, 12.7080], [n['lat'], n['lon']]]},
]

laghi = [
 {'id': 'lago-albano', 'nome': 'Lago di Albano', 'lat': L['albano']['centro'][0], 'lon': L['albano']['centro'][1], 'raggio_m': L['albano']['raggio_equiv_m'], 'profondita_m': 9, 'quota': P['Lago di Albano (centro)']['quota_eudem25m']},
 {'id': 'lago-nemi', 'nome': 'Lago di Nemi', 'lat': L['nemi']['centro'][0], 'lon': L['nemi']['centro'][1], 'raggio_m': L['nemi']['raggio_equiv_m'], 'profondita_m': 6, 'quota': P['Lago di Nemi (centro)']['quota_eudem25m']},
]
# boschi: PROVVISORI (rettangoli indicativi, nessun dato di uso del suolo nel file del cartografo)
boschi = [
 {'id': 'bosco-monte', 'poligono': [[41.7560, 12.7230], [41.7560, 12.7480], [41.7380, 12.7480], [41.7380, 12.7230]]},
 {'id': 'bosco-ariccia', 'poligono': [[41.7160, 12.6800], [41.7160, 12.6930], [41.7060, 12.6930], [41.7060, 12.6800]]},
 {'id': 'bosco-lanuvio', 'poligono': [[41.6900, 12.6750], [41.6900, 12.7100], [41.6600, 12.7100], [41.6600, 12.6750]]},
 {'id': 'bosco-albano', 'poligono': [[41.7200, 12.6380], [41.7200, 12.6520], [41.7050, 12.6520], [41.7050, 12.6380]]},
 {'id': 'bosco-velletri', 'poligono': [[41.7050, 12.7550], [41.7050, 12.7800], [41.6900, 12.7800], [41.6900, 12.7550]]},
]
def pt(id_, tipo, nome, chiave, extra=None):
    d = {'id': id_, 'tipo': tipo, 'nome': nome, 'lat': P[chiave]['lat'], 'lon': P[chiave]['lon']}
    if extra: d.update(extra)
    return d
sede_pc = 'Sede Gruppo PC Genzano (Via Sicilia 13)'
punti = [
 pt('sede-misericordia', 'sede', 'Sede della Misericordia', 'Sede Misericordia (Piazzale Aldo Moro)'),
 pt('sede-gruppo-pc', 'sede', 'Sede del Gruppo di Protezione Civile', sede_pc),
 pt('ospedale-castelli', 'ospedale', 'Ospedale dei Castelli (pronto soccorso)', 'Ospedale dei Castelli'),
 pt('ospedale-marino', 'ospedale', 'Ospedale San Giuseppe, Marino (pronto soccorso)', 'Ospedale San Giuseppe Marino'),
 pt('ospedale-frascati', 'ospedale', 'Ospedale San Sebastiano, Frascati (pronto soccorso)', 'Ospedale San Sebastiano Frascati'),
 pt('ospedale-velletri', 'ospedale', 'Ospedale Paolo Colombo, Velletri (pronto soccorso)', 'Ospedale Colombo Velletri'),
 {'id': 'prelievo-prova', 'tipo': 'casa', 'nome': 'Punto di prelievo (PROVA, posizione inventata)', 'lat': 41.7160, 'lon': 12.6760},
 {'id': 'zona-fumo-prova', 'tipo': 'zona', 'nome': 'Zona di prova fumo', 'lat': 41.71816, 'lon': 12.67905},
 {'id': 'zona-acqua-prova', 'tipo': 'zona', 'nome': 'Zona di prova acqua', 'lat': 41.71683, 'lon': 12.68425},
]
# quote aggiuntive (solo per la forma del terreno): l'ospedale sta molto più in basso dei paesi
quote_extra = [{'lat': P['Ospedale dei Castelli']['lat'], 'lon': P['Ospedale dei Castelli']['lon'], 'quota': P['Ospedale dei Castelli']['quota_eudem25m']}]

out = {
 'provvisorio': True,
 'nota': 'Centri dei paesi, laghi, sedi, ospedali e tracciati stradali da dati OpenStreetMap verificati il 17/12/2026 (parere del cartografo). Restano PROVVISORI: boschi, strade bianche, punto di prelievo e zone di prova, raggio e struttura dei paesi in miniatura. Generato da strumenti/genera-mondo.py: non si modifica a mano.',
 'attribuzione': S['attribuzione'], 'data_verifica': S['data_verifica'],
 'distanze_dichiarate': 'Mappa stilizzata in scala ridotta: le distanze sono accorciate.',
 'origine': {'lat': 41.7250, 'lon': 12.6900}, 'scala_distanze': 0.25, 'scala_quote': 0.35, 'collegamento_paesi_m': 220,
 'limiti_geo': LIM,
 'palette': {'campo': '#9cbf72', 'campo2': '#b3c97d', 'bosco': '#3f7036', 'urbano': '#c9c4b4', 'fondo_lago': '#2d6f95',
   'casa': ['#e8dcc4', '#d9c9a8', '#efe6d2', '#d2b894', '#e3d0b4'], 'tetto': ['#a5503a', '#b45f45', '#8f4533']},
 'comuni': comuni, 'quote_extra': quote_extra, 'strade': strade, 'laghi': laghi, 'boschi': boschi, 'punti': punti,
}
json.dump(out, open(os.path.join(qui, '..', 'dati', 'mondo.json'), 'w'), indent=1, ensure_ascii=False)
print('mondo.json:', len(comuni), 'paesi,', len(strade), 'strade,', len(punti), 'punti')
