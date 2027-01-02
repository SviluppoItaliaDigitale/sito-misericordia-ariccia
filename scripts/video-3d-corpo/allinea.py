"""allinea.py CARTELLA/voce … [--prova] — tempi esatti delle parole nelle frasi registrate. Il riconoscitore vocale, che sceglie le
riprese, sbaglia i tempi intorno alle pause anche di 1,7 secondi (puntata 31, 2/1/2027): la parola si accendeva prima di essere
detta e le schede entravano in anticipo. Qui ogni lettera si allinea al suono (torchaudio MMS_FA) e si riscrivono t0 e t1 in
voce.json. Si lancia dopo «voce.py scegli» e prima di tempi.py. Alessandro Cuollo."""
import json, os, re, sys, unicodedata
import numpy as np, soundfile as sf, torch, torchaudio
torch.set_num_threads(int(os.environ.get('OMP_NUM_THREADS', 2)))
B = torchaudio.pipelines.MMS_FA; M = B.get_model(with_star=False); D = B.get_dict(star=None)


def nuda(w): return re.sub('[^a-z]', '', ''.join(c for c in unicodedata.normalize('NFD', w.lower()) if unicodedata.category(c) != 'Mn'))


def allinea(file, parole):
    z, sr = sf.read(file, dtype='float32', always_2d=True); y = torchaudio.functional.resample(torch.from_numpy(z.T.copy()).mean(0, keepdim=True), sr, 16000)
    with torch.inference_mode(): em, _ = M(y)
    W = [nuda(p) for p in parole]
    if not all(W): raise SystemExit(f'{file}: parola senza lettere in {parole}')
    a, s = torchaudio.functional.forced_align(em, torch.tensor([[D[c] for w in W for c in w]], dtype=torch.int32), blank=0)
    S = torchaudio.functional.merge_tokens(a[0], s[0].exp()); q = y.shape[1] / em.shape[1] / 16000; T, i = [], 0
    for w in W: T.append([max(0, S[i].start * q - 0.02), S[i + len(w) - 1].end * q + 0.06, float(np.mean([x.score for x in S[i:i + len(w)]]))]); i += len(w)
    for j in range(len(T) - 1): T[j][1] = min(T[j][1], T[j + 1][0]) if T[j + 1][0] > T[j][0] else T[j][1]
    return T


if __name__ == '__main__':
    prova = '--prova' in sys.argv
    for d in [x for x in sys.argv[1:] if x[0] != '-']:
        V = json.load(open(d + '/voce.json')); fuori = tot = 0; peggio = (0, '')
        for x in V:
            T = allinea(f"{d}/{x['file']}", [p['w'] for p in x['parole']])
            for p, t in zip(x['parole'], T):
                e = p['t0'] - t[0]; tot += 1; fuori += abs(e) > 0.35
                if abs(e) > abs(peggio[0]): peggio = (round(e, 2), f"{x['n']} «{p['w']}»")
                p['t0'], p['t1'] = round(t[0], 2), round(min(t[1], x['durata']), 2)
        if not prova: json.dump(V, open(d + '/voce.json', 'w'), ensure_ascii=False, indent=1)
        print(d, f'parole {tot}, spostate di oltre 0,35 s: {fuori}; la più lontana {peggio[0]} s alla frase {peggio[1]}', flush=True)
