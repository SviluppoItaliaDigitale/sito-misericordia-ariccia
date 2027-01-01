"""L'ambulanza della Misericordia di Ariccia per il puzzle: fianco, fronte e retro ricalcati sulle foto della Confraternita
(static/img/ambulanza.jpg, hero-piazza.jpg, attivita/attivita-04.jpg e attivita-12.jpg). Furgone bianco e giallo chiaro, fascia arancione,
due diagonali ciano verso la coda, angolo di coda blu, stella della vita blu. Mai targhe, telefoni, sigle del mezzo o nomi di persone.
Lo stemma è il file ufficiale, passato da chi disegna: qui non si ridisegna."""
import math

from kit import L, P, cer, chiaro, ell, gr, linea, misto, n, ombra, poli, rett, ruota, scritta, scuro, sfuma  # noqa: F401

BIANCO, GIALLINO, ARANCIO, CIANO, BLU_S, CODA, GRIGIO, VETRO = '#f8f9f7', '#f7ea74', '#e8601c', '#1f9fe0', '#1b62b4', '#26489c', '#4b525b', '#1b232c'


def stella(x, y, r, c=CIANO, filo=True):
    """Stella della vita: sei punte, con il bastone e il serpente in bianco."""
    s = ''.join(gr(rett(-r * .24, -r, r * .48, r * 2, c), 0, 0, 1, a) for a in (0, 60, 120))
    if filo:
        s += linea([(0, -r * .78), (0, r * .78)], '#fff', r * .1) + P(f'M{n(-r * .14)} {n(-r * .5)}q{n(r * .36)} {n(r * .12)} {n(r * .16)} {n(r * .33)}t{n(r * .12)} {n(r * .33)}t{n(-r * .2)} {n(r * .28)}', 'none', s='#fff', w=max(.8, r * .085), cap='round')
    return gr(s, x, y)


def blu(x, y, w, h, acceso):
    """Lampeggiante blu."""
    s = ell(x + w / 2, y + h / 2, w * .95, h * 2, sfuma([(0, ('#7fb4ff', .8)), (1, ('#7fb4ff', 0))], raggio=True)) if acceso else ''
    return s + rett(x, y, w, h, '#1747b5', h * .42) + rett(x + w * .08, y + h * .14, w * .84, h * .3, '#6fa0ff', h * .15, o=.85) + rett(x + w * .1, y + h * .9, w * .8, h * .22, '#2b3038', 2)


def fianco(x, y, s=1, flip=False, stemma='', acceso=True, portelloni=False, scritte=True):
    """Di fianco, lunga circa 620; y è la strada. Muso a destra, a sinistra con flip=True: cambiano i finestrini, come nelle foto.
    «stemma» è il pezzo di SVG del logo, centrato in (0, 0) e largo 92: non viene mai girato."""
    k = .3757
    sx = flip  # muso a sinistra: coordinate della foto ambulanza.jpg

    def dritto(pezzo, cx, cy):
        return gr(pezzo, cx, cy, flip=not sx)
    corpo = 'M28 800L26 706Q34 634 66 600L72 572Q104 520 152 484L232 400Q330 272 420 214Q498 150 584 134L1392 92L1566 92Q1612 118 1634 236L1664 416L1670 640L1668 792L1450 800L130 806Z'
    b = ombra(840, 874, 920, 40, .5)
    b += rett(150, 740, 1400, 70, '#22272e')
    b += P(corpo, sfuma([(0, '#ffffff'), (.5, BIANCO), (1, '#e7eaea')]), s='#8b939b', w=5, giunti='round')
    # giallo chiaro: bordo del tetto, montante fino al cofano, striscia sopra i finestrini, parte bassa
    b += P('M420 214Q498 150 584 134L1392 92V104L584 148Q500 168 432 224Q344 284 250 406L172 486Q120 524 92 566L72 572Q104 520 152 484L232 400Q330 272 420 214Z', GIALLINO)
    b += P('M396 250Q470 222 590 224L1566 198L1572 214L590 242Q470 242 380 270Z', GIALLINO)
    b += P('M66 600L116 604Q116 640 140 654L1420 640L1668 600V622L1440 626Q1290 640 1200 712L330 714Q300 660 230 650L150 656Q118 640 112 602Z', GIALLINO) + P('M128 602H1664V626H1440Q1290 640 1200 714H330Q300 654 220 650H146Q122 630 128 602Z', GIALLINO)
    # diagonali ciano con il giallo in mezzo; la coda blu a mosaico
    alto = lambda a, b_: f'M{a} 118L{b_} 118L{b_ - 176} 482L{a - 176} 482Z'  # noqa: E731
    b += P('M1424 104L1566 98Q1584 112 1592 130L1420 482H1246Z', GIALLINO)
    vetri = P('M588 268L1572 226Q1584 226 1586 240L1590 456L588 480Z', VETRO, s='#0e1318', w=5, giunti='round') + P('M600 284L1050 264L900 470L600 476Z', '#2c3946', o=.8)
    if sx:
        vetri += rett(652, 306, 114, 124, '#a9cdb9', 12) + rett(790, 290, 212, 142, '#b6d6c5', 14) + rett(1106, 282, 200, 130, '#a9cdb9', 10)
        st = stella(893, 361, 64)
    else:
        vetri += rett(666, 300, 134, 134, '#a9cdb9', 12) + rett(830, 296, 232, 140, '#a9cdb9', 12) + rett(1104, 282, 250, 150, '#b6d6c5', 14) + P('M680 322h106M680 334h106M846 318h200M846 330h200', 'none', s='#dcefe5', w=5, o=.8)
        st = stella(1172, 354, 66)
    b += vetri + P('M1352 240L1568 230L1452 458L1242 464Z', GIALLINO) + P(alto(1394, 1434), CIANO) + P('M1606 118L1618 176L1462 476H1420Z', CIANO) + st
    b += P('M1618 176Q1634 236 1664 416L1622 470H1604L1592 230Z', CODA) + P('M1612 214l22 12l-8 30l16 8M1604 270l18 10l24 -8M1620 300l-6 34l34 6M1606 340l10 26l38 4M1612 384l24 14l-6 30l20 4M1606 420l22 8', 'none', s='#8fb0ea', w=3.6)
    b += P('M1166 560H1206L1126 706H1086ZM1372 556H1412L1362 652H1318Z', CIANO)
    # fascia arancione, che si assottiglia verso il muso
    b += P('M66 600L72 574Q180 552 240 546L490 510L586 506L1664 476V552L590 572L240 582Q150 590 112 602Z', ARANCIO) + P('M66 600Q150 590 240 582L590 572L1664 552', 'none', s='#fff', w=5)
    # porta, vetro della cabina, giunti, maniglie, specchio
    b += P('M282 400Q330 320 400 292L526 276Q532 276 530 286L500 458Q494 486 470 490L292 512L282 400Z', VETRO, s='#0e1318', w=6, giunti='round') + P('M300 404Q340 330 396 304L366 500L306 506Z', '#5d7f95') + P('M410 300L516 288L488 452Q484 474 464 478L384 492Z', '#7fa4ba') + P('M430 312L400 420M470 306L432 440', 'none', s='#fff', w=12, cap='round', o=.5)
    b += P('M580 248L584 274L556 470L540 700Q520 780 440 790M238 540V650M586 250L600 800M1046 226L1064 800M1562 230V622', 'none', s='#9aa2aa', w=4.5) + rett(498, 500, 40, 72, '#20262d', 16) + cer(738, 546, 21, '#20262d') + cer(738, 546, 9, '#59626c') + rett(1508, 300, 10, 40, '#20262d', 4)
    b += P('M252 412Q252 404 262 404L280 408Q288 412 288 424V508Q288 520 276 522L254 518Q244 514 244 502Z', '#20262d') + rett(250, 446, 20, 44, GIALLINO, 5)
    # fascia bassa grigia, trattini arancio vicino alle ruote, paraurti
    b += P('M404 714H1142L1126 768H418Z', GRIGIO) + P('M404 720H1140', 'none', s='#6c757f', w=5) + ''.join(P(f'M{a} 716h26l-22 58h-26Z', ARANCIO) for a in (356, 398, 1158, 1196)) + P('M350 788H1196', 'none', s='#d5dadb', w=10)
    b += P('M62 600L120 602Q124 640 146 662Q128 700 128 806L34 800Q18 760 20 690Q28 634 62 600Z', GRIGIO) + P('M30 730Q72 742 126 738', 'none', s='#353b43', w=6) + P('M1420 640L1440 626H1668Q1684 640 1672 680V780Q1668 796 1650 796L1462 800Q1450 690 1410 650Z', GRIGIO) + P('M1466 700H1672', 'none', s='#353b43', w=5)
    b += P('M1628 446Q1656 408 1664 420L1666 616Q1644 626 1624 616Z', '#c81f24') + P('M1640 480h22v66h-22Z', '#f3efe8') + P('M1640 480h22v20h-22Z', '#f6a23a')
    b += P('M70 572Q84 520 152 484L158 496Q148 540 96 566Z', '#fdfcf0', s='#9aa2aa', w=4) + cer(112, 536, 11, '#cfd9df')
    # ruote
    for cx in (232, 1328):
        b += P(f'M{cx - 126} 800Q{cx - 126} 668 {cx} 668Q{cx + 126} 668 {cx + 126} 800Z', '#14181d') + ruota(cx, 776, 102, '#d3d8dc') + cer(cx, 776, 11, '#a8333a')
    # alettone bianco in coda e lampeggiante sul tetto della cabina
    b += P('M1390 92Q1430 92 1480 54L1590 22Q1618 24 1618 46L1610 104L1394 112Z', '#ffffff', s='#9aa2aa', w=4, giunti='round') + P('M1404 100Q1470 92 1520 60L1606 40', 'none', s='#cfd5d9', w=5)
    b += P('M388 250L392 196Q394 182 410 182L500 178L430 226Z', '#eef1f1', s='#9aa2aa', w=4) + blu(394, 134, 112, 42, acceso) + blu(1502, 8, 78, 26, False)
    if scritte:
        cx = 812
        b += gr(dritto(scritta('UNITÀ MOBILE DI SOCCORSO', 0, 0, 44, BLU_S, largo=434), 0, 0), cx, 192, 1, -1.4) + stella(546, 200, 27)
        mx = 836 if not sx else 812
        b += dritto(scritta('MISERICORDIA', 0, 0, 52, BLU_S, largo=316), mx if sx else 872, 646) + dritto(scritta('ARICCIA', 0, 0, 52, BLU_S, largo=184), 746 if sx else 938, 702)
        if stemma:
            b += dritto(gr(stemma, 0, 0, .86), 1040 if sx else 656, 630 if sx else 640)
    if portelloni:  # porta posteriore aperta, vista dall'interno: chiara, con il vetro satinato
        b += P('M1664 250L1800 226V764L1668 740Z', '#dfeee6', s='#8b939b', w=5, giunti='round') + P('M1690 330L1776 318V470L1692 474Z', '#f2f7f8', s='#9fb5ad', w=5) + stella(1734, 396, 34, '#8b9a90', False) + P('M1690 276l86 -12M1690 292l86 -12M1694 560l82 2M1694 640l82 6', 'none', s='#a9c3b6', w=6)
    # ora dal sistema della foto (muso a sinistra, suolo a 878) a quello delle scene
    return gr(gr(b, -20 * k, -878 * k, k), x if sx else x + 620 * s, y, s, flip=not sx)


def fronte(x, y, s=1, acceso=True):
    """Vista di fronte, larga circa 260 e alta 330; (x, y) è il centro a terra."""
    b = ombra(0, 2, 160, 16, .45) + ''.join(rett(q, -62, 40, 62, '#22262d', 9) for q in (-118, 78))
    b += P('M-96 -262Q-90 -296 -66 -300H66Q90 -296 96 -262L122 -150L130 -60H-130L-122 -150Z', BIANCO, s='#8b939b', w=2.4, giunti='round') + P('M-96 -262L-104 -228L-122 -150L-126 -106H-112L-94 -226L-86 -262ZM96 -262L104 -228L122 -150L126 -106H112L94 -226L86 -262Z', GIALLINO)
    b += P('M-88 -250Q0 -262 88 -250Q104 -200 108 -164Q0 -148 -108 -164Q-104 -200 -88 -250Z', '#22303c', s='#0e1318', w=4, giunti='round') + P('M-84 -244Q-30 -252 0 -252L-54 -160L-102 -166Q-98 -204 -84 -244Z', '#5d7f95', o=.7) + P('M-40 -240l-36 66M-18 -242l-40 74', 'none', s='#fff', w=5, cap='round', o=.4) + P('M-60 -160Q-20 -170 20 -166M20 -160Q60 -170 92 -168', 'none', s='#0b0f13', w=3.4, cap='round')
    b += stella(-50, -275, 9) + stella(50, -275, 9) + rett(-12, -284, 24, 13, '#e9eef0', 3, s='#8b939b', sw=1.5)
    b += P('M-90 -152Q0 -140 90 -152L96 -100Q0 -88 -96 -100Z', GIALLINO, s='#c9bf58', w=1.6) + ''.join(rett(q, -147, 46, 7, '#fff', 3) + P(''.join(f'M{q + 4 + k * 6} -146v5' for k in range(7)), 'none', s='#39414d', w=2) for q in (-54, 8))
    b += gr(scritta('AMBULANZA', 0, 0, 27, '#d98a1e', largo=150), 0, -110, flip=True)
    b += P('M-126 -112Q0 -86 126 -112L128 -98Q0 -76 -128 -98Z', ARANCIO)
    b += ''.join(gr(P('M-124 -118L-118 -152Q-106 -152 -96 -146L-92 -106Q-110 -104 -124 -112Z', '#eef4f6', s='#7f8a94', w=2) + cer(-108, -124, 9, '#cfdde4', s='#9fb0ba', w=1.6) + cer(-102, -138, 5, '#f6d9a0'), 0, 0, 1, 0, q) for q in (False, True))
    b += rett(-112, -96, 224, 72, GRIGIO, 6) + P('M-130 -98Q-96 -88 -76 -86L-74 -34H76L76 -86Q96 -88 130 -98Q140 -80 138 -34Q136 -22 120 -20H-120Q-136 -22 -138 -34Q-140 -80 -130 -98Z', GRIGIO) + P('M-76 -86Q0 -78 76 -86L70 -40H-70Z', '#dfe4e7') + rett(-58, -74, 116, 28, '#1c2127', 5) + P('M-54 -67h108M-54 -60h108M-54 -53h108', 'none', s='#4b555f', w=2) + ''.join(rett(q, -60, 30, 15, '#31373f', 5) for q in (-128, 98))
    b += ''.join(rett(q, -206, 26, 44, '#22262d', 7) for q in (-142, 116)) + P('M-118 -180L-104 -186M118 -180L104 -186', 'none', s='#22262d', w=7)
    b += blu(-74, -322, 148, 20, acceso) + cer(-46, -312, 5, '#e6ecf2') + cer(46, -312, 5, '#e6ecf2')
    return gr(b, x, y, s)


def retro(x, y, s=1, acceso=True, dentro=''):
    """Vista da dietro con le due porte aperte, larga circa 430 e alta 330; (x, y) è il centro a terra. «dentro» si vede nel vano."""
    b = ombra(0, 2, 200, 16, .45) + ''.join(rett(q, -58, 38, 58, '#22262d', 9) for q in (-112, 74))
    b += P('M-122 -50V-250Q-120 -286 -100 -290H100Q120 -286 122 -250V-50Z', CODA) + P('M-122 -130H122V-112H-122Z', ARANCIO) + rett(-112, -284, 224, 236, BIANCO, 12)
    b += rett(-98, -270, 196, 216, sfuma([(0, '#cfe3da'), (1, '#f0f4ef')]), 8) + poli([(-98, -270), (98, -270), (62, -240), (-62, -240)], '#a9cdb9') + poli([(-98, -270), (-62, -240), (-62, -84), (-98, -54)], '#dfe9e2') + poli([(98, -270), (62, -240), (62, -84), (98, -54)], '#c9dcd2') + poli([(-98, -54), (-62, -84), (62, -84), (98, -54)], '#8f9aa2') + rett(-44, -226, 50, 30, '#8fb5c6', 5) + rett(14, -226, 36, 30, '#8fb5c6', 5)
    b += ''.join(rett(-94 + j * 2, -222 + j * 38, 28, 28, c, 3) for j, c in enumerate(('#c8444c', '#f0d24a', '#3a8ac2'))) + rett(68, -200, 24, 70, '#f6f8f8', 3) + P('M72 -184h16M72 -166h16M72 -148h16', 'none', s='#9fb0ba', w=3) + cer(80, -214, 6, '#4e9a58') + dentro
    for v in (-1, 1):  # porte a battente: interno chiaro, vetro satinato con la stella
        b += gr(poli([(112, -284), (206, -296), (206, -36), (112, -50)], '#dfeee6', s='#8b939b', w=2.4, giunti='round') + poli([(124, -224), (194, -232), (194, -150), (124, -150)], '#f2f7f8', s='#9fb5ad', w=2.4) + stella(159, -189, 22, '#8b9a90', False) + P('M126 -258l66 -9M126 -249l66 -9M126 -120l66 3M126 -84l66 5', 'none', s='#a9c3b6', w=3) + rett(112, -150, 7, 22, '#39414d', 2), 0, 0, flip=v < 0)
    b += P('M-112 -300Q-108 -318 -90 -318H90Q108 -318 112 -300L110 -284H-110Z', '#ffffff', s='#8b939b', w=2) + ''.join(cer(q, -301, 10, '#f4dada', s='#c81f24', w=4) for q in (-90, -64, 64, 90)) + blu(-44, -330, 40, 17, acceso) + blu(4, -330, 40, 17, acceso)
    b += rett(-126, -56, 252, 26, GRIGIO, 6) + rett(-60, -50, 120, 8, '#8b939b', 3) + ''.join(rett(q, -54, 16, 18, '#c81f24', 3) for q in (-122, 106))
    return gr(b, x, y, s)
