#!/usr/bin/env python3
"""scatti.py VIDEO.mp4 [...]: cerca oggetti che compaiono o spariscono in un solo fotogramma (salto isolato nella differenza fra
fotogrammi vicini). Nato dalla puntata 3, 1/1/2027: il corpo spariva di colpo nel passaggio al vaso. Esce con 1 se trova qualcosa. Alessandro Cuollo."""
import subprocess, sys
import numpy as np
male = 0
for f in sys.argv[1:]:
    w, h = map(int, subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout.split(',')[:2])
    W, H = (480, 180) if w > h else (270, 248); taglio = 'crop=iw:ih*0.64:0:ih*0.125' if w > h else 'crop=iw:ih*0.50:0:ih*0.165';   # solo la scena: titolo e sottotitoli cambiano di netto per scelta
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', f, '-vf', f'{taglio},scale={W}:{H}:flags=area,format=gray', '-f', 'rawvideo', '-'], stdout=subprocess.PIPE)
    D, prima = [0.0], None
    while len(b := p.stdout.read(W * H)) == W * H:
        q = np.frombuffer(b, np.uint8).astype(np.int16)
        if prima is not None: D.append(float(np.abs(q - prima).mean()))
        prima = q
    D = np.array(D); T = []
    for i in range(3, len(D) - 3):
        vicini = np.r_[D[i - 3:i], D[i + 1:i + 4]]
        if D[i] > 1.35 * vicini.max() and D[i] - vicini.max() > 0.25: T.append((i / 30, D[i], vicini.max()))
    print(f'{f}: {len(D)} fotogrammi, {len(T)} scatti'); male += len(T)
    for t, d, v in T: print(f'   t={t:6.2f} s · salto {d:.2f}, intorno {v:.2f}')
sys.exit(1 if male else 0)
