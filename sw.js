const C='page-1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
u.search='';u.hash='';const k=u.href;
e.respondWith((async()=>{const c=await caches.open(C),hit=await c.match(k);
if(hit&&/[0-9a-f]{24}[.]bin$/.test(u.pathname))return hit;
try{const r=await fetch(k,{cache:'no-cache'});if(r.ok)await c.put(k,r.clone());return r}catch(x){if(hit)return hit;throw x}})())});
