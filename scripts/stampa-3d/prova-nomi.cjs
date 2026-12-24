// Crea con nome.js, in Chromium, le targhette con incarico e nome: node prova-nomi.cjs CARTELLA (la usa genera.py --prova-nomi)
const http = require('http'), fs = require('fs'), path = require('path');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');
const statici = path.resolve(__dirname, '../../static'), dove = process.argv[2];
const NOMI = ['Io', 'Maria Rossi', "Niccolò D'Àngelò", 'Anna-Lùcia Q.', 'Jacqueline', 'Giovanbattista Bevilacqua', 'Maria Antonietta Della Valle', 'Mastrogiovannantonio', 'Pierfrancesco Quattrociocchi', 'Maria Antonietta Della Valle Castiglione'];
const oggetti = JSON.parse(execFileSync('python3', ['-c', `
import sys, json; sys.path.insert(0, ${JSON.stringify(__dirname)})
import genera
print(json.dumps([[o["id"], o["tipo"], o["scritte_z"], o["voci"]] for o in genera.DATI["oggetti"] if o.get("nome_facoltativo")]))`]).toString());
(async () => {
  const s = http.createServer((q, r) => {
    if (q.url === '/') { r.setHeader('content-type', 'text/html'); return r.end('<body>'); }
    const f = path.join(statici, path.normalize(q.url.split('?')[0]));
    if (!f.startsWith(statici) || !fs.existsSync(f)) { r.statusCode = 404; return r.end(); }
    r.setHeader('content-type', f.endsWith('.js') ? 'text/javascript' : 'application/octet-stream');
    fs.createReadStream(f).pipe(r);
  }).listen(0, '127.0.0.1');
  await new Promise(ok => s.once('listening', ok));
  const b = await chromium.launch({ args: ['--no-sandbox'] }), p = await b.newPage();
  await p.goto(`http://127.0.0.1:${s.address().port}/`);
  for (const [id, tipo, z, voci] of oggetti) for (const [i, voce] of voci.entries()) for (const nome of i % 6 ? [NOMI[i % NOMI.length]] : NOMI) {
    const r = await p.evaluate(async ([id, tipo, z, voce, nome]) => {
      const { leggiStl } = await import('/stampa-3d/vista.js'), n = await import('/stampa-3d/nome.js');
      const l = await (await fetch('/stampa-3d/lettere.json')).json(), ok = {};
      let v, righe; try { Object.assign(ok, n.prepara(tipo, voce, nome, l)); righe = ok.righe; v = n.scrivi(await leggiStl(`/stampa-3d/file/${id}${ok.base}`), z, righe, l); } catch (e) { return { errore: e.message }; }
      return { stl: btoa(Array.from(new Uint8Array(n.stl(v)), c => String.fromCharCode(c)).join('')), grande: ok.base.includes('grande'), righe: righe.map(r => r.t + ' ' + r.c.toFixed(1) + (r.stretta < 1 ? ' ×' + r.stretta.toFixed(2) : '')).join(' / ') };
    }, [id, tipo, z, voce, nome]);
    console.log(id, voce.join(' '), '|', nome, '|', r.errore || r.righe);
    if (r.errore) process.exitCode = 1;       // nessun nome di prova deve restare fuori
    if (r.stl) fs.writeFileSync(path.join(dove, `${id}__${String(i).padStart(2, '0')}-${NOMI.indexOf(nome)}${r.grande ? '-grande' : ''}.stl`), Buffer.from(r.stl, 'base64'));
  }
  await b.close(); s.close();
})().catch(e => { console.error(e); process.exit(1); });
