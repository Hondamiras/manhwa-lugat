// Oflayn ishlash: ilova fayllari qurilmada saqlanadi
const PRE="manhwa-lugat-",C=PRE+"bfb2c49453",F=PRE+"font";
const FILES=["./","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png"];
const CSS="https://fonts.googleapis.com/css2?family=Bangers&family=Figtree:wght@400;600;800&display=swap";
const fonts=async()=>{const c=await caches.open(F);if(await c.match(CSS))return;const r=await fetch(CSS);if(!r.ok)return;const t=await r.clone().text();
await Promise.all([...t.matchAll(/url\((https:\/\/fonts\.gstatic\.com[^)]+)\)/g)].map(m=>c.add(m[1])));await c.put(CSS,r)};
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))).then(()=>fonts().catch(()=>{})))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith(PRE)&&n!==C&&n!==F).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!=="GET")return;
if(u.origin===location.origin)e.respondWith(caches.open(C).then(async c=>(await c.match(r.mode==="navigate"?"./":r,{ignoreSearch:true}))||fetch(r)));
else if(u.host==="fonts.googleapis.com"||u.host==="fonts.gstatic.com")e.respondWith(caches.open(F).then(async c=>(await c.match(r.url))||fetch(r)))});
