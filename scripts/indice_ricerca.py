#!/usr/bin/env python3
"""Indice della ricerca del sito: legge tutte le pagine GIÀ COSTRUITE e ne salva il testo intero in ricerca.json.

Nato il 1/1/2027. Prima l'indice lo scriveva Hugo: solo i primi 1600 caratteri dei contenuti, niente testi che le
pagine prendono dai dati (le schede del dossier) e niente pagine statiche (giochi, kit, Abili a Proteggere).
Qui vale ciò che si legge davvero: una parola scritta in una pagina si trova.

Uso: indice_ricerca.py CARTELLA              scrive CARTELLA/ricerca.json (dopo hugo, prima di pubblicare)
     indice_ricerca.py CARTELLA --controlla  rilegge le pagine e verifica che il loro testo ci sia tutto
Restano fuori: pagine noindex, rimandi, 404, mappa del sito (ripete i titoli di tutte le altre).
Campi: t titolo, u indirizzo, s sezione, d data (notizie), e = 1 se è un elenco di altre pagine, x testo. Solo libreria standard.
"""
import html, json, re, sys
from html.parser import HTMLParser
from pathlib import Path

SALTA = {"script", "style", "svg", "noscript", "template", "select", "iframe"}
VUOTI = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"}
FUORI = {"/404.html", "/mappa-del-sito/", "/offline/"}
ELENCHI = {"/", "/en/", "/news/", "/videoteca/", "/podcast/", "/argomenti/", "/giochi/", "/giochi/infanzia/", "/giochi/primaria/",
           "/giochi/ragazzi/", "/abili-a-proteggere/", "/kit/", "/lo-sapevi-che/", "/dossier/", "/strumenti/", "/academy/"}


class Pagina(HTMLParser):
    """Titolo, descrizione, data e testo visibile. Testata, menu e piè di pagina del sito non contano."""

    def __init__(self, con_main):
        super().__init__(convert_charrefs=True)
        self.con_main, self.pila, self.testo = con_main, [], []
        self.titolo, self.h1, self.descr, self.data, self.noindex, self.rimando = "", "", "", "", False, False

    def handle_starttag(self, tag, attr):
        a = dict(attr)
        if tag == "meta":
            n, c = (a.get("name") or a.get("property") or "").lower(), a.get("content") or ""
            if n == "description": self.descr = c
            elif n == "robots" and "noindex" in c: self.noindex = True
            elif n == "article:published_time": self.data = c[:10]
            if (a.get("http-equiv") or "").lower() == "refresh": self.rimando = True
        if tag in VUOTI:
            if tag in ("br", "hr", "img"): self.testo.append((self.dentro(), " "))
            return
        classi = (a.get("class") or "").split()
        nascosto = tag in SALTA or tag == "nav" or "hidden" in a or a.get("aria-hidden") == "true" \
            or any(c in ("no-print", "scheda-header", "visually-hidden", "skip-link", "lettura-barra") for c in classi) \
            or (not self.con_main and tag in ("header", "footer") and all(t in ("html", "body") for t, _ in self.pila))
        self.pila.append((tag, nascosto))
        self.testo.append((self.dentro(), " "))

    def handle_startendtag(self, tag, attr):
        self.handle_starttag(tag, attr)
        if tag not in VUOTI: self.handle_endtag(tag)

    def handle_endtag(self, tag):
        self.testo.append((self.dentro(), " "))
        for i in range(len(self.pila) - 1, -1, -1):
            if self.pila[i][0] == tag:
                del self.pila[i:]
                break

    def dentro(self):
        tag = [t for t, _ in self.pila]
        return "head" not in tag and (not self.con_main or "main" in tag) and not any(n for _, n in self.pila)

    def handle_data(self, dato):
        tag = [t for t, _ in self.pila]
        if "svg" not in tag and "title" in tag: self.titolo += dato
        if "h1" in tag and not any(n for _, n in self.pila): self.h1 += dato
        self.testo.append((self.dentro(), dato))

    def visibile(self):
        return pulito("".join(t for si, t in self.testo if si))


def pulito(s):
    return re.sub(r"\s+", " ", html.unescape(s).replace("\u00ad", "").replace("\u200b", "")).strip()


def pagine(radice):
    for f in sorted(radice.rglob("*.html")):
        url = "/" + f.relative_to(radice).as_posix()
        url = re.sub(r"index\.html$", "", url)
        if url in FUORI or re.search(r"/page/\d+/$", url): continue
        sorgente = f.read_text("utf-8", "ignore")
        p = Pagina(bool(re.search(r"<main\b", sorgente)))
        p.feed(sorgente)
        p.close()
        if p.noindex or p.rimando: continue
        yield url, p


def voce(url, p):
    # «Titolo — Misericordia di Ariccia»: resta il titolo della pagina
    titolo = pulito(p.h1) or re.split(r"\s+[—|·]\s+", pulito(p.titolo))[0]
    if url.startswith(("/giochi/", "/abili-a-proteggere/")) and pulito(p.titolo):
        titolo = re.split(r"\s+[—|]\s+|\s+·\s+Misericordia", pulito(p.titolo))[0]
    testo, descr = p.visibile(), pulito(p.descr)
    if descr and descr not in testo: testo = descr + " " + testo
    v = {"t": titolo, "u": url, "s": url.split("/")[1] if url.count("/") > 2 else "", "x": testo}
    if p.data and url.startswith("/news/"): v["d"] = p.data
    if url in ELENCHI: v["e"] = 1
    return v


def main():
    radice = Path(sys.argv[1])
    voci = [voce(u, p) for u, p in pagine(radice)]
    uscita = radice / "ricerca.json"
    if "--controlla" in sys.argv:
        salvate = {v["u"]: v for v in json.loads(uscita.read_text("utf-8"))}
        guai = [f"manca {v['u']}" for v in voci if v["u"] not in salvate] + [f"testo diverso {v['u']}" for v in voci if salvate.get(v["u"], v) != v]
        guai += [f"senza titolo {v['u']}" for v in voci if not v["t"]] + [f"pagina senza testo {v['u']}" for v in voci if len(v["x"]) < 40]
        for c in ("/news/", "/giochi/", "/kit/", "/dossier/", "/abili-a-proteggere/", "/servizi/", "/en/", "/podcast/"):
            if not any(v["u"].startswith(c) and v["u"] != c for v in voci): guai.append("nessuna pagina di " + c)
        print("\n".join(guai[:40]) or f"Indice della ricerca: {len(voci)} pagine, testo intero di tutte")
        return 1 if guai else 0
    uscita.write_text(json.dumps(voci, ensure_ascii=False, separators=(",", ":")), "utf-8")
    print(f"Indice della ricerca: {len(voci)} pagine, {uscita.stat().st_size // 1024} KB")
    return 0 if voci else 1


if __name__ == "__main__":
    sys.exit(main())
