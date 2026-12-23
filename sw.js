/* Hibrit Atlet service worker. Sürüm her derlemede değişir: af29b3c421 */
const CACHE='hibrit-atlet-af29b3c421';
const FILES=["./", "index.html", "manifest.webmanifest", "apple-touch-icon.png", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "favicon-32.png", "fonts/fonts.css", "fonts/Barlow-400-latin-ext.woff2", "fonts/Barlow-400-latin.woff2", "fonts/Barlow-500-latin-ext.woff2", "fonts/Barlow-500-latin.woff2", "fonts/Barlow-600-latin-ext.woff2", "fonts/Barlow-600-latin.woff2", "fonts/BarlowCondensed-600-latin-ext.woff2", "fonts/BarlowCondensed-600-latin.woff2", "fonts/BarlowCondensed-700-latin-ext.woff2", "fonts/BarlowCondensed-700-latin.woff2"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('hibrit-atlet-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 if(r.mode==='navigate'){e.respondWith(caches.match('index.html').then(c=>c||fetch(r)));return}
 e.respondWith(caches.match(r).then(c=>c||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(ca=>ca.put(r,cp))}return res})))});
