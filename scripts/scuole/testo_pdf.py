#!/usr/bin/env python3
"""Strato di testo invisibile nei PDF delle slide (6/12/2026), per i lettori di schermo e per la ricerca.

Le slide escono come immagini (rendi_pdf.py): senza testo un lettore di schermo non legge nulla. Qui ogni
pagina riceve, sotto l'immagine e invisibile (modo di resa 3, come l'OCR), il testo della sua slide preso
dall'HTML di partenza, più lingua (/Lang it-IT) e titolo mostrato nella barra. L'aspetto non cambia.

Uso da riga di comando, sui PDF già pubblicati, senza rifare le immagini:
    python3 scripts/scuole/testo_pdf.py scripts/formazione/slide/blsd-adulto.html [ALTRI.html …]
Prende <meta name="uscita"> dell'HTML e lavora su tutti i formati (nome.pdf, nome-4k.pdf, -16x10, -4x3).
rendi_pdf.py chiama aggiungi_testo() da solo quando rifà le slide.

Per i PDF scansionati (statuto, rendiconti, locandine), testo riconosciuto con tesseract in italiano:
    python3 scripts/scuole/testo_pdf.py --ocr static/documenti/statuto-registrato-2022.pdf [ALTRI.pdf …]
Serve tesseract con la lingua ita (apt-get install tesseract-ocr tesseract-ocr-ita).
"""
from __future__ import annotations

import io
import re
import sys
from pathlib import Path

RADICE = Path(__file__).resolve().parents[2]
CARATTERE = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
SEGNO = "/TestoInvisibile"
SUFFISSI = ("", "-4k", "-16x10", "-4x3")
JS_TESTI = ("[...document.querySelectorAll('.diapo')].map(d => { const c = d.cloneNode(true); "
            "c.querySelectorAll('.note-relatore').forEach(n => n.remove()); document.body.appendChild(c); "
            "const t = c.innerText; c.remove(); return t; })")


def _righe(testo: str, larghezza: float, corpo: float, misura) -> list[str]:
    out = []
    for riga in (r.strip() for r in testo.splitlines()):
        if not riga:
            continue
        parole, cur = riga.split(), ""
        for p in parole:
            prova = f"{cur} {p}".strip()
            if cur and misura(prova, "Testo", corpo) > larghezza:
                out.append(cur)
                cur = p
            else:
                cur = prova
        if cur:
            out.append(cur)
    return out


def aggiungi_testo(pdf: Path, testi: list[str], titolo: str | None = None) -> None:
    """Mette sotto ogni pagina di `pdf` il testo invisibile corrispondente di `testi` (una voce per slide)."""
    from pypdf import PdfReader, PdfWriter
    from pypdf.generic import NameObject, TextStringObject, BooleanObject, DictionaryObject
    from reportlab.pdfbase import pdfmetrics
    from reportlab.pdfbase.ttfonts import TTFont
    from reportlab.pdfgen import canvas

    if "Testo" not in pdfmetrics.getRegisteredFontNames():
        pdfmetrics.registerFont(TTFont("Testo", CARATTERE))
    lettore = PdfReader(str(pdf))
    if (lettore.metadata or {}).get(SEGNO):
        return  # già fatto: una seconda passata metterebbe il testo due volte
    if len(lettore.pages) != len(testi):
        raise SystemExit(f"{pdf.name}: {len(lettore.pages)} pagine ma {len(testi)} slide nell'HTML")
    scrittore = PdfWriter(clone_from=lettore)
    for pagina, testo in zip(scrittore.pages, testi):
        w, h = float(pagina.mediabox.width), float(pagina.mediabox.height)
        buf = io.BytesIO()
        c = canvas.Canvas(buf, pagesize=(w, h))
        corpo = max(h / 40, 6)
        t = c.beginText(w * 0.05, h - corpo * 2)
        t.setTextRenderMode(3)  # invisibile
        t.setFont("Testo", corpo, leading=corpo * 1.2)
        for r in _righe(testo, w * 0.9, corpo, pdfmetrics.stringWidth):
            t.textLine(r)
        c.drawText(t)
        c.save()
        strato = PdfReader(io.BytesIO(buf.getvalue())).pages[0]
        pagina.merge_page(strato, over=True)
    radice = scrittore._root_object
    radice[NameObject("/Lang")] = TextStringObject("it-IT")
    radice[NameObject("/ViewerPreferences")] = DictionaryObject({NameObject("/DisplayDocTitle"): BooleanObject(True)})
    scrittore.add_metadata({SEGNO: "testo delle slide per i lettori di schermo", **({"/Title": titolo} if titolo else {})})
    tmp = pdf.with_name(pdf.name + ".tmp")
    with open(tmp, "wb") as f:
        scrittore.write(f)
    tmp.replace(pdf)


def ocr(pdf: Path) -> None:
    """Strato di testo riconosciuto con tesseract (solo testo, textonly_pdf) sotto ogni pagina di un PDF scansionato."""
    import subprocess
    import tempfile
    import pypdfium2 as pdfium
    from pypdf import PdfReader, PdfWriter, Transformation
    from pypdf.generic import NameObject, TextStringObject

    lettore = PdfReader(str(pdf))
    if (lettore.metadata or {}).get(SEGNO):
        return
    scrittore = PdfWriter(clone_from=lettore)
    doc = pdfium.PdfDocument(str(pdf))
    with tempfile.TemporaryDirectory() as tmp:
        for i, pagina in enumerate(scrittore.pages):
            img = Path(tmp) / f"p{i}.png"
            doc[i].render(scale=300 / 72).to_pil().save(img)
            base = Path(tmp) / f"t{i}"
            subprocess.run(["tesseract", str(img), str(base), "-l", "ita", "--dpi", "300", "-c", "textonly_pdf=1", "pdf"],
                           check=True, capture_output=True)
            strato = PdfReader(str(base) + ".pdf").pages[0]
            sx = float(pagina.mediabox.width) / float(strato.mediabox.width)
            sy = float(pagina.mediabox.height) / float(strato.mediabox.height)
            pagina.merge_transformed_page(strato, Transformation().scale(sx, sy), over=True)
    scrittore._root_object[NameObject("/Lang")] = TextStringObject("it-IT")
    scrittore.add_metadata({SEGNO: "testo riconosciuto (OCR) per i lettori di schermo"})
    tmp = pdf.with_name(pdf.name + ".tmp")
    with open(tmp, "wb") as f:
        scrittore.write(f)
    tmp.replace(pdf)
    print(f"ok {pdf} ({len(scrittore.pages)} pagine, OCR)")


def main(sorgenti: list[str]) -> int:
    if sorgenti[0] == "--ocr":
        for f in sorgenti[1:]:
            ocr(Path(f))
        return 0
    from playwright.sync_api import sync_playwright
    errori = 0
    with sync_playwright() as p:
        try:
            browser = p.chromium.launch()
        except Exception:  # noqa: BLE001  (versione di Playwright diversa dal Chromium installato)
            browser = p.chromium.launch(executable_path="/opt/pw-browsers/chromium")
        for s in sorgenti:
            src = Path(s).resolve()
            html = src.read_text(encoding="utf-8")
            uscita = RADICE / re.search(r'<meta\s+name="uscita"\s+content="([^"]+)"', html).group(1)
            titolo = re.search(r"<title>([^<]+)</title>", html).group(1)
            pg = browser.new_page(viewport={"width": 1920, "height": 1080})
            pg.goto(src.as_uri())
            pg.evaluate("document.fonts.ready")
            testi = pg.evaluate(JS_TESTI)
            pg.close()
            for suff in SUFFISSI:
                dest = uscita.with_name(uscita.stem + suff + ".pdf")
                if not dest.exists():
                    continue
                try:
                    aggiungi_testo(dest, testi, titolo)
                    print(f"ok {dest.relative_to(RADICE)} ({len(testi)} slide)")
                except SystemExit as e:
                    print(f"PROBLEMA {e}")
                    errori += 1
        browser.close()
    return 1 if errori else 0


if __name__ == "__main__":
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    sys.exit(main(sys.argv[1:]))
