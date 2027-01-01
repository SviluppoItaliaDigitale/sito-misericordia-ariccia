"""Le quattordici opere di misericordia per il «Puzzle delle emergenze» della Misericordia di Ariccia (disegni originali).
Gesti di oggi in un paese dei Castelli Romani: nessun luogo o persona reale. Testi, consigli e fonti in opere.json.
Il kit di disegno è quello di sito-pc-genzano (scripts/puzzle-emergenze/kit.py); divise e colori come in scene_misericordia.py.
Lo stemma è il file ufficiale static/img/loghi/mise-triangolo-128.png, incorporato com'è: non si ridisegna e non si modifica."""
import base64
from pathlib import Path

import kit
from kit import *  # noqa: F403

REPO = Path(__file__).resolve().parents[2]
kit.FONT.update(percorso=REPO / 'static/kit/comune/montserrat-latin.woff2', peso=800)
BLU, GIALLO, AZZ, FLUO, ROSSO, VERDE = '#003f85', '#fceb0c', '#1f9fd8', '#e4ec3c', '#c9202a', '#4e8f57'
TEGOLE, TEG2, LEGNO = '#a84f40', '#96453a', '#a9713f'
_TRI = base64.b64encode((REPO / 'static/img/loghi/mise-triangolo-128.png').read_bytes()).decode()
DIV = {'maglia': FLUO, 'pant': '#1c86bd', 'fasce': '#b9c3cf', 'spalline': '#1c86bd', 'scarpe': '#23262e', 'colletto': '#1c86bd'}
POLO = {'maglia': '#1c86bd', 'manica': 'corta', 'pant': '#1c86bd', 'fasce': '#cfd8e2', 'solobraccia': True, 'colletto': FLUO, 'scarpe': '#23262e'}
CORTE = []  # mani che non arrivano al punto chiesto: in prova deve restare vuota


def stemma(w):
    """Stemma ufficiale, centrato, largo «w»."""
    h = w * 107 / 128
    return f'<image href="data:image/png;base64,{_TRI}" x="{n(-w / 2)}" y="{n(-h / 2)}" width="{n(w)}" height="{n(h)}"/>'


# ---- persone: le mani si danno in coordinate della scena e il gomito si calcola, così le braccia restano attaccate e lunghe il giusto
POSE = {'su': ((0, -140), (0, -232), None, None),
        'seduto': ((0, -76), (0, -168), ((-27, -68), (-25, -12), 0, -1), ((27, -68), (25, -12), 0, 1)),
        'ginocchio': ((0, -60), (0, -152), ((-38, -24), (-46, -8), 0, -1), ((40, -24), (48, -8), 0, 1))}


def chi(x, y, s=1.2, sm=None, dm=None, posa='su', t=None, ab=None, div=None, oggetto='', avanti='', pende=0, **k):
    """Persona con i piedi in (x, y). sm/dm: mano sinistra/destra sullo schermo = (x, y, tipo, angolo facoltativo, pollice, gomito in su).
    «oggetto» (coordinate della scena) sta fra il corpo e le mani, «avanti» sopra tutto."""
    anca, collo, gs, gd = POSE[posa]
    collo = (collo[0] + pende, collo[1])
    ab = {**({'divisa': DIV, 'polo': POLO}[div] if div else {}), **(ab or {})}
    t = dict(t or {})
    if 'pelle' in t:
        ab.setdefault('pelle', t['pelle'])
    ux, uy = collo[0] - anca[0], collo[1] - anca[1]
    d = math.hypot(ux, uy)
    bx, by, px, py = anca[0] + ux * .9, anca[1] + uy * .9, -uy / d * 27, ux / d * 27

    def arto(m, lato):
        if m is None:
            return None
        ox, oy = bx + px * lato, by + py * lato
        wx, wy = (m[0] - x) / s - ox, (m[1] - y) / s - oy
        r = math.hypot(wx, wy)
        if r > 88:
            CORTE.append((round(x), lato, round((r - 88) * s)))
            wx, wy, r = wx * 88 / r, wy * 88 / r, 88
        r = max(r, 18)
        a = (42 * 42 - 46 * 46 + r * r) / (2 * r)
        h = min(25, math.sqrt(max(0, 42 * 42 - a * a)))  # mano vicina: il braccio viene avanti, il gomito non si allarga
        a = a if h < 25 else r * .5
        scelte = [(wx / r * a + q * wy / r * h, wy / r * a - q * wx / r * h) for q in (-1, 1)]
        alto = len(m) > 5 and m[5]
        ex, ey = max(scelte, key=lambda p: (-p[1] if alto else p[1]) + lato * p[0] * .6)
        ang = m[3] if len(m) > 3 and m[3] is not None else math.degrees(math.atan2(wy - ey, wx - ex))
        c = math.cos(math.radians(ang))
        pol = m[4] if len(m) > 4 and m[4] else ((1 if c < 0 else -1) if abs(c) > .35 else -lato)
        return ((ox + ex, oy + ey), (ox + wx, oy + wy), m[2] if len(m) > 2 else 'piatta', ang, pol)

    def scena(f):
        return gr(f, -x / s, -y / s, 1 / s) if f else ''
    return persona(x, y, s, anca=anca, collo=collo, gs=k.pop('gs', gs), gd=k.pop('gd', gd), bs=arto(sm, -1), bd=arto(dm, 1), t=t, abito=ab, tra=scena(oggetto), davanti=scena(avanti), **k)


def carrozzina(x, y, s, figura):
    """Carrozzina vista di fronte, a terra in (x, y): due ruote grandi, due piccole, poggiapiedi. «figura» (coordinate della scena) ha i piedi in y - 13·s."""
    grandi = ''.join(ell(q, -54, 9, 54, '#39414d') + ell(q, -54, 4.5, 45, '#aab5c0') + ell(q + (8 if q > 0 else -8), -54, 4, 44, 'none', s='#c8ced6', w=3) + rett(q - 9, -58, 18, 8, '#697581', 3) for q in (-56, 56))
    dietro = ombra(0, 2, 84, 11, .4) + linea([(-40, -84), (-40, -178)], '#39414d', 6) + linea([(40, -84), (40, -178)], '#39414d', 6) + rett(-49, -186, 16, 12, '#22262e', 4) + rett(33, -186, 16, 12, '#22262e', 4) + rett(-38, -166, 76, 92, BLU, 8) + grandi + rett(-46, -92, 92, 14, '#234a70', 5)
    piccole = ''.join(linea([(q, -80), (q, -24)], '#697581', 5) + rett(q - 6, -24, 12, 24, '#22262e', 5) + rett(q - 2, -18, 4, 12, '#c8ced6', 2) for q in (-45, 45))
    davanti = ''.join(rett(q - 17, -14, 34, 7, '#39414d', 3) for q in (-25, 25)) + linea([(-52, -118), (-52, -96)], '#39414d', 5) + linea([(52, -118), (52, -96)], '#39414d', 5)
    return gr(dietro + piccole, x, y, s) + figura + gr(davanti, x, y, s)


# ---- fondali
def paese(y):
    """Colline, cipressi e un filo di case lontane."""
    return monti(y - 40, 170, '#9dbac8', 200, 5) + monti(y, 110, '#82a98a', 150, 14) + ''.join(cipresso(k, y + 6, .4) for k in range(30, 1600, 173))


def stanza(muro, mu2, zocc, pav, y=780):
    s = rett(0, 0, L, y, sfuma([(0, muro), (1, mu2)])) + ''.join(rett(x, 0, 3, y - 200, scuro(mu2, .06)) for x in range(40, 1600, 80))
    return s + rett(0, y - 190, L, 176, zocc) + ''.join(rett(x, y - 174, 130, 144, chiaro(zocc, .14), 4) for x in range(14, 1600, 150)) + rett(0, y - 200, L, 14, '#fbf8ef') + rett(0, y - 16, L, 18, '#fbf8ef') + pav


def selciato(y, c='#e4ddcf', tinte=('#dcd3c2', '#ebe5d9', '#d6ccb8', '#cfc4ae')):
    s, r, y0 = rett(0, y, L, A - y, c), 0, y + 2
    while y0 < A:
        h, p = 26 + r * 7, 78 + r * 12
        s += ''.join(rett(k * p - (r % 2) * p / 2, y0, p - 5, h - 5, R.choice(tinte), 4) for k in range(0, int(L / p) + 2))
        y0, r = y0 + h, r + 1
    return s


def orologio(x, y, r=46, ore=10, minuti=10):
    a, b = math.radians(ore * 30 + minuti / 2 - 90), math.radians(minuti * 6 - 90)
    return cer(x, y, r, '#8a5f3c') + cer(x, y, r * .85, '#fffdf6') + ''.join(cer(x + math.cos(k * .5236) * r * .7, y + math.sin(k * .5236) * r * .7, 2.6, '#39414d') for k in range(12)) + linea([(x, y), (x + math.cos(a) * r * .42, y + math.sin(a) * r * .42)], '#39414d', 5) + linea([(x, y), (x + math.cos(b) * r * .6, y + math.sin(b) * r * .6)], '#39414d', 4)


def festone(y, colori, x0=0, x1=L, passo=62, giu=26):
    """Filo di bandierine di carta."""
    k = int((x1 - x0) / passo)

    def yy(i):
        return y + giu * math.sin(math.pi * ((i * 4 / k) % 1))
    return linea([(x0 + i * passo, yy(i)) for i in range(k + 1)], '#7d8896', 3) + ''.join(poli([(x0 + i * passo + 8, yy(i) + 2), (x0 + (i + 1) * passo - 8, yy(i + 1) + 2), (x0 + (i + .5) * passo, (yy(i) + yy(i + 1)) / 2 + 46)], colori[i % len(colori)]) for i in range(k))


# ---- oggetti
def vapore(x, y, s=1, c='#ffffff'):
    return gr(P('M-10 0q-8 -12 0 -24t0 -22M10 0q-8 -12 0 -24t0 -22', 'none', s=c, w=5, cap='round', o=.85), x, y, s)


def scodella(x, y, s=1, c=AZZ, zuppa='#e0a23a', caldo=True):
    return gr(ell(0, 2, 34, 6, '#0b1d33', o=.2) + P('M-36 -24C-34 4 34 4 36 -24Z', scuro(c, .16)) + P('M-36 -24C-34 0 14 4 26 -6C14 -8 6 -16 4 -24Z', c) + ell(0, -24, 36, 9, chiaro(c, .5)) + ell(0, -23.5, 30, 6.5, zuppa) + cer(-10, -24, 3, VERDE) + cer(8, -22, 3, ROSSO) + cer(16, -25, 2.4, VERDE), x, y, s) + (vapore(x, y - 38 * s, .7 * s) if caldo else '')


def pagnotta(x, y, s=1, rot=0):
    return gr(ell(0, 2, 36, 6, '#0b1d33', o=.2) + P('M-38 0C-44 -34 44 -34 38 0Z', '#b9783a') + P('M-36 -3C-40 -32 30 -34 32 -8C10 -4 -16 -2 -36 -3Z', '#d99a52') + P('M-18 -22l8 12M-2 -25l8 13M14 -23l7 12', 'none', s='#f3d3a0', w=4, cap='round'), x, y, s, rot)


def bicchiere(x, y, s=1, c='#8fd0ee', livello=.6):
    return gr(P('M-12 -32H12L9 0H-9Z', '#eaf7fd', s='#9fc4d8', w=1.6) + P(f'M{n(-9 - 3 * livello)} {n(-32 * livello)}H{n(9 + 3 * livello)}L8.4 -1H-8.4Z', c) + P('M-6 -26l2 18', 'none', s='#fff', w=2.6, cap='round'), x, y, s)


def brocca(x, y, s=1, c='#8fd0ee', posata=True):
    return gr((ell(0, 2, 30, 6, '#0b1d33', o=.2) if posata else '') + P('M26 -62q30 4 22 30q-6 16 -24 16', 'none', s='#9fc4d8', w=7) + P('M-22 -88L-30 -96H24V-88C22 -70 32 -50 30 -24C30 4 -28 4 -28 -24C-30 -50 -22 -70 -22 -88Z', '#eaf7fd', s='#9fc4d8', w=2) + P('M-25 -58C-29 -46 -28 -34 -27 -24C-27 1 29 1 29 -24C30 -36 27 -48 26 -58Z', c) + P('M-16 -76l-4 52', 'none', s='#fff', w=5, cap='round', o=.9), x, y, s)


def scatola(x, y, w=110, h=80, c='#c79a62', testo=None, dentro=''):
    return ombra(x + w / 2, y, w * .58, 9, .32) + dentro + rett(x, y - h, w, h, c, 3) + rett(x + w * .8, y - h, w * .2, h, scuro(c, .16), 2) + rett(x, y - h, w, 9, chiaro(c, .2), 2) + (scritta(testo, x + w * .42, y - h * .3, h * .3, '#5a3d22', largo=w * .66) if testo else rett(x + w * .25, y - h * .6, w * .3, h * .24, scuro(c, .25), h * .1))


def mela(x, y, s=1, c=ROSSO):
    return gr(P('M0 -26C-26 -36 -28 2 -8 2C-4 2 -3 0 0 0C3 0 4 2 8 2C28 2 26 -36 0 -26Z', c) + P('M-14 -20q-4 6 -1 12', 'none', s='#fff', w=3, cap='round', o=.7) + P('M0 -25q0 -8 4 -12', 'none', s='#6a4a30', w=3, cap='round') + P('M3 -31q10 -8 15 -1q-8 6 -15 1Z', VERDE), x, y, s)


def mazzo(x, y, s=1, rot=0, fiori=('#e0607a', '#f5d742', '#ffffff', '#8fa8e0'), carta='#f6efe0'):
    """Mazzo di fiori; (x, y) è il punto dove si tiene."""
    p = ((-26, -54), (-9, -66), (10, -68), (28, -56), (-17, -44), (1, -50), (18, -44))
    f = ''.join(linea([(a * .2, 0), (a, b)], '#4f8b42', 3) for a, b in p) + P('M-32 -40Q0 -22 32 -40L8 16H-8Z', carta) + P('M8 -31Q22 -33 32 -40L8 16H3Z', scuro(carta, .12)) + ''.join(ell(a, b + 14, 9, 5, '#5c9a48') for a, b in p[:4])
    for i, (a, b) in enumerate(p):
        c = fiori[i % len(fiori)]
        f += ''.join(cer(a + math.cos(q) * 6.4, b + math.sin(q) * 6.4, 5.2, c) for q in (0, 1.26, 2.51, 3.77, 5.03)) + cer(a, b, 4, '#e8a92c' if c != '#f5d742' else '#a8702a')
    return gr(f + rett(-9, -6, 18, 7, AZZ, 2), x, y, s, rot)


def fumetto(x, y, w, h, dentro, punta=(0, 60), c='#ffffff', bordo=BLU, pensa=False):
    """Nuvoletta centrata in (x, y); «pensa»: la coda è di bolle."""
    a, b = w / 2, h / 2
    if pensa:
        s = ''.join(cer(x + punta[0] * k, y + b + 8 + punta[1] * k, r, c, s=bordo, sw=4) for k, r in ((.35, 13), (1, 8)))
        return s + rett(x - a, y - b, w, h, c, h * .42, s=bordo, sw=5) + gr(dentro, x, y)
    return P(f'M{x - a + 26} {y - b}H{x + a - 26}Q{x + a} {y - b} {x + a} {y - b + 26}V{y + b - 26}Q{x + a} {y + b} {x + a - 26} {y + b}H{x + 22}L{x + punta[0]} {y + b + punta[1]}L{x - 14} {y + b}H{x - a + 26}Q{x - a} {y + b} {x - a} {y + b - 26}V{y - b + 26}Q{x - a} {y - b} {x - a + 26} {y - b}Z', c, s=bordo, w=5, giunti='round') + gr(dentro, x, y)


def cuore(x, y, s=1, c=ROSSO):
    return gr(P('M0 24C-36 0 -33 -28 -14 -28C-4 -28 0 -20 0 -16C0 -20 4 -28 14 -28C33 -28 36 0 0 24Z', c) + P('M-20 -16q2 -6 8 -6', 'none', s='#fff', w=4, cap='round', o=.75), x, y, s)


def cappotto(x, y, s=1, c='#3a78b0', bottoni='#fff', gruccia=True):
    """Cappotto appeso; (x, y) è il gancio."""
    f = (P('M0 0q9 -2 7 -10t-12 -4', 'none', s='#697581', w=3.4) + linea([(0, 2), (-30, 20)], '#8a5f3c', 5) + linea([(0, 2), (30, 20)], '#8a5f3c', 5)) if gruccia else ''
    f += P('M-34 18L-58 104L-38 112L-24 62ZM34 18L58 104L38 112L24 62Z', scuro(c, .24)) + P('M-36 16Q0 2 36 16L40 150H-40Z', scuro(c, .12)) + P('M-36 16Q-12 6 0 8V150H-40Z', c) + P('M-13 9L0 42L13 9L22 16L4 62H-4L-22 16Z', chiaro(c, .22)) + ''.join(cer(7, k, 3.6, bottoni) for k in (74, 96, 118)) + rett(-30, 98, 20, 5, scuro(c, .3), 2) + rett(14, 98, 18, 5, scuro(c, .4), 2)
    return gr(f, x, y, s)


def coperte(x, y, colori, w=120, h=26):
    s = ombra(x + w / 2, y + 2, w * .56, 7, .3)
    for k, c in enumerate(colori):
        q = y - (k + 1) * h
        s += rett(x, q, w, h - 2, c, 9) + P(f'M{x + 10} {q + h * .5}H{x + w - 14}', 'none', s=chiaro(c, .4), w=3, tratto='10 7') + ell(x + w - 9, q + h / 2 - 1, 8, h / 2 - 2, scuro(c, .22))
    return s


def neve(q, y0=0, y1=A, x0=0, x1=L):
    return ''.join(cer(R.uniform(x0, x1), R.uniform(y0, y1), R.uniform(2, 6.4), '#ffffff', o=.92) for _ in range(q))


def zaino(x, y, s=1, c='#d9832b'):
    return ombra(x, y, 40 * s, 6 * s, .3) + gr(P('M-34 0V-62Q-34 -92 0 -92Q34 -92 34 -62V0Z', c) + P('M14 -89Q34 -84 34 -62V0H20Z', scuro(c, .22)) + P('M-12 -90q0 -14 12 -14t12 14', 'none', s=scuro(c, .4), w=6) + rett(-24, -42, 46, 34, chiaro(c, .2), 7) + rett(-24, -42, 46, 8, scuro(c, .2), 4) + rett(-36, -104, 72, 18, '#3a6f9c', 9) + cer(-27, -95, 6, '#8fb5cf'), x, y, s)


def vigna(x0, y, x1, p=62, s=1):
    """Un filare di vite visto di fianco."""
    f = linea([(x0, y - 34 * s), (x1, y - 38 * s)], '#8a7a5c', 2.4)
    x = x0
    while x < x1:
        f += linea([(x, y), (x + 2, y - 50 * s)], '#7a5638', 5 * s) + chioma(x + 4, y - 40 * s, 24 * s, R.choice(['#6a9a3c', '#7dab48', '#5d8d38']), 6) + ''.join(cer(x + a * s, y - b * s, 4.2 * s, '#5b3f78') for a, b in ((-6, 24), (0, 24), (6, 24), (-3, 17), (3, 17), (0, 11)))
        x += p * R.uniform(.9, 1.1)
    return f


# ---- opere corporali
def scena_affamati():
    inizia(301)
    s = stanza('#eef6e6', '#d6e9cd', '#8fbd94', mattonelle(780, '#f0e8da', '#dfc9a8'), 780)
    f = cielo('#9fd3f0', '#e3f3fa') + nuvola(170, 170, .8) + monti(390, 110, '#8fb58a', 90, 2, 600) + chiesa(150, 440, .9) + casa(290, 450, 120, 2, '#e5b3a0', TEG2, col=2)
    s += festone(20, (ROSSO, '#f5e04a', AZZ, VERDE, '#ffffff'))
    s += finestrone(90, 140, 300, 280, f, '#d9a82e')
    # lavagna del menù
    s += quadro(480, 110, 330, 300, rett(490, 120, 310, 280, '#2f4a40'), '#a4703f') + scritta('A TAVOLA INSIEME', 645, 166, 30, '#ffffff', largo=270) + P('M520 186H770', 'none', s='#f5e04a', w=4, tratto='12 9') + scodella(560, 262, .9, '#dfe9f2') + pagnotta(660, 262, .9) + mela(748, 262, 1.1) + P('M526 300h70M632 300h60M722 300h52M530 322h56M640 322h44M726 322h40', 'none', s='#c9d8cf', w=6, cap='round') + cuore(645, 362, .7, '#e97078') + P('M530 362h66M694 362h66', 'none', s='#8fb5a2', w=5, cap='round')
    # scaffali della dispensa
    for k, y in enumerate((230, 350, 470)):
        s += rett(930, y, 640, 14, LEGNO, 3) + ''.join(poli([(q, y + 14), (q + 12, y + 14), (q, y + 38)], '#7a4a2c') for q in (960, 1250, 1530))
    for k, c in enumerate((ROSSO, '#e0ad3e', ROSSO, VERDE, '#e0ad3e')):
        s += gr(rett(-20, -58, 40, 58, '#d5dde4', 5) + rett(-20, -44, 40, 32, c) + ell(0, -58, 20, 5, '#eef2f5') + cer(0, -28, 9, '#fff'), 965 + k * 50, 230)
    s += ''.join(gr(P('M-22 0L-26 -66Q0 -76 26 -66L22 0Z', c) + rett(-14, -46, 28, 26, '#fff', 3) + P('M-8 -38q8 8 16 0M-8 -30q8 8 16 0', 'none', s='#d99a2e', w=3), 1262 + k * 58, 230) for k, c in enumerate(('#3a78b0', '#3a78b0', '#c8445c', '#f0c92f'))) + pianta(1525, 230, .7, '#d9a82e')
    s += coperte(950, 350, ('#ffffff', '#cfe4f2', '#f5e9a8'), 110, 20) + ''.join(gr(ell(0, -j * 9 - 4, 38, 8, '#ffffff', s='#b9c6d2', sw=1.6), 1130, 350) for j in range(7)) + ''.join(gr(rett(-16, -58, 32, 58, c, 8, o=.9) + rett(-12, -68, 24, 12, '#8a5f3c', 2) + rett(-16, -36, 32, 16, '#fff'), 1220 + k * 44, 350) for k, c in enumerate(('#c9402f', '#e3a83c', '#7aa64a', '#8a4a70'))) + gr(rett(-70, -44, 140, 44, '#c9a06a', 4) + P('M-70 -28H70M-70 -14H70', 'none', s='#8a5f3c', w=3), 1480, 350) + ''.join(mela(1426 + k * 27, 306, .8, c) for k, c in enumerate((ROSSO, '#8fae3a', ROSSO, '#e0ad3e', '#8fae3a')))
    s += ''.join(bicchiere(960 + k * 34, 470, 1, '#dff3fc', .2) for k in range(5)) + gr(P('M-44 0H44V-46Q0 -60 -44 -46Z', '#c3ccd6') + ell(0, -49, 44, 10, '#e3e9ee') + cer(0, -60, 7, '#39414d') + linea([(-44, -32), (-60, -32)], '#39414d', 8) + linea([(44, -32), (60, -32)], '#39414d', 8), 1210, 470) + brocca(1330, 470, .74) + quadro(1410, 378, 130, 90, gr(stemma(78), 1475, 423)) + orologio(868, 180, 42, 12, 30)
    s += radiatore(30, 766, 170, 130) + rett(470, 470, 380, 22, '#a4703f', 4) + ''.join(cer(500 + k * 64, 500, 7, '#7a4a2c') for k in range(6)) + cappotto(564, 498, .86, '#3a78b0', gruccia=False) + cappotto(692, 498, .8, '#c8445c', gruccia=False) + gr(P('M-22 0Q-30 60 -24 84H24Q30 60 22 0Z', '#f5e9a8') + P('M-22 0Q0 -24 22 0', 'none', s='#c9a06a', w=5) + cuore(0, 48, .7), 628, 506) + gr(P('M-20 0L-26 70H26L20 0Z', '#4e8f57') + P('M-20 0Q0 -20 20 0', 'none', s='#2f6b3a', w=5), 756, 506) + quadro(250, 490, 170, 110, rett(260, 500, 150, 90, '#fdeecb') + rett(284, 552, 32, 36, '#3a78b0', 9) + rett(324, 546, 32, 42, '#c8445c', 9) + rett(361, 554, 32, 34, '#4e8f57', 9) + testa(300, 538, 0, 0, PELLI[0], 'biondo', 'lungo', sc=.6) + testa(340, 530, 0, 0, PELLI[3], 'nero', sc=.64) + testa(377, 540, 0, 0, PELLI[2], 'bruno', 'ricci', sc=.58)) + pianta(440, 800, 1.15, '#d9a82e') + gr(rett(-50, -76, 100, 76, '#5f8f78', 6) + rett(-42, -68, 84, 28, '#7fb096', 4) + rett(-42, -36, 84, 28, '#7fb096', 4) + coperte(-44, -76, ('#ffffff', '#f5e9a8', '#cfe4f2'), 88, 16), 760, 830)
    # banco della cucina: due volontari servono
    s += chi(1180, 850, 1.3, (1082, 620, 'piatta', 176), (1216, 620, 'presa', 110), t={'taglio': 'coda', 'cap': 'bruno', 'sg': -.5}, div='polo', ab={'grem': '#ffffff'}, oggetto=linea([(1226, 644), (1262, 560)], '#aab5c0', 8))
    s += chi(1440, 850, 1.32, (1392, 622, 'presa', 110), (1496, 622, 'presa', 70), t={'cap': 'grigio', 'barba': 'grigio', 'sg': -.3, 'pelle': PELLI[1]}, div='polo', ab={'grem': '#ffffff'})
    s += rett(1040, 690, 560, 190, '#3f84b0') + ''.join(rett(1052 + k * 138, 712, 126, 154, '#5f9fc8', 4) + cuore(1115 + k * 138, 786, .5, c) for k, c in enumerate((GIALLO, '#ffffff', GIALLO, '#ffffff'))) + rett(1024, 668, 576, 26, LEGNO, 5) + rett(1024, 668, 576, 8, chiaro(LEGNO, .3), 4)
    s += gr(P('M-62 0H62V-66H-62Z', '#b9c3cf') + rett(-62, -66, 30, 66, '#dfe5ec') + ell(0, -66, 62, 13, '#dfe5ec') + ell(0, -66, 52, 9, '#e0a23a') + cer(-16, -67, 5, VERDE) + cer(14, -64, 5, ROSSO), 1262, 670) + vapore(1262, 586, 1) + pagnotta(1500, 670, 1.1) + pagnotta(1560, 668, .9) + pagnotta(1530, 644, 1) + scodella(1400, 670, 1, '#ffffff', caldo=False) + scodella(1068, 660, 1.15, '#ffffff')
    # chi riceve il piatto
    s += chi(930, 960, 1.28, (904, 716, 'presa', 20), (1034, 666, 'piatta', -6), t={'cap': 'nero', 'sg': .5, 'pelle': PELLI[3]}, ab={'maglia': '#c8445c', 'pant': '#33476b', 'gilet': None})
    # tavolata: nonna, bimbo, ragazza, signore mangiano insieme
    s += chi(130, 1080, 1.32, (98, 924, 'presa', 20), (196, 930, 'piatta', 10), 'seduto', {'taglio': 'caschetto', 'cap': 'bianco', 'occhiali': True, 'anziano': True, 'sg': .4}, {'maglia': '#7a5ba8'})
    s += chi(330, 1090, 1.08, (282, 946, 'presa', 20), (378, 940, 'presa', 160), 'seduto', {'taglio': 'ricci', 'cap': 'nero', 'pelle': PELLI[2], 'sc': 1.14}, {'maglia': '#f0c92f'})
    s += chi(520, 1080, 1.28, (458, 930, 'piatta', 170), (566, 926, 'presa', 150), 'seduto', {'taglio': 'velo', 'cap': '#1f7fa0', 'pelle': PELLI[1], 'sg': -.4}, {'maglia': '#4e8f57'})
    s += chi(715, 1080, 1.34, (668, 926, 'presa', 20), (770, 930, 'piatta', 20), 'seduto', {'taglio': 'pelato', 'cap': 'grigio', 'barba': 'grigio', 'sg': -.4}, {'maglia': '#8a6a4a'})
    s += ombra(430, 1150, 440, 18, .4) + P('M20 950H850L880 1000H-10Z', '#f3e3c0') + ''.join(rett(-10 + k * 89, 1000, 89, 40, c) for k, c in enumerate(('#c8444c', '#ffffff') * 5)) + P(''.join(f'M{-10 + k * 89} 1000v40l22 12l22 -12l22 12l23 -12v-40Z' for k in range(0, 10, 2)), '#c8444c') + P(''.join(f'M{79 + k * 89} 1000v40l22 12l22 -12l22 12l23 -12v-40Z' for k in range(0, 9, 2)), '#ffffff') + rett(60, 1046, 18, 110, '#7a4a2c', 3) + rett(780, 1046, 18, 110, '#7a4a2c', 3)
    s += scodella(150, 988, 1.1, '#3a78b0') + scodella(330, 990, 1, '#e0ad3e') + scodella(512, 988, 1.1, '#4e8f57') + scodella(716, 988, 1.1, '#c8445c') + pagnotta(424, 992, .86, 4) + bicchiere(238, 990, 1.1) + bicchiere(606, 990, 1.1) + bicchiere(798, 984, 1) + mela(48, 986, .9, '#8fae3a')
    # in primo piano: bimba con il vassoio, zaino, cassetta di arance
    s += chi(1130, 1160, 1.16, (1092, 990, 'presa', 20), (1168, 990, 'presa', 160), t={'taglio': 'coda', 'cap': 'biondo', 'sg': -.5, 'sc': 1.14}, ab={'maglia': '#3a78b0', 'gonna': '#c8445c'}, oggetto=rett(1066, 980, 128, 14, '#8a5f3c', 5) + scodella(1104, 980, .8, '#ffffff') + bicchiere(1160, 980, 1))
    s += gr(gr(rett(-90, -64, 180, 64, '#c9a06a', 4) + P('M-90 -42H90M-90 -20H90', 'none', s='#8a5f3c', w=4), 1420, 1150) + ''.join(cer(1352 + k * 34, 1080 - (k % 2) * 10, 20, c) + cer(1346 + k * 34, 1074 - (k % 2) * 10, 5, '#fff', o=.5) for k, c in enumerate(('#f0a52f', '#e9962a', '#f0a52f', '#8fae3a', '#f0a52f'))), 544, 142, .68) + zaino(950, 1166, 1, '#3f7a5c') + carrozzina(1390, 1166, 1.3, chi(1390, 1149, 1.3, (1338, 1028, 'presa', 20), (1442, 1028, 'presa', 160), 'seduto', {'taglio': 'lungo', 'cap': 'rosso', 'sg': -.5}, {'grem': '#ffffff'}, 'polo', rett(1308, 1018, 164, 14, '#8a5f3c', 5) + pagnotta(1350, 1016, .8, 4) + pagnotta(1430, 1016, .8, 5) + pagnotta(1390, 994, .8, 6), ombrina=False)) + P('M590 1120l60 -8M560 1168h90M1240 1040h70', 'none', s='#cdb48a', w=5, cap='round', o=.6)
    return documento(s)


def scena_assetati():
    inizia(302)
    s = cielo('#74c2ee', '#d8f0fa', '#fdf3d4') + sole(210, 130, 62) + nuvola(500, 120, 1.1) + nuvola(980, 80, 1.2) + nuvola(1420, 130, .9) + uccelli([(760, 90, 1), (800, 72, .8), (1250, 60, .9), (360, 60, .8)]) + aquilone(1010, 120, .8, '#c8445c', '#f5e04a')
    # lago nel cratere, paese in alto
    s += monti(330, 150, '#9dbac8', 210, 9) + monti(400, 130, '#7fa88a', 260, 4) + ''.join(casetta(x, y, .36, 190, p, c, tc=TEGOLE) for x, y, p, c in ((1090, 352, 2, '#eccb9a'), (1160, 344, 3, '#e5b3a0'), (1300, 348, 2, '#f0e2c2'), (1370, 358, 2, '#e9cfa6'))) + cupola(1262, 348, .5) + P('M0 400C300 372 700 380 1000 396S1400 410 1600 396V560H0Z', '#6b9a62')
    s += ell(560, 458, 470, 56, '#5c8a58') + ell(560, 454, 452, 48, sfuma([(0, '#4fa3cf'), (1, '#9cd6ec')])) + P('M200 450q40 -10 80 0M420 436q40 -10 90 0M640 470q40 -10 90 0M820 448q30 -8 60 0', 'none', s='#e8f8ff', w=4, cap='round') + gr(P('M-30 0H30L20 14H-20Z', ROSSO) + P('M0 -2V-60L28 -8Z', '#fff') + P('M-3 -2V-48L-22 -8Z', '#f5e04a'), 460, 446) + gr(P('M-24 0H24L16 10H-16Z', '#3a78b0') + P('M0 -2V-46L22 -8Z', '#fff'), 310, 452)
    s += P('M0 520C400 486 1100 490 1600 520V860H0Z', '#9dc46a') + prato(530, 720, '#9dc46a', 26)
    s += vigna(-10, 590, 560, 60, .9) + vigna(860, 590, 1620, 60, .9) + vigna(-20, 690, 470, 74, 1.15) + vigna(1060, 690, 1620, 74, 1.15) + cipresso(620, 640, .9) + cespuglio(700, 650, .8, '#5c9a48', '#f5d742')
    # strada bianca del cammino
    s += P('M590 660C640 620 720 620 760 650C860 720 1200 740 1620 760V1210H-20V800C240 760 480 740 590 660Z', '#eadbb2') + P('M590 660C480 740 240 760 -20 800M760 650C860 720 1200 740 1620 760', 'none', s='#c9b584', w=5) + ''.join(ell(R.uniform(0, 1600), R.uniform(830, 1190), R.uniform(5, 18), R.uniform(2, 5), R.choice(['#d3c08f', '#f4e9c8', '#c2ab78'])) for _ in range(120)) + erba(0, 770, 300, 820, 26, '#6f9a44', ('#fff', '#e04848')) + erba(1180, 740, 1600, 790, 26, '#6f9a44', ('#f5d742',))
    # fontanella di pietra a sinistra
    s += ombra(190, 1010, 170, 16, .4) + P('M70 1000V640Q190 580 310 640V1000Z', '#cbbda0') + P('M262 620Q290 628 310 640V1000H262Z', scuro('#cbbda0', .18)) + P(''.join(f'M{a} {b}h{c}' for a, b, c in ((76, 700, 90), (190, 730, 110), (76, 770, 70), (170, 790, 80), (90, 850, 60), (210, 860, 90), (76, 660, 50), (230, 680, 60))), 'none', s='#a39372', w=4) + rett(122, 660, 136, 50, '#efe5cc', 5) + scritta('ACQUA', 190, 696, 32, BLU) + cer(190, 776, 20, '#8d8163') + linea([(190, 780), (190, 812)], '#5b6570', 13) + P('M190 814C192 850 188 880 190 930', 'none', s='#9cdcf5', w=12, cap='round') + P('M50 930H330L312 1004H68Z', '#b5a687') + ell(190, 930, 140, 20, '#9a8b6c') + ell(190, 929, 124, 14, '#8fd0ee') + P('M150 928q20 -8 40 0t40 0', 'none', s='#fff', w=4, cap='round')
    s += chi(330, 1086, 1.2, (262, 908, 'presa', 200), None, t={'taglio': 'coda', 'cap': 'castano', 'sg': -.6, 'sc': 1.12, 'copri': 'cappello', 'copri_c': '#f0c92f'}, ab={'maglia': '#e0607a', 'manica': 'corta', 'pant': '#3a5f86'}, oggetto=gr(rett(-13, -44, 26, 56, '#3aa0b8', 7) + rett(-9, -54, 18, 12, '#22657a', 3) + rett(-13, -20, 26, 10, '#fff'), 244, 900))
    # gazebo del ristoro
    s += ombra(880, 1010, 380, 20, .32) + ''.join(linea([(x, 500), (x, 1006)], '#dfe5ec', 12) + linea([(x + 3, 500), (x + 3, 1006)], '#aab5c0', 4) for x in (560, 1216))
    s += chi(790, 985, 1.3, (724, 786, 'presa', 180), (846, 806, 'piatta', 90), t={'taglio': 'lungo', 'cap': 'nero', 'sg': -.5, 'pelle': PELLI[1]}, div='polo', oggetto=bicchiere(714, 804, 1.25))
    s += chi(1040, 985, 1.34, (1004, 806, 'piatta', 90), (1122, 742, 'presa', -10), t={'cap': 'castano', 'barba': 'castano', 'sg': .5, 'copri': 'cappello', 'copri_c': BLU}, div='polo', oggetto=gr(brocca(0, 0, 1, posata=False), 1150, 790, 1, 18, flip=True))
    s += rett(600, 842, 580, 168, '#ffffff') + P(''.join(f'M{600 + k * 58} 842h29v168h-29Z' for k in range(10)), AZZ) + rett(584, 826, 612, 24, '#fff', 5, s='#b9c6d2', sw=2) + rett(770, 874, 240, 74, '#fff', 8, s=BLU, sw=5) + scritta('ACQUA PER TUTTI', 890, 922, 26, BLU, largo=210)
    s += ''.join(bicchiere(880 + k * 30, 828, 1.05) for k in range(3)) + brocca(652, 828, .8) + mela(1000, 828, .9) + mela(1034, 828, .9, '#8fae3a') + gr(''.join(rett(-16 + k * 5, -40 - k * 3, 26, 40, '#fff', 3, s='#b9c6d2', sw=1.4) for k in range(3)), 740, 828)
    s += P('M530 510L640 390H1136L1246 510Z', '#fdfdfb') + ''.join(P(f'M{530 + k * 102.3} 510L{640 + k * 70.9} 390h35.4L{530 + k * 102.3 + 51} 510Z', BLU) for k in range(7)) + ''.join(P(f'M{530 + k * 51.15} 508h51.15v18q-25.6 26 -51.15 0Z', BLU if k % 2 == 0 else '#fdfdfb', s='#c9d3dd', w=1) for k in range(14)) + gr(stemma(96), 888, 448)
    # camminatori che bevono
    s += chi(462, 1160, 1.34, (412, 972, 'presa', 100), (534, 902, 'presa', -20), t={'cap': 'grigio', 'sg': .4, 'anziano': True, 'occhiali': True}, ab={'maglia': '#8fae3a', 'manica': 'corta', 'pant': '#6a5a48'}, dietro='', oggetto=bicchiere(540, 916, 1.1) + linea([(414, 950), (402, 1160)], '#7a4a2c', 9))
    s += chi(1330, 1120, 1.28, (1256, 936, 'presa', 180), (1378, 944, 'piatta', 84), t={'taglio': 'ricci', 'cap': 'nero', 'pelle': PELLI[3], 'sg': -.5}, ab={'maglia': '#f0c92f', 'manica': 'corta', 'pant': '#3a5f86'}, oggetto=bicchiere(1246, 954, 1.2))
    s += chi(1460, 1130, .98, (1404, 956, 'presa', 200), (1494, 988, 'piatta', 80), t={'cap': 'nero', 'pelle': PELLI[3], 'sg': -.5, 'sc': 1.16, 'copri': 'cappello', 'copri_c': ROSSO}, ab={'maglia': '#3aa0b8', 'manica': 'corta', 'pant': '#8a5a3c'})
    s += ombra(1540, 860, 30, 7, .35) + rett(1533, 620, 14, 240, '#8a5f3c', 3) + P('M1440 640H1560L1584 664L1560 688H1440Z', '#a9713f') + scritta('AL LAGO', 1504, 674, 24, '#fff', largo=104) + P('M1580 706H1480L1456 728L1480 750H1580Z', LEGNO) + scritta('PAESE', 1522, 738, 24, '#fff', largo=90)
    s += ell(880, 1120, 54, 14, '#39566b') + P('M828 1118C834 1150 926 1150 932 1118Z', ROSSO) + ell(880, 1118, 52, 11, '#7fc4e8') + cane(780, 1160, 1, c='#e6dcc8', pett=None) + zaino(1060, 1150, 1.1, '#c8445c') + sasso(100, 1160, 1.3) + sasso(180, 1176, .8, '#b8b2a0') + erba(0, 1100, 300, 1190, 22, '#7f9a4c', ('#fff',)) + erba(1160, 1130, 1600, 1195, 20, '#7f9a4c', ('#e0607a',)) + farfalla(420, 700, '#ffffff', 1.3)
    return documento(s)


def scena_ignudi():
    inizia(303)
    s = cielo('#22365f', '#5f7fae', '#a9bdd6', 760) + ''.join(cer(R.uniform(0, 1600), R.uniform(0, 260), R.uniform(1.4, 3.4), '#fff6d0') for _ in range(50)) + cer(1380, 110, 54, '#fbf3cf') + cer(1362, 98, 9, '#e6dab0') + cer(1396, 128, 12, '#e6dab0') + nuvola(200, 130, 1.2, '#8ea5c8', .8) + nuvola(820, 90, 1, '#8ea5c8', .8) + nuvola(1130, 170, .8, '#8ea5c8', .7)
    s += monti(430, 160, '#6f87ab', 200, 5) + monti(470, 110, '#dbe5f0', 150, 14) + ''.join(cipresso(k, 476, .42, '#2c4c4a') for k in range(20, 1600, 131))
    for x, w, p, c, tc in ((-20, 220, 3, '#d9b98e', TEG2), (215, 200, 2, '#cf9f90', TEGOLE), (1010, 200, 2, '#d8c9a8', TEGOLE), (1225, 210, 3, '#d0b48a', TEG2), (1445, 200, 2, '#cb9c8c', TEGOLE)):
        h = p * 78 + 14
        s += casa(x, 700, w, p, c, tc, '#3f5f66', .75, camino=False) + P(f'M{x - 12} {700 - h}L{x + 14} {650 - h}H{x + w - 14}L{x + w + 12} {700 - h}q-14 14 -28 0t-28 0t-28 2t-28 -2t-28 0t-28 2t-28 -2Z', '#f4f8fc')
    s += chiesa(520, 700, 1.35, '#dcc9a6') + linea([(414, 536), (520, 462), (616, 530)], '#f4f8fc', 20) + albero(760, 700, 1, '#5f8f78') + P('M692 500Q700 438 760 432T828 500Q806 482 784 496T738 492T692 500Z', '#f4f8fc') + lampione(905, 712, 1.3, True) + lampione(440, 712, 1.1, True)
    s += rett(0, 700, L, 500, sfuma([(0, '#cfdcea'), (1, '#eef4fa')])) + ''.join(ell(R.uniform(0, 1600), R.uniform(720, 1190), R.uniform(30, 110), R.uniform(4, 12), R.choice(['#dbe6f1', '#ffffff', '#bccde0']), o=.8) for _ in range(70)) + ''.join(gr(ell(-7, 0, 6, 10, '#a9bed6') + ell(7, -20, 6, 10, '#a9bed6'), x, y, 1, a) for x, y, a in ((90, 1040, 30), (140, 1010, 30), (200, 985, 40), (1180, 1060, -40), (1140, 1020, -40), (1100, 990, -30), (560, 1150, 60), (620, 1130, 60)))
    s += neve(150, 0, 700) + neve(50, 700, 1190)
    # banco coperto con cappotti e coperte
    s += ombra(1210, 1030, 400, 20, .35) + ''.join(linea([(x, 470), (x, 1020)], '#8a5f3c', 14) for x in (860, 1560)) + rett(872, 500, 676, 400, '#4a6a92', o=.55)
    s += linea([(872, 530), (1548, 530)], '#c3ccd6', 9) + ''.join(cappotto(930 + k * 84, 536, 1.06, c) for k, c in enumerate(('#c8445c', '#d9a82e', '#3a78b0', '#4e8f57', '#7a5ba8', '#a5623c', '#2f8f9c', '#e8e2d0')))
    s += chi(1100, 1000, 1.3, (1024, 800, 'presa', 180), (1146, 822, 'piatta', 90), t={'taglio': 'ricci', 'cap': 'rosso', 'sg': -.5, 'copri': 'cuffia', 'copri_c': BLU}, div='divisa', oggetto=gr(P('M-18 0V-30Q-18 -44 0 -44Q18 -44 18 -30V0Z', '#c8445c') + rett(-20, -10, 40, 12, '#f5b8c4', 5) + cer(0, -46, 8, '#fff'), 1004, 818, 1.1))
    s += chi(1380, 1000, 1.32, (1330, 820, 'presa', 60), (1436, 816, 'presa', 120), t={'cap': 'nero', 'barba': 'nero', 'pelle': PELLI[2], 'sg': -.3, 'copri': 'cuffia', 'copri_c': '#c8445c'}, div='divisa', oggetto=rett(1318, 800, 132, 56, '#4e8f57', 12) + P('M1330 816h104M1330 832h104', 'none', s='#a9d0ae', w=5, tratto='12 8'))
    s += rett(850, 880, 720, 140, LEGNO) + ''.join(rett(862 + k * 118, 896, 106, 112, chiaro(LEGNO, .14), 4) for k in range(6)) + rett(836, 862, 748, 24, '#c98f58', 5) + rett(990, 904, 430, 84, '#fff', 8, s=BLU, sw=6) + scritta('CAPPOTTI IN DONO', 1205, 958, 34, BLU, largo=390)
    s += coperte(1168, 862, ('#3a78b0', '#d9a82e', '#c8445c'), 120, 26) + coperte(1464, 862, ('#7a5ba8', '#e8e2d0', '#4e8f57', '#d9a82e'), 104, 24) + gr(''.join(rett(-26 + k * 4, -12 - k * 12, 56, 11, c, 5) for k, c in enumerate(('#c8445c', '#f0c92f', '#3a78b0'))), 1300, 862) + gr(P('M-18 0V-30Q-18 -44 0 -44Q18 -44 18 -30V0Z', '#2f8f9c') + rett(-20, -10, 40, 12, '#9ad3da', 5) + cer(0, -46, 8, '#fff'), 900, 862) + gr(P('M-18 0V-30Q-18 -44 0 -44Q18 -44 18 -30V0Z', '#d9a82e') + rett(-20, -10, 40, 12, '#f5e3a2', 5) + cer(0, -46, 8, '#c8445c'), 950, 862)
    s += P('M820 480L900 372H1520L1600 480Z', '#c8444c') + ''.join(P(f'M{820 + k * 111.4} 480L{900 + k * 88.6} 372h44L{820 + k * 111.4 + 55} 480Z', '#f6efe0') for k in range(7)) + P('M896 378Q960 350 1040 366T1210 358T1380 364T1526 378L1506 388Q1400 378 1300 388T1100 386T914 390Z', '#f4f8fc') + ''.join(P(f'M{820 + k * 55.7} 478h55.7v16q-27.8 26 -55.7 0Z', '#c8444c' if k % 2 == 0 else '#f6efe0') for k in range(14)) + ''.join(cer(848 + k * 104, 524 + (k % 2) * 6, 9, '#ffe08a') + cer(848 + k * 104, 524 + (k % 2) * 6, 20, '#ffe08a', o=.25) for k in range(8))
    # una volontaria aiuta un signore a infilare il cappotto; un bimbo con la sciarpa nuova
    s += chi(620, 1136, 1.38, (566, 946, 'piatta', 92), (680, 946, 'piatta', 88), t={'cap': 'bianco', 'anziano': True, 'sg': -.4, 'copri': 'cuffia', 'copri_c': '#4e8f57'}, ab={'maglia': '#2f5d86', 'pant': '#4a4a55'}, mezzo=P('M-26 -140H26L32 -84H-32Z', '#2f5d86') + P('M4 -140H26L32 -84H6Z', scuro('#2f5d86', .2)) + ''.join(cer(7, k, 3.4, '#f0c96a') for k in (-196, -168, -140, -112)) + P('M-24 -234Q0 -218 24 -234L22 -216Q0 -204 -22 -216Z', '#d9a82e') + rett(8, -222, 14, 46, '#d9a82e', 4) + P('M10 -184h10M10 -192h10', 'none', s='#fff3b0', w=3))
    s += chi(462, 1124, 1.3, (418, 952, 'piatta', 92), (572, 846, 'piatta', -12), t={'taglio': 'coda', 'cap': 'bruno', 'sg': .5, 'copri': 'cuffia', 'copri_c': BLU}, div='divisa')
    s += chi(806, 1160, 1.02, (760, 1014, 'piatta', 94), (852, 1014, 'piatta', 86), t={'taglio': 'caschetto', 'cap': 'nero', 'sg': .3, 'sc': 1.16, 'copri': 'cuffia', 'copri_c': '#e0607a', 'pelle': PELLI[1]}, ab={'maglia': '#f0c92f', 'pant': '#3a5f86'}, mezzo=P('M-26 -236Q0 -216 26 -236L24 -214Q0 -200 -24 -214Z', '#c8445c') + rett(-20, -222, 15, 62, '#c8445c', 4) + P('M-20 -178h15M-20 -188h15M-20 -168h15', 'none', s='#fff', w=3.4))
    # pupazzo di neve, scatole della raccolta, slitta
    s += ombra(150, 1000, 90, 12, .25) + cer(150, 940, 66, '#ffffff') + cer(168, 950, 54, '#dbe6f1', o=.6) + cer(150, 846, 46, '#ffffff') + cer(164, 852, 36, '#dbe6f1', o=.5) + cer(136, 838, 5, '#22262e') + cer(166, 838, 5, '#22262e') + P('M150 848L192 858L150 862Z', '#e8892c') + P('M134 870q16 10 32 0', 'none', s='#22262e', w=4, cap='round') + rett(104, 880, 92, 18, '#4e8f57', 8) + rett(172, 890, 18, 50, '#4e8f57', 5) + ''.join(cer(150, k, 5, '#22262e') for k in (916, 942, 968)) + P('M104 812H196L186 802V752H114V802Z', '#39566b') + rett(114, 790, 72, 12, '#c8445c') + linea([(90, 930), (36, 880)], '#6a4a30', 7) + linea([(210, 930), (262, 896)], '#6a4a30', 7)
    s += scatola(40, 1170, 150, 100, testo='BIMBI', dentro=coperte(58, 1076, ('#f0c92f', '#e0607a'), 104, 20)) + scatola(220, 1180, 140, 92, '#b98a58', 'ADULTI', dentro=coperte(238, 1094, ('#3a78b0', '#4e8f57'), 104, 20))
    s += gr(P('M-120 0H60Q86 0 84 -26M-120 -8H56', 'none', s='#7a4a2c', w=8, cap='round') + rett(-118, -46, 166, 12, '#c8444c', 4) + P('M-100 -36V-6M30 -36V-6', 'none', s='#7a4a2c', w=8) + coperte(-100, -46, ('#d9a82e', '#2f8f9c'), 110, 24), 1390, 1150) + gatto(1110, 1150, 1.2, '#e6a95a') + neve(30, 0, 340)
    return documento(s)


def scena_pellegrini():
    inizia(304)
    s = cielo('#f2a65a', '#f9d79a', '#fdeec8', 760) + cer(300, 400, 150, '#ffe79a', o=.5) + cer(300, 400, 86, '#fff3c0') + nuvola(120, 120, 1.2, '#f9c9a8') + nuvola(470, 200, 1, '#fbd9bc') + nuvola(620, 80, .9, '#f6bba0') + nuvola(70, 270, .6, '#fbd9bc') + nuvola(730, 270, .7, '#f9c9a8') + uccelli([(260, 200, 1.2), (310, 176, .9), (390, 110, 1), (700, 190, .9), (60, 210, .8)], '#6a4a5c')
    s += monti(470, 170, '#c39aa6', 210, 5) + monti(530, 130, '#9a9a86', 170, 14) + cupola(560, 520, .6, tc='#8a7f98') + ''.join(casetta(x, 524, .4, 190, p, c, tc=TEG2) for x, p, c in ((400, 2, '#e9bf8e'), (620, 3, '#e5a98e'), (700, 2, '#eed3a6'))) + ''.join(cipresso(k, 540, .5, '#3f5a4a') for k in (20, 90, 180, 350, 500))
    s += P('M0 540C300 510 600 520 900 540V800H0Z', '#a7b061') + prato(550, 740, '#a7b061', 20) + P('M240 540C260 600 150 680 -20 740V900C260 840 420 660 300 538Z', '#ecd3a0') + P('M240 540C260 600 150 680 -20 740M300 538C420 660 260 840 -20 900', 'none', s='#c9a86a', w=4) + albero(470, 700, 1.05, '#8a9a4a') + cespuglio(620, 690, .9, '#7f9a4c', '#ffffff') + staccionata(330, 800, 760, 50, '#9a6a42') + vigna(20, 640, 200, 50, .7)
    s += selciato(800, '#dcc8a4', ('#d3bc94', '#e6d6b6', '#cbb389', '#dfcda8'))
    # casa di pietra con la porta aperta e la stanza pronta
    s += rett(820, 60, 800, 830, sfuma([(0, '#ecd6ac'), (1, '#dcbd8c')])) + ''.join(rett(R.uniform(826, 1560), R.uniform(190, 850), R.uniform(30, 60), R.uniform(14, 24), R.choice(['#d3b07c', '#e9d2a6', '#c9a470', '#f0deb8']), 5, o=.85) for _ in range(150)) + tetto(810, 120, 810, 130, TEGOLE, 16) + rett(820, 850, 800, 40, '#b9996a')
    s += rett(1040, 0, 62, 70, '#d9b080') + rett(1084, 0, 18, 70, '#b98e60') + P('M1030 70H1112L1106 84H1036Z', '#7f3b30') + poli([(1270, 92), (1282, 26), (1368, 26), (1380, 92)], '#f6efe0') + poli([(1282, 84), (1291, 34), (1359, 34), (1368, 84)], '#8fc6e4') + P('M1325 34V84M1300 76l12 -32', 'none', s='#fff', w=5) + gatto(1180, 62, .9, '#39414d') + rett(1480, 30, 70, 44, '#3a5f86', 2) + P('M1503 30V74M1527 30V74M1480 52H1550', 'none', s='#9fc6e0', w=2)
    s += rett(1060, 420, 250, 470, '#8a5f3c', 4) + rett(1076, 436, 218, 454, sfuma([(0, '#ffe7a8'), (1, '#f7cf7c')])) + linea([(1185, 436), (1185, 480)], '#5d4630', 4) + P('M1160 500L1170 478H1200L1210 500Z', ROSSO) + cer(1185, 506, 9, '#fff6c8') + rett(1096, 560, 60, 70, '#8a5f3c', 2) + rett(1102, 566, 48, 58, '#a6d4ea') + P('M1102 610q24 -24 48 0v14h-48Z', VERDE) + tavolo(1086, 800, 110, 90, '#a9713f') + scodella(1140, 708, .8, '#3a78b0') + P('M1060 420L960 450V900L1060 890Z', '#2f6f7a') + P('M1046 448L974 470V650L1046 642ZM1046 668L974 676V860L1046 850Z', '#26596a') + cer(980, 680, 7, '#f0c96a')
    s += rett(1040, 340, 290, 62, '#f6efe0', 8, s='#8a5f3c', sw=6) + scritta('BENVENUTI', 1185, 384, 40, BLU, largo=250) + P('M1046 890H1326V910H1030Z', '#c7ab7c') + rett(1020, 908, 330, 22, '#b3976a', 3)
    f = rett(1380, 380, 190, 190, '#fbe3a6') + quadro(1404, 394, 62, 44, P('M1410 430q24 -34 50 0Z', VERDE) + cer(1450, 408, 5, '#e0a82e'), '#a4703f') + rett(1384, 500, 170, 70, '#3a78b0', 8) + rett(1384, 488, 60, 34, '#fff', 8) + P('M1446 500H1554V526H1440Z', '#f0c92f') + cer(1530, 440, 18, '#fff3c0')
    s += finestrone(1390, 380, 170, 180, f) + rett(1356, 588, 220, 26, '#a85a34', 4) + ''.join(cer(1368 + k * 20, 584 - (k % 3) * 9, 13, '#5c9a48') + cer(1368 + k * 20, 574 - (k % 3) * 9, 8, ('#e04848', '#ffffff', '#f2a9c0')[k % 3]) for k in range(11))
    s += finestra(890, 250, 74, 92, '#4c7a55', True) + finestra(1160, 200, 66, 84, '#4c7a55', True) + finestra(1440, 210, 70, 88, '#4c7a55') + P('M846 880C830 760 870 700 850 600S880 480 860 420S900 380 890 356', 'none', s='#6a5a3c', w=9, cap='round') + ''.join(ell(850 + R.uniform(-34, 40), R.uniform(390, 870), 15, 11, R.choice(['#5c8a3f', '#6f9f4a', '#4c7a38'])) for _ in range(60)) + ''.join(cer(850 + R.uniform(-30, 36), R.uniform(400, 850), 7, '#c86a9c') for _ in range(16))
    s += linea([(1346, 430), (1346, 396)], '#39414d', 5) + gr(P('M-16 0H16L12 40H-12Z', '#ffe9a6', s='#39414d', w=4) + P('M-20 0L0 -18L20 0Z', '#39414d') + cer(0, 20, 50, '#ffe59a', o=.28), 1346, 440, .8)
    # famiglia che accoglie
    s += chi(1180, 1060, 1.36, (1090, 830, 'aperta', 180), (1230, 878, 'piatta', 88), t={'taglio': 'lungo', 'cap': 'castano', 'sg': -.5}, ab={'maglia': '#c8445c', 'gonna': '#39566b', 'grem': '#f6efe0'})
    s += chi(1330, 1080, 1.0, (1292, 918, 'presa', 20), (1370, 918, 'presa', 160), t={'cap': 'bruno', 'sg': -.5, 'sc': 1.16}, ab={'maglia': '#3aa0b8', 'pant': '#5a4a3c'}, oggetto=coperte(1276, 934, ('#ffffff', '#f5e9a8', '#cfe4f2'), 108, 22))
    s += chi(1480, 1100, 1.34, (1436, 906, 'presa', 60), (1524, 906, 'presa', 120), t={'cap': 'bianco', 'taglio': 'caschetto', 'anziano': True, 'occhiali': True, 'sg': -.4}, ab={'maglia': '#7a5ba8', 'gonna': '#4a4a55'}, oggetto=gr(rett(-64, 0, 128, 12, '#8a5f3c', 5) + brocca(-22, 0, .8) + bicchiere(22, 0, .9) + bicchiere(46, 0, .9), 1480, 900))
    # pellegrini con zaino e bastone
    s += chi(890, 1120, 1.38, (812, 926, 'presa', -80), (972, 880, 'aperta', -12), t={'cap': 'rosso', 'barba': 'rosso', 'sg': .5, 'copri': 'cappello', 'copri_c': '#4e8f57'}, ab={'maglia': '#4a8f8a', 'pant': '#8a6a4a', 'scarpe': '#6a4a30'}, dietro=gr(rett(-44, -236, 88, 100, '#d9832b', 18) + rett(-48, -256, 96, 24, '#3a6f9c', 12), 0, 0), mezzo=P('M-22 -232L-18 -160M22 -232L18 -160', 'none', s='#8f5014', w=8) + gr(P('M0 14C-20 8 -20 -12 0 -16C20 -12 20 8 0 14Z', '#fff6e0', s='#b9996a', w=1.6) + P('M0 12V-14M0 12L-10 -10M0 12L10 -10', 'none', s='#b9996a', w=1.6), -2, -190, .7), oggetto=linea([(810, 846), (800, 1130)], '#7a4a2c', 10) + cer(810, 842, 9, '#8a5a34'))
    s += chi(700, 1140, 1.32, (640, 956, 'presa', 100), (744, 940, 'piatta', 60), t={'taglio': 'coda', 'cap': 'nero', 'sg': .5, 'pelle': PELLI[2]}, ab={'maglia': '#e0a82e', 'pant': '#3a5f86', 'scarpe': '#6a4a30'}, dietro=gr(rett(-42, -230, 84, 94, '#4e7ab0', 18) + rett(-46, -250, 92, 24, '#c8445c', 12), 0, 0), mezzo=P('M-22 -232L-18 -160M22 -232L18 -160', 'none', s='#24466e', w=8), oggetto=linea([(644, 880), (628, 1150)], '#7a4a2c', 9))
    # cartello del cammino, cane con ciotola, vasi
    s += ombra(190, 1060, 44, 8, .4) + rett(182, 720, 16, 340, '#8a5f3c', 3) + P('M60 740H290L322 772L290 804H60Z', LEGNO) + scritta('IL CAMMINO', 180, 784, 32, '#fff', largo=200) + gr(poli([(-30, 0), (10, 0), (10, -16), (42, 10), (10, 36), (10, 20), (-30, 20)], GIALLO), 180, 840) + rett(140, 824, 84, 50, BLU, 5) + gr(poli([(-26, -7), (6, -7), (6, -17), (30, 0), (6, 17), (6, 7), (-26, 7)], GIALLO), 181, 849)
    s += cane(470, 1130, 1.2, c='#8a5a34', pett=None) + ell(330, 1140, 46, 12, '#7f3a2a') + P('M286 1138C292 1166 368 1166 374 1138Z', '#c8664a') + ell(330, 1138, 44, 9, '#7fc4e8') + pianta(1560, 1130, 1.3, '#b9654a') + gr(P('M-30 0V-40H30V0Z', '#c9a06a') + P('M-30 -28H30M-30 -14H30', 'none', s='#8a5f3c', w=4) + P('M-24 -40q24 -34 48 0', 'none', s='#8a5f3c', w=5) + mela(-12, -38, .8) + mela(12, -38, .8, '#8fae3a'), 1290, 1160, 1.1) + sasso(90, 1150, 1.2, '#b9a888') + erba(0, 900, 150, 1000, 20, '#8a9a4a', ('#e04848', '#fff')) + gatto(1040, 1130, 1, '#d9d2c3')
    return documento(s)


def scena_infermi():
    inizia(305)
    s = stanza('#e4f4f6', '#c8e6ea', '#f0d78f', mattonelle(780, '#e9f1f3', '#c5dbe0'), 780)
    f = cielo('#8fd0f0', '#e3f5fb') + nuvola(150, 170, .8) + nuvola(330, 220, .6) + monti(400, 110, '#8fb58a', 90, 2, 600) + casetta(120, 470, .7, 150, 2, '#eccb9a', tc=TEGOLE) + albero(330, 480, .8) + uccelli([(250, 190, .9)])
    s += finestrone(80, 110, 340, 320, f, '#3a9fb0') + radiatore(150, 766, 190, 130)
    s += gr(rett(-30, -60, 60, 60, '#f6efe0', 6) + ''.join(linea([(a, -58), (a * 1.6, -100)], VERDE, 4) + cer(a * 1.6, -104, 12, c) + cer(a * 1.6, -104, 4, '#fff') for a, c in ((-18, '#e0607a'), (0, '#f0c92f'), (18, ROSSO))), 130, 448, .8) + gatto(300, 446, .8, '#8a8f99')
    # disegni appesi, orologio, lavagnetta, porta con l'infermiera
    s += ''.join(gr(rett(-54, -42, 108, 84, '#ffffff', 2, s='#c3d0dc', sw=2) + d + rett(-12, -50, 24, 14, c, 1, o=.85), x, y, 1, a) for x, y, a, c, d in (
        (540, 150, -5, '#f5d742', sole(-20, -10, 12) + P('M-46 34Q0 0 46 34Z', VERDE)), (690, 130, 3, AZZ, cuore(0, 4, 1.1, '#e0607a')), (850, 150, -3, '#e97078', poli([(-30, 0), (0, -28), (30, 0)], ROSSO) + rett(-24, 0, 48, 32, '#f0c92f') + rett(-7, 10, 14, 22, '#7a4a2c')),
        (560, 280, 4, VERDE, P('M-42 30Q-42 -30 0 -30T42 30', 'none', s=ROSSO, w=7) + P('M-33 30Q-33 -20 0 -20T33 30', 'none', s='#f0c92f', w=7) + P('M-24 30Q-24 -10 0 -10T24 30', 'none', s=AZZ, w=7)), (960, 280, -4, '#f5d742', P('M-38 12q36 -40 64 0q-28 30 -64 0Z', AZZ) + poli([(20, 12), (44, -8), (44, 30)], AZZ) + cer(-20, 6, 4, '#22262e'))))
    s += orologio(1060, 130, 48, 4, 30) + rett(1160, 180, 280, 600, '#8fb5bd', 4) + rett(1174, 194, 252, 586, '#dff0f4') + rett(1174, 194, 252, 200, '#bfe0ea') + rett(1210, 226, 180, 110, '#ffffff', 4) + P('M1300 246v70M1265 281h70', 'none', s='#14864f', w=18) + rett(1200, 420, 200, 12, '#8fb5bd', 4)
    s += chi(1300, 776, 1.18, (1236, 516, 'aperta', -100), (1340, 602, 'presa', 150), t={'taglio': 'coda', 'cap': 'castano', 'sg': -.3}, ab={'maglia': '#ffffff', 'pant': '#ffffff', 'colletto': '#14864f', 'scarpe': '#dfe5ec'}, oggetto=rett(1296, 576, 56, 70, '#3a78b0', 4) + rett(1302, 586, 44, 54, '#fff'))
    s += gr(rett(-50, -40, 100, 80, '#ffffff', 8, s='#3a9fb0', sw=5) + P('M0 -24v48M-24 0h48', 'none', s='#3a9fb0', w=9, cap='round'), 1520, 190) + gr(P('M-20 -2V-60Q0 -72 20 -60V-2Z', '#dff3fc', s='#9fc4d8', w=3) + rett(-24, -4, 48, 76, '#ffffff', 6, s='#b9c6d2', sw=2) + rett(-8, 14, 16, 12, AZZ, 2), 1520, 520, 1.2) + pianta(1520, 800, 1.3, '#e0607a')
    s += rett(1210, 60, 180, 76, '#ffffff', 10, s='#e0a82e', sw=6) + scritta('STANZA 5', 1300, 110, 28, BLU, largo=150) + gr(linea([(0, 0), (0, 60)], '#697581', 5) + P('M-46 92Q-40 56 0 56T46 92Z', '#f0c92f') + cer(0, 94, 12, '#fff6c8'), 1520, 0)
    s += quadro(470, 620, 76, 92, cuore(508, 666, .7, '#3a9fb0')) + gr(rett(-50, -50, 100, 50, '#c98f58', 5) + P('M-50 -30H50', 'none', s='#8a5f3c', w=4) + mazzo(0, -44, .9), 78, 796)
    # letto visto dai piedi, nonno seduto con i cuscini
    s += ombra(770, 1120, 330, 24, .4) + rett(560, 560, 420, 330, '#c98f58', 26) + rett(578, 578, 384, 300, '#dba970', 18) + cuore(770, 620, .9, '#f6efe0') + rett(600, 660, 340, 160, '#ffffff', 40) + rett(616, 672, 308, 130, '#eaf3f8', 34) + P('M640 700q20 -14 40 0M860 700q20 -14 40 0', 'none', s='#c3d6e2', w=4, cap='round')
    s += chi(770, 1010, 1.4, (682, 826, 'aperta', 200), (846, 838, 'piatta', 10), 'seduto', {'cap': 'bianco', 'taglio': 'pelato', 'occhiali': True, 'anziano': True, 'sg': -.4}, {'maglia': '#5f9fc8', 'pant': '#5f9fc8'}, ombrina=False)
    s += P('M590 890Q770 860 950 890L1000 1080H540Z', '#c8445c') + ''.join(P(f'M{590 + k * 60} {884 - 12 * math.sin(k * .52)}L{540 + k * 76.7} 1080h38L{620 + k * 60} {880 - 12 * math.sin((k + .5) * .52)}Z', c) for k, c in enumerate(('#f5e3a2', '#3a9fb0', '#f5e3a2', '#3a9fb0', '#f5e3a2', '#3a9fb0'))) + P('M560 1010Q770 984 984 1010M574 950Q770 926 966 950', 'none', s='#ffffff', w=7, o=.8) + P('M584 900Q770 868 956 900L950 868Q770 838 590 868Z', '#ffffff') + rett(520, 1066, 500, 56, '#c98f58', 12) + rett(520, 1066, 500, 14, '#e3b680', 8) + rett(530, 1120, 24, 30, '#8a5f3c', 3) + rett(986, 1120, 24, 30, '#8a5f3c', 3)
    # nipote con il disegno, mamma e volontario
    s += chi(420, 1120, 1.1, (376, 956, 'presa', 30), (474, 950, 'presa', 150), t={'taglio': 'ricci', 'cap': 'rosso', 'sg': .6, 'sc': 1.14}, ab={'maglia': '#4e8f57', 'pant': '#3a5f86'}, oggetto=gr(rett(-62, -50, 124, 96, '#ffffff', 2, s='#9fb0c0', sw=2) + cer(-24, -14, 13, '#f2c6a0') + cer(18, -6, 11, '#f2c6a0') + rett(-36, 0, 24, 34, '#5f9fc8', 8) + rett(8, 6, 20, 28, '#4e8f57', 8) + cuore(-2, -32, .42) + P('M-56 38H56', 'none', s=VERDE, w=6), 425, 940, 1, -4))
    s += chi(250, 1140, 1.34, (200, 952, 'presa', 80), (322, 900, 'piatta', 40), t={'taglio': 'lungo', 'cap': 'rosso', 'sg': .5}, ab={'maglia': '#f0c92f', 'gonna': '#39566b'}, dietro=gr(sportina(0, 0, 1.16, '#cfe4f2'), -36, -60))
    s += chi(1120, 1130, 1.36, (1050, 926, 'presa', -110), (1180, 940, 'piatta', 80), t={'cap': 'nero', 'pelle': PELLI[2], 'sg': -.5}, div='divisa', oggetto=mazzo(1046, 930, 1.35))
    # comodino, poltroncina, orsetto, palloncino
    s += ombra(1380, 1090, 90, 12, .35) + rett(1290, 930, 180, 160, '#c98f58', 6) + rett(1302, 944, 156, 60, '#dba970', 4) + rett(1302, 1014, 156, 64, '#dba970', 4) + cer(1380, 974, 7, GIALLO) + cer(1380, 1046, 7, GIALLO) + brocca(1330, 928, .8) + bicchiere(1386, 928, 1) + gr(rett(-26, -12, 54, 12, '#3a78b0', 2) + rett(-22, -24, 50, 12, '#c8445c', 2) + rett(-26, -36, 46, 12, '#f0c92f', 2), 1436, 928)
    s += gr(ombra(0, 2, 56, 8, .3) + ell(-26, -8, 20, 15, '#a9713f') + ell(26, -8, 20, 15, '#a9713f') + ell(0, -44, 36, 40, '#b9834c') + ell(0, -40, 22, 26, '#e3c08e') + cer(-24, -116, 13, '#a9713f') + cer(24, -116, 13, '#a9713f') + cer(0, -96, 32, '#b9834c') + ell(0, -86, 15, 11, '#e3c08e') + cer(-11, -102, 4, '#22262e') + cer(11, -102, 4, '#22262e') + ell(0, -91, 5, 3.6, '#22262e') + ell(-36, -52, 12, 20, '#a9713f') + ell(36, -52, 12, 20, '#a9713f') + P('M-18 -66L18 -56V-68L-18 -56Z', ROSSO), 1510, 1160, 1.15) + sedia(60, 1010, 1.4, '#3a9fb0') + P('M640 1168h90M820 1180h60', 'none', s='#a9c3ca', w=5, cap='round')
    return documento(s)


def scena_carcerati():
    inizia(306)
    s = stanza('#fdf0dc', '#f8dfbb', '#e9b28a', mattonelle(780, '#f2ead9', '#dcc6a0'), 780)
    # grande murale dipinto: colline, mongolfiera, albero con le mani
    i = f'c{len(kit._defs)}'
    kit._defs.append(f'<clipPath id="{i}"><rect x="330" y="60" width="860" height="500" rx="26"/></clipPath>')
    mu = rett(330, 60, 860, 500, sfuma([(0, '#7fcbea'), (1, '#dff3f6')])) + sole(1080, 150, 52) + nuvola(440, 150, .9) + nuvola(820, 130, .8) + P('M330 420C480 330 640 360 760 410S1040 340 1190 400V560H330Z', '#8fc06a') + P('M330 480C520 420 700 470 860 470S1100 440 1190 470V560H330Z', '#5f9f5a') + mongolfiera(940, 220, 1.2, '#c8445c', '#f5e04a') + ''.join(P(f'M{400 - k * 3} 470A{300 - k * 22} {300 - k * 22} 0 0 1 {400 + 600 - k * 41} 470', 'none', s=c, w=0) for k, c in enumerate(()))
    mu += ''.join(linea([(674, 400), ((674 + x) / 2 + (x - 674) * .1, 340), (x, y)], '#8a5f3c', 11) for x, y in ((620, 300), (720, 300), (580, 250), (770, 300), (660, 210), (740, 240), (610, 190), (720, 180))) + P('M640 540C650 440 640 400 620 330L660 330C670 380 690 380 700 330H730C720 420 720 460 740 540Z', '#8a5f3c') + ''.join(gr(mano(0, 0, a, 'aperta', c, 2.2), x, y) for x, y, a, c in ((620, 300, -130, '#4e8f57'), (670, 270, -100, '#f0c92f'), (720, 300, -50, '#c8445c'), (580, 250, -150, '#3aa0b8'), (660, 210, -90, '#e0607a'), (740, 240, -60, '#4e8f57'), (770, 300, -20, '#3a78b0'), (610, 190, -120, '#f0a03a'), (720, 180, -70, '#3aa0b8')))
    mu += ''.join(linea([(x, 540), (x, 540 - h)], '#3f7a3c', 5) + ''.join(cer(x + math.cos(a) * 15, 540 - h + math.sin(a) * 15, 11, c) for a in (0, 1.26, 2.51, 3.77, 5.03)) + cer(x, 540 - h, 9, '#fff3b0') for x, h, c in ((390, 70, '#c8445c'), (450, 100, '#f5d742'), (520, 64, '#ffffff'), (850, 80, '#e0607a'), (920, 56, '#f5d742'), (990, 92, '#ffffff'), (1060, 66, '#c8445c'), (1130, 96, '#f0a03a'))) + gr(P('M0 0C-20 -20 -46 -10 -50 4C-34 0 -20 8 -8 12C4 22 30 18 40 4L54 0L40 -8C30 -18 12 -14 0 0Z', '#ffffff') + P('M-4 2C-10 -24 6 -40 24 -42C22 -24 18 -10 10 0Z', '#eef4f8') + cer(40, -2, 2.4, '#22262e'), 470, 260, 1.3)
    s += rett(322, 52, 876, 516, '#fbf8ef', 30) + f'<g clip-path="url(#{i})">{mu}</g>'
    f = cielo('#9fd3f0', '#e3f3fa') + nuvola(110, 190, .7) + monti(360, 90, '#8fb58a', 90, 2, 500) + cipresso(200, 400, .7)
    s += finestrone(60, 120, 200, 240, f, '#4e8f57')
    s += quadro(50, 440, 220, 120, rett(60, 450, 200, 100, '#fff') + scritta('SALA COLLOQUI', 160, 486, 24, BLU, largo=180) + cuore(104, 522, .5) + cuore(160, 522, .5, '#f0a03a') + cuore(216, 522, .5, VERDE))
    s += orologio(1290, 130, 50, 3, 0) + libreria(1390, 790, 190, 640, 7) + rett(1230, 230, 120, 150, '#a4703f', 4) + rett(1240, 240, 100, 130, '#f6e6c8') + ''.join(gr(rett(-18, -14, 36, 28, c, 1), x, y, 1, a) for x, y, a, c in ((1266, 272, -6, '#f5d742'), (1314, 276, 5, '#8fd0ee'), (1268, 318, 4, '#e97078'), (1312, 326, -4, '#a9d68f'))) + pianta(1290, 786, 1.5, '#3a78b0')
    s += radiatore(330, 766, 170, 130) + gr(rett(-90, -90, 180, 90, LEGNO, 5) + rett(-82, -82, 78, 34, '#7a4a2c', 3) + rett(4, -82, 78, 34, '#7a4a2c', 3) + rett(-82, -42, 78, 34, '#7a4a2c', 3) + rett(4, -42, 78, 34, '#7a4a2c', 3) + pallone(-56, -64, 15) + rett(-34, -74, 22, 24, ROSSO, 3) + rett(14, -72, 30, 22, '#f0c92f', 3) + cer(62, -60, 11, VERDE) + rett(-76, -30, 30, 20, '#3a78b0', 3) + cer(-24, -20, 11, '#f0a03a') + rett(12, -32, 60, 9, '#e97078', 2) + rett(12, -20, 60, 9, '#8fd0ee', 2) + gatto(-40, -90, .8, '#e0a05a') + tamburo(44, -90, .7), 660, 790) + quadro(40, 620, 110, 84, sole(95, 662, 16)) + quadro(180, 610, 110, 84, cuore(235, 652, .8, '#e0607a'))
    # secondo tavolo sullo sfondo: madre anziana e figlio
    s += chi(930, 850, 1.06, (900, 722, 'piatta', 40), (980, 724, 'piatta', 10), 'seduto', {'taglio': 'caschetto', 'cap': 'grigio', 'anziano': True, 'sg': .5}, {'maglia': '#4e8f57'}) + chi(1130, 850, 1.1, (1076, 724, 'piatta', 170), (1172, 722, 'piatta', 130), 'seduto', {'cap': 'bruno', 'barba': 'bruno', 'sg': -.5}, {'maglia': '#3a78b0'}) + tavolo(870, 870, 310, 130, '#c98f58', 14) + bicchiere(916, 736, .9) + bicchiere(1132, 736, .9) + gr(rett(-30, -10, 60, 10, '#f5d742', 2) + rett(-26, -20, 54, 10, '#c8445c', 2), 1096, 738)
    # papà, mamma e due figli attorno al tavolo
    s += chi(330, 1060, 1.38, (270, 902, 'piatta', 60), (430, 894, 'aperta', -10), 'seduto', {'cap': 'nero', 'sg': .5, 'pelle': PELLI[1]}, {'maglia': '#2f8f9c', 'pant': '#4a4a55'})
    s += chi(520, 1040, 1.0, (470, 902, 'presa', 170), (560, 918, 'piatta', 120), 'seduto', {'taglio': 'coda', 'cap': 'nero', 'sg': -.5, 'pelle': PELLI[1], 'sc': 1.16}, {'maglia': '#f0c92f'})
    s += chi(710, 1060, 1.36, (640, 900, 'piatta', 160), (780, 912, 'piatta', 100), 'seduto', {'taglio': 'lungo', 'cap': 'bruno', 'sg': -.5}, {'maglia': '#c8445c', 'pant': '#39566b'})
    s += ombra(520, 1160, 400, 20, .4) + P('M240 940H810L860 1010H190Z', '#dba970') + P('M190 1010H860V1032H190Z', '#a9713f') + rett(220, 1032, 24, 130, '#8a5f3c', 3) + rett(806, 1032, 24, 130, '#8a5f3c', 3) + P('M300 962H420M560 996H700M240 992h90', 'none', s='#c08f54', w=4, cap='round')
    s += gr(poli([(-90, 26), (-66, -24), (76, -24), (96, 26)], '#ffffff', s='#b9c6d2', w=2) + cer(-26, -4, 9, '#e6b088') + cer(2, -2, 8, '#e6b088') + cer(28, -4, 9, '#e6b088') + poli([(-36, 18), (-32, 4), (-18, 4), (-16, 18)], '#2f8f9c') + poli([(-6, 18), (-3, 6), (8, 6), (10, 18)], '#f0c92f') + poli([(20, 18), (22, 4), (36, 4), (38, 18)], '#c8445c') + cuore(62, 0, .5), 500, 974) + ''.join(gr(rett(-22, -4, 40, 8, c, 2) + poli([(18, -4), (28, 0), (18, 4)], '#f2d9b0'), x, y, 1, a) for x, y, a, c in ((640, 970, 20, ROSSO), (680, 990, -14, '#3a78b0'), (632, 996, 4, VERDE), (374, 990, 30, '#f0c92f'))) + bicchiere(290, 988, 1.1) + bicchiere(760, 984, 1.1) + gr(rett(-26, -10, 52, 10, '#fff', 5) + cer(-12, -14, 9, '#d99a52') + cer(6, -14, 9, '#c98443') + cer(0, -22, 9, '#e3b06a'), 560, 956)
    # angolo dei giochi e volontaria con un bimbo
    s += ell(1260, 1080, 330, 96, '#3a9fb0') + ell(1260, 1078, 300, 82, '#f5e3a2') + ell(1260, 1076, 220, 58, '#e97078') + ell(1260, 1074, 140, 34, '#f5e3a2')
    s += chi(1130, 1120, 1.34, (1070, 1000, 'piatta', 100), (1214, 1006, 'presa', 30), 'ginocchio', {'taglio': 'coda', 'cap': 'biondo', 'sg': .5}, div='polo')
    s += chi(1360, 1110, .96, (1308, 1000, 'presa', 150), (1400, 1012, 'presa', 110), 'ginocchio', {'cap': 'castano', 'sg': -.5, 'sc': 1.16}, {'maglia': '#7a5ba8', 'pant': '#3a5f86'})
    s += ''.join(rett(x, y, 44, 40, c, 4) + rett(x, y, 44, 9, chiaro(c, .3), 3) + scritta(t, x + 22, y + 33, 24, '#fff') for x, y, c, t in ((1200, 1070, ROSSO, 'C'), (1246, 1070, AZZ, 'A'), (1292, 1070, VERDE, 'S'), (1246, 1030, '#d9a82e', 'A'))) + P('M1268 988l30 42h-60Z', ROSSO)
    s += gr(ombra(70, 2, 80, 8, .3) + P('M0 -20H130L118 -6H14Z', '#3a78b0') + rett(24, -46, 30, 26, '#c8445c', 3) + rett(60, -58, 54, 38, '#f0c92f', 4) + rett(70, -50, 34, 16, '#dff3fc', 2) + cer(30, -6, 13, '#22262e') + cer(100, -6, 13, '#22262e') + cer(30, -6, 5, '#fff') + cer(100, -6, 5, '#fff'), 1430, 1160, 1) + chi(1500, 960, 1.28, (1458, 770, 'presa', 40), (1542, 770, 'presa', 140), t={'cap': 'grigio', 'occhiali': True, 'sg': -.4}, div='polo', oggetto=rett(1452, 738, 94, 60, '#4e8f57', 4) + rett(1460, 746, 78, 46, '#fff') + P('M1470 760h58M1470 772h44', 'none', s='#8793a0', w=4)) + sedia(70, 1090, 1.5, '#4e8f57') + zaino(930, 1160, .9, '#e0607a')
    return documento(s)


def lanterna(x, y, s=1):
    return gr(ell(0, 0, 22, 5, '#0b1d33', o=.25) + cer(0, -24, 42, '#ffe08a', o=.22) + P('M-16 0L-18 -40H18L16 0Z', '#fff0b8', s='#8a3a34', w=4) + P('M-20 -40L0 -58L20 -40Z', '#8a3a34') + P('M0 -6C-10 -10 -6 -22 0 -30C6 -22 10 -10 0 -6Z', '#f08c2e') + rett(-5, -8, 10, 8, '#fff'), x, y, s)


def lapide(x, y, s=1, c='#d9d5cb', segno='ramo'):
    """Pietra semplice con un ramo d'ulivo o una croce: nessun nome."""
    d = P('M-18 20Q0 -20 20 -34', 'none', s='#8d958a', w=4, cap='round') + ''.join(ell(a, b, 9, 4, '#8d958a', t=f'rotate({r} {a} {b})') for a, b, r in ((-14, 0, -70), (-2, 8, 10), (0, -20, -80), (12, -10, 0), (18, -40, -60))) if segno == 'ramo' else P('M0 -36V24M-18 -16H18', 'none', s='#8d958a', w=7)
    return ombra(x, y, 66 * s, 9 * s, .32) + gr(P('M-50 0V-96Q-50 -136 0 -136Q50 -136 50 -96V0Z', scuro(c, .14)) + P('M-50 0V-96Q-50 -136 -6 -136Q34 -134 36 -96V0Z', c) + gr(d, -6, -66) + rett(-60, -10, 120, 14, scuro(c, .22), 3), x, y, s)


def scena_morti():
    inizia(307)
    s = cielo('#8fc3e4', '#dcebf0', '#f9ecd2', 760) + nuvola(160, 110, 1.3) + nuvola(620, 96, 1) + nuvola(1010, 130, .9) + nuvola(1390, 110, 1.2) + uccelli([(420, 130, 1), (462, 110, .8), (820, 180, .9), (300, 220, .8), (880, 60, .8), (470, 250, 1), (1010, 220, 1), (1050, 240, .8)]) + sole(1290, 226, 42) + nuvola(70, 240, .9) + nuvola(640, 250, .8) + nuvola(1480, 250, .7) + nuvola(1560, 200, .5) + nuvola(260, 262, .5)
    s += monti(430, 160, '#a9bfcc', 210, 5) + monti(490, 120, '#9aae86', 170, 14) + ''.join(casetta(x, 486, .38, 190, p, c, tc=TEGOLE) for x, p, c in ((30, 2, '#eccb9a'), (110, 3, '#e5b3a0'), (1370, 2, '#f0e2c2'), (1450, 3, '#eccb9a'), (1530, 2, '#e5b3a0'))) + P('M0 500C400 470 1100 470 1600 500V1200H0Z', '#a8b86a') + prato(520, 740, '#a8b86a', 26)
    # viale di cipressi e cappella
    s += P('M740 520H880L1180 1210H380Z', '#eadcb8') + P('M740 520L380 1210M880 520L1180 1210', 'none', s='#cdb98a', w=6)
    s += chiesa(780, 560, 1.15, '#efe0c4', TEGOLE)
    for y, k, d in ((560, .8, 130), (620, 1.1, 180), (710, 1.55, 260)):
        s += cipresso(805 - d - 20, y, k) + cipresso(815 + d + 30, y, k)
    s += albero(210, 690, 1.35, '#d99a3a') + albero(1400, 690, 1.35, '#c9743a') + albero(60, 620, .9, '#b9a03a') + albero(1560, 620, .9, '#d9ac3e')
    s += ''.join(lapide(x, y, k, c, g) for x, y, k, c, g in ((330, 700, .62, '#dcd8ce', 'croce'), (430, 660, .5, '#cfd3d6', 'ramo'), (1240, 690, .62, '#e0d6c4', 'ramo'), (1150, 656, .5, '#d9d5cb', 'croce'))) + mazzo(330, 712, .5) + mazzo(1246, 702, .5, 0, ('#ffffff', '#f5d742')) + lanterna(470, 668, .5) + lanterna(1194, 664, .5)
    # muretto basso con vasi e lumini
    for a, b in ((-10, 430), (1130, 1620)):
        s += rett(a, 800, b - a, 76, '#cbbda0') + ''.join(rett(q, w, 54, 20, R.choice(['#b9a987', '#d9cdb2', '#c2b28f']), 4) for w in (812, 842) for q in range(a + 8 + (w // 30 % 2) * 26, b - 50, 62)) + rett(a - 6, 786, b - a + 12, 18, '#e6dbc2', 4)
    s += ''.join(gr(P('M-26 0L-32 -36H32L26 0Z', '#b9654a') + chioma(0, -58, 32, '#5c9a48', 7) + ''.join(cer(a, b, 8, c) for a, b in ((-20, -60), (0, -78), (18, -58), (-4, -50))), x, 786) for x, c in ((50, '#f5d742'), (200, '#ffffff'), (1210, '#e0607a'), (1380, '#f5d742'), (1540, '#ffffff'))) + lanterna(126, 786, .9) + lanterna(290, 786, .9) + lanterna(1296, 786, .9) + lanterna(1466, 786, .9)
    s += ''.join(ell(R.uniform(420, 1130), R.uniform(900, 1190), R.uniform(4, 12), 3, R.choice(['#cdb98a', '#d9c99c', '#b9a577'])) for _ in range(60)) + erba(0, 880, 420, 1195, 60, '#8a9a4a', ('#ffffff', '#f5d742')) + erba(1180, 880, 1600, 1195, 50, '#8a9a4a', ('#ffffff', '#e0a0b4'))
    # la pietra con i fiori; la famiglia e il volontario che la accompagna
    s += ell(810, 1030, 250, 58, '#b9a577') + ell(810, 1026, 240, 52, '#8fae5a') + erba(620, 1000, 1000, 1060, 24, '#5f8a3c', ('#ffffff', '#f5d742')) + lapide(800, 1010, 1.75, '#e6e0d3') + ''.join(cespuglio(x, 1040, .55, '#6aa650', c) for x, c in ((720, '#ffffff'), (980, '#e0607a'))) + gr(P('M-30 0L-38 -50H38L30 0Z', '#3a78b0') + P('M-38 -50H38L36 -40H-36Z', '#8fb5cf'), 905, 1046) + mazzo(905, 1000, 1.25, 0, ('#ffffff', '#f5d742', '#e0607a', '#ffffff'), '#4f8b42')
    s += chi(560, 1130, 1.36, (500, 940, 'piatta', 92), (638, 926, 'presa', 20), t={'taglio': 'lungo', 'cap': 'castano', 'sg': .5, 'umore': 'sereno'}, ab={'maglia': '#39566b', 'gonna': '#4a4a55'})
    s += chi(680, 1160, 1.02, (632, 1042, 'presa', 200), (760, 1030, 'presa', -30), 'ginocchio', {'cap': 'bruno', 'sg': .5, 'umore': 'sereno', 'sc': 1.14}, {'maglia': '#c8a13a', 'pant': '#39566b'}, oggetto=mazzo(770, 1036, 1.05, 18, ('#f5d742', '#e97078', '#ffffff')))
    s += chi(400, 1140, 1.3, (352, 966, 'presa', 100), (478, 916, 'piatta', -10), t={'taglio': 'caschetto', 'cap': 'bianco', 'anziano': True, 'occhiali': True, 'sg': .5, 'umore': 'sereno'}, ab={'maglia': '#8a4a5c', 'gonna': '#4a4a55'}, oggetto=linea([(348, 944), (336, 1144)], '#7a4a2c', 8))
    s += chi(1070, 1140, 1.38, (1000, 960, 'presa', 170), (1128, 952, 'piatta', 88), t={'cap': 'grigio', 'barba': 'grigio', 'sg': -.5, 'umore': 'sereno'}, div='divisa', oggetto=gr(P('M-34 0L-40 -56H40L34 0Z', '#8fb5cf') + rett(-42, -62, 84, 12, '#c3d9e6', 4) + P('M-36 -60Q0 -110 36 -60', 'none', s='#697581', w=5), 992, 1030, .9))
    s += panchina(1260, 1060, 260, '#9a6a42', 1.1) + zaino(1340, 1016, .75, '#4e7ab0') + piccione(1230, 1150, 1.2) + piccione(1300, 1166, 1, '#c3ccd6', True) + gatto(140, 1080, 1.1, '#b9834c')
    s += ''.join(gr(P('M-11 0Q0 -10 11 0Q0 8 -11 0Z', c) + P('M-11 0H14', 'none', s='#8a5a2c', w=1.6), x, y, 1.3, a) for x, y, a, c in ((40, 940, 20, '#d99a3a'), (120, 1160, 70, '#c9743a'), (240, 960, 130, '#b9573a'), (280, 1150, 10, '#d9c03e'), (480, 1176, 40, '#d99a3a'), (860, 1150, 150, '#c9743a'), (930, 1120, 60, '#d9c03e'), (1180, 1000, 100, '#d99a3a'), (1420, 1130, 30, '#c9743a'), (1520, 940, 80, '#b9573a'), (1560, 1160, 160, '#d9c03e'), (700, 860, 30, '#c9743a'), (960, 820, 110, '#d99a3a')))
    return documento(s)


# ---- opere spirituali
def chitarra(x, y, s=1, rot=0, c='#c98443'):
    return gr(rett(-7, -150, 14, 90, '#5d3a22', 2) + rett(-11, -176, 22, 30, '#3d2616', 4) + P('M0 0C-52 0 -50 -44 -28 -54C-40 -74 -24 -92 0 -92C24 -92 40 -74 28 -54C50 -44 52 0 0 0Z', c) + P('M10 -1C50 -4 48 -44 28 -54C40 -74 24 -92 8 -92C20 -70 20 -30 10 -1Z', scuro(c, .2)) + cer(0, -50, 13, '#3d2616') + rett(-16, -22, 32, 6, '#3d2616', 2) + P('M-3 -170V-20M3 -170V-20', 'none', s='#f6efe0', w=1.6), x, y, s, rot)


def pallone(x, y, r=26):
    return ombra(x, y + r, r, r * .22, .3) + cer(x, y, r, '#ffffff', s='#9fb0c0', w=1.6) + poli([(x + math.cos(a) * r * .36, y + math.sin(a) * r * .36) for a in [k * 1.2566 - 1.57 for k in range(5)]], '#2b3038') + ''.join(linea([(x + math.cos(a) * r * .36, y + math.sin(a) * r * .36), (x + math.cos(a) * r * .74, y + math.sin(a) * r * .74)], '#2b3038', r * .07) + poli([(x + math.cos(a + q) * r * k, y + math.sin(a + q) * r * k) for q, k in ((0, .7), (.32, .86), (.2, .98), (-.2, .98), (-.32, .86))], '#2b3038') for a in [k * 1.2566 - 1.57 for k in range(5)])


def tamburo(x, y, s=1, c=ROSSO):
    return gr(ell(0, 2, 44, 8, '#0b1d33', o=.22) + P('M-42 -46V-4C-36 8 36 8 42 -4V-46Z', c) + P('M-42 -40L-28 0L-14 -38L0 4L14 -38L28 0L42 -40', 'none', s='#f5e04a', w=4, giunti='round') + ell(0, -46, 42, 11, '#f6efe0', s='#d9a82e', w=4), x, y, s)


def scena_dubbiosi():
    inizia(308)
    s = cielo('#8ed0f0', '#e6f5fb') + nuvola(70, 100, 1) + nuvola(1480, 90, .8) + uccelli([(250, 60, 1), (290, 44, .8), (1040, 40, 1)]) + mongolfiera(500, 62, .9, '#c8445c', '#f5e04a') + nuvola(330, 108, .6) + aereo(1180, 50, .9) + nuvola(1290, 100, .9) + rett(1120, 66, 34, 50, '#d9a070') + rett(1114, 60, 46, 10, '#8c5a3a', 2) + monti(330, 90, '#9dbac8', 200, 5)
    # scuola
    s += rett(180, 130, 1240, 520, sfuma([(0, '#f6d9a0'), (1, '#eec283')])) + rett(160, 112, 1280, 28, '#b9654a', 4) + P('M640 112L800 30L960 112Z', '#b9654a') + P('M680 106L800 46L920 106Z', '#f9e6bd') + orologio(800, 84, 24, 11, 20) + rett(180, 620, 1240, 30, '#cf9f62')
    for k, x in enumerate((220, 360, 500, 990, 1130, 1270)):
        for y in (170, 330):
            s += rett(x, y, 106, 110, sfuma([(0, '#bfe3f4'), (1, '#7fb4d2')]), 3, s='#ffffff', sw=8) + P(f'M{x + 53} {y}v110M{x} {y + 46}h106', 'none', s='#fff', w=5)
            s += (gr(P('M-14 0h28l-4 -18h-20Z', '#b56a5a') + cer(0, -28, 15, '#5c9a48'), x + 28, y + 108) if (k + y // 160) % 3 == 0 else cer(x + 78, y + 78, 15, ('#f0c92f', '#e97078', '#8fd08a')[k % 3]) if (k + y // 160) % 3 == 1 else gr(mano(0, 0, -90, 'aperta', ('#c8445c', '#3a78b0', '#4e8f57')[k % 3], 1.5), x + 78, y + 92))
    s += scritta('SCUOLA', 800, 186, 52, BLU) + rett(690, 400, 220, 250, '#3f6f86', 3) + rett(702, 412, 94, 238, '#5f95ad') + rett(804, 412, 94, 238, '#5f95ad') + rett(712, 424, 74, 90, '#cfeaf6', 2) + rett(814, 424, 74, 90, '#cfeaf6', 2) + cer(790, 540, 6, GIALLO) + cer(810, 540, 6, GIALLO) + rett(660, 220, 280, 150, '#fbf3dc', 6) + cuore(720, 300, 1, '#e97078') + sole(800, 296, 20) + P('M850 330h60l-10 -44h-40Z', AZZ) + cer(880, 272, 14, '#f0c92f')
    s += albero(80, 660, 1.3, '#4f8b42') + albero(1530, 660, 1.3, '#5d9a4a') + bandierina(620, 640, 190) + lampione(990, 650, 1.2)
    s += rett(0, 650, L, 550, sfuma([(0, '#d8cdb8'), (1, '#c9bba0')])) + ''.join(ell(R.uniform(0, 1600), R.uniform(670, 1190), R.uniform(5, 22), R.uniform(2, 5), R.choice(['#bfae90', '#e6dcc8', '#b3a284'])) for _ in range(110)) + cespuglio(240, 664, .9, '#5c9a48', '#e04848') + cespuglio(380, 664, .8, '#6aa650', '#ffffff') + cespuglio(1210, 664, .9, '#5c9a48', '#f5d742') + cespuglio(1360, 664, .8, '#6aa650', '#e0607a')
    # banchetto della musica
    s += linea([(50, 470), (50, 960)], '#8a5f3c', 12) + linea([(510, 470), (510, 960)], '#8a5f3c', 12)
    s += chi(200, 930, 1.24, (150, 752, 'piatta', 100), (286, 700, 'presa', -40), t={'taglio': 'ricci', 'cap': 'nero', 'pelle': PELLI[3], 'sg': .5}, ab={'maglia': '#7a5ba8'}, oggetto=linea([(262, 742), (316, 660)], '#22262e', 5) + cer(316, 660, 6, '#fff'))
    s += chi(380, 930, 1.24, (352, 752, 'piatta', 30), (462, 714, 'presa', 200), t={'cap': 'biondo', 'sg': .4}, ab={'maglia': '#3aa0b8'}, oggetto=chitarra(336, 776, 1.0, 66))
    s += rett(30, 820, 500, 150, '#7a5ba8') + rett(18, 804, 524, 22, '#9a7fc4', 5) + scritta('MUSICA', 280, 918, 64, '#ffffff') + tamburo(100, 806, .9) + gr(rett(-60, -12, 120, 14, '#22262e', 3) + ''.join(rett(-56 + k * 14, -12, 12, 10, '#fff', 1) for k in range(8)), 480, 806, .9)
    s += P('M20 490L90 390H470L540 490Z', '#7a5ba8') + ''.join(P(f'M{20 + k * 104} 490L{90 + k * 76} 390h38L{20 + k * 104 + 52} 490Z', '#f5e9ff') for k in range(5)) + ''.join(P(f'M{20 + k * 52} 488h52v14q-26 24 -52 0Z', '#f5e9ff' if k % 2 == 0 else '#7a5ba8') for k in range(10))
    # banchetto dello sport
    s += linea([(1090, 470), (1090, 960)], '#8a5f3c', 12) + linea([(1550, 470), (1550, 960)], '#8a5f3c', 12)
    s += chi(1230, 930, 1.24, (1170, 744, 'presa', 160), (1286, 764, 'piatta', 90), t={'taglio': 'coda', 'cap': 'rosso', 'sg': -.5}, ab={'maglia': '#4e8f57', 'manica': 'corta'}, oggetto=gr(ell(0, -34, 26, 34, '#c8445c') + ell(0, -34, 20, 28, '#e97078') + rett(-5, -2, 10, 44, '#7a4a2c', 4), 1160, 744, 1, -14))
    s += chi(1420, 930, 1.26, (1368, 758, 'presa', 40), (1472, 758, 'presa', 140), t={'cap': 'nero', 'sg': -.5, 'pelle': PELLI[1], 'occhiali': True}, ab={'maglia': '#c8445c', 'manica': 'corta'}, oggetto=cer(1420, 748, 40, '#e0853a') + P('M1380 748H1460M1420 708V788M1392 720Q1420 748 1392 776M1448 720Q1420 748 1448 776', 'none', s='#5a3018', w=3))
    s += rett(1070, 820, 500, 150, '#4e8f57') + rett(1058, 804, 524, 22, '#7fb886', 5) + scritta('SPORT', 1370, 918, 64, '#ffffff') + pallone(1110, 778) + gr(P('M-20 0H20L14 -14Q24 -46 20 -54H-20Q-24 -46 -14 -14Z', '#f0c92f') + P('M-20 -46q-16 0 -12 12t16 8M20 -46q16 0 12 12t-16 8', 'none', s='#d9a82e', w=4), 1530, 806)
    s += P('M1060 490L1130 390H1510L1580 490Z', '#4e8f57') + ''.join(P(f'M{1060 + k * 104} 490L{1130 + k * 76} 390h38L{1060 + k * 104 + 52} 490Z', '#f2faf0') for k in range(5)) + ''.join(P(f'M{1060 + k * 52} 488h52v14q-26 24 -52 0Z', '#f2faf0' if k % 2 == 0 else '#4e8f57') for k in range(10))
    # il bambino indeciso e la nonna che lo ascolta
    s += P(''.join(f'M{x} 1120h60v56h-60Z' for x in (1196, 1256, 1316)), 'none', s='#ffffff', w=6) + ''.join(scritta(str(k + 1), 1226 + k * 60, 1162, 36, ('#c8445c', BLU, '#4e8f57')[k]) for k in range(3))
    s += chi(740, 1110, 1.12, (692, 942, 'piatta', 100), (766, 874, 'punta', -100), t={'cap': 'castano', 'sg': .4, 'sc': 1.14, 'umore': 'sereno'}, ab={'maglia': '#f0c92f', 'pant': '#3a5f86'}, dietro=rett(-42, -226, 84, 92, '#c8445c', 16))
    s += panchina(850, 1120, 190, '#9a6a42', 1.1) + chi(940, 1136, 1.34, (852, 966, 'piatta', 186), (986, 1016, 'piatta', 100), 'seduto', {'taglio': 'caschetto', 'cap': 'bianco', 'anziano': True, 'occhiali': True, 'sg': -.5}, {'maglia': '#3a78b0', 'pant': '#5a4a55'})
    s += fumetto(770, 606, 300, 176, chitarra(-78, 72, .8, 12) + scritta('?', 0, 34, 92, BLU) + pallone(84, 4, 42), (-14, 54), pensa=True)
    s += cane(390, 1140, 1.15, c='#e0b060', pett=None) + chi(1140, 1140, 1.0, (1088, 876, 'aperta', -110), (1186, 1000, 'piatta', 86), t={'taglio': 'velo', 'cap': '#e0607a', 'sg': -.4, 'sc': 1.14, 'pelle': PELLI[1]}, ab={'maglia': '#2f8f9c', 'gonna': '#39566b', 'pelle': PELLI[1]}) + zaino(1420, 1130, 1, '#3a78b0') + gr(rett(-60, -10, 120, 10, '#c98443', 5) + cer(-40, 2, 9, '#22262e') + cer(40, 2, 9, '#22262e'), 1510, 1160) + gr(P('M-50 0L-44 -54H44L50 0Z', '#5f95ad') + P('M-40 -54Q0 -70 40 -54', 'none', s='#39566b', w=5), 110, 1140) + ''.join(cer(x, y, 15, c) for x, y, c in ((84, 1080, '#e0607a'), (112, 1072, '#f0c92f'), (138, 1082, '#4e8f57'))) + erba(0, 1000, 60, 1190, 10, '#7f9a4c') + sasso(560, 1160, .8)
    return documento(s)


def scena_ignoranti():
    inizia(309)
    s = stanza('#e9eefb', '#cfdaf2', '#9fb3d9', pavimento(780, '#c99562'), 780)
    # lavagna, carta del mondo, finestra
    s += quadro(60, 90, 520, 340, rett(72, 102, 496, 316, '#2f5f4a'), '#a4703f') + scritta('CIAO', 200, 210, 74, '#ffffff') + scritta('HOLA', 430, 196, 46, '#f5e04a') + scritta('HELLO', 424, 262, 46, '#8fd0ee') + scritta('SALUT', 196, 290, 44, '#f5a9b4') + P('M100 330H540', 'none', s='#8fb5a2', w=3) + scritta('A  B  C  D  E', 320, 388, 44, '#ffffff') + rett(72, 430, 496, 14, '#a4703f', 3) + ''.join(rett(120 + k * 40, 422, 28, 8, c, 3) for k, c in enumerate(('#fff', '#f5e04a', '#f5a9b4')))
    s += quadro(660, 90, 480, 300, rett(672, 102, 456, 276, '#a9dcee'), '#7a4a2c') + ''.join(P(d, c, s='#ffffff', w=3, giunti='round') for d, c in (
        ('M690 140L760 124L812 140L790 176L764 190L752 224L728 200L706 180Z', '#f0c92f'), ('M764 234L800 244L812 276L788 330L772 352L766 300Z', '#4e9a48'), ('M868 146L900 124L944 130L952 156L916 178L884 180Z', '#c8445c'),
        ('M872 196L930 192L964 226L940 258L930 318L908 326L896 264L868 236Z', '#e0853a'), ('M956 130L1060 118L1110 146L1092 184L1056 190L1040 226L1012 210L986 196L958 166Z', '#7a5ba8'), ('M1046 284L1094 274L1112 306L1082 330L1050 318Z', '#3aa0b8'))) + ''.join(cer(x, y, 6, ROSSO, s='#fff', sw=2) for x, y in ((916, 156), (900, 226), (742, 156), (1040, 160), (790, 286))) + P('M916 156Q830 110 742 156M916 156Q980 120 1040 160M916 156Q930 190 900 226', 'none', s='#ffffff', w=3, tratto='8 7')
    f = cielo('#9fd3f0', '#e3f3fa') + nuvola(1290, 180, .8) + monti(400, 110, '#8fb58a', 90, 2, 600) + casa(1250, 470, 120, 2, '#eccb9a', TEGOLE, col=2) + albero(1440, 480, .8) + cipresso(1510, 480, .7)
    s += finestrone(1230, 130, 300, 310, f, '#e0a82e')
    s += libreria(650, 790, 250, 320, 4) + gr(cer(0, -40, 36, '#3a9fd0') + P('M-28 -56Q-10 -74 8 -66T4 -40T-24 -36ZM6 -24Q24 -40 32 -28T10 -8Z', '#5fae5a') + P('M-28 -74A44 44 0 0 0 20 -2', 'none', s='#8a5f3c', w=5) + rett(-5, -6, 10, 8, '#8a5f3c') + ell(0, 0, 26, 6, '#8a5f3c'), 720, 470, 1) + pianta(850, 470, .8, '#e0a82e') + gr(quadro(-60, -50, 120, 100, rett(-50, -40, 100, 80, '#fff6dc') + cuore(0, 0, 1)), 1010, 480) + orologio(1118, 480, 40, 5, 15) + radiatore(1290, 766, 190, 130) + gr(rett(-44, -60, 88, 60, '#c9a06a', 5) + P('M-44 -44H44M-44 -22H44', 'none', s='#8a5f3c', w=3) + ''.join(rett(-32 + k * 22, -86 + (k % 2) * 8, 14, 40, c, 3) for k, c in enumerate((ROSSO, '#3a78b0', '#f0c92f'))), 1000, 800) + quadro(24, 480, 150, 110, mela(66, 560, 1.3) + scritta('A', 126, 562, 60, BLU)) + quadro(320, 470, 90, 100, cer(365, 520, 26, '#f0c92f'))
    # ragazzo alla lavagna con un signore che impara l'italiano
    s += chi(470, 900, 1.3, (408, 742, 'presa', 110), (556, 640, 'presa', -60), t={'taglio': 'coda', 'cap': 'biondo', 'sg': -.4, 'umore': 'parla'}, ab={'maglia': '#e0607a', 'pant': '#39566b'}, oggetto=linea([(556, 648), (572, 604)], '#fff', 7)) + chi(250, 910, 1.34, (196, 742, 'presa', 40), (306, 742, 'presa', 140), t={'cap': 'nero', 'barba': 'nero', 'pelle': PELLI[3], 'sg': .5}, ab={'maglia': '#e0a82e', 'pant': '#4a4a55'}, oggetto=P('M190 714L250 726L312 714V776L250 788L190 776Z', '#ffffff', s='#3a78b0', w=5) + P('M250 726V788M204 734l34 7M204 750l34 7M264 741l34 -7M264 757l34 -7', 'none', s='#8fa9c9', w=3))
    # nonna e nipote con il telefono, al tavolo in primo piano
    s += ell(800, 1140, 760, 90, '#3a6fa8') + ell(800, 1136, 720, 76, '#e9eefb') + ell(800, 1132, 660, 62, '#3a6fa8')
    s += chi(650, 1090, 1.38, (620, 934, 'presa', 20), (712, 940, 'punta', 190), 'seduto', {'taglio': 'caschetto', 'cap': 'bianco', 'anziano': True, 'occhiali': True, 'sg': .4}, {'maglia': '#8a5cae', 'pant': '#4a4a55'}, oggetto=telefono(654, 916, 1.2, 8))
    s += chi(860, 1090, 1.16, (770, 924, 'punta', 184), (916, 956, 'piatta', 110), 'seduto', {'taglio': 'lungo', 'cap': 'rosso', 'sg': -.5, 'sc': 1.12, 'umore': 'parla'}, {'maglia': '#4e8f57', 'pant': '#39566b'})
    s += chi(1110, 1090, 1.16, (1056, 960, 'piatta', 60), (1150, 948, 'presa', 130), 'seduto', {'taglio': 'ricci', 'cap': 'nero', 'pelle': PELLI[2], 'sg': .4, 'sc': 1.12}, {'maglia': '#3aa0b8', 'pant': '#5a4a3c'})
    s += chi(1310, 1090, 1.34, (1236, 944, 'punta', 180), (1368, 950, 'piatta', 110), 'seduto', {'cap': 'castano', 'sg': -.5}, div='polo')
    s += P('M480 970H1460L1520 1040H420Z', '#dba970') + P('M420 1040H1520V1062H420Z', '#a9713f') + rett(450, 1062, 26, 120, '#8a5f3c', 3) + rett(1464, 1062, 26, 120, '#8a5f3c', 3) + P('M520 1000h120M900 1024h150M1300 990h110', 'none', s='#c08f54', w=4, cap='round')
    s += gr(poli([(-70, 26), (-50, -18), (54, -18), (74, 26)], '#fff', s='#b9c6d2', w=2) + P('M-40 -6h84M-46 6h92M-52 17h70', 'none', s='#8fa9c9', w=3), 1120, 996) + gr(P('M-76 20L-60 -14Q-30 -22 0 -12Q30 -22 60 -14L76 20Q34 10 0 22Q-34 10 -76 20Z', '#fff', s='#c8445c', w=4) + P('M0 -12V22M-52 -2q20 -6 40 0M-56 8q22 -6 44 0M14 -2q20 -6 38 0M14 8q22 -6 42 0', 'none', s='#9fb0c0', w=2.6), 1290, 996) + mela(1420, 1020, 1.1) + bicchiere(540, 1010, 1.1) + gr(rett(-20, -40, 40, 40, '#3a78b0', 5) + ''.join(linea([(a, -38), (a * 1.5, -72)], c, 5) for a, c in ((-12, ROSSO), (-3, '#f0c92f'), (6, VERDE), (13, '#e0853a'))), 950, 1010) + gr(rett(-44, -12, 88, 12, '#f0c92f', 2) + rett(-38, -24, 84, 12, '#4e8f57', 2), 780, 1026)
    s += sedia(70, 1080, 1.5, '#3a78b0') + sedia(330, 1150, 1.5, '#e0a82e') + zaino(200, 1160, 1.1, '#c8445c') + gatto(1560, 1160, 1.3, '#8a8f99', True) + gr(P('M-36 0L-44 -60H44L36 0Z', '#8793a0') + P('M-38 -48H38M-37 -30H37M-36 -12H36', 'none', s='#697581', w=3) + cer(-12, -66, 14, '#fff') + cer(12, -64, 13, '#f5e9a8'), 1540, 900)
    return documento(s)


def scena_peccatori():
    inizia(310)
    s = cielo('#7fcdf0', '#e0f4fb') + nuvola(700, 90, 1) + nuvola(980, 130, .8) + uccelli([(560, 120, 1), (870, 70, .8)]) + monti(360, 90, '#9dbac8', 200, 5) + monti(420, 70, '#82a98a', 150, 14) + cupola(790, 440, .8)
    # due case del cortile, panni stesi
    s += rett(-10, 40, 480, 680, sfuma([(0, '#f3c9a4'), (1, '#e6ae84')])) + tetto(-20, 60, 490, 60, TEGOLE, 16) + ''.join(rett(R.uniform(0, 430), R.uniform(90, 690), R.uniform(24, 46), 13, R.choice(['#dca078', '#f6d9bb']), 2, o=.8) for _ in range(40))
    s += rett(1120, 42, 500, 678, sfuma([(0, '#f6e7bd'), (1, '#ead29a')])) + tetto(1130, 40, 500, 60, TEG2, 16) + ''.join(rett(R.uniform(1130, 1560), R.uniform(70, 690), R.uniform(24, 46), 13, R.choice(['#dcc48a', '#fdf3d6']), 2, o=.8) for _ in range(40))
    s += finestra(70, 130, 80, 100, '#3f6f86') + finestra(300, 140, 80, 100, '#3f6f86') + finestra(1200, 110, 80, 100, '#4c7a55') + finestra(1430, 120, 80, 100, '#4c7a55') + finestra(1440, 400, 90, 110, '#4c7a55') + finestra(60, 400, 90, 110, '#3f6f86')
    s += linea([(470, 250), (800, 284), (1120, 246)], '#5b6b7c', 4) + ''.join(gr(d + rett(-2, -8, 5, 18, '#d9a82e', 1), x, y) for x, y, d in (
        (540, 256, P('M-30 0H30L44 24L30 34V96H-30V34L-44 24Z', '#3aa0b8') + P('M-10 0Q0 12 10 0Z', '#2a7a8c')), (660, 268, P('M-28 0H28L32 110H6L0 40L-6 110H-32Z', '#4a6a9a')), (770, 280, rett(-44, 0, 88, 92, '#ffffff') + P('M-44 18H44M-44 74H44', 'none', s='#e97078', w=7)), (890, 276, P('M-34 0H34L46 90H-46Z', '#c8445c') + P('M-40 60H40', 'none', s='#fff', w=6)), (990, 264, P('M-12 0H12V44Q12 58 30 62V76H-4Q-12 76 -12 60Z', '#f0c92f')), (1060, 256, P('M-12 0H12V44Q12 58 30 62V76H-4Q-12 76 -12 60Z', '#f0c92f'))))
    s += porta(280, 720, 120, 260, '#7a4a2c') + rett(1210, 430, 150, 300, '#8a5f3c', 4) + rett(1224, 444, 122, 286, '#ffe3a3') + rett(1240, 470, 50, 60, '#fff', 2, s='#8a5f3c', sw=4) + cuore(1265, 500, .6, '#c8445c') + P('M1210 430L1160 450V740L1210 730Z', '#3f7a5c') + rett(1190, 400, 190, 22, '#b9654a', 4) + gr(rett(-22, -22, 44, 44, '#fff', 5) + scritta('7', 0, 14, 38, BLU), 1285, 360)
    s += P('M470 440H1120V720H470Z', '#a9c878') + staccionata(480, 1110, 560, 60, '#b88a5c', 42) + albero(560, 600, .8, '#4f8b42') + cespuglio(700, 596, .9, '#5c9a48', '#e04848') + cespuglio(1030, 600, .9, '#6aa650', '#ffffff') + erba(480, 610, 1110, 690, 30, '#5f9a44', ('#fff', '#f5d742'))
    s += selciato(700, '#dfd3bf', ('#d3c4aa', '#ece2d0', '#c8b898', '#d9cbb4'))
    # bicicletta, vasi sani, pozzo
    s += gr(P('M-70 0H70V-90H-70Z', '#c2b59a') + P(''.join(f'M{a} {b}h34' for a, b in ((-64, -66), (-20, -66), (24, -66), (-44, -40), (0, -40), (-64, -16), (-10, -16))), 'none', s='#9a8c70', w=4) + ell(0, -90, 76, 16, '#dccfb4') + ell(0, -90, 58, 10, '#39566b') + linea([(-62, -96), (-62, -210)], '#7a4a2c', 9) + linea([(62, -96), (62, -210)], '#7a4a2c', 9) + P('M-90 -204L0 -256L90 -204Z', TEGOLE) + linea([(-62, -180), (62, -180)], '#7a4a2c', 7) + linea([(0, -180), (0, -130)], '#f6efe0', 3) + P('M-16 -130H16L12 -102H-12Z', '#8793a0'), 920, 800, 1.05) + ombra(920, 804, 90, 12, .3)
    s += ''.join(gr(P('M-30 0L-38 -54H38L30 0Z', v) + rett(-42, -62, 84, 14, chiaro(v, .15), 4) + chioma(0, -92, 38, '#5c9a48', 8) + ''.join(cer(a, b, 9, c) + cer(a, b, 3, '#fff3b0') for a, b in ((-24, -96), (2, -118), (24, -92), (0, -82))), x, y, k) for x, y, k, v, c in ((1420, 790, 1, '#b9654a', '#e04848'), (1530, 800, 1.1, '#3a78b0', '#f5d742'), (50, 790, 1, '#b9654a', '#ffffff'), (180, 780, .9, '#d9a82e', '#e0607a'), (460, 760, .8, '#b9654a', '#8fa8e0')))
    # il vaso rotto, il pallone e chi aiuta a rimediare
    s += ombra(840, 1120, 150, 16, .35) + P('M770 1110Q800 1070 850 1076T930 1112Z', '#6a4a30') + P('M850 1080q20 -40 60 -44M860 1084q30 -16 62 -10', 'none', s='#4f8b42', w=6, cap='round') + ''.join(cer(x, y, 13, '#e04848') + cer(x, y, 4, '#fff3b0') for x, y in ((914, 1034), (928, 1072), (890, 1056))) + P('M740 1118L760 1062L798 1070L790 1118Z', '#b9654a') + P('M930 1122L944 1084L980 1106L972 1124Z', '#c9785c') + P('M810 1136L840 1118L858 1140Z', '#a8553c') + P('M700 1136L716 1112L738 1138Z', '#c9785c') + pallone(1030, 1120, 32)
    s += chi(664, 1120, 1.12, (612, 964, 'piatta', 100), (756, 950, 'aperta', 10), t={'cap': 'castano', 'sg': -.5, 'umore': 'preoccupato', 'sc': 1.14}, ab={'maglia': '#3a78b0', 'manica': 'corta', 'pant': '#5a4a3c'})
    s += fumetto(572, 734, 112, 64, ''.join(cer(k, 0, 8, BLU) for k in (-28, 0, 28)), (-44, 32)) + chi(470, 1130, 1.14, (424, 950, 'presa', 100), (556, 900, 'aperta', -30), t={'taglio': 'ricci', 'cap': 'nero', 'pelle': PELLI[3], 'sg': .5, 'sc': 1.14}, ab={'maglia': '#f0c92f', 'manica': 'corta', 'pant': '#3a5f86'}, oggetto=gr(linea([(0, -120), (0, 90)], '#c98f58', 9) + P('M-26 84H26L38 150H-38Z', '#d9b650') + P('M-20 92l-8 54M0 92v56M20 92l8 54', 'none', s='#a8852e', w=3) + rett(-28, 80, 56, 12, ROSSO, 3), 420, 984))
    s += chi(1180, 1070, 1.36, (1096, 908, 'presa', 170), (1232, 892, 'piatta', 88), t={'taglio': 'caschetto', 'cap': 'grigio', 'occhiali': True, 'anziano': True, 'sg': -.5}, ab={'maglia': '#7a5ba8', 'gonna': '#39566b', 'grem': '#f6efe0'}, oggetto=gr(ell(0, -74, 44, 9, '#6a4a30') + P('M-28 0L-40 -58H40L28 0Z', '#b9654a') + P('M14 0L22 -58H40L28 0Z', '#9c5039') + rett(-48, -76, 96, 22, '#c9785c', 4) + rett(24, -76, 24, 22, '#b0603f', 4), 1078, 976, 1.15))
    s += chi(1370, 1130, 1.3, (1322, 930, 'presa', 100), (1418, 950, 'piatta', 88), t={'cap': 'bruno', 'sg': -.5}, ab={'maglia': '#4e8f57', 'pant': '#4a4a55'}, oggetto=gr(P('M-34 0H34V-50Q0 -64 -34 -50Z', '#c9a06a') + scritta('TERRA', 0, -8, 18, '#5a3d22', largo=54), 1316, 1016, 1.35))
    s += gatto(250, 1090, 1.3, '#e0a05a') + gr(ell(0, 0, 66, 18, '#8793a0') + ell(0, -4, 58, 13, '#8fd0ee'), 130, 1150) + gr(P('M-44 0V-40Q-44 -56 -28 -56H24V0Z', '#4e8f57') + P('M24 -44L66 -70L70 -60L24 -18Z', '#3f7a48') + cer(70, -66, 10, '#3f7a48') + P('M-28 -56q16 -30 44 0', 'none', s='#3f7a48', w=7), 1500, 1120, 1.05) + piccione(770, 840, 1, '#8d98a8') + piccione(330, 900, 1, '#b9c3cf', True) + farfalla(640, 480, '#f5d742', 1.3)
    return documento(s)


def scena_afflitti():
    inizia(311)
    s = cielo('#7f98b4', '#b9c9d8', '#dfe6ea', 760)
    s += ''.join(P(f'M{-40 + k * 0} {620}A{720 - k * 20} {560 - k * 20} 0 0 1 {1400 - k * 20} 620', 'none', s=c, w=21, o=.55) for k, c in enumerate(())) + ''.join(P(f'M{180 + k * 20} 640A{620 - k * 20} {540 - k * 20} 0 0 1 {1420 - k * 20} 640', 'none', s=c, w=21, o=.6) for k, c in enumerate(('#e0605a', '#f0a04a', '#f5e070', '#7fc07a', '#5fa8d8', '#8a7ac0')))
    s += nuvola(40, 120, 1.7, '#9fb0c2') + nuvola(380, 90, 1.3, '#aebccb') + nuvola(760, 120, 1.5, '#94a7bb') + nuvola(1140, 84, 1.4, '#a6b6c6') + nuvola(1430, 150, 1.3, '#9fb0c2') + nuvola(620, 230, .8, '#c3ced9') + nuvola(1010, 240, .9, '#b9c6d3') + nuvola(70, 262, .9, '#b9c6d3') + uccelli([(1440, 220, 1.2), (1490, 246, 1), (1540, 212, .9)]) + nuvola(1530, 290, .6, '#c3ced9') + monti(520, 130, '#8fa5b4', 200, 5) + monti(560, 90, '#7f9a86', 150, 14)
    s += casa(-20, 700, 230, 4, '#d9b98e', TEG2, '#3f6f86', .5) + casa(1390, 700, 230, 4, '#d3a596', TEGOLE, '#4c7a55', .5) + casa(1180, 700, 200, 3, '#dccdab', TEG2, '#3f6f86', .6)
    # forno con la vetrina accesa
    s += rett(220, 420, 300, 280, '#e3c9a0') + rett(204, 404, 332, 24, '#b9654a', 4) + rett(240, 440, 260, 50, '#7a4a2c', 5) + scritta('FORNO', 328, 480, 42, '#ffe9a6', largo=150) + rett(246, 520, 160, 130, '#ffe08f', 3, s='#8a5f3c', sw=6) + pagnotta(290, 640, .9) + pagnotta(350, 640, .8) + pagnotta(320, 590, .8) + rett(262, 594, 130, 6, '#8a5f3c') + rett(426, 510, 74, 190, '#8a5f3c', 3) + rett(436, 522, 54, 100, '#ffe08f', 2) + lampione(590, 720, 1.5, True) + albero(700, 700, 1, '#5f8f5a') + lampione(1130, 716, 1.3, True)
    s += rett(0, 700, L, 46, '#c3bdb0') + P(''.join(f'M{k} 700l-14 46' for k in range(40, 1640, 66)), 'none', s='#a9a294', w=2.4) + rett(0, 744, L, 12, '#8f897c') + rett(0, 756, L, 190, sfuma([(0, '#76818e'), (1, '#697481')])) + P('M0 846H1600', 'none', s='#dfe5ec', w=7, tratto='70 50') + auto(60, 836, .8, False, '#c8445c') + pozza(520, 890, 110, 17, '#9fb8cc') + pozza(1440, 800, 90, 13, '#9fb8cc') + auto(1180, 890, .84, True, '#4e8f57')
    s += pioggia(260, 0, 200, 1600, 940, '#eef5fb', .6, 44, .2)
    # pensilina con la panchina
    s += rett(0, 946, L, 14, '#b9b0a0') + selciato(958, '#d3cabb', ('#c6bcaa', '#dcd4c6', '#bbb09c', '#cfc5b3'))
    s += rett(480, 470, 640, 560, '#cfe3ee', o=.5) + P('M560 980L700 500M600 980L740 500M900 980L1040 500', 'none', s='#ffffff', w=14, o=.35) + ''.join(rett(x, 440, 16, 600, '#39566b') + rett(x, 440, 6, 600, '#5f8299') for x in (470, 1114)) + P('M420 440Q800 380 1180 440V466H420Z', BLU) + P('M420 440Q800 380 1180 440V448Q800 390 420 448Z', '#3f7fbf') + rett(1000, 520, 100, 210, '#ffffff', 5, s='#39566b', sw=5) + rett(1010, 530, 80, 36, AZZ, 3) + P('M1014 586h72M1014 606h54M1014 626h72M1014 646h48M1014 666h72M1014 686h60', 'none', s='#9fb0c0', w=5) + cer(530, 560, 34, AZZ) + gr(rett(-18, -15, 36, 26, '#fff', 4) + rett(-14, -11, 12, 10, AZZ) + rett(2, -11, 12, 10, AZZ) + cer(-10, 12, 5, '#fff') + cer(10, 12, 5, '#fff'), 530, 560)
    s += panchina(570, 1070, 420, '#9a6a42', 1.15)
    s += chi(700, 1090, 1.3, (640, 944, 'piatta', 60), (778, 976, 'presa', 30), 'seduto', {'taglio': 'lungo', 'cap': 'castano', 'sg': .4, 'umore': 'preoccupato'}, {'maglia': '#7a9ac0', 'pant': '#4a4a55'}, oggetto='')
    s += chi(880, 1090, 1.34, (774, 892, 'presa', 184), (884, 980, 'piatta', 150), 'seduto', {'taglio': 'ricci', 'cap': 'nero', 'pelle': PELLI[2], 'sg': -.5}, {'maglia': '#c8445c', 'pant': '#39566b'}, oggetto='')
    # una signora porta l'ombrello e la cioccolata, un bimbo il pupazzo
    s += chi(1260, 1130, 1.36, (1180, 920, 'presa', 170), (1318, 858, 'presa', -90), t={'taglio': 'coda', 'cap': 'biondo', 'sg': -.5}, div='divisa', oggetto=linea([(1318, 890), (1318, 690)], '#39414d', 7) + gr(rett(-20, -30, 40, 46, '#ffffff', 5) + rett(-20, -18, 40, 12, '#c8445c'), 1168, 922) + vapore(1168, 886, .9)) + P('M1130 704Q1150 540 1318 528Q1486 540 1506 704Q1478 672 1444 704Q1412 672 1381 704Q1350 672 1318 704Q1286 672 1255 704Q1224 672 1192 704Q1158 672 1130 704Z', '#f0c92f') + P('M1318 528Q1250 580 1255 704Q1286 672 1318 704ZM1318 528Q1440 580 1444 704Q1478 672 1506 704Q1486 540 1318 528Z', '#d9a82e') + linea([(1318, 528), (1318, 510)], '#39414d', 7)
    s += chi(330, 1130, 1.04, (284, 980, 'presa', 20), (388, 962, 'presa', -20), t={'cap': 'rosso', 'sg': .5, 'sc': 1.16, 'umore': 'sereno', 'copri': 'cappello', 'copri_c': '#f0a03a'}, ab={'maglia': '#e8c020', 'pant': '#3a5f86', 'scarpe': '#c8445c'}, oggetto=gr(ell(0, -22, 20, 24, '#b9834c') + cer(-13, -60, 8, '#a9713f') + cer(13, -60, 8, '#a9713f') + cer(0, -50, 20, '#b9834c') + ell(0, -44, 9, 7, '#e3c08e') + cer(-7, -54, 2.6, '#22262e') + cer(7, -54, 2.6, '#22262e') + ell(-10, 2, 9, 7, '#a9713f') + ell(10, 2, 9, 7, '#a9713f'), 414, 974, 1.2))
    s += pozza(150, 1100, 120, 24, '#9fb8cc') + pozza(1470, 1150, 100, 20, '#9fb8cc') + pozza(540, 1166, 90, 15, '#9fb8cc') + cane(140, 1060, 1, c='#a87444', pett='#c8445c') + zaino(1050, 1090, 1, '#4e8f57') + ''.join(P(f'M{x} {y}l-5 -12M{x + 6} {y}l0 -14M{x + 12} {y}l5 -12', 'none', s='#eef5fb', w=2.6, cap='round') for x, y in ((120, 1090), (180, 1104), (1440, 1144), (1500, 1150), (520, 1160), (500, 884), (1420, 798))) + tombino(880, 1160, 1) + P('M1555 1000l0 0', 'none') + gr(P('M-30 0V-70H30V0Z', '#3f7a5c') + rett(-36, -80, 72, 14, '#2f5d45', 5) + rett(-20, -58, 40, 10, '#2f5d45', 4), 1560, 1060, 1.1)
    return documento(s)


def scena_offese():
    inizia(312)
    s = cielo('#69bdf0', '#d6effa') + nuvola(140, 110, 1.2) + nuvola(610, 80, 1) + nuvola(1240, 110, 1.3) + sole(940, 110, 46) + uccelli([(430, 90, 1), (480, 120, .8), (1120, 70, .9)]) + monti(330, 130, '#9dbac8', 200, 5) + monti(380, 90, '#82a98a', 150, 14) + ''.join(casetta(x, 380, .4, 190, p, c, tc=TEGOLE) for x, p, c in ((40, 2, '#eccb9a'), (130, 3, '#e5b3a0'), (1420, 2, '#f0e2c2'), (1510, 3, '#eccb9a'))) + cupola(290, 380, .6)
    # tribuna con il pubblico e tabellone
    s += P('M0 380H1600V640H0Z', '#7fb35a') + ''.join(albero(x, 440, .7, c, 110) for x, c in ((420, '#4f8b42'), (1330, '#5d9a4a'), (1230, '#4a8640')))
    s += P('M480 560L520 380H1130L1170 560Z', '#b9c3cf') + ''.join(rett(500 - k * 10 + 10, 420 + k * 44, 640 + k * 20, 12, '#8793a0') for k in range(4))
    for r in range(3):
        for k in range(9):
            x, y = 548 + k * 66 + (r % 2) * 22, 432 + r * 46
            s += gr(P('M-20 0C-20 -32 20 -32 20 0Z', R.choice(['#c8445c', '#3a78b0', '#f0c92f', '#4e8f57', '#7a5ba8', '#3aa0b8', '#ffffff'])) + testa(0, -36, 0, 0, R.choice(PELLI), R.choice(['nero', 'bruno', 'castano', 'biondo', 'grigio', 'rosso']), R.choice(['corto', 'lungo', 'ricci', 'caschetto']), sc=.58), x, y)
    s += rett(660, 250, 300, 110, '#22324a', 8) + scritta('AMICI', 742, 322, 40, '#ffffff', largo=130) + scritta('2-2', 880, 326, 52, '#f5e04a') + rett(700, 360, 12, 30, '#22324a') + rett(908, 360, 12, 30, '#22324a')
    s += rett(0, 552, L, 92, '#dfe5ec') + ''.join(rett(k * 200, 558, 196, 80, c, 3) for k, c in enumerate((BLU, '#4e8f57', '#c8445c', '#e0a82e', BLU, '#3aa0b8', '#7a5ba8', '#4e8f57'))) + scritta('FAIR PLAY', 698, 612, 34, '#ffffff', largo=180) + cuore(100, 600, 1, '#fff') + cuore(1100, 600, 1, '#fff') + pallone(498, 598, 26) + scritta('RISPETTO', 1498, 612, 32, '#ffffff', largo=170) + sole(300, 598, 18) + mano(890, 620, -90, 'aperta', '#fff', 1.6) + P('M1298 568L1307.400 587.060L1328.430 590.110L1313.220 604.940L1316.810 625.890L1298 616L1279.190 625.890L1282.780 604.940L1267.570 590.110L1288.600 587.060Z', GIALLO)
    # campo a strisce
    s += rett(0, 640, L, 560, '#6fb04a') + ''.join(poli([(k * 200 - 100 * 1, 640), (k * 200 + 0, 640), (k * 300 - 400 + 150, 1200), (k * 300 - 400, 1200)], '#62a23f') for k in range(0, 9)) + P('M0 700H1600M800 700V720', 'none', s='#ffffff', w=8) + ell(800, 1000, 460, 130, 'none', s='#ffffff', w=9) + erba(0, 720, 1600, 1190, 90, '#4f8a34', ('#ffffff',))
    # porta a sinistra
    s += P(''.join(f'M{60 + k * 30} 560V840' for k in range(11)) + ''.join(f'M50 {570 + k * 28}H370' for k in range(10)), 'none', s='#eef4f8', w=2.4, o=.85) + P('M50 850V556H376V850', 'none', s='#ffffff', w=15, giunti='round') + P('M50 850V556H376V850', 'none', s='#c3ccd6', w=4)
    s += chi(214, 900, 1.16, (140, 760, 'aperta', 170), (290, 756, 'aperta', 10), t={'taglio': 'coda', 'cap': 'nero', 'sg': .5, 'sc': 1.1, 'pelle': PELLI[1]}, ab={'maglia': '#3fae7a', 'pant': '#22262e', 'guanti': '#f5e04a'})
    # la stretta di mano al centro del campo
    R1 = {'maglia': '#c8445c', 'manica': 'corta', 'pant': '#f4f6f8', 'scarpe': '#22262e', 'zip': False}
    R2 = {'maglia': '#2f6fc0', 'manica': 'corta', 'pant': '#22324a', 'scarpe': '#f0f2f5', 'zip': False}
    s += chi(660, 1130, 1.36, (598, 946, 'piatta', 96), (790, 928, 'presa', -2), t={'cap': 'biondo', 'sg': .6, 'sc': 1.08}, ab=R1, mezzo=scritta('7', 0, -166, 44, '#ffffff'))
    s += chi(940, 1130, 1.36, (812, 930, 'presa', 182), (1000, 944, 'piatta', 84), t={'taglio': 'ricci', 'cap': 'nero', 'pelle': PELLI[5], 'sg': -.6, 'sc': 1.08}, ab=R2, mezzo=scritta('10', 0, -166, 40, '#ffffff'))
    s += P('M770 870l-10 -22M800 864v-26M832 870l10 -22', 'none', s='#f5e04a', w=8, cap='round')
    # compagne, allenatore, arbitra
    s += chi(460, 1050, 1.2, (396, 712, 'aperta', -100), (524, 712, 'aperta', -80), t={'taglio': 'lungo', 'cap': 'rosso', 'sg': .5, 'sc': 1.08}, ab=R1)
    s += chi(1160, 1040, 1.2, (1152, 862, 'piatta', -74), (1168, 862, 'piatta', -106), t={'taglio': 'velo', 'cap': '#22324a', 'sg': -.5, 'sc': 1.08, 'pelle': PELLI[1]}, ab={**R2, 'manica': 'lunga', 'pelle': PELLI[1]})
    s += chi(1360, 1100, 1.36, (1300, 920, 'presa', 110), (1414, 912, 'piatta', 86), t={'cap': 'grigio', 'copri': 'cappello', 'copri_c': '#4e8f57', 'sg': -.5, 'anziano': True}, ab={'maglia': '#4e8f57', 'pant': '#39414d'}, mezzo=linea([(-12, -232), (0, -180), (12, -232)], '#f5e04a', 4) + cer(0, -176, 8, '#c3ccd6'), oggetto=rett(1268, 896, 70, 92, '#8a5f3c', 4) + rett(1275, 906, 56, 76, '#fff') + P('M1282 922h40v44h-40ZM1302 922v44', 'none', s=VERDE, w=3))
    s += pallone(800, 1130, 34) + cono(90, 1060, 1.1) + cono(1530, 960, 1) + gr(rett(-60, -56, 120, 58, '#3a78b0', 8) + P('M-30 -56Q0 -96 30 -56', 'none', s='#22324a', w=8) + rett(-60, -34, 120, 10, '#fff'), 230, 1120) + gr(rett(-60, -40, 120, 42, '#c8445c', 4) + ''.join(rett(-46 + k * 26, -78, 18, 56, '#8fd0ee', 6) + rett(-42 + k * 26, -88, 10, 12, AZZ, 2) for k in range(4)) + rett(-60, -24, 120, 26, '#a8324a', 4), 1510, 1130) + farfalla(1040, 800, '#ffffff', 1.3)
    return documento(s)


def scena_moleste():
    inizia(313)
    s = stanza('#fde9c9', '#f7d5a0', '#7fb5a8', pavimento(780, '#c08a58'), 780)
    f = cielo('#9fd3f0', '#e3f3fa') + nuvola(740, 180, .8) + monti(400, 110, '#8fb58a', 90, 2, 600) + casa(690, 470, 120, 2, '#eccb9a', TEGOLE, col=2) + casa(880, 480, 120, 2, '#e5b3a0', TEG2, col=2) + cipresso(850, 480, .7)
    s += finestrone(670, 130, 330, 310, f, '#3a9fb0')
    s += quadro(70, 100, 180, 150, rett(80, 110, 160, 130, '#cfeaf6') + rett(112, 188, 36, 50, '#c8445c', 10) + rett(160, 186, 42, 52, '#3a78b0', 10) + testa(130, 172, 0, 0, PELLI[0], 'castano', 'lungo', sc=.74) + testa(181, 166, 0, 0, PELLI[0], 'castano', sc=.8)) + quadro(300, 90, 130, 170, rett(310, 100, 110, 150, '#fff6dc') + chitarra(366, 236, .7)) + quadro(480, 120, 120, 120, rett(490, 130, 100, 100, '#dff0e6') + gatto(540, 226, .9, '#e0a05a')) + gr(rett(-170, 0, 340, 14, LEGNO, 3) + tamburo(-120, 0, .6, '#3a78b0') + pallone(-50, -22, 20) + gr(rett(-24, -44, 48, 44, '#c8445c', 4) + scritta('B', 0, -10, 32, '#fff'), 20, 0) + pianta(100, 0, .7, '#3a9fb0'), 260, 340) + libreria(60, 790, 240, 390, 4) + orologio(1117, 176, 44, 5, 40)
    s += quadro(430, 480, 130, 100, rett(440, 490, 110, 80, '#cfe9f7') + P('M440 570Q490 500 550 570Z', VERDE) + cer(520, 512, 10, '#f5d742')) + quadro(850, 486, 120, 84, rett(860, 496, 100, 64, '#f6c9d0') + pallone(910, 526, 22))
    # cucina sullo sfondo, papà prepara la merenda
    s += rett(1170, 80, 430, 190, '#5f9a8c', 6) + ''.join(rett(1182 + k * 104, 92, 94, 166, '#8fc4b6', 4) + cer(1264 + k * 104 - (k % 2) * 72, 190, 6, '#f6efe0') for k in range(4)) + rett(1170, 290, 430, 240, '#fdf6e6') + P(''.join(f'M1170 {y}H1600' for y in range(330, 530, 40)) + ''.join(f'M{x} 290V530' for x in range(1210, 1600, 40)), 'none', s='#e6d3a9', w=2) + ''.join(''.join(cer(x + a, y + b, 6, c) for a, b in ((0, -8), (8, 0), (0, 8), (-8, 0))) + cer(x, y, 5, '#fff6dc') for x, y, c in ((1230, 350, '#c8445c'), (1350, 310, '#3a9fb0'), (1470, 390, '#c8445c'), (1550, 310, '#f0c92f'), (1270, 430, '#f0c92f')))
    s += pianta(1250, 80, .6, '#f0c92f') + gr(rett(-50, -34, 100, 34, '#c9a06a', 6) + P('M-50 -18H50', 'none', s='#8a5f3c', w=3) + cer(-22, -38, 12, '#fff') + cer(4, -40, 13, '#e97078') + cer(28, -38, 11, '#8fd0ee'), 1490, 80)
    s += chi(1350, 850, 1.3, (1290, 648, 'presa', 120), (1412, 648, 'presa', 60), t={'cap': 'bruno', 'barba': 'bruno', 'sg': -.5}, ab={'maglia': '#3a78b0', 'grem': '#f6efe0'}) + rett(1150, 690, 450, 210, '#5f9a8c') + ''.join(rett(1164 + k * 110, 712, 98, 176, '#8fc4b6', 4) + rett(1196 + k * 110, 730, 34, 7, '#f6efe0', 3) for k in range(4)) + rett(1134, 668, 466, 26, '#8a5f3c', 5) + gr(ell(0, -4, 60, 12, '#ffffff', s='#b9c6d2', sw=2) + ''.join(pagnotta(a, -10, .5) for a in (-26, 4, 32)), 1350, 668) + mela(1230, 666, 1) + mela(1262, 666, 1, '#8fae3a') + brocca(1480, 668, .9, '#f2b64a') + bicchiere(1540, 668, 1.1, '#f2b64a')
    # tappeto, divano, la sorella con il libro e il fratellino con il tamburo
    s += ell(760, 1070, 660, 120, '#c8445c') + ell(760, 1066, 630, 106, '#f6e3b0') + ell(760, 1064, 560, 88, '#3a9fb0') + ell(760, 1062, 500, 74, '#f6e3b0') + ''.join(cer(760 + math.cos(a) * 594, 1066 + math.sin(a) * 97, 9, ROSSO) for a in [i * .209 for i in range(30)])
    s += ombra(480, 1010, 320, 20, .4) + rett(240, 660, 500, 250, '#3a6fa8', 40) + rett(256, 674, 468, 200, '#4f88c4', 34) + P('M490 684V860', 'none', s='#3a6fa8', w=5) + rett(200, 770, 84, 226, '#3a6fa8', 30) + rett(700, 770, 84, 226, '#3a6fa8', 30) + rett(276, 866, 216, 80, '#6fa3d9', 20) + rett(494, 866, 214, 80, '#6fa3d9', 20) + rett(276, 930, 434, 62, '#3a6fa8', 8) + gr(rett(-44, -44, 88, 88, '#f0c92f', 16) + P('M-30 -30L30 30M30 -30L-30 30', 'none', s='#fff6dc', w=7), 660, 810, 1, 14) + gr(rett(-40, -40, 80, 80, '#e97078', 16) + cuore(0, 4, 1, '#fff'), 320, 816, 1, -10)
    s += chi(470, 1060, 1.3, (434, 906, 'presa', 30), (556, 884, 'aperta', -50), 'seduto', {'taglio': 'lungo', 'cap': 'castano', 'sg': .5}, {'maglia': '#4e8f57', 'pant': '#39566b'}, oggetto=gr(P('M-64 16L-54 -22Q-26 -32 0 -20Q26 -32 54 -22L64 16Q28 6 0 18Q-28 6 -64 16Z', '#fff', s='#c8445c', w=5) + P('M0 -20V18M-44 -10q16 -5 32 0M-46 0q18 -5 34 0M12 -10q16 -5 32 0M12 0q18 -5 36 0', 'none', s='#9fb0c0', w=2.6), 420, 916, .9))
    s += chi(880, 1090, 1.06, (812, 930, 'presa', 40), (948, 926, 'presa', 140), t={'cap': 'castano', 'sg': -.5, 'umore': 'parla', 'sc': 1.2}, ab={'maglia': '#f0a92f', 'pant': '#3a5f86'}, oggetto=tamburo(880, 1090, 1.5) + linea([(806, 912), (858, 1008)], '#c98f58', 9) + cer(860, 1010, 10, '#e3c08e') + linea([(956, 908), (904, 1006)], '#c98f58', 9) + cer(902, 1008, 10, '#e3c08e'))
    s += ''.join(gr(ell(0, 0, 11, 8, c, t='rotate(-20)') + linea([(9, -3), (9, -46)], c, 5) + P('M9 -46q18 4 18 22q-6 -12 -18 -12Z', c), x, y, k, a) for x, y, k, a, c in ((770, 780, 1.1, -10, '#c8445c'), (1000, 800, 1.2, 12, '#3a78b0'), (1060, 900, 1, 20, '#4e8f57'), (1020, 720, .9, 0, '#7a5ba8')))
    # giochi sparsi
    s += gr(ombra(60, 2, 130, 9, .3) + ''.join(rett(k * 62 - 50, -38, 54, 30, c, 6) + cer(k * 62 - 38, -6, 9, '#22262e') + cer(k * 62 - 10, -6, 9, '#22262e') for k, c in enumerate((ROSSO, '#3a78b0', '#f0c92f'))) + rett(-50, -62, 24, 26, '#39414d', 3) + rett(-18, -56, 10, 20, '#39414d', 2), 1160, 1150, 1.15) + gr(P('M-60 0C-64 -40 -30 -60 0 -56C14 -90 50 -100 66 -84L62 -70C48 -72 40 -60 42 -40C44 -16 40 -6 34 0H18L14 -16H-22L-26 0Z', '#4e9a5a') + P('M-60 0Q-90 -6 -100 -30Q-76 -18 -56 -24Z', '#4e9a5a') + ''.join(poli([(a, b), (a + 8, b - 16), (a + 16, b + 1)], '#f0c92f') for a, b in ((-46, -42), (-28, -52), (-8, -57), (10, -66), (22, -82))) + cer(54, -82, 3.4, '#22262e'), 1440, 1130, 1.15) + ''.join(rett(x, y, 46, 42, c, 4) + rett(x, y, 46, 9, chiaro(c, .3), 3) for x, y, c in ((90, 1100, '#3a78b0'), (140, 1100, '#f0c92f'), (116, 1058, '#c8445c'))) + gatto(1060, 1010, 1, '#8a8f99') + pianta(1100, 800, 1.2, '#d9a82e') + gr(rett(-26, -16, 52, 16, '#7a5ba8', 3) + rett(-22, -30, 48, 14, '#3aa0b8', 3), 600, 1150, 1.2) + pallone(330, 1130, 30)
    return documento(s)


def vetrata(x, y, w, h, seme, tema=''):
    """Finestra di chiesa a ogiva con vetri colorati."""
    r, i = random.Random(seme), f'c{len(kit._defs)}'
    d = f'M{n(x)} {n(y + h)}V{n(y + w * .7)}Q{n(x)} {n(y + w * .2)} {n(x + w / 2)} {n(y)}Q{n(x + w)} {n(y + w * .2)} {n(x + w)} {n(y + w * .7)}V{n(y + h)}Z'
    kit._defs.append(f'<clipPath id="{i}"><path d="{d}"/></clipPath>')
    t = ('#c8445c', '#3a78b0', '#f0c92f', '#4e9a5a', '#7a5ba8', '#3aa0b8', '#e0853a', '#8fd0ee', '#f5b8c4')
    p, f = w / 4, ''
    for a in range(-1, 5):
        for b in range(-1, int(h / p) + 2):
            cx, cy = x + a * p + (b % 2) * p / 2, y + b * p * .9
            f += poli([(cx, cy - p * .9), (cx + p / 2, cy), (cx, cy + p * .9), (cx - p / 2, cy)], r.choice(t), s='#3b3f4a', w=2.4)
    return P(d, '#d9cbb0', s='#c2b290', w=20) + f'<g clip-path="url(#{i})">{f}{tema}</g>' + P(d, 'none', s='#3b3f4a', w=5)


def candela(x, y, h=60, c='#fdf6e0'):
    return cer(x, y - h - 12, 26, '#ffe08a', o=.3) + rett(x - 7, y - h, 14, h, c, 2) + rett(x + 2, y - h, 5, h, scuro(c, .14), 2) + P(f'M{x} {y - h - 2}C{x - 9} {y - h - 8} {x - 5} {y - h - 18} {x} {y - h - 27}C{x + 5} {y - h - 18} {x + 9} {y - h - 8} {x} {y - h - 2}Z', '#f59a2e') + ell(x, y - h - 8, 2.6, 5, '#fff3b0')


def prega(x, y, s, t, ab, **k):
    """Persona in piedi con le mani giunte."""
    return chi(x, y, s, (x - 5 * s, y - 178 * s, 'piatta', -84), (x + 5 * s, y - 178 * s, 'piatta', -96), t=t, ab=ab, **k)


def scena_pregare():
    inizia(314)
    s = rett(0, 0, L, 800, sfuma([(0, '#f3e6cb'), (1, '#e6d2ab')]))
    # volta con gli archi, rosone, portone aperto sul paese
    s += P('M0 0H1600V120Q1400 20 1190 190Q1120 20 800 14Q480 20 410 190Q200 20 0 120Z', '#9fc4dc') + ''.join(gr(poli([(0, -9), (2.6, -2.6), (9, 0), (2.6, 2.6), (0, 9), (-2.6, 2.6), (-9, 0), (-2.6, -2.6)], '#fbe9a0'), a, b) for a, b in ((60, 40), (150, 30), (260, 24), (350, 50), (440, 90), (480, 30), (1120, 36), (1180, 110), (1260, 40), (1370, 22), (1450, 34), (1540, 50), (620, 12), (980, 10))) + P('M0 120Q200 20 410 190Q480 20 800 14Q1120 20 1190 190Q1400 20 1600 120', 'none', s='#cdb78a', w=16)
    s += cer(800, 210, 158, '#d3c09a') + cer(800, 210, 142, '#3b3f4a')
    for k in range(12):
        a = k * .5236
        s += gr(P('M0 -40Q-28 -90 0 -134Q28 -90 0 -40Z', ('#c8445c', '#3a78b0', '#f0c92f', '#4e9a5a')[k % 4]) + cer(0, -104, 9, '#ffffff', o=.5), 800, 210, 1, k * 30) + cer(800 + math.cos(a + 1.833) * 122, 210 + math.sin(a + 1.833) * 122, 12, ('#8fd0ee', '#e0853a', '#7a5ba8')[k % 3])
    s += cer(800, 210, 38, '#f5e04a') + gr(P('M0 -26V26M-18 -8H18', 'none', s=ROSSO, w=9), 800, 210)
    s += rett(650, 420, 300, 380, '#8a5f3c', 4) + P('M664 800V560Q664 436 800 434Q936 436 936 560V800Z', sfuma([(0, '#a9dcf2'), (1, '#e9f6fb')])) + P('M664 700Q740 640 800 680T936 670V800H664Z', '#8fb58a') + casetta(690, 740, .5, 190, 2, '#eccb9a', tc=TEGOLE) + casetta(800, 744, .5, 190, 2, '#e5b3a0', tc=TEG2) + cipresso(900, 750, .6) + P('M664 800V560Q664 500 690 470V800Z', '#a4703f') + P('M936 800V560Q936 500 910 470V800Z', '#8a5a32')
    # vetrate, colonne, quadri delle navate
    s += vetrata(70, 210, 130, 330, 3) + vetrata(250, 250, 110, 290, 8) + vetrata(1240, 250, 110, 290, 5) + vetrata(1400, 210, 130, 330, 11)
    for x in (430, 1110):
        s += rett(x, 200, 60, 600, '#e9dcc0') + rett(x + 40, 200, 20, 600, '#cdbb94') + P(f'M{x + 12} 250V740M{x + 26} 250V740', 'none', s='#d3c4a2', w=3) + rett(x - 16, 180, 92, 30, '#d9a82e', 4) + rett(x - 10, 210, 80, 12, '#c2b290') + rett(x - 14, 750, 88, 50, '#c2b290', 3)
    s += gr(rett(-60, -74, 120, 148, '#d9a82e', 6) + rett(-48, -62, 96, 124, '#3f6fa8') + P('M-34 62C-40 0 -26 -40 0 -44C26 -40 40 0 34 62Z', '#2f5590') + testa(0, -22, 8, .3, PELLI[0], '#5f9ad0', 'velo', umore='sereno', chiusi=True, sc=.72) + P('M2 30Q16 26 28 32V60H2Z', '#fff6dc') + testa(14, 18, -8, -.3, PELLI[4], 'biondo', umore='sereno', sc=.5) + cer(0, -22, 27, 'none', s='#f5e04a', w=4) + cer(14, 18, 18, 'none', s='#f5e04a', w=3), 570, 350, 1) + gr(rett(-60, -74, 120, 148, '#d9a82e', 6) + rett(-48, -62, 96, 124, '#b9d9c0') + P('M-26 62V10Q-26 -14 0 -16Q26 -14 26 10V62Z', '#7a5230') + testa(0, -28, 0, 0, PELLI[0], 'bruno', umore='sereno', barba='bruno', sc=.7) + cer(0, -30, 26, 'none', s='#f5e04a', w=4) + uccelli([(-26, -40, .7), (30, -46, .7)], '#5a4a3c'), 1030, 350, 1)
    s += rett(0, 620, 430, 180, '#d3c09a') + rett(1170, 620, 430, 180, '#d3c09a') + ''.join(rett(x, 640, 90, 146, '#e0d0ac', 3) for x in (14, 118, 222, 326, 1184, 1288, 1392, 1496)) + lanterna(545, 560, .9) + lanterna(1055, 560, .9) + rett(520, 560, 50, 8, '#8a5f3c') + rett(1030, 560, 50, 8, '#8a5f3c')
    s += mattonelle(796, '#e9dcc8', '#c98a72') + P('M690 796H910L1090 1200H510Z', '#a8323c') + P('M704 796L540 1200M896 796L1060 1200', 'none', s='#f0c96a', w=8)
    # banchi con persone di ogni età
    def banco(a, b, y):
        return ombra((a + b) / 2, y + 2, (b - a) * .55, 12, .3) + rett(a, y - 128, b - a, 128, '#9a6238') + ''.join(rett(q, y - 110, 66, 96, '#b87a48', 4) for q in range(int(a) + 10, int(b) - 60, 78)) + rett(a - 10, y - 142, b - a + 20, 20, '#c98f58', 5)
    s += prega(150, 950, 1.14, {'taglio': 'caschetto', 'cap': 'bianco', 'anziano': True, 'sg': .3, 'chiusi': True, 'umore': 'sereno'}, {'maglia': '#4a4a55'}) + prega(330, 950, 1.18, {'cap': 'grigio', 'taglio': 'pelato', 'occhiali': True, 'anziano': True, 'sg': .3, 'umore': 'sereno'}, {'maglia': '#4e7a8f'}) + banco(40, 480, 960)
    s += prega(1290, 950, 1.16, {'cap': 'nero', 'pelle': PELLI[5], 'sg': -.3, 'umore': 'sereno', 'chiusi': True}, {'maglia': '#e0a82e'}) + prega(1470, 950, 1.14, {'taglio': 'lungo', 'cap': 'nero', 'pelle': PELLI[2], 'sg': -.3, 'umore': 'sereno'}, {'maglia': '#3aa0b8'}) + banco(1120, 1560, 960)
    s += chi(620, 1120, 1.32, (556, 938, 'piatta', 92), (736, 906, 'presa', 30), t={'cap': 'bruno', 'sg': .3, 'umore': 'sereno'}, ab={'maglia': '#3a5f86', 'pant': '#4a4a55'})
    s += prega(780, 1130, 1.0, {'taglio': 'coda', 'cap': 'biondo', 'sg': .2, 'sc': 1.16, 'chiusi': True, 'umore': 'sereno'}, {'maglia': '#e97078', 'gonna': '#39566b'})
    s += prega(960, 1120, 1.34, {'taglio': 'coda', 'cap': 'castano', 'sg': -.3, 'umore': 'sereno'}, None, div='divisa')
    # candele accese in primo piano, fiori, libro dei nomi da ricordare
    s += ombra(230, 1180, 230, 14, .35) + rett(40, 1094, 380, 20, '#8a6a3a', 4) + rett(70, 1140, 320, 18, '#8a6a3a', 4) + linea([(60, 1100), (50, 1180)], '#6a4f28', 9) + linea([(400, 1100), (410, 1180)], '#6a4f28', 9) + ''.join(candela(74 + k * 52, 1094, 44 + (k * 17) % 34) for k in range(7)) + ''.join(candela(100 + k * 64, 1140, 22 + (k * 11) % 14, '#e97078' if k % 2 else '#8fd0ee') for k in range(5))
    s += ombra(1260, 1180, 90, 12, .35) + P('M1240 1180L1250 1060H1270L1280 1180Z', '#8a5f3c') + poli([(1180, 1066), (1200, 1000), (1320, 1000), (1340, 1066)], '#a4703f') + P('M1192 1056L1208 1008Q1234 1000 1260 1010Q1286 1000 1312 1008L1328 1056Q1292 1048 1260 1060Q1228 1048 1192 1056Z', '#fffdf6') + P('M1260 1010V1060M1218 1022h28M1214 1034h30M1274 1022h28M1276 1034h32', 'none', s='#9fb0c0', w=3) + gr(P('M-40 0L-50 -66H50L40 0Z', '#3a78b0') + rett(-54, -76, 108, 16, '#8fb5cf', 5), 1470, 1170) + mazzo(1470, 1100, 1.9, 0, ('#ffffff', '#f5d742', '#ffffff', '#e97078'), '#4f8b42')
    return documento(s)


SCENE = {'opera-affamati': scena_affamati, 'opera-assetati': scena_assetati, 'opera-ignudi': scena_ignudi, 'opera-pellegrini': scena_pellegrini, 'opera-infermi': scena_infermi, 'opera-carcerati': scena_carcerati, 'opera-morti': scena_morti,
         'opera-dubbiosi': scena_dubbiosi, 'opera-ignoranti': scena_ignoranti, 'opera-peccatori': scena_peccatori, 'opera-afflitti': scena_afflitti, 'opera-offese': scena_offese, 'opera-moleste': scena_moleste, 'opera-pregare': scena_pregare}
