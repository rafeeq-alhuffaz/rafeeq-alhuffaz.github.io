const C='rafeeq-v65';const A=['./','./index.html','./data.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png','./favicon.ico','./icon.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
const key=r=>{const u=new URL(r.url);return u.origin+u.pathname};
const cached=r=>caches.open(C).then(c=>c.match(key(r)).then(m=>m||caches.match(r,{ignoreSearch:true})));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
if(r.mode==='navigate'){e.respondWith(fetch(r,{cache:'no-cache'}).then(x=>{if(x&&x.ok){const y=x.clone();caches.open(C).then(c=>c.put('./index.html',y))}return x}).catch(()=>caches.match('./index.html')));return}
e.respondWith(fetch(r,{cache:'no-cache'}).then(x=>{if(x&&x.ok){const y=x.clone();const k=key(r);caches.open(C).then(c=>c.put(k,y));return x}return cached(r).then(m=>m||x)}).catch(()=>cached(r).then(m=>m||Response.error())))});
