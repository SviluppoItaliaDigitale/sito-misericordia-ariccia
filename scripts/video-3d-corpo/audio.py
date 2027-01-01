#!/usr/bin/env python3
"""audio.py — musica ed effetti originali della collana, composti in codice (numpy, scipy): nessun brano, campione o
melodia di altri. Musica: tappeto di accordi, pianoforte morbido, basso e campanelle a 72 battiti al minuto, con più o
meno strumenti secondo la scena e l'accordo finale sul cartello di chiusura. Effetti: respiro, passaggi, schede.
I tempi vengono dalla pagina costruita (window.__audio), così immagini e suoni restano insieme.
Uso, dalla cartella di lavoro: python3 audio.py CARTELLA_PUNTATA PAGINA.html → musica.wav, sfx/*.wav, colonna.json"""
import json, pathlib, sys, wave
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
SR = 48000


def salva(p, x, picco=0.7):
    x = np.atleast_2d(x.T).T; x = x / (np.abs(x).max() + 1e-9) * picco
    with wave.open(str(p), 'wb') as w: w.setnchannels(x.shape[1]); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype('<i2').tobytes())


def banda(x, a, b, o=2): return sosfilt(butter(o, [a, b], 'band', fs=SR, output='sos'), x, axis=0)
def basso(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x, axis=0)
def hz(n): return 440 * 2 ** ((n - 69) / 12)
SCALA = [0, 2, 4, 5, 7, 9, 11]


def nota(ton, g): return ton + 12 * (g // 7) + SCALA[g % 7]


def musica(cfg, A):
    rng = np.random.default_rng(100 + cfg['seme']); T = A['totale']; n = int((T + 0.5) * SR); fine = A['finale']
    bt = 60 / 72; bar = 4 * bt; nb = max(4, round(fine / bar)); bar = fine / nb; bt = bar / 4      # l'ultima battuta cade sul cartello
    L = np.zeros(n); R = np.zeros(n); ton = cfg['tonica']; giro = cfg['accordi']; sez = A['sezioni']
    def quale(t): return sum(t >= s - 0.3 for s in sez) - 1
    def metti(x, t, g, pan=0.0):
        i = int(t * SR); x = x[:max(0, n - i)]; L[i:i + len(x)] += x * g * np.cos((pan + 1) * np.pi / 4); R[i:i + len(x)] += x * g * np.sin((pan + 1) * np.pi / 4)
    def pad(f, d, br):
        m = int((d + 2.2) * SR); t = np.arange(m) / SR; x = np.zeros(m)
        for k in range(1, 7):
            for det in (-0.0017, 0.0019): x += np.sin(2 * np.pi * f * k * (1 + det) * t + rng.uniform(0, 6.28)) / k ** (2.1 - 0.5 * br)
        return x * np.minimum(1, t / 1.4) * np.clip((d + 2.2 - t) / 2.2, 0, 1) ** 1.3
    def piano(f, v):
        t = np.arange(int(3.2 * SR)) / SR; x = sum(np.sin(2 * np.pi * f * k * np.sqrt(1 + 0.0004 * k * k) * t) * np.exp(-t * (0.9 + 0.75 * k)) / k ** (1.7 - 0.4 * v) for k in range(1, 8))
        return x * np.minimum(1, t / 0.006) + 0.01 * basso(rng.standard_normal(len(t)), 900) * np.exp(-t / 0.02)
    def campana(f):
        t = np.arange(int(3.5 * SR)) / SR; return (np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * 2.76 * f * t) * np.exp(-t * 2)) * np.exp(-t * 1.3) * np.minimum(1, t / 0.004)
    motivo = [int(x) for x in rng.choice([0, 1, 2, 4], 8)]; figura = [0, 2, 4, 7, 4, 2, 4, 2]
    for b in range(nb + 1):
        t0 = b * bar; s = quale(t0); g = 0 if b == nb else giro[(b // 1) % len(giro)]
        den = [0.35, 0.7, 0.8, 0.45, 0.6, 0.8, 0.55, 0.0][min(s, 7)]; d = bar if b < nb else T - t0 - 1.2
        for k, x in enumerate([g, g + 4, g + 7, g + 9] + ([g + 8] if b % 4 == 2 else [])): metti(pad(hz(nota(ton, x)), d, den), t0, 0.085 / (1 + 0.15 * k), (-0.5, 0.4, -0.15, 0.6, 0)[k])
        metti(pad(hz(nota(ton - 12, g)), d, 0), t0, 0.13)
        if b == nb:
            for k, x in enumerate([0, 4, 7, 9, 14]): metti(piano(hz(nota(ton + 12, x)), 0.5), t0 + 0.09 * k, 0.20, -0.4 + 0.2 * k)
            metti(campana(hz(nota(ton + 24, 7))), t0 + 0.5, 0.05); break
        for q in range(8):
            if rng.random() < den + (0.25 if q % 4 == 0 else 0): metti(piano(hz(nota(ton + 12, g + figura[(q + b) % 8])), den), t0 + q * bt / 2 + rng.uniform(0, 0.012), 0.11 * (1 if q % 2 == 0 else 0.7), 0.45 * np.sin(q))
        if s in (1, 2, 4, 5) and b % 2 == 1:
            for q in range(3): metti(piano(hz(nota(ton + 24, g + motivo[(b + q) % 8])), 0.7), t0 + (0, 1.5, 2.5)[q] * bt, 0.085, 0.3)
        if s in (3, 4): metti(campana(hz(nota(ton + 24, g + 4 + 2 * (b % 2)))), t0 + bt * 2, 0.035, -0.5)
    x = np.stack([L, R], 1); ir = rng.standard_normal((int(2.2 * SR), 2)) * np.exp(-np.arange(int(2.2 * SR)) / SR / 0.55)[:, None]; ir = basso(ir, 4200); ir /= np.sqrt((ir ** 2).sum(0))
    x = basso(0.8 * x + 0.30 * np.stack([fftconvolve(x[:, k], ir[:, k])[:n] for k in (0, 1)], 1), 9000)
    t = np.arange(n) / SR; return x * (np.minimum(1, t / 0.8) * np.clip((T - t) / 2.0, 0, 1))[:, None]


def effetti(d, usati):
    rng = np.random.default_rng(7); d.mkdir(exist_ok=True)
    def rumore(s): return rng.standard_normal(int(s * SR))
    for nome, (dur, tipo) in usati.items():
        t = np.arange(int(dur * SR)) / SR; u = t / dur; base = nome.split('_')[0]
        if base == 'inspira': x = banda(rumore(dur), 500, 2600) * np.sin(np.pi * u ** 0.8) ** 1.5 * (0.5 + 0.5 * u)
        elif base == 'espira': x = banda(rumore(dur), 250, 1300) * np.sin(np.pi * u ** 0.55) ** 1.6
        elif base == 'passaggio': x = banda(rumore(dur), 300, 2400) * np.sin(np.pi * u) ** 3
        elif base == 'tuffo': x = banda(rumore(dur), 120, 1500) * np.sin(np.pi * u) ** 2.4 + 0.5 * np.sin(2 * np.pi * (70 + 60 * u) * t) * np.sin(np.pi * u) ** 3
        else: x = (np.sin(2 * np.pi * 880 * t) + 0.4 * np.sin(2 * np.pi * 1320 * t)) * np.exp(-t / 0.07) * np.minimum(1, t / 0.004)
        salva(d / f'{nome}.wav', x, {'inspira': 0.30, 'espira': 0.26, 'passaggio': 0.32, 'tuffo': 0.45}.get(base, 0.28))


if __name__ == '__main__':
    from playwright.sync_api import sync_playwright
    punt, pagina = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2]).resolve()
    with sync_playwright() as pw:
        b = pw.chromium.launch(args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']); p = b.new_page(); p.goto(f'file://{pagina}?render=1'); p.wait_for_function('window.__ready === true', timeout=90000); A = p.evaluate('window.__audio'); b.close()
    cfg = json.loads((punt / 'puntata.json').read_text()); salva('musica.wav', musica(cfg['musica'], A)); usati, ev = {}, []
    for e in sorted(A['effetti'], key=lambda e: e.get('inizio', e.get('evento'))):
        if 'durata' in e: nome = f"{e['file']}_{e['durata']:.1f}"; usati[nome] = (round(e['durata'], 1), 'a'); ev.append({'file': f'sfx/{nome}.wav', 'inizio': round(e['inizio'], 3), 'tipo': 'ambiente'})
        else: usati[e['file']] = ({'passaggio': 1.1, 'tuffo': 1.9}.get(e['file'], 0.4), 'c'); ev.append({'file': f"sfx/{e['file']}.wav", 'evento': round(e['evento'], 3), 'tipo': 'colpo'})
    colpi = -9; tenuti = []
    for e in ev:                                       # due colpi ad almeno 0,35 s l'uno dall'altro
        if e['tipo'] == 'colpo':
            if e['evento'] - colpi < 0.35: continue
            colpi = e['evento']
        tenuti.append(e)
    effetti(pathlib.Path('sfx'), usati)
    col = json.load(open('voce.parte.json')); col.update(durata=round(A['totale'], 3), musica=[{'file': 'musica.wav', 'inizio': 0, 'entrata': 0.5, 'uscita': 1.5}], effetti=tenuti)
    json.dump(col, open('colonna.json', 'w'), indent=1); print('durata', col['durata'], 'effetti', len(tenuti))
