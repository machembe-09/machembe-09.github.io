/* Mlango wa ruhusa wa Mac-App-Store: huuliza seva kama aliyeingia ameruhusiwa kutumia app hii.
   <script src="../gate.js" data-app="pesa" data-key="mikopo.ses"></script>
   Data yenyewe inalindwa na seva; hapa ni kumweleza mtu na kufunga skrini. */
(()=>{
const S=document.currentScript,APP=S.dataset.app,KEYS=S.dataset.key.split(','),F='gate.'+APP,PURGE=(S.dataset.purge||'').split(',').filter(Boolean);
const U='https://tajxjovqsagjxdxrdjrm.supabase.co/rest/v1/rpc/app_gate',A='sb_publishable_2g_gKeXCe6QpETo6jmi4Uw_ti7vnrTO';
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},put=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}};
const ses=()=>{try{return JSON.parse(get(KEYS[0])||'null')}catch(e){return null}};
const sub=t=>{try{return JSON.parse(atob(t.split('.')[1].replace(/-/g,'+').replace(/_/g,'/'))).sub}catch(e){return ''}};
let dlg=null,last='',at=0,busy=false;
function show(){if(dlg){if(!dlg.open)dlg.showModal();return}
  dlg=document.createElement('dialog');dlg.setAttribute('aria-label','Huna ruhusa');
  dlg.style.cssText='position:fixed;inset:0;width:100vw;height:100dvh;max-width:none;max-height:none;margin:0;padding:0;border:0;background:#002f94';
  const b=document.createElement('div');const h=b.attachShadow({mode:'open'});
  h.innerHTML=`<style>:host{display:block;height:100%}main{height:100%;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:28px 24px;color:#fff;text-align:center;font:16px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
svg{width:64px;height:64px;color:#16c955}h1{font-size:22px;line-height:1.25;margin:6px 0 0}p{margin:0 0 14px;max-width:34ch;color:#dbe5fb}button{font:inherit;font-weight:700;width:100%;max-width:320px;min-height:50px;border-radius:15px;border:1.5px solid #6f8fd6;background:none;color:#fff;cursor:pointer}button.p{background:#16c955;border-color:#16c955;color:#001b57}button:focus-visible{outline:3px solid #fff;outline-offset:2px}</style>
<main><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3M12 14.5v2"/></svg>
<h1>Huna ruhusa</h1><p>Wasiliana na mkurugenzi akupe ruhusa ya kutumia app hii.</p><button class="p" id="a">Angalia tena</button><button id="c">Ingia kwa akaunti nyingine</button></main>`;
  h.getElementById('a').onclick=async e=>{const t=e.target;t.disabled=true;t.textContent='Inaangalia…';await check(1);t.disabled=false;t.textContent='Angalia tena'};
  h.getElementById('c').onclick=()=>{KEYS.forEach(k=>put(k,null));put(F,null);location.reload()};
  dlg.addEventListener('cancel',e=>e.preventDefault());dlg.addEventListener('close',()=>{if(dlg)setTimeout(()=>dlg&&!dlg.open&&dlg.showModal(),0)});
  dlg.append(b);document.body.append(dlg);dlg.showModal()}
function hide(){if(!dlg)return;const d=dlg;dlg=null;d.remove();location.reload()}
async function check(force){const s=ses(),t=s&&s.at;if(!t){PURGE.forEach(k=>get(k)!==null&&put(k,null));if(dlg){const d=dlg;dlg=null;d.remove()}last='';return}
  const u=sub(t);if(get(F)===u&&u){PURGE.forEach(k=>get(k)!==null&&put(k,null));show()}
  if(busy||(!force&&t===last&&Date.now()-at<6e4))return;busy=true;last=t;at=Date.now();
  try{const r=await fetch(U,{method:'POST',headers:{apikey:A,Authorization:'Bearer '+t,'Content-Type':'application/json'},body:JSON.stringify({p_app:APP})});
    if((ses()||{}).at!==t)last='';else if(r.ok){const v=await r.json();if(v!=='on'&&typeof v==='string'){put(F,u);PURGE.forEach(k=>put(k,null));show()}else if(typeof v==='string'){put(F,null);hide()}}
    else if(r.status===401)at=Date.now()-5e4}catch(e){}finally{busy=false}}
const go=()=>{check();setInterval(()=>{if(!document.hidden)check()},700);document.addEventListener('visibilitychange',()=>{if(!document.hidden)check(Date.now()-at>1e4)})};
document.body?go():addEventListener('DOMContentLoaded',go);
})();
