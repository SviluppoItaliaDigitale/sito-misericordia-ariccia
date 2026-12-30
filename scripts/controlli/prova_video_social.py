#!/usr/bin/env python3
"""Copie dei video per i soli social (`social_video_file:` nel front matter delle news, dal 30/12/2026).

Un video già online sul sito, che esce sui social l'anno dopo, ha una copia con l'anno di uscita nella cornice in
static/video/social-AAAA/: la carica solo scripts/pubblica_social.py, il sito mostra sempre l'originale di
`social_video:`. Si ferma se la copia manca, se non è lo stesso video (nome, durata), se la cartella non è dell'anno
della news, se una pagina, un layout o un dato la cita (videoteca, dossier, shortcode…) o se nessuna news la usa.
Prova anche la pubblicazione, con una Graph API finta: nessuna chiamata a Meta. Solo libreria standard.

Uso: prova_video_social.py [public]   (public = sito costruito da Hugo: vi cerca le copie nelle pagine)
Esce con 1 se qualcosa non va.
"""
import io
import json
import re
import sys
import tempfile
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(REPO / "scripts"))
sys.path.insert(0, str(Path(__file__).resolve().parent))
import pubblica_social as ps  # noqa: E402
from controlla_sito import durata_mp4  # noqa: E402

COPIA = re.compile(r"video/social-\d")
TESTI = {".md", ".html", ".json", ".yaml", ".yml", ".js", ".toml", ".xml"}


def campo(fm, nome):
    m = re.search(rf'^{nome}:\s*"?([^"\n]*?)"?\s*$', fm, re.M)
    return m.group(1).strip() if m else ""


def controlla(radice=REPO):
    male, usati = [], set()
    for f in sorted((radice / "content/news").glob("*.md")):
        parti = f.read_text(encoding="utf-8").split("---", 2)
        copia = campo(parti[1], "social_video_file") if len(parti) > 2 else ""
        if not copia:
            continue
        orig, data = campo(parti[1], "social_video"), campo(parti[1], "date")
        usati.add(copia.lstrip("/"))
        m = re.fullmatch(r"/video/social-(\d{4})/([^/]+\.mp4)", copia)
        if not m:
            male.append(f"{f.name}: `{copia}` non è in /video/social-AAAA/")
        elif m.group(1) != data[:4]:
            male.append(f"{f.name}: esce il {data} con la copia di {m.group(1)}")
        if not orig or Path(orig).name != Path(copia).name:
            male.append(f"{f.name}: la copia deve avere lo stesso nome di social_video ({orig or 'manca'})")
        file = [radice / "static" / x.lstrip("/") for x in (copia, orig) if x]
        mancano = [x for x in file if not x.is_file()]
        male += [f"{f.name}: manca {x.relative_to(radice)}" for x in mancano]
        if len(file) == 2 and not mancano:
            a, b = map(durata_mp4, file)
            if not a or not b or abs(a - b) > 0.05:
                male.append(f"{f.name}: la copia dura {a} s, l'originale {b} s")
    for cartella in ("content", "layouts", "data", "assets", "i18n"):
        for f in sorted((radice / cartella).rglob("*")):
            if f.suffix not in TESTI or not f.is_file():
                continue
            for i, riga in enumerate(f.read_text(encoding="utf-8", errors="replace").splitlines(), 1):
                if COPIA.search(riga) and not (f.parent == radice / "content/news" and riga.startswith("social_video_file:")):
                    male.append(f"{f.relative_to(radice)}:{i}: cita una copia per i social, che sul sito non deve comparire")
    for f in sorted((radice / "static/video").glob("social-*/*")):
        if str(f.relative_to(radice / "static")) not in usati:
            male.append(f"{f.relative_to(radice)}: nessuna news la usa")
    return male


def nelle_pagine(public):
    """Pagine costruite (videoteca, dossier, feed RSS, mappa del sito…) che citano una copia; il solo elenco per i
    social (news/index.json) può."""
    return [f"{f.relative_to(public)}: mostra una copia per i social" for f in sorted(public.rglob("*"))
            if f.suffix in TESTI | {".webmanifest", ".txt", ".vtt"} and f.is_file() and f != public / "news/index.json"
            and COPIA.search(f.read_text(encoding="utf-8", errors="replace"))]


def prova_regole():
    """Un sito finto per ogni errore che il controllo deve fermare."""
    def mp4(secondi):
        return b"\0\0\0\x6cmvhd" + b"\0" * 12 + (1000).to_bytes(4, "big") + int(secondi * 1000).to_bytes(4, "big") + b"\0" * 80
    giusto = dict(data="2027-01-05", orig="/video/x.mp4", copia="/video/social-2027/x.mp4", durata=100, corpo="", extra={}, crea=True)
    casi = [("a posto", {}, 0), ("senza il campo", {"copia": "", "crea": False}, 0),
            ("file mancante", {"crea": False}, 1), ("durata diversa", {"durata": 90}, 1), ("anno sbagliato", {"data": "2028-01-05"}, 1),
            ("nome diverso", {"copia": "/video/social-2027/y.mp4"}, 1), ("fuori cartella", {"copia": "/video/x.mp4"}, 1),
            ("senza social_video", {"orig": ""}, 1), ("copia non usata", {"extra": {"static/video/social-2027/z.mp4": "z"}}, 1),
            ("copia come social_video", {"extra": {"content/news/b.md": '---\ndate: 2027-01-06\nsocial_video: "/video/social-2027/x.mp4"\n---\n'}}, 1),
            ("copia nello shortcode", {"corpo": '{{< video src="video/social-2027/x.mp4" >}}'}, 1),
            ("copia in un layout", {"extra": {"layouts/x.html": '<video src="/video/social-2027/x.mp4">'}}, 1)]
    falliti = []
    for nome, cambia, attesi in casi:
        c = giusto | cambia
        with tempfile.TemporaryDirectory() as t:
            sito = Path(t)
            file = {"content/news/a.md": f'---\ndate: {c["data"]}\n' + (f'social_video: "{c["orig"]}"\n' if c["orig"] else "")
                    + (f'social_video_file: "{c["copia"]}"\n' if c["copia"] else "") + f'---\n{c["corpo"]}\n'} | c["extra"]
            for p, testo in file.items():
                (sito / p).parent.mkdir(parents=True, exist_ok=True)
                (sito / p).write_text(testo, encoding="utf-8")
            (sito / "static/video").mkdir(parents=True, exist_ok=True)
            (sito / "static/video/x.mp4").write_bytes(mp4(100))
            if c["crea"]:
                p = sito / "static" / c["copia"].lstrip("/")
                p.parent.mkdir(parents=True, exist_ok=True)
                p.write_bytes(mp4(c["durata"]))
            male = controlla(sito)
            if len(male) != attesi:
                falliti.append(f"«{nome}»: attesi {attesi} errori, trovati {male}")
    with tempfile.TemporaryDirectory() as t:
        pub = Path(t)
        (pub / "news").mkdir()
        (pub / "videoteca.html").write_text('<a href="/video/social-2027/x.mp4">')
        (pub / "news/index.json").write_text('{"video_file": "/video/social-2027/x.mp4"}')
        if len(nelle_pagine(pub)) != 1:
            falliti.append("copia in una pagina costruita non trovata, o elenco per i social segnalato")
    return len(casi) + 1, falliti


def prova_pubblicazione():
    """I Reel di Instagram e Facebook caricano la copia, se c'è; testo, crediti e link restano quelli della news."""
    sito = "https://www.misericordia-ariccia.it"
    base = {"id": "x", "titolo": "Titolo", "url": f"{sito}/news/x/", "data": "2027-01-05", "sommario": "S", "social_testo": "T",
            "video": f"{sito}/video/primo-soccorso-dae.mp4", "video_copertina": 1, "immagine": f"{sito}/img/x.jpg"}
    copia = f"{sito}/video/social-2027/primo-soccorso-dae.mp4"
    falliti, veri = [], (ps.graph_post, ps.graph_get, ps.urllib.request.urlopen, ps.PAGE_ID, ps.PAGE_TOKEN, ps.IG_USER_ID, ps.LUOGO_ID, ps.luogo_post)
    chiamate, caricati = [], []

    def finta_post(percorso, par):
        chiamate.append((percorso, dict(par)))
        return {"id": "9", "video_id": "9"}

    def finta_get(percorso, par):
        return {"status_code": "FINISHED", "status": {"video_status": "ready"}}

    def finta_urlopen(req, timeout=0):
        caricati.append(req.get_header("File_url"))
        return io.BytesIO(json.dumps({"success": True}).encode())

    ps.graph_post, ps.graph_get, ps.urllib.request.urlopen = finta_post, finta_get, finta_urlopen
    ps.PAGE_ID, ps.PAGE_TOKEN, ps.IG_USER_ID, ps.luogo_post = "111", "finto", "222", lambda: ""
    try:
        testi = []
        for nome, n, atteso in (("con la copia", dict(base, video_file=copia), copia), ("senza copia", dict(base, video_file=""), base["video"]),
                                ("feed senza il campo", dict(base), base["video"])):
            chiamate.clear(); caricati.clear()
            ps.pubblica_instagram(n)
            ps.pubblica_facebook_reel(n)
            media = [p for u, p in chiamate if u == "222/media"]
            if [p.get("video_url") for p in media] != [atteso] or media[0].get("media_type") != "REELS" or media[0].get("thumb_offset") != "1000":
                falliti.append(f"Instagram {nome}: {media}")
            if caricati != [atteso]:
                falliti.append(f"Facebook {nome}: caricato {caricati}")
            testi.append((media[0]["caption"], [p.get("description") for u, p in chiamate if p.get("upload_phase") == "finish"]))
        if any(t != testi[0] for t in testi) or "social-2027" in str(testi):
            falliti.append("i testi dei post cambiano con la copia")
    finally:
        ps.graph_post, ps.graph_get, ps.urllib.request.urlopen, ps.PAGE_ID, ps.PAGE_TOKEN, ps.IG_USER_ID, ps.LUOGO_ID, ps.luogo_post = veri
    return 3, falliti


def main():
    n1, male = prova_regole()
    n2, altri = prova_pubblicazione()
    male = [f"autotest: {m}" for m in male + altri] + controlla()
    if len(sys.argv) > 1:
        public = Path(sys.argv[1])
        if not (public / "news/index.json").is_file():
            male.append(f"{public}: sito costruito non trovato")
        male += nelle_pagine(public)
    for m in male:
        print(f"::error::{m}")
    copie = len(list((REPO / "static/video").glob("social-*/*.mp4")))
    print(f"Copie dei video per i social: {copie} file, {n1} casi delle regole e {n2} di pubblicazione provati, {len(male)} errori.")
    return 1 if male else 0


if __name__ == "__main__":
    sys.exit(main())
