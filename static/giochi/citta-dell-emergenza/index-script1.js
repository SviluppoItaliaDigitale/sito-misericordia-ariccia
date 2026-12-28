(function(){var d=document.createElement('div');d.style.cssText='display:flex;flex-direction:column;row-gap:1px;position:absolute';d.appendChild(document.createElement('i'));d.appendChild(document.createElement('i'));document.body.appendChild(d);if(!d.scrollHeight)document.documentElement.className='senza-gap';document.body.removeChild(d)})();
/* se il modello 3D non parte, la pagina mostra tutte le indicazioni scritte invece di restare in attesa */
(function(){var fatto=0;function testo(){if(window.cittaPronta||fatto)return;fatto=1;document.documentElement.className='solo-testo';document.getElementById('dett').open=true;document.getElementById('dett').setAttribute('open','');
document.getElementById('sotto').textContent='Il modello 3D non parte su questo dispositivo. Qui trovi tutte le indicazioni scritte.'}
window.addEventListener('error',function(){setTimeout(testo,0)});window.addEventListener('load',function(){setTimeout(testo,45000)})})();
