const C="shahgol-4",F=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","song1.mp3","song2.mp3"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener("fetch",e=>e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(async r=>{if(!r)return fetch(e.request);
const m=/bytes=(\d+)-(\d*)/.exec(e.request.headers.get("range")||"");if(!m)return r;const b=await r.blob(),a=+m[1],z=m[2]?+m[2]:b.size-1;
return new Response(b.slice(a,z+1),{status:206,headers:{"Content-Type":r.headers.get("Content-Type"),"Content-Range":`bytes ${a}-${z}/${b.size}`,"Content-Length":z-a+1}})})));
