"""Le otto scene della Misericordia di Ariccia per il «Puzzle delle emergenze» (disegni originali; divisa e ambulanza dalle foto della Confraternita).
Il kit di disegno è quello di sito-pc-genzano (scripts/puzzle-emergenze/kit.py). Guida: scripts/gemello-pc/LEGGIMI.md, «Il puzzle».
Colori: blu #003F85, giallo #FCEB0C, azzurro; niente viola, niente emblema della Croce Rossa; l'arancione solo dove c'è davvero, cioè sull'ambulanza
(disegnata in ambulanza_misericordia.py sulle foto del nostro mezzo). Le scene nuove sono in scene_mis_nuove.py, le opere in scene_mis_opere.py; tutte insieme in tutte.py. Lo stemma è il file ufficiale
static/img/loghi/mise-triangolo-128.png, incorporato com'è: non si ridisegna e non si modifica."""
import base64
import sys
from pathlib import Path

import kit
from kit import *  # noqa: F403

sys.path.append(str(Path(__file__).resolve().parent))
import ambulanza_misericordia as mezzo  # noqa: E402

REPO = Path(__file__).resolve().parents[2]
kit.FONT.update(percorso=REPO / 'static/kit/comune/montserrat-latin.woff2', peso=800)
BLU, GIALLO, AZZ, ARG, FLUO = '#003f85', '#fceb0c', '#1f9fd8', '#dfe5ec', '#e4ec3c'
TEGOLE, TEG2 = '#a84f40', '#96453a'
_TRI = base64.b64encode((REPO / 'static/img/loghi/mise-triangolo-128.png').read_bytes()).decode()


def stemma(w):
    """Stemma ufficiale, centrato, largo «w»."""
    h = w * 107 / 128
    return f'<image href="data:image/png;base64,{_TRI}" x="{n(-w / 2)}" y="{n(-h / 2)}" width="{n(w)}" height="{n(h)}"/>'


DIV = {'maglia': FLUO, 'pant': '#1c86bd', 'fasce': '#b9c3cf', 'spalline': '#1c86bd', 'scarpe': '#23262e', 'colletto': '#1c86bd'}
POLO = {'maglia': '#1c86bd', 'manica': 'corta', 'pant': '#1c86bd', 'fasce': '#cfd8e2', 'solobraccia': True, 'colletto': FLUO, 'scarpe': '#23262e'}
GU = {'guanti': '#6fb4e6'}


def vol(x, y, s=1, t=None, extra=None, polo=False, **k):
    return persona(x, y, s, abito={**(POLO if polo else DIV), **(extra or {})}, t=t or {}, **k)


def amb(x, y, s=1, **k):
    """La nostra ambulanza di fianco: stesse misure e stessi parametri di «ambulanza» del kit, livrea vera."""
    return mezzo.fianco(x, y, s, stemma=stemma(92), **k)


def paese(y):
    """Fondale: colline, viadotto, cupola e case di un paese dei Castelli, senza riprodurre un luogo preciso."""
    s = monti(y - 40, 170, '#9dbac8', 200, 5) + monti(y, 110, '#82a98a', 150, 14)
    return s + ''.join(cipresso(k, y + 6, .4) for k in range(30, 1600, 173))


def stanza(muro, mu2, zocc, pav, y=780):
    s = rett(0, 0, L, y, sfuma([(0, muro), (1, mu2)])) + ''.join(rett(x, 0, 3, y - 200, scuro(mu2, .06)) for x in range(40, 1600, 80))
    return s + rett(0, y - 190, L, 176, zocc) + ''.join(rett(x, y - 174, 130, 144, chiaro(zocc, .14), 4) for x in range(14, 1600, 150)) + rett(0, y - 200, L, 14, '#fbf8ef') + rett(0, y - 16, L, 18, '#fbf8ef') + pav


def scena_ambulanza():
    inizia(111)
    s = cielo('#86c8ee', '#e3f4fb') + nuvola(70, 110, 1.2) + nuvola(560, 80, 1) + nuvola(1050, 120, 1.3) + nuvola(1420, 70, .9) + uccelli([(420, 130, 1), (462, 110, .8), (1330, 150, .9)]) + mongolfiera(880, 84, 1, '#1f7fc0', '#ffffff') + aereo(350, 158, .9)
    s += paese(430) + aquilone(1500, 205, .9, '#c9202a', '#f5e04a') + gr(P('M-8 0L0 -90L8 0M-6 -28H6M-4 -56H4', 'none', s='#5b6b7c', w=4) + cer(0, -94, 5, '#e04848'), 90, 300) + P('M0 460H1600V640H0Z', '#8db873') + ponte(440, 640, 600, 310, 6) + gr(rett(0, -44, 120, 40, '#c9202a', 8) + rett(0, -22, 120, 6, '#fff') + ''.join(rett(8 + k * 22, -39, 16, 14, '#cfe9f7', 2) for k in range(5)) + cer(26, -3, 7, '#22262e') + cer(94, -3, 7, '#22262e'), 620, 324) + cespuglio(930, 440, .6, '#5c9a48') + cespuglio(890, 380, .45, '#4f8b42') + cupola(1180, 470, .95)
    s += casa(0, 640, 210, 3, '#eccb9a', TEGOLE) + casa(230, 640, 200, 2, '#e5b3a0', TEG2, '#3f6f86') + casa(1000, 640, 190, 2, '#f0e2c2', TEG2, '#3f6f86') + casa(1210, 640, 200, 3, '#e9cfa6', TEGOLE) + casa(1420, 640, 200, 2, '#dfb0a0', TEG2, '#7a4a3a')
    s += albero(520, 650, .85, '#4f8b42') + albero(910, 650, .8, '#5d9a4a') + cespuglio(620, 650, .8, '#5c9a48', '#ffffff') + cespuglio(790, 652, .8, '#6aa650', '#e04848') + lampione(715, 656, 1)
    s += panchina(600, 690, 170) + rett(0, 640, L, 60, '#d9d2c3') + P(''.join(f'M{k} 640l-14 60' for k in range(40, 1640, 66)) + 'M0 670H1600', 'none', s='#b9b09d', w=2.4) + rett(0, 698, L, 14, '#a8a093') + panchina(600, 694, 170)
    s += rett(0, 712, L, 488, sfuma([(0, '#8a939f'), (1, '#737d8a')])) + ''.join(ell(R.uniform(0, 1600), R.uniform(730, 1190), R.uniform(4, 15), 2.6, R.choice(['#697380', '#98a2ae']), o=.7) for _ in range(90))
    s += ''.join(poli([(x, 1130), (x + 72, 1130), (x + 46, 1196), (x - 32, 1196)], '#eef1f4') for x in range(40, 1600, 148)) + P('M0 760H1600', 'none', s='#eef1f4', w=8, tratto='70 50', o=.85)
    s += auto(1290, 790, .78, True, '#3f84c4')
    s += amb(330, 1040, 1.45, portelloni=True)
    # barella pronta, zaino di soccorso, tre soccorritori
    s += barella(16, 1120, .94)
    s += vol(1330, 1150, 1.2, {'sg': -.4, 'taglio': 'coda', 'cap': 'castano'}, GU, bs=((-50, -186), (-56, -140), 'presa', 92, 1), bd=((50, -206), (52, -250), 'aperta', -84, -1), davanti=gr(ombra(0, 2, 50, 7, .3) + rett(-44, -84, 88, 86, '#c9202a', 14) + rett(-44, -84, 88, 20, '#e2545a', 12) + rett(-32, -52, 64, 40, '#a3161f', 8) + rett(-44, -38, 88, 7, '#eef1f4') + gr(''.join(gr(rett(-3, -13, 6, 26, '#fff'), 0, 0, 1, a) for a in (0, 60, 120)), 0, -66, .6) + P('M-14 -84q14 -28 28 0', 'none', s='#7c1018', w=7), -56, -50, .92))
    s += vol(1500, 1136, 1.18, {'sg': -.5, 'cap': 'grigio', 'occhiali': True}, {'pelle': PELLI[0]}, bs=((-46, -184), (-22, -150), 'presa', 10, -1), bd=((46, -184), (30, -152), 'punta', 200, 1), tra=rett(-28, -182, 50, 62, '#39414d', 4) + rett(-23, -176, 40, 52, '#fff') + P('M-17 -166h28M-17 -156h22M-17 -146h28M-17 -136h16', 'none', s='#8793a0', w=3))
    s += persona(1180, 690, .46, t={'cap': 'bianco', 'taglio': 'caschetto', 'occhiali': True, 'anziano': True}, abito={'maglia': '#4e8f57', 'gonna': '#5a6b7c'}) + persona(1232, 692, .48, t={'cap': 'grigio', 'taglio': 'pelato', 'anziano': True}, abito={'maglia': '#8a7a5c'})
    return documento(s)


def scena_soccorso():
    inizia(121)
    s = cielo('#8fcef0', '#e6f5fb') + nuvola(130, 110, 1.1) + nuvola(700, 70, .9) + nuvola(1180, 120, 1.2) + uccelli([(980, 90, 1), (1020, 74, .8)]) + mongolfiera(480, 68, .94, '#c9202a', '#ffffff') + aquilone(880, 80, .9, '#c9202a', '#1f7fc0') + aereo(1500, 66, .95) + paese(360) + cupola(1290, 380, .6) + ''.join(casetta(x, 384, .42, 190, p, c, tc=TEGOLE) for x, p, c in ((1120, 2, '#eccb9a'), (1390, 2, '#e5b3a0'), (1480, 1, '#f0e2c2')))
    s += P('M-20 400C400 380 1100 384 1620 396L1620 1220L-20 1220Z', '#8fc45c') + prato(420, 640, '#8fc45c', 30)
    # laghetto, vialetto, aiuole
    s += ell(330, 560, 300, 62, '#5f9a44') + ell(330, 556, 284, 54, sfuma([(0, '#6fb8dd'), (1, '#a9ddf2')])) + P('M140 548q40 -12 80 0t80 0M360 574q40 -12 80 0t70 -4M220 584q30 -10 60 0', 'none', s='#e8f8ff', w=4, cap='round') + ''.join(gr(P('M-24 0C-22 16 20 16 26 0C12 2 6 -6 -4 -6C-12 -6 -18 -4 -24 0Z', '#fff') + cer(-22, -14, 9, '#2f6b4a') + P('M-22 -8v10', 'none', s='#2f6b4a', w=7) + P('M-30 -14l-10 3l10 3Z', '#f2c230') + cer(-25, -16, 1.6, '#111') + P('M0 -3q12 4 20 -2', 'none', s='#a9b6c2', w=3), x, y, k) for x, y, k in ((260, 552, .9), (420, 556, .7), (460, 566, .5)))
    s += P('M-20 760C400 690 900 700 1620 790L1620 960C1000 850 500 850 -20 930Z', '#e3d1a6') + P('M-20 760C400 690 900 700 1620 790M-20 930C500 850 1000 850 1620 960', 'none', s='#c7b07c', w=5) + ''.join(ell(R.uniform(0, 1600), R.uniform(770, 860), R.uniform(3, 9), 2.4, '#c7b07c', o=.8) for _ in range(60))
    for x, y, k, c in ((60, 640, 1.15, '#4f8b42'), (720, 560, .8, '#5d9a4a'), (1540, 640, 1.2, '#4f8b42'), (930, 520, .6, '#4a8640'), (640, 500, .5, '#5a9648')):
        s += albero(x, y, k, c)
    s += pino(1190, 600, .95) + pino(1060, 560, .7) + lampione(880, 740, 1.15) + cespuglio(1330, 690, 1, '#5c9a48', '#e04848') + cespuglio(1420, 704, .8, '#6aa650', '#ffffff') + cespuglio(560, 690, .8, '#5c9a48', '#f2a9c0')
    # giochi del parco
    s += linea([(1010, 720), (1040, 590)], '#c9202a', 8) + linea([(1070, 720), (1040, 590)], '#c9202a', 8) + linea([(1040, 592), (1230, 592)], AZZ, 9) + linea([(1200, 720), (1230, 590)], '#c9202a', 8) + linea([(1262, 720), (1230, 590)], '#c9202a', 8) + P('M1095 594V676M1131 594V676M1160 594V668M1190 594V668', 'none', s='#8793a0', w=3) + rett(1089, 674, 48, 8, GIALLO, 2) + rett(1154, 666, 42, 8, GIALLO, 2)
    s += erba(0, 980, 1600, 1196, 110, '#5f9a44', ('#ffffff', '#f2a9c0', '#f5d742')) + erba(0, 640, 1600, 720, 50, '#5f9a44', ('#fff',))
    # bici appoggiata lontano dal passaggio
    s += ombra(240, 884, 130, 10, .35) + ''.join(cer(x, 832, 48, 'none', s='#22262e', w=7) + cer(x, 832, 6, '#39414d') + P(''.join(f'M{x} 832L{n(x + math.cos(a) * 45)} {n(832 + math.sin(a) * 45)}' for a in [i * .628 for i in range(10)]), 'none', s='#9aa6b3', w=1.6) for x in (160, 320)) + P('M160 832L204 752L290 752L320 832M204 752L236 832L160 832M236 832L290 752M290 752L282 722L312 716M196 738h-20h40', 'none', s='#c9202a', w=8, giunti='round', cap='round') + cer(236, 832, 12, '#39414d') + rett(168, 728, 48, 10, '#22262e', 5)
    # la persona seduta sulla panchina, gamba sollevata; i soccorritori accanto
    s += panchina(620, 1050, 420, '#9a6a42', 1.1)
    s += persona(800, 1058, 1.2, anca=(0, -62), collo=(-4, -152), abito={'maglia': '#d9607a', 'pant': '#33476b', 'scarpe': '#f4f6f8'}, t={'taglio': 'coda', 'cap': 'castano', 'sg': .4, 'umore': 'lieto'}, gs=((-20, -56), (-20, -12), 0, -1), gd=((62, -72), (126, -72), -62, 1), bs=((-46, -104), (-62, -62), 'piatta', 90, 1), bd=((36, -104), (46, -76), 'piatta', 60, -1))
    s += gr(rett(0, -58, 92, 52, '#c9202a', 12) + rett(0, -58, 92, 16, '#e2545a', 10), 898, 1060, 1.1) + gr(rett(-27, -13, 54, 26, '#fff', 9, s='#b9c6d2', sw=2.5) + rett(-17, -13, 34, 26, '#bfe3f5', 4) + P('M-9 -5l6 6M3 -6l6 7', 'none', s='#7db8d8', w=3), 928, 950, 1, 4)
    s += vol(1130, 1126, 1.26, {'sg': -.5, 'cap': 'nero', 'pelle': PELLI[2], 'umore': 'lieto'}, {**GU, 'pelle': PELLI[2]}, anca=(6, -78), collo=(-6, -168), gs=((-38, -66), (-30, -12), 0, -1), gd=((44, -30), (70, -10), 0, 1), bs=((-70, -162), (-120, -158), 'piatta', 150, 1), bd=((28, -116), (-10, -92), 'piatta', 168, 1))
    s += vol(520, 1130, 1.24, {'sg': .5, 'taglio': 'ricci', 'cap': 'rosso'}, GU, bd=((52, -188), (72, -148), 'presa', 20, -1), bs=((-46, -184), (-10, -150), 'presa', 10, 1), tra=gr(rett(-40, -28, 84, 46, '#1f7fc0', 9) + P('M-40 -12h84M-40 4h84', 'none', s='#8fc4e8', w=5), 26, -146))
    s += gr(ombra(0, 2, 60, 8, .35) + rett(-52, -96, 104, 98, '#c9202a', 16) + rett(-52, -96, 104, 24, '#e2545a', 14) + rett(-38, -58, 76, 46, '#a3161f', 9) + rett(-52, -44, 104, 8, '#eef1f4') + P('M-16 -96q16 -30 32 0', 'none', s='#7c1018', w=8), 330, 1150, 1.1)
    s += persona(1420, 1100, 1.06, t={'cap': 'castano', 'sg': -.5, 'umore': 'attento'}, abito={'maglia': '#4e8f57', 'pant': '#5a6b7c'}, bs=((-50, -186), (-36, -150), 'presa', 20, 1)) + cane(1545, 1120, .95, flip=True, pett='#c9202a', c='#8a6a4a')
    s += farfalla(700, 620, '#f5d742') + farfalla(1480, 860, '#ffffff')
    return documento(s)


def scena_chiamata():
    inizia(131)
    s = cielo('#8ecbee', '#e6f4fa') + nuvola(880, 90, 1.1) + nuvola(1300, 130, 1.2) + nuvola(60, 140, .9) + mongolfiera(290, 90, 1, '#1f7fc0', '#f5e04a') + aereo(540, 50, .9) + uccelli([(470, 120, 1), (440, 100, .8), (1090, 60, 1), (1130, 84, .8)]) + nuvola(330, 250, .5) + paese(400) + aquilone(520, 205, .8, '#4e8f57', '#f5e04a') + P('M780 440H1600V700H780Z', '#8db873') + ponte(1000, 640, 620, 300, 6) + ''.join(albero(x, 470, .6, c, 120) for x, c in ((820, '#5d9a4a'), (1010, '#4f8b42'), (1580, '#4f8b42')))
    # palazzo con il fumo che esce da una finestra
    s += casa(250, 700, 520, 4, '#ecd0a0', TEGOLE, '#3f6f86', 0, 5)
    s += casa(0, 700, 230, 3, '#e5b3a0', TEG2, '#4c7a55') + casa(1290, 690, 250, 3, '#f0e2c2', TEGOLE, '#4c7a55') + casa(1060, 690, 210, 2, '#e9cfa6', TEG2, '#3f6f86')
    fx, fy = 604, 392
    s += rett(fx - 4, fy - 4, 42, 50, '#3a2a26') + ell(fx + 17, fy + 44, 15, 15, '#f2b233') + fiamma(fx + 10, fy + 46, .36) + fiamma(fx + 26, fy + 46, .3) + fumo(fx + 18, fy + 6, .95, '#7d7f88', .88, 11, .8)
    s += albero(860, 700, .85, '#4f8b42') + cespuglio(960, 700, .8, '#5c9a48', '#e04848') + lampione(800, 716, 1.1)
    s += rett(0, 700, L, 40, '#d9d2c3') + rett(0, 738, L, 12, '#a8a093') + rett(0, 750, L, 190, sfuma([(0, '#838d99'), (1, '#76808d')])) + P('M0 846H1600', 'none', s='#eef1f4', w=8, tratto='70 50') + ''.join(ell(R.uniform(0, 1600), R.uniform(760, 930), R.uniform(4, 13), 2.4, R.choice(['#697380', '#98a2ae']), o=.7) for _ in range(40))
    s += auto(40, 824, .8, False, '#b9c3cf') + auto(968, 826, .82, True, '#4e8f57')
    # marciapiede largo della piazza, dall'altra parte della strada
    s += rett(0, 940, L, 14, '#c3baa8') + rett(0, 952, L, 248, '#e4ddcf')
    for r in range(4):
        y0 = 954 + r * 62
        s += ''.join(rett(k * 122 - (r % 2) * 60, y0, 117, 57, R.choice(['#dcd3c2', '#ebe5d9', '#d6ccb8']), 3) for k in range(0, 15))
    # targa della via e numero: servono per dire dove si è
    s += ombra(1352, 1100, 36, 7, .4) + rett(1346, 640, 12, 460, '#697581') + rett(1236, 640, 250, 74, '#fff', 6) + rett(1243, 647, 236, 60, BLU, 4) + scritta('VIA ROMA', 1361, 690, 34, '#ffffff', largo=200) + rett(1306, 728, 92, 60, '#fff', 6) + scritta('12', 1352, 773, 40, BLU)
    # chi chiama: gli altri restano insieme, lontano dal fumo
    s += persona(700, 1170, 1.36, t={'taglio': 'lungo', 'cap': 'castano', 'sg': .4, 'umore': 'parla'}, abito={'maglia': '#1f7fc0', 'pant': '#33476b'}, bs=((-54, -196), (-31, -246), 'presa', -74, 1), bd=((56, -206), (104, -226), 'punta', -14, -1), tra=telefono(-29, -262, .86, -8))
    b = P('M-116 -70H116Q140 -70 140 -46V28Q140 52 116 52H84L62 90L36 52H-116Q-140 52 -140 28V-46Q-140 -70 -116 -70Z', '#fff', s=BLU, w=7, giunti='round') + scritta('112', -40, 26, 84, '#c9202a') + P('M84 -44C58 -44 48 -24 54 -4C60 12 76 24 84 40C92 24 108 12 114 -4C120 -24 110 -44 84 -44Z', BLU) + cer(84, -14, 12, '#fff')
    s += gr(b, 610, 700, .96)
    s += persona(1010, 1160, 1.3, t={'cap': 'nero', 'barba': 'nero', 'sg': -.3, 'umore': 'attento', 'pelle': PELLI[1]}, abito={'maglia': '#4e8f57', 'pant': '#5a4a3c', 'pelle': PELLI[1]}, bd=((50, -182), (62, -142), 'piatta', 70, -1))
    s += persona(1130, 1172, .9, t={'taglio': 'ricci', 'cap': 'nero', 'sg': -.3, 'umore': 'attento', 'pelle': PELLI[1], 'sc': 1.16}, abito={'maglia': '#d9ae33', 'pelle': PELLI[1]})
    s += persona(480, 1160, 1.24, t={'taglio': 'caschetto', 'cap': 'bianco', 'occhiali': True, 'anziano': True, 'sg': .4, 'umore': 'attento'}, abito={'maglia': '#b55a72', 'gonna': '#5a6b7c'}, bd=((46, -184), (24, -160), 'presa', 180, -1), tra=gatto(16, -142, .9))
    s += persona(306, 1168, 1.28, t={'cap': 'grigio', 'taglio': 'pelato', 'anziano': True, 'sg': .4, 'umore': 'attento'}, abito={'maglia': '#8a7a5c', 'pant': '#33476b'}, bs=((-46, -182), (-52, -138), 'presa', 90, 1), dietro=linea([(-54, -136), (-60, -2)], '#7a4a2c', 7))
    s += panchina(14, 1080, 190) + ombra(1500, 1164, 60, 9, .35) + P('M1444 1164L1456 1070H1544L1556 1164Z', '#9a5648') + rett(1446, 1058, 108, 18, '#b56a5a', 4) + chioma(1500, 1016, 58, '#5c9a48') + ''.join(cer(x, y, 7, c) for x, y, c in ((1470, 1000, '#e04848'), (1510, 980, '#fff'), (1530, 1020, '#e04848'), (1490, 1034, '#f5d742')))
    return documento(s)


def scena_corso():
    inizia(141)
    s = stanza('#e7f1f8', '#cfe2ef', '#a9cbe0', mattonelle(780, '#e6edf2', '#cfdbe4'), 780)
    f = cielo('#9fd3f0', '#e3f3fa') + nuvola(1250, 150, .8) + monti(360, 110, '#8fb58a', 90, 2, 600) + casa(1210, 460, 120, 2, '#eccb9a', TEGOLE, col=2) + albero(1390, 470, .8) + cipresso(1470, 470, .7)
    s += finestrone(1180, 110, 340, 320, f, AZZ)
    # lavagna con la catena della sopravvivenza, in simboli
    s += quadro(330, 70, 620, 340, '', '#697581') + rett(344, 84, 592, 312, '#fbfdff') + scritta('OGNI MINUTO CONTA', 640, 138, 40, BLU)
    for k, (x, col) in enumerate(((430, '#c9202a'), (570, BLU), (710, '#14864f'), (850, AZZ))):
        s += cer(x, 250, 58, col) + cer(x, 250, 50, chiaro(col, .88))
        if k < 3:
            s += P(f'M{x + 62} 250h12l-5 -7M{x + 74} 250l-5 7', 'none', s='#697581', w=5, cap='round', giunti='round')
    s += scritta('112', 430, 264, 40, '#c9202a') + P('M0 24C-36 0 -33 -28 -14 -28C-4 -28 0 -20 0 -16C0 -20 4 -28 14 -28C33 -28 36 0 0 24Z', BLU, t='translate(570 244)') + mani_rcp(570, 236, '#f2c6a0', 1.5) + P('M0 24C-36 0 -33 -28 -14 -28C-4 -28 0 -20 0 -16C0 -20 4 -28 14 -28C33 -28 36 0 0 24Z', '#14864f', t='translate(710 252)') + P('M4 -18L-9 3H0L-4 18L9 -3H0Z', '#fff', t='translate(710 250)') + gr(amb(0, 0, .15, acceso=False, scritte=False), 803, 272)
    s += P('M390 340h80M520 340h100M660 340h100M806 340h90', 'none', s='#9fb0c0', w=9, cap='round') + P('M400 362h60M534 362h72M674 362h72M820 362h60', 'none', s='#c3d0dc', w=7, cap='round')
    # mensola, poster, termosifone
    s += rett(560, 470, 420, 14, '#8fa9bd', 3) + ''.join(rett(590 + k * 17, 470 - a, 15, a, c, 2) for k, (a, c) in enumerate(((60, '#c9202a'), (52, '#1f7fc0'), (64, '#4e8f57'), (48, '#f0d24a'), (58, '#39566b')))) + gr(P('M-20 0C-24 -26 -14 -34 -12 -46H12C14 -34 24 -26 20 0Z', '#1f7fc0') + P('M0 -46V-74M0 -56l14 -14M0 -60l-14 -12', 'none', s='#4e8f57', w=4, cap='round') + cer(0, -78, 8, '#e04848') + cer(16, -72, 7, '#f5d742') + cer(-15, -74, 7, '#fff'), 740, 470) + gr(P('M-22 -58H22C22 -30 12 -24 4 -22V-10H16V0H-16V-10H-4V-22C-12 -24 -22 -30 -22 -58Z', '#f0d24a') + P('M-22 -50q-16 0 -12 14t16 10M22 -50q16 0 12 14t-16 10', 'none', s='#d9b72e', w=4), 850, 470) + rett(900, 420, 60, 50, '#fff', 3, s='#8fa9bd', sw=3) + P('M905 465L922 440L934 454L944 444L955 465Z', '#8fc45c') + cer(944, 433, 5, '#f5d742') + radiatore(20, 766, 150, 130) + quadro(40, 320, 190, 190, rett(50, 330, 170, 170, '#eaf5ff') + caps((92, 340), (128, 392), 34, 28, '#1f7fc0') + caps((178, 340), (142, 392), 34, 28, '#1f7fc0') + mani_rcp(135, 408, '#f2c6a0', 3))
    # bacheca con stemma, armadietto DAE, orologio
    s += quadro(40, 110, 230, 180, gr(stemma(150), 155, 200)) + rett(1010, 190, 120, 180, '#eef3f7', 8) + rett(1018, 198, 104, 164, '#fff', 6, s='#14864f', sw=5) + dae(1070, 340, .78) + scritta('DAE', 1070, 236, 30, '#14864f') + cer(1070, 110, 44, '#39414d') + cer(1070, 110, 37, '#fff') + ''.join(cer(1070 + math.cos(k * .5236) * 30, 110 + math.sin(k * .5236) * 30, 2.4, '#39414d') for k in range(12)) + linea([(1070, 110), (1070, 88)], '#39414d', 4) + linea([(1070, 110), (1086, 118)], '#39414d', 4) + pianta(90, 800, 1.3, '#3a78b0') + libreria(1420, 800, 170, 300, 3)
    # allievi che guardano
    s += persona(250, 900, 1.16, t={'taglio': 'lungo', 'cap': 'biondo', 'sg': .4}, abito={'maglia': '#d9607a'}, bs=((-44, -182), (-16, -152), 'presa', 20, 1), bd=((44, -182), (16, -154), 'presa', 160, -1), tra=rett(-24, -176, 48, 34, '#fff', 2) + P('M-16 -166h30M-16 -156h22', 'none', s='#8793a0', w=3))
    s += persona(390, 880, 1.16, t={'cap': 'nero', 'occhiali': True, 'sg': .4, 'pelle': PELLI[3]}, abito={'maglia': '#4e8f57', 'pelle': PELLI[3]})
    s += persona(1190, 880, 1.14, t={'taglio': 'velo', 'cap': '#1f7fc0', 'sg': -.4, 'pelle': PELLI[1]}, abito={'maglia': '#8a7a5c', 'gonna': '#33476b', 'pelle': PELLI[1]})
    s += persona(1320, 896, 1.14, t={'cap': 'grigio', 'barba': 'grigio', 'sg': -.4}, abito={'maglia': '#3a78b0', 'pant': '#5a6b7c'}, bs=((-46, -184), (-24, -166), 'presa', 20, 1))
    # istruttore in piedi
    s += vol(560, 900, 1.24, {'sg': .4, 'taglio': 'coda', 'cap': 'castano', 'umore': 'parla'}, None, True, bd=((54, -198), (92, -184), 'aperta', 20, -1))
    # tappeto e manichino: chi comprime sta in ginocchio di lato, braccia tese, mani al centro del petto
    s += P('M330 1010H1290L1380 1180H240Z', '#14508f') + P('M330 1010H1290L1298 1026H322Z', '#3f7fbf') + P('M352 1036H1270L1342 1164H278Z', 'none', s='#5f9ad0', w=4)
    FILI = 'M86 -42C90 -120 250 -130 336 -34M4 42C90 62 250 60 336 -6'
    man = manichino(0, 0, 1, True, P(FILI, 'none', s='#5b6b7c', w=7) + P(FILI, 'none', s='#f4f6f8', w=3.6))
    k = 1.44
    s += vol(770, 1118, k, {'sg': 0, 'cap': 'nero', 'umore': 'attento', 'pelle': PELLI[1], 'rot': 0}, {'pelle': PELLI[1]}, True, anca=(0, -50), collo=(0, -146), gs=((-40, -18), (-52, -6), 0, -1), gd=((40, -18), (52, -6), 0, 1), dy_testa=10, tra=gr(man, -23, 4, 1.16 / k * 1.02), bs=((-16, -78), (-5, -24), 'nessuna', 84, 1), bd=((16, -78), (5, -24), 'nessuna', 98, -1), davanti=mani_rcp(0, -14, PELLI[1], 1.22))
    # seconda allieva pronta al DAE
    s += persona(1232, 1128, 1.34, t={'taglio': 'caschetto', 'cap': 'rosso', 'sg': -.4, 'umore': 'attento'}, abito={'maglia': '#4e8f57', 'pant': '#33476b'}, anca=(0, -60), collo=(-4, -150), gs=((-38, -24), (-46, -8), 0, -1), gd=((40, -24), (48, -8), 0, 1), bs=((-52, -104), (-42, -70), 'piatta', 84, 1), bd=((46, -104), (34, -66), 'piatta', 130, 1)) + dae(1186, 1158, .98)
    s += gr(rett(-40, -60, 80, 62, '#1f7fc0', 10) + rett(-40, -60, 80, 16, '#6fb4e6', 9) + P('M-12 -60q12 -18 24 0', 'none', s='#0f4f80', w=6), 180, 1130, 1.2) + gr(rett(-46, -28, 92, 30, '#fff', 4, s='#9fb0c0', sw=2) + P('M-36 -18h46M-36 -9h60', 'none', s='#9fb0c0', w=4), 1470, 1120, 1.1, -8) + sedia(1520, 960, 1.2, AZZ, True) + sedia(70, 1000, 1.2, AZZ)
    return documento(s)


def scena_trasporto():
    inizia(151)
    s = cielo('#8ecbee', '#e6f4fa') + nuvola(60, 90, .9) + nuvola(1390, 100, 1.1) + monti(380, 120, '#9dbac8', 190, 5)
    # ingresso di una struttura sanitaria
    s += rett(640, 24, 54, 48, '#b9654a', 3) + rett(632, 16, 70, 12, '#8f4630', 3) + gr(P('M0 46V-10M-30 -4H30M-22 8H22M-14 20H14', 'none', s='#5b6b7c', w=4, cap='round'), 1090, 26) + uccelli([(1160, 30, 1), (760, 44, .9)]) + gr(rett(-46, -24, 92, 28, '#3a5f86', 2) + P('M-23 -24V4M0 -24V4M23 -24V4M-46 -10H46', 'none', s='#9fc6e0', w=2), 870, 66)
    s += rett(560, 90, 1060, 560, sfuma([(0, '#f4f7f9'), (1, '#dde6ec')])) + rett(540, 70, 1100, 30, BLU) + ''.join(rett(x, y, 96, 78, sfuma([(0, '#bfe0f2'), (1, '#7fb0cd')]), 3, s='#fff', sw=7) + P(f'M{x + 48} {y}v78M{x + 18} {y + 50}l22 -34', 'none', s='#fff', w=4, o=.8) for x in range(600, 1560, 128) for y in (126, 246)) + ''.join(P(f'M{x + 4} {y + 4}h{a}c-4 20 -14 34 -{a - 4} 44Z', c) + (gr(P('M-9 0h18l-3 -12h-12Z', '#b56a5a') + cer(0, -20, 10, '#5c9a48'), x + 70, y + 74) if k % 3 == 0 else '') for k, (x, y, a, c) in enumerate(((600, 126, 30, '#f5e9a8'), (728, 246, 34, '#f4c6c6'), (856, 126, 26, '#c9e6c6'), (984, 126, 38, '#f4c6c6'), (1112, 246, 30, '#f5e9a8'), (1240, 126, 34, '#c9e6c6'), (1368, 246, 28, '#bcd9f2'), (1496, 126, 34, '#f5e9a8'), (600, 246, 26, '#bcd9f2'))))
    s += rett(930, 356, 560, 22, '#c9202a') + rett(930, 378, 560, 44, '#fff') + scritta('VISITE E TERAPIE', 1210, 411, 32, BLU) + rett(960, 430, 500, 220, '#39566b') + rett(976, 440, 228, 210, '#a9d3e8') + rett(1216, 440, 228, 210, '#a9d3e8') + rett(976, 590, 468, 60, '#d9e2e8') + P('M1090 440V650M1330 440V650', 'none', s='#fff', w=6) + P('M1000 560l40 -90M1240 570l44 -96M1120 560l40 -90', 'none', s='#fff', w=9, cap='round', o=.5) + persona(1150, 642, .56, t={'taglio': 'coda', 'cap': 'nero'}, abito={'maglia': '#ffffff', 'pant': '#ffffff'}, ombrina=False, bs=((-50, -200), (-60, -240), 'aperta', -96, 1))
    s += ''.join(rett(x, 422, 16, 232, '#9fb0c0') + rett(x, 422, 6, 232, '#d3dde6') for x in (940, 1466)) + casa(-30, 640, 220, 2, '#eccb9a', TEGOLE) + albero(270, 650, 1, '#4f8b42') + albero(440, 650, .9, '#5d9a4a') + cespuglio(620, 652, .9, '#5c9a48', '#e04848') + cespuglio(740, 652, .9, '#6aa650', '#ffffff') + cespuglio(860, 652, .8, '#5c9a48', '#f5d742') + cespuglio(1550, 652, .9, '#5c9a48', '#e04848')
    s += rett(0, 648, L, 40, '#d9d2c3') + P(''.join(f'M{k} 648l-12 40' for k in range(40, 1640, 66)), 'none', s='#b9b09d', w=2.4) + rett(0, 686, L, 12, '#a8a093') + rett(0, 698, L, 502, sfuma([(0, '#98a2ae'), (1, '#7f8995')])) + ''.join(ell(R.uniform(0, 1600), R.uniform(716, 1190), R.uniform(4, 15), 2.6, R.choice(['#717b88', '#a6b0bb']), o=.7) for _ in range(90))
    s += P('M0 1174H1600', 'none', s=GIALLO, w=9) + tombino(110, 1118, 1.15) + piccione(300, 1118, 1.15) + piccione(360, 1136, .9, '#b9c3cf', True) + ''.join(gr(P('M-10 0Q0 -9 10 0Q0 7 -10 0Z', c), x, y, 1.3, a) for x, y, a, c in ((470, 1100, 20, '#d9a441'), (520, 1140, 80, '#8fae5a'), (560, 1108, 140, '#b9573a'))) + gr(P('M-34 0V-40Q-34 -54 0 -54Q34 -54 34 -40V0Z', '#39566b') + rett(-34, -36, 68, 10, '#fff') + rett(-40, -4, 80, 8, '#22262e', 3), 690, 1130, .9) + ombra(1290, 1058, 40, 7, .35) + rett(1284, 730, 12, 328, '#697581') + rett(1284, 730, 5, 328, '#9aa6b3') + gr(rett(-60, -40, 120, 80, '#fff', 8) + rett(-56, -36, 112, 72, AZZ, 6) + gr(P('M-6 -24a9 9 0 1 1 1 0M-6 -12v20h24l12 20M-8 2a18 18 0 1 0 20 22', 'none', s='#fff', w=6, cap='round', giunti='round'), 0, 5, .78), 1290, 730, 1)
    s += amb(40, 950, 1.3, flip=True, portelloni=True, acceso=False)
    # paziente seduto sulla barella, cinture allacciate, parla con chi lo accompagna
    pz = caps((72, -140), (118, -122), 46, 50, '#e9eef3') + testa(36, -190, -18, .4, PELLI[0], 'bianco', 'caschetto', occhiali=True, anziano=True, sc=.98) + ''.join(linea(q, '#22262e', 7) for q in ([(69, -154), (127, -122)], [(54, -144), (116, -103)], [(102, -150), (86, -112)])) + gr(rett(-7, -6, 14, 12, '#c8ced6', 2), 94, -131, 1, 24) + caps((66, -160), (112, -150), 21, 17, '#b55a72') + caps((112, -150), (142, -160), 17, 14, '#b55a72') + mano(142, -160, -10, 'piatta', PELLI[0], 1)
    s += vol(1180, 1030, 1.24, {'sg': -.4, 'cap': 'nero', 'pelle': PELLI[2]}, {'pelle': PELLI[2]}, bs=((-46, -186), (-62, -142), 'piatta', 110, 1)) 
    s += barella(920, 1128, 1.34, paziente=pz, cinture=(128, 196, 262))
    s += vol(880, 1150, 1.3, {'sg': .5, 'taglio': 'coda', 'cap': 'castano'}, GU, bd=((44, -172), (26, -116), 'presa', 90, -1), bs=((-44, -172), (-12, -116), 'presa', 90, 1), tra=rett(-22, -106, 66, 9, '#39414d', 4))
    s += vol(1392, 1150, 1.3, {'sg': -.5, 'cap': 'castano', 'barba': 'castano'}, GU, bs=((-48, -172), (-34, -116), 'presa', 90, 1), bd=((44, -172), (4, -116), 'presa', 90, -1), tra=rett(-48, -106, 66, 9, '#39414d', 4))
    s += persona(1540, 900, 1.0, t={'taglio': 'lungo', 'cap': 'nero', 'sg': -.5}, abito={'maglia': '#d9ae33', 'pant': '#5a6b7c'}, bs=((-46, -184), (-28, -152), 'presa', 20, 1), tra=rett(-44, -150, 44, 34, '#8a4a3a', 6))
    return documento(s)


def scena_spesa():
    inizia(161)
    s = stanza('#fdf3cf', '#f7e4a6', '#8fb9d4', pavimento(780, '#b98a5c'), 780)
    f = cielo('#9fd3f0', '#e3f3fa') + nuvola(180, 180, .8) + monti(400, 90, '#8fb58a', 90, 2, 600) + casa(130, 470, 110, 2, '#eccb9a', TEGOLE, col=2) + casa(330, 480, 120, 2, '#e5b3a0', TEG2, col=2) + albero(290, 480, .7)
    s += finestrone(120, 130, 330, 310, f, '#c8444c')
    # cucina
    s += rett(1060, 90, 520, 190, '#3f84b0', 6) + ''.join(rett(1070 + k * 128, 100, 118, 170, '#5f9fc8', 4) + rett(1080 + k * 128, 110, 98, 150, '#79b3d8', 3) + cer(1168 + k * 128 - (k % 2) * 76, 190, 6, GIALLO) for k in range(4)) + rett(1060, 300, 540, 230, '#fbf6e6') + P(''.join(f'M1060 {y}H1600' for y in range(338, 530, 38)) + ''.join(f'M{x} 300V530' for x in range(1098, 1600, 38)), 'none', s='#dccfae', w=2) + ''.join(gr(cer(0, 0, 9, c) + ''.join(cer(math.cos(a) * 10, math.sin(a) * 10, 5, chiaro(c, .4)) for a in (0, 1.57, 3.14, 4.71)), x, y) for x, y, c in ((1155, 395, '#3f84b0'), (1307, 357, '#c8444c'), (1421, 433, '#3f84b0'), (1535, 357, '#c8444c'), (1231, 471, '#c8444c')))
    s += rett(1040, 530, 560, 24, '#8a5f3c', 4) + rett(1060, 554, 540, 240, '#3f84b0') + ''.join(rett(1072 + k * 132, 566, 120, 214, '#5f9fc8', 4) + rett(1122 + k * 132, 586, 20, 6, GIALLO, 3) for k in range(4)) + rett(1330, 560, 130, 226, '#e9eef3', 6) + rett(1344, 612, 102, 120, '#39414d', 6) + rett(1352, 620, 86, 60, '#56616f', 4) + ''.join(cer(1356 + k * 26, 586, 8, '#39414d') for k in range(4)) + gr(P('M-44 0H44V-40Q0 -52 -44 -40Z', '#c8444c') + ell(0, -42, 44, 9, '#dd6d72') + linea([(44, -28), (82, -34)], '#39414d', 8) + P('M-12 -64q-8 -12 0 -24M12 -64q8 -12 0 -24', 'none', s='#fff', w=5, cap='round', o=.9), 1395, 530) + pianta(1100, 530, .7, '#c8444c') + gr(rett(-20, -52, 40, 52, '#fff', 6) + rett(-20, -34, 40, 14, AZZ) + P('M20 -40q18 0 16 14q-2 10 -16 8', 'none', s='#fff', w=6), 1230, 530)
    # quadri, orologio, calendario, credenza
    s += quadro(560, 120, 150, 120, rett(572, 132, 126, 96, '#a6d4ea') + P('M572 200Q610 160 640 190T698 180V228H572Z', '#7fae6b') + cer(664, 158, 11, '#f6d945')) + quadro(560, 270, 90, 110, cer(594, 318, 12, '#e9b48a') + cer(618, 318, 12, '#c98a5e') + rett(580, 330, 24, 30, '#3a78b0', 6) + rett(608, 330, 24, 30, '#c8444c', 6)) + quadro(680, 270, 90, 110, chioma(725, 312, 22, '#5c9a48') + rett(712, 334, 26, 28, '#3a78b0', 3)) + cer(860, 190, 54, '#8a5f3c') + cer(860, 190, 46, '#fffdf6') + ''.join(cer(860 + math.cos(k * .5236) * 38, 190 + math.sin(k * .5236) * 38, 2.8, '#39414d') for k in range(12)) + linea([(860, 190), (860, 162)], '#39414d', 5) + linea([(860, 190), (880, 200)], '#39414d', 5) + rett(960, 120, 76, 96, '#fff', 3) + rett(960, 120, 76, 24, '#c9202a', 3) + ''.join(rett(968 + (k % 5) * 13, 152 + (k // 5) * 15, 9, 9, '#c3d0dc', 1) for k in range(20))
    s += libreria(800, 790, 200, 340, 4, '#a4703f')
    s += lampada(470, 800, 330) + pianta(590, 790, 1.15, '#1f7fc0') + gr(rett(-44, -60, 88, 60, '#a4703f', 5) + ''.join(rett(-36 + k * 18, -78 - (k % 2) * 8, 15, 60, c, 2) for k, c in enumerate(('#c9202a', '#f0d24a', '#4e8f57', '#1f7fc0'))) + rett(-44, -40, 88, 40, '#8a5f3c', 5), 720, 790) + gr(quadro(-50, -40, 100, 80, rett(-42, -32, 84, 64, '#dff0e6') + P('M-30 22q30 -60 60 0Z', '#c9202a') + cer(20, -16, 7, '#f5d742')), 690, 470, 1, 0) + quadro(20, 470, 90, 110, cupola(65, 568, .34))
    # divano/poltrona e tappeto
    s += ell(560, 1040, 560, 120, BLU) + ell(560, 1036, 540, 112, '#1f6fb0') + ell(560, 1036, 476, 92, '#f4e9c8') + ell(560, 1036, 444, 82, '#1f6fb0') + ''.join(gr(P('M0 -10L10 0L0 10L-10 0Z', GIALLO), 560 + math.cos(a) * 508, 1036 + math.sin(a) * 102) for a in [i * .262 for i in range(24)])
    s += ombra(190, 1010, 190, 18, .4) + rett(30, 640, 310, 290, '#9c3038', 40) + rett(40, 650, 290, 250, '#b8434a', 36) + rett(0, 770, 74, 230, '#9c3038', 26) + rett(300, 770, 74, 230, '#9c3038', 26) + rett(60, 860, 250, 90, '#cf5d62', 22) + rett(60, 930, 250, 66, '#9c3038', 8) + rett(20, 992, 34, 20, '#5a3522', 3) + rett(320, 992, 34, 20, '#5a3522', 3)
    # signore in poltrona che gioca a carte con una volontaria
    s += persona(190, 1012, 1.3, anca=(0, -74), collo=(4, -166), t={'taglio': 'pelato', 'cap': 'bianco', 'occhiali': True, 'anziano': True, 'sg': .5}, abito={'maglia': '#4e8f57', 'pant': '#5a6b7c', 'scarpe': '#6a4a30'}, gs=((-26, -66), (-24, -12), 0, -1), gd=((28, -66), (28, -12), 0, 1), bd=((46, -118), (62, -112), 'presa', -60, -1), bs=((-42, -116), (-10, -104), 'piatta', 10, -1), tra=''.join(gr(rett(-11, -40, 22, 34, '#fff', 3, s='#9fb0c0', sw=1.5) + P('M0 -28l6 7l-6 8l-6 -8Z', c), 68, -112, 1, a) for a, c in ((-28, '#c9202a'), (-6, BLU), (16, '#c9202a'))))
    s += tavolo(330, 1060, 230, 130, '#a9713f', 14) + gr(''.join(gr(poli([(-16, 0), (-10, -18), (16, -18), (22, 0)], '#fff', s='#9fb0c0', w=1.5) + cer(2, -9, 4, c), x, y) for x, y, c in ((-60, 0, '#c9202a'), (-20, -4, BLU), (24, 2, '#c9202a'))) + gr(rett(-15, -32, 30, 32, '#fff', 5) + rett(-15, -22, 30, 8, AZZ), 74, 0), 445, 934)
    s += sedia(680, 1080, 1.5, AZZ, True) + vol(660, 1082, 1.3, {'sg': -.5, 'taglio': 'ricci', 'cap': 'nero', 'pelle': PELLI[3]}, {'pelle': PELLI[3]}, True, anca=(0, -76), collo=(-4, -168), gs=((-30, -70), (-30, -12), 0, -1), gd=((26, -70), (20, -12), 0, 1), bd=((44, -120), (26, -84), 'piatta', 110, 1), bs=((-50, -122), (-76, -112), 'presa', 200, 1), tra=''.join(gr(rett(-11, -40, 22, 34, BLU, 3, s='#fff', sw=2) + P('M-6 -32l12 18M6 -32l-12 18', 'none', s='#8fc4e8', w=2), -84, -112, 1, a) for a in (-20, 0, 20)))
    # volontario che porta la spesa alla signora
    s += vol(1290, 1150, 1.36, {'sg': -.4, 'cap': 'castano', 'barba': 'castano'}, None, True, bs=((-50, -184), (-54, -132), 'presa', 90, 1), bd=((50, -184), (54, -132), 'presa', 90, -1), dietro=gr(sportina(0, 0, 1.16), -56, -60) + gr(sportina(0, 0, 1.16, '#cfe4f2'), 58, -60))
    s += persona(1040, 1146, 1.28, t={'taglio': 'caschetto', 'cap': 'bianco', 'anziano': True, 'sg': .4}, abito={'maglia': '#1f7fc0', 'gonna': '#39566b', 'scarpe': '#6a4a30', 'grem': '#f6efe0'}, bd=((52, -200), (76, -222), 'aperta', -40, -1), bs=((-44, -182), (-20, -158), 'piatta', 10, -1))
    s += gatto(850, 1140, 1.35, '#c9a06a') + gr(cer(0, 0, 24, '#c9202a') + P('M-22 -8Q0 8 22 -6M-12 -20Q6 0 -4 23M12 -21Q-2 2 16 18', 'none', s='#e9797d', w=4) + P('M20 12q30 14 60 2', 'none', s='#c9202a', w=4), 740, 1164) + sportina(1490, 1120, 1.25, '#f4efb0') + cer(1560, 1112, 17, '#4e8f57') + cer(1530, 1122, 16, '#c9202a')
    return documento(s)


def scena_caldo():
    inizia(171)
    s = cielo('#5fb8ee', '#cdeefb', '#fdf6d2') + sole(1330, 150, 74) + nuvola(120, 110, .8) + nuvola(700, 70, .6) + mongolfiera(930, 84, 1, '#c9202a', '#ffffff') + uccelli([(1060, 60, 1), (1100, 44, .8), (840, 60, .9)]) + paese(400) + P('M0 430H1600V600H0Z', '#8db873') + cupola(905, 596, 1.5)
    s += casa(0, 600, 220, 3, '#f0d9a8', TEGOLE, '#3f6f86') + casa(560, 590, 200, 2, '#e9bfae', TEG2, '#4c7a55') + casa(1060, 590, 210, 3, '#f3e6c6', TEGOLE, '#3f6f86') + casa(1290, 600, 200, 2, '#ecd0a0', TEG2, '#4c7a55') + casa(1500, 604, 180, 3, '#e9bfae', TEGOLE, '#3f6f86')
    # piazza assolata, pavimento chiaro
    s += rett(0, 590, L, 610, sfuma([(0, '#f0e3bd'), (1, '#e6d3a0')]))
    for r in range(9):
        y0, p = 596 + r * (30 + r * 5), 90 + r * 20
        s += ''.join(rett(k * p + (r % 2) * p / 2, y0, p - 6, 24 + r * 6, R.choice(['#f6ecd0', '#e3cf9a', '#ecdcb0']), 4, o=.75) for k in range(-1, int(1600 / p) + 2) if R.random() < .55)
    s += fontana(1160, 760, 1.15) + lampione(900, 690, 1.05) + P('M1010 620q12 -16 0 -34M1060 632q12 -16 0 -34M1440 660q12 -16 0 -34M1490 648q12 -16 0 -34', 'none', s='#fff', w=6, cap='round', o=.7)
    # termometro e orario del bar chiuso
    s += ombra(1420, 800, 36, 6, .35) + rett(1414, 640, 12, 160, '#697581') + rett(1376, 520, 88, 170, '#fff', 12, s=BLU, sw=6) + rett(1402, 540, 16, 104, '#eef1f4', 8) + rett(1405, 556, 10, 96, '#c9202a', 5) + cer(1410, 656, 15, '#c9202a') + P('M1424 552h14M1424 572h9M1424 592h14M1424 612h9M1424 632h14', 'none', s='#39414d', w=3)
    # ombra dell'albero grande
    s += ell(430, 1040, 560, 130, '#8a7a4a', o=.38)
    s += P('M90 990C130 800 96 660 84 420L180 420C176 640 196 800 250 990C200 970 140 972 90 990Z', '#7a5638') + P('M170 420L180 420C176 640 196 800 250 990C220 978 200 976 180 978C150 800 168 640 150 420Z', '#5c3f28') + P('M110 900q10 -60 -2 -120M140 780q8 -60 0 -110M128 620q6 -50 0 -90', 'none', s='#5c3f28', w=5, cap='round') + linea([(140, 470), (330, 330)], '#7a5638', 30) + linea([(130, 480), (20, 360)], '#7a5638', 26)
    for x, y, r, c in ((40, 250, 170, '#3f7a3c'), (420, 260, 180, '#4a8a42'), (230, 170, 210, '#4f9346'), (560, 330, 120, '#3f7a3c'), (330, 350, 130, '#4a8a42'), (70, 400, 110, '#4f9346')):
        s += chioma(x, y, r, c, 11)
    s += P('M0 990C100 960 260 964 340 1000C250 1030 80 1030 0 1016Z', '#8fae5a') + erba(0, 976, 330, 1016, 26, '#5f8a3c', ('#fff',))
    # persona anziana all'ombra, seduta, che beve; volontaria accanto
    s += panchina(360, 1060, 460, '#9a6a42', 1.15)
    s += persona(500, 1070, 1.34, anca=(0, -64), collo=(0, -156), t={'taglio': 'corto', 'cap': 'bianco', 'anziano': True, 'sg': .4, 'copri': 'paglia', 'copri_c': BLU}, abito={'maglia': '#cfe4f2', 'manica': 'corta', 'pant': '#8a9aa8', 'scarpe': '#8a6a4a'}, gs=((-26, -58), (-24, -12), 0, -1), gd=((26, -58), (26, -12), 0, 1), bd=((48, -112), (42, -136), 'presa', -110, -1), bs=((-44, -104), (-30, -66), 'piatta', 70, -1), tra=gr(P('M-12 -30H12L9 6H-9Z', '#dff3fc', o=.95) + P('M-11 -16H11L9 6H-9Z', '#8fd0ee') + P('M-7 -26l2 26', 'none', s='#fff', w=2.6), 37, -150, 1.05))
    s += vol(760, 1140, 1.36, {'sg': -.5, 'taglio': 'coda', 'cap': 'nero', 'pelle': PELLI[1], 'copri': 'cappello', 'copri_c': BLU}, {'pelle': PELLI[1]}, True, bs=((-50, -186), (-66, -142), 'presa', 130, 1), bd=((46, -184), (52, -140), 'piatta', 84, -1), tra=gr(bottiglia_acqua(), -76, -106, .62))
    s += vol(330, 1150, 1.36, {'sg': .4, 'cap': 'grigio', 'barba': 'grigio'}, None, True, bd=((48, -196), (58, -236), 'presa', -80, -1), tra=linea([(60, -250), (66, -214)], '#8a5f3c', 6) + gr(P('M0 0C-44 -10 -52 -56 -34 -84C-10 -100 30 -96 44 -76C56 -46 40 -8 0 0Z', AZZ) + ''.join(P(f'M0 0L{a} {b}', 'none', s='#fff', w=3) for a, b in ((-36, -62), (-18, -90), (8, -94), (32, -82), (46, -56))), 62, -246, .86))
    # cane che beve dalla ciotola, bimba alla fontanella
    s += ell(985, 1128, 52, 13, '#39566b') + P('M935 1126C940 1156 1030 1156 1035 1126Z', AZZ) + ell(985, 1126, 50, 10, '#7fc4e8') + cane(1090, 1160, 1.05, flip=True, pett=None, c='#c9a06a')
    s += persona(1290, 1020, .98, t={'taglio': 'coda', 'cap': 'castano', 'sg': -.5, 'copri': 'cappello', 'copri_c': '#c9202a', 'sc': 1.14}, abito={'maglia': GIALLO, 'manica': 'corta', 'pant': '#3a78b0'}, bs=((-48, -196), (-62, -232), 'presa', -80, 1), tra=gr(P('M-10 -24H10L7 6H-7Z', '#dff3fc') + P('M-9 -12H9L7 6H-7Z', '#8fd0ee'), -66, -244)) + persona(1390, 1030, 1.12, t={'taglio': 'caschetto', 'cap': 'biondo', 'sg': -.5, 'copri': 'paglia', 'copri_c': '#c9202a', 'occhiali': False}, abito={'maglia': '#ffffff', 'manica': 'corta', 'gonna': '#1f7fc0'})
    # ombrellone e cassetta di frutta
    s += ombra(1510, 1130, 90, 12, .35) + rett(1420, 1056, 180, 72, '#a9713f', 4) + P('M1420 1080H1600M1420 1104H1600', 'none', s='#7a4a2c', w=4) + ''.join(cer(x, 1046, 22, c) + P(f'M{x - 9} 1036q6 -7 12 -4', 'none', s='#fff', w=3.4, cap='round', o=.7) for x, c in ((1446, '#c9202a'), (1490, '#f0c92f'), (1534, '#4e9a48'), (1578, '#c9202a'))) + gr(P('M-50 0A50 50 0 0 0 50 0Z', '#4e9a48') + P('M-42 0A42 42 0 0 0 42 0Z', '#fff') + P('M-37 0A37 37 0 0 0 37 0Z', '#dd3b45') + ''.join(ell(x, y, 3, 5, '#22262e') for x, y in ((-18, 10), (0, 18), (18, 10), (-6, 6), (8, 6))), 1500, 1002, .9, -10)
    return documento(s)


def bottiglia_acqua():
    return P('M-21 0V-92Q-21 -106 -10 -112V-128H10V-112Q21 -106 21 -92V0Q0 7 -21 0Z', '#a9d9f2') + P('M6 2V-126H10V-112Q21 -106 21 -92V0Q14 2 6 2Z', '#7fb9dc') + rett(-12, -142, 24, 16, AZZ, 4) + rett(-21, -76, 42, 34, AZZ) + P('M-12 -60q6 -7 12 0t12 0', 'none', s='#fff', w=4) + P('M-14 -98v84', 'none', s='#fff', w=4, cap='round', o=.75)


def scena_aula():
    inizia(181)
    s = stanza('#fbf5dc', '#f2e7b8', '#7fb0d0', pavimento(780, '#c49a68'), 780)
    f = cielo('#9fd3f0', '#e3f3fa') + nuvola(140, 180, .8) + monti(400, 90, '#8fb58a', 90, 2, 600) + casa(90, 470, 110, 2, '#eccb9a', TEGOLE, col=2) + casa(300, 480, 120, 2, '#e5b3a0', TEG2, col=2) + cipresso(260, 480, .7)
    s += finestrone(90, 120, 320, 310, f, BLU)
    s += radiatore(30, 764, 170, 120) + gr(rett(-26, -84, 52, 84, '#39566b', 6) + P('M-14 -84L-22 -150M6 -84L10 -160', 'none', s='#c9202a', w=7, cap='round') + P('M-22 -150q-16 -2 -14 14M10 -160q16 -2 14 14', 'none', s='#39414d', w=5, cap='round') + rett(-26, -60, 52, 8, '#8fc4e0'), 90, 880) + gr(rett(-34, -56, 68, 56, '#c9a06a', 6) + P('M-34 -40H34M-34 -22H34M-14 -56V0M14 -56V0', 'none', s='#8a5f3c', w=3) + cer(-12, -62, 13, '#fff') + cer(14, -60, 12, '#f4e7b0'), 280, 872) + gr(rett(-60, -74, 120, 74, '#1f6fa8', 6) + rett(-52, -66, 104, 26, '#3a8ac2', 4) + rett(-52, -34, 104, 26, '#3a8ac2', 4) + cer(0, -53, 4, GIALLO) + cer(0, -21, 4, GIALLO) + rett(-30, -100, 24, 26, '#c9202a', 3) + rett(0, -92, 44, 18, '#f4f6f8', 3), 900, 880)
    # schermo: contenuto della cassetta
    s += rett(500, 60, 640, 400, '#39414d', 8) + rett(514, 74, 612, 372, '#f6fbff') + rett(514, 74, 612, 62, BLU) + scritta('IL KIT DI PRIMO SOCCORSO', 820, 118, 36, '#ffffff', largo=560)
    def ic(x, y, d, c):
        return rett(x - 78, y - 62, 156, 124, chiaro(c, .86), 10) + gr(d, x, y)
    s += ic(620, 214, rett(-34, -18, 68, 36, '#f4d9b8', 16) + rett(-13, -18, 26, 36, '#fff6e8') + ''.join(cer(q, w, 2.4, '#d3b288') for q in (-24, 24) for w in (-8, 0, 8)), '#3a78b0') + ic(820, 214, cer(0, 0, 32, '#fff', s='#9fb0c0', w=3) + cer(0, 0, 13, '#dbe5ee', s='#9fb0c0', w=3) + P('M30 12q26 14 30 22', 'none', s='#fff', w=13), '#14864f') + ic(1020, 214, gr(rett(-5, -34, 10, 34, '#9fb0c0', 4) + rett(-5, -34, 10, 34, '#c3ccd6', 4), 0, 6, 1, 24) + gr(rett(-5, -34, 10, 34, '#c3ccd6', 4), 0, 6, 1, -24) + cer(-12, 20, 11, 'none', s='#c9202a', w=6) + cer(12, 20, 11, 'none', s='#c9202a', w=6), '#c9202a')
    s += ic(620, 358, mano(-22, 30, -90, 'aperta', '#5fa9e0', 1.9, -1) + mano(24, 30, -90, 'aperta', '#5fa9e0', 1.9, 1), AZZ) + ic(820, 358, scritta('112', 0, 16, 46, '#c9202a'), '#c9202a') + ic(1020, 358, rett(-17, -30, 34, 58, '#d8ecf6', 8, s='#6f9fbd', sw=3) + rett(-10, -42, 20, 13, BLU, 3) + rett(-17, -8, 34, 20, '#fff') + P('M0 -5v14M-7 2h14', 'none', s='#14864f', w=5), '#3a78b0')
    s += quadro(1210, 80, 200, 160, gr(stemma(130), 1310, 160)) + cer(1510, 150, 54, '#8a5f3c') + cer(1510, 150, 46, '#fffdf6') + ''.join(cer(1510 + math.cos(k * .5236) * 38, 150 + math.sin(k * .5236) * 38, 2.8, '#39414d') for k in range(12)) + linea([(1510, 150), (1510, 122)], '#39414d', 5) + linea([(1510, 150), (1530, 160)], '#39414d', 5)
    s += libreria(1370, 796, 220, 420, 5) + dae(1260, 560, .95) + rett(1190, 560, 140, 14, '#a4703f', 3) + P('M1205 574v22M1315 574v22', 'none', s='#7a4a2c', w=7) + pianta(470, 796, 1.3, '#c8444c') + quadro(1210, 290, 130, 100, rett(1222, 302, 106, 76, '#dff0e6') + P('M1275 312v56M1247 340h56', 'none', s='#14864f', w=17))
    # istruttrice
    s += vol(700, 900, 1.4, {'sg': .4, 'taglio': 'lungo', 'cap': 'nero', 'umore': 'parla', 'pelle': PELLI[1]}, {'pelle': PELLI[1]}, True, bs=((-52, -204), (-74, -246), 'punta', -100, 1), bd=((50, -188), (84, -172), 'aperta', 20, -1))
    s += persona(1130, 900, 1.3, t={'cap': 'biondo', 'sg': -.4}, abito={'maglia': '#4e8f57', 'pant': '#5a6b7c'}, bs=((-50, -188), (-58, -146), 'presa', 120, 1), bd=((44, -186), (18, -160), 'presa', 170, -1))
    # banco con il contenuto della cassetta, bene in vista
    s += ombra(800, 1152, 720, 24, .4) + rett(150, 1010, 1300, 138, '#1f6fa8') + rett(150, 1010, 1300, 18, '#15527f') + ''.join(rett(180 + k * 212, 1040, 190, 92, '#3a8ac2', 5) for k in range(6)) + P('M100 900H1500L1540 1010H60Z', '#d3a46c') + P('M60 1010H1540V1026H60Z', '#a8753f') + P('M200 924H700M900 980H1400M140 984H420', 'none', s='#b98a52', w=3, cap='round')
    def rotolo(x, y, c):
        return ombra(x, y + 3, 32, 6, .3) + rett(x - 30, y - 44, 60, 46, c, 6) + ell(x, y - 44, 30, 9, chiaro(c, .4)) + ell(x, y - 44, 10, 3, scuro(c, .25)) + P(f'M{x - 30} {y - 26}h60M{x - 30} {y - 12}h60', 'none', s=scuro(c, .12), w=2)
    s += cassetta_aperta(310, 990) + rotolo(520, 980, '#f4f6f8') + rotolo(590, 996, '#f2dfc4') + gr(rett(-44, -24, 88, 26, '#fff', 4, s='#b9c6d2', sw=2) + rett(-44, -24, 88, 9, AZZ) + P('M-30 -6h60', 'none', s='#c3d0dc', w=3), 700, 990, 1, -6) + gr(rett(-44, -24, 88, 26, '#fff', 4, s='#b9c6d2', sw=2) + rett(-44, -24, 88, 9, '#14864f'), 712, 964, 1, 5)
    s += gr(linea([(-34, 20), (30, -18)], '#c3ccd6', 8) + linea([(-34, -18), (30, 20)], '#9fb0c0', 8) + cer(-44, 27, 13, 'none', s='#c9202a', w=7) + cer(-44, -25, 13, 'none', s='#c9202a', w=7), 850, 968) + gr(''.join(mano(x, 0, -90, 'aperta', '#8fc4e8', 2.1, v) for x, v in ((0, -1), (46, 1))), 940, 996) + gr(P('M-50 0L-36 -40L44 -36L54 4Z', '#e7c24a') + P('M-40 -8L42 -4M-36 -24L44 -20M-12 -38L-16 0M18 -37L20 2', 'none', s='#fff3b0', w=3), 1100, 984) + gr(rett(-38, -52, 76, 54, '#cfe9f7', 10, s='#8fc4e0', sw=3) + P('M-22 -36l12 14M0 -40l12 15M18 -28l8 9M-16 -12l10 6M6 -14l14 8', 'none', s='#8fc4e0', w=4, cap='round'), 1216, 990) + ''.join(gr(rett(-30, -10, 60, 20, '#f2d3ad', 10) + rett(-11, -10, 22, 20, '#fff3e2'), x, y, 1, a) for x, y, a in ((1312, 940, 20), (1352, 976, -14), (1410, 944, 8)))
    # allievi di spalle e di fianco, seduti in prima fila
    for x, t, c, k in ((250, 'lungo', '#c8444c', 'biondo'), (560, 'corto', '#4e8f57', 'nero'), (1060, 'ricci', '#d9ae33', 'bruno'), (1370, 'caschetto', '#3a78b0', 'rosso')):
        s += spalle(x, 1230, t, c, k)
    return documento(s)


def spalle(x, y, taglio, maglia, cap):
    """Allievo visto di spalle, mezzo busto."""
    h = CAPELLI[cap]
    f = P('M-96 0C-98 -70 -84 -104 -30 -112L30 -112C84 -104 98 -70 96 0Z', scuro(maglia, .2)) + P('M-92 0C-94 -68 -80 -100 -30 -108L20 -108C50 -100 62 -60 60 0Z', maglia) + rett(-17, -132, 34, 30, scuro(PELLI[0], .12), 10)
    if taglio in ('lungo', 'caschetto'):
        b = -84 if taglio == 'lungo' else -112
        f += P(f'M-46 -170C-50 -232 50 -232 46 -170C52 -140 50 -110 42 {b}H-42C-50 -110 -52 -140 -46 -170Z', scuro(h, .12)) + P(f'M-40 -172C-40 -222 20 -226 30 -200C10 -170 6 -130 10 {b}H-38C-46 -110 -46 -140 -40 -172Z', h) + P('M-20 -196q-8 40 -4 84M4 -204q-4 40 0 90', 'none', s=scuro(h, .25), w=3, cap='round')
    elif taglio == 'ricci':
        f += ''.join(cer(math.cos(a) * 32, -172 + math.sin(a) * 30, 19, h if k % 2 else scuro(h, .15)) for k, a in enumerate([i * .5236 for i in range(12)])) + cer(0, -172, 32, h)
    else:
        f += ell(-44, -166, 8, 12, PELLI[0]) + ell(44, -166, 8, 12, scuro(PELLI[0], .12)) + P('M-44 -170C-46 -230 46 -230 44 -170C44 -144 30 -128 0 -128C-30 -128 -44 -144 -44 -170Z', scuro(h, .1)) + P('M-40 -172C-40 -222 20 -226 32 -196C20 -160 0 -140 -20 -134C-34 -140 -40 -154 -40 -172Z', chiaro(h, .1))
    return gr(f, x, y, 1.12)


def cassetta_aperta(x, y):
    """Cassetta di primo soccorso verde (segnale ISO 7010 E003), con il coperchio alzato."""
    return ombra(x, y + 4, 130, 12, .35) + P(f'M{x - 104} {y - 84}L{x - 92} {y - 190}H{x + 92}L{x + 104} {y - 84}Z', '#0d6b3f') + P(f'M{x - 92} {y - 92}L{x - 82} {y - 180}H{x + 82}L{x + 92} {y - 92}Z', '#1c9a5e') + P(f'M{x - 11} {y - 170}h22v23h23v22h-23v23h-22v-23h-23v-22h23Z', '#fff') + ''.join(rett(x - 88 + k * 36, y - 112 - (k % 2) * 10, 30, 46, c, 6) for k, c in enumerate(('#f4f6f8', '#8fc4e8', '#f2dfc4', '#f4f6f8', '#e7c24a'))) + rett(x - 106, y - 86, 212, 88, '#0d6b3f', 8) + rett(x - 106, y - 86, 212, 74, '#14864f', 8) + rett(x - 24, y - 92, 48, 16, '#c3ccd6', 4) + P(f'M{x - 80} {y - 44}h160', 'none', s='#1c9a5e', w=5)


SCENE = {'ambulanza': scena_ambulanza, 'soccorso': scena_soccorso, 'chiamata': scena_chiamata, 'corso': scena_corso, 'trasporto': scena_trasporto, 'spesa': scena_spesa, 'caldo': scena_caldo, 'aula': scena_aula}
SCHEDA = False
COPERTINA = {'scena': 'ambulanza', 'su': 190, 'tavolo': '#dfe9f2', 'pezzi': '[[1, 1, -50, -40, -.13], [2, 3, 30, -60, .09], [2, 5, -40, -70, -.12]]'}
