#!/usr/bin/env python3
"""Prova delle storie a rotazione: coda del repository valida e regole di scelta (nessuna chiamata a Meta)."""
import json
import sys
from pathlib import Path

RADICE = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(RADICE / "scripts"))
import pubblica_storie as st  # noqa: E402

coda = json.loads(st.CODA.read_text(encoding="utf-8"))
for s in coda["storie"]:
    assert (RADICE / "static" / s["immagine"].lstrip("/")).is_file(), f"manca l'immagine {s['immagine']}"
    assert list(RADICE.glob(f"content/news/{s['news']}.md")), f"manca la news {s['news']}"

a = {"id": "a", "news": "na", "prima_uscita": "2030-01-01", "fino_al": "2030-01-31"}
b = {"id": "b", "news": "nb", "prima_uscita": "2030-01-01"}
c = {"attiva": True, "storie": [a, b]}
post = {"na": {"facebook": "1", "instagram": "2"}, "nb": {"facebook": "3"}}
assert st.scegli(c, {}, post, "2030-01-01", "facebook") is None, "non esce nel giorno della prima uscita"
assert st.scegli(c, {}, post, "2030-01-01", "facebook", anche_oggi=True)["id"] == "a"
reg = {"2030-01-02": {"facebook": {"storia": "a", "id": "x"}}}
assert st.scegli(c, reg, post, "2030-01-02", "instagram")["id"] == "a", "stessa proposta sulle due reti"
assert st.scegli(c, reg, post, "2030-01-03", "facebook")["id"] == "b", "rotazione: la meno usata"
assert st.scegli(c, reg, post, "2030-01-03", "instagram")["id"] == "a", "senza il post su quella rete non entra"
assert st.scegli(c, {}, post, "2030-02-01", "instagram") is None, "scaduta"
assert st.scegli({**c, "attiva": False}, {}, post, "2030-01-03", "facebook") is None, "ferma"
assert st.scegli({"attiva": True, "storie": [{**a, "dal": "2030-01-10"}]}, {}, post, "2030-01-05", "facebook") is None, "non ancora"
print("Prova delle storie superata.")
