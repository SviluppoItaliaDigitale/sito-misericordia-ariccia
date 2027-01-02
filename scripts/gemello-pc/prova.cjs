// Apre ogni gioco importato con la Content-Security-Policy vera del sito, su PC e telefono, e preme «inizia»:
// si ferma per errori JavaScript, file mancanti, blocchi della CSP, richieste ad altri siti, pagina più larga dello schermo.
// Uso: PLAYWRIGHT=percorso/playwright node scripts/gemello-pc/prova.cjs CARTELLA_DEL_SITO_COSTRUITO
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright'), fs = require('fs'), path = require('path'), http = require('http');
const SITO = path.resolve(process.argv[2] || 'public'), GIOCHI = path.join(SITO, 'giochi');
const csp = fs.readFileSync(path.join(__dirname, '../../static/.htaccess'), 'utf8').match(/Content-Security-Policy "([^"]+)"/)[1];
const TIPI = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2' };
const server = http.createServer((q, r) => {
  let f = path.join(SITO, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(SITO)) { r.writeHead(403); return r.end(); }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': TIPI[path.extname(f)] || 'application/octet-stream', 'Content-Security-Policy': csp }); fs.createReadStream(f).pipe(r);
});
const pagine = ['citta-dell-emergenza'];
for (const fascia of ['infanzia', 'primaria', 'ragazzi']) { pagine.push(fascia); for (const d of fs.readdirSync(path.join(GIOCHI, fascia))) if (fs.existsSync(path.join(GIOCHI, fascia, d, 'index.html'))) pagine.push(fascia + '/' + d); }
pagine.push('../abili-a-proteggere'); for (const d of fs.readdirSync(path.join(SITO, 'abili-a-proteggere'))) if (fs.existsSync(path.join(SITO, 'abili-a-proteggere', d, 'index.html'))) pagine.push('../abili-a-proteggere/' + d);
server.listen(0, '127.0.0.1', async () => {
  const base = 'http://127.0.0.1:' + server.address().port, browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), coda = [...pagine]; let guasti = 0;
  const prova = async (p, largo, alto) => {
    const c = await browser.newContext({ viewport: { width: largo, height: alto }, hasTouch: true }), pg = await c.newPage(), e = new Set();
    pg.on('pageerror', (x) => e.add('JavaScript: ' + x.message)); pg.on('console', (m) => m.type() === 'error' && e.add(m.text().slice(0, 200)));
    pg.on('response', (x) => x.status() >= 400 && e.add(x.status() + ' ' + x.url())); pg.on('request', (x) => !x.url().startsWith(base) && !/^(data|blob):/.test(x.url()) && e.add('richiesta esterna ' + x.url()));
    await pg.goto(`${base}/giochi/${p}/`, { waitUntil: 'load', timeout: 120000 }); await pg.waitForTimeout(600);
    const via = pg.locator('main button:visible:not([class*="coach"]):not([class*="tts"]), main a.btn:visible').filter({ hasText: /^\s*(▶\s*)?(inizia|gioca|comincia|via|avvia|entra)/i }).first();
    if (!/^(infanzia|primaria|ragazzi|..\/abili-a-proteggere)$/.test(p) && await via.count()) { await via.click({ timeout: 30000 }).catch((x) => e.add('non si avvia: ' + x.message.split('\n')[0])); await pg.waitForTimeout(900); }
    if (/^(infanzia|primaria|ragazzi)$/.test(p)) {
      const senzaCopertina = await pg.locator('a.gioco-card').evaluateAll(schede => schede.filter(s => !s.querySelector('.mis-scheda-img img[src]')).map(s => s.querySelector('h2')?.textContent || s.getAttribute('href')));
      if (senzaCopertina.length) e.add('schede senza copertina: ' + senzaCopertina.join(', '));
    }
    const oltre = await pg.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (oltre > 1) e.add('pagina più larga dello schermo di ' + oltre + ' px');
    /* le domande escono a caso: si prova sempre la parola più lunga del quiz, che sul telefono usciva dallo schermo (31/12/2026) */
    const parola = await pg.evaluate(() => { const q = document.getElementById('question'); if (!q || !q.offsetWidth) return 0; const t = q.innerHTML; q.textContent = 'Codici colore (verde/giallo/arancione/rosso): chi li stabilisce?'; const o = document.documentElement.scrollWidth - innerWidth; q.innerHTML = t; return o; }); if (parola > 1) e.add('con una parola lunga la domanda esce dallo schermo di ' + parola + ' px');
    if (process.env.FOTO) await pg.screenshot({ path: path.join(process.env.FOTO, p.replace(/\W+/g, '_') + '-' + largo + '.png') });
    if (e.size) { guasti++; console.log(`::error::/giochi/${p}/ a ${largo} px: ${[...e].slice(0, 4).join(' | ')}`); } await c.close();
  };
  await Promise.all([0, 1, 2].map(async () => { while (coda.length) { const p = coda.shift(); await prova(p, 1366, 768); await prova(p, 390, 844); } }));
  console.log(guasti ? `❌ ${guasti} prove fallite` : `✅ ${pagine.length} pagine di gioco provate a 1366 e 390 px`); await browser.close(); server.close(); process.exit(guasti || pagine.length < 20 ? 1 : 0);
});
