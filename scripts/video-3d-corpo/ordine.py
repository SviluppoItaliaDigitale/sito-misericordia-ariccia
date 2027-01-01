#!/usr/bin/env python3
"""ordine.py — prova che ogni fotogramma dipenda solo dal suo istante e non da quelli disegnati prima. Il render lavora a blocchi, in
pagine separate: se l'ordine di disegno dipende dal primo fotogramma del blocco, al confine un colore salta di scatto. Disegna gli stessi
istanti in fila nella stessa pagina e poi ognuno in una pagina appena aperta, e confronta i pixel.
Uso: python3 ordine.py p.html [--ogni 2.5 | --tempi 54.33,54.37] [--verticale]. Esce con 1 se trova differenze."""
import argparse, io, os, pathlib, sys
sys.path.insert(0, str(pathlib.Path(os.environ.get('SKILL_MOTION', '/home/user/assistente-personale/.agents/skills/motion-pc-genzano')) / 'scripts'))
import fotogrammi as F, numpy as np
from PIL import Image
from playwright.sync_api import sync_playwright
a = argparse.ArgumentParser(); a.add_argument('pagina'); a.add_argument('--ogni', type=float, default=2.5); a.add_argument('--tempi'); a.add_argument('--verticale', action='store_true'); a = a.parse_args()
url = F.indirizzo(pathlib.Path(a.pagina), 'formato=verticale' if a.verticale else None); M = (1080, 1920) if a.verticale else (1920, 1080)
def foto(p, t): F.rendi_un_fotogramma(p, t); return np.asarray(Image.open(io.BytesIO(p.screenshot())).convert('RGB')).astype(np.int16)
with sync_playwright() as pw:
    b = F.apri_browser(pw, True); p = F.apri_pagina(b, url, *M, []); D = float(p.evaluate('window.TOTAL'))
    T = [float(x) for x in a.tempi.split(',')] if a.tempi else [round(x, 3) for x in np.arange(1.5, D, a.ogni)]
    fila = {t: foto(p, t) for t in T}; p.close(); male = []
    for t in T:
        p = F.apri_pagina(b, url, *M, []); n = int((np.abs(foto(p, t) - fila[t]).max(2) > 8).sum()); p.close()
        if n > 20: male.append(t); print(f'  t={t:.2f} s · {n} pixel cambiano secondo il fotogramma da cui si parte')
    b.close()
print(f'Ordine di disegno: {f"CAMBIA in {len(male)} istanti" if male else "stabile"} su {len(T)} ({a.pagina}{", verticale" if a.verticale else ""}).'); sys.exit(1 if male else 0)
