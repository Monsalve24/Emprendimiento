const CACHE='mi-inventario-v2';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n))))));
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request).then(r=>{const copia=r.clone();if(e.request.method==='GET'&&r.ok)caches.open(CACHE).then(c=>c.put(e.request,copia));return r}).catch(()=>caches.match(e.request))));
