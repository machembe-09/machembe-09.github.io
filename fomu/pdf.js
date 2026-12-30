/* PDF ya fomu ya usajili (maandishi halisi, si picha). Inatumiwa na ukurasa wa fomu na Mac-Employers. */
(function(){'use strict';
const W1='278 278 355 556 556 889 667 191 333 333 389 584 278 333 278 278 556 556 556 556 556 556 556 556 556 556 278 278 584 584 584 556 1015 667 667 722 722 667 611 778 722 278 500 667 556 833 722 778 667 778 722 667 611 722 667 944 667 667 611 278 278 278 469 556 333 556 556 500 556 556 278 556 556 222 222 500 222 833 556 556 556 556 333 500 278 556 500 722 500 500 500 334 260 334 584'.split(' ').map(Number),
W2='278 333 474 556 556 889 722 238 333 333 389 584 278 333 278 278 556 556 556 556 556 556 556 556 556 556 333 333 584 584 584 611 975 722 722 722 722 667 611 778 722 278 556 722 611 833 722 778 667 778 722 667 611 722 667 944 667 667 611 333 278 333 584 556 333 556 611 556 611 556 333 611 611 278 278 556 278 889 611 611 611 611 389 556 333 611 556 778 556 556 500 389 280 389 584'.split(' ').map(Number);
const cln=s=>String(s??'').replace(/[\u2018\u2019\u02bc]/g,"'").replace(/[\u201c\u201d]/g,'"').replace(/[\u2013\u2014]/g,'-').replace(/\u00a0/g,' ').normalize('NFC').replace(/[^\x20-\x7e\xa1-\xff]/g,'?');
const wd=(s,z,b)=>{let w=0;for(const c of s){const k=c.charCodeAt(0);w+=k<127?(b?W2:W1)[k-32]:556}return w*z/1000};
const wrap=(s,z,b,m)=>{const o=[];let l='';for(let w of cln(s).split(' ')){while(wd(w,z,b)>m){let n=w.length;while(wd(w.slice(0,n),z,b)>m)n--;if(l){o.push(l);l=''}o.push(w.slice(0,n));w=w.slice(n)}const t=l?l+' '+w:w;if(wd(t,z,b)>m){o.push(l);l=w}else l=t}if(l)o.push(l);return o};
const jpg=(src,max)=>new Promise((y,n)=>{const i=new Image();i.onload=()=>{const k=Math.min(1,max/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(i.width*k));c.height=Math.max(1,Math.round(i.height*k));const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(i,0,0,c.width,c.height);const b=atob(c.toDataURL('image/jpeg',.82).split(',')[1]);y({w:c.width,h:c.height,b})};i.onerror=()=>n(new Error('Picha haisomeki.'));i.src=src});
const MN=['Januari','Februari','Machi','Aprili','Mei','Juni','Julai','Agosti','Septemba','Oktoba','Novemba','Desemba'];
const dt=d=>d?+d.slice(8,10)+' '+MN[+d.slice(5,7)-1]+' '+d.slice(0,4):'';
const dts=t=>{const d=new Date(new Date(t).getTime()+108e5).toISOString();return dt(d)+', saa '+d.slice(11,16)+' (EAT)'};
/* o: {co, d:taarifa, terms, at:muda wa kutuma, job:[[lebo,thamani]]} */
window.fomuPDF=async o=>{const d=o.d,L=50,R=545,pg=[],im=[];let c,y;
 const esc=s=>s.replace(/[\\()]/g,'\\$&'),tx=(s,x,yy,z,b,col)=>c.push(`${col||'0 0.106 0.341'} rg BT /F${b?2:1} ${z} Tf ${x.toFixed(1)} ${yy.toFixed(1)} Td (${esc(cln(s))}) Tj ET`);
 const np=()=>{c=[];pg.push(c);y=790},room=h=>{if(y-h<56)np()};
 const pic=async(src,max)=>{const j=await jpg(src,max);im.push(j);j.n=im.length;return j},put=(j,x,yy,w,h)=>c.push(`q ${w.toFixed(1)} 0 0 ${h.toFixed(1)} ${x.toFixed(1)} ${yy.toFixed(1)} cm /I${j.n} Do Q`);
 np();c.push('0 0.184 0.58 rg 0 772 595 70 re f');tx(o.co||'Machembe',L,812,17,1,'1 1 1');tx('Fomu ya usajili wa mfanyakazi',L,790,11,0,'0.85 0.9 1');y=746;
 if(d.img){const j=await pic(d.img,400);const k=86/Math.max(j.w,j.h);put(j,R-j.w*k,y-j.h*k,j.w*k,j.h*k)}tx(d.name,L,y-20,19,1);tx('Fomu ilitumwa '+dts(o.at),L,y-38,9.5,0,'0.34 0.38 0.5');y-=100;
 const sec=(t,rows)=>{rows=rows.filter(r=>r[1]);if(!rows.length)return;room(50);y-=12;tx(t,L,y,12,1,'0 0.184 0.58');y-=7;c.push(`0.83 0.87 0.94 RG 0.8 w ${L} ${y} m ${R} ${y} l S`);y-=15;for(const[a,b]of rows){const w=wrap(b,10.5,0,R-L-160);room(w.length*14+2);tx(a,L,y,10,0,'0.34 0.38 0.5');for(const s of w){tx(s,L+160,y,10.5);y-=14}y-=2}};
 sec('Taarifa binafsi',[['Jina kamili',d.name],['Jinsia',d.sex],['Tarehe ya kuzaliwa',dt(d.dob)],['Simu',d.phone],['Simu ya pili',d.phone2],['Barua pepe',d.email],['Hali ya ndoa',d.mar],['Elimu',d.edu],['Ujuzi na uzoefu',d.exp]]);
 sec('Makazi',[['Mkoa',d.region],['Wilaya',d.dist],['Kata',d.ward],['Mtaa au kijiji',d.street]]);
 sec('Ndugu wa karibu',[['Jina',d.kin],['Uhusiano',d.kinRel],['Simu',d.kinPhone]]);
 sec('Mdhamini',[['Jina',d.gua],['Simu',d.guaPhone],['Kazi yake',d.guaJob]]);
 sec('Utambulisho',[['Kitambulisho',d.idt],['Namba',d.idno],['TIN',d.tin],['NSSF',d.nssf]]);
 sec('Vyeti vilivyoambatishwa',(d.certs||[]).map((x,i)=>['Cheti '+(i+1),x.t]));
 sec('Njia ya malipo',[['Hulipwa kupitia',d.payVia],['Namba',d.payNo],['Jina la akaunti',d.payName]]);
 if(o.job)sec('Kazi (imejazwa na ofisi)',o.job);
 np();tx('Masharti ya kazi',L,y,14,1,'0 0.184 0.58');y-=20;
 for(const t of (o.terms||'').split('\n').map(x=>x.trim()).filter(Boolean)){const m=/^(\d+\.)\s*(.*)$/.exec(t);if(!m){room(50);y-=6;tx(t,L,y,11,1);y-=16;continue}const w=wrap(m[2],10.5,0,R-L-24);room(w.length*14+4);tx(m[1],L,y,10.5);for(const s of w){tx(s,L+24,y,10.5);y-=14}y-=3}
 room(170);y-=14;c.push(`0.83 0.87 0.94 RG 0.8 w ${L} ${y} m ${R} ${y} l S`);y-=18;for(const s of wrap('Mimi, '+d.name+', nimesoma na kuelewa masharti haya, na ninakubali kuyafuata. Nathibitisha kuwa taarifa nilizojaza kwenye fomu hii ni za kweli.',10.5,1,R-L)){tx(s,L,y,10.5,1);y-=14}
 const sg=await pic(d.sig,900),k=Math.min(220/sg.w,80/sg.h);y-=sg.h*k+6;put(sg,L,y,sg.w*k,sg.h*k);c.push(`0 0.106 0.341 RG 0.8 w ${L} ${y-3} m ${L+240} ${y-3} l S`);tx('Saini ya mfanyakazi',L,y-16,9.5,0,'0.34 0.38 0.5');tx('Tarehe: '+dts(o.at),L+270,y-16,9.5,0,'0.34 0.38 0.5');
 const ids=[d.idimg,d.idimg2].filter(Boolean);if(ids.length){np();tx('Nakala ya kitambulisho ('+(d.idt||'')+')',L,y,14,1,'0 0.184 0.58');y-=16;for(const s of ids){const j=await pic(s,1500),q=Math.min((R-L)/j.w,(ids.length>1?335:660)/j.h);y-=j.h*q;put(j,L,y,j.w*q,j.h*q);y-=14}}
 pg.forEach((a,i)=>{c=a;tx(cln(d.name)+' - ukurasa '+(i+1)+' kati ya '+pg.length,L,30,8.5,0,'0.34 0.38 0.5')});
 return asm(pg,im)};
/* Hati ya jumla (payslip, barua). o: {co,kind,title,sub,secs:[[kichwa,[[lebo,thamani]]]],paras:[],big:[lebo,thamani],sign:[jina,picha],signline,by,foot} */
window.hatiPDF=async o=>{const L=50,R=545,pg=[],im=[];let c,y;const esc=s=>s.replace(/[\\()]/g,'\\$&'),tx=(s,x,yy,z,b,col)=>c.push(`${col||'0 0.106 0.341'} rg BT /F${b?2:1} ${z} Tf ${x.toFixed(1)} ${yy.toFixed(1)} Td (${esc(cln(s))}) Tj ET`),mu='0.34 0.38 0.5';
 const np=()=>{c=[];pg.push(c);y=790},room=h=>{if(y-h<60)np()};np();c.push('0 0.184 0.58 rg 0 772 595 70 re f');tx(o.co||'Machembe',L,812,17,1,'1 1 1');tx(o.kind||'',L,790,11,0,'0.85 0.9 1');y=734;
 for(const s of wrap(o.title,18,1,R-L)){tx(s,L,y,18,1);y-=22}if(o.sub){tx(o.sub,L,y,10.5,0,mu);y-=22}
 for(const p of o.paras||[]){if(!p.trim()){y-=8;continue}for(const s of wrap(p,11.5,0,R-L)){room(18);tx(s,L,y,11.5);y-=17}y-=5}
 for(const[t,q]of o.secs||[]){const rows=q.filter(r=>r[1]);if(!rows.length)continue;room(56);y-=12;tx(t,L,y,12,1,'0 0.184 0.58');y-=7;c.push(`0.83 0.87 0.94 RG 0.8 w ${L} ${y} m ${R} ${y} l S`);y-=16;for(const[a,b]of rows){const w=wrap(b,10.5,0,R-L-190),q=wrap(a,10.5,0,180),n=Math.max(w.length,q.length);room(n*14+4);q.forEach((s,i)=>tx(s,L,y-i*14,10.5,0,mu));w.forEach((s,i)=>tx(s,L+190,y-i*14,10.5));y-=n*14+4}}
 if(o.big){room(64);y-=54;c.push(`0.93 0.96 1 rg ${L} ${y} ${R-L} 46 re f`);tx(o.big[0],L+14,y+18,12,1);tx(o.big[1],R-14-wd(cln(o.big[1]),17,1),y+16,17,1);y-=10}
 if(o.sign){room(120);const j=await jpg(o.sign[1],700);im.push(j);j.n=im.length;const k=Math.min(190/j.w,76/j.h);y-=j.h*k+12;c.push(`q ${(j.w*k).toFixed(1)} 0 0 ${(j.h*k).toFixed(1)} ${L} ${y.toFixed(1)} cm /I${j.n} Do Q`);tx('Saini ya '+o.sign[0],L,y-14,9.5,0,mu);y-=26}
 if(o.signline){room(100);y-=70;c.push(`0 0.106 0.341 RG 0.8 w ${L} ${y} m ${L+220} ${y} l S`);tx(o.by||'',L,y-15,11,1);tx(o.signline,L,y-29,10,0,mu)}else if(o.by){room(30);y-=16;tx('Imeandikwa na '+o.by,L,y,10,0,mu)}
 pg.forEach((a,i)=>{c=a;tx((o.foot||'')+(pg.length>1?' - ukurasa '+(i+1)+' kati ya '+pg.length:''),L,30,8.5,0,mu)});return asm(pg,im)};
function asm(pg,im){const ob=[],n0=5,ni=n0+im.length;ob[1]='<</Type/Catalog/Pages 2 0 R>>';ob[2]=`<</Type/Pages/Count ${pg.length}/Kids[${pg.map((_,i)=>ni+i*2+' 0 R').join(' ')}]>>`;
 ob[3]='<</Type/Font/Subtype/Type1/BaseFont/Helvetica/Encoding/WinAnsiEncoding>>';ob[4]='<</Type/Font/Subtype/Type1/BaseFont/Helvetica-Bold/Encoding/WinAnsiEncoding>>';
 im.forEach((j,i)=>ob[n0+i]=`<</Type/XObject/Subtype/Image/Width ${j.w}/Height ${j.h}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${j.b.length}>>\nstream\n${j.b}\nendstream`);
 const rs=`<</Font<</F1 3 0 R/F2 4 0 R>>${im.length?`/XObject<<${im.map((_,i)=>`/I${i+1} ${n0+i} 0 R`).join('')}>>`:''}>>`;
 pg.forEach((a,i)=>{const s=a.join('\n');ob[ni+i*2]=`<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources${rs}/Contents ${ni+i*2+1} 0 R>>`;ob[ni+i*2+1]=`<</Length ${s.length}>>\nstream\n${s}\nendstream`});
 let s='%PDF-1.4\n%\xe2\xe3\xcf\xd3\n';const of=[];for(let i=1;i<ob.length;i++){of[i]=s.length;s+=i+' 0 obj\n'+ob[i]+'\nendobj\n'}const x=s.length;s+=`xref\n0 ${ob.length}\n0000000000 65535 f \n`+of.slice(1).map(z=>String(z).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<</Size ${ob.length}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`;
 const u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return new Blob([u],{type:'application/pdf'})}
})();
