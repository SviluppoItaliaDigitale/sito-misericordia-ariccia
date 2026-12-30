"""Le letterine di Natale (video del 13/12/2026). Titolo, immagini e crediti in dati.py; schema preso dagli episodi della Bibbia a passo lento.
Rende i fotogrammi: piano dei tempi dalle frasi di voce/ (Damien, voce gratuita; tempi delle parole in tempi.json da allinea.py), pagina.html con Playwright, cornice di
microtesto del motore del sito (grafica-brand/firma-e-cornice.js) incisa in ogni fotogramma. Poi audio.py e ffmpeg.
Uso, da questa cartella: python3 rendi.py [--bozza]  →  fotogrammi/ ; python3 audio.py → audio.wav ;
ffmpeg -framerate 30 -i fotogrammi/%05d.jpg -i audio.wav -c:v libx264 -preset slow -b:v 1900k -maxrate 2500k -bufsize 5000k -pix_fmt yuv420p -movflags +faststart -c:a aac -b:a 128k -shortest video.mp4"""
import json, subprocess, sys, os
from pathlib import Path
import numpy as np
from PIL import Image
from playwright.sync_api import sync_playwright
sys.path.insert(0, '.')
sys.path.insert(0, '..')
from anno_grafica import anno
from dati import F, TITOLO, SOTTO, CREDITI, MOTO, LETTERE
TEMPI = json.load(open('tempi.json')) if Path('tempi.json').exists() else {}
FPS = 30
V = Path('voce')
CHROMIUM = '/opt/pw-browsers/chromium'  # sessioni cloud; sul PC si usa il Chromium di Playwright
bozza = '--bozza' in sys.argv
def durata(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',str(f)]))
# piano: pausa iniziale, frasi con pause, cartello finale
t = 0.8; frasi = []
PAUSE = [1.0, 0.9, 1.0, 0.9, 1.0, 1.4, 0.8, 0.9, 1.3, 0.9, 0.8, 0.9, 0.9, 1.4]
for i, (testo, img, ts) in enumerate(F):
    mp3 = V / f'{i}.wav'
    d = durata(mp3)
    ts = TEMPI.get(str(i), ts)
    parole = testo.split()
    if ts is None: ts = [d * j / len(parole) for j in range(len(parole))]
    assert len(ts) == len(parole), (i, len(ts), len(parole))
    frasi.append(dict(i=i, da=round(t,3), a=round(t+d+0.35,3), dur=d, img=img, parole=parole, t=ts, mp3=str(mp3) if mp3.exists() else None))
    t += d + (PAUSE[i] if i < len(PAUSE) else 0)
fine_da = t + 0.6; TOT = fine_da + 4.6
clip = []
for f in frasi:
    if clip and clip[-1]['img'] == f['img']: clip[-1]['a'] = f['a']
    else: clip.append(dict(img=f['img'], da=max(0, f['da']-0.6) if clip else 0, a=f['a']))
for k in range(len(clip)-1): clip[k]['a'] = clip[k+1]['da']
clip[-1]['a'] = TOT
for c in clip: o,dx,dy = MOTO[c['img']]; c.update(o=o, dx=dx, dy=dy, credito=CREDITI[c['img']])
lettere = [dict(testo=te, da=frasi[i0]['da'], a=frasi[i1]['a']) for te, i0, i1 in LETTERE]
piano = dict(titolo=TITOLO, sotto=SOTTO, frasi=frasi, clip=clip, lettere=lettere, titoloFino=4.5, fineDa=fine_da, tot=TOT)
json.dump(piano, open('piano.json','w'), ensure_ascii=False, indent=1)
print('durata', round(TOT,2))
N = int(TOT * FPS)
out = Path('fotogrammi'); out.mkdir(exist_ok=True)
pass  # i fotogrammi si sovrascrivono
# maschera della cornice dal motore del sito (corniceSovrapposta su fondo nero = bianco con alfa = maschera × 0,32)
with sync_playwright() as pw:
    b = (pw.chromium.launch(executable_path=CHROMIUM, args=['--allow-file-access-from-files']) if Path(CHROMIUM).exists() else pw.chromium.launch(args=['--allow-file-access-from-files'])); pg = b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('file://' + str(Path('pagina.html').resolve()))
    pg.add_script_tag(path='../grafica-brand/firma-e-cornice.js')
    pg.evaluate('prepara(%s)' % json.dumps(piano))
    pg.evaluate("document.fonts.load('600 9px Montserrat')")
    m = pg.evaluate("""(anno) => { const t=document.createElement('canvas');t.width=1080;t.height=1920;
      const f=document.createElement('canvas');f.width=1080;f.height=1920;const c=f.getContext('2d');c.fillStyle='#000';c.fillRect(0,0,1080,1920);
      const r=corniceSovrapposta(t,f,{anno});return {dati:t.toDataURL('image/png'), r}; }""", anno('2026-12-17'))  # data della news
    import base64, io
    maschera = np.array(Image.open(io.BytesIO(base64.b64decode(m['dati'].split(',')[1]))))[:,:,3].astype(np.float32)/255.0
    passo = 6 if bozza else 1
    CHIARO = np.array([255,255,255],np.float32); SCURO = np.array([11,37,80],np.float32)
    s = 16  # le strisce della cornice stanno nei primi 13 px di ogni bordo
    STRISCE = [(slice(0,s),slice(0,1080)),(slice(1920-s,1920),slice(0,1080)),(slice(s,1920-s),slice(0,s)),(slice(s,1920-s),slice(1080-s,1080))]
    assert maschera[s:1920-s, s:1080-s].max() == 0, 'la cornice esce dalle strisce'
    PARTE = next((int(x.split('=')[1]) for x in sys.argv if x.startswith('--parte=')), 0)
    PARTI = next((int(x.split('=')[1]) for x in sys.argv if x.startswith('--parti=')), 1)
    assert 0 <= PARTE < PARTI, 'le parti vanno da 0 a PARTI-1 (con --parti=3: 0, 1, 2)'
    for n in range(PARTE*passo, N, passo*PARTI):
        pg.evaluate(f'render({n/FPS})')
        png = pg.screenshot(type='png')
        a = np.array(Image.open(io.BytesIO(png)).convert('RGB'))
        for (ys, xs) in STRISCE:
            s = a[ys, xs].astype(np.float32); k = maschera[ys, xs][:, :, None]
            lum = 0.299*s[:,:,0]+0.587*s[:,:,1]+0.114*s[:,:,2]
            tono = np.where((lum<140)[:,:,None], CHIARO, SCURO)
            a[ys, xs] = (s + (tono - s) * k).clip(0,255).astype(np.uint8)
        Image.fromarray(a).save(out/f'{n:05d}.jpg', quality=93)
        if n % 300 == 0: print('fotogramma', n, '/', N, flush=True)
    b.close()
print('ok', N)
