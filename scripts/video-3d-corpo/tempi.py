#!/usr/bin/env python3
"""tempi.py — mette in fila le frasi scelte (voce/voce.json di voce.py scegli) con le pause di PUNTATA/puntata.json e
scrive sottotitoli.json (frasi lunghe divise, campo «riga»), la parte «voce» di colonna.json, il VTT e la trascrizione.
Uso, dalla cartella di lavoro: python3 tempi.py CARTELLA_PUNTATA"""
import glob, json, os, re, sys
sys.path.insert(0, os.environ.get('VOCE_PY') or (glob.glob('/root/.claude/skills/synced/*/colonna-sonora/scripts') + ['/home/user/assistente-personale/.agents/skills/colonna-sonora/scripts'])[0])
from voce import tempi_schermo  # noqa: E402
MAX = 66
v = json.load(open('voce/voce.json')); cfg = json.load(open(os.path.join(sys.argv[1], 'puntata.json')))
assert len(v) == len(cfg['pause']), f"frasi {len(v)}, pause {len(cfg['pause'])}"
for x in v: assert 'uno uno' not in x['schermo'] and not re.search(r'\berre\b|\bacca\b', x['schermo']), 'a schermo la sigla va scritta normale (112, TRH…): ' + x['schermo']
inizi, s = [], cfg.get('inizio', 1.2)
for x, p in zip(v, cfg['pause']): inizi.append(round(s, 2)); s += x['durata'] + p


def dividi(t):
    """Divide per periodo, poi a una virgola, ai due punti o a una congiunzione, il più vicino possibile alla metà."""
    if len(t) <= MAX: return [t]
    per = re.split(r'(?<=[.?!])\s+', t)
    if len(per) > 1: return [z for q in per for z in dividi(q)]
    tagli = [m.end() for m in re.finditer(r'[,:;]\s+', t)] or [m.start() + 1 for m in re.finditer(r'\s(?:e|o|ma|che|per|dove)\s', t)]
    tagli = [k for k in tagli if 18 < k < len(t) - 18]
    if not tagli: return [t]
    k = min(tagli, key=lambda k: abs(k - len(t) / 2)); return dividi(t[:k].strip()) + dividi(t[k:].strip())


sub = []
for i, (s0, x) in enumerate(zip(inizi, v), 1):
    testo = x['schermo'].replace("'", '’')
    parole = [{'w': p['w'], 't0': round(s0 + p['t0'], 3), 't1': round(s0 + p['t1'], 3)} for p in tempi_schermo(testo, x['parole'], x['durata'])]
    k = 0
    for q in dividi(testo):
        n = len(q.split()); pw = parole[k:k + n]; k += n
        sub.append({'riga': i, 'inizio': pw[0]['t0'], 'fine': pw[-1]['t1'], 'testo': q, 'parole': pw})
    assert k == len(parole), f'frase {i}: {k} parole contro {len(parole)}'
    sub[-1]['fine'] = round(max(sub[-1]['fine'], s0 + x['durata'] - 0.1), 3)
json.dump(sub, open('sottotitoli.json', 'w'), ensure_ascii=False, indent=0)
json.dump({'voce': [{'file': 'voce/' + x['file'], 'inizio': s0} for s0, x in zip(inizi, v)]}, open('voce.parte.json', 'w'), indent=1)
ora = lambda t: f'{int(t // 3600):02d}:{int(t // 60 % 60):02d}:{t % 60:06.3f}'
CORTE = {'il', 'lo', 'la', 'i', 'gli', 'le', 'un', 'uno', 'una', 'di', 'a', 'da', 'in', 'con', 'su', 'per', 'e', 'o', 'che', 'non', 'è', 'del', 'della', 'dei', 'delle', 'al', 'alla', 'ai', 'nel', 'nella', 'più', 'se', 'ma'}


def taglio(w, riga=None):
    """Punto in cui dividere le parole: vicino a metà, meglio dopo la punteggiatura, mai dopo un articolo o una preposizione."""
    def costo(k):
        a, b = len(' '.join(w[:k])), len(' '.join(w[k:])); z = w[k - 1]
        return abs(a - b) + (-14 if z[-1] in ',:;.?!' else 0) + (16 if z.lower() in CORTE else 0) + (1000 if riga and max(a, b) > riga else 0)
    return min(range(1, len(w)), key=costo)


def vtt(q):
    """Cue di al massimo due righe pareggiate di 42 caratteri; una frase più lunga diventa due cue, con i tempi delle parole."""
    w = [p['w'] for p in q['parole']]; tt = ' '.join(w)
    if len(tt) <= 42: return [(q['inizio'], q['fine'], tt)]
    k = taglio(w, 42)
    if max(len(' '.join(w[:k])), len(' '.join(w[k:]))) <= 42: return [(q['inizio'], q['fine'], ' '.join(w[:k]) + '\n' + ' '.join(w[k:]))]
    k = taglio(w); a, b = q['parole'][:k], q['parole'][k:]
    return vtt({'parole': a, 'inizio': q['inizio'], 'fine': b[0]['t0']}) + vtt({'parole': b, 'inizio': b[0]['t0'], 'fine': q['fine']})


cue = [c for q in sub for c in vtt(q)]
with open('sottotitoli.vtt', 'w') as f:
    f.write('WEBVTT\n')
    for n, (a, b, testo) in enumerate(cue):
        fine = min(b + 0.35, cue[n + 1][0] - 0.04) if n + 1 < len(cue) else b + 0.6
        assert fine > a and len(testo.split('\n')) <= 2 and max(map(len, testo.split('\n'))) <= 42, testo
        f.write(f"\n{ora(a)} --> {ora(fine)}\n{testo}\n")
open('trascrizione.txt', 'w').write(cfg['titolo'] + '\n\n' + ' '.join(x['schermo'].replace("'", '’') for x in v) + '\n')
for s0, x in zip(inizi, v): print(s0, round(s0 + x['durata'], 2), x['schermo'][:60])
