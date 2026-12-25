// Oggetti da stampare in 3D per chi soccorre e per la vita di casa, senza loghi; dove c'è posto è inciso il nome della Confraternita.
// Ogni oggetto è un pezzo solo, chiuso, appoggiato sul piano, che si stampa senza supporti.
// Licenza: CC BY-NC-SA 4.0 — Misericordia di Ariccia ODV.

// incarico, chiaveincarico, carrello, sangue, etichetta, rcp, portachiavi112, cuore, gancio, organizer, tessera, girachiave, linguette, bastone, telefono, cavo
tipo = "etichetta";
// testo dell'etichetta per le borse (una riga, al massimo 14 lettere)
testo = "MEDICAZIONI";
// incarico su una riga, oppure su due (la seconda vuota se non serve)
incarico = "VOLONTARIO";
incarico2 = "";
// formato più grande, per i nomi lunghi
grande = false;
// altezza delle lettere (mm): la calcola genera.py dalla larghezza vera del testo
corpo = 8;

/* [Misure da adattare] */
// diametro del bastone (mm): misuralo con un righello dove va la clip
diametro_bastone = 20;
// spessore del telefono con la cover (mm)
spessore_telefono = 13;
// diametro della penna (mm)
diametro_penna = 8;
// diametro del cavo (mm)
diametro_cavo = 4;

$fn = 36;
F = "Liberation Sans:style=Bold";
R = 1;            // altezza delle scritte in rilievo

module lastra(l, h, s, r) {               // lastra con lo spigolo in alto smussato
    linear_extrude(s - 0.6) offset(r) square([l - 2 * r, h - 2 * r], center = true);
    translate([0, 0, s - 0.61]) linear_extrude(0.61, scale = [(l - 1.2) / l, (h - 1.2) / h]) offset(r) square([l - 2 * r, h - 2 * r], center = true);
}
module scritta(t, c, y = 0, x = 0) translate([x, y]) text(t, size = c, font = F, $fn = 8, halign = "center", valign = "center");
module cornice(l, h, r, w = 1.4, m = 1.6) difference() {
    offset(r - m) square([l - 2 * r, h - 2 * r], center = true);
    offset(r - m - w > 0 ? r - m - w : 0.01) square([l - 2 * r, h - 2 * r], center = true);
}

// Il nome della Confraternita, inciso: sul retro (che sta sul piano di stampa) è scritto a specchio
// A stampino: un ponticello attraversa ogni riga e tiene uniti al pezzo gli occhielli di A, D, O, R, che nel primo strato si staccherebbero
module confraternita(c) for (i = [0:2]) translate([0, c * 1.5 * (1 - i)]) difference() {
    scritta(["CONFRATERNITA", "DI MISERICORDIA", "DI ARICCIA"][i], c);
    translate([-60, c * 0.1]) square([120, 0.9]);
}
module firma(c, p = [0, 0], gira = 0, fondo = 0.6) difference() {
    children();
    translate([p[0], p[1], -0.01]) linear_extrude(fondo + 0.01) mirror([1, 0]) rotate(gira) confraternita(c);
}

// 1. Etichetta per le borse e i cassetti del soccorso: fessura per una cinghia fino a 25 mm
module etichetta() {
    L = 100; H = 42; S = 3;
        difference() { lastra(L, H, S, 5); translate([0, 12.5, -1]) linear_extrude(S + 2) offset(1.5) square([25, 2.5], center = true); }
    translate([0, 0, S - 0.01]) linear_extrude(R) { cornice(L, H, 5); scritta(testo, corpo, -5.5); }
}

// 13. Targhetta con l'incarico: fessura per la clip di un portabadge o per un laccio
module righe_incarico(y) {
    if (incarico2 == "") scritta(incarico, corpo, y);
    else { scritta(incarico, corpo, y + corpo * 0.75); scritta(incarico2, corpo, y - corpo * 0.75); }
}
module targa_incarico() {
    L = 90; H = 48; S = 3;
    difference() { lastra(L, H, S, 5); translate([0, 17, -1]) linear_extrude(S + 2) offset(1.5) square([13, 1], center = true); }
    translate([0, 0, S - 0.01]) linear_extrude(R) { cornice(L, H, 5); righe_incarico(0.5); scritta("MISERICORDIA DI ARICCIA", 4.1, -16.3); }
}

// 17. Linguetta della chiave per il carrello: disco da 24 mm, spesso 2,3, con un collo da 10 mm. Sono le misure di un modello
// stampato e usato da più di 300 persone (Platypus1987, printables.com/model/408121); il disegno è nostro.
// Il collo si allarga e sale fino allo spessore del manico negli ultimi 4,5 mm, dove si concentra lo sforzo.
module moneta(x) {
    D = 24; S = 2.3; LUNGA = 34; COLLO = 10;
    linear_extrude(S) offset(r = -3, $fn = 60) offset(delta = 3) {
        translate([x + LUNGA - D / 2, 0]) circle(d = D, $fn = 90);
        translate([x - 4, -COLLO / 2]) square([4 + LUNGA - D / 2, COLLO]);
    }
    hull() { translate([x - 4, -11, 0]) cube([4, 22, 3.4]); translate([x - 4, -COLLO / 2, 0]) cube([8.5, COLLO, S]); }
}
// 14. Portachiavi con l'incarico
module chiave_incarico(linguetta = false) {
    S = 3.4; L = grande ? 84 : 68; H = grande ? 30 : 26;            // grande: per i nomi lunghi
    difference() {
        union() { lastra(L, H, S, 6); translate([-L / 2 - 4, 0, 0]) cylinder(d = 16, h = S); translate([-L / 2 - 2, -8, 0]) cube([8, 16, S]); if (linguetta) moneta(L / 2); }
        translate([-L / 2 - 5, 0, -1]) cylinder(d = 6, h = S + 2);
    }
    translate([0, 0, S - 0.01]) linear_extrude(R) { cornice(L, H, 6); righe_incarico(0); }
}

// 15. Gruppo sanguigno: la lettera in grande, il fattore Rh a parole
module sangue() {
    L = grande ? 84 : 64; H = 40; S = 3;
    difference() { lastra(L, H, S, 5); translate([-L / 2 + 7.5, H / 2 - 7.5, -1]) cylinder(d = 5, h = S + 2); }
    translate([0, 0, S - 0.01]) linear_extrude(R) {
        difference() { cornice(L, H, 5); translate([-L / 2 + 7.5, H / 2 - 7.5]) circle(d = 8); }
        scritta(incarico, 15, 5, 3);
        scritta(incarico2, 5.6, -11);
    }
}

// 16. Fodero da cintura per le forbici da soccorso. Si stampa capovolto, con la bocca sul piano.
// Rivisto il 25/12/2026: l'interno si stringe fino a 10,6 mm, come il canale di 9,5-10 mm di un fodero da tasca già usato in
// corsia (josh3D, printables.com/model/29932, misurato sul file); dietro c'è una faccia dritta, perché la parete inclinata
// lasciava al dentino 4,8 mm, più di una cintura; la clip è più spessa, perché piega di traverso agli strati.
module ovale(l, s, r = 3) offset(r) square([l - 2 * r, s - 2 * r], center = true);
module forbici() {
    H = 78; T = 2.4; DIETRO = 15 / 2 + T;
    difference() {
        union() {
            hull() { linear_extrude(1) ovale(46 + 2 * T, 15 + 2 * T, 3 + T); translate([0, 0, H - 1]) linear_extrude(1) ovale(34 + 2 * T, 10.6 + 2 * T, 3 + T); }
            translate([-13, 0, 0]) cube([26, DIETRO, H]);
        }
        hull() { translate([0, 0, -1]) linear_extrude(1) ovale(46, 15); translate([0, 0, H + 0.1]) linear_extrude(1) ovale(34, 10.6); }
    }
    // clip per la cintura: nasce dalla bocca, passa dietro e finisce con un dentino. Posto per la cintura 5 mm, passaggio 2,8
    C = DIETRO + 5;
    translate([-13, 0, 0]) rotate([90, 0, 90]) linear_extrude(26) {
        translate([DIETRO - 1, 0]) square([C + 4.4 - DIETRO + 1, 5]);
        translate([C, 0]) square([4.4, 60]);
        polygon([[C + 0.1, 60], [C + 0.1, 49.9], [C - 2.2, 52.2], [C - 2.2, 55.5]]);
        polygon([[C + 0.1, 4.9], [C + 0.1, 6.2], [C - 1.2, 4.9]]);      // raccordo alla radice
    }
}

// 17. Portarotoli da banco: cerotti in rotolo e nastri, uno sopra l'altro
module rotoli() {
    cylinder(d = 84, h = 3.4); translate([0, 0, 3.39]) cylinder(d1 = 84, d2 = 82, h = 0.6);
    translate([0, 0, 3]) cylinder(d1 = 28, d2 = 21, h = 4);
    translate([0, 0, 3]) cylinder(d = 21, h = 86); translate([0, 0, 88.99]) cylinder(d1 = 21, d2 = 15, h = 3);
}

// 18. Impugnatura larga per penna o matita
module penna() difference() {
    union() { cylinder(d1 = 28, d2 = 34, h = 5); translate([0, 0, 5]) cylinder(d = 34, h = 32); translate([0, 0, 37]) cylinder(d1 = 34, d2 = 20, h = 16); }
    translate([0, 0, -1]) cylinder(d = diametro_penna + 0.2, h = 80);
    for (a = [0:60:300]) rotate(a) translate([20.6, 0, -1]) cylinder(d = 11, h = 80);
}

// 2. Tessera promemoria per l'arresto cardiaco, grande come una tessera sanitaria (85,6 × 54 mm)
module rcp() {
    L = 85.6; H = 54; S = 2;
    difference() { lastra(L, H, S, 4); translate([-L / 2 + 7.5, H / 2 - 7.5, -1]) cylinder(d = 5, h = S + 2); }
    translate([0, 0, S - 0.01]) linear_extrude(R) difference() {
        union() {
            cornice(L, H, 4);
            // prima si dice quando: comprimere serve solo a chi non risponde e non respira normalmente
            scritta("NON RISPONDE?", 4.4, 19.6, 3);
            scritta("CHIAMA IL 112", 5.6, 11.9);
            scritta("RESPIRO NON NORMALE?", 4.4, 4.2);
            scritta("COMPRIMI IL TORACE", 4.8, -3.2);
            scritta("100-120 al minuto", 4.6, -10.7);
            scritta("USA IL DAE", 5.6, -18.5);
        }
        translate([-L / 2 + 7.5, H / 2 - 7.5]) circle(d = 8);
    }
}

// 3. Portachiavi «112»
module portachiavi112() {
    S = 3.4;
    difference() {
        union() { lastra(52, 26, S, 6); translate([-30, 0, 0]) cylinder(d = 16, h = S); translate([-28, -8, 0]) cube([8, 16, S]); }
        translate([-31, 0, -1]) cylinder(d = 6, h = S + 2);
    }
    translate([0, 0, S - 0.01]) linear_extrude(R) { cornice(52, 26, 6); scritta("112", 14, 0); }
}

// 4. Portachiavi a cuore con il tracciato del battito
// contorno di un cuore: curva classica x = 16 sen³t, y = 13 cos t - 5 cos 2t - 2 cos 3t - cos 4t
module cuore2d(k) scale(k) offset(0.6) offset(-0.6)
    polygon([for (t = [0:4:356]) [16 * pow(sin(t), 3), 13 * cos(t) - 5 * cos(2 * t) - 2 * cos(3 * t) - cos(4 * t)]]);
module linea(p, w) for (i = [0:len(p) - 2]) hull() { translate(p[i]) circle(d = w); translate(p[i + 1]) circle(d = w); }
module cuore() {
    S = 3.4;
    difference() {
        union() { linear_extrude(S) cuore2d(1.5); translate([0, 15.5, 0]) cylinder(d = 14, h = S); }
        translate([0, 16.5, -1]) cylinder(d = 5.5, h = S + 2);
    }
    translate([0, 0, S - 0.01]) linear_extrude(R)
        linea([[-19, 2], [-9, 2], [-6, 5.5], [-3, -8], [1.5, 8], [5, -3], [7.5, 2], [19, 2]], 2);
}

// Profilo largo «w», disegnato di fianco e appoggiato sul piano: ogni strato poggia su quello sotto
module fianco(w) linear_extrude(w) offset(0.8) offset(delta = -0.8) children();

// 5. Gancio largo per stetoscopio, cuffie o borsa: due viti da 4 mm, oppure nastro biadesivo forte
module gancio() {
    W = 40;
    difference() {
        fianco(W) {
            square([5, 70]);                                       // piastra contro il muro
            difference() { translate([5, 22]) circle(r = 22); translate([5, 24]) circle(r = 16); translate([-40, -5]) square([40, 80]); translate([5, 24]) square([40, 40]); }
            translate([22, 20]) square([5, 14]);                   // punta che risale
            polygon([[4.5, 0.5], [16, 3.2], [4.5, 10]]);
        }
        for (z = [10, W - 10]) translate([5.01, 58, z]) rotate([0, -90, 0]) { cylinder(d = 4.6, h = 8); cylinder(d1 = 9, d2 = 4.6, h = 2.4); }
    }
}

// 6. Organizer da banco: penne, penna luminosa, forbici, termometro
module organizer() {
    difference() {
        translate([0, 0, 0]) linear_extrude(62) offset(6) square([98, 38], center = true);
        for (x = [-39, -13]) translate([x, 8, 3]) cylinder(d = 20, h = 80);
        translate([27, 8, 3]) linear_extrude(80) offset(4) square([36, 12], center = true);
        for (x = [-41, -23, -5, 13, 31]) translate([x, -14.5, 3]) cylinder(d = 13, h = 80);
        translate([47, -14.5, 3]) cylinder(d = 11, h = 80);
        translate([0, -24.4, 31]) rotate([90, 0, 0]) linear_extrude(2) confraternita(7);
        // smusso largo: si infila senza cercare il foro
        for (x = [-39, -13]) translate([x, 8, 60.6]) cylinder(d1 = 20, d2 = 23, h = 1.5);
    }
}

// 7. Custodia rigida per tessera sanitaria o documento formato tessera (85,6 × 54 mm); la tessera scorre dal lato corto
module tessera() {
    L = 92; H = 62; Z = 5.4;
    difference() {
        linear_extrude(Z) offset(4) square([L - 8, H - 8], center = true);
        // sede: 55,2 mm, con le due sponde che si chiudono a 45 gradi e trattengono la tessera
        translate([4, 0, 1.6]) rotate([90, 0, 90]) translate([0, 0, -L / 2])
            linear_extrude(L) polygon([[-27.6, 0], [27.6, 0], [27.6, 0.6], [23.6, 4.6], [-23.6, 4.6], [-27.6, 0.6]]);
        translate([L / 2, 0, -1]) cylinder(d = 24, h = 10);         // incavo per il pollice
    }
    translate([-L / 2 + 3.2, 0, 0]) translate([0, -H / 2 + 6, 0]) cube([1.6, H - 12, Z]);   // fermo in fondo
    for (y = [-18, 18]) translate([45.2, y, 1.6]) rotate([90, 0, 0]) cylinder(r = 0.6, h = 8, center = true);   // dentini: la tessera non esce da sola
}

// 8. Impugnatura larga per una chiave: la testa della chiave sta nella sede, una vite M4 passa nel suo foro
module girachiave() {
    difference() {
        union() {
            linear_extrude(9) hull() { translate([-38, 0]) circle(d = 26); translate([38, 0]) circle(d = 26); }
            translate([0, 13, 0]) linear_extrude(9) offset(4) square([26, 26], center = true);
        }
        translate([0, 19, 5.6]) linear_extrude(9) offset(2) square([25, 26], center = true);   // sede: 29 mm, profonda 3,4
        translate([0, 26, 5.6]) linear_extrude(9) square([12, 20], center = true);
        translate([0, 14, -1]) cylinder(d = 4.5, h = 20);
        translate([0, 14, -0.01]) cylinder(d = 8.4, h = 3.4, $fn = 6);                         // dado M4 (7 mm)
        for (x = [-38, 38]) translate([x, 0, -1]) cylinder(d = 8, h = 20);
    }
}

// 9. Alza-linguetta per lattine e barattoli con l'anello
module linguette() {
    // punta larga 20 mm, 1 mm in cima: come un modello stampato e usato per le lattine (OpenEDS, printables.com/model/1011264).
    // Poi cresce in fretta (1,6 mm dopo 2,5; 2,4 dopo 6), perché qui il manico è più lungo e la leva più forte.
    fianco(20) hull() { translate([0, 5]) circle(d = 10); translate([95, 5]) circle(d = 10); }
    linear_extrude(20) polygon([[-3, 8], [-3, 3], [-26, -1.5], [-26, -0.5], [-23.5, 0.62], [-20, 2.1], [-6, 10], [0, 10]]);
}

// 10. Fermabastone per il tavolo: la tavoletta sta sul piano, la clip tiene il bastone dritto con la punta a terra
module bastone() {
    D = diametro_bastone + 0.6; T = 2.8; H = 24;
    difference() {
        union() {
            cylinder(d = D + 2 * T, h = H);
            linear_extrude(5) hull() { circle(d = D + 2 * T); translate([-(D / 2 + T) - 45, -30]) square([10, 60]); }
        }
        translate([0, 0, -1]) cylinder(d = D, h = H + 2);
        translate([0, -D * 0.44, -1]) cube([D, D * 0.88, H + 2]);   // bocca: 88% del diametro, entra a scatto
    }
}

// 11. Leggio per telefono, per il comodino o la scrivania
module telefono() {
    G = spessore_telefono + 1;
    fianco(48) difference() { union() {
        square([92, 5]);                                            // base
        translate([4, 0]) square([5, 16]);                          // fermo davanti
        translate([9 + G, 0]) rotate(-20) translate([0, 0]) square([5.5, 92]);   // schienale inclinato di 20 gradi
        polygon([[60, 2], [88, 2], [88, 5], [41 + G, 74], [37 + G, 72]]);        // sostegno dietro
    } translate([-5, -10]) square([110, 10]); }                 // sotto la base non deve sporgere nulla
}

// 12. Fermacavo da comodino: il cavo del caricatore resta a portata di mano
module cavo() {
    D = diametro_cavo + 0.4;
    difference() {
        linear_extrude(16) offset(2) offset(delta = -2) difference() {
            translate([-20, 0]) square([40, 13]);
            for (x = [-11, 11]) { translate([x, 7]) circle(d = D); translate([x - D * 0.4, 7]) square([D * 0.8, 10]); }
        }
    }
}

if (tipo == "incarico") firma(6, [0, -2]) targa_incarico();
if (tipo == "chiaveincarico") firma(4.6) chiave_incarico();
if (tipo == "carrello") firma(4.6) chiave_incarico(true);
if (tipo == "sangue") firma(4.6, [0, -2]) sangue();
if (tipo == "forbici") forbici();
if (tipo == "rotoli") firma(5.8) rotoli();
if (tipo == "penna") penna();
if (tipo == "etichetta") firma(5.6, [0, -6]) etichetta();
if (tipo == "rcp") firma(6, [0, -2]) rcp();
if (tipo == "portachiavi112") firma(4) portachiavi112();
if (tipo == "cuore") cuore();
if (tipo == "gancio") gancio();
if (tipo == "organizer") organizer();
if (tipo == "tessera") firma(5.4, [-6, 0], fondo = 0.4) tessera();
if (tipo == "girachiave") firma(4.4, [0, -1.7]) girachiave();
if (tipo == "linguette") linguette();
if (tipo == "bastone") firma(4, [-46, 0], 90) bastone();
if (tipo == "telefono") telefono();
if (tipo == "cavo") cavo();
