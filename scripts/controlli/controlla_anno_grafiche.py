#!/usr/bin/env python3
"""Anno inciso nelle grafiche in uscita: dev'essere quello della data di pubblicazione (ora di Roma).

Richiesta di Alessandro del 30/12/2026: «Accertati che l'anno 2026 cambi in 2027», «Nelle grafiche», «Anche il
microtesto», «Filigrana». Controlla ogni grafica con il segno di firma e cornice usata da una news, da un post delle
giornate, dalla Parola o da una puntata del podcast che escono da oggi in poi, e la copia .webp accanto. L'anno giusto è
quello della PRIMA uscita: una grafica già pubblicata nel 2026 e riusata nel 2027 resta com'è.

L'anno si legge nel segno che il motore firma-e-cornice.js scrive nel file («… - anno 2027»; nelle .webp nell'EXIF, lo
copia ottimizza-immagini.py) o, per i file fatti prima del 30/12/2026, in anni_grafiche.json, che vale solo finché
l'impronta del file è quella. Niente confronto dei pixel sulle PR: su altre macchine i caratteri hanno larghezze diverse.
In locale --pixel controlla che il segno dica il vero, leggendo la cornice con il motore (riconosce bene il 7, meno
bene 5, 6, 8 e 9 fra loro: lì si ingrandisce il bordo e si guarda). Non cambia nessuna grafica.

Uso:  controlla_anno_grafiche.py [--dal AAAA-MM-GG] [--elenco] [--pixel]
      controlla_anno_grafiche.py --registra ANNO FILE ...   segna in anni_grafiche.json l'anno letto a occhio nel bordo ingrandito
      controlla_anno_grafiche.py --autotest [--pixel]
Esce con 1 se un anno è sbagliato o non dichiarato. Solo libreria standard; con --pixel Playwright e Chromium.
"""
import argparse
import base64
import datetime as dt
import hashlib
import json
import re
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / ".claude/skills/grafiche-modelli-nazionali"))
from anno_grafica import ROMA, anno  # noqa: E402
from controlla_sito import REPO, copertine_video, ha_segno, segno_firma  # noqa: E402

TIPI = {".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp"}
REGISTRO = Path(__file__).with_name("anni_grafiche.json")
# Eccezioni storiche, con il motivo: grafiche di news in uscita che portano un anno diverso e restano così.
_VIDEO = ("fotogramma di un video montato e online sul sito dal 2026 (dossier e videoteca, prima della sua news): porta "
          "2026 come il video, e si rifà solo insieme al video, con un nome nuovo")
ECCEZIONI = {"img/video/5x1000.jpg": "copertina del video del 5x1000, online in /sostienici/ dal 2026 e riusata ogni anno"}
ECCEZIONI |= {f"img/video/{n}.jpg": _VIDEO for n in (
    "primo-soccorso-annegamento", "primo-soccorso-colpo-calore", "primo-soccorso-dae", "primo-soccorso-dente",
    "primo-soccorso-ferite", "primo-soccorso-occhi-chimici", "primo-soccorso-pls", "primo-soccorso-sangue-naso",
    "primo-soccorso-vipera", "primo-soccorso-zecche")}


def uscite(radice=REPO):
    """Immagine (percorso sotto static/) → uscite che la usano, come (data, da dove)."""
    usi = {}

    def usa(percorso, data, dove):
        usi.setdefault(percorso.strip().lstrip("/"), []).append((data, dove))

    for cartella in ("content/news", "content/podcast"):
        for f in sorted((radice / cartella).glob("*.md")):
            parti = f.read_text(encoding="utf-8").split("---", 2)
            d = re.search(r'^date:\s*"?(\d{4}-\d{2}-\d{2})', parti[1], re.M) if len(parti) > 2 else None
            if not d:
                continue
            fm, corpo = parti[1], parti[2]
            im = re.search(r'^immagine:\s*"?([^"\n]+?)"?\s*$', fm, re.M)
            for p in ([im.group(1)] if im else []) + copertine_video(fm, corpo) + re.findall(r"!\[[^\]]*\]\((/[^)\s]+)", corpo):
                usa(p, d.group(1), f.name)
    for f in sorted((radice / ".github/social/giornate").glob("*.json")):
        s = json.loads(f.read_text(encoding="utf-8"))
        if "data" in s:
            for p in (s.get("immagini") or []) + ([s["immagine"]] if s.get("immagine") else []):
                usa(p, s["data"], f.name)
    for f in sorted((radice / "static/img/parola").glob("*.jpg")):
        m = re.match(r"(\d{4}-\d{2}-\d{2})-\d+\.jpg$", f.name)
        if m:
            usa(str(f.relative_to(radice / "static")), m.group(1), "Parola")
    return usi


def da_controllare(dal, radice=REPO):
    """(file, anno atteso, prima uscita, da dove) delle grafiche del motore che escono dal giorno `dal`."""
    segno, elenco = segno_firma(), []
    for percorso, usi in sorted(uscite(radice).items()):
        f = radice / "static" / percorso
        data, dove = min(usi)
        if data < dal or percorso in ECCEZIONI or f.suffix.lower() not in TIPI or not f.is_file():
            continue
        if not ha_segno(f.read_bytes()[:65536], segno):
            continue                                       # foto senza cornice; le grafiche senza segno le ferma prova_cornice.py
        elenco.append((f, anno(data), data, dove))
        if f.with_suffix(".webp").is_file():
            elenco.append((f.with_suffix(".webp"), anno(data), data, dove))
    return elenco


def anno_dichiarato(dati, registro=None):
    """L'anno scritto nel segno del file o, se non c'è, nel registro sotto la sua impronta; altrimenti None."""
    m = re.search(re.escape(segno_firma()) + rb" - anno (\d{4})", dati)
    if m:
        return int(m.group(1))
    if registro is None:
        registro = json.loads(REGISTRO.read_text(encoding="utf-8")) if REGISTRO.is_file() else {}
    return next((v["anno"] for v in registro.values() if v["sha256"] == hashlib.sha256(dati).hexdigest()), None)


def leggi(pagina, dati, tipo, atteso):
    """Anno letto nei pixel con il motore: voti per ogni anno vicino, vince la somiglianza più alta."""
    url = f"data:{tipo};base64," + base64.b64encode(dati).decode()
    return pagina.evaluate("([s, a]) => window.annoCornice(s, a)", [url, [atteso, atteso - 1, atteso - 2, atteso + 1]])


def con_motore(lavoro):
    import rendi   # il motore e l'avvio di Chromium
    with rendi.importa_playwright()() as p:
        b = rendi.avvia_browser(p)
        try:
            pagina = b.new_page()
            pagina.goto(rendi.MOTORE.as_uri(), wait_until="load")
            return lavoro(b, pagina)
        finally:
            b.close()


def controlla(elenco, pagina=None, tutte=False):
    male = []
    for f, atteso, data, dove in elenco:
        dati = f.read_bytes()
        nome = f.relative_to(REPO) if f.is_relative_to(REPO) else f
        trovato, dice = anno_dichiarato(dati), "il segno"
        if pagina and trovato == atteso:
            r = leggi(pagina, dati, TIPI[f.suffix.lower()], atteso)
            primo = max(r["voti"], key=r["voti"].get)
            if r["riga"] < 0.4 or r["voti"][primo] - r["voti"][str(atteso)] > 0.08:    # sotto, è la somiglianza fra 5, 6, 8 e 9
                dice, trovato = "la cornice nei pixel", int(primo) if r["riga"] >= 0.4 else None
        if trovato != atteso:
            male.append(f"{nome}: {dice} dice {trovato or 'nessun anno'}, esce il {data} ({dove}): atteso {atteso}")
        elif tutte:
            print(f"ok {atteso}  {nome}  ({data})")
    return male


def autotest(pixel=False):
    """Un sito finto: grafiche con l'anno giusto, sbagliato, non dichiarato, riusate; poi il cambio 2027 → 2028."""
    casi = [("2026-12-31", 2026, True), ("2027-01-01", 2027, True), ("2027-01-01", 2026, False), ("2027-12-31", 2028, False),
            ("2028-01-01", 2028, True), ("2028-01-01", 2027, False), ("2028-01-01", 2026, False), ("2027-01-01", None, False)]
    segno = segno_firma()

    def finta(inciso):
        t = segno + (f" - anno {inciso}".encode() if inciso else b"")
        return b"\xff\xd8\xff\xfe" + (len(t) + 2).to_bytes(2, "big") + t + b"\xff\xda\x00\x02\xff\xd9"

    def lavoro(b=None, pagina=None):
        falliti = []
        if b:
            import rendi
            foglio = b.new_page(viewport={"width": 1080, "height": 1350})
            foglio.set_content("<body style='margin:0;height:1350px;background:linear-gradient(120deg,#013C7C,#FCEB0C,#fff)'>")
            png = foglio.screenshot(type="png")
        with tempfile.TemporaryDirectory() as t:
            sito = Path(t)
            (sito / "content/news").mkdir(parents=True)
            (sito / "static/img").mkdir(parents=True)
            for i, (data, inciso, _) in enumerate(casi):
                dati = rendi.firma_e_cornice(b, png, "image/png", "jpeg", {"anno": inciso})[0] if b and inciso else finta(inciso)
                (sito / f"static/img/{i}.jpg").write_bytes(dati)
                (sito / f"content/news/{i}.md").write_text(f'---\ndate: {data}\nimmagine: "/img/{i}.jpg"\n---\ntesto\n')
            # la prima, uscita nel 2026, riusata nel 2027: resta 2026
            (sito / "content/news/riuso.md").write_text('---\ndate: 2027-05-11\nimmagine: "/img/0.jpg"\n---\ntesto\n')
            # una .webp rimasta vecchia accanto a un JPEG giusto
            (sito / "static/img/1.webp").write_bytes(b"RIFF....WEBP" + segno + b" - anno 2026")
            elenco = da_controllare("2026-01-01", sito)
            male = controlla([e for e in elenco if e[0].suffix == ".jpg"], pagina)
            if len(elenco) != len(casi) + 1:
                falliti.append(f"attesi {len(casi) + 1} file, trovati {len(elenco)}")
            for i, (data, inciso, giusto) in enumerate(casi):
                if any(f"/{i}.jpg" in m for m in male) == giusto:
                    falliti.append(f"uscita {data} con {inciso}: atteso {'a posto' if giusto else 'segnalato'}")
            if len(controlla([e for e in elenco if e[0].suffix == ".webp"])) != 1:
                falliti.append("la .webp rimasta al 2026 non è segnalata")
        senza = finta(None)
        reg = {"x.jpg": {"anno": 2026, "sha256": hashlib.sha256(senza).hexdigest()}}
        if anno_dichiarato(senza, reg) != 2026 or anno_dichiarato(senza + b"x", reg) is not None:
            falliti.append("il registro deve valere solo per il file con quella impronta")
        if b and leggi(pagina, png, "image/png", 2027)["anno"] is not None:
            falliti.append("un'immagine senza cornice non deve avere un anno")
        return falliti

    falliti = con_motore(lavoro) if pixel else lavoro()
    print("AUTOTEST FALLITO: " + "; ".join(falliti) if falliti else f"autotest dell'anno nelle grafiche: ok ({len(casi)} casi, riuso, .webp vecchia, registro{', pixel' if pixel else ''})")
    return 1 if falliti else 0


def registra(quale, file):
    """L'anno lo legge una persona, ingrandendo il bordo: a 9 px il lettore dei pixel distingue bene il 7, ma non
    sempre il 6 dal 5 o dall'8 (provato il 30/12/2026)."""
    reg = json.loads(REGISTRO.read_text(encoding="utf-8")) if REGISTRO.is_file() else {}
    for f in file:
        reg[str(f.resolve().relative_to(REPO))] = {"anno": quale, "sha256": hashlib.sha256(f.read_bytes()).hexdigest()}
    REGISTRO.write_text(json.dumps(dict(sorted(reg.items())), indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"{len(file)} file registrati con l'anno {quale}")


def main():
    a = argparse.ArgumentParser(description="Anno inciso nelle grafiche in uscita")
    a.add_argument("--dal", default=dt.datetime.now(ROMA).date().isoformat())
    a.add_argument("--elenco", action="store_true")
    a.add_argument("--pixel", action="store_true")
    a.add_argument("--registra", nargs="+", metavar=("ANNO", "FILE"))
    a.add_argument("--autotest", action="store_true")
    x = a.parse_args()
    if x.autotest:
        return autotest(x.pixel)
    if x.registra:
        registra(int(x.registra[0]), [Path(f) for f in x.registra[1:]])
        return 0
    elenco = da_controllare(x.dal)
    male = con_motore(lambda b, p: controlla(elenco, p, x.elenco)) if x.pixel else controlla(elenco, None, x.elenco)
    for m in male:
        print(f"::error::{m}")
    print(f"Anno nelle grafiche in uscita dal {x.dal}: {len(elenco)} file controllati, {len(male)} da correggere"
          f"{' (letti anche i pixel)' if x.pixel else ''}.")
    if male:
        print("Si rifanno con il loro generatore (rendi.py DATI.json --data-uscita AAAA-MM-GG; rendi.js per la Parola), "
              "poi si cancella la .webp e la rifà scripts/ottimizza-immagini.py.")
    return 1 if male else 0


if __name__ == "__main__":
    sys.exit(main())
