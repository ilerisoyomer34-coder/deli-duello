/* ===== ÇEVRİM İÇİ ODA: en çok 6 kişi =====
   Yayın sayfasında "room" özelliği, başka sitede PeerJS. Oda sahibi yerleşimi ve kupayı tutar;
   her maçın bir lideri vardır (botları ve rauntları o yürütür). Herkes kendi savaşçısının hasarını hesaplar */
const packLo=l=>[KS.indexOf(l.k),l.gun,l.mel,l.skin,l.hat?1:0,Object.keys(UP).map(k=>l.up&&l.up[k]||0).join('')];
const unLo=a=>{if(!Array.isArray(a))return cleanLo({});const u={};Object.keys(UP).forEach((k,i)=>u[k]=+String(a[5]||'')[i]||0);return cleanLo({k:KS[a[0]],gun:a[1],mel:a[2],skin:a[3],hat:a[4]?1:0,up:u})};
const nmOf=t=>String(t||'').replace(/[^\p{L}\p{N} _.\-]/gu,'').trim().slice(0,14);
const NET={on:false,q:[],seq:0,last:0,n:0,ps:{},h:null,md:'duel',
 async open(host,code){this.close();const me=this.tk={};this.me=Math.random().toString(36).slice(2,9);this.host=host;this.code=code;this.rdy=false;this.ps={};this.h=null;this.w=null;this.rs=null;this.t0=performance.now();msg('Bağlanıyor…');
  const ok=()=>this.tk===me;
  try{if(window.claude&&claude.use){const r=await Promise.race([claude.use('room'),new Promise(q=>setTimeout(q,20000,null))]);if(!ok())return;if(!r)throw 0;const rm=await r.join('deli4-'+code.toLowerCase());if(!ok()){rm.leave();return}
     this.tx=p=>rm.presence({d:p}).catch(()=>{});this.bye=()=>rm.leave().catch(()=>{});
     rm.onPeers(c=>{if(!ok())return;const L=new Set();for(const p of c.peers){if(p.sameTab||p.kind!=='viewer'||!p.presence||!p.presence.d)continue;const d=p.presence.d;if(typeof d.id!=='string'||d.id===this.me)continue;L.add(d.id);const o=this.ps[d.id];if(!o||o.d!==d)this.rx(d)}for(const k in this.ps)if(!L.has(k))this.lost(k)},()=>{if(ok()){msg('Bağlantı koptu.');this.shut()}})}
   else{if(!window.Peer)await new Promise((y,n)=>{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/peerjs/1.5.4/peerjs.min.js';s.onload=y;s.onerror=n;document.head.append(s)});if(!ok())return;
     const id='deliduello4-'+code.toLowerCase(),P=host?new Peer(id,window.PEER_OPT):new Peer(window.PEER_OPT);this.bye=()=>P.destroy();const C=new Map();let c0=null;const can=c=>c.open&&!(c.dataChannel&&c.dataChannel.bufferedAmount>60000);
     this.tx=p=>{if(host){const L=[p];for(const k in this.ps){const o=this.ps[k];if(o.d&&o.fw!==o.d.n){o.fw=o.d.n;L.push(o.d)}}for(const c of C.keys())if(can(c))c.send(L)}else if(c0&&can(c0))c0.send([p])};
     P.on('error',e=>{if(!ok())return;msg(e.type==='peer-unavailable'?'Bu kodla açık oda yok.':e.type==='unavailable-id'?'Bu kod dolu, yeniden dene.':'Bağlantı kurulamadı.');if(!this.h&&!host||e.type==='unavailable-id'){this.close();roomUI()}});
     await new Promise(y=>P.on('open',y));if(!ok()){P.destroy();return}const eat=(L,c)=>{if(!ok()||!Array.isArray(L))return;for(const d of L.slice(0,7)){if(!d||typeof d.id!=='string'||d.id===this.me)continue;if(host){const w=C.get(c);if(w&&w!==d.id)continue;C.set(c,d.id)}this.rx(d)}};
     if(host)P.on('connection',c=>{C.set(c,null);c.on('data',L=>eat(L,c));c.on('close',()=>{const w=C.get(c);C.delete(c);if(ok()&&w)this.lost(w)})});else{c0=P.connect(id,{serialization:'json',reliable:true});c0.on('data',L=>eat(L,c0));c0.on('close',()=>{if(ok()){msg('Oda kapandı.');this.shut()}})}}
   this.on=true;if(host)this.h={md:this.md,ru:S.rule,ar:this.md==='team'?S.tar:S.arena,df:S.diff,sl:[[this.me,0]],mt:[],cp:null};msg(host?'Arkadaşların bekleniyor…':'Oda aranıyor…');roomUI();
   if(!host)setTimeout(()=>{if(ok()&&!this.h){msg('Bu kodla açık oda bulunamadı.');this.close();roomUI()}},12000)
  }catch(e){if(ok()){msg('Çevrim içi bağlantı burada kurulamadı. Senin ve arkadaşlarının bu sayfayı giriş yapmış olarak açması gerekiyor.');this.close();roomUI()}}},
 push(i,e){this.q.push([++this.seq,G.round,i,e,performance.now()])},
 play(){return G.on&&G.mode==='net'},
 name(){return nmOf(S.nick)||'Oyuncu '+this.me.slice(0,3).toUpperCase()},
 send(now){const f=this.play();if(!this.on||now-this.last<(f?38:220))return;this.last=now;this.q=this.q.filter(q=>now-q[4]<1300).slice(-22);
  const p={id:this.me,r:this.host?'h':'g',n:++this.n,nm:this.name(),lo:packLo(loadout(S.kind)),y:this.rdy?1:0,w:this.w};if(this.host)p.h=this.h;if(this.rs)p.rs=this.rs;
  if(f){p.g=G.id;if(G.lead)p.m={ph:G.phase,rd:G.round,tm:r2(G.timer),sc:G.score,kl:G.kills,sd:G.sud?1:0};p.s=[];for(const o of G.all)if(o.auth)p.s.push([o.i,G.round,r2(o.pos.x),r2(o.pos.y),r2(o.pos.z),r2(o.vel.x),r2(o.vel.z),r2(o.in.yaw%TAU),r2(o.in.pitch),r2(o.hp),(o.gnd?1:0)|(o.dead?2:0)|(o.stunT>0?4:0)|(o.slowT>0?8:0),o.by,o.lf]);p.e=this.q.map(q=>q.slice(0,4))}
  else if(this.last0!==0)p.e=[];
  while(p.e&&p.e.length&&JSON.stringify(p).length>3800)p.e.shift();this.tx(p)},
 rx(d){const now=performance.now(),o=this.ps[d.id]||(this.ps[d.id]={seen:-1,new:1});if(!(d.n>(o.d?o.d.n:0))&&o.d)return;o.d=d;o.got=now;o.nm=nmOf(d.nm)||'Oyuncu';o.lo=unLo(d.lo);o.y=!!d.y;o.w=d.w===0||d.w===1?d.w:null;
  if(o.new){o.new=0;sfx('pick');if(this.host)msg(o.nm+' odaya geldi!');if(Array.isArray(d.e))for(const q of d.e)if(q&&q[0]>o.seen)o.seen=q[0]}
  if(this.host)this.seat(d.id,o);else if(d.r==='h'&&d.h&&typeof d.h==='object'&&(!this.hid||this.hid===d.id)){this.hid=d.id;this.follow(d.h)}
  if(this.host&&d.rs&&typeof d.rs==='object')this.cupRes(d.rs,d.id);
  if(this.play()&&d.g===G.id){const lead=this.leader()===d.id,own=f=>f&&!f.auth&&(f.own===d.id||f.own==='bot'&&lead);
   if(lead&&d.m&&typeof d.m==='object')this.sync(d.m);
   if(Array.isArray(d.s))for(const s of d.s.slice(0,6)){if(!Array.isArray(s)||s.length<13||!s.every(Number.isFinite)||s[1]!==G.round)continue;const f=G.all[s[0]];if(!own(f))continue;if(s[12]>f.lf){f.lf=s[12];revived(f,V(clamp(s[2],-60,60),clamp(s[3],0,40),clamp(s[4],-60,60)));f.inv=0}if(!f.net)f.net={p:V(),v:V()};const n=f.net;n.p.set(clamp(s[2],-60,60),clamp(s[3],0,60),clamp(s[4],-60,60));n.v.set(clamp(s[5],-40,40),0,clamp(s[6],-40,40));n.y=s[7];n.pt=s[8];n.g=!!(s[10]&1);f.stunT=s[10]&4?.2:0;f.slowT=s[10]&8?.2:0;f.by=s[11]|0;const h=clamp(s[9],0,f.max);if(h<f.hp-.05&&!f.dead)dmgSeen(f,f.hp-h,true,G.all[f.by]);f.hp=h;if((h<=0||s[10]&2)&&!f.dead)f.die()}
   if(Array.isArray(d.e))for(const q of d.e){if(!Array.isArray(q)||!(q[0]>o.seen)||q[1]>G.round)continue;o.seen=q[0];const f=G.all[q[2]],e=q[3];if(q[1]!==G.round||!own(f)||f.dead||!e||typeof e!=='object')continue;if(['p','d','a','b'].some(k=>e[k]!==undefined&&!(Array.isArray(e[k])&&e[k].length<4&&e[k].every(Number.isFinite))))continue;try{applyEv(f,e)}catch(_){}}}
  else if(Array.isArray(d.e))for(const q of d.e)if(q&&q[0]>o.seen)o.seen=q[0];
  if(!$('#net').hidden)roomUI()},
 // oda sahibi: yer ver
 cap(){return this.h.md==='duel'?2:6},
 seat(id,o){const L=this.h.sl,q=L.find(s=>s[0]===id);if(!q){if(L.length>=this.cap())return;const a=L.filter(s=>!s[1]).length,b=L.length-a;L.push([id,this.h.md==='duel'?1:a<=b?0:1])}else if(o.w!==null&&o.w!==q[1]&&!this.h.mt.length&&this.h.md!=='duel'&&L.filter(s=>s[1]===o.w).length<3)q[1]=o.w},
 leader(){const m=G.ps||[];for(const p of m){if(p.own==='me')return this.me;if(p.own!=='bot'&&this.ps[p.own])return p.own}return this.me},
 follow(h){const md=['duel','team','cupS','cupT'].includes(h.md)?h.md:'duel',mt=Array.isArray(h.mt)?h.mt.slice(0,4):[];const first=!this.h;this.h={md,ru:['elim','resp','mix'].includes(h.ru)?h.ru:'elim',ar:clamp(h.ar|0,0,5),df:clamp(h.df|0,0,2),sl:Array.isArray(h.sl)?h.sl.slice(0,6).filter(s=>Array.isArray(s)&&typeof s[0]==='string').map(s=>[s[0],s[1]?1:0]):[],mt,cp:null};if(first)msg('Odaya girdin.');
  if(performance.now()-this.t0>4000&&!this.h.sl.some(s=>s[0]===this.me)){msg('Bu oda dolu.');this.close();roomUI();return}
  const c=h.cp;if(c&&typeof c==='object'&&Array.isArray(c.hu)&&Array.isArray(c.res)){const cl={md:c.md==='team'?'team':'solo',rule:this.h.ru,df:clamp(c.df|0,0,2),seed:c.seed|0,r:clamp(c.r|0,0,3),paid:CUP.c&&CUP.c.seed===(c.seed|0)?CUP.c.paid:0,win:CUP.c&&CUP.c.win,prize:CUP.c&&CUP.c.prize,hu:c.hu.slice(0,8).filter(x=>Array.isArray(x)&&x[0]>=0&&x[0]<8&&Array.isArray(x[2])).map(x=>[x[0]|0,nmOf(x[1])||'Takım',x[2].slice(0,3).map(String)]),res:Array.from({length:7},(_,i)=>{const q=c.res[i];return Array.isArray(q)&&q.length===4&&q.every(Number.isFinite)?q.map(v=>v|0):null})},ch=!CUP.c||CUP.c.seed!==cl.seed||CUP.c.r!==cl.r||JSON.stringify(CUP.c.res)!==JSON.stringify(cl.res);CUP.c=cl;CUP.pay();if(ch&&!G.on){if(scr!=='cup')go('cup');else cupUI()}}else if(CUP.c&&this.hadCup){CUP.c=null;if(scr==='cup'&&!G.on)go('net')}this.hadCup=!!c;
  this.enter(mt)},
 enter(L){for(const m of L){if(!m||!(m.id>0)||this.done>=m.id||G.on&&G.id===m.id||!Array.isArray(m.ps))continue;const ps=m.ps.slice(0,6).map(p=>({own:p[0]===this.me?'me':typeof p[0]==='string'?p[0]:'bot',lo:unLo(p[1]),tm:p[2]?1:0,name:nmOf(p[3])||'Bot',df:clamp(p[4]|0,0,2)}));if(!ps.some(p=>p.own==='me')||ps.length<2)continue;for(const k in this.ps)this.ps[k].seen=Math.max(this.ps[k].seen,-1);this.rs=null;startMatch({ps,ar:clamp(m.ar|0,0,5),rule:m.ru==='resp'?'resp':'elim',mode:'net',lead:false,id:m.id,diff:clamp(m.df|0,0,2),cup:m.ci>=0&&m.ci!==null?{i:m.ci|0}:null});this.done=m.id-1;this.rdy=false;this.claim();return}},
 claim(){if(!this.play())return;const L=this.leader()===this.me;G.lead=L;for(const f of G.all){if(f.own!=='me'&&f.own!=='bot'&&!this.ps[f.own]){f.own='bot';f.df=G.diff}f.auth=f.own==='me'||f.own==='bot'&&L}},
 sync(m){if(G.phase==='end')return;const two=a=>Array.isArray(a)?[a[0]|0,a[1]|0]:[0,0],sc=two(m.sc),rd=m.rd|0;if(rd>G.round)newRound(rd);if(rd<G.round)return;G.kills=two(m.kl);if(m.sd&&!G.sud){G.sud=1;banner('Altın vuruş!',1.6,'İlk düşüren kazanır')}
  if(m.ph==='fight'){if(G.phase==='count')setPhase('fight');if(Number.isFinite(m.tm)&&Math.abs(G.timer-m.tm)>.6)G.timer=clamp(m.tm,0,G.T)}
  if((m.ph==='over'||m.ph==='end')&&(G.phase==='fight'||G.phase==='count')){const w=sc[0]>G.score[0]?0:sc[1]>G.score[1]?1:-1;G.phase='over';G.pt=4.6;G.score=sc;showOver(w)}
  if(m.ph==='end'){G.score=sc;finish(sc[0]===sc[1]?(teamHp(0)>teamHp(1)?0:1):sc[0]>sc[1]?0:1)}},
 lost(id){const o=this.ps[id];if(!o)return;delete this.ps[id];if(this.host){this.h.sl=this.h.sl.filter(s=>s[0]!==id);if(CUP.c)for(const h of CUP.c.hu)h[2]=h[2].filter(q=>q!==id);if(!G.on)msg(o.nm+' ayrıldı.');if(this.h.cp)this.cupStep()}else if(id===this.hid){msg('Oda sahibi ayrıldı, oda kapandı.');if(this.play()&&G.N>2){this.hid=null}else{this.shut();return}}
  if(this.play()&&G.all.some(f=>f.own===id)){if(G.N===2){if(G.phase!=='end')finish(G.tm,true)}else{this.claim();feed(G.all.find(f=>f.own==='bot')||G.me,'yerine bot geçti')}}if(!$('#net').hidden)roomUI()},
 shut(){if(this.play()&&G.phase!=='end')finish(G.tm,true);this.close();roomUI()},
 tick(now){if(!this.on)return;if(this.play())this.claim();this.send(now);let g=0;for(const k in this.ps){const a=now-this.ps[k].got;if(this.play()&&G.all.some(f=>f.own===k))g=Math.max(g,a);if(a>14000)this.lost(k)}$('#lagm').hidden=!(this.play()&&G.phase!=='end'&&g>1700)},
 mk(ps,ar,ru,df,ci=null){this.mid=Math.max(this.mid||0,(Date.now()/1000|0)%1e7)+1;return{id:this.mid,ar,ru,df,ci,ps:ps.map(p=>[p.own==='bot'?0:p.own,packLo(p.lo),p.tm,p.name,p.df||0])}},
 who(id){return id===this.me?{lo:loadout(S.kind),name:this.name(),own:id}:this.ps[id]?{lo:this.ps[id].lo,name:this.ps[id].nm,own:id}:null},
 ready(){return this.h.sl.length>1&&this.h.sl.every(s=>s[0]===this.me||this.ps[s[0]]&&this.ps[s[0]].y)},
 // oda sahibi başlatır
 start(){const h=this.h;if(!this.host||!this.ready())return;if(h.md==='duel'){const ps=h.sl.slice(0,2).map((s,i)=>({...this.who(s[0]),tm:i}));h.mt=[this.mk(ps,h.ar%3,'elim',h.df)]}
  else if(h.md==='team'){const ps=[];for(const t of[0,1]){const L=h.sl.filter(s=>s[1]===t);for(const s of L)ps.push({...this.who(s[0]),tm:t});for(let i=L.length;i<3;i++)ps.push(botP(t,h.df))}h.mt=[this.mk(ps,Math.max(3,h.ar),h.ru==='mix'?'elim':h.ru,h.df)]}
  else{const T=h.md==='cupT',hu=[];if(T){const A=h.sl.filter(s=>!s[1]).map(s=>s[0]),B=h.sl.filter(s=>s[1]).map(s=>s[0]);if(A.length)hu.push([0,A.length>1?this.who(A[0]).name+' Takımı':this.who(A[0]).name+' Takımı',A]);if(B.length)hu.push([4,this.who(B[0]).name+' Takımı',B])}else{const P=[0,4,2,6,1,5];h.sl.forEach((s,i)=>hu.push([P[i],this.who(s[0]).name,[s[0]]]))}CUP.make(T?'team':'solo',h.ru,h.df,hu);h.cp=CUP.c;h.mt=[];go('cup');return}
  this.enter(h.mt)},
 cupGo(){const h=this.h,c=CUP.c;if(!c||c.r>2)return;const E=CUP.ents();h.mt=CUP.matches(c.r).filter(i=>!c.res[i]&&CUP.pair(i).some(q=>E[q].hu&&E[q].hu.length)).map(i=>{const pl=CUP.plan(i);return this.mk(CUP.ps(pl,id=>this.who(id)),pl.ar,pl.rule,pl.df,i)});this.last=0;this.enter(h.mt)},
 cupRes(r,from){const h=this.h;if(!h.cp||!r)return;const m=h.mt.find(q=>q.id===r.id);if(!m||m.ci!==r.i||CUP.c.res[r.i]||!Array.isArray(r.sc))return;if(from&&!m.ps.some(p=>p[0]===from))return;CUP.set(r.i,r.w?1:0,r.sc);this.cupStep()},
 cupStep(){CUP.roll();this.h.cp=CUP.c;if(!G.on&&scr==='cup')cupUI()},
 close(){this.tk=null;this.on=false;this.ps={};this.q=[];this.h=null;this.hid=null;this.rs=null;if(this.hadCup||CUP.c&&CUP.c!==S.cup){CUP.c=null}this.hadCup=false;if(this.bye){try{this.bye()}catch(e){}this.bye=null}$('#lagm').hidden=true}};
setInterval(()=>{if(document.hidden&&NET.on){NET.last=0;NET.tick(performance.now())}},900);
const msg=t=>$('#nmsg').textContent=t;
let bnN=0;const botP=(tm,df)=>({lo:loBot(KS[Math.floor(rnd(KS.length))],Math.random,df>1?2:0),tm,name:FN[(bnN+=5+(rnd(3)|0))%FN.length],own:'bot',df});
