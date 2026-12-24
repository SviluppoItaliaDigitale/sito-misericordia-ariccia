#!/usr/bin/env python3
"""Scrive static/stampa-3d/lettere.json: i contorni delle maiuscole di Liberation Sans Bold (licenza SIL OFL),
con cui /stampa-3d/nome.js aggiunge il nome nel browser. Si rilancia solo se cambia il carattere.
Dipendenze: fonttools, shapely."""
import json
from pathlib import Path
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.ttLib import TTFont
from shapely.geometry import Polygon
from shapely.geometry.polygon import orient

SEGNI = "ABCDEFGHIJKLMNOPQRSTUVWXYZÀÁÂÄÃÅÆÇČĆÈÉÊËÌÍÎÏÑÒÓÔÖÕØŠÙÚÛÜÝŽĂȘȚÞŁŃŚŹŻĄĘĐ'’-. 0123456789h"
f = TTFont(next(Path("/usr/share/fonts").rglob("LiberationSans-Bold.ttf")))
mappa, gs, k = f.getBestCmap(), f.getGlyphSet(), 1000 / f["head"].unitsPerEm


def contorni(nome):
    pen = DecomposingRecordingPen(gs)
    gs[nome].draw(pen)
    giri, giro = [], []
    for op, a in pen.value:
        if op == "moveTo":
            giro = [a[0]]
        elif op == "lineTo":
            giro.append(a[0])
        elif op == "qCurveTo":
            p = list(a)
            if p[-1] is None:          # contorno senza punti sulla curva
                p[-1] = ((p[0][0] + p[-2][0]) / 2, (p[0][1] + p[-2][1]) / 2)
                giro = [p[-1]]
            for i, c in enumerate(p[:-1]):
                fine = p[-1] if i == len(p) - 2 else ((c[0] + p[i + 1][0]) / 2, (c[1] + p[i + 1][1]) / 2)
                x0 = giro[-1]
                giro += [tuple((1 - t) ** 2 * x0[j] + 2 * t * (1 - t) * c[j] + t * t * fine[j] for j in (0, 1)) for t in (1 / 3, 2 / 3, 1)]
        elif op == "closePath":
            giri.append(giro)
    return giri


lettere = {}
for s in SEGNI:
    if ord(s) not in mappa:
        continue
    n, forma = mappa[ord(s)], Polygon()
    for g in sorted((Polygon(c).buffer(0) for c in contorni(n)), key=lambda p: -p.area):
        forma = forma.symmetric_difference(g) if forma.contains(g.representative_point()) else forma.union(g)
    pezzi = [orient(p) for p in getattr(forma, "geoms", [forma]) if not p.is_empty]
    giro = lambda r: [round(v * k, 1) for xy in list(r.coords)[:-1] for v in xy]
    lettere[s] = [round(gs[n].width * k, 1), [[giro(p.exterior), *map(giro, p.interiors)] for p in pezzi]]
# la «h» minuscola serve solo a «Rh»
dove = Path(__file__).resolve().parents[2] / "static/stampa-3d/lettere.json"
dove.write_text(json.dumps(lettere, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print(len(lettere), "segni,", dove.stat().st_size // 1024, "KB")
