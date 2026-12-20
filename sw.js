const C='quran-v3';
const PRE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
const SKIP=/everyayah|quran\.foundation|api\.quran\.com|huggingface\.co|jsdelivr|googleapis|gstatic/;
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.allSettled(PRE.map(u=>c.add(u)))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!='GET'||u.origin!=self.location.origin||SKIP.test(u.host))return;
  e.respondWith(fetch(r).then(x=>{if(x.ok){const cl=x.clone();caches.open(C).then(c=>c.put(r,cl))}return x}).catch(()=>caches.match(r)));
});
