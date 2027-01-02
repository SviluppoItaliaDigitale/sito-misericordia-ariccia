#!/usr/bin/env python3
"""Anno del microtesto nelle pagine vive del sito: diventa da solo quello corrente a ogni pubblicazione.

Richiesta di Alessandro del 30/12/2026: «Accertati che l'anno 2026 cambi in 2027», «Anche il microtesto»,
«Filigrana», «Fai uno script automatico che cambia». Alcune pagine statiche (giochi, kit da stampare) hanno la cornice
scritta a mano, «misericordia-ariccia.it · 2026 ·» oppure «ODV · © 2026 ·». Lo script gira in deploy.yml sul sito già
costruito (public/), prima dell'invio: il repository non cambia, così restano validi le impronte dei giochi importati
dalla Protezione Civile (scripts/gemello-pc/ELENCO.txt) e la fusione dei kit. Tocca solo i file di ELENCO e, dentro,
solo l'anno che segue la firma: date, fonti, news e file già pubblicati restano come sono. Rifatto due volte non cambia più niente.

Uso:  aggiorna_anno_microtesto.py public                 aggiorna (anno corrente a Roma)
      aggiorna_anno_microtesto.py public --data 2028-01-01   come se fosse quel giorno (prove)
      aggiorna_anno_microtesto.py public --controlla     non scrive: esce con 1 se un anno è rimasto indietro, se un file
                                                         dell'elenco non c'è più o ha perso la cornice, o se una pagina
                                                         fuori elenco porta l'anno del microtesto (va aggiunta a ELENCO)
      aggiorna_anno_microtesto.py --prova                casi limite, su file finti
"""
import argparse
import datetime as dt
import re
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from anno_grafica import anno  # noqa: E402

GIOCHI = r"misericordia-ariccia\.it · "      # «Misericordia di Ariccia · misericordia-ariccia.it · 2026»
KIT = r"Misericordia di Ariccia ODV · © "    # come il motore scripts/grafica-brand/firma-e-cornice.js
PIEDE = r"<footer>© "    # piè di pagina dei giochi importati: «© 2027 · Misericordia di Ariccia · …»
ELENCO = {
    "giochi/chiamata-112/index.html": GIOCHI,
    "giochi/citta-dell-emergenza/index.html": GIOCHI,
    "giochi/emergenza-misericordia/index.html": GIOCHI,
    "giochi/in-ambulanza/index.html": GIOCHI,
    "giochi/opere-di-misericordia/index.html": GIOCHI,
    "giochi/primaria/oasi-calma/index.html": PIEDE,
    "giochi/salva-una-vita/index.html": GIOCHI,
    "giochi/servizio-misericordia/index.html": GIOCHI,
    "kit/bambini/10-routine-lavarsi-mani.html": KIT,
    "kit/comune/print.css": KIT,
}
# Pagine fuori elenco che possono portare quel testo con un altro anno, con il motivo.
ECCEZIONI = {}
ANNO = r"(20\d\d)(?!\d)"
OVUNQUE = re.compile(f"(?:{GIOCHI}|{KIT}|{PIEDE}){ANNO}")
TESTO = {".html", ".css", ".js", ".mjs", ".svg", ".json", ".xml"}


def aggiorna(radice, giusto, scrivi=True):
    """Restituisce (file cambiati o da cambiare, guasti dell'elenco)."""
    cambiati, guasti = [], []
    for rel, modello in ELENCO.items():
        f = radice / rel
        if not f.is_file():
            guasti.append(f"{rel}: è nell'elenco ma non nel sito")
            continue
        t = f.read_bytes().decode("utf-8")
        nuovo, n = re.subn(f"({modello}){ANNO}", lambda m: m[1] + str(giusto), t)
        if not n:
            guasti.append(f"{rel}: non trovo più l'anno della cornice («{modello}»)")
        elif nuovo != t:
            cambiati.append(rel)
            if scrivi:
                f.write_bytes(nuovo.encode("utf-8"))
    return cambiati, guasti


def fuori_elenco(radice):
    """Pagine generate da Hugo o statiche che portano l'anno del microtesto e non sono in ELENCO. Quelle dell'Academy
    hanno l'anno dal modello (layouts/academy/single.html) e un'altra dicitura."""
    return [rel for f in sorted(radice.rglob("*")) if f.suffix in TESTO and f.is_file()
            and (rel := f.relative_to(radice).as_posix()) not in ELENCO and rel not in ECCEZIONI
            and OVUNQUE.search(f.read_bytes().decode("utf-8", "replace"))]


def prova():
    u, casi = dt.timezone.utc, []
    with tempfile.TemporaryDirectory() as t:
        sito = Path(t)
        for rel, modello in ELENCO.items():
            f = sito / rel
            f.parent.mkdir(parents=True, exist_ok=True)
            firma = modello.replace("\\", "")
            f.write_text(f"/* 19/11/2026 */ {firma}2026 · {firma}2026 controllato il 25 dicembre 2026, news 2026-12-24", encoding="utf-8")

        def giro(adesso, atteso, n, nome):
            cambiati, guasti = aggiorna(sito, anno(adesso=adesso))
            testi = [(sito / r).read_text(encoding="utf-8") for r in ELENCO]
            bene = len(cambiati) == n and not guasti and all(
                x.count(f"{atteso} · ") == 1 and x.startswith("/* 19/11/2026 */") and x.endswith("25 dicembre 2026, news 2026-12-24")
                and set(OVUNQUE.findall(x)) == {str(atteso)} for x in testi)
            casi.append((bene, f"{nome}: {len(cambiati)} file cambiati, anno {atteso}"))
        tutti = len(ELENCO)
        giro(dt.datetime(2026, 12, 31, 22, 59, tzinfo=u), 2026, 0, "31/12/2026 23:59 a Roma")
        giro(dt.datetime(2026, 12, 31, 23, 0, tzinfo=u), 2027, tutti, "01/01/2027 00:00 a Roma")
        giro(dt.datetime(2026, 12, 31, 23, 5, tzinfo=u), 2027, 0, "secondo giro")
        giro(dt.datetime(2027, 12, 31, 22, 59, tzinfo=u), 2027, 0, "31/12/2027 23:59 a Roma")
        giro(dt.datetime(2027, 12, 31, 23, 0, tzinfo=u), 2028, tutti, "01/01/2028 00:00 a Roma")
        casi.append((not fuori_elenco(sito), "nessuna pagina fuori elenco"))
        (sito / "nuova.html").write_text("Misericordia di Ariccia · misericordia-ariccia.it · 2026", encoding="utf-8")
        casi.append((fuori_elenco(sito) == ["nuova.html"], "una pagina nuova con l'anno scritto a mano si vede"))
        (sito / "kit/comune/print.css").write_text("senza cornice")
        (sito / "giochi/in-ambulanza/index.html").unlink()
        casi.append((len(aggiorna(sito, 2028)[1]) == 2, "file sparito e cornice persa segnalati"))
    for bene, nome in casi:
        print("OK " if bene else "NO ", nome)
    return 0 if all(b for b, _ in casi) else 1


def main():
    a = argparse.ArgumentParser(description="Anno del microtesto nelle pagine vive del sito")
    a.add_argument("sito", nargs="?", type=Path)
    a.add_argument("--data", help="giorno simulato, AAAA-MM-GG o data e ora")
    a.add_argument("--controlla", action="store_true")
    a.add_argument("--prova", action="store_true")
    x = a.parse_args()
    if x.prova:
        return prova()
    if not x.sito or not x.sito.is_dir():
        a.error("indica la cartella del sito costruito (public)")
    giusto = anno(x.data)
    cambiati, guasti = aggiorna(x.sito, giusto, scrivi=not x.controlla)
    if x.controlla:
        guasti += [f"{r}: l'anno del microtesto non è {giusto}" for r in cambiati]
        guasti += [f"{r}: ha l'anno del microtesto scritto a mano ma non è nell'elenco di {Path(__file__).name}" for r in fuori_elenco(x.sito)]
    for g in guasti:
        print(f"::error::{g}")
    print(f"Anno del microtesto {giusto}: " + (f"{len(ELENCO)} file nell'elenco, {len(guasti)} da sistemare" if x.controlla
                                               else f"{len(cambiati)} file aggiornati su {len(ELENCO)}"))
    return 1 if guasti else 0


if __name__ == "__main__":
    sys.exit(main())
