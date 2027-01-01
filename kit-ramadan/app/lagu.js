/* ---------- lagu latar: gubahan asal, dijana dalam pelayar (tiada rakaman atau sampel) ---------- */
// Setiap watak = satu perlapanan. Nota: angka MIDI, 0 = senyap. Kod: nota asas bar dan jenisnya.
const LAGU={
 ceria:{t:112,k:['D','D','G','A','Bm','G','A','D','Em','A','D','Bm','Em','A','D','D'],
  n:[[74,0,78,0,81,0,78,76],[74,0,71,0,74,76,78,0],[79,0,78,76,74,0,71,0],[73,0,76,0,81,0,0,0],[78,0,74,0,78,79,81,0],[83,0,81,79,78,0,74,0],[76,0,73,0,76,78,76,0],[74,0,0,0,74,0,0,0],[79,0,79,78,76,0,79,0],[78,0,76,0,73,0,76,0],[78,0,81,0,78,0,74,0],[71,0,73,0,74,0,71,0],[76,0,79,0,83,0,79,0],[81,0,79,78,76,0,73,0],[74,0,78,0,81,0,78,0],[74,0,0,0,0,0,0,0]],g:'D.tkD.t.'},
 teka:{t:88,k:['Dm','Dm','Gm','Dm','Bb','C','A','A','Dm','F','Gm','Dm','Bb','A','Dm','Dm'],
  n:[[74,0,0,76,77,0,76,0],[74,0,72,0,69,0,0,0],[70,0,0,72,74,0,72,70],[69,0,0,0,0,0,0,0],[74,0,0,76,77,0,79,0],[76,0,0,74,72,0,0,0],[73,0,0,74,76,0,73,0],[69,0,0,0,0,0,0,0],[81,0,0,79,77,0,76,0],[77,0,76,0,72,0,0,0],[74,0,0,76,77,0,74,0],[69,0,0,0,74,0,0,0],[77,0,76,0,74,0,70,0],[69,0,73,0,76,0,73,0],[74,0,0,0,0,0,69,0],[74,0,0,0,0,0,0,0]],g:'D..tD.k.'},
 laju:{t:134,k:['G','G','C','D','G','Em','C','D','Em','C','G','D','C','D','G','G'],
  n:[[79,79,0,83,0,79,86,0],[83,0,79,0,74,0,79,0],[76,76,0,79,0,76,84,0],[81,0,78,0,74,0,0,0],[79,79,0,83,0,79,86,0],[88,0,86,83,79,0,83,0],[84,0,83,81,79,0,76,0],[78,0,81,0,74,0,0,0],[76,0,79,0,83,0,81,79],[76,0,79,0,84,0,83,81],[83,0,79,0,74,0,79,0],[78,0,74,0,81,0,0,0],[84,84,0,81,0,79,76,0],[78,78,0,81,0,84,81,0],[79,0,83,0,86,0,83,0],[79,0,0,0,0,0,0,0]],g:'D.tkDkt.'}};
const KORD={D:[50,54,57],G:[43,59,62],A:[45,61,64],Bm:[47,62,66],Em:[40,59,64],Dm:[50,53,57],Gm:[43,58,62],Bb:[46,62,65],C:[48,64,67],F:[41,57,60]};
// Jadualkan satu perlapanan. mod 'kompang' = paluan sahaja.
function nota8(c,o,L,i,t,mod){
 const d=30/L.t,bar=Math.floor(i/8)%L.n.length,b=i%8,hz=m=>440*2**((m-69)/12);
 const bun=(j,f,t,v,p,x)=>{const s=c.createOscillator(),g=c.createGain();s.type=j;s.frequency.setValueAtTime(f,t);if(x)s.frequency.exponentialRampToValueAtTime(x,t+.09);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+p);s.connect(g).connect(o);s.start(t);s.stop(t+p+.02)};
 const des=(t,v,p,f)=>{const s=c.createBufferSource(),g=c.createGain(),q=c.createBiquadFilter();s.buffer=c._des??=(()=>{const z=c.createBuffer(1,c.sampleRate*.2,c.sampleRate),a=z.getChannelData(0);for(let k=0;k<a.length;k++)a[k]=Math.random()*2-1;return z})();q.type='bandpass';q.frequency.value=f;q.Q.value=1.1;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+p);s.connect(q).connect(g).connect(o);s.start(t);s.stop(t+p)};
 const k=L.g[b],kuat=mod=='kompang'?1.25:1;
 if(k=='D')bun('sine',170,t,.34*kuat,.3,72);
 if(k=='t'){des(t,.3*kuat,.09,1900);bun('sine',330,t,.09*kuat,.09,240)}
 if(k=='k')des(t,.17*kuat,.06,2900);
 if(bar%4==3&&b>5)des(t,.2*kuat,.07,2300);
 if(mod=='kompang')return;
 if(b%2)des(t,.035,.04,7500);
 const K=KORD[L.k[bar]],m=L.n[bar][b];
 if(b==0||b==4)bun('triangle',hz(K[0]-(K[0]>47?12:0)+(b==4?7:0)),t,.2,d*3.2);
 if(b==2||b==6)for(const x of K.slice(1))bun('triangle',hz(x),t,.05,d*1.5);
 if(m){let p=1;while(b+p<8&&!L.n[bar][b+p])p++;const q=Math.min(p,4)*d*1.1+.14;bun('triangle',hz(m),t,.17,q);bun('sine',hz(m+12),t,.05,q*.5);bun('sine',hz(m+24),t,.018,.1)}
}
const LAGUG={maze:'teka',sifer:'teka',sudoku:'teka',cari:'ceria',betul:'ceria',padan:'ceria',ganda:'laju',tangkap:'laju'};
let lg=null;
const laguHenti=()=>{if(!lg)return;const{o,w}=lg;clearInterval(w);lg=null;try{const t=ac.currentTime;o.gain.cancelScheduledValues(t);o.gain.setValueAtTime(o.gain.value,t);o.gain.linearRampToValueAtTime(0,t+.25);setTimeout(()=>o.disconnect(),400)}catch{}};
function laguMula(nama){
 laguHenti();if(!S.lagu)return;
 try{ac??=new AudioContext();ac.resume();const L=LAGU[nama],o=ac.createGain(),d=30/L.t;let i=0,t=ac.currentTime+.12;o.gain.setValueAtTime(0,ac.currentTime);o.gain.linearRampToValueAtTime(.75,ac.currentTime+.8);o.connect(ac.destination);
  const isi=()=>{if(ac.state!='running'){t=ac.currentTime+.12;return}if(t<ac.currentTime)t=ac.currentTime+.05;while(t<ac.currentTime+.5){nota8(ac,o,L,i++,t,S.lagu);t+=d}};
  lg={o,nama,w:setInterval(isi,120)};isi();
 }catch{}
}
