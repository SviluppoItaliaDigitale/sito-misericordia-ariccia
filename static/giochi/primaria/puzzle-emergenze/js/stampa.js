/* Stampa dei puzzle: dipende soltanto dal pacchetto dell'ente e dalle scene SVG originali. */
(function () {
  'use strict';
  var LIVELLI = [
    {n:2,nome:'Facilissimo'}, {n:3,nome:'Facile'}, {n:4,nome:'Medio'},
    {n:6,nome:'Difficile'}, {n:8,nome:'Esperto'}
  ];
  var scenaSelettore = document.getElementById('scenario-stampa');
  // La pagina di gioco resta immutata nelle regole: i link leggono la scelta già esposta dal motore.
  if (!scenaSelettore) {
    Array.prototype.forEach.call(document.querySelectorAll('[data-pz-stampa]'), function (a) {
      a.addEventListener('click', function () {
        var s=document.querySelector('[data-scena][aria-pressed="true"]');
        var l=document.querySelector('[data-livello][aria-pressed="true"]');
        if (s && l) a.href='stampa.html?id='+encodeURIComponent(s.getAttribute('data-scena'))+'&livello='+encodeURIComponent(l.getAttribute('data-livello'));
      });
    });
    return;
  }
  var E=window.PUZZLE_ENTE, livello=document.getElementById('livello-stampa');
  var fogli=document.getElementById('fogli-stampa'), azione=document.getElementById('azione-stampa');
  var stato=document.getElementById('stato-stampa'), NS='http://www.w3.org/2000/svg';
  var versione=0;
  function crea(tag, classe, testo) {
    var e=document.createElement(tag); if(classe)e.className=classe;
    if(testo!==undefined)e.textContent=testo; return e;
  }
  function opzione(valore,testo){var o=crea('option','',testo);o.value=valore;return o}
  function svgGriglia(n){
    var s=document.createElementNS(NS,'svg');s.setAttribute('class','griglia');s.setAttribute('viewBox','0 0 1600 1200');
    s.setAttribute('preserveAspectRatio','none');s.setAttribute('aria-hidden','true');
    var tracciato='M0 0H1600V1200H0Z';
    for(var i=1;i<n;i++)tracciato+=' M'+(1600*i/n)+' 0V1200 M0 '+(1200*i/n)+'H1600';
    var colori=[['#fff','8'],['#182535','4']];
    colori.forEach(function (c) {
      var p=document.createElementNS(NS,'path');p.setAttribute('d',tracciato);p.setAttribute('stroke',c[0]);
      p.setAttribute('stroke-width',c[1]);p.setAttribute('fill','none');p.setAttribute('stroke-linejoin','miter');s.appendChild(p);
    });
    return s;
  }
  function pagina(scena,l) {
    var n=l?l.n:0, tipo=l?(n*n)+' pezzi · '+l.nome:'Immagine di riferimento';
    var f=crea('section','foglio');f.setAttribute('aria-label',scena.titolo+' – '+tipo);
    var testa=crea('header','foglio-testa'), logo=crea('img');
    logo.src=E.logo;logo.alt='';logo.width=44;logo.height=44;testa.appendChild(logo);
    var tit=crea('div');tit.appendChild(crea('p','',E.nome+' · Puzzle delle emergenze'));
    tit.appendChild(crea('h2','',scena.titolo));testa.appendChild(tit);
    testa.appendChild(crea('span','foglio-tipo',tipo));f.appendChild(testa);
    var tav=crea('div','tavola'), img=crea('img');
    img.src=E.cartella+'scene/'+encodeURIComponent(scena.id)+'.svg?v='+encodeURIComponent(E.versione);
    img.alt=scena.alt||scena.titolo;img.width=1600;img.height=1200;
    tav.appendChild(img);if(n)tav.appendChild(svgGriglia(n));f.appendChild(tav);
    var piede=crea('footer','foglio-piede');
    piede.appendChild(crea('p','',n?'Con un adulto e forbici a punta arrotondata, ritaglia bordo e linee scure. Poi mescola i pezzi e ricomponi il disegno.':'Tieni questo foglio intero: è il modello da guardare mentre ricomponi il puzzle.'));
    piede.appendChild(crea('p','micro',String(E.micro||E.nome+' · © {anno}').replace(/\{anno\}/g,String(new Date().getFullYear()))));
    f.appendChild(piede);return f;
  }
  if(!E||!Array.isArray(E.scene)||!E.scene.length){
    stato.textContent='Le immagini non sono disponibili: ricarica la pagina o torna al gioco.';return;
  }
  document.getElementById('ente-nome').textContent=E.nome;
  document.getElementById('logo-ente').src=E.logo;
  var r=document.documentElement.style;
  r.setProperty('--primario',E.colori.primo);r.setProperty('--scuro',E.colori.scuro);
  r.setProperty('--accento',E.colori.accento);r.setProperty('--carattere',E.carattere||'Arial,sans-serif');
  var gruppi={};
  (E.gruppi||[]).forEach(function(g){var o=crea('optgroup');o.label=g.titolo;gruppi[g.id]=o;scenaSelettore.appendChild(o)});
  E.scene.forEach(function(s){(gruppi[s.gruppo]||scenaSelettore).appendChild(opzione(s.id,s.titolo))});
  livello.appendChild(opzione('tutti','Tutti i '+LIVELLI.length+' livelli'));
  LIVELLI.forEach(function(l){livello.appendChild(opzione(String(l.n*l.n),(l.n*l.n)+' pezzi – '+l.nome))});
  var query=new URLSearchParams(location.search);
  if(E.scene.some(function(s){return s.id===query.get('id')}))scenaSelettore.value=query.get('id');
  if(Array.prototype.some.call(livello.options,function(o){return o.value===query.get('livello')}))livello.value=query.get('livello');
  function aggiorna(){
    var token=++versione,scena=E.scene.find(function(s){return s.id===scenaSelettore.value})||E.scene[0];
    var el=livello.value==='tutti'?LIVELLI:LIVELLI.filter(function(l){return String(l.n*l.n)===livello.value});
    azione.disabled=true;fogli.textContent='';fogli.appendChild(pagina(scena,null));
    el.forEach(function(l){fogli.appendChild(pagina(scena,l))});
    var num=el.length+1;
    stato.textContent='Caricamento: '+num+' pagine A4…';
    document.title=scena.titolo+' – Puzzle da stampare – '+E.nome;
    history.replaceState(null,'','?id='+encodeURIComponent(scena.id)+'&livello='+encodeURIComponent(livello.value));
    var imgs=Array.prototype.slice.call(fogli.querySelectorAll('img'));
    Promise.all(imgs.map(function(i){return new Promise(function(ok,no){
      if(i.complete){if(i.naturalWidth)ok();else no();return}
      i.addEventListener('load',ok,{once:true});i.addEventListener('error',no,{once:true});
    })})).then(function(){if(token!==versione)return;azione.disabled=false;stato.textContent=scena.titolo+': '+num+' pagine A4 (1 modello + '+el.length+(el.length===1?' tavola':' tavole')+' da ritagliare).'})
      .catch(function(){if(token===versione)stato.textContent='Un’immagine non è stata caricata. Riprova scegliendo di nuovo lo scenario.'});
  }
  scenaSelettore.addEventListener('change',aggiorna);livello.addEventListener('change',aggiorna);
  document.getElementById('scelte-stampa').addEventListener('submit',function(e){e.preventDefault();if(!azione.disabled)window.print()});
  aggiorna();
})();
