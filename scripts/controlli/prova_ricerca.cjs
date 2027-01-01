// prova_ricerca.cjs BASE : la ricerca del sito aperta dal menu, dalla testata e con il tasto «/», su telefono emulato e su computer.
// Nata il 1/1/2027: con il menu aperto il campo perdeva il fuoco e sul telefono la tastiera non si apriva; i giochi mancavano dai risultati.
// La tastiera fisica del telefono non si può provare qui: si prova che il fuoco arrivi al campo dentro il tocco, condizione perché si apra.
// Uso: node scripts/controlli/prova_ricerca.cjs http://localhost:8882   (serve il sito costruito)
const {chromium}=require(process.env.PLAYWRIGHT || 'playwright'); const B=process.argv[2]; let ko=0;
const ok=(n,v,d='')=>{ if(!v) ko++; console.log((v?'ok  ':'KO  ')+n+(d?'  ['+d+']':'')); }, id=p=>p.evaluate(()=>document.activeElement.id||document.activeElement.className||document.activeElement.tagName);
(async()=>{ const b=await chromium.launch();
 const nuova=async(w,h,m)=>{const c=await b.newContext({viewport:{width:w,height:h},hasTouch:m,isMobile:m}); const p=await c.newPage(); p.err=[]; p.on('pageerror',e=>p.err.push(e.message)); return p;};
 const cerca=async(p,t,q,atteso)=>{ await p.locator('#cerca-input').fill(''); await p.keyboard.type(q); await p.waitForTimeout(350); await p.waitForFunction(()=>document.querySelectorAll('.cerca-ris').length>0,null,{timeout:8000}).catch(()=>{}); const h=await p.locator('.cerca-ris').evaluateAll(a=>a.map(x=>x.getAttribute('href'))); ok(t+': «'+q+'» trova '+atteso, h.some(x=>x.includes(atteso)), h.length+' risultati'); };
 for(const [w,h] of [[375,667],[393,852]]) for (const pag of ['/','/giochi/']){ const p=await nuova(w,h,true); await p.goto(B+pag,{waitUntil:'load'}); const t=w+' '+pag;
  await p.evaluate(()=>window.scrollTo(0,500)); await p.waitForTimeout(150); const y0=await p.evaluate(()=>scrollY);
  await p.locator('.navbar-toggler').tap(); await p.waitForTimeout(500);
  await p.evaluate(()=>{document.querySelector('.cerca-btn--mobile').addEventListener('click',()=>{window.__s=document.activeElement.id})});
  await p.locator('.cerca-btn--mobile').tap(); ok(t+' fuoco già dentro il tocco', await p.evaluate(()=>window.__s)==='cerca-input');
  await p.waitForTimeout(900); ok(t+' fuoco ancora sul campo a menu chiuso', await id(p)==='cerca-input', await id(p));
  ok(t+' menu chiuso, niente sfondo scuro rimasto', await p.evaluate(()=>!document.querySelector('.offcanvas.show')&&!document.querySelector('.offcanvas-backdrop')));
  await p.locator('.cerca-suggerimento').tap(); await p.locator('#cerca-input').tap(); ok(t+' toccando il campo il fuoco c’è', await id(p)==='cerca-input');
  const sopra=await p.evaluate(()=>{const r=document.querySelector('#cerca-input').getBoundingClientRect();return document.elementFromPoint(r.x+r.width/2,r.y+r.height/2).id}); ok(t+' niente copre il campo', sopra==='cerca-input',sopra);
  ok(t+' pulsante per chiudere tutto visibile', await p.evaluate(()=>{const c=document.querySelector('.cerca-chiudi').getBoundingClientRect(),x=document.querySelector('.cerca-box').getBoundingClientRect();return c.right<=x.right&&c.width>=44&&c.height>=44}));
  await cerca(p,t,'trasporto','/trasporto'); await cerca(p,t,'puzzle','puzzle');
  await p.locator('.cerca-chiudi').tap(); await p.waitForTimeout(200); ok(t+' chiusura: fuoco sul pulsante del menu', (await id(p)).includes('navbar-toggler'), await id(p));
  ok(t+' chiusura: la pagina non si è spostata', Math.abs(await p.evaluate(()=>scrollY)-y0)<3, y0+' → '+await p.evaluate(()=>scrollY));
  await p.evaluate(()=>window.scrollBy(0,300)); await p.waitForTimeout(150); ok(t+' la pagina scorre ancora', await p.evaluate(()=>getComputedStyle(document.documentElement).overflowY!=='hidden'&&getComputedStyle(document.body).overflowY!=='hidden'));
  await p.locator('.navbar-toggler').tap(); await p.waitForTimeout(500); ok(t+' il menu si riapre', await p.evaluate(()=>!!document.querySelector('.offcanvas.show'))); await p.keyboard.press('Escape'); await p.waitForTimeout(500); ok(t+' menu chiuso con Esc, fuoco sul suo pulsante', (await id(p)).includes('navbar-toggler'));
  ok(t+' nessun errore JavaScript', !p.err.length, p.err.join()); await p.context().close(); }
 { const p=await nuova(1280,800,false); await p.goto(B+'/',{waitUntil:'load'}); const btn=p.locator('.cerca-btn:not(.cerca-btn--mobile)'); await btn.click(); ok('1280 dalla testata', await id(p)==='cerca-input'); await cerca(p,'1280','trasporto','/trasporto'); await cerca(p,'1280','puzzle','puzzle');
  for(let i=0;i<40;i++) await p.keyboard.press('Tab'); ok('1280 Tab resta nella ricerca', await p.evaluate(()=>!!document.activeElement.closest('#cerca-overlay')));
  await p.keyboard.press('Escape'); ok('1280 Esc: fuoco sul pulsante Cerca', (await id(p)).includes('cerca-btn')); await p.evaluate(()=>document.activeElement.blur()); await p.keyboard.press('/'); ok('1280 tasto / apre la ricerca vuota o con il testo di prima', await id(p)==='cerca-input' && !(await p.locator('#cerca-input').inputValue()).includes('/'));
  await p.locator('#cerca-overlay').click({position:{x:5,y:5}}); ok('1280 tocco fuori chiude', !(await p.locator('#cerca-overlay').isVisible())); ok('1280 nessun errore', !p.err.length, p.err.join()); }
 { const p=await nuova(375,667,true); await p.goto(B+'/en/',{waitUntil:'load'}); await p.locator('.navbar-toggler').tap(); await p.waitForTimeout(500); await p.locator('.cerca-btn--mobile').tap(); await p.waitForTimeout(700); ok('375 /en/ fuoco sul campo', await id(p)==='cerca-input'); }
 await b.close(); console.log(ko?ko+' KO':'TUTTO OK'); process.exit(ko?1:0); })();
