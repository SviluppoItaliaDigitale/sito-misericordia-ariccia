#!/usr/bin/env python3
"""Quiz della Misericordia Academy sempre allineati alle schede e alle slide da cui nascono (7/12/2026).

Ogni domanda di content/academy/<percorso>.md nasce da una scheda del dossier primo soccorso (`scheda:`) o da una
slide dei corsi (`documento:`). Quando la scheda o la slide cambia (linee guida nuove, una norma, una correzione),
le domande che la citano vanno ricontrollate prima di restare online. Questo script tiene in
data/academy_revisione.yaml, per ogni percorso, la data della revisione e un'impronta delle domande e di ogni fonte
citata; scripts/controlli/controlla_sito.py lo chiama e diventa rosso se un'impronta non torna.

    python3 scripts/academy/revisione.py              # controlla (uscita 1 se qualcosa è cambiato)
    python3 scripts/academy/revisione.py --registra   # dopo aver ricontrollato le domande: registra la revisione
    python3 scripts/academy/revisione.py --prova      # prova del controllo su copie modificate in memoria

Per una scheda conta il testo (titolo, riconosci, fare, nonfare), non la data del video; per una slide conta l'HTML
di partenza in scripts/formazione/slide/ (il PDF cambia a ogni nuovo render anche a testo uguale).
"""
from __future__ import annotations

import datetime as dt
import hashlib
import json
import re
import sys
from pathlib import Path

import yaml

RADICE = Path(__file__).resolve().parents[2]
ACADEMY = RADICE / "content/academy"
DOSSIER = RADICE / "content/dossier/primo-soccorso.md"
SLIDE = RADICE / "scripts/formazione/slide"
REGISTRO = RADICE / "data/academy_revisione.yaml"
CAMPI_SCHEDA = ("titolo", "riconosci_tit", "riconosci", "fare", "nonfare")


def front_matter(f: Path) -> dict:
    return yaml.safe_load(f.read_text(encoding="utf-8").split("---")[1]) or {}


def impronta(x) -> str:
    dati = x if isinstance(x, (bytes, str)) else json.dumps(x, sort_keys=True, ensure_ascii=False)
    return hashlib.sha256(dati.encode("utf-8") if isinstance(dati, str) else dati).hexdigest()[:16]


def schede(dossier: dict | None = None) -> dict:
    dossier = dossier if dossier is not None else front_matter(DOSSIER)
    return {a["id"]: {k: a.get(k) for k in CAMPI_SCHEDA} for a in dossier.get("argomenti", [])}


def testo_documento(percorso: str) -> str | bytes:
    html = SLIDE / (Path(percorso).stem + ".html")
    if html.exists():
        return html.read_text(encoding="utf-8")
    return (RADICE / "static" / percorso.lstrip("/")).read_bytes()


def impronte(percorsi: dict | None = None, dossier: dict | None = None) -> dict:
    """{percorso: {"quiz": impronta, "fonti": {fonte: impronta}}} sullo stato attuale dei file."""
    if percorsi is None:
        percorsi = {f.stem: front_matter(f) for f in sorted(ACADEMY.glob("*.md")) if f.name != "_index.md"}
    sc = schede(dossier)
    out = {}
    for nome, fm in percorsi.items():
        quiz = fm.get("quiz") or []
        fonti = {}
        for q in quiz:
            if q.get("scheda"):
                fonti["scheda:" + q["scheda"]] = impronta(sc.get(q["scheda"]))
            elif q.get("documento"):
                fonti["documento:" + q["documento"]] = impronta(testo_documento(q["documento"]))
        out[nome] = {"quiz": impronta(quiz), "fonti": fonti}
    return out


def leggi_registro() -> dict:
    return (yaml.safe_load(REGISTRO.read_text(encoding="utf-8")) or {}) if REGISTRO.exists() else {}


def controlla(attuali: dict | None = None, registro: dict | None = None) -> list[str]:
    """Elenco dei problemi: percorso mai rivisto, domande cambiate, fonte cambiata dopo la revisione."""
    attuali = attuali if attuali is not None else impronte()
    registro = registro if registro is not None else leggi_registro()
    problemi = []
    for nome, att in attuali.items():
        reg = registro.get(nome)
        if not reg:
            problemi.append(f"`{nome}`: quiz mai registrato come rivisto")
            continue
        quando = reg.get("rivisto", "?")
        if reg.get("quiz") != att["quiz"]:
            problemi.append(f"`{nome}`: le domande sono cambiate dopo la revisione del {quando}")
        for fonte, imp in att["fonti"].items():
            if reg.get("fonti", {}).get(fonte) != imp:
                problemi.append(f"`{nome}`: {fonte.replace(':', ' ', 1)} cambiata dopo la revisione del {quando}: "
                                "ricontrolla le domande che la citano")
    for nome in registro:
        if nome not in attuali:
            problemi.append(f"`{nome}`: nel registro ma il percorso non c'è più (togli la voce)")
    return problemi


def registra() -> None:
    oggi = dt.date.today().isoformat()
    vecchio = leggi_registro()
    nuovo = {}
    for nome, att in impronte().items():
        prima = vecchio.get(nome, {})
        uguale = prima.get("quiz") == att["quiz"] and prima.get("fonti") == att["fonti"]
        nuovo[nome] = {"rivisto": prima.get("rivisto") if uguale else oggi, **att}
    testa = ("# Revisione dei quiz della Misericordia Academy: data e impronte delle domande e delle fonti citate.\n"
             "# Si scrive solo con `python3 scripts/academy/revisione.py --registra`, DOPO aver ricontrollato le domande\n"
             "# sulle schede e sulle slide cambiate (e, per i contenuti sanitari, sulle fonti ufficiali).\n")
    REGISTRO.write_text(testa + yaml.safe_dump(nuovo, allow_unicode=True, sort_keys=True), encoding="utf-8")
    for nome, v in nuovo.items():
        print(f"{nome}: rivisto il {v['rivisto']}, {len(v['fonti'])} fonti")


def prova() -> int:
    """Il controllo deve vedere: scheda cambiata, slide cambiata, domanda cambiata, percorso nuovo o tolto."""
    percorsi = {"p": {"quiz": [{"scheda": "a", "domanda": "D?"}, {"documento": "/documenti/formazione/primo-soccorso.pdf", "domanda": "E?"}]}}
    dossier = {"argomenti": [{"id": "a", "titolo": "A", "fare": ["x"]}]}
    base = impronte(percorsi, dossier)
    reg = {"p": {"rivisto": "2026-12-07", **base["p"]}}
    casi = {
        "nessun cambiamento": (base, 0),
        "scheda cambiata": (impronte(percorsi, {"argomenti": [{"id": "a", "titolo": "A", "fare": ["y"]}]}), 1),
        "data del video cambiata (non conta)": (impronte(percorsi, {"argomenti": [{"id": "a", "titolo": "A", "fare": ["x"], "dal": "2027-01-01"}]}), 0),
        "domanda cambiata": (impronte({"p": {"quiz": [dict(percorsi["p"]["quiz"][0], domanda="F?"), percorsi["p"]["quiz"][1]]}}, dossier), 1),
        "percorso nuovo": (dict(base, q=base["p"]), 1),
    }
    sbagliati = 0
    for nome, (att, attesi) in casi.items():
        trovati = len(controlla(att, reg))
        ok = (trovati > 0) == (attesi > 0)
        sbagliati += not ok
        print(f"{'ok ' if ok else 'NO '} {nome}: {trovati} problemi")
    slide = dict(base)
    slide["p"] = {"quiz": base["p"]["quiz"], "fonti": dict(base["p"]["fonti"])}
    slide["p"]["fonti"]["documento:/documenti/formazione/primo-soccorso.pdf"] = "diverso"
    ok = bool(controlla(slide, reg))
    sbagliati += not ok
    print(f"{'ok ' if ok else 'NO '} slide cambiata")
    return 1 if sbagliati else 0


if __name__ == "__main__":
    if "--registra" in sys.argv:
        registra()
    elif "--prova" in sys.argv:
        sys.exit(prova())
    else:
        p = controlla()
        print("\n".join(p) if p else "Quiz dell'Academy allineati alle schede e alle slide.")
        sys.exit(1 if p else 0)
