/* Mlango wa ruhusa wa Mac-App-Store: huuliza seva kama aliyeingia ameruhusiwa kutumia app hii.
   <script src="../gate.js" data-app="pesa" data-key="mikopo.ses"></script>
   Data yenyewe inalindwa na seva; hapa ni kumweleza mtu na kufunga skrini. */
(()=>{
const S=document.currentScript,APP=S.dataset.app,KEYS=S.dataset.key.split(','),F='gate.'+APP,PURGE=(S.dataset.purge||'').split(',').filter(Boolean);
const U='https://tajxjovqsagjxdxrdjrm.supabase.co/rest/v1/rpc/app_gate',A='sb_publishable_2g_gKeXCe6QpETo6jmi4Uw_ti7vnrTO';
const FN='https://tajxjovqsagjxdxrdjrm.supabase.co/functions/v1/account',WP={pos:['machembe_pos','mg_ack'],pesa:['mikopo.'],hospital:['hosp.'],kazi:['kazi.'],employers:['empl.'],abp:['abp.'],eco:['eco.']}[APP]||[],WF='gate.wipe.'+APP;
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},put=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}};
const ses=()=>{try{return JSON.parse(get(KEYS[0])||'null')}catch(e){return null}};
const sub=t=>{try{return JSON.parse(atob(t.split('.')[1].replace(/-/g,'+').replace(/_/g,'/'))).sub}catch(e){return ''}};
let dlg=null,last='',at=0,busy=false,mu='',md=null;
/* Akaunti imefungwa au mtu ameondolewa kazini: data ya kazi ya app hii inafutwa kwenye simu. Inafutwa tena ukurasa ukifunguka upya, kabla app haijaisoma. */
const wipe=()=>{try{Object.keys(localStorage).filter(k=>WP.some(p=>k.startsWith(p))).forEach(k=>localStorage.removeItem(k))}catch(e){}};
const closed=()=>{put(WF,'1');wipe();location.reload()};
if(get(WF)){wipe();if(get(WF)==='1'){put(WF,null);addEventListener('load',()=>note('Akaunti yako imefungwa. Wasiliana na mkurugenzi.'))}}
function note(m){const d=document.createElement('div');d.setAttribute('role','alert');d.textContent=m;d.style.cssText='position:fixed;left:16px;right:16px;top:calc(16px + env(safe-area-inset-top));z-index:2147483647;background:#7a1020;color:#fff;border-radius:14px;padding:14px 16px;font:600 15px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;text-align:center;box-shadow:0 8px 28px #0006';(document.querySelector('dialog[open]')||document.body).append(d);setTimeout(()=>d.remove(),8000)}
/* Seva ikisema akaunti imefungwa: wakati wa kuhuisha kipindi inafuta data, wakati wa kuingia inaeleza sababu */
const fe0=window.fetch;window.fetch=async(...a)=>{const r=await fe0.apply(window,a);try{const u=String(a[0]&&a[0].url||a[0]);if(r.status===400&&u.includes('/auth/v1/token?')){const j=await r.clone().json();if((j.error_code||j.code)==='user_banned'){if(u.includes('grant_type=refresh_token'))closed();else note('Akaunti hii imefungwa. Wasiliana na mkurugenzi.')}}}catch(e){}return r};
/* Mkurugenzi ameweka password mpya: mwenyewe lazima aweke yake kabla ya kuendelea */
async function own(u,t){if(mu===u||md)return;try{const r=await fe0(U.replace('app_gate','acct_must'),{method:'POST',headers:{apikey:A,Authorization:'Bearer '+t,'Content-Type':'application/json'},body:'{}'});if(!r.ok)return;const v=await r.json();if(v===true)mustDlg();else mu=u}catch(e){}}
function mustDlg(){md=document.createElement('dialog');md.setAttribute('aria-label','Weka password yako');md.style.cssText='position:fixed;inset:0;width:100vw;height:100dvh;max-width:none;max-height:none;margin:0;padding:0;border:0;background:#002f94';
  const b=document.createElement('div');b.style.height='100%';const h=b.attachShadow({mode:'open'});
  h.innerHTML=`<style>form{min-height:100%;box-sizing:border-box;display:flex;flex-direction:column;justify-content:center;gap:10px;max-width:400px;margin:auto;padding:28px 24px;color:#fff;font:16px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}h1{font-size:24px;line-height:1.25;margin:0}p{margin:0 0 8px;color:#dbe5fb}label{font-weight:600;font-size:14px}input[type=password],input[type=text]{font:inherit;width:100%;box-sizing:border-box;min-height:50px;border-radius:13px;border:1.5px solid #6f8fd6;background:#fff;color:#001b57;padding:10px 14px}.c{display:flex;align-items:center;gap:10px;min-height:44px}.c input{width:22px;height:22px}#e{color:#ffd0d0;font-weight:600;min-height:24px}button{font:inherit;font-weight:700;min-height:50px;border-radius:15px;border:1.5px solid #6f8fd6;background:none;color:#fff}button.p{background:#16c955;border-color:#16c955;color:#001b57}button:disabled{opacity:.6}:focus-visible{outline:3px solid #fff;outline-offset:2px}</style>
<form><h1>Weka password yako</h1><p>Mkurugenzi amekuwekea password ya muda. Weka yako mwenyewe ili uendelee. Usimwambie mtu yeyote.</p><label for="a">Password mpya (angalau herufi 8)</label><input id="a" type="password" autocomplete="new-password"><label for="b">Irudie</label><input id="b" type="password" autocomplete="new-password"><label class="c"><input type="checkbox" id="s">Onyesha password</label><div id="e" role="alert"></div><button class="p" id="k">Hifadhi na uendelee</button><button type="button" id="o">Toka</button></form>`;
  const q=i=>h.getElementById(i);q('s').onchange=()=>['a','b'].forEach(i=>q(i).type=q('s').checked?'text':'password');
  q('o').onclick=()=>{KEYS.forEach(k=>put(k,null));location.reload()};
  h.querySelector('form').onsubmit=async ev=>{ev.preventDefault();const p=q('a').value,k=q('k'),er=m=>q('e').textContent=m;if(p.length<8)return er('Password iwe angalau herufi 8.');if(p!==q('b').value)return er('Password hazifanani. Ziandike tena.');k.disabled=true;er('');
    try{const s=ses(),r=await fe0(FN,{method:'POST',headers:{apikey:A,Authorization:'Bearer '+s.at,'Content-Type':'application/json'},body:JSON.stringify({act:'passwd',password:p})}),j=await r.json().catch(()=>({}));if(!r.ok)throw{m:j.msg};take(j.ses);location.reload()}catch(x){er(x.m||'Hakuna mtandao. Jaribu tena.');k.disabled=false}};
  md.addEventListener('cancel',e=>e.preventDefault());md.addEventListener('close',()=>setTimeout(()=>md&&!md.open&&md.showModal(),0));md.append(b);document.body.append(md);md.showModal()}
/* Kipindi kipya baada ya kubadilisha password; bila hicho mtu anaingia upya */
const take=j=>{const s=ses();if(!j||!s)return KEYS.forEach(k=>put(k,null));s.at=j.access_token;s.rt=j.refresh_token;if('exp'in s)s.exp=Date.now()+(j.expires_in||3600)*1e3;put(KEYS[0],JSON.stringify(s))};
window.acctTake=take;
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
    if((ses()||{}).at!==t)last='';else if(r.ok){const v=await r.json();if(v==='none')return closed();if(v==='on')own(u,t);if(v!=='on'&&typeof v==='string'){put(F,u);PURGE.forEach(k=>put(k,null));show()}else if(typeof v==='string'){put(F,null);hide()}}
    else if(r.status===401)at=Date.now()-5e4}catch(e){}finally{busy=false}}
const go=()=>{check();setInterval(()=>{if(!document.hidden)check()},700);document.addEventListener('visibilitychange',()=>{if(!document.hidden)check(Date.now()-at>1e4)})};
document.body?go():addEventListener('DOMContentLoaded',go);
})();
