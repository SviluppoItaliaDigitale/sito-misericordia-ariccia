/* Vista 3D degli oggetti di /stampa-3d/. Disegna solo mentre l'oggetto si muove; una scena sola per pagina.
   Usata anche da scripts/stampa-3d/anteprime.cjs per le immagini del catalogo. */
import * as T from '/giochi/motore-castelli/vendor/three.module.min.js';
import { creaScena, frase } from './uso3d.js';
import { SCENE } from './uso3d-scene.js';

export async function leggiStl(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error('file ' + r.status);
  const dv = new DataView(await r.arrayBuffer()), n = dv.getUint32(80, true), v = new Float32Array(n * 9);
  if (dv.byteLength !== 84 + 50 * n) throw new Error('file incompleto');
  for (let i = 0; i < n; i++) for (let k = 0; k < 9; k++) v[i * 9 + k] = dv.getFloat32(96 + i * 50 + k * 4, true);
  return v;
}

export function creaVista(contenitore) {
  const tela = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  tela.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  tela.shadowMap.enabled = true;
  tela.shadowMap.type = T.PCFSoftShadowMap;
  tela.toneMapping = T.ACESFilmicToneMapping;
  tela.toneMappingExposure = 1.12;
  tela.domElement.setAttribute('aria-hidden', 'true');
  contenitore.append(tela.domElement);
  const scena = new T.Scene(), camera = new T.PerspectiveCamera(28, 4 / 3, 1, 5000), perno = new T.Group();
  scena.background = new T.Color('#e4f0fb');
  scena.add(perno, new T.HemisphereLight(0xffffff, 0xb9d2ea, 1.7));
  const sole = new T.DirectionalLight(0xffffff, 2.6);
  sole.castShadow = true;
  sole.shadow.mapSize.set(1024, 1024);
  sole.shadow.normalBias = 0.5;
  scena.add(sole, sole.target);
  const piano = new T.Mesh(new T.PlaneGeometry(4000, 4000), new T.ShadowMaterial({ opacity: 0.18 }));
  piano.rotation.x = -Math.PI / 2;
  piano.receiveShadow = true;
  scena.add(piano);
  let raggio = 100, giro = 0.45, alto = 0.5, mesh = null, chiesto = 0, scenetta = null, passo = 0;
  const mira = new T.Vector3(), centro = new T.Vector3();
  const disegna = () => {
    chiesto = 0;
    const d = raggio * 1.95;
    camera.position.set(Math.sin(giro) * Math.cos(alto) * d, Math.sin(alto) * d, Math.cos(giro) * Math.cos(alto) * d).add(mira);
    camera.lookAt(mira);
    piano.visible = alto > 0 && !scenetta;
    tela.render(scena, camera);
  };
  const ridisegna = () => { if (!chiesto) chiesto = requestAnimationFrame(disegna); };
  const misura = () => {
    const w = contenitore.clientWidth, h = contenitore.clientHeight;
    if (!w || !h) return;
    tela.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    ridisegna();
  };
  const osserva = new ResizeObserver(misura);
  osserva.observe(contenitore);

  let da = null;
  tela.domElement.style.touchAction = 'pan-y';
  tela.domElement.addEventListener('pointerdown', e => { da = [e.clientX, e.clientY]; tela.domElement.setPointerCapture(e.pointerId); });
  tela.domElement.addEventListener('pointermove', e => {
    if (!da) return;
    gira(-(e.clientX - da[0]) * 0.01, (e.clientY - da[1]) * 0.01);
    da = [e.clientX, e.clientY];
  });
  ['pointerup', 'pointercancel'].forEach(t => tela.domElement.addEventListener(t, () => { da = null; }));
  function gira(x, y) {
    giro += x;
    alto = Math.max(-1.35, Math.min(1.35, alto + y));
    ridisegna();
  }

  const luci = () => {
    sole.position.set(-raggio, raggio * 1.6, raggio * 1.3).add(mira);
    sole.target.position.copy(mira);
    Object.assign(sole.shadow.camera, { left: -raggio, right: raggio, top: raggio, bottom: -raggio, near: 1, far: raggio * 5 });
    sole.shadow.camera.updateProjectionMatrix();
  };
  const pocoMoto = () => matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('a11y-no-anim');
  const fermaUso = () => {
    cancelAnimationFrame(passo);
    if (!scenetta) return;
    perno.remove(scenetta.gruppo);
    scenetta.libera();
    scenetta = null;
    mesh.rotation.x = perno.rotation.x;      // l'orientamento torna all'oggetto: la scena si può rivedere
    mesh.position.set(0, 0, 0);
    perno.rotation.x = 0;
    mira.set(0, 0, 0);
  };
  /* L'oggetto vero e ciò a cui si aggancia. Con le animazioni ridotte si vede subito la fine. */
  function uso(def, dici) {
    if (!mesh) return;
    fermaUso();
    scenetta = creaScena(T, def);
    const inclina = mesh.rotation.x;
    mesh.rotation.x = 0;                     // gira tutto il perno: oggetto e scena insieme
    perno.rotation.x = inclina;
    scenetta.gruppo.position.copy(centro).negate();
    perno.add(scenetta.gruppo);
    mira.set(...def.mira).sub(centro).applyAxisAngle(new T.Vector3(1, 0, 0), inclina);
    const [x, y, z] = def.da, metti = t => {
      mesh.position.fromArray(scenetta.applica(t));
      dici(frase(def, t));
      ridisegna();
    };
    giro = Math.atan2(x, z); alto = Math.asin(y / Math.hypot(x, y, z));
    raggio = def.largo * 0.5 / Math.tan(14 * Math.PI / 180) / camera.aspect / 1.95 * 1.1;
    luci();
    const fine = () => { metti(1); dici(def.frasi.map(f => f[1]).join(' ')); };
    if (pocoMoto()) { fine(); return; }
    const t0 = performance.now();
    const avanti = ora => {
      if (pocoMoto()) { fine(); return; }     // movimento fermato a metà: si va alla fine
      const t = Math.max(0, Math.min(1, (ora - t0) / 6500));
      metti(t);
      if (t < 1) passo = requestAnimationFrame(avanti);
    };
    metti(0);
    passo = requestAnimationFrame(avanti);
  }

  return {
    gira, uso,
    mostra(v, scritteZ, verso) {   // verso: 'su' = in piedi, 'giu' = si stampa capovolto
      fermaUso();
      if (mesh) { perno.remove(mesh); mesh.geometry.dispose(); mesh.material.dispose(); }
      const blu = new T.Color('#0b56ad'), giallo = new T.Color('#fceb0c'), colori = new Float32Array(v.length);
      for (let i = 0; i < v.length; i += 9) {
        const c = scritteZ && Math.max(v[i + 2], v[i + 5], v[i + 8]) > scritteZ + 0.02 ? giallo : blu;
        for (let k = 0; k < 9; k += 3) c.toArray(colori, i + k);
      }
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.BufferAttribute(v, 3));
      g.setAttribute('color', new T.BufferAttribute(colori, 3));
      g.computeVertexNormals();
      g.computeBoundingBox();
      g.boundingBox.getCenter(centro);
      g.center();
      mesh = new T.Mesh(g, new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.42 }));
      mesh.castShadow = mesh.receiveShadow = true;
      if (scritteZ) mesh.rotation.x = -0.35;      // le targhette si guardano di fronte
      if (verso) mesh.rotation.x = verso === 'su' ? -Math.PI / 2 : Math.PI / 2;
      perno.add(mesh);
      const b = new T.Box3().setFromObject(perno);
      raggio = b.getSize(new T.Vector3()).length();
      piano.position.y = b.min.y - 1;
      luci();
      giro = 0.45; alto = scritteZ ? 0.18 : 0.5;
      misura();
    },
    chiudi() { fermaUso(); osserva.disconnect(); tela.dispose(); tela.domElement.remove(); },
  };
}

/* ---------- pagina ---------- */
const FERME = [['◀', 'Gira a sinistra', -0.4, 0], ['▶', 'Gira a destra', 0.4, 0], ['▲', 'Guarda da più in alto', 0, 0.3], ['▼', 'Guarda da più in basso', 0, -0.3]];
let aperta = null;
document.querySelectorAll('.s3-scheda').forEach(scheda => {
  const foto = scheda.querySelector('.s3-foto'), scelta = scheda.querySelector('select'), scarica = scheda.querySelector('.s3-scarica');
  const stato = scheda.querySelector('.s3-stato'), z = parseFloat(scheda.dataset.scritteZ) || 0;
  const chiudi = () => { if (aperta && aperta.scheda === scheda) { aperta.vista.chiudi(); aperta = null; } scheda.querySelector('.s3-vista').hidden = true; foto.hidden = false; if (notaUso) notaUso.textContent = ''; };
  const riga = scheda.querySelector('[data-nome]'), campo = riga && riga.querySelector('input'), aiuto = riga && riga.querySelector('.s3-aiuto');
  const spiega = aiuto && aiuto.textContent, fisso = scarica.getAttribute('href');
  const scena = SCENE[scheda.id], tastoUso = scheda.querySelector('.s3-uso'), notaUso = scheda.querySelector('.s3-uso-nota');
  let giro = 0, blob = '', usoChiesto = false, pronta = false;
  const faiUso = () => aperta.vista.uso(scena, f => { if (notaUso.textContent !== f) notaUso.textContent = f; });
  // geometria da mostrare: il file pronto oppure, con un nome, la targhetta fatta qui
  const prendi = async () => {
    const nome = campo ? campo.value.trim() : '';
    if (!nome) return { v: null, url: scelta ? scelta.value : fisso };
    const m = await import('./nome.js'), lettere = await (await fetch(new URL('lettere.json', import.meta.url))).json();
    const r = m.prepara(riga.dataset.nome, scelta.selectedOptions[0].dataset.righe.split('|'), nome, lettere);
    const v = m.scrivi(await leggiStl(riga.dataset.base + r.base), z, r.righe, lettere);
    return { v, url: URL.createObjectURL(new Blob([m.stl(v)], { type: 'model/stl' })), nome, grande: r.base.includes('grande') };
  };
  const aggiorna = async () => {
    const mio = ++giro;
    if (aiuto) { aiuto.textContent = spiega; campo.removeAttribute('aria-invalid'); }
    try {
      const r = await prendi();
      if (mio !== giro) { if (r.nome) URL.revokeObjectURL(r.url); return; }
      if (blob) URL.revokeObjectURL(blob);
      blob = r.nome ? r.url : '';
      scarica.href = r.url;
      scarica.setAttribute('download', r.nome ? scheda.id + '-con-nome.stl' : '');
      if (r.grande) aiuto.textContent = 'Per far entrare un nome lungo questo formato è più grande: ' + riga.dataset.grande + '. ' + spiega;
      if (!aperta || aperta.scheda !== scheda) return;
      const mia = aperta, v = r.v || await leggiStl(r.url);
      if (mio !== giro || aperta !== mia) return;
      mia.vista.mostra(v, z, scheda.dataset.verso);
      pronta = true;
      if (usoChiesto) { usoChiesto = false; faiUso(); } else if (notaUso) notaUso.textContent = '';
      stato.textContent = 'Vista 3D pronta' + (scelta ? ': ' + scelta.selectedOptions[0].textContent + (r.nome ? ', ' + r.nome : '') : '') + '.';
    } catch (e) {
      if (mio !== giro) return;
      if (campo && campo.value.trim()) {      // il nome non va bene: lo dice e lascia il file senza nome
        aiuto.textContent = /^(Il|Con) /.test(e.message) ? e.message : 'Il nome non si può aggiungere adesso. Puoi scaricare il file senza nome.';
        campo.setAttribute('aria-invalid', 'true');
        stato.textContent = aiuto.textContent;
        scarica.href = scelta.value; scarica.setAttribute('download', '');
        return;
      }
      chiudi();
      stato.textContent = 'La vista 3D non si apre qui. Puoi scaricare il file lo stesso.';
    }
  };
  const apri = (fuoco = true) => {
    if (aperta) aperta.chiudi();
    pronta = false;
    const box = scheda.querySelector('.s3-vista');
    box.hidden = false; foto.hidden = true;
    try { aperta = { scheda, chiudi, vista: creaVista(box.querySelector('.s3-tela')) }; } catch (e) { chiudi(); stato.textContent = 'Questo browser non apre la vista 3D. Puoi scaricare il file lo stesso.'; if (campo) aggiorna(); return; }
    aggiorna();
    if (fuoco) box.querySelector('button').focus({ preventScroll: true });
  };
  const comandi = scheda.querySelector('.s3-comandi');
  FERME.forEach(([segno, nome, x, y]) => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = segno; b.setAttribute('aria-label', nome);
    b.addEventListener('click', () => { if (aperta) aperta.vista.gira(x, y); });
    comandi.append(b);
  });
  const x = document.createElement('button');
  x.type = 'button'; x.textContent = 'Chiudi'; x.addEventListener('click', () => { chiudi(); foto.focus(); });
  comandi.append(x);
  foto.disabled = false;
  if (scena && tastoUso) {
    tastoUso.hidden = false;
    tastoUso.addEventListener('click', () => {
      if (aperta && aperta.scheda === scheda && pronta) { faiUso(); return; }
      usoChiesto = true;
      if (!(aperta && aperta.scheda === scheda)) apri(false);
    });
  }
  foto.addEventListener('click', () => apri());
  if (scelta) {
    scelta.closest('.s3-scelta').hidden = false;
    scelta.addEventListener('change', aggiorna);
    aggiorna();
  }
  if (campo) {
    riga.hidden = false;
    let attesa = 0;
    campo.addEventListener('input', () => {
      clearTimeout(attesa);
      attesa = setTimeout(() => { if (campo.value.trim() && !(aperta && aperta.scheda === scheda)) apri(false); else aggiorna(); }, 500);
    });
  }
});
