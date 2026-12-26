/* ===== ŞAMPİYONLAR KUPASI =====
   8 katılımcı, çeyrek final, yarı final, final. Eşleşmeler tek tohumdan üretilir; odada herkes aynı ağacı görür */
const TN=['Demir Pençe','Kor Akıncılar','Mavi Yıldırım','Gece Kurtları','Altın Kartallar','Buz Kıranlar','Çelik Fırtına','Kızıl Hilaller','Taş Yürekler','Gölge Avcıları','Boz Ayılar','Ateş Topu','Kara Şahinler','Fırtına Kapısı'],
 FN=['Alparslan','Kağan','Baybars','Timur','Atilla','Bozkurt','Tuğrul','Çağrı','Kılıçhan','Demirel','Yavuz','Aybars','Sungur','Tekin','Barlas','Korkut','Ertuğ','Batuhan','Sancar','Toygar','Berke','Mete','Umay','Asena','Selcen','Burla','Gökçe','Ilgın'],
 TC=[['#c22832','#ffce54'],['#1f5fb8','#e8edf4'],['#2f7d3d','#ffd76a'],['#6b2fb0','#ff9ad5'],['#b8741a','#1a1410'],['#17808c','#eafcff'],['#2b2f3a','#ff5a3c'],['#8c1d57','#ffe2a0']];
const CREST=['<path d="M20 9l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z"/>','<path d="M22 6l-9 14h6l-3 12 11-16h-7z"/>','<path d="M10 28l5-14 5 8 5-8 5 14zM12 31h16v2H12z"/>','<path d="M20 8c6 4 9 4 9 4 0 11-4 16-9 19-5-3-9-8-9-19 0 0 3 0 9-4z"/>','<path d="M11 11l18 18M29 11L11 29" stroke-width="4" stroke-linecap="round"/>','<path d="M10 26c2-9 6-14 10-17 4 3 8 8 10 17-4-3-7-4-10-4s-6 1-10 4z"/>','<circle cx="20" cy="20" r="8" fill="none" stroke-width="4"/><circle cx="20" cy="20" r="2.4"/>','<path d="M20 8l11 11-11 13L9 19z"/>'];
const crest=(e,s=34)=>`<svg class="cr" viewBox="0 0 40 40" width="${s}" height="${s}"><path d="M20 2l15 5v13c0 10-7 15-15 18C12 35 5 30 5 20V7z" fill="${e.c[0]}" stroke="${e.c[1]}" stroke-width="2"/><g fill="${e.c[1]}" stroke="${e.c[1]}">${CREST[e.g]}</g></svg>`;
const RN=['Çeyrek final','Yarı final','Final'],rOf=i=>i<4?0:i<6?1:2;
const loBot=(k,R,l)=>{const C=CH[k],p=o=>{const q=Object.keys(o);return q[Math.min(q.length-1,Math.floor(R()*(1+l*.6)))]},s=Object.keys(C.skins);return{k,gun:p(C.guns),mel:p(C.mel),skin:s[Math.floor(R()*s.length)],hat:1,up:{hp:l,dmg:l,spd:l,cd:l}}};
const CUP={c:null,
 gen(seed,md){const R=mulberry(seed),sh=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},n=sh(md==='team'?TN:FN),f=sh(FN),c=sh(TC),g=sh([0,1,2,3,4,5,6,7]);return Array.from({length:8},(_,i)=>({n:n[i],c:c[i],g:g[i],w:R(),ps:Array.from({length:md==='team'?3:1},(_,j)=>({name:md==='team'?f[i*3+j]:n[i],lo:loBot(KS[Math.floor(R()*KS.length)],R,0)}))}))},
 // hu: [[sıra, ad, [oyuncu kimlikleri]]]
 make(md,rule,df,hu,seed=Date.now()%1e9|0){this.c={md,rule,df,seed,hu,res:Array(7).fill(null),r:0,paid:0};this.en=null;return this.c},
 ents(){const c=this.c;if(!this.en||this.en.s!==c.seed){this.en=this.gen(c.seed,c.md);this.en.s=c.seed}const L=this.en.map(e=>({...e}));for(const[i,n,h]of c.hu){L[i].hu=h;L[i].n=n;L[i].me=h.includes(NET.on?NET.me:'me')}return L},
 pair(i){const r=this.c.res,w=j=>r[j]?r[j][3]:-1;return i<4?[i*2,i*2+1]:i<6?[w((i-4)*2),w((i-4)*2+1)]:[w(4),w(5)]},
 matches(r){return r===0?[0,1,2,3]:r===1?[4,5]:[6]},
 // benim sıradaki maçım
 mine(){const c=this.c;if(!c||c.r>2)return-1;const E=this.ents();for(const i of this.matches(c.r))if(this.pair(i).some(q=>q>=0&&E[q].me))return i;return-1},
 out(){const c=this.c,E=this.ents(),m=E.findIndex(e=>e.me);if(m<0)return true;return c.res.some((q,i)=>q&&this.pair(i).includes(m)&&q[3]!==m)},
 champ(){const q=this.c&&this.c.res[6];return q?this.ents()[q[3]]:null},
 plan(i){const c=this.c,r=rOf(i),[a,b]=this.pair(i),E=this.ents(),rule=c.md!=='team'?'elim':c.rule==='mix'?['elim','resp','elim'][r]:c.rule,ar=(c.md==='team'?3:0)+(c.seed+r)%3,df=clamp(c.df+[-1,0,0][r]+(r===2&&c.df===2?0:0),0,2);return{i,a:E[a],b:E[b],rule,ar,df,r}},
 ps(pl,who){const c=this.c,out=[];[pl.a,pl.b].forEach((e,tm)=>{const h=e.hu||[],n=c.md==='team'?3:1;for(let j=0;j<n;j++){const q=h[j]!==undefined&&who(h[j]);if(q)out.push({lo:q.lo,tm,name:q.name,own:q.own});else{const p=e.ps[j]||e.ps[0],lo={...p.lo,up:{hp:pl.r,dmg:pl.r>1?1:0,spd:0,cd:pl.r}};out.push({lo,tm,name:p.name,own:'bot',df:pl.df})}}});return out},
 play(){const i=this.mine();if(i<0)return;const pl=this.plan(i);if(NET.on){if(NET.host)NET.cupGo();return}startMatch({ps:this.ps(pl,()=>({lo:loadout(S.kind),name:S.nick||'Sen',own:'me'})),ar:pl.ar,rule:pl.rule,mode:'bot',lead:true,diff:pl.df,cup:{i}})},
 // skor: res[i]=[kazanan taraf, a, b, kazananın sırası]
 set(i,w,sc){const c=this.c;if(!c||c.res[i])return;const p=this.pair(i);c.res[i]=[w,sc[0]|0,sc[1]|0,p[w]]},
 result(i,w,sc){if(NET.on){NET.rs={id:G.id,i,w,sc};if(NET.host)NET.cupRes(NET.rs);return}this.set(i,w,sc);this.roll();this.store()},
 // turdaki diğer maçları oynat, tur bittiyse ilerle
 roll(){const c=this.c,E=this.ents(),R=mulberry(c.seed+c.r*97+5);for(;;){if(c.r>2)break;const L=this.matches(c.r),wait=L.some(i=>!c.res[i]&&this.pair(i).some(q=>E[q].hu&&E[q].hu.length));if(wait)break;for(const i of L)if(!c.res[i]){const[a,b]=this.pair(i),w=R()<.5+(E[a].w-E[b].w)*.35?0:1,rs=this.plan(i).rule==='resp',hi=rs?9+Math.floor(R()*9):2,lo=rs?hi-1-Math.floor(R()*6):Math.floor(R()*2);this.set(i,w,w?[lo,hi]:[hi,lo])}c.r++}this.pay()},
 pay(){const c=this.c;if(c.paid||!(c.r>2||this.out()))return;c.paid=1;const E=this.ents(),m=E.findIndex(e=>e.me);if(m<0)return;const n=c.res.filter((q,i)=>q&&q[3]===m).length;c.win=n;const p=[60,220,550,1300][n]*(c.md==='team'?1.15:1)|0;c.prize=p;S.coin+=p;if(n===3)S.cups=(S.cups||0)+1;save()},
 store(){S.cup=NET.on?S.cup:this.c;save()},
 load(){if(!this.c&&S.cup&&S.cup.res&&S.cup.res.length===7&&Array.isArray(S.cup.hu))this.c=S.cup},
 drop(){this.c=null;S.cup=null;save()}};

/* Kupa: som altın gövde, kulplar, taşlı taban */
function trophyO(){const g=grp(),au=metal(0xe2ad42,{roughness:.16,metalness:1,envMapIntensity:1.6}),a2=metal(0xb8802a,{roughness:.3,metalness:1,map:scratch()}),bk=metal(0x17120f,{roughness:.18,metalness:.4});put(g,cyl(.34,.38,.16,48),bk,0,.08,0);put(g,cyl(.3,.33,.05,48),au,0,.185,0);put(g,cyl(.24,.29,.12,48),bk,0,.27,0);put(g,lathe('kp1',[[0,.32],[.2,.33],[.19,.36],[.09,.4],[.06,.46],[.075,.5],[.1,.52],[.075,.545],[.055,.6],[.07,.64],[.16,.7],[.25,.8],[.3,.95],[.32,1.12],[.345,1.2],[.35,1.225],[.33,1.23],[.31,1.2],[.29,1.1],[.26,.95],[.2,.82],[0,.74]],64),au);
 for(const y of[.98,1.15])put(g,tor(.312+(y-.98)*.12,.009,8,64),a2,0,y,0,Math.PI/2);for(let i=0;i<16;i++){const a=i/16*TAU,q=put(g,G3('kpf',()=>new TH.SphereGeometry(.05,14,10)),au,Math.cos(a)*.225,.815,Math.sin(a)*.225,0,-a,0);q.scale.set(.35,1.5,.9);q.rotation.z=.45}
 for(const s of[-1,1]){put(g,G3('kph'+s,()=>new TH.TubeGeometry(new TH.CatmullRomCurve3([[.31,1.13],[.42,1.2],[.53,1.12],[.5,.95],[.38,.84],[.27,.84],[.3,.9],[.35,.9]].map(p=>V(p[0]*s,p[1],0))),48,.021,12)),au);put(g,sph(.034,16,12),a2,s*.35,.9,0)}
 const st=put(g,G3('kps',()=>{const h=new TH.Shape();for(let i=0;i<10;i++){const a=i/10*TAU+Math.PI/2,r=i%2?.045:.11;h[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}const e=new TH.ExtrudeGeometry(h,{depth:.02,bevelEnabled:true,bevelSize:.008,bevelThickness:.012,bevelSegments:2});return e}),au,0,1.02,.292,-.1);for(let i=0;i<6;i++){const a=i/6*TAU+.52;put(g,G3('kpg',()=>new TH.OctahedronGeometry(.03,1)),new TH.MeshStandardMaterial({color:i%2?0xb01020:0x1040b0,emissive:i%2?0x500008:0x081850,roughness:.04,metalness:.2,flatShading:true}),Math.sin(a)*.275,.27,Math.cos(a)*.275)}
 put(g,rbox(.2,.07,.012,.004),au,0,.085,.375);return g}
