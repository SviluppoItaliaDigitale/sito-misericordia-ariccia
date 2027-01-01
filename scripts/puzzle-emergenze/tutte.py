"""Tutte le scene del puzzle della Misericordia di Ariccia, per il generatore comune di sito-pc-genzano:

  python3 ../sito-pc-genzano/scripts/puzzle-emergenze/genera.py --scene scripts/puzzle-emergenze/tutte.py --gioco static/giochi/primaria/puzzle-emergenze

(CHROMIUM_PATH se Chromium non è quello di Playwright; --solo per rifarne alcune, --controlla per confrontare i file pubblicati)."""
import sys
from pathlib import Path

sys.path.append(str(Path(__file__).resolve().parent))
import scene_mis_nuove as nuove  # noqa: E402
import scene_misericordia as base  # noqa: E402

SCENE = {**base.SCENE, **nuove.SCENE}
try:
    import scene_mis_opere as opere
    SCENE.update(opere.SCENE)
except ImportError:
    pass
SCHEDA, COPERTINA = base.SCHEDA, base.COPERTINA
