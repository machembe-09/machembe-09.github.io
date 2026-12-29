/* Machembe: kukata (crop) picha kabla ya kupakiwa. Inatumiwa na Mac POS, Mac-Duka, Mac Pesa, Mac-Employers na fomu ya usajili.
   Kila <input type="file"> ya picha inapita hapa yenyewe. data-crop="1" = anza na mraba, data-crop="no" = usikate.
   Kwa input isiyo kwenye ukurasa: const f = await MacCrop(file)  (null = ameghairi). */
(function(){'use strict';
const CSS=`*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}.w{position:fixed;inset:0;display:flex;flex-direction:column;background:#000c24;color:#fff;font:16px/1.4 system-ui,-apple-system,Roboto,sans-serif;padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom);user-select:none;-webkit-user-select:none}
.h{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 14px}.h b{font-size:18px}.h small{display:block;color:#aab8dc;font-size:13px;font-weight:400}
.s{flex:1;min-height:0;position:relative;overflow:hidden;touch-action:none}.s canvas{position:absolute;display:block}
.r{position:absolute;outline:2px solid #fff;box-shadow:0 0 0 9999px rgba(0,8,26,.68);touch-action:none;cursor:move}
.r i{position:absolute;background:rgba(255,255,255,.38);pointer-events:none}.r u{position:absolute;width:48px;height:48px;margin:-24px;touch-action:none}
.r u:after{content:"";position:absolute;left:14px;top:14px;width:20px;height:20px;border-radius:50%;background:#16c955;border:3px solid #fff}
.c{display:flex;gap:8px;overflow-x:auto;padding:12px 14px 4px;scrollbar-width:none}.c::-webkit-scrollbar{display:none}
button{font:inherit;font-weight:600;color:#fff;background:#12265a;border:1px solid #2b4180;border-radius:14px;min-height:46px;padding:8px 15px;white-space:nowrap;cursor:pointer}
button:focus-visible{outline:3px solid #9db5ff;outline-offset:2px}.c button{border-radius:23px;font-size:14.5px}.c .on{background:#fff;color:#001b57;border-color:#fff}
.b{display:flex;gap:10px;padding:10px 14px 14px}.b button{flex:1}.b .k{background:#16c955;color:#001b57;border-color:#16c955}.t{background:none;border-color:transparent;min-width:46px;padding:8px}`;
const RT=[['Huru',0],['Mraba',1],['4:3',4/3],['3:4',3/4],['16:9',16/9]],load=f=>new Promise((y,n)=>{const i=new Image(),u=URL.createObjectURL(f);i.onload=()=>{URL.revokeObjectURL(u);y(i)};i.onerror=()=>{URL.revokeObjectURL(u);n(new Error('x'))};i.src=u});
const isImg=f=>f&&/^image\//.test(f.type)&&!/svg|gif/.test(f.type);
async function crop(file,o={}){if(!isImg(file))return file;let im;try{im=await load(file)}catch{return file}if(!im.width||!im.height)return file;
 return new Promise(done=>{
  const host=document.createElement('dialog');host.style.cssText='position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:0;border:0;background:#000c24;overflow:hidden';host.setAttribute('aria-label','Kata picha');
  const box=document.createElement('div');host.append(box);const R=box.attachShadow({mode:'open'});
  R.innerHTML=`<style>${CSS}</style><div class="w"><div class="h"><div><b>Kata picha</b><small>${o.of>1?`Picha ${o.no} kati ya ${o.of}. `:''}Vuta pembe au kingo</small></div><button class="t" data-x="rot" aria-label="Zungusha picha"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.3 6.3"/><path d="M20 4v7h-7"/></svg></button></div>
  <div class="s"><canvas></canvas><div class="r"><i style="left:33.33%;top:0;width:1px;height:100%"></i><i style="left:66.66%;top:0;width:1px;height:100%"></i><i style="top:33.33%;left:0;height:1px;width:100%"></i><i style="top:66.66%;left:0;height:1px;width:100%"></i>${[['nw',0,0],['n',50,0],['ne',100,0],['e',100,50],['se',100,100],['s',50,100],['sw',0,100],['w',0,50]].map(([d,x,y])=>`<u data-d="${d}" style="left:${x}%;top:${y}%"></u>`).join('')}</div></div>
  <div class="c">${RT.map(([t,v],i)=>`<button data-r="${i}">${t}</button>`).join('')}</div><div class="b"><button data-x="no">Ghairi</button><button data-x="all">Picha nzima</button><button class="k" data-x="ok">Kata</button></div></div>`;
  const q=s=>R.querySelector(s),st=q('.s'),cv=q('canvas'),rc=q('.r');let rot=0,B,k=1,ox=0,oy=0,asp=0,c;
  /* B: picha kamili (imezungushwa, upande mrefu usiozidi 2600); c: eneo la kukata kwa vipimo vya B */
  const base=()=>{const s=Math.min(1,2600/Math.max(im.width,im.height)),w=Math.round(im.width*s),h=Math.round(im.height*s);cv.width=rot%2?h:w;cv.height=rot%2?w:h;const g=cv.getContext('2d');g.translate(cv.width/2,cv.height/2);g.rotate(rot*Math.PI/2);g.drawImage(im,-w/2,-h/2,w,h);B={w:cv.width,h:cv.height}};
  const fit=()=>{const w=st.clientWidth-44,h=st.clientHeight-44;k=Math.min(w/B.w,h/B.h);ox=(st.clientWidth-B.w*k)/2;oy=(st.clientHeight-B.h*k)/2;cv.style.cssText=`left:${ox}px;top:${oy}px;width:${B.w*k}px;height:${B.h*k}px`;draw()};
  const draw=()=>{rc.style.cssText=`left:${ox+c.x*k}px;top:${oy+c.y*k}px;width:${c.w*k}px;height:${c.h*k}px`;R.querySelectorAll('.c button').forEach(b=>{const on=RT[b.dataset.r][1]===asp;b.className=on?'on':'';b.setAttribute('aria-pressed',on)});R.querySelectorAll('u').forEach(u=>u.style.display=asp&&u.dataset.d.length===1?'none':'')};
  const set=a=>{asp=a;if(!a)c=c||{x:0,y:0,w:B.w,h:B.h};else{let w=B.w,h=w/a;if(h>B.h){h=B.h;w=h*a}c={x:(B.w-w)/2,y:(B.h-h)/2,w,h}}draw()};
  const end=v=>{removeEventListener('resize',fit);if(host.open)host.close();host.remove();done(v)};
  host.addEventListener('cancel',e=>{e.preventDefault();end(null)});for(const t of['click','input','change','keydown','submit','touchstart','touchmove','pointerdown'])host.addEventListener(t,e=>e.stopPropagation());
  let g=null;st.onpointerdown=e=>{const u=e.target.closest('u'),d=u?u.dataset.d:e.target.closest('.r')?'m':'';if(!d)return;e.preventDefault();st.setPointerCapture(e.pointerId);g={d,x:e.clientX,y:e.clientY,c:{...c},id:e.pointerId}};
  st.onpointermove=e=>{if(!g||e.pointerId!==g.id)return;const dx=(e.clientX-g.x)/k,dy=(e.clientY-g.y)/k,s=g.c,mn=Math.min(48/k,B.w,B.h);let l=s.x,t=s.y,r=s.x+s.w,b=s.y+s.h;
   if(g.d==='m'){c={...s,x:Math.max(0,Math.min(B.w-s.w,s.x+dx)),y:Math.max(0,Math.min(B.h-s.h,s.y+dy))};return draw()}
   if(g.d.includes('w'))l=Math.max(0,Math.min(r-mn,l+dx));if(g.d.includes('e'))r=Math.min(B.w,Math.max(l+mn,r+dx));if(g.d.includes('n'))t=Math.max(0,Math.min(b-mn,t+dy));if(g.d.includes('s'))b=Math.min(B.h,Math.max(t+mn,b+dy));
   if(asp){const W=g.d.includes('w'),N=g.d.includes('n');let w=Math.max(r-l,(b-t)*asp);w=Math.min(w,W?s.x+s.w:B.w-s.x,(N?s.y+s.h:B.h-s.y)*asp);const h=w/asp;l=W?s.x+s.w-w:s.x;t=N?s.y+s.h-h:s.y;r=l+w;b=t+h}
   c={x:l,y:t,w:r-l,h:b-t};draw()};st.onpointerup=st.onpointercancel=()=>g=null;
  const out=a=>{const x=Math.max(0,Math.round(a.x)),y=Math.max(0,Math.round(a.y)),w=Math.max(1,Math.min(B.w-x,Math.round(a.w))),h=Math.max(1,Math.min(B.h-y,Math.round(a.h)));if(!rot&&w===B.w&&h===B.h)return end(file);
   const n=document.createElement('canvas'),png=file.type==='image/png';n.width=w;n.height=h;n.getContext('2d').drawImage(cv,x,y,w,h,0,0,w,h);n.toBlob(z=>end(z?new File([z],(file.name||'picha').replace(/\.\w+$/,'')+(png?'.png':'.jpg'),{type:z.type,lastModified:Date.now()}):file),png?'image/png':'image/jpeg',.92)};
  R.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.r)return set(RT[b.dataset.r][1]);const x=b.dataset.x;if(x==='no')end(null);if(x==='all')out({x:0,y:0,w:B.w,h:B.h});if(x==='ok')out(c);if(x==='rot'){rot=(rot+1)%4;base();c=null;set(asp&&asp!==1?1/asp:asp);if(!RT.some(v=>v[1]===asp))asp=0;fit()}});
  document.body.append(host);host.showModal();base();c=null;set(+o.asp||0);fit();addEventListener('resize',fit);q('.k').focus({preventScroll:true})})}
window.MacCrop=crop;
/* Kuchagua picha ileile tena (ili kuikata upya) lazima kufungue ukataji tena */
document.addEventListener('click',e=>{const t=e.target;if(t&&t.type==='file'&&/image/.test(t.accept||'')&&t.dataset.crop!=='no')t.value=''},true);
/* Kamata uchaguzi wa picha kabla app haijaupata, kata, kisha mpe app picha iliyokatwa */
document.addEventListener('change',async e=>{const t=e.target;if(!t||t.type!=='file'||t.__mc||t.dataset.crop==='no'||!t.files)return;const F=[...t.files],n=F.filter(isImg).length;if(!n)return;
 e.stopImmediatePropagation();const out=[];let no=0;for(const f of F){if(!isImg(f)){out.push(f);continue}no++;const r=await crop(f,{asp:t.dataset.crop,no,of:n});if(r)out.push(r)}
 if(!out.length){t.value='';return}try{const d=new DataTransfer();out.forEach(f=>d.items.add(f));t.files=d.files}catch{}t.__mc=1;try{t.dispatchEvent(new Event('change',{bubbles:true}))}finally{t.__mc=0}},true);
})();
