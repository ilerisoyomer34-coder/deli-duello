/* ===== KAYIT ===== */
const f0=o=>Object.keys(o)[0],mkS=()=>{const eq={},up={},own=[];for(const k of KS){const C=CH[k];eq[k]={gun:f0(C.guns),mel:f0(C.mel),skin:'ana'};up[k]={hp:0,dmg:0,spd:0,cd:0};own.push(f0(C.guns),f0(C.mel),k+'.ana')}own.push('percin');return{coin:300,kind:'celik',arena:0,tar:3,diff:1,sens:1,mute:false,own,eq,up,cups:0,rule:'elim',cam:'arka',cam3:0,nick:''}};
let S=mkS();try{const j=JSON.parse(localStorage.getItem('deliduello')||'null');if(j){const d=mkS();S={...d,...j,eq:{...d.eq,...j.eq},up:{...d.up,...j.up},own:[...new Set([...d.own,...(j.own||[])])]};for(const k of KS){S.eq[k]={...d.eq[k],...S.eq[k]};S.up[k]={...d.up[k],...S.up[k]}}if(!CH[S.kind])S.kind='celik'}}catch(e){}if(!(S.arena>=0&&S.arena<3))S.arena=0;if(!(S.tar>=3&&S.tar<6))S.tar=3;if(S.hat===undefined)S.hat=1;if(!S.own.includes('tufek')){S.own.push('tufek','dipcik');for(const[k,p]of[['testere',500],['gok',1200]])if(S.own.includes(k))S.coin+=p;S.own=S.own.filter(k=>!['kor','testere','gok'].includes(k));S.eq.celik={...S.eq.celik,gun:'tufek',mel:'dipcik'}}
const save=()=>{try{localStorage.setItem('deliduello',JSON.stringify(S))}catch(e){}$$('[data-coin]').forEach(e=>e.textContent=S.coin)};
const loadout=k=>({k,gun:S.eq[k].gun,mel:S.eq[k].mel,skin:S.eq[k].skin,hat:S.hat?1:0,up:{...S.up[k]}});
// ağdan gelen seçimi doğrula
const cleanLo=l=>{const k=l&&KS.includes(l.k)?l.k:'celik',C=CH[k],has=(o,x,d)=>typeof x==='string'&&Object.prototype.hasOwnProperty.call(o,x)?x:d,u={};
 for(const q in UP)u[q]=clamp(Math.floor(+(l&&l.up&&l.up[q])||0),0,5);
 return{k,gun:has(C.guns,l&&l.gun,Object.keys(C.guns)[0]),mel:has(C.mel,l&&l.mel,Object.keys(C.mel)[0]),skin:has(C.skins,l&&l.skin,'ana'),hat:l&&l.hat===0?0:1,up:u}};

/* ===== SES ===== */
let AC,master,mus;
function audio(){if(AC){if(AC.state==='suspended')AC.resume();return}
 try{AC=new(window.AudioContext||window.webkitAudioContext)();master=AC.createGain();master.gain.value=S.mute?0:.5;master.connect(AC.destination);
 const n=AC.createBuffer(1,AC.sampleRate,AC.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;AC.nz=n;music();crowdInit()}catch(e){AC=null}}
function tone(f0,f1,t,ty='square',v=.2,at=0){if(!AC)return;const n=AC.currentTime+at,o=AC.createOscillator(),g=AC.createGain();o.type=ty;o.frequency.setValueAtTime(f0,n);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),n+t);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+t);o.connect(g).connect(master);o.start(n);o.stop(n+t)}
function noise(t,f,v=.3,at=0,ty='lowpass'){if(!AC)return;const n=AC.currentTime+at,s=AC.createBufferSource(),q=AC.createBiquadFilter(),g=AC.createGain();s.buffer=AC.nz;s.loop=true;q.type=ty;q.frequency.setValueAtTime(f,n);if(ty==='lowpass')q.frequency.exponentialRampToValueAtTime(80,n+t);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+t);s.connect(q).connect(g).connect(master);s.start(n,Math.random()*.5);s.stop(n+t)}
const SFX={gun(){noise(.05,9000,.5,0,'highpass');noise(.38,2600,.55);tone(150,38,.2,'sine',.5);noise(.7,700,.14,.05)},clash(){[2300,3150,4100].forEach(f=>tone(f,f*.96,.35,'triangle',.12));noise(.12,7000,.4,0,'highpass')},cheer(){crowdUp(.5)},shell(){tone(4200,3900,.05,'sine',.05)},volt(){noise(.05,5200,.3,0,'highpass');noise(.03,7000,.22,.05,'highpass');tone(120,70,.12,'sawtooth',.1)},card(){noise(.1,5000,.14,0,'highpass');tone(700,1100,.08,'triangle',.12)},
 slash(){noise(.2,2200,.24,0,'bandpass');tone(170,90,.2,'sawtooth',.09)},hit(){tone(300,90,.12,'square',.2);noise(.08,2500,.2)},hurt(){tone(170,55,.22,'sawtooth',.24)},boom(){noise(.6,1400,.6);tone(110,28,.5,'sine',.5)},
 zap(){for(let i=0;i<5;i++)noise(.025+Math.random()*.04,4500,.32,i*.035+Math.random()*.02,'highpass');tone(95,60,.3,'sawtooth',.1)},tele(){tone(300,1700,.2,'sine',.2);tone(900,2400,.18,'triangle',.1,.06)},dash(){noise(.4,2600,.35);tone(90,300,.3,'sawtooth',.12)},shield(){tone(240,480,.3,'triangle',.25);tone(720,740,.35,'sine',.1)},
 twin(){[520,660,780,1040].forEach((f,i)=>tone(f,f*1.02,.12,'triangle',.14,i*.05))},jump(){tone(200,380,.12,'sine',.12)},pad(){tone(180,900,.3,'sine',.24)},pick(){tone(660,660,.09,'square',.1);tone(990,990,.16,'square',.1,.09)},reload(){tone(420,400,.04,'square',.08);tone(620,600,.05,'square',.08,.12)},
 whoosh(){noise(.45,900,.3,0,'bandpass');tone(60,42,.7,'sine',.35)},ui(){tone(520,640,.06,'triangle',.14)},buy(){[660,880,1320].forEach((f,i)=>tone(f,f,.1,'square',.09,i*.07))},bell(){tone(880,870,.9,'triangle',.26);tone(1760,1750,.6,'sine',.1)},win(){[523,659,784,1047].forEach((f,i)=>tone(f,f,.24,'square',.12,i*.12))},lose(){[392,330,262].forEach((f,i)=>tone(f,f*.97,.3,'sawtooth',.1,i*.18))}};
const sfx=n=>SFX[n]&&SFX[n]();
function music(){ // kendi bestemiz: minör sirk valsi, demir vuruşlu
 let bar=0,next=AC.currentTime+.1;const root=[110,130.8,98,82.4],mel=[12,15,19,24,19,15,12,10,14,17,14,7];
 setInterval(()=>{if(!AC||AC.state!=='running'||S.mute)return;if(next<AC.currentTime)next=AC.currentTime+.05;
  while(next<AC.currentTime+.4){const fight=G.on,T=fight?.27:.36,r=root[(bar>>1)%4],at=next-AC.currentTime,b=.5;
   tone(r/2*1.0,r/2,.3,'triangle',.2*b,at);for(const k of[1,2]){tone(r*2,r*2,.12,'triangle',.07*b,at+k*T);tone(r*2.4,r*2.4,.12,'triangle',.06*b,at+k*T)}
   for(let k=0;k<3;k++){const m=mel[(bar*3+k*(1+(bar>>2)%2))%12];if((bar+k)%5)tone(r*2**(m/12),r*2**(m/12),.16,'square',.012*b,at+k*T);if(fight){noise(.05,7000,.05*b,at+k*T,'highpass');noise(.04,7000,.03*b,at+(k+.5)*T,'highpass')}}
   if(fight)noise(.14,900,.3*b,at);next+=T*3;bar++}},120)}

let CR=null;function crowdInit(){const s=AC.createBufferSource(),b=AC.createBuffer(1,AC.sampleRate*4,AC.sampleRate),d=b.getChannelData(0);let q=0;for(let i=0;i<d.length;i++){q=q*.97+(Math.random()*2-1)*.03;d[i]=q*7*(.7+.3*Math.sin(i/AC.sampleRate*TAU*1.5)*Math.sin(i/AC.sampleRate*TAU*.25))}s.buffer=b;s.loop=true;const f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=720;f.Q.value=.5;const g=AC.createGain();g.gain.value=0;s.connect(f).connect(g).connect(master);s.start();CR={f,g,v:0}}
function crowdUp(k){if(!CR)return;CR.v=Math.min(1.3,CR.v+k);for(let i=0;i<3;i++)tone(rnd(330,520),rnd(520,760),rnd(.3,.6),'sawtooth',.008*k,rnd(.25))}
function crowdTick(dt,on){if(!CR)return;CR.v=Math.max(0,CR.v-dt*.35);CR.g.gain.value+=((on?.10+CR.v*.42:0)-CR.g.gain.value)*Math.min(1,dt*6);CR.f.frequency.value=680+CR.v*560}
