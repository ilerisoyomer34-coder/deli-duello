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
  skins:{ana:{n:'Mor gece',p:0,a:0x4e1a80,b:0xffc933},seker:{n:'Pembe şeker',p:350,a:0xd93a8c,b:0x7df0ff},buz:{n:'Buz gösterisi',p:600,a:0x1f6fd1,b:0xeaf6ff},gala:{n:'Altın gala',p:1500,a:0x17131f,b:0xffc933}}}};
const UP={hp:{n:'Can',t:'Her seviye +15 can'},dmg:{n:'Hasar',t:'Her seviye +%5 hasar'},spd:{n:'Hız',t:'Her seviye +%3 hız'},cd:{n:'Enerji',t:'Yetenekler %5 daha çabuk dolar'}};
const upCost=l=>150*(l+1);
const AR=[
 {id:'park',n:'Yeraltı Otoparkı',t:'Kolonların arkasına saklan, varilleri devir.',g:'url(assets/ar0.webp) center/cover'},
 {id:'uzay',n:'Uzay İstasyonu',t:'Yerçekimi az, zıplayınca süzülürsün.',g:'url(assets/ar1.webp) center/cover'},
 {id:'kol',n:'Kolezyum',t:'Ara sıra kum fırtınası görüşü kapatır.',g:'url(assets/ar2.webp) center/cover'}];

