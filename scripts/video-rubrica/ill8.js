// ===== Scene ridisegnate (23/12/2026) per ustioni, botti e freddo, dopo la revisione sanitaria e video:
// mani sempre a cinque dita, pellicola appoggiata, dito nel doppio sacchetto, ferita sulla mano,
// trasporto in orizzontale, testa coperta. Nomi «r-…»: i disegni degli altri video non cambiano. =====
const R8L='#b9825f', R8WHITE='#eef2f8';
// mano aperta, dita verso l'alto: pollice (due falangi) a sinistra, quattro dita separate
function r8hand(x,y,s,rot=0,o={}){
  const col=o.col||SK, lin=o.lin||R8L; ctx.save(); ctx.translate(x,y); ctx.rotate(rot); ctx.scale(o.flip?-s:s,s);
  const thumb=[[-42,44],[-94,4],[-112,-52]];
  ln(thumb,lin,44); ln(thumb,col,34);
  box(-69,-52,138,134,46,lin); box(-64,-47,128,124,42,col);
  [[-48,-158],[-16,-182],[16,-176],[48,-142]].forEach(([fx,ty])=>{ ln([[fx,-26],[fx,ty]],lin,32); ln([[fx,-26],[fx,ty]],col,25); });
  box(-58,-34,116,60,22,col);
  if(o.tips){ [[-48,-158],[-16,-182],[16,-176],[48,-142]].forEach(([fx,ty])=>ln([[fx,ty+34],[fx,ty]],o.tips,25)); ln([[-106,-34],[-112,-52]],o.tips,34); }
  ctx.restore();
}
// avambraccio orizzontale con la mano a destra
function r8forearm(y,o={}){ ln([[o.x0??-370,y],[-150,y]],o.sleeve||VS,112); ln([[-150,y],[215,y]],R8L,100); ln([[-150,y],[215,y]],SK,90); r8hand(268,y,.66,Math.PI/2,{flip:true}); }
// persona in piedi: piedi a (x,y), alta circa 300*s
function r8person(x,y,s,o={}){
  ctx.save(); ctx.translate(x,y); ctx.scale(s,s);
  ln([[-24,-120],[-28,-8]],PANT,34); ln([[24,-120],[28,-8]],PANT,34); box(-56,-16,44,22,9,'#1a1f36'); box(12,-16,44,22,9,'#1a1f36');
  box(-52,-236,104,126,28,o.shirt||VS);
  const L=o.L||[[-80,-168],[-92,-118]], R=o.R||[[80,-168],[92,-118]];
  ln([[-40,-214],...L],o.sleeve||o.shirt||VS,24); ln([[40,-214],...R],o.sleeve||o.shirt||VS,24);
  const h=(p,q,f)=>{ const e=p[p.length-1], d=p.length>1?p[p.length-2]:q, a=Math.atan2(e[1]-d[1],e[0]-d[0]); r8hand(e[0]+Math.cos(a)*16,e[1]+Math.sin(a)*16,.2,a+Math.PI/2,{flip:f}); };
  h(L,[-40,-214],false); h(R,[40,-214],true);
  head(0,-282,46,o.head||{mouth:'flat'});
  ctx.restore();
}
function r8flame(x,y,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); ctx.fillStyle=C.arancio; ctx.beginPath(); ctx.moveTo(0,-80); ctx.bezierCurveTo(20,-45,55,-30,48,20); ctx.bezierCurveTo(42,62,-42,62,-48,20); ctx.bezierCurveTo(-52,-10,-30,-20,-24,-45); ctx.bezierCurveTo(-8,-30,-8,-20,0,-18); ctx.bezierCurveTo(12,-38,6,-60,0,-80); ctx.fill(); fe(0,28,22,26,C.giallo); ctx.restore(); }
function r8label(t,x,y,size=28){ tx(t,x,y,size,'#fff','700'); }
function r8water(x,u){ for(let i=0;i<14;i++){ const yy=-140+((u*420+i*28)%220); fe(x+((i%3)-1)*12,yy,7,15,C.ciano); } }
// volto con la garza sulla guancia: sul viso niente pellicola
function r8face(x,y,s,a){ grp(x,y,s,a,()=>{ fc(0,0,150,C.tile); head(0,-10,92,{mouth:'flat'}); gauze(46,26,66,54); r8label('viso: solo garza',0,182,30); }); }
// pellicola appoggiata (un lembo, senza giri) sopra la sola ustione
function r8film(x,y,w,h){ ctx.save(); ctx.fillStyle='rgba(220,240,255,.42)'; rr(ctx,x-w/2,y-h/2,w,h,18); ctx.fill(); ctx.strokeStyle='#fff'; ctx.lineWidth=5; rr(ctx,x-w/2,y-h/2,w,h,18); ctx.stroke(); ln([[x-w/2+22,y+h/2-14],[x-w/2+64,y-h/2+14]],'rgba(255,255,255,.7)',5); ln([[x+10,y+h/2-14],[x+52,y-h/2+14]],'rgba(255,255,255,.7)',5); ctx.restore(); }

Object.assign(ILL,{
'r-fuoco'({u,A}){
  const tile=(x,a,name,fn)=>grp(x,20,1,a,()=>{ box(-103,-160,206,310,24,C.tile); fn(); r8label(name,0,188); });
  const fire=(dy=0)=>{ for(let i=0;i<3;i++){ const f=(u*2+i/3)%1; r8flame(-40+i*40,dy-f*40,.32*(1.2-f*.5)); } };
  const stand=()=>{ r8person(0,128,.8,{shirt:VS}); fire(10); };
  const down=(dx)=>{ ctx.save(); ctx.translate(dx+8,62); ctx.rotate(Math.PI/2); r8person(0,88,.56,{shirt:VS}); ctx.restore(); };
  tile(-336,clamp(A(.02)),'fermati',stand);
  tile(-112,A(.42),'sdraiati',()=>{ down(0); fire(20); });
  tile(112,A(.56),'rotola',()=>{ down(Math.sin(u*3)*12); arc(0,-20,60,-2.7,-.45,C.giallo,8); arrow(52,-48,58,-30,C.giallo,7); });
  tile(336,A(.82),'coperta',()=>{ down(0); box(-70,-10,140,135,30,C.arancio); for(let i=0;i<3;i++) box(-44+i*40,-10,16,135,0,'rgba(255,255,255,.25)'); });
},
'r-acqua'({u,p}){
  ctx.save(); ctx.translate(-80,0);
  ctx.strokeStyle='#cfd6e8'; ctx.lineWidth=34; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(-300,-240); ctx.lineTo(-60,-240); ctx.quadraticCurveTo(0,-240,0,-180); ctx.lineTo(0,-150); ctx.stroke(); box(-120,-290,70,34,10,'#cfd6e8');
  r8water(0,u); r8forearm(120,{x0:-290}); fe(0,100,70,30,'rgba(232,112,42,.55)');
  for(let i=0;i<5;i++){ const f=(u*1.6+i/5)%1; drop(-60+i*30+f*20,190+f*60,.35,`rgba(0,165,220,${1-f})`); }
  ctx.restore();
  timer(320,-110,120,p,Math.min(20,Math.floor(p*20)+1)+'′',{sub:'minuti'});
},
'r-anelli'({u,p,A}){
  if(p<.56){
    const off=clamp(A(.22));
    ln([[0,190],[0,330]],R8L,128); ln([[0,190],[0,330]],SK,118);
    r8hand(0,30,1.3,0);
    // anello sull'anulare, orologio e braccialetto al polso: salgono via
    ctx.save(); ctx.translate(0,-off*190); ctx.globalAlpha*=1-clamp((off-.6)*4); box(2,-132,40,20,8,C.giallo); ctx.restore();
    ctx.save(); ctx.translate(off*230,0); ctx.globalAlpha*=1-clamp((off-.6)*4); box(-70,156,140,38,12,'#1a1f36'); fc(0,175,36,'#cfd6e8'); ln([[0,175],[0,156]],C.navy,5); ln([[0,175],[14,175]],C.navy,5); for(let i=0;i<9;i++) fc(-60+i*15,230,10,C.giallo); ctx.restore();
    if(off>0){ arrow(260,-90,260,-210,C.giallo,10); arrow(130,175,260,175,C.giallo,10); }
    r8label('anello, orologio, braccialetto',0,-275,30);
  } else {
    r8forearm(60); box(-430,4,400,112,30,VSD); box(-90,10,190,100,24,VSD); fe(20,60,105,62,'rgba(232,112,42,.5)'); box(-40,26,100,70,18,VSD);
    r8label('vestito attaccato',0,-60,32);
    grp(20,-190,1,A(.7),()=>{ arrow(0,60,0,-60,C.giallo,12); vieto(0,0,100,1); });
    r8label('non staccarlo',0,200,36);
  }
},
'r-copri'({u,p,A}){
  r8forearm(70,{}); fe(10,70,90,36,'rgba(232,112,42,.6)');
  grp(10,70,1,A(.1),()=>r8film(0,0,230,120));
  grp(-220,-130,1,A(.45),()=>{ fc(0,0,100,C.tile); gauze(0,-6,120,90); r8label('garza',0,70,26); });
  grp(0,200,1,A(.2),()=>r8label('un lembo appoggiato, senza giri',0,0,32));
  r8face(230,-160,.62,A(.72));
},
'r-acqua-copri'({u,p,A}){
  if(p<.3){ ILL['r-acqua']({u,p:p/.3*.999,A}); return; }
  r8forearm(-70,{}); fe(10,-70,90,34,'rgba(232,112,42,.6)'); r8film(10,-70,230,116);
  r8label('pellicola o garza',0,-170,32);
  grp(-200,120,1,A(.4),()=>{ fc(0,0,130,C.tile); gauze(0,-10,150,110); r8label('garza pulita',0,86,26); });
  r8face(200,115,.68,A(.52));
},
'r-rimedi'({A}){
  const it=[[-330,.15,'ghiaccio',()=>cube(0,0,1.6,'#dff3fb')],[-110,.3,'burro',()=>{ box(-70,-40,140,80,14,'#f6e27a'); box(-80,-50,160,30,12,'#fff'); }],[110,.45,'olio',()=>bottle(0,10,.8,'#e0b84a','#fff')],[330,.6,'creme',()=>{ ctx.scale(.72,.72); ctx.rotate(-.5); box(-90,-30,170,60,20,'#fff'); box(80,-20,30,40,8,C.ciano); }]];
  it.forEach(([x,t,n,f])=>grp(x,-90,1,A(t),()=>{ fc(0,0,100,C.tile); ctx.save(); f(); ctx.restore(); vieto(0,0,90,A(t+.06)); r8label(n,0,140,30); }));
  grp(-90,165,1,A(.8),()=>{ fe(0,0,120,60,'#f3d4c0'); fc(-20,-10,36,'rgba(255,255,255,.75)'); fc(30,10,24,'rgba(255,255,255,.75)'); vieto(0,0,80,A(.86)); r8label('bolle: non bucarle',260,0,30); });
},
'r-caldo'({u,p}){ lying(-90,190,.82,{blanket:clamp(.55+p*.45),rise:Math.sin(u*2.4)*4}); ground(200); },
'r-telefono'({u,p}){ phone(0,0,1.05,{num:'112'.slice(0,Math.min(3,Math.floor(p*14))),ring:p>.25,u,label:' '}); },
'r-negozio'({A}){
  fc(-180,0,160,'#fff'); tx('CE',-180,10,130,C.navy,'800');
  grp(210,0,1,A(.55),()=>{ box(-160,-80,320,250,14,'#cfd6e8'); box(-185,-150,370,70,14,C.navy); tx('NEGOZIO',0,-113,42,'#fff','800'); for(let i=0;i<6;i++) box(-180+i*60,-84,60,44,14,i%2?'#fff':C.ciano);
    box(-130,-10,110,100,8,'#9fd8f0'); box(30,-10,90,180,8,'#24305c'); spunta(140,150,52,1); r8label('autorizzato',0,215,32); });
},
'r-inesploso'({u,A}){
  ground(200); ctx.save(); ctx.translate(-150,162); ctx.rotate(1.45); box(-34,-100,68,200,16,RED); box(-34,-50,68,22,0,'#fff'); ctx.restore(); ln([[-48,170],[0,140]],'#cfd6e8',7);
  grp(150,-60,1,A(.2),()=>{ ln([[150,-150],[60,-70]],VS,80); r8hand(0,0,.9,-2.3); });
  grp(150,-60,1,A(.35),()=>vieto(0,0,185,1));
},
'r-mano-ferita'({u,p,A}){
  ln([[-355,80],[-210,80]],VS,130); ln([[-210,80],[-120,80]],SK,118); r8hand(-30,80,1.2,Math.PI/2,{flip:true});
  const g=A(.2), pr=A(.45);
  if(g<.5){ fe(-20,80,46,28,RED); const f=(u*1.5)%1; drop(-20,180+f*60,.6,`rgba(217,71,61,${1-f})`); }
  if(g>0) grp(-20,80,1,g,()=>gauze(0,0,130,110));
  if(pr>0) grp(-10,-40+Math.sin(u*5)*5,1,pr,()=>{ const gr=ctx.createLinearGradient(150,-290,60,-140); gr.addColorStop(0,'rgba(0,165,220,0)'); gr.addColorStop(1,RS); ln([[140,-280],[20,-70]],gr,84); r8hand(0,0,.8,2.75); });
  if(pr>.5){ arrow(-200,-190,-200,-80,C.giallo,12); r8label('premi forte',-200,-230,34); }
},
'r-dito'({u,A}){
  // 3) sacchetto grande con acqua e ghiaccio
  const o=clamp(A(.45));
  if(o>0){ ctx.save(); ctx.globalAlpha*=o; box(-200,-150,400,390,46,'rgba(207,233,245,.28)'); box(-196,-60,392,296,40,'rgba(0,165,220,.45)'); box(-210,-168,420,30,12,'#fff');
    [[-145,0],[135,-10],[-140,120],[140,110],[-90,190],[40,195],[140,190]].forEach(([x,y],i)=>cube(x,y+Math.sin(u*2+i)*4,.9,'#e8f8ff')); ctx.restore(); }
  // 2) sacchetto piccolo chiuso, 1) dito avvolto nella garza
  grp(0,30,1,clamp(A(.25)),()=>{ box(-95,-115,190,240,26,'rgba(255,255,255,.3)'); sbox(-95,-115,190,240,26,'#fff',6); box(-103,-128,206,26,10,'#2fbf71'); });
  grp(0,40,1,clamp(.6+A(.06)),()=>{ ln([[0,-60],[0,70]],R8L,66); ln([[0,-60],[0,70]],SK,56); box(-46,-40,92,120,22,'#fff'); for(let i=0;i<4;i++) ln([[-44,-18+i*28],[44,-30+i*28]],'rgba(27,34,63,.2)',4); });
  r8label('garza bagnata, sacchetto chiuso',0,-240,30); if(o>0) r8label('fuori: acqua e ghiaccio',0,-200,30);
},
'r-occhio'({u,A}){
  eye(-190,60,1.25);
  grp(-190,-170,1,A(.15),()=>{ r8hand(0,0,.55,Math.PI); vieto(125,-30,48,1); });
  grp(220,-130,1,A(.62),()=>{ fc(0,0,115,C.tile); poly([[-30,20],[40,-55],[-6,30]],'#cfd6e8'); poly([[20,30],[55,5],[34,48]],'#aab3cc'); vieto(0,0,104,A(.68)); r8label('frammenti',0,142,28); });
  grp(220,150,1,A(.86),()=>{ fc(0,0,105,C.tile); phone(0,0,.38,{num:'112',ring:true,u,label:' '}); });
},
'r-bimbi'({u,A}){
  for(let i=0;i<3;i++){ const f=(u*.6+i/3)%1, x=170+i*110, y=-170+i*30; for(let j=0;j<12;j++){ const a=j/12*TAU; ln([[x+Math.cos(a)*f*20,y+Math.sin(a)*f*20],[x+Math.cos(a)*f*90,y+Math.sin(a)*f*90]],[C.giallo,C.ciano,C.arancio][i],5); } }
  ground(215); r8person(-160,210,1.15,{shirt:RS}); r8person(-320,210,.8,{shirt:'#f2a541',head:{mouth:'smile',hairCol:'#8a6a4a'}});
  const a=A(.5); if(a>0){ ctx.save(); ctx.globalAlpha*=clamp(a); arrow(10,120,180,120,C.giallo,8); arrow(180,120,10,120,C.giallo,8); r8label('lontani',95,165,34); ctx.restore(); }
},
'r-brividi'({u,A}){
  const j=Math.sin(u*40)*5, pale=A(.3)>.5;
  bust(0,190,.82,{jx:j,noArms:true,head:{mouth:'flat',pale},over(){ ln([[-122,-50],[-150,110],[20,60]],VSD,62); ln([[-122,-50],[-150,110],[20,60]],VS,54); r8hand(64,45,.42,1.2);
    ln([[122,-50],[150,150],[-20,115]],VSD,62); ln([[122,-50],[150,150],[-20,115]],VS,54); r8hand(-66,103,.42,-1.2,{flip:true}); }});
  snow(u,18); grp(270,-180,1,A(.15),()=>tx('brrr',0,0,56,'#fff','800'));
},
'r-riparo'({u,p,A}){
  snow(u,16); house(290,30,.85); ground(230,-440,440);
  const dx=-70+clamp(p)*90, bob=Math.sin(u*3)*3;
  ctx.save(); ctx.translate(dx,bob);
  r8person(-270,225,1.05,{shirt:RS,head:{mouth:'flat'},R:[[70,-150],[108,-134]],L:[[-20,-140],[60,-122]]});
  r8person(150,225,1.05,{shirt:RS,head:{mouth:'flat'},L:[[-70,-150],[-108,-134]],R:[[20,-140],[-60,-122]]});
  // persona distesa su una coperta tesa fra i due soccorritori
  ln([[-175,96],[55,96]],C.arancio,46); box(-150,40,200,52,24,'#e3e7f1'); fc(-170,58,30,SK); ctx.fillStyle=HAIR; ctx.beginPath(); ctx.arc(-170,58,32,Math.PI*.6,Math.PI*1.5); ctx.fill(); ln([[-178,50],[-166,50]],C.navy,4); box(50,56,34,34,8,'#1a1f36');
  ctx.restore();
  r8label('disteso, con delicatezza',-40,-130,32);
},
'r-coperta'({u,p,A}){
  ground(215,-440,440); box(-400,185,720,28,10,'#6b7491'); r8label('isolalo dal pavimento',-40,255,28);
  // vestiti bagnati tolti, a parte
  grp(385,110,1,clamp(.001+A(.12)),()=>{ box(-55,-30,110,90,20,'#55607f'); box(-80,-30,40,50,14,'#55607f'); box(40,-30,40,50,14,'#55607f'); for(let i=0;i<3;i++) drop(-30+i*30,85,.45,C.ciano); r8label('bagnati',0,-60,28); });
  const b=clamp(A(.36)), h=clamp(A(.55));
  // testa
  if(h>0){ ctx.save(); ctx.globalAlpha*=h; fc(-290,112,88,C.arancio); ctx.restore(); }
  fc(-285,120,56,SK); if(h<=0){ ctx.fillStyle=HAIR; ctx.beginPath(); ctx.arc(-285,120,58,Math.PI*.55,Math.PI*1.4); ctx.fill(); }
  ln([[-300,104],[-282,104]],C.navy,6); ln([[-262,104],[-250,108]],C.navy,6); ln([[-268,140],[-252,138]],C.navy,5);
  box(-232,105,450,80,32,'#e3e7f1'); box(200,130,110,55,14,PANT);
  if(b>0){ ctx.save(); ctx.beginPath(); ctx.rect(-240,0,600*b,230); ctx.clip(); box(-232,82,560,106,40,C.arancio); for(let i=0;i<5;i++) box(-180+i*110,82,22,106,0,'rgba(255,255,255,.25)'); ctx.restore(); }
  if(h>0){ ctx.save(); ctx.globalAlpha*=h; ctx.strokeStyle=C.arancio; ctx.lineWidth=34; ctx.lineCap='round'; ctx.beginPath(); ctx.arc(-285,120,68,Math.PI*.55,Math.PI*1.86); ctx.stroke(); r8label('testa coperta, viso libero',-250,-20,28); ctx.restore(); }
  grp(0,100,1,A(.85),()=>{ gauze(30,0,110,70,'#f6d7b0'); gauze(170,0,110,70,'#f6d7b0'); for(let i=0;i<3;i++) arc(30+i*70,-62,18,-2.4,-.7,C.arancio,6); r8label('panni tiepidi',100,-104,28); });
},
'r-tazza'({u,A}){
  grp(-150,20,1,clamp(.3+A(.05)*.7),()=>{ box(-90,-80,180,170,30,'#fff'); arc(100,0,40,-1.4,1.4,'#fff',16); box(-80,-70,160,30,10,'#8a5a3a'); for(let i=0;i<3;i++){ const f=(u*.7+i/3)%1; ctx.strokeStyle=`rgba(255,255,255,${1-f})`; ctx.lineWidth=6; ctx.beginPath(); ctx.moveTo(-40+i*40,-100-f*60); ctx.quadraticCurveTo(-20+i*40,-130-f*60,-40+i*40,-160-f*60); ctx.stroke(); }
    ln([[-280,170],[-170,70]],VS,80); r8hand(-100,30,.75,1.35,{flip:true}); r8label('calda e zuccherata',0,170,30); });
  grp(240,20,1,A(.75),()=>{ bottle(0,0,1.1,'#7a2f4a','#fff'); vieto(0,0,150,1); r8label('niente alcol',0,215,30); });
},
'r-gelo'({u,A}){
  ln([[-170,210],[-170,330]],R8L,110); ln([[-170,210],[-170,330]],SK,100);
  r8hand(-170,90,1.15,0,{tips:R8WHITE});
  grp(200,-130,1,A(.25),()=>{ fc(0,0,100,C.tile); arrow(-50,-18,50,-18,C.giallo,9); arrow(50,22,-50,22,C.giallo,9); vieto(0,0,90,1); r8label('strofinare',0,126,28); });
  grp(200,140,1,A(.45),()=>{ fc(0,0,100,C.tile); r8flame(0,6,.9); vieto(0,0,90,1); r8label('fuoco diretto',0,126,28); });
},
'r-persone'({u,A}){
  snow(u,24); ground(220);
  grp(-290,0,1,clamp(.55+A(.12)),()=>{ box(-110,120,220,26,8,'#6b7491'); ln([[-90,146],[-90,218]],'#6b7491',12); ln([[90,146],[90,218]],'#6b7491',12); r8person(0,215,1,{shirt:'#8a93b0',head:{mouth:'sad',hairCol:GRAYH,glasses:true},L:[[-68,-160],[-56,-122]],R:[[68,-160],[56,-122]]}); r8label('anziani soli',0,262,26); });
  grp(-40,0,1,A(.28),()=>{ r8person(0,215,.95,{shirt:'#55607f',head:{mouth:'flat',beard:true}}); box(-70,120,140,95,30,C.arancio); r8label('senza casa',0,262,26); });
  grp(190,0,1,A(.45),()=>{ bottle(0,110,1,'#7a2f4a','#fff'); r8label('ha bevuto',0,262,26); });
  grp(350,-90,1,A(.85),()=>phone(0,0,.62,{num:'112',ring:true,u,label:''}));
},
});
