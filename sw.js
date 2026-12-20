/* Scanner CJD : mise en mémoire pour ouvrir la page sans réseau (la page est mise à jour en arrière-plan quand le réseau revient). */
const C='scanner-cjd-v4';
const F=['./','index.html','zxing-reader.js','zxing_reader.wasm','logo-cjd.jpg','icone-180.png','icone-512.png','manifest.webmanifest'];
self.addEventListener('install',e=>{ e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())); });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())); });
/* v4 (2026-12-20) : seuls les fichiers du scanner passent par la mémoire ; la page Installer Arsenal, son profil et ouvrir.html viennent toujours du réseau (l'ancien profil restait en mémoire). */
const MINE=new Set(F.map(f=>new URL(f,self.registration.scope).pathname));
self.addEventListener('fetch',e=>{ const r=e.request, u=new URL(r.url); if(r.method!=='GET'||u.origin!==location.origin||!MINE.has(u.pathname)) return;
  e.respondWith(caches.open(C).then(async c=>{ const m=await c.match(r,{ignoreSearch:true}); const net=fetch(r).then(x=>{ if(x&&x.ok) c.put(r,x.clone()); return x; }).catch(()=>m); return m||net; })); });
