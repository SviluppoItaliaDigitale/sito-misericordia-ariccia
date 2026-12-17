// prova-mezzi.cjs: costruisce in 3D ogni mezzo (di questa modalità e, se si passa un secondo file, di un'altra) e controlla che nessun pezzo
// resti fuori posto: ogni parte che non è una ruota deve stare dentro l'ingombro del mezzo e sopra i 15 cm da terra.
// Nasce il 17/12/2026: un commento aveva inghiottito la posizione del paraurti, rimasto sotto la scocca al centro del mezzo.
// Controlla anche le scritte (Alessandro, 17/12/2026: «Le scritte sulle vetture falle entrare tutte sulla vettura»): ognuna deve entrare nel suo
// spazio e non essere ridotta a meno del 70% della misura scelta nella livrea (sotto, va spostata o accorciata nei dati).
// Uso: servire static/ in locale (porta 8882, o un'altra con BASE) e lanciare: node prove/prova-mezzi.cjs [percorso di mezzi.json, più d'uno]
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
const BASE = process.env.BASE || 'http://127.0.0.1:8882';
const FILE = process.argv.slice(2).length ? process.argv.slice(2) : ['/giochi/servizio-misericordia/dati/mezzi.json', '/giochi/emergenza-misericordia/dati/mezzi.json'];
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] }); const p = await b.newPage(); const err = [];
  p.on('pageerror', (e) => err.push(e.message));
  await p.goto(BASE + '/giochi/motore-castelli/prova.html'); await p.waitForTimeout(800);
  const r = await p.evaluate(async (FILE) => {
    const THREE = await import('/giochi/motore-castelli/vendor/three.module.min.js');
    const { creaVeicolo3d, SCRITTE } = await import('/giochi/motore-castelli/js/veicolo3d.js');
    const out = [];
    for (const f of FILE) for (const m of (await (await fetch(f)).json()).mezzi) {
      const v = creaVeicolo3d(m, m.sagoma, null); v.gruppo.updateMatrixWorld(true);
      const W = m.larghezza / 2 + 0.35, L = m.lunghezza / 2 + 0.9, H = m.altezza + 1.2;
      v.gruppo.traverse((o) => {
        if (!o.isMesh) return;
        const bb = new THREE.Box3().setFromObject(o), c = bb.getCenter(new THREE.Vector3());
        const ruota = bb.max.y < 1.4 && Math.abs(Math.abs(c.x) - m.larghezza / 2) < 0.45 && bb.min.y < 0.12;
        if (ruota) return;
        if (bb.min.x < -W || bb.max.x > W || bb.min.z < -L || bb.max.z > L || bb.max.y > H) out.push(m.id + ': pezzo fuori ingombro, centro ' + c.toArray().map((n) => n.toFixed(2)).join(','));
        else if (c.y < 0.15) out.push(m.id + ': pezzo a terra, centro ' + c.toArray().map((n) => n.toFixed(2)).join(','));
      });
    }
    for (const sc of SCRITTE) {
      if (!sc.entra) out.push(sc.mezzo + ': scritta «' + sc.testo + '» (' + sc.dove + ') non entra: ' + sc.larghezza + ' px su ' + sc.spazio);
      else if (sc.font < sc.px * 0.7) out.push(sc.mezzo + ': scritta «' + sc.testo + '» (' + sc.dove + ') ridotta troppo per entrare: ' + sc.font + ' px invece di ' + sc.px);
    }
    console.log(JSON.stringify(SCRITTE.filter((x) => x.font < x.px)));
    return out;
  }, FILE);
  await b.close();
  for (const x of r.concat(err)) console.log('NO  ' + x);
  console.log(r.length || err.length ? 'ESITO: ' + (r.length + err.length) + ' da rivedere' : 'ESITO: tutto a posto'); process.exit(r.length || err.length ? 1 : 0);
})();
