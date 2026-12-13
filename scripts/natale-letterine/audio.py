"""Le letterine di Natale. Mix: voce di Damien ai tempi del piano, «Jul» di Scott Buckley sotto (CC BY 4.0), dissolvenze, loudness -16 LUFS."""
import json, subprocess
p = json.load(open('piano.json')); tot = p['tot']
ins = ['-i', '../bibbia-passo-lento/jul-scott-buckley.mp3']; filt = []; mix = []
n = 1
for f in p['frasi']:
    if not f['mp3']: continue
    ins += ['-i', f['mp3']]
    ms = int(f['da'] * 1000)
    filt.append(f'[{n}:a]aresample=48000,adelay={ms}|{ms},apad=whole_dur={tot}[v{n}]'); mix.append(f'[v{n}]'); n += 1
filt.append(f'{"".join(mix)}amix=inputs={len(mix)}:normalize=0[voce]')
filt.append(f'[0:a]aresample=48000,atrim=0:{tot},volume=0.035,afade=t=in:d=1.5,afade=t=out:st={tot-3}:d=3[mus]')
filt.append('[voce][mus]amix=inputs=2:normalize=0,loudnorm=I=-16:TP=-1.5:LRA=11[out]')
subprocess.run(['ffmpeg','-v','error','-y',*ins,'-filter_complex',';'.join(filt),'-map','[out]','-ar','48000','-ac','2','-t',str(tot),'audio.wav'], check=True)
print('audio ok')
