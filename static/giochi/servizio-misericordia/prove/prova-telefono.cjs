// Prova da telefono con Playwright, per Servizio ed Emergenza simulata (nata il 24/12/2026: dal cellulare non si riusciva a partire).
// La scheda iniziale scorre trascinando il dito; «Parti» è in vista appena si apre la pagina e porta ai controlli mancanti; in gioco nessun pulsante o riquadro copre frecce, freno e acceleratore.
// Uso: servire static/ (python3 -m http.server 8881 --bind 127.0.0.1) e lanciare: node prove/prova-telefono.cjs [indirizzo di /giochi/]
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
const BASE = process.argv[2] || 'http://127.0.0.1:8881/giochi/';
let falliti = 0; const ok = (c, m) => { console.log((c ? 'OK  ' : 'NO  ') + m); if (!c) falliti++; };
async function prova(b, gioco, w, h) {
  const nome = gioco + ' ' + w + 'x' + h + ': ';
  const page = await (await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, isMobile: true })).newPage();
  const errori = []; page.on('pageerror', (e) => errori.push(e.message));
  await page.goto(BASE + gioco + '-misericordia/index.html?senzawebgl'); await page.waitForSelector('#gioco[data-pronto="1"]');
  const go = page.locator('.sv-pannello .mc-btn-primario');
  ok(await go.evaluate((x) => { const r = x.getBoundingClientRect(); return !x.disabled && x.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)); }), nome + '«Parti» in vista e toccabile all’apertura');
  ok(/^Manca/.test(await page.locator('#sv-partenza').innerText()), nome + 'la scheda dice che cosa manca');
  // trascinamento vero col dito: la scheda deve scorrere
  const cd = await page.context().newCDPSession(page), dito = (type, y) => cd.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: w / 2, y }] });
  const y0 = Math.round(h * 0.55), scorso = () => page.evaluate(() => document.querySelector('.mc-pannello').scrollTop), s0 = await scorso();
  await dito('touchStart', y0); for (let y = y0 - 10; y > y0 - 110; y -= 10) { await dito('touchMove', y); await page.waitForTimeout(16); } await dito('touchEnd'); await page.waitForTimeout(500);
  const s1 = await scorso(); ok(s1 > s0 + 40, nome + 'la scheda scorre col dito (' + Math.round(s1 - s0) + ' px)');
  let giri = 0;
  for (; giri < 9; giri++) {
    await go.tap(); await page.waitForTimeout(150); if (!(await go.count())) break;
    const id = await page.evaluate(() => document.activeElement.id); if (!id) break;
    await page.locator('#' + id).tap();
  }
  ok(giri > 0 && !(await go.count()), nome + 'partenza seguendo solo «Parti» (' + giri + ' controlli)');
  const coperti = () => page.evaluate(() => ['acc', 'freno', 'sx', 'dx'].filter((k) => { const t = document.querySelector('.mc-tp-' + k), r = t.getBoundingClientRect(); return ![.2, .5, .8].every((a) => [.2, .5, .8].every((d) => document.elementFromPoint(r.left + r.width * a, r.top + r.height * d) === t)); }).join(' '));
  await page.evaluate(() => document.querySelectorAll('.mc-pulsanti .btn').forEach((x) => { x.hidden = false; }));
  await page.waitForTimeout(300); let c = await coperti(); ok(!c, nome + 'comandi di guida liberi' + (c ? ', coperti: ' + c : ''));
  await page.evaluate(() => { document.querySelector('.mc-radio').hidden = false; }); c = await coperti(); ok(!c, nome + 'liberi anche con la radio aperta' + (c ? ', coperti: ' + c : ''));
  ok(!errori.length, nome + 'nessun errore ' + errori.join(' | ')); await page.close();
}
(async () => {
  const b = await chromium.launch();
  for (const g of ['servizio', 'emergenza']) for (const [w, h] of [[320, 384], [320, 568], [768, 1024], [1920, 1080], [360, 600], [412, 746], [512, 384], [568, 300], [780, 330], [1024, 700]]) await prova(b, g, w, h);
  await b.close(); console.log(falliti ? 'ESITO: ' + falliti + ' da rivedere' : 'ESITO: tutto a posto'); process.exit(falliti ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
