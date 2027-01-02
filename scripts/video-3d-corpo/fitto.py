#!/usr/bin/env python3
"""fitto.py PAGINA.html [...] [--passo 0.1]: tutti i controlli della pagina (__controlli) ogni decimo di secondo, nei due formati, senza
disegnare il 3D: in pochi minuti trova anche i difetti di un istante, che la prova a passi di 1,1 s non vede e che fermerebbero il
render a metà. Nato dalla puntata 3 (un globulo dentro una piastrina per 0,1 s), 2/1/2027. Esce con 1 se trova qualcosa. Alessandro Cuollo."""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
arg = sys.argv[1:]; PASSO = float(arg.pop(arg.index('--passo') + 1)) if '--passo' in arg else 0.1; male = 0
GIRO = """([da, n, passo]) => { const o = []; window.__senza3D = true; for (let i = da; i < da + n; i++) { const t = Math.min(window.TOTAL - 0.01, i * passo); window.renderFrame(t); for (const p of window.__controlli().concat(window.__salti ? window.__salti() : [])) o.push([t, p.tipo + ' · ' + (p.chi || []).join(', ') + ' · ' + String(p.dettagli || p.messaggio || '').replace(/(?<![0-9a-f])\\d+([.,]\\d+)?(?![0-9a-f])/g, '#')]); } return o; }"""
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--allow-file-access-from-files'])
    for f in [a for a in arg if not a.startswith('--')]:
        for fo in ('orizzontale', 'verticale'):
            g = b.new_page(viewport={'width': 1920, 'height': 1080}); g.set_default_timeout(600000)
            E = []; g.on('pageerror', lambda e: E.append(str(e))); g.add_init_script('window.__cercaSalti = true')
            g.goto(Path(f).resolve().as_uri() + '?formato=' + fo); g.wait_for_timeout(300)
            if E or g.evaluate('window.__ready') is not True: g.wait_for_timeout(5000)
            if E: print(f'{f} {fo}: LA PAGINA NON SI APRE · {E[0][:200]}', flush=True); sys.exit(1)
            g.wait_for_function('window.__ready === true')
            tot = int(g.evaluate('window.TOTAL') / PASSO); G = {}
            for d in range(0, tot, 40):
                for t, k in g.evaluate(GIRO, [d, min(40, tot - d), PASSO]): G.setdefault(k, []).append(t)
            print(f'{f} {fo}: {tot} istanti, {len(G)} problemi', flush=True); male += len(G)
            for k, t in G.items():
                tratti = [[t[0], t[0]]]
                for v in t[1:]:
                    if v - tratti[-1][1] < 2.5 * PASSO: tratti[-1][1] = v
                    else: tratti.append([v, v])
                print('   ' + ', '.join(f'{x:.1f}–{y:.1f}' for x, y in tratti[:12]) + f' s ({len(t)}) · {k}', flush=True)
            g.close()
    b.close()
sys.exit(1 if male else 0)
