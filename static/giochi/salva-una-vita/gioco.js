/*
 * Salva una vita - logica del gioco (JavaScript ECMAScript 2018, senza librerie).
 * I contenuti sanitari NON stanno qui: sono in dati.js.
 * Nessun dato lascia il dispositivo; in localStorage restano solo le preferenze
 * e gli ultimi casi giocati (per non ripeterli).
 */
(function () {
  "use strict";

  var D = window.SALVA_DATI;
  var M = window.SALVA_MOTORE;
  var CHIAVE_RECENTI = "salvaunavita.recenti.v1";
  var CHIAVE_PREF = "salvaunavita.pref.v1";
  var MAX_RECENTI = 12;

  function $(id) { return document.getElementById(id); }

  /* ------------------------- Numeri casuali ------------------------- */
  var params = new URLSearchParams(window.location.search);
  var semeParam = params.get("seme"); // solo per i test
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function seedCasuale() {
    try {
      var b = new Uint32Array(1);
      window.crypto.getRandomValues(b);
      return b[0];
    } catch (e) { return Math.floor(Math.random() * 4294967296); }
  }
  var rng = Math.random;
  var contatorePartite = 0;
  function nuovoRng() {
    if (semeParam !== null && semeParam !== "" && !isNaN(parseInt(semeParam, 10))) {
      rng = mulberry32(parseInt(semeParam, 10) + contatorePartite * 7919);
    } else {
      rng = mulberry32(seedCasuale());
    }
    contatorePartite++;
  }
  function pick(arr) { return arr[Math.floor(rng() * arr.length)]; }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rng() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  /* --------------------------- Memoria locale --------------------------- */
  function leggi(chiave, def) {
    try {
      var v = window.localStorage.getItem(chiave);
      return v ? JSON.parse(v) : def;
    } catch (e) { return def; }
  }
  function scrivi(chiave, val) {
    try { window.localStorage.setItem(chiave, JSON.stringify(val)); } catch (e) { /* storage non disponibile */ }
  }
  var pref = leggi(CHIAVE_PREF, { suono: false, auto: false, modo: "aiuto" });

  /* ----------------------------- Scenari ----------------------------- */
  function imprevistiIdonei(luogo) {
    return D.imprevisti.filter(function (i) {
      if (i.camera && !luogo.camera) { return false; }
      if (i.esterno && !luogo.esterno) { return false; }
      return true;
    });
  }

  function creaScenario() {
    var recenti = leggi(CHIAVE_RECENTI, []);
    var ultimoLuogo = recenti.length ? recenti[recenti.length - 1].split("|")[0] : "";
    var sc = null;
    for (var tentativo = 0; tentativo < 60; tentativo++) {
      sc = M.caso(D, rng);
      var troppoSimile = recenti.indexOf(sc.chiave) !== -1 || sc.luogo.id === ultimoLuogo;
      if (!troppoSimile) { break; }
    }
    recenti.push(sc.chiave);
    while (recenti.length > MAX_RECENTI) { recenti.shift(); }
    scrivi(CHIAVE_RECENTI, recenti);
    return sc;
  }

  /* Quanti scenari diversi puo generare (senza contare l'ordine delle azioni). */
  function contaScenari() {
    var totale = 0;
    D.luoghi.forEach(function (luogo) {
      var idonei = imprevistiIdonei(luogo);
      var forz = idonei.filter(function (e) { return e.forzato; });
      var lib = idonei.filter(function (e) { return !e.dae && !e.forzato; });
      var coppie = 0;
      var s4 = idonei.filter(function (e) { return e.dae; }).length;
      var a, b, sa, sb;
      if (forz.length) {
        for (a = 0; a < lib.length; a++) {
          lib[a].slot.forEach(function (s) { if (s !== forz[0].slot[0]) { coppie++; } });
        }
      } else {
        for (a = 0; a < lib.length; a++) {
          for (b = a + 1; b < lib.length; b++) {
            for (sa = 0; sa < lib[a].slot.length; sa++) {
              for (sb = 0; sb < lib[b].slot.length; sb++) {
                if (lib[a].slot[sa] !== lib[b].slot[sb]) { coppie++; }
              }
            }
          }
        }
      }
      totale += coppie * s4;
    });
    var R = D.libero.regole;
    var altro = D.persone.length * D.aiuti.length * D.dae.dove.length * D.dae.distanze.length * 2 *
      D.passi.respiro.osservazioni.length * (R.arrivo.max - R.arrivo.min + 1);
    return totale * altro;
  }

  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  /* ----------------------------- Illustrazioni ----------------------------- */
  var C = { cielo: "#DCEBFA", suolo: "#C3D3E6", blu: "#003F85", az: "#009FE3", giallo: "#FCEB0C", muro: "#EEF3F9", pelle: "#E3B48D", bianco: "#FFFFFF", verde: "#1E7B4D" };

  // Sfondo dipinto di ogni luogo (stesso nome del campo «scena» in dati.js) e inquadratura sulla parte utile del pavimento.
  var SFONDI = "/giochi/sfondi/";
  // posizione dello sfondo nel riquadro (rapporto fisso 400:190, vedi gioco.css): la tabella VISTA è misurata così
  var INQUADRATURA = { bar: ["35% 85%"], camera: ["60% 85%"], campo: ["50% 80%"] };

  /* Figure in rilievo (2.5D): sfumature con la luce fissa in alto a sinistra, ombre portate,
     occlusione nei punti di contatto, arti a capsula. Ogni SVG ha i suoi gradienti (suffisso k). */
  function n1(v) { return Math.round(v * 10) / 10; }
  function rif(k) { return function (nome) { return "url(#" + nome + "-" + k + ")"; }; }
  function lin(id, x2, y2, stop) {
    var s = '<linearGradient id="' + id + '" x1="0" y1="0" x2="' + x2 + '" y2="' + y2 + '">';
    for (var i = 0; i < stop.length; i += 2) { s += '<stop offset="' + stop[i] + '" stop-color="' + stop[i + 1] + '"/>'; }
    return s + "</linearGradient>";
  }
  function rad(id, stop) {
    var s = '<radialGradient id="' + id + '" cx=".38" cy=".32" r=".78">';
    for (var i = 0; i < stop.length; i += 2) { s += '<stop offset="' + stop[i] + '" stop-color="' + stop[i + 1] + '"/>'; }
    return s + "</radialGradient>";
  }
  function defs(k) {
    var s = "<defs>";
    s += '<filter id="sfuma-' + k + '" x="-30%" y="-200%" width="160%" height="500%"><feGaussianBlur stdDeviation="2.2"/></filter>';
    s += '<filter id="stretta-' + k + '" x="-30%" y="-200%" width="160%" height="500%"><feGaussianBlur stdDeviation=".8"/></filter>';
    s += rad("pelle-" + k, [0, "#F8DABD", ".55", "#E3B48D", 1, "#B27850"]);
    s += rad("pelle2-" + k, [0, "#E2B893", ".55", "#C99872", 1, "#94653F"]);
    s += rad("cap-" + k, [0, "#80593A", 1, "#33241A"]);
    s += rad("capg-" + k, [0, "#E4E3DE", 1, "#8F8E88"]);
    s += rad("capn-" + k, [0, "#55555C", 1, "#141417"]);
    s += lin("blu-" + k, 1, 0, [0, "#3A78C8", ".38", "#0B4E9C", ".68", "#003F85", 1, "#002247"]);
    s += lin("az-" + k, 1, 0, [0, "#7DD3F7", ".38", "#1FAAE7", ".68", "#009FE3", 1, "#006A98"]);
    s += lin("gia-" + k, 1, 0, [0, "#FFF8B0", ".38", "#FDEE38", ".68", "#FCEB0C", 1, "#B9A800"]);
    s += lin("pant-" + k, 1, 0, [0, "#5B789F", ".5", "#334A6B", 1, "#1B293E"]);
    s += lin("pantv-" + k, 0, 1, [0, "#5B789F", ".5", "#334A6B", 1, "#1B293E"]);
    s += lin("cam-" + k, 0, 1, [0, "#9AB0CF", ".5", "#6C85A8", 1, "#455C80"]);
    s += lin("camh-" + k, 1, 0, [0, "#9AB0CF", ".45", "#7690B2", ".8", "#6C85A8", 1, "#4B6286"]);
    s += lin("gri-" + k, 1, 0, [0, "#C9D1DB", ".45", "#9AA6B5", 1, "#5D6877"]);
    s += lin("bia-" + k, 1, 0, [0, "#FFFFFF", ".5", "#E4E9EF", 1, "#AEB8C4"]);
    s += lin("oliva-" + k, 1, 0, [0, "#9DB08A", ".5", "#6F8460", 1, "#44553A"]);
    s += lin("kaki-" + k, 1, 0, [0, "#D9CBAE", ".5", "#B5A584", 1, "#7C6E52"]);
    s += lin("scarpa-" + k, 1, 1, [0, "#55555E", 1, "#17171B"]);
    s += lin("banda-" + k, 0, 1, [0, "#FFF46A", ".3", "#FCEB0C", ".31", "#E9EDF2", ".69", "#AEB8C6", ".7", "#FCEB0C", 1, "#D8C800"]);
    s += lin("verde-" + k, 1, 1, [0, "#3BB478", ".55", "#1E7B4D", 1, "#11502F"]);
    s += lin("verdet-" + k, 1, 0, [0, "#6ED3A0", 1, "#2C9C63"]);
    s += lin("placca-" + k, 1, 1, [0, "#FFFFFF", 1, "#CBD5E1"]);
    return s + "</defs>";
  }

  // Arto a capsula (anche rastremato) da (x1,y1) a (x2,y2), raggi r1 e r2
  function capsula(x1, y1, x2, y2, r1, r2, fill, extra) {
    var dx = x2 - x1, dy = y2 - y1, l = Math.sqrt(dx * dx + dy * dy) || 1;
    var nx = -dy / l, ny = dx / l;
    return '<path d="M' + n1(x1 + nx * r1) + " " + n1(y1 + ny * r1) + " L" + n1(x2 + nx * r2) + " " + n1(y2 + ny * r2) +
      " A" + r2 + " " + r2 + " 0 0 0 " + n1(x2 - nx * r2) + " " + n1(y2 - ny * r2) + " L" + n1(x1 - nx * r1) + " " + n1(y1 - ny * r1) +
      " A" + r1 + " " + r1 + " 0 0 0 " + n1(x1 + nx * r1) + " " + n1(y1 + ny * r1) + 'Z" fill="' + fill + '"' + (extra || "") + "/>";
  }
  var BORDO = ' stroke="#0B1F3A" stroke-opacity=".38" stroke-width=".5"';
  var BORDO_PELLE = ' stroke="#7A4F2F" stroke-opacity=".7" stroke-width=".45"';

  /* ------- Prospettiva: un solo punto di vista per scena, quello dello sfondo dipinto -------
     Mondo in cm: X a destra, Y in alto, Z in profondità; l'occhio è a HC cm da terra (adulto in piedi),
     quindi la testa di chi sta in piedi cade sull'orizzonte. Ogni figura è uno scheletro 3D proiettato:
     scala e appoggio dei piedi vengono dalla profondità, le parti si disegnano dalla più lontana.
     Tabella per sfondo, in coordinate del riquadro 400x190 come lo inquadra il CSS (rapporto fisso):
     o = orizzonte (y), fx = punto di fuga (x), t = pavimento sotto il torace della persona a terra,
     p = piedi dei passanti,
     testa = 1 se la testa della persona a terra va indietro a destra (altrimenti dove c'è più spazio). Misure prese sugli sfondi dipinti il 17/12/2026. */
  var HC = 160, FOC = 340;
  var VISTA = {
    piazza: { o: 95, fx: 200, t: [196, 170], p: [[322, 151], [86, 149]] },
    palestra: { o: 100, fx: 210, t: [200, 168], p: [[322, 152], [92, 154]] },
    ufficio: { o: 97, fx: 230, t: [244, 172], p: [[334, 162], [292, 147]] },
    mercato: { o: 85, fx: 120, t: [168, 172], p: [[98, 156], [244, 163]] },
    casa: { o: 100, fx: 200, t: [118, 176], p: [[44, 162], [322, 172]] },
    camera: { o: 95, fx: 200, t: [200, 172], p: [[332, 156], [100, 162]] },
    campo: { o: 80, fx: 190, t: [190, 165], p: [[306, 148], [78, 151]] },
    bar: { o: 85, fx: 170, t: [128, 160], p: [[214, 150], [150, 137]] },
    fermata: { o: 94, fx: 230, t: [112, 166], p: [[196, 140], [40, 158]], testa: 1 },
    supermercato: { o: 95, fx: 210, t: [204, 170], p: [[288, 151], [126, 152]] },
    parco: { o: 92, fx: 200, t: [226, 172], p: [[346, 172], [140, 160]] }
  };
  function vista(nome) { return VISTA[nome] || VISTA.piazza; }
  function cam(v) {
    return {
      // proiezione: [x, y, scala in unità per cm, profondità]
      pr: function (P) { var z = Math.max(P[2], 40); return [v.fx + FOC * P[0] / z, v.o + FOC * (HC - P[1]) / z, FOC / z, z]; },
      terra: function (x, y) { var z = FOC * HC / Math.max(y - v.o, 4); return [(x - v.fx) * z / FOC, 0, z]; }
    };
  }
  function sv(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
  function sc3(a, k) { return [a[0] * k, a[1] * k, a[2] * k]; }
  function dif(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function unit(a) { var l = Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  // riferimento locale: avanti f (sul pavimento), sinistra l, su h; scala k (altezza della persona)
  function rifLocale(O, avanti, k) {
    var f = unit([avanti[0], 0, avanti[2]]), l = [f[2], 0, -f[0]];
    return function (p) { return [O[0] + (f[0] * p[0] + l[0] * p[1]) * k, p[2] * k, O[2] + (f[2] * p[0] + l[2] * p[1]) * k]; };
  }
  function h32(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

  // Strato di disegno: le parti si ordinano per profondità (prima le lontane)
  function Strato(c) { this.c = c; this.a = []; }
  Strato.prototype.metti = function (z, s) { this.a.push({ z: z, s: s, i: this.a.length }); };
  Strato.prototype.caps = function (A, B, rA, rB, fill, extra, dz) {
    var p = this.c.pr(A), q = this.c.pr(B);
    this.metti((p[3] + q[3]) / 2 + (dz || 0), capsula(n1(p[0]), n1(p[1]), n1(q[0]), n1(q[1]), n1(Math.max(rA * p[2], 0.3)), n1(Math.max(rB * q[2], 0.3)), fill, extra));
  };
  Strato.prototype.palla = function (C, rx, ry, fill, extra, dz) {
    var p = this.c.pr(C);
    this.metti(p[3] + (dz || 0), '<ellipse cx="' + n1(p[0]) + '" cy="' + n1(p[1]) + '" rx="' + n1(rx * p[2]) + '" ry="' + n1(ry * p[2]) + '" fill="' + fill + '"' + (extra || "") + "/>");
  };
  Strato.prototype.poli = function (P, fill, extra, dz) {
    var z = 0, d = "";
    for (var i = 0; i < P.length; i++) { var p = this.c.pr(P[i]); z += p[3]; d += (i ? " L" : "M") + n1(p[0]) + " " + n1(p[1]); }
    this.metti(z / P.length + (dz || 0), '<path d="' + d + 'Z" fill="' + fill + '"' + (extra || "") + "/>");
  };
  // ombra a terra di un cerchio di raggio r (cm), schiacciata dalla prospettiva
  Strato.prototype.ombraTerra = function (C, r, k, forte, dz) {
    var p = this.c.pr([C[0], 0, C[2]]);
    var rx = r * p[2], ry = rx * HC / p[3];
    this.metti(p[3] + 500 + (dz || 0), '<ellipse cx="' + n1(p[0]) + '" cy="' + n1(p[1]) + '" rx="' + n1(rx) + '" ry="' + n1(Math.max(ry, 0.6)) + '" fill="#08172B" opacity="' + (forte ? ".5" : ".3") + '" filter="url(#' + (forte ? "stretta-" : "sfuma-") + k + ')"/>');
  };
  Strato.prototype.svg = function () {
    this.a.sort(function (x, y) { return y.z - x.z || x.i - y.i; });
    return this.a.map(function (x) { return x.s; }).join("");
  };

  // Testa: sfera di pelle, capelli dietro e sopra; occhi e bocca solo se il viso guarda verso di noi
  function testa(S, Hc, viso, u, capelli, lunghi, conViso) {
    var su = [0, 1, 0], camPos = [0, HC, 0];
    var sx = unit([viso[2], 0, -viso[0]]);
    var verso = unit(dif(camPos, Hc));
    if (lunghi) { S.caps(sv(Hc, sv(sc3(viso, -5.5), [0, 3, 0])), sv(Hc, sv(sc3(viso, -6.5), [0, -10, 0])), 9.2, 7, u(capelli), "", 0.3); }
    S.palla(sv(Hc, sv(sc3(viso, -2.6), [0, 1.4, 0])), 10.6, 11.8, u(capelli));
    S.palla(sv(Hc, sc3(viso, 1.2)), 9.4, 11, u("pelle"), BORDO_PELLE);
    S.palla(sv(Hc, sv(sc3(viso, -1.8), [0, 7.4, 0])), 9, 5.6, u(capelli), "", -0.6);
    if (!conViso) { return; }
    var lati = [-3.6, 3.6];
    for (var i = 0; i < 2; i++) {
      var E = sv(Hc, sv(sc3(viso, 9.4), sv(sc3(sx, lati[i]), [0, 0.6, 0])));
      if (dot(dif(E, Hc), verso) > 2) { S.palla(E, 1, 1.1, "#2A1E16", "", -1); }
    }
    var M = sv(Hc, sv(sc3(viso, 9.6), [0, -4.6, 0]));
    if (dot(dif(M, Hc), verso) > 6) { S.caps(sv(M, sc3(sx, -1.7)), sv(M, sc3(sx, 1.7)), 0.45, 0.45, "#8A5536", "", -1); }
  }
  // Mano chiusa (guanto con il pollice distinto: a questa scala le dita non si possono disegnare)
  function manoChiusa(S, Hd, pollice, u) {
    S.palla(Hd, 4.4, 4.8, u("pelle"), BORDO_PELLE, -0.2);
    S.caps(sv(Hd, sc3(pollice, 2.5)), sv(Hd, sc3(pollice, 5)), 1.6, 1.3, u("pelle"), BORDO_PELLE, -0.4);
  }

  // Pose in piedi (cm, riferimento locale [avanti, sinistra, su] per una persona di 170 cm).
  // Peso su una gamba: l'anca di quella gamba sale, le spalle si inclinano al contrario.
  var POSE = {
    telefono: { anca: [0, 2.5, 94], aL: [0, 11, 96], aR: [0, -6.5, 92], gL: [1, 10, 50], cL: [0, 9, 8], pL: [13, 10, 3], gR: [9, -10, 49], cR: [7, -13, 9], pR: [19, -16, 4],
      sL: [0, 17.5, 143], sR: [0, -19, 146], oL: [-6, 26, 118], mL: [3, 15, 99], tL: [1, 0, 0], oR: [7, -27, 132], mR: [4, -11, 158], tR: [0, 0, 1], collo: [0.5, -1, 149], testa: [2, -2, 161], tel: 1 },
    conserte: { anca: [0, -2.5, 94], aL: [0, 6.5, 92], aR: [0, -11, 96], gL: [9, 10, 49], cL: [7, 13, 9], pL: [19, 16, 4], gR: [1, -10, 50], cR: [0, -9, 8], pR: [13, -10, 3],
      sL: [0, 19, 146], sR: [0, -17.5, 143], oL: [10, 21, 117], mL: [15, -7, 124], tL: [0, 0, 1], oR: [10, -21, 118], mR: [15, 8, 126], tR: [0, 0, 1], collo: [0.5, 0, 149], testa: [2, 1, 161] },
    bocca: { anca: [0, 2.5, 94], aL: [0, 11, 96], aR: [0, -6.5, 92], gL: [1, 10, 50], cL: [0, 9, 8], pL: [13, 10, 3], gR: [8, -10, 49], cR: [6, -12, 9], pR: [18, -14, 4],
      sL: [0, 17.5, 143], sR: [0, -19, 146], oL: [2, 23, 116], mL: [8, 20, 90], tL: [1, 0, 0], oR: [14, -17, 124], mR: [12, -3, 151], tR: [0, 1, 0], collo: [1, 0, 149], testa: [2.5, 0, 160] },
    fianchi: { anca: [0, -2.5, 94], aL: [0, 6.5, 92], aR: [0, -11, 96], gL: [9, 11, 49], cL: [8, 15, 9], pL: [19, 19, 4], gR: [1, -10, 50], cR: [0, -9, 8], pR: [13, -10, 3],
      sL: [0, 19, 146], sR: [0, -17.5, 143], oL: [-5, 31, 120], mL: [1, 16, 98], tL: [1, 0, 0], oR: [-5, -31, 119], mR: [1, -16, 97], tR: [1, 0, 0], collo: [0.5, 0, 149], testa: [2, 0, 161] },
    // in ginocchio accanto al DAE appena posato, le mani sul coperchio
    ginocchio: { anca: [0, 0, 50], aL: [0, 9, 52], aR: [0, -9, 50], gL: [30, 11, 50], cL: [32, 11, 8], pL: [45, 11, 3], gR: [-2, -10, 5], cR: [-38, -10, 7], pR: [-49, -10, 2],
      sL: [12, 18, 98], sR: [12, -18, 97], oL: [26, 21, 64], mL: [44, 8, 29], tL: [0, 1, 0], oR: [26, -21, 63], mR: [44, -7, 29], tR: [0, 1, 0], collo: [16, 0, 104], testa: [22, 0, 116] }
  };

  // Posa allo specchio: destra e sinistra si scambiano
  function specchio(P) {
    var Q = {};
    for (var n in P) {
      if (!Object.prototype.hasOwnProperty.call(P, n)) { continue; }
      var m = n.length === 2 && (n.charAt(1) === "L" || n.charAt(1) === "R") ? n.charAt(0) + (n.charAt(1) === "L" ? "R" : "L") : n;
      Q[m] = Array.isArray(P[n]) ? [P[n][0], -P[n][1], P[n][2]] : P[n];
    }
    return Q;
  }

  // Persona in piedi (o in ginocchio) in prospettiva: posa, ruolo, colori
  function personaVista(c, k, O, avanti, posa, alt, abito, pant, capelli, lunghi, guarda) {
    var u = rif(k), S = new Strato(c), P = POSE[posa], W = rifLocale(O, avanti, alt / 170);
    // chi telefona tiene il telefono all'orecchio lontano da noi: il viso resta visibile
    var fl = unit([avanti[0], 0, avanti[2]]), lato = [fl[2], 0, -fl[0]];
    if (P.tel && dot(lato, [-O[0], 0, -O[2]]) < 0) { P = specchio(P); }
    var J = {};
    for (var n in P) { if (Object.prototype.hasOwnProperty.call(P, n) && n !== "tel") { J[n] = W(P[n]); } }
    var fw = unit([avanti[0], 0, avanti[2]]), sx = [fw[2], 0, -fw[0]];
    var dirW = function (v) { return unit(sv(sv(sc3(fw, v[0]), sc3(sx, v[1])), [0, v[2], 0])); };
    // ombre: morbida sotto il corpo, strette sotto i piedi
    S.ombraTerra(O, 24, k, false);
    S.ombraTerra(J.cL, 7, k, true); S.ombraTerra(J.cR, 7, k, true);
    if (posa === "ginocchio") { S.ombraTerra(J.gR, 6, k, true); }
    // gambe e scarpe
    S.caps(J.aL, J.gL, 9, 6.8, u(pant)); S.caps(J.gL, J.cL, 6.8, 5, u(pant));
    S.caps(J.aR, J.gR, 9, 6.8, u(pant)); S.caps(J.gR, J.cR, 6.8, 5, u(pant));
    S.caps(J.cL, J.pL, 4.6, 4.2, u("scarpa")); S.caps(J.cR, J.pR, 4.6, 4.2, u("scarpa"));
    // bacino: unisce le gambe al busto
    S.caps(J.aL, J.aR, 10, 10, u(pant), "", 0.5);
    // busto: contorno delle spalle e dei fianchi, arrotondato
    var p = [J.sL, J.sR, J.aR, J.aL].map(function (q) { return c.pr(q); });
    var zb = (p[0][3] + p[1][3] + p[2][3] + p[3][3]) / 4, sb = (p[0][2] + p[2][2]) / 2;
    var d = "M" + p.map(function (q) { return n1(q[0]) + " " + n1(q[1]); }).join(" L") + "Z";
    S.metti(zb + 0.05, '<path d="' + d + '" fill="#0B1F3A" fill-opacity=".4" stroke="#0B1F3A" stroke-opacity=".4" stroke-linejoin="round" stroke-width="' + n1(15 * sb + 0.8) + '"/>');
    S.metti(zb, '<path d="' + d + '" fill="' + u(abito) + '" stroke="' + u(abito) + '" stroke-linejoin="round" stroke-width="' + n1(15 * sb) + '"/>');
    // volume del busto: si legge anche quando la persona è di profilo
    var vita = sc3(sv(J.aL, J.aR), 0.5), petto = sc3(sv(J.sL, J.sR), 0.5);
    S.caps(sv(vita, [0, 6 * alt / 170, 0]), dif(petto, [0, 9 * alt / 170, 0]), 14, 15, u(abito), BORDO, 0.02);
    S.caps(J.collo, sv(J.collo, [0, 7 * alt / 170, 0]), 5, 5, u("pelle"), "", 0.1);
    // braccia con il gomito piegato e mani che fanno qualcosa
    S.caps(J.sL, J.oL, 6, 5, u(abito)); S.caps(J.oL, J.mL, 5, 4, u(abito));
    S.caps(J.sR, J.oR, 6, 5, u(abito)); S.caps(J.oR, J.mR, 5, 4, u(abito));
    manoChiusa(S, J.mL, dirW(P.tL), u); manoChiusa(S, J.mR, dirW(P.tR), u);
    if (P.tel) {
      var mt = J.mR[1] > J.mL[1] ? J.mR : J.mL, sg = mt === J.mR ? 1 : -1;
      S.caps(sv(mt, dirW([1, sg, 3])), sv(mt, dirW([0, sg, -5])), 1.6, 1.6, "#1F2430", "", -0.6);
    }
    // testa girata verso la scena
    var viso = unit(dif(guarda, J.testa)); viso = unit([viso[0], viso[1] * 0.6, viso[2]]);
    testa(S, J.testa, viso, u, capelli, lunghi, true);
    return S;
  }

  // Persona a terra supina in scorcio sul pavimento, senza volto riconoscibile; soccorritore in ginocchio
  // al suo fianco, busto inclinato in avanti, spalle sopra le mani, braccia tese verticali, mani una sopra
  // l'altra sulla metà inferiore dello sterno. La compressione ruota il busto sulle anche (#braccia).
  function gruppoRcp(c, k, v, conId, tratti) {
    var u = rif(k);
    var id = function (nome) { return conId ? ' id="' + nome + '"' : ""; };
    var T = c.terra(v.t[0], v.t[1]);
    // asse della persona verso la testa: indietro e a sinistra se c'è spazio, altrimenti indietro e a destra
    var verso = v.testa || (v.t[0] < 110 ? 1 : -1);
    var ang = (verso < 0 ? 128 : 52) * Math.PI / 180;
    var A = [Math.cos(ang), 0, Math.sin(ang)], Ls = [-A[2], 0, A[0]];
    // il soccorritore sta sul fianco lontano da noi
    if (Ls[2] > 0) { Ls = sc3(Ls, -1); }
    var Q = function (a, l, h) { return [T[0] + A[0] * a + Ls[0] * l, h, T[2] + A[2] * a + Ls[2] * l]; };
    var S0 = new Strato(c), S1 = new Strato(c), S2 = new Strato(c);
    // ombra della persona a terra
    var imp = [Q(52, 0, 0), Q(18, 24, 0), Q(-35, 21, 0), Q(-128, 14, 0), Q(-128, -14, 0), Q(-35, -21, 0), Q(18, -24, 0)];
    S1.poli(imp, "#08172B", ' opacity=".42" filter="url(#sfuma-' + k + ')"', 900);
    // gambe (quella lontana prima), scarpe con la punta in su
    var gl = [-1, 1];
    for (var g = 0; g < 2; g++) {
      var lv = gl[g] * 9;
      S1.caps(Q(-36, lv, 10), Q(-80, lv * 1.1, 8), 8, 6.4, u("pantv"), BORDO);
      S1.caps(Q(-80, lv * 1.1, 8), Q(-117, lv * 1.15, 6), 6.4, 4.8, u("pantv"), BORDO);
      S1.caps(Q(-120, lv * 1.15, 5), Q(-122, lv * 1.2, 19), 5, 4.4, u("scarpa"));
    }
    // braccia lungo i fianchi
    for (g = 0; g < 2; g++) {
      var lb = gl[g] * 24;
      S1.caps(Q(16, lb, 9), Q(-10, lb * 1.06, 6), 5.4, 4.6, u("cam"), BORDO);
      S1.caps(Q(-10, lb * 1.06, 6), Q(-31, lb * 1.04, 5), 4.6, 3.8, u("cam"), BORDO);
      S1.palla(Q(-36, lb, 5), 4.4, 3.8, u("pelle"), BORDO_PELLE, -0.2);
      S1.caps(Q(-32, lb * 0.84, 8.5), Q(-35.5, lb * 0.74, 10), 1.6, 1.4, u("pelle"), BORDO_PELLE, -0.4);
    }
    // busto: fianco verso di noi più scuro, sopra il petto in rilievo
    var lato = [Q(19, 20, 18), Q(4, 19, 22), Q(-20, 17, 19), Q(-37, 18, 15), Q(-37, 19, 1), Q(-20, 18, 1), Q(4, 20, 1), Q(19, 21, 1)];
    S1.poli(lato, "#4F6688", BORDO, -3);
    var top = [Q(21, 19, 17), Q(5, 19, 22), Q(-20, 16.5, 19.5), Q(-37, 18, 16), Q(-37, -18, 16), Q(-20, -16.5, 19.5), Q(5, -19, 22), Q(21, -19, 17)];
    S1.poli(top, u("cam"), BORDO, -4);
    S1.poli([Q(-33, 18, 16.5), Q(-37, 18, 16), Q(-37, -18, 16), Q(-33, -18, 16.6)], "#2A3A55", "", -4.5);
    // collo e testa: capelli dietro, viso verso l'alto senza lineamenti
    S1.caps(Q(22, 0, 11), Q(31, 0, 9), 5.6, 5.4, u("pelle"), "", -1);
    if (tratti.lunghi) { S1.palla(Q(47, 0, 2), 14, 13, u(tratti.cap), "", -1.1); }
    S1.palla(Q(44, 0, 8.5), 10.6, 10.6, u(tratti.cap), "", -1.2);
    S1.palla(Q(40, 0, 11), 9.6, 9.6, u("pelle"), BORDO_PELLE, -1.4);
    S1.palla(Q(37, 0, 20.5), 2, 1.8, u("pelle"), "", -1.6);
    // soccorritore
    var kU = [10, -10], H = Q(0, 0, 25.5);
    var anca = Q(0, -39, 52), spalle = Q(0, -3, 84);
    // ginocchia vicine al corpo, gambe dietro; cosce quasi verticali
    for (g = 0; g < 2; g++) {
      var gi = Q(kU[g], -31, 5), ca = Q(kU[g] * 1.2, -73, 7), pu = Q(kU[g] * 1.2, -84, 2), an = Q(kU[g] * 1.2, -39, 52);
      S0.ombraTerra(gi, 8, k, true);
      S0.caps(gi, ca, 6.2, 4.8, u("pant"), BORDO);
      S0.caps(ca, pu, 4.6, 4.2, u("scarpa"));
      S0.caps(an, gi, 8.6, 6.6, u("pant"), BORDO);
    }
    S0.ombraTerra(Q(0, -55, 0), 26, k, false);
    // busto inclinato: dalle anche alle spalle (sopra le mani)
    var sp = [Q(19, -3, 84), Q(-19, -3, 84)], an2 = [Q(-12, -39, 53), Q(12, -39, 53)];
    var pp = [sp[0], sp[1], an2[0], an2[1]].map(function (q) { return c.pr(q); });
    var zb = (pp[0][3] + pp[1][3] + pp[2][3] + pp[3][3]) / 4, sb = (pp[0][2] + pp[2][2]) / 2;
    var d = "M" + pp.map(function (q) { return n1(q[0]) + " " + n1(q[1]); }).join(" L") + "Z";
    S2.metti(zb + 0.05, '<path d="' + d + '" fill="#0B1F3A" fill-opacity=".4" stroke="#0B1F3A" stroke-opacity=".4" stroke-linejoin="round" stroke-width="' + n1(17 * sb + 0.8) + '"/>');
    S2.metti(zb, '<path d="' + d + '" fill="' + u("blu") + '" stroke="' + u("blu") + '" stroke-linejoin="round" stroke-width="' + n1(17 * sb) + '"/>');
    // carré giallo sulle spalle e banda rifrangente: divisa gialla e blu, senza loghi
    var mix = function (a, b, t) { return sv(a, sc3(dif(b, a), t)); };
    S2.poli([sp[0], sp[1], mix(sp[1], an2[0], 0.3), mix(sp[0], an2[1], 0.3)], u("gia"), ' stroke="' + u("gia") + '" stroke-linejoin="round" stroke-width="' + n1(12 * sb) + '"', -0.3);
    S2.poli([mix(sp[0], an2[1], 0.55), mix(sp[1], an2[0], 0.55), mix(sp[1], an2[0], 0.68), mix(sp[0], an2[1], 0.68)], u("banda"), ' stroke="' + u("banda") + '" stroke-linejoin="round" stroke-width="' + n1(14 * sb) + '"', -0.3);
    // testa chinata a guardare le mani
    var collo = Q(0, -1, 91), tc = Q(0, 4, 100);
    S2.caps(spalle, collo, 5.4, 5.2, u("pelle"), "", -0.5);
    testa(S2, tc, unit(dif(H, tc)), u, "cap", false, true);
    // braccia tese verticali dalle spalle alle mani, banda gialla sulla manica
    for (g = 0; g < 2; g++) {
      S2.caps(sp[g], H, 5.4, 4, u("blu"), BORDO, -6);
      S2.caps(mix(sp[g], H, 0.18), mix(sp[g], H, 0.26), 5.5, 5.4, u("banda"), "", -6.2);
    }
    // mani una sopra l'altra sul torace (guanti chiusi con i due pollici), occlusione sul petto
    var pe = c.pr(Q(0, 0, 22));
    S2.metti(-1e3, '<ellipse cx="' + n1(pe[0]) + '" cy="' + n1(pe[1] + 0.5) + '" rx="' + n1(7 * pe[2]) + '" ry="' + n1(2.6 * pe[2]) + '" fill="#08172B" opacity=".5" filter="url(#stretta-' + k + ')"/>');
    S2.palla(Q(0, 0, 24.5), 5.6, 4.2, u("pelle2"), BORDO_PELLE, -2e3);
    S2.palla(Q(0, -1.5, 28), 5.4, 4.2, u("pelle"), BORDO_PELLE, -2e3 - 1);
    // pollici distesi lungo i fianchi della mano sopra
    S2.caps(Q(4.6, -0.5, 28.6), Q(5.8, -3, 27.6), 1.4, 1.2, u("pelle"), BORDO_PELLE, -2e3 - 2);
    S2.caps(Q(-4.6, -0.5, 28.6), Q(-5.8, -3, 27.6), 1.4, 1.2, u("pelle"), BORDO_PELLE, -2e3 - 2);
    var ph = c.pr(anca), ps = c.pr(spalle), pm = c.pr(H);
    return {
      z: T[2],
      svg: "<g" + id("soccorritore") + ">" + S0.svg() + "</g><g" + id("vittima") + ">" + S1.svg() + "</g>" +
        '<g' + id("braccia") + ' data-px="' + n1(ph[0]) + '" data-py="' + n1(ph[1]) + '" data-giro="' + (Math.abs(ps[0] - ph[0]) < 3 ? 0 : (ps[0] < ph[0] ? -3 : 3)) + '">' + S2.svg() + "</g>",
      mani: [pm[0], pm[1] - 1.5 * pm[2]], scala: pm[2], T: T, Q: Q
    };
  }

  // Mano vista dall'alto, dorso in su, dita verso l'alto: quattro dita e pollice (regola delle cinque dita, qualita.md punto 10).
  // dita = [[x, lunghezza]...], pollice = [x1, y1, x2, y2]; colore = nome del gradiente
  function manoAlto(u, colore, palmoX, dita, largh, pollice) {
    var st = ' stroke="#7A4F2F" stroke-width=".7"';
    var g = capsula(pollice[0], pollice[1], pollice[2], pollice[3], 2.5, 2.1, u(colore), st);
    g += '<ellipse cx="' + n1(pollice[2] + (pollice[2] - pollice[0]) * 0.08) + '" cy="' + n1(pollice[3] + 0.6) + '" rx="1.1" ry="1.3" fill="#F7E4D3" opacity=".75"/>';
    g += '<path d="M' + (palmoX - 10) + " -6 Q" + (palmoX - 10.5) + " 9 " + palmoX + " 9.5 Q" + (palmoX + 10.5) + " 9 " + (palmoX + 10) + " -6 Q" + palmoX + ' -10 ' + (palmoX - 10) + ' -6Z" fill="' + u(colore) + '"' + st + "/>";
    for (var i = 0; i < dita.length; i++) {
      var dx = dita[i][0], l = dita[i][1];
      g += capsula(dx, -6, dx, -6 - l, largh / 2, largh / 2 - 0.25, u(colore), st);
      g += '<path d="M' + n1(dx - largh * 0.3) + " " + n1(-6 - l * 0.45) + " Q" + dx + " " + n1(-6 - l * 0.4) + " " + n1(dx + largh * 0.3) + " " + n1(-6 - l * 0.45) + '" fill="none" stroke="#8A5A38" stroke-width=".45"/>';
      g += '<ellipse cx="' + dx + '" cy="' + n1(-6 - l + 1.7) + '" rx="' + n1(largh * 0.28) + '" ry="1.4" fill="#F7E4D3" opacity=".8"/>';
    }
    return g;
  }

  // DAE: valigetta verde come scatola in prospettiva (32 x 24 x 14 cm), con il simbolo internazionale (cuore e
  // fulmine) sul fronte. Prima della scarica gli elettrodi sono ancora a terra, nella confezione, con il cavo; dopo,
  // niente placche né cavi a terra. Non si disegna dove si attaccano (revisioni del medico del 16 e 17/12/2026, FONTI.md).
  function daeVista(c, k, D, avanti, applicato) {
    var u = rif(k), S = new Strato(c);
    var f = unit([avanti[0], 0, avanti[2]]), l = [f[2], 0, -f[0]];
    var P = function (a, b, h) { return [D[0] + f[0] * a + l[0] * b, h, D[2] + f[2] * a + l[2] * b]; };
    var W = 16, Pr = 7, H = 24;
    S.ombraTerra(D, 22, k, false); S.ombraTerra(D, 15, k, true);
    // facce: fronte (verso f), fianchi, retro e coperchio; si vedono solo quelle girate verso l'occhio
    var occhio = [0, HC, 0];
    var facce = [
      { n: f, q: [P(Pr, W, 0), P(Pr, -W, 0), P(Pr, -W, H), P(Pr, W, H)], col: u("verde"), fronte: true },
      { n: sc3(f, -1), q: [P(-Pr, -W, 0), P(-Pr, W, 0), P(-Pr, W, H), P(-Pr, -W, H)], col: "#14583A" },
      { n: l, q: [P(-Pr, W, 0), P(Pr, W, 0), P(Pr, W, H), P(-Pr, W, H)], col: "#0F4A2C" },
      { n: sc3(l, -1), q: [P(Pr, -W, 0), P(-Pr, -W, 0), P(-Pr, -W, H), P(Pr, -W, H)], col: "#0F4A2C" },
      { n: [0, 1, 0], q: [P(Pr, W, H), P(Pr, -W, H), P(-Pr, -W, H), P(-Pr, W, H)], col: u("verdet") }
    ];
    for (var i = 0; i < facce.length; i++) {
      var F = facce[i], cen = sc3(sv(F.q[0], F.q[2]), 0.5);
      if (dot(F.n, dif(occhio, cen)) <= 0) { continue; }
      S.poli(F.q, F.col, ' stroke="#0B3A22" stroke-width=".5" stroke-linejoin="round"', -i * 0.01);
      if (F.fronte) {
        // simbolo sul fronte: trasformazione affine dal quadrato 0..10 alla faccia proiettata
        var o = c.pr(F.q[0]), ax = c.pr(F.q[1]), ay = c.pr(F.q[3]);
        var m = [(ax[0] - o[0]) / 10, (ax[1] - o[1]) / 10, (ay[0] - o[0]) / 10, (ay[1] - o[1]) / 10, o[0], o[1]].map(n1);
        S.metti(cen[2] - 50, '<g transform="matrix(' + m.join(" ") + ')"><path d="M5 1.8 C1.6 4 2.2 7.6 3.8 7.4 C4.5 7.3 4.9 6.8 5 6.4 C5.1 6.8 5.5 7.3 6.2 7.4 C7.8 7.6 8.4 4 5 1.8Z" fill="#FFFFFF"/><path d="M5.5 6.9 L4.2 4.6 L5.2 4.6 L4.5 2.7 L6 5.2 L5 5.2Z" fill="#1E7B4D"/></g>');
      }
    }
    // maniglia sul coperchio
    S.caps(P(0, -6, H + 3), P(0, 6, H + 3), 1.3, 1.3, "#0B3A22", "", -60);
    if (!applicato) {
      // due elettrodi nella confezione, a terra di fianco alla valigetta, con il cavo
      for (var j = 0; j < 2; j++) {
        var b0 = -W - 8 - j * 15;
        var q = [P(Pr + 10, b0, 0.3), P(Pr + 10, b0 - 12, 0.3), P(Pr - 6, b0 - 12, 0.3), P(Pr - 6, b0, 0.3)];
        S.ombraTerra(P(Pr + 2, b0 - 6, 0), 8, k, true, -1);
        S.poli(q, u("placca"), ' stroke="#7C8CA3" stroke-width=".5"', -2);
        var a1 = c.pr(P(Pr, -W, 4)), a2 = c.pr(P(Pr + 6, b0 - 2, 0.5));
        S.metti(-3, '<path d="M' + n1(a1[0]) + " " + n1(a1[1]) + " Q" + n1((a1[0] + a2[0]) / 2) + " " + n1(Math.max(a1[1], a2[1]) + 2) + " " + n1(a2[0]) + " " + n1(a2[1]) + '" fill="none" stroke="#2B3038" stroke-width=".8" stroke-linecap="round"/>');
      }
    }
    return S;
  }

  // Passanti: aspetto e posa scelti dal codice del caso (non dal generatore casuale, che resta quello del gioco),
  // così ogni partita ha persone diverse. Uno chiama il 112, l'altro guarda; quando arriva il DAE, chi lo porta è in
  // ginocchio accanto.
  // Aspetto coerente con le parole del caso (dati.js): persone a terra (p) e chi aiuta per primo (a)
  var TRATTI = {
    p1: { cap: "capg" }, p2: { cap: "capg", lunghi: true }, p3: { cap: "cap" }, p4: { cap: "capn", lunghi: true },
    p5: { cap: "capn" }, p6: { cap: "cap", lunghi: true }, p7: { cap: "capn" }, p8: { cap: "cap", lunghi: true },
    a1: { cap: "capn", alt: 172 }, a2: { lunghi: true, alt: 164 }, a3: {}, a4: { alt: 176 }, a5: { cap: "capg", alt: 172 },
    a6: { cap: "cap", lunghi: true, alt: 163 }, a7: {}
  };
  var GUARDA = ["conserte", "bocca", "fianchi"];
  var ABITI = ["az", "gri", "bia", "oliva", "camh"];
  var PANT = ["pant", "kaki", "gri"];
  var CAPELLI = ["cap", "capn", "capg"];
  function passanti(c, k, v, sc, n, stato, rcp) {
    var h = h32((sc && sc.chiave) || "copertina"), out = [];
    var conDae = stato === "dae" || stato === "dae-applicato";
    var guardaA = sv(rcp.T, [0, 30, 0]);
    var telPrima = (h & 1) === 0, primo = "";
    for (var i = 0; i < Math.min(n, 2); i++) {
      var hi = h >>> (3 + i * 7);
      var abito = ABITI[(hi + i * 2) % ABITI.length], pant = PANT[(hi >>> 3) % PANT.length];
      var cap = CAPELLI[(hi >>> 2) % 3], lunghi = ((hi >>> 4) & 1) === 1;
      var alt = 164 + ((hi >>> 5) % 15);
      // chi aiuta per primo è la persona descritta nel testo del caso (ragazza, signora, signore...)
      var tr = i === 0 && sc && sc.aiuto ? TRATTI[sc.aiuto.id] : null;
      if (tr) { cap = tr.cap || cap; lunghi = tr.lunghi; alt = tr.alt || alt; }
      if (cap === "capg" && alt > 172) { alt -= 6; }
      if (abito === primo) { abito = ABITI[(ABITI.indexOf(abito) + 2) % ABITI.length]; }
      if (pant === abito) { pant = "pant"; }
      primo = abito;
      var posa = (i === 0) === telPrima ? "telefono" : GUARDA[(hi >>> 1) % 3];
      if (n === 1) { posa = (h & 2) ? "telefono" : GUARDA[(h >>> 9) % 3]; }
      if (conDae && i === 0) {
        // chi ha portato il DAE è in ginocchio oltre la testa della persona a terra, dal lato verso di noi,
        // con le mani sulla valigetta appena posata: non copre il torace né le mani del soccorritore
        var Ok = rcp.Q(84, 10, 0), mira = rcp.Q(46, 36, 0), dir = unit(dif(mira, Ok));
        var Dd = sv(Ok, sc3(dir, 44 * alt / 170));
        out.push({ z: Ok[2], s: personaVista(c, k, Ok, dir, "ginocchio", alt, abito, pant, cap, lunghi, guardaA).svg() });
        out.push({ z: Dd[2] - 1, s: daeVista(c, k, Dd, sc3(dir, -1), stato === "dae-applicato").svg() });
        continue;
      }
      if (conDae && n === 2 && i === 1) { posa = "telefono"; }
      var O = c.terra(v.p[i][0], v.p[i][1]);
      // corpo di tre quarti, fra la scena e noi; la testa guarda la persona a terra
      var f = unit(sv(unit(dif(rcp.T, O)), sc3(unit([-O[0], 0, -O[2]]), 0.9)));
      out.push({ z: O[2], s: personaVista(c, k, O, f, posa, alt, abito, pant, cap, lunghi, guardaA).svg() });
    }
    return out;
  }

  // Tutte le figure di una scena, dalla più lontana alla più vicina
  function figureScena(k, nomeVista, sc, n, stato, conId) {
    var v = vista(nomeVista), c = cam(v);
    var rcp = gruppoRcp(c, k, v, conId, TRATTI[(sc && sc.persona && sc.persona.id) || "p3"] || TRATTI.p3);
    var pezzi = passanti(c, k, v, sc, n, stato, rcp);
    pezzi.push({ z: rcp.z, s: rcp.svg });
    pezzi.sort(function (a, b) { return b.z - a.z; });
    return { svg: pezzi.map(function (p) { return p.s; }).join(""), rcp: rcp };
  }

  function scenaSvg(sc, n, stato) {
    var luogo = sc.luogo;
    var isEst = luogo.esterno;
    var u = rif("s");
    var s = '<svg viewBox="0 0 400 190" preserveAspectRatio="xMidYMax meet" role="img" aria-label="' + descrizioneScena(sc, n, stato) + '" xmlns="http://www.w3.org/2000/svg" focusable="false">';
    s += defs("s");
    s += '<clipPath id="cerchio-s"><circle cx="352" cy="40" r="32.5"/></clipPath>';
    // il luogo è lo sfondo dipinto del riquadro (CSS): qui le figure nella sua prospettiva, con le loro ombre
    var fig = figureScena("s", luogo.scena, sc, n, stato, true);
    s += fig.svg;
    // tratteggio dalle mani sul torace al riquadro ingrandito: bordo bianco sotto, per leggerlo sopra lo sfondo
    var m = fig.rcp.mani, r = n1(Math.max(6.5, 22 * fig.rcp.scala)), mx = n1(m[0]), my = n1(m[1]);
    var dx = 328 - m[0], dy = 64 - m[1], dl = Math.sqrt(dx * dx + dy * dy) || 1;
    var lx = n1(m[0] + dx / dl * r), ly = n1(m[1] + dy / dl * r);
    s += '<g fill="none" stroke-dasharray="3 2"><circle cx="' + mx + '" cy="' + my + '" r="' + r + '" stroke="#FFFFFF" stroke-width="3.5" stroke-dasharray="none" opacity=".85"/><circle cx="' + mx + '" cy="' + my + '" r="' + r + '" stroke="#003F85" stroke-width="1.5"/>';
    s += '<line x1="' + lx + '" y1="' + ly + '" x2="328" y2="64" stroke="#FFFFFF" stroke-width="2.6" stroke-dasharray="none" opacity=".7"/><line x1="' + lx + '" y1="' + ly + '" x2="328" y2="64" stroke="#003F85" stroke-width="1.2"/></g>';
    if (isEst && stato === "pioggia") {
      for (var q = 0; q < 26; q++) { s += '<line x1="' + (q * 16 + 5) + '" y1="' + ((q * 37) % 120) + '" x2="' + (q * 16) + '" y2="' + (((q * 37) % 120) + 12) + '" stroke="#DCEBFA" stroke-width="1.5" opacity=".9"/>'; }
    }
    // dettaglio dall'alto: palmo della mano sotto sul centro del torace, l'altra sopra, dita intrecciate (IRC cap. 4 p. 8)
    s += '<g id="dettaglio-mani"><circle cx="352" cy="42.5" r="34" fill="#0B1F3A" opacity=".35" filter="url(#sfuma-s)"/><circle cx="352" cy="40" r="34" fill="#FFFFFF"/>';
    s += '<g clip-path="url(#cerchio-s)"><rect x="318" y="6" width="68" height="68" fill="' + u("camh") + '"/><path d="M352 6 V74" stroke="#9FB4CC" stroke-width="2" opacity=".55"/>';
    s += '<g transform="translate(352 47) scale(1.1)">';
    // avambracci dal basso, nella giacca blu della divisa, con la banda gialla
    s += capsula(-10, 34, -3.5, 8, 6, 4.6, u("blu"), BORDO) + capsula(10.5, 34, 4, 7, 6, 4.6, u("blu"), BORDO);
    s += '<path d="M-14.8 22 L-3.6 24.8 L-4.2 27.6 L-15.6 24.8Z" fill="' + u("banda") + '"/><path d="M15.4 22 L4.2 24.8 L4.8 27.6 L16.2 24.8Z" fill="' + u("banda") + '"/>';
    // mano sotto (più scura): dita lunghe che spuntano fra quelle della mano sopra
    s += manoAlto(u, "pelle2", 0, [[-7.4, 12.5], [-2.5, 15.5], [2.5, 15], [7.4, 12]], 4.6, [7.8, 1, 13.6, -6.4]);
    // ombra della mano sopra sulla mano sotto (occlusione)
    s += '<path d="M-9 -3 Q-9.5 12 1.5 12.5 Q12.5 12 11 -3 Q1.5 -7 -9 -3Z" fill="#3B2414" opacity=".35" filter="url(#stretta-s)"/>';
    // mano sopra (più chiara): dita negli spazi fra le dita della mano sotto
    s += '<g transform="translate(0.6 1.6)">' + manoAlto(u, "pelle", 0, [[-9.9, 9.5], [-4.95, 11.5], [0, 11.5], [4.95, 9.8]], 4, [-8.2, 2, -14, -5]) + "</g>";
    s += "</g></g>";
    s += '<circle cx="352" cy="40" r="34" fill="none" stroke="#003F85" stroke-width="2.2"/><circle cx="352" cy="40" r="31.6" fill="none" stroke="#FFFFFF" stroke-width="1" opacity=".6"/>';
    s += '<rect x="262" y="29" width="55" height="25" rx="4" fill="#FFFFFF" stroke="#003F85" stroke-width="1"/><text x="313" y="40" text-anchor="end" font-size="7" font-weight="700" fill="#003F85"><tspan x="313" dy="0">una mano</tspan><tspan x="313" dy="9">sopra l\'altra</tspan></text></g>';
    s += "</svg>";
    return s;
  }

  // Disegna la scena: sfondo dipinto del luogo (con colore di riserva in CSS), figure e didascalia
  function mostraScena(sc, n, st) {
    var el = $("scena");
    el.innerHTML = scenaSvg(sc, n, st) + '<p class="didascalia">Immagine illustrativa<span class="didascalia-coda">, luogo immaginario</span></p>';
    el.style.backgroundImage = 'url("' + SFONDI + sc.luogo.scena + '.jpg")';
    var inq = INQUADRATURA[sc.luogo.scena] || ["50% 82%"];
    el.style.backgroundPosition = inq[0];
    el.style.backgroundSize = inq[1] || "cover";
    // la compressione ruota il busto del soccorritore sulle anche (gioco.css, .premi-giu)
    var br = $("braccia");
    if (br) {
      br.style.setProperty("--perno", br.getAttribute("data-px") + "px " + br.getAttribute("data-py") + "px");
      br.style.setProperty("--giro", br.getAttribute("data-giro") + "deg");
    }
  }

  function descrizioneScena(sc, n, st) {
    var dae = st === "dae" ? " Accanto c'è il DAE con i due elettrodi ancora a terra." : (st === "dae-applicato" ? " Accanto c'è la valigetta del DAE. Nel disegno non si vedono gli elettrodi: si pensano già attaccati al torace nudo (uno sotto la clavicola destra, uno sul fianco sinistro sotto l'ascella) e il soccorritore continua a comprimere." : "");
    var aiuto = n >= 2 ? " Vicino ci sono due persone." : " Vicino c'è una persona.";
    return "Disegno schematico: una persona è a terra, un soccorritore è inginocchiato accanto e le sue mani sono sul centro del torace, una sopra l'altra; un riquadro le mostra ingrandite." + dae + aiuto;
  }

  function numAiuti(sc) { return sc.nFigure; }

  /* ----------------------------- Stato partita ----------------------------- */
  var stato = null;
  var L = D.libero;

  function mostra(id) {
    ["intro", "game", "end"].forEach(function (x) { $(x).hidden = (x !== id); });
    window.scrollTo(0, 0);
  }

  function annuncia(msg) {
    var r = $("annuncio");
    r.textContent = "";
    window.setTimeout(function () { r.textContent = msg; }, 30);
  }

  function pulisci(el) { while (el.firstChild) { el.removeChild(el.firstChild); } }
  function crea(tag, cls, testo) {
    var e = document.createElement(tag);
    if (cls) { e.className = cls; }
    if (testo !== undefined) { e.textContent = testo; }
    return e;
  }
  function bottone(cls, testo, azione) {
    var b = crea("button", cls, testo);
    b.type = "button";
    b.addEventListener("click", azione);
    return b;
  }
  function fermaRitmo() {
    if (stato && stato.audioStop) { stato.audioStop(); stato.audioStop = null; }
    if (stato) { stato.inRitmo = false; }
  }

  function modoScelto() {
    var r = document.querySelector('input[name="modo"]:checked');
    return r ? r.value : "aiuto";
  }

  /* opz.stesso: stesso caso (stesso seme), azioni rimescolate, storico dei casi non toccato */
  function inizia(opz) {
    opz = opz || {};
    var sc;
    if (opz.stesso && stato) {
      sc = stato.sc;
      rng = mulberry32(seedCasuale());
    } else {
      nuovoRng();
      sc = creaScenario();
    }
    document.body.setAttribute("data-scenario", sc.chiave);
    var modo = opz.modo || modoScelto();
    stato = { sc: sc, s: M.nuova(D, sc, modo), scena: null, inRitmo: false, audioStop: null };
    $("scena").classList.remove("scena-ferma");
    stato.scena = null;
    mostra("game");
    disegna();
  }

  function statoScena(s) {
    if (s.dae.elettrodi) { return "dae-applicato"; }
    if (s.dae.qui) { return "dae"; }
    if (s.pioggia) { return "pioggia"; }
    return "";
  }

  // Voce dell'HUD: etichetta piccola e valore grande
  function voceHud(el, etichetta, valore, coda) {
    pulisci(el);
    el.appendChild(crea("span", "hud-etichetta", etichetta));
    el.appendChild(document.createTextNode(" "));
    el.appendChild(crea("span", "hud-num", String(valore)));
    if (coda) { el.appendChild(crea("span", "hud-coda", coda)); }
  }

  function aggiornaHud() {
    var s = stato.s;
    voceHud($("hud-ora"), "Tempo della scena", M.mmss(s.t));
    var liv = M.livello(s);
    var box = $("hud-poss");
    pulisci(box);
    box.appendChild(crea("span", "hud-etichetta", "Possibilità di farcela"));
    box.appendChild(document.createTextNode(" "));
    var tacche = crea("span", "tacche");
    tacche.setAttribute("aria-hidden", "true");
    var n = liv === "buone" ? 3 : (liv === "in calo" ? 2 : 1);
    for (var i = 0; i < 3; i++) { tacche.appendChild(crea("span", i < n ? "tacca piena" : "tacca")); }
    box.appendChild(tacche);
    box.appendChild(crea("span", "hud-num hud-parola", liv));
    box.className = "hud-badge hud-poss livello-" + n;
    var socc;
    if (s.chiamata === null) { socc = "non chiamati"; }
    else if (s.fine && s.fine.esito === "salvo") { socc = "arrivati"; }
    else if (s.arrivo - s.t <= 120) { socc = "arrivano a breve"; }
    else { socc = "in viaggio"; }
    voceHud($("hud-soccorsi"), "Soccorsi", socc);
    $("btn-modo").textContent = s.modo === "aiuto" ? "Modalità: Con aiuto" : "Modalità: Libera";
  }

  function disegna() {
    fermaRitmo();
    var s = stato.s;
    aggiornaHud();
    var st = statoScena(s);
    if (st !== stato.scena) { mostraScena(stato.sc, numAiuti(stato.sc), st); stato.scena = st; }
    var palco = $("palco");
    pulisci(palco);
    if (s.fine) { pannelloFine(palco); }
    else if (s.evento) { mostraEvento(palco); }
    else { mostraTurno(palco); }
  }

  function titolo(palco, testo) {
    var h = crea("h2", "titolo-passo", testo);
    h.tabIndex = -1;
    palco.appendChild(h);
    window.setTimeout(function () { try { h.focus({ preventScroll: true }); } catch (e) { h.focus(); } }, 50);
    return h;
  }

  function novita(palco) {
    var s = stato.s;
    if (!s.nuovi.length) { return ""; }
    var box = crea("div", "novita");
    var testo = [];
    s.nuovi.forEach(function (r) {
      var p = crea("p", null);
      p.appendChild(crea("span", "ora", M.mmss(r.t)));
      p.appendChild(document.createTextNode(" " + r.testo));
      box.appendChild(p);
      testo.push(r.testo);
    });
    palco.appendChild(box);
    return testo.join(" ");
  }

  function diario(palco) {
    var s = stato.s;
    var sez = crea("section", "diario");
    sez.setAttribute("aria-label", "Diario della scena");
    sez.appendChild(crea("h3", null, "Diario della scena"));
    var ol = crea("ol", "diario-elenco");
    s.diario.forEach(function (r) {
      var li = crea("li", null);
      li.appendChild(crea("span", "ora", M.mmss(r.t)));
      li.appendChild(document.createTextNode(" " + r.testo));
      ol.appendChild(li);
    });
    sez.appendChild(ol);
    palco.appendChild(sez);
    ol.scrollTop = ol.scrollHeight;
  }

  function mostraTurno(palco) {
    var s = stato.s;
    titolo(palco, L.interfaccia.domanda);
    var detto = novita(palco);
    if (s.inLinea && s.operatore.length) {
      var tel = crea("div", "telefono");
      tel.setAttribute("aria-label", "Telefono in vivavoce");
      s.operatore.forEach(function (riga) { tel.appendChild(crea("p", null, riga)); });
      palco.appendChild(tel);
    }
    if (s.modo === "aiuto") {
      var sg = M.suggerimento(s);
      if (sg) { palco.appendChild(crea("p", "suggerimento", sg)); }
    }
    var az = M.azioni(s);
    Object.keys(L.gruppi).forEach(function (g) {
      var lista = shuffle(az.filter(function (a) { return a.gruppo === g; }));
      if (!lista.length) { return; }
      var sez = crea("div", "gruppo");
      var h = crea("h3", "gruppo-titolo", L.gruppi[g]);
      h.id = "gr-" + g;
      sez.appendChild(h);
      var ul = crea("ul", "opzioni azioni-lista");
      ul.setAttribute("aria-labelledby", h.id);
      lista.forEach(function (a) {
        var li = document.createElement("li");
        li.appendChild(bottone("opzione azione", a.t, function () { agisci(a.id); }));
        ul.appendChild(li);
      });
      sez.appendChild(ul);
      palco.appendChild(sez);
    });
    diario(palco);
    annuncia((detto ? detto + " " : "") + L.interfaccia.domanda);
  }

  function mostraAiuto(palco, w, riprova) {
    var fb = crea("div", "feedback aiuto-box");
    fb.appendChild(crea("p", "esito", L.interfaccia.aiutoTitolo));
    fb.appendChild(crea("p", "spiega", w));
    var b = bottone("bottone bottone-primo", L.interfaccia.riprova, riprova);
    fb.appendChild(b);
    palco.appendChild(fb);
    annuncia(L.interfaccia.aiutoTitolo + ". " + w);
    window.setTimeout(function () { b.focus(); }, 60);
  }

  function agisci(id) {
    var s = stato.s;
    var r = M.esegui(s, id);
    if (r.bloccato) {
      var palco = $("palco");
      pulisci(palco);
      titolo(palco, L.interfaccia.domanda);
      mostraAiuto(palco, r.w, disegna);
      return;
    }
    if (r.comprimi) { compressioni(r); return; }
    disegna();
  }

  function mostraEvento(palco) {
    var ev = stato.s.evento;
    titolo(palco, ev.titolo);
    var detto = novita(palco);
    palco.appendChild(crea("p", "testo", ev.testo));
    var ul = crea("ul", "opzioni");
    ul.setAttribute("role", "list");
    var ordine = shuffle(ev.opzioni.map(function (o, i) { return i; }));
    ordine.forEach(function (i) {
      var li = document.createElement("li");
      li.appendChild(bottone("opzione", ev.opzioni[i].t, function () {
        var r = M.rispondi(stato.s, i);
        if (r.bloccato) { pulisci(palco); titolo(palco, ev.titolo); palco.appendChild(crea("p", "testo", ev.testo)); mostraAiuto(palco, r.w, disegna); return; }
        if (stato.s.devoComprimere && !stato.s.evento && !stato.s.fine) { compressioni({ comprimi: true, zona: !stato.s.comp.zona, modo: !stato.s.comp.modo }); return; }
        disegna();
      }));
      ul.appendChild(li);
    });
    palco.appendChild(ul);
    diario(palco);
    annuncia((detto ? detto + " " : "") + ev.titolo + ". " + ev.testo);
  }

  /* ------------------------------ Compressioni ------------------------------ */
  function compressioni(r) {
    if (r.zona) { schermataZona(function () { if (r.modo) { schermataModo(function () { if (!r.cambio) { schermataRitmo(); } else { disegna(); } }); } else if (!r.cambio) { schermataRitmo(); } else { disegna(); } }); }
    else if (r.modo) { schermataModo(function () { if (!r.cambio) { schermataRitmo(); } else { disegna(); } }); }
    else { schermataRitmo(); }
  }

  // Coordinate in % del disegno 200x220: sterno da y=48 a y=112; centro = metà della metà inferiore (y≈97);
  // lato = costole a sinistra, fuori dal braccio (braccio x 40-64). Revisione del medico, 16/12/2026.
  var POSIZIONI_ZONA = { centro: [50, 44], pancia: [50, 78], lato: [34, 58], gola: [50, 17] };

  // Torace visto dall'alto, in rilievo; stessa geometria di prima, perché i punti cadano negli stessi posti
  function toraceSvg() {
    var u = rif("z"), s = '<svg viewBox="0 0 200 220" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">' + defs("z");
    s += '<rect x="44" y="20" width="112" height="196" rx="40" fill="#0B1F3A" opacity=".22" filter="url(#sfuma-z)" transform="translate(5 4)"/>';
    // gambe
    s += capsula(79, 184, 79.5, 214, 16.5, 15.5, u("pant"), BORDO) + capsula(121, 184, 120.5, 214, 16.5, 15.5, u("pant"), BORDO);
    // collo e mento (la testa resta fuori dal riquadro: nessun volto)
    s += '<rect x="85" y="14" width="30" height="28" rx="6" fill="' + u("pelle2") + '"/>';
    s += '<ellipse cx="100" cy="2" rx="27" ry="26" fill="' + u("pelle") + '"' + BORDO_PELLE + "/>";
    // busto con la camicia: luce da sinistra, petto e fianchi in rilievo
    s += '<rect x="52" y="34" width="96" height="150" rx="26" fill="' + u("camh") + '"' + BORDO + "/>";
    s += '<path d="M60 52 Q78 46 96 52 M104 52 Q122 46 140 52" fill="none" stroke="#FFFFFF" stroke-opacity=".28" stroke-width="2"/>';
    s += '<path d="M62 118 Q80 124 96 118 M104 118 Q120 124 138 118" fill="none" stroke="#2F4466" stroke-opacity=".28" stroke-width="2"/>';
    s += '<path d="M84 34 L100 50 L116 34" fill="none" stroke="#4A6185" stroke-width="2.2" stroke-linejoin="round"/>';
    s += '<clipPath id="busto-z"><rect x="52" y="34" width="96" height="150" rx="26"/></clipPath><rect x="52" y="177" width="96" height="8" fill="#2A3A55" opacity=".85" clip-path="url(#busto-z)"/>';
    // sterno (guida): solco chiaro con ombra
    s += '<line x1="101.5" y1="49" x2="101.5" y2="113" stroke="#3E5478" stroke-width="2" stroke-linecap="round" opacity=".55"/>';
    s += '<line x1="100" y1="48" x2="100" y2="112" stroke="#B8CADD" stroke-width="4" stroke-linecap="round"/>';
    // braccia lungo i fianchi, con l'ombra di contatto sul busto
    s += '<rect x="60" y="40" width="7" height="116" rx="3.5" fill="#22324A" opacity=".35" filter="url(#stretta-z)"/><rect x="133" y="40" width="7" height="116" rx="3.5" fill="#22324A" opacity=".35" filter="url(#stretta-z)"/>';
    s += capsula(52, 50, 52, 148, 12, 11, u("camh"), BORDO) + capsula(148, 50, 148, 148, 12, 11, u("camh"), BORDO);
    s += '<rect x="41.2" y="146" width="21.6" height="6" rx="3" fill="#4A6185"/><rect x="137.2" y="146" width="21.6" height="6" rx="3" fill="#4A6185"/>';
    // mani a palmo in giù, dita verso i piedi, pollice verso il corpo: quattro dita e pollice ciascuna
    s += '<g transform="translate(52 160) scale(1.05 -1.05)">' + manoAlto(u, "pelle", 0, [[-7.2, 10], [-2.4, 13], [2.4, 13.5], [7.2, 11.5]], 4.4, [8, 2, 13, -6]) + "</g>";
    s += '<g transform="translate(148 160) scale(-1.05 -1.05)">' + manoAlto(u, "pelle", 0, [[-7.2, 10], [-2.4, 13], [2.4, 13.5], [7.2, 11.5]], 4.4, [8, 2, 13, -6]) + "</g>";
    return s + "</svg>";
  }

  function schermataZona(poi) {
    var Z = D.passi.zona;
    var palco = $("palco");
    pulisci(palco);
    titolo(palco, Z.titolo);
    palco.appendChild(crea("p", "testo", Z.testo));
    var scelte = [{ id: "centro", t: Z.ok.t }].concat(Z.no.map(function (x) { return { id: x.id, t: x.t }; }));
    var numerate = shuffle(scelte);
    var box = crea("div", "torace-box");
    box.innerHTML = toraceSvg();
    var legenda = crea("ol", "legenda-zone");
    numerate.forEach(function (z, i) {
      var pos = POSIZIONI_ZONA[z.id];
      var b = bottone("pallino", String(i + 1), function () {
        var r = M.zona(stato.s, z.id);
        if (r.bloccato) { pulisci(palco); titolo(palco, Z.titolo); mostraAiuto(palco, r.w, function () { schermataZona(poi); }); return; }
        if (stato.s.fine) { disegna(); return; }
        poi();
      });
      b.style.left = pos[0] + "%";
      b.style.top = pos[1] + "%";
      b.setAttribute("aria-label", "Punto " + (i + 1) + ": " + z.t);
      box.appendChild(b);
      legenda.appendChild(crea("li", null, z.t));
    });
    palco.appendChild(box);
    palco.appendChild(legenda);
    annuncia(Z.titolo + " " + Z.testo);
  }

  function schermataModo(poi) {
    var palco = $("palco");
    pulisci(palco);
    var tit = "Come premi?";
    titolo(palco, tit);
    var ul = crea("ul", "opzioni");
    ul.setAttribute("role", "list");
    shuffle(L.modi).forEach(function (m) {
      var li = document.createElement("li");
      li.appendChild(bottone("opzione", m.t, function () {
        var r = M.modo(stato.s, m.id);
        if (r.bloccato) { pulisci(palco); titolo(palco, tit); mostraAiuto(palco, r.w, function () { schermataModo(poi); }); return; }
        poi();
      }));
      ul.appendChild(li);
    });
    palco.appendChild(ul);
    annuncia(tit);
  }

  function dopoGiro(res) {
    if (res && res.aiuto && !stato.s.fine) {
      var palco = $("palco");
      pulisci(palco);
      titolo(palco, "Giro di compressioni");
      mostraAiuto(palco, res.aiuto, disegna);
      aggiornaHud();
      return;
    }
    disegna();
  }

  var audioCtx = null;
  function bip() {
    if (!pref.suono) { return; }
    try {
      if (!audioCtx) { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); }
      var o = audioCtx.createOscillator();
      var g = audioCtx.createGain();
      o.type = "sine"; o.frequency.value = 880;
      g.gain.value = 0.08;
      o.connect(g); g.connect(audioCtx.destination);
      o.start();
      o.stop(audioCtx.currentTime + 0.06);
    } catch (e) { pref.suono = false; }
  }

  /* Un giro di compressioni a tocchi (o automatico): vale 2 minuti di scena. */
  function schermataRitmo() {
    var R = D.ritmo, s = stato.s;
    var lim = M.limitiRitmo(s);
    var n = L.regole.tocchiGiro;
    var palco = $("palco");
    pulisci(palco);
    titolo(palco, "Comprimi il torace");
    if (pref.auto) {
      palco.appendChild(crea("p", "testo", "Compressioni automatiche: il giro conta come compressioni a ritmo giusto. Contano ancora il punto delle mani e il modo di premere."));
      var a = crea("div", "azioni");
      a.appendChild(bottone("bottone bottone-primo grande", "Fai il giro (2 minuti di scena)", function () {
        var braccia = $("braccia");
        if (braccia) { braccia.classList.add("premi-giu"); window.setTimeout(function () { braccia.classList.remove("premi-giu"); }, 90); }
        dopoGiro(M.giro(stato.s, { auto: true }));
      }));
      a.appendChild(bottone("bottone bottone-sec", "Torna alle azioni", disegna));
      palco.appendChild(a);
      annuncia("Comprimi il torace. Compressioni automatiche.");
      return;
    }
    var istruzione = "Premi il pulsante a tempo, seguendo la luce: tra 100 e 120 al minuto. " + n + " tocchi valgono 2 minuti di scena.";
    palco.appendChild(crea("p", "testo", istruzione));
    var zona = crea("div", "ritmo");
    zona.innerHTML =
      '<div class="ritmo-riga"><span id="luce" class="luce" aria-hidden="true"></span><p id="conta" class="conta">Compressione 0 di ' + n + '</p></div>' +
      '<div class="scala" aria-hidden="true"><div class="scala-giusta"></div><div id="segno" class="segno"></div><span class="s s1">80</span><span class="s s2">100</span><span class="s s3">120</span><span class="s s4">140</span></div>' +
      '<p id="giudizio" class="giudizio" aria-hidden="true">Pronto?</p>';
    palco.appendChild(zona);
    var vai = bottone("bottone bottone-primo", "Inizia: 3, 2, 1", function () { partenza(); });
    var premi = crea("button", "premi", "PREMI");
    premi.type = "button";
    premi.hidden = true;
    premi.setAttribute("aria-label", "Premi per comprimere. Tasto Spazio o Invio.");
    var nota = crea("p", "nota", "Con la tastiera: Spazio o Invio. Se tenere il ritmo è difficile, nelle impostazioni c'è «Compressioni automatiche».");
    var interrompi = bottone("bottone bottone-sec piccolo", "Interrompi e torna alle azioni", disegna);
    palco.appendChild(vai);
    palco.appendChild(premi);
    palco.appendChild(nota);
    palco.appendChild(interrompi);

    var luce = $("luce"), conta = $("conta"), segno = $("segno"), giudizio = $("giudizio");
    var tap = [];
    var attivo = false;
    var lampo = null, cd = null, ctrlPausa = null;
    var ultimoPointer = 0;
    var parole = s.modo === "aiuto";
    stato.inRitmo = true;
    stato.audioStop = function () {
      attivo = false;
      if (lampo) { window.clearInterval(lampo); lampo = null; }
      if (cd) { window.clearInterval(cd); cd = null; }
      if (ctrlPausa) { window.clearInterval(ctrlPausa); ctrlPausa = null; }
    };

    function posSegno(bpm) {
      var v = Math.max(80, Math.min(140, bpm));
      segno.style.left = ((v - 80) / 60 * 100) + "%";
    }
    function guida() {
      lampo = window.setInterval(function () {
        luce.classList.add("on");
        bip();
        window.setTimeout(function () { luce.classList.remove("on"); }, 150);
      }, 60000 / R.guida);
      luce.classList.add("on");
      window.setTimeout(function () { luce.classList.remove("on"); }, 150);
      bip();
    }
    function partenza() {
      vai.disabled = true;
      var c = 3;
      vai.textContent = String(c);
      annuncia("Tre, due, uno.");
      cd = window.setInterval(function () {
        c--;
        if (c > 0) { vai.textContent = String(c); return; }
        window.clearInterval(cd);
        cd = null;
        vai.hidden = true;
        premi.hidden = false;
        attivo = true;
        giudizio.textContent = "Via! Segui la luce.";
        annuncia("Via. Premi a tempo.");
        guida();
        premi.focus();
        ctrlPausa = window.setInterval(function () {
          if (!attivo) { return; }
          if (tap.length && performance.now() - tap[tap.length - 1] > 2500) {
            giudizio.textContent = "Le compressioni si sono fermate.";
            giudizio.className = "giudizio";
          }
        }, 700);
      }, 800);
    }
    function toccato() {
      if (!attivo) { return; }
      var t = performance.now();
      tap.push(t);
      premi.classList.add("giu");
      window.setTimeout(function () { premi.classList.remove("giu"); }, 90);
      var braccia = $("braccia");
      if (braccia) { braccia.classList.add("premi-giu"); window.setTimeout(function () { braccia.classList.remove("premi-giu"); }, 90); }
      conta.textContent = "Compressione " + tap.length + " di " + n;
      if (tap.length >= 2) {
        var recenti = [];
        for (var i = Math.max(1, tap.length - 3); i < tap.length; i++) { recenti.push(tap[i] - tap[i - 1]); }
        var validi = recenti.filter(function (x) { return x <= 1500; });
        if (validi.length) {
          var bpm = 60000 / (validi.reduce(function (a, b) { return a + b; }, 0) / validi.length);
          posSegno(bpm);
          var num = Math.round(bpm) + " al minuto";
          // in «Libera» solo la misura; in «Con aiuto» anche il giudizio
          if (!parole) { giudizio.textContent = num; giudizio.className = "giudizio"; }
          else if (bpm < lim.min) { giudizio.textContent = "Più veloce (" + num + ")"; giudizio.className = "giudizio lento"; }
          else if (bpm > lim.max) { giudizio.textContent = "Più lento (" + num + ")"; giudizio.className = "giudizio veloce"; }
          else { giudizio.textContent = "Ritmo giusto (" + num + ")"; giudizio.className = "giudizio giusto"; }
        }
      }
      if (tap.length >= n) { concludi(); }
    }
    premi.addEventListener("pointerdown", function (e) {
      if (e.pointerType === "mouse" && e.button !== 0) { return; }
      ultimoPointer = Date.now();
      toccato();
    });
    premi.addEventListener("click", function () {
      if (Date.now() - ultimoPointer < 600) { return; }
      toccato();
    });
    premi.addEventListener("keydown", function (e) {
      if (e.key === " " || e.key === "Spacebar" || e.key === "Enter") { e.preventDefault(); if (!e.repeat) { toccato(); } }
    });
    premi.addEventListener("keyup", function (e) {
      if (e.key === " " || e.key === "Spacebar" || e.key === "Enter") { e.preventDefault(); }
    });
    function concludi() {
      fermaRitmo();
      var intervalli = [];
      for (var i = 1; i < tap.length; i++) { intervalli.push(tap[i] - tap[i - 1]); }
      var validi = intervalli.filter(function (x) { return x <= 1500; });
      var nelRitmo = validi.filter(function (x) { var b = 60000 / x; return b >= lim.min && b <= lim.max; }).length;
      var media = validi.length ? Math.round(60000 / (validi.reduce(function (a, b) { return a + b; }, 0) / validi.length)) : 0;
      dopoGiro(M.giro(stato.s, { pct: intervalli.length ? nelRitmo / intervalli.length : 0, media: media, pause: intervalli.length - validi.length }));
    }
    annuncia("Comprimi il torace. " + istruzione);
  }

  /* ------------------------------ Fine partita ------------------------------ */
  function pannelloFine(palco) {
    var s = stato.s, F = L.fine;
    var b = M.bilancio(s);
    if (s.fine.esito === "perso") { $("scena").classList.add("scena-ferma"); }
    var box = crea("div", "pannello-fine");
    var h = crea("h2", "titolo-passo", "Fine della simulazione");
    h.tabIndex = -1;
    box.appendChild(h);
    var righe = [];
    if (s.fine.esito === "perso") {
      righe.push(F.perso);
      if (b.decisivo) { righe.push(aiutatoTesto(b.decisivo)); }
    } else if (s.fine.esito === "salvo") {
      righe.push(F.salvo.replace("{livello}", b.livello));
    } else { righe.push(F.tempo); }
    righe.forEach(function (r) { box.appendChild(crea("p", "testo", r)); });
    var vedi = bottone("bottone bottone-primo grande", "Vedi com'è andata", fine);
    box.appendChild(vedi);
    palco.appendChild(box);
    annuncia(righe.join(" "));
    window.setTimeout(function () { try { h.focus({ preventScroll: true }); } catch (e) { h.focus(); } }, 50);
  }

  /* «Che cosa avrebbe aiutato di più: …»: la causa detta in positivo, non come colpa. */
  function aiutatoTesto(g) {
    var d = L.cause[g.S].diverso.replace(/\.$/, "");
    return L.fine.aiutato.replace("{diverso}", d.charAt(0).toLowerCase() + d.slice(1));
  }

  function causaTesto(g) {
    var e = g.primo;
    return e.fatto ? e.fatto : L.cause[g.S].causa;
  }

  function fine() {
    fermaRitmo();
    var s = stato.s, sc = stato.sc, F = L.fine;
    var b = M.bilancio(s);
    mostra("end");
    // 1. esito
    var esito;
    if (b.esito === "perso") { esito = F.perso + (b.decisivo ? " " + aiutatoTesto(b.decisivo) : ""); }
    else if (b.esito === "salvo") { esito = F.salvo.replace("{livello}", b.livello); }
    else { esito = F.tempo; }
    $("fine-esito").textContent = esito;
    $("fine-esito").className = "fine-esito " + (b.esito === "perso" ? "fine-perso" : "fine-ok");
    // 2-5. momento decisivo, che cosa fare di diverso, perché, da ricordare
    var momento, diverso, perche, ricorda;
    if (b.decisivo) {
      var e = b.decisivo.primo, C = L.cause[b.decisivo.S];
      var azione = e.fatto ? e.fatto : F.azioneScelta.replace("{a}", e.azione);
      momento = (e.mai ? F.momentoMai : F.momento).replace("{t}", M.mmss(e.t)).replace("{luogo}", sc.luogo.dove).replace("{azione}", azione);
      diverso = C.diverso;
      perche = C.perche + " (" + C.fonte + ")";
      ricorda = C.ricorda;
    } else {
      momento = s.comp.iniziate !== null ? F.momentoBuono.replace("{t}", M.mmss(s.comp.iniziate)).replace("{luogo}", sc.luogo.dove) : F.momentoNessuno;
      diverso = F.diversoNiente;
      perche = F.percheBuono + " (" + F.fonteBuono + ")";
      ricorda = F.ricordaBuono;
    }
    $("fine-momento").textContent = momento;
    $("fine-diverso").textContent = diverso;
    $("fine-perche").textContent = perche;
    $("fine-ricorda").textContent = ricorda;
    // pulsanti
    $("btn-con-aiuto").hidden = b.esito !== "perso";
    // sezioni da aprire
    var ul = $("fine-errori-elenco");
    pulisci(ul);
    b.altri.forEach(function (g) {
      var li = crea("li", null);
      li.appendChild(crea("strong", null, (g.primo.mai ? "Durante tutta la simulazione" : "Dal minuto " + M.mmss(g.primo.t)) + ":"));
      li.appendChild(document.createTextNode(" " + L.cause[g.S].diverso));
      ul.appendChild(li);
    });
    $("fine-errori").hidden = !b.altri.length;
    var ub = $("fine-bene-elenco");
    pulisci(ub);
    b.bene.forEach(function (x) { ub.appendChild(crea("li", null, x.testo)); });
    $("fine-bene").hidden = !b.bene.length;
    lineaDelTempo(b);
    var od = $("fine-diario");
    pulisci(od);
    var righeDiario = b.diario;
    if (b.esito === "perso") {
      // In sconfitta i «secondi senza compressioni» ripetuti diventano una sola riga di riepilogo.
      var persi = b.diario.filter(function (r) { return r.tipo === "persi"; });
      if (persi.length > 1) {
        var tot = persi.reduce(function (a, r) { return a + (parseInt(r.testo, 10) || 0); }, 0);
        var primo = true;
        righeDiario = [];
        b.diario.forEach(function (r) {
          if (r.tipo !== "persi") { righeDiario.push(r); return; }
          if (primo) { primo = false; righeDiario.push({ t: r.t, testo: F.secondiTotali.replace("{n}", String(tot)).replace("{k}", String(persi.length)) }); }
        });
      }
    }
    righeDiario.forEach(function (r) {
      var li = crea("li", null);
      li.appendChild(crea("span", "ora", M.mmss(r.t)));
      li.appendChild(document.createTextNode(" " + r.testo));
      od.appendChild(li);
    });
    $("fine-ritmo").textContent = b.ritmoMedio ? F.ritmo.replace("{n}", String(b.ritmoMedio)).replace("{q}", String(Math.round(b.quotaComp * 10))) : "";
    $("fine-chiusura1").textContent = F.chiusura1;
    $("fine-chiusura2").textContent = F.chiusura2;
    $("fine-sostegno").textContent = F.sostegno;
    $("attestato-testo").textContent = F.attestato.replace("{data}", new Date().toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" }));
    $("fine-caso").textContent = "Codice del caso: " + codice(sc.chiave);
    var h = $("fine-titolo");
    h.tabIndex = -1;
    window.setTimeout(function () { h.focus(); }, 60);
    annuncia(esito);
  }

  function lineaDelTempo(b) {
    var max = Math.max(60, b.t);
    var w = 400, x0 = 14, x1 = 386;
    var svg = '<svg viewBox="0 0 ' + w + ' 54" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">';
    svg += '<line x1="' + x0 + '" y1="26" x2="' + x1 + '" y2="26" stroke="#003F85" stroke-width="3" stroke-linecap="round"/>';
    svg += '<text x="' + x0 + '" y="52" font-size="13" fill="#0B1F3A">0:00</text><text x="' + x1 + '" y="52" font-size="13" fill="#0B1F3A" text-anchor="end">' + M.mmss(max) + "</text>";
    /* Segni vicini: almeno 20 unità fra un cerchio e l'altro, perché non si coprano */
    var xs = b.segni.map(function (sg) { return x0 + (x1 - x0) * sg.t / max; });
    for (var k = 1; k < xs.length; k++) { if (xs[k] < xs[k - 1] + 20) { xs[k] = xs[k - 1] + 20; } }
    for (var j = xs.length - 1; j >= 0; j--) {
      var lim = j === xs.length - 1 ? x1 : xs[j + 1] - 20;
      if (xs[j] > lim) { xs[j] = lim; }
    }
    b.segni.forEach(function (sg, i) {
      var x = xs[i];
      svg += '<circle cx="' + x.toFixed(1) + '" cy="26" r="9" fill="' + (sg.id === "fine" ? "#FCEB0C" : "#009FE3") + '" stroke="#003F85" stroke-width="2"/>';
      svg += '<text x="' + x.toFixed(1) + '" y="30" font-size="11" font-weight="700" text-anchor="middle" fill="#003F85">' + (i + 1) + "</text>";
    });
    svg += "</svg>";
    $("fine-linea").innerHTML = svg;
    var ol = $("fine-segni");
    pulisci(ol);
    b.segni.forEach(function (sg) { ol.appendChild(crea("li", null, M.mmss(sg.t) + " · " + sg.testo)); });
  }

  function codice(s) {
    var h = 5381;
    for (var i = 0; i < s.length; i++) { h = ((h << 5) + h + s.charCodeAt(i)) | 0; }
    return Math.abs(h).toString(36).toUpperCase();
  }

  /* ------------------------------ Pausa e regole ------------------------------ */
  function apriDialogo(id) {
    var d = $(id);
    if (d.open) { return; }
    if (stato && stato.inRitmo) { fermaRitmo(); stato.riprendiTurno = true; }
    if (typeof d.showModal === "function") { d.showModal(); } else { d.setAttribute("open", ""); }
  }
  function chiudiDialogo(id) {
    var d = $(id);
    if (typeof d.close === "function") { d.close(); } else { d.removeAttribute("open"); }
  }
  function dopoDialogo() {
    if (stato && stato.riprendiTurno) { stato.riprendiTurno = false; disegna(); }
  }

  /* ------------------------------ Avvio pagina ------------------------------ */
  function init() {
    $("n-scenari").textContent = new Intl.NumberFormat("it-IT").format(Math.floor(contaScenari() / 1000000)) + " milioni";
    var chkSuono = $("opt-suono");
    var chkAuto = $("opt-auto");
    chkSuono.checked = !!pref.suono;
    chkAuto.checked = !!pref.auto;
    if (pref.modo === "libera") { $("modo-libera").checked = true; }
    chkSuono.addEventListener("change", function () {
      pref.suono = chkSuono.checked; scrivi(CHIAVE_PREF, pref);
      if (pref.suono) { bip(); }
    });
    chkAuto.addEventListener("change", function () { pref.auto = chkAuto.checked; scrivi(CHIAVE_PREF, pref); });
    Array.prototype.forEach.call(document.querySelectorAll('input[name="modo"]'), function (r) {
      r.addEventListener("change", function () { pref.modo = modoScelto(); scrivi(CHIAVE_PREF, pref); });
    });
    $("btn-inizia").addEventListener("click", function () { inizia(); });
    $("btn-inizia-copertina").addEventListener("click", function () { inizia(); });
    // copertina: lo sfondo del parco è dentro lo stesso disegno, così figure e prospettiva coincidono a ogni larghezza
    $("copertina-figure").innerHTML = '<svg viewBox="0 -27.2 400 223.1" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg" focusable="false"><image href="' + SFONDI + 'parco.jpg" x="0" y="-27.2" width="400" height="223.1" preserveAspectRatio="none"/>' + defs("c") + figureScena("c", "parco", null, 1, "", false).svg + "</svg>";
    $("btn-stesso").addEventListener("click", function () { inizia({ stesso: true, modo: stato ? stato.s.modo : undefined }); });
    $("btn-nuovo").addEventListener("click", function () { inizia(); });
    $("btn-con-aiuto").addEventListener("click", function () { inizia({ stesso: true, modo: "aiuto" }); });
    $("btn-stampa").addEventListener("click", function () { window.print(); });
    $("btn-esci").addEventListener("click", function () {
      if (window.confirm("Vuoi uscire dalla partita?")) { fermaRitmo(); mostra("intro"); }
    });
    $("btn-modo").addEventListener("click", function () {
      if (!stato || stato.s.fine) { return; }
      stato.s.modo = stato.s.modo === "aiuto" ? "libera" : "aiuto";
      annuncia(stato.s.modo === "aiuto" ? "Modalità Con aiuto." : "Modalità Libera.");
      disegna();
    });
    $("btn-pausa").addEventListener("click", function () { apriDialogo("pausa"); });
    $("btn-regole").addEventListener("click", function () { apriDialogo("regole"); });
    $("btn-riprendi").addEventListener("click", function () { chiudiDialogo("pausa"); });
    $("btn-pausa-regole").addEventListener("click", function () { chiudiDialogo("pausa"); apriDialogo("regole"); });
    $("btn-chiudi-regole").addEventListener("click", function () { chiudiDialogo("regole"); });
    $("pausa").addEventListener("close", dopoDialogo);
    $("regole").addEventListener("close", dopoDialogo);
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape" || $("game").hidden) { return; }
      if ($("pausa").open || $("regole").open) { return; }
      e.preventDefault();
      apriDialogo("pausa");
    });
    mostra("intro");
  }

  if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", init); } else { init(); }
})();
