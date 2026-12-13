"""Mette le riprese delle tre voci in tutte/ con la numerazione unica: bambino e bambina da OmniVoice (ov-bimbo, ov-bimba),
narratore Damien (r-narr). Nessuna trasformazione: quelle con Praat («Change gender») suonavano metalliche."""
import glob, os, re, shutil, parselmouth
from parselmouth.praat import call
os.makedirs('tutte', exist_ok=True)
for cartella, base, fs, pm, lento in [('ov-bimbo', 0, None, None, None), ('ov-bimba', 6, None, None, None), ('r-narr', 9, None, None, None)]:
    for f in glob.glob(f'{cartella}/line_*_take_*.wav'):
        n, r = map(int, re.findall(r'\d+', os.path.basename(f)))
        dest = f'tutte/line_{n+base}_take_{r}.wav'
        if fs is None: shutil.copy(f, dest); continue
        s = parselmouth.Sound(f)
        o = call(s, 'Change gender', 75, 600, fs, pm, 1.15, lento)
        o.scale_peak(0.9); o.save(dest, 'WAV')
print(len(glob.glob('tutte/*.wav')))
