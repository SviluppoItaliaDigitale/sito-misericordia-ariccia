#!/usr/bin/env python3
"""Controlla che a 64 pezzi ogni tessera di una scena sia riconoscibile: confronta a due a due le 64 caselle (8 x 8) e si ferma se due sono quasi uguali.
Uso: python3 scripts/puzzle-emergenze/somiglianza.py CARTELLA_ENTE [--soglia 9] [--dettagli]   (numpy, pillow, Playwright; CHROMIUM_PATH se serve)"""
import argparse
import io
import os
import sys
from pathlib import Path


def main():
    import numpy as np
    from PIL import Image
    from playwright.sync_api import sync_playwright
    a = argparse.ArgumentParser()
    a.add_argument('ente')
    a.add_argument('--soglia', type=float, default=9)
    a.add_argument('--dettagli', action='store_true')
    o = a.parse_args()
    male = 0
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None)
        pg = b.new_page(viewport={'width': 1600, 'height': 1200})
        for f in sorted((Path(o.ente) / 'scene').glob('*.svg')):
            pg.set_content('<!DOCTYPE html><style>body{margin:0;overflow:hidden}svg{display:block}</style>' + f.read_text(encoding='utf-8'))
            im = Image.open(io.BytesIO(pg.screenshot())).convert('RGB').resize((384, 288), Image.BOX)
            v = np.asarray(im, dtype=float).reshape(8, 36, 8, 48, 3).transpose(0, 2, 1, 3, 4).reshape(64, -1)
            d = np.sqrt(((v[:, None] - v[None]) ** 2).mean(2)) + np.eye(64) * 999
            i, j = np.unravel_index(d.argmin(), d.shape)
            coppie = [(int(x), int(y), round(float(d[x, y]), 1)) for x, y in zip(*np.where(np.triu(d) * (d < o.soglia) > 0)) if y > x]
            print(f"{'NO ' if coppie else 'ok '} {f.stem}: coppia più simile riga {i // 8 + 1} colonna {i % 8 + 1} e riga {j // 8 + 1} colonna {j % 8 + 1}, differenza {d[i, j]:.1f}" + (f'; {len(coppie)} coppie sotto la soglia' if coppie else ''))
            if o.dettagli and coppie:
                print('    ', [f'{x // 8 + 1},{x % 8 + 1}={y // 8 + 1},{y % 8 + 1} ({k})' for x, y, k in coppie][:30])
            male += bool(coppie)
        b.close()
    return 1 if male else 0


if __name__ == '__main__':
    sys.exit(main())
