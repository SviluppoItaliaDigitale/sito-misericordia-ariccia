#!/usr/bin/env python3
"""Storie a rotazione su Facebook e Instagram (dal 24/12/2026).

Una storia al giorno per rete, scelta fra quelle di .github/social/storie/coda.json: la
stessa proposta su Facebook e Instagram, la meno usata di recente. Entra in rotazione solo
una proposta la cui news è già uscita come post su quella rete (registro
.github/social/pubblicati.json), fra «dal» e «fino_al», e non nel giorno della prima uscita
(salvo --anche-oggi). Nessun post nel feed: solo storie. Le uscite si scrivono in
.github/social/storie/pubblicate.json (per giorno italiano e rete), così un secondo giro
dello stesso giorno non ripubblica nulla. Per fermare tutto: "attiva": false nella coda.
Credenziali e Graph API sono quelle di pubblica_social.py; DRY_RUN=1 mostra soltanto.
"""

import json
import sys
import time

import pubblica_social as ps

CODA = ps.RADICE / ".github/social/storie/coda.json"
REGISTRO = ps.RADICE / ".github/social/storie/pubblicate.json"


def salva(reg):
    REGISTRO.write_text(json.dumps(reg, indent=2, ensure_ascii=False, sort_keys=True) + "\n", encoding="utf-8")


def scegli(coda, reg, post, oggi, rete, anche_oggi=False):
    """La proposta da pubblicare oggi su `rete`, o None."""
    if not coda.get("attiva"):
        return None
    buone = [s for s in coda["storie"]
             if s.get("dal", "") <= oggi <= s.get("fino_al", "9999-12-31")
             and (anche_oggi or oggi != s.get("prima_uscita"))
             and str(post.get(s["news"], {}).get(rete, ""))[:1].isdigit()]
    # la stessa proposta sulle due reti nello stesso giorno
    for voce in reg.get(oggi, {}).values():
        for s in buone:
            if s["id"] == voce["storia"]:
                return s

    def ultima(s):
        return max((g for g, reti in reg.items() if any(v["storia"] == s["id"] for v in reti.values())), default="")

    return min(buone, key=ultima) if buone else None


def storia_facebook(url):
    foto = ps.graph_post(f"{ps.PAGE_ID}/photos", {"url": url, "published": "false"})
    r = ps.graph_post(f"{ps.PAGE_ID}/photo_stories", {"photo_id": foto["id"]})
    if not r.get("success"):
        raise RuntimeError(f"Facebook non ha pubblicato la storia: {r}")
    return str(r.get("post_id") or foto["id"])


def storia_instagram(url):
    c = ps.graph_post(f"{ps.IG_USER_ID}/media", {"media_type": "STORIES", "image_url": url})["id"]
    for _ in range(40):
        stato = ps.graph_get(c, {"fields": "status_code"}).get("status_code")
        if stato == "FINISHED":
            break
        if stato in ("ERROR", "EXPIRED"):
            raise RuntimeError(f"Instagram ha rifiutato l'immagine {url} (stato {stato})")
        time.sleep(3)
    else:
        raise RuntimeError(f"Instagram non ha finito di elaborare l'immagine (stato {stato})")
    return ps.graph_post(f"{ps.IG_USER_ID}/media_publish", {"creation_id": c})["id"]


RETI = {"facebook": storia_facebook, "instagram": storia_instagram}


def main(argv=None):
    argv = sys.argv[1:] if argv is None else argv
    anche_oggi = "--anche-oggi" in argv
    oggi = ps.oggi_roma().date().isoformat()
    coda = json.loads(CODA.read_text(encoding="utf-8"))
    reg = json.loads(REGISTRO.read_text(encoding="utf-8")) if REGISTRO.exists() else {}
    post = ps.carica_registro()
    credenziali = {"facebook": ps.PAGE_ID and ps.PAGE_TOKEN, "instagram": ps.IG_USER_ID and ps.PAGE_TOKEN}
    prova = ps.DRY_RUN
    if not prova and not all(credenziali.values()):
        print("ERRORE: credenziali Meta assenti", file=sys.stderr)
        return 1
    errori = 0
    for rete, pubblica in RETI.items():
        if rete in reg.get(oggi, {}):
            print(f"{rete}: la storia di oggi è già uscita ({reg[oggi][rete]['storia']})")
            continue
        s = scegli(coda, reg, post, oggi, rete, anche_oggi)
        if not s:
            print(f"{rete}: oggi nessuna storia da pubblicare")
            continue
        url = ps.SITO + s["immagine"]
        if prova:
            print(f"{rete}: pubblicherebbe la storia «{s['id']}» con {url}")
            continue
        try:
            pid = pubblica(url)
        except Exception as e:  # noqa: BLE001 — si riprova al giro dopo
            errori += 1
            print(f"{rete}: ERRORE — {e}", file=sys.stderr)
            continue
        reg.setdefault(oggi, {})[rete] = {"storia": s["id"], "id": pid}
        salva(reg)
        print(f"{rete}: storia «{s['id']}» pubblicata (id {pid})")
    return 1 if errori else 0


if __name__ == "__main__":
    sys.exit(main())
