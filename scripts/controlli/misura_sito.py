#!/usr/bin/env python3
"""Riepilogo della misura degli errori del server Aruba (6/12/2026 - 6/1/2027, punto N5 del piano dopo l'audit).

Il workflow «Sito raggiungibile (ogni ora)» scrive ogni tentativo sulla home in misure/sito-raggiungibile.csv,
nel ramo `misure` (che non pubblica il sito). Questo script legge il file e dice quante richieste sono fallite
al primo tentativo (ciò che vede chi visita il sito), quante dopo tre tentativi e i tempi di risposta.
Uso: python3 scripts/controlli/misura_sito.py FILE.csv   (stampa il riepilogo in Markdown)
Obiettivo del piano: errori del server sotto lo 0,1% al primo tentativo; altrimenti assistenza Aruba o una CDN gratuita.
"""
import csv
import statistics
import sys


def main(percorso):
    righe = list(csv.DictReader(open(percorso, encoding="utf-8")))
    if not righe:
        print("Nessuna misura ancora registrata.")
        return 0
    giri = {}
    for r in righe:
        giri.setdefault(r["giro"], []).append(r)
    primi = [g[0] for g in giri.values()]
    ok = lambda r: r["home_codice"] == "200" and r["home_curl"] == "0"
    falliti_primo = [r for r in primi if not ok(r)]
    falliti_tutti = [g for g in giri.values() if not any(ok(r) for r in g)]
    tempi = sorted(float(r["tempo_s"]) for r in righe if ok(r))
    codici = {}
    for r in righe:
        if not ok(r):
            k = f"{r['home_codice']} (curl {r['home_curl']})"
            codici[k] = codici.get(k, 0) + 1
    pct = lambda a, b: f"{100 * a / b:.2f}%".replace(".", ",")
    print(f"### Misura del server: {len(giri)} controlli dal {righe[0]['data_utc'][:10]} al {righe[-1]['data_utc'][:10]}")
    print(f"- Falliti al primo tentativo: **{len(falliti_primo)}** ({pct(len(falliti_primo), len(primi))}; obiettivo sotto lo 0,10%)")
    print(f"- Falliti anche dopo 3 tentativi: **{len(falliti_tutti)}** ({pct(len(falliti_tutti), len(giri))})")
    if tempi:
        p95 = tempi[min(len(tempi) - 1, int(len(tempi) * 0.95))]
        print(f"- Tempo di risposta della home: mediana {statistics.median(tempi):.2f} s, 95% sotto {p95:.2f} s".replace(".", ","))
    if codici:
        print("- Errori: " + ", ".join(f"{k} × {v}" for k, v in sorted(codici.items(), key=lambda x: -x[1])))
    return 0


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    sys.exit(main(sys.argv[1]))
