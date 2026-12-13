"""Le letterine di Natale. Mix: voci ai tempi del piano, ognuna portata allo stesso volume medio (-17 dB RMS: le voci dei bambini
di OmniVoice escono 5-6 dB più basse di Damien), «Jul» di Scott Buckley sotto (CC BY 4.0), dissolvenze, loudness -16 LUFS."""
import json, subprocess
import numpy as np

def guadagno(f, obiettivo=-17.0):
    a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-f', 'f32le', '-ac', '1', '-'], capture_output=True, check=True).stdout, np.float32)
    return obiettivo - 20 * np.log10(np.sqrt(np.mean(a ** 2)) + 1e-9)

p = json.load(open('piano.json')); tot = p['tot']
ins = ['-i', '../bibbia-passo-lento/jul-scott-buckley.mp3']; filt = []; mix = []
n = 1
for f in p['frasi']:
    if not f['mp3']: continue
    ins += ['-i', f['mp3']]
    ms = int(f['da'] * 1000)
    filt.append(f'[{n}:a]aresample=48000,volume={guadagno(f["mp3"]):.2f}dB,adelay={ms}|{ms},apad=whole_dur={tot}[v{n}]'); mix.append(f'[v{n}]'); n += 1
filt.append(f'{"".join(mix)}amix=inputs={len(mix)}:normalize=0[voce]')
filt.append(f'[0:a]aresample=48000,atrim=0:{tot},volume=0.035,afade=t=in:d=1.5,afade=t=out:st={tot-3}:d=3[mus]')
filt.append('[voce][mus]amix=inputs=2:normalize=0,loudnorm=I=-16:TP=-1.5:LRA=11[out]')
subprocess.run(['ffmpeg','-v','error','-y',*ins,'-filter_complex',';'.join(filt),'-map','[out]','-ar','48000','-ac','2','-t',str(tot),'audio.wav'], check=True)
print('audio ok')
