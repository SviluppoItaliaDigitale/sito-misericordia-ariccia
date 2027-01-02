#!/usr/bin/env python3
"""anatomia_corpo.py — modelli anatomici della collana «Il corpo umano in 3D», dall'atlante BodyParts3D.
Parte dall'anatomia della rianimazione (scripts/video-3d-rcp/anatomia.py: corpo, cuore, vasi, polmoni, gabbia toracica,
cervello, percorsi del sangue) e aggiunge ciò che serve alla puntata: i gruppi di PUNTATE e le linee centrali
dell'albero dei bronchi, dalla trachea ai rami più lontani, per far scorrere l'aria.
Dati: «BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International».
Uso: python3 anatomia_corpo.py --cartella BP3D --base anatomia-rcp.json --puntata 01 --uscita anatomia.json
"""
import argparse, collections, json, os, sys, zipfile
import numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components, dijkstra
from scipy.spatial import cKDTree

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'video-3d-rcp'))
from anatomia import scarica, leggi_obj, semplifica, unisci, impacchetta   # noqa: E402

# nome del gruppo -> (concetti FMA dell'albero PART-OF, file FJ dell'albero IS-A, frazione di triangoli)
# ossa del polso: nell'atlante non fanno parte del concetto «mano», senza di loro resta un vuoto fra avambraccio e dita
POLSO_DX = ['FMA23725'] + [f'FMA{k}' for k in (24435, 24437, 24439, 24441, 24443, 24446, 24448)]
POLSO_SX = [f'FMA{k}' for k in (24436, 24438, 24440, 24442, 24444, 24445, 24447, 24449)]
RESP = {'gruppi': {'laringe': ([], ['FJ2808', 'FJ2769'], 0.9)}, 'bronchi': True, 'lobi': True,
        'togli': ['clavicole', 'polmoni', 'papillari', 'valvole', 'sangue_ad', 'sangue_as', 'sangue_vd', 'sangue_vs']}
# addome: organi in più per le puntate su digestione, zuccheri, acqua e reni
ADDOME = dict(RESP, gruppi=dict(RESP['gruppi'], pancreas=(['FMA7198'], [], 0.6), stomaco=(['FMA7148'], [], 0.4), fegato=(['FMA7197'], [], 0.18),
              duodeno=(['FMA7206'], [], 0.5), reni=(['FMA7204', 'FMA7205'], [], 0.4), vescica=(['FMA15900'], [], 1), ureteri=(['FMA15571', 'FMA15572'], [], 0.5)))
# digerente intero (14) e fegato con vie biliari e vena porta (15)
DIGERENTE = dict(RESP, gruppi=dict(RESP['gruppi'], cranio=(['FMA46565'], [], 0.12), lingua=(['FMA54640'], [], 1.0), esofago=(['FMA7131'], [], 1.0), stomaco=(['FMA7148'], [], 1.0),
                 fegato=(['FMA7197'], [], 0.18), cistifellea=(['FMA7202'], [], 0.7), pancreas=(['FMA7198'], [], 0.6), duodeno=(['FMA7206'], [], 1.0), digiuno=(['FMA7207'], [], 0.9),
                 ileo=(['FMA7208'], [], 0.9), crasso=(['FMA7201'], [], 0.35), porta=(['FMA50735'], [], 0.35), biliari=(['FMA14668', 'FMA14669', 'FMA14670', 'FMA14539'], [], 0.6)))
# scheletro completo per le puntate su ossa e movimento
SCHELETRO = dict(RESP, gruppi=dict(RESP['gruppi'], cranio=(['FMA46565'], [], 0.16), cinto=(['FMA13322', 'FMA13323', 'FMA13395', 'FMA13396'], [], 0.4),
                 braccia=(['FMA23130', 'FMA23131', 'FMA23464', 'FMA23465', 'FMA23467', 'FMA23468'], [], 0.35), mani=(['FMA9713', 'FMA9714'] + POLSO_DX + POLSO_SX, [], 0.3),
                 bacino=(['FMA16580'], [], 0.3), femori=(['FMA24474', 'FMA24475'], [], 0.35), gambe=(['FMA24477', 'FMA24478', 'FMA24480', 'FMA24481', 'FMA24486', 'FMA24487'], [], 0.35),
                 piedi=(['FMA11343', 'FMA11344'], [], 0.3)))
# difese e rete linfatica (16): milza (albero IS-A), timo, intestino; sistema nervoso (17): midollo spinale e ossa
LINFA = dict(RESP, gruppi=dict(RESP['gruppi'], milza=([], ['FJ2561'], 0.6), timo=(['FMA9607'], [], 0.6), stomaco=(['FMA7148'], [], 1.0), digiuno=(['FMA7207'], [], 0.9), ileo=(['FMA7208'], [], 0.9)))
NERVI = dict(RESP, gruppi=dict(RESP['gruppi'], rachide=(['FMA13478'], [], 0.14), bacino=(['FMA16580'], [], 0.35), femori=(['FMA24474', 'FMA24475'], [], 0.5),
             braccia=(['FMA23130', 'FMA23131', 'FMA23464', 'FMA23465', 'FMA23467', 'FMA23468'], [], 0.35), mani=(['FMA9713', 'FMA9714'] + POLSO_DX + POLSO_SX, [], 0.3), bicipiti=([], ['FJ1478', 'FJ1512', 'FJ1478M', 'FJ1512M'], 0.5)))
# braccio sinistro che si piega (18): ossa separate e muscoli veri
MUSCOLI = dict(RESP, gruppi=dict(RESP['gruppi'], cinto=(['FMA13396', 'FMA13323'], [], 0.5), omero=(['FMA23131'], [], 0.8), ulna=(['FMA23468'], [], 0.9), radio=(['FMA23465'], [], 0.9), mano=(['FMA9714'] + POLSO_SX, [], 0.5),
               bicipite=([], ['FJ1478M', 'FJ1512M'], 0.8), tricipite=([], ['FJ1477M', 'FJ1479M', 'FJ1480M'], 0.7), brachiale=([], ['FJ1486M'], 0.7)))
# orecchie esterne vere (19): quelle interne l'atlante non le ha e si disegnano
UDITO = dict(RESP, gruppi=dict(RESP['gruppi'], orecchie=([], ['FJ2811'], 1)))
# occhi veri (20): sclera, cornea e iride dei due lati; la sezione si disegna
VISTA = dict(RESP, gruppi=dict(RESP['gruppi'], sclere=(['FMA58271', 'FMA58272'], [], 0.06), iridi=(['FMA58236', 'FMA58237'], [], 0.3), cornee=(['FMA58239', 'FMA58240'], [], 0.2)))
# staminali e riparazione (25): scheletro con il fegato
RIPARA = dict(SCHELETRO, gruppi=dict(SCHELETRO['gruppi'], fegato=(['FMA7197'], [], 0.5)), fondi=['fegato'])
# midollo osseo e reni (26)
MIDOLLO = dict(SCHELETRO, gruppi=dict(SCHELETRO['gruppi'], reni=(['FMA7204', 'FMA7205'], [], 0.4)))
# ghiandole (29): ipofisi, ipotalamo, surreni veri; sella e tiroide si disegnano
ORMONI = dict(ADDOME, gruppi=dict(ADDOME['gruppi'], ipofisi=(['FMA13889'], [], 1), ipotalamo=(['FMA62008'], [], 1), surreni=(['FMA15629', 'FMA15630'], [], 1)))
# encefalo diviso (30 e seguenti): lobi, parte profonda, cervelletto, tronco e midollo separati; il corpo calloso si disegna
_L = {'frontale': (72969, 72970), 'parietale': (72973, 72974), 'temporale': (72971, 72972), 'occipitale': (72975, 72976)}
LOBI_CERV = {f'{n}_{l}': ([f'FMA{k}'], [], 0.45) for n, c in _L.items() for l, k in zip(('dx', 'sx'), c)}
CERVELLO = dict(RESP, gruppi=dict(RESP['gruppi'], **LOBI_CERV, prof_dx=(['FMA72977'], ['FJ1740', 'FJ1806', 'FJ1807'], 0.35), prof_sx=(['FMA72978'], ['FJ1739', 'FJ1758', 'FJ1759'], 0.35),
                cervelletto=(['FMA67944'], [], 0.5), tronco=(['FMA79876'], [], 0.6), midollo=(['FMA7647'], [], 0.6)))
# sonno (31): encefalo diviso, occhi con le palpebre, ipotalamo, epifisi e ippocampi
SONNO = dict(CERVELLO, gruppi=dict(CERVELLO['gruppi'], **VISTA['gruppi'], palpebre=(['FMA54440', 'FMA54441', 'FMA54443', 'FMA54444'], [], 0.5), ipotalamo=(['FMA62008'], [], 1), epifisi=(['FMA62033'], [], 1),
             ippocampi=(['FMA72713', 'FMA72714'], [], 0.6)))
# naso e bocca (33): solo encefalo diviso; la sezione di naso, palato, lingua e gola si disegna sulle misure dell'atlante
# denti (34): i 28 denti e le gengive veri, divisi in arcata di sopra e di sotto; il dente aperto si disegna
DENTI = dict(RESP, gruppi=dict(RESP['gruppi'], cranio=(['FMA46565'], [], 0.25), denti_inf=([], [f'FJ{k}' for k in (*range(1254, 1261), *range(1268, 1275))], 0.9), denti_sup=([], [f'FJ{k}' for k in (*range(1261, 1268), *range(1275, 1282))], 0.9),
             gengiva_sup=([], ['FJ1252'], 0.9), gengiva_inf=([], ['FJ1253'], 0.9), mandibola=(['FMA52748'], [], 0.5)))
# riproduzione (36): organi interni maschili veri, con la linea centrale dei dotti; quelli femminili si disegnano
RIPRO = dict(RESP, gruppi=dict(RESP['gruppi'], bacino=(['FMA16580'], [], 0.4), testicoli=([], ['FJ3138', 'FJ3142'], 1), epididimi=([], ['FJ3136', 'FJ3141'], 1), deferenti=([], ['FJ3135', 'FJ3140'], 0.8),
             vescichette=([], ['FJ3137', 'FJ3143'], 1), prostata=([], ['FJ3139'], 1), uretra=([], ['FJ3148'], 1), vescica=(['FMA15900'], [], 1)), linee={'deferente_sx': 'FJ3135', 'uretra': 'FJ3148'})
# gravidanza (37): bacino vero; utero, placenta e feto si disegnano
MATERNO = dict(RESP, gruppi=dict(RESP['gruppi'], bacino=(['FMA16580'], [], 0.4)))
# crescita (38): femore, ghiandole e testicolo isolati; nessun corpo in scena
CRESCITA = dict(RESP, gruppi=dict(RESP['gruppi'], femore=(['FMA24475'], [], 0.6), ipofisi=(['FMA13889'], [], 1), ipotalamo=(['FMA62008'], [], 1), testicolo=([], ['FJ3138'], 1)))
# tutto il corpo (40): addome completo di intestino
INSIEME = dict(ADDOME, gruppi=dict(ADDOME['gruppi'], digiuno=(['FMA7207'], [], 0.9), ileo=(['FMA7208'], [], 0.9), crasso=(['FMA7201'], [], 0.35)))
PUNTATE = {
    '02': RESP, '03': RESP, '04': RESP, '05': RESP, '06': ADDOME, '10': SCHELETRO, '11': ADDOME, '14': DIGERENTE, '15': DIGERENTE, '16': LINFA, '17': NERVI, '18': MUSCOLI, '19': UDITO, '20': VISTA, '21': INSIEME, '22': RESP, '23': RESP, '24': RESP, '25': RIPARA, '26': MIDOLLO, '27': ADDOME, '28': RESP, '29': ORMONI, '30': CERVELLO, '31': SONNO, '32': CERVELLO, '33': CERVELLO, '34': DENTI, '35': DIGERENTE, '36': RIPRO, '37': MATERNO, '38': CRESCITA, '39': ADDOME, '40': INSIEME,
    '01': {'gruppi': {'laringe': ([], ['FJ2808', 'FJ2769'], 0.9)},
           'togli': ['clavicole', 'polmoni', 'papillari', 'valvole', 'sangue_ad', 'sangue_as', 'sangue_vd', 'sangue_vs'], 'bronchi': True, 'lobi': True},
}
# alberi bronchiali segmentali (PART-OF): per ognuno si segue il ramo più lungo
SEGMENTI = ['FMA68211', 'FMA68212', 'FMA68213', 'FMA68214', 'FMA68215', 'FMA68216', 'FMA68218', 'FMA68220', 'FMA68221',
            'FMA68321', 'FMA68222', 'FMA68223', 'FMA68225', 'FMA68226', 'FMA68227', 'FMA68228', 'FMA68230', 'FMA68231',
            'FMA68232', 'FMA68233']


LISCIA = {'vescica': (2, 14), 'omero': (1, 3), 'ulna': (1, 3), 'radio': (1, 3)}   # suddivisioni e giri di lisciatura


def affina(v, f, volte=2, giri=14):
    """Organi che l'atlante ha con pochi triangoli (la vescica ne ha poco più di duecento): si suddividono e si lisciano,
    con un passo di ritorno che conserva il volume (Taubin), così non restano spigoli né tacche."""
    _, i, inv = np.unique(np.round(v, 6), axis=0, return_index=True, return_inverse=True); v, f = v[i], inv.reshape(-1)[f]
    f = f[(f[:, 0] != f[:, 1]) & (f[:, 1] != f[:, 2]) & (f[:, 2] != f[:, 0])]
    for _ in range(volte):
        e = np.sort(np.concatenate([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]]), 1); u, k = np.unique(e, axis=0, return_inverse=True)
        m = (k.reshape(-1) + len(v)).reshape(3, -1); v = np.concatenate([v, v[u].mean(1)])
        f = np.concatenate([np.stack([f[:, 0], m[0], m[2]], 1), np.stack([f[:, 1], m[1], m[0]], 1), np.stack([f[:, 2], m[2], m[1]], 1), m.T])
        e = np.unique(np.sort(np.concatenate([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]]), 1), axis=0)
        A = coo_matrix((np.ones(2 * len(e)), (np.r_[e[:, 0], e[:, 1]], np.r_[e[:, 1], e[:, 0]])), shape=(len(v),) * 2).tocsr(); g = np.asarray(A.sum(1)); g[g == 0] = 1
        for _ in range(giri):
            for l in (0.6, -0.55): v = v + l * (A @ v / g - v)
    return v, f


def fondi(v, f, passo=0.0016, chiudi=3):
    """Organo che l'atlante ha in segmenti staccati (il fegato): lo riempie in una griglia, chiude le fessure e ne ricava un'unica superficie liscia."""
    from scipy import ndimage as nd
    from skimage.measure import marching_cubes
    lo = v.min(0) - 8 * passo; n = np.ceil((v.max(0) - lo) / passo).astype(int) + 8; G = np.zeros(n, bool); a, b, c = v[f[:, 0]], v[f[:, 1]], v[f[:, 2]]
    k = int(max(np.linalg.norm(b - a, axis=1).max(), np.linalg.norm(c - a, axis=1).max()) / passo * 1.6) + 2
    for i in range(k + 1):
        for j in range(k + 1 - i): q = np.round((a + (b - a) * i / k + (c - a) * j / k - lo) / passo).astype(int); G[q[:, 0], q[:, 1], q[:, 2]] = True
    G = nd.binary_dilation(G, iterations=chiudi); G = nd.binary_fill_holes(G); G = nd.binary_erosion(G, iterations=chiudi)
    V, T, *_ = marching_cubes(nd.gaussian_filter(G.astype(np.float32), 1.6), 0.5); return semplifica(V * passo + lo, T[:, ::-1], 0.25)


def grafo(v, f, salto):
    e = np.concatenate([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]], cKDTree(v).query_pairs(salto, output_type='ndarray')])
    w = np.linalg.norm(v[e[:, 0]] - v[e[:, 1]], axis=1) + 1e-6
    G = coo_matrix((w, (e[:, 0], e[:, 1])), shape=(len(v),) * 2).tocsr()
    G = G.maximum(G.T)
    n, lab = connected_components(G, directed=False)
    grande = np.bincount(lab).argmax(); dentro = {grande}; extra = []
    while len(dentro) < n:                       # pezzi staccati: si agganciano al punto più vicino già raggiunto
        si = np.isin(lab, list(dentro)); ii = np.where(~si)[0]; jj = np.where(si)[0]
        d, k = cKDTree(v[jj]).query(v[ii]); m = int(np.argmin(d))
        extra.append((ii[m], jj[k[m]], d[m] + 1e-6)); dentro.add(lab[ii[m]])
    if extra:
        x = np.array(extra); a, b = x[:, 0].astype(int), x[:, 1].astype(int)
        G = G + coo_matrix((np.r_[x[:, 2], x[:, 2]], (np.r_[a, b], np.r_[b, a])), shape=G.shape).tocsr()
        print(f'   bronchi: {len(extra)} agganci, il più lungo {x[:, 2].max() * 1000:.1f} mm')
    return G


def percorsi_bronchi(d, el):
    pezzi, seg = [], []
    di = {x: s for s in SEGMENTI for x in el[s]}
    for fj in sorted(el['FMA7393']):
        p = os.path.join(d, fj + '.obj')
        if os.path.exists(p):
            v, f, _ = leggi_obj(p); pezzi.append((v, f)); seg += [di.get(fj, '')] * len(v)
    v, f = unisci(pezzi); seg = np.array(seg)
    cima = np.where(v[:, 1] > v[:, 1].max() - 0.004)[0]
    dist, pred, _ = dijkstra(grafo(v, f, 0.0015), indices=cima, min_only=True, return_predecessors=True)
    albero = cKDTree(v); out = []
    for s in SEGMENTI:
        idx = np.where(seg == s)[0]
        if not len(idx): print('   ramo senza parti:', s); continue
        k = idx[np.argmax(dist[idx])]; cam = []
        while k >= 0: cam.append(k); k = pred[k]
        cam = cam[::-1]; C = []
        for i in cam:
            r = 0.016 if dist[i] < 0.11 else 0.010 if dist[i] < 0.16 else 0.005
            vic = [j for j in albero.query_ball_point(v[i], r) if abs(dist[j] - dist[i]) < 0.003]
            C.append(v[vic].mean(0))
        C = np.array(C)
        L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(C, axis=0), axis=1))]
        tieni = np.r_[True, np.diff(L) > 1e-7]; C, L = C[tieni], L[tieni]
        u = np.linspace(0, L[-1], max(40, int(L[-1] / 0.002)))
        R = np.stack([np.interp(u, L, C[:, j]) for j in range(3)], 1)
        for _ in range(12): R[1:-1] = 0.25 * R[:-2] + 0.5 * R[1:-1] + 0.25 * R[2:]
        # distanza dalla parete lungo il percorso: dà il raggio e prova che la linea sta dentro il tubo
        rag = albero.query(R)[0]
        out.append({'nome': s, 'lato': 'dx' if R[-1, 0] < 0 else 'sx', 'lung': round(float(np.linalg.norm(np.diff(R, axis=0), axis=1).sum()), 4),
                    'punti': R.round(5).tolist(), 'raggio': rag.round(5).tolist()})
        print(f"   {s} {out[-1]['lato']}: {out[-1]['lung'] * 1000:.0f} mm, raggio in cima {rag[5] * 1000:.1f} mm, in fondo {rag[-3] * 1000:.1f} mm")
    return out


def linea(v, f, passi=26):
    """linea centrale di un dotto: distanza lungo la maglia dal punto più basso, poi media per fasce"""
    u, inv = np.unique(v.round(6), axis=0, return_inverse=True); inv = inv.ravel(); e = np.vstack([inv[f[:, [0, 1]]], inv[f[:, [1, 2]]], inv[f[:, [2, 0]]]]); w = np.linalg.norm(u[e[:, 0]] - u[e[:, 1]], axis=1) + 1e-9
    M = coo_matrix((w, (e[:, 0], e[:, 1])), shape=(len(u), len(u))).tocsr(); d = dijkstra(M, directed=False, indices=int(u[:, 1].argmin())); ok = np.isfinite(d); d1 = dijkstra(M, directed=False, indices=int(np.where(ok, d, -1).argmax())); ok &= np.isfinite(d1)
    k = np.minimum(np.where(ok, d1 / d1[ok].max() * passi, 0).astype(int), passi - 1)
    return [u[ok & (k == i)].mean(0).round(5).tolist() for i in range(passi) if (ok & (k == i)).any()][::-1]


def main():
    ap = argparse.ArgumentParser()
    for x in ['cartella', 'base', 'puntata', 'uscita']: ap.add_argument('--' + x, required=True)
    a = ap.parse_args(); cfg = PUNTATE[a.puntata]
    d = scarica(a.cartella); el = collections.defaultdict(set)
    for l in open(os.path.join(a.cartella, 'partof_element_parts.txt')).read().splitlines()[1:]:
        c, _, fj = l.split('\t'); el[c].add(fj)
    A = json.load(open(a.base))
    for g in cfg.get('togli', []): A['gruppi'].pop(g, None)
    for nome, (conc, isa, fraz) in cfg['gruppi'].items():
        file = [os.path.join(d, x + '.obj') for c in conc for x in sorted(el[c])]
        for x in isa:
            p = os.path.join(a.cartella, 'isa', x + '.obj')
            if not os.path.exists(p):
                os.makedirs(os.path.dirname(p), exist_ok=True)
                with zipfile.ZipFile(os.path.join(a.cartella, 'isa.zip')) as z:
                    open(p, 'wb').write(z.read(f'isa_BP3D_4.0_obj_99/{x}.obj'))
            file.append(p)
        pezzi = [semplifica(*leggi_obj(p)[:2], fraz) for p in file if os.path.exists(p)]
        if not pezzi: sys.exit('gruppo vuoto: ' + nome)
        v, f = unisci(pezzi); v, f = affina(v, f, *LISCIA[nome]) if nome in LISCIA else (v, f); v, f = fondi(v, f) if nome in cfg.get('fondi', []) else (v, f); A['gruppi'][nome] = impacchetta(v, f)
        A['punti'][nome] = v.mean(0).round(4).tolist()
        print(f'{nome:12s} parti {len(pezzi)} triangoli {len(f)}')
    for nome, fj in cfg.get('linee', {}).items(): A.setdefault('linee', {})[nome] = linea(*leggi_obj(os.path.join(a.cartella, 'isa', fj + '.obj'))[:2])
    if cfg.get('lobi'):
        from polmoni import lobi
        for nome, (v, f) in lobi(d, el).items(): A['gruppi'][nome] = impacchetta(v, f)
    from corpo_neutro import pelle_neutra
    A['gruppi']['pelle'] = pelle_neutra(*leggi_obj(os.path.join(d, next(iter(el['FMA7163'])) + '.obj'))[:2])
    for nome, g in A['gruppi'].items():
        A['punti']['lim_' + nome] = [g['lo'], [round(x + y, 4) for x, y in zip(g['lo'], g['sc'])]]
    if cfg.get('bronchi'): A['bronchi'] = percorsi_bronchi(d, el)
    from vasi import percorri; percorri(A)      # percorsi del sangue dentro i vasi, arteria del braccio e vene degli arti
    json.dump(A, open(a.uscita, 'w')); print('scritto', a.uscita, os.path.getsize(a.uscita) // 1024, 'KB')


if __name__ == '__main__':
    main()
