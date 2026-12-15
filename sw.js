const V='machembe-v15.6',FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// Ukurasa: pakua wote kwanza; mtandao ukichelewa sekunde 4, fungua toleo lililohifadhiwa na endelea kupakua jipya nyuma
async function nav(e,r){const hit=()=>caches.match(r,{ignoreSearch:true}).then(h=>h||caches.match('./index.html'));
 const net=fetch(r).then(async n=>{const b=await n.blob(),x=()=>new Response(b,{status:n.status,statusText:n.statusText,headers:n.headers});if(n.ok&&!n.redirected){const c=await caches.open(V);await c.put(r,x())}return n.redirected?n.url&&Response.redirect(n.url):x()});
 e.waitUntil(net.catch(()=>{}));
 const w=await Promise.race([net.catch(()=>null),new Promise(k=>setTimeout(()=>k(null),4000))]);
 return w||await hit()||net}
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||u.pathname.includes('/mikopo/'))return;
 if(r.mode==='navigate'){e.respondWith(nav(e,r));return}
 e.respondWith(fetch(r).then(n=>{if(n.ok){const c=n.clone();caches.open(V).then(x=>x.put(r,c))}return n}).catch(()=>caches.match(r,{ignoreSearch:true}).then(h=>h||caches.match('./index.html'))))});
const FN='https://tajxjovqsagjxdxrdjrm.supabase.co/functions/v1/notify';
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){d={body:e.data?e.data.text():''}}e.waitUntil(self.registration.showNotification(d.title||'Mac-POS',{body:d.body||'Ujumbe mpya',icon:'./icon-192.png',badge:'./icon-192.png',tag:d.tag||'chat',renotify:true,data:{u:'./index.html',mid:d.mid||''},actions:[{action:'reply',type:'text',title:'Jibu',placeholder:'Andika jibu...'}]}))});
self.addEventListener('notificationclick',e=>{const n=e.notification;n.close();
 if(e.action==='reply'){e.waitUntil((async()=>{const txt=String(e.reply||'').trim();if(!txt)return;let ok=false;
  try{const sub=await self.registration.pushManager.getSubscription();if(sub){const r=await fetch(FN,{method:'POST',body:JSON.stringify({action:'reply',endpoint:sub.endpoint,text:txt,rp:(n.data&&n.data.mid)||''})});ok=r.ok}}catch(x){}
  if(!ok)await self.registration.showNotification('Mac-POS',{body:'Jibu halikutumwa. Fungua app ujaribu tena.',icon:'./icon-192.png',tag:'chat-err'})})());return}
 e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if('focus' in c)return c.focus()}return clients.openWindow('./index.html')}))});
