"""corpo_neutro.py — figura neutra per i video divulgativi: sul davanti del bacino la pelle dell'atlante si appoggia a una
superficie liscia che continua il profilo fra cosce e ventre (revisione del 1/1/2027: il contorno semplificato dell'inguine
si vedeva spezzato nel corpo trasparente). Il resto della pelle non cambia. Niente toppe: una toppa lascia la cucitura."""
import base64
import numpy as np
from scipy.ndimage import gaussian_filter1d
from anatomia import impacchetta, normali, semplifica


def pelle_neutra(v, f, frazione=0.35):
    v, f = semplifica(v, f, frazione); xs = np.arange(-0.11, 0.1101, 0.004)
    def profilo(y0):                                  # davanti del corpo a quota y0, in funzione di x, reso simmetrico
        s = v[np.abs(v[:, 1] - y0) < 0.008]; z = np.array([s[np.abs(np.abs(s[:, 0]) - abs(x)) < 0.006][:, 2].max(initial=0) for x in xs]); return gaussian_filter1d(z, 2.5)
    giu, su = profilo(0.662), profilo(0.822)
    def lim(x, y): h = np.clip((y - 0.69) / (0.815 - 0.69), 0, 1); h = h * h * (3 - 2 * h); return np.interp(x, xs, giu) * (1 - h) + np.interp(x, xs, su) * h
    zona = (np.abs(v[:, 0]) < 0.085) & (v[:, 1] > 0.668) & (v[:, 1] < 0.815) & (v[:, 2] > 0.06)
    L = lim(v[:, 0], v[:, 1]); fuori = np.where(zona, np.maximum(0, v[:, 2] - L), 0); w = v.copy(); w[:, 2] -= fuori
    n = normali(w, f); e = 0.002
    g = np.stack([-(lim(w[:, 0] + e, w[:, 1]) - lim(w[:, 0] - e, w[:, 1])) / (2 * e), -(lim(w[:, 0], w[:, 1] + e) - lim(w[:, 0], w[:, 1] - e)) / (2 * e), np.ones(len(w))], 1); g /= np.linalg.norm(g, axis=1, keepdims=True)
    k = np.clip((fuori - 0.0005) / 0.0025, 0, 1)[:, None]; n = n * (1 - k) + g * k; n /= np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9)
    c = v[f].mean(1); nf = np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 2]] - v[f[:, 0]]); nf /= np.maximum(np.linalg.norm(nf, axis=1, keepdims=True), 1e-12)
    resti = (np.abs(c[:, 0]) < 0.06) & (c[:, 1] > 0.668) & (c[:, 1] < 0.806) & (c[:, 2] > lim(c[:, 0], c[:, 1]) - 0.024) & (nf[:, 2] < 0.8)
    f = f[(fuori[f] <= 0.0015).all(1) & ~resti]       # pieghe e resti non si disegnano: di fronte la pelle è quasi invisibile
    G = impacchetta(w, f); G['nor'] = base64.b64encode(np.round(n * 127).astype(np.int8).tobytes()).decode()
    print(f'   bacino neutro: {int((fuori > 0.001).sum())} vertici appoggiati, al massimo {fuori.max() * 1000:.0f} mm'); return G
