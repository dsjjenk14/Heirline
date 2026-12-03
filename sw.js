// HEIRLINE offline support: core files are cached on install, card art is cached as it's seen.
const V='heirline-v33';
const CORE=['./','index.html','engine.js','net.js','roomshim.js','p2p.js','acct.js','flavor.js','ctxt.js','lore.js','lore2.js','lore3.js','lore4.js','lore5.js','lore6.js','lore7.js','lorecr.js','bg.jpg','cards/back.jpg','fonts/Montserrat.ttf','fonts/Cinzel.ttf','manifest.webmanifest','icons/icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  if(r.url.endsWith('.mp4'))return;
  const core=/\.(html|js|webmanifest)$/.test(new URL(r.url).pathname)||r.mode==='navigate';
  if(core){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));return}
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res})))});
