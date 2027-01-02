/* ---------- Zon Game: 15 permainan, 12 tahap setiap satu ---------- */
const FRASA=['RAJIN','SABAR ITU INDAH','JOM SAHUR','JUJUR SELALU','SAYANG IBU DAN AYAH','BERKONGSI ITU SERONOK','BACA QURAN SETIAP HARI','KEBERSIHAN ITU PENTING','SOLAT PADA AWAL WAKTU','ILMU ITU CAHAYA HIDUP','HORMATI GURU DAN KAWAN','BERSYUKUR ATAS SEMUA NIKMAT'];
const KATAC=[['ROTI','SUSU','MADU','NASI'],['BUKU','PENSEL','KERUSI','MEJA'],['KUCING','ARNAB','LEMBU','ITIK','AYAM'],['MERAH','BIRU','HIJAU','KUNING','UNGU'],['SUBUH','ZUHUR','ASAR','MAGHRIB','ISYAK'],['SABAR','JUJUR','RAJIN','BERANI','ADIL'],['KETUPAT','LEMANG','RENDANG','SATAY','KUIH'],['ADAM','NUH','IBRAHIM','MUSA','ISA','YUSUF'],['REJAB','SYAABAN','RAMADAN','SYAWAL','SAFAR'],['RUKUK','SUJUD','TAKBIR','SALAM','NIAT','SAF'],['GUNUNG','SUNGAI','LAUT','HUTAN','PANTAI','BUKIT'],['ZAKAT','SEDEKAH','WAKAF','HADIAH','DERMA','INFAK']];
const SUSUN=[['Pagi Ramadan',['Bangun sebelum Subuh','Makan sahur','Berhenti makan apabila masuk Subuh','Solat Subuh','Bersiap ke sekolah']],['Berwuduk',['Berniat dan basuh muka','Basuh tangan hingga siku','Sapu sebahagian kepala','Basuh kaki hingga buku lali','Baca doa selepas wuduk']],['Masa berbuka',['Dengar azan Maghrib','Berbuka dengan kurma atau air','Solat Maghrib','Makan malam','Solat Isyak','Solat Tarawih']],['Waktu solat sehari',['Subuh','Zuhur','Asar','Maghrib','Isyak']],['Satu rakaat solat',['Niat dan takbiratulihram','Baca Al-Fatihah','Rukuk','Iktidal','Sujud pertama','Duduk antara dua sujud','Sujud kedua']],['Pagi Hari Raya',['Takbir pada malam raya','Mandi dan pakai baju bersih','Makan sedikit sebelum keluar','Solat sunat Hari Raya','Bersalaman dan bermaafan','Ziarah saudara-mara']],['Bulan Hijrah 1 hingga 6',['Muharam','Safar','Rabiulawal','Rabiulakhir','Jamadilawal','Jamadilakhir']],['Bulan Hijrah 7 hingga 12',['Rejab','Syaaban','Ramadan','Syawal','Zulkaedah','Zulhijah']],['Kisah para nabi',['Nabi Adam','Nabi Nuh','Nabi Ibrahim','Nabi Yusuf','Nabi Musa','Nabi Isa','Nabi Muhammad ﷺ']],['Surah pertama dalam al-Quran',['Al-Fatihah','Al-Baqarah','Ali ‘Imran','An-Nisa’','Al-Ma’idah','Al-An‘am']],['Susunan surah pendek',['Al-‘Asr','Al-Fil','Quraisy','Al-Kauthar','An-Nasr','Al-Ikhlas','An-Nas']],['Hidup Nabi Muhammad ﷺ',['Lahir di Makkah','Menerima wahyu pertama','Berhijrah ke Madinah','Perang Badar','Pembukaan Makkah','Haji terakhir']]];
const JAWI=[['ibu','ايبو'],['susu','سوسو'],['batu','باتو'],['roti','روتي'],['buku','بوكو'],['nasi','ناسي'],['baju','باجو'],['satu','ساتو'],['madu','مادو'],['hati','هاتي'],['biru','بيرو'],['rumah','رومه'],['bulan','بولن'],['ikan','ايكن'],['hutan','هوتن'],['awan','اون'],['buah','بواه'],['ayah','ايه'],['lembu','لمبو'],['jiran','جيرن'],['telur','تلور'],['tujuh','توجوه'],['sayur','سايور'],['enam','انم'],['kasut','كاسوت'],['hijau','هيجاو'],['kerusi','كروسي'],['adik','اديق'],['datuk','داتوق'],['kakak','كاكق'],['masjid','مسجد'],['sahur','سحور'],['sabar','صبر'],['iman','ايمان'],['syawal','شوال'],['takbir','تكبير']];
const ZON={
 raksasa:['Tumbuk raksasa','Kalahkan malas, marah dan tamak dengan Matematik','laju','#ff8a6b,#c93a3a'],
 potong:['Potong buah','Leret pantas pada jawapan yang betul','laju','#6fd0a0,#1f8a5c'],
 baling:['Baling kurma','Asingkan nombor dan perkataan ke dalam bakul','ceria','#ffcf6b,#c9781a'],
 bazar:['Bazar Ramadan','Jual juadah, kira jumlah dan pulangkan baki','laju','#ff9a5c,#d84d38'],
 maze:['Maze Oyen','Cari jalan keluar yang makin besar','teka','#9bd255,#4a8a1e'],
 jawi:['Eja Jawi','Susun huruf Jawi menjadi perkataan','ceria','#4ec5e8,#1683b5'],
 sudoku:['Sudoku juadah','Empat gambar, kemudian enam','teka','#a883ee,#5f3fb0'],
 ingat:['Ingat pelita','Ikut susunan cahaya yang makin panjang','','#ffd35c,#d98a10'],
 susun:['Susun langkah','Wuduk, solat, bulan Hijrah dan sirah','ceria','#2fc2a2,#0d7f70'],
 padan:['Padan kad','Gambar dan kata Arab','ceria','#ff9fb0,#cf4a68'],
 ganda:['Jubin gandaan','Sifir 2 hingga 12','laju','#5b8def,#3557c9'],
 kuiz:['Kuiz kilat','Ilmu Ramadan dan kisah para nabi','laju','#d98be0,#8a3b9a'],
 cari:['Cari kata','Jumpa semua perkataan tersembunyi','ceria','#7fd1b9,#2b8a72'],
 sifer:['Kod rahsia','Pecahkan pesanan yang makin panjang','teka','#8f9ae8,#3f4cb0'],
 tangkap:['Tangkap bakul','Makin laju pada setiap tahap','laju','#ffb64a,#d0700a']};
const HB='ابتجدرسصقكلمنوهيحش', rm=v=>'RM'+(v%100?(v/100).toFixed(2):v/100);
const baharu={
 sudoku(e,{n,kosong},r,ok){
  const im=['kurma','cawan','tembikai','sup','ketupat','bulan'],bw=n==6?3:2,bh=2,N=n*n,p=kocok([...Array(n).keys()],r),ko=(i,j)=>{const x=i%n,y=i/n|0,a=j%n,b=j/n|0;return x==a||y==b||((x/bw|0)==(a/bw|0)&&(y/bh|0)==(b/bh|0))},sah=(g,i,v)=>g.every((w,j)=>j==i||w!=v||!ko(i,j));
  // corak asas, kemudian tukar baris dalam jalur yang sama
  const br=[...Array(n/bh).keys()].flatMap(b=>kocok([0,1],r).map(k=>b*bh+k)),s=br.flatMap(y=>[...Array(n)].map((_,x)=>p[(x+(y%bh)*bw+(y/bh|0))%n]));
  const kr=g=>{let bi=-1,bo;for(let i=0;i<N;i++)if(g[i]<0){const o=[...Array(n).keys()].filter(v=>sah(g,i,v));if(!o.length)return 0;if(bi<0||o.length<bo.length){bi=i;bo=o}}if(bi<0)return 1;let c=0;for(const v of bo){g[bi]=v;c+=kr(g);g[bi]=-1;if(c>1)break}return c};
  const g=[...s];let k=0;for(const i of kocok([...g.keys()],r)){if(k>=kosong)break;const v=g[i];g[i]=-1;if(kr([...g])!=1)g[i]=v;else k++}
  let pl=-1;const tt=g.map(v=>v>=0);
  e.innerHTML=`<p>Setiap baris, lajur dan kotak mesti ada ${n==6?'enam':'empat'} gambar berbeza. Pilih petak, kemudian pilih gambar.</p><div class="gr sd" style="--n:${n}">${g.map((v,i)=>`<button data-p="${i}" aria-label="Petak ${i+1}" class="${((i%n/bw|0)+((i/n|0)/bh|0))%2?'al':''} ${tt[i]?'tt':''}" ${tt[i]?'disabled':''}>${v>=0?ik(im[v]):''}</button>`).join('')}</div><div class="plg">${[...Array(n).keys()].map(v=>`<button data-v="${v}" aria-label="${im[v]}">${ik(im[v])}</button>`).join('')}</div>`;
  const B=$$('.sd button',e);B.forEach((b,i)=>b.onclick=()=>{pl=i;B.forEach((c,j)=>c.classList.toggle('pilih',j==i));bunyi(480)});
  $$('.plg button',e).forEach(b=>b.onclick=()=>{if(pl<0)return toast('Pilih satu petak kosong dahulu');const v=+b.dataset.v;if(s[pl]!=v){bunyi(200);toast('Bukan gambar itu. Semak baris dan lajur');return}g[pl]=v;B[pl].innerHTML=ik(im[v]);B[pl].disabled=true;B[pl].classList.remove('pilih');B[pl].classList.add('ok');pl=-1;bunyi(660,880);if(g.every(x=>x>=0))ok()});
 },
 susun(e,[t,L],r,ok){
  let i=0,a=kocok(L,r);if(a[0]==L[0])a.push(a.shift());
  e.innerHTML=`<div class="b" style="font-size:25px;text-align:center">${t}</div><p style="margin-top:6px">Tekan mengikut urutan yang betul, dari yang pertama.</p><ol class="urt">${L.map(()=>'<li></li>').join('')}</ol><div class="pls">${a.map(x=>`<button data-u="${L.indexOf(x)}">${x}</button>`).join('')}</div>`;
  $$('.pls button',e).forEach(b=>b.onclick=()=>{if(+b.dataset.u!=i){bunyi(200);b.classList.add('salah');setTimeout(()=>b.classList.remove('salah'),500);return}$$('.urt li',e)[i].textContent=L[i];$$('.urt li',e)[i].className='ok';b.remove();bunyi(520+i*50);if(++i==L.length)ok()});
 },
 jawi(e,W,r,ok){
  let k=0;const t=()=>{const[rumi,j]=W[k],h=[...j],ex=kocok([...HB].filter(c=>!h.includes(c)),r).slice(0,Math.max(2,8-h.length)),P=kocok([...h,...ex],r);let i=0;
   e.innerHTML=`<div class="tit">${W.map((_,q)=>`<i class="${q<k?'ok':q==k?'kini':''}"></i>`).join('')}</div><div class="soal" style="min-height:190px"><div><span style="color:var(--lembut);font-size:18px">Eja dalam Jawi</span><br>${rumi}<div class="arab jw" lang="ms-Arab" dir="rtl">&nbsp;</div></div></div><p style="margin:12px 0">Tekan huruf dari kanan ke kiri.</p><div class="hjw" dir="rtl">${P.map(c=>`<button class="arab" data-c="${c}">${c}</button>`).join('')}</div>`;
   $$('.hjw button',e).forEach(b=>b.onclick=()=>{if(i>=h.length)return;if(b.dataset.c!=h[i]){bunyi(200);b.classList.add('salah');setTimeout(()=>b.classList.remove('salah'),500);return}i++;$('.jw',e).textContent=h.slice(0,i).join('');if(h.slice(i).every(c=>c!=b.dataset.c))b.disabled=true;bunyi(480+i*60);if(i==h.length){const g=giliran;if(++k==W.length)ok();else setTimeout(()=>{if(g==giliran)t()},900)}})};t();
 },
 ingat(e,{n,p},r,ok){
  const W=['#ff7a59','#2fc2a2','#ffc53d','#a883ee','#4ec5e8','#ff9fb0'].slice(0,n),F=[392,440,523,587,659,784],U=[...Array(p)].map(()=>Math.floor(r()*n)),g=giliran;let pj=2,i=0,kunci=1;
  e.innerHTML=`<p>Lihat pelita yang menyala, kemudian tekan mengikut urutan yang sama.</p><div class="tit">${U.slice(1).map(()=>'<i></i>').join('')}</div><div class="plt ${n>4?'p3':''}">${W.map((w,j)=>`<button data-l="${j}" aria-label="Pelita ${j+1}" style="--w:${w}"><svg viewBox="0 0 60 80" aria-hidden="true"><path d="M30 2v12M20 14h20l6 10H14z" fill="var(--w)" stroke="#2a1a46" stroke-width="2.500"/><path d="M12 24h36l6 34-12 12H18L6 58z" fill="var(--w)" stroke="#2a1a46" stroke-width="2.500" stroke-linejoin="round"/><path d="M20 30h20l4 26-7 8H23l-7-8z" fill="#fff6d0"/></svg></button>`).join('')}</div><p class="ar" aria-live="polite">&nbsp;</p>`;
  const B=$$('.plt button',e),nyala=(j,ms)=>{B[j].classList.add('on');bunyi(F[j]);setTimeout(()=>B[j].classList.remove('on'),ms)},main_=()=>{kunci=1;i=0;$('.ar',e).textContent='Lihat baik-baik';$$('.tit i',e).forEach((x,q)=>x.className=q<pj-2?'ok':q==pj-2?'kini':'');U.slice(0,pj).forEach((j,q)=>setTimeout(()=>{if(g==giliran)nyala(j,330)},600+q*560));setTimeout(()=>{if(g==giliran){kunci=0;$('.ar',e).textContent='Giliran kamu'}},600+pj*560)};
  e.dataset.u=U.join('');
  B.forEach((b,j)=>b.onclick=()=>{if(kunci)return;if(j!=U[i]){bunyi(200);kunci=1;$('.ar',e).textContent='Belum tepat. Lihat sekali lagi';setTimeout(()=>{if(g==giliran)main_()},900);return}nyala(j,200);if(++i==pj){kunci=1;if(pj==p){$$('.tit i',e).forEach(x=>x.className='ok');return ok()}pj++;setTimeout(()=>{if(g==giliran)main_()},700)}});main_();
 },
 bazar(e,{pel,jen,maks,sen},r,ok){
  const J=[['kurma','Kurma'],['cawan','Air sirap'],['tembikai','Tembikai'],['sup','Bubur lambuk'],['ketupat','Ketupat'],['roti','Roti']],N=kocok(['Mak Jah','Pak Din','Cikgu Lina','Along','Nenek Som','Abang Zul'],r),n=(a,b)=>a+Math.floor(r()*(b-a+1)),gb=k=>k=='roti'?`<svg viewBox="-56 -52 112 70" aria-hidden="true">${BND('roti')}</svg>`:ik(k);
  const H=J.map(()=>n(1,maks)*100+(sen&&r()<.6?50:0));let c=0;
  const kepalaB=`<div class="tit">`;
  const pelanggan=()=>{const g=giliran,P=kocok([...J.keys()],r).slice(0,jen).map(j=>[j,n(1,jen>2?2:3)]),jum=P.reduce((a,[j,q])=>a+H[j]*q,0),by=[500,1000,2000,5000,10000].find(v=>v>jum),T=J.map(()=>0);
   const ats=`${kepalaB}${[...Array(pel)].map((_,q)=>`<i class="${q<c?'ok':q==c?'kini':''}"></i>`).join('')}</div>`;
   const pes=`<div class="pes"><b>${N[c%6]}</b><p>Saya mahu ${P.map(([j,q])=>`<b>${q} ${J[j][1].toLowerCase()}</b>`).join(P.length>2?', ':' dan ')}.</p></div>`;
   const L1=()=>{e.innerHTML=`${ats}${pes}<div class="brg">${J.map(([k,nm],j)=>`<button data-b="${j}" aria-label="${nm}, ${rm(H[j])}">${gb(k)}<span>${nm}</span><b>${rm(H[j])}</b><em hidden></em></button>`).join('')}</div><p>Masukkan pesanan ke dalam bungkusan.</p>`;
    $$('.brg button',e).forEach((b,j)=>b.onclick=()=>{const m=P.find(x=>x[0]==j)?.[1]||0;if(T[j]>=m){bunyi(200);toast(m?`Sudah cukup ${J[j][1].toLowerCase()}`:`${N[c%6]} tidak mahu ${J[j][1].toLowerCase()}`);return}T[j]++;bunyi(560);const s=$('em',b);s.hidden=false;s.textContent=T[j];if(P.every(([x,q])=>T[x]==q))setTimeout(()=>{if(g==giliran)L2()},450)})};
   const L2=()=>{const S_=new Set([jum]);while(S_.size<4){const v=jum+[100,-100,200,-200,300,500,-300,sen?50:400][n(0,7)];if(v>0)S_.add(v)}e.innerHTML=`${ats}<div class="pes"><b>Kira jumlah</b>${P.map(([j,q])=>`<p>${q} ${J[j][1].toLowerCase()} × ${rm(H[j])}</p>`).join('')}</div><div class="pilih3 dd">${kocok([...S_],r).map(v=>`<button ${v==jum?'data-ok':''}>${rm(v)}</button>`).join('')}</div>`;
    $$('.pilih3 button',e).forEach(b=>b.onclick=()=>{if('ok'in b.dataset){b.className='ok';bunyi(660,880);setTimeout(()=>{if(g==giliran)L3()},450)}else{b.className='salah';bunyi(200)}})};
   const L3=()=>{let beri=[];const bk=by-jum,lk=()=>{const s=beri.reduce((a,b)=>a+b,0);e.innerHTML=`${ats}<div class="pes"><b>Pulangkan baki</b><p>Jumlah ${rm(jum)}. ${N[c%6]} bayar <b>${rm(by)}</b>.</p><p>Baki di tangan kamu: <b id="bt">${rm(s)}</b></p></div><div class="wng">${[5000,2000,1000,500,100,...(sen?[50]:[])].filter(v=>v<=by).map(v=>`<button data-w="${v}" class="w${v}">${v<100?v+' sen':'RM'+v/100}</button>`).join('')}</div><div class="slk"><button class="btn g" data-kosong>Kosongkan</button><button class="btn k" data-beri>Beri baki</button></div>`;
     $$('.wng button',e).forEach(b=>b.onclick=()=>{beri.push(+b.dataset.w);bunyi(520);lk()});$('[data-kosong]',e).onclick=()=>{beri=[];lk()};$('[data-beri]',e).onclick=()=>{if(s!=bk){bunyi(200);toast(s<bk?'Baki belum cukup':'Baki terlebih');return}bunyi(660,880,1047);if(++c==pel)return ok();toast('Terima kasih!');setTimeout(()=>{if(g==giliran)pelanggan()},500);$('[data-beri]',e).disabled=true}};lk();e.dataset.baki=bk};L1()};
  pelanggan();
 },
 kuiz(e,L,r,ok){kuiz(e,L,()=>ok())}
};
// Parameter setiap tahap, l = 0 hingga 11
const ARASZ={potong:l=>({l,n:8+(l>>1),lj:.85+l*.045}),baling:l=>({l,n:8+(l>>1)}),raksasa:l=>({l,n:6+(l>>1)}),maze:l=>6+Math.round(l*.75),sifer:l=>FRASA[l],ganda:l=>[[2,5,3,4,6,10,7,8,9,11,12,7][l],['bulan','hati','ketupat'][l%3]],cari:l=>KATAC[l],sudoku:l=>l<4?{n:4,kosong:6+l}:{n:6,kosong:10+(l-4)*2},
 padan:(l,r)=>{const n=[4,6,6,6,8,8,9,9,10,10,12,12][l];return l%2?kocok(D.kata.flat(),r).slice(0,n).map(w=>[`<span class="arab" lang="ar" style="font-size:26px;line-height:1.9">${w[0]}</span>`,w[2]]):kocok(Object.keys(G.ikon),r).slice(0,n).map(k=>[ik(k),ik(k)])},
 tangkap:l=>Object.assign([['kurma','cawan'],['bintang','bulan'],['ketupat','sampul']][l%3],{hd:12+l*2,lj:.9+l*.11}),
 kuiz:(l,r)=>{const P=[...D.kuiz,...D.kisah.map(k=>k.slice(3))];return kocok(P,rawak(l<6?501:977)).slice(l%6*10,l%6*10+(l<6?8:10))},
 susun:l=>SUSUN[l],jawi:l=>JAWI.slice(l*3,l*3+3),ingat:l=>({n:l<4?4:l<8?5:6,p:4+(l>>1)}),
 bazar:l=>({pel:l<4?2:3,jen:l<3?1:l<8?2:3,maks:l<4?3:l<8?6:9,sen:l>=6})};
const zon=()=>anak().zon??={}, bz=(k,l)=>zon()[k]?.[l]||0, jz=()=>Object.values(anak().zon||{}).flat().reduce((a,b)=>a+(b||0),0);
let zg='';
// Kawalan ibu bapa: zon dibuka selepas 3 misi hari ini, dengan had masa sehari
const siapH=()=>terbuka(hariUtama())?99:siapT(hariUtama()).filter(Boolean).length, zonOk=()=>!S.zsek||siapH()>=3;
const masaZ=()=>{const a=anak();if(a.mn?.d!=tkh())a.mn={d:tkh(),s:0};return a.mn}, habisM=()=>S.had>0&&masaZ().s>=S.had*60;
function sZon(){
 const buka=zonOk(),j=jz(),hm=habisM();
 return`${tajuk('Zon Game','15 permainan, 180 tahap. Kumpul bintang untuk bina kampung kamu.',mg(hariUtama()))}<div class="helai">
 ${!buka?`<div class="kad kci"><div>${mangga('tutup','3')}</div><div><h2>Siapkan 3 misi dahulu</h2><p>${siapH()} daripada 3 misi hari ini sudah siap. Selepas itu, semua permainan dibuka.</p></div></div>`:hm?`<div class="kad"><h2>Masa main hari ini sudah tamat</h2><p>Rehatkan mata dan main semula esok. Tahap kamu sudah disimpan.</p></div>`:''}
 <div class="hh"><h2>${j} / 540 bintang</h2>${S.had?`<b>${Math.max(0,Math.ceil(S.had-masaZ().s/60))} min lagi</b>`:''}</div>
 <div class="zg ${buka&&!hm?'':'pudar'}">${Object.entries(ZON).map(([k,[n,t,,w]])=>{const a=zon()[k]||[],s=a.filter(Boolean).length,b=zg==k;return`<div class="zk ${b?'bk1':''}"><button data-zg="${k}" aria-expanded="${b}"><span class="ikz" style="background:linear-gradient(180deg,${w})">${gmz(k)}</span><span><span class="b">${n}</span><span class="s">${t}</span><span class="br3"><i style="width:${s/12*100}%"></i></span></span><b>${s}/12</b></button>${b?`<div class="thp">${[...Array(12)].map((_,l)=>{const c=l==0||bz(k,l-1),z=bz(k,l);return`<button data-zl="${l}" ${c?'':'disabled'} class="${z?'ok':c?'kini':''}" aria-label="Tahap ${l+1}, ${z?z+' bintang':c?'sedia dimain':'terkunci'}"><b>${l+1}</b><span>${[1,2,3].map(q=>`<i class="${q<=z?'ok':''}">★</i>`).join('')}</span></button>`}).join('')}</div>`:''}</div>`}).join('')}</div></div>`;
}
const gmz=k=>({raksasa:gbG('raksasa0',54),potong:gbG('belah0',50),baling:gbG('bakul',54),bazar:ik('ketupat'),maze:`<svg viewBox="8 2 84 92" aria-hidden="true">${G.oyen}</svg>`,jawi:'<span class="arab" style="font-size:34px;line-height:1.5;color:#fff">جاوي</span>',sudoku:ik('tembikai'),ingat:ik('pelita'),susun:'<b class="b" style="color:#fff;font-size:25px">1 2 3</b>',padan:ik('bintang'),ganda:'<b class="b" style="color:#fff;font-size:28px">× 7</b>',kuiz:'<b class="b" style="color:#fff;font-size:38px">?</b>',cari:'<b class="b" style="color:#fff;font-size:25px">A B C</b>',sifer:ik('hati'),tangkap:ik('kurma')})[k];
function mulaZon(k,l){
 berhenti();giliran++;silap=0;$('#tst').hidden=true;const m=$('#mj'),g=giliran,r=rawak(k.charCodeAt(0)*131+k.length*977+l*7919+(bz(k,l)?Date.now()%99991:0));m.hidden=false;m.scrollTop=0;document.body.style.overflow='hidden';
 m.innerHTML=`<div class="mjh"><div class="b">${ZON[k][0]} · ${l+1}</div><button class="lgb" aria-label="Lagu latar" aria-pressed="${!!S.lagu}">${IKL()}</button><button class="ttp" aria-label="Tutup permainan">×</button></div><div class="mjb"></div>`;
 const lagu=ZON[k][2];$('.ttp').onclick=tutup;$('.ttp').focus();if(lagu)laguMula(lagu);else $('.lgb').hidden=true;$('.lgb').onclick=()=>{const b=$('.lgb');S.lagu=S.lagu?'':S.lagu0||'lagu';simpan();b.innerHTML=IKL();b.setAttribute('aria-pressed',!!S.lagu);S.lagu?laguMula(lagu):laguHenti()};
 const jam=setInterval(()=>{if(g!=giliran||m.hidden){clearInterval(jam);simpan();return}if(!document.hidden){masaZ().s+=5;if(habisM()&&!m.dataset.tm){m.dataset.tm=1;toast('Masa main hampir tamat. Habiskan tahap ini')}}},5000);delete m.dataset.tm;
 const P=ARASZ[k](l,r);(baharu[k]||main[k])($('.mjb'),P,r,()=>{if(g==giliran&&!m.hidden)setTimeout(()=>{if(g==giliran&&!m.hidden)siapZon(k,l,P)},700)});
}
function siapZon(k,l,P){
 berhenti();clearTimeout(0);giliran++;const[a,b]={maze:[5,14],padan:[P.length,P.length*2],tangkap:[1,4],ingat:[0,2]}[k]||[1,4],z=silap<=a?3:silap<=b?2:1,lama=bz(k,l),e=$('.mjb'),q=zon()[k]??=[];for(let i=0;i<l;i++)q[i]??=0;q[l]=Math.max(lama,z);simpan();bunyi(523,659,784,1047);
 e.className='mjb mng';e.innerHTML=`<h2>Tahap ${l+1} siap!</h2><div class="bs3">${[1,2,3].map(i=>`<svg viewBox="0 0 40 40" class="${i<=z?'pop':'x'}" style="animation-delay:${i*.15}s" aria-hidden="true"><g stroke="#1d2350" stroke-width="2">${G.ikon.bintang}</g></svg>`).join('')}</div><p>${z==3?'Hebat, hampir tiada kesilapan!':z==2?'Bagus! Cuba lagi untuk dapat 3 bintang.':'Siap! Main semula untuk kumpul lebih banyak bintang.'}</p><p>${z>lama?`Kamu dapat <b>${z-lama} bintang baharu</b>.`:'Bintang terbaik kamu kekal.'}</p><div class="btns" style="justify-content:center">${l<11&&!habisM()?'<button class="btn k" data-nx>Tahap seterusnya</button>':''}<button class="btn g" data-sm1>Pilih tahap</button></div>`;
 $('[data-nx]',e)?.addEventListener('click',()=>mulaZon(k,l+1));$('[data-sm1]',e).onclick=tutup;(($('[data-nx]',e))||$('[data-sm1]',e)).focus();
}
