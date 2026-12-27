const C='fee-v13';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','invoice.js','manifest.webmanifest','icon-180.png','icon-512.png','tarefe-1392.pdf','tarefe-1398.pdf','tarefe-1402.pdf','tarefe-1405.pdf']))));
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request).then(r=>{const k=r.clone();if(e.request.method==='GET'&&r.ok)caches.open(C).then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request))));
