#!/usr/bin/env bash
# costruisci.sh — costruisce la pagina di una puntata della collana «Il corpo umano in 3D»: unisce pagina.src.html,
# comune.js e la scena della puntata, aggiunge la cornice di microtesto (anno di DATA_USCITA, di base 2027) e lo stemma,
# poi chiama costruisci.py della skill video-3d. Uso: bash costruisci.sh 01-respirare ANATOMIA.json SOTTOTITOLI.json USCITA.html
set -euo pipefail
QUI="$(cd "$(dirname "$0")" && pwd)"; REPO="$(cd "$QUI/../.." && pwd)"
SKILL="${SKILL_VIDEO3D:-$(ls -d /root/.claude/skills/synced/*/video-3d /home/user/assistente-personale/.agents/skills/video-3d 2>/dev/null | head -1)}"
[ -d "$SKILL" ] || { echo "Errore: non trovo la skill video-3d (imposta SKILL_VIDEO3D)"; exit 1; }
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
python3 - "$QUI" "$1" "$REPO" "$TMP/pagina.src.html" <<'PY'
import base64, os, pathlib, re, sys
qui, puntata, repo, out = pathlib.Path(sys.argv[1]), sys.argv[2], pathlib.Path(sys.argv[3]), sys.argv[4]
sys.path.insert(0, str(repo / 'scripts')); from anno_grafica import anno
scena = (qui / puntata / 'scena.js').read_text()
titolo = re.search(r"titolo: '((?:[^'\\]|\\.)*)'", scena).group(1).replace("\\'", "'")
stemma = repo / 'scripts/grafica-brand/modelli-nazionali/loghi/stemma-misericordie.png'
comune = (qui / 'comune.js').read_text().replace('/*STEMMA*/', 'data:image/png;base64,' + base64.b64encode(stemma.read_bytes()).decode())
s = (qui / 'pagina.src.html').read_text()
for k, v in {'TITOLO': titolo, 'COMUNE': comune, 'TORACE': (qui / 'torace.js').read_text() + '\n' + (qui / 'flussi.js').read_text() + '\n' + (qui / 'bronco.js').read_text() + '\n' + (qui / 'pelle.js').read_text() + '\n' + (qui / 'villi.js').read_text() + '\n' + (qui / 'cellula.js').read_text() + '\n' + (qui / 'ferita.js').read_text() + '\n' + (qui / 'difese.js').read_text() + '\n' + (qui / 'lastra.js').read_text() + '\n' + (qui / 'figure.js').read_text(), 'PUNTATA': scena,
             'CORNICE': f"window.ANNO_GRAFICA={anno(os.environ.get('DATA_USCITA', '2027-01-15'))};\n" + (repo / 'scripts/grafica-brand/firma-e-cornice.js').read_text()}.items():
    s = s.replace(f'/*{k}*/', v)
pathlib.Path(out).write_text(s)
PY
python3 "$SKILL/scripts/costruisci.py" "$TMP/pagina.src.html" --uscita "$4" --ente misericordia --dato anatomia="$2" --dato sottotitoli="$3"
