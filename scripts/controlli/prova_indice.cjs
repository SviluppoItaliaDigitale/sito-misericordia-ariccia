// prova_indice.cjs CARTELLA [CARTELLA_DI_PRIMA] : la ricerca legge sempre il sito di adesso e trova le parole scritte nelle pagine.
// Nata il 1/1/2027: l'indice si poteva tenere un giorno e un telefono cercava nella copia vecchia («puzzle» dava solo la privacy).
// Lo stesso browser, con il service worker attivo: indice vecchio già in memoria, poi sito nuovo, poi senza rete, poi di nuovo in rete.
// Con CARTELLA_DI_PRIMA (il sito costruito dalla versione precedente) prova anche il passaggio vero da quella versione a questa.
// Uso: node scripts/controlli/prova_indice.cjs public
const {chromium}=require(process.env.PLAYWRIGHT || 'playwright'), http=require('http'), fs=require('fs'), path=require('path');
const QUI=path.resolve(process.argv[2]), PRIMA=process.argv[3]&&path.resolve(process.argv[3]); let ko=0,n=0;
const ok=(t,v,d='')=>{ n++; if(!v) ko++; if(!v||process.env.TUTTO) console.log((v?'ok  ':'KO  ')+t+(d!==''?'  ['+d+']':'')); };
const TIPI={html:'text/html; charset=utf-8',js:'text/javascript',css:'text/css',json:'application/json',svg:'image/svg+xml',webmanifest:'application/manifest+json'};
const vero=JSON.parse(fs.readFileSync(path.join(QUI,'ricerca.json'),'utf8')), vecchio=JSON.stringify(vero.filter(v=>!/^\/(giochi|abili|news)\//.test(v.u)));
// il server: «radice» è il sito servito, «indice» che cosa risponde per l'indice; le intestazioni restano quelle sbagliate di prima
const s={radice:QUI,indice:'vero',chieste:0,porta:0};
const srv=http.createServer((q,r)=>{ if(s.spento) return q.socket.destroy(); let u=decodeURIComponent(q.url.split('?')[0]); if(u.endsWith('/')) u+='index.html'; const f=path.join(s.radice,u), e=path.extname(f).slice(1);
 if(/\/(ricerca|index)\.json$/.test(u)&&u.split('/').length===2){ s.chieste++; if(s.indice==='503'){ r.writeHead(503); return r.end('occupato'); }
  const c=s.indice==='vecchio'?Buffer.from(vecchio):fs.existsSync(f)?fs.readFileSync(f):null; if(!c){ r.writeHead(404); return r.end(); }
  const tag='"'+c.length+'"'; if(q.headers['if-none-match']===tag){ s.uguali=(s.uguali||0)+1; r.writeHead(304,{'Cache-Control':'public, max-age=86400',ETag:tag}); return r.end(); }
  r.writeHead(200,{'Content-Type':TIPI.json,'Cache-Control':'public, max-age=86400',ETag:tag}); return r.end(c); }
 if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){ r.writeHead(404,{'Content-Type':TIPI.html}); return r.end('no'); }
 r.writeHead(200,{'Content-Type':TIPI[e]||'application/octet-stream','Cache-Control':'no-cache'}); fs.createReadStream(f).pipe(r); });
(async()=>{ await new Promise(f=>srv.listen(0,'127.0.0.1',f)); const B='http://localhost:'+srv.address().port; const b=await chromium.launch();
 const nuovo=()=>b.newContext({viewport:{width:412,height:915},hasTouch:true,isMobile:true});
 const apri=async(c,u)=>{ const p=await c.newPage(); p.err=[]; p.on('pageerror',e=>p.err.push(e.message)); await p.goto(B+u,{waitUntil:'load'}); await p.locator('[data-cerca-apri]:visible').first().tap(); return p; };
 const cerca=async(p,q)=>{ await p.locator('#cerca-input').fill(q); await p.waitForTimeout(260); await p.waitForFunction(()=>!/Cerco nel sito|Searching/.test(document.querySelector('#cerca-risultati').textContent+(document.querySelector('#cerca-stato')||{textContent:''}).textContent),null,{timeout:15000}); return p.locator('.cerca-ris').evaluateAll(a=>a.map(x=>new URL(x.href).pathname)); };
 const stato=p=>p.locator('#cerca-stato').innerText().catch(()=>''), swPronto=async p=>{ await p.evaluate(()=>navigator.serviceWorker.ready); await p.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:15000}); };
 const notizia=vero.filter(v=>v.d&&v.u!=='/news/').sort((a,c)=>c.d.localeCompare(a.d))[0];
 const PAROLE=[['puzzle','/giochi/primaria/puzzle-emergenze/'],['Puzzle delle emergenze','/giochi/primaria/puzzle-emergenze/'],['ambulanza','/giochi/in-ambulanza/'],['trasporto','/richiedi-trasporto/'],['volontari','/diventa-volontario/'],['opere','/giochi/opere-di-misericordia/'],['DAE',''],['contatti','/contatti/'],[notizia.t,notizia.u]];
 const tutte=async(p,t)=>{ for(const [q,u] of PAROLE){ const v=await cerca(p,q); ok(t+' «'+q+'»', v.length>0&&(!u||v.includes(u)), v.slice(0,4).join(' ')); } };

 // 1. lo stesso telefono: indice vecchio in memoria, con il service worker attivo; poi il sito si aggiorna
 { const c=await nuovo(); s.radice=PRIMA||QUI; s.indice='vecchio'; let p=await apri(c,'/'); await cerca(p,'puzzle'); await swPronto(p); await p.reload({waitUntil:'load'}); await p.locator('[data-cerca-apri]:visible').first().tap();
  const v0=await cerca(p,'puzzle'); ok('preparazione: la copia vecchia non ha il puzzle', !v0.includes('/giochi/primaria/puzzle-emergenze/')); await p.close();
  s.radice=QUI; s.indice='vero'; for(const u of ['/','/giochi/','/news/','/contatti/','/dossier/primo-soccorso/']){ p=await apri(c,u); await tutte(p,'dopo l’aggiornamento, da '+u); ok(u+' nessun avviso con la rete', !/senza rete/.test(await stato(p))); ok(u+' nessun errore', !p.err.length, p.err.join()); await p.close(); }
  const a=s.uguali||0; p=await apri(c,'/'); await cerca(p,'puzzle'); ok('indice uguale: il sito risponde «non è cambiato», non si riscarica', s.uguali>a); await swPronto(p); await p.reload({waitUntil:'load'}); await p.locator('[data-cerca-apri]:visible').first().tap(); await cerca(p,'puzzle'); await p.waitForTimeout(400); await p.close();
  // 2. senza rete: l'ultima copia, e lo si dice; poi la rete torna
  s.spento=true; srv.closeIdleConnections(); await c.setOffline(true); p=await c.newPage(); // spento davvero: non tutti i Chromium staccano la rete anche al service worker
  await p.goto(B+'/',{waitUntil:'load'}).catch(()=>{}); await p.locator('[data-cerca-apri]:visible').first().tap(); const v=await cerca(p,'puzzle');
  ok('senza rete trova nella copia salvata', v.includes('/giochi/primaria/puzzle-emergenze/'), v.length); ok('senza rete lo dice', /Sei senza rete/.test(await stato(p)), await stato(p));
  s.spento=false; await c.setOffline(false); await p.waitForFunction(()=>!/senza rete/.test(document.querySelector('#cerca-stato').textContent),null,{timeout:8000}).catch(()=>{}); ok('tornata la rete l’avviso sparisce', !/senza rete/.test(await stato(p))&&(await cerca(p,'puzzle')).length>0, await stato(p)); await c.close(); }

 // 3. il server rifiuta: si riprova da soli, poi un messaggio con «Riprova», mai «Nessun risultato»
 { const c=await nuovo(); s.indice='503'; let p=await apri(c,'/'); setTimeout(()=>{s.indice='vero'},500); await p.locator('#cerca-input').fill('puzzle'); await p.locator('.cerca-ris').first().waitFor({timeout:9000}).catch(()=>{}); ok('un rifiuto passeggero non si vede', await p.locator('.cerca-ris').count()>0); await p.close();
  const c2=await nuovo(); s.indice='503'; p=await apri(c2,'/'); await p.locator('#cerca-input').fill('puzzle'); await p.locator('.cerca-altri').waitFor({timeout:12000}).catch(()=>{}); const t=await p.locator('#cerca-risultati').innerText(); ok('server guasto: lo dice', /La ricerca non risponde/.test(t)&&!/Nessun risultato/.test(t), t); s.indice='vero'; await p.locator('.cerca-altri').tap(); await p.locator('.cerca-ris').first().waitFor({timeout:9000}).catch(()=>{}); ok('«Riprova» funziona', await p.locator('.cerca-ris').count()>0); await c.close(); await c2.close(); }

 // 3b. la stessa scheda, senza ricaricare né chiudere la ricerca: il sito pubblica una versione nuova, poi il server si guasta
 { const c=await nuovo(); s.indice='vecchio'; const p=await apri(c,'/'); ok('stessa scheda: prima il puzzle non c’è', !(await cerca(p,'puzzle')).includes('/giochi/primaria/puzzle-emergenze/')); s.indice='vero'; ok('stessa scheda: la ricerca subito dopo trova la versione nuova', (await cerca(p,'puzzle delle emergenze')).includes('/giochi/primaria/puzzle-emergenze/'));
  const a=s.chieste; await p.locator('#cerca-input').fill(''); await p.locator('#cerca-input').pressSequentially('trasporto',{delay:40}); await p.waitForTimeout(700); ok('scrivendo di seguito bastano una o due domande al sito', s.chieste-a<=2&&s.chieste>a, s.chieste-a);
  s.indice='503'; await p.locator('#cerca-input').fill('ambulanza'); await p.locator('#cerca-risultati .cerca-altri').filter({hasText:'Riprova'}).waitFor({timeout:12000}).catch(()=>{}); ok('server guasto con l’indice già letto: errore chiaro, niente risultati vecchi', await p.locator('.cerca-ris').count()===0&&/non risponde/.test(await p.locator('#cerca-risultati').innerText()), (await p.locator('#cerca-risultati').innerText()).slice(0,80));
  s.indice='vero'; ok('poi la ricerca torna a funzionare', (await cerca(p,'ambulanza')).length>0); await p.locator('.cerca-chiudi').tap(); s.indice='vecchio'; await p.locator('[data-cerca-apri]:visible').first().tap(); await p.waitForTimeout(900); ok('riaprendo la finestra si ricontrolla', !(await cerca(p,'puzzle')).includes('/giochi/primaria/puzzle-emergenze/')); s.indice='vero'; ok('nessun errore nella stessa scheda', !p.err.length, p.err.join()); await c.close(); }

 // 4. parole prese dal testo vero delle pagine costruite: ogni pagina si trova con quattro parole di fila scritte a metà
 { const c=await nuovo(), p=await apri(c,'/'); const campione=vero.filter((v,i)=>!v.e&&v.x.split(' ').length>60&&i%9===0); let trovate=0; const perse=[];
  for(const v of campione){ const w=v.x.split(' '), m=Math.floor(w.length/2), q=w.slice(m,m+6).join(' '), r=await cerca(p,q); if(r.includes(v.u)) trovate++; else perse.push(v.u+' «'+q+'»'); }
  ok('testo intero: '+trovate+' pagine su '+campione.length+' trovate con una frase presa a metà', trovate>=campione.length*.9, perse.slice(0,8).join(' · ')); ok('campione abbastanza grande', campione.length>40, campione.length);
  for(const [q,u] of [['volontario','/diventa-volontario/'],['perche','' ],['perché',''],['trasporto dialisi','/trasporto-dializzati/'],['5x1000','/sostienici/'],['servizio civile','/servizio-civile/']]){ const r=await cerca(p,q); ok('«'+q+'»', r.length>0&&(!u||r.slice(0,5).includes(u)), r.slice(0,5).join(' ')); }
  ok('parola che non c’è: nessun risultato', (await cerca(p,'zzqxw')).length===0&&/Nessun risultato/.test(await p.locator('#cerca-risultati').innerText())); await cerca(p,'<img src=x onerror=alert(1)>'); ok('ciò che si scrive non diventa HTML', await p.locator('#cerca-risultati img').count()===0);
  await cerca(p,'ambulanza'); const prima=await p.locator('.cerca-ris').count(); await p.locator('.cerca-altri').tap(); ok('«Mostra altri risultati»', await p.locator('.cerca-ris').count()>prima, prima); ok('parole evidenziate', await p.locator('.cerca-ris mark').count()>5);
  ok('le parole cercate non si salvano', await p.evaluate(()=>!/ambulanza|zzqxw/.test(JSON.stringify({...localStorage})+JSON.stringify({...sessionStorage})+location.href))); ok('niente scorrimento di lato', await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)); ok('nessun errore', !p.err.length, p.err.join()); await c.close(); }
 { const c=await nuovo(), p=await apri(c,'/en/'); const r=await cerca(p,'volunteer'); ok('/en/ prima le pagine inglesi', r[0]&&r[0].startsWith('/en/'), r.slice(0,3).join(' ')); await c.close(); }
 await b.close(); srv.close(); console.log(vero.length+' pagine nell’indice · '+n+' prove · '+(ko?ko+' KO':'TUTTO OK')); process.exit(ko?1:0); })();
