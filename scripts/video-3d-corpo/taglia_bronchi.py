"""taglia_bronchi.py — accorcia i bronchi dell'atlante che scendono sotto la cupola del diaframma. Il taglio è netto: ogni
triangolo si divide sul confine, il tubo si chiude con un tappo, i pezzi rimasti staccati si tolgono e il percorso dell'aria
finisce dove finisce il ramo. Poi i segmenti, che nell'atlante sono un centinaio di tubi accostati, si fondono in una sola
superficie: niente cuciture chiare né tacche alle biforcazioni. Togliere i triangoli interi lasciava rami strappati, un frammento nel vuoto e aria fuori dai
bronchi (puntata 2, revisione del 2/1/2027).
Uso: python3 taglia_bronchi.py anatomia.json uscita.json [--intero]   (--intero: unisce senza accorciare, per la puntata 1, che segue un ramo basso fino agli alveoli; si ferma se la superficie resta aperta). Alessandro Cuollo."""
import base64, collections, json, os, sys
import numpy as np
from scipy import ndimage as nd
from scipy.sparse import coo_matrix
from scipy.spatial import cKDTree
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'video-3d-rcp'))
from anatomia import aperti, impacchetta, salda, semplifica
MARGINE, PASSO = 0.004, 0.002


def apri(g):
    v = np.frombuffer(base64.b64decode(g['pos']), np.uint16).reshape(-1, 3) / 65535 * np.array(g['sc']) + np.array(g['lo'])
    return v, np.frombuffer(base64.b64decode(g['idx']), np.uint32 if g['i32'] else np.uint16).reshape(-1, 3).astype(int)


def cupola(v, f):
    """altezza della faccia alta del diaframma in ogni punto (x, z), prolungata fuori dal bordo"""
    lo = v.min(0)[[0, 2]] - 0.04; n = np.ceil((v.max(0)[[0, 2]] + 0.04 - lo) / PASSO).astype(int) + 1; Y = np.full(n, -9.0)
    a, b, c = v[f[:, 0]], v[f[:, 1]], v[f[:, 2]]; k = int(max(np.linalg.norm(b - a, axis=1).max(), np.linalg.norm(c - a, axis=1).max()) / PASSO * 1.5) + 2
    for i in range(k + 1):
        for j in range(k + 1 - i):
            p = a + (b - a) * i / k + (c - a) * j / k; q = np.round((p[:, [0, 2]] - lo) / PASSO).astype(int); np.maximum.at(Y, (q[:, 0], q[:, 1]), p[:, 1])
    vuoto = Y < -8; i = nd.distance_transform_edt(vuoto, return_distances=False, return_indices=True); Y = nd.gaussian_filter(Y[tuple(i)], 1.5)
    return lambda p: nd.map_coordinates(Y, ((p[:, [0, 2]] - lo) / PASSO).T, order=1, mode='nearest')


def pezzi(n, f):
    p = np.arange(n)
    def r(i):
        while p[i] != i: p[i] = p[p[i]]; i = p[i]
        return i
    for a, b, c in f: p[r(a)] = r(b); p[r(b)] = r(c)
    return np.array([r(i) for i in range(n)])


def taglia(v, f, s):
    V, F, E, nuovi = list(v), [], {}, collections.defaultdict(list)
    def mezzo(i, j):
        k = (min(i, j), max(i, j))
        if k not in E: u = s[k[0]] / (s[k[0]] - s[k[1]]); E[k] = len(V); V.append(v[k[0]] * (1 - u) + v[k[1]] * u)
        return E[k]
    for t in f:
        su = s[t] > 0; m = su.sum()
        if m == 3: F.append(list(t)); continue
        if m == 0: continue
        i = int(np.argmax(su)) if m == 1 else int(np.argmin(su)); a, b, c = t[i], t[(i + 1) % 3], t[(i + 2) % 3]; p, q = mezzo(a, b), mezzo(a, c)
        if m == 1: F.append([a, p, q]); nuovi[q].append(p)          # lato di taglio percorso al contrario: il tappo guarda fuori
        else: F += [[p, b, c], [p, c, q]]; nuovi[p].append(q)
    tappi = 0
    while nuovi:
        i = next(iter(nuovi)); giro = [i]
        while True:
            j = nuovi[giro[-1]].pop()
            if not nuovi[giro[-1]]: del nuovi[giro[-1]]
            if j == i: break
            giro.append(j)
        o = len(V); V.append(np.mean([V[x] for x in giro], axis=0)); tappi += 1
        F += [[giro[x], giro[(x + 1) % len(giro)], o] for x in range(len(giro))]
    return np.array(V), np.array(F), tappi


def unica(v, f, passo=0.0006, triangoli=70000):
    """un solo albero continuo: la superficie riempie una griglia fitta e da lì se ne ricava una sola"""
    from skimage.measure import marching_cubes
    lo = v.min(0) - 5 * passo; n = np.ceil((v.max(0) - lo) / passo).astype(int) + 6; G = np.zeros(n, bool); a, b, c = v[f[:, 0]], v[f[:, 1]], v[f[:, 2]]
    k = np.ceil(np.maximum(np.linalg.norm(b - a, axis=1), np.linalg.norm(c - a, axis=1)) / passo * 1.6).astype(int) + 1
    for m in np.unique(k):
        q = k == m
        for i in range(m + 1):
            for j in range(m + 1 - i): x = np.round((a[q] + (b[q] - a[q]) * i / m + (c[q] - a[q]) * j / m - lo) / passo).astype(int); G[x[:, 0], x[:, 1], x[:, 2]] = True
    G = nd.binary_fill_holes(nd.binary_closing(G, iterations=1)); V, T, *_ = marching_cubes(nd.gaussian_filter(G.astype(np.float32), 0.9), 0.55); V = V * passo + lo
    lab = pezzi(len(V), T); g = np.bincount(lab[T[:, 0]]).argmax(); T = T[lab[T[:, 0]] == g]; u, i = np.unique(T, return_inverse=True); V, T = V[u], i.reshape(-1, 3)[:, ::-1]
    # lisciatura con passo di ritorno (Taubin): toglie i gradini della griglia senza assottigliare i rami
    e = np.unique(np.sort(np.concatenate([T[:, [0, 1]], T[:, [1, 2]], T[:, [2, 0]]]), 1), axis=0); W = coo_matrix((np.ones(2 * len(e)), (np.r_[e[:, 0], e[:, 1]], np.r_[e[:, 1], e[:, 0]])), shape=(len(V),) * 2).tocsr(); d = np.asarray(W.sum(1))
    for _ in range(25):
        for x in (0.6, -0.62): V = V + x * (W @ V / d - V)
    nn = np.cross(V[T[:, 1]] - V[T[:, 0]], V[T[:, 2]] - V[T[:, 0]]); vol = (V[T[:, 0]] * nn).sum() / 6
    return semplifica(V, T if vol > 0 else T[:, ::-1], min(1, triangoli / len(T)))


def griglia(v, f, lo, n, p):
    """volume pieno di una superficie chiusa"""
    G = np.zeros(n, bool); a, b, c = v[f[:, 0]], v[f[:, 1]], v[f[:, 2]]; k = np.ceil(np.maximum(np.linalg.norm(b - a, axis=1), np.linalg.norm(c - a, axis=1)) / p * 1.6).astype(int) + 1
    for m in np.unique(k):
        q = k == m
        for i in range(m + 1):
            for j in range(m + 1 - i): x = np.round((a[q] + (b[q] - a[q]) * i / m + (c[q] - a[q]) * j / m - lo) / p).astype(int); G[x[:, 0], x[:, 1], x[:, 2]] = True
    return nd.binary_fill_holes(G)


def polmoni(G, intero):
    """quanto un punto sta dentro i lobi (positivo = dentro). Trachea e bronchi principali, all'ilo, stanno fuori per natura.
    Con --intero si guardano solo i rami vicini al cuore: il ramo basso della puntata 1 resta com'è"""
    L = [salda(*apri(G[k])) for k in G if k.startswith('lobo_')]
    if not L: return lambda x: np.full(len(x), 1.0)
    p = 0.002; a = np.concatenate([v for v, _ in L]); lo = a.min(0) - 0.03; n = np.ceil((a.max(0) + 0.03 - lo) / p).astype(int); Q = np.zeros(n, bool)
    for v, f in L: Q |= griglia(v, f, lo, n, p)
    S = nd.gaussian_filter((nd.distance_transform_edt(Q) - nd.distance_transform_edt(~Q)).astype(np.float32), 1.0) * p
    def d(x):
        q = nd.map_coordinates(S, ((x - lo) / p).T, order=1, mode='nearest') - 0.0015; ilo = (x[:, 1] > 1.236) & (x[:, 2] < 0.108)
        if intero: ilo |= np.abs(x[:, 0]) > 0.05
        return np.where(ilo, 1.0, q)
    return d


def main():
    A = json.load(open(sys.argv[1])); G = A['gruppi']; intero = '--intero' in sys.argv; h = (lambda p: np.full(len(p), -9.0)) if intero else cupola(*apri(G['diaframma'])); v, f = salda(*apri(G['trachea']))
    lab0 = pezzi(len(v), f); dentro_polmoni = polmoni(G, intero); s = np.minimum(v[:, 1] - h(v) - MARGINE, dentro_polmoni(v)); s[np.abs(s) < 1e-7] = 1e-7
    V, F, tappi = taglia(v, f, s); lab = pezzi(len(V), F); usati = np.unique(F); C = [np.array([i for i in usati if lab[i] == k]) for k in np.unique(lab[usati])]
    # si tiene ciò che è ancora attaccato alla trachea; nell'atlante i segmenti si toccano senza essere saldati
    C.sort(key=len, reverse=True); cima = max(range(len(C)), key=lambda i: V[C[i]][:, 1].max()); dentro = {cima}; fronte = [cima]; T = [cKDTree(V[c]) for c in C]
    while fronte:
        i = fronte.pop()
        for j in range(len(C)):
            if j not in dentro and T[i].sparse_distance_matrix(T[j], 0.0025).nnz: dentro.add(j); fronte.append(j)
    tieni = {lab[C[i][0]] for i in dentro}; via = [len(C[i]) for i in range(len(C)) if i not in dentro]; F = F[[lab[t[0]] in tieni for t in F]]
    u, k = np.unique(F, return_inverse=True); V, F = V[u], k.reshape(-1, 3); ap = aperti(V, F); print(f"{sys.argv[1]}: {len(f)} -> {len(F)} triangoli, {tappi} tappi, {len(via)} pezzi staccati tolti {via}, aperti {ap}")
    if (ap if isinstance(ap, (int, float)) else ap[0]): sys.exit('superficie aperta')
    V, F = unica(V, F, triangoli=110000 if intero else 70000); ap = aperti(V, F); print(f'   superficie unica: {len(F)} triangoli, {len(np.unique(pezzi(len(V), F)[F[:, 0]]))} pezzo, aperti {ap}')
    if (ap if isinstance(ap, (int, float)) else ap[0]): sys.exit('superficie aperta')
    if 'laringe' in G:   # la trachea entra nella cricoide: con le due pareti alla stessa distanza i pixel si alternavano (puntata 1)
        L = apri(G['laringe'])[0]; y0 = L[:, 1].min(); su = V[:, 1] > y0 - 0.002; c = V[su][:, [0, 2]].mean(0); k = 1 - 0.14 * np.clip((V[su, 1] - y0 + 0.002) / 0.003, 0, 1); V[su, 0] = c[0] + (V[su, 0] - c[0]) * k; V[su, 2] = c[1] + (V[su, 2] - c[1]) * k
    G['trachea'] = impacchetta(V, F); corti = []
    for b in A['bronchi']:
        P = np.array(b['punti']); q = np.minimum(P[:, 1] - h(P) - MARGINE, dentro_polmoni(P)); fine = len(P)
        for i in range(len(P)):
            if P[i, 1] < 1.30 and q[i] < 0.0005: fine = i; break
        if fine < len(P): corti.append(f"{b['nome']} {b['lung'] * 1000:.0f}"); P = P[:max(fine, 2)]; b['punti'], b['raggio'] = P.round(5).tolist(), b['raggio'][:len(P)]; b['lung'] = round(float(np.linalg.norm(np.diff(P, axis=0), axis=1).sum()), 4); corti[-1] += f"->{b['lung'] * 1000:.0f} mm"
    print('   percorsi accorciati:', '; '.join(corti) or 'nessuno'); A['bronchi_tagliati'] = True; json.dump(A, open(sys.argv[2], 'w'), separators=(',', ':'))


if __name__ == '__main__': main()
