/* The Stag of Nine Winters: keeps the game on the device after the first visit, so it opens fast and plays offline.
   Every file carries its version in its address, so an update is picked up on the next visit. */
const CODE='stag-code-1f1d3071fd',ART='stag-art-e3232bdbc1',SHELL=["./", "index.html", "app.js?v=1f1d3071fd", "style.css?v=1f1d3071fd", "manifest.webmanifest", "icons/icon-192.png", "fonts/alegreya-sans-latin-400-normal.woff2", "fonts/alegreya-sans-latin-500-normal.woff2", "fonts/alegreya-sans-latin-700-normal.woff2", "fonts/vollkorn-latin-500-normal.woff2", "fonts/vollkorn-latin-500-italic.woff2", "fonts/vollkorn-latin-600-normal.woff2"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CODE).then(c=>c.addAll(SHELL)))});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('stag-')&&k!==CODE&&k!==ART)await caches.delete(k);await self.clients.claim()})()));
// the page hands over the list of pictures it has just used, and they are kept without loading them twice
self.addEventListener('message',e=>{if(e.data?.type!=='keep')return;e.waitUntil((async()=>{const c=await caches.open(ART);for(const u of e.data.urls){if(!u.startsWith(self.registration.scope)||await c.match(u))continue;try{const r=await fetch(u,{cache:'force-cache'});if(r.ok)await c.put(u,r)}catch{}}})())});
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||!q.url.startsWith(self.registration.scope))return;
 if(q.mode==='navigate'){e.respondWith((async()=>{try{return await Promise.race([fetch(q,{cache:'no-cache'}),new Promise((_,n)=>setTimeout(n,4000))])}catch{return(await caches.match('./'))||fetch(q)}})());return}
 const art=u.pathname.includes('/a/');e.respondWith((async()=>{const c=await caches.open(art?ART:CODE),h=await c.match(q);if(h)return h;const r=await fetch(q);if(r.status===200&&(art||u.search))e.waitUntil(c.put(q,r.clone()).catch(()=>{}));return r})())});
