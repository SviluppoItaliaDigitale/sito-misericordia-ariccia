"""polmoni.py — superficie dei cinque lobi dei polmoni. L'atlante BodyParts3D ha bronchi e vasi di ogni lobo ma non la
superficie del polmone: qui si ricostruisce riempiendo lo spazio della gabbia toracica vera (dentro le coste, sopra il
diaframma, fuori da cuore, colonna e mediastino) e dando ogni punto al lobo del ramo più vicino. È uno schema."""
import os
import numpy as np
from scipy import ndimage as ndi
from scipy.sparse import coo_matrix
from scipy.spatial import ConvexHull, Delaunay, cKDTree
from skimage import measure
from anatomia import leggi_obj, semplifica

LOBI = {'lobo_dx_sup': 'FMA7333', 'lobo_dx_medio': 'FMA7383', 'lobo_dx_inf': 'FMA7337', 'lobo_sx_sup': 'FMA7370', 'lobo_sx_inf': 'FMA7371'}


def liscia(v, f, giri):
    """Toglie i gradini della griglia conservando il volume (Taubin): di taglio, nelle scissure, si vedevano come macchioline."""
    e = np.unique(np.sort(np.concatenate([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]]), 1), axis=0)
    A = coo_matrix((np.ones(2 * len(e)), (np.r_[e[:, 0], e[:, 1]], np.r_[e[:, 1], e[:, 0]])), shape=(len(v),) * 2).tocsr(); g = np.maximum(np.asarray(A.sum(1)), 1)
    for _ in range(giri):
        for l in (0.6, -0.53): v = v + l * (A @ v / g - v)
    return v


def lobi(d, el, passo=0.003):
    def punti(c): return np.concatenate([leggi_obj(os.path.join(d, x + '.obj'))[0] for x in sorted(el[c]) if os.path.exists(os.path.join(d, x + '.obj'))])
    cost, dia, cuore, colonna = punti('FMA7480'), punti('FMA13295'), punti('FMA7088'), punti('FMA9140')
    rami = {n: punti(c)[::6] for n, c in LOBI.items()}
    lo, hi = np.array([-0.15, 0.97, -0.01]), np.array([0.15, 1.40, 0.22])
    assi = [np.arange(a, b, passo) for a, b in zip(lo, hi)]; X, Y, Z = np.meshgrid(*assi, indexing='ij'); G = np.stack([X, Y, Z], -1).reshape(-1, 3)
    dentro = np.zeros(X.shape, bool)
    for j, y in enumerate(assi[1]):                       # contorno interno delle coste, strato per strato
        s = cost[np.abs(cost[:, 1] - y) < 0.014][:, [0, 2]]
        if len(s) < 20: continue
        c = s.mean(0); h = s[ConvexHull(s).vertices]; h = c + (h - c) * (1 - 0.011 / np.maximum(np.linalg.norm(h - c, axis=1), 0.02))[:, None]
        dentro[:, j, :] = Delaunay(h).find_simplex(np.stack([X[:, j, :], Z[:, j, :]], -1).reshape(-1, 2)).reshape(X.shape[0], -1) >= 0
    # sopra il diaframma: per ogni colonna (x, z) il punto più alto della cupola
    ad = cKDTree(dia[:, [0, 2]]); col = np.stack(np.meshgrid(assi[0], assi[2], indexing='ij'), -1).reshape(-1, 2)
    alto = np.array([dia[i, 1].max() if len(i) else 0 for i in ad.query_ball_point(col, 0.005)]).reshape(len(assi[0]), -1)
    vicino = ndi.distance_transform_edt(alto == 0, return_distances=False, return_indices=True); alto = ndi.gaussian_filter(alto[tuple(vicino)], 1.2)
    dentro &= Y > alto[:, None, :] + 0.002
    P = G.reshape(X.shape + (3,))
    def lontano(pt, r): return (cKDTree(pt).query(G, distance_upper_bound=r)[0] > r).reshape(X.shape)
    dentro &= lontano(cuore, 0.007) & lontano(colonna, 0.006)
    # il cuore è pieno e il mediastino sta in mezzo: fuori la fascia centrale e l'interno del cuore
    hc = Delaunay(cuore[ConvexHull(cuore).vertices]).find_simplex(G).reshape(X.shape) >= 0
    # davanti al cuore resterebbe un foglio spesso quasi zero, con le due facce che si intrecciano: lì il polmone si ferma (incisura cardiaca)
    ombra = ndi.binary_dilation(hc.any(2), iterations=2)[:, :, None] & (np.cumsum(hc.any((0, 1)))[None, None, :] > 0.55 * hc.any((0, 1)).sum())
    dentro &= ~hc & ~(ombra & (X > 0)) & (np.abs(X) > 0.016 + 0.006 * (Z < 0.06)) & ((Z < 0.185) | (np.abs(X) > 0.022))
    nomi = list(rami); tutti = np.concatenate([rami[n] for n in nomi]); qual = np.concatenate([np.full(len(rami[n]), k) for k, n in enumerate(nomi)])
    dist, idx = cKDTree(tutti).query(G, k=12); voti = np.stack([(np.exp(-dist / 0.006) * (qual[idx] == k)).sum(1) + 1e-9 for k in range(5)], -1)
    lato_dx = G[:, 0] < 0
    for k, n in enumerate(nomi): voti[lato_dx != ('_dx_' in n), k] = 0
    campi = [ndi.gaussian_filter(voti[:, k].reshape(X.shape) / np.maximum(voti.sum(1).reshape(X.shape), 1e-9), 2.2) for k in range(5)]
    lob = np.argmax(np.stack(campi, -1), -1); ok = dentro & (dist[:, 0].reshape(X.shape) < 0.034)
    out = {}
    for k, n in enumerate(nomi):
        m = ndi.binary_opening(ok & (lob == k), iterations=1); lab, q = ndi.label(m)
        if q > 1: m = lab == 1 + np.argmax(ndi.sum(m, lab, range(1, q + 1)))
        m = ndi.binary_fill_holes(m); v, f, _, _ = measure.marching_cubes(ndi.gaussian_filter(m.astype(float), 1.1), 0.56); v = liscia(v, f, 24)
        v = lo + v * passo; v, f = semplifica(v, f[:, ::-1].astype(np.int64), 0.45)
        out[n] = (v, f); print(f'   {n}: {m.sum() * passo ** 3 * 1e6:.0f} ml, triangoli {len(f)}, x {v[:, 0].min():.3f}…{v[:, 0].max():.3f}, y {v[:, 1].min():.3f}…{v[:, 1].max():.3f}')
    return out
