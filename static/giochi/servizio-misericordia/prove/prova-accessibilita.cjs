// Prova di accessibilità con Playwright: Spazio sui pulsanti, Esc e Tab nei dialoghi, focus che torna al suo posto, tasti fermi con un pannello aperto, una sola regione di annuncio.
// Uso: servire static/ (python3 -m http.server 8881 --bind 127.0.0.1) e lanciare: node prove/prova-accessibilita.cjs [indirizzo della pagina]

const { chromium } = require('playwright');
const URL = (process.argv[2] || 'http://127.0.0.1:8881/giochi/servizio-misericordia/index.html') + '?senzawebgl';
let falliti = 0; const ok = (c, m) => { console.log((c ? 'OK  ' : 'NO  ') + m); if (!c) falliti++; };
(async () => {
  const b = await chromium.launch(); const page = await (await b.newContext({ viewport: { width: 1366, height: 768 } })).newPage();
  const errori = []; page.on('pageerror', e => errori.push(e.message)); page.on('console', m => { if (m.type() === 'error') errori.push(m.text()); });
  await page.goto(URL); await page.waitForSelector('#gioco[data-pronto="1"]');
  await page.evaluate(() => { const c=document.getElementById('sv-cint'); c.checked=true; c.dispatchEvent(new Event('change')); document.querySelectorAll('input[id^="sv-c-"][id$="-va"]').forEach(r => { r.checked = true; r.dispatchEvent(new Event('change')); }); });
  await page.click('.sv-pannello .mc-btn-primario'); await page.waitForTimeout(1200);
  ok(await page.evaluate(() => document.activeElement !== document.body), 'dopo «Parti» il focus non è perso: ' + await page.evaluate(() => document.activeElement.textContent.trim().slice(0,30)));
  // i servizi sono casuali: si va al primo obiettivo che ha un dialogo; un guasto lasciato passare nei controlli (pedana, DAE) fermerebbe il servizio al ritiro, come previsto dal gioco, e qui si toglie
  await page.evaluate(() => { const s = window.motoreCastelli.sim; s.flag.pedana = false; s.flag.dae = false; let j = s.iObj; while (j < s.obiettivi.length - 1 && !s.obiettivi[j].dialogo) j++; s.iObj = j; const o = s.obiettivi[j]; s.v.x = o.punto.x; s.v.z = o.punto.z; s.v.vel = 0; s.azione(); });
  await page.waitForSelector('.mc-pannello', { timeout: 3000 }).catch(() => {});
  ok(await page.evaluate(() => !!document.querySelector('.mc-pannello')), 'dialogo aperto');
  let fuori = 0; for (let i = 0; i < 15; i++) { await page.keyboard.press('Tab'); if (!(await page.evaluate(() => !!document.activeElement.closest('.mc-pannello')))) fuori++; }
  ok(fuori === 0, 'Tab resta nel dialogo (uscite: ' + fuori + ')');
  await page.keyboard.press('KeyR'); await page.keyboard.press('KeyH'); await page.waitForTimeout(150);
  { const r0 = await page.evaluate(() => document.querySelector('.mc-radio').hidden); ok(await page.evaluate((r0) => document.querySelector('.mc-radio').hidden === r0 && !window.motoreCastelli.sim.v.sirena, r0), 'R e H non agiscono con il dialogo aperto'); }
  await page.keyboard.press('Escape'); await page.waitForTimeout(150);
  ok(await page.evaluate(() => { const p = document.querySelector('.mc-pannello'); return p && !/pausa/i.test(p.getAttribute('aria-label')); }), 'Esc non sostituisce il dialogo');
  // completo il dialogo premendo Spazio sul primo pulsante finché il pannello si chiude
  for (let i = 0; i < 12 && await page.evaluate(() => !!document.querySelector('.mc-pannello')); i++) { await page.evaluate(() => document.querySelector('.mc-pannello button').focus()); await page.keyboard.press('Space'); await page.waitForTimeout(500); }
  ok(await page.evaluate(() => !document.querySelector('.mc-pannello')), 'dialogo completato con Spazio');
  await page.waitForTimeout(3500);
  ok(await page.evaluate(() => document.activeElement !== document.body), 'dopo il dialogo il focus torna su: ' + await page.evaluate(() => document.activeElement.tagName + ' ' + document.activeElement.textContent.trim().slice(0,30)));
  ok(await page.evaluate(() => ![...document.querySelectorAll('.mc-area > *')].some(e => e.hasAttribute('inert'))), 'sfondo non più inert');
  await page.keyboard.press('KeyP'); await page.waitForTimeout(200);
  ok(await page.evaluate(() => /pausa/i.test((document.querySelector('.mc-pannello')||{getAttribute:()=>''}).getAttribute('aria-label'))), 'P apre la pausa');
  await page.evaluate(() => document.querySelector('.mc-pannello .mc-btn-primario').focus()); await page.keyboard.press('Space'); await page.waitForTimeout(200);
  ok(await page.evaluate(() => !document.querySelector('.mc-pannello') && !window.motoreCastelli.sim.pausa), 'Spazio su «Riprendi» riprende');
  ok(await page.evaluate(() => document.activeElement !== document.body), 'dopo la pausa il focus non è perso');
  const live = await page.evaluate(() => [...document.querySelectorAll('[aria-live]:not([aria-live=off]),[role=status]')].map(e => e.className + ':' + getComputedStyle(e).display));
  ok(live.length === 1 && !/none/.test(live[0]), 'una sola regione di annuncio, sempre presente: ' + live.join(', '));
  ok(await page.evaluate(() => getComputedStyle(document.querySelector('.mc-pannelli')).display !== undefined), 'pannelli presenti');
  ok(errori.length === 0, 'nessun errore in console ' + errori.join(' | '));
  await b.close(); console.log(falliti ? "ESITO: " + falliti + " da rivedere" : "ESITO: tutto a posto"); process.exit(falliti ? 1 : 0);
})();
