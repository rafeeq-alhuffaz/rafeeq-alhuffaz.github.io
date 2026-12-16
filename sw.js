const C='rafeeq-v118';
const A=['./','./index.html','./data/baqarah.js','./data/imran-1.js','./data/imran-groups.js','./data/nisa-1.js','./data/nisa-groups.js','./data/maida-1.js','./data/maida-groups.js','./data/anam-1.js','./data/anam-groups.js','./data/extra_verses.js','./data/quarter_starts.js','./data/araf-1.js','./data/araf-groups.js','./data/anfal.js','./data/tawbah.js','./data/yunus.js','./data/hud.js','./data/yusuf.js','./data/rad.js','./data/ibrahim.js','./data/hijr.js','./data/nahl.js','./data/isra.js','./data/kahf.js'];
const OPT=['./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png','./favicon.ico','./icon.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'}))).then(()=>Promise.allSettled(OPT.map(u=>c.add(new Request(u,{cache:'reload'})))))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// كل الطلبات من نفس الأصل: الشبكة أولا ثم الكاش. التنقل: الشبكة أولا ثم index.html من الكاش.
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin!==location.origin)return;
  if(r.mode==='navigate'){
    e.respondWith(fetch(r,{cache:'no-cache'}).then(x=>{
      if(x&&x.ok){const y=x.clone();caches.open(C).then(c=>c.put('./index.html',y)).catch(()=>{});}
      return x;
    }).catch(()=>caches.match('./index.html').then(m=>m||caches.match('./')).then(m=>m||new Response('',{status:504,statusText:'offline'}))));
    return;
  }
  e.respondWith(fetch(r).then(x=>{
    if(x&&x.ok&&x.type==='basic'){const y=x.clone();caches.open(C).then(c=>c.put(r,y)).catch(()=>{});}
    return x;
  }).catch(()=>caches.match(r).then(m=>m||new Response('',{status:504,statusText:'offline'}))));
});
// build: dictation button under each answer box + points score (production)
const C='rafeeq-v117';
const A=['./','./index.html','./data/baqarah.js','./data/imran-1.js','./data/imran-groups.js','./data/nisa-1.js','./data/nisa-groups.js','./data/maida-1.js','./data/maida-groups.js','./data/anam-1.js','./data/anam-groups.js','./data/extra_verses.js','./data/quarter_starts.js','./data/araf-1.js','./data/araf-groups.js','./data/anfal.js','./data/tawbah.js','./data/yunus.js','./data/hud.js','./data/yusuf.js','./data/rad.js','./data/ibrahim.js','./data/hijr.js','./data/nahl.js','./data/isra.js','./data/kahf.js'];
const OPT=['./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png','./favicon.ico','./icon.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'}))).then(()=>Promise.allSettled(OPT.map(u=>c.add(new Request(u,{cache:'reload'})))))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// كل الطلبات من نفس الأصل: الشبكة أولا ثم الكاش. التنقل: الشبكة أولا ثم index.html من الكاش.
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin!==location.origin)return;
  if(r.mode==='navigate'){
    e.respondWith(fetch(r,{cache:'no-cache'}).then(x=>{
      if(x&&x.ok){const y=x.clone();caches.open(C).then(c=>c.put('./index.html',y)).catch(()=>{});}
      return x;
    }).catch(()=>caches.match('./index.html').then(m=>m||caches.match('./')).then(m=>m||new Response('',{status:504,statusText:'offline'}))));
    return;
  }
  e.respondWith(fetch(r).then(x=>{
    if(x&&x.ok&&x.type==='basic'){const y=x.clone();caches.open(C).then(c=>c.put(r,y)).catch(()=>{});}
    return x;
  }).catch(()=>caches.match(r).then(m=>m||new Response('',{status:504,statusText:'offline'}))));
});
// build: dictation button under each answer box + points score (production)
