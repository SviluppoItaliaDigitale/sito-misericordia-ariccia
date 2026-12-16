/*
 * Salva una vita - logica del gioco (JavaScript ECMAScript 2018, senza librerie).
 * I contenuti sanitari NON stanno qui: sono in dati.js.
 * Nessun dato lascia il dispositivo; in localStorage restano solo le preferenze
 * e gli ultimi casi giocati (per non ripeterli).
 */
(function () {
  "use strict";

  var D = window.SALVA_DATI;
  var T = D.testi;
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
  function sample(arr, n) { return shuffle(arr).slice(0, n); }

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
  var pref = leggi(CHIAVE_PREF, { suono: false, senzaTempo: false });

  /* ----------------------------- Scenari ----------------------------- */
  function imprevistiIdonei(luogo) {
    return D.imprevisti.filter(function (i) {
      if (i.camera && !luogo.camera) { return false; }
      if (i.esterno && !luogo.esterno) { return false; }
      return true;
    });
  }

  function scegliImprevisti(luogo) {
    var idonei = imprevistiIdonei(luogo);
    var occupati = {};
    var scelti = {};
    var i;
    // Imprevisto obbligatorio del luogo (il letto)
    for (i = 0; i < idonei.length; i++) {
      if (idonei[i].forzato) { scelti[idonei[i].slot[0]] = idonei[i]; occupati[idonei[i].slot[0]] = true; }
    }
    var mescolati = shuffle(idonei.filter(function (e) { return !e.dae && !e.forzato; }));
    var n = Object.keys(scelti).length;
    for (i = 0; i < mescolati.length && n < 2; i++) {
      var liberi = mescolati[i].slot.filter(function (s) { return !occupati[s]; });
      if (liberi.length) {
        var s = pick(liberi);
        scelti[s] = mescolati[i];
        occupati[s] = true;
        n++;
      }
    }
    var daeEv = idonei.filter(function (e) { return e.dae; });
    scelti.s4 = pick(daeEv);
    return scelti;
  }

  function creaScenario() {
    var recenti = leggi(CHIAVE_RECENTI, []);
    var ultimoLuogo = recenti.length ? recenti[recenti.length - 1].split("|")[0] : "";
    var sc = null;
    for (var tentativo = 0; tentativo < 60; tentativo++) {
      var luogo = pick(D.luoghi);
      var persona = pick(D.persone);
      var aiuto = pick(D.aiuti);
      var daeDove = pick(D.dae.dove);
      var dist = pick(D.dae.distanze);
      var esito = rng() < 0.5 ? "scarica" : "nessuna";
      var imp = scegliImprevisti(luogo);
      var osserv = Math.floor(rng() * D.passi.respiro.osservazioni.length);
      var tecn = sample(D.passi.tecnica, 2).map(function (q) { return q.id; });
      var chiave = [luogo.id, persona.id, aiuto.id, daeDove.slice(0, 8), dist, esito, imp.s1 ? imp.s1.id : "-", imp.s2 ? imp.s2.id : "-", imp.s3 ? imp.s3.id : "-", imp.s4.id].join("|");
      sc = { nFigure: rng() < 0.4 ? 2 : 1, luogo: luogo, persona: persona, aiuto: aiuto, daeDove: daeDove, dist: dist, esito: esito, imp: imp, osserv: osserv, tecnica: tecn, chiave: chiave };
      var troppoSimile = recenti.indexOf(chiave) !== -1 || luogo.id === ultimoLuogo;
      if (!troppoSimile) { break; }
    }
    recenti.push(sc.chiave);
    while (recenti.length > MAX_RECENTI) { recenti.shift(); }
    scrivi(CHIAVE_RECENTI, recenti);
    return sc;
  }

  /* Quanti scenari diversi puo generare (senza contare l'ordine delle risposte). */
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
    var altro = D.persone.length * D.aiuti.length * D.dae.dove.length * D.dae.distanze.length * 2 *
      D.passi.respiro.osservazioni.length * 6; // 6 = coppie di domande di tecnica
    return totale * altro;
  }

  /* ----------------------- Testi con segnaposto ----------------------- */
  function riempi(testo, sc) {
    return String(testo)
      .replace(/\{persona\}/g, cap(sc.persona.desc))
      .replace(/\{aiuto\}/g, sc.aiuto.desc)
      .replace(/\{dist\}/g, String(sc.dist))
      .replace(/\{dove\}/g, sc.daeDove)
      .replace(/\{luogo\}/g, sc.luogo.frase);
  }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  /* --------------------- Costruzione dei passi --------------------- */
  function passoScelta(spec, sc, extra) {
    var ok = pick(spec.ok);
    var no = sample(spec.no, spec.nNo || 2);
    var opz = shuffle([{ t: riempi(ok.t, sc), w: ok.w, ok: true }].concat(no.map(function (x) {
      return { t: riempi(x.t, sc), w: x.w, ok: false };
    })));
    var o = extra || {};
    return {
      tipo: "scelta", titolo: o.titolo || spec.titolo, testo: riempi(o.testo || spec.testo, sc),
      f: spec.f, opzioni: opz, tempo: T.tempoScelta
    };
  }

  function costruisciPassi(sc) {
    var P = D.passi;
    var passi = [];
    passi.push({ tipo: "caso", titolo: "Il caso" });
    passi.push(passoScelta(P.riconosci, sc));
    passi.push(passoScelta(P.chiama, sc));
    if (sc.imp.s1) { passi.push(passoScelta(sc.imp.s1, sc)); }
    passi.push(passoScelta(P.respiro, sc, { testo: P.respiro.osservazioni[sc.osserv] + " Cosa fai?" }));
    if (sc.imp.s2) { passi.push(passoScelta(sc.imp.s2, sc)); }
    passi.push({ tipo: "zona", titolo: P.zona.titolo, testo: P.zona.testo, f: P.zona.f, tempo: T.tempoZona });
    sc.tecnica.forEach(function (id) {
      var q = P.tecnica.filter(function (x) { return x.id === id; })[0];
      passi.push(passoScelta(q, sc, { titolo: "Come comprimi" }));
    });
    passi.push({ tipo: "ritmo", titolo: "Comprimi il torace", n: D.ritmo.compressioniUno, f: "PRO", fase: 1 });
    if (sc.imp.s3) { passi.push(passoScelta(sc.imp.s3, sc)); }
    passi.push(passoScelta(P.dae, sc, { testo: sc.aiuto.soloPrima ? P.dae.testoPoi : P.dae.testo }));
    passi.push({ tipo: "ordine", titolo: P.ordineDae.titolo, testo: P.ordineDae.testo, f: P.ordineDae.f, tempo: T.tempoOrdine });
    passi.push(passoScelta(sc.imp.s4, sc));
    passi.push({ tipo: "ritmo", titolo: P.finale.titolo, n: D.ritmo.compressioniDue, f: "DAE", fase: 2 });
    return passi;
  }

  /* ----------------------------- Illustrazioni ----------------------------- */
  var C = { cielo: "#DCEBFA", suolo: "#C3D3E6", blu: "#003F85", az: "#009FE3", giallo: "#FCEB0C", muro: "#EEF3F9", pelle: "#E3B48D", bianco: "#FFFFFF", verde: "#1E7B4D" };

  function decoro(id) {
    var s = "";
    switch (id) {
      case "piazza":
        s += '<rect x="20" y="40" width="110" height="100" fill="#E7D9C3"/><rect x="270" y="30" width="110" height="110" fill="#D8C7AE"/>';
        s += '<rect x="35" y="55" width="16" height="22" fill="#6E8DB1"/><rect x="65" y="55" width="16" height="22" fill="#6E8DB1"/><rect x="295" y="48" width="16" height="22" fill="#6E8DB1"/><rect x="335" y="48" width="16" height="22" fill="#6E8DB1"/>';
        s += '<ellipse cx="200" cy="118" rx="30" ry="9" fill="#9FB4CC"/><rect x="196" y="92" width="8" height="26" fill="#9FB4CC"/>';
        break;
      case "palestra":
        s += '<rect x="0" y="30" width="400" height="110" fill="#E8EEF5"/>';
        for (var k = 0; k < 7; k++) { s += '<rect x="' + (30 + k * 50) + '" y="30" width="5" height="110" fill="#B79A6C"/>'; }
        s += '<rect x="30" y="60" width="310" height="4" fill="#B79A6C"/><rect x="30" y="95" width="310" height="4" fill="#B79A6C"/>';
        break;
      case "ufficio":
        s += '<rect x="0" y="30" width="400" height="110" fill="#EAF0F7"/><rect x="40" y="95" width="120" height="8" fill="#8C9FB8"/><rect x="50" y="103" width="6" height="35" fill="#8C9FB8"/><rect x="144" y="103" width="6" height="35" fill="#8C9FB8"/><rect x="70" y="68" width="50" height="28" rx="2" fill="#27456E"/>';
        s += '<rect x="290" y="50" width="70" height="50" fill="#BFD4EC"/>';
        break;
      case "mercato":
        s += '<rect x="30" y="60" width="140" height="14" fill="#003F85"/><rect x="45" y="74" width="110" height="12" fill="#FCEB0C"/><rect x="36" y="86" width="5" height="54" fill="#7C8CA3"/><rect x="159" y="86" width="5" height="54" fill="#7C8CA3"/>';
        s += '<rect x="240" y="60" width="130" height="14" fill="#009FE3"/><rect x="252" y="74" width="106" height="12" fill="#FFFFFF"/><rect x="246" y="86" width="5" height="54" fill="#7C8CA3"/><rect x="360" y="86" width="5" height="54" fill="#7C8CA3"/>';
        break;
      case "casa":
        s += '<rect x="0" y="30" width="400" height="110" fill="#F2EEE6"/><rect x="40" y="90" width="120" height="40" rx="6" fill="#587CA5"/><rect x="40" y="75" width="120" height="20" rx="6" fill="#6C8EB5"/><rect x="290" y="45" width="60" height="50" fill="#BFD4EC"/>';
        break;
      case "camera":
        s += '<rect x="0" y="30" width="400" height="110" fill="#F2EEE6"/><rect x="100" y="112" width="200" height="22" rx="4" fill="#587CA5"/><rect x="100" y="98" width="200" height="14" rx="4" fill="#E7EEF7"/><rect x="100" y="90" width="26" height="22" rx="6" fill="#FFFFFF"/><rect x="320" y="45" width="50" height="50" fill="#BFD4EC"/>';
        break;
      case "campo":
        s += '<rect x="0" y="40" width="400" height="100" fill="#5E9F6E"/><rect x="40" y="70" width="6" height="50" fill="#FFFFFF"/><rect x="40" y="70" width="46" height="5" fill="#FFFFFF"/><rect x="340" y="70" width="6" height="50" fill="#FFFFFF"/><rect x="300" y="70" width="46" height="5" fill="#FFFFFF"/>';
        break;
      case "bar":
        s += '<rect x="0" y="30" width="400" height="110" fill="#EFE7DC"/><rect x="220" y="86" width="170" height="14" fill="#6B4E3A"/><rect x="226" y="100" width="158" height="38" fill="#8A6A52"/><rect x="40" y="52" width="80" height="40" fill="#BFD4EC"/>';
        break;
      case "fermata":
        s += '<rect x="30" y="60" width="150" height="8" fill="#003F85"/><rect x="34" y="68" width="5" height="70" fill="#7C8CA3"/><rect x="171" y="68" width="5" height="70" fill="#7C8CA3"/><rect x="38" y="76" width="130" height="40" fill="#CFE3F5" opacity=".7"/><rect x="320" y="30" width="6" height="108" fill="#7C8CA3"/><rect x="304" y="30" width="38" height="26" fill="#009FE3"/>';
        break;
      case "supermercato":
        s += '<rect x="0" y="30" width="400" height="110" fill="#F1F4F8"/>';
        for (var j = 0; j < 3; j++) { s += '<rect x="' + (30 + j * 120) + '" y="60" width="90" height="76" fill="#B8C7DA"/><rect x="' + (36 + j * 120) + '" y="74" width="78" height="8" fill="#FCEB0C"/><rect x="' + (36 + j * 120) + '" y="100" width="78" height="8" fill="#009FE3"/>'; }
        break;
      case "parco":
        s += '<rect x="0" y="40" width="400" height="100" fill="#7DB88C"/><rect x="60" y="68" width="8" height="40" fill="#6B4E3A"/><circle cx="64" cy="58" r="26" fill="#3F8F5A"/><rect x="330" y="68" width="8" height="40" fill="#6B4E3A"/><circle cx="334" cy="58" r="26" fill="#3F8F5A"/><rect x="250" y="102" width="70" height="6" fill="#8A6A52"/>';
        break;
      default: break;
    }
    return s;
  }

  function persona(x, y, colore) {
    // figura in piedi semplice: testa, busto, gambe
    return '<g><circle cx="' + x + '" cy="' + (y - 52) + '" r="9" fill="' + C.pelle + '"/><rect x="' + (x - 10) + '" y="' + (y - 42) + '" width="20" height="30" rx="6" fill="' + colore + '"/><rect x="' + (x - 9) + '" y="' + (y - 12) + '" width="7" height="22" rx="3" fill="#334A6B"/><rect x="' + (x + 2) + '" y="' + (y - 12) + '" width="7" height="22" rx="3" fill="#334A6B"/></g>';
  }

  // Mano stilizzata con cinque dita (quattro dita e pollice), polso in (0,0); regola delle cinque dita (qualita.md, punto 10)
  function mano(x, y, scala, rot, sinistra, pelle) {
    var sg = sinistra ? -1 : 1;
    var dita = [[-7.2, 13], [-2.6, 15.5], [2.0, 14.5], [6.4, 11]];
    var st = ' fill="' + (pelle || C.pelle) + '" stroke="#7A4F2F" stroke-width="1.2"';
    var g = '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + scala + ')">';
    for (var i = 0; i < 4; i++) {
      var dx = dita[i][0] * sg, l = dita[i][1];
      g += '<rect x="' + (dx - 2) + '" y="' + (-15 - l) + '" width="4" height="' + l + '" rx="2"' + st + '/>';
    }
    g += '<rect x="-2.2" y="-15" width="4.4" height="15" rx="2.2"' + st + ' transform="translate(' + (-7.5 * sg) + ' -6) rotate(' + (-38 * sg) + ')"/>';
    g += '<rect x="-9.5" y="-19" width="19" height="19" rx="5"' + st + '/></g>';
    return g;
  }

  function scenaSvg(sc, n, stato) {
    var luogo = sc.luogo;
    var isEst = luogo.esterno;
    var s = '<svg viewBox="0 0 400 190" role="img" aria-label="' + descrizioneScena(sc, n) + '" xmlns="http://www.w3.org/2000/svg" focusable="false">';
    s += '<rect width="400" height="190" fill="' + (isEst ? C.cielo : "#E8EEF5") + '"/>';
    s += '<rect y="138" width="400" height="52" fill="' + C.suolo + '"/>';
    s += decoro(luogo.scena);
    // persona a terra (corpo, testa)
    s += '<g id="vittima"><rect x="165" y="150" width="110" height="18" rx="8" fill="#6C85A8"/><rect x="262" y="154" width="42" height="9" rx="4" fill="#334A6B"/><circle cx="154" cy="157" r="11" fill="' + C.pelle + '"/></g>';
    // soccorritore inginocchiato; braccia dritte verso il centro del torace, mani unite (un unico gruppo)
    s += '<g id="soccorritore"><rect x="196" y="98" width="22" height="40" rx="8" fill="' + C.blu + '" transform="rotate(8 207 118)"/><circle cx="214" cy="86" r="10" fill="' + C.pelle + '"/><rect x="190" y="136" width="46" height="12" rx="5" fill="#334A6B"/>';
    // braccia dritte fino al centro del torace; le mani, piccole qui, si vedono ingrandite nel riquadro in alto a destra
    s += '<g id="braccia"><line x1="205" y1="108" x2="208" y2="146" stroke="' + C.blu + '" stroke-width="7" stroke-linecap="round"/></g></g>';
    s += '<circle cx="208" cy="149" r="7" fill="none" stroke="#003F85" stroke-width="1.5" stroke-dasharray="3 2"/><line x1="214" y1="145" x2="328" y2="64" stroke="#003F85" stroke-width="1.2" stroke-dasharray="3 2"/>';
    // aiutanti
    if (n >= 1) { s += persona(330, 138, C.az); }
    if (n >= 2) { s += persona(85, 138, C.giallo); }
    if (stato === "dae") {
      s += '<g><rect x="96" y="150" width="34" height="24" rx="4" fill="' + C.verde + '"/><rect x="104" y="157" width="18" height="10" rx="2" fill="#FFFFFF"/></g>';
    }
    if (isEst && stato === "pioggia") {
      for (var r = 0; r < 18; r++) { s += '<line x1="' + (r * 23 + 5) + '" y1="' + ((r * 37) % 60) + '" x2="' + (r * 23) + '" y2="' + (((r * 37) % 60) + 12) + '" stroke="#5E86B5" stroke-width="1.5"/>'; }
    }
    // dettaglio: una mano sul centro del torace (più scura), l'altra sopra, palmo su palmo (vista dall'alto, due braccia)
    s += '<g id="dettaglio-mani"><circle cx="352" cy="40" r="34" fill="#FFFFFF" stroke="#003F85" stroke-width="2"/>' + '<path d="M339 73 L343 60 L350 62 L347 73 Z" fill="' + C.blu + '"/><path d="M365 73 L361 56 L354 58 L357 73 Z" fill="' + C.az + '"/>' + mano(348, 66, 1.05, -10, false, '#C99872') + mano(355, 59, 1.05, 10, true) + '<text x="313" y="40" text-anchor="end" font-size="7" fill="#003F85"><tspan x="313" dy="0">una mano</tspan><tspan x="313" dy="9">sopra l\'altra</tspan></text></g>';
    s += "</svg>";
    return s;
  }

  function descrizioneScena(sc, n) {
    var aiuto = n >= 2 ? " Vicino ci sono due persone." : " Vicino c'è una persona.";
    return "Disegno schematico: una persona è a terra, un soccorritore è inginocchiato accanto e le sue mani sono sul centro del torace, una sopra l'altra; un riquadro le mostra ingrandite." + aiuto;
  }

  function numAiuti(sc) { return sc.nFigure; }

  /* ----------------------------- Stato partita ----------------------------- */
  var stato = null;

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
  function fermaTimer() {
    if (stato && stato.timer) { window.clearInterval(stato.timer); stato.timer = null; }
    $("barra-tempo-box").hidden = true;
    if (stato) { stato.audioStop && stato.audioStop(); }
  }

  function inizia() {
    nuovoRng();
    var sc = creaScenario();
    document.body.setAttribute("data-scenario", sc.chiave);
    stato = { sc: sc, passi: costruisciPassi(sc), idx: -1, punti: 0, max: 0, risultati: [], timer: null, ritmo: [] };
    $("scena").innerHTML = scenaSvg(sc, numAiuti(sc), "");
    mostra("game");
    prossimo();
  }

  function aggiornaHud() {
    var n = stato.passi.length;
    $("hud-passo").textContent = "Passo " + Math.max(1, stato.idx + 1) + " di " + n;
    $("hud-punti").textContent = "Punti: " + stato.punti;
    var p = $("hud-prog");
    p.max = n; p.value = Math.max(0, stato.idx);
  }

  function prossimo() {
    fermaTimer();
    stato.idx++;
    if (stato.idx >= stato.passi.length) { fine(); return; }
    aggiornaHud();
    var p = stato.passi[stato.idx];
    var palco = $("palco");
    pulisci(palco);
    var scenaEl = $("scena");
    // l'immagine cambia in base alla situazione
    if (p.tipo === "ordine" || (p.tipo === "ritmo" && p.fase === 2)) {
      scenaEl.innerHTML = scenaSvg(stato.sc, numAiuti(stato.sc), "dae");
    } else if (stato.sc.luogo.esterno && p.testo && /piovigginare/.test(p.testo)) {
      scenaEl.innerHTML = scenaSvg(stato.sc, numAiuti(stato.sc), "pioggia");
    }
    if (p.tipo === "caso") { passoCaso(p, palco); }
    else if (p.tipo === "scelta") { passoScelta_ui(p, palco); }
    else if (p.tipo === "zona") { passoZona(p, palco); }
    else if (p.tipo === "ordine") { passoOrdine(p, palco); }
    else if (p.tipo === "ritmo") { passoRitmo(p, palco); }
  }

  function titolo(palco, testo) {
    var h = crea("h2", "titolo-passo", testo);
    h.tabIndex = -1;
    palco.appendChild(h);
    window.setTimeout(function () { try { h.focus({ preventScroll: true }); } catch (e) { h.focus(); } }, 50);
    return h;
  }

  /* ------------------------ Timer di una scelta ------------------------ */
  function avviaTimer(secondi, scaduto) {
    if (pref.senzaTempo) { $("barra-tempo-box").hidden = true; return; }
    var inizio = Date.now();
    var box = $("barra-tempo-box");
    var barra = $("barra-tempo");
    var testo = $("tempo-testo");
    box.hidden = false;
    stato.inizioPasso = inizio;
    stato.durataPasso = secondi * 1000;
    stato.timer = window.setInterval(function () {
      var trascorso = Date.now() - inizio;
      var resto = Math.max(0, stato.durataPasso - trascorso);
      barra.style.width = (resto / stato.durataPasso * 100) + "%";
      testo.textContent = "Tempo: " + Math.ceil(resto / 1000) + " s";
      barra.className = resto < 5000 ? "urgente" : "";
      if (resto <= 0) { window.clearInterval(stato.timer); stato.timer = null; scaduto(); }
    }, 200);
  }

  function bonusVelocita() {
    if (pref.senzaTempo || !stato.inizioPasso) { return 0; }
    var frazione = (Date.now() - stato.inizioPasso) / stato.durataPasso;
    return frazione < 0.4 ? 10 : 0;
  }

  /* --------------------------- Passo: il caso --------------------------- */
  function passoCaso(p, palco) {
    var sc = stato.sc;
    titolo(palco, "Il caso di oggi");
    palco.appendChild(crea("p", "testo", sc.luogo.frase));
    palco.appendChild(crea("p", "testo", cap(sc.persona.desc) + " si accascia e resta a terra, immobile."));
    var aiuto = sc.aiuto.soloPrima
      ? "All'inizio sei solo. Mentre inizi a chiamare, arriva " + sc.aiuto.desc + "."
      : "Vicino a te c'è " + sc.aiuto.desc + ".";
    palco.appendChild(crea("p", "testo", aiuto));
    palco.appendChild(crea("p", "testo", "Tocca a te. Ogni scelta conta."));
    var b = crea("button", "bottone bottone-primo", "Vai");
    b.type = "button";
    b.addEventListener("click", function () { prossimo(); });
    palco.appendChild(b);
    annuncia("Nuovo caso. " + sc.luogo.frase);
  }

  /* ------------------------- Passo: scelta multipla ------------------------- */
  function registra(p, ok, w, extra) {
    var r = { titolo: p.titolo, ok: ok, w: w, f: p.f, punti: 0 };
    r.punti = ok ? 100 : 0;
    r.max = 100;
    if (ok) { r.punti += bonusVelocita(); }
    stato.punti += r.punti;
    stato.max += 100;
    stato.risultati.push(r);
    aggiornaHud();
    return r;
  }

  function passoScelta_ui(p, palco) {
    titolo(palco, p.titolo);
    palco.appendChild(crea("p", "testo", p.testo));
    var ul = crea("ul", "opzioni");
    ul.setAttribute("role", "list");
    var bottoni = [];
    var risolto = false;
    var corretta = null;
    p.opzioni.forEach(function (o) {
      var li = document.createElement("li");
      var b = crea("button", "opzione", o.t);
      b.type = "button";
      b.addEventListener("click", function () { risolvi(o, b); });
      li.appendChild(b);
      ul.appendChild(li);
      bottoni.push({ b: b, o: o });
      if (o.ok) { corretta = o; }
    });
    palco.appendChild(ul);
    var fb = crea("div", "feedback");
    fb.hidden = true;
    palco.appendChild(fb);

    function risolvi(o, bottone) {
      if (risolto) { return; }
      risolto = true;
      fermaTimer();
      var ok = o ? o.ok : false;
      var r = registra(p, ok, corretta.w);
      bottoni.forEach(function (x) {
        x.b.disabled = true;
        if (x.o.ok) { x.b.classList.add("giusta"); }
        if (bottone && x.b === bottone && !x.o.ok) { x.b.classList.add("sbagliata"); }
      });
      var esito = o ? (ok ? "Giusto." : "Non è questa.") : "Tempo scaduto.";
      pulisci(fb);
      var h = crea("p", ok ? "esito esito-ok" : "esito esito-no", esito + (ok && r.punti > 100 ? " Bonus velocità." : ""));
      fb.appendChild(h);
      fb.appendChild(crea("p", "spiega", ok ? corretta.w : "La scelta giusta: «" + corretta.t + "». " + corretta.w));
      var av = crea("button", "bottone bottone-primo", "Avanti");
      av.type = "button";
      av.addEventListener("click", function () { prossimo(); });
      fb.appendChild(av);
      fb.hidden = false;
      annuncia(esito + " " + (ok ? corretta.w : "La scelta giusta: " + corretta.t));
      window.setTimeout(function () { av.focus(); }, 60);
    }
    avviaTimer(p.tempo || T.tempoScelta, function () { risolvi(null, null); });
    annuncia(p.titolo + ". " + p.testo);
  }

  /* ----------------------------- Passo: zona ----------------------------- */
  // Coordinate in % del disegno 200x220: sterno da y=48 a y=112; centro = metà della metà inferiore (y≈97);
  // lato = costole a sinistra, fuori dal braccio (braccio x 40-64). Revisione del medico, 16/12/2026.
  var POSIZIONI_ZONA = { centro: [50, 44], pancia: [50, 78], lato: [34, 58], gola: [50, 17] };

  function passoZona(p, palco) {
    var Z = D.passi.zona;
    titolo(palco, p.titolo);
    palco.appendChild(crea("p", "testo", p.testo));
    var scelte = [{ id: "centro", t: Z.ok.t, w: Z.ok.w, ok: true }].concat(sample(Z.no, 3).map(function (x) { return { id: x.id, t: x.t, w: x.w, ok: false }; }));
    var numerate = shuffle(scelte);
    var box = crea("div", "torace-box");
    box.innerHTML = '<svg viewBox="0 0 200 220" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg"><rect x="62" y="6" width="76" height="30" rx="14" fill="#E3B48D"/><rect x="52" y="34" width="96" height="150" rx="26" fill="#6C85A8"/><rect x="40" y="38" width="24" height="120" rx="12" fill="#6C85A8"/><rect x="136" y="38" width="24" height="120" rx="12" fill="#6C85A8"/><rect x="62" y="176" width="34" height="40" rx="8" fill="#334A6B"/><rect x="104" y="176" width="34" height="40" rx="8" fill="#334A6B"/><line x1="100" y1="48" x2="100" y2="112" stroke="#9FB4CC" stroke-width="4" stroke-linecap="round"/></svg>';
    var legenda = crea("ol", "legenda-zone");
    var risolto = false;
    var bottoni = [];
    numerate.forEach(function (s, i) {
      var pos = POSIZIONI_ZONA[s.id];
      var b = crea("button", "pallino", String(i + 1));
      b.type = "button";
      b.style.left = pos[0] + "%";
      b.style.top = pos[1] + "%";
      b.setAttribute("aria-label", "Punto " + (i + 1) + ": " + s.t);
      b.addEventListener("click", function () { risolvi(s, b); });
      box.appendChild(b);
      bottoni.push({ b: b, s: s });
      var li = crea("li", null, s.t);
      legenda.appendChild(li);
    });
    palco.appendChild(box);
    palco.appendChild(legenda);
    var fb = crea("div", "feedback");
    fb.hidden = true;
    palco.appendChild(fb);

    function risolvi(s, bottone) {
      if (risolto) { return; }
      risolto = true;
      fermaTimer();
      var ok = !!(s && s.ok);
      registra({ titolo: p.titolo, f: p.f }, ok, Z.ok.w);
      bottoni.forEach(function (x) {
        x.b.disabled = true;
        if (x.s.ok) { x.b.classList.add("giusta"); }
        if (bottone && x.b === bottone && !x.s.ok) { x.b.classList.add("sbagliata"); }
      });
      var esito = s ? (ok ? "Giusto." : "Non è questo il punto.") : "Tempo scaduto.";
      pulisci(fb);
      fb.appendChild(crea("p", ok ? "esito esito-ok" : "esito esito-no", esito));
      fb.appendChild(crea("p", "spiega", ok ? Z.ok.w : (s ? s.w + " " : "") + "Il punto giusto: " + Z.ok.t + ". " + Z.ok.w));
      var av = crea("button", "bottone bottone-primo", "Avanti");
      av.type = "button";
      av.addEventListener("click", function () { prossimo(); });
      fb.appendChild(av);
      fb.hidden = false;
      annuncia(esito + " Il punto giusto: " + Z.ok.t);
      window.setTimeout(function () { av.focus(); }, 60);
    }
    avviaTimer(p.tempo, function () { risolvi(null, null); });
    annuncia(p.titolo + " " + p.testo);
  }

  /* ----------------------------- Passo: ordine DAE ----------------------------- */
  function passoOrdine(p, palco) {
    var O = D.passi.ordineDae;
    var sc = stato.sc;
    titolo(palco, p.titolo);
    palco.appendChild(crea("p", "testo", p.testo));
    var corretto = O.passi.concat(O.finali[sc.esito]);
    var trappole = sample(O.trappole, 1 + (rng() < 0.5 ? 1 : 0)).map(function (t) { return { id: "x" + Math.floor(rng() * 1e6), t: t.t, w: t.w, trappola: true }; });
    var carte = corretto.map(function (c, i) { return { id: c.id, t: c.t, w: c.w, pos: i, trappola: false }; }).concat(trappole);
    var ordinate = shuffle(carte);
    var guarda = 0;
    while (guarda < 10 && ordinate.every(function (c, i) { return c.pos === i; })) { ordinate = shuffle(carte); guarda++; }
    var scelte = [];
    var ul = crea("ul", "opzioni carte");
    ul.setAttribute("role", "list");
    var elementi = [];
    ordinate.forEach(function (c) {
      var li = document.createElement("li");
      var b = crea("button", "opzione carta", "");
      b.type = "button";
      var num = crea("span", "numero", "");
      var tx = crea("span", "carta-testo", c.t);
      b.appendChild(num); b.appendChild(tx);
      b.addEventListener("click", function () {
        if (confermato) { return; }
        var i = scelte.indexOf(c);
        if (i === -1) { scelte.push(c); } else { scelte.splice(i, 1); }
        ridisegna();
      });
      li.appendChild(b);
      ul.appendChild(li);
      elementi.push({ c: c, b: b, num: num });
    });
    palco.appendChild(ul);
    var voce = crea("p", "voce-dae", "");
    palco.appendChild(voce);
    var azioni = crea("div", "azioni");
    var conferma = crea("button", "bottone bottone-primo", "Conferma l'ordine");
    conferma.type = "button";
    var annulla = crea("button", "bottone bottone-sec", "Togli l'ultimo");
    annulla.type = "button";
    azioni.appendChild(conferma); azioni.appendChild(annulla);
    palco.appendChild(azioni);
    var fb = crea("div", "feedback");
    fb.hidden = true;
    palco.appendChild(fb);
    var confermato = false;

    function ridisegna() {
      elementi.forEach(function (e) {
        var i = scelte.indexOf(e.c);
        e.num.textContent = i === -1 ? "" : String(i + 1);
        e.b.classList.toggle("scelta", i !== -1);
        e.b.setAttribute("aria-pressed", i === -1 ? "false" : "true");
      });
      conferma.disabled = scelte.length === 0;
      annulla.disabled = scelte.length === 0;
    }
    annulla.addEventListener("click", function () { scelte.pop(); ridisegna(); });
    ridisegna();
    conferma.addEventListener("click", function () { chiudi(false); });

    function chiudi(scaduto) {
      if (confermato) { return; }
      confermato = true;
      fermaTimer();
      var giuste = 0;
      var sbagliatoTrappola = scelte.some(function (c) { return c.trappola; });
      corretto.forEach(function (c, i) { if (scelte[i] && scelte[i].id === c.id) { giuste++; } });
      var tutto = giuste === corretto.length && scelte.length === corretto.length;
      var base = Math.round(100 * giuste / corretto.length);
      var punti = sbagliatoTrappola ? Math.max(0, base - 20) : base;
      var r = { titolo: p.titolo, ok: tutto, w: "", f: p.f, punti: punti, max: 100 };
      r.w = "Ordine giusto: " + corretto.map(function (c, i) { return (i + 1) + ") " + c.t; }).join(" ");
      stato.punti += punti; stato.max += 100;
      stato.risultati.push(r);
      aggiornaHud();
      elementi.forEach(function (e) { e.b.disabled = true; if (e.c.trappola) { e.b.classList.add("trappola"); } });
      conferma.disabled = true; annulla.disabled = true;
      pulisci(fb);
      var esito = scaduto ? "Tempo scaduto." : (tutto ? "Ordine giusto." : "Non è l'ordine giusto.");
      fb.appendChild(crea("p", tutto ? "esito esito-ok" : "esito esito-no", esito));
      fb.appendChild(crea("p", "spiega", "Voce del DAE: " + D.voceDae.accendi + " " + D.voceDae.elettrodi + " " + D.voceDae.analisi + " " + (sc.esito === "scarica" ? D.voceDae.scarica + " " + D.voceDae.riprendi : D.voceDae.nessuna)));
      var ol = crea("ol", "ordine-giusto");
      corretto.forEach(function (c) { ol.appendChild(crea("li", null, c.t)); });
      fb.appendChild(ol);
      if (sbagliatoTrappola) { fb.appendChild(crea("p", "spiega", "Hai scelto un passo da non fare: " + trappole[0].w)); }
      var av = crea("button", "bottone bottone-primo", "Avanti");
      av.type = "button";
      av.addEventListener("click", function () { prossimo(); });
      fb.appendChild(av);
      fb.hidden = false;
      annuncia(esito);
      window.setTimeout(function () { av.focus(); }, 60);
    }
    avviaTimer(p.tempo, function () { chiudi(true); });
    annuncia(p.titolo + ". " + p.testo);
  }

  /* ----------------------------- Passo: ritmo ----------------------------- */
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

  function passoRitmo(p, palco) {
    var R = D.ritmo;
    var n = p.n;
    titolo(palco, p.titolo);
    var istruzione = p.fase === 1
      ? "Premi il pulsante a tempo, seguendo la luce: tra 100 e 120 al minuto. Immagina di premere al centro del torace, 5-6 cm. Fai " + n + " compressioni."
      : D.passi.finale.testo + " Fai " + n + " compressioni.";
    palco.appendChild(crea("p", "testo", istruzione));
    var zona = crea("div", "ritmo");
    zona.innerHTML =
      '<div class="ritmo-riga"><span id="luce" class="luce" aria-hidden="true"></span><p id="conta" class="conta">Compressione 0 di ' + n + '</p></div>' +
      '<div class="scala" aria-hidden="true"><div class="scala-giusta"></div><div id="segno" class="segno"></div><span class="s s1">80</span><span class="s s2">100</span><span class="s s3">120</span><span class="s s4">140</span></div>' +
      '<p id="giudizio" class="giudizio" aria-hidden="true">Pronto?</p>';
    palco.appendChild(zona);
    var vai = crea("button", "bottone bottone-primo", "Inizia: 3, 2, 1");
    vai.type = "button";
    var premi = crea("button", "premi", "PREMI");
    premi.type = "button";
    premi.hidden = true;
    premi.setAttribute("aria-label", "Premi per comprimere. Tasto Spazio o Invio.");
    var nota = crea("p", "nota", "Con la tastiera: Spazio o Invio.");
    palco.appendChild(vai);
    palco.appendChild(premi);
    palco.appendChild(nota);
    var stat = crea("div", "feedback");
    stat.hidden = true;
    palco.appendChild(stat);

    var luce = $("luce"), conta = $("conta"), segno = $("segno"), giudizio = $("giudizio");
    var tap = [];
    var attivo = false;
    var lampo = null;
    var ultimoPointer = 0;

    function posSegno(bpm) {
      var min = 80, max = 140;
      var v = Math.max(min, Math.min(max, bpm));
      segno.style.left = ((v - min) / (max - min) * 100) + "%";
    }
    function guida() {
      var periodo = 60000 / R.guida;
      var acceso = false;
      lampo = window.setInterval(function () {
        luce.classList.add("on");
        bip();
        window.setTimeout(function () { luce.classList.remove("on"); }, 150);
        acceso = !acceso;
      }, periodo);
      luce.classList.add("on");
      window.setTimeout(function () { luce.classList.remove("on"); }, 150);
      bip();
    }
    var cd = null;
    stato.audioStop = function () { if (lampo) { window.clearInterval(lampo); lampo = null; } if (cd) { window.clearInterval(cd); cd = null; } };

    vai.addEventListener("click", function () {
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
      }, 800);
    });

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
        if (!validi.length) { giudizio.textContent = "Troppo lento: riprendi subito."; giudizio.className = "giudizio lento"; posSegno(80); }
        else {
          var media = validi.reduce(function (a, b) { return a + b; }, 0) / validi.length;
          var bpm = 60000 / media;
          posSegno(bpm);
          if (bpm < R.min) { giudizio.textContent = "Troppo lento (" + Math.round(bpm) + " al minuto)"; giudizio.className = "giudizio lento"; }
          else if (bpm > R.max) { giudizio.textContent = "Troppo veloce (" + Math.round(bpm) + " al minuto)"; giudizio.className = "giudizio veloce"; }
          else { giudizio.textContent = "Giusto! (" + Math.round(bpm) + " al minuto)"; giudizio.className = "giudizio giusto"; }
        }
      }
      if (tap.length >= n) { concludi(); }
    }

    premi.addEventListener("pointerdown", function (e) {
      if (e.pointerType === "mouse" && e.button !== 0) { return; }
      ultimoPointer = Date.now();
      toccato();
    });
    premi.addEventListener("click", function (e) {
      // Un click arrivato dopo un pointerdown e gia stato contato
      if (Date.now() - ultimoPointer < 600) { return; }
      toccato();
    });
    premi.addEventListener("keydown", function (e) {
      if (e.key === " " || e.key === "Spacebar" || e.key === "Enter") {
        e.preventDefault();
        if (!e.repeat) { toccato(); }
      }
    });
    premi.addEventListener("keyup", function (e) {
      if (e.key === " " || e.key === "Spacebar" || e.key === "Enter") { e.preventDefault(); }
    });

    function concludi() {
      attivo = false;
      stato.audioStop();
      premi.hidden = true;
      var intervalli = [];
      for (var i = 1; i < tap.length; i++) { intervalli.push(tap[i] - tap[i - 1]); }
      var validi = intervalli.filter(function (x) { return x <= 1500; });
      var pause = intervalli.length - validi.length;
      var nelRitmo = validi.filter(function (x) { var b = 60000 / x; return b >= R.min && b <= R.max; }).length;
      var pct = intervalli.length ? nelRitmo / intervalli.length : 0;
      var mediaBpm = validi.length ? Math.round(60000 / (validi.reduce(function (a, b) { return a + b; }, 0) / validi.length)) : 0;
      var punti = Math.round(pct * 300);
      var r = { titolo: p.titolo, ok: pct >= 0.7, w: "Ritmo medio " + mediaBpm + " al minuto, " + Math.round(pct * 100) + "% nel ritmo giusto (100-120), " + pause + " pause lunghe.", f: p.f, punti: punti, max: 300, ritmo: { media: mediaBpm, pct: pct } };
      stato.punti += punti; stato.max += 300;
      stato.risultati.push(r);
      stato.ritmo.push(r.ritmo);
      aggiornaHud();
      pulisci(stat);
      stat.appendChild(crea("p", r.ok ? "esito esito-ok" : "esito esito-no", r.ok ? "Buon ritmo." : "Il ritmo va migliorato."));
      stat.appendChild(crea("p", "spiega", r.w + " Il ritmo giusto è 100-120 al minuto, con meno pause possibile."));
      var av = crea("button", "bottone bottone-primo", "Avanti");
      av.type = "button";
      av.addEventListener("click", function () { prossimo(); });
      stat.appendChild(av);
      stat.hidden = false;
      annuncia(r.w);
      window.setTimeout(function () { av.focus(); }, 60);
    }
    // Se resti fermo troppo a lungo il giudizio lo dice
    var ctrlPausa = window.setInterval(function () {
      if (!document.body.contains(premi) || !attivo) { window.clearInterval(ctrlPausa); return; }
      if (tap.length && performance.now() - tap[tap.length - 1] > 2500) {
        giudizio.textContent = "Non fermarti! Premi subito.";
        giudizio.className = "giudizio lento";
      }
    }, 700);
    annuncia(p.titolo + ". " + istruzione);
  }

  /* ----------------------------- Fine partita ----------------------------- */
  function fine() {
    fermaTimer();
    mostra("end");
    var base = 0, max = 0;
    stato.risultati.forEach(function (r) { base += Math.min(r.punti, r.max); max += r.max; });
    var pct = max ? base / max : 0;
    var titoloFinale, testo;
    if (pct >= 0.85) { titoloFinale = "Catena completa"; testo = "Hai seguito tutti i passi che servono: chiamata, compressioni, DAE."; }
    else if (pct >= 0.6) { titoloFinale = "Quasi tutto giusto"; testo = "La base c'è. Guarda i passi da ripassare e riprova con un caso nuovo."; }
    else { titoloFinale = "Da ripassare"; testo = "Nessun problema: è un gioco. Guarda cosa ripassare e riprova con un caso nuovo."; }
    $("fine-titolo").textContent = titoloFinale;
    $("fine-testo").textContent = testo + " Arrivano i soccorsi e proseguono loro.";
    $("fine-punti").textContent = "Punti: " + stato.punti + " (percentuale di risposte e ritmo corretti: " + Math.round(pct * 100) + "%)";
    var ritmoTxt = "";
    if (stato.ritmo.length) {
      var m = Math.round(stato.ritmo.reduce(function (a, b) { return a + b.media; }, 0) / stato.ritmo.length);
      ritmoTxt = "Ritmo medio delle compressioni: " + m + " al minuto (giusto: 100-120).";
    }
    $("fine-ritmo").textContent = ritmoTxt;
    var ul = $("fine-elenco");
    pulisci(ul);
    stato.risultati.forEach(function (r) {
      var li = crea("li", r.ok ? "riga-ok" : "riga-no");
      li.appendChild(crea("strong", null, (r.ok ? "Giusto: " : "Da ripassare: ") + r.titolo + "."));
      li.appendChild(crea("span", "riga-spiega", " " + r.w));
      ul.appendChild(li);
    });
    $("fine-caso").textContent = "Codice del caso: " + codice(stato.sc.chiave);
    var h = $("fine-titolo");
    h.tabIndex = -1;
    window.setTimeout(function () { h.focus(); }, 60);
    annuncia(titoloFinale + ". " + testo);
  }

  function codice(s) {
    var h = 5381;
    for (var i = 0; i < s.length; i++) { h = ((h << 5) + h + s.charCodeAt(i)) | 0; }
    return Math.abs(h).toString(36).toUpperCase();
  }

  /* ------------------------------ Avvio pagina ------------------------------ */
  function init() {
    $("n-scenari").textContent = new Intl.NumberFormat("it-IT").format(Math.floor(contaScenari() / 1000000)) + " milioni";
    var chkSuono = $("opt-suono");
    var chkTempo = $("opt-tempo");
    chkSuono.checked = !!pref.suono;
    chkTempo.checked = !!pref.senzaTempo;
    chkSuono.addEventListener("change", function () {
      pref.suono = chkSuono.checked; scrivi(CHIAVE_PREF, pref);
      if (pref.suono) { bip(); }
    });
    chkTempo.addEventListener("change", function () { pref.senzaTempo = chkTempo.checked; scrivi(CHIAVE_PREF, pref); });
    $("btn-inizia").addEventListener("click", inizia);
    $("btn-ancora").addEventListener("click", inizia);
    $("btn-esci").addEventListener("click", function () {
      if (window.confirm("Vuoi uscire dalla partita?")) { fermaTimer(); mostra("intro"); }
    });
    mostra("intro");
  }

  if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", init); } else { init(); }
})();
