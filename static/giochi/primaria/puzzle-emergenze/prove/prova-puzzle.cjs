// Prove del «Puzzle delle emergenze», uguali sui due siti. Giocano davvero nel browser: partite intere a tutti i livelli su tutte le scene,
// trascinamento con mouse, dito e penna, solo tocco, solo tastiera, cambi a metà trascinamento, archivio bloccato, larghezze da 320 a 3840 px, axe.
// Uso: servire i file come online e lanciare  node prova-puzzle.cjs INDIRIZZO_DEL_GIOCO [gruppo,gruppo]
//   gruppi: partite trascina cambi tastiera tocco ridotto archivio larghezze gira mescola ricariche axe guasti temi     FOTO=cartella salva le schermate
//   SCENE=1-6 gioca le «partite» solo sulle scene dalla prima alla sesta: con tante scene si divide la prova in più comandi
//   PLAYWRIGHT e AXE: percorsi dei due moduli, se non sono installati accanto
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
const fs = require('fs'), path = require('path');
const URL_GIOCO = process.argv[2] || 'http://127.0.0.1:8883/giochi/primaria/puzzle-emergenze/', CASA = new URL(URL_GIOCO).host;
const SCELTI = (process.argv[3] || '').split(',').filter(Boolean);
const PEZZI = [4, 9, 16, 36, 64];
let fatti = 0, falliti = 0;
const ok = (c, m) => { fatti++; if (!c) { falliti++; console.log('NO  ' + m); } return !!c; };

(async () => {
  const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  async function apri(o = {}) {
    const c = await b.newContext({ viewport: { width: o.w || 1280, height: o.h || 800 }, hasTouch: !!o.dito, reducedMotion: o.moto ? 'no-preference' : 'reduce', deviceScaleFactor: o.d || 1 });
    const p = await c.newPage(); p.guasti = [];
    // Gli indirizzi completi del sito (loghi, barra di accessibilità) si leggono dagli stessi file; verso altri siti non deve partire nulla.
    await c.route('**/*', (r) => {
      const u = new URL(r.request().url());
      if (o.devia && o.devia(u, r)) return undefined;
      if (u.host === CASA) return r.continue();
      if (!/^www\.(protezionecivilegenzano|misericordia-ariccia)\.it$/.test(u.host)) { p.guasti.push('richiesta esterna: ' + u.href); return r.abort(); }
      return r.fetch({ url: new URL(u.pathname, URL_GIOCO).href }).then((x) => r.fulfill({ response: x, headers: Object.assign({}, x.headers(), { 'access-control-allow-origin': '*' }) })).catch(() => r.abort().catch(() => 0));
    });
    p.on('pageerror', (e) => p.guasti.push('errore JavaScript: ' + e.message));
    p.on('response', (r) => { if (r.status() >= 400 && !/build-info\.js/.test(r.url()) && !(o.devia)) p.guasti.push(r.status() + ' ' + r.url()); }); // build-info.js lo scrive la pubblicazione
    await c.addInitScript((bloccato) => {
      window.__audio = 0;
      const V = window.AudioContext; if (V) window.AudioContext = class extends V { constructor() { super(); window.__audio++; } };
      if (bloccato) for (const k of ['localStorage', 'sessionStorage']) Object.defineProperty(window, k, { get() { throw new DOMException('bloccato', 'SecurityError'); } });
    }, !!o.bloccato);
    await p.goto(URL_GIOCO); await p.waitForSelector('#scene button'); await p.waitForSelector('#gioco-barra');
    return p;
  }
  const chiudi = async (p, chi) => { ok(!p.guasti.length, chi + ': ' + [...new Set(p.guasti)].slice(0, 3).join(' | ')); await p.context().close(); };
  const pronta = (p) => p.waitForSelector('#game[data-stato="gioca"]');
  async function inizia(p, scena, livello, ferma) {
    await p.evaluate(([s, l]) => { document.querySelectorAll('.pz-scena')[s].click(); document.querySelector('.pz-livello[data-livello="' + l + '"]').click(); document.getElementById('inizia').click(); }, [scena, livello]);
    await pronta(p); if (ferma) { await p.waitForTimeout(260); await quieta(p, '.pz-pezzo'); } // il sito porta il gioco sotto la barra 120 ms dopo la scelta
  }
  // Tutti i pezzi del vassoio, girando le pagine come farebbe una persona
  const tutti = (p) => p.evaluate(() => {
    const q = () => [...document.querySelectorAll('.pz-pezzo')].map((x) => Number(x.dataset.pezzo)), prima = document.getElementById('prima'), dopo = document.getElementById('dopo');
    while (!prima.disabled) prima.click();
    const r = q(); while (!dopo.disabled) { dopo.click(); r.push(...q()); }
    while (!prima.disabled) prima.click();
    return r;
  });
  const stato = (p) => p.evaluate(() => ({ posati: [...document.querySelectorAll('.pz-piena')].map((x) => Number(x.dataset.cella)), conta: document.getElementById('conta').textContent, scelto: document.querySelectorAll('.pz-scelto').length, fantasma: getComputedStyle(document.getElementById('fantasma')).display, msg: document.getElementById('messaggio').textContent, fine: !document.getElementById('end').hidden, stato: document.getElementById('game').dataset.stato }));
  const interi = (a, n) => a.length === n && new Set(a).size === n && a.every((x) => x >= 0 && x < n);
  const centro = (p, sel) => p.evaluate((s) => { const r = document.querySelector(s).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }, sel);
  const foto = async (p, nome) => { if (process.env.FOTO) await p.screenshot({ path: path.join(process.env.FOTO, nome + '.png') }); };

  // Aspetta che la pagina sia ferma (scorrimento dolce finito), anche su una macchina lenta
  const quieta = (p, sel) => p.evaluate((s) => new Promise((fatto) => { let prima = '', uguali = 0; const giro = () => { const r = document.querySelector(s).getBoundingClientRect(), ora = r.x + ' ' + r.y; uguali = ora === prima ? uguali + 1 : 0; prima = ora; if (uguali >= 15) fatto(); else requestAnimationFrame(giro); }; giro(); }), sel);

  const gruppi = {
    // Partite intere: tutte le scene del pacchetto per 5 livelli. Ogni pezzo una volta nel posto sbagliato, poi in quello giusto.
    async partite() {
      const pr = await apri(), scene = await pr.evaluate(() => window.PUZZLE_ENTE.scene.map((s) => s.id));
      const testi = await pr.evaluate(() => { const E = window.PUZZLE_ENTE; return E.scene.every((s) => s.titolo && s.alt.length > 40 && s.consiglio.length > 40 && /^https:\/\//.test(s.fonte.url) && s.fonte.nome && (!s.fonte2 || (s.fonte2.nome && /^https:\/\//.test(s.fonte2.url)))) && E.nome && E.micro.indexOf('{anno}') > 0; });
      ok(testi && scene.length > 4 && new Set(scene).size === scene.length, scene.length + ' scene diverse con titolo, descrizione, consiglio e fonte');
      const [da, al] = (process.env.SCENE || '1-' + scene.length).split('-').map(Number);
      await chiudi(pr, 'scene');
      const coda = []; scene.forEach((s, i) => { if (i + 1 >= da && i < al) PEZZI.forEach((n) => coda.push([i, s, n])); }); ok(coda.length > 0, 'scene da giocare: ' + (process.env.SCENE || 'tutte'));
      await Promise.all([0, 1, 2].map(async () => {
        const p = await apri();
        while (coda.length) {
          const [i, s, n] = coda.shift(), chi = s + ', ' + n + ' pezzi';
          await inizia(p, i, n);
          const a = await tutti(p);
          ok(interi(a, n), chi + ': ogni pezzo c’è una volta sola e si raggiunge (' + a.length + ')');
          ok(a.every((x, k) => x !== k), chi + ': mescolato, nessun pezzo già al suo numero');
          ok((await stato(p)).posati.length === 0, chi + ': il tavolo parte vuoto');
          const r = await p.evaluate(async (tot) => {
            const male = [], lato = Math.sqrt(tot);
            for (let giri = 0; giri < tot; giri++) {
              const q = document.querySelector('.pz-pezzo'), id = Number(q.dataset.pezzo), liberi = [...document.querySelectorAll('.pz-cella')].map((x) => Number(x.dataset.cella)).filter((x) => x !== id);
              const sbagliato = liberi[(giri * 7 + 3) % liberi.length], prima = document.querySelectorAll('.pz-piena').length;
              q.click(); document.querySelector('[data-cella="' + sbagliato + '"]').click();
              if (document.querySelectorAll('.pz-piena').length !== prima) male.push('agganciato al posto sbagliato ' + id + '→' + sbagliato);
              const ancora = document.querySelector('[data-pezzo="' + id + '"]');
              if (!ancora) { male.push('pezzo ' + id + ' perso dopo un errore'); break; }
              if (ancora.getAttribute('aria-pressed') !== 'true') ancora.click();
              document.querySelector('[data-cella="' + id + '"]').click();
              if (!document.querySelector('[data-cella="' + id + '"]').classList.contains('pz-piena')) male.push('pezzo ' + id + ' non si aggancia al suo posto');
              if (giri % 16 === 0) await new Promise((k) => setTimeout(k));
            }
            return male;
          }, n);
          ok(!r.length, chi + ': ' + r.slice(0, 3).join('; '));
          await p.waitForSelector('#end:not([hidden])', { timeout: 5000 }).catch(() => 0);
          const f = await p.evaluate(() => { const c = document.getElementById('quadro-disegno'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, t = new Set(); for (let k = 0; k < d.length; k += 4004) t.add(d[k] >> 4 << 8 | d[k + 1] >> 4 << 4 | d[k + 2] >> 4); return { vis: !document.getElementById('end').hidden, t: document.getElementById('fine-titolo').textContent, c: document.getElementById('consiglio').textContent, u: document.getElementById('fonte').href, colori: t.size, alt: c.getAttribute('aria-label') }; });
          ok(f.vis && f.t.length > 12 && f.c.length > 40 && /^https:/.test(f.u) && f.colori > 25 && f.alt.length > 40, chi + ': schermata finale con immagine, consiglio e fonte ' + JSON.stringify([f.vis, f.colori]));
          const legami = await p.evaluate((k) => { const q = window.PUZZLE_ENTE.scene[k], v = [...document.querySelectorAll('.pz-fonte a')].filter((a) => a.offsetWidth).map((a) => a.href); return v.join() === [q.fonte, q.fonte2].filter(Boolean).map((f) => new URL(f.url).href).join(); }, i); ok(legami, chi + ': si vedono tutte e sole le sue fonti');
          await p.evaluate(() => document.getElementById('fine-cambia').click());
        }
        await chiudi(p, 'partite');
      }));
      // Sagome: linguette e incavi si compensano, quindi la somma delle aree dei pezzi è quella dell'immagine
      const p = await apri({ d: 2 }); await inizia(p, 0, 16);
      const area = await p.evaluate(() => { let somma = 0, diverse = new Set(); const dopo = document.getElementById('dopo'); for (;;) { document.querySelectorAll('.pz-pezzo canvas').forEach((c) => { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 3; i < d.length; i += 4) n += d[i] / 255; const L = c.width / 2, H = c.height / 2, w = Math.min((L - 4) / 1.405, (H - 4) * (4 / 3) / 1.54); const a = n / 4 / (w * w * .75); somma += a; diverse.add(a.toFixed(3)); }); if (dopo.disabled) break; dopo.click(); } return [somma / 16, diverse.size]; });
      ok(Math.abs(area[0] - 1) < 0.05 && area[1] > 6, 'sagome a incastro: area media ' + area[0].toFixed(3) + ', sagome diverse ' + area[1]);
      let uguali = 0, ordine = ''; for (let i = 0; i < 25; i++) { await p.evaluate(() => document.getElementById('nuova').click()); await pronta(p); const a = (await tutti(p)).join(); if (a === ordine) uguali++; ordine = a; }
      ok(uguali === 0, 'venticinque partite di seguito, ordine sempre diverso');
      await chiudi(p, 'sagome');
    },

    async trascina() {
      // mouse, con e senza zoom
      let p = await apri({ moto: true }); await inizia(p, 1, 9, true);
      const porta = async (id, dove) => { const [x, y] = await centro(p, '[data-pezzo="' + id + '"]'), [a, c] = typeof dove === 'number' ? await centro(p, '[data-cella="' + dove + '"]') : dove; await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move((x + a) / 2, (y + c) / 2, { steps: 4 }); const su = (await stato(p)).fantasma; await p.mouse.move(a, c, { steps: 4 }); await p.mouse.up(); await p.waitForTimeout(330); return su; };
      const primo = () => p.evaluate(() => Number(document.querySelector('.pz-pezzo').dataset.pezzo));
      let id = await primo();
      ok(await porta(id, id) === 'block' && (await stato(p)).posati.join() === String(id), 'mouse: trascinato al suo posto si aggancia');
      id = await primo(); const altro = [0, 1, 2, 3, 4, 5, 6, 7, 8].find((x) => x !== id && ![id].includes(x));
      await porta(id, altro); let s = await stato(p), a = await tutti(p);
      ok(!s.posati.includes(altro) || s.posati.length === 1, 'mouse: al posto sbagliato non si aggancia'); ok(a.includes(id) && a.length === 8 && s.fantasma === 'none', 'mouse: dopo un errore il pezzo è nel vassoio');
      for (const fuori of [[5, 400], [640, 796], [1278, 300]]) { await porta(id, fuori); a = await tutti(p); ok(a.includes(id) && a.length === 8 && (await stato(p)).fantasma === 'none', 'mouse: lasciato fuori dal tavolo in ' + fuori + ' torna nel vassoio'); }
      await p.click('#piu'); await p.click('#piu'); await p.click('#aiuto');
      id = await p.evaluate(() => Number(document.querySelector('.pz-scelto').dataset.pezzo)); await p.waitForTimeout(100);
      const visibile = await p.evaluate((k) => { const r = document.querySelector('[data-cella="' + k + '"]').getBoundingClientRect(), v = document.getElementById('tavolo').getBoundingClientRect(); return [Math.max(r.left, v.left) + 20, Math.max(r.top, v.top) + 20]; }, id);
      await porta(id, visibile); ok((await stato(p)).posati.includes(id), 'mouse: con il tavolo ingrandito si aggancia lo stesso'); ok(await p.textContent('#livello') !== '100%', 'zoom attivo'); await p.click('#intero'); ok(await p.textContent('#livello') === '100%', 'zoom ripristinato');
      await chiudi(p, 'mouse');
      // dito vero, via protocollo del browser
      p = await apri({ dito: true, w: 393, h: 727, moto: true }); await inizia(p, 2, 16, true);
      const cdp = await p.context().newCDPSession(p), T = (type, pt) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pt ? [{ x: pt[0], y: pt[1] }] : [] });
      const dito = async (k, [a2, c2], fine) => { const [x, y] = await centro(p, '[data-pezzo="' + k + '"]'); await T('touchStart', [x, y]); for (let i = 1; i <= 8; i++) await T('touchMove', [x + (a2 - x) * i / 8, y + (c2 - y) * i / 8]); await T(fine || 'touchEnd'); await p.waitForTimeout(330); };
      id = await primo(); const su = await p.evaluate(() => scrollY); await dito(id, await centro(p, '[data-cella="' + id + '"]')); ok((await stato(p)).posati.join() === String(id), 'dito: trascinato al suo posto si aggancia'); ok(su === await p.evaluate(() => scrollY), 'dito: trascinando un pezzo la pagina non scorre');
      id = await primo(); await dito(id, [200, 720]); await dito(id, [200, 250], 'touchCancel'); a = await tutti(p); ok(interi([...a, ...(await stato(p)).posati], 16) && (await stato(p)).fantasma === 'none', 'dito: rilascio fuori e tocco interrotto non perdono pezzi');
      // penna, con eventi della pagina
      const penna = await p.evaluate(async () => { const q = document.querySelector('.pz-pezzo'), k = q.dataset.pezzo, r = q.getBoundingClientRect(), c = document.querySelector('[data-cella="' + k + '"]').getBoundingClientRect(), E = (t, x, y, el) => el.dispatchEvent(new PointerEvent(t, { pointerId: 9, pointerType: 'pen', isPrimary: true, bubbles: true, cancelable: true, clientX: x, clientY: y, button: 0 })); E('pointerdown', r.x + r.width / 2, r.y + r.height / 2, q); E('pointermove', r.x, r.y - 30, document.body); E('pointermove', c.x + c.width / 2, c.y + c.height / 2, document.body); E('pointerup', c.x + c.width / 2, c.y + c.height / 2, document.body); return document.querySelector('[data-cella="' + k + '"]').classList.contains('pz-piena'); });
      ok(penna, 'penna: trascinato al suo posto si aggancia');
      await chiudi(p, 'dito e penna');
    },

    // Nuova partita, altra difficoltà, altra immagine mentre un pezzo è in mano
    async cambi() {
      const p = await apri({ moto: true }); await inizia(p, 0, 9, true);
      const inMano = async () => { await p.waitForTimeout(260); await quieta(p, '.pz-pezzo'); const [x, y] = await centro(p, '.pz-pezzo'); await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x - 90, y + 20, { steps: 4 }); ok((await stato(p)).fantasma === 'block', 'il pezzo è in mano'); };
      const dopo = async (chi, n) => { await p.mouse.up(); await p.waitForTimeout(300); const s = await stato(p), a = await tutti(p); ok(interi(a, n) && !s.posati.length && s.fantasma === 'none', chi + ': partita nuova intera, nessun pezzo sospeso ' + JSON.stringify([a.length, s.fantasma])); await p.evaluate(() => { const q = document.querySelector('.pz-pezzo'), k = q.dataset.pezzo; if (q.getAttribute('aria-pressed') !== 'true') q.click(); document.querySelector('[data-cella="' + k + '"]').click(); }); ok((await stato(p)).posati.length === 1, chi + ': si gioca subito'); };
      await inMano(); await p.evaluate(() => document.getElementById('nuova').click()); await pronta(p); await dopo('nuova partita', 9);
      await inMano(); await p.evaluate(() => { document.getElementById('nuova').click(); document.getElementById('nuova-si').click(); }); await pronta(p); await dopo('nuova partita confermata', 9);
      await inMano(); await p.evaluate(() => { document.getElementById('cambia').click(); document.querySelector('.pz-livello[data-livello="36"]').click(); document.getElementById('inizia').click(); }); await pronta(p); await dopo('altra difficoltà', 36);
      await inMano(); await p.evaluate(() => { document.getElementById('cambia').click(); document.querySelectorAll('.pz-scena')[4].click(); document.getElementById('inizia').click(); }); await pronta(p); await dopo('altra immagine', 36);
      await inMano(); await p.evaluate(() => document.getElementById('cambia').click()); await p.mouse.up(); await p.click('#continua'); let s = await stato(p), a = await tutti(p); ok(interi([...a, ...s.posati], 36) && s.posati.length === 1 && s.fantasma === 'none', 'torna alla partita di prima: tutto com’era');
      await inMano(); await p.evaluate(() => { document.getElementById('piu').click(); document.getElementById('guarda').click(); document.getElementById('traccia').click(); document.getElementById('aiuto').click(); }); await p.mouse.up(); a = await tutti(p); ok(interi([...a, ...(await stato(p)).posati], 36), 'zoom, immagine, traccia e suggerimento con un pezzo in mano');
      await inMano(); await p.setViewportSize({ width: 600, height: 900 }); await p.waitForTimeout(300); await p.mouse.up(); a = await tutti(p); ok(interi([...a, ...(await stato(p)).posati], 36) && (await stato(p)).fantasma === 'none', 'finestra ridimensionata con un pezzo in mano');
      await p.click('#aiuto'); await p.click('#aiuto'); ok(await p.locator('.pz-qui').count() === 1, 'un suggerimento alla volta');
      await chiudi(p, 'cambi');
    },

    async tastiera() {
      const p = await apri(); await p.focus('.pz-livello[data-livello="16"]'); await p.keyboard.press('Enter'); await p.focus('#scegli');
      const passi = await p.evaluate(() => document.querySelectorAll('button, a[href], input, summary').length);
      for (let i = 0; i < passi && await p.evaluate(() => document.activeElement.id) !== 'inizia'; i++) await p.keyboard.press('Tab');
      await p.keyboard.press('Enter'); await pronta(p);
      ok(await p.evaluate(() => document.activeElement.classList.contains('pz-pezzo')), 'tastiera: si parte dal primo pezzo');
      // Bordo del punto attivo: c'è da tastiera; con il mouse resta il bordo del pezzo scelto. Una regola «:focus» semplice serve ai browser vecchi delle LIM.
      const bordo = () => p.evaluate(() => getComputedStyle(document.activeElement).boxShadow);
      await p.keyboard.press('ArrowRight'); ok(/ [2-9]px(,| inset|$)/.test(await bordo()), 'da tastiera si vede il pezzo attivo: ' + await bordo());
      ok(await p.evaluate(() => [...document.styleSheets].some((f) => { try { return ['.pz .pz-cella:focus', '.pz .pz-pezzo:focus'].every((s) => [...f.cssRules].some((r) => r.selectorText === s && /194, 0, 0|c20000/.test(r.style.boxShadow))); } catch (e) { return false; } })), 'bordo del punto attivo anche senza :focus-visible');
      const vai = async (da, a, lato) => { const r = (x) => Math.floor(x / lato), c = (x) => x % lato; for (let i = r(da); i !== r(a); i += i < r(a) ? 1 : -1) await p.keyboard.press(i < r(a) ? 'ArrowDown' : 'ArrowUp'); for (let i = c(da); i !== c(a); i += i < c(a) ? 1 : -1) await p.keyboard.press(i < c(a) ? 'ArrowRight' : 'ArrowLeft'); };
      const qui = () => p.evaluate(() => { const e = document.activeElement; return [e.dataset.pezzo, e.dataset.cella, e.id].map((x) => x === undefined ? null : x); });
      await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowLeft');
      for (let g = 0; g < 16; g++) {
        const [id] = await qui(); if (!ok(id !== null, 'tastiera: dopo la posa il fuoco torna a un pezzo, giro ' + g)) break;
        await p.keyboard.press('Enter'); let [, c] = await qui(); if (!ok(c !== null, 'tastiera: scelto il pezzo, il fuoco va sul tavolo')) break;
        if (g === 1) { const k = Number(id) === 5 ? 6 : 5; await vai(Number(c), k, 4); await p.keyboard.press('Enter'); ok((await stato(p)).posati.length === 1, 'tastiera: posto sbagliato, niente aggancio'); c = k; }
        if (g === 2) { await p.keyboard.press('Escape'); ok((await qui())[0] === id, 'tastiera: Esc lascia il pezzo'); await p.keyboard.press('Enter'); c = (await qui())[1]; await p.keyboard.press('+'); await p.keyboard.press('0'); }
        await vai(Number(c), Number(id), 4); await p.keyboard.press(g % 2 ? 'Enter' : 'Space');
      }
      await p.waitForSelector('#end:not([hidden])', { timeout: 4000 }).catch(() => 0);
      ok((await stato(p)).fine && (await qui())[2] === 'fine-titolo', 'tastiera: partita finita, il fuoco è sul titolo'); await p.keyboard.press('Tab'); ok(await p.evaluate(() => document.activeElement.id) === 'fonte', 'tastiera: dopo il titolo c’è la fonte');
      await p.focus('#ancora'); await p.keyboard.press('Enter'); await pronta(p);
      for (let i = 0; i < 6; i++) await p.keyboard.down('Enter'); await p.keyboard.up('Enter'); ok((await stato(p)).posati.length === 0 && (await qui())[1] !== null, 'tastiera: Invio tenuto premuto fa una cosa sola');
      await chiudi(p, 'tastiera');
    },

    async tocco() {
      const p = await apri({ dito: true, w: 1024, h: 768 }); await p.tap('.pz-scena >> nth=3'); await p.tap('.pz-livello[data-livello="36"]'); await p.tap('#inizia'); await pronta(p);
      for (let g = 0; g < 36; g++) { const q = p.locator('.pz-pezzo').nth(g % 3 === 0 ? 0 : Math.min(1, await p.locator('.pz-pezzo').count() - 1)), id = await q.getAttribute('data-pezzo'); await q.tap(); if (g === 4) { await p.tap('[data-cella="' + ((Number(id) + 1) % 36) + '"]'); ok((await stato(p)).posati.length === 4, 'tocco: posto sbagliato, niente aggancio'); } await p.tap('[data-cella="' + id + '"]'); }
      await p.waitForSelector('#end:not([hidden])', { timeout: 4000 }).catch(() => 0); ok((await stato(p)).fine, 'solo tocco: 36 pezzi sulla LIM fino alla fine');
      await p.tap('#altra'); await pronta(p); ok((await tutti(p)).length === 36, 'solo tocco: un’altra immagine'); await chiudi(p, 'tocco');
    },

    async ridotto() {
      for (const moto of [false, true]) {
        const p = await apri({ moto }); await inizia(p, 5, 4); await p.click('#aiuto');
        const an = await p.evaluate(() => getComputedStyle(document.querySelector('.pz-qui')).animationName); ok(moto ? an !== 'none' : an === 'none', 'movimento ' + (moto ? 'normale' : 'ridotto') + ': animazione ' + an);
        await p.evaluate(() => { for (let i = 0; i < 4; i++) { const q = document.querySelector('.pz-pezzo'); if (q.getAttribute('aria-pressed') !== 'true') q.click(); document.querySelector('[data-cella="' + q.dataset.pezzo + '"]').click(); } });
        await p.waitForTimeout(moto ? 1300 : 60); ok((await stato(p)).fine, 'movimento ' + (moto ? 'normale' : 'ridotto') + ': arriva la schermata finale'); await chiudi(p, 'movimento');
      }
    },

    async archivio() {
      const p = await apri({ bloccato: true }); await inizia(p, 6, 9);
      ok(await p.getAttribute('#gioco-suoni-btn', 'aria-pressed') === 'false' && await p.locator('#gioco-suoni-btn').count() === 1, 'suoni spenti all’inizio, un solo pulsante');
      await p.evaluate(() => { for (let i = 0; i < 8; i++) { const q = document.querySelector('.pz-pezzo'); q.click(); document.querySelector('[data-cella="' + q.dataset.pezzo + '"]').click(); } }); ok(await p.evaluate(() => window.__audio) === 0, 'nessun suono finché non lo accende chi gioca');
      await p.evaluate(() => document.getElementById('gioco-suoni-btn').click()); ok(await p.evaluate(() => window.__audio) === 1, 'suoni accesi a richiesta');
      await p.evaluate(() => { document.getElementById('tempo').click(); const q = document.querySelector('.pz-pezzo'); q.click(); document.querySelector('[data-cella="' + q.dataset.pezzo + '"]').click(); });
      await p.waitForSelector('#end:not([hidden])', { timeout: 4000 }).catch(() => 0); ok((await stato(p)).fine && /second/.test(await p.textContent('#fine-testo')), 'archivio bloccato: partita finita, tempo mostrato solo perché acceso');
      await chiudi(p, 'archivio bloccato');
      const q = await apri(); const prima = await q.evaluate(() => Object.keys(localStorage).sort().join()); await inizia(q, 0, 4); const nuove = await q.evaluate(() => Object.keys(localStorage)).then((k) => k.filter((x) => !prima.split(',').includes(x))); const scritto = await q.evaluate((k) => localStorage.getItem(k), nuove[0] || ''); ok(nuove.length === 1 && /^puzzle-emergenze-/.test(nuove[0]) && /^\{"[a-z0-9-]+-4":"[a-z0-9]+","ora":\d+\}$/.test(scritto), 'nel browser resta solo l’impronta dell’ultima mescolata: ' + nuove + ' ' + scritto); await chiudi(q, 'archivio');
    },

    async larghezze() {
      const misure = [[320, 568, 1], [360, 740, 1], [393, 727, 1], [852, 393, 1], [768, 1024, 1], [1024, 768, 1], [1280, 800], [1920, 1080], [2560, 1440], [3840, 2160]];
      const lavori = misure.map(([w, h, t]) => async () => {
        const p = await apri({ w, h, dito: !!t }), oltre = () => p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
        ok(await oltre() <= 1, w + ' px, scelta: scorrimento orizzontale'); await foto(p, 'scelta-' + w);
        for (const n of PEZZI) {
          await inizia(p, n % 7, n); await p.waitForTimeout(160); await quieta(p, '.pz-pezzo'); // il sito sistema la pagina 120 ms dopo la scelta
          const r = await p.evaluate(() => {
            const R = (e) => e.getBoundingClientRect(), lato = (e) => Math.min(R(e).width, R(e).height), vis = (e) => e.offsetWidth > 0, q = [...document.querySelectorAll('.pz-pezzo')], t = R(document.getElementById('cornice')), g = (x, y) => document.elementFromPoint(x, y);
            return { pezzo: Math.min(...q.map(lato)), cella: Math.min(...[...document.querySelectorAll('.pz-cella')].map(lato)), comandi: Math.min(...[...document.querySelectorAll('.pz-tasto')].filter(vis).map(lato)), coperti: q.filter((e) => { const k = R(e), s = g(k.x + k.width / 2, k.y + k.height / 2); return !s || !e.contains(s); }).length,
              largo: t.right <= innerWidth + 1 && t.left >= -1, alto: t.bottom <= innerHeight + 1, basso: Math.max(...q.map((e) => R(e).bottom)) <= innerHeight + 1, tavolo: t.width, pag: !document.getElementById('dopo').disabled && (() => { const k = R(document.getElementById('dopo')), s = g(k.x + k.width / 2, k.y + k.height / 2); return !s || !document.getElementById('dopo').contains(s); })() };
          });
          const chi = w + 'x' + h + ', ' + n + ' pezzi: ';
          ok(await oltre() <= 1, chi + 'scorrimento orizzontale'); ok(r.pezzo >= 44, chi + 'pezzi da ' + r.pezzo + ' px'); ok(r.cella >= 24, chi + 'posti da ' + r.cella + ' px'); ok(r.comandi >= (w < 360 ? 40 : 44), chi + 'comandi da ' + r.comandi + ' px'); ok(!r.coperti && !r.pag, chi + 'pezzi o frecce coperti da altro: ' + r.coperti); ok(r.largo && r.alto && r.basso, chi + 'tavolo e vassoio insieme nello schermo ' + JSON.stringify(r));
          await p.evaluate((k) => { for (let i = 0; i < k; i++) { const q = document.querySelectorAll('.pz-pezzo')[0]; if (q.getAttribute('aria-pressed') !== 'true') q.click(); document.querySelector('[data-cella="' + q.dataset.pezzo + '"]').click(); } }, Math.floor(n / 2)); await foto(p, 'gioco-' + w + '-' + n); await p.evaluate(() => document.getElementById('cambia').click());
        }
        await inizia(p, 1, 4); await p.evaluate(() => { for (let i = 0; i < 4; i++) { const q = document.querySelector('.pz-pezzo'); if (q.getAttribute('aria-pressed') !== 'true') q.click(); document.querySelector('[data-cella="' + q.dataset.pezzo + '"]').click(); } }); await p.waitForTimeout(120);
        ok((await stato(p)).fine && await oltre() <= 1, w + ' px, fine: scorrimento orizzontale'); await foto(p, 'fine-' + w); await chiudi(p, w + ' px');
      });
      await Promise.all([0, 1, 2].map(async () => { while (lavori.length) await lavori.shift()(); }));
    },

    async axe() {
      const sorgente = require(process.env.AXE || 'axe-core').source;
      for (const [w, h] of [[1280, 800], [393, 727]]) {
        const p = await apri({ w, h }), esame = async (chi) => { const v = await p.evaluate(async () => { const r = await window.axe.run(document, { resultTypes: ['violations'] }); return r.violations.map((x) => x.id + ' (' + x.impact + '): ' + x.nodes.slice(0, 2).map((k) => k.target.join(' ')).join(', ')); }); ok(!v.length, 'axe, ' + chi + ' a ' + w + ' px: ' + v.join(' | ')); };
        await p.evaluate(sorgente); await p.waitForTimeout(500); await esame('scelta');
        await inizia(p, 0, 36); await p.click('#aiuto'); await esame('partita'); await p.evaluate(() => { const a = document.getElementById('altro'); if (a.offsetWidth) a.click(); document.getElementById('tempo').click(); document.querySelector('.pz-scelto').click(); const q = document.querySelector('.pz-pezzo'); q.click(); document.querySelector('[data-cella="' + q.dataset.pezzo + '"]').click(); document.getElementById('nuova').click(); }); await esame('conferma e tutti i comandi');
        await p.evaluate(() => document.getElementById('cambia').click()); await inizia(p, 1, 4); await p.evaluate(() => { for (let i = 0; i < 4; i++) { const q = document.querySelector('.pz-pezzo'); if (q.getAttribute('aria-pressed') !== 'true') q.click(); document.querySelector('[data-cella="' + q.dataset.pezzo + '"]').click(); } }); await p.waitForTimeout(150); await esame('fine'); await chiudi(p, 'axe');
      }
    },

    // Mescolate sempre nuove: 20 avvii per livello su telefono e su schermo largo, uno su cinque con una ricarica vera della pagina;
    // ogni ordine diverso dal precedente, mai risolto, pezzi unici, tutti raggiungibili e visibili; poi la partita si finisce.
    async mescola() {
      const inVista = (p) => p.evaluate(() => { const prima = document.getElementById('prima'), dopo = document.getElementById('dopo'), male = []; while (!prima.disabled) prima.click(); for (;;) { document.querySelectorAll('.pz-pezzo').forEach((q) => { q.scrollIntoView({ block: 'center', behavior: 'instant' }); const r = q.getBoundingClientRect(), su = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); if (r.width < 44 || r.height < 44 || r.left < 0 || r.right > innerWidth || !q.contains(su)) male.push(q.dataset.pezzo); }); if (dopo.disabled) break; dopo.click(); } while (!prima.disabled) prima.click(); return male; });
      // Un pezzo con il mezzo vero (mouse, dito o tasti), gli altri con lo stesso percorso di scelta e posa
      const unoCon = async (p, mezzo) => {
        const id = await p.evaluate(() => document.querySelector('.pz-pezzo').dataset.pezzo), pezzo = p.locator('[data-pezzo="' + id + '"]'), posto = p.locator('[data-cella="' + id + '"]');
        for (const q of [pezzo, posto]) { if (mezzo === 'tasti') { await q.focus(); await p.keyboard.press('Enter'); } else if (mezzo === 'dito') await q.tap(); else await q.click(); await p.waitForTimeout(mezzo === 'tasti' ? 0 : 360); }
        ok((await stato(p)).posati.join() === id, mezzo + ': il pezzo ' + id + ' va al suo posto');
      };
      const finisci = (p, n) => p.evaluate((k) => { for (let i = 1; i < k; i++) { const q = document.querySelector('.pz-pezzo'); if (q.getAttribute('aria-pressed') !== 'true') q.click(); document.querySelector('[data-cella="' + q.dataset.pezzo + '"]').click(); } }, n);
      const avvii = async (o, chi, livelli, mezzi) => Promise.all(livelli.map(async (n, l) => {
        const p = await apri(o), visti = []; let prima = '';
        for (let i = 0; i < 20; i++) {
          if (i % 5 === 0) { if (i) { await p.reload(); await p.waitForSelector('#scene button'); await p.waitForSelector('#gioco-barra'); } await inizia(p, l, n); }
          else if (i % 2) { await p.evaluate(() => document.getElementById('nuova').click()); await pronta(p); }
          else { await p.evaluate(() => document.getElementById('cambia').click()); await inizia(p, l, n); }
          const a = await tutti(p), ora = a.join();
          if (!interi(a, n)) ok(false, chi + ', ' + n + ' pezzi, avvio ' + i + ': pezzi mancanti o doppi'); if (a.some((x, k) => x === k)) ok(false, chi + ', ' + n + ' pezzi: un pezzo parte già al suo posto'); if (ora === prima) ok(false, chi + ', ' + n + ' pezzi, avvio ' + i + ': stessa mescolata di prima'); prima = ora; visti.push(ora);
        }
        ok(visti.length === 20 && new Set(visti).size >= (n === 4 ? 4 : 19), chi + ', ' + n + ' pezzi: 20 avvii, ' + new Set(visti).size + ' ordini diversi');
        const male = await inVista(p); ok(!male.length, chi + ', ' + n + ' pezzi: tutti visibili e toccabili, non lo sono ' + male);
        await unoCon(p, mezzi[l % mezzi.length]); await finisci(p, n); await p.waitForSelector('#end:not([hidden])', { timeout: 5000 }).catch(() => 0); ok((await stato(p)).fine, chi + ', ' + n + ' pezzi: partita finita');
        await chiudi(p, 'mescolate, ' + chi + ', ' + n);
      }));
      const LV = [4, 9, 16, 36, 64];
      await avvii({ w: 1280, h: 800 }, 'schermo 1280', LV, ['mouse', 'tasti']); await avvii({ w: 375, h: 667, dito: true }, 'telefono 375', LV, ['dito']);
      await avvii({ bloccato: true }, 'archivio negato', LV, ['tasti', 'mouse']);
      // Archivio pieno o con dentro altro: si gioca lo stesso e la memoria evita la ripetizione
      for (const guasto of ['pieno', 'rovinato']) {
        const p = await apri({}); await p.addInitScript((g) => { if (g === 'pieno') Storage.prototype.setItem = () => { throw new DOMException('pieno', 'QuotaExceededError'); }; else for (const k of Object.keys(localStorage)) if (/^puzzle-emergenze/.test(k)) localStorage.setItem(k, '[rotto'); }, guasto);
        await inizia(p, 0, 4); await p.reload(); await p.waitForSelector('#scene button'); await p.waitForSelector('#gioco-barra'); let prima = '', uguali = 0; for (let i = 0; i < 10; i++) { await inizia(p, 0, 4); const ora = (await tutti(p)).join(); if (ora === prima) uguali++; prima = ora; await p.evaluate(() => document.getElementById('cambia').click()); }
        ok(!uguali, 'archivio ' + guasto + ': mescolate sempre diverse'); await chiudi(p, 'archivio ' + guasto);
      }
      // Senza «crypto» si ripiega su Math.random; ordini equilibrati: ogni pezzo arriva in ogni posizione
      const s = await apri({}); await s.addInitScript(() => { Crypto.prototype.getRandomValues = () => { throw new Error('assente'); }; }); await s.reload(); await s.waitForSelector('#scene button'); await s.waitForSelector('#gioco-barra'); await inizia(s, 1, 9); ok(interi(await tutti(s), 9), 'senza crypto si gioca'); await chiudi(s, 'senza crypto');
      // Casualità guasta (sempre lo stesso numero): nessun blocco, e la via di riserva dà comunque ordini validi e diversi dal precedente
      for (const fisso of [0, 4294967295, 'assente 0', 'assente 0.5', 'assente 0.999999']) {
        const g = await apri({}); await g.addInitScript((v) => { const solo = /^assente/.test(v); Crypto.prototype.getRandomValues = (a) => { if (solo) throw new Error('assente'); return a.fill(v); }; Math.random = () => solo ? Number(v.split(' ')[1]) : 0.5; }, fisso); await g.reload(); await g.waitForSelector('#scene button'); await g.waitForSelector('#gioco-barra');
        for (const n of LV) { let prima = '', male = 0; for (let i = 0; i < 8; i++) { await inizia(g, 5, n); const a = await tutti(g); if (!interi(a, n) || a.join() === prima || a.some((x, k) => x === k)) male++; prima = a.join(); await g.evaluate(() => document.getElementById('cambia').click()); } ok(!male, 'casualità guasta (' + fisso + '), ' + n + ' pezzi: ordini validi e diversi'); }
        await chiudi(g, 'casualità guasta');
      }
      // Durante la partita l'ordine non cambia mai: finestra, rotazione, opzioni, scheda nascosta, ritorno dalla scelta
      const p = await apri({ w: 800, h: 1100 }); await inizia(p, 3, 36); await p.evaluate(() => { const q = document.querySelector('.pz-pezzo'); q.click(); document.querySelector('[data-cella="' + q.dataset.pezzo + '"]').click(); });
      const fermo = (await tutti(p)).join(), come = async (chi) => ok((await tutti(p)).join() === fermo && (await stato(p)).posati.length === 1, chi + ': stesso ordine e pezzo ancora a posto');
      for (const [w, h] of [[1100, 800], [375, 667], [1280, 800]]) { await p.setViewportSize({ width: w, height: h }); await p.waitForTimeout(400); await come('finestra ' + w + 'x' + h); }
      await p.evaluate(() => { for (const k of ['guarda', 'guarda', 'traccia', 'gioco-suoni-btn', 'tempo', 'piu', 'intero']) document.getElementById(k).click(); }); await come('opzioni');
      const altra = await p.context().newPage(); await altra.bringToFront(); await p.evaluate(() => { document.dispatchEvent(new Event('visibilitychange')); window.dispatchEvent(new Event('blur')); window.dispatchEvent(new Event('focus')); }); await p.bringToFront(); await altra.close(); await come('ritorno sulla scheda');
      await p.evaluate(() => { document.getElementById('cambia').click(); document.getElementById('continua').click(); }); await come('ritorno dalla scelta'); await chiudi(p, 'ordine fermo');
    },

    // L'archivio si riempie o torna scrivibile fra una ricarica e l'altra: vince sempre la copia più recente, mai una vecchia. 200 giri a 4 pezzi per caso.
    async ricariche() {
      const cambio = async (chi, primo, secondo) => {
        const uguali = (await Promise.all([0, 1, 2, 3, 4].map(async () => {
          const p = await apri({ devia: (u, r) => { if (/\/(mini|img)\/|\.woff2?$/.test(u.pathname)) { r.abort(); return true; } return false; } }); await p.addInitScript(() => { const vero = Storage.prototype.setItem; window.__pieno = false; Storage.prototype.setItem = function (k, v) { if (window.__pieno && /^puzzle-emergenze/.test(k)) throw new DOMException('pieno', 'QuotaExceededError'); return vero.call(this, k, v); }; }); let male = 0;
          const nuova = async (pieno) => { await p.evaluate((x) => { window.__pieno = x; document.getElementById('cambia').click(); }, pieno); await inizia(p, 0, 4); return (await tutti(p)).join(); };
          const ricarica = async () => { await p.reload({ waitUntil: 'domcontentloaded' }); await p.waitForSelector('#scene button'); await p.waitForSelector('#gioco-barra'); };
          await ricarica();
          for (let i = 0; i < 40; i++) { await nuova(primo); const prima = await nuova(secondo); await ricarica(); if (await nuova(secondo) === prima) male++; }
          await chiudi(p, chi); return male;
        }))).reduce((a, x) => a + x, 0);
        ok(!uguali, chi + ', 200 ricariche a 4 pezzi: ripetizioni ' + uguali);
      };
      await cambio('archivio che si riempie', false, true); await cambio('archivio che torna scrivibile', true, false);
    },

    // Schermo girato con un pezzo scelto: il pezzo resta in vista; il suggerimento lo ritrova anche da un'altra pagina del vassoio
    async gira() {
      const p = await apri({ w: 1180, h: 820 }); await inizia(p, 2, 64);
      const scelto = () => p.evaluate(() => { const q = document.querySelector('.pz-scelto'); return q ? q.dataset.pezzo : null; });
      for (const quale of ['lastElementChild', 'firstElementChild']) {
        await p.setViewportSize({ width: 1180, height: 820 }); await p.waitForTimeout(400);
        const id = await p.evaluate((k) => { const q = document.getElementById('vassoio')[k]; if (q.getAttribute('aria-pressed') !== 'true') q.click(); return q.dataset.pezzo; }, quale);
        for (const [w, h] of [[820, 1180], [360, 740], [1920, 1080]]) { await p.setViewportSize({ width: w, height: h }); await p.waitForTimeout(400); ok(await scelto() === id, 'schermo a ' + w + 'x' + h + ': il pezzo scelto resta in vista'); }
        await p.evaluate(() => { const d = document.getElementById('dopo'); (d.disabled ? document.getElementById('prima') : d).click(); }); ok(await scelto() === null, 'altra pagina del vassoio'); await p.evaluate(() => document.getElementById('aiuto').click()); ok(await scelto() === id, 'il suggerimento riporta al pezzo scelto');
      }
      await chiudi(p, 'schermo girato');
    },

    // Filtro per tema: facoltativo, con mouse, dito e tastiera; senza gruppi la pagina resta l'elenco semplice
    async temi() {
      const vede = (p) => p.evaluate(() => { const E = window.PUZZLE_ENTE, v = [...document.querySelectorAll('.pz-scena')], m = v.map((b, i) => b.offsetWidth ? i : -1).filter((i) => i >= 0), t = document.querySelector('.pz-tema[aria-pressed="true"]'), s = v.findIndex((b) => b.getAttribute('aria-pressed') === 'true'); return { tema: t && t.dataset.tema, accesi: document.querySelectorAll('.pz-tema[aria-pressed="true"]').length, n: m.length, giuste: !t || m.every((i) => !t.dataset.tema || E.scene[i].gruppo === t.dataset.tema), scelte: document.querySelectorAll('.pz-scena[aria-pressed="true"]').length, inVista: m.includes(s), titolo: E.scene[s].titolo, stato: document.getElementById('temi-stato').textContent, nascosto: document.getElementById('temi').hidden }; });
      let p = await apri(); const E = await p.evaluate(() => ({ gruppi: window.PUZZLE_ENTE.gruppi || null, scene: window.PUZZLE_ENTE.scene.map((s) => s.gruppo || '') }));
      if (E.gruppi) {
        ok(new Set(E.gruppi.map((g) => g.id)).size === E.gruppi.length && E.gruppi.every((g) => g.titolo && E.scene.includes(g.id)) && E.scene.every((g) => E.gruppi.some((x) => x.id === g)), 'temi: ogni scena ha un tema e ogni tema ha almeno una scena');
        let v = await vede(p); ok(v.tema === '' && v.n === E.scene.length && !v.nascosto, 'temi: si parte con tutte le scene');
        for (const g of E.gruppi) {
          await p.click('.pz-tema[data-tema="' + g.id + '"]'); v = await vede(p);
          ok(v.tema === g.id && v.accesi === 1 && v.giuste && v.n === E.scene.filter((x) => x === g.id).length, 'tema ' + g.id + ': solo le sue scene ' + JSON.stringify(v)); ok(v.scelte === 1 && v.inVista, 'tema ' + g.id + ': la scena scelta è fra quelle in vista');
          ok(v.stato.indexOf(g.titolo + ': ' + v.n + ' immagin') === 0 && v.stato.includes(v.titolo) && await p.getAttribute('#temi-stato', 'role') === 'status', 'tema ' + g.id + ': stato annunciato «' + v.stato + '»');
        }
        await p.evaluate(() => { const v = [...document.querySelectorAll('.pz-scena')].filter((b) => b.offsetWidth); v[v.length - 1].click(); }); v = await vede(p); ok(v.stato.endsWith('Scelta: ' + v.titolo + '.') && v.inVista, 'temi: lo stato segue la scena toccata «' + v.stato + '»');
        // «Un'altra immagine» resta nel tema e fa tutto il giro
        const u = E.gruppi[E.gruppi.length - 1].id, miei = E.scene.map((x, i) => x === u ? i : -1).filter((i) => i >= 0), giro = [];
        await p.evaluate(() => { document.querySelector('.pz-livello[data-livello="4"]').click(); document.getElementById('inizia').click(); }); await pronta(p);
        for (let i = 0; i <= miei.length; i++) {
          giro.push(await p.evaluate(() => window.PUZZLE_ENTE.scene.findIndex((s) => s.titolo === document.getElementById('quale').textContent)));
          await p.evaluate(() => { for (let k = 0; k < 4; k++) { const q = document.querySelector('.pz-pezzo'); if (q.getAttribute('aria-pressed') !== 'true') q.click(); document.querySelector('[data-cella="' + q.dataset.pezzo + '"]').click(); } }); await p.waitForSelector('#end:not([hidden])'); if (i < miei.length) { await p.click('#altra'); await pronta(p); }
        }
        ok(giro.every((x) => miei.includes(x)) && new Set(giro).size === miei.length && giro[0] === giro[miei.length], 'temi: «Un’altra immagine» gira solo nel tema ' + giro); await p.click('#fine-cambia'); v = await vede(p); ok(v.tema === u && v.inVista, 'temi: al ritorno il tema resta'); await chiudi(p, 'temi, mouse');
        // tastiera: si arriva con Tab, Invio e Spazio scelgono, il punto attivo si vede e non si perde
        p = await apri(); await p.focus('#scegli'); await p.keyboard.press('Tab'); const fuoco = () => p.evaluate(() => { const e = document.activeElement, s = getComputedStyle(e), q = s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) >= 2; return [e.dataset.tema, q || /[2-9]px/.test(s.boxShadow)]; });
        ok((await fuoco())[0] === '' && (await fuoco())[1], 'temi: Tab porta al primo pulsante, con il bordo visibile'); await p.keyboard.press('Tab'); await p.keyboard.press('Enter'); ok((await vede(p)).tema === E.gruppi[0].id && (await fuoco())[0] === E.gruppi[0].id, 'temi: Invio sceglie e il punto attivo resta'); await p.keyboard.press('Tab'); await p.keyboard.press('Space'); ok((await vede(p)).tema === E.gruppi[1].id, 'temi: Spazio sceglie');
        for (let i = 2; i < E.gruppi.length + 1; i++) await p.keyboard.press('Tab'); ok(await p.evaluate(() => document.activeElement.classList.contains('pz-scena') && document.activeElement.offsetWidth > 0), 'temi: dopo i pulsanti si passa alla prima scena in vista'); await chiudi(p, 'temi, tastiera');
        for (const [w, h] of [[320, 568], [393, 727], [1024, 768], [3840, 2160]]) { p = await apri({ w, h, dito: true }); const m = await p.evaluate(() => Math.min(...[...document.querySelectorAll('.pz-tema')].map((x) => { const r = x.getBoundingClientRect(); return r.right > innerWidth || r.left < 0 ? 0 : Math.min(r.width, r.height); }))); ok(m >= 44, 'temi a ' + w + ' px: pulsanti da ' + m + ' px'); await p.tap('.pz-tema >> nth=2'); v = await vede(p); ok(v.tema === E.gruppi[1].id && v.giuste && v.n < E.scene.length, 'temi a ' + w + ' px: il tocco sceglie'); await foto(p, 'temi-' + w); await p.tap('.pz-tema >> nth=0'); ok((await vede(p)).n === E.scene.length, 'temi a ' + w + ' px: «Tutte» le rimette'); await chiudi(p, 'temi a ' + w); }
      } else ok((await vede(p)).nascosto, 'pacchetto senza temi: nessun pulsante');
      // lo stesso pacchetto senza gruppi
      p = await apri({ devia: (u, r) => { if (!/ente\/pacchetto\.js$/.test(u.pathname)) return false; r.fetch().then(async (x) => r.fulfill({ response: x, body: await x.text() + '\ndelete window.PUZZLE_ENTE.gruppi; window.PUZZLE_ENTE.scene.forEach(function (s) { delete s.gruppo; });' })); return true; } });
      const v = await vede(p); ok(v.nascosto && v.tema === null && v.n === E.scene.length && await p.evaluate(() => document.getElementById('temi-stato').offsetWidth === 0), 'senza gruppi: elenco semplice, nessun pulsante né stato');
      await inizia(p, E.scene.length - 1, 4); await p.evaluate(() => { for (let k = 0; k < 4; k++) { const q = document.querySelector('.pz-pezzo'); if (q.getAttribute('aria-pressed') !== 'true') q.click(); document.querySelector('[data-cella="' + q.dataset.pezzo + '"]').click(); } }); await p.waitForSelector('#end:not([hidden])'); await p.click('#altra'); await pronta(p); ok(await p.evaluate(() => document.getElementById('quale').textContent === window.PUZZLE_ENTE.scene[0].titolo), 'senza gruppi: dopo l’ultima scena torna la prima'); await chiudi(p, 'senza gruppi');
    },

    // Scena che arriva tardi o non arriva
    async guasti() {
      const lenta = { devia: (u, r) => { if (/scene\/.*\.svg$/.test(u.pathname) && lenta.prima) { lenta.prima = false; setTimeout(() => r.continue().catch(() => 0), 700); return true; } return false; }, prima: true };
      let p = await apri(lenta); await p.evaluate(() => { document.querySelectorAll('.pz-scena')[0].click(); document.getElementById('inizia').click(); document.getElementById('cambia').click(); document.querySelectorAll('.pz-scena')[2].click(); document.querySelector('.pz-livello[data-livello="4"]').click(); document.getElementById('inizia').click(); });
      await pronta(p); await p.waitForTimeout(900); const t = await p.evaluate(() => [document.getElementById('quale').textContent, window.PUZZLE_ENTE.scene[2].titolo]); ok(t[0] === t[1] && (await tutti(p)).length === 4, 'scena in ritardo: resta la partita scelta per ultima'); await chiudi(p, 'scena in ritardo');
      const rotta = { guasta: true, devia: (u, r) => { if (/scene\/.*\.svg$/.test(u.pathname) && rotta.guasta) { r.abort(); return true; } return false; } };
      p = await apri(rotta); await p.evaluate(() => document.getElementById('inizia').click()); await p.waitForSelector('#game[data-stato="guasto"]'); ok(/non si è caricata/.test(await p.textContent('#carica')), 'scena mancante: messaggio chiaro'); rotta.guasta = false; await p.evaluate(() => document.getElementById('nuova').click()); await pronta(p); ok((await tutti(p)).length === 9, 'scena mancante: «Nuova partita» riprova'); await p.context().close();
    },
  };
  const nomi = Object.keys(gruppi).filter((g) => !SCELTI.length || SCELTI.includes(g));
  if (process.env.FOTO) fs.mkdirSync(process.env.FOTO, { recursive: true });
  for (const g of nomi) { const t = Date.now(), prima = falliti; try { await gruppi[g](); } catch (e) { ok(false, g + ': ' + e.message.split('\n')[0]); } console.log((falliti === prima ? 'ok  ' : 'NO  ') + g + ' (' + Math.round((Date.now() - t) / 1000) + ' s)'); }
  await b.close();
  console.log(falliti ? falliti + ' controlli falliti su ' + fatti : 'Puzzle delle emergenze: ' + fatti + ' controlli superati');
  process.exit(falliti ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
