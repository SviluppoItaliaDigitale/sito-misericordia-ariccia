// Collaudo della stampa con lo stesso pacchetto del gioco; serve Playwright e pdfinfo (Poppler).
// Esempio: node prova-stampa.cjs http://127.0.0.1:8883/giochi/primaria/puzzle-emergenze/
const {chromium}=require(process.env.PLAYWRIGHT||'playwright');
const fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const assert=require('node:assert/strict'),{execFileSync}=require('node:child_process');
const URL_BASE=process.argv[2]||'http://127.0.0.1:8883/giochi/primaria/puzzle-emergenze/';
(async()=>{
 const b=await chromium.launch(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{});
 const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'puzzle-stampa-'));
 try{
  const c=await b.newContext({viewport:{width:1366,height:768},reducedMotion:'reduce'});
  await c.route('**/*',r=>{
   const u=new URL(r.request().url()), base=new URL(URL_BASE);
   if(u.host===base.host)return r.continue();
   if(u.host==='www.protezionecivilegenzano.it'||u.host==='www.misericordia-ariccia.it')
    return r.fetch({url:new URL(u.pathname,base).href}).then(x=>r.fulfill({response:x})).catch(()=>r.abort());
   return r.abort();
  });
  const p=await c.newPage(),errori=[];p.on('pageerror',e=>errori.push(e.message));
  await p.goto(URL_BASE);await p.waitForSelector('[data-livello]');
  const livelli=await p.locator('[data-livello]').evaluateAll(a=>a.map(e=>Number(e.dataset.livello)));
  const scene=await p.locator('[data-scena]').evaluateAll(a=>a.map(e=>e.dataset.scena));
  assert.equal(new Set(scene).size,scene.length);
  const apri=async(id,l)=>{
   await p.goto(new URL('stampa.html?id='+encodeURIComponent(id)+'&livello='+l,URL_BASE).href);
   await p.waitForFunction(()=>!document.getElementById('azione-stampa').disabled);
  };
  const contaPdf=async(num,nome)=>{
   await p.emulateMedia({media:'print'});
   assert(await p.locator('.foglio').evaluateAll(a=>a.every(e=>e.scrollHeight<=e.clientHeight+1&&e.scrollWidth<=e.clientWidth+1&&Math.abs(e.querySelector('.tavola').getBoundingClientRect().width-220*96/25.4)<1)));
   const f=path.join(tmp,nome+'.pdf');
   await p.pdf({path:f,preferCSSPageSize:true,printBackground:true});
   const info=execFileSync('pdfinfo',[f],{encoding:'utf8'});
   assert.match(info,new RegExp('Pages:\\s+'+num+'\\b'));
   assert.match(info,/Page size:\s+84[0-3]\.[\d]+ x 59[3-6]\.[\d]+ pts \(A4\)/);
   await p.emulateMedia({media:'screen'});
  };
  for(const id of scene){
   await apri(id,'tutti');
   assert.deepEqual(await p.locator('#livello-stampa option').evaluateAll(a=>a.slice(1).map(o=>Number(o.value))),livelli);
   assert.equal(await p.locator('.foglio').count(),livelli.length+1);
   const props=await p.locator('.foglio').evaluateAll(a=>a.map(e=>({grid:e.querySelector('.griglia path')?.getAttribute('d')||'',w:e.querySelector('.tavola img').naturalWidth,src:e.querySelector('.tavola img').getAttribute('src')})));
   assert.equal(props[0].grid,'');
   props.forEach((v,i)=>{assert(v.w>=1600&&v.src.includes('/'+id+'.svg?'));if(i)assert.equal((v.grid.match(/ M/g)||[]).length,2*(Math.sqrt(livelli[i-1])-1));});
   await contaPdf(livelli.length+1,id);
  }
  for(const l of livelli){await apri(scene[0],l);await contaPdf(2,'singolo-'+l);}
  for(const width of [390,1366,3840]){
   await p.setViewportSize({width,height:width===390?844:width===3840?2160:768});
   await apri(scene[0],livelli[livelli.length-1]);
   assert(await p.evaluate(()=>document.documentElement.scrollWidth===innerWidth));
   await p.evaluate(()=>{window.print=()=>window.__stampa=true});
   await p.locator('#azione-stampa').click();
   assert(await p.evaluate(()=>window.__stampa===true));
  }
  await p.locator('#scenario-stampa').selectOption(scene[scene.length-1]);
  await p.locator('#livello-stampa').selectOption('tutti');
  await p.waitForFunction(()=>!document.getElementById('azione-stampa').disabled);
  assert.equal(await p.locator('.foglio').count(),livelli.length+1);
  assert.equal(new URL(p.url()).searchParams.get('id'),scene[scene.length-1]);
  assert.equal(new URL(p.url()).searchParams.get('livello'),'tutti');
  await p.setViewportSize({width:1366,height:768});
  await p.goto(URL_BASE);await p.waitForSelector('[data-scena]');
  await p.locator('[data-scena="'+scene[0]+'"]').click();
  await p.locator('[data-livello="'+livelli[livelli.length-1]+'"]').click();
  await p.locator('[data-pz-stampa]').last().click();
  await p.waitForFunction(()=>!document.getElementById('azione-stampa').disabled);
  assert(new URL(p.url()).searchParams.get('id')===scene[0]);
  assert(new URL(p.url()).searchParams.get('livello')===String(livelli[livelli.length-1]));
  assert.deepEqual(errori,[]);
  console.log(scene.length+' scenari, '+livelli.length+' livelli, '+(scene.length*(livelli.length+1))+' fogli A4 e stampa per livello: PASS');
 }finally{await b.close();fs.rmSync(tmp,{recursive:true,force:true});}
})().catch(e=>{console.error(e);process.exit(1);});
