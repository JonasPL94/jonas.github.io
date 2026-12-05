const C="fin-v2";
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(["./","index.html","config.js","manifest.webmanifest","icon-192.png","icon-512.png"])));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(clients.claim())});
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);
 if(r.method!=="GET"||/firestore\.googleapis|identitytoolkit|securetoken/.test(u.hostname))return;
 e.respondWith(caches.open(C).then(async c=>{const m=await c.match(r);
  const n=fetch(r,{cache:"no-cache"}).then(x=>{if(x.ok||x.type==="opaque")c.put(r,x.clone());return x}).catch(()=>m);return m||n}))});
