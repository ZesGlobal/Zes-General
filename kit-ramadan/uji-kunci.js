// Uji peraturan satu kunci sehari dengan jam olok-olok: node uji-kunci.js
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch(),p=await(await b.newContext({timezoneId:'Asia/Kuala_Lumpur'})).newPage();p.setDefaultTimeout(6000);let gagal=0;const ok=(n,x)=>{if(!x)gagal++;console.log(x?'ok   ':'GAGAL',n)};
p.on('pageerror',e=>ok('ralat '+e.message,false));
const url='file://'+path.join(__dirname,'app/index.html');await p.clock.install({time:new Date('2027-02-01T10:00:00+08:00')});await p.goto(url);await p.click('[data-w=sofea]');await p.fill('#nk','Nur');await p.click('.kenal .btn');ok('pengenalan menyimpan nama dan watak',await p.textContent('#nm')=='Nur'&&await p.evaluate(()=>JSON.parse(localStorage.misi30ramadan).anak[0].watak=='sofea'));await p.reload();ok('pengenalan sekali sahaja',!await p.$('.kenal'));
const isi=()=>p.evaluate(()=>{const s=JSON.parse(localStorage.misi30ramadan||'null');return s});
const buat=async()=>{await p.evaluate(()=>{const s=JSON.parse(localStorage.misi30ramadan),h=s.anak[0].hari;let n=1;while(h[n]?.buka)n++;h[n]={...h[n],c:{},puasa:'penuh',main:1,il:1,hf:1,kt:1,md:6,ks:1,ak:1,jr:{m:0,t:'Baik'}};localStorage.misi30ramadan=JSON.stringify(s)});await p.reload();for(const k of['misi',...require('./data.json').semak.map(x=>x[0])])await p.click(`[data-sm=${k}]`);await p.click('[data-buka]');await p.clock.runFor(1200);await p.click('.hasil .btn')};
const label=n=>p.getAttribute(`.km [data-hari="${n}"]`,'aria-label'),pergi=async t=>{await p.clock.setFixedTime(new Date(t));await p.reload();await p.click('[data-tab=peta]')};
await p.click('[data-sm=misi]');await p.click('[data-sm=misi]');
ok('30 kunci dipaparkan',await p.click('[data-tab=peta]').then(()=>p.locator('.km button').count())==30);
ok('sebelum Ramadan: kunci 1 boleh dicuba',(await label(1)).includes('boleh'));ok('kunci 2 terkunci',(await label(2)).includes('terkunci'));
await p.clock.resume();await p.click('[data-tab=hari]');await buat();
ok('kunci 1 terbuka',(await label(1)).includes('terbuka'));await p.click('.km [data-hari="2"]');ok('mesej tarikh: '+await p.textContent('#tst'),(await p.textContent('#tst')).includes('9 Februari'));
await pergi('2027-02-02T10:00:00+08:00');ok('tidak boleh mendahului Ramadan',(await label(2)).includes('terkunci'));
await pergi('2027-02-09T00:05:00+08:00');ok('kunci 2 sedia pada 2 Ramadan',(await label(2)).includes('boleh'));
await p.clock.setSystemTime(new Date('2027-02-11T20:00:00+08:00'));await p.click('[data-tab=hari]');await buat();
ok('hari sama: kunci 3 masih terkunci',(await label(3)).includes('terkunci'));await p.click('.km [data-hari="3"]');ok('mesej esok: '+await p.textContent('#tst'),(await p.textContent('#tst')).includes('esok'));
await p.click('.km [data-hari="9"]');ok('langkau ditolak: '+await p.textContent('#tst'),(await p.textContent('#tst')).includes('Buka kunci 3'));
await p.click('[data-tab=ib]');await p.fill('#lahir','1985');await p.press('#lahir','Enter');await p.check('#kejar');await p.click('[data-tab=peta]');ok('pilihan kejar membuka kunci 3',(await label(3)).includes('boleh'));
await p.click('[data-tab=ib]');await p.uncheck('#kejar');await p.clock.setSystemTime(new Date('2027-02-12T00:01:00+08:00'));await p.click('[data-tab=peta]');ok('esoknya kunci 3 sedia',(await label(3)).includes('boleh'));
await p.click('[data-tab=hari]');ok('10 misi diperlukan',(await p.textContent('.hh')).includes('/ 10'));await p.click('[data-tab=ib]');ok('laporan dipaparkan',await p.locator('.lap div').count()==8);await p.click('[data-penuh="0"]');await p.click('[data-tab=hari]');ok('mod ringkas 5 misi dan 5 bonus',(await p.textContent('.hh')).includes('/ 5')&&await p.locator('.bon').count()==5);
// simpanan versi lama
await p.evaluate(()=>{localStorage.misi30ramadan=JSON.stringify({v:1,aktif:0,mula:'2027-02-08',semua:true,bunyi:true,anak:[{nama:'A',watak:'sofea',hari:{1:{c:{subuh:true},puasa:'',main:1}},tambah:[]}]})});await p.reload();await p.click('[data-tab=peta]');ok('simpanan lama dikekalkan',(await label(1)).includes('terbuka')&&await p.textContent('#nm')=='A');
console.log(gagal?gagal+' gagal':'semua lulus');await b.close()})().catch(e=>{console.log(e.message);process.exit(1)});
