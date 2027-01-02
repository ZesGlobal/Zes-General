/* ---------- Game aksi sentuh: potong buah, baling kurma, tumbuk raksasa ---------- */
const PK={haiwan:['kucing','lembu','itik','arnab','kuda','semut','unta','ayam'],makanan:['nasi','roti','satay','lemang','bubur','kuih','mi','ikan bakar'],sekolah:['pensel','buku','pemadam','pembaris','beg','krayon'],kerja:['lari','makan','tulis','baca','lompat','tidur','basuh','lukis'],sifat:['tinggi','cantik','rajin','panas','kecil','berani','lembut','cepat'],nama:['meja','sungai','guru','bola','rumah','hutan','kereta','bulan'],buah:['epal','oren','tembikai','kurma','pisang','betik','manggis','durian'],minuman:['air kosong','susu','teh','jus oren','air sirap','air kelapa'],terbang:['helang','merpati','lebah','rama-rama','nyamuk','pipit'],air:['ikan','sotong','udang','ketam','paus','obor-obor'],tumbuh:['pokok kelapa','bunga raya','rumput','padi','keladi','buluh'],benda:['kerusi','jam','cawan','kasut','payung','lampu']};
const dr=(r,a,b)=>a+Math.floor(r()*(b-a+1)), pl_=(r,a)=>a[Math.floor(r()*a.length)];
// Ungkapan yang nilainya v; makin tinggi tahap, makin banyak jenis operasi
function ung(v,l,r){
 const O=[()=>{const a=dr(r,1,v-1);return`${a} + ${v-a}`},()=>{const b=dr(r,1,l<4?9:19);return`${v+b} − ${b}`}],f=[...Array(11)].map((_,i)=>i+2).filter(a=>v%a==0&&v/a>1&&v/a<=12);
 if(l>2&&f.length){const k=()=>{const a=pl_(r,f);return`${a} × ${v/a}`};O.push(k,k)}if(l>6&&v<=12)O.push(()=>{const b=dr(r,2,9);return`${v*b} ÷ ${b}`});return pl_(r,O)();
}
const nomG=(k)=>[(r)=>k*dr(r,1,12),(r)=>{let v;do v=dr(r,2,k*12);while(v%k==0);return v}];
const jwpG=(v,l)=>[r=>ung(v,l,r),r=>{let w;do w=v+dr(r,-6,8);while(w==v||w<2);return ung(w,l,r)}];
const kataG=(a,...b)=>[r=>pl_(r,PK[a]),r=>pl_(r,PK[pl_(r,b)])];
const POTONG=[['nombor genap',nomG(2)],['haiwan',kataG('haiwan','sekolah','kerja')],['jawapan 10',jwpG(10,0)],['gandaan 5',nomG(5)],['makanan',kataG('makanan','haiwan','sekolah')],['jawapan 12',jwpG(12,4)],['gandaan 3',nomG(3)],['alat sekolah',kataG('sekolah','makanan','sifat')],['jawapan 24',jwpG(24,7)],['gandaan 7',nomG(7)],['kata kerja',kataG('kerja','nama','sifat')],['jawapan 36',jwpG(36,11)]];
const kt_=k=>r=>pl_(r,PK[k]);
const BALING=[[['Genap',r=>2*dr(r,1,20)],['Ganjil',r=>2*dr(r,0,20)+1]],[['Haiwan',kt_('haiwan')],['Buah',kt_('buah')]],[['Kurang 50',r=>dr(r,3,49)],['Lebih 50',r=>dr(r,51,99)]],[['Makanan',kt_('makanan')],['Minuman',kt_('minuman')]],[['Gandaan 5',nomG(5)[0]],['Bukan',nomG(5)[1]]],[['Boleh terbang',kt_('terbang')],['Hidup dalam air',kt_('air')]],[['10',r=>ung(10,4,r)],['12',r=>ung(12,4,r)],['15',r=>ung(15,4,r)]],[['Kata nama',kt_('nama')],['Kata kerja',kt_('kerja')]],[['Haiwan',kt_('haiwan')],['Tumbuhan',kt_('tumbuh')],['Benda',kt_('benda')]],[['Kurang ½',r=>{const b=dr(r,5,12);return dr(r,1,Math.ceil(b/2)-1)+'/'+b}],['Lebih ½',r=>{const b=dr(r,5,12);return dr(r,Math.floor(b/2)+1,b-1)+'/'+b}]],[['24',r=>ung(24,9,r)],['36',r=>ung(36,9,r)],['48',r=>ung(48,9,r)]],[['Kata nama',kt_('nama')],['Kata kerja',kt_('kerja')],['Kata sifat',kt_('sifat')]]];
const gbG=(k,w)=>`<svg viewBox="0 0 100 100" width="${w}" height="${w}" aria-hidden="true">${G.aksi[k]}</svg>`;
const percik=(K,x,y,c)=>{for(let i=0;i<9;i++){const d=document.createElement('i');d.className='pcs';d.style.cssText=`left:${x}px;top:${y}px;background:${c};--x:${Math.cos(i*.7)*(50+i*6)}px;--y:${Math.sin(i*.7)*(50+i*6)}px`;K.append(d);setTimeout(()=>d.remove(),600)}};
const bar_=(n,t)=>`<div class="hpb"><i style="width:${n/t*100}%"></i></div>`;
Object.assign(baharu,{
 potong(e,{l,n:had,lj},r,ok){
  const[t,[baik,jahat]]=POTONG[l],W=['#ff5f68','#ffa53a','#ff7793','#8fd05c'];
  e.innerHTML=`<p>Leret jari untuk potong <b>${t}</b>. Biarkan yang lain jatuh.</p><div class="hpw">${bar_(0,had)}</div><div class="tp ptg" aria-label="Kawasan permainan"><svg class="jjk" aria-hidden="true"><path fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`;
  const K=$('.ptg',e),J=$('.jjk path',e);let it=[],ak=.2,n=0,id,ls=performance.now(),tr=[],tk=0,siap=0,trk=[];
  const potong=(i,sd)=>{if(i.x0||siap)return;i.x0=1;if(!i.b){bunyi(200);i.o.classList.add('salah');return}n++;bunyi(560+n*18,820);$('.hpb i',e).style.width=n/had*100+'%';i.o.remove();percik(K,i.x,i.y,W[i.j]);for(const s of[-1,1]){const d=document.createElement('div');d.className='blh';d.innerHTML=gbG('belah'+i.j,84);d.style.cssText=`left:${i.x-42}px;top:${i.y-42}px;--s:${s};--a:${sd}deg;clip-path:${s<0?'inset(0 0 50% 0)':'inset(50% 0 0 0)'}`;K.append(d);setTimeout(()=>d.remove(),750)}if(n>=had){siap=1;ok()}};
  const gerak=s=>{const dt=Math.min(40,s-ls)/1000;ls=s;const L=K.clientWidth,T=K.clientHeight;ak-=dt*lj;if(ak<=0&&!siap){ak=.95;const b=!trk.slice(-2).includes(true)||r()<.5;trk.push(b);const j=Math.floor(r()*4),x=trk.length%2?50+r()*(L*.5-90):L*.5+40+r()*(L*.5-90),o=document.createElement('div');o.className='bh';o.innerHTML=gbG('buah'+j,84)+`<b>${(b?baik:jahat)(r)}</b>`;K.append(o);const g=520*lj;it.push({o,b,j,x,y:T+40,g,vx:(L/2-x)*.16*r(),vy:-Math.sqrt(2*g*(T*(.62+r()*.2))),p:r()*60-30})}
   it=it.filter(i=>{i.vy+=i.g*dt;i.y+=i.vy*dt;i.x+=i.vx*dt;if(i.x0&&i.b)return 0;i.o.style.transform=`translate(${i.x-42}px,${i.y-42}px)`;i.o.firstChild.style.transform=`rotate(${i.p+=40*dt}deg)`;if(i.y>T+90&&i.vy>0){i.o.remove();return 0}return 1});
   tr=tr.filter(q=>s-q[2]<130);J.setAttribute('d',tr.length>1?'M'+tr.map(q=>q[0]+' '+q[1]).join('L'):'');id=requestAnimationFrame(gerak)};
  const kena=(v,tekan)=>{const R=K.getBoundingClientRect(),x=v.clientX-R.left,y=v.clientY-R.top,a=tekan?[x,y]:tr.at(-1)||[x,y];tr.push([x,y,performance.now()]);for(const i of[...it]){const dx=x-a[0],dy=y-a[1],q=Math.max(0,Math.min(1,((i.x-a[0])*dx+(i.y-a[1])*dy)/(dx*dx+dy*dy||1)));if(Math.hypot(a[0]+dx*q-i.x,a[1]+dy*q-i.y)<38)potong(i,Math.atan2(dy,dx)*57.3)}};
  K.onpointerdown=v=>{tk=1;tr=[];try{K.setPointerCapture(v.pointerId)}catch{}kena(v,1)};K.onpointermove=v=>{if(tk)kena(v)};K.onpointerup=K.onpointercancel=()=>{tk=0;tr=[]};
  e.senarai=()=>it;id=requestAnimationFrame(gerak);henti=()=>cancelAnimationFrame(id);
 },
 baling(e,{l,n:had},r,ok){
  const B=BALING[l],nb=B.length;let n=0,id,o,cur,x,y,vx=0,vy=0,pg=0,jt=0,ls=performance.now(),sj=[],akhir=[];
  e.innerHTML=`<p>Tarik kurma dan baling ke bakul yang betul. Boleh juga tekan bakul.</p><div class="hpw">${bar_(0,had)}</div><div class="tp blg"><div class="bkls">${B.map(([t],i)=>`<button data-k="${i}">${gbG('bakul',104)}<b>${t}</b></button>`).join('')}</div></div>`;
  const K=$('.blg',e),L=()=>K.clientWidth,T=()=>K.clientHeight,letak=()=>o.style.transform=`translate(${x-46}px,${y-46}px)`;
  const baru=()=>{let t,k=0;do{cur=Math.floor(r()*nb);t=String(B[cur][1](r))}while(akhir.includes(t)&&k++<20);akhir=[...akhir,t].slice(-4);o=document.createElement('div');o.className='bola';o.innerHTML=gbG('kurma',92)+`<b>${t}</b>`;K.append(o);x=L()/2;y=T()*.34;vx=vy=0;jt=0;o.dataset.k=cur;letak()};
  const masuk=()=>{const k=Math.max(0,Math.min(nb-1,Math.floor(x/L()*nb))),b=$$('.bkls button',e)[k];if(k==cur){n++;bunyi(560+n*20,840);b.classList.add('kena');setTimeout(()=>b.classList.remove('kena'),350);percik(K,x,y,'#ffd04a');$('.hpb i',e).style.width=n/had*100+'%';o.remove();jt=0;o=null;if(n>=had)ok();else baru()}else{bunyi(200);b.classList.add('salah');setTimeout(()=>b.classList.remove('salah'),450);x=L()/2;y=T()*.34;vx=vy=0;jt=0;letak()}};
  const gerak=s=>{const dt=Math.min(32,s-ls)/1000;ls=s;if(o&&jt){vy+=1700*dt;x+=vx*dt;y+=vy*dt;if(x<40||x>L()-40){vx*=-.6;x=Math.max(40,Math.min(L()-40,x))}if(y<40&&vy<0){y=40;vy=0}letak();if(y>T()-96&&vy>0)masuk()}id=requestAnimationFrame(gerak)};
  const ps=v=>{const R=K.getBoundingClientRect();return[v.clientX-R.left,v.clientY-R.top,performance.now()]};
  K.onpointerdown=v=>{if(!o||jt||v.target.closest('.bkls button'))return;const q=ps(v);if(Math.hypot(q[0]-x,q[1]-y)>75)return;pg=1;sj=[q];try{K.setPointerCapture(v.pointerId)}catch{}};
  K.onpointermove=v=>{if(!pg)return;const q=ps(v);sj=[...sj,q].filter(a=>q[2]-a[2]<110);x=q[0];y=Math.min(q[1],T()-100);letak()};
  K.onpointerup=K.onpointercancel=()=>{if(!pg)return;pg=0;const q=[x,y,performance.now()];sj=[...sj.filter(a=>q[2]-a[2]<110),q];const a=sj[0],b=sj.at(-1),d=Math.max(16,b[2]-a[2])/1000;vx=Math.max(-900,Math.min(900,(b[0]-a[0])/d*.7));vy=Math.max(-900,Math.min(900,(b[1]-a[1])/d*.7));jt=1};
  $$('.bkls button',e).forEach((b,k)=>b.onclick=()=>{if(!o||jt||pg)return;const h=T()-96-y,v0=-420,tt=(-v0+Math.sqrt(v0*v0+2*1700*h))/1700;vy=v0;vx=((k+.5)/nb*L()-x)/tt;jt=1;bunyi(420)});
  baru();id=requestAnimationFrame(gerak);henti=()=>cancelAnimationFrame(id);
 },
 raksasa(e,{l,n:had},r,ok){
  const g=giliran,N=l<3?4:6;let n=0,jam,kunci=0;const nm=['Raksasa Malas','Raksasa Marah','Raksasa Tamak','Raksasa Bohong'][l%4];
  const pus=()=>{kunci=0;const J=l<3?dr(r,6,18):l<7?pl_(r,[12,15,16,18,20,24,28,30]):pl_(r,l<9?[24,30,32,36,40,42,48]:[36,42,48,54,56,63,64,72,81,96]),b=Math.floor(r()*N),V=new Set([J]),T=[...Array(N)].map((_,i)=>{if(i==b)return ung(J,l,r);let v;do v=J+dr(r,-7,9);while(V.has(v)||v<2);V.add(v);return ung(v,l,r)});
   e.innerHTML=`<p>Tumbuk raksasa yang membawa jawapan ini:</p><div class="hpw"><span>${nm}</span><div class="hpb mrh"><i style="width:${(had-n)/had*100}%"></i></div></div><div class="tp rks n${N}"><div class="sas">${J}</div><div class="rkg">${T.map((t,i)=>`<button data-r="${i}" aria-label="${t}" style="--d:${(i*.37%1.4).toFixed(2)}s"><span>${gbG('raksasa'+(i+l)%3,118)}</span><b>${t}</b></button>`).join('')}</div></div>`;
   e.dataset.j=b;const B=$$('.rkg button',e),K=$('.rks',e);
   B.forEach((x,i)=>{const tb=v=>{if(kunci||x.classList.contains('sor'))return;const R=K.getBoundingClientRect(),q=x.getBoundingClientRect(),cx=q.left-R.left+q.width/2,cy=q.top-R.top+q.height/2,tj=document.createElement('div');tj.className='tnj';tj.innerHTML=gbG('tinju',96);tj.style.cssText=`left:${cx-48}px;top:${cy-48}px`;K.append(tj);setTimeout(()=>tj.remove(),420);
     if(i!=b){bunyi(200);x.classList.add('gelak');setTimeout(()=>x.classList.remove('gelak'),600);return}kunci=1;n++;bunyi(330,660,880);navigator.vibrate?.(40);percik(K,cx,cy,'#ffd04a');x.classList.add('kalah');$('.hpb i',e).style.width=(had-n)/had*100+'%';if(n>=had)return ok();setTimeout(()=>{if(g==giliran)pus()},750)};x.onpointerdown=tb;x.onclick=v=>{if(!v.detail)tb(v)}})};
  pus();if(l>3){let h=0;jam=setInterval(()=>{const B=$$('.rkg button',e);if(!B.length||kunci)return;B.forEach(x=>x.classList.remove('sor'));B[h++%B.length].classList.add('sor')},Math.max(900,1700-l*60))}henti=()=>clearInterval(jam);
 }
});
