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
from taglia_bronchi import apri, pezzi

CH = 20


def griglia(v, f, lo, n, p):
    G = np.zeros(n, bool); a, b, c = v[f[:, 0]], v[f[:, 1]], v[f[:, 2]]; k = np.ceil(np.maximum(np.linalg.norm(b - a, axis=1), np.linalg.norm(c - a, axis=1)) / p * 1.6).astype(int) + 1
    for m in np.unique(k):
        q = k == m
        for i in range(m + 1):
            for j in range(m + 1 - i): x = np.round((a[q] + (b[q] - a[q]) * i / m + (c[q] - a[q]) * j / m - lo) / p).astype(int); G[x[:, 0], x[:, 1], x[:, 2]] = True
    return nd.binary_fill_holes(G)


def main():
    A = json.load(open(sys.argv[1])); d = scarica(sys.argv[2]); el = collections.defaultdict(set)
    for l in open(os.path.join(sys.argv[2], 'partof_element_parts.txt')).read().splitlines()[1:]:
        c, _, fj = l.split('\t'); el[c].add(fj)
    R, p = [], 0.001
    for lobo in ('FMA72969', 'FMA72970'):
        P = [leggi_obj(os.path.join(d, x + '.obj'))[:2] for x in sorted(el[lobo]) if os.path.exists(os.path.join(d, x + '.obj'))]
        v, f = unisci(P); lo = v.min(0) - 0.045; n = np.ceil((v.max(0) + 0.045 - lo) / p).astype(int); G = griglia(v, f, lo, n, p)
        D = nd.distance_transform_edt(~G); Q = D <= CH; E = nd.distance_transform_edt(Q); Q = E > CH + 1.2      # chiusura di CH mm, poi poco sotto la superficie
        y0 = v[:, 1].min(); giu = np.arange(n[1]) * p + lo[1]; Q &= (giu < y0 + 0.034)[None, :, None]
        V, T, *_ = marching_cubes(nd.gaussian_filter(np.pad(Q, 3).astype(np.float32), 1.5), 0.5); V = (V - 3) * p + lo; lab = pezzi(len(V), T); g = np.bincount(lab[T[:, 0]]).argmax(); T = T[lab[T[:, 0]] == g]; u, i = np.unique(T, return_inverse=True); V, T = V[u], i.reshape(-1, 3)
        nn = np.cross(V[T[:, 1]] - V[T[:, 0]], V[T[:, 2]] - V[T[:, 0]]); T = T if (V[T[:, 0]] * nn).sum() > 0 else T[:, ::-1]
        V, T = semplifica(V, T, min(1, 5000 / len(T))); R.append((V, T)); print(lobo, len(T), 'triangoli', V.min(0).round(3), V.max(0).round(3), 'aperti', aperti(V, T))
    v, f = apri(A['gruppi']['cervello']); V, F = unisci([(v, f)] + R); A['gruppi']['cervello'] = impacchetta(V, F); A['cervello_riempito'] = True; json.dump(A, open(sys.argv[3], 'w'), separators=(',', ':'))


if __name__ == '__main__': main()
