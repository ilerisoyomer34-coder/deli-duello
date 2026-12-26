/* ===== YENİÇERİ VE MİTHRİL ŞÖVALYE =====
   ab: yetenek düğmeleri. u: bot ne zaman kullanır (gap yaklaş, esc kaç, near yakında, heal canı azken, los görünce)
   ult.s: sırayla dönen süper güçler */
Object.assign(I,{
 rush:'<path d="M4 34l14-10L4 14"/><path d="M20 39L42 12c1-3 1-5 1-7-3 0-5 1-7 3L17 34zM15 32l8 7"/>',
 nade:'<circle cx="21" cy="29" r="14" fill="currentColor"/><path d="M29 17l5-6c3-3 6-1 7 2M38 6l2-3M43 9h4"/>',
 smoke:'<path d="M12 38a8 8 0 01-1-16 11 11 0 0121-4 9 9 0 013 18"/><path d="M14 38h22M20 44h14"/>',
 drum:'<ellipse cx="22" cy="17" rx="16" ry="7"/><path d="M6 17v17c0 4 7 7 16 7s16-3 16-7V17M6 22l8 17M38 22l-8 17M22 24v17M30 11L44 3"/>',
 cannon:'<path d="M5 24l27-13 6 11-26 14c-5 2-10-3-10-7z" fill="currentColor"/><circle cx="16" cy="36" r="8"/><path d="M40 14l6-3"/>',
 troop:'<circle cx="24" cy="11" r="6"/><circle cx="9" cy="16" r="5"/><circle cx="39" cy="16" r="5"/><path d="M13 43V31c0-7 4-11 11-11s11 4 11 11v12M3 41V32c0-4 2-7 6-7M45 41V32c0-4-2-7-6-7"/>',
 rain:'<circle cx="12" cy="14" r="5" fill="currentColor"/><circle cx="28" cy="22" r="6" fill="currentColor"/><circle cx="39" cy="9" r="4" fill="currentColor"/><path d="M12 24v6M28 33v5M39 17v5M5 43h38"/>',
 whirl:'<path d="M24 24L38 6l4 4zM24 24l18 14-4 4zM24 24L10 42l-4-4zM24 24L6 10l4-4z" fill="currentColor"/>',
 saber:'<path d="M8 41l5 3M10 36L32 14c5-5 8-7 11-9 0 6-2 11-6 15L16 40zM7 33l10 10" fill="currentColor"/>',
 musket:'<path d="M3 38l8-10 30-22 3 4-29 23-4 9z" fill="currentColor"/><path d="M20 26l3 5"/>',
 axe:'<path d="M12 44L31 13M27 5c9 0 16 6 17 16-5-3-9-3-14 0L22 13c3-2 5-5 5-8z" fill="currentColor"/>',
 axet:'<path d="M14 38L28 16M25 9c7 0 12 4 13 12-4-2-7-2-11 0l-6-6c2-1 4-3 4-6z" fill="currentColor"/><path d="M41 28a18 18 0 01-13 15M6 24A18 18 0 0113 8"/>',
 cut:'<path d="M5 41C8 21 21 9 44 5c-9 9-17 22-34 32z" fill="currentColor"/>',
 slam:'<path d="M24 4v20M15 16l9 9 9-9M4 36l10-4 5 9 5-9 5 9 5-9 10 4"/>',
 breath:'<path d="M5 24h10M9 14l8 6M9 34l8-6"/><path d="M33 8v32M19 24h28M23 14l20 20M43 14L23 34"/>',
 blizz:'<path d="M24 4v40M4 24h40M10 10l28 28M38 10L10 38M18 6l6 5 6-5M18 42l6-5 6 5"/>',
 thaxe:'<path d="M10 44L26 17M22 10c7 0 12 4 13 12-4-2-7-2-11 0l-6-6c2-1 4-3 4-6z" fill="currentColor"/><path d="M41 3l-7 12h7l-5 11"/>',
 quake:'<path d="M3 30h10l5-12 6 20 6-26 5 18h10M8 42h32"/>',
 dragon:'<path d="M4 38c8 4 14-2 13-9s4-14 13-14c-1-4 1-8 5-10 0 4 1 6 4 8l6 7-7 3-4-1c-3 0-5 2-5 5 0 9-9 16-25 11z" fill="currentColor"/>'});
Object.assign(CH.celik,{st:'r',role:'Zırhlı',ic:['gun','butt'],ab:['a1','a2']});CH.celik.a1.u='gap';CH.celik.a2.u='esc';CH.celik.ult.u='los';
Object.assign(CH.sirk,{st:'c',role:'Sihirbaz',ic:['hand','blade'],ab:['a1','a2']});CH.sirk.a1.u='esc';CH.sirk.a2.u='esc';CH.sirk.ult.u='los';
Object.assign(CH,{
 yeniceri:{name:'Yeniçeri',c:'#b3202c',hex:0xffb43a,hp:260,spd:7.6,st:'y',nw:1,role:'Nişancı',ic:['musket','saber'],ab:['a1','a2','a3','a4'],
  a1:{n:'Kılıç hücumu',i:'rush',cd:6,t:'İleri atılır, önüne gelen herkesi keser.',u:'gap'},
  a2:{n:'El humbarası',i:'nade',cd:8,t:'Yuvarlanan bomba atar, büyük patlar.',u:'los'},
  a3:{n:'Barut dumanı',i:'smoke',cd:13,t:'Duman bırakır, kısa süre görünmez olur.',u:'esc'},
  a4:{n:'Mehter coşkusu',i:'drum',cd:16,t:'Kendisi ve yakındaki takımı hızlanır, canı dolar.',u:'heal'},
  ult:{n:'Sıralı süper güçler',i:'cannon',t:'Şahi topu, ocak yardımı, gülle yağmuru ve kılıç fırtınası sırayla gelir.',u:'los',s:[
   {n:'Şahi topu',i:'cannon',u:'los'},{n:'Ocak yardıma gelir',i:'troop',u:'los'},{n:'Gülle yağmuru',i:'rain',u:'los'},{n:'Kılıç fırtınası',i:'whirl',u:'near'}]},
  guns:{misket:{n:'Çakmaklı tüfek',t:'Ağır, isabetli ve uzun menzilli.',p:0,dm:22,rate:.62,mag:5,rel:1.7,sp:112,sd:.004,snd:'musket',mz:2},
   sacma:{n:'Saçmalı tüfek',t:'Yakından 8 saçma birden.',p:900,dm:6.2,rate:.85,mag:4,rel:1.8,sp:58,sd:.08,cnt:8,range:16,snd:'musket',mz:2}},
  mel:{kilic:{n:'Kılıç',t:'Hızlı ve keskin.',p:0,dm:22,cd:.46,rng:3.1,kb:5},yatagan:{n:'Yatağan',t:'Kısa ama çok seri.',p:800,dm:16,cd:.3,rng:2.8,kb:3}},
  skins:{ana:{n:'Al kaftan',p:0,a:0x8c1620,b:0xffb43a},yesil:{n:'Yeşil kaftan',p:350,a:0x1a4f2c,b:0xffd060},lacivert:{n:'Lacivert kaftan',p:600,a:0x1a3068,b:0xffd060},kara:{n:'Kara kaftan',p:1500,a:0x22222a,b:0xffc933}}},
 sovalye:{name:'Mithril Şövalye',c:'#2f6fb0',hex:0x7fd4ff,hp:300,spd:7,st:'x',nw:1,role:'Baltacı',ic:['axe','cut'],ab:['a1','a2','a3','a4'],
  a1:{n:'Balta fırlatma',i:'axet',cd:7,t:'Baltası döne döne gider, eline geri gelir.',u:'los'},
  a2:{n:'Mithril kalkan',i:'shield',cd:12,t:'2 saniye boyunca hasarın çoğunu keser.',u:'esc'},
  a3:{n:'Yere çakılma',i:'slam',cd:9,t:'Zıplar, indiği yerde herkesi sersemletir.',u:'gap'},
  a4:{n:'Buz nefesi',i:'breath',cd:10,t:'Önündeki rakipleri dondurup yavaşlatır.',u:'near'},
  ult:{n:'Sıralı süper güçler',i:'blizz',t:'Buz fırtınası, şimşekli balta, deprem ve buz ejderhası sırayla gelir.',u:'los',s:[
   {n:'Buz fırtınası',i:'blizz',u:'near'},{n:'Şimşekli balta',i:'thaxe',u:'near'},{n:'Deprem',i:'quake',u:'los'},{n:'Buz ejderhası',i:'dragon',u:'los'}]},
  guns:{savur:{n:'Buzlu savuruş',t:'Her savuruş ileri buz bıçağı yollar.',p:0,dm:18,rate:.5,mag:6,rel:1.3,sp:34,sd:0,range:12,vis:'ice',snd:'ice',mz:0,sw:1},
   mizrak:{n:'Buz mızrağı',t:'Uzağa keskin buz fırlatır.',p:900,dm:25,rate:.8,mag:4,rel:1.6,sp:62,sd:.004,vis:'spear',snd:'ice',mz:0,sw:1}},
  mel:{balta:{n:'Uzun balta',t:'Geniş ve sert savurur.',p:0,dm:29,cd:.72,rng:3.6,kb:10},yarma:{n:'Ağır yarma',t:'Yavaş ama yıkıcı.',p:900,dm:42,cd:1.1,rng:3.7,kb:17}},
  skins:{ana:{n:'Kızıl pelerin',p:0,a:0x8a2a24,b:0x7fd4ff},mavi:{n:'Buz mavisi',p:350,a:0x2a5a96,b:0x7fd4ff},yesil:{n:'Orman',p:600,a:0x2c5a30,b:0x9affc0},ak:{n:'Ak kurt',p:1500,a:0xb8b4ac,b:0xbfe8ff}}}});
const KS=Object.keys(CH),ultOf=f=>{const u=f.C.ult;return u.s?u.s[(f.un||0)%u.s.length]:u};
AR.push({id:'dev',n:'Dev Otopark',t:'Ortada iki katlı kule, geniş koridorlar.',g:'url(assets/ar3.webp) center/cover',big:1},
 {id:'koloni',n:'Uzay Kolonisi',t:'Zıplama rampalarıyla çatılara çık.',g:'url(assets/ar4.webp) center/cover',big:1},
 {id:'sehir',n:'Kayıp Şehir',t:'Harabelerin arasında pusu kur.',g:'url(assets/ar5.webp) center/cover',big:1});
