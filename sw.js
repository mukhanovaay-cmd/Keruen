const C='keruen-v4';const F=['./','./index.html','./hero.webp','./hero-m.webp','./index.webp','./manifest.json','./icon.png','./bota.webp'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);if(u.origin!==location.origin)return;
 const page=q.mode==='navigate'||u.pathname.endsWith('.html')||u.pathname.endsWith('/');
 if(page){e.respondWith(fetch(q).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(q,cp))}return r}).catch(()=>caches.match(q).then(r=>r||caches.match('./index.html'))));return}
 e.respondWith(caches.match(q).then(r=>r||fetch(q).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(q,cp))}return r})))});
