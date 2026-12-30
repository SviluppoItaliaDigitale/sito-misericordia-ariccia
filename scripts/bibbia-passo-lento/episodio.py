#!/usr/bin/env python3
"""La Bibbia a passo lento: sceglie il prossimo argomento e la data, prepara la cartella dell'episodio, controlla il calendario.
Un episodio a settimana, il sabato (vigilia della domenica); argomenti in catalogo.yaml, mai ripetuti: un argomento è fatto
quando una news ha `bibbia_argomento: <id>`. Procedura completa: docs/bibbia-passo-lento.md.

Uso (dalla radice del repository):
  python3 scripts/bibbia-passo-lento/episodio.py prossimo [--giorni 35]   sabati scoperti e argomento consigliato per ognuno
  python3 scripts/bibbia-passo-lento/episodio.py nuovo ID AAAA-MM-GG       crea la cartella NN-ID dal modello dell'ultimo episodio
  python3 scripts/bibbia-passo-lento/episodio.py stato [--giorni 21] [--minimo 10] [--corpo FILE]
        esce con 1 se un sabato entro --giorni non ha l'episodio o se restano meno di --minimo argomenti (per la issue)
  python3 scripts/bibbia-passo-lento/episodio.py controlla                 catalogo e news coerenti (esce con 1 se no)
  python3 scripts/bibbia-passo-lento/episodio.py prova                     prova delle date liturgiche e della scelta
"""
import argparse, datetime as dt, re, shutil, sys
from pathlib import Path
import yaml

RADICE = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(RADICE / 'scripts'))
from anno_grafica import anno as anno_grafica
CARTELLA = RADICE / 'scripts' / 'bibbia-passo-lento'
NEWS = RADICE / 'content' / 'news'
INIZIO = dt.date(2026, 12, 7)          # prima uscita della serie: prima di questa data non si cercano buchi
LIBRI_NT = {'Mt', 'Mc', 'Lc', 'Gv', 'At', 'Rm', '1Cor', '2Cor', 'Gal', 'Ef', 'Fil', 'Col', '1Ts', '2Ts', '1Tm', '2Tm',
            'Tt', 'Fm', 'Eb', 'Gc', '1Pt', '2Pt', '1Gv', '2Gv', '3Gv', 'Gd', 'Ap'}
PERIODI = {'avvento', 'natale', 'quaresima', 'pasqua'}
FESTE = {'palme', 'pasqua', 'ascensione', 'pentecoste'}


def oggi():
    return dt.datetime.now(dt.timezone(dt.timedelta(hours=1))).date()  # basta il giorno italiano, anche con l'ora legale


def pasqua(anno):  # calcolo gregoriano (algoritmo anonimo di Meeus/Jones/Butcher)
    a, b, c = anno % 19, anno // 100, anno % 100
    d, e = b // 4, b % 4
    g = (8 * b + 13) // 25
    h = (19 * a + b - d - g + 15) % 30
    i, k = c // 4, c % 4
    l = (32 + 2 * e + 2 * i - h - k) % 7
    m = (a + 11 * h + 22 * l) // 451
    mese = (h + l - 7 * m + 114) // 31
    return dt.date(anno, mese, (h + l - 7 * m + 114) % 31 + 1)


def periodo(giorno):
    """Tempo liturgico (rito romano, calendario italiano) di un giorno: avvento, natale, quaresima, pasqua o ordinario."""
    a = giorno.year
    p = pasqua(a)
    if p - dt.timedelta(days=46) <= giorno < p:
        return 'quaresima'
    if p <= giorno <= p + dt.timedelta(days=49):
        return 'pasqua'
    natale = dt.date(a, 12, 25)
    avvento = natale - dt.timedelta(days=natale.weekday() + 1 + 21)  # quarta domenica prima di Natale
    if avvento <= giorno < natale:
        return 'avvento'
    if giorno >= natale:
        return 'natale'
    epif = dt.date(a, 1, 6)  # Battesimo del Signore: domenica dopo l'Epifania (lunedì 7 se il 6 è domenica)
    batt = epif + dt.timedelta(days=1 if epif.weekday() == 6 else 6 - epif.weekday())
    return 'natale' if giorno <= batt else 'ordinario'


def festa(giorno):
    """Domeniche che hanno un argomento riservato (campo `festa` del catalogo): palme, pasqua, ascensione, pentecoste."""
    p = pasqua(giorno.year)
    return {p - dt.timedelta(days=7): 'palme', p: 'pasqua', p + dt.timedelta(days=42): 'ascensione',
            p + dt.timedelta(days=49): 'pentecoste'}.get(giorno)


def testamento(rif):
    libro = rif.split()[0]
    return 'NT' if libro in LIBRI_NT else 'AT'


def catalogo():
    dati = yaml.safe_load((CARTELLA / 'catalogo.yaml').read_text(encoding='utf-8'))
    return dati['argomenti']


def episodi():
    """News della serie: {id: (data, file)} più l'elenco delle news senza id."""
    fatti, senza = {}, []
    for f in sorted(NEWS.glob('*.md')):
        testo = f.read_text(encoding='utf-8')
        fm = testo.split('---', 2)[1] if testo.startswith('---') else ''
        m = re.search(r'^bibbia_argomento:\s*"?([a-z0-9-]+)"?\s*$', fm, re.M)
        if not m:
            if 'bibbia-passo-lento' in f.name:
                senza.append(f.name)
            continue
        d = re.search(r'^date:\s*"?(\d{4}-\d{2}-\d{2})', fm, re.M)
        fatti.setdefault(m.group(1), []).append((dt.date.fromisoformat(d.group(1)), f.name))
    return fatti, senza


def settimana(d):
    return d - dt.timedelta(days=d.weekday())


def sabati_scoperti(fatti, dal, giorni):
    coperte = {settimana(d) for v in fatti.values() for d, _ in v}
    s = dal + dt.timedelta(days=(5 - dal.weekday()) % 7)
    fuori = []
    while s <= dal + dt.timedelta(days=giorni):
        if s >= INIZIO and settimana(s) not in coperte:
            fuori.append(s)
        s += dt.timedelta(days=7)
    return fuori


def scegli(liberi, data, ultimo_testamento):
    domenica = data + dt.timedelta(days=1)
    per = periodo(domenica)  # il periodo della domenica dopo l'uscita
    f = festa(domenica)
    riservati = [a for a in liberi if f and a.get('festa') == f]
    if riservati:
        return riservati[0], f'{per}, {f}'
    liberi = [a for a in liberi if not a.get('festa')]  # gli argomenti di una festa aspettano quella domenica
    adatti = [a for a in liberi if a.get('periodo') == per] if per in PERIODI else []
    if not adatti:
        adatti = [a for a in liberi if not a.get('periodo')]
    if not adatti:
        adatti = list(liberi)
    altro = [a for a in adatti if testamento(a['rif']) != ultimo_testamento]
    return (altro or adatti)[0] if adatti else None, per


def liberi_e_ultimo(arg, fatti):
    liberi = [a for a in arg if a['id'] not in fatti]
    usciti = sorted((d, i) for i, v in fatti.items() for d, _ in v)
    per_id = {a['id']: a for a in arg}
    ultimo = testamento(per_id[usciti[-1][1]]['rif']) if usciti and usciti[-1][1] in per_id else None
    return liberi, ultimo


def anno_episodio(cartella='.'):
    """Anno della cornice di un episodio (30/12/2026): quello della data della sua news; se la news non c'è ancora,
    DATA_USCITA di dati.py, che scrive «nuovo»; altrimenti l'anno corrente a Roma. Lo chiama rendi.py."""
    cartella = Path(cartella).resolve()
    fatti, _ = episodi()
    data = min((d for d, _ in fatti.get(re.sub(r'^\d\d-', '', cartella.name), [])), default=None)
    if not data and (m := re.search(r"^DATA_USCITA = '([^']+)'", (cartella / 'dati.py').read_text(encoding='utf-8'), re.M)):
        data = m[1]
    return anno_grafica(data)


def cmd_prossimo(a):
    arg = catalogo(); fatti, _ = episodi()
    liberi, ultimo = liberi_e_ultimo(arg, fatti)
    scoperti = sabati_scoperti(fatti, oggi(), a.giorni)
    if not scoperti:
        print(f'Nessun sabato scoperto nei prossimi {a.giorni} giorni.')
    for s in scoperti:
        scelto, per = scegli(liberi, s, ultimo)
        if not scelto:
            print(f'{s} ({per}): catalogo esaurito'); continue
        print(f'{s} ({per}): {scelto["id"]} · {scelto["rif"]} · «{scelto["domanda"]}»')
        liberi.remove(scelto); ultimo = testamento(scelto['rif'])
    print(f'Argomenti liberi in catalogo: {len([x for x in arg if x["id"] not in fatti])} su {len(arg)}')


def cmd_nuovo(a):
    arg = {x['id']: x for x in catalogo()}
    if a.id not in arg:
        sys.exit(f'{a.id}: non è nel catalogo (scripts/bibbia-passo-lento/catalogo.yaml)')
    fatti, _ = episodi()
    if a.id in fatti:
        sys.exit(f'{a.id}: già fatto in {fatti[a.id]}')
    data = dt.date.fromisoformat(a.data)
    numeri = [int(p.name[:2]) for p in CARTELLA.iterdir() if p.is_dir() and re.match(r'\d\d-', p.name)]
    ultimo = max((p for p in CARTELLA.iterdir() if p.is_dir() and re.match(r'\d\d-', p.name)), key=lambda p: p.name)
    nuova = CARTELLA / f'{max(numeri) + 1:02d}-{a.id}'
    if nuova.exists():
        sys.exit(f'{nuova} esiste già')
    x = arg[a.id]
    (nuova / 'img').mkdir(parents=True)
    for f in ('audio.py', 'allinea.py', 'pagina.html', '.gitignore'):
        shutil.copy(ultimo / f, nuova / f)
    r = (ultimo / 'rendi.py').read_text(encoding='utf-8').split('\n', 1)[1]
    (nuova / 'rendi.py').write_text(f'"""La Bibbia a passo lento: «{x["domanda"]}» ({x["rif"]}). Titolo, immagini e crediti in dati.py.\n' + r, encoding='utf-8')
    per = periodo(data + dt.timedelta(days=1))
    sotto = 'LA BIBBIA A PASSO LENTO' + ({'avvento': ' · AVVENTO', 'natale': ' · NATALE', 'quaresima': ' · QUARESIMA', 'pasqua': ' · PASQUA'}.get(per, ''))
    (nuova / 'dati.py').write_text(
        f'# {x["domanda"]} ({x["rif"]}): frasi del video e immagine di ogni frase. I tempi parola per parola li scrive allinea.py in tempi.json.\n'
        f'DATA_USCITA = {str(data)!r}  # anno della cornice, finché la news non c\'è\nTITOLO = {x["domanda"]!r}\nSOTTO = {sotto!r}\n'
        'F = [\n # (frase dei sottotitoli, nome dell\'immagine in img/ senza .jpg, None), da 9 a 12 frasi, circa un minuto\n]\n'
        '# Una voce per immagine: «Immagine illustrativa» per le immagini generate; per le opere: autore, titolo, anno, collocazione, pubblico dominio\n'
        'CREDITI = {}\n# Movimento lento di ogni immagine: (punto fisso dello zoom, spostamento x, spostamento y); \'50% 0%\' se una testa è in alto\nMOTO = {}\n',
        encoding='utf-8')
    for f in ('testo.txt', 'testo-voce.txt'):
        (nuova / f).write_text('', encoding='utf-8')
    (nuova / 'LEGGIMI.md').write_text(
        f'# La Bibbia a passo lento: «{x["domanda"]}»\n\nVideo verticale di circa un minuto su {x["rif"]}, per il sito (news del '
        f'{data.day}/{data.month}/{data.year}) e per i social della Misericordia. Procedura: `docs/bibbia-passo-lento.md`.\n\n'
        '- `testo.txt` / `testo-voce.txt`: \n- `voce/`: voce gratuita Damien\n- `img/`: \n- Musica: «Jul» di Scott Buckley, CC BY 4.0 (`../jul-scott-buckley.mp3`).\n- Fonti: \n',
        encoding='utf-8')
    print(nuova.relative_to(RADICE))
    print(f'news: content/news/{data}-bibbia-passo-lento-{a.id}.md con bibbia_argomento: "{a.id}"; periodo {per}')


def cmd_stato(a):
    arg = catalogo(); fatti, _ = episodi()
    liberi = [x for x in arg if x['id'] not in fatti]
    scoperti = sabati_scoperti(fatti, oggi(), a.giorni)
    righe, problema = [], False
    if scoperti:
        problema = True
        righe.append(f'**Sabati senza episodio nei prossimi {a.giorni} giorni:** ' + ', '.join(s.strftime('%d/%m/%Y') for s in scoperti) + '.')
        righe.append('La routine «La Bibbia a passo lento: nuovo episodio» li prepara il lunedì; se questa issue resta aperta, '
                     'la routine non è riuscita: si guarda il suo ultimo giro e si prepara l\'episodio seguendo `docs/bibbia-passo-lento.md`.')
    if len(liberi) < a.minimo:
        problema = True
        righe.append(f'**Argomenti in esaurimento:** nel catalogo ne restano {len(liberi)} su {len(arg)}. '
                     'Servono argomenti nuovi in `scripts/bibbia-passo-lento/catalogo.yaml` (Alessandro sceglie quali brani aggiungere).')
    futuri = sorted((d, i) for i, v in fatti.items() for d, _ in v if d >= oggi())
    righe.append('')
    righe.append(f'Episodi in calendario: ' + (', '.join(f'{d.strftime("%d/%m/%Y")} {i}' for d, i in futuri) or 'nessuno') + '.')
    righe.append(f'Argomenti liberi: {len(liberi)} su {len(arg)} (uno a settimana: circa {len(liberi) // 52} anni e {round(len(liberi) % 52 / 4.35)} mesi).')
    testo = '\n'.join(righe)
    print(testo)
    if a.corpo:
        Path(a.corpo).write_text(testo + '\n', encoding='utf-8')
    return 1 if problema else 0


def cmd_controlla(_):
    errori = []
    arg = catalogo()
    ids = [x.get('id') for x in arg]
    for x in arg:
        for k in ('id', 'rif', 'domanda'):
            if not x.get(k):
                errori.append(f'catalogo: voce senza {k}: {x}')
        if x.get('id') and not re.fullmatch(r'[a-z0-9]+(-[a-z0-9]+)*', x['id']):
            errori.append(f'catalogo: id non valido: {x["id"]}')
        if x.get('periodo') and x['periodo'] not in PERIODI:
            errori.append(f'catalogo: {x["id"]}: periodo sconosciuto {x["periodo"]}')
        if x.get('festa') and x['festa'] not in FESTE:
            errori.append(f'catalogo: {x["id"]}: festa sconosciuta {x["festa"]}')
        if set(x) - {'id', 'rif', 'domanda', 'periodo', 'festa'}:
            errori.append(f'catalogo: {x["id"]}: campi sconosciuti {set(x) - {"id", "rif", "domanda", "periodo", "festa"}}')
    for i in sorted({i for i in ids if ids.count(i) > 1}):
        errori.append(f'catalogo: id ripetuto: {i}')
    rifs = [x.get('rif') for x in arg]
    for r in sorted({r for r in rifs if rifs.count(r) > 1}):
        errori.append(f'catalogo: brano ripetuto: {r}')
    fatti, senza = episodi()
    for i, v in fatti.items():
        if i not in ids:
            errori.append(f'news: bibbia_argomento «{i}» non è nel catalogo: {[f for _, f in v]}')
        if len(v) > 1:
            errori.append(f'news: argomento «{i}» usato più volte: {[f for _, f in v]}')
    for f in senza:
        errori.append(f'news: {f} è della serie ma non ha bibbia_argomento')
    # zona sicura dei sottotitoli (revisore video, 8/12/2026): dall'episodio 08 il blocco sta fra x 160 e 920
    for p in sorted(CARTELLA.glob('[0-9][0-9]-*/pagina.html')):
        if int(p.parent.name[:2]) < 8:
            continue
        m = re.search(r'#didascalia\{[^}]*left:(\d+)px[^}]*width:(\d+)px', p.read_text(encoding='utf-8'))
        if not m or int(m[1]) < 160 or int(m[1]) + int(m[2]) > 920:
            errori.append(f'{p.parent.name}: sottotitoli fuori dalla zona sicura (servono left ≥ 160 e left + width ≤ 920)')
    for e in errori:
        print('ERRORE', e)
    print('catalogo e news coerenti' if not errori else f'{len(errori)} errori')
    return 1 if errori else 0


def cmd_prova(_):
    casi = {'2026-11-28': 'ordinario', '2026-11-29': 'avvento', '2026-12-24': 'avvento', '2026-12-25': 'natale',
            '2027-01-10': 'natale', '2027-01-11': 'ordinario', '2027-02-09': 'ordinario', '2027-02-10': 'quaresima',
            '2027-03-27': 'quaresima', '2027-03-28': 'pasqua', '2027-05-16': 'pasqua', '2027-05-17': 'ordinario',
            '2027-11-28': 'avvento', '2028-01-09': 'natale', '2028-01-10': 'ordinario'}
    sbagli = [(g, periodo(dt.date.fromisoformat(g)), atteso) for g, atteso in casi.items() if periodo(dt.date.fromisoformat(g)) != atteso]
    assert pasqua(2027) == dt.date(2027, 3, 28) and pasqua(2028) == dt.date(2028, 4, 16) and pasqua(2026) == dt.date(2026, 4, 5)
    liberi = [{'id': 'a', 'rif': 'Gn 1', 'domanda': 'x'}, {'id': 'b', 'rif': 'Mt 1', 'domanda': 'y'},
              {'id': 'c', 'rif': 'Lc 1', 'domanda': 'z', 'periodo': 'quaresima'}]
    assert scegli(liberi, dt.date(2027, 1, 16), 'NT')[0]['id'] == 'a'
    assert scegli(liberi, dt.date(2027, 1, 16), 'AT')[0]['id'] == 'b'
    assert scegli(liberi, dt.date(2027, 3, 6), 'NT')[0]['id'] == 'c'
    liberi.append({'id': 'd', 'rif': 'Gv 20', 'domanda': 'w', 'periodo': 'pasqua', 'festa': 'pasqua'})
    assert scegli(liberi, dt.date(2027, 3, 27), 'NT')[0]['id'] == 'd'      # sabato santo: argomento di Pasqua
    assert scegli(liberi, dt.date(2027, 4, 3), 'NT')[0]['id'] != 'd'       # dopo, resta riservato
    assert festa(dt.date(2027, 5, 9)) == 'ascensione' and festa(dt.date(2027, 5, 16)) == 'pentecoste'
    for s in sbagli:
        print('ERRORE periodo', s)
    print('prova riuscita' if not sbagli else 'prova fallita')
    return 1 if sbagli else 0


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sp = ap.add_subparsers(dest='cmd', required=True)
    p = sp.add_parser('prossimo'); p.add_argument('--giorni', type=int, default=35)
    p = sp.add_parser('nuovo'); p.add_argument('id'); p.add_argument('data')
    p = sp.add_parser('stato'); p.add_argument('--giorni', type=int, default=21); p.add_argument('--minimo', type=int, default=10); p.add_argument('--corpo')
    sp.add_parser('controlla'); sp.add_parser('prova')
    a = ap.parse_args()
    sys.exit({'prossimo': cmd_prossimo, 'nuovo': cmd_nuovo, 'stato': cmd_stato, 'controlla': cmd_controlla, 'prova': cmd_prova}[a.cmd](a) or 0)


if __name__ == '__main__':
    main()
