'use strict';
/* ===== VERİLER ===== */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),TAU=Math.PI*2;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
const angDiff=(a,b)=>{let d=(a-b)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;return d};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

const I={ // simgeler
 dash:'<path d="M4 34l14-10L4 14M20 34l14-10-14-10"/><path d="M36 14l8 10-8 10"/>',
 shield:'<path d="M24 5l17 6v12c0 11-8 17-17 20C15 40 7 34 7 23V11z"/><path d="M24 14v20M15 23h18"/>',
 storm:'<path d="M24 6v9M24 33v9M6 24h9M33 24h9M11 11l6 6M31 31l6 6M37 11l-6 6M17 31l-6 6"/><circle cx="24" cy="24" r="5"/>',
 tele:'<circle cx="24" cy="24" r="17" stroke-dasharray="9 6"/><path d="M24 15v18M17 26l7 8 7-8"/>',
 twin:'<circle cx="17" cy="14" r="7"/><path d="M5 41c0-10 5-15 12-15s12 5 12 15"/><path d="M29 8a7 7 0 010 12M34 27c6 2 9 7 9 14" stroke-dasharray="4 4"/>',
 bolt:'<path d="M27 4L10 27h12l-3 17 19-25H26z" fill="currentColor"/>',
 gun:'<path d="M5 15h34v9H24l-3 5h-5l-3 12H6l4-17H5z" fill="currentColor"/>',
 hand:'<path d="M12 42V22l-4-6 4-3 5 7V7h5v12-14h5v14l1-12 5 1-1 14 5-4 3 3-7 12v9z" fill="currentColor"/>',
 butt:'<path d="M4 30l9-13h26v7H25l-4 4v9h-7v-7l-6 6z" fill="currentColor"/><path d="M40 10l4-4M43 16h4M34 8V3"/>',
 blade:'<path d="M42 5L20 24l5 5zM19 26l-9 3 9 9 3-9zM12 33l-7 8" fill="currentColor"/>',
 jump:'<path d="M10 26l14-14 14 14M10 39l14-14 14 14"/>'};
const svg=k=>`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${I[k]}</svg>`;

/* Karakterler: burada sayıları değiştirerek dengeyi ayarlayabilirsin */
const CH={
 celik:{name:'Çelik Kafa',c:'#d3202b',hex:0xff3326,hp:275,spd:7.2,
  a1:{n:'Roket hücum',i:'dash',cd:6,t:'İleri fırlar, çarptığını savurur.'},
  a2:{n:'Çelik kalkan',i:'shield',cd:11,t:'2 saniye boyunca hasarın çoğunu keser.'},
  ult:{n:'Mermi fırtınası',i:'storm',t:'Göğsündeki bütün mermiler rakibi kovalar.'},
  guns:{tufek:{n:'Kor tüfeği',t:'Seri ateş eden ağır tüfek.',p:0,dm:7.6,rate:.145,mag:24,rel:1.6,sp:82,sd:.014},
   percin:{n:'Altıpatlar',t:'Ağır ve isabetli altı mermi.',p:0,dm:13,rate:.36,mag:6,rel:1.25,sp:80,sd:.006},
   pompa:{n:'Bakır pompalı',t:'Yakından 7 saçma birden.',p:400,dm:6,rate:.8,mag:5,rel:1.7,sp:52,sd:.075,cnt:7,range:17},
   zincir:{n:'Zincir makineli',t:'Durmadan mermi yağdırır.',p:800,dm:4.6,rate:.085,mag:45,rel:2.1,sp:64,sd:.03},
   roket:{n:'Kazan roketi',t:'Ağır atış, geniş patlama.',p:1400,dm:36,rate:1,mag:2,rel:2.1,sp:28,sd:0,boom:3.8,vis:'rocket'}},
  mel:{dipcik:{n:'Dipçik darbesi',t:'Tüfeğin arkasıyla sert vurur.',p:0,dm:21,cd:.55,rng:2.7,kb:9},
   celikdip:{n:'Çelik dipçik',t:'Daha hızlı vurur.',p:500,dm:17,cd:.36,rng:2.7,kb:6},
   piston:{n:'Basınç pistonu',t:'Her vuruşta ileri şok dalgası yollar.',p:1200,dm:27,cd:.75,rng:2.9,kb:13,wave:1}},
  skins:{ana:{n:'Kor kırmızı',p:0,a:0xa50f16,b:0xb98a4a},bakir:{n:'Bakır usta',p:350,a:0x9a4a1c,b:0x3fb59b},gece:{n:'Gece çeliği',p:600,a:0x20242e,b:0xff5a2a},altin:{n:'Altın zırh',p:1500,a:0xc98a12,b:0x7a0f18}}},
 sirk:{name:'Psikopat Sirkçi',c:'#6d28d9',hex:0xb45cff,hp:245,spd:7.9,
  a1:{n:'Işınlan',i:'tele',cd:5,t:'Koştuğun yöne, durursan rakibin arkasına geçer.'},
  a2:{n:'Sahte ikiz',i:'twin',cd:12,t:'İkizini bırakıp kısa süre görünmez olur.'},
  ult:{n:'Elektrik fırtınası',i:'bolt',t:'Rakibin üstüne art arda yıldırım düşer.'},
  guns:{volt:{n:'Volt eldiveni',t:'Hızlı elektrik topu, hafifçe kıvrılır.',p:0,dm:8.5,rate:.27,mag:10,rel:1.2,sp:46,sd:.012,home:1.6,vis:'volt'},
   kart:{n:'Patlayan kartlar',t:'Yelpaze gibi 3 kart, hepsi patlar.',p:400,dm:9,rate:.55,mag:6,rel:1.5,sp:38,sd:0,cnt:3,fan:.1,boom:1.6,vis:'card'},
   halka:{n:'Ateş halkası',t:'Gider ve geri döner, iki kez vurabilir.',p:800,dm:17,rate:.7,mag:4,rel:1.6,sp:30,sd:0,ret:1,vis:'ring'},
   top:{n:'Kahkaha bombası',t:'Seke seke gider, büyük patlar.',p:1400,dm:38,rate:1,mag:2,rel:2,sp:24,sd:0,boom:4,grav:16,bounce:1,vis:'ball'}},
  mel:{baston:{n:'Şok bastonu',t:'Ucundan elektrik çıkar.',p:0,dm:19,cd:.47,rng:3.3,kb:6},
   semsiye:{n:'Jilet şemsiye',t:'Çok hızlı, kısa menzilli.',p:500,dm:14,cd:.29,rng:3.1,kb:3},
   gong:{n:'Gong tokmağı',t:'Ağır ama çok uzağa savurur.',p:1200,dm:33,cd:.85,rng:4,kb:18}},
  skins:{ana:{n:'Mor gece',p:0,a:0x4c1c98,b:0xffc933},seker:{n:'Pembe şeker',p:350,a:0xd93a8c,b:0x7df0ff},buz:{n:'Buz gösterisi',p:600,a:0x1f6fd1,b:0xeaf6ff},gala:{n:'Altın gala',p:1500,a:0x17131f,b:0xffc933}}}};
const UP={hp:{n:'Can',t:'Her seviye +15 can'},dmg:{n:'Hasar',t:'Her seviye +%5 hasar'},spd:{n:'Hız',t:'Her seviye +%3 hız'},cd:{n:'Enerji',t:'Yetenekler %5 daha çabuk dolar'}};
const upCost=l=>150*(l+1);
const AR=[
 {id:'park',n:'Yeraltı Otoparkı',t:'Kolonların arkasına saklan, varilleri devir.',g:'url(assets/ar0.webp) center/cover'},
 {id:'uzay',n:'Uzay İstasyonu',t:'Yerçekimi az, zıplayınca süzülürsün.',g:'url(assets/ar1.webp) center/cover'},
 {id:'kol',n:'Kolezyum',t:'Ara sıra kum fırtınası görüşü kapatır.',g:'url(assets/ar2.webp) center/cover'}];

/* ===== KAYIT ===== */
const mkS=()=>({coin:300,kind:'celik',arena:0,diff:1,sens:1,mute:false,own:['tufek','percin','dipcik','volt','baston','celik.ana','sirk.ana'],
 eq:{celik:{gun:'tufek',mel:'dipcik',skin:'ana'},sirk:{gun:'volt',mel:'baston',skin:'ana'}},up:{celik:{hp:0,dmg:0,spd:0,cd:0},sirk:{hp:0,dmg:0,spd:0,cd:0}}});
let S=mkS();try{const j=JSON.parse(localStorage.getItem('deliduello')||'null');if(j)S={...S,...j}}catch(e){}if(!(S.arena>=0&&S.arena<AR.length))S.arena=0;if(S.hat===undefined)S.hat=1;if(!S.own.includes('tufek')){S.own.push('tufek','dipcik');for(const[k,p]of[['testere',500],['gok',1200]])if(S.own.includes(k))S.coin+=p;S.own=S.own.filter(k=>!['kor','testere','gok'].includes(k));S.eq.celik={...S.eq.celik,gun:'tufek',mel:'dipcik'}}
const save=()=>{try{localStorage.setItem('deliduello',JSON.stringify(S))}catch(e){}$$('[data-coin]').forEach(e=>e.textContent=S.coin)};
const loadout=k=>({k,gun:S.eq[k].gun,mel:S.eq[k].mel,skin:S.eq[k].skin,hat:S.hat?1:0,up:{...S.up[k]}});
// ağdan gelen seçimi doğrula
const cleanLo=l=>{const k=l&&l.k==='sirk'?'sirk':'celik',C=CH[k],has=(o,x,d)=>typeof x==='string'&&Object.prototype.hasOwnProperty.call(o,x)?x:d,u={};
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
