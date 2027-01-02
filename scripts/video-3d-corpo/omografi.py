"""omografi.py [NN …] — parole dei copioni che il DiPI registra con due accenti o due vocali diverse (lèggere/leggère,
vénti/vènti, rètina/retìna). La voce automatica prende sempre la prima voce del dizionario, che può essere quella sbagliata:
qui si elencano le parole senza accento scritto in frasi.txt, con la frase, da decidere una per una. Le parole già
controllate nel loro senso stanno in omografi-visti.txt, una per riga «NN parola». Esce con errore se ne resta una.
Nato il 2/1/2027: «leggère da vicino» (39), «tendìne» (18), «vènti minuti» (13), «mèsse in fila» (24). Alessandro Cuollo."""
import glob, json, os, re, sys, unicodedata
QUI = os.path.dirname(os.path.abspath(__file__)); DIPI = os.path.expanduser(os.environ.get('DIPI_CACHE', '~/assistente-personale/strumenti/voce-riserva/dipi-cache.json'))
if not os.path.exists(DIPI): DIPI = '/home/user/assistente-personale/strumenti/voce-riserva/dipi-cache.json'
C = json.load(open(DIPI)); visti = set(open(os.path.join(QUI, 'omografi-visti.txt')).read().split('\n')) if os.path.exists(os.path.join(QUI, 'omografi-visti.txt')) else set()
ATONE = set('agli alla allo dagli dalla dalle degli della dello nella nello sulla sono'.split())


def forma(x):
    m = re.search(r'[a-zɛɔʃʤʧʎɲʣʦ]*ˈ[a-zɛɔʃʤʧʎɲʣʦ]+', re.sub(r'\([^)]*\)', '', x)); return m and re.sub('[^ˈaeiouɛɔ]', '', m[0])


def piana(w): return ''.join(c for c in unicodedata.normalize('NFD', w) if unicodedata.category(c) != 'Mn')


resta = 0
for d in sorted(glob.glob(os.path.join(QUI, '[0-4]?-*'))):
    n = os.path.basename(d)[:2]
    if sys.argv[1:] and n not in sys.argv[1:]: continue
    for k, l in enumerate([l for l in open(d + '/voce/frasi.txt') if l.strip() and l[0] != '#'], 1):
        for m in re.finditer(r'[A-Za-zÀ-ÿ]+', l.split('||')[0]):
            w = m[0].lower()
            if w != piana(w) or len(w) < 4 or w in ATONE or f'{n} {w}' in visti: continue
            f = {x for x in map(forma, C.get(w) or []) if x}
            if len(f) > 1: resta += 1; print(f"{n}.{k} {w}: {' // '.join(x.strip() for x in C[w])[:110]} | {l[max(0, m.start() - 30):m.end() + 20].strip()}")
print('omografi da decidere:', resta); sys.exit(resta > 0)
