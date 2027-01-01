const V='ofisi-v14',FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./badge-96.png'];
/* Ukurasa huulizwa mtandaoni kila mara, hata ukirudi nyuma; bila hivi simu hutoa toleo la zamani */
const get=r=>r.mode==='navigate'?fetch(r.url,{cache:'no-cache',credentials:'same-origin'}):/\.js(\?|$)/.test(r.url)?fetch(r,{cache:'no-cache'}):fetch(r),fresh=f=>f.map(x=>new Request(x,{cache:'no-cache'}));
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(fresh(FILES))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ofisi-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||!u.pathname.includes('/ofisi/'))return;
 e.respondWith(get(r).then(n=>{if(n.ok){const c=n.clone();e.waitUntil(caches.open(V).then(x=>x.put(r,c)))}return n}).catch(()=>caches.match(r,{ignoreSearch:true}).then(h=>h||(r.mode==='navigate'?caches.match('./index.html'):Response.error()))))});
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){d={body:e.data?e.data.text():''}}
 e.waitUntil(self.registration.showNotification(d.title||'Mac Ofisi',{body:d.body||'',icon:'./icon-192.png',badge:'./badge-96.png',tag:d.tag||'ofisi',renotify:true,data:{num:d.num||''}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const n=e.notification.data?.num||'',u=new URL('./index.html'+(n?'#n-'+encodeURIComponent(n):''),self.registration.scope).href;
 e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(a=>{const w=a.find(c=>c.url.includes('/ofisi/'));if(w){w.navigate(u);return w.focus()}return clients.openWindow(u)}))});
