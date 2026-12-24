// Anteprime del catalogo /stampa-3d/ (static/stampa-3d/img/*.webp), disegnate con la stessa vista della pagina.
//   node scripts/stampa-3d/anteprime.cjs [ID ...]      serve Playwright con Chromium
const http = require('http'), fs = require('fs'), path = require('path');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');
const radice = path.resolve(__dirname, '../..'), statici = path.join(radice, 'static');
const TIPI = { '.js': 'text/javascript', '.stl': 'model/stl' };
const voci = JSON.parse(execFileSync('python3', ['-c', `
import sys, json; sys.path.insert(0, ${JSON.stringify(__dirname)})
import genera
v = {}
for o, _, f in genera.pezzi(): v.setdefault(o["id"], [o["id"], f.name, o.get("scritte_z", 0), o.get("verso", "")])
print(json.dumps(list(v.values())))`]).toString()).filter(v => process.argv.length < 3 || process.argv.includes(v[0]));
(async () => {
  const s = http.createServer((q, r) => {
    if (q.url === '/') { r.setHeader('content-type', 'text/html'); return r.end('<body style="margin:0"><div id="v" style="width:960px;height:720px"></div>'); }
    const f = path.join(statici, path.normalize(decodeURIComponent(q.url.split('?')[0])));
    if (!f.startsWith(statici) || !fs.existsSync(f)) { r.statusCode = 404; return r.end(); }
    r.setHeader('content-type', TIPI[path.extname(f)] || 'application/octet-stream');
    fs.createReadStream(f).pipe(r);
  }).listen(0, '127.0.0.1');
  await new Promise(ok => s.once('listening', ok));
  const b = await chromium.launch({ args: ['--enable-unsafe-swiftshader', '--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 960, height: 720 } })).newPage();
  fs.mkdirSync(path.join(statici, 'stampa-3d/img'), { recursive: true });
  await p.goto(`http://127.0.0.1:${s.address().port}/`);
  for (const [id, file, z, verso] of voci) {
    const dati = await p.evaluate(async ([file, z, verso]) => {
      const m = await import('/stampa-3d/vista.js'), v = m.creaVista(document.getElementById('v'));
      v.mostra(await m.leggiStl('/stampa-3d/file/' + file), z, verso);
      await new Promise(ok => setTimeout(ok, 250));
      const url = document.querySelector('#v canvas').toDataURL('image/webp', 0.86);
      v.chiudi();
      return url;
    }, [file, z, verso]);
    fs.writeFileSync(path.join(statici, 'stampa-3d/img', id + '.webp'), Buffer.from(dati.split(',')[1], 'base64'));
  }
  await b.close(); s.close();
  console.log(voci.length + ' anteprime');
})().catch(e => { console.error(e); process.exit(1); });
