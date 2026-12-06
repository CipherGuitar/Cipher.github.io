/* Cipher: service worker (abre offline e atualiza sozinho quando há internet) */
const CACHE='cipher-v7';
const SHELL=['./','./index.html','./manifest.webmanifest','./config.js','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./apple-touch-icon.png','./favicon-32.png'];
const PDFJS='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
const CDN=[PDFJS+'pdf.min.js',PDFJS+'pdf.worker.min.js'];

self.addEventListener('install',e=>{
  e.waitUntil((async()=>{
    const c=await caches.open(CACHE);
    await Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})));
    await Promise.all(CDN.map(u=>fetch(u,{mode:'cors'}).then(r=>r.ok&&c.put(u,r)).catch(()=>{})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate',e=>{
  e.waitUntil((async()=>{
    for(const k of await caches.keys())if(k!==CACHE)await caches.delete(k);
    await self.clients.claim();
  })());
});

/* Páginas: tenta a rede (versão mais nova); sem internet, usa a cópia guardada */
async function pagina(req){
  const c=await caches.open(CACHE);
  try{
    const net=await Promise.race([fetch(req),new Promise((_,no)=>setTimeout(()=>no(new Error('lento')),4000))]);
    if(net&&net.ok){c.put('./index.html',net.clone());return net}
  }catch(e){}
  return(await c.match('./index.html'))||(await c.match('./'))||Response.error();
}
/* Ícones e manifest: usa o guardado e atualiza em segundo plano */
async function guardado(req){
  const c=await caches.open(CACHE);
  const hit=await c.match(req);
  const net=fetch(req).then(r=>{if(r&&r.ok)c.put(req,r.clone());return r}).catch(()=>null);
  return hit||(await net)||Response.error();
}
/* Configuração e catálogo: sempre tentam a rede primeiro (valem na hora); sem internet, usam a última cópia */
async function config(req){
  const c=await caches.open(CACHE);
  let net=null;
  try{net=await Promise.race([fetch(req),new Promise((_,no)=>setTimeout(()=>no(new Error('lento')),5000))])}catch(e){}
  if(net&&net.ok){c.put(req,net.clone());return net}
  if(net&&net.status===404){await c.delete(req);return net}   /* arquivo ainda não existe (ou foi removido) */
  return(await c.match(req))||net||Response.error();
}
/* Leitor de PDF (CDN): guarda na primeira vez e nunca mais baixa */
async function cdn(req){
  const c=await caches.open(CACHE);
  const hit=await c.match(req.url);
  if(hit)return hit;
  const r=await fetch(req);
  if(r&&(r.ok||r.type==='opaque'))c.put(req.url,r.clone());
  return r;
}

self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(req.mode==='navigate')e.respondWith(pagina(req));
  else if(url.origin===location.origin&&(url.pathname.endsWith('/config.js')||url.pathname.endsWith('/catalogo.json')))e.respondWith(config(req));
  else if(url.origin===location.origin)e.respondWith(guardado(req));
  else if(url.hostname==='cdnjs.cloudflare.com')e.respondWith(cdn(req));
});
