#!/usr/bin/env python3
"""controlla-motore-castelli.py: tiene uguali le due copie del motore dei simulatori di guida.

Il motore static/giochi/motore-castelli/ esiste identico nel sito della Protezione Civile di Genzano e in quello
della Misericordia di Ariccia. IMPRONTE.txt, nella cartella del motore, elenca l'impronta SHA-256 di ogni file ed è
uguale nei due repository: se un file cambia senza aggiornare le impronte, o le impronte cambiano in un solo sito,
il controllo diventa rosso. Nato il 17/12/2026, quando una modifica al motore fatta in un sito ha rotto i paraurti.

Uso:
  python3 scripts/controlla-motore-castelli.py            controlla i file contro IMPRONTE.txt
  python3 scripts/controlla-motore-castelli.py --scrivi   rifà IMPRONTE.txt (poi copiare la cartella intera nell'altro sito)
  python3 scripts/controlla-motore-castelli.py --altro ../altro-sito   confronta anche con la copia dell'altro sito
"""
import argparse, hashlib, sys
from pathlib import Path

RADICE = Path(__file__).resolve().parent.parent
MOTORE = RADICE / "static/giochi/motore-castelli"
IMPRONTE = MOTORE / "IMPRONTE.txt"

def impronte(cartella: Path) -> dict:
    out = {}
    for f in sorted(cartella.rglob("*")):
        if f.is_file() and f.name != "IMPRONTE.txt":
            out[f.relative_to(cartella).as_posix()] = hashlib.sha256(f.read_bytes()).hexdigest()
    return out

def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--scrivi", action="store_true")
    ap.add_argument("--altro")
    a = ap.parse_args()
    attuali = impronte(MOTORE)
    if a.scrivi:
        IMPRONTE.write_text("".join(f"{h}  {n}\n" for n, h in attuali.items()), encoding="utf-8")
        print(f"IMPRONTE.txt scritto: {len(attuali)} file. Copia la cartella motore-castelli intera nell'altro sito.")
        return 0
    if not IMPRONTE.is_file():
        print("❌ manca static/giochi/motore-castelli/IMPRONTE.txt"); return 1
    attese = {}
    for riga in IMPRONTE.read_text(encoding="utf-8").splitlines():
        if riga.strip():
            h, n = riga.split("  ", 1); attese[n] = h
    errori = [f"cambiato senza aggiornare le impronte: {n}" for n in attese if n in attuali and attuali[n] != attese[n]]
    errori += [f"manca: {n}" for n in attese if n not in attuali]
    errori += [f"file nuovo non registrato: {n}" for n in attuali if n not in attese]
    if a.altro:
        altro = Path(a.altro).resolve() / "static/giochi/motore-castelli"
        if impronte(altro) != attuali: errori.append(f"la copia in {altro} è diversa da questa")
    if errori:
        print("❌ Motore dei simulatori non allineato:"); [print("  - " + e) for e in errori]
        print("Se la modifica è voluta: --scrivi, poi la stessa cartella (con IMPRONTE.txt) va copiata nell'altro sito.")
        return 1
    print(f"✅ Motore dei simulatori allineato alle impronte ({len(attuali)} file)."); return 0

if __name__ == "__main__":
    sys.exit(main())
