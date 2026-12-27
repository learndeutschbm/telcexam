/* newest version from the network first; saved copy only when offline. Recordings are not stored. */
const C='b2-v3', CORE=['./','hoertexte.json','sprechen.json','manifest.webmanifest','icons/icon-192.png?v=2'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)));});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('b2-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin||u.pathname.includes('/audio/'))return;
  const key=r.mode==='navigate'?'./':r;
  /* always ask the server for the newest page instead of the browser's 10-minute copy */
  const q=r.mode==='navigate'?new Request(r.url,{cache:'no-cache',credentials:'same-origin'}):r;
  e.respondWith(fetch(q).then(x=>{ if(x.ok){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(key,y)));} return x; })
    .catch(()=>caches.match(key,{ignoreSearch:true}).then(x=>x||Response.error())));
});
