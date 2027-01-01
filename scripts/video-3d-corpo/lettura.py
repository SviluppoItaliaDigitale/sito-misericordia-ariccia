#!/usr/bin/env python3
"""lettura.py PAGINA.html [...]: per quanto tempo ogni scritta di una puntata resta piena a schermo, nei due formati.
Segnala le scritte leggibili per meno del necessario (1 s, più 0,035 s a carattere, almeno 1,4 s). Nato dalla puntata 3, 1/1/2027:
una riga dell'ultima scheda restava 0,4 secondi. Esce con 1 se trova qualcosa. Alessandro Cuollo."""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
PASSO, serve, male = 0.1, lambda s: max(1.4, 1.0 + 0.035 * len(s)), 0
MISURA = """([da, n, passo]) => { const o = []; window.__senza3D = true; for (let i = da; i < da + n; i++) { window.__scritte = []; window.renderFrame(Math.min(window.TOTAL - 0.01, i * passo)); o.push(window.__scritte.filter(x => x[1] > 0.8 && /[a-zà-ù]{3}/i.test(x[0])).map(x => x[0])); } window.__scritte = null; return o; }"""
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--allow-file-access-from-files'])
    for f in sys.argv[1:]:
        for fo in ('orizzontale', 'verticale'):
            g = b.new_page(viewport={'width': 1920, 'height': 1080}); g.set_default_timeout(240000)
            g.goto(Path(f).resolve().as_uri() + '?formato=' + fo); g.wait_for_function('window.__ready === true')
            tot = int(g.evaluate('window.TOTAL') / PASSO); q = []
            for d in range(0, tot, 60): q += g.evaluate(MISURA, [d, min(60, tot - d), PASSO])
            tratti, aperti = [], {}
            for i, s in enumerate(q + [[]]):
                for x in set(s): aperti.setdefault(x, i)
                for x in [x for x in aperti if x not in s]: tratti.append((x, aperti.pop(x) * PASSO, i * PASSO))
            et = g.evaluate('window.ETICHETTE'); E = [(x, a, z - a) for x, a, z in tratti] + [(e['testo'].strip(), e['inizio'], e['dura'] - 0.6) for e in et]
            corte = [(x, a, d) for x, a, d in E if d + 0.06 < serve(x) and a < tot * PASSO - 6.5 and not any(y == x and abs(v - a) < 3 and w > d for y, v, w in E)]
            print(f"{f} {fo}: {len(E)} scritte, {len(corte)} troppo brevi"); male += len(corte)
            for x, a, d in sorted(corte, key=lambda k: k[1]): print(f"   t={a:5.1f} s · {d:.1f} s (servono {serve(x):.1f}) · {x}")
            g.close()
    b.close()
sys.exit(1 if male else 0)
