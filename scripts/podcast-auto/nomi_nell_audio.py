#!/usr/bin/env python3
"""nomi_nell_audio.py — Controlla che nell'audio delle puntate il nome del sito e di Ariccia si sentano giusti.

Nato il 12/12/2026: nelle puntate 6 e 8 la voce chiudeva con l'indirizzo del sito detto male
(«misericordia sara punto it», «misericordia orci punto it»), cioè l'invito a seguire un'altra
Misericordia; la trascrizione verificata lo aveva scritto giusto e l'errore era passato.
Qui si trascrive di nuovo l'audio, da solo e senza suggerimenti, e si cerca:
  - l'indirizzo del sito («misericordia … punto it»): dopo «misericordia» deve sentirsi Ariccia;
  - «Misericordia di X»: X deve essere Ariccia o un nome che la trascrizione pubblicata contiene.
Ariccia si accetta anche storpiata di poco dal riconoscitore («aricia», «areccia», «riccia»):
conta la distanza dal nome, che per «sara» e «orci» è troppo grande.

Uso:
  nomi_nell_audio.py AUDIO.m4a [...] [--modello small]   → esce con 1 se un nome è sbagliato
  nomi_nell_audio.py --prova                               → prova il controllo su esempi veri
Lo usano controlla-trascrizione.py (passo 4 del README) e il workflow «Podcast: nomi nell'audio».
"""
from __future__ import annotations

import argparse
import re
import subprocess
import sys
import unicodedata
from pathlib import Path

RADICE = Path(__file__).resolve().parents[2]
NOME = "ariccia"


def norm(s: str) -> str:
    s = unicodedata.normalize("NFKD", s.lower())
    return re.sub(r"\s+", " ", "".join(c for c in s if not unicodedata.combining(c)))


def distanza(a: str, b: str) -> int:
    prec = list(range(len(b) + 1))
    for i, ca in enumerate(a, 1):
        cur = [i]
        for j, cb in enumerate(b, 1):
            cur.append(min(prec[j] + 1, cur[j - 1] + 1, prec[j - 1] + (ca != cb)))
        prec = cur
    return prec[-1]


def sembra_ariccia(parola: str) -> bool:
    # Il riconoscitore scrive il suono «cc» di Ariccia anche «sh» o «sci» («Arisha», 12/12/2026,
    # puntata 3 su GitHub, dove la voce dice Ariccia giusto): si riportano a «cc» prima di misurare.
    suono = re.sub(r"sh|sci(?=[aeou])|sc(?=[ie])", "cc", parola)
    return min(distanza(parola, NOME), distanza(suono, NOME)) <= 2


def problemi_nomi(testo: str, ammessi: set[str] = frozenset()) -> list[str]:
    """Restituisce le frasi in cui il nome del sito o di Ariccia è sbagliato."""
    t = norm(testo)
    problemi = []
    # Indirizzo del sito: «misericordia[-/ trattino ]X[ punto| .]it». Il riconoscitore incolla
    # spesso le parole («misericordiatrattinoariccia.it»), quindi si lavora sul pezzo intero.
    for m in re.finditer(r"misericordia([\w\- ]{0,30}?)(?:\s*\.\s*|\s+punto\s+)it\b", t):
        # Conta come finisce il pezzo: prima di Ariccia il riconoscitore scrive di tutto
        # («trattino», «tratino», «atrattino»), dopo «misericordia» deve sentirsi Ariccia.
        resto = re.sub(r"[\s\-]", "", m.group(1))
        if not any(sembra_ariccia(resto[-n:]) for n in range(5, min(len(resto), 9) + 1)):
            problemi.append(f"indirizzo del sito detto male «{m.group(0).strip()}»")
    # «Misericordia di X» (anche «misericordie di»): X deve essere Ariccia o un nome ammesso.
    for m in re.finditer(r"misericordi[ae] d[i']\s*([a-z]+)", t):
        x = m.group(1)
        if sembra_ariccia(x) or x in ammessi:
            continue
        problemi.append(f"un'altra Misericordia «{m.group(0)}»")
    return problemi


def nomi_ammessi(testo_pubblicato: str) -> set[str]:
    """I nomi che la trascrizione pubblicata dà dopo «Misericordia di» (altre Misericordie citate)."""
    return set(re.findall(r"misericordi[ae] d[i']\s*([a-z]+)", norm(testo_pubblicato)))


def trascrivi(audio: Path, modello) -> str:
    grezzo = subprocess.run(["ffmpeg", "-v", "error", "-i", str(audio), "-f", "f32le", "-ac", "1",
                             "-ar", "16000", "-"], check=True, capture_output=True).stdout
    import numpy as np
    segmenti, _ = modello.transcribe(np.frombuffer(grezzo, dtype=np.float32), language="it",
                                     vad_filter=True, condition_on_previous_text=False)
    return " ".join(s.text.strip() for s in segmenti)


def pagina_della_puntata(audio: Path) -> Path | None:
    nome = audio.name.removesuffix("-podcast.m4a").removesuffix(".m4a")
    p = RADICE / "content" / "podcast" / f"{nome}.md"
    return p if p.exists() else None


ESEMPI_SBAGLIATI = [  # trascrizioni vere delle puntate 6 e 8 prima della correzione
    "E l'invito finale è semplicemente alleggere le pagine dedicate sul sito misericordiasara.it",
    "Vi invitiamo a leggere le pagine sul sito misericordiatratinorci.it",
    "Leggere le pagine sul sito misericordia-orci.it",
    "visitate il sito misericordia di firenze punto it",
    "La Misericordia di Sara fa trasporti programmati.",
    "Vi invitiamo a leggere le pagine sul sito misericordia punto it",
]
ESEMPI_GIUSTI = [  # trascrizioni vere delle altre puntate
    "Vi invitiamo a leggere le pagine sul sito misericordia-ariccia.it",
    "Invitiamo a leggere le pagine sul sito misericordiatrattinoareccia.it",
    "Vi invitiamo a leggere le pagine sul sito misericordiatratinoariccia.it.",
    "Vi invitiamo a leggere le pagine sul sito misericordia-riccia.it.",
    "Invitiamo a leggere le pagine sul sito Misericordia trattinoaricia .it",
    "Invitiamo a leggere le pagine sul sito misericordia-richia.it",
    "Riguardo alle attività della misericordia di Ariccia fa trasporti sanitari.",
    "Vi invitiamo a leggere le pagine sul sito misericordiaatrattinoariccia.it",
    "Vi invitiamo a leggere le pagine sul sito della Misericordia di Ariccia.",
    "Allora, la Misericordia di Aricia mette a disposizione delle schede.",
    "Allora, la misericordia di Arisha mette a disposizione delle schede pronte da stampare.",
    "Esatto, proprio così.",
]


def prova() -> int:
    errori = [f"non fermato: {e}" for e in ESEMPI_SBAGLIATI if not problemi_nomi(e)]
    errori += [f"fermato per sbaglio: {e} → {problemi_nomi(e)}" for e in ESEMPI_GIUSTI if problemi_nomi(e)]
    if problemi_nomi("la Misericordia di Firenze nel 1244", nomi_ammessi("la Misericordia di Firenze")):
        errori.append("fermata una Misericordia citata nella trascrizione pubblicata")
    for e in errori:
        print(" -", e)
    print("Prova dei nomi nell'audio:", "FALLITA" if errori else "superata")
    return 1 if errori else 0


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("audio", nargs="*")
    ap.add_argument("--modello", default="small")
    ap.add_argument("--prova", action="store_true")
    a = ap.parse_args()
    if a.prova:
        return prova()
    if not a.audio:
        print(__doc__)
        return 2
    from faster_whisper import WhisperModel
    modello = WhisperModel(a.modello, device="cpu", compute_type="int8")
    sbagliate = 0
    for f in map(Path, a.audio):
        pagina = pagina_della_puntata(f)
        ammessi = nomi_ammessi(pagina.read_text(encoding="utf-8")) if pagina else set()
        problemi = problemi_nomi(trascrivi(f, modello), ammessi)
        if problemi:
            sbagliate += 1
            print(f"✗ {f.name}:")
            for p in problemi:
                print("   -", p)
        else:
            print(f"✓ {f.name}: nome del sito e di Ariccia giusti")
    if sbagliate:
        print(f"\n{sbagliate} puntate con un nome sbagliato nell'audio: si toglie la frase dall'audio e dal "
              "testo, oppure si rigenera la puntata (scripts/podcast-auto/README.md, passi 4 e 5).")
    return 1 if sbagliate else 0


if __name__ == "__main__":
    sys.exit(main())
