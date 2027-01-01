// Uji diari, pertukaran tahun dan sandaran: node uji-diari.js [folder-gambar]
const {chromium}=require('playwright'),path=require('path'),fs=require('fs'),out=process.argv[2];
(async()=>{const b=await chromium.launch(),p=await(await b.newContext({timezoneId:'Asia/Kuala_Lumpur',viewport:{width:390,height:844},acceptDownloads:true})).newPage();p.setDefaultTimeout(6000);let gagal=0;const ok=(n,x)=>{if(!x)gagal++;console.log(x?'ok   ':'GAGAL',n)};
p.on('pageerror',e=>ok('ralat '+e.message,false));p.on('console',m=>m.type()=='error'&&ok('konsol '+m.text(),false));
const isi=()=>p.evaluate(()=>JSON.parse(localStorage.misi30ramadan)),shot=async(n,f)=>{if(out)await p.screenshot({path:`${out}/d-${n}.png`,fullPage:!!f})},limpah=async n=>ok('tiada limpahan '+n,await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
await p.clock.install({time:new Date('2027-03-09T20:00:00+08:00')});await p.goto('file://'+path.join(__dirname,'app/index.html'));
// simpanan sebenar versi sebelum ini: tiada arkib, diari tanpa lukisan
await p.evaluate(()=>{const h={};for(let n=1;n<=30;n++)h[n]={c:{subuh:true,zuhur:true,misi:true},puasa:'penuh',main:1,il:1,hf:1,kt:1,md:5,ks:1,ak:1,jr:n<29?{m:n%5,t:'Syukur <b>hari</b> '+n}:null,buka:'2027-03-0'+(n%8+1)};
 localStorage.misi30ramadan=JSON.stringify({v:2,aktif:0,mula:'2027-02-08',uji:false,kejar:false,sasar:99,penuh:true,bunyi:false,kenal:true,anak:[{nama:'Aisy',watak:'adam',hari:h,tambah:[]},{nama:'Nur',watak:'sofea',hari:{1:h[1]},tambah:[]}]})});await p.reload();
await p.click('[data-tab=diari]');ok('diari lama dibaca',await p.locator('.hd1').count()==28);ok('label musim',(await p.textContent('.klt')).includes('Ramadan 1448H'));ok('teks selamat',await p.locator('.hd1 p b').count()==0);await limpah('diari');await shot('buku');
// tulis hari 1 dengan cerita dan lukisan
await p.locator('.hd1 [data-diari="1"]').click();await p.fill('#jk','Cerita panjang\nbaris dua');const K=p.locator('#mj .lks');await K.scrollIntoViewIfNeeded();const k=await K.boundingBox();
const garis=async(w,T)=>{await p.click(`#mj [data-w="${w}"]`);await p.mouse.move(k.x+T[0][0],k.y+T[0][1]);await p.mouse.down();for(const[x,y]of T.slice(1))await p.mouse.move(k.x+x,k.y+y,{steps:6});await p.mouse.up()};
await garis(3,[[60,180],[60,100],[150,50],[240,100],[240,180],[60,180]]);await garis(1,[[130,180],[130,130],[170,130],[170,180]]);await garis(2,[[290,40],[310,55],[295,70],[280,55],[290,40]]);await garis(4,[[10,10],[30,30]]);await p.click('[data-undur]');
ok('undur membuang satu garisan',await p.locator('#mj .lks path').count()==3);await shot('tulis',1);await p.click('#mj [data-lagi]');ok('mesej ubah diari',(await p.textContent('.mng')).includes('Perubahan'));await p.click('.mng .btn');
ok('kembali ke diari dengan lukisan',await p.locator('.hd1 .lks path').count()==3);
await p.click('[data-surat]');await p.fill('#su','Semoga tahun depan aku khatam.');await p.click('#mj [data-lagi]');await p.locator('.hd1').first().scrollIntoViewIfNeeded();await shot('halaman');
// cetak
await p.evaluate(()=>{window.print=()=>window.dicetak=1});await p.click('[data-cetak]');ok('cetak dipanggil',await p.evaluate(()=>window.dicetak)==1);await p.emulateMedia({media:'print'});ok('cetakan mengandungi 28 hari dan surat',await p.locator('#cetak article:visible').count()==29&&!await p.isVisible('#app'));if(out)await p.pdf({path:out+'/diari.pdf',preferCSSPageSize:true,printBackground:true});await p.emulateMedia({media:'screen'});
// sandaran fail
const ibu=async()=>{await p.click('[data-tab=ib]');if(await p.$('#lahir')){await p.fill('#lahir','1985');await p.press('#lahir','Enter')}};await ibu();
const sebelum=await isi(),[dl]=await Promise.all([p.waitForEvent('download'),p.click('[data-fail]')]),fail=await dl.path(),kod=fs.readFileSync(fail,'utf8');ok('fail sandaran: '+dl.suggestedFilename(),JSON.stringify(JSON.parse(Buffer.from(kod,'base64').toString()))==JSON.stringify(sebelum));
// musim baharu
await p.click('[data-sah="1"]');ok('tarikh anggaran 2028: '+await p.inputValue('#mulaB'),await p.inputValue('#mulaB')=='2028-01-28');await p.locator('#mulaB').scrollIntoViewIfNeeded();await shot('mulabaharu');
await p.fill('#mulaB','2027-03-20');await p.click('[data-musim]');ok('tarikh tahun sama ditolak',(await isi()).mula=='2027-02-08'&&!(await isi()).anak[0].arkib);
await p.fill('#mulaB','2028-01-28');await p.click('[data-musim]');let s=await isi();ok('semua anak diarkib',s.anak.every(a=>a.arkib.length==1&&!Object.values(a.hari).some(h=>h.buka))&&s.mula=='2028-01-28');ok('arkib tidak berubah',JSON.stringify(s.anak[0].arkib[0].hari)==JSON.stringify(sebelum.anak[0].hari));
ok('surat tahun lepas muncul',(await p.textContent('.srt')).includes('khatam'));await limpah('musim baharu');await shot('tahun2');
await p.click('[data-msm="0"]');ok('buku lama boleh dibaca, tidak boleh diubah',await p.locator('.hd1').count()==28&&await p.locator('.hd1 [data-diari]').count()==0);await shot('arkib');
await ibu();await p.click('[data-undurm]');s=await isi();ok('undur memulihkan segala-galanya',JSON.stringify(s.anak[0].hari)==JSON.stringify(sebelum.anak[0].hari)&&s.anak[0].surat==sebelum.anak[0].surat&&s.mula=='2027-02-08');
await p.click('[data-sah="1"]');await p.click('[data-musim]');await p.clock.setSystemTime(new Date('2028-01-28T08:00:00+08:00'));await p.reload();await p.click('[data-tab=peta]');
ok('tahun kedua: kunci 1 sedia, kunci 2 terkunci',(await p.getAttribute('.km [data-hari="1"]','aria-label')).includes('boleh')&&(await p.getAttribute('.km [data-hari="2"]','aria-label')).includes('terkunci'));
await p.click('[data-tab=hari]');await p.click('[data-skrin=kisah]');ok('susunan kisah baharu: '+await p.textContent('.ksh h2'),!(await p.textContent('.ksh h2')).includes('Nabi Adam belajar'));await p.click('.mjh button');
await p.click('[data-skrin=jurnal]');ok('kenangan tahun lepas dipaparkan',(await p.textContent('.dulu')).includes('1448H'));await shot('dulu');await p.click('[data-r="0"]');await p.fill('#jt','Tahun kedua');await p.click('#mj [data-lagi]');await p.click('.mng .btn');
await ibu();ok('undur ditutup selepas ada kemajuan',!await p.$('[data-undurm]'));
// pulih daripada fail dengan data dua tahun
const dua=await isi(),[d2]=await Promise.all([p.waitForEvent('download'),p.click('[data-fail]')]),f2=await d2.path();await p.evaluate(()=>{const s=JSON.parse(localStorage.misi30ramadan);s.anak=[{nama:'X',watak:'adam',hari:{},tambah:[]}];localStorage.misi30ramadan=JSON.stringify(s)});await p.reload();await ibu();
await p.setInputFiles('#fsb',{name:'rosak.txt',mimeType:'text/plain',buffer:Buffer.from('bukan simpanan')});await p.waitForTimeout(200);ok('fail rosak ditolak',(await isi()).anak[0].nama=='X');
await p.setInputFiles('#fsb',{name:'a.txt',mimeType:'text/plain',buffer:fs.readFileSync(f2)});await p.waitForFunction(()=>JSON.parse(localStorage.misi30ramadan).anak[0].nama=='Aisy');s=await isi();const jr=x=>JSON.stringify(Object.values(x.anak[0].arkib[0].hari).map(h=>h.jr&&[h.jr.m,h.jr.t,h.jr.k||'',h.jr.g||'']));ok('dua tahun dipulihkan',jr(s)==jr(dua)&&s.anak[0].arkib[0].surat==dua.anak[0].arkib[0].surat&&s.anak[0].hari[1].jr.t=='Tahun kedua'&&s.anak.length==2);
for(const[h,m]of[['2028-02-20','2028-01-28'],['2028-06-01','2029-01-17'],['2029-12-01','2030-01-06']]){await p.evaluate(()=>localStorage.clear());await p.clock.setSystemTime(new Date(h+'T10:00:00+08:00'));await p.reload();await p.click('.kenal .btn');const x=(await isi()).mula;ok(`pembeli baharu ${h}: mula ${x}`,x==m)}
await p.setViewportSize({width:320,height:600});await p.click('[data-tab=diari]');await limpah('320');await shot('320');
console.log(gagal?gagal+' gagal':'semua lulus');await b.close();process.exit(gagal?1:0)})().catch(e=>{console.log(e.message);process.exit(1)});
