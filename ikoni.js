/* Ikoni mpya kwa app zilizowekwa kabla ya 1 Jan 2027. Ikoni imo ndani ya faili la APK, kwa hiyo Android huibadilisha mtu akisasisha faili hilo.
   APK mpya (v1.9+) hufungua ukurasa na ?ik=2; ikifunguliwa na APK yetu bila alama hiyo, ikoni yake ni ya zamani. */
(()=>{
const N=2,A=[['employers','Mac-Employers','Mac-Employers'],['mikopo','Mac-Pesa','Mac Pesa'],['hospital','Mac-Hospital','Mac-Hospital'],['kazi','Mac-Projects','Mac-Projects'],['abp','Mac-ABP','Mac-ABP'],['eco','Mac-Eco','Mac-Eco'],['ofisi','Mac-Ofisi','Mac Ofisi'],['duka','Mac-Duka','Mac-Duka'],['agri','Mac-Agri-Tech','Mac-Agri Tech'],['hub','Mac-App-Store','Mac-App-Store'],['pos','Mac-POS','Mac POS']];
const d=location.pathname.split('/')[1],a=A.find(x=>x[0]===d)||A[10],k=a[0],L='ik.'+k,Z='ik.z.'+k,OWN=/^android-app:\/\/(app\.machembe\.\w+|io\.github\.machembe_09\.twa|tz\.mac\.(pesa|ofisi))(\/|$)/;
const get=x=>{try{return localStorage.getItem(x)}catch(e){return null}},put=(x,v)=>{try{localStorage.setItem(x,v)}catch(e){}};
const q=new URLSearchParams(location.search).get('ik'),m=document.referrer.match(OWN);
if(q){put(L,q);history.replaceState(history.state,'',location.pathname+location.hash);if(+q>=N)return}
else if(m&&(performance.getEntriesByType('navigation')[0]||{}).type==='navigate')put(L,'0:'+m[1]);
const st=get(L)||'';if(!m||!st.startsWith('0:'))return;
/* APK za mwanzo zilikuwa na jina lingine la ndani: mpya inakaa pembeni yake, hivyo ya zamani inaondolewa */
const two=!st.startsWith('0:app.machembe.'),img=(k==='pos'?'/':'/'+k+'/')+(k==='hub'?'icon-192.png':'app-192.png');
function ask(){
 const f=document.activeElement;if(document.hidden||document.querySelector('dialog[open]')||(f&&/^(INPUT|TEXTAREA|SELECT)$/.test(f.tagName)))return setTimeout(ask,4000);
 let tap=0;const D=document.createElement('dialog');D.setAttribute('aria-label','Ikoni mpya ya '+a[2]);D.style.cssText='border:0;padding:0;background:none;width:min(360px,calc(100vw - 32px));max-width:none;margin:auto';
 const b=document.createElement('div'),h=b.attachShadow({mode:'open'});D.append(b);
 const css=`<style>main{background:#fff;color:#001b57;border-radius:22px;padding:24px 20px;text-align:center;font:16px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}img{width:84px;height:84px;border-radius:20px}h1{font-size:21px;line-height:1.25;margin:12px 0 6px}p,ol{margin:0 0 16px;color:#3b4a6b}ol{text-align:left;padding-left:22px}li{margin-bottom:6px}a,button{display:flex;align-items:center;justify-content:center;box-sizing:border-box;width:100%;min-height:50px;border-radius:14px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer}a{background:#16c955;color:#001b57}button{margin-top:8px;border:0;background:none;color:#0a47c9}a:focus-visible,button:focus-visible{outline:3px solid #0a47c9;outline-offset:2px}</style>`;
 const btn=t=>`<a href="/apk/${a[1]}.apk" download="${a[1]}.apk">${t}</a>`;
 h.innerHTML=css+`<main><img src="${img}" alt=""><h1>${a[2]} ina ikoni mpya</h1><p>Sasisha mara moja ili ibadilike kwenye simu yako. Data yako haifutiki.</p>${btn('Sasisha')}<button>Baadaye</button></main>`;
 const go=()=>setTimeout(()=>{h.innerHTML=css+`<main><img src="${img}" alt=""><h1>Inapakuliwa</h1><ol><li>Ikimaliza, bonyeza <b>Open</b> au taarifa ya <b>${a[1]}.apk</b> juu ya skrini.</li><li>Simu ikiomba ruhusa, washa <b>Allow from this source</b>, kisha rudi nyuma.</li><li>Bonyeza <b>${two?'Install':'Update'}</b>.</li>${two?'<li>Ukiona ikoni mbili, ondoa (Uninstall) ile ya zamani.</li>':''}</ol>${btn('Pakua tena')}<button>Sawa</button></main>`;bind()},300);
 const bind=()=>{h.querySelector('a').onclick=()=>{tap=1;go()};h.querySelector('button').onclick=()=>D.close()};
 D.addEventListener('close',()=>{put(Z,Date.now()-(tap?852e5:0));D.remove()});bind();document.body.append(D);D.showModal()}
if(Date.now()-(+get(Z)||0)>864e5)setTimeout(ask,2500);
})();
