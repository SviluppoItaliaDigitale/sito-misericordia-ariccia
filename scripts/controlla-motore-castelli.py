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
  python3 scripts/controlla-motore-castelli.py --gemello RAMO   confronta IMPRONTE.txt con quello dell'altro sito su GitHub:
      prima il ramo RAMO (lo stesso nome della PR, se esiste anche lì), poi main. Basta che uno dei due coincida.
      Se GitHub non risponde il controllo è rosso: una fonte muta non vale come «allineato».
"""
import argparse, hashlib, sys, urllib.error, urllib.parse, urllib.request
from pathlib import Path

RADICE = Path(__file__).resolve().parent.parent
MOTORE = RADICE / "static/giochi/motore-castelli"
IMPRONTE = MOTORE / "IMPRONTE.txt"
GEMELLI = {"sito-misericordia-ariccia": "sito-pc-genzano", "sito-pc-genzano": "sito-misericordia-ariccia"}
GREZZO = "https://raw.githubusercontent.com/SviluppoItaliaDigitale/{repo}/{ramo}/static/giochi/motore-castelli/IMPRONTE.txt"

def impronte_gemello(ramo: str):
    """Testo di IMPRONTE.txt dell'altro sito sul ramo dato; None se il ramo lì non c'è (404)."""
    repo = GEMELLI.get(RADICE.name)
    if repo is None:
        raise SystemExit(f"❌ cartella {RADICE.name}: non so quale sia l'altro sito (attesi {', '.join(GEMELLI)})")
    url = GREZZO.format(repo=repo, ramo=urllib.parse.quote(ramo, safe="/"))
    for tentativo in range(3):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "controlla-motore-castelli"}), timeout=20) as r:
                return r.read().decode("utf-8")
        except urllib.error.HTTPError as e:
            if e.code == 404:
                return None
            ultimo = e
        except (urllib.error.URLError, TimeoutError) as e:
            ultimo = e
    raise SystemExit(f"❌ impronte dell'altro sito non lette ({url}): {ultimo}")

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
    ap.add_argument("--gemello", metavar="RAMO")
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
    if a.gemello is not None:
        mio = IMPRONTE.read_text(encoding="utf-8")
        rami = [r for r in dict.fromkeys([a.gemello, "main"]) if r]
        letti = {r: impronte_gemello(r) for r in rami}
        if not any(t == mio for t in letti.values()):
            dove = ", ".join(f"{r} ({'diverso' if t is not None else 'ramo assente'})" for r, t in letti.items())
            errori.append(f"IMPRONTE.txt diverso da quello di {GEMELLI.get(RADICE.name)}: {dove}")
        else:
            print(f"Impronte uguali a quelle di {GEMELLI.get(RADICE.name)} (" + ", ".join(r for r, t in letti.items() if t == mio) + ").")
    if errori:
        print("❌ Motore dei simulatori non allineato:"); [print("  - " + e) for e in errori]
        print("Se la modifica è voluta: --scrivi, poi la stessa cartella (con IMPRONTE.txt) va copiata nell'altro sito.")
        return 1
    print(f"✅ Motore dei simulatori allineato alle impronte ({len(attuali)} file)."); return 0

if __name__ == "__main__":
    sys.exit(main())
