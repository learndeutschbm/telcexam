/* newest version from the network first; saved copy only when offline. Recordings are not stored. */
const C='b2-v1', CORE=['./','hoertexte.json','sprechen.json','manifest.webmanifest','icons/icon-192.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)));});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('b2-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin||u.pathname.includes('/audio/'))return;
  const key=r.mode==='navigate'?'./':r;
  e.respondWith(fetch(r).then(x=>{ if(x.ok){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(key,y)));} return x; })
    .catch(()=>caches.match(key,{ignoreSearch:true}).then(x=>x||Response.error())));
});
