/* Service worker della Misericordia di Ariccia (6/12/2026), generato da Hugo (assets/js/sw.js con i nomi dei file
   del momento: layouts/partials/bundle.html). Che cosa fa:
   - all'installazione salva le pagine essenziali per un'emergenza senza rete, con CSS, JS e caratteri;
   - le pagine: prima la rete (si vede sempre la versione nuova), senza rete la copia salvata, altrimenti
     la pagina /offline/ con i numeri da chiamare;
   - CSS, JS, caratteri e immagini: la copia salvata se c'è (hanno l'impronta o cambiano di rado);
   - CSS, JS e dati dei giochi (/giochi/): prima la rete, la copia solo senza rete (nomi fissi, moduli che cambiano insieme);
   - video, audio e PDF passano sempre dalla rete (troppo grandi per il telefono).
   Quando cambiano CSS, JS o l'elenco cambia VERSIONE e le copie vecchie si cancellano; le pagine
   salvate si aggiornano da sole a ogni visita con la rete. */
{{- $b := partial "bundle.html" . }}
{{- $pagine := slice "/" "/offline/" "/contatti-rapidi/" "/numeri-utili/" "/primo-soccorso/" "/dossier/primo-soccorso/" "/dossier/chiamare-il-112/" "/contatti/" "/argomenti/" }}
{{- $file := slice $b.css.RelPermalink $b.js.RelPermalink $b.anim.RelPermalink $b.dossierCss.RelPermalink $b.dossierJs.RelPermalink "/fonts/inter-latin.woff2" "/fonts/jost-latin.woff2" "/fonts/playfair-600-latin.woff2" "/img/favicon-32.png" "/img/loghi/mise-triangolo-128.webp" "/manifest.webmanifest" }}
{{- /* Un indirizzo sbagliato farebbe fallire l'installazione senza avvisare: qui ferma il build. */ -}}
{{- range $pagine }}{{ if and (ne . "/") (not (site.GetPage (strings.TrimSuffix "/" .))) }}{{ errorf "sw.js: la pagina %q non esiste" . }}{{ end }}{{ end -}}
{{- range $file }}{{ if and (not (hasPrefix . "/css/")) (not (hasPrefix . "/js/")) (not (fileExists (printf "static%s" .))) }}{{ errorf "sw.js: il file %q non esiste" . }}{{ end }}{{ end }}
const VERSIONE = "{{ $pagine | append $file | jsonify | md5 | truncate 12 "" }}";
const ESSENZIALI = "essenziali-" + VERSIONE;
const PAGINE = "pagine-" + VERSIONE;
const FILE = "file-" + VERSIONE;
const INDICE = "indice-ricerca"; // una sola copia, resta anche quando cambia VERSIONE
const PRECARICA = {{ $pagine | append $file | jsonify | safeJS }};
const MASSIMO = { [PAGINE]: 40, [FILE]: 150 };

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(ESSENZIALI).then((c) => c.addAll(PRECARICA)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys()
    .then((k) => Promise.all(k.filter((n) => ![ESSENZIALI, PAGINE, FILE, INDICE].includes(n)).map((n) => caches.delete(n))))
    .then(() => self.clients.claim()));
});

/* Salva una copia e tiene solo le più recenti, per non riempire il telefono. */
async function salva(nome, richiesta, risposta) {
  const cache = await caches.open(nome);
  await cache.put(richiesta, risposta);
  const chiavi = await cache.keys();
  for (let i = 0; i < chiavi.length - MASSIMO[nome]; i++) await cache.delete(chiavi[i]);
}

async function salvaIndice(risposta) {
  const c = await caches.open(INDICE), copia = await c.match("/ricerca.json"), h = (x) => x.headers.get("ETag") || x.headers.get("Last-Modified");
  if (!copia || !h(risposta) || h(copia) !== h(risposta)) await c.put("/ricerca.json", risposta); // solo se è cambiato
}

self.addEventListener("fetch", (e) => {
  const r = e.request;
  const u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin) return;
  if (/\.(mp4|webm|vtt|mp3|m4a|pdf|zip)$/i.test(u.pathname) || r.headers.has("range")) return;
  if (r.mode === "navigate") {
    e.respondWith(fetch(r).then((risposta) => {
      if (risposta.ok) e.waitUntil(PRECARICA.includes(u.pathname)
        ? caches.open(ESSENZIALI).then((c) => c.put(u.pathname, risposta.clone()))
        : salva(PAGINE, r, risposta.clone()));
      return risposta;
    }).catch(async () => (await caches.match(r, { ignoreSearch: true }))
      /* Rimando a /offline/ invece di servirne il testo qui: i suoi link sono relativi e da un indirizzo più profondo non funzionerebbero. */
      || Response.redirect(new URL("/offline/", location.origin).href, 302)));
    return;
  }
  /* Indice della ricerca: sempre dal sito, controllando se è cambiato (mai la copia del browser). Solo senza rete
     vale l'ultima copia salvata, con un'intestazione che fa scrivere alla pagina «Sei senza rete». */
  if (u.pathname === "/ricerca.json") {
    e.respondWith(fetch(new Request(r.url, { cache: "no-cache", credentials: "same-origin" })).then((risposta) => {
      if (risposta.ok) e.waitUntil(salvaIndice(risposta.clone()));
      return risposta;
    }).catch(async () => {
      const copia = await (await caches.open(INDICE)).match("/ricerca.json");
      return copia ? new Response(copia.body, { headers: { "Content-Type": "application/json", "X-Senza-Rete": "1", "Last-Modified": copia.headers.get("ETag") || copia.headers.get("Last-Modified") || "" } }) : Response.error();
    }));
    return;
  }
  /* Giochi e strumenti statici: i loro moduli hanno nomi fissi e cambiano insieme, quindi prima il sito e solo senza rete la copia.
     Con la copia per prima, dopo un aggiornamento il gioco partirebbe con file di due versioni diverse. */
  if (u.pathname.startsWith("/giochi/") && /\.(css|js|json)$/i.test(u.pathname)) {
    e.respondWith(fetch(new Request(r.url, { cache: "no-cache", credentials: "same-origin" })).then((risposta) => {
      if (risposta.ok && risposta.type === "basic") e.waitUntil(salva(FILE, r, risposta.clone()));
      return risposta;
    }).catch(async () => (await caches.match(r)) || Response.error()));
    return;
  }
  if (/\.(css|js|woff2|png|jpe?g|webp|svg|ico|webmanifest)$/i.test(u.pathname)) {
    e.respondWith(caches.match(r).then((salvata) => salvata || fetch(r).then((risposta) => {
      if (risposta.ok && risposta.type === "basic") e.waitUntil(salva(FILE, r, risposta.clone()));
      return risposta;
    })));
  }
});
