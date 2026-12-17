/*
 * Salva una vita - motore del gioco libero (JavaScript ECMAScript 2018, senza librerie, senza DOM).
 * Tiene l'orologio della scena, l'indicatore «Possibilità di farcela», i soccorsi, il DAE,
 * gli eventi e il diario. I valori numerici sono regole di gioco e stanno in dati.js (blocco «libero»);
 * i testi sanitari stanno solo in dati.js. Lo stesso file gira nel browser e in Node (prova di equità).
 */
(function (radice) {
  "use strict";

  var ZONE = ["centro", "pancia", "lato", "gola"];

  function senzaPunto(t) { return String(t).replace(/\.$/, ""); }
  function mmss(sec) {
    var s = Math.max(0, Math.round(sec));
    var m = Math.floor(s / 60), r = s % 60;
    return m + ":" + (r < 10 ? "0" : "") + r;
  }

  function riempi(testo, sc) {
    var Maiu = sc.aiuto.desc.charAt(0).toUpperCase() + sc.aiuto.desc.slice(1);
    return String(testo)
      .replace(/^\{aiuto\}/, Maiu)
      .replace(/\{Aiuto\}/g, sc.aiuto.desc.charAt(0).toUpperCase() + sc.aiuto.desc.slice(1))
      .replace(/\{aiuto\}/g, sc.aiuto.desc)
      .replace(/\{dist\}/g, String(sc.dist))
      .replace(/\{dove\}/g, sc.daeDove)
      .replace(/\{luogo\}/g, sc.luogo.dove);
  }

  /* Caso nuovo: tutto dipende solo da rng (stesso seme, stesso caso). */
  function caso(D, rng) {
    function pick(a) { return a[Math.floor(rng() * a.length)]; }
    function shuffle(a) {
      var b = a.slice();
      for (var i = b.length - 1; i > 0; i--) { var j = Math.floor(rng() * (i + 1)); var t = b[i]; b[i] = b[j]; b[j] = t; }
      return b;
    }
    var luogo = pick(D.luoghi);
    var idonei = D.imprevisti.filter(function (i) {
      if (i.camera && !luogo.camera) { return false; }
      if (i.esterno && !luogo.esterno) { return false; }
      return true;
    });
    var imp = {}, occupati = {}, n = 0, i;
    for (i = 0; i < idonei.length; i++) {
      if (idonei[i].forzato) { imp[idonei[i].slot[0]] = idonei[i]; occupati[idonei[i].slot[0]] = true; n++; }
    }
    var mesc = shuffle(idonei.filter(function (e) { return !e.dae && !e.forzato; }));
    for (i = 0; i < mesc.length && n < 2; i++) {
      var liberi = mesc[i].slot.filter(function (s) { return !occupati[s]; });
      if (liberi.length) { var s = pick(liberi); imp[s] = mesc[i]; occupati[s] = true; n++; }
    }
    imp.s4 = pick(idonei.filter(function (e) { return e.dae; }));
    var R = D.libero.regole;
    var sc = {
      luogo: luogo, persona: pick(D.persone), aiuto: pick(D.aiuti), daeDove: pick(D.dae.dove), dist: pick(D.dae.distanze),
      esito: rng() < 0.5 ? "scarica" : "nessuna", imp: imp,
      osserv: Math.floor(rng() * D.passi.respiro.osservazioni.length),
      nFigure: rng() < 0.4 ? 2 : 1,
      arrivoMin: R.arrivo.min + Math.floor(rng() * (R.arrivo.max - R.arrivo.min + 1))
    };
    sc.chiave = [luogo.id, sc.persona.id, sc.aiuto.id, sc.daeDove.slice(0, 8), sc.dist, sc.esito,
      imp.s1 ? imp.s1.id : "-", imp.s2 ? imp.s2.id : "-", imp.s3 ? imp.s3.id : "-", imp.s4.id, sc.arrivoMin].join("|");
    return sc;
  }

  /* ----------------------------- Partita ----------------------------- */
  function nuova(D, sc, modo) {
    var L = D.libero;
    var s = {
      D: D, L: L, R: L.regole, sc: sc, modo: modo || "libera",
      t: 0, I: L.regole.inizio, fine: null,
      chiamata: null, arrivo: null, inLinea: false, riattaccato: false, operatore: [],
      aiutoQui: !sc.aiuto.soloPrima, daeNoto: false, vista: sc.dist <= L.regole.vista,
      dae: { chiesto: false, arriva: null, qui: false, acceso: false, elettrodi: false, usabile: true, scarica: false, scaricaT: null },
      comp: { attive: false, iniziate: null, zona: null, modo: null, vestiti: false, ventila: false, q: "V0", giri: 0, ritmi: [] },
      pioggia: false, scoperto: false, sicuro: false, risposta: false, respiroVisto: false,
      eventi: [], evento: null, dopoEvento: null,
      diario: [], nuovi: [], errori: [], bene: [], segni: [], storia: [{ t: 0, I: L.regole.inizio }],
      secondiV0: 0, secondiComp: 0
    };
    // Eventi del caso (imprevisti di dati.js), con il momento in cui capitano
    var imp = sc.imp;
    if (imp.s1) { s.eventi.push({ id: imp.s1.id, quando: imp.s1.id === "i-convulsione" ? "inizio" : "chiamata", limite: imp.s1.id === "i-convulsione" ? 0 : 60, fatto: false }); }
    if (imp.s2) { s.eventi.push({ id: imp.s2.id, quando: "comprimi", limite: imp.s2.id === "i-pioggia" ? null : 150, fatto: false }); }
    if (imp.s3) { s.eventi.push({ id: imp.s3.id, quando: "giro", limite: null, fatto: false }); }
    if (imp.s4) { s.eventi.push({ id: imp.s4.id, quando: ({ "i-tocco": "analisi", "i-capace": "daeQui", "i-elettrodi-rcp": "elettrodi", "i-pelle": "elettrodi" })[imp.s4.id], limite: null, fatto: false }); }
    nota(s, riempi(L.testi.inizio, sc));
    controllaEventi(s, "inizio");
    return s;
  }

  function nota(s, testo, tipo) {
    var r = { t: s.t, testo: testo };
    if (tipo) { r.tipo = tipo; }
    s.diario.push(r);
    s.nuovi.push(r);
  }
  function segna(s, id, testo) {
    if (s.segni.some(function (x) { return x.id === id; })) { return; }
    s.segni.push({ id: id, t: s.t, testo: testo });
  }
  function bene(s, id, testo) {
    if (s.bene.some(function (x) { return x.id === id; })) { return; }
    s.bene.push({ id: id, t: s.t, testo: testo });
  }
  function errore(s, S, azione, perdita, extra) {
    var e = { t: s.t, S: S, azione: azione, perdita: perdita || 0 };
    if (extra) { for (var k in extra) { e[k] = extra[k]; } }
    s.errori.push(e);
    return e;
  }

  function velocita(s, q) { return s.R.calo[q]; }
  function livello(s) {
    var Lv = s.R.livelli;
    if (s.I > Lv.buone) { return "buone"; }
    if (s.I >= Lv.calo) { return "in calo"; }
    return "molto basse";
  }

  /* Fa passare il tempo della scena, secondo per secondo. q: qualità delle compressioni in quel tempo. */
  function avanza(s, sec, q) {
    for (var i = 0; i < sec && !s.fine; i++) {
      s.t += 1;
      s.I -= velocita(s, q) / 60;
      if (q === "V0") { s.secondiV0++; } else { s.secondiComp++; }
      if (s.modo === "aiuto" && s.I < s.R.minimoAiuto) { s.I = s.R.minimoAiuto; }
      if (s.t % 10 === 0) { s.storia.push({ t: s.t, I: Math.max(0, s.I) }); }
      if (s.dae.arriva !== null && !s.dae.qui && s.t >= s.dae.arriva) { daeArriva(s); }
      if (s.arrivo !== null && s.t >= s.arrivo) { chiudi(s, s.I > 0 ? "salvo" : "perso"); break; }
      if (s.I <= 0) { s.I = 0; chiudi(s, "perso"); break; }
      if (s.t >= s.R.tempoMax * 60) { chiudi(s, s.modo === "aiuto" ? "tempo" : "perso"); break; }
    }
    if (!s.fine) {
      // eventi che capitano comunque dopo un certo tempo
      s.eventi.forEach(function (e) { if (!e.fatto && e.limite !== null && s.t >= e.limite && !s.evento) { attiva(s, e); } });
    }
  }

  function daeArriva(s) {
    s.dae.qui = true;
    nota(s, s.L.testi.daeQui);
    segna(s, "dae", "DAE arrivato");
    controllaEventi(s, "daeQui");
  }

  function chiudi(s, esito) {
    s.storia.push({ t: s.t, I: Math.max(0, s.I) });
    s.comp.attive = false;
    s.fine = { esito: esito, t: s.t };
    if (esito === "salvo") { nota(s, s.L.testi.soccorsiQui); segna(s, "fine", "Soccorsi arrivati"); }
    else if (esito === "tempo") { nota(s, s.L.testi.tempoFinito); segna(s, "fine", "Fine dei 15 minuti"); }
    else { nota(s, s.L.testi.sconfitta); segna(s, "fine", "Fine della simulazione"); }
    s.evento = null;
  }

  /* ----------------------------- Eventi ----------------------------- */
  function controllaEventi(s, quando) {
    if (s.evento || s.fine) { return; }
    for (var i = 0; i < s.eventi.length; i++) {
      var e = s.eventi[i];
      if (!e.fatto && e.quando === quando) { attiva(s, e); return; }
    }
  }

  function trovaImprevisto(s, id) {
    var L = s.L;
    if (L.eventiDae[id]) { return L.eventiDae[id]; }
    return s.D.imprevisti.filter(function (x) { return x.id === id; })[0];
  }

  function attiva(s, e) {
    e.fatto = true;
    var spec = trovaImprevisto(s, e.id);
    var esiti = s.L.esitiEventi[e.id] || {};
    var ok = spec.ok[0];
    var opz = [{ t: riempi(ok.t, s.sc), ok: true, w: ok.w, eff: esiti.ok || null }];
    spec.no.forEach(function (x, k) {
      var es = (esiti.no && esiti.no[k]) || {};
      if (es.via) { return; }
      opz.push({ t: riempi(x.t, s.sc), ok: false, w: ok.w, S: es.S || esiti.S, sec: es.sec === undefined ? 30 : es.sec, eff: es.eff || null });
    });
    s.evento = { id: e.id, titolo: spec.titolo.replace(/^Imprevisto: /, ""), testo: riempi(spec.testo, s.sc), opzioni: opz, f: spec.f };
    if (e.id === "i-pioggia") { s.pioggia = true; }
  }

  /* Eventi del DAE: analisi, scarica, ripresa. */
  function eventoDae(s, id) {
    var spec = s.L.dae[id];
    var opz = [{ t: spec.ok.t, ok: true, w: spec.ok.w, eff: spec.ok.eff || null }];
    spec.no.forEach(function (x) { opz.push({ t: x.t, ok: false, w: spec.ok.w, S: x.S, sec: x.sec, eff: x.eff || null }); });
    var testo = spec.testo;
    if (id === "analisi" && s.sc.imp.s4 && s.sc.imp.s4.id === "i-tocco") {
      var t2 = s.L.eventiDae["i-tocco"];
      testo = t2.testo;
      opz = [{ t: t2.ok[0].t, ok: true, w: t2.ok[0].w }].concat(t2.no.map(function (x) { return { t: x.t, ok: false, w: t2.ok[0].w, S: "S6", sec: s.R.analisiRipetuta, eff: "ripeti" }; }));
    }
    s.evento = { id: "dae-" + id, titolo: spec.titolo, testo: testo, opzioni: opz, f: "DAE" };
  }

  /* Risposta a un evento. In «Con aiuto» la scelta sbagliata non si applica: torna la spiegazione. */
  function rispondi(s, i) {
    var ev = s.evento;
    if (!ev || s.fine) { return { fatto: false }; }
    var o = ev.opzioni[i];
    if (!o.ok && s.modo === "aiuto") { return { bloccato: true, w: o.w }; }
    s.evento = null;
    s.nuovi = [];
    var q = s.comp.attive ? s.comp.q : "V0";
    if (o.ok) {
      nota(s, s.L.testi.scelta.replace("{t}", senzaPunto(o.t)));
      effetto(s, o.eff, ev, o);
      if (ev.id.indexOf("dae-") !== 0) { bene(s, "ev-" + ev.id, s.L.testi.beneEvento.replace("{titolo}", ev.titolo)); }
    } else {
      nota(s, s.L.testi.scelta.replace("{t}", senzaPunto(o.t)));
      var sec = o.sec || 0;
      var ferma = o.eff !== "spalla";
      var qq = ferma ? "V0" : q;
      if (ferma) { s.comp.attive = false; }
      var e = errore(s, o.S, o.t, (velocita(s, qq) - velocita(s, "V1")) * sec / 60, { w: o.w, evento: ev.titolo });
      effetto(s, o.eff, ev, o, e);
      if (sec) { nota(s, s.L.testi.secondiPersi.replace("{n}", String(sec)), "persi"); avanza(s, sec, qq); }
    }
    var giri = 0;
    while (!s.fine && !s.evento && s.dopoEvento && giri++ < 10) { var f = s.dopoEvento; s.dopoEvento = null; f(); }
    return { fatto: true };
  }

  function effetto(s, eff, ev, o, err) {
    var T = s.L.testi;
    if (!eff) { return; }
    if (eff === "riattacca") { riattacca(s); }
    else if (eff === "mandaDae") {
      if (!s.dae.chiesto && s.dae.usabile) {
        s.daeNoto = true;
        mandaDae(s, s.R.cercaDae);
      }
    }
    else if (eff === "scopri") { s.scoperto = true; s.comp.vestiti = false; }
    else if (eff === "piano") { s.comp.modo = "piano"; }
    else if (eff === "vestiti") { s.comp.vestiti = true; }
    else if (eff === "ventila") { s.comp.ventila = true; }
    else if (eff === "rinuncia") { s.dae.usabile = false; nota(s, T.daeRinuncia); }
    else if (eff === "analisiOk") { analisiFatta(s); }
    else if (eff === "ripeti") {
      nota(s, T.ripeti); nota(s, T.ripetiNota);
      s.dopoEvento = function () { avanza(s, s.R.analisi, "V0"); if (!s.fine) { analisiFatta(s); } };
    }
    else if (eff === "scaricaOk") { scarica(s); }
    else if (eff === "scaricaTocco") {
      nota(s, T.ripeti); nota(s, T.ripetiNota);
      s.dopoEvento = function () { if (!s.fine) { scarica(s); } };
    }
    else if (eff === "noScarica") { s.dae.usabile = false; nota(s, T.nessunaPremuta); s.dopoEvento = function () { eventoDae(s, "riprendi"); }; }
    else if (eff === "riprendi") { s.comp.attive = true; s.devoComprimere = true; }
    else if (eff === "fermi") { s.comp.attive = false; }
  }

  function analisiFatta(s) {
    if (!s.dae.scarica && s.sc.esito === "scarica" && s.dae.usabile) { eventoDae(s, "scarica"); }
    else if (!s.dae.scarica && s.sc.esito === "nessuna" && !s.dae.nessunaDetta) { s.dae.nessunaDetta = true; eventoDae(s, "nessuna"); }
  }

  function scarica(s) {
    var R = s.R;
    var minuto = Math.floor(s.t / 60);
    var b = Math.max(0, R.scarica.base - R.scarica.perMinuto * minuto);
    s.I = Math.min(100, s.I + b);
    s.dae.scarica = true; s.dae.scaricaT = s.t;
    nota(s, s.L.testi.scaricaData);
    segna(s, "scarica", "Scarica");
    bene(s, "scarica", s.L.testi.beneScarica.replace("{t}", mmss(s.t)));
    s.dopoEvento = function () { eventoDae(s, "riprendi"); };
  }

  /* ----------------------------- Azioni ----------------------------- */
  function riattacca(s) {
    if (!s.inLinea) { return; }
    s.inLinea = false; s.riattaccato = true; s.operatore = [];
    nota(s, s.L.testi.riattaccato);
  }

  function mandaDae(s, extra) {
    var R = s.R;
    s.dae.chiesto = true;
    s.dae.arriva = s.t + Math.round(2 * s.sc.dist / R.passo) + R.prendiDae + (extra || 0);
    nota(s, riempi(s.L.testi.daeChiesto, s.sc));
    segna(s, "daeChiesto", "DAE chiesto");
  }

  function chiamaIl112(s, eRiattacca) {
    var L = s.L, R = s.R;
    s.chiamata = s.t;
    s.arrivo = s.t + s.sc.arrivoMin * 60;
    s.inLinea = !eRiattacca;
    nota(s, L.testi.chiamata);
    segna(s, "112", "Chiamata al 112");
    if (!s.aiutoQui) { s.aiutoQui = true; nota(s, riempi(L.testi.arrivaAiuto, s.sc)); }
    if (eRiattacca) { s.riattaccato = true; nota(s, L.testi.riattaccato); return; }
    s.operatore = [L.testi.op1];
    s.daeNoto = true;
    s.operatore.push(riempi(s.vista ? L.testi.opDaeVista : L.testi.opDae, s.sc));
    if (s.t <= R.chiamataPresto) { bene(s, "112", L.testi.bene112.replace("{t}", mmss(s.t))); }
  }

  /* Elenco delle azioni possibili adesso, divise per gruppo (l'ordine lo mescola l'interfaccia). */
  function azioni(s) {
    if (s.fine || s.evento) { return []; }
    var A = s.L.azioni, out = [];
    var c = s.comp, d = s.dae;
    function add(id, testo) {
      var a = A[id];
      out.push({ id: id, gruppo: a.g, t: riempi(testo || a.t, s.sc) });
    }
    // La persona
    if (!s.sicuro) { add("sicuro"); }
    if (!s.risposta) { add("chiamaPersona"); }
    if (!s.respiroVisto) { add("respiro"); }
    if (c.iniziate === null) { add("medico"); add("seduta"); add("foto"); add("bere"); add("aspetta"); }
    // Il telefono
    if (s.chiamata === null) { add("chiama"); add("chiamaDopo"); add("chiamaRiattacca"); add("amico"); add("messaggio"); }
    if (s.inLinea) { add("riattacca"); }
    if (s.chiamata !== null) { add("attesa"); }
    // Le mani
    add("comprimi", c.iniziate === null ? A.comprimi.t : A.comprimi.tDopo);
    if (c.zona) { add("punto"); add("modo"); }
    if (c.vestiti && !s.scoperto) { add("scopri"); }
    add("sposta");
    if (c.iniziate !== null) { add("smetti"); add("ventila"); }
    // Chi è vicino
    if (s.aiutoQui) {
      if (s.daeNoto && !d.chiesto && d.usabile) { add("mandaDae"); }
      add("spazio"); add("filma"); add("solleva");
    }
    if (s.daeNoto && !d.chiesto && d.usabile) { add("vaiDae"); }
    // Il DAE
    if (d.qui && d.usabile) {
      if (!d.acceso) { add("accendi"); add("daeChiuso"); }
      else if (!d.elettrodi) { add("elettrodi"); add("elettrodiMaglia"); }
    }
    return out;
  }

  /* Esegue un'azione semplice. Le compressioni passano da zona(), modo() e giro(). */
  function esegui(s, id) {
    var A = s.L.azioni, a = A[id], T = s.L.testi, R = s.R;
    if (!a || s.fine || s.evento) { return { fatto: false }; }
    var giusta = a.ok;
    if (id === "vaiDae") { giusta = s.vista; }
    if (id === "attesa" || id === "smetti") { giusta = false; }
    if (!giusta && s.modo === "aiuto") {
      return { bloccato: true, w: a.w ? riempi(id === "vaiDae" ? A.vaiDae.wLontano : a.w, s.sc) : "" };
    }
    s.nuovi = [];
    if (id === "comprimi") {
      if (s.comp.iniziate === null) { controllaEventi(s, "comprimi"); if (s.evento) { return { evento: true }; } }
      return { comprimi: true, zona: !s.comp.zona, modo: !s.comp.modo };
    }
    if (id === "punto") { return { comprimi: true, zona: true, modo: false, cambio: true }; }
    if (id === "modo") { return { comprimi: true, zona: false, modo: true, cambio: true }; }

    var parla = !!a.parla;
    var q = parla && s.comp.attive ? s.comp.q : "V0";
    if (!parla) { s.comp.attive = false; }
    var sec = a.sec || 0;
    var etichetta = riempi(a.t, s.sc);

    if (id === "vaiDae") {
      sec = Math.round(2 * s.sc.dist / R.passo) + R.prendiDae;
      s.dae.chiesto = true;
      nota(s, riempi(T.vaiDae, s.sc));
      if (!s.vista) { errore(s, "S5", etichetta, (velocita(s, "V0") - velocita(s, "V1")) * sec / 60, { w: riempi(A.vaiDae.wLontano, s.sc) }); }
      else { bene(s, "vista", T.beneVista); }
      avanza(s, sec, "V0");
      if (!s.fine) { daeArriva(s); }
      return { fatto: true };
    }

    if (giusta) {
      if (a.nota) { nota(s, riempi(a.nota, s.sc)); }
      if (id === "sicuro") { s.sicuro = true; bene(s, "sicuro", T.beneSicuro); }
      if (id === "chiamaPersona") { s.risposta = true; }
      if (id === "respiro") { s.respiroVisto = true; nota(s, s.D.passi.respiro.osservazioni[s.sc.osserv]); }
      if (id === "scopri") { s.scoperto = true; s.comp.vestiti = false; }
      if (id === "accendi") { s.dae.acceso = true; nota(s, s.D.voceDae.accendi); segna(s, "acceso", "DAE acceso"); }
      if (id === "mandaDae") { mandaDae(s, 0); bene(s, "manda", T.beneManda); }
      avanza(s, sec, q);
      if (s.fine) { return { fatto: true }; }
      if (id === "chiama") { chiamaIl112(s, false); controllaEventi(s, "chiamata"); }
      if (id === "elettrodi") {
        var attacca = function () {
          if (!s.dae.usabile || s.fine) { return; }
          s.dae.elettrodi = true; s.scoperto = true; s.comp.vestiti = false;
          nota(s, T.elettrodiFatti);
          segna(s, "elettrodi", "Elettrodi attaccati");
          bene(s, "elettrodi", T.beneElettrodi);
          avviaAnalisi(s);
        };
        controllaEventi(s, "elettrodi");
        if (s.evento) { s.dopoEvento = attacca; } else { attacca(); }
      }
      return { fatto: true };
    }

    // azione sbagliata: si applica, si scrive nel diario e si registra per la fine
    nota(s, T.scelta.replace("{t}", senzaPunto(etichetta)));
    var S = a.S;
    if (id === "attesa") { S = s.comp.iniziate === null ? "S2" : "S11"; }
    errore(s, S, etichetta, (velocita(s, q) - velocita(s, "V1")) * sec / 60, { w: riempi(a.w, s.sc) });
    if (id === "chiamaRiattacca") { avanza(s, sec, q); if (!s.fine) { chiamaIl112(s, true); controllaEventi(s, "chiamata"); } return { fatto: true }; }
    if (id === "riattacca") { riattacca(s); }
    if (id === "daeChiuso") { s.dae.usabile = false; nota(s, T.daeRinuncia); }
    if (id === "elettrodiMaglia") { nota(s, s.D.voceDae.elettrodi); nota(s, T.elettrodiRipeti); }
    if (sec) { nota(s, T.secondiPersi.replace("{n}", String(sec)), "persi"); }
    avanza(s, sec, q);
    return { fatto: true };
  }

  function avviaAnalisi(s) {
    s.comp.attive = false;
    nota(s, s.D.voceDae.analisi);
    segna(s, "analisi", "Prima analisi del DAE");
    eventoDae(s, "analisi");
    // l'analisi stessa dura qualche secondo, senza compressioni (dopo la risposta)
    var prima = s.dopoEvento;
    s.dopoEvento = function () { avanza(s, s.R.analisi, "V0"); if (!s.fine) { analisiFatta(s); } if (prima) { prima(); } };
  }

  /* Mani sul torace: zona e modo di premere. In «Con aiuto» una scelta sbagliata torna indietro con la spiegazione. */
  function zona(s, id) {
    var Z = s.D.passi.zona;
    var giusta = id === "centro";
    if (!giusta && s.modo === "aiuto") {
      var w = (Z.no.filter(function (x) { return x.id === id; })[0] || {}).w;
      return { bloccato: true, w: w + " " + Z.ok.w };
    }
    var prima = s.comp.zona;
    s.comp.zona = id;
    if (prima && prima !== id) { avanza(s, s.R.cambioMani, "V0"); s.comp.attive = false; }
    return { fatto: true };
  }

  function modo(s, id) {
    var M = s.L.modi.filter(function (x) { return x.id === id; })[0];
    if (!M.ok && s.modo === "aiuto") { return { bloccato: true, w: M.w }; }
    s.comp.modo = id;
    return { fatto: true };
  }

  function limitiRitmo(s) {
    return s.modo === "aiuto" ? s.R.tolleranzaAiuto : { min: s.D.ritmo.min, max: s.D.ritmo.max };
  }

  /* Un giro di compressioni: vale R.giro secondi di scena. ritmo = {auto:true} oppure {pct, media, pause}. */
  function giro(s, ritmo) {
    var R = s.R, T = s.L.testi, c = s.comp;
    if (s.fine || s.evento) { return { fatto: false }; }
    s.nuovi = [];
    s.devoComprimere = false;
    var q = "V1";
    var difetti = [];
    if (c.zona !== "centro") { q = "V0"; difetti.push({ S: "S3", nota: T.toraceFermo }); }
    else {
      if (c.modo !== "giusto") { q = "P"; difetti.push({ S: "S12", nota: c.modo === "piano" ? T.toracePoco : T.toraceAppoggio }); }
      if (c.vestiti) { q = "P"; difetti.push({ S: "S13", nota: T.toraceVestiti }); }
      if (c.ventila) { q = "P"; difetti.push({ S: "S9", nota: T.pauseVentila }); }
      if (!ritmo.auto && (ritmo.pct < R.ritmoBuono || ritmo.pause > R.pauseGiro)) { q = "P"; difetti.push({ S: "S4", nota: null }); }
    }
    if (c.iniziate === null) {
      c.iniziate = s.t;
      segna(s, "comp", "Inizio delle compressioni");
      if (s.t <= R.compPresto) { bene(s, "comp", T.beneComp.replace("{t}", mmss(s.t))); }
    }
    c.giri++;
    if (!ritmo.auto) { c.ritmi.push({ media: ritmo.media, pct: ritmo.pct }); nota(s, T.ritmoGiro.replace("{n}", String(ritmo.media))); }
    else { nota(s, T.giroAuto); }
    difetti.forEach(function (d) {
      if (d.nota) { nota(s, d.nota); }
      errore(s, d.S, d.S === "S4" ? T.azioneRitmo.replace("{n}", String(ritmo.media)) : T.azioneGiro, (velocita(s, q) - velocita(s, "V1")) * R.giro / 60);
    });
    c.q = q; c.attive = true;
    var spiegaAiuto = null;
    if (s.modo === "aiuto" && difetti.length) {
      spiegaAiuto = difetti.map(function (d) { return s.L.cause[d.S].diverso; }).join(" ");
    }
    avanza(s, R.giro, q);
    if (s.fine) { return { fatto: true, aiuto: spiegaAiuto }; }
    if (s.dae.elettrodi && s.dae.usabile && (s.dae.scarica || s.dae.nessunaDetta)) {
      nota(s, T.nuovaAnalisi);
      avanza(s, R.analisi, "V0");
      c.attive = !s.fine;
    }
    if (!s.fine) { controllaEventi(s, "giro"); }
    return { fatto: true, aiuto: spiegaAiuto };
  }

  /* Suggerimento per «Con aiuto»: che cosa conviene fare adesso. */
  function suggerimento(s) {
    var G = s.L.suggerimenti, d = s.dae;
    if (s.fine || s.evento) { return null; }
    if (s.chiamata === null) { return G.chiama; }
    if (s.comp.iniziate === null) { return G.comprimi; }
    if (s.daeNoto && !d.chiesto && d.usabile) { return s.vista ? G.daeVista : G.daeLontano; }
    if (d.qui && d.usabile && !d.acceso) { return G.accendi; }
    if (d.qui && d.usabile && d.acceso && !d.elettrodi) { return G.elettrodi; }
    if (!s.comp.attive || s.devoComprimere) { return G.riprendi; }
    return G.continua;
  }

  /* ----------------------------- Bilancio finale ----------------------------- */
  function bilancio(s) {
    var L = s.L, R = s.R, T = L.testi;
    var err = s.errori.slice();
    // errori di sintesi: chiamata mancata o tardiva, compressioni mai iniziate
    if (s.chiamata === null) { err.push({ t: 0, S: "S1", fatto: T.maiChiamato, mai: true, perdita: 1000 }); }
    else if (s.chiamata > R.chiamataPresto * 3) { err.push({ t: s.chiamata, S: "S1", fatto: T.chiamataTardi.replace("{t}", mmss(s.chiamata)), perdita: (s.chiamata - R.chiamataPresto) * 8 / 60 }); }
    if (s.comp.iniziate === null) { err.push({ t: s.chiamata !== null ? s.chiamata : 0, S: "S2", fatto: T.maiCompresso, mai: true, perdita: 500 }); }
    else if (s.comp.iniziate > R.compPresto * 2) { err.push({ t: s.comp.iniziate, S: "S2", fatto: T.compTardi.replace("{t}", mmss(s.comp.iniziate)), perdita: (s.comp.iniziate - R.compPresto) * 8 / 60 }); }
    if (s.fine && s.fine.esito === "perso" && s.chiamata !== null && s.arrivo > R.tempoMax * 60 && s.I > 0) {
      err.push({ t: s.chiamata, S: "S1", fatto: T.chiamataOltre.replace("{t}", mmss(s.chiamata)), perdita: 2000 });
    }
    // raggruppa per codice: conta la perdita totale, tiene il primo momento e l'errore più pesante
    var perCodice = {};
    err.forEach(function (e) {
      var g = perCodice[e.S];
      if (!g) { g = perCodice[e.S] = { S: e.S, perdita: 0, primo: e, peggiore: e, n: 0 }; }
      g.perdita += e.perdita; g.n++;
      if (e.perdita > g.peggiore.perdita) { g.peggiore = e; }
      if (e.t < g.primo.t) { g.primo = e; }
    });
    var gruppi = Object.keys(perCodice).map(function (k) { return perCodice[k]; });
    gruppi.sort(function (a, b) { return b.perdita - a.perdita || a.primo.t - b.primo.t; });
    var decisivo = gruppi.length && gruppi[0].perdita > 0.5 ? gruppi[0] : null;
    var media = 0;
    if (s.comp.ritmi.length) { media = Math.round(s.comp.ritmi.reduce(function (a, b) { return a + b.media; }, 0) / s.comp.ritmi.length); }
    return {
      esito: s.fine ? s.fine.esito : null,
      t: s.fine ? s.fine.t : s.t,
      livello: livello(s),
      decisivo: decisivo,
      altri: gruppi.slice(decisivo ? 1 : 0).filter(function (g) { return g.perdita > 0.5; }).slice(0, 3),
      bene: s.bene.slice(0, 3),
      segni: s.segni.slice(0, 6),
      diario: s.diario,
      quotaComp: s.secondiComp + s.secondiV0 ? s.secondiComp / (s.secondiComp + s.secondiV0) : 0,
      ritmoMedio: media
    };
  }

  var M = {
    ZONE: ZONE, mmss: mmss, riempi: riempi, caso: caso, nuova: nuova, azioni: azioni, esegui: esegui,
    zona: zona, modo: modo, giro: giro, rispondi: rispondi, limitiRitmo: limitiRitmo, livello: livello,
    suggerimento: suggerimento, bilancio: bilancio
  };
  if (typeof module !== "undefined" && module.exports) { module.exports = M; } else { radice.SALVA_MOTORE = M; }
})(this);
