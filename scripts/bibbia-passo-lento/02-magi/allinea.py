"""Voce gratuita Damien → voce/N.wav e tempi parola per parola in tempi.json (per i sottotitoli di rendi.py).
Per ogni frase sceglie, fra le riprese di voce_riserva.py, quella che il riconoscitore (faster-whisper) trascrive più
fedele al testo, toglie il silenzio ai bordi e ricava l'inizio di ogni parola allineando le lettere.
Uso: <python del venv con faster-whisper> allinea.py CARTELLA_RIPRESE"""
import difflib, json, re, subprocess, sys, unicodedata
from pathlib import Path
from faster_whisper import WhisperModel
import numpy as np

def pcm(f):  # audio a 16 kHz mono per il riconoscitore, letto con ffmpeg
    b = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', str(f), '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(b, np.float32)

cartella = Path(sys.argv[1]); out = Path('voce'); out.mkdir(exist_ok=True)
frasi = Path('testo-voce.txt').read_text(encoding='utf-8').strip().splitlines()
m = WhisperModel('small', device='cpu', compute_type='int8')
norm = lambda s: ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if c.isalnum())
tempi = {}; rapporto = []
for i, frase in enumerate(frasi):
    migliore = None
    for f in sorted(cartella.glob(f'line_{i+1}_take_*.wav')):
        seg, _ = m.transcribe(pcm(f), language='it', word_timestamps=True, beam_size=5)
        parole = [w for s in seg for w in s.words]
        testo = ' '.join(w.word.strip() for w in parole)
        r = difflib.SequenceMatcher(None, norm(frase), norm(testo)).ratio()
        if not migliore or r > migliore[0]: migliore = (r, f, parole, testo)
    r, f, parole, testo = migliore
    inizio = max(0, parole[0].start - 0.08); fine = parole[-1].end + 0.15
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(f), '-ss', f'{inizio:.3f}', '-to', f'{fine:.3f}', '-ar', '44100', str(out / f'{i}.wav')], check=True)
    # lettere del riconoscitore con il loro tempo
    lt = []
    for w in parole:
        n = norm(w.word); d = max(w.end - w.start, 0.01)
        lt += [(c, w.start + d * k / max(len(n), 1) - inizio) for k, c in enumerate(n)]
    sm = difflib.SequenceMatcher(None, norm(frase), ''.join(c for c, _ in lt), autojunk=False)
    mappa = {}
    for a, b, n in sm.get_matching_blocks():
        for k in range(n): mappa[a + k] = lt[b + k][1]
    starts = []; pos = 0
    for p in frase.split():
        n = len(norm(p)); t = next((mappa[k] for k in range(pos, pos + n) if k in mappa), None)
        starts.append(t); pos += n
    for k in range(len(starts)):  # buchi: interpolazione fra i vicini
        if starts[k] is None:
            prima = next((starts[j] for j in range(k - 1, -1, -1) if starts[j] is not None), 0.0)
            starts[k] = prima + 0.15
    starts[0] = 0.0
    starts = [round(max(a, starts[j - 1] if j else 0), 3) for j, a in enumerate(starts)]
    tempi[i] = starts
    rapporto.append(f'{i}: {f.name} fedeltà {r:.2f} · {testo}')
Path('tempi.json').write_text(json.dumps(tempi), encoding='utf-8')
print('\n'.join(rapporto))
