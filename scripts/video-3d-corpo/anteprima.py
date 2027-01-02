"""anteprima.py PAGINA PASSO USCITA [--verticale]: fogli con un fotogramma ogni PASSO secondi, da guardare PRIMA del render.
Si cerca ciò che i controlli non vedono: oggetti tagliati dalla fascia dei sottotitoli, schede che coprono o indicano la cosa
sbagliata, organi in trasparenza con le facce interne (rimedio: userData.unico), gesti che non corrispondono alla voce.
Alessandro Cuollo, 2/1/2027."""
import sys,io;from pathlib import Path;from playwright.sync_api import sync_playwright;from PIL import Image
pagina,pa,uscita=sys.argv[1:4];V='--verticale' in sys.argv;f='formato='+('verticale' if V else 'orizzontale');W,H=(540,960) if V else (960,540);C,R=(5,2) if V else (3,5);w,h=(390,693) if V else (660,371);I=[]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--allow-file-access-from-files']);g=b.new_page(viewport={'width':1080,'height':1920} if V else {'width':1920,'height':1080},device_scale_factor=0.5);g.set_default_timeout(300000)
    g.goto(Path(pagina).resolve().as_uri()+'?'+f);g.wait_for_function('window.__ready === true');T=g.evaluate('window.TOTAL');t=1.0
    while t<T: g.evaluate('t=>window.renderFrame(t)',t);I.append(Image.open(io.BytesIO(g.screenshot(type='jpeg',quality=90))).convert('RGB').resize((w,h)));t+=float(pa)
    b.close()
for q in range(0,len(I),C*R):
    o=Image.new('RGB',(w*C,h*R)); [o.paste(i,(w*(j%C),h*(j//C))) for j,i in enumerate(I[q:q+C*R])]; o.save(f'{uscita}-{q//(C*R)+1}.jpg',quality=88)
print(pagina,len(I),'fotogrammi',T)
