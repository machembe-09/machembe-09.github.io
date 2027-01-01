const V='hub-v4.2',FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png',...['sms','call','contacts','home','gallery','wallet'].map(x=>`./i/${x}.png`),'../icon-192.png',...['duka','agri','hospital','kazi','abp','eco','ofisi','mikopo','employers','daftari'].map(x=>`../${x}/icon-192.png`)];
/* Ukurasa huulizwa mtandaoni kila mara, hata ukirudi nyuma; bila hivi simu hutoa toleo la zamani */
const get=r=>r.mode==='navigate'?fetch(r.url,{cache:'no-cache',credentials:'same-origin'}):/\.js(\?|$)/.test(r.url)?fetch(r,{cache:'no-cache'}):fetch(r),fresh=f=>f.map(x=>new Request(x,{cache:'no-cache'}));
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(fresh(FILES))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('hub-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('.apk'))return;
 e.respondWith(get(r).then(n=>{if(n.ok){const c=n.clone();e.waitUntil(caches.open(V).then(x=>x.put(r,c)))}return n}).catch(()=>caches.match(r,{ignoreSearch:true}).then(h=>h||(r.mode==='navigate'?caches.match(new URL('./index.html',self.registration.scope).href):Response.error()))))});
