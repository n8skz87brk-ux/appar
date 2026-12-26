// Keeps the game usable offline: network first, cached copy as fallback.
// Bump the version when the game changes.
const C="ny-kalori-v1.0";
const FILES=["./","index.html","manifest.json","icon-180.png","icon-192.png","icon-512.png","bilder/biff.jpg","bilder/biltema.jpg","bilder/kapris.jpg","bilder/korv.jpg","bilder/kroketter.jpg","bilder/kyckling.jpg","bilder/mozzarella.jpg","bilder/paj.jpg","bilder/pepparbiff.jpg","bilder/pizza.jpg","bilder/potatis.jpg","bilder/raggmunk.jpg","bilder/rakor.jpg","bilder/skagen.jpg","bilder/tarta.jpg","bilder/toast.jpg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("ny-kalori-")&&x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  e.respondWith(fetch(e.request,{cache:"no-cache"}).then(r=>{if(r.ok||r.type==="opaque"){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match("index.html"))));
});
