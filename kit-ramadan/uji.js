// Main permainan secara automatik: node uji.js [folder-gambar] [dari-ke, contoh 1-10]
const {chromium}=require('playwright'),path=require('path'),D=require('./data.json'),out=process.argv[2],[dari,ke]=(process.argv[3]||'1-30').split('-').map(Number);
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:375,height:740},deviceScaleFactor:1,hasTouch:true});const ralat=[];
p.on('pageerror',e=>ralat.push(e.message));p.on('console',m=>m.type()=='error'&&ralat.push(m.text()));
await p.goto('file://'+path.join(__dirname,'app/index.html'));
p.setDefaultTimeout(8000);const shot=n=>out&&p.screenshot({path:`${out}/a-${n}.png`});await shot('00hari');const gbr={};
for(let n=dari;n<=ke;n++){const[,,,j,x]=D.hari[n-1];await p.click('[data-tab=peta]');await p.click(`[data-hari="${n}"]`);await p.click('[data-main]');if(!gbr[j]){gbr[j]=1;await p.waitForTimeout(j=='tangkap'?2200:50);await shot(j)}
 const muat=await p.evaluate(()=>{const m=document.querySelector('#mj');return[m.scrollWidth-m.clientWidth,m.scrollHeight-m.clientHeight]});if(muat[0]>0||muat[1]>0)console.log('hari',n,j,'melimpah',muat);
 await p.evaluate(async([j,x])=>{const $$=s=>[...document.querySelectorAll('#mj '+s)],tid=t=>new Promise(r=>setTimeout(r,t));
  if(j=='maze'){const W=x,T=x+2,d=$$('.mz path').map(p=>p.getAttribute('d')||'').find(d=>d.endsWith('H0z')),w=new Set(d.match(/M\d+ \d+[vh]20/g));const A={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowDown:[0,1],ArrowUp:[0,-1]};
   const bol=(X,Y,a,c)=>X+a>=0&&Y+c>=0&&X+a<W&&Y+c<T&&!w.has(a?`M${(X+(a>0))*20} ${Y*20}v20`:`M${X*20} ${(Y+(c>0))*20}h20`);
   const pos=()=>{const t=document.querySelector('#oy').getAttribute('transform')?.match(/\d+/g)||[0,0];return t.map(v=>v/20)};
   for(let i=0;i<300;i++){const s=pos();if(s[0]==W-1&&s[1]==T-1)break;const pr={[s]:null},q=[s];for(const u of q)for(const k in A){const v=[u[0]+A[k][0],u[1]+A[k][1]];if(!(v in pr)&&bol(...u,...A[k])){pr[v]=[u,k];q.push(v)}}let v=[W-1,T-1],k;while(pr[v]){k=pr[v][1];v=pr[v][0]}document.querySelector(`[data-a=${k}]`).click()}}
  if(j=='sifer')for(const c of x.replace(/ /g,''))document.querySelector(`#mj [data-h=${c}]`).click();
  if(j=='ganda')$$('.gr button').forEach(b=>b.textContent%x[0]==0&&b.click());
  if(j=='betul')for(let i=0;i<12;i++){const s=document.querySelector('.soal')?.textContent,q=x.find(q=>q[0]==s);const y=i==0?1-q[1]:q[1];document.querySelector(`[data-j="${y}"]`).click();const b=document.querySelector('.nota .btn');const t=b.textContent;const akhir=document.querySelector('.mjb>p').textContent.match(/\d+/g);b.click();if(t=='Seterusnya'&&akhir[0]==akhir[1])break}
  if(j=='padan'){const B=$$('.pd button');for(let i=0;i<12;i++)for(let k=i+1;k<12;k++){if(B[i].classList.contains('ok')||B[k].classList.contains('ok'))continue;B[i].click();B[k].click();if(!B[k].classList.contains('ok'))await tid(1120)}}
  if(j=='sudoku'){const B=$$('.gr button');const nm=b=>b.innerHTML.length;const f=async i=>{if(i==16)return 1;if(B[i].disabled)return f(i+1);for(let v=0;v<4;v++){B[i].click();const k=B.some((c,z)=>z<=i&&c.classList.contains('salah'));if(!k&&!B[i].classList.contains('salah')&&await f(i+1))return 1}B[i].click();return 0};await f(0)}
  if(j=='tangkap'){const K=document.querySelector('.tp');for(let i=0;i<900&&+document.querySelector('#dp')?.textContent<15;i++){const t=[...K.querySelectorAll('svg:not(#bkl)')].map(o=>{const m=o.style.transform.match(/-?[\d.]+/g);return{x:+m[0]+23,y:+m[1],bad:o.dataset.k}}).filter(o=>!o.bad&&o.y<K.clientHeight-40).sort((a,c)=>c.y-a.y)[0];if(t)K.onpointermove({clientX:K.getBoundingClientRect().left+t.x});await tid(30)}}
 },[j,x]);
 if(j=='cari'){for(const w of x){const r=await p.evaluate(w=>{const g=[...document.querySelectorAll('.gr button')].map(b=>b.textContent);for(let y=0;y<8;y++)for(let X=0;X<8;X++)for(const[a,b]of[[1,0],[0,1],[1,1]])if([...w].every((c,i)=>X+a*i<8&&y+b*i<8&&g[(y+b*i)*8+X+a*i]==c))return[y*8+X,(y+b*(w.length-1))*8+X+a*(w.length-1)]},w);
   const B=p.locator('.gr button');const[u,v]=[await B.nth(r[0]).boundingBox(),await B.nth(r[1]).boundingBox()];if(x.indexOf(w)%2){await p.mouse.move(u.x+9,u.y+9);await p.mouse.down();await p.mouse.move(v.x+9,v.y+9,{steps:4});await p.mouse.up()}else{await B.nth(r[0]).click();await B.nth(r[1]).click()}}}
 try{await p.waitForSelector('.mng',{timeout:3000})}catch{console.log('GAGAL hari',n,j);await shot('gagal'+n)}
 if(n==1||n==7)await shot('menang'+n);await (await p.$('.mng .btn')||await p.$('.mjh button')).click()}
await p.click('[data-tab=hari]');await p.click('[data-sm=subuh]');await p.click('[data-puasa=penuh]');await p.click('[data-tab=ib]');await p.fill('#nama','<b>Ali');await p.fill('#tugas','Hafal doa');await p.press('#tugas','Enter');await shot('ib');
await p.reload();const sama=await p.evaluate(()=>{const s=JSON.parse(localStorage.misi30ramadan).anak[0];return[Object.values(s.hari).filter(h=>h.main).length,s.nama,s.tambah.length]});console.log('selepas muat semula',sama,await p.textContent('.mata'));
await p.click('[data-tab=peta]');await p.screenshot({path:(out||'/tmp')+'/a-peta.png',fullPage:true});await p.click('[data-tab=gj]');await p.screenshot({path:(out||'/tmp')+'/a-gj.png',fullPage:true});
await p.click('[data-tab=hari]');await p.screenshot({path:(out||'/tmp')+'/a-hari.png',fullPage:true});
await p.setViewportSize({width:320,height:568});for(const t of['hari','peta','gj','ib']){await p.click(`[data-tab=${t}]`);const o=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(o>0)console.log('320px melimpah',t,o)}
console.log('ralat',ralat);await b.close()})();
