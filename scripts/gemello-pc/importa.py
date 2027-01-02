#!/usr/bin/env python3
"""Porta sul sito della Misericordia i giochi del sito della Protezione Civile di Genzano (stesso autore, CC BY-NC-SA 4.0)
e li tiene aggiornati: si rilancia a ogni cambiamento dell'originale e dà sempre lo stesso risultato.
Gli adattamenti stanno in personalizzazioni.json, testata.html, piede.html, barra-basso.html e misericordia.css: mai a mano
nei file importati, elencati in ELENCO.txt. Uso: importa.py PERCORSO_REPO_PC [--controlla]
     importa.py --integri   controlla che nessuno abbia cambiato a mano un file importato"""
import hashlib
import json
import re
import sys
from pathlib import Path

QUI = Path(__file__).resolve().parent
REPO = QUI.parents[1]
DST = REPO / "static/giochi"
ELENCO = QUI / "ELENCO.txt"


def posto(rel: str) -> Path:
    """Dove va un file importato: i giochi in static/giochi, le attività di Abili a Proteggere in una sezione loro, le tabelle con i simboli fra i dati."""
    if rel.startswith("abili-a-proteggere/"):
        return REPO / "static" / rel
    return REPO / rel if rel.startswith("data/") else DST / rel


def impronta(dati: bytes) -> str:
    return hashlib.sha256(dati).hexdigest()[:16]


def elenco():
    return dict(reversed(riga.split("  ", 1)) for riga in ELENCO.read_text().splitlines()) if ELENCO.exists() else {}


if "--integri" in sys.argv:
    guasti = [r for r, h in elenco().items() if not posto(r).exists() or impronta(posto(r).read_bytes()) != h]
    for r in guasti:
        print(f"::error::{posto(r).relative_to(REPO)} è importato dalla Protezione Civile e non si cambia a mano: vedi scripts/gemello-pc/LEGGIMI.md")
    print("✅ giochi importati integri" if not guasti else f"❌ {len(guasti)} file cambiati a mano")
    sys.exit(1 if guasti else 0)
PC = Path(sys.argv[1]).resolve()
CONTROLLA = "--controlla" in sys.argv
TEMA = PC / "themes/flavour-pcgenzano/static"
PC_URL = "https://www.protezionecivilegenzano.it"
QUI_URL = "https://www.misericordia-ariccia.it"
CFG = json.loads((QUI / "personalizzazioni.json").read_text(encoding="utf-8"))
# Pagine che esistono anche qui; le altre pagine interne diventano link al sito della Protezione Civile.
PAGINE = {"/": "/", "/formazione/": "/bambini-e-scuole/", "/lim/": "/lim/", "/numeri-utili/": "/numeri-utili/", "/accessibilita/": "/accessibilita/",
          "/privacy/": "/privacy/", "/diventa-volontario/": "/diventa-volontario/", "/assistente/": "/strumenti/a-chi-rivolgersi/", "/contatti/": "/contatti/",
          "/tabelle-comunicazione/": "/strumenti/tabelle-comunicazione/"}
SEZIONI = {p.name for p in (PC / "content").iterdir() if p.is_dir()} | {p.stem for p in (PC / "content").glob("*.md")} | {"formazione", "cerca", "quizpc", "formazionepc", "manuali"}
COLORI = [("#003366", "#003F85"), ("#001f42", "#002B5C"), ("#001a33", "#002B5C"), ("#002147", "#002B5C"), ("#ffbe2e", "#FCEB0C"), ("#E5A13A", "#FCEB0C"), ("#8a5300", "#a89800"), ("#f0b456", "#fff34d"), ("0,51,102", "0,63,133"), ("0, 51, 102", "0, 63, 133")]
# La Protezione Civile ha il suo ambiente dei giochi (dal 25/12/2026); qui vale la veste di misericordia.css e veste.js.
SOLO_PC = {"ambiente.css", "ambiente.js", "scheda.jpg"}
# Giochi a tutto schermo con la loro impaginazione: niente testata, copertina e veste comuni; colori e caratteri in personalizzazioni.json.
AUTONOMI = ("citta-dell-emergenza",)
# Giochi con un pacchetto per ente (dal 01/01/2027, «Puzzle delle emergenze»): il motore è comune, mentre scene, testi, logo e copertina sono nostri e
# stanno in proprie/. I percorsi elencati qui non si leggono MAI dall'originale e quelli di proprie/ si copiano così come sono, senza nessuna sostituzione.
PACCHETTI = CFG.get("pacchetti", {})
TESTO = {".html", ".js", ".css", ".json", ".svg", ".md", ".txt"}


def escluso(rel: str) -> bool:
    return any(rel == e or rel.startswith(e + "/") for e in CFG["esclusi"])


def nostro(rel: str) -> bool:
    """Percorso di un pacchetto per ente: vale solo il file di proprie/, mai quello della Protezione Civile."""
    return any(rel == f"{g}/{v}" or rel.startswith(f"{g}/{v}/") for g, voci in PACCHETTI.items() for v in voci)


def pacchetti(esito):
    """Aggiunge i pacchetti della Misericordia e controlla che siano interi e soltanto nostri."""
    for g, voci in PACCHETTI.items():
        if not (PC / "static/giochi" / g / "index.html").exists():
            # L'originale non c'è ancora (o è fermo): il gioco già sul nostro sito resta com'è, non si toglie.
            resta = [r for r in elenco() if r.startswith(g + "/")]
            print(f"⏳ {g}: non è nell'originale, restano i {len(resta)} file che abbiamo")
            esito.update({r: posto(r).read_bytes() for r in resta})
            continue
        base = QUI / "proprie" / g
        miei = {f"{g}/{f.relative_to(base).as_posix()}": f.read_bytes() for f in sorted(base.rglob("*")) if f.is_file()}
        estranei = [r for r in miei if not nostro(r)]
        if estranei:
            raise SystemExit(f"❌ {g}: in proprie/ c'è un file fuori dal pacchetto: {estranei[:3]}")
        pacco = miei.get(f"{g}/ente/pacchetto.js", b"").decode()
        scene = re.findall(r"\{ id: '([a-z-]+)'", pacco)
        attesi = [f"{g}/{v}" for v in voci if "." in v] + [f"{g}/ente/{c}/{s}.{e}" for s in scene for c, e in (("scene", "svg"), ("mini", "jpg"))]
        manca = [r for r in attesi if r not in miei]
        if not scene or manca or "id: 'misericordia-ariccia'" not in pacco:
            raise SystemExit(f"❌ {g}: pacchetto della Misericordia incompleto, niente si pubblica. Mancano: {manca[:5] or 'scene o intestazione'}")
        esito.update(miei)


def sorgenti():
    """(file originale, percorso sotto static/giochi)"""
    for cartella in ("assets", "infanzia", "primaria", "ragazzi", *AUTONOMI):
        for f in sorted((PC / "static/giochi" / cartella).rglob("*")):
            rel = f.relative_to(PC / "static/giochi").as_posix()
            if f.is_file() and not escluso(rel) and not nostro(rel) and ("/prove/" not in rel or any(rel.startswith(g + "/") for g in PACCHETTI)) and f.name not in SOLO_PC:
                yield f, rel
    for f in sorted((PC / "static/abili-a-proteggere").rglob("*")):
        if f.is_file():
            yield f, "abili-a-proteggere/" + f.relative_to(PC / "static/abili-a-proteggere").as_posix()
    comuni = [(PC / "static/app-shared", "app-shared", "*"), (PC / "static/pittogrammi/iso7010", "pittogrammi/iso7010", "*"), (PC / "static/pittogrammi/arasaac", "pittogrammi/arasaac", "*"),
              (PC / "static/vendor/bootstrap-icons", "vendor/bootstrap-icons", "*"), (PC / "static/vendor/bootstrap-italia/css", "vendor/bootstrap-italia/css", "*.css"),
              (PC / "static/vendor/bootstrap-italia/js", "vendor/bootstrap-italia/js", "*bundle.min.js"), (PC / "static/vendor/bootstrap-italia/svg", "vendor/bootstrap-italia/svg", "*"),
              (TEMA / "fonts/opendyslexic", "fonts/opendyslexic", "*")]
    for base, dst, schema in comuni:
        if not base.is_dir():
            raise SystemExit(f"manca {base}: il sito della Protezione Civile ha spostato una cartella")
        for f in sorted(base.rglob(schema)):
            if f.is_file():
                yield f, f"comune/{dst}/{f.relative_to(base).as_posix()}"
    for n in ("css/custom.css", "css/a11y-toolbar.css", "js/a11y-toolbar.js", "js/copy-attribution.js"):
        yield TEMA / n, "comune/" + n


def pagina(m):
    ap, seg, resto = m.group(1), m.group(2), m.group(3)
    intero = f"/{seg}{resto}"
    if intero in PAGINE:
        return ap + PAGINE[intero]
    if seg == "giochi":
        parti = intero.removeprefix("/giochi/")
        return ap + (PC_URL + intero if escluso(parti.strip("/")) else intero)
    return ap + PC_URL + intero if seg in SEZIONI else m.group(0)


def cambia(t, coppie, dove, obbligo):
    for da, a in coppie:
        nuovo = re.sub(da[3:], a, t, flags=re.S) if da.startswith("re:") else t.replace(da, a)
        if obbligo and nuovo == t:
            raise SystemExit(f"❌ {dove}: non trovo più «{da[:90]}». L'originale è cambiato: rileggere e aggiornare personalizzazioni.json")
        t = nuovo
    return t


def js_testo(nome):
    return json.dumps(re.sub(r">\n<", "><", (QUI / nome).read_text(encoding="utf-8").strip()).replace("\n", " "), ensure_ascii=False)


def cornice(t):
    """site-chrome.js: testata, piè di pagina e barra della Misericordia, niente statistiche; il resto (comandi, SOS, accessibilità) è dell'originale."""
    for var, nome in (("HEADER_HTML", "testata.html"), ("FOOTER_HTML", "piede.html"), ("BOTTOMNAV_HTML", "barra-basso.html")):
        t, n = re.subn(r"var " + var + r" =\n.*?;\n(?=\n)", lambda _: f"var {var} = @@{nome}@@;\n", t, count=1, flags=re.S)
        if n != 1:
            raise SystemExit(f"❌ site-chrome.js: non trovo {var}")
    t, n = re.subn(r"\n  // Statistiche anonime.*?\n  }\n(?=\}\)\(\);)", "\n", t, flags=re.S)
    if n != 1:
        raise SystemExit("❌ site-chrome.js: non trovo il blocco delle statistiche")
    return t


def veste(t, f, rel):
    """Copertina come ambiente del gioco; negli indici per età, una vetrina con le copertine al posto delle icone."""
    cartella = "/giochi/" + Path(rel).parent.as_posix()
    if (f.parent / "img/copertina.jpg").exists():
        classe, sfondo = "mis-gioco", f"{cartella}/img/copertina.jpg"
        t = t.replace("</body>", '  <script src="/giochi/comune/js/veste.js"></script>\n</body>', 1)
    elif rel in CFG["vetrina"]:
        primo, titolo = CFG["vetrina"][rel]
        classe, sfondo = "mis-vetrina", f"{cartella}/{primo}/img/copertina.jpg"
        if not (f.parent / primo / "img/copertina.jpg").exists():
            raise SystemExit(f"❌ {rel}: il gioco in primo piano «{primo}» non c'è più")
        t = re.sub(r'(<p class="lead">.*?</p>)', lambda m: m.group(1) + f'\n        <a class="mis-primo" href="{primo}/index.html"><i class="bi bi-play-fill" aria-hidden="true"></i>&nbsp;{titolo}</a>', t, count=1, flags=re.S)
        t, n = re.subn(r'(<a\b(?=[^>]*\sclass="(?:[^"]*\s)?gioco-card(?:\s[^"]*)?")[^>]*\shref="([a-z0-9-]+)/index\.html"[^>]*>\s*)<div class="gioco-card-icon[^>]*>.*?</div>',
                       r'\1<div class="mis-scheda-img"><img src="\2/img/copertina.jpg" alt="" width="1600" height="900" loading="lazy" decoding="async"></div>', t, flags=re.S)
        if n < 5:
            raise SystemExit(f"❌ {rel}: non riconosco più le schede dei giochi")
        # Un attributo aggiunto al link (ad es. id) non deve far sparire una copertina.
        if re.search(r'<a\b[^>]*\sclass="(?:[^"]*\s)?gioco-card(?:\s[^"]*)?"[^>]*>\s*<div class="gioco-card-icon', t):
            raise SystemExit(f"❌ {rel}: almeno una scheda è rimasta senza copertina")
    else:
        return t
    t = re.sub(r"<body([^>]*)class=\"", rf'<body\1style="--copertina:url({sfondo})" class="{classe} ', t, count=1)
    return t if classe in t else t.replace("<body", f'<body style="--copertina:url({sfondo})" class="{classe}"', 1)


def abili(t, f, rel):
    """Attività semplici: la scena dell'attività in copertina e, sfumata, dietro al pannello."""
    if not (f.parent / "img/scena.jpg").exists() or t.count('<body class="abili') != 1:
        raise SystemExit(f"❌ {rel}: manca la scena dell'attività (img/scena.jpg) o è cambiata la struttura della pagina")
    t, n = re.subn(r'<a href="/bambini-e-scuole/">Formazione</a>', '<a href="/argomenti/disabilita-e-fragilita/">Disabilità e fragilità</a>', t)
    if n != 1:
        raise SystemExit(f"❌ {rel}: non riconosco più il percorso in alto")
    t = re.sub(r"<title>(.*?)(?: — Misericordia di Ariccia)?</title>", r"<title>\1 — Misericordia di Ariccia</title>", t, count=1)
    return t.replace('<body class="abili', f'<body style="--copertina:url(/{Path(rel).parent.as_posix()}/img/scena.jpg)" class="mis-abili abili', 1)


def tabelle():
    """Le tabelle di comunicazione con i simboli (CAA): titoli, parole e pittogrammi dalla pagina originale."""
    t = (PC / "content/tabelle-comunicazione/_index.md").read_text(encoding="utf-8")
    esito = [{"titolo": titolo, "voci": [{"parola": p, "img": "/giochi/comune" + s} for s, p in re.findall(r'caa-voce src="([^"]+)" parola="([^"]+)"', corpo)]}
             for titolo, corpo in re.findall(r'\{\{< caa-tabella titolo="([^"]+)" >\}\}(.*?)\{\{< /caa-tabella >\}\}', t, flags=re.S)]
    if len(esito) < 5 or any(len(g["voci"]) < 3 for g in esito) or sum(len(g["voci"]) for g in esito) != t.count("{{< caa-voce "):
        raise SystemExit("❌ tabelle di comunicazione: la pagina originale ha cambiato struttura")
    return (json.dumps(esito, ensure_ascii=False, indent=1) + "\n").encode()


def giro_pedine(t):
    """I dati di gioco restano quelli dell'originale; solo le quattro pedine sono della Misericordia.
    Stessa configurazione del generatore dei PDF, nessun cambio alle regole, carte o tabellone.
    """
    intestazione, separatore, resto = t.partition("window.GIRO = ")
    if not separatore or not resto.rstrip().endswith(";"):
        raise SystemExit("❌ Il giro dell'emergenza: struttura dei dati cambiata")
    dati = json.loads(resto.rstrip()[:-1])
    ente = json.loads((QUI / "giro-ente.json").read_text(encoding="utf-8"))
    mezzi = ente["pedine"]
    if len(mezzi) != 4 or len({v["nome"] for v in mezzi}) != 4 or not all(v.get("svg") for v in mezzi):
        raise SystemExit("❌ Il giro dell'emergenza: servono quattro mezzi diversi della Misericordia")
    dati["mezzi"] = [v["nome"] for v in mezzi]
    # Badge del giocatore, identico a quello di scripts/giro-emergenza/pedine.py nell'originale.
    dati["pedine"] = [v["svg"] + (
        f'<g><circle cx="12" cy="12" r="10" fill="{dati["colori"][i]}" stroke="#fff" stroke-width="1.8"/>'
        f'<text x="12" y="16.5" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">{i + 1}</text></g>'
    ) for i, v in enumerate(mezzi)]
    return intestazione + separatore + json.dumps(dati, ensure_ascii=False, separators=(",", ":")) + ";\n"


def converti(f, rel):
    # L'oasi ha una copertina illustrata propria: se manca, non usare quella della Protezione Civile.
    if rel in {"primaria/oasi-calma/img/copertina.svg", "primaria/oasi-calma/img/copertina.jpg"}:
        nostro = QUI / "proprie" / rel
        if not nostro.is_file():
            raise SystemExit(f"❌ {rel}: manca la copertina della Misericordia")
        return nostro.read_bytes(), []
    if f.suffix not in TESTO:
        nostro = QUI / "proprie" / rel  # voci registrate di nuovo per i testi della Misericordia
        return (nostro if nostro.exists() else f).read_bytes(), []
    t = f.read_text(encoding="utf-8")
    if "/vendor/" in rel or "/pittogrammi/" in rel:
        if rel.endswith("bootstrap-italia.min.css"):
            t = re.sub(r"/\*# sourceMappingURL=.*?\*/", "", t)
            t = re.sub(r"@font-face\{[^{}]*url\([\"']?data:[^{}]*\}", "", t)  # icone del lettore video: la CSP non ammette caratteri incorporati, i giochi non le usano
        return t.encode(), []
    if rel == "comune/app-shared/site-chrome.js":
        t = cornice(t)
    t = cambia(t, CFG["file"].get(rel, []), rel, True)
    t = cambia(t, CFG["ovunque"], rel, False)
    t = re.sub(r"(['\"`(=]\s*|url\(\s*)/(vendor|css|js|fonts|app-shared|pittogrammi(?=/[a-z0-9]))/", r"\1/giochi/comune/\2/", t)
    t = re.sub(r"/images/favicon\.(ico|png)", "/img/favicon-32.png", t).replace('type="image/x-icon"', 'type="image/png"')
    t = t.replace(f"var SITE_URL = '{PC_URL}'", "var SITE_URL = ''")
    t = re.sub(re.escape(PC_URL) + r"(/[a-z0-9-]+/)", r"\1", t)
    t = t.replace(f"{PC_URL}/'", "/'")
    t = re.sub(r"(['\"`])/([a-z0-9-]*)((?:/[^'\"`\s<>]*)?)(?=['\"`#?])", pagina, t)
    t = re.sub(r'((?:rel="canonical" href|property="og:url" content)=")/', rf"\1{QUI_URL}/", t)
    t = t.replace("pcgenzano", "misariccia")
    for da, a in COLORI:
        t = re.sub(re.escape(da), a, t, flags=re.I)
    t = re.sub(r"@@([a-z-]+\.html)@@", lambda m: js_testo(m.group(1)), t)
    if rel == "primaria/giro-dell-emergenza/js/dati.js":
        t = giro_pedine(t)
    extra = []
    if f.suffix == ".html":
        t = re.sub(r'\n[ \t]*(?:<link [^>]*ambiente\.css[^>]*>|<script [^>]*ambiente\.js[^>]*></script>|<a class="amb-primo".*?</a>)', "", t)
        if re.search(r"ambiente\.(?:css|js)", t) or "amb-primo" in t:
            raise SystemExit(f"❌ {rel}: resta un pezzo dell'ambiente dei giochi della Protezione Civile")
        # niente diciture sull'origine delle immagini (Alessandro, 24/12/2026)
        t = re.sub(r'\s*<(p|figcaption) class="[^"]*didascalia[^"]*"[^>]*>\s*Immagin[ei] illustrativ[^<]*</\1>', "", t)
        # schede dei giochi non importati
        for e in CFG["esclusi"]:
            n = e.split("/")[-1]
            t = re.sub(r'\s*<div class="col-[^"]*">\s*<a href="(?:/giochi/)?(?:' + re.escape(e) + "|" + re.escape(n) + r')/(?:index\.html)?" class="gioco-card">.*?</a>\s*</div>', "", t, flags=re.S)
        # la CSP del sito non ammette script dentro la pagina: ognuno diventa un file
        def fuori(m):
            attr, corpo = m.group(1), m.group(2)
            if "src=" in attr or ("type=" in attr and not re.search(r'type="(module|text/javascript)"', attr)) or not corpo.strip():
                return m.group(0)
            nome = f"{f.stem}-script{len(extra) + 1}.js"
            extra.append((str(Path(rel).with_name(nome)), corpo.strip("\n").encode() + b"\n"))
            return f'<script{attr} src="{nome}?v={hashlib.sha256(corpo.encode()).hexdigest()[:10]}"></script>'
        t = re.sub(r"<script([^>]*)>(.*?)</script>", fuori, t, flags=re.S)
        # Pagine con una propria impaginazione: la scheda A4 dei puzzle e l'oasi, che ha comandi e testata suoi.
        if rel.startswith(AUTONOMI) or rel in {"primaria/puzzle-emergenze/stampa.html", "primaria/oasi-calma/index.html"}:
            return t.encode(), extra
        t = abili(t, f, rel) if rel.startswith("abili-a-proteggere/") else veste(t, f, rel)
        t = t.replace("</head>", '  <link rel="stylesheet" href="/giochi/comune/css/misericordia.css">\n</head>', 1)
    return t.encode(), extra


def main():
    esito = {}
    for f, rel in sorgenti():
        dati, extra = converti(f, rel)
        esito[rel] = dati
        esito.update(extra)
    pacchetti(esito)
    esito["data/tabelle_caa.json"] = tabelle()
    residui = [f"{r}: {m.group(0)}" for r, d in esito.items() if Path(r).suffix in {'.html', '.js'} and not r.startswith('comune/vendor')
               for m in re.finditer(r'[^\n]{0,40}(?:[Gg]ruppo [Cc]omunale|FE\.?PI\.?VOL|E10435833|362600)[^\n]{0,40}', d.decode())]
    # telefoni componibili solo se sono quelli della Misericordia o dei servizi di emergenza; nessun nome di strumento nei file pubblicati
    residui += [f"{r}: telefono {n}" for r, d in esito.items() if Path(r).suffix in {'.html', '.js'} and not r.startswith('comune/vendor')
                for n in re.findall(r'tel:(\+?[0-9]+)', d.decode()) if n not in {'112', '114', '116117', '1522', '+39069333717', '+393288105399', '+393484068657'}]
    residui += [f"{r}: nome di strumento {m}" for r, d in esito.items() if Path(r).suffix in TESTO and not r.startswith('comune/vendor')
                for m in re.findall(r'(?i)chatgpt|claude|\bcodex\b|copilot', d.decode())]
    if residui:
        raise SystemExit("❌ qualcosa non è della Misericordia o non si può pubblicare, serve una personalizzazione:\n  " + "\n  ".join(residui[:15]))
    fontm = "montserrat-latin.woff2"
    esito["comune/css/misericordia.css"] = (QUI / "misericordia.css").read_text(encoding="utf-8").replace("@MONTSERRAT@", fontm).encode()
    esito["comune/js/veste.js"] = (QUI / "veste.js").read_bytes()
    usati = set()
    for (rel, coppie) in CFG["file"].items():
        if rel not in esito and not any(rel.startswith(g + "/") for g in PACCHETTI):
            raise SystemExit(f"❌ personalizzazioni.json: il file {rel} non esiste più nell'originale")
        usati.add(rel)
    prima = set(elenco())
    propri = [r for r in esito if r not in prima and posto(r).exists()]
    if propri:
        raise SystemExit(f"❌ sovrascriverei file del sito non importati da qui: {propri[:5]}")
    cambiati = [r for r, d in esito.items() if not posto(r).exists() or posto(r).read_bytes() != d]
    tolti = sorted(prima - set(esito))
    print(f"{len(esito)} file: {len(cambiati)} da aggiornare, {len(tolti)} da togliere")
    if CONTROLLA:
        for r in (cambiati + tolti)[:20]:
            print("  ", r)
        sys.exit(1 if cambiati or tolti else 0)
    for r in cambiati:
        posto(r).parent.mkdir(parents=True, exist_ok=True)
        posto(r).write_bytes(esito[r])
    for r in tolti:
        posto(r).unlink(missing_ok=True)
    ELENCO.write_text("".join(f"{impronta(d)}  {r}\n" for r, d in sorted(esito.items())))


main()
