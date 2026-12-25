#!/usr/bin/env python3
"""Crea e controlla i file degli oggetti di /stampa-3d/ (data/stampa_3d.yaml, oggetti.scad).

  python3 scripts/stampa-3d/genera.py [ID ...]   crea gli STL in static/stampa-3d/file/ (serve OpenSCAD)
  python3 scripts/stampa-3d/genera.py --check    senza OpenSCAD: ogni file esiste, è chiuso, è un pezzo solo,
                                                 sta sul piano, non chiede supporti, entra in un piatto 220 × 220
  python3 scripts/stampa-3d/genera.py --affetta  prepara ogni file con PrusaSlicer, come per stamparlo davvero,
                                                 e riporta gli avvisi del programma, tempo e peso; senza ID li
                                                 scrive in data/stampa_3d_prova.json, per le schede tecniche
  python3 scripts/stampa-3d/genera.py --prova-nomi   prova le targhette con il nome create dalla pagina (Playwright)
Anteprime: node scripts/stampa-3d/anteprime.cjs. Dipendenze: numpy, trimesh, scipy, shapely, networkx, PyYAML.
"""
import hashlib, json, re, subprocess, sys, tempfile, unicodedata
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np
import trimesh
import yaml
from shapely.ops import unary_union

RADICE = Path(__file__).resolve().parents[2]
FILE = RADICE / "static/stampa-3d/file"
PROVA = RADICE / "data/stampa_3d_prova.json"      # peso e tempo stimati dal programma di stampa, con l'impronta del file
DATI = yaml.safe_load((RADICE / "data/stampa_3d.yaml").read_text(encoding="utf-8"))
SOSPESO_MAX = 32     # mm² di faccia rivolta in basso e staccata dal piano (archi dei fori piccoli)
PIATTO = 220
CARATTERE = "Liberation Sans"


def slug(voce):
    t = unicodedata.normalize("NFD", " ".join(voce).lower())
    return re.sub(r"[^a-z0-9]+", "-", "".join(c for c in t if unicodedata.category(c) != "Mn")).strip("-")


def pezzi():
    for o in DATI["oggetti"]:
        for v in o.get("voci") or [None]:
            yield o, v, FILE / (f"{o['id']}-{slug(v)}.stl" if v else f"{o['id']}.stl")
        if o.get("nome_facoltativo"):       # lastra con la sola cornice: il browser ci scrive incarico e nome (nome.js)
            yield o, [""], FILE / f"{o['id']}-base.stl"
        if o.get("misura_grande"):          # stesso oggetto, più grande: per i nomi che non entrano
            yield {**o, "misura": o["misura_grande"], "grande": "true"}, [""], FILE / f"{o['id']}-base-grande.stl"


# Spazio per le scritte: larghezza utile dentro la cornice, corpo massimo su una riga e su due (mm)
SPAZIO = {"incarico": (80, 11, 8), "chiaveincarico": (59, 8.5, 6.4), "carrello": (59, 8.5, 6.4), "etichetta": (90, 11, 11), "sangue": (55, 15, 5.6)}


def larghezza(testo, corpo):
    """Larghezza vera del testo in millimetri: OpenSCAD disegna le maiuscole alte circa «size»."""
    from PIL import ImageFont
    f = next(Path("/usr/share/fonts").rglob("LiberationSans-Bold.ttf"))
    return ImageFont.truetype(str(f), 1000).getlength(testo) / 1000 * corpo * 100 / 72


def corpo_testo(tipo, righe):
    largo, uno, due = SPAZIO[tipo]
    if not any(righe):
        return uno
    c = uno if len(righe) == 1 else due
    return round(min([c] + [c * largo / larghezza(r, c) for r in righe]), 2)


def crea(o, voce, dove):
    par = {"tipo": o["tipo"]}
    if voce:
        maiuscole = [r.upper() if o["tipo"] != "sangue" else r.replace("positivo", "POSITIVO").replace("negativo", "NEGATIVO") for r in voce]
        par.update({"incarico": maiuscole[0], "incarico2": (maiuscole + [""])[1], "testo": maiuscole[0]})
    numeri = {"corpo": corpo_testo(o["tipo"], maiuscole)} if voce and o["tipo"] in SPAZIO else {}
    if o.get("grande"):
        numeri["grande"] = o["grande"]
    with tempfile.TemporaryDirectory() as t:
        grezzo = Path(t) / "p.stl"
        r = subprocess.run(["openscad", "-q", "-o", str(grezzo), *[a for k, v in par.items() for a in ("-D", f'{k}="{v}"')],
                            *[a for k, v in numeri.items() for a in ("-D", f"{k}={v}")],
                            str(Path(__file__).with_name("oggetti.scad"))], capture_output=True, text=True)
        if not grezzo.exists() or "WARNING" in r.stderr:
            return f"{dove.name}: OpenSCAD: {r.stderr.strip()[:300]}"
        m = trimesh.load(grezzo)
        m.merge_vertices()
        dove.parent.mkdir(parents=True, exist_ok=True)
        m.export(dove)          # STL binario
    return None


def controlla(o, dove):
    if not dove.is_file():
        return [f"{dove.name}: manca"]
    m = trimesh.load(dove)
    m.merge_vertices()
    e = []
    if not m.is_watertight or m.volume <= 0:
        e.append("superficie non chiusa")
    if len(m.split(only_watertight=False)) != 1:
        e.append("più di un pezzo nel file")
    if abs(m.bounds[0][2]) > 0.01:
        e.append("non appoggia sul piano")
    alto = m.triangles[:, :, 2].max(1)
    # sul davanti i bordi delle lettere incise sporgono 0,6 mm: li regge lo strato di sotto
    incise = (m.triangles[:, :, 1].max(1) < m.bounds[0][1] + 0.65) & (o.get("firma") == "fronte")
    # il nome inciso sul retro è profondo al massimo 0,6 mm e largo un tratto di lettera: si chiude da solo
    sospeso = float(m.area_faces[(m.face_normals[:, 2] < -0.75) & (alto > (0.65 if o.get("firma") == "retro" else 0.05)) & ~incise].sum())
    if sospeso > SOSPESO_MAX:
        e.append(f"{sospeso:.0f} mm² sospesi nel vuoto: chiederebbe supporti")
    if o.get("firma") == "retro":  # l'incisione c'è e non arriva al bordo: il contorno del primo strato resta uno solo
        strato = lambda z: m.section(plane_origin=[0, 0, z], plane_normal=[0, 0, 1]).to_2D(to_2D=trimesh.geometry.plane_transform([0, 0, z], [0, 0, 1]))[0].polygons_full
        primo, sopra = strato(0.2), strato(1.0)
        inciso = unary_union(sopra).difference(unary_union(primo))
        if inciso.area < 40:
            e.append("sul retro manca il nome della Confraternita")
        if len(primo) != 1:
            e.append("nel primo strato c'è un'isoletta che può staccarsi dal piano")
        if not inciso.buffer(-0.75).is_empty:      # sopra le lettere la plastica fa da ponte per meno di 1,5 mm
            e.append("una lettera incisa è troppo larga: il ponte sopra cederebbe")
    if o.get("in_uso") == "y":     # in uso poggia sulla faccia y = minimo: dev'essere piana, senza spigoli che sporgono sotto
        sotto = (m.face_normals[:, 1] < -0.99) & (m.triangles[:, :, 1].max(1) < m.bounds[0][1] + 0.05)
        if m.area_faces[sotto].sum() < 0.5 * m.extents[0] * m.extents[2]:
            e.append("quando si usa balla: qualcosa sporge sotto la base")
    if max(m.extents[:2]) > PIATTO:
        e.append(f"troppo grande per un piatto da {PIATTO} mm")
    dichiarate = sorted(float(x.replace(",", ".")) for x in re.findall(r"\d+(?:,\d+)?", o["misura"])[:3])
    if any(abs(a - b) > 1 for a, b in zip(dichiarate, sorted(m.extents))):
        e.append(f"misure dichiarate {dichiarate}, vere {[round(float(x), 1) for x in sorted(m.extents)]}")
    if o["tipo"] in SPAZIO:        # le lettere stanno dentro la cornice: niente rilievo fuori né attaccato al bordo
        sopra = m.section(plane_origin=[0, 0, o["scritte_z"] + 0.5], plane_normal=[0, 0, 1])
        # i due contorni più larghi sono la cornice, fuori e dentro
        larghi = sorted((float(np.ptp(c[:, 0])) for c in sopra.discrete), reverse=True) if sopra else []
        if not larghi or larghi[0] > m.extents[0] - 2 or larghi[1] > larghi[0] - 2 or sum(x > larghi[0] * 0.6 for x in larghi) != 2:
            e.append("una scritta tocca la cornice o ne esce")
    if o.get("scritte_z") and not 0.9 < m.bounds[1][2] - o["scritte_z"] < 1.1:
        e.append("scritte_z non coincide con il rilievo di 1 mm")
    return [f"{dove.name}: {x}" for x in e]


def prova_nomi():
    """Crea con il codice della pagina le targhette con nomi corti, lunghi e accentati, e le controlla come le altre."""
    with tempfile.TemporaryDirectory() as t:
        r = subprocess.run(["node", str(Path(__file__).with_name("prova-nomi.cjs")), t])
        fatti = sorted(Path(t).glob("*.stl"))
        per_id = {o["id"]: o for o in DATI["oggetti"]}
        errori = [] if r.returncode == 0 and fatti else ["la pagina non ha creato i file con il nome"]
        for f in fatti:
            o = per_id[f.name.split("__")[0]]
            errori += controlla({**o, "misura": o["misura_grande"]} if "grande" in f.name else o, f)
        for x in ([] if errori else map(lambda f: affetta(per_id[f.name.split("__")[0]], f), fatti[::12])):
            print(f"  {x[0]}: {x[1]}")
            errori += [x[0] + ": " + x[1]] if "AVVISI" in x[1] or "NON SI" in x[1] else []
    print("\n".join("❌ " + e for e in errori) or f"✅ {len(fatti)} targhette con il nome: chiuse, un pezzo solo, dentro la cornice")
    return 1 if errori else 0


AVVISI = re.compile(r"stability issues|loose extrusions|floating|collapsing|low bed adhesion|consider enabling supports|empty layer", re.I)


def affetta(o, dove):
    with tempfile.TemporaryDirectory() as t:
        g = Path(t) / "p.gcode"
        r = subprocess.run(["prusa-slicer", "-g", "--nozzle-diameter", "0.4", "--layer-height", "0.2", "--first-layer-height", "0.2",
                            "--filament-density", "1.27", "--fill-pattern", "rectilinear", "--fill-density", o.get("riempimento", "100%"),
                            "--perimeters", "3", "--skirts", "0", "--bed-shape", "0x0,220x0,220x220,0x220", "--center", "110,110",
                            "--gcode-flavor", "marlin2", "-o", str(g), str(dove)], capture_output=True, text=True, timeout=300)
        if not g.exists():
            return dove.name, "NON SI PREPARA: " + (r.stdout + r.stderr)[-200:]
        testo = g.read_text(errors="replace")
        ore = re.search(r"normal mode\) = (.*)", testo)
        cm3 = re.search(r"used \[cm3\] = ([\d.]+)", testo)
        avvisi = [a.strip() for a in (r.stdout + r.stderr).splitlines() if AVVISI.search(a)]
        if o.get("firma") == "retro" and "Long bridging extrusions" in r.stdout + r.stderr:
            # il programma segnala i ponti sopra il nome inciso: controlla() ha misurato che sono sotto 1,5 mm
            avvisi = [a for a in avvisi if re.search(r"adhesion|loose|floating|collapsing|empty layer", a, re.I)]
        return dove.name, f"{float(cm3[1]) * 1.27:.0f} g, {ore[1] if ore else '?'}" + (f"  AVVISI: {' | '.join(avvisi)}" if avvisi else "")


def impronta(f):
    return hashlib.sha256(f.read_bytes()).hexdigest()[:16]


def main():
    arg = sys.argv[1:]
    tutti = list(pezzi())
    errori = []
    if "--prova-nomi" in arg:
        return prova_nomi()
    if "--affetta" in arg:
        visti, uno = set(), []
        scelti = [a for a in arg if not a.startswith("--")]
        for o, v, d in (p for p in tutti if not scelti or p[0]["id"] in scelti):   # delle serie con più scritte basta la prima e l'ultima
            if o["id"] not in visti or v == (o.get("voci") or [None])[-1]:
                visti.add(o["id"]); uno.append((o, d))
        with ThreadPoolExecutor(4) as e:
            esiti = list(e.map(lambda x: affetta(*x), uno))
        for n, x in esiti:
            print(f"  {n}: {x}")
        male = any("AVVISI" in x or "NON SI" in x for _, x in esiti)
        if not scelti and not male:
            prova = {}
            for (o, d), (_, x) in zip(uno, esiti):
                g, h, m = re.match(r"(\d+) g, (?:(\d+)h )?(\d+)m", x).groups()
                prova.setdefault(o["id"], {"grammi": int(g), "minuti": int(h or 0) * 60 + int(m), "file": d.name, "impronta": impronta(d)})
            PROVA.write_text(json.dumps(prova, indent=1) + "\n", encoding="utf-8")
        return 1 if male else 0
    if "--check" not in arg:
        if CARATTERE not in subprocess.run(["fc-list", ":family"], capture_output=True, text=True).stdout:
            sys.exit(f"Manca il carattere {CARATTERE} (apt-get install fonts-liberation): OpenSCAD ne userebbe un altro senza dirlo.")
        scelti = [p for p in tutti if not arg or p[0]["id"] in arg]
        with ThreadPoolExecutor(4) as e:
            errori += [x for x in e.map(lambda p: crea(*p), scelti) if x]
    attesi = {d.name for _, _, d in tutti}
    errori += [f"{f.name}: file che nessun oggetto usa" for f in FILE.glob("*.stl") if f.name not in attesi]
    for o, _, d in tutti:
        errori += controlla(o, d)
        if not (FILE.parent / "img" / f"{o['id']}.webp").is_file() and "--check" in arg:
            errori.append(f"img/{o['id']}.webp: manca l'anteprima")
    if "--check" in arg:          # peso e tempo delle schede tecniche valgono per i file di adesso
        prova = json.loads(PROVA.read_text(encoding="utf-8")) if PROVA.is_file() else {}
        for o in DATI["oggetti"]:
            r = prova.get(o["id"])
            if not r or not (FILE / r["file"]).is_file() or impronta(FILE / r["file"]) != r["impronta"]:
                errori.append(f"{o['id']}: peso e tempo da rifare (genera.py --affetta)")
    print("\n".join("❌ " + x for x in dict.fromkeys(errori)) or f"✅ {len(tutti)} file di {len(DATI['oggetti'])} oggetti: chiusi, un pezzo solo, sul piano, senza supporti, misure giuste")
    return 1 if errori else 0


if __name__ == "__main__":
    sys.exit(main())
