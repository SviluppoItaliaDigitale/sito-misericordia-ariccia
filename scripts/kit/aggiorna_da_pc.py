#!/usr/bin/env python3
"""Porta nei kit della Misericordia ciò che è cambiato nei kit della Protezione Civile di Genzano dopo l'ultimo allineamento
(Alessandro, 25/12/2026: «Mi raccomando la sincronia delle schede didattiche dei giochi dei Kit»). Fusione a tre vie: le correzioni
fatte qui restano. Dove le due versioni toccano le stesse righe il file resta com'è, viene elencato e lo script esce con 2.
Il commit dell'ultimo allineamento sta in ALLINEATO.txt e avanza solo senza conflitti. Uso: aggiorna_da_pc.py CLONE_PC [opzione]
  --controlla   dice che cosa cambierebbe
  --marcatori   scrive nei file in conflitto le due versioni fra <<<<<<< e >>>>>>>, da risolvere a mano
  --segna       dopo averli risolti, segna l'allineamento"""
import re
import subprocess
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from importa_da_pc import REPO, importa  # noqa: E402

SEGNO = Path(__file__).with_name("ALLINEATO.txt")
AMMESSI = {".html", ".css", ".md", ".png", ".jpg", ".jpeg", ".webp", ".svg", ".pdf", ".woff2", ".txt"}
SCRIPT = re.compile(rb"<script|\son[a-z]+\s*=|javascript:", re.I)
PERCORSI = ["static/formazione", "content/formazione"]


def git(pc, *a):
    return subprocess.run(["git", "-C", str(pc), *a], check=True, capture_output=True).stdout


def convertiti(pc, commit, dove):
    """{percorso nel sito della Misericordia: contenuto} dei kit della Protezione Civile a quel commit."""
    voci = [r.split("\t")[1] for p in PERCORSI for r in git(pc, "-c", "core.quotePath=false", "ls-tree", commit, p + "/").decode().splitlines()
            if Path(r.split("\t")[1]).name.startswith("kit-calamita") or r.endswith("/kit-fragilita-vulnerabilita")]
    if not voci:
        raise SystemExit("❌ nel sito della Protezione Civile non trovo più i kit: cartelle spostate?")
    orig, dest = dove / "orig", dove / "dest"
    righe = git(pc, "-c", "core.quotePath=false", "ls-tree", "-r", commit, *voci).decode().splitlines()  # «git archive» in un clone parziale scaricherebbe anche il resto
    r = subprocess.run(["git", "-C", str(pc), "cat-file", "--batch"], input="\n".join(x.split()[2] for x in righe).encode(), check=True, capture_output=True).stdout
    da = 0
    for riga in righe:
        fine = r.index(b"\n", da)
        lungo = int(r[da:fine].split()[2])
        f = orig / riga.split("\t")[1]
        f.parent.mkdir(parents=True, exist_ok=True)
        f.write_bytes(r[fine + 1:fine + 1 + lungo])
        da = fine + lungo + 2
    importa(orig, dest / "static/kit", dest / "content/kit")
    return {f.relative_to(dest).as_posix(): f.read_bytes() for f in dest.rglob("*") if f.is_file()}


def righe_script(t):
    """Le righe con script o gestori, senza quella di comune/stampa.js che l'importazione mette in ogni scheda."""
    t = t.replace(b'<script src="../comune/stampa.js" defer></script>', b"")
    return {r.strip() for r in t.splitlines() if SCRIPT.search(r)} if b"\0" not in t else set()


def fondi(qui, base, nuovo, dove):
    f = []
    for n, d in (("qui", qui), ("base", base), ("nuovo", nuovo)):
        f.append(dove / n)
        f[-1].write_bytes(d)
    r = subprocess.run(["git", "merge-file", "-p", "-L", "Misericordia", "-L", "prima", "-L", "Protezione Civile", *map(str, f)], capture_output=True)
    return r.stdout, r.returncode != 0


def main():
    pc, controlla, marcatori = Path(sys.argv[1]).resolve(), "--controlla" in sys.argv, "--marcatori" in sys.argv
    ultimo = SEGNO.read_text().split()[0]
    adesso = git(pc, "rev-parse", "HEAD").decode().strip()
    if "--segna" in sys.argv:
        SEGNO.write_text(f"{adesso}\n")
        return
    scrivi, conflitti, assenti = {}, [], []
    with tempfile.TemporaryDirectory() as t:
        t = Path(t)
        base, nuovo = convertiti(pc, ultimo, t / "a"), convertiti(pc, adesso, t / "b")
        for p in sorted(base.keys() | nuovo.keys()):
            b, n = base.get(p), nuovo.get(p)
            if b == n:
                continue
            f = REPO / p
            if n is not None and (f.suffix not in AMMESSI or Path(p).name.startswith(".")
                                  or not re.match(r"(static|content)/kit/", p) or ".." in Path(p).parts):
                raise SystemExit(f"❌ {p}: tipo di file o posto non previsto per i kit, da guardare a mano")
            if n is not None and sorted(righe_script(n) - righe_script(b or b"")):
                raise SystemExit(f"❌ {p}: nell'originale c'è uno script nuovo o cambiato, da guardare a mano")
            q = f.read_bytes() if f.exists() else None
            if q == n:
                continue
            if q == b:
                scrivi[p] = n
            elif q is None:
                assenti.append(p)  # tolto di proposito dal sito della Misericordia
            elif n is None or b is None or b"\0" in q + b + n:
                conflitti.append(p)
            else:
                m, urto = fondi(q, b, n, t)
                if urto:
                    conflitti.append(p)
                if m != q and (marcatori or not urto):
                    scrivi[p] = m
    for p in assenti:
        print(f"⏭️ {p}: qui non c'è, non si riporta")
    for p, d in scrivi.items():
        print(("aggiornerei " if controlla else "aggiornato ") + p + ("" if d is not None else " (tolto)"))
        if controlla:
            continue
        f = REPO / p
        if d is None:
            f.unlink()
        else:
            f.parent.mkdir(parents=True, exist_ok=True)
            f.write_bytes(d)
    if conflitti:
        for p in conflitti:
            print(f"::error::{p}: cambiato in tutti e due i siti nelle stesse righe, si fonde a mano")
        print(f"❌ {len(conflitti)} conflitti. Differenze dell'originale: git -C CLONE_PC diff {ultimo[:9]} {adesso[:9]} -- static/formazione content/formazione")
        sys.exit(2)
    if scrivi and not controlla:
        SEGNO.write_text(f"{adesso}\n")
    print(f"✅ kit: {len(scrivi)} file cambiati")


if __name__ == "__main__":
    main()
