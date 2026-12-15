const version='santa-pairs-forest-95263a7a9aa5',root=self.registration.scope
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(cache=>cache.add(new Request(root,{cache:'reload'}))).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==version&&k.startsWith('santa-pairs-forest-')).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 if(e.request.mode!=='navigate'||![root,root+'index.html'].includes(e.request.url.split('?')[0]))return
 e.respondWith(caches.open(version).then(async cache=>(await cache.match(root))||fetch(e.request)))
})
