/* ---------- Kampung Ramadan: bintang ditukar menjadi bangunan, pokok dan haiwan ---------- */
const KMP=(()=>{
 const o='stroke="#2a1a46" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"',p=(d,f,x='')=>`<path d="${d}" fill="${f}" ${o} ${x}/>`,c=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${o}/>`,l=(d,w=2.2,k='#2a1a46')=>`<path d="${d}" fill="none" stroke="${k}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,ch=(x,y,r)=>`<circle class="ch" cx="${x}" cy="${y}" r="${r}" fill="#ffe28a"/>`;
 const pelita=(x,y)=>ch(x,y-20,15)+l(`M${x} ${y}V${y-14}`,4,'#a8683a')+p(`M${x-5} ${y-13}h10v-4h-10z`,'#ffc53d')+p(`M${x} ${y-17}q-6-6 0-13 6 7 0 13z`,'#ff7a59');
 const kelapa=l('M0 0Q10-50 2-100',11)+l('M0 0Q10-50 2-100',7,'#a8744a')+['M2-100Q-22-126-46-98-22-104 2-100','M2-100Q26-126 50-98 26-104 2-100','M2-100Q-18-108-34-74-16-92 2-100','M2-100Q22-108 38-74 20-92 2-100','M2-100Q-6-134 14-138 12-116 2-100'].map(d=>p(d,'#3f9d63')).join('')+c(-5,-94,5,'#8a5a2b')+c(8,-93,5,'#8a5a2b');
 const pk=(f,b)=>p('M-7 0L-5-40H5L7 0z','#8a5a36')+p('M0-98q22-4 28 15 20 6 12 26-8 16-28 10-12 12-24 0-20 6-28-10-8-20 12-26 6-19 28-15z',f)+[[-18,-58],[12,-76],[20,-54],[-4,-50],[-12,-78]].map(([x,y])=>c(x,y,4.5,b)).join('');
 // [nama, harga, x, y, saiz, lukisan]
 return{
 rumah:['Rumah Tok Wan',20,104,262,1,l('M-46-20V0M-16-20V0M16-20V0M46-20V0',6)+p('M-54-64H54V-20H-54z','#e8a866')+l('M-54-50H54M-54-36H54',1.500,'#b5743c')+p('M-66-62L-38-104H38L66-62z','#8a4b3a')+p('M-12-20V-50H12v30z','#6b3a1c')+p('M-42-30V-50h20v20zM22-30V-50h20v20z','#ffe28a')+ch(-32,-40,13)+ch(32,-40,13)+p('M-12-20L-20 0H20L12-20z','#c98a55')+l('M-15-12H15M-18-5H18',2)],
 bunga:['Taman bunga',15,182,284,1,p('M-32 0Q0-16 32 0z','#5bb567')+[[-22,-8,'#ff7a9a'],[-8,-14,'#ffc53d'],[8,-13,'#a883ee'],[22,-8,'#ff7a59'],[0,-4,'#fff']].map(([x,y,f])=>[0,72,144,216,288].map(a=>`<circle cx="${x+4.5*Math.cos(a*.01745)}" cy="${y-8+4.5*Math.sin(a*.01745)}" r="3.600" fill="${f}" stroke="#2a1a46" stroke-width="1"/>`).join('')+`<circle cx="${x}" cy="${y-8}" r="2.600" fill="#ffe28a"/>`).join('')],
 oyen:['Oyen si kucing',25,210,352,.5,'OYEN'],
 kelapa:['Pokok kelapa',25,28,262,1.050,kelapa],
 perigi:['Perigi lama',30,246,282,.66,'BND:telaga'],
 pelita:['Pelita buluh',35,142,336,.95,l('M-60-14H60M-60-14V0M60-14V0M0-14V0',5)+l('M-60-14H60M-60-14V0M60-14V0M0-14V0',2.500,'#8fbf5a')+[-50,-25,0,25,50].map(x=>pelita(x,-15)).join('')],
 ayam:['Ayam dan anaknya',35,292,358,1,p('M-20-10Q-24-28-10-24 0-34 8-22L12-34Q22-38 24-26L22-10Q10 2-8 0-18-2-20-10z','#fff3dc')+p('M12-36q0-8 6-4 6-4 6 4z','#e2553d')+p('M24-30l8 3-8 4z','#ffc53d')+`<circle cx="19" cy="-29" r="1.600" fill="#2a1a46"/>`+l('M-2 0V7M6 0V7',2,'#e0912a')+p('M36 4q-2-12 8-12 10 0 8 12z','#ffd95c')+p('M56 6q-2-10 7-10 9 0 7 10z','#ffd95c')],
 rambutan:['Pokok rambutan',40,366,268,1,pk('#4fae6a','#e2553d')],
 gerai:['Gerai bazar',35,318,312,.8,'BND:kedai'],
 buai:['Buaian tayar',45,46,386,1,p('M-6 0L-5-60H7L8 0z','#8a5a36')+l('M0-62Q24-66 42-58',7,'#8a5a36')+p('M0-104q26-4 34 16 24 8 12 28-10 16-34 8-14 12-26 0-22 4-28-12-6-20 14-26 6-18 28-14z','#63bd70')+l('M34-56V-22',2.500)+c(34,-13,11,'#3a3450')+c(34,-13,5,'#8fd07a')],
 basikal:['Basikal',35,140,402,.95,c(-20,-13,13,'none')+c(22,-13,13,'none')+l('M-20-13L-6-34H14L22-13M-6-34L2-13H-20M2-13L14-34M14-34L12-44H20M-10-36H-2',3,'#e2553d')+l('M-12-38H0',5)],
 kolam:['Kolam ikan',40,292,420,1,`<ellipse rx="62" ry="17" cy="-8" fill="#4fb0dc" ${o}/><ellipse rx="46" ry="10" cy="-9" fill="#7fd0ee"/>`+p('M-22-8q10-9 20 0-10 8-20 0l-7-5v10z','#ff9a5c')+p('M14-12q9-7 17 0-8 7-17 0l-6-4v8z','#ffc53d')+`<ellipse cx="-40" cy="-12" rx="9" ry="4" fill="#5bb567"/><ellipse cx="42" cy="-5" rx="9" ry="4" fill="#5bb567"/>`],
 kambing:['Kambing',35,356,386,.72,'BND:kambing'],
 wakaf:['Wakaf',50,186,226,.95,l('M-36 0V-50M36 0V-50M-36-16H36',7)+l('M-36 0V-50M36 0V-50M-36-16H36',4,'#c98a55')+p('M-50-48L0-88 50-48z','#c0504a')+p('M-42-14H42v-7H-42z','#e8a866')+l('M0-88v-9',3)],
 itik:['Keluarga itik',40,366,430,.95,[0,1,2].map(i=>`<g transform="translate(${i*-26+14} ${i*3}) scale(${i?.65:1})">`+p('M-16-6Q-18-18-4-16L4-18Q2-30 12-30 20-28 18-20 20-4 4 0-10 2-16-6z',i?'#ffd95c':'#fff')+p('M19-25l8 3-8 3z','#ff9a5c')+`<circle cx="13" cy="-24" r="1.500" fill="#2a1a46"/></g>`).join('')],
 lemang:['Dapur lemang',50,82,456,.9,l('M-34-36H36',5)+l('M-34 0V-38M36 0V-38',5,'#8a5a36')+[-22,-8,6,20].map(x=>l(`M${x} 0L${x+6}-46`,9)+l(`M${x} 0L${x+6}-46`,5.5,'#8fbf5a')).join('')+p('M-36 4Q-40-14-26-18-22-8-14-20-6-8 2-20 10-8 18-18 30-12 32 4z','#ff7a59')+p('M-22 4q-2-9 6-11 4 5 9-2 6 8 12 2 6 4 6 11z','#ffc53d')+ch(0,-8,34)],
 beduk:['Beduk',55,168,462,.95,l('M-30 0L-22-26M30 0L22-26',6,'#8a5a36')+p('M-30-52H30V-20H-30z','#c0504a')+`<ellipse cx="30" cy="-36" rx="8" ry="17" fill="#fff3dc" ${o}/>`+l('M-30-46H24M-30-26H24',3,'#ffc53d')+l('M48-58L36-40',4,'#8a5a36')+c(35,-39,4,'#8a5a36')],
 surau:['Surau kampung',80,296,222,.82,'BND:masjid'],
 lampu:['Lampu warna-warni',60,200,212,1,l('M-196-34Q-130-4-66-32 0-4 66-32 130-4 196-34',2)+[-180,-155,-130,-105,-80,-52,-26,0,26,52,80,105,130,155,180].map((x,i)=>{const y=-32+17*Math.sin(((x+196)%131)/131*Math.PI),f=['#ff7a59','#ffc53d','#2fc2a2','#a883ee'][i%4];return`<circle class="ch" cx="${x}" cy="${y+7}" r="12" fill="${f}"/>`+c(x,y+6,4.5,f)}).join('')],
 meja:['Meja berbuka',70,262,486,1,p('M-58-20H58l6 9H-64z','#c98a55')+l('M-50-10V6M50-10V6',5,'#8a5a36')+p('M-40-21q0 9 14 9t14-9z','#2fc2a2')+p('M-36-22q10-12 20 0z','#fff3dc')+p('M0-21V-36H12v15z','#ff7a9a')+p('M24-22q0-10 12-10t12 10z','#ffc53d')+p('M-62 6h124v6H-62z','#a883ee')],
 perahu:['Perahu',60,38,512,.95,p('M-34-12H36Q28 4 14 4H-16Q-30 2-34-12z','#c0504a')+l('M0-12V-50',3)+p('M3-48L30-18H3z','#fff3dc')+l('M-44 6q8-5 16 0t16 0 16 0 16 0 16 0',3,'#d9f4ff')],
 ketupat:['Gerbang ketupat',75,200,318,.9,l('M-46 0V-84M46 0V-84M-54-84H54',8)+l('M-46 0V-84M46 0V-84M-54-84H54',4.5,'#8fbf5a')+[-30,0,30].map((x,i)=>l(`M${x}-84V-66M${x-4}-38v10M${x+4}-38v10`,1.800)+p(`M${x}-68l14 15-14 15-14-15z`,i%2?'#ffc53d':'#8fd07a')+l(`M${x-7}-60l14 15M${x+7}-60l-14 15`,1.500)).join('')],
 bulan:['Menara anak bulan',90,384,236,.7,p('M-16 0L-11-92H11L16 0z','#fff3dc')+p('M-18-92H18v-10H-18z','#a883ee')+p('M-12-102q12-26 24 0z','#a883ee')+p('M-5-50V-64q5-8 10 0v14z','#ffe28a')+ch(0,-58,12)+l('M0-118v-9',3)+`<path d="M4-142a8 8 0 1 0 5 12 7 7 0 0 1-5-12z" fill="#ffc53d" ${o}/>`],
 api:['Bunga api raya',100,104,112,1,[[0,0,'#ff7a59',34],[86,-26,'#2fc2a2',27],[196,6,'#ffc53d',34],[-58,-36,'#a883ee',24]].map(([x,y,f,R])=>`<g class="ba">${ch(x,y,R*.9)}${[...Array(12)].map((_,i)=>{const a=i*Math.PI/6;return`<path d="M${(x+Math.cos(a)*R*.35).toFixed(1)} ${(y+Math.sin(a)*R*.35).toFixed(1)}L${(x+Math.cos(a)*R).toFixed(1)} ${(y+Math.sin(a)*R).toFixed(1)}" stroke="${f}" stroke-width="3.500" stroke-linecap="round"/>`}).join('')}</g>`).join('')]};
})();
const lkK=k=>{const d=KMP[k][5];return d=='OYEN'?`<g transform="translate(-50 -94)">${G.oyen}</g>`:d.startsWith('BND:')?BND(d.slice(4)):typeof LUKIS=='undefined'?d:LUKIS.K[k]};
const punya=()=>anak().kg??=[], belanja=()=>(anak().kg||[]).reduce((a,k)=>a+(KMP[k]?.[1]||0),0);
const jumH=H_=>Object.values(H_).reduce((a,h)=>a+nilai(h),0);
// bintang sepanjang masa (termasuk tahun lepas dan Zon Game) tolak belanja kampung
const baki=()=>Math.max(0,jumH(anak().hari)+arkib().reduce((a,x)=>a+jumH(x.hari),0)+jz()-belanja());
let mlm=true,brk='';
const semak=(r,m)=>[...Array(9)].map((_,i)=>`<g transform="translate(${i*48+r()*20-10|0} ${250+r()*14|0}) scale(${(.7+r()*.5).toFixed(2)})"><path d="M-22 10Q-28-4-15-8-12-20 0-17 12-20 15-8 27-4 22 10z" fill="${m?'#2c6246':'#5fb054'}"/><path d="M-15-4Q-10-14 0-12 6-11 7-8-4-9-8 0-13 2-15-4z" fill="${m?'#3f8561':'#93d67c'}"/></g>`).join('');
function kampung(){
 const L=punya().map(k=>[k,KMP[k]]).sort((a,b)=>a[1][3]-b[1][3]),r=rawak(9),api=L.find(x=>x[0]=='api');
 return`<svg class="kpg ${mlm?'mlm':''}" viewBox="0 0 400 520" role="img" aria-label="Kampung kamu dengan ${L.length} binaan"><defs><linearGradient id="kL" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${mlm?'#171a4f':'#7cc8ea'}"/><stop offset="1" stop-color="${mlm?'#8a4b94':'#fdeccb'}"/></linearGradient><radialGradient id="kM"><stop stop-color="#fffbe0" stop-opacity=".9"/><stop offset="1" stop-color="#fffbe0" stop-opacity="0"/></radialGradient></defs><rect width="400" height="260" fill="url(#kL)"/>
 ${mlm?[...Array(40)].map(()=>`<circle cx="${(r()*400).toFixed(0)}" cy="${(r()*140).toFixed(0)}" r="${(.7+r()*1.200).toFixed(1)}" fill="#fff6d6"/>`).join('')+'<path d="M352 30a24 24 0 1 0 13 38 20 20 0 0 1-13-38z" fill="#ffe9ae"/>':`<g transform="translate(318 22) scale(1.500)">${G.ikon.matahari}</g><circle cx="348" cy="52" r="90" fill="url(#kM)"/>`+awn(56,70,1)+awn(206,54,.8)+awn(150,120,.55)}
 ${api&&mlm?`<g transform="translate(104 112)">${lkK('api')}</g>`:''}
 <path d="M0 176Q70 140 140 166T280 150 400 170V300H0z" fill="${mlm?'#3f3a78':'#a9d99a'}"/><path d="M0 200Q110 176 210 196T400 188V520H0z" fill="${mlm?'#3d7a5c':'#8fd07a'}"/><path d="M0 200Q110 176 210 196T400 188V260H0z" fill="#fff" opacity="${mlm?.05:.2}"/><path d="M0 262Q120 246 240 262T400 258V520H0z" fill="${mlm?'#35704f':'#7cc468'}"/>${semak(r,mlm)}
 <path d="M214 196Q232 250 200 296T226 372 204 444 246 540" fill="none" stroke="${mlm?'#a88a66':'#f0d6a0'}" stroke-width="40" stroke-linecap="round"/>${[[212,222],[222,246],[206,276],[196,304],[218,336],[232,362],[216,392],[200,420],[210,450],[200,470],[226,492],[236,510]].map(([x,y],i)=>`<ellipse cx="${x}" cy="${y}" rx="${4+i%3}" ry="${2.5+i%2}" fill="${mlm?'#8d7154':'#dcbb7c'}"/>`).join('')}${rumpun(r,34,206,505,mlm?'#4f9470':'#5aa84e')}${mlm?'':bunga(r,22,212,505)}<path d="M0 478Q40 468 78 484T112 520H0z" fill="${mlm?'#2f6fa0':'#58b7dd'}"/>
 ${L.filter(x=>x[0]!='api').map(([k,d])=>`<g transform="translate(${d[2]} ${d[3]}) scale(${d[4]})"><g class="${brk==k?'pop':''}">${lkK(k)}</g></g>`).join('')}</svg>`;
}
function sKampung(){
 const b=baki(),P=punya(),n=Object.keys(KMP).length;
 return`<div class="kad kpk">${kampung()}<div class="kpb"><b>${P.length} / ${n} binaan</b><button class="btn g" data-mlm>${mlm?'Siang':'Malam'}</button></div></div>
 <div class="hh"><h2>Bina kampung</h2><b>${b} bintang</b></div><p class="ket">${P.length==n?'Kampung kamu sudah lengkap!':'Kumpul bintang daripada misi dan Zon Game, kemudian pilih binaan.'}</p>
 <div class="kdi">${Object.entries(KMP).sort((x,y)=>P.includes(x[0])-P.includes(y[0])||x[1][1]-y[1][1]).map(([k,[nm,h]])=>{const a=P.includes(k);return`<button data-beli="${k}" ${a?'disabled':''} class="${a?'ada':b>=h?'bol':''}"><svg viewBox="-66 -116 132 124" aria-hidden="true">${k=='api'?`<g transform="translate(-40 -40) scale(.55)">${lkK(k)}</g>`:k=='lampu'?`<g transform="translate(0 -40) scale(.34)">${lkK(k)}</g>`:lkK(k)}</svg><span>${nm}</span><b>${a?'Sudah ada':h+' ★'}</b></button>`}).join('')}</div>`;
}
function beli(k){
 const[nm,h]=KMP[k];if(punya().includes(k))return;if(baki()<h){bunyi(200);return toast(`Perlu ${h-baki()} bintang lagi untuk ${nm.toLowerCase()}`)}
 punya().push(k);brk=k;if(k=='api'||k=='lampu')mlm=true;simpan();bunyi(523,659,784,1047);lukis();$('.kpk').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'center'});toast(`${nm} sudah dibina!`);brk='';
}
