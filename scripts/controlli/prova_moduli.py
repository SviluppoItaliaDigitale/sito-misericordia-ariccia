#!/usr/bin/env python3
"""Moduli di richiesta (trasporti, eventi) che non mettono i dati nell'indirizzo (dal 16/12/2026).
Senza JavaScript un <form> senza method si invia con GET: nome, telefono, indirizzi e note finirebbero
nell'URL, nella cronologia e nei registri del server. Ogni form con classe «prenota-form» deve avere
method="post" e tutti i pulsanti di invio con «disabled» (li attiva assets/js/prenota.js).
Uso: prova_moduli.py [--autotest]. Solo libreria standard."""
import re
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
FORM = re.compile(r"<form\b([^>]*)>(.*?)</form>", re.S | re.I)
BOTTONE = re.compile(r"<button\b([^>]*)>", re.I)


def errori(testo, nome):
    out = []
    for m in FORM.finditer(testo):
        attr, corpo = m.group(1), m.group(2)
        if "prenota-form" not in attr:
            continue
        if not re.search(r'method\s*=\s*"?post"?', attr, re.I):
            out.append(f"{nome}: form senza method=\"post\"")
        for b in BOTTONE.finditer(corpo):
            a = b.group(1)
            if re.search(r'type\s*=\s*"?submit', a, re.I) and not re.search(r"\bdisabled\b", a):
                out.append(f"{nome}: pulsante di invio senza disabled")
    return out


def autotest():
    buono = '<form class="prenota-form" method="post"><button type="submit" disabled class="b">x</button></form>'
    assert errori(buono, "t") == []
    assert errori('<form class="prenota-form"><button type="submit" disabled>x</button></form>', "t")
    assert errori('<form class="prenota-form" method="post"><button type="submit">x</button></form>', "t")
    assert errori('<form class="ricerca"><button type="submit">x</button></form>', "t") == []
    print("autotest ok")


if __name__ == "__main__":
    if "--autotest" in sys.argv:
        autotest()
        sys.exit(0)
    trovati, moduli = [], 0
    for cartella in ("content", "layouts"):
        for f in (REPO / cartella).rglob("*"):
            if f.suffix in {".md", ".html"} and f.is_file():
                t = f.read_text(encoding="utf-8", errors="ignore")
                moduli += len(re.findall(r'class="[^"]*prenota-form', t))
                trovati += errori(t, f.relative_to(REPO).as_posix())
    if moduli == 0:
        print("Nessun modulo prenota-form trovato: il controllo non legge più i file giusti")
        sys.exit(1)
    for e in trovati:
        print(e)
    print(f"{moduli} moduli controllati, {len(trovati)} problemi")
    sys.exit(1 if trovati else 0)
