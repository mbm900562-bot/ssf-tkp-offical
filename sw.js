const C="ssf-v27";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll([
  "./",
  "index.html",
  "css/downloads.css",
  "css/admin-dashboard.css",
  "js/downloads.js",
  "manifest.json",
  "icon-192.png",
  "icon-512.png",
  "icon-maskable.png",
  "apple-touch-icon.png",
  "favicon-32.png",
  "favicon-48.png",
  "logo.png",
  "logo-h.png",
  "ssf-logo.png",
  "ssf-tkp.png",
  "hero.jpg",
  "hero.mp4",
  "samastha-centenary.jpg",
  "leader1.jpg",
  "leader2.jpg",
  "leader3.jpg",
  "g1.jpg",
  "g2.jpg",
  "g3.jpg"
])).catch(()=>{}))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request;
  if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
  if(r.url.includes("/api/downloads")||r.url.toLowerCase().endsWith(".pdf")){
    e.respondWith(fetch(r));
    return;
  }
  if(r.headers.has("range")||r.url.endsWith(".mp4")){
    e.respondWith(fetch(r).catch(()=>caches.match(r)));
    return;
  }
  e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r).then(m=>m||caches.match("./"))));
});
