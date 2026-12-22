const APP='app-v1',MAPA='mapa-v1';
self.addEventListener('install',e=>e.waitUntil(caches.open(APP).then(c=>c.addAll(['./','index.html','manifest.webmanifest','icone.svg'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const r=e.request,mapa=r.url.startsWith('https://tile.openstreetmap.org/');
 if(r.method!=='GET')return;
 e.respondWith(caches.match(r).then(c=>c||fetch(r).then(async res=>{
  if(mapa){const k=await caches.open(MAPA);await k.put(r,res.clone()).catch(()=>{});
   const l=await k.keys();if(l.length>600)await k.delete(l[0])}
  return res})));
});
