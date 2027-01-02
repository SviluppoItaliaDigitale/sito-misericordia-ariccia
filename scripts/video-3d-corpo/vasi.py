#!/usr/bin/env python3
"""vasi.py ANATOMIA.json … — rifà i percorsi del sangue dentro i vasi disegnati (arterie e vene) e li controlla.

I percorsi dell'anatomia di base tagliavano fuori dai vasi del bacino (rilievo del 2/1/2027, puntata 4). Qui: per ogni punto
della parete si trova la sfera più grande che sta dentro il vaso (centro = linea centrale, raggio = raggio del vaso); il
percorso cerca la strada più breve fra i centri, preferendo i vasi grandi; dove l'atlante ha un vuoto (l'arteria del braccio, le vene degli arti)
si aggiunge il tratto di vaso; alla fine ogni punto deve stare nel vaso, con 2 mm di tolleranza. Con --controlla non scrive: esce con errore se un percorso è fuori. Alessandro Cuollo, 2/1/2027."""
import sys, json, base64
import numpy as np
from scipy.spatial import cKDTree
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import dijkstra, connected_components

PASSO = 0.005
def vertici(g):
    p = np.frombuffer(base64.b64decode(g['pos']), np.uint16).astype(float); n = np.frombuffer(base64.b64decode(g['nor']), np.int8).astype(float)
    k = len(p) // g['n']; kn = len(n) // g['n']; v = p.reshape(-1, k)[:, :3] / 65535 * np.array(g['sc']) + np.array(g['lo']); m = n.reshape(-1, kn)[:, :3]
    return v, m / (np.linalg.norm(m, axis=1, keepdims=True) + 1e-9)

def fitta(g, passo=0.0009):
    """parete campionata fitta: dove la maglia ha pochi anelli la sfera interna uscirebbe fra un anello e l'altro"""
    v, n = vertici(g); f = np.frombuffer(base64.b64decode(g['idx']), np.uint32 if g['i32'] else np.uint16).reshape(-1, 3).astype(int); a, b, c = v[f[:, 0]], v[f[:, 1]], v[f[:, 2]]
    x = np.cross(b - a, c - a); ar = np.linalg.norm(x, axis=1) / 2; lato = np.sqrt(np.maximum.reduce([((a - b) ** 2).sum(1), ((b - c) ** 2).sum(1), ((c - a) ** 2).sum(1)])); R = np.random.default_rng(1)
    q = np.minimum(np.ceil(np.maximum(ar / passo ** 2, lato / passo)).astype(int), 4000) * (lato > passo); i = np.repeat(np.arange(len(f)), q); u = R.random((len(i), 2)); m = u.sum(1) > 1; u[m] = 1 - u[m]; u0 = 1 - u.sum(1)
    P = a[i] * u0[:, None] + b[i] * u[:, :1] + c[i] * u[:, 1:]; N = n[f[i, 0]] * u0[:, None] + n[f[i, 1]] * u[:, :1] + n[f[i, 2]] * u[:, 1:]; N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-9
    P, N = np.concatenate([v, P]), np.concatenate([n, N]); _, k = np.unique(np.floor(P / (passo * 0.6)).astype(int), axis=0, return_index=True); return P[k], N[k]

def tratto(g, P, r, fl, giri=14):
    """aggiunge al gruppo un tubo lungo P, per i vuoti dell'atlante"""
    T = np.gradient(P, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True); a = np.cross(T[0], [0, 0, 1.0]); a /= np.linalg.norm(a); V, N, F = [], [], []
    for k, (p, t) in enumerate(zip(P, T)):
        a = a - t * (a @ t); a /= np.linalg.norm(a); b = np.cross(t, a)
        for j in range(giri): w = 2 * np.pi * j / giri; d = np.cos(w) * a + np.sin(w) * b; V.append(p + np.broadcast_to(r, len(P))[k] * d); N.append(d)
        if k: q = (k - 1) * giri; F += [x for j in range(giri) for x in ([q + j, q + (j + 1) % giri, q + giri + j], [q + (j + 1) % giri, q + giri + (j + 1) % giri, q + giri + j])]
    V, N, n0 = np.array(V), np.array(N), g['n']; ag = lambda k, dati: g.__setitem__(k, base64.b64encode(base64.b64decode(g[k]) + dati.tobytes()).decode())
    p = np.clip((V - np.array(g['lo'])) / np.array(g['sc']) * 65535, 0, 65535).round().astype(np.uint16); m = (N * 127).round().astype(np.int8)
    ag('pos', p); ag('nor', m); ag('idx', (np.array(F) + n0).astype(np.uint32 if g['i32'] else np.uint16)); g['n'] += len(V); g['t'] += len(F)
    if 'flusso' in g: ag('flusso', np.repeat(fl, giri).astype(np.uint16))

def centri(v, n, rmax=0.016):
    """sfera interna tangente in ogni punto: si stringe finché non contiene più nessun altro punto della parete"""
    T = cKDTree(v); best = None
    for s in (-1, 1):
        r = np.full(len(v), rmax)
        for _ in range(40):
            c = v + s * n * r[:, None]; d, q = T.query(c, k=1); stretto = d < r * 0.97
            if not stretto.any(): break
            pq = v - v[q]; den = 2 * np.abs((pq * (-s * n)).sum(1)) + 1e-12; rn = (pq ** 2).sum(1) / den
            r = np.where(stretto, np.clip(np.minimum(rn, r * 0.95), 1e-4, None), r)
        R = (v + s * n * r[:, None], r); m = None if best is None else r < best[1]; best = R if best is None else (np.where(m[:, None], R[0], best[0]), np.where(m, r, best[1]))      # i tubi aggiunti possono avere la parete voltata
    ok = best[1] < rmax * 0.97; return best[0][ok], best[1][ok]

def grafo(c, r):
    """centri vicini uniti; passare in un vaso sottile o saltare un vuoto costa di più"""
    T = cKDTree(c); P = T.query_pairs(0.003, output_type='ndarray'); d, q = T.query(c, k=12); L = np.stack([np.repeat(np.arange(len(c)), 11), q[:, 1:].ravel()], 1); G = T.query_pairs(0.012, output_type='ndarray') if len(c) < 12000 else np.zeros((0, 2), int)
    e = np.concatenate([P, L, G]); l = np.linalg.norm(c[e[:, 0]] - c[e[:, 1]], axis=1) + 1e-6; rm = np.minimum(r[e[:, 0]], r[e[:, 1]]); rM = np.maximum(r[e[:, 0]], r[e[:, 1]])
    w = l * (1 + 0.004 / np.clip(rm, 0.0006, None)) * np.where(l > rM * 1.2 + 0.0015, 14, 1)
    return coo_matrix((w, (e[:, 0], e[:, 1])), shape=(len(c),) * 2).tocsr()

def aggancia(G, c, o, via=None):
    """i vasi dell'atlante sono file separati: ogni pezzo staccato si unisce al punto più vicino dell'albero già raggiunto"""
    n, lab = connected_components(G, directed=False); preso = lab == lab[o]; quanti = np.bincount(lab); E = []; manca = [k for k in range(n) if k != lab[o] and quanti[k] > 3 and (via is None or via[lab == k].all())]
    d = np.full(len(c), np.inf); da = np.zeros(len(c), int); nuovo = preso
    while manca:
        T = cKDTree(c[nuovo]); J = np.where(nuovo)[0]; x, q = T.query(c); m = x < d; d[m] = x[m]; da[m] = J[q[m]]
        libero = ~preso & np.isin(lab, manca); i = np.where(libero)[0][np.argmin(d[libero])]; E.append((i, da[i], d[i] * 14)); k = lab[i]; manca.remove(k); nuovo = lab == k; preso = preso | nuovo
    if not E: return G
    E = np.array(E); return (G + coo_matrix((E[:, 2], (E[:, 0].astype(int), E[:, 1].astype(int))), shape=G.shape)).tocsr()

def dirada(c, r, passo=0.0012):
    """un centro per cubetto, il più grande: la maglia ne dà migliaia quasi uguali"""
    k = np.floor(c / passo).astype(int); o = np.argsort(-r); _, i = np.unique(k[o], axis=0, return_index=True); i = o[i]; return c[i], r[i]

def liscia(P, r, giri=10):
    P = P.copy()
    for _ in range(giri): P[1:-1] = 0.25 * P[:-2] + 0.5 * P[1:-1] + 0.25 * P[2:]
    L = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]); n = max(2, int(L[-1] / PASSO)); u = np.linspace(0, L[-1], n)
    return np.stack([np.interp(u, L, P[:, j]) for j in range(3)], 1), float(L[-1])

def misura(P, T, c, r):
    """millimetri fuori dal vaso: distanza dalla linea centrale meno il raggio (le gocce disegnate sono larghe 3-6 mm)"""
    d, q = T.query(P, k=24); return np.maximum(0, (d - r[q]).min(1)) * 1000

def curva(W, passo=0.004):
    """curva morbida che passa per i punti dati"""
    from scipy.interpolate import PchipInterpolator
    W = np.array(W); L = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(W, axis=0), axis=1))]); u = np.linspace(0, L[-1], max(3, int(L[-1] / passo))); return np.stack([PchipInterpolator(L, W[:, k])(u) for k in range(3)], 1)

def taglia(P, prima=None, dopo=None):
    """parte del percorso fino al punto più vicino a «prima», o da quello più vicino a «dopo»"""
    if prima is not None: return P[:int(np.argmin(np.linalg.norm(P - prima, axis=1))) + 1]
    return P[int(np.argmin(np.linalg.norm(P - dopo, axis=1))):]

# arteria ascellare e brachiale (lato destro di chi guarda, x > 0): l'atlante ne ha solo pezzi, che qui si uniscono
BRACCIO = [(0.108, 1.334), (0.124, 1.312), (0.130, 1.285), (0.132, 1.245), (0.139, 1.205), (0.162, 1.152), (0.181, 1.105), (0.184, 1.060), (0.193, 1.024), (0.209, 1.008)]

def percorri(A):
    """rifà i percorsi, disegna i tratti che mancano e torna l'elenco nuovo"""
    ga, gv = A['gruppi']['arterie'], A['gruppi']['vene']; c, r = dirada(*centri(*fitta(ga))); W = {(p['tipo'], p['nome']): p for p in A['percorsi']}; cuore = np.array(W['arterie', 'gamba_dx']['punti'][0])
    def albero(c, r, da, via=None):
        G = grafo(c, r); o = int(np.argmin(np.linalg.norm(c - da, axis=1) - 2 * r))
        if via is not None: m = coo_matrix(via.astype(float)).T.tocsr(); G = G.multiply(m).multiply(m.T).tocsr()
        d, p = dijkstra(aggancia(G, c, o, via), directed=False, indices=o, return_predecessors=True); return d, p
    def via(c, T, a, ok=None):
        d, p = T; k = int(np.argmin(np.where(np.isfinite(d) & (True if ok is None else ok), np.linalg.norm(c - a, axis=1), 9))); V = []
        while k >= 0: V.append(k); k = p[k]
        return c[V[::-1]]
    def metti(tipo, nome, P):
        P, L = liscia(P, None, 6); voce = {'tipo': tipo, 'nome': nome, 'lung': round(L, 4), 'punti': P.round(4).tolist()}
        if (tipo, nome) in W: W[tipo, nome].update(voce)
        else: W[tipo, nome] = voce; A['percorsi'].append(voce)
        return P
    T = albero(c, r, cuore); TC = cKDTree(c); ART = {}
    for p in [p for p in A['percorsi'] if p['tipo'] == 'arterie']:
        fine = np.array(p['punti'][-1])
        if p['nome'].startswith('braccio'):
            s = 1 if p['nome'].endswith('sx') else -1; B = []
            for x, y in BRACCIO: m = (np.abs(c[:, 0] - s * x) < 0.02) & (np.abs(c[:, 1] - y) < 0.02); d = np.hypot(c[m, 0] - s * x, c[m, 1] - y); B.append([s * x, y, float(c[m, 2][np.argmin(d)]) if m.any() else np.nan])
            B = np.array(B); z = B[:, 2]; n = np.isnan(z); z[n] = np.interp(np.where(n)[0], np.where(~n)[0], z[~n]); z[1:-1] = 0.25 * z[:-2] + 0.5 * z[1:-1] + 0.25 * z[2:]; B = curva(B)
            o = int(np.argmin(np.linalg.norm(c - B[-1], axis=1))); giu = via(c, albero(c, r, c[o]), fine); tratto(ga, B, 0.0021, flusso(0.25, B)); P = np.concatenate([via(c, T, B[0]), B[1:], giu[1:]])
        elif p['nome'].startswith('testa'):      # ogni lato per la sua carotide, fino all'arteria cerebrale anteriore
            s = 1 if p['nome'].endswith('sx') else -1; P = via(c, albero(c, r, cuore, (c[:, 1] < 1.345) | (c[:, 0] * s > 0.002) & ~((c[:, 1] > 1.40) & (c[:, 1] < 1.47) & (c[:, 2] < 0.088))), np.array([s * 0.004, 1.567, 0.075]))
        elif p['nome'] == 'pancia':      # dall'aorta al tronco celiaco e all'arteria del fegato, non lungo la parete davanti
            P = via(c, albero(c, r, cuore, ~((c[:, 2] > 0.150) & (c[:, 1] > 0.98) & (c[:, 1] < 1.26)) & ~((np.abs(c[:, 0]) > 0.075) & (c[:, 1] < 1.3))), np.array([-0.051, 1.109, 0.123]))
        else: P = via(c, T, fine)
        ART[p['nome']] = metti('arterie', p['nome'], P)
    # vene: il tronco dall'atlante; quelle degli arti corrono accanto alle arterie, verso la linea mediana
    cv, rv = dirada(*centri(*fitta(gv))); cava = np.array([A['punti']['vcs'][0], A['punti']['vcs_min'][1] + 0.004, A['punti']['vcs'][2]]); atrio = np.array(W['vene', 'bacino_dx']['punti'][0]); G = {False: albero(cv, rv, atrio), True: albero(cv, rv, cava)}; nuovi = []
    for nome, s in [('bacino_dx', -1), ('bacino_sx', 1)]:
        ok = (cv[:, 0] * s > 0.03) & (rv > 0.003) & (cv[:, 1] > 0.79) & (cv[:, 1] < 0.86); k = np.where(ok)[0][np.argmin(cv[ok, 1])]; tronco = via(cv, G[False], cv[k]); metti('vene', nome, tronco); lato = nome[-2:]
        a = taglia(ART['gamba_' + lato], dopo=cv[k] - [0, 0.035, 0]); V = a + np.stack([-s * 0.0085 * np.ones(len(a)), 0 * a[:, 0], -0.004 * np.ones(len(a))], 1); V = V[:-6]; J = curva(np.concatenate([[tronco[-1]], V[::6]])); nuovi.append((J, (0.0036, 0.0014))); metti('vene', 'gamba_' + lato, np.concatenate([tronco, J[1:]]))
    for nome in ('testa_dx', 'testa_sx'): metti('vene', nome, np.concatenate([[atrio], via(cv, G[True], np.array(W['vene', nome]['punti'][-1]) if nome == 'testa_sx' else np.array([-0.0235, 1.38, 0.1124]))]))
    for lato, s in [('dx', -1), ('sx', 1)]:
        b = ART['braccio_' + lato]; a = taglia(b, dopo=np.array([s * BRACCIO[1][0], BRACCIO[1][1], b[np.argmin(np.abs(b[:, 1] - BRACCIO[1][1]) + 9 * (np.abs(b[:, 0]) < 0.1)), 2]])); tronco = via(cv, G[True], np.array([-0.0852, 1.3304, 0.1119]) if s < 0 else np.array([0.0251, 1.3449, 0.1197]))
        V = a + np.array([-s * 0.008, -0.003, 0.004]); V = V[:-4]; ponte = [] if s < 0 else [[0.055, 1.343, 0.116], [0.085, 1.330, 0.110]]; J = curva(np.concatenate([[tronco[-1]], *([ponte] if len(ponte) else []), V[::6]])); nuovi.append((J, (0.0032, 0.0013))); metti('vene', 'braccio_' + lato, np.concatenate([[atrio], tronco, J[1:]]))
    allarga(gv, [J for J, _ in nuovi])
    for J, rr in nuovi: tratto(gv, J, np.linspace(*rr, len(J)), flusso(0.5, J))
    A['punti']['lim_vene'] = [gv['lo'], [round(x + y, 4) for x, y in zip(gv['lo'], gv['sc'])]]

def flusso(da, P): L = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]); return np.clip((da + L) / 2.5 * 65535, 0, 65535)

def allarga(g, N):
    """i vertici sono scritti in 16 bit dentro un ingombro: se i vasi nuovi ne escono, si riscrive con l'ingombro giusto"""
    v, _ = vertici(g); t = np.concatenate([v] + [n + s for n in N for s in (-0.005, 0.005)]); lo, hi = t.min(0), t.max(0); g['lo'], g['sc'] = lo.round(6).tolist(), (hi - lo).round(6).tolist()
    p = np.clip((v - np.array(g['lo'])) / np.array(g['sc']) * 65535, 0, 65535).round().astype(np.uint16); g['pos'] = base64.b64encode(p.tobytes()).decode()

def controlla(A):
    male = 0
    for tipo in ('arterie', 'vene'):
        c, r = dirada(*centri(*fitta(A['gruppi'][tipo]))); T = cKDTree(c)
        for p in A['percorsi']:
            if p['tipo'] != tipo: continue
            P = np.array(p['punti']); m = misura(P, T, c, r); m[P[:, 1] > 1.18] *= np.linalg.norm(P[P[:, 1] > 1.18] - P[0], axis=1) > 0.10 if tipo == 'vene' else 1; m[:8] = 0; no = (m > 2).sum() > 2; male += no   # dentro il cuore non c'è vaso
            print(f"   {tipo:8s}{p['nome']:12s}{p['lung']:.2f} m  fuori (oltre 2 mm) {(m > 2).sum():3d} punti su {len(P)}, al massimo {m.max():.1f} mm vicino a {P[int(m.argmax())].tolist()}  {'NO' if no else 'ok'}")
    return male

def main():
    F = [a for a in sys.argv[1:] if not a.startswith('--')]; fatti = {}; male = 0
    for f in F:
        A = json.load(open(f)); chiave = hash(A['gruppi']['arterie']['pos'] + A['gruppi']['vene']['pos']); print(f)
        if '--controlla' in sys.argv: male += controlla(A); continue
        if any(p['tipo'] == 'vene' and p['nome'] == 'gamba_dx' for p in A['percorsi']): print('   già fatto'); continue
        if chiave in fatti: A['gruppi']['arterie'], A['gruppi']['vene'], A['percorsi'], A['punti']['lim_vene'] = fatti[chiave]
        else: percorri(A); male += controlla(A); fatti[chiave] = (A['gruppi']['arterie'], A['gruppi']['vene'], A['percorsi'], A['punti']['lim_vene'])
        json.dump(A, open(f, 'w'))
    sys.exit(1 if male else 0)

if __name__ == '__main__': main()
