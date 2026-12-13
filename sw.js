const C="mapquest-v17";const FC="mapquest-fonts-v1";
const F=["./","index.html","manifest.webmanifest","patch-192.png","patch-512.png","patch-mask-512.png","icon-180.png"];
const FONTS="https://fonts.googleapis.com/css2?family=Graduate&family=Orbitron:wght@600;800&family=Fredoka:wght@500;600;700&family=Righteous&family=B612:wght@400;700&family=B612+Mono:wght@400;700&family=Inter:wght@400;500;600;700&family=Zilla+Slab:wght@500;700&display=swap";
self.addEventListener("install",e=>{e.waitUntil(Promise.all([
  caches.open(C).then(c=>c.addAll(F)),
  caches.open(FC).then(c=>fetch(FONTS).then(r=>{if(!r.ok)return;const cp=r.clone();return c.put(FONTS,cp).then(()=>r.text()).then(css=>{
    const urls=[...css.matchAll(/url\((https:\/\/fonts\.gstatic\.com[^)]+)\)/g)].map(m=>m[1]);
    return Promise.all(urls.map(u=>fetch(u,{mode:"cors"}).then(fr=>fr.ok&&c.put(u,fr)).catch(()=>{})))})}).catch(()=>{}))
]));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==FC).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;const u=new URL(e.request.url);
  if(u.hostname==="fonts.googleapis.com"||u.hostname==="fonts.gstatic.com"){
    e.respondWith(caches.open(FC).then(c=>c.match(e.request).then(hit=>{const net=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}).catch(()=>hit);return hit||net})));return}
  if(u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match("index.html"))))});
