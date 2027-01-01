const V='eco-v18',FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','../gate.js'];
/* Ukurasa huulizwa mtandaoni kila mara, hata ukirudi nyuma; bila hivi simu hutoa toleo la zamani */
const get=r=>r.mode==='navigate'?fetch(r.url,{cache:'no-cache',credentials:'same-origin'}):/\.js(\?|$)/.test(r.url)?fetch(r,{cache:'no-cache'}):fetch(r),fresh=f=>f.map(x=>new Request(x,{cache:'no-cache'}));
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(fresh(FILES))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('eco-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
async function nav(e,r){try{const n=await get(r);const c=n.clone();caches.open(V).then(x=>x.put('./index.html',c));return n}catch(_){return (await caches.match('./index.html'))||Response.error()}}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;if(r.mode==='navigate'){e.respondWith(nav(e,r));return}e.respondWith(fetch(r).then(n=>{if(n.ok){const c=n.clone();caches.open(V).then(x=>x.put(r,c))}return n}).catch(()=>caches.match(r,{ignoreSearch:true})))});
