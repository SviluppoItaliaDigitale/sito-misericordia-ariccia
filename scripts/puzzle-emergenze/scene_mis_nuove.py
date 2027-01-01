"""Le diciassette scene aggiunte il 01/01/2027 al puzzle della Misericordia di Ariccia: primo soccorso, servizi e calamità.
Stessi pezzi e stesse divise di scene_misericordia.py. Le manovre le fanno sempre adulti; il bambino chiama aiuto.
Ogni consiglio sta in ente/pacchetto.js con la fonte letta."""
import sys
from pathlib import Path

sys.path.append(str(Path(__file__).resolve().parent))
import scene_misericordia as base  # noqa: E402
import ambulanza_misericordia as mezzo  # noqa: E402
from scene_misericordia import *  # noqa: E402,F403

ROSSO, VERDE = '#c9202a', '#14864f'
BIMBO = {'sc': 1.15}
CIANO = mezzo.CIANO


# ---- pezzi comuni a queste scene
def giacca(x, y, s=1, t=None, extra=None, anca=(0, -140), collo=(0, -232), mezzo='', **k):
    """Volontario con la giacca ciano in alto e gialla in basso, come nelle foto attivita-13 e attivita-16."""
    dx, dy = collo[0] - anca[0], collo[1] - anca[1]
    d = math.hypot(dx, dy)
    px, py = -dy / d, dx / d

    def b(t_, l):
        return anca[0] + dx * t_ + px * l, anca[1] + dy * t_ + py * l
    g = poli([b(-.07, -27), b(.2, -25.2), b(.45, -26.5), b(.45, 26.5), b(.2, 25.2), b(-.07, 27)], '#f4d21f') + poli([b(-.07, 12), b(.45, 12), b(.45, 26.5), b(.2, 25.2), b(-.07, 27)], '#d9b514', o=.6)
    g += banda(b(.4, 0), b(.5, 0), .5, 54, 8, '#dfe5ec') + banda(b(.04, 0), b(.14, 0), .5, 52, 8, '#dfe5ec') + linea([b(-.05, 0), b(.95, 0)], '#0f5f8a', 1.6)
    ab = {'maglia': '#1f93cf', 'pant': '#1c86bd', 'fasce': '#cfd8e2', 'solobraccia': True, 'colletto': '#f4d21f', 'scarpe': '#23262e', 'zip': False}
    return persona(x, y, s, abito={**ab, **(extra or {})}, t=t or {}, anca=anca, collo=collo, mezzo=g + mezzo, **k)


def siede(x, y, s=1, t=None, abito=None, **k):
    """Persona seduta vista di fronte: il sedile è a 62 unità da terra."""
    k.setdefault('gs', ((-26, -60), (-24, -12), 0, -1))
    k.setdefault('gd', ((26, -60), (26, -12), 0, 1))
    k.setdefault('bs', ((-44, -108), (-32, -74), 'piatta', 72, -1))
    k.setdefault('bd', ((44, -108), (32, -74), 'piatta', 108, 1))
    return persona(x, y, s, anca=(0, -66), collo=k.pop('collo', (0, -158)), t=t or {}, abito=abito or {}, **k)


def orologio(x, y, r=46, c='#8a5f3c', ore=(0, -.6), minuti=(.4, .2)):
    return cer(x, y, r, c) + cer(x, y, r * .84, '#fffdf6') + ''.join(cer(x + math.cos(k * .5236) * r * .7, y + math.sin(k * .5236) * r * .7, r * .055, '#39414d') for k in range(12)) + linea([(x, y), (x + ore[0] * r, y + ore[1] * r)], '#39414d', r * .09) + linea([(x, y), (x + minuti[0] * r, y + minuti[1] * r)], '#39414d', r * .09)


def chiama(x, y, s, t, abito, **k):
    """Adulto al telefono con il 112."""
    return persona(x, y, s, t={'umore': 'parla', **t}, abito=abito, bs=((-54, -196), (-33, -246), 'presa', -74, 1), tra=telefono(-31, -262, .86, -8), **k)


def nuvoletta(x, y, s=1, testo='112'):
    """Fumetto con il numero da chiamare; la punta è in basso."""
    return gr(P('M-96 -66H96Q118 -66 118 -44V22Q118 44 96 44H30L4 78L-16 44H-96Q-118 44 -118 22V-44Q-118 -66 -96 -66Z', '#fff', s=BLU, w=7, giunti='round') + scritta(testo, 0, 22, 84, ROSSO), x, y, s)


def panno(x, y, s=1, c='#3f7f9f', rot=0):
    """Giacca piegata."""
    return gr(rett(-44, -24, 88, 26, scuro(c, .2), 10) + rett(-44, -26, 88, 20, c, 9) + P('M-34 -16h58M-20 -8h56', 'none', s=scuro(c, .3), w=2.6, cap='round'), x, y, s, rot)


def vaso(x, y, c=ROSSO, f='#f5d742', s=1):
    return ombra(x, y, 34 * s, 7 * s, .3) + gr(P('M-30 -44H30L22 0H-22Z', c) + P('M10 -44H30L22 0H6Z', scuro(c, .2)) + chioma(0, -66, 34, '#5c9a48', 8) + ''.join(cer(a, b, 6, f) + cer(a, b, 2.4, '#fff') for a, b in ((-20, -74), (4, -90), (22, -66), (-4, -58))), x, y, s)


def cassetta(x, y, s=1):
    """Cassetta di primo soccorso chiusa, verde con la croce bianca (segnale ISO 7010 E003)."""
    return gr(ombra(0, 2, 58, 8, .35) + P('M-16 -66q0 -16 16 -16t16 16', 'none', s='#0a4f2f', w=7) + rett(-52, -68, 104, 70, '#0d6b3f', 9) + rett(-52, -68, 104, 58, VERDE, 9) + P('M-7 -60h14v15h15v14h-15v15h-14v-15h-15v-14h15Z', '#fff'), x, y, s)


def rotella(x, y, r):
    """Ruota grande di carrozzina."""
    return cer(x, y, r, 'none', s='#22262e', w=r * .13) + cer(x, y, r * .82, 'none', s='#9aa6b3', w=r * .05) + P(''.join(f'M{n(x)} {n(y)}L{n(x + math.cos(a) * r * .94)} {n(y + math.sin(a) * r * .94)}' for a in [i * .5236 for i in range(12)]), 'none', s='#aab5c0', w=1.8) + cer(x, y, r * .16, '#39414d')


def in_carrozzina(x, y, s=1, t=None, abito=None, c=ROSSO, flip=False, **k):
    """Persona che usa la carrozzina, di tre quarti verso destra; (x, y) è a terra sotto la ruota grande."""
    f = ombra(16, 2, 92, 12, .4) + rotella(-8, -50, 48)
    f += linea([(-44, -76), (-52, -168)], '#39414d', 6) + linea([(-52, -166), (-70, -170)], '#22262e', 8) + rett(-50, -160, 15, 82, c, 6) + linea([(-40, -74), (40, -74), (62, -16)], '#39414d', 6) + rett(-42, -84, 84, 13, scuro(c, .15), 5)
    f += persona(0, 0, 1, anca=(-20, -86), collo=(-20, -178), ombrina=False, t=t or {}, abito=abito or {}, gs=((24, -84), (48, -28), 0, 1), gd=((34, -78), (62, -26), 0, 1), **k)
    f += rett(44, -16, 46, 7, '#39414d', 3) + cer(56, -12, 12, '#22262e') + cer(56, -12, 5, '#c8ced6') + linea([(-34, -106), (28, -106), (30, -78)], '#39414d', 5) + rotella(2, -48, 50)
    return gr(f, x, y, s, flip=flip)


def dito(pt, w, c):
    """Dito che piega nei punti dati, con il bordo: si distingue anche accostato agli altri."""
    return linea(pt, scuro(c, .34), w + 1.5) + linea(pt, c, w)


def profilo(x, y, rot=0, sc=1, pelle='#e9c3a2', cap='bruno', bocca=True):
    """Testa di profilo verso destra, raggio circa 25: si vede quando il busto è piegato in avanti."""
    h, om = CAPELLI.get(cap, cap), scuro(pelle, .25)
    d = P('M-6 -26C14 -29 23 -18 22 -7L30.5 5.5Q31 9.5 23.5 9.5L25 14L21.5 16L24 19.5Q24 28 12 28L0 25C-18 22 -27 8 -26 -6C-25 -19 -17 -25 -6 -26Z', pelle, s=om, w=1.8, giunti='round')
    d += P('M18 -18C10 -34 -22 -36 -28 -10C-30 6 -24 16 -16 21L-9 8L-8 -6Q4 -8 8 -15Q13 -18 18 -18Z', h) + ell(-5, 3, 5, 7, pelle, s=om, sw=1.6) + P('M-6 0q4 2 1 6', 'none', s=om, w=1.4)
    d += ell(14, -2, 2.6, 3.8, '#2b2430') + cer(15, -3.4, 1, '#fff') + P('M9 -10q5 -4 10 -1', 'none', s=scuro(h, .1), w=2.2, cap='round')
    return gr(d + (P('M23 14Q15 11 14.5 16Q17 20 22.5 18Z', '#7c2530') if bocca else ''), x, y, sc, rot)


def piegato(c='#9db4c6', pelle='#e9c3a2', cap='#a98a70', capo=True):
    """Busto di profilo piegato in avanti verso destra, con la testa in basso: la schiena è in alto a sinistra, il petto in basso a destra. Misure 1:1 nella scena."""
    b = P('M34 -46L66 -60L84 -26L52 -4Z', pelle, s=scuro(pelle, .25), w=2) + P('M-88 130V96C-92 24 -66 -48 -2 -70Q34 -80 50 -56L58 -14C44 22 26 36 18 96V130Z', scuro(c, .22)) + P('M-82 130V96C-84 26 -60 -42 0 -63Q30 -72 44 -52L49 -17C34 18 14 34 6 96V130Z', c)
    return b + P('M-60 30q34 -16 72 4M-48 -6q34 -18 74 0', 'none', s=scuro(c, .2), w=3, cap='round') + (profilo(84, -48, 40, 1.5, pelle, cap) if capo else '')


def stringe_naso(x, y, sc=1, rot=22, pelle=PELLI[0], cap='bruno'):
    """Testa di profilo inclinata in avanti. Pollice dal lato di chi guarda e indice dall'altra parte stringono la punta molle del naso; le altre tre dita sono piegate. Polso in (46, 41) nel sistema della testa."""
    h, om = CAPELLI[cap], scuro(pelle, .34)
    # dietro al viso: l'indice, che spunta oltre la punta del naso
    d = dito([(46, 25), (47, 15.5), (43.4, 9), (35.6, 5.6)], 4.6, pelle)
    d += P('M-6 -26C14 -29 23 -19 22.4 -8Q25.4 -2.4 33.4 3.4Q36.6 7.4 32.6 10Q28.6 11.8 23.8 11L25 14.6L21.8 16.8L24 20Q24 28 12 28L0 25C-18 22 -27 8 -26 -6C-25 -19 -17 -25 -6 -26Z', pelle, s=scuro(pelle, .28), w=1.6, giunti='round')
    d += P('M21 -14C13 -36 -24 -38 -29 -10C-31 5 -26 17 -18 19.6Q-11.6 19 -10 9L-9 -5Q4 -7 9 -15Q15 -18 21 -14Z', h)
    d += ell(-5, 3, 5, 7, pelle, s=scuro(pelle, .28), sw=1.5) + P('M-6 0q4 2 1 6', 'none', s=scuro(pelle, .3), w=1.3, cap='round') + ell(8, 11, 4.6, 3.2, '#e0605a', o=.26)
    d += ell(14, .6, 2.5, 3.3, '#2b2430') + cer(15, 1.4, .8, '#fff') + P('M10.6 -1.6Q14 -4 17.4 -1.6', 'none', s=scuro(pelle, .42), w=1.5, cap='round') + P('M9 -7.6Q13 -11.6 18.6 -11', 'none', s=scuro(h, .1), w=2.2, cap='round') + P('M23.4 16.6Q19.6 16.2 17.2 17.8', 'none', s=misto(pelle, '#a02c2c', .6), w=1.8, cap='round')
    # mano che arriva da sotto: palmo, tre dita piegate, pollice davanti
    d += P('M37 24Q40 20.6 45.6 21.4Q52.6 23 53 30L51.6 41Q50 45 45 44.4L40 42.6Q35.6 39.6 36 33Z', pelle, s=om, w=1.5, giunti='round')
    d += ''.join(dito([(46.4, q), (38 + k * .8, q - .4)], 4.5, pelle) for k, q in ((2, 39.4), (1, 34.8), (0, 30.2)))
    d += dito([(44.6, 26.2), (36.4, 20.6), (28.6, 10.4)], 4.8, pelle)
    return gr(d, x, y, sc, rot)


def rubinetto(x, y, s=1, acqua=120):
    f = P('M-4 0V-54Q-4 -86 30 -86Q62 -86 62 -58V-48', 'none', s='#8793a0', w=15, cap='butt') + P('M-7 0V-54Q-7 -90 30 -90', 'none', s='#dfe6ec', w=4) + rett(-20, -8, 32, 12, '#697581', 3) + rett(-30, -40, 24, 9, '#aab5c0', 4)
    if acqua:
        f += P(f'M55 -48h15l4 {acqua}h-23Z', '#8fd0ee', o=.9) + P(f'M60 -44v{acqua - 10}M67 -40v{acqua - 20}', 'none', s='#fff', w=2.4, o=.8)
    return gr(f, x, y, s)


# ---- primo soccorso
def scena_disostruzione():
    inizia(211)
    s = stanza('#f6f3e2', '#eadfb9', '#9dbf9a', pavimento(780, '#c79a6a'), 780)
    f = cielo('#9fd3f0', '#e3f3fa') + nuvola(140, 190, .7) + monti(400, 100, '#8fb58a', 90, 4, 600) + cupola(190, 466, .8) + albero(330, 470, .7)
    s += finestrone(60, 120, 300, 310, f, VERDE)
    # schermo: che cosa si impara
    s += rett(470, 50, 680, 400, '#39414d', 8) + rett(484, 64, 652, 372, '#fbfdff') + rett(484, 64, 652, 62, VERDE) + scritta('QUANDO QUALCUNO SOFFOCA', 810, 108, 36, '#ffffff', largo=590)

    def ic(x, c, d, tx):
        return rett(x - 66, 150, 132, 196, chiaro(c, .86), 12, s=c, sw=4) + gr(d, x, 232) + scritta(tx, x, 396, 26, c, largo=140)
    s += ic(570, AZZ, testa(-10, -4, 0, .6, umore='parla', sc=1.3) + P('M44 -2q16 -6 30 0M46 14q14 0 24 8M44 -18q12 -10 22 -12', 'none', s=AZZ, w=5, cap='round', t='translate(-10 12) scale(.85)'), 'TOSSIRE') + ic(730, ROSSO, scritta('112', 0, 16, 56, ROSSO), 'CHIAMARE')
    s += ic(890, BLU, gr(piegato('#8fb0d8', '#e6b088', 'bruno') + linea([(-84, -84), (-58, -66)], scuro(BLU, .1), 26) + mano(-50, -58, 28, 'piatta', '#f2c6a0', 2.3, -1) + linea([(110, 74), (76, 40)], scuro(BLU, .1), 26) + mano(68, 33, 200, 'piatta', '#f2c6a0', 2.1, 1), -8, 12, .56), '5 COLPI') + ic(1050, '#8a5f3c', P('M-40 92C-46 40 -46 -20 -34 -60Q0 -76 34 -60C46 -20 46 40 40 92Z', '#d9c3a4') + P('M-26 -8Q-8 -4 0 -22Q8 -4 26 -8', 'none', s='#a98a66', w=4, cap='round') + cer(0, 56, 4.5, '#8a5f3c') + linea([(-52, 2), (-30, 18)], BLU, 17) + linea([(52, 2), (30, 18)], BLU, 17) + mano(22, 22, 176, 'presa', '#e6b088', 1.5, 1) + mano(-28, 20, 8, 'piatta', '#f2c6a0', 1.6, -1) + P('M36 84q16 -12 12 -36m-9 7l9 -9l9 7', 'none', s=ROSSO, w=5, cap='round'), '5 SPINTE')
    s += quadro(1240, 70, 180, 160, gr(stemma(128), 1330, 150)) + orologio(1510, 140, 54) + quadro(1230, 270, 150, 120, rett(1242, 282, 126, 96, '#dff0e6') + gr(cassetta(0, 0, .8), 1305, 364)) + rett(1420, 330, 170, 12, '#a4703f', 3) + ''.join(rett(1432 + k * 18, 330 - a, 16, a, c, 2) for k, (a, c) in enumerate(((58, ROSSO), (50, '#1f7fc0'), (62, '#4e8f57'), (46, '#f0d24a')))) + vaso(1550, 330, '#3a78b0', '#e04848', .62)
    s += radiatore(20, 764, 170, 130) + pianta(440, 800, 1.3, '#3a78b0') + libreria(1420, 800, 170, 330, 4)
    # chi guarda
    s += persona(280, 920, 1.24, t={'cap': 'grigio', 'occhiali': True, 'sg': .5, 'umore': 'attento'}, abito={'maglia': '#8a7a5c', 'pant': '#33476b'}, bs=((-46, -184), (-16, -154), 'presa', 20, 1), bd=((46, -184), (16, -150), 'presa', 160, -1), tra=rett(-28, -178, 52, 38, '#fff', 2, s='#9fb0c0', sw=2) + P('M-18 -166h32M-18 -156h22', 'none', s='#8793a0', w=3))
    s += persona(560, 900, 1.22, t={'taglio': 'ricci', 'cap': 'nero', 'sg': .5, 'pelle': PELLI[3], 'umore': 'attento'}, abito={'maglia': '#d9ae33', 'pant': '#5a6b7c', 'pelle': PELLI[3]})
    s += persona(1100, 900, 1.22, t={'taglio': 'lungo', 'cap': 'castano', 'sg': -.5, 'umore': 'attento'}, abito={'maglia': '#b55a72', 'gonna': '#39566b'}, bs=((-46, -186), (-24, -158), 'presa', 10, 1))
    s += persona(1330, 930, 1.26, t={'cap': 'biondo', 'barba': 'biondo', 'sg': -.5, 'umore': 'attento'}, abito={'maglia': '#4e8f57', 'pant': '#33476b'}, bs=((-48, -184), (-52, -142), 'piatta', 92, 1))
    # istruttore: una mano sostiene il petto, l'altra colpisce fra le scapole del manichino piegato in avanti
    k = 1.5
    w = lambda a, b: ((a - 870) / k, (b - 930) / k)  # noqa: E731  (dalla scena alla persona)
    s += vol(870, 930, k, {'sg': -.1, 'cap': 'nero', 'umore': 'attento', 'pelle': PELLI[1]}, {'pelle': PELLI[1]}, True, bs=(w(764, 634), w(806, 652), 'piatta', 28, -1), bd=(w(1000, 712), w(906, 762), 'piatta', 194, 1), tra=gr(piegato(capo=False), *w(842, 716), 1 / k), davanti=profilo(*w(926, 668), 40, 1, cap='#a98a70'))
    s += ell(820, 1146, 620, 46, '#1f6fb0', o=.3) + ombra(820, 1106, 300, 16, .4) + rett(600, 826, 440, 276, '#1f6fa8') + P(''.join(f'M{x} 850q-8 120 2 250' for x in range(650, 1040, 64)), 'none', s='#175a8a', w=5) + rett(586, 806, 468, 24, '#3a8ac2', 5) + gr(scritta('SCUOLA DI SOCCORSO', 0, 0, 30, '#ffffff', largo=340), 820, 980) + gr(rett(-34, -12, 68, 14, '#fff', 3) + rett(-34, -12, 68, 5, ROSSO), 660, 806) + gr(cassetta(0, 0, .62), 990, 808)
    s += giacca(1510, 1130, 1.44, {'taglio': 'coda', 'cap': 'rosso', 'sg': -.5}, None, bs=((-50, -188), (-66, -150), 'presa', 140, 1), bd=((44, -186), (20, -152), 'presa', 170, -1), tra=rett(-44, -182, 70, 50, '#39414d', 4) + rett(-38, -177, 58, 40, '#fff') + P('M-32 -168h38M-32 -158h26M-32 -148h34', 'none', s='#8793a0', w=3))
    s += persona(110, 1150, 1.4, t={'taglio': 'velo', 'cap': '#1f7fc0', 'sg': .5, 'pelle': PELLI[1]}, abito={'maglia': '#8a7a5c', 'gonna': '#33476b', 'pelle': PELLI[1]}, bd=((48, -184), (52, -140), 'piatta', 88, -1))
    s += sedia(430, 1100, 1.35, AZZ) + cassetta(330, 1160, 1.15) + gr(rett(-56, -12, 112, 14, '#fff', 3, s='#9fb0c0', sw=2) + P('M-40 -5h60', 'none', s=AZZ, w=4), 700, 1158, 1.1, -7) + gr(linea([(-30, 0), (26, 0)], ROSSO, 8) + P('M26 -4l11 4l-11 4Z', '#e9c49a'), 910, 1168, 1.2, 14) + sedia(1250, 1120, 1.35, AZZ, True)
    return documento(s)


def scena_ferita():
    inizia(221)
    s = cielo('#8fd0f2', '#eaf6fb') + nuvola(90, 110, 1.1) + nuvola(980, 90, 1.2) + nuvola(600, 60, .7) + uccelli([(800, 130, 1), (846, 108, .8), (1100, 215, 1), (1136, 196, .8), (1066, 190, .7)]) + aquilone(1330, 110, 1, '#1f7fc0', '#f5e04a') + sole(96, 226, 36) + mongolfiera(300, 222, .95, ROSSO, '#ffffff') + aereo(530, 226, .95) + nuvola(670, 236, .6) + nuvola(880, 262, .75) + nuvola(1470, 226, .8) + monti(420, 150, '#9dbac8', 190, 7) + monti(450, 90, '#82a98a', 140, 9) + ''.join(casetta(x, 462, .42, 190, p, c, tc=TEGOLE) for x, p, c in ((690, 2, '#eccb9a'), (790, 1, '#e5b3a0'), (1390, 2, '#f0e2c2'), (1490, 1, '#eccb9a'))) + ''.join(cipresso(x, 470, .5) for x in (650, 900, 1060, 1350))
    s += P('M-20 455H1620V1220H-20Z', '#8fc45c') + prato(480, 720, '#8fc45c', 26)
    s += casa(60, 760, 470, 4, '#f0dcae', TEGOLE, '#3f6f86', 0, 4) + rett(300, 668, 130, 12, '#a84f40', 3)
    # orto, stendino, altalena
    s += linea([(700, 690), (700, 500)], '#8a5f3c', 9) + linea([(1060, 690), (1060, 500)], '#8a5f3c', 9) + P('M700 512Q880 546 1060 512', 'none', s='#e9eef3', w=4)
    s += ''.join(P(f'M{x} {y}h{w}l4 {h}q{-w / 2} 10 {-w - 8} 0Z', c) + P(f'M{x + w * .3} {y + 6}v{h - 10}', 'none', s=scuro(c, .15), w=3) + rett(x + 3, y - 8, 5, 14, '#d9a441') + rett(x + w - 8, y - 8, 5, 14, '#d9a441') for x, y, w, h, c in ((726, 522, 74, 96, '#f4f6f8'), (820, 530, 52, 64, ROSSO), (890, 532, 70, 104, '#8fc4e8'), (982, 524, 56, 70, '#f0d24a')))
    s += albero(1230, 700, 1.25, '#4f8b42') + staccionata(1090, 1600, 640, 60, '#d9b98a') + ''.join(cespuglio(x, 720, 1, '#5c9a48', c) for x, c in ((1390, '#e04848'), (1500, '#ffffff'), (600, '#f5d742')))
    s += ''.join(rett(x, 742, 150, 34, '#7a5638', 6) + ''.join(P(f'M{x + 18 + k * 28} 746q-14 -24 -4 -38q6 14 4 38q2 -26 14 -34q2 20 -14 34', c) for k in range(5)) for x, c in ((690, '#4e8f57'), (870, '#63a860'), (1050, '#3f7a3c')))
    s += P('M-20 800C300 770 420 840 700 850S1300 800 1620 850V1000C1200 960 900 1010 600 1000S200 940 -20 960Z', '#e3d1a6', o=.9) + erba(0, 1000, 1600, 1196, 90, '#5f9a44', ('#ffffff', '#f2a9c0', '#f5d742')) + erba(600, 790, 1600, 850, 24, '#5f9a44', ('#fff',))
    # fontanella del giardino e monopattino
    s += ombra(330, 1010, 90, 12, .35) + rett(286, 800, 78, 210, '#c9b694', 6) + rett(340, 800, 24, 210, '#a8966f', 6) + rett(276, 786, 98, 20, '#ded0b0', 5) + rubinetto(372, 890, .6, 130) + P('M360 960H470L452 1012H378Z', '#8a9aa8') + ell(415, 962, 54, 9, '#8fd0ee')
    s += gr(ombra(60, 2, 90, 9, .35) + linea([(0, -14), (120, -14)], '#3a78b0', 11) + linea([(118, -14), (96, -150)], ROSSO, 9) + linea([(76, -150), (122, -154)], '#22262e', 9) + ruota(0, -12, 15) + ruota(126, -12, 15), 90, 1150, 1.25)
    # bambino seduto sulla panchina con il ginocchio sbucciato; l'adulto, con i guanti, mette il cerotto
    s += panchina(560, 1060, 380, '#9a6a42', 1.15)
    pel = PELLI[0]
    bimbo = persona(0, 0, 1, anca=(0, -76), collo=(-2, -166), t={'cap': 'rosso', 'sg': .5, 'umore': 'attento', **BIMBO}, abito={'maglia': '#3a78b0', 'manica': 'corta', 'pant': pel, 'scarpe': '#f4f6f8'}, gs=((-22, -64), (-20, -12), 0, -1), gd=((50, -84), (70, -24), 0, 1), bs=((-46, -112), (-54, -74), 'piatta', 92, 1), bd=((40, -116), (20, -88), 'piatta', 130, 1), mezzo=caps((-12, -78), (-20, -70), 30, 29, '#39566b') + caps((12, -78), (38, -83), 30, 29, '#39566b'))
    s += gr(bimbo + P('M44 -92l7 6M48 -94l7 6M52 -95l6 5', 'none', s='#c4453f', w=2, cap='round'), 760, 1072, 1.26)
    s += persona(1010, 1100, 1.36, t={'taglio': 'coda', 'cap': 'castano', 'sg': -.6}, abito={'maglia': '#4e8f57', 'pant': '#5a4a3c', 'guanti': '#8fc4e8'}, anca=(6, -78), collo=(-8, -168), gs=((-38, -66), (-30, -12), 0, -1), gd=((44, -30), (70, -10), 0, 1), bs=((-78, -136), (-122, -98), 'piatta', 168, 1), bd=((16, -116), (-58, -90), 'presa', 172, 1), davanti=gr(rett(-24, -9, 48, 18, scuro('#f2c9a0', .25), 9) + rett(-22, -7.5, 44, 15, '#f6dcb8', 8) + rett(-9, -7.5, 18, 15, '#fffaf0'), -140, -104, .92, -24))
    s += gr(cassetta_aperta(0, 0), 1240, 1150, .78) + gr(rett(-24, -18, 48, 20, '#f4f6f8', 4, s='#b9c6d2', sw=2) + rett(-24, -18, 48, 7, AZZ), 1090, 1150) + persona(1440, 1080, 1.06, t={'taglio': 'caschetto', 'cap': 'nero', 'sg': -.5, 'umore': 'attento', **BIMBO}, abito={'maglia': '#f0c92f', 'pant': '#33476b'}, bs=((-46, -186), (-30, -154), 'presa', 10, 1), bd=((44, -186), (12, -156), 'presa', 170, -1), tra=gr(bottiglia_acqua(), -8, -118, .5)) + cane(1545, 1170, 1, flip=True, pett=None, c='#8a6a4a')
    s += farfalla(560, 830, '#f5d742', 1.3) + farfalla(1180, 760, '#ffffff', 1.1) + gr(cer(0, 0, 34, '#fff') + P('M0 -14L13 -4L8 11H-8L-13 -4ZM0 -34V-14M32 -10L13 -4M20 27L8 11M-20 27L-8 11M-32 -10L-13 -4', '#22262e', s='#22262e', w=3), 520, 1160)
    return documento(s)


def scena_naso():
    inizia(231)
    s = stanza('#eaf3fb', '#cfe0f0', '#e7c77a', pavimento(780, '#d2a56f'), 780)
    # aula: lavagna, cartellone, lavori appesi
    s += rett(430, 70, 720, 360, '#a4703f', 8) + rett(446, 86, 688, 328, '#2f6b55') + scritta('BUONGIORNO!', 640, 150, 44, '#f4f6ee') + P('M480 400h640', 'none', s='#8a5f3c', w=14) + P('M520 250q60 -70 120 0t120 0', 'none', s='#f0d24a', w=7, cap='round') + sole(1040, 180, 34) + P('M860 380V290L930 236L1000 290V380ZM910 380V330H950V380', 'none', s='#f4f6ee', w=7, giunti='round') + scritta('3 + 4 = 7', 620, 350, 50, '#f2a9c0') + rett(700, 392, 44, 12, '#f4f6f8', 3) + rett(760, 392, 30, 12, '#f0d24a', 3)
    f = cielo('#9fd3f0', '#e3f3fa') + nuvola(1330, 200, .7) + monti(390, 90, '#8fb58a', 90, 6, 600) + albero(1310, 470, .75) + casa(1400, 470, 110, 2, '#e5b3a0', TEG2, col=2)
    s += finestrone(1240, 120, 290, 310, f, '#c8444c')
    s += linea([(0, 80), (380, 110)], '#8793a0', 3) + ''.join(gr(rett(-44, 0, 88, 110, '#fff', 2, s='#c3ccd6', sw=2) + d + rett(-5, -10, 10, 18, '#d9a441'), x, y, 1, r) for x, y, r, d in ((70, 92, -3, chioma(0, 44, 24, '#5c9a48') + rett(-4, 62, 8, 30, '#7a5638')), (190, 100, 3, P('M-30 90V50L0 26L30 50V90Z', '#c8444c') + rett(-8, 62, 16, 28, '#f0d24a')), (310, 108, -2, cer(0, 50, 20, '#f5d742') + P('M-34 90q34 -30 68 0Z', '#3a78b0'))))
    s += rett(30, 300, 330, 210, '#c9a06a', 4) + rett(42, 312, 306, 186, '#e6cfa0') + ''.join(gr(rett(-40, -32, 80, 64, c, 2) + cer(0, -30, 5, ROSSO) + d, x, y, 1, r) for x, y, r, c, d in ((98, 362, -5, '#fff8c9', P('M-24 -8h48M-24 6h36', 'none', s='#8793a0', w=4)), (196, 372, 4, '#cfe9f7', cer(0, 4, 16, '#f2a9c0')), (292, 360, -3, '#dff0d6', P('M-20 16L0 -16L20 16Z', '#4e8f57')), (120, 452, 3, '#f9d6d6', P('M0 20C-26 0 -22 -18 -10 -18C-3 -18 0 -12 0 -8C0 -12 3 -18 10 -18C22 -18 26 0 0 20Z', ROSSO)), (240, 454, -4, '#fff', scritta('ABC', 0, 12, 30, BLU))))
    s += orologio(395, 190, 32, BLU)
    s += libreria(20, 800, 250, 250, 3) + pianta(330, 800, 1.1, '#3a78b0') + gr(rett(-44, -150, 88, 150, '#8fa9bd', 6) + ''.join(rett(-36, -142 + k * 46, 72, 38, c, 3) for k, c in enumerate((ROSSO, '#f0d24a', '#3a78b0'))), 1500, 800) + gr(cer(0, -34, 34, '#3a84c4') + P('M-30 -46q16 -14 30 -4t26 -2M-28 -20q18 10 34 2', 'none', s='#8fc45c', w=12, cap='round') + P('M-38 -60A44 44 0 0 1 30 -4', 'none', s='#8a5f3c', w=5) + rett(-20, 0, 40, 8, '#8a5f3c', 3), 1500, 642)
    s += rett(420, 462, 660, 16, '#a4703f', 4) + ''.join(cer(x, 482, 6, '#697581') + d for x, d in ((470, gr(P('M-10 0L-34 20L-40 120H40L34 20L10 0Z', '#3a78b0') + P('M0 6V118', 'none', s='#f4f6f8', w=3), 470, 486)), (580, gr(P('M-30 30Q0 -50 30 30', 'none', s='#7a4a2c', w=6) + rett(-36, 30, 72, 66, '#f0d24a', 8), 580, 484)), (700, gr(P('M-10 0L-34 20L-38 130H38L34 20L10 0Z', ROSSO) + P('M0 6V128', 'none', s='#f4f6f8', w=3) + rett(-28, 80, 20, 24, scuro(ROSSO, .2)), 700, 486)), (830, gr(P('M-8 0Q-26 60 -14 150H6Q-8 60 8 0Z', VERDE) + P('M-18 120h22M-19 134h22', 'none', s='#fff', w=5), 830, 486)), (950, gr(P('M-10 0L-36 22L-42 104H42L36 22L10 0Z', '#f2a9c0') + cer(0, 50, 6, '#fff') + cer(0, 76, 6, '#fff'), 950, 486)), (1040, gr(P('M-26 26Q0 -40 26 26', 'none', s='#175f92', w=6) + rett(-32, 26, 64, 74, '#1f7fc0', 10) + rett(-22, 56, 44, 34, '#175f92', 5), 1040, 484))))
    # banchi in fondo con due compagni
    for x, c, t in ((430, '#c8444c', {'cap': 'nero', 'sg': .5, 'pelle': PELLI[4]}), (1330, '#d9607a', {'taglio': 'coda', 'cap': 'biondo', 'sg': -.5})):
        s += persona(x, 930, .98, t={**t, 'umore': 'attento', **BIMBO}, abito={'maglia': c, 'pelle': t.get('pelle', PELLI[0])}) + tavolo(x - 110, 960, 220, 96, '#d9b27a', 12) + gr(rett(-30, -10, 60, 10, '#fff', 2) + rett(-30, -14, 28, 6, ROSSO) + linea([(44, -6), (74, -10)], '#f0d24a', 6), x - 20, 864)
    # il bambino seduto di profilo, testa in avanti, stringe il naso; la maestra gli porge un fazzoletto
    s += sedia(742, 1150, 2.1, AZZ)
    # busto in avanti, gomito verso la coscia, polso sotto il livello del naso
    s += persona(790, 1150, 1.52, anca=(-22, -84), collo=(0, -168), ombrina=True, t={'sc': .01}, abito={'maglia': '#f0c92f', 'pant': '#3a5f86', 'scarpe': '#f4f6f8'}, gs=((26, -82), (34, -14), 0, 1), gd=((36, -76), (48, -12), 0, 1), bs=((-36, -110), (4, -84), 'piatta', 8, -1), bd=((66, -98), (46, -134.5), 'nessuna', -110, 1), mezzo=P('M-9 -170L-3 -192L24 -184L13 -164Q2 -160 -9 -170Z', scuro(PELLI[0], .16)), davanti=stringe_naso(15, -195, 1.1))
    s += persona(1130, 1146, 1.62, t={'taglio': 'lungo', 'cap': 'castano', 'occhiali': True, 'sg': -.6}, abito={'maglia': '#3f84b0', 'gonna': '#39566b', 'guanti': None}, bs=((-60, -178), (-84, -136), 'presa', 160, 1), bd=((46, -186), (52, -142), 'piatta', 86, -1), tra=gr(P('M-20 -14Q-10 -20 -2 -15Q8 -21 18 -16Q21 0 17 15Q6 20 -3 15Q-13 20 -20 14Q-16 0 -20 -14Z', '#fff', s='#b9c6d2', w=1.5, giunti='round') + P('M-8 -14Q-4 0 -9 14M7 -15Q4 0 8 14', 'none', s='#dbe2e9', w=1.6), -110, -122, 1.05, -8))
    s += tavolo(1210, 1150, 260, 130, '#c98f5c', 18) + gr(rett(-44, -34, 88, 36, '#8fc4e8', 5) + P('M-22 -34q22 -34 44 0Z', '#fff') + P('M-30 -14h60', 'none', s='#fff', w=5), 1275, 1020) + gr(cassetta(0, 0, .8), 1400, 1020)
    s += persona(540, 1100, 1.16, t={'taglio': 'ricci', 'cap': 'nero', 'pelle': PELLI[3], 'sg': .5, 'umore': 'attento', **BIMBO}, abito={'maglia': '#4e9a58', 'pelle': PELLI[3]}, bd=((48, -196), (62, -164), 'aperta', 10, -1))
    s += gr(rett(-50, -92, 100, 94, ROSSO, 18) + rett(-38, -54, 76, 42, '#a3161f', 8) + P('M-18 -92q18 -26 36 0', 'none', s='#7c1018', w=8) + rett(-50, -62, 100, 8, '#f0d24a'), 270, 1150, 1.2) + gr(rett(-50, -92, 100, 94, '#1f7fc0', 18) + rett(-38, -54, 76, 42, '#175f92', 8) + P('M-18 -92q18 -26 36 0', 'none', s='#0f4f80', w=8), 120, 1120, 1.1) + gr(rett(-34, -7, 68, 14, '#4e8f57', 3), 430, 1170, 1, 12) + gr(linea([(-40, 0), (34, 0)], '#f0d24a', 9) + P('M34 -5l14 5l-14 5Z', '#e9c49a'), 1500, 1120, 1.2, -18)
    return documento(s)


def scena_caduta():
    inizia(241)
    s = cielo('#90cdf0', '#e9f5fb') + nuvola(120, 100, 1.1) + nuvola(820, 80, 1.1) + nuvola(1420, 110, 1) + uccelli([(420, 90, 1), (470, 110, .8)]) + aereo(560, 60, .9) + monti(400, 140, '#9dbac8', 190, 11) + monti(430, 90, '#82a98a', 140, 12)
    # scuola e cortile
    s += rett(330, 150, 900, 470, sfuma([(0, '#f6e3b4'), (1, '#ecca86')])) + rett(310, 130, 940, 30, TEGOLE) + rett(640, 60, 280, 84, '#f6e3b4') + poli([(620, 66), (780, 6), (940, 66)], TEGOLE) + orologio(780, 100, 32, BLU) + scritta('SCUOLA', 780, 226, 50, BLU)
    s += ''.join(rett(x, y, 104, 90, '#9fc9e6', 3, s='#fff', sw=8) + P(f'M{x + 52} {y}v90M{x} {y + 40}h104', 'none', s='#fff', w=5) + d for x, y, d in ((370, 260, cer(400, 330, 12, ROSSO)), (510, 260, P('M530 340l20 -40l20 40Z', '#4e8f57')), (946, 260, cer(1000, 325, 14, '#f5d742')), (1086, 260, P('M1100 340h40v-30h-40Z', '#3a78b0')), (370, 420, P('M384 500q20 -50 40 0Z', '#f2a9c0')), (510, 420, cer(570, 480, 14, '#5c9a48')), (946, 420, P('M960 500l18 -44l18 44Z', ROSSO)), (1086, 420, cer(1150, 480, 13, '#f5d742'))))
    s += rett(690, 400, 180, 222, '#2f6f92') + rett(700, 412, 76, 206, '#9fc9e6') + rett(784, 412, 76, 206, '#9fc9e6') + rett(660, 372, 240, 26, BLU, 4) + bandierina(630, 620, 300)
    s += casa(1290, 620, 200, 3, '#e5b3a0', TEG2, '#4c7a55') + casa(1500, 620, 190, 2, '#f0e2c2', TEGOLE) + casa(-20, 620, 200, 2, '#eccb9a', TEGOLE, '#3f6f86') + albero(260, 640, 1, '#4f8b42') + albero(1250, 640, .8, '#5d9a4a') + ''.join(cespuglio(x, 640, .9, '#5c9a48', c) for x, c in ((420, '#e04848'), (560, '#ffffff'), (1040, '#f5d742'), (1150, '#f2a9c0')))
    s += rett(0, 620, L, 24, '#c9bda4') + rett(0, 640, L, 560, sfuma([(0, '#c86f55'), (1, '#b85a44')])) + P('M0 700H1600M240 1200L470 700M1420 1200L1180 700', 'none', s='#fff', w=9, o=.85) + P('M560 700A260 90 0 0 0 1080 700', 'none', s='#fff', w=8, o=.85) + ''.join(ell(R.uniform(0, 1600), R.uniform(720, 1190), R.uniform(5, 18), 3, R.choice(['#a84c38', '#d48068']), o=.6) for _ in range(90)) + P('M640 1200A330 130 0 0 1 1300 1200Z', '#3f7f9f', o=.5)
    # canestro, pallone, panchina
    s += ombra(180, 850, 60, 10, .35) + rett(172, 480, 16, 370, '#697581') + rett(70, 400, 220, 140, '#fff', 6, s=ROSSO, sw=7) + rett(146, 450, 70, 52, 'none', 0, s=ROSSO, sw=5) + ell(181, 522, 42, 9, 'none', s='#e2452b', w=7) + P('M141 526l14 54M168 530l4 52M194 530l-4 52M221 526l-14 54M148 552h66', 'none', s='#fff', w=3.4) + gr(cer(0, 0, 34, '#d9822b') + P('M-34 0H34M0 -34V34M-24 -24Q0 0 -24 24M24 -24Q0 0 24 24', 'none', s='#5a3522', w=3.6), 420, 1120)
    s += panchina(1330, 800, 230, '#9a6a42', 1)
    # il ragazzo caduto: braccio sostenuto da una giacca piegata, nessuno lo muove
    pel = PELLI[2]
    s += ombra(800, 1106, 190, 20, .4)
    s += persona(760, 1104, 1.42, anca=(0, -30), collo=(6, -122), t={'cap': 'nero', 'sg': .5, 'umore': 'preoccupato', 'pelle': pel, 'sc': 1.1}, abito={'maglia': '#f0c92f', 'pelle': pel, 'pant': '#1f5f92', 'scarpe': '#f4f6f8', 'manica': 'corta'}, gs=((46, -34), (104, -14), 0, 1), gd=((52, -64), (92, -14), 0, 1), bs=((-38, -74), (-34, -38), 'aperta', 84, 1), bd=((40, -76), (4, -58), 'piatta', 176, 1), tra=panno(14, -42, .78, '#8a9aa8', 0))
    s += persona(560, 1140, 1.42, t={'taglio': 'caschetto', 'cap': 'grigio', 'occhiali': True, 'sg': .6, 'umore': 'attento'}, abito={'maglia': '#4e8f57', 'pant': '#33476b'}, anca=(-6, -78), collo=(8, -168), gs=((-44, -30), (-70, -10), 0, -1), gd=((38, -66), (30, -12), 0, 1), bd=((62, -142), (96, -112), 'piatta', 24, -1), bs=((-36, -122), (-20, -92), 'piatta', 60, -1), tra='')
    s += chiama(1120, 1090, 1.42, {'cap': 'castano', 'barba': 'castano', 'sg': -.5}, {'maglia': '#3a78b0', 'pant': '#5a6b7c'}, bd=((52, -192), (74, -156), 'aperta', 30, -1)) + nuvoletta(1010, 620, .82)
    s += persona(1330, 1120, 1.12, t={'taglio': 'coda', 'cap': 'biondo', 'sg': -.5, 'umore': 'attento', **BIMBO}, abito={'maglia': '#d9607a', 'pant': '#33476b'}, bs=((-46, -186), (-20, -160), 'presa', 20, 1), bd=((44, -186), (14, -160), 'presa', 160, -1), tra=gr(rett(-44, -24, 84, 40, '#8fc4e8', 8) + P('M-44 -10h84M-44 4h84', 'none', s='#fff', w=4), -2, -150)) + persona(1480, 1130, 1.14, t={'cap': 'bruno', 'sg': -.5, 'pelle': PELLI[1], 'umore': 'attento', **BIMBO}, abito={'maglia': '#4e9a58', 'pelle': PELLI[1]})
    s += cono(300, 1040, 1.2) + gr(rett(-50, -92, 100, 94, '#1f7fc0', 18) + rett(-38, -54, 76, 42, '#175f92', 8) + P('M-18 -92q18 -26 36 0', 'none', s='#0f4f80', w=8), 130, 1060, 1.05) + gr(bottiglia_acqua(), 220, 1160, .6) + cono(60, 1180, 1.2)
    return documento(s)


def scena_ictus():
    inizia(251)
    s = stanza('#fdeee0', '#f6d8bd', '#8fb5a8', mattonelle(780, '#f1e9dc', '#dfd0ba'), 780)
    # cartellone: tre segni da guardare
    s += rett(420, 50, 760, 380, '#8a5f3c', 6) + rett(434, 64, 732, 352, '#fffdf6') + rett(434, 64, 732, 64, BLU) + scritta('GUARDA QUESTI SEGNI', 800, 110, 42, '#ffffff', largo=640)

    def viso(x, y, sc):
        return gr(testa(0, 0, 0, 0, PELLI[0], 'grigio', umore='serio', guance=False) + ell(0, 16, 10, 5, PELLI[0]) + P('M-8 15Q0 15 8 21', 'none', s='#9c4040', w=2.4, cap='round'), x, y, sc)
    s += ''.join(rett(x - 104, 146, 208, 190, chiaro(c, .86), 12, s=c, sw=4) + gr(d, x, 244) + scritta(t_, x, 388, 36, c, largo=190) for x, c, t_, d in (
        (560, ROSSO, 'VISO', viso(0, 6, 2.1)),
        (800, VERDE, 'BRACCIA', gr(busto((0, 60), (0, -22), 74, 58, '#3a78b0') + caps((-28, -10), (-74, -24), 24, 18, '#3a78b0') + caps((28, -10), (68, 26), 24, 18, '#3a78b0') + mano(-76, -25, 198, 'piatta', PELLI[0], 1, 1) + mano(70, 29, 48, 'piatta', PELLI[0], 1, -1) + testa(0, -54, umore='serio', cap='grigio', guance=False), 0, 12, .98)),
        (1040, BLU, 'PAROLA', testa(-36, 10, 0, .5, umore='parla', cap='grigio', sc=1.6) + P('M18 -44H82Q94 -44 94 -32V4Q94 16 82 16H40L20 32L24 16Q12 16 12 4V-32Q12 -44 18 -44Z', '#fff', s=BLU, w=4, giunti='round') + P('M26 -16q8 -16 14 0t14 0q4 -12 10 4t14 -4', 'none', s=ROSSO, w=5, cap='round'))))
    f = cielo('#9fd3f0', '#e3f3fa') + nuvola(130, 200, .7) + monti(390, 90, '#8fb58a', 90, 3, 600) + casa(80, 470, 110, 2, '#eccb9a', TEGOLE, col=2) + cipresso(240, 470, .8) + albero(310, 470, .6)
    s += finestrone(70, 120, 270, 300, f, '#3f84b0') + orologio(1270, 130, 48) + quadro(1360, 70, 200, 160, cupola(1460, 218, .46)) + quadro(1230, 270, 130, 110, chioma(1295, 318, 26, '#5c9a48') + rett(1283, 340, 24, 24, ROSSO, 3)) + rett(1400, 330, 180, 12, '#a4703f', 3) + vaso(1440, 330, '#3a78b0', '#f2a9c0', .7) + gr(P('M-22 -58H22C22 -30 12 -24 4 -22V-10H16V0H-16V-10H-4V-22C-12 -24 -22 -30 -22 -58Z', '#f0d24a') + P('M-22 -50q-16 0 -12 14t16 10M22 -50q16 0 12 14t-16 10', 'none', s='#d9b72e', w=4), 1530, 330)
    s += radiatore(20, 764, 150, 130) + libreria(1410, 800, 180, 330, 4) + lampada(390, 800, 330) + pianta(1330, 800, 1.1, '#c8444c')
    s += gr(rett(-80, -96, 160, 96, '#7a4a2c', 5) + rett(-70, -84, 140, 60, '#9a6a42', 3) + rett(-50, -140, 100, 46, '#39414d', 5) + rett(-42, -134, 60, 34, '#8fb5cf', 3) + cer(34, -124, 5, '#f0d24a') + cer(34, -108, 5, ROSSO), 250, 800)
    s += quadro(630, 452, 110, 90, rett(640, 462, 90, 70, '#cfe9f7') + P('M640 532q24 -50 46 -20t44 -14v34Z', '#5c9a48')) + quadro(830, 450, 90, 100, cer(875, 492, 18, '#e9b48a') + P('M848 536q27 -40 54 0Z', ROSSO)) + quadro(1030, 455, 120, 84, rett(1040, 465, 100, 64, '#fdf6d2') + sole(1090, 498, 11)) + rett(1250, 440, 84, 104, '#fff', 3, s='#c3ccd6', sw=2) + rett(1250, 440, 84, 26, ROSSO, 3) + ''.join(rett(1259 + (q % 5) * 14, 476 + (q // 5) * 16, 10, 10, '#c3d0dc', 1) for q in range(20)) + gr(rett(-40, -30, 80, 60, '#dff0e6', 4, s=VERDE, sw=4) + P('M-7 -20h14v13h13v14h-13v13h-14v-13h-13v-14h13Z', VERDE), 110, 510)
    # chi gioca a carte in fondo
    s += sedia(546, 898, 1.34, '#8a5f3c') + sedia(1196, 898, 1.34, '#8a5f3c', True) + siede(560, 900, 1.06, {'taglio': 'caschetto', 'cap': 'bianco', 'anziano': True, 'sg': .5, 'umore': 'attento'}, {'maglia': '#8a7a5c', 'pant': '#5a6b7c'}) + siede(1180, 900, 1.06, {'taglio': 'pelato', 'cap': 'grigio', 'occhiali': True, 'anziano': True, 'sg': -.5, 'umore': 'attento'}, {'maglia': '#4e8f57', 'pant': '#33476b'})
    # l'uomo seduto: un lato della bocca scende, un braccio non si alza
    k = 1.5
    s += sedia(770, 1100, 2, '#c8444c')
    s += siede(800, 1106, k, {'taglio': 'corto', 'cap': 'grigio', 'anziano': False, 'sg': 0, 'umore': 'serio', 'guance': False}, {'maglia': '#3a78b0', 'pant': '#5a6b7c', 'scarpe': '#6a4a30'}, bs=((-58, -152), (-102, -160), 'piatta', 186, 1), bd=((46, -108), (70, -74), 'piatta', 60, -1), davanti=ell(0, -174.5, 11, 5, PELLI[0]) + P('M-8 -175Q0 -175 8 -168.5', 'none', s='#9c4040', w=2.4, cap='round'))
    s += persona(1010, 1120, 1.46, t={'taglio': 'lungo', 'cap': 'castano', 'sg': -.6, 'umore': 'parla'}, abito={'maglia': '#d9ae33', 'pant': '#33476b'}, bs=((-62, -184), (-104, -172), 'piatta', 172, 1), bd=((46, -186), (52, -142), 'piatta', 84, -1))
    s += chiama(470, 1120, 1.44, {'cap': 'nero', 'barba': 'nero', 'sg': .5, 'pelle': PELLI[1]}, {'maglia': '#4e9a58', 'pant': '#39566b', 'pelle': PELLI[1]}, bd=((50, -186), (54, -142), 'piatta', 88, -1)) + nuvoletta(330, 640, .86)
    s += persona(1250, 1130, 1.16, t={'taglio': 'coda', 'cap': 'biondo', 'sg': -.5, 'umore': 'parla', **BIMBO}, abito={'maglia': ROSSO, 'gonna': '#39566b'}, bs=((-54, -204), (-88, -216), 'punta', 190, 1))
    s += tavolo(60, 1150, 260, 130, '#b67a48', 16) + gr(''.join(gr(rett(-16, -3, 32, 6, '#fff', 1, s='#9fb0c0', sw=1.4), x, y, 1, a) for x, y, a in ((-60, -4, 4), (-20, -4, -6), (26, -4, 3))) + gr(rett(-15, -32, 30, 32, '#fff', 5) + rett(-15, -22, 30, 8, ROSSO), 78, 0), 180, 1018) + sedia(1480, 1120, 1.5, '#3a78b0', True) + gatto(1400, 1180, 1.2, '#c9a06a')
    return documento(s)


def scena_petto():
    inizia(261)
    s = cielo('#7fc6ee', '#e6f5fb') + nuvola(90, 100, 1.1) + nuvola(700, 80, 1) + nuvola(1260, 120, 1.2) + mongolfiera(1080, 90, .9, VERDE, '#ffffff') + aereo(520, 60, .9) + uccelli([(420, 80, 1), (460, 100, .8)]) + paese(400) + cupola(800, 560, 1.35)
    s += casa(-20, 580, 230, 3, '#eccb9a', TEGOLE) + casa(230, 580, 210, 2, '#e5b3a0', TEG2, '#3f6f86') + casa(450, 580, 170, 3, '#f0e2c2', TEGOLE) + casa(1000, 580, 200, 3, '#e9cfa6', TEG2, '#3f6f86') + casa(1210, 580, 200, 2, '#ecd0a0', TEGOLE) + casa(1420, 580, 200, 3, '#dfb0a0', TEG2, '#7a4a3a')
    s += rett(0, 575, L, 625, sfuma([(0, '#cfc6b6'), (1, '#b9ae9a')]))
    for r in range(9):
        y0, p = 582 + r * (28 + r * 5), 70 + r * 18
        s += ''.join(rett(k * p + (r % 2) * p / 2, y0, p - 6, 22 + r * 6, R.choice(['#d9d1c2', '#c2b8a5', '#b0a58f']), 4, o=.7) for k in range(-1, int(1600 / p) + 2) if R.random() < .62)

    # banchi del mercato
    def banco(x, c, merce, w=300):
        f = ombra(w / 2, 4, w * .6, 14, .4) + ''.join(rett(q, -310, 9, 310, '#8a5f3c') for q in (6, w - 15)) + rett(-6, -104, w + 12, 100, '#a9713f', 4) + P(f'M-6 -70H{w + 6}M-6 -38H{w + 6}', 'none', s='#7a4a2c', w=4) + merce
        n_ = 8
        p = (w + 30) / n_
        f += ''.join(P(f'M{n(-15 + k * p)} -346h{n(p)}v56a{n(p / 2)} 16 0 0 1 {n(-p)} 0Z', c if k % 2 == 0 else '#ffffff') for k in range(n_)) + rett(-20, -352, w + 40, 12, scuro(c, .2), 4)
        return gr(f, x, 800)

    def frutta(cols, w=300):
        return ''.join(''.join(cer(18 + j * 88 + q * 20 + (v % 2) * 9, -112 - v * 17, 13, scuro(c, .12) if (q + v) % 3 == 0 else c) + P(f'M{14 + j * 88 + q * 20 + (v % 2) * 9} {-118 - v * 17}q4 -5 8 -2', 'none', s='#fff', w=2, o=.7) for v in range(3) for q in range(4 - v)) + rett(2 + j * 88, -106, 84, 12, '#d9b27a', 2) for j, c in enumerate(cols))
    s += persona(170, 800, .84, t={'cap': 'nero', 'barba': 'nero', 'sg': .4, 'pelle': PELLI[1], 'copri': 'cappello', 'copri_c': ROSSO}, abito={'maglia': '#f4f6f8', 'pelle': PELLI[1], 'grem': ROSSO}) + persona(520, 800, .84, t={'taglio': 'coda', 'cap': 'rosso', 'sg': .4, 'umore': 'attento'}, abito={'maglia': '#8fc4e8', 'grem': VERDE}) + persona(1420, 800, .84, t={'taglio': 'caschetto', 'cap': 'bianco', 'sg': -.4, 'umore': 'attento', 'anziano': True}, abito={'maglia': '#f4f6f8', 'grem': '#1f7fc0'})
    s += banco(20, ROSSO, frutta(('#e2452b', '#f0c92f', '#63a860'))) + banco(360, VERDE, ''.join(P(f'M{24 + k * 46} -100q-20 -40 -4 -66q6 20 6 50q0 -40 16 -56q8 30 -8 72Z', '#4e9a48' if k % 2 else '#7fb95c') for k in range(6)) + ''.join(P(f'M{30 + k * 50} -104l10 -34l10 34Z', '#d9822b') for k in range(5))) + banco(1270, '#1f7fc0', ''.join(P(f'M{22 + k * 54} -100v-34q0 -12 12 -12h18q12 0 12 12v34Z', c) + rett(28 + k * 54, -128, 30, 16, '#fff', 2) for k, c in enumerate(('#d9ae33', '#a84f40', '#d9ae33', '#8a5f3c', '#d9ae33'))))
    s += lampione(1230, 720, 1.1)
    # l'uomo seduto con la mano sul petto; la moglie gli sta vicino, un passante chiama
    k = 1.44
    s += panchina(600, 1090, 420, '#9a6a42', 1.2)
    s += siede(740, 1100, k, {'cap': 'grigio', 'barba': 'grigio', 'sg': .2, 'umore': 'preoccupato', 'guance': False}, {'maglia': '#8fa9bd', 'pant': '#39566b', 'scarpe': '#5a4a3c'}, bd=((46, -108), (4, -116), 'piatta', 182, 1), bs=((-44, -108), (-32, -72), 'piatta', 70, -1))
    s += siede(930, 1100, k * .97, {'taglio': 'caschetto', 'cap': 'castano', 'occhiali': True, 'sg': -.6, 'umore': 'attento'}, {'maglia': '#d9607a', 'pant': '#33476b', 'scarpe': '#5a4a3c'}, bs=((-62, -134), (-96, -136), 'piatta', 184, 1), bd=((44, -106), (28, -74), 'piatta', 110, 1))
    s += chiama(1210, 1120, 1.44, {'cap': 'nero', 'sg': -.5, 'pelle': PELLI[3]}, {'maglia': '#d9ae33', 'pant': '#33476b', 'pelle': PELLI[3]}, bd=((54, -194), (80, -162), 'aperta', 24, -1)) + nuvoletta(1085, 660, .84)
    s += persona(460, 1110, 1.38, t={'taglio': 'lungo', 'cap': 'biondo', 'sg': .5, 'umore': 'attento'}, abito={'maglia': '#4e9a58', 'gonna': '#39566b'}, bs=((-48, -184), (-52, -140), 'piatta', 92, 1)) + persona(340, 1120, 1.04, t={'cap': 'biondo', 'sg': .5, 'umore': 'attento', **BIMBO}, abito={'maglia': ROSSO, 'pant': '#3a5f86'}, bd=((46, -196), (62, -214), 'presa', -30, -1))
    s += sportina(600, 1150, 1.25, '#f4efb0') + cer(660, 1158, 15, ROSSO) + cer(690, 1164, 14, '#4e9a48') + sportina(1400, 1100, 1.3, '#cfe4f2') + cane(1510, 1150, 1, flip=True, pett=None, c='#c9a06a') + piccione(130, 1060, 1.3) + piccione(220, 1100, 1.1, '#b9c3cf', True) + piccione(70, 1130, 1, '#8d98a8', True) + tombino(980, 1168, 1.1) + gr(''.join(gr(P('M-10 0Q0 -9 10 0Q0 7 -10 0Z', c), x, y, 1.3, r_) for x, y, r_, c in ((0, 0, 20, '#d9a441'), (60, 24, 80, '#8fae5a'), (120, -8, 140, '#b9573a'))), 1330, 1170) + vaso(1560, 960, ROSSO, '#f5d742', 1.3) + vaso(40, 960, '#3a78b0', '#f2a9c0', 1.2)
    return documento(s)


def scena_convulsioni():
    inizia(271)
    s = stanza('#eef0e0', '#dde3c6', '#b98f63', pavimento(780, '#b98a62'), 780)
    # biblioteca: scaffali alti e finestra tonda
    s += libreria(20, 790, 300, 640, 6) + libreria(340, 790, 230, 640, 6) + libreria(1290, 790, 300, 640, 6)
    f = cielo('#9fd3f0', '#e3f3fa') + nuvola(880, 200, .9) + monti(400, 110, '#8fb58a', 90, 5, 600) + cupola(930, 460, .9) + albero(760, 470, .8) + cipresso(1080, 470, .8)
    s += finestrone(690, 130, 440, 310, f, '#b55a4a') + rett(20, 30, 550, 84, BLU, 8) + scritta('BIBLIOTECA', 295, 92, 58, '#ffffff', largo=480) + orologio(1440, 76, 50, BLU, (0, -.5), (-.5, .2)) + cer(630, 90, 30, '#f4e2a0') + linea([(630, 0), (630, 60)], '#39414d', 4) + cer(1200, 90, 30, '#f4e2a0') + linea([(1200, 0), (1200, 60)], '#39414d', 4) + quadro(1196, 250, 86, 120, chioma(1239, 300, 24, '#5c9a48') + rett(1226, 326, 26, 28, '#3a78b0', 3))
    s += tavolo(700, 800, 420, 130, '#a9713f', 14) + gr(rett(-50, -12, 100, 12, '#fff', 2) + P('M0 -12Q-26 -24 -50 -12M0 -12Q26 -24 50 -12', '#f4f6f8', s='#9fb0c0', w=2), 800, 670) + lampada(930, 672, 120) + ''.join(rett(1020, 658 - k * 13, 70 - k * 6, 13, c, 2) for k, c in enumerate((ROSSO, '#3a78b0', '#f0d24a', VERDE)))
    # tappeto sgombro: la persona è girata su un fianco, la giacca piegata sotto la testa
    s += ell(800, 1060, 620, 130, '#7a2f38') + ell(800, 1056, 596, 120, '#a8434a') + ell(800, 1056, 530, 98, 'none', s='#f0d9a8', w=6) + ell(800, 1056, 480, 84, 'none', s='#d98a7a', w=3)
    pel = PELLI[0]
    steso = persona(0, 0, 1, ombrina=False, t={'taglio': 'corto', 'cap': 'bruno', 'umore': 'serio', 'chiusi': True}, abito={'maglia': '#3a84b0', 'pant': '#4a5568', 'scarpe': '#f4f6f8', 'pelle': pel}, bs=((-48, -172), (-20, -206), 'piatta', -60, 1), bd=((50, -196), (62, -150), 'piatta', 96, -1), gs=((-18, -74), (-20, -12), 0, -1), gd=((52, -98), (20, -44), 20, 1))
    s += ombra(800, 1090, 260, 26, .4) + panno(592, 1112, 1.3, '#f0c92f') + gr(steso, 1030, 1084, 1.5, -90)
    # chi aiuta: sta vicino senza trattenere; un adulto sposta la sedia, un altro guarda l'ora e chiama
    s += persona(560, 1000, 1.36, t={'taglio': 'coda', 'cap': 'nero', 'sg': .4, 'umore': 'attento', 'pelle': PELLI[1]}, abito={'maglia': '#4e9a58', 'pant': '#33476b', 'pelle': PELLI[1]}, anca=(6, -78), collo=(-6, -168), gs=((-38, -66), (-30, -12), 0, -1), gd=((44, -30), (70, -10), 0, 1), bs=((-48, -122), (-52, -82), 'aperta', 100, 1), bd=((42, -122), (32, -84), 'piatta', 110, 1))
    s += chiama(1180, 1010, 1.4, {'cap': 'grigio', 'occhiali': True, 'sg': -.5}, {'maglia': '#8a7a5c', 'pant': '#33476b'}, bd=((50, -188), (22, -166), 'nessuna', 180, -1), davanti=mano(22, -166, 176, 'presa', PELLI[0], 1, 1) + cer(33, -174, 7.5, '#f4f6f8', s='#22262e', w=2.6) + linea([(33, -174), (33, -178)], '#22262e', 1.4) + linea([(33, -174), (36, -173)], '#22262e', 1.4)) + nuvoletta(1050, 560, .8)
    s += sedia(210, 1100, 1.5, '#4e8f57') + persona(330, 1130, 1.44, t={'cap': 'rosso', 'barba': 'rosso', 'sg': .4, 'umore': 'attento'}, abito={'maglia': '#d9ae33', 'pant': '#39566b'}, bs=((-58, -170), (-92, -142), 'presa', 150, 1), bd=((46, -184), (54, -140), 'piatta', 86, -1))
    s += persona(1420, 1110, 1.14, t={'taglio': 'ricci', 'cap': 'nero', 'pelle': PELLI[3], 'sg': -.5, 'umore': 'attento', **BIMBO}, abito={'maglia': '#8fc4e8', 'pelle': PELLI[3]}, bs=((-46, -186), (-16, -162), 'presa', 20, 1), bd=((44, -186), (14, -162), 'presa', 160, -1), tra=rett(-24, -186, 48, 38, ROSSO, 3) + rett(-24, -186, 7, 38, scuro(ROSSO, .3), 2)) + gr(''.join(rett(-46 + k * 3, -16 - k * 15, 92 - k * 9, 15, c, 2) for k, c in enumerate(('#3a78b0', '#f0d24a', VERDE, ROSSO))), 1530, 1170) + pianta(60, 1180, 1.2, '#3a78b0') + gr(rett(-44, -10, 88, 12, '#f4f6f8', 2) + rett(-44, -14, 40, 7, '#3a78b0'), 520, 1176, 1, 8)
    return documento(s)


def scena_allergia():
    inizia(281)
    s = cielo('#8ed0f0', '#eef8fb') + nuvola(200, 110, 1) + nuvola(1380, 90, 1.1) + uccelli([(560, 90, 1), (610, 70, .8), (1120, 120, .9), (940, 250, 1), (980, 232, .8)]) + aereo(500, 120, .8) + mongolfiera(900, 90, 1, '#f0d24a', ROSSO) + nuvola(1040, 50, .6) + aquilone(1290, 190, .9, '#3a78b0', '#f5e04a') + nuvola(1060, 225, .55) + aereo(1490, 200, .95) + nuvola(700, 50, .5) + monti(380, 150, '#9dbac8', 200, 21) + monti(430, 110, '#7ea384', 150, 22)
    # lago, pineta e prato del picnic
    s += P('M-20 430H1620V1220H-20Z', '#9acb66') + ell(880, 500, 520, 66, '#5f9a44') + ell(880, 496, 502, 58, sfuma([(0, '#6fb8dd'), (1, '#b4e2f4')])) + P('M560 490q40 -12 80 0t80 0M900 514q40 -12 80 0t70 -4M1130 486q30 -10 60 0', 'none', s='#e8f8ff', w=4, cap='round') + gr(P('M-40 0H40L28 18H-28Z', '#a84f40') + linea([(0, 0), (0, -70)], '#7a4a2c', 4) + P('M4 -68L44 -8H4Z', '#fff') + P('M-4 -60L-32 -8H-4Z', '#f0d24a'), 800, 490) + gr(P('M-30 0H30L22 13H-22Z', '#3a78b0') + linea([(0, 0), (0, -52)], '#7a4a2c', 3) + P('M3 -50L32 -6H3Z', ROSSO), 1020, 478)
    s += prato(560, 760, '#9acb66', 20) + ''.join(casetta(x, 432, .36, 190, p, c, tc=TEGOLE) for x, p, c in ((1390, 2, '#eccb9a'), (1470, 3, '#e5b3a0'), (1550, 2, '#f0e2c2')))
    s += pino(110, 720, 1.9) + pino(330, 640, 1.3, '#4a8640') + pino(1500, 740, 1.8, '#3f7a45') + pino(1300, 630, 1.1, '#4a8640') + ''.join(cespuglio(x, y, 1, '#5c9a48', c) for x, y, c in ((520, 660, '#ffffff'), (1160, 670, '#e04848')))
    # festa: palloncini, bandierine, tavola con la torta
    s += P('M180 470Q500 600 820 590T1420 480', 'none', s='#8a5f3c', w=4) + ''.join(P(f'M{x - 20} {y}h40l-20 44Z', c) for x, y, c in ((270, 506, ROSSO), (360, 534, '#f0d24a'), (455, 558, '#3a78b0'), (550, 575, VERDE), (650, 586, '#f2a9c0'), (750, 591, ROSSO), (850, 590, '#f0d24a'), (950, 584, '#3a78b0'), (1050, 572, VERDE), (1150, 554, '#f2a9c0'), (1250, 530, ROSSO), (1345, 502, '#f0d24a')))
    s += erba(0, 880, 1600, 1196, 90, '#6fa84a', ('#ffffff', '#f2a9c0', '#f5d742')) + erba(0, 720, 1600, 860, 40, '#6fa84a', ('#fff',))
    s += ''.join(linea([(x, y), (260, 830)], '#8793a0', 2) + ell(x, y - 30, 30, 38, c) + P(f'M{x - 5} {y + 8}h10l-5 -8Z', scuro(c, .2)) + ell(x - 10, y - 42, 7, 11, '#fff', o=.5) for x, y, c in ((200, 690, ROSSO), (262, 650, '#3a78b0'), (322, 700, '#f0d24a')))
    s += ombra(290, 1010, 250, 20, .4) + rett(90, 838, 400, 150, '#fff') + P('M90 838H490V988H90Z', 'none') + ''.join(rett(90 + k * 50, 838, 25, 150, '#e9797d', o=.75) for k in range(8)) + rett(80, 826, 420, 20, '#f4f6f8', 6) + gr(rett(-64, -56, 128, 58, '#f6e2c0', 8) + P('M-64 -44q16 20 32 0t32 0t32 0t32 0V-56H-64Z', '#f2a9c0') + ''.join(rett(q, -84, 7, 28, c) + P(f'M{q + 3.5} -100q-8 10 0 16q8 -6 0 -16Z', '#f5932b') for q, c in ((-40, '#3a78b0'), (-4, ROSSO), (32, VERDE))) + ''.join(cer(q, -26, 6, ROSSO) for q in (-44, -14, 16, 46)), 270, 826) + ''.join(P(f'M{x - 15} 796H{x + 15}L{x + 11} 828H{x - 11}Z', c) for x, c in ((130, '#8fc4e8'), (390, '#f0d24a'), (440, '#8fc4e8')))
    # la bambina seduta con le macchie sul viso; l'adulto usa la penna di adrenalina sulla coscia, di lato
    k = 1.46
    macchie = lambda pt: ''.join(ell(a, b, r, r * .75, '#d9575a', o=.6) for a, b, r in pt)  # noqa: E731
    s += sedia(790, 1110, 1.8, '#f0c92f')
    s += siede(810, 1112, k, {'taglio': 'coda', 'cap': 'castano', 'sg': .2, 'umore': 'preoccupato', 'guance': False, 'sc': 1.12}, {'maglia': '#8fc4e8', 'manica': 'corta', 'pant': '#39566b', 'scarpe': ROSSO}, bs=((-44, -106), (-34, -74), 'piatta', 70, -1), bd=((40, -120), (14, -126), 'piatta', 190, 1), davanti=macchie(((-12, -179, 4), (-6, -172, 2.6), (14, -177, 3.6), (18, -184, 2.4), (-40, -98, 3), (-37, -88, 2.4))))
    s += persona(1030, 1130, 1.42, t={'cap': 'nero', 'barba': 'nero', 'sg': -.5, 'umore': 'attento', 'pelle': PELLI[1]}, abito={'maglia': VERDE, 'pant': '#33476b', 'pelle': PELLI[1]}, anca=(6, -78), collo=(-8, -168), gs=((-38, -66), (-30, -12), 0, -1), gd=((44, -30), (70, -10), 0, 1), bs=((-68, -136), (-61, -99), 'nessuna', 150, 1), bd=((40, -124), (20, -84), 'piatta', 120, 1), davanti=gr(rett(-36, -7, 62, 14, '#f0d24a', 5) + rett(-44, -5, 10, 10, '#f07a1e', 3) + rett(-28, -4.5, 20, 9, '#fff', 2) + rett(22, -5, 5, 10, '#c9a92c', 2), -80, -79, 1, -6) + mano(-61, -93, 148, 'presa', PELLI[1], 1.05, 1))
    s += chiama(1290, 1120, 1.4, {'taglio': 'lungo', 'cap': 'biondo', 'sg': -.5}, {'maglia': '#d9607a', 'gonna': '#39566b'}, bd=((54, -194), (80, -162), 'aperta', 24, -1)) + nuvoletta(1170, 660, .82)
    s += persona(600, 1100, 1.1, t={'cap': 'rosso', 'sg': .5, 'umore': 'attento', **BIMBO}, abito={'maglia': '#d9ae33', 'pant': '#3a5f86'}, bd=((46, -188), (52, -146), 'piatta', 84, -1)) + persona(470, 1130, 1.08, t={'taglio': 'ricci', 'cap': 'nero', 'pelle': PELLI[3], 'sg': .5, 'umore': 'attento', **BIMBO}, abito={'maglia': '#3a78b0', 'pelle': PELLI[3]}) + gr(rett(-40, -50, 80, 52, ROSSO, 5) + rett(-6, -50, 12, 52, '#f0d24a') + rett(-44, -58, 88, 14, scuro(ROSSO, .15), 4) + P('M0 -58C-34 -84 -34 -50 0 -58C34 -84 34 -50 0 -58Z', '#f0d24a'), 120, 1130, 1.1) + gr(rett(-34, -40, 68, 42, '#3a78b0', 5) + rett(-5, -40, 10, 42, '#fff') + P('M0 -40C-26 -62 -26 -34 0 -40C26 -62 26 -34 0 -40Z', '#fff'), 250, 1160, 1) + cane(1500, 1150, 1.05, flip=True, pett=None, c='#8a6a4a') + gr(cer(0, 0, 30, '#1f7fc0') + P('M-28 -10Q0 8 28 -10M-28 12Q0 -6 28 12', 'none', s='#fff', w=5), 680, 1166)
    return documento(s)


def scena_ipoglicemia():
    inizia(291)
    # palestra della scuola
    s = rett(0, 0, L, 780, sfuma([(0, '#fbf3df'), (1, '#f0dfb6')])) + rett(0, 470, L, 310, '#8fc0d8') + rett(0, 462, L, 12, BLU) + rett(0, 762, L, 20, BLU)
    s += ''.join(rett(x, 40, 190, 130, sfuma([(0, '#9fd3f0'), (1, '#d9effa')]), 3, s='#fff', sw=8) + d + P(f'M{x + 95} 40v130M{x} 105h190', 'none', s='#fff', w=6) for x, d in ((30, nuvola(80, 130, .5)), (250, uccelli([(330, 90, 1), (370, 74, .8)])), (1160, sole(1290, 90, 16)), (1380, nuvola(1450, 140, .6))))
    s += rett(470, 50, 660, 150, BLU, 10) + scritta('FORZA RAGAZZE!', 800, 146, 66, GIALLO, largo=590) + P('M490 70h40M1070 180h40', 'none', s='#fff', w=6)
    s += rett(600, 240, 400, 180, '#22303c', 10) + rett(616, 256, 176, 110, '#0f1820', 5) + rett(808, 256, 176, 110, '#0f1820', 5) + scritta('12', 704, 346, 92, '#ff7a5c') + scritta('9', 896, 346, 92, '#7fe08a') + scritta('CASA', 704, 404, 26, '#fff') + scritta('OSPITI', 896, 404, 26, '#fff')
    # spalliera, canestro piccolo, corda, cerchi
    s += ''.join(rett(x, 210, 14, 560, '#a4703f') for x in (40, 190, 340)) + ''.join(rett(40, 226 + k * 44, 314, 11, '#d9a86a' if k % 2 else '#c9924f', 5) for k in range(12)) + cer(120, 410, 50, 'none', s=ROSSO, w=9) + cer(270, 560, 56, 'none', s='#f0d24a', w=9) + P('M300 232q-30 90 6 150t-10 90', 'none', s='#f4f6f8', w=8)
    s += linea([(1250, 200), (1250, 560)], '#8a5f3c', 12) + ''.join(cer(1250, y, 13, '#7a4a2c') for y in (300, 420, 540)) + rett(1330, 250, 220, 150, '#fff', 6, s=ROSSO, sw=7) + rett(1400, 310, 80, 60, 'none', 0, s=ROSSO, sw=5) + ell(1440, 396, 42, 10, 'none', s='#e2452b', w=7) + P('M1400 400l14 60M1426 404l5 58M1454 404l-5 58M1480 400l-14 60M1408 432h64', 'none', s='#fff', w=4)
    s += quadro(430, 250, 120, 150, gr(P('M0 40C-50 0 -44 -40 -18 -40C-6 -40 0 -28 0 -22C0 -28 6 -40 18 -40C44 -40 50 0 0 40Z', ROSSO), 490, 322)) + orologio(1090, 320, 50, BLU) + ''.join(gr(rett(-38, -50, 76, 100, c, 4) + scritta(t_, 0, 20, 58, '#fff'), x, 560) for x, c, t_ in ((470, ROSSO, '7'), (700, VERDE, '4'), (900, '#8a5f3c', '1'), (1100, '#3a5f86', '3')))
    s += ''.join(rett(1010, 738 - k * 34, 200, 32, c, 8) + rett(1010, 738 - k * 34, 200, 8, chiaro(c, .25), 5) for k, c in enumerate((BLU, ROSSO, '#4e8f57')))
    s += pavimento(780, '#d9a566') + P('M0 860H1600M300 860L60 1200M1300 860L1540 1200', 'none', s='#fff', w=9, o=.9) + P('M500 860A300 110 0 0 0 1100 860', 'none', s=ROSSO, w=9, o=.85)
    # rete di pallavolo in fondo, cesto dei palloni
    pallone = lambda x, y, r, c: cer(x, y, r, c) + P(f'M{n(x - r * .9)} {n(y - r * .3)}Q{x} {n(y + r * .2)} {n(x + r * .9)} {n(y - r * .3)}M{n(x - r * .7)} {n(y + r * .6)}Q{x} {y} {n(x + r * .7)} {n(y + r * .6)}', 'none', s='#fff', w=r * .14)  # noqa: E731
    s += ombra(1480, 900, 90, 12, .35) + pallone(1440, 800, 32, '#3a78b0') + pallone(1500, 796, 32, '#f0c92f') + pallone(1540, 812, 30, ROSSO) + P('M1400 810H1570L1552 900H1418Z', '#697581', o=.9) + P('M1426 812l10 86M1460 812l4 86M1496 812v86M1532 812l-8 86M1408 850h152', 'none', s='#c3ccd6', w=5) + pallone(140, 1120, 40, '#f4f6f8') + P('M104 1110q36 20 74 -4M110 1138q30 -16 64 4', 'none', s='#3a78b0', w=6)
    # la bambina seduta beve il succo; sul braccio il sensore del glucosio
    DI = {'maglia': ROSSO, 'manica': 'corta', 'pant': PELLI[0], 'scarpe': '#f4f6f8'}
    cosce = caps((-12, -68), (-25, -62), 31, 30, '#22303c') + caps((12, -68), (25, -62), 31, 30, '#22303c')
    k = 1.46
    s += panchina(520, 1080, 480, '#9a6a42', 1.25)
    s += siede(700, 1092, k, {'taglio': 'coda', 'cap': 'castano', 'sg': .3, 'umore': 'attento', 'sc': 1.12}, DI, mezzo=cosce, bd=((52, -112), (30, -124), 'presa', -170, -1), bs=((-44, -106), (-34, -74), 'piatta', 70, -1), davanti=caps((-41, -127), (-44, -108), 26, 25, PELLI[0]) + cer(-43, -116, 6.4, '#fff', s='#8793a0', w=1.8) + cer(-43, -116, 1.8, '#8793a0'), tra=gr(rett(-13, -34, 26, 40, '#f0c92f', 3) + rett(-13, -22, 26, 14, '#fff') + cer(0, -15, 5, ROSSO) + linea([(0, -34), (-4, -46), (-12, -52)], '#3a78b0', 3.4), 20, -120))
    s += persona(960, 1110, 1.42, t={'taglio': 'caschetto', 'cap': 'nero', 'sg': -.5, 'copri': 'cappello', 'copri_c': BLU}, abito={'maglia': BLU, 'pant': '#33476b', 'fasce': None}, anca=(6, -78), collo=(-8, -168), gs=((-38, -66), (-30, -12), 0, -1), gd=((44, -30), (70, -10), 0, 1), bs=((-76, -148), (-112, -134), 'piatta', 176, 1), bd=((36, -120), (14, -88), 'presa', 150, 1), tra=gr(rett(-22, -14, 44, 24, '#f6e2c0', 5) + P('M-14 -6h28M-14 2h20', 'none', s='#d9a86a', w=3), 6, -86))
    for x, y, c, t_ in ((420, 1060, 'nero', {'taglio': 'ricci', 'sg': .5, 'pelle': PELLI[3]}), (1250, 1040, 'biondo', {'taglio': 'coda', 'sg': -.5}), (1390, 1110, 'rosso', {'taglio': 'lungo', 'sg': -.5})):
        p_ = t_.get('pelle', PELLI[0])
        s += persona(x, y, 1.14, t={'cap': c, 'umore': 'attento', **t_, **BIMBO}, abito={**DI, 'pant': p_, 'pelle': p_}, mezzo=caps((-12, -136), (-14, -104), 31, 30, '#22303c') + caps((12, -136), (14, -104), 31, 30, '#22303c'))
    s += gr(rett(-60, -50, 120, 52, '#1f7fc0', 16) + P('M-30 -50q30 -40 60 0', 'none', s='#0f4f80', w=7) + rett(-60, -30, 120, 9, GIALLO), 270, 1150, 1.1) + gr(bottiglia_acqua(), 1130, 1170, .62) + gr(bottiglia_acqua(), 1180, 1176, .55) + pallone(1520, 1130, 36, '#3a78b0') + gr(rett(-26, -20, 52, 22, '#f2a9c0', 4) + P('M-18 -10h34', 'none', s='#fff', w=4), 800, 1168, 1, -8)
    return documento(s)


def scena_ustione():
    inizia(301)
    s = stanza('#eef7f1', '#d5eadb', '#f2e3c2', mattonelle(940, '#f4ead6', '#dcb98c'), 940)
    f = cielo('#9fd3f0', '#e3f3fa') + nuvola(760, 150, .8) + monti(360, 90, '#8fb58a', 90, 2, 600) + casa(960, 420, 120, 2, '#e5b3a0', TEG2, col=2) + albero(820, 420, .7) + cipresso(1110, 420, .6)
    s += rett(0, 300, 1600, 450, '#fdfaf0') + P(''.join(f'M0 {y}H1600' for y in range(355, 750, 55)) + ''.join(f'M{x} 300V750' for x in range(20, 1600, 55)), 'none', s='#d9cfae', w=2.4)
    s += finestrone(720, 90, 420, 320, f, ROSSO)
    s += ''.join(gr(cer(0, 0, 11, c) + ''.join(cer(math.cos(a_) * 13, math.sin(a_) * 13, 6, chiaro(c, .4)) for a_ in (0, 1.57, 3.14, 4.71)), x, y) for x, y, c in ((102, 437, '#3a78b0'), (267, 382, ROSSO), (377, 492, '#3a78b0'), (157, 547, VERDE), (47, 602, ROSSO), (322, 602, VERDE), (652, 547, ROSSO), (762, 492, '#3a78b0'), (1092, 547, VERDE), (1202, 492, ROSSO), (1367, 437, '#3a78b0'), (1477, 492, VERDE), (542, 437, VERDE)))
    s += rett(20, 40, 320, 230, '#4e8f7a', 6) + ''.join(rett(32 + k * 152, 52, 142, 206, '#6bab95', 4) + rett(44 + k * 152, 64, 118, 182, '#82bda8', 3) for k in range(2)) + cer(160, 160, 7, GIALLO) + cer(200, 160, 7, GIALLO) + rett(1230, 40, 350, 230, '#4e8f7a', 6) + ''.join(rett(1242 + k * 166, 52, 156, 206, '#6bab95', 4) + rett(1254 + k * 166, 64, 132, 182, '#cfe6f2', 3) + ''.join(rett(1264 + k * 166 + j * 28, 200 - (j % 2) * 16, 20, 40 + (j % 2) * 16, c, 3) for j, c in enumerate((ROSSO, '#f4f6f8', '#3a78b0', '#f0d24a'))) + rett(1254 + k * 166, 128, 132, 6, '#6bab95') + ''.join(cer(1274 + k * 166 + j * 30, 112, 13, '#fff', s='#9fb0c0', w=3) for j in range(4)) for k in range(2))
    s += P('M380 40H640L600 190H420Z', '#9fb0c0') + rett(400, 186, 220, 26, '#7f8c99', 4) + P('M400 60H620', 'none', s='#c3ccd6', w=6)
    # mensola con barattoli, orologio, strofinaccio
    s += orologio(1290, 350, 46, BLU, (0, -.5), (-.5, .2))
    # piano, mobili, forno
    s += rett(0, 740, 1600, 24, '#8a5f3c', 4) + rett(0, 764, 1600, 190, '#4e8f7a') + ''.join(rett(12 + k * 160, 778, 144, 164, '#6bab95', 4) + rett(62 + k * 160, 792, 44, 8, GIALLO, 4) for k in range(10))
    s += rett(330, 764, 240, 186, '#e9eef3', 6) + ''.join(cer(366 + k * 42, 788, 10, '#39414d') for k in range(5)) + rett(350, 810, 200, 112, '#39414d', 8) + rett(364, 824, 172, 66, '#56616f', 5)
    s += gr(P('M-56 0H56V-52Q0 -66 -56 -52Z', ROSSO) + ell(0, -56, 56, 11, '#dd6d72') + linea([(-56, -36), (-100, -44)], '#39414d', 9) + P('M-16 -84q-10 -14 0 -30M14 -84q10 -14 0 -30', 'none', s='#c3ccd6', w=6, cap='round'), 400, 740)
    s += gr(rett(-26, -64, 52, 64, '#fff', 6) + rett(-26, -42, 52, 18, '#3a78b0'), 60, 740) + gr(rett(-24, -56, 48, 56, '#fff', 6) + rett(-24, -36, 48, 16, ROSSO), 126, 740) + pianta(230, 740, .8, ROSSO) + gr(rett(-60, -76, 120, 76, '#c3ccd6', 8) + rett(-48, -64, 74, 50, '#39414d', 4) + cer(42, -52, 7, ROSSO) + cer(42, -30, 7, '#22262e'), 1390, 740) + gr(cer(-16, -18, 18, ROSSO) + cer(16, -18, 18, '#4e9a48') + cer(0, -40, 17, '#f0c92f') + P('M-46 -14H46Q40 10 0 10T-46 -14Z', '#8fc4e8'), 1525, 732)
    # lavandino basso, all'altezza del bambino: mano sotto l'acqua fresca che scorre
    s += ombra(900, 1046, 110, 12, .35) + P('M862 930H938L950 1046H850Z', '#dfe6ea') + P('M910 930H938L950 1046H914Z', '#c9d3d9') + gr(rubinetto(0, 0, 1, 0), 940, 868, 1.35, 0, True)
    s += P('M770 856H1030Q1026 950 940 958H860Q774 950 770 856Z', '#f4f7f8', s='#c3ccd6', w=2) + ell(900, 860, 130, 13, '#ffffff', s='#c3ccd6', sw=2) + ell(900, 861, 112, 9, '#a9d6ea')
    s += P('M844 804h18l8 56h-34Z', '#8fd0ee', o=.9) + P('M849 808l-3 46M857 808l4 46', 'none', s='#fff', w=3, o=.9)
    s += persona(690, 1050, 1.2, t={'cap': 'bruno', 'sg': .5, 'umore': 'attento', **BIMBO}, abito={'maglia': '#f0c92f', 'manica': 'corta', 'pant': '#3a5f86', 'scarpe': '#f4f6f8'}, bd=((78, -188), (118, -188), 'piatta', 4, -1), bs=((-46, -184), (-52, -142), 'piatta', 94, 1))
    s += P('M845 818h17l6 40h-29Z', '#8fd0ee', o=.5)
    s += persona(510, 1090, 1.5, t={'taglio': 'lungo', 'cap': 'castano', 'sg': .5}, abito={'maglia': '#b55a72', 'pant': '#33476b', 'grem': '#f6efe0'}, bd=((56, -194), (90, -184), 'piatta', 4, -1))
    s += persona(1170, 1080, 1.48, t={'cap': 'nero', 'barba': 'nero', 'sg': -.5, 'umore': 'parla'}, abito={'maglia': '#3a78b0', 'pant': '#5a4a3c'}, bs=((-56, -196), (-76, -240), 'punta', -96, 1), bd=((46, -186), (30, -150), 'presa', 140, 1), tra=gr(rett(-22, -20, 44, 34, '#f4f6f8', 4, s='#c3ccd6', sw=2) + P('M-22 -8h44', 'none', s=VERDE, w=5), 24, -142))
    s += gr(P('M-110 -66H110Q132 -66 132 -44V22Q132 44 110 44H-60L-104 74L-96 44H-110Q-132 44 -132 22V-44Q-132 -66 -110 -66Z', '#fff', s=BLU, w=7, giunti='round') + scritta('20 MINUTI', 0, 8, 46, BLU, largo=220) + P('M-100 28h200', 'none', s='#8fd0ee', w=7, cap='round'), 1410, 610)
    s += sedia(250, 1110, 1.7, '#c8444c') + gatto(140, 1160, 1.4, '#8a8f99') + gr(ell(0, 0, 44, 11, '#3a78b0') + P('M-44 0Q-36 22 0 22T44 0Z', '#2a5f92') + ell(0, -1, 36, 7, '#a8734a'), 52, 1130) + gr(rett(-60, -66, 120, 68, '#d9b27a', 6) + P('M-60 -44H60M-60 -22H60', 'none', s='#a8734a', w=5) + cer(-30, -74, 16, '#d9822b') + cer(4, -78, 17, '#d9822b') + cer(34, -72, 15, '#4e9a48'), 1480, 1110, 1.25)
    s += ell(860, 1130, 210, 44, '#c8444c') + ell(860, 1127, 190, 36, '#e5797d') + ell(860, 1127, 120, 20, 'none', s='#fff', w=6)
    return documento(s)


def scena_ascolto():
    inizia(311)
    s = stanza('#e9f4f4', '#cfe5e6', '#f0d9a8', pavimento(780, '#c9955e'), 780)
    f = cielo('#a9c9dd', '#e6eff4') + nuvola(140, 180, .8, '#eef3f7') + nuvola(260, 230, .5, '#eef3f7') + monti(400, 90, '#8fb58a', 90, 8, 600) + cupola(200, 470, .9) + albero(90, 480, .6)
    s += finestrone(60, 110, 320, 320, f, '#d9ae33')
    s += rett(500, 50, 600, 120, BLU, 12) + scritta('CENTRO DI ASCOLTO', 800, 128, 52, '#ffffff', largo=540) + quadro(500, 210, 210, 170, gr(stemma(140), 605, 290))
    # cartellone con i disegni e le parole
    s += rett(760, 210, 400, 250, '#a4703f', 6) + rett(772, 222, 376, 226, '#fbf1d8') + ''.join(gr(rett(-46, -36, 92, 72, c, 3) + cer(0, -36, 6, ROSSO) + d, x, y, 1, a_) for x, y, a_, c, d in ((836, 290, -4, '#fff', testa(0, 2, sc=.95, cap='biondo', taglio='corto')), (956, 290, 3, '#cfe9f7', testa(0, 2, sc=.95, cap='nero', taglio='ricci', umore='preoccupato', pelle=PELLI[3])), (1078, 290, -3, '#f9e0e6', P('M0 26C-32 4 -28 -22 -12 -22C-4 -22 0 -14 0 -10C0 -14 4 -22 12 -22C28 -22 32 4 0 26Z', ROSSO)), (840, 394, 4, '#dff0d6', mano(-10, 14, -90, 'aperta', PELLI[0], 1.5)), (960, 394, -3, '#fff8c9', P('M-36 20A36 36 0 0 1 36 20', 'none', s=ROSSO, w=7) + P('M-28 20A28 28 0 0 1 28 20', 'none', s='#f0d24a', w=7) + P('M-20 20A20 20 0 0 1 20 20', 'none', s='#3a78b0', w=7)), (1078, 394, 3, '#fff', sole(0, 0, 14))))
    s += orologio(1230, 110, 46) + quadro(1310, 60, 250, 170, rett(1322, 72, 226, 146, '#bfe0f2') + P('M1322 218Q1380 140 1440 180T1548 150V218Z', '#7fae6b') + cer(1500, 108, 18, '#f6d945') + gr(albero(0, 0, .4), 1380, 196)) + rett(1240, 330, 320, 14, '#a4703f', 3) + ''.join(rett(1254 + k * 20, 330 - a_, 17, a_, c, 2) for k, (a_, c) in enumerate(((62, ROSSO), (54, '#3a78b0'), (66, '#4e8f57'), (48, '#f0d24a'), (58, '#39566b')))) + vaso(1410, 330, '#3a78b0', '#e04848', .8) + gr(rett(-34, -52, 68, 52, '#fff', 3, s='#8a5f3c', sw=5) + cer(-10, -28, 9, '#e9b48a') + cer(12, -28, 9, '#c98a5e') + P('M-26 -6q26 -22 52 0Z', '#3a78b0'), 1510, 330)
    s += lampada(460, 800, 380) + pianta(1180, 800, 1.3, ROSSO) + libreria(1330, 800, 250, 330, 4) + radiatore(20, 766, 170, 130) + gr(rett(-46, -110, 92, 110, '#8a5f3c', 5) + rett(-38, -100, 76, 42, '#a4703f', 3) + rett(-38, -52, 76, 42, '#a4703f', 3) + cer(0, -78, 5, GIALLO) + cer(0, -30, 5, GIALLO), 300, 800) + gr(rett(-26, -40, 52, 40, '#8fc4e8', 5) + P('M-14 -40q14 -24 28 0Z', '#fff'), 300, 690)
    s += ''.join(gr(d, x, 540) for x, d in ((560, P('M-40 30q0 -60 40 -60t40 60Z', '#f4f6f8', s=AZZ, w=4) + P('M-20 14h40M-14 0h28', 'none', s=AZZ, w=4)), (700, cer(0, 0, 36, '#fff', s=ROSSO, w=4) + P('M0 20C-24 2 -20 -18 -9 -18C-3 -18 0 -12 0 -9C0 -12 3 -18 9 -18C20 -18 24 2 0 20Z', ROSSO)), (860, rett(-40, -28, 80, 56, '#fff', 4, s=VERDE, sw=4) + P('M-26 12q26 -40 52 0', 'none', s=VERDE, w=6)), (1010, cer(0, 0, 34, '#fdf6d2', s='#d9ae33', w=4) + P('M-14 -6v6M14 -6v6M-16 10q16 14 32 0', 'none', s='#8a5f3c', w=5, cap='round'))))
    s += gr(ombra(0, 2, 50, 7, .3) + P('M-30 0L-22 -64M30 0L22 -64', 'none', s='#8a5f3c', w=7) + ell(0, -66, 44, 9, '#a4703f') + P('M-16 -68V-96Q-16 -112 0 -112T16 -96V-68Z', '#3a78b0') + ''.join(linea([(0, -108), (a_, -150 - b_)], '#4e8f57', 4) + cer(a_, -154 - b_, 11, c) + cer(a_, -154 - b_, 4, '#f5d742') for a_, b_, c in ((-22, 0, ROSSO), (0, 16, '#fff'), (22, 2, '#f2a9c0'))), 645, 800)
    # poltrone, tappeto, volontaria che ascolta
    s += ell(640, 1080, 560, 104, '#2f6f92') + ell(640, 1076, 536, 94, '#3f8fb8') + ell(640, 1076, 470, 76, 'none', s='#f4e9c8', w=7)

    def poltrona(x, y, c, k=1):
        o = scuro(c, .22)
        return gr(ombra(0, 6, 170, 16, .4) + rett(-130, -330, 260, 270, o, 40) + rett(-120, -322, 240, 240, c, 36) + rett(-160, -200, 62, 200, o, 24) + rett(98, -200, 62, 200, o, 24) + rett(-104, -112, 208, 70, chiaro(c, .16), 20) + rett(-104, -52, 208, 48, o, 8), x, y, k)
    s += poltrona(430, 1070, '#d98a8a', .96) + poltrona(850, 1070, '#7fae9a', .96)
    s += siede(440, 1086, 1.44, {'taglio': 'lungo', 'cap': 'bruno', 'sg': .5, 'umore': 'preoccupato', 'guance': False}, {'maglia': '#8fa9bd', 'pant': '#39566b', 'scarpe': '#5a4a3c'}, bs=((-42, -106), (-8, -84), 'presa', 20, 1), bd=((42, -106), (12, -82), 'presa', 160, -1), tra=gr(rett(-14, -12, 28, 18, '#fff', 4, s='#c3ccd6', sw=1.6), 2, -84))
    s += persona(840, 1086, 1.44, anca=(0, -66), collo=(-10, -156), abito={**POLO, 'fasce': None}, t={'cap': 'grigio', 'barba': 'grigio', 'sg': -.5, 'umore': 'serio'}, gs=((-26, -60), (-24, -12), 0, -1), gd=((26, -60), (26, -12), 0, 1), bs=((-54, -112), (-88, -92), 'aperta', 168, 1), bd=((40, -106), (16, -74), 'piatta', 130, 1))
    s += gr(ombra(0, 2, 70, 9, .35) + rett(-8, -90, 16, 90, '#7a4a2c') + ell(0, -4, 44, 9, '#7a4a2c') + ell(0, -92, 76, 15, '#a4703f') + ell(0, -95, 72, 12, '#c98f5c') + gr(rett(-13, -28, 26, 28, '#fff', 4) + rett(-13, -19, 26, 7, AZZ), -30, -96) + gr(rett(-13, -28, 26, 28, '#fff', 4) + rett(-13, -19, 26, 7, ROSSO), 30, -94), 640, 1130, 1.1)
    # una volontaria disegna con un bambino
    s += vol(1420, 1020, 1.28, {'taglio': 'coda', 'cap': 'rosso', 'sg': -.5}, None, True, bs=((-54, -178), (-74, -138), 'presa', 110, 1), bd=((46, -186), (52, -142), 'piatta', 86, -1)) + persona(1200, 1020, 1.06, t={'cap': 'nero', 'sg': .3, 'pelle': PELLI[1], **BIMBO}, abito={'maglia': '#f0c92f', 'pelle': PELLI[1]}, bs=((-46, -186), (-28, -150), 'piatta', 60, -1), bd=((46, -184), (26, -146), 'presa', 130, 1))
    s += tavolo(1100, 1130, 420, 250, '#d9b27a', 18) + gr(poli([(-74, 0), (-58, -14), (58, -14), (74, 0)], '#fff', s='#c3ccd6', w=1.6) + P('M-30 -3q12 -10 24 0M6 -3q12 -12 28 0', 'none', s=VERDE, w=3), 1250, 878) + ''.join(linea([(x, 874), (x + 34, 868)], c, 7) for x, c in ((1350, ROSSO), (1390, '#3a78b0'), (1430, '#f0c92f'))) + gr(rett(-50, -92, 100, 94, '#1f7fc0', 18) + rett(-38, -54, 76, 42, '#175f92', 8) + P('M-18 -92q18 -26 36 0', 'none', s='#0f4f80', w=8), 1310, 1140, .96)
    s += gatto(120, 1140, 1.4, '#c9a06a') + gr(cer(0, 0, 24, ROSSO) + P('M-22 -8Q0 8 22 -6M-12 -20Q6 0 -4 23', 'none', s='#e9797d', w=4), 230, 1160) + gr(rett(-40, -56, 80, 58, '#c9a06a', 6) + P('M-40 -36H40M-40 -16H40', 'none', s='#8a5f3c', w=4) + cer(-10, -62, 14, '#3a78b0') + P('M10 -56l14 -24l14 24Z', VERDE), 1540, 1150)
    return documento(s)


def scena_visita():
    inizia(321)
    s = rett(0, 0, L, 800, sfuma([(0, '#eff7fb'), (1, '#d9ebf4')])) + rett(0, 610, L, 20, VERDE) + rett(0, 640, L, 10, '#8fc9a8') + mattonelle(800, '#eef2f4', '#c9dbe4')
    s += ''.join(rett(x, 0, 190, 24, '#fff', 4, s='#c3d5df', sw=3) for x in (60, 460, 1120, 1380))
    s += rett(40, 50, 200, 66, VERDE, 6) + scritta('USCITA', 118, 96, 32, '#fff') + P('M192 83h30m-12 -12l12 12l-12 12', 'none', s='#fff', w=6, cap='round')
    # porte degli ambulatori con il medico
    for x, c, t_ in ((90, '#3a84b0', '1'), (1290, '#4e9a78', '2')):
        s += rett(x - 16, 230, 232, 570, '#fff', 4) + rett(x, 246, 200, 554, c, 3) + rett(x + 24, 280, 152, 150, '#cfe6f2', 5) + P(f'M{x + 40} 410l60 -110M{x + 80} 414l54 -98', 'none', s='#fff', w=9, o=.7) + rett(x + 166, 540, 14, 44, '#dfe5ea', 6) + rett(x - 6, 140, 212, 70, BLU, 8) + scritta('VISITE ' + t_, x + 100, 190, 40, '#ffffff', largo=180)
    s += rett(90, 246, 200, 554, '#eaf3f7') + rett(110, 300, 110, 90, '#cfe6f2', 4) + rett(104, 620, 170, 24, '#8fc4e0', 6) + rett(112, 644, 12, 150, '#9fb0c0') + rett(254, 644, 12, 150, '#9fb0c0') + poli([(290, 246), (350, 216), (350, 830), (290, 800)], '#3a84b0', s='#2a6488', w=3) + cer(338, 540, 9, '#dfe5ea')
    s += persona(200, 806, 1.3, t={'taglio': 'caschetto', 'cap': 'nero', 'occhiali': True, 'sg': .5, 'pelle': PELLI[1]}, abito={'maglia': '#ffffff', 'pant': '#8fb5cf', 'pelle': PELLI[1]}, bd=((52, -200), (66, -244), 'aperta', -84, -1), tra=P('M-12 -230Q-16 -196 -2 -190Q12 -196 10 -230', 'none', s='#39414d', w=3.4) + cer(-2, -186, 5, '#8793a0'))
    # accettazione e numeri
    s += rett(560, 60, 480, 110, '#22303c', 10) + scritta('SALA D’ATTESA', 800, 136, 54, GIALLO, largo=430) + rett(620, 210, 360, 180, '#39414d', 8) + rett(634, 224, 332, 152, '#0f1820', 4) + scritta('A 12', 800, 334, 96, '#7fe08a')
    s += quadro(410, 250, 120, 150, rett(420, 260, 100, 130, '#dff0e6') + P('M470 380C424 346 430 300 454 300C464 300 470 310 470 316C470 310 476 300 486 300C510 300 516 346 470 380Z', ROSSO)) + quadro(1080, 240, 150, 180, rett(1092, 252, 126, 156, '#fdf6d2') + gr(mano(0, 0, -90, 'aperta', PELLI[0], 2.2), 1150, 350) + P('M1106 276q14 -16 28 0M1180 284q10 -14 22 0', 'none', s=AZZ, w=5, cap='round')) + orologio(1548, 120, 36, BLU)
    s += rett(560, 560, 480, 30, '#8a5f3c', 5) + rett(576, 590, 448, 210, '#c9a06a') + ''.join(rett(588 + k * 110, 606, 96, 180, '#dcb985', 4) for k in range(4)) + persona(700, 760, 1.0, t={'taglio': 'coda', 'cap': 'biondo', 'sg': -.3}, abito={'maglia': '#4e9a78'}) + rett(560, 560, 480, 30, '#8a5f3c', 5) + rett(576, 590, 448, 210, '#c9a06a') + ''.join(rett(588 + k * 110, 606, 96, 180, '#dcb985', 4) for k in range(4)) + gr(rett(-50, -66, 100, 62, '#39414d', 5) + rett(-42, -58, 84, 46, '#8fc4e8', 3) + rett(-10, -6, 20, 8, '#39414d'), 860, 560) + vaso(980, 560, ROSSO, '#f5d742', .8) + gr(rett(-30, -10, 60, 12, '#fff', 2), 620, 558)
    # sedie e chi aspetta
    s += ''.join(sedia(x, 900, 1.5, c) for x, c in ((1100, AZZ), (1210, AZZ))) + siede(1104, 906, 1.2, {'taglio': 'velo', 'cap': '#b55a72', 'sg': -.3, 'pelle': PELLI[1]}, {'maglia': '#8a7a5c', 'pant': '#33476b', 'pelle': PELLI[1]}, bs=((-40, -108), (-10, -92), 'presa', 10, 1), bd=((40, -108), (14, -90), 'presa', 170, -1), tra=rett(-24, -112, 50, 34, '#f0d24a', 2) + P('M1 -112v34', 'none', s='#8a7a2c', w=2))
    s += pianta(1040, 1000, 1.3, '#3a78b0') + pianta(430, 800, 1.1, ROSSO)
    # il volontario accompagna la signora: braccio offerto, cartellina con domande e medicine
    s += giacca(820, 1140, 1.5, {'cap': 'castano', 'barba': 'castano', 'sg': -.5}, None, bs=((-48, -184), (-34, -152), 'piatta', 170, 1), bd=((48, -184), (50, -140), 'presa', 90, -1))
    s += persona(660, 1146, 1.4, t={'taglio': 'caschetto', 'cap': 'bianco', 'occhiali': True, 'anziano': True, 'sg': .4}, abito={'maglia': '#b55a72', 'gonna': '#39566b', 'scarpe': '#6a4a30'}, bd=((48, -186), (74, -164), 'piatta', 6, -1), bs=((-48, -184), (-24, -158), 'presa', 20, 1), tra=gr(rett(-30, -40, 58, 74, '#f0d24a', 4) + rett(-24, -30, 46, 58, '#fff') + P('M-16 -18h30M-16 -6h22M-16 6h30M-16 18h18', 'none', s='#3a78b0', w=3.4), -30, -150, 1, -6))
    s += gr(rett(-40, -56, 80, 58, '#8a4a3a', 10) + P('M-18 -56q18 -28 36 0', 'none', s='#5a2f24', w=7) + rett(-8, -40, 16, 10, GIALLO, 2), 900, 1150, 1.05)
    s += persona(360, 1110, 1.38, t={'cap': 'grigio', 'taglio': 'pelato', 'anziano': True, 'sg': .4}, abito={'maglia': '#4e8f57', 'pant': '#5a6b7c'}, bs=((-46, -182), (-52, -138), 'presa', 90, 1), dietro=linea([(-54, -136), (-60, -2)], '#7a4a2c', 7))
    s += gr(rett(-80, -300, 160, 300, '#c8444c', 8) + rett(-66, -286, 100, 200, '#cfe6f2', 4) + ''.join(rett(-58 + (k % 3) * 32, -276 + (k // 3) * 62, 22, 44, c, 3) for k, c in enumerate((ROSSO, '#f0c92f', '#3a78b0', VERDE, '#8fc4e8', '#d9822b', '#f4f6f8', '#3a78b0', ROSSO))) + rett(44, -230, 26, 60, '#22303c', 3) + rett(-50, -60, 70, 34, '#22303c', 4), 1500, 1060, 1.1) + gr(rett(-44, -16, 88, 18, '#fff', 3) + rett(-44, -16, 88, 6, ROSSO), 1230, 1100, 1, 8) + gr(ombra(0, 2, 40, 7, .3) + P('M-30 -70H30L24 0H-24Z', '#697581') + rett(-34, -78, 68, 12, '#8793a0', 4), 1340, 1150, 1.1)
    s += gr(ombra(0, 2, 56, 8, .3) + P('M-22 -128H22L52 0H-52Z', GIALLO, s='#c9b800', w=3, giunti='round') + poli([(-26, -36), (0, -84), (26, -36)], '#fff', s='#22262e', w=5, giunti='round') + rett(-3.5, -68, 7, 17, '#22262e', 2) + cer(0, -44, 4, '#22262e'), 130, 1140, 1.1)
    return documento(s)


# ---- i nostri servizi
def sociale(x, y, s=1, rampa=True):
    """Mezzo dei servizi sociali visto di fianco, muso a destra: grigio chiaro con la fascia gialla filettata di ciano, come nelle foto. (x, y) è a terra in mezzo; lungo circa 430."""
    g, g2 = '#b9b0a6', '#9a9188'
    b = ombra(0, 2, 220, 16, .4)
    if rampa:
        b += poli([(-206, -34), (-196, -34), (-372, 2), (-392, 2)], '#8793a0') + P('M-216 -32L-376 0', 'none', s='#c3ccd6', w=4) + poli([(-206, -184), (-196, -196), (-312, -236), (-318, -224)], g2, s='#6f675f', w=2) + linea([(-204, -130), (-268, -212)], '#697581', 5)
    b += P('M-212 -40V-140Q-210 -186 -180 -194H18Q58 -192 88 -146L150 -126Q206 -116 210 -80V-36H-212Z', g, s='#7d756c', w=2.4, giunti='round')
    b += P('M-130 -194H-62L-98 -36H-166Z', '#e9cf6a') + P('M-142 -194H-128L-164 -36H-178ZM-64 -194H-50L-86 -36H-100Z', CIANO)
    b += P('M-196 -142Q-194 -174 -176 -180H-112L-122 -128H-196Z', '#2b3a46') + P('M-100 -180H-16V-128H-110Z', '#2b3a46') + P('M-4 -180H14Q46 -178 72 -140L66 -128H-4Z', '#3c5260') + P('M20 -174l22 40M6 -174l26 44', 'none', s='#fff', w=5, o=.35)
    b += P('M-110 -128V-44M-10 -184V-44M84 -140L90 -60', 'none', s='#7d756c', w=2.4) + rett(-104, -112, 22, 7, '#39414d', 3) + rett(-6, -112, 22, 7, '#39414d', 3) + rett(-212, -82, 300, 15, '#4b525b', 3) + P('M68 -142q-4 -18 12 -18h8v20Z', g2)
    b += scritta('SERVIZI SOCIALI', 18, -92, 15, BLU, largo=118) + gr(stemma(40), 116, -98)
    b += P('M168 -116Q196 -110 202 -92L172 -90Z', '#f4f2e0', s='#8793a0', w=2) + rett(-216, -150, 12, 52, '#c81f24', 4) + P('M130 -60H214V-36Q212 -24 196 -24H150ZM-216 -60H-176L-186 -24H-204Q-216 -26 -216 -38Z', '#4b525b')
    b += ruota(-132, -34, 35) + ruota(118, -34, 35) + linea([(-160, -200), (10, -200)], '#39414d', 6)
    return gr(b, x, y, s)


def segnale_posto(x, y, s=1):
    """Cartello del posto riservato, fondo blu e simbolo internazionale bianco."""
    return gr(ombra(0, 2, 26, 6, .3) + rett(-5, -260, 10, 260, '#8793a0') + rett(-44, -350, 88, 100, '#fff', 8) + rett(-39, -345, 78, 90, '#1456a8', 6) + cer(-4, -328, 8, '#fff') + P('M-4 -318V-294H16L26 -272', 'none', s='#fff', w=8, cap='round', giunti='round') + P('M-4 -308H12', 'none', s='#fff', w=6, cap='round') + P('M-14 -306A20 20 0 1 0 14 -280', 'none', s='#fff', w=6, cap='round'), x, y, s)


def scena_carrozzina():
    inizia(331)
    s = cielo('#8fcbee', '#e6f3fa') + nuvola(180, 90, 1.1) + nuvola(930, 80, 1) + nuvola(480, 210, .8) + nuvola(60, 230, .6) + aereo(690, 90, 1) + mongolfiera(1490, 90, 1, ROSSO, '#ffffff') + aquilone(260, 210, 1, '#3a78b0', '#f5e04a') + uccelli([(560, 80, 1), (604, 62, .8), (1440, 250, 1), (1476, 232, .8), (1500, 262, .7)]) + monti(400, 90, '#9dbac8', 170, 21)
    s += P('M-20 660H1620V1220H-20Z', '#d9cbb4') + chiesa(420, 690, 1.05)
    # il teatro con la rampa
    s += rett(780, 200, 600, 490, sfuma([(0, '#f0c9a4'), (1, '#dca679')])) + rett(760, 180, 640, 30, '#b98a5c') + P('M800 180L1080 70L1360 180Z', '#f0c9a4', s='#b98a5c', w=14, giunti='round') + gr(P('M-44 -24Q-20 -12 0 -24Q4 20 -22 30Q-46 20 -44 -24Z', GIALLO, s='#8a7a2c', w=3) + P('M-34 -2q6 -6 10 0M-20 -2q6 -6 10 0M-32 12q10 10 20 0', 'none', s='#39414d', w=3) + P('M6 -14Q26 -26 50 -14Q52 28 28 38Q4 28 6 -14Z', '#fff', s='#8793a0', w=3) + P('M16 6q5 6 10 0M32 6q5 6 10 0M18 26q10 -10 20 0', 'none', s='#39414d', w=3), 1080, 126, .82)
    s += rett(880, 226, 400, 66, ROSSO, 8) + scritta('TEATRO', 1080, 276, 48, '#fff') + ''.join(rett(x, 310, 92, 126, '#fff', 3) + rett(x + 7, 317, 78, 112, c, 2) + d for x, c, d in ((806, '#cfe9f7', gr(stella_gialla(), 852, 376)), (1262, '#f9e0e6', gr(P('M-22 20V-18L24 -28V10', 'none', s=BLU, w=7) + cer(-30, 20, 11, BLU) + cer(16, 10, 11, BLU), 1308, 378))))
    s += rett(960, 330, 240, 340, '#7a3b2c', 6) + ''.join(rett(x, 344, 104, 326, '#8fbfd6', 4) + P(f'M{x + 14} 640l70 -180', 'none', s='#fff', w=10, o=.4) + rett(x + (84 if x < 1080 else 8), 500, 10, 60, GIALLO, 4) for x in (972, 1084)) + lampione(900, 690, 1) + lampione(1250, 690, 1)
    s += rett(930, 664, 300, 26, '#c3b49a') + poli([(930, 664), (930, 690), (770, 690)], '#a89a80') + linea([(930, 640), (780, 666)], '#39566b', 7) + linea([(930, 640), (930, 680)], '#39566b', 6) + linea([(850, 654), (850, 684)], '#39566b', 6)
    s += casa(1410, 690, 210, 3, '#e5b3a0', TEG2, '#3f6f86', 0, 2) + casa(-60, 690, 250, 3, '#eccb9a', TEGOLE, '#4c7a55', 0, 3) + albero(690, 700, .95)
    s += P('M-20 690H1620V730H-20Z', '#b9ad98') + P('M-20 730H1620V1220H-20Z', '#6f7a86') + ''.join(rett(x, 770, 90, 12, '#e9eef3', 3) for x in range(-20, 1600, 170))
    # marciapiede davanti con lo scivolo
    s += P('M-20 1010H1620V1220H-20Z', '#d9cbb4') + P('M-20 1010H1620V1030H-20Z', '#b3a487') + P(''.join(f'M{x} 1030l-26 190' for x in range(30, 1700, 130)) + 'M-20 1110H1620', 'none', s='#c2b293', w=3) + P('M900 1010H1160L1200 1096H860Z', '#c9a45c') + ''.join(cer(x, y, 7, '#a8853f') for y in (1030, 1052, 1074) for x in range(892 + (y // 22 % 2) * 12, 1170, 34))
    s += P('M60 800L0 1000M780 800L830 1000', 'none', s='#f0d24a', w=10) + P('M60 800H780', 'none', s='#f0d24a', w=10)
    s += sociale(330, 984, 1.38, False) + segnale_posto(700, 1030, 1.15)
    # la signora che usa la carrozzina parla con il volontario; l'amica ha i biglietti
    s += in_carrozzina(1030, 1130, 1.5, {'taglio': 'ricci', 'cap': 'grigio', 'sg': .5}, {'maglia': '#b55a72', 'pant': '#33476b'}, BLU, bd=((28, -136), (50, -160), 'aperta', -60, -1), bs=((-62, -128), (-34, -102), 'presa', 40, 1))
    s += giacca(1290, 1140, 1.5, {'cap': 'nero', 'sg': -.5, 'pelle': PELLI[1]}, {'pelle': PELLI[1]}, bs=((-50, -184), (-66, -146), 'aperta', 140, 1), bd=((48, -184), (52, -140), 'piatta', 88, -1))
    s += persona(820, 1120, 1.42, t={'taglio': 'caschetto', 'cap': 'rosso', 'occhiali': True, 'sg': .4}, abito={'maglia': '#4e8f57', 'gonna': '#39566b'}, bs=((-50, -188), (-34, -152), 'presa', 30, 1), tra=gr(rett(-30, -16, 46, 26, '#f0d24a', 3) + rett(-22, -24, 46, 26, '#fff8c9', 3, s='#c9a03a', sw=2) + P('M-12 -14h26M-12 -6h18', 'none', s=ROSSO, w=3), -30, -158))
    s += cane(1510, 1150, 1.15, flip=True, pett=None) + piccione(430, 1080) + piccione(600, 1160, 1, '#a7a0a8') + gr(rett(-60, -30, 120, 32, '#a86a48', 5) + chioma(0, -52, 34, '#5c9a48', 8) + ''.join(cer(a_, b_, 7, c) for a_, b_, c in ((-24, -60, ROSSO), (4, -74, '#f5d742'), (26, -52, '#fff'))), 90, 1160, 1.2) + tombino(360, 1150, 1.2)
    return documento(s)


def stella_gialla():
    return P('M0 -34L10 -11L34 -10L15 6L22 30L0 16L-22 30L-15 6L-34 -10L-10 -11Z', GIALLO, s='#c9a03a', w=3, giunti='round')


def scena_accoglienza():
    inizia(341)
    s = stanza('#eef5fa', '#d8e8f1', '#a9cbdd', mattonelle(800, '#f2f5f6', '#cfe0d8'), 800)
    s += rett(440, 40, 720, 110, VERDE, 12) + scritta('ACCOGLIENZA SANITARIA', 800, 114, 46, '#ffffff', largo=640)
    f = cielo('#9fd3f0', '#e3f3fa') + nuvola(140, 200, .7) + sole(300, 190, 24) + monti(400, 80, '#8fb58a', 90, 8, 600) + pino(120, 470, .8) + casa(200, 470, 110, 2, '#eccb9a', TEGOLE, col=2)
    s += finestrone(60, 110, 300, 320, f, AZZ)
    s += rett(450, 200, 230, 210, '#fff', 8, s=ROSSO, sw=7) + scritta('EMERGENZA', 565, 250, 28, ROSSO) + scritta('112', 565, 368, 104, ROSSO) + rett(710, 200, 230, 210, '#fff', 8, s=BLU, sw=7) + scritta('CONSIGLI', 825, 250, 28, BLU) + scritta('116117', 825, 352, 56, BLU, largo=190)
    s += quadro(970, 200, 190, 210, rett(982, 212, 166, 186, '#eef7ee') + gr(P('M0 46C-58 4 -50 -40 -22 -40C-8 -40 0 -28 0 -20C0 -28 8 -40 22 -40C50 -40 58 4 0 46Z', ROSSO) + P('M-44 2h24l8 -18l12 34l10 -22l6 6h28', 'none', s='#fff', w=5, giunti='round'), 1065, 304)) + orologio(1230, 120, 46, BLU)
    s += rett(430, 470, 340, 14, '#8a5f3c', 4) + ''.join(gr(d, x, 486) for x, d in ((470, P('M-14 0Q-34 40 -24 96H24Q34 40 14 0Z', ROSSO) + P('M0 4V94', 'none', s='#fff', w=3)), (560, rett(-34, 20, 68, 62, '#f0c92f', 10) + P('M-20 22Q0 -30 20 22', 'none', s='#8a5f3c', w=6)), (640, P('M-28 20Q0 -8 28 20Z', '#3a78b0') + rett(-28, 20, 56, 12, '#175f92', 5)), (720, P('M-12 0Q-30 50 -26 110H26Q30 50 12 0Z', '#4e8f57')))) + quadro(840, 450, 130, 110, rett(852, 462, 106, 86, '#cfe9f7') + P('M852 548q30 -60 56 -24t50 -10v34Z', '#5c9a48')) + quadro(1030, 450, 150, 120, rett(1042, 462, 126, 96, '#fdf6d2') + gr(mano(0, 0, -90, 'aperta', PELLI[3], 1.9), 1105, 542))
    s += pianta(1110, 800, 1.1, '#3a78b0') + gr(rett(-34, -130, 68, 130, '#f4f7f8', 6, s='#b9c6d2', sw=2) + P('M-26 -130V-176Q-26 -196 0 -196T26 -176V-130Z', '#8fd0ee') + rett(-20, -104, 40, 30, '#39414d', 4) + rett(-12, -100, 8, 10, AZZ) + rett(4, -100, 8, 10, ROSSO), 560, 800)
    # paravento, lettino, infermiera che misura la pressione
    s += ''.join(rett(x, 330, 104, 440, c, 3, s='#8793a0', sw=5) + P(f'M{x + 26} 340V760M{x + 52} 340V760M{x + 78} 340V760', 'none', s='#fff', w=4, o=.6) + cer(x + 8, 782, 10, '#39414d') + cer(x + 96, 782, 10, '#39414d') for x, c in ((1270, '#9fd0c4'), (1380, '#8fc4e0'), (1490, '#9fd0c4')))
    s += rett(1300, 280, 260, 18, '#8a5f3c', 4) + ''.join(rett(1314 + k * 48, 280 - a_, 36, a_, c, 4) + rett(1314 + k * 48, 280 - a_ * .6, 36, 14, '#fff') for k, (a_, c) in enumerate(((54, ROSSO), (44, '#3a78b0'), (60, VERDE), (48, '#f0c92f'), (40, '#8793a0')))) + gr(cassetta(0, 0, 1), 130, 660) + rett(40, 660, 250, 140, '#dfe8ee', 6) + ''.join(rett(52, 672 + k * 42, 226, 34, '#fff', 4, s='#b9c6d2', sw=2) + rett(144, 684 + k * 42, 42, 8, '#8793a0', 4) for k in range(3))
    s += ombra(1000, 1060, 260, 16, .35) + P('M830 950V1060M1180 950V1060', 'none', s='#8793a0', w=12) + rett(800, 916, 410, 40, '#5f9fc4', 12) + rett(1120, 888, 84, 34, '#fff', 12, s='#c3ccd6', sw=2)
    s += persona(960, 1060, 1.44, anca=(0, -100), collo=(0, -192), t={'cap': 'grigio', 'barba': 'grigio', 'sg': -.4}, abito={'maglia': '#d9ae33', 'manica': 'corta', 'pant': '#39566b'}, gs=((-20, -62), (-18, -12), 0, -1), gd=((20, -62), (22, -12), 0, 1), bs=((-56, -142), (-92, -128), 'aperta', 172, 1), bd=((44, -146), (40, -104), 'piatta', 80, -1), davanti=caps((-38, -165), (-52, -146), 27, 26, '#2f5d86') + P('M-50 -136C-52 -108 -72 -104 -78 -122', 'none', s='#39414d', w=3.6, cap='round'))
    s += persona(730, 1090, 1.5, t={'taglio': 'coda', 'cap': 'nero', 'sg': .5, 'pelle': PELLI[2]}, abito={'maglia': '#4fb0a0', 'pant': '#4fb0a0', 'pelle': PELLI[2], 'guanti': '#8fc4e8'}, bd=((54, -184), (70, -152), 'presa', 30, -1), bs=((-44, -184), (-18, -154), 'presa', 30, 1), tra=P('M-12 -230Q-16 -196 -2 -190Q12 -196 10 -230', 'none', s='#39414d', w=3.4), davanti=cer(78, -146, 13, '#fff', s='#39414d', w=3.4) + linea([(78, -146), (84, -153)], ROSSO, 2.4))
    # volontario che accoglie mamma e bambina
    s += giacca(1410, 1120, 1.48, {'taglio': 'lungo', 'cap': 'castano', 'sg': -.5}, None, bs=((-52, -192), (-82, -164), 'aperta', 164, 1), bd=((46, -184), (26, -150), 'presa', 150, 1), tra=gr(rett(-24, -32, 48, 62, '#39414d', 4) + rett(-19, -26, 38, 52, '#fff') + P('M-12 -16h24M-12 -6h18M-12 4h24', 'none', s='#8793a0', w=3), 28, -150))
    s += persona(300, 1120, 1.46, t={'taglio': 'velo', 'cap': '#3a78b0', 'sg': .5, 'pelle': PELLI[1]}, abito={'maglia': '#b55a72', 'gonna': '#33476b', 'pelle': PELLI[1]}, bd=((48, -184), (64, -142), 'presa', 70, -1)) + persona(440, 1120, .98, t={'taglio': 'ricci', 'cap': 'nero', 'sg': .4, 'pelle': PELLI[1], **BIMBO}, abito={'maglia': '#f0c92f', 'gonna': ROSSO, 'pelle': PELLI[1]}, bs=((-44, -200), (-48, -222), 'nessuna', -90, 1), bd=((46, -184), (24, -152), 'presa', 150, 1), tra=gr(cer(0, -14, 13, '#c98f5c') + cer(-9, -25, 5, '#c98f5c') + cer(9, -25, 5, '#c98f5c') + ell(0, 8, 13, 16, '#c98f5c') + cer(-4, -16, 2, '#22262e') + cer(4, -16, 2, '#22262e'), 20, -152))
    s += sedia(120, 1060, 1.5, AZZ) + gr(rett(-50, -92, 100, 94, '#1f7fc0', 18) + rett(-38, -54, 76, 42, '#175f92', 8) + P('M-18 -92q18 -26 36 0', 'none', s='#0f4f80', w=8), 90, 1170, .95) + pianta(1560, 1080, 1.3, ROSSO) + gr(bottiglia_acqua(), 1130, 1176, .8) + gr(rett(-38, -60, 76, 62, '#fff', 5, s='#b9c6d2', sw=3) + rett(-38, -40, 76, 20, '#8fc4e8') + scritta('GUANTI', 0, -25, 14, BLU), 236, 658, .9) + gr(cer(0, -26, 28, ROSSO) + P('M-27 -32Q0 -14 27 -32M-16 -48Q4 -26 -6 1', 'none', s='#fff', w=5), 600, 1172, 1.1) + gr(rett(-60, -18, 120, 20, '#c98f5c', 5) + cer(-34, -30, 12, ROSSO) + rett(-10, -44, 26, 26, '#3a78b0', 3) + poli([(28, -18), (42, -44), (56, -18)], '#f0c92f'), 860, 1172, 1.1)
    return documento(s)


def scena_mani():
    inizia(351)
    s = rett(0, 0, L, A, '#dff0f5') + P(''.join(f'M0 {y}H1600' for y in range(0, 800, 66)) + ''.join(f'M{x} 0V800' for x in range(0, 1601, 66)), 'none', s='#bcdbe6', w=3) + ''.join(rett(x * 66 + 3, y * 66 + 3, 60, 60, c) for x, y, c in ((0, 1, '#8fc9dc'), (2, 0, '#f6e58a'), (4, 1, '#8fc9dc'), (1, 3, '#f6e58a'), (3, 4, '#a9d9c2'), (0, 5, '#a9d9c2'), (5, 6, '#8fc9dc'), (23, 5, '#f6e58a'), (21, 6, '#a9d9c2'), (19, 7, '#8fc9dc'), (2, 7, '#8fc9dc'), (23, 0, '#a9d9c2'), (18, 5, '#8fc9dc'), (1, 9, '#f6e58a'), (23, 8, '#8fc9dc')))
    s += rett(380, 30, 840, 92, BLU, 10) + scritta('MANI PULITE IN 5 MOSSE', 800, 96, 48, GIALLO, largo=760)
    pel = PELLI
    passi = ((rubinetto(-46, 62, 1.1, 60) + mano(0, 46, 0, 'aperta', pel[0], 1.9), AZZ), (gr(rett(-22, -30, 44, 62, '#f2a9c0', 8) + rett(-8, -48, 16, 20, '#fff') + rett(-8, -56, 34, 10, '#fff', 4), -24, 20) + mano(28, 54, -90, 'aperta', pel[3], 1.7), '#d9607a'), (mano(-34, 44, -60, 'aperta', pel[1], 1.9) + mano(36, 44, -120, 'aperta', pel[1], 1.9, 1) + ''.join(cer(a_, b_, q, '#fff', s='#8fd0ee', w=2.4) for a_, b_, q in ((-4, -10, 12), (16, -26, 9), (-20, -32, 8), (0, 24, 10), (4, -44, 6))), VERDE), (gr(rubinetto(-46, 62, 1.1, 78), 0, 0, 1, 0, True) + mano(20, 42, 196, 'aperta', pel[4], 1.9, 1) + ''.join(cer(a_, b_, q, '#fff', s='#8fd0ee', w=2.4) for a_, b_, q in ((-22, 74, 9), (-36, 88, 6), (-8, 88, 7), (-24, 100, 5), (6, 76, 5))), '#d9a441'), (P('M-52 -50H52V34Q26 48 0 36T-52 34Z', '#fff', s=ROSSO, w=4) + P('M-52 -30H52', 'none', s=ROSSO, w=7) + mano(-8, 60, -74, 'aperta', pel[0], 1.5), ROSSO))
    for j, (d, c) in enumerate(passi):
        x = 400 + j * 200
        s += rett(x - 88, 150, 176, 220, '#fff', 12, s=c, sw=6) + gr(d, x, 250) + cer(x - 62, 176, 24, c) + scritta(str(j + 1), x - 62, 187, 32, '#fff')
    s += orologio(1420, 130, 62, BLU) + quadro(1400, 230, 150, 170, rett(1412, 242, 126, 146, '#e7f5ec') + gr(scritta('40-60', 0, 0, 42, VERDE) + scritta('SECONDI', 0, 34, 20, VERDE), 1475, 326)) + quadro(90, 130, 190, 190, gr(stemma(140), 185, 226))
    # specchi
    for j, x in enumerate((330, 700, 1070)):
        s += rett(x - 130, 420, 260, 210, '#8793a0', 14) + rett(x - 120, 430, 240, 190, sfuma([(0, '#bfe3ee'), (1, '#eefafd')]), 10) + P(f'M{x - 90} {600 - j * 14}l{80 + j * 20} -140M{x - 50} {606 - j * 10}l70 -130', 'none', s='#fff', w=10, o=.8)
    s += rett(1290, 506, 240, 20, '#8a5f3c', 4) + gr(rett(-50, -70, 100, 70, '#fff', 5, s='#b9c6d2', sw=3) + rett(-50, -50, 100, 26, '#8fc4e8') + scritta('GUANTI', 0, -30, 19, BLU) + P('M-18 -70q18 -24 36 0Z', '#8fc4e8'), 1350, 506) + gr(rett(-22, -60, 44, 60, '#f2a9c0', 8) + rett(-8, -78, 16, 20, '#fff') + rett(-8, -86, 32, 9, '#fff', 4), 1450, 506) + vaso(1505, 506, ROSSO, '#f5d742', .7)
    s += P('M-20 800H1620V1220H-20Z', '#e9dfc8') + P(''.join(f'M-20 {y}H1620' for y in (880, 980, 1100)) + ''.join(f'M{800 + (x - 800) * .8:.0f} 800L{800 + (x - 800) * 1.3:.0f} 1200' for x in range(0, 1700, 160)), 'none', s='#cdbf9f', w=3)
    s += rett(1400, 590, 160, 12, '#8793a0', 5) + P('M1420 600H1500V740H1420Z', '#f0c92f') + P('M1420 700H1500M1420 714H1500', 'none', s='#fff', w=6) + P('M1516 600H1552V690H1516Z', '#fff', s='#c3d5df', w=2) + P('M1516 666H1552', 'none', s=ROSSO, w=6)
    # chi si lava le mani, dietro al lavabo lungo
    bolle = lambda x, y, e: ''.join(cer(x + a_, y + b_, q, '#fff', s='#8fd0ee', w=2) for a_, b_, q in e)  # noqa: E731
    s += persona(330, 1120, 1.4, t={'taglio': 'ricci', 'cap': 'nero', 'pelle': PELLI[3], 'sg': .3}, abito={'maglia': '#4fb0a0', 'manica': 'corta', 'pelle': PELLI[3]}, bs=((-50, -178), (-16, -158), 'piatta', 8, 1), bd=((50, -178), (16, -152), 'piatta', 172, -1))
    s += persona(560, 1120, 1.2, t={'taglio': 'coda', 'cap': 'biondo', 'sg': -.3, **BIMBO}, abito={'maglia': '#f0c92f', 'manica': 'corta', 'pelle': PELLI[0]}, bs=((-48, -196), (-16, -182), 'piatta', 8, 1), bd=((48, -196), (16, -176), 'piatta', 172, -1))
    s += persona(800, 1120, 1.24, t={'cap': 'castano', 'sg': .3, **BIMBO}, abito={'maglia': ROSSO, 'manica': 'corta'}, bs=((-46, -196), (-20, -172), 'aperta', -20, 1), bd=((46, -196), (20, -172), 'aperta', 200, -1))
    s += rett(170, 896, 800, 130, '#f6f9fa', 20, s='#b9c6d2', sw=3) + rett(170, 896, 800, 26, '#dfe8ec', 12) + ell(570, 908, 370, 9, '#a9dcec') + P('M220 970h700', 'none', s='#dfe8ec', w=6) + rett(260, 1026, 60, 120, '#c3d0d8') + rett(820, 1026, 60, 120, '#c3d0d8') + ombra(570, 1148, 420, 14, .3)
    s += ''.join(gr(rubinetto(0, 0, 1, 0), x, 906, 1.0) for x in (268, 498, 880)) + ''.join(P(f'M{x + 54} 858h16l3 46h-22Z', '#8fd0ee', o=.9) for x in (268, 498))
    s += bolle(330, 900, ((-20, 0, 12), (4, 6, 15), (24, -2, 9), (-2, -14, 7))) + bolle(560, 902, ((-16, 0, 10), (8, 4, 13), (24, 0, 8))) + bolle(800, 904, ((-22, 0, 11), (0, 4, 14), (22, -2, 9), (38, -40, 7), (-34, -52, 6))) + gr(rett(-15, -40, 30, 40, '#f2a9c0', 6) + rett(-5, -52, 10, 14, '#fff') + rett(-5, -58, 24, 7, '#fff', 3), 210, 900)
    # il volontario infila i guanti prima del servizio
    gu = '#3f8fd0'
    s += giacca(1160, 1130, 1.5, {'cap': 'bruno', 'occhiali': True, 'sg': .3}, {'guanti': gu}, bs=((-52, -178), (-14, -160), 'piatta', 10, 1), bd=((54, -184), (34, -206), 'aperta', -80, -1))
    s += tavolo(1290, 1130, 270, 200, '#dfe8ee', 16) + gr(cassetta(0, 0, 1), 1480, 930) + gr(rett(-50, -50, 100, 52, '#fff', 5, s='#b9c6d2', sw=3) + rett(-50, -36, 100, 22, gu) + P('M-20 -50q-6 -26 4 -34M0 -50V-88M18 -50q10 -22 4 -34', 'none', s=gu, w=11, cap='round'), 1355, 930)
    s += gr(ombra(0, 2, 44, 8, .3) + P('M-36 -90H36L28 0H-28Z', '#8793a0') + rett(-42, -100, 84, 14, '#aab5c0', 4) + P('M-10 -70l10 -12l10 12M14 -52v16h-12M-14 -52v16h12', 'none', s='#fff', w=5), 1010, 1174) + gr(rett(-60, -40, 120, 42, '#c98f5c', 8) + P('M-50 -40h100M-60 -22h120', 'none', s='#8a5f3c', w=4) + ''.join(rett(-52 + k * 36, -58, 32, 22, c, 7) for k, c in enumerate(('#fff', '#8fc4e8', '#f6e58a'))), 110, 1160, 1.2) + gr(rett(-50, -12, 100, 14, AZZ, 5) + P('M-36 -5h72', 'none', s='#fff', w=3), 560, 1186, 1.2)
    return documento(s)


def scena_mezzi():
    inizia(361)
    s = rett(0, 0, L, 820, sfuma([(0, '#e6ebef'), (1, '#cfd8df')])) + P(''.join(f'M0 {y}H1600' for y in range(60, 820, 60)), 'none', s='#bcc7d0', w=2.4) + rett(0, 0, 1600, 34, '#8793a0') + ''.join(rett(x, 30, 180, 16, '#fff9d6', 4) for x in (80, 430, 1010, 1360))
    s += rett(430, 70, 640, 760, '#5f7f95', 8) + rett(450, 90, 600, 740, sfuma([(0, '#9fd0ee'), (1, '#dff1f8')])) + gr(nuvola(0, 0, .9) + nuvola(330, 40, .7), 500, 170) + P('M450 560Q600 470 760 530T1050 500V830H450Z', '#8fb58a') + casetta(480, 620, .62, 190, 2, '#eccb9a') + pino(1000, 640, .9) + P('M450 640H1050V830H450Z', '#b9ad98') + ''.join(rett(450, 90 + k * 20, 600, 18, '#c3d0d8') for k in range(3))
    # parete sinistra: attrezzi e cartelli
    s += rett(30, 90, 360, 90, BLU, 8) + scritta('TUTTO PRONTO?', 210, 150, 40, GIALLO, largo=320) + rett(40, 200, 340, 164, '#fff', 6, s='#8793a0', sw=4) + ''.join(rett(62, 214 + k * 37, 26, 26, '#eef7ee', 4, s=VERDE, sw=4) + (P(f'M{67} {228 + k * 37}l7 8l12 -18', 'none', s=VERDE, w=5, cap='round') if k < 3 else '') + rett(106, 222 + k * 37, w_, 10, '#9fb0c0', 5) for k, w_ in enumerate((220, 170, 240, 190)))
    s += rett(40, 450, 340, 14, '#8a5f3c', 4) + ''.join(gr(d, x, 450) for x, d in ((90, rett(-30, -66, 60, 66, '#fff', 6) + rett(-30, -46, 60, 24, AZZ)), (170, P('M-26 0V-46L-10 -62V-78H10V-62L26 -46V0Z', '#f0c92f') + rett(-26, -36, 52, 20, '#fff')), (250, panno(0, 0, .8, '#8fc4e8') + panno(0, -20, .8, ROSSO) + panno(0, -40, .8, '#f0c92f')), (335, rett(-28, -60, 56, 60, VERDE, 6) + P('M-5 -50h10v14h14v10h-14v14h-10v-14h-14v-10h14Z', '#fff'))))
    s += linea([(60, 520), (380, 520)], '#697581', 10) + ''.join(linea([(x, 520), (x, 790)], '#c9a06a', 9) + d for x, d in ((100, P('M76 790H124L134 830H66Z', ROSSO)), (190, P('M156 790H224V812H156Z', '#3a78b0') + P(''.join(f'M{160 + q * 10} 812l-3 24' for q in range(7)), 'none', s='#e9eef3', w=6)), (290, ''.join(linea([(290, 780), (262 + q * 11, 836)], '#f4f6f8', 9) for q in range(6)))))
    s += rett(480, 44, 250, 50, '#f4f6f8', 6, s=BLU, sw=4) + scritta('RIMESSA', 605, 82, 34, BLU)
    s += rett(1390, 490, 180, 12, '#8a5f3c', 4) + gr(P('M-14 0L-46 24L-52 130H52L46 24L14 0Z', '#1f93d0') + rett(-50, 62, 100, 44, '#f5d21f') + P('M-50 60H50M-51 108H51', 'none', s='#dfe6ec', w=8) + P('M0 4V130', 'none', s='#0f5f92', w=3), 1500, 500) + gr(P('M-30 26Q-30 -14 0 -14T30 26Z', '#f4f6f8', s='#b9c6d2', w=2) + rett(-36, 22, 72, 10, AZZ, 5), 1415, 524)
    # parete destra: bombole, zaini, orologio
    s += orologio(1290, 130, 54, BLU) + quadro(1420, 80, 150, 130, gr(stemma(100), 1495, 148)) + rett(1110, 250, 460, 16, '#697581', 3) + rett(1110, 440, 460, 16, '#697581', 3) + ''.join(gr(rett(-38, -92, 76, 92, c, 16) + rett(-30, -50, 60, 38, scuro(c, .15), 6) + rett(-38, -62, 76, 8, '#dfe6ec') + P('M-14 -92q14 -20 28 0', 'none', s='#39414d', w=6), x, 250) for x, c in ((1160, '#e8742c'),)) + ''.join(gr(rett(-18, -110, 36, 110, '#9fb5c2', 14) + rett(-18, -110, 36, 34, '#ffffff', 12, s='#8793a0', sw=1.6) + scritta('O2', 0, -34, 20, '#fff') + rett(-7, -126, 14, 18, '#8793a0', 3) + cer(12, -124, 8, '#39414d'), x, 440) for x in (1150, 1210, 1270)) + ''.join(gr(cassetta(0, 0, .8), x, 440) for x in (1370, 1490))
    s += ''.join(gr(panno(0, 0, 1, c), x, 250) for x, c in ((1390, '#f0c92f'), (1500, '#8fc4e8'))) + panno(1390, 228, 1, '#8fc4e8')
    s += P('M-20 820H1620V1220H-20Z', '#a9b2ba') + P('M-20 820H1620V836H-20Z', '#8f9aa4') + P('M320 836L120 1220M1200 836L1420 1220', 'none', s='#f0d24a', w=14) + P('M560 1000q180 -40 420 10t300 70q-200 60 -460 40t-260 -120Z', '#c3dbe6', o=.75) + P('M640 1020q120 -20 200 0M900 1090q90 14 170 -6', 'none', s='#fff', w=6, o=.8)
    s += mezzo.retro(760, 1010, 2.02, False, gr(rett(-44, -74, 88, 16, '#1f7fc0', 6) + rett(-40, -92, 80, 20, '#f6f8f8', 7) + P('M-34 -58L-42 -40M34 -58L42 -40', 'none', s='#697581', w=5), 0, -2))
    # lavaggio, controllo della lista e del materiale
    s += vol(330, 1130, 1.48, {'taglio': 'coda', 'cap': 'castano', 'sg': .5}, {'guanti': '#3f8fd0'}, True, bd=((58, -214), (84, -250), 'piatta', -60, -1), bs=((-46, -184), (-52, -142), 'presa', 90, 1), davanti=gr(rett(-22, -14, 44, 28, '#f6e58a', 7) + cer(18, 16, 7, '#fff') + cer(-10, 20, 9, '#fff') + cer(4, 30, 5, '#fff'), 100, -270, 1, -20))
    s += giacca(1160, 1140, 1.5, {'cap': 'grigio', 'barba': 'grigio', 'occhiali': True, 'sg': -.4}, None, bs=((-50, -186), (-26, -154), 'presa', 20, 1), bd=((46, -184), (18, -152), 'presa', 160, -1), tra=gr(rett(-32, -42, 64, 76, '#8a5f3c', 4) + rett(-27, -34, 54, 64, '#fff') + rett(-12, -46, 24, 10, '#8793a0', 3) + P('M-20 -22l4 4l7 -9M-20 -6l4 4l7 -9M-20 10l4 4l7 -9', 'none', s=VERDE, w=3) + P('M-4 -20h22M-4 -4h18M-4 12h22', 'none', s='#9fb0c0', w=3), -4, -150))
    s += vol(1430, 1110, 1.44, {'taglio': 'ricci', 'cap': 'nero', 'pelle': PELLI[3], 'sg': -.5}, {'pelle': PELLI[3], 'guanti': '#3f8fd0'}, True, bs=((-52, -182), (-62, -140), 'presa', 90, 1), bd=((46, -184), (52, -142), 'piatta', 86, -1), dietro=gr(rett(-34, 0, 68, 84, '#e8742c', 14) + rett(-26, 36, 52, 34, '#c25a1c', 6) + P('M-14 0q14 -20 28 0', 'none', s='#39414d', w=6), -66, -142))
    s += gr(ombra(0, 2, 46, 8, .3) + P('M-42 -64H42L32 0H-32Z', '#3a78b0') + ell(0, -64, 42, 9, '#e9f6fb') + cer(-14, -70, 11, '#fff') + cer(6, -74, 13, '#fff') + cer(24, -68, 9, '#fff') + P('M-42 -62Q0 -124 42 -62', 'none', s='#8793a0', w=4), 170, 1160, 1.25) + gr(ell(0, -8, 62, 16, '#f0d24a') + P('M-50 -8q26 -14 46 0t46 0', 'none', s='#c9a03a', w=5) + rett(-20, -30, 46, 22, '#8fd0ee', 6), 500, 1180) + cono(1300, 1180, 1.2) + gr(P('M-22 0V-52L-8 -66V-80H10V-66L22 -52V0Z', '#f0c92f') + rett(-22, -44, 44, 22, '#fff') + P('M-8 -80h-22v10', 'none', s='#c9a03a', w=6), 1040, 1180, 1.2) + gr(rett(-50, -40, 100, 42, '#c8444c', 6) + rett(-50, -28, 100, 6, '#7c1018') + P('M-20 -40v-12h40v12', 'none', s='#39414d', w=6), 760, 1180, 1.1)
    return documento(s)


# ---- in caso di calamità
def scena_calamita():
    inizia(371)
    s = cielo('#a9c6da', '#eaf1f4') + nuvola(160, 90, 1.2, '#f1f5f8') + nuvola(620, 60, 1, '#f1f5f8') + nuvola(1040, 110, 1.1, '#f1f5f8') + nuvola(1420, 60, 1, '#f1f5f8') + elicottero(1450, 130, .46, '#f0c92f', False) + uccelli([(1290, 60, 1), (1326, 44, .8), (440, 120, 1), (482, 104, .8)]) + sole(880, 130, 34) + monti(330, 130, '#9dbac8', 190, 31) + monti(380, 80, '#82a98a', 140, 32)
    s += ''.join(casetta(x, 420, .44, 190, p, c, tc=t_) for x, p, c, t_ in ((40, 2, '#eccb9a', TEGOLE), (140, 3, '#e5b3a0', TEG2), (240, 2, '#f0e2c2', TEGOLE), (1300, 2, '#eccb9a', TEG2), (1400, 3, '#e5b3a0', TEGOLE), (1500, 2, '#f0e2c2', TEG2))) + cupola(390, 420, .7) + ''.join(pino(x, 430, .6) for x in (500, 560, 1220, 1270))
    s += P('M-20 412H1620V1220H-20Z', '#9cc06c') + prato(440, 760, '#9cc06c', 26)
    # tende, bandierine, coordinamento
    s += tenda_campo(190, 640, 320, 180, '#3f74b5') + tenda_campo(1400, 650, 320, 180, '#3f74b5') + tenda_campo(480, 590, 230, 130, '#4e84bf', 1, False) + tenda_campo(1150, 590, 230, 130, '#4e84bf', 1, False)
    s += linea([(330, 470), (520, 440)], '#8793a0', 3) + ''.join(poli([(340 + k * 30, 470 - k * 4.6), (360 + k * 30, 467 - k * 4.6), (350 + k * 30, 492 - k * 4.6)], c) for k, c in enumerate((GIALLO, AZZ, '#fff', GIALLO, AZZ, '#fff')))
    s += rett(640, 440, 12, 330, '#8793a0') + rett(960, 440, 12, 330, '#8793a0') + P('M610 450L806 340L1002 450V476H610Z', GIALLO) + P('M806 340L1002 450V476H806Z', scuro(GIALLO, .12)) + rett(620, 476, 372, 54, BLU, 6) + scritta('PUNTO DI COORDINAMENTO', 806, 513, 25, '#fff', largo=340)
    s += rett(668, 560, 150, 110, '#fff', 4, s='#8793a0', sw=4) + P('M676 620q40 -34 70 -6t66 -20M700 566q10 50 -6 98M770 566q-14 40 10 98', 'none', s='#8fc45c', w=6) + cer(740, 600, 9, ROSSO) + cer(706, 634, 7, AZZ) + cer(788, 628, 7, BLU)
    s += giacca(890, 790, .84, {'cap': 'grigio', 'occhiali': True, 'sg': -.3, 'umore': 'parla'}, None, bs=((-48, -190), (-32, -232), 'presa', -74, 1), tra=radio(-30, -244, .7, -8)) + giacca(735, 790, .82, {'taglio': 'coda', 'cap': 'castano', 'sg': .4}, None) + tavolo(640, 830, 330, 100, '#dfe5ea', 14) + gr(rett(-34, -44, 68, 42, '#39414d', 4) + rett(-29, -39, 58, 32, '#8fc4e8') + rett(-42, -4, 84, 6, '#8793a0', 3), 700, 730) + gr(rett(-44, -5, 88, 7, '#fff') + P('M-30 -2h40', 'none', s=AZZ, w=3), 860, 730)
    s += P('M-20 850C300 820 700 870 1000 856S1400 830 1620 850V1220H-20Z', '#d9c9a0') + erba(0, 850, 1600, 880, 40, '#7fa652') + ''.join(sasso(x, y, .5, '#b9ab88') for x, y in ((120, 1180), (620, 1186), (1010, 1184), (1540, 960)))
    s += mezzo.fronte(1400, 940, 1.16, False)
    # acqua, coperte, zuppa calda
    s += ''.join(rett(40 + (k % 3) * 74, 860 - (k // 3) * 50, 70, 46, '#8fc4e8', 5, s='#5f9fc4', sw=2.4) + rett(40 + (k % 3) * 74, 876 - (k // 3) * 50, 70, 14, '#fff') for k in range(5)) + scritta('ACQUA', 149, 893, 26, BLU) + ''.join(gr(panno(0, 0, 1.15, c), 330 + (k % 2) * 14, 900 - k * 24) for k, c in enumerate((ROSSO, '#f0c92f', '#3a78b0', '#4e8f57')))
    # le famiglie accolte
    s += giacca(330, 1140, 1.46, {'cap': 'nero', 'barba': 'nero', 'sg': .5, 'pelle': PELLI[1]}, {'pelle': PELLI[1]}, bd=((54, -180), (84, -166), 'presa', 0, -1), bs=((-44, -182), (14, -162), 'presa', 10, 1), davanti=rett(8, -214, 24, 32, '#fff', 3, s=BLU, sw=2.4) + rett(8, -214, 24, 9, BLU) + cer(20, -197, 5, '#e9b48a'), tra=gr(panno(0, 0, .9, '#4e8f57') + panno(0, 18, .9, '#f0c92f'), 56, -160))
    s += persona(560, 1130, 1.42, t={'taglio': 'lungo', 'cap': 'castano', 'sg': -.5}, abito={'maglia': '#b55a72', 'gonna': '#39566b'}, bs=((-54, -182), (-72, -160), 'piatta', 176, 1), bd=((48, -184), (60, -142), 'presa', 80, -1)) + persona(694, 1136, .98, t={'cap': 'castano', 'sg': -.3, **BIMBO}, abito={'maglia': '#f0c92f', 'pant': '#33476b'}, bs=((-44, -200), (-46, -218), 'nessuna', -90, 1), bd=((46, -184), (24, -152), 'presa', 150, 1), tra=gr(cer(0, -14, 13, '#c98f5c') + cer(-9, -25, 5, '#c98f5c') + cer(9, -25, 5, '#c98f5c') + ell(0, 8, 13, 16, '#c98f5c') + cer(-4, -16, 2, '#22262e') + cer(4, -16, 2, '#22262e'), 20, -152))
    s += in_carrozzina(960, 1150, 1.36, {'cap': 'bianco', 'taglio': 'pelato', 'occhiali': True, 'anziano': True, 'sg': .5}, {'maglia': '#4e8f57', 'pant': '#5a6b7c'}, AZZ, bd=((36, -134), (72, -142), 'presa', -6, -1), bs=((-58, -128), (-30, -102), 'presa', 40, 1))
    s += giacca(1190, 1140, 1.46, {'taglio': 'caschetto', 'cap': 'biondo', 'sg': -.5}, None, bs=((-56, -176), (-92, -152), 'presa', 176, 1), bd=((46, -184), (52, -142), 'piatta', 86, -1), davanti=rett(-32, -214, 24, 32, '#fff', 3, s=BLU, sw=2.4) + rett(-32, -214, 24, 9, BLU) + cer(-20, -197, 5, '#e9b48a') + gr(bottiglia_acqua(), -104, -118, .46))
    s += cane(1480, 1160, 1.15, flip=True, pett=None) + gr(rett(-60, -56, 120, 58, '#c9a06a', 5) + P('M-60 -36H60M0 -56V2', 'none', s='#8a5f3c', w=4) + rett(-34, -50, 28, 12, '#fff'), 130, 1160, 1.2) + gr(rett(-50, -66, 100, 68, '#3a78b0', 12) + P('M-16 -66q16 -22 32 0', 'none', s='#175f92', w=7) + rett(-50, -40, 100, 8, GIALLO), 800, 1180, .9)
    return documento(s)


SCENE = {'disostruzione': scena_disostruzione, 'ferita': scena_ferita, 'naso': scena_naso, 'caduta': scena_caduta, 'ictus': scena_ictus, 'petto': scena_petto,
         'convulsioni': scena_convulsioni, 'allergia': scena_allergia, 'ipoglicemia': scena_ipoglicemia, 'ustione': scena_ustione,
         'ascolto': scena_ascolto, 'visita': scena_visita, 'carrozzina': scena_carrozzina, 'accoglienza': scena_accoglienza, 'mani': scena_mani,
         'mezzi': scena_mezzi, 'calamita': scena_calamita}
SCHEDA = False
COPERTINA = base.COPERTINA
