const CACHE='keiba-ev-v2.1';
const ROOT=new URL('./',self.location.href).href;
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('keiba-ev-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request; if(r.method!=='GET'||!r.url.startsWith(ROOT))return; if(r.mode==='navigate'){e.respondWith(fetch(r).then(async res=>{if(res.ok){const c=await caches.open(CACHE);await c.put(ROOT,res.clone());}return res;}).catch(()=>caches.match(ROOT)));}else{e.respondWith(caches.match(r).then(hit=>hit||fetch(r)));}});
