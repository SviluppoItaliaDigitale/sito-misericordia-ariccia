"""riempi_cervello.py anatomia.json cartella_atlante uscita.json — la faccia inferiore dei lobi frontali. L'atlante non ha le
circonvoluzioni orbitarie: da davanti si vedeva una cavità scura sotto la fronte (puntata 1, rilievo del 2/1/2027). Si chiude lo
spazio fra i pezzi dei due lobi frontali, solo nella parte bassa, con una superficie liscia appena sotto quella vera: è un
riempimento dello schema, non una parte dell'atlante. Alessandro Cuollo."""
import collections, json, os, sys
import numpy as np
from scipy import ndimage as nd
from skimage.measure import marching_cubes
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'video-3d-rcp'))
from anatomia import aperti, impacchetta, leggi_obj, scarica, semplifica, unisci
from taglia_bronchi import apri, griglia, pezzi

PASSO, RAGGIO, SOTTO = 0.0012, 15, 1.6   # griglia in metri; raggio della chiusura e quanto il riempimento resta dietro la superficie vera, in passi


def disco(r):
    a = np.arange(-r, r + 1); return a[:, None] ** 2 + a[None] ** 2 <= r * r


def main():
    A = json.load(open(sys.argv[1])); d = scarica(sys.argv[2]); el = collections.defaultdict(set)
    for l in open(os.path.join(sys.argv[2], 'partof_element_parts.txt')).read().splitlines()[1:]:
        c, _, fj = l.split('\t'); el[c].add(fj)
    R, p = [], PASSO
    # un emisfero alla volta: frontale, temporale e insula insieme, così la superficie è continua dalla fronte al polo temporale
    for fr, te, ins in (('FMA72969', 'FMA72971', 'FMA72977'), ('FMA72970', 'FMA72972', 'FMA72978')):
        Q = {}
        for k, c in (('f', fr), ('t', te), ('i', ins)):
            P = [leggi_obj(os.path.join(d, x + '.obj'))[:2] for x in sorted(el[c]) if os.path.exists(os.path.join(d, x + '.obj'))]
            if not P: sys.exit('manca ' + c + ' ' + k)
            Q[k] = unisci(P)
        v, f = unisci(list(Q.values())); m = (RAGGIO + 4) * p; lo = v.min(0) - m; n = np.ceil((v.max(0) + m - lo) / p).astype(int); G = griglia(v, f, lo, n, p)
        x, y, z = (np.arange(n[i]) * p + lo[i] for i in range(3)); yf, yt, zt = Q['f'][0][:, 1].min(), Q['t'][0][:, 1].min(), np.percentile(Q['t'][0][:, 2], 45)
        # la profondità vista da davanti: una chiusura la riempie fino al bordo più basso attorno, quindi non restano conche né buchi
        H = np.where(G.any(2), n[2] - 1 - G[:, :, ::-1].argmax(2), 0).astype(float); C = nd.grey_closing(H, footprint=disco(RAGGIO)); C = np.minimum(nd.gaussian_filter(C, 2.5), C) - SOTTO
        E = np.arange(n[2])[None, None, :] < C[:, :, None]; E &= ((y > yt + 0.010) & (y < yf + 0.050))[None, :, None] & (z > zt)[None, None, :]
        V, T, *_ = marching_cubes(nd.gaussian_filter(np.pad(E, 3).astype(np.float32), 1.6), 0.5); V = (V - 3) * p + lo; lab = pezzi(len(V), T); g = np.bincount(lab[T[:, 0]]).argmax(); T = T[lab[T[:, 0]] == g]; u, i = np.unique(T, return_inverse=True); V, T = V[u], i.reshape(-1, 3)
        nn = np.cross(V[T[:, 1]] - V[T[:, 0]], V[T[:, 2]] - V[T[:, 0]]); T = T if (V[T[:, 0]] * nn).sum() > 0 else T[:, ::-1]
        V, T = semplifica(V, T, min(1, 9000 / len(T))); R.append((V, T)); print(fr, len(T), 'triangoli', V.min(0).round(3), V.max(0).round(3), 'aperti', aperti(V, T))
    v, f = apri(A['gruppi']['cervello']); V, F = unisci([(v, f)] + R); A['gruppi']['cervello'] = impacchetta(V, F); A['cervello_riempito'] = True
    # il diaframma dell'atlante sfiora le coste e qua e là le attraversa: si stringe di tre millimetri per parte
    v, f = apri(A['gruppi']['diaframma']); c = (v.min(0) + v.max(0)) / 2; v = v.copy(); v[:, [0, 2]] = c[[0, 2]] + (v[:, [0, 2]] - c[[0, 2]]) * 0.972; A['gruppi']['diaframma'] = impacchetta(v, f); json.dump(A, open(sys.argv[3], 'w'), separators=(',', ':'))


if __name__ == '__main__': main()
