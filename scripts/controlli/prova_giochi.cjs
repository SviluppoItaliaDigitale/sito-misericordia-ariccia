// prova_giochi.cjs BASE : la ricerca dei giochi in /giochi/ («Che gioco cerchi?», 1/1/2027), su telefono emulato e su computer.
// Controlla che ogni gioco presente in static/ sia nell'elenco (una volta sola, con un collegamento che risponde), le ricerche con parole
// di tutti i giorni, i filtri insieme, l'indirizzo, la tastiera, i bersagli di 44 px, lo scorrimento di lato e la pagina senza JavaScript.
// Uso: node scripts/controlli/prova_giochi.cjs http://localhost:8882   (serve il sito costruito)
const {chromium}=require(process.env.PLAYWRIGHT || 'playwright'), fs=require('fs'), path=require('path');
const B=process.argv[2], S=path.join(__dirname,'../../static'); let ko=0, n=0;
const ok=(t,v,d='')=>{ n++; if(!v) ko++; if(!v||process.env.TUTTO) console.log((v?'ok  ':'KO  ')+t+(d!==''?'  ['+d+']':'')); };
const figli=(c,salta=[])=>fs.readdirSync(path.join(S,c),{withFileTypes:true}).filter(x=>x.isDirectory()&&!salta.includes(x.name)&&fs.existsSync(path.join(S,c,x.name,'index.html'))).map(x=>'/'+c+x.name+'/');
const AREE=['infanzia','primaria','ragazzi'], GIOCHI=[...figli('giochi/',AREE),...AREE.flatMap(a=>figli('giochi/'+a+'/'))], SEMPLICI=figli('abili-a-proteggere/');
// la CSP vera del sito, anche se il server locale non la manda
const CSP=(fs.readFileSync(path.join(S,'.htaccess'),'utf8').match(/Content-Security-Policy "([^"]+)"/)||[])[1];
(async()=>{ const b=await chromium.launch();
 const nuova=async(w,h,opz={})=>{ const c=await b.newContext({viewport:{width:w,height:h},hasTouch:w<1000,isMobile:w<1000,reducedMotion:'reduce',...opz}); const p=await c.newPage(); p.err=[]; p.on('pageerror',e=>p.err.push(e.message)); p.on('console',m=>{if(/Content Security Policy/.test(m.text()))p.err.push(m.text())});
  await p.route('**/giochi/**',async r=>{ if(r.request().resourceType()!=='document') return r.continue(); const x=await r.fetch(); await r.fulfill({response:x,headers:{...x.headers(),'content-security-policy':CSP}}); }); return p; };
 const visti=p=>p.locator('.cg-voce').evaluateAll(a=>a.filter(x=>x.getClientRects().length).map(x=>x.querySelector('a').pathname));
 const cerca=async(p,q)=>{ await p.locator('#cg-campo').fill(q); await p.waitForTimeout(220); return visti(p); };
 const stato=p=>p.locator('.cg-stato').innerText();

 // 1. inventario: pagine presenti = schede, anche senza JavaScript
 { const p=await nuova(375,667,{javaScriptEnabled:false}); await p.goto(B+'/giochi/'); const v=await visti(p);
  ok('senza JavaScript: '+(GIOCHI.length+SEMPLICI.length)+' schede visibili', v.length===GIOCHI.length+SEMPLICI.length, v.length);
  ok('ogni gioco una volta sola', new Set(v).size===v.length); for(const u of [...GIOCHI,...SEMPLICI]) ok('in elenco '+u, v.includes(u));
  ok('senza JavaScript il modulo non si vede', !(await p.locator('#cg-campo').isVisible()));
  const schede=await p.locator('.cg-voce').evaluateAll(a=>a.map(x=>[x.querySelector('.cg-nome').textContent.trim(),x.querySelector('.cg-riga').textContent.trim(),x.querySelector('.cg-eta').textContent.trim(),x.querySelector('a').pathname,x.querySelector('img')&&new URL(x.querySelector('img').src).pathname]));
  for(const s of schede) ok('scheda completa '+s[3], s[0]&&s[1]&&s[2]&&s[4], s.slice(0,3).join(' | '));
  const urls=new Set([...v,...schede.map(s=>s[4]).filter(Boolean),...await p.locator('.vetrina a').evaluateAll(a=>a.filter(x=>x.host===location.host).map(x=>x.pathname))]);
  for(const u of urls){ const r=await p.request.get(B+u); ok('risponde '+u, r.status()===200, r.status()); } await p.context().close(); }

 // 2. larghezze, tocco, bersagli
 for(const [w,h] of [[320,568],[375,667],[768,1024],[1280,800],[1500,900],[1920,1080],[3840,2160]]){ const p=await nuova(w,h); await p.goto(B+'/giochi/'); await p.waitForTimeout(300); const t=w+' px ';
  const lato=()=>p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1), y=await p.locator('#cg-titolo').evaluate(e=>e.getBoundingClientRect().top/innerHeight);
  ok(t+'niente scorrimento di lato', await lato()); ok(t+'«Che gioco cerchi?» nella prima schermata', y<(w===320?1.15:1), y.toFixed(2)); ok(t+'elenco chiuso all’inizio', (await visti(p)).length===0);
  ok(t+'menu su una riga', w<1200||await p.evaluate(()=>[...document.querySelectorAll('.navbar-collapse .navbar-nav>li>a')].every(a=>a.getBoundingClientRect().height<46)&&document.querySelector('.navbar-collapse').getBoundingClientRect().right<=innerWidth));
  const tocca=l=>w<1000?l.tap():l.click();
  await tocca(p.locator('[data-prova="terremoto"]')); await p.waitForTimeout(150); const v=await visti(p); ok(t+'suggerimento: risultati', v.length>5&&v.includes('/giochi/infanzia/rifugio-tina/'), v.length);
  ok(t+'suggerimento: i risultati sono in vista', await p.locator('.cg-stato').evaluate(e=>{const r=e.getBoundingClientRect();return r.bottom<=innerHeight&&document.elementFromPoint(r.left+5,r.top+4)===e}));
  ok(t+'niente scorrimento di lato con i risultati', await lato());
  const piccoli=await p.evaluate(()=>[...document.querySelectorAll('.cg button, .cg select, .cg input, .cg-voce a')].filter(e=>{const r=e.getBoundingClientRect();return e.getClientRects().length&&(r.width<44||r.height<44)}).map(e=>e.className+e.textContent.trim().slice(0,20))); ok(t+'bersagli di almeno 44 px', !piccoli.length, piccoli.join());
  const fuori=await p.evaluate(()=>[...document.querySelectorAll('.cg-pannello *, .cg-voce *')].filter(e=>e.getClientRects().length&&!e.closest('select')&&(e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!=='inline')).map(e=>e.className||e.tagName).slice(0,5)); ok(t+'nessun testo fuori dal suo riquadro', !fuori.length, fuori.join());
  await p.locator('.cg-svuota').scrollIntoViewIfNeeded(); await tocca(p.locator('.cg-svuota')); await p.waitForTimeout(150); ok(t+'la × svuota e rimette il fuoco nel campo', await p.evaluate(()=>document.activeElement.id==='cg-campo'&&!document.activeElement.value));
  ok(t+'nessun errore, CSP compresa', !p.err.length, p.err.join()); await p.context().close(); }

 // 3. parole di tutti i giorni: [parola, gioco che deve esserci (il primo, se comincia con «1:»)]
 { const p=await nuova(1280,800); await p.goto(B+'/giochi/');
  for(const [q,...attesi] of [['terremoto','rifugio-tina','casa-che-trema'],['scossa','rifugio-tina','casa-che-trema'],['SCOSSE','rifugio-tina'],['ambulanza','1:/giochi/in-ambulanza/','mezzo-giusto'],['soccorso','salva-una-vita','cassetta-soccorso'],['112','numero-emergenza','primaria/chiamata-112','abili-a-proteggere/chiama-112','/giochi/chiamata-112/'],['telefono','numero-emergenza','primaria/chiamata-112'],['fuoco','brigata-anti-incendio','acqua-o-fuoco'],['incendi','brigata-anti-incendio','labirinto'],['incendio','brigata-anti-incendio'],['pompieri','mezzo-giusto'],
   ['zaino','zaino-emergenza','vesti-tina','zaino-facile'],['kit','zaino-emergenza'],['cuore','salva-una-vita'],['defibrillatore','salva-una-vita','puzzle-emergenze'],['puzzle','puzzle-emergenze','puzzle-scenari'],['memory','primaria/memory','memory-facile','memoria-sicurezza'],['alluvione','cosa-faccio-se','acqua-sale'],['pioggia','cielo-oggi'],['paura','mie-emozioni'],['bambini piccoli','tartaruga-saggia'],['guidare','servizio-misericordia'],['cane','animale-e-io'],['fake news','vero-o-bufala'],['triage','triage-start'],['gioco da tavolo','1:/giochi/primaria/giro-dell-emergenza/'],['città','1:/giochi/citta-dell-emergenza/'],['citta','1:/giochi/citta-dell-emergenza/'],
   ['un gioco sul terremoto','rifugio-tina'],['5 anni','rifugio-tina'],['terremoto 8 anni','cosa-faccio-se'],['teremoto','rifugio-tina'],['ambulansa','in-ambulanza'],['puzle','puzzle-emergenze'],['opere','1:/giochi/opere-di-misericordia/'],['antistress','oasi-calma'],['mosaico','oasi-calma']]){
   const v=await cerca(p,q); for(const a of attesi) ok('«'+q+'» trova '+a, a.startsWith('1:')?v[0]===a.slice(2):v.some(x=>x.includes(a)), v.length+', primo '+v[0]); }
  // collaudo del 1/1/2027: parole di tutti i giorni che trovano poco o niente se mancano i sinonimi
  const quanti=async q=>(await cerca(p,q)).length, conAnni=await quanti('12 anni'), tutti=GIOCHI.length+SEMPLICI.length;
  for(const q of ['giochi educativi','giochi didattici','giochi online gratis']) ok('«'+q+'» propone tutti i giochi', await quanti(q)===tutti);
  for(const q of ['bambini 12 anni','ragazzo di 12 anni']) ok('«'+q+'» come «12 anni»', conAnni>5&&await quanti(q)===conAnni, conAnni);
  ok('«bimbi» come «bambini»', await quanti('bimbi')>10&&await quanti('bimbi')===await quanti('bambini')); ok('«scuola media» come «medie»', await quanti('scuola media')>5&&await quanti('scuola media')===await quanti('medie'));
  ok('«droni» trova la città', (await cerca(p,'droni'))[0]==='/giochi/citta-dell-emergenza/'&&await quanti('droni')<6);
  for(const q of ['pronto soccorso','primo soccorso']) { const v=await cerca(p,q); ok('«'+q+'»: primo soccorso', v.length>4&&v.some(x=>x.includes('salva-una-vita'))&&v.some(x=>x.includes('cassetta-soccorso')), v.length+' '+v.slice(0,4)); }
  // età esatte: «Dagli 8 anni» e «Dai 14 anni» valgono anche per chi scrive l'età; gli adulti trovano i giochi adatti a loro
  { const ha=(v,g)=>v.some(x=>x.includes('/'+g+'/')), a7=await cerca(p,'7 anni'), a11=await cerca(p,'11 anni'), a25=await cerca(p,'25 anni');
   ok('«7 anni»: niente giochi dagli 8', a7.length>10&&!ha(a7,'giro-dell-emergenza')&&!ha(a7,'citta-dell-emergenza')&&a7.every(x=>x.includes('/primaria/')), a7.length);
   ok('«11 anni»: niente In ambulanza, sì gli altri', a11.length>15&&!ha(a11,'in-ambulanza')&&ha(a11,'giro-dell-emergenza')&&ha(a11,'salva-una-vita'), a11.length);
   ok('«25 anni»: i giochi per adulti', a25.length>5&&['in-ambulanza','salva-una-vita','servizio-misericordia','giochi/chiamata-112','citta-dell-emergenza'].every(g=>ha(a25,g))&&!a25.some(x=>x.includes('/infanzia/')), a25.length);
   ok('«14 anni» e «8 anni» compresi', ha(await cerca(p,'14 anni'),'in-ambulanza')&&ha(await cerca(p,'8 anni'),'giro-dell-emergenza'));
   await cerca(p,''); await p.locator('.cg-chi [data-eta="adulti"]').click(); ok('filtro Adulti come «25 anni»', JSON.stringify((await visti(p)).sort())===JSON.stringify(a25.sort())); await p.locator('.cg-chi [data-eta="adulti"]').click(); }
  ok('«5 anni» solo 3-6', (await cerca(p,'5 anni')).every(x=>x.startsWith('/giochi/infanzia/')));
  ok('annuncio con il numero giusto', await (async()=>{const v=await cerca(p,'zaino'),s=(await stato(p)).match(/\d+/g).map(Number);return s.reduce((a,c)=>a+c,0)===v.length})(), await stato(p)); ok('annuncio per i lettori di schermo', await p.locator('.cg-stato').getAttribute('aria-live')==='polite');
  ok('parole lontane: i più vicini', (await cerca(p,'terremoto dinosauro')).length>0&&/più vicini/.test(await stato(p)));
  ok('niente da trovare: messaggio e vie d’uscita', (await cerca(p,'xyzk')).length===0&&/Nessun gioco/.test(await stato(p))&&await p.locator('.cg-niente').isVisible());
  await p.locator('.cg-niente [data-cerca-apri]').click(); ok('da lì si apre la ricerca del sito', await p.locator('#cerca-input').isVisible()); await p.keyboard.press('Escape');
  await p.locator('.cg-niente .cg-azzera').click(); ok('«Ricomincia» azzera tutto', (await visti(p)).length===0&&!new URL(p.url()).search);
  ok('testo scritto mai letto come HTML', (await cerca(p,'<img src=x onerror=alert(1)>'))!==null&&await p.locator('.cg-stato img').count()===0);
  // 4. filtri insieme, indirizzo, ritorno
  await cerca(p,''); await p.locator('.cg-chi [data-eta="6-11"]').click(); const e1=await visti(p); ok('filtro età 6-11', e1.length>=15&&e1.every(x=>x.includes('/primaria/')||x.includes('citta-dell')), e1.length);
  await p.locator('#cg-tipo').selectOption('puzzle'); const e2=await visti(p); ok('età + tipo', e2.length>0&&e2.length<e1.length&&e2.every(x=>e1.includes(x)), e2.length);
  await p.locator('#cg-tema').selectOption('112'); const e3=await visti(p); ok('età + tipo + argomento', e3.length>0&&e3.length<e2.length&&e3.every(x=>e2.includes(x)), e3.length);
  ok('il numero nel menu è quello dei risultati', (await p.locator('#cg-tema option:checked').innerText()).endsWith('('+e3.length+')'));
  const e4=await cerca(p,'ambulanza'); ok('parola + tre filtri', e4.length===1&&e4[0].includes('puzzle-emergenze'), e4.join()); ok('tutto nell’indirizzo', new URL(p.url()).search==='?cerca=ambulanza&eta=6-11&tipo=puzzle&tema=112', p.url());
  const url=p.url(); await p.goto(B+e4[0]); await p.goBack(); await p.waitForTimeout(300); ok('tornando da un gioco la ricerca è com’era', JSON.stringify(await visti(p))===JSON.stringify(e4)); await p.goto('about:blank'); await p.goto(url); ok('l’indirizzo riapre la stessa ricerca', JSON.stringify(await visti(p))===JSON.stringify(e4));
  await p.locator('.cg-azioni .cg-azzera').click(); ok('«Azzera filtri»', (await visti(p)).length===0&&!new URL(p.url()).search&&await p.evaluate(()=>document.activeElement.id==='cg-campo'));
  await p.goto(B+'/giochi/?eta=boh&tipo=boh&tema=boh'); ok('valori sbagliati nell’indirizzo ignorati', (await visti(p)).length===0);
  await p.goto(B+'/giochi/?eta=semplici'); ok('filtro Attività semplici', (await visti(p)).length===SEMPLICI.length); await p.locator('.cg-chi [data-eta="semplici"]').click(); ok('ripremuto si toglie', (await visti(p)).length===0);
  await p.locator('.cg-tutti').click(); ok('«Mostra tutti»', (await visti(p)).length===GIOCHI.length+SEMPLICI.length);
  // 5. solo tastiera
  await p.goto(B+'/giochi/'); await p.locator('#cg-campo').focus(); await p.keyboard.type('zaino/'); await p.keyboard.press('Backspace'); await p.keyboard.press('Enter'); await p.waitForTimeout(200); ok('tastiera: Invio porta ai risultati', await p.evaluate(()=>document.activeElement.className==='cg-stato')); await p.keyboard.press('Tab'); ok('tastiera: Tab va al primo gioco', await p.evaluate(()=>!!document.activeElement.closest('.cg-voce')));
  await p.locator('.cg-chi [data-eta="3-6"]').focus(); await p.keyboard.press('Space'); ok('tastiera: Spazio sceglie l’età', await p.locator('.cg-chi [data-eta="3-6"]').getAttribute('aria-pressed')==='true'&&(await visti(p)).every(x=>x.includes('/infanzia/')));
  ok('nessun errore, CSP compresa', !p.err.length, p.err.join()); await p.context().close(); }

 // 6. come ci si arriva: menu, home, pagine inglesi
 for(const [w,h] of [[375,667],[1280,800]]){ const p=await nuova(w,h); await p.goto(B+'/'); if(w<1000){ await p.locator('.navbar-toggler').tap(); await p.waitForTimeout(500); }
  ok(w+' px: «Giochi» nel menu senza aprire altro', await p.locator((w<1000?'#menuMobile .offcanvas-body':'.navbar-collapse')+' > .navbar-nav > .nav-item > a[href$="giochi/"]').first().isVisible());
  await p.goto(B+'/'); ok(w+' px: home senza scorrimento di lato', await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)); await p.locator('.home-giochi a[href*="eta=3-6"]').click(); await p.waitForURL('**/giochi/?eta=3-6*'); await p.waitForTimeout(200); ok(w+' px: dalla home ai giochi 3-6 anni', (await visti(p)).length===figli('giochi/infanzia/').length); await p.context().close(); }
 { const p=await nuova(1280,800); await p.goto(B+'/en/'); ok('pagine inglesi: collegamento ai giochi', await p.locator('.navbar-collapse a[href$="giochi/"]').count()===1); await p.context().close(); }
 await b.close(); console.log(GIOCHI.length+' giochi, '+SEMPLICI.length+' attività semplici · '+n+' prove · '+(ko?ko+' KO':'TUTTO OK')); process.exit(ko?1:0); })();
