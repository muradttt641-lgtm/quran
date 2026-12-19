const C='quran-v2';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.allSettled(['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'].map(u=>c.add(u)))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||/everyayah|quran\.foundation|api\.quran\.com/.test(new URL(r.url).host))return;
e.respondWith(caches.open(C).then(async c=>{const m=await c.match(r);const n=fetch(r).then(x=>{if(x.ok||x.type=='opaque')c.put(r,x.clone());return x}).catch(()=>m);return m||n}))});
